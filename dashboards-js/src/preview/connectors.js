// The overlay of the page's connectors, the Arrows and the Tracers, as an SVG written from the document: what each line
// joins, its tone, its lane and a Tracer's text are in the page's text, and the page's script gives them their places.
// Every function is pure and total over a valid document.
import { LANES } from "./bounds.js";
import { knownMarks, toneOr } from "./boxes.js";
import { idOf, isKnownKind } from "./numbering.js";
import { attributeText, shorten } from "./text.js";

/** @import { Placed } from "../elements/reading.js" */
/** @import { BoardElement } from "../elements/types.js" */
/** @import { Numbering } from "./numbering.js" */

/**
 * The number of times a counter was asked for a key before, which it then counts.
 * @param {Map<string, number>} counts
 * @param {string} key
 * @returns {number}
 */
function countOf(counts, key) {
  const count = counts.get(key) ?? 0;
  counts.set(key, count + 1);
  return count;
}

/**
 * The overlay: one group for each Arrow and each Tracer of the elements of a kind the page knows, in document order,
 * with the ids of its two ends, and empty where there is none. Connectors between one pair of ends, either way round,
 * stand in lanes, counted from 0 and no higher than LANES; the texts of the Tracers that end at one element stand in
 * rows, counted from 0. It is hidden from a reader's software, since each connector is in words at its element. Pure.
 * @param {readonly Placed[]} placed  the elements of a valid document in document order, as readDocument gives them
 * @param {Numbering} numbering  the document's own
 * @returns {string}  HTML
 */
export function connectorsHtml(placed, numbering) {
  /** @type {Map<string, number>} */
  const pairs = new Map();
  /** @type {Map<string, number>} */
  const rows = new Map();
  /** @type {string[]} */
  const wires = [];
  for (const { element: fields } of placed) {
    const element = /** @type {BoardElement} */ (/** @type {unknown} */ (fields));
    if (!isKnownKind(element.kind)) {
      continue;
    }
    for (const mark of knownMarks(element)) {
      if (mark.kind !== "Arrow" && mark.kind !== "Tracer") {
        continue;
      }
      const from = idOf(numbering, element.key);
      const to = idOf(numbering, mark.to);
      // Sorted, the two ends give one key, whichever of them the connector starts at.
      const lane = Math.min(countOf(pairs, [from, to].sort().join(" ")), LANES);
      const tone = toneOr(mark.tone, toneOr(element.tone, "neutral"));
      const wire = `<g class="wire t-${tone}" data-from="${from}" data-to="${to}" data-lane="${lane}"`;
      if (mark.kind === "Arrow") {
        wires.push(`${wire}><path class="line"/><path class="head"/></g>`);
      } else {
        // The two isolates keep the direction of a text inside it, as a bdi element does where HTML stands.
        const text = `\u2068${attributeText(shorten(mark.text))}\u2069`;
        wires.push(`${wire} data-text data-row="${countOf(rows, to)}"><path class="line"/><text>${text}</text></g>`);
      }
    }
  }
  return `<svg id="wires" aria-hidden="true">${wires.join("")}</svg>`;
}
