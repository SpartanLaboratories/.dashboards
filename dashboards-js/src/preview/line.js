// The drawing of a Line: its path, straight or curved through its points, and its heads, as an SVG of its own. Its
// geometry is plain arithmetic on the document's whole numbers. Every function is pure and total over a valid document.
import { HEADS } from "../elements/names.js";
import { FAR } from "./bounds.js";
import { leaf, nameOr, said } from "./boxes.js";

/** @import { Heads, LineElement, Point } from "../elements/types.js" */
/** @import { Piece, Place } from "./boxes.js" */

// The Line drawn where a document gives no points, or points too far to draw: short and horizontal.
/** @type {readonly Point[]} */
const SHORT = Object.freeze([Object.freeze({ x: 0, y: 4 }), Object.freeze({ x: 40, y: 4 })]);
// A head's length and half its width, in pixels.
const LENGTH = 8;
const HALF = 4;

/**
 * A number of a path, to two decimals.
 * @param {number} value
 * @returns {string}
 */
function written(value) {
  return String(Math.round(value * 100) / 100);
}

/**
 * The d of a path through points, from the first to the last: straight from each to the next, or curved, smooth at
 * every point (a Catmull-Rom curve, written as cubic Béziers). Pure.
 * @param {readonly Point[]} points  two or more
 * @param {boolean} curved
 * @returns {string}
 */
export function linePath(points, curved) {
  // An end of the line stands for the point there is none of, before the first and after the last.
  /** @param {number} index @returns {Point} */
  const at = (index) => /** @type {Point} */ (points[Math.min(Math.max(index, 0), points.length - 1)]);
  /** @param {number} x @param {number} y @returns {string} */
  const pair = (x, y) => `${written(x)} ${written(y)}`;
  const steps = points.map((point, index) => {
    if (index === 0) {
      return `M${pair(point.x, point.y)}`;
    }
    if (!curved) {
      return `L${pair(point.x, point.y)}`;
    }
    const [before, from, after] = [at(index - 2), at(index - 1), at(index + 1)];
    // The curve leaves and meets a point along the line between its two neighbours, a sixth of it on each side.
    const first = pair(from.x + (point.x - before.x) / 6, from.y + (point.y - before.y) / 6);
    const second = pair(point.x - (after.x - from.x) / 6, point.y - (after.y - from.y) / 6);
    return `C${first} ${second} ${pair(point.x, point.y)}`;
  });
  return steps.join("");
}

/**
 * The d of a head, a triangle whose tip stands at the end of a line and which points along it. Pure.
 * @param {Point} tip
 * @param {Point} before  the point the line comes from
 * @returns {string | undefined}  undefined where the two are one point, which gives no direction
 */
export function headPath(tip, before) {
  const across = tip.x - before.x;
  const down = tip.y - before.y;
  const length = Math.hypot(across, down);
  if (length === 0) {
    return undefined;
  }
  const [x, y] = [across / length, down / length];
  // A corner stands a head's length back from the tip, along the line, and half a head's width to one side of it.
  /** @param {number} side  1 or -1 @returns {string} */
  const corner = (side) =>
    `L${written(tip.x - LENGTH * x - side * HALF * y)} ${written(tip.y - LENGTH * y + side * HALF * x)}`;
  return `M${written(tip.x)} ${written(tip.y)}${corner(1)}${corner(-1)}Z`;
}

/**
 * A Line: its path and its heads. One with no points, or with a point too far to draw, is a short horizontal Line; one
 * with a point too far to draw also says in words where its points are. Pure.
 * @param {LineElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function line(element, place) {
  const given = element.points;
  const far = given?.some(({ x, y }) => x > FAR || y > FAR) === true;
  const points = given === undefined || far ? SHORT : given;
  const heads = nameOr(element.heads, HEADS, /** @type {Heads} */ ("none"));
  /** @param {number} tip @param {number} before @returns {string} */
  const head = (tip, before) => {
    const path = headPath(/** @type {Point} */ (points.at(tip)), /** @type {Point} */ (points.at(before)));
    return path === undefined ? "" : `<path class="head" d="${path}"/>`;
  };
  // Each head points away from the point next to its own: the last but one for the end's, the second for the start's.
  const end = heads === "end" || heads === "both" ? head(-1, -2) : "";
  const start = heads === "start" || heads === "both" ? head(0, 1) : "";
  const left = points.reduce((most, one) => (one.x < most.x ? one : most));
  const right = points.reduce((most, one) => (one.x > most.x ? one : most));
  // A pixel each way at least: an SVG with no width or no height, as a level Line at 0 would have, is not drawn.
  const width = Math.max(right.x, 1);
  const height = points.reduce((most, { y }) => Math.max(most, y), 1);
  const path = linePath(points, element.curved === true);
  const words = far ? said(`too far to draw: its points are ${given.map(({ x, y }) => `${x}, ${y}`).join("; ")}`) : "";
  return leaf(
    element,
    place,
    `<svg width="${width}" height="${height}" aria-hidden="true"><path class="line" d="${path}"/>${end}${start}</svg>` +
      words,
    { outline: `line ${left.x} ${left.y} ${right.x} ${right.y}` },
  );
}
