// The drawing of the elements that place others: a Group, by its placement, and an Orbit, whose items stand on tracks
// round its centre. A place and a size are drawn to measure, one CSS pixel for each unit, up to a bound; what is past
// one stands in a list, with its measures in words. An Orbit is written as a list, which the page's script turns into
// circles once it has measured the items. Every function is pure and total over a valid document.
import { FAR, MANY, NEST } from "./bounds.js";
import { aboutElement, childOf, childrenOf, holder, said } from "./boxes.js";
import { isKnownKind } from "./numbering.js";
import { textHtml } from "./text.js";

/** @import { BoardElement, CanvasPlacement, Extent } from "../elements/types.js" */
/** @import { GroupElement, OrbitElement, Point } from "../elements/types.js" */
/** @import { Piece, Place } from "./boxes.js" */

//region Groups
/**
 * Where a child of a canvas stands: its place and, where it has one, its size.
 * @typedef {{ readonly at: Point; readonly size: Extent | undefined }} Spot
 */

/**
 * The place and the size of a child of a canvas. Every such child of a valid document has a place, but of an element of
 * a kind the page does not know nothing but its kind and its key is read, so it has none here.
 * @param {BoardElement} child
 * @returns {Spot | undefined}
 */
function spotOf(child) {
  return isKnownKind(child.kind) ? { at: /** @type {Point} */ (child.at), size: child.size } : undefined;
}

/**
 * The body of a Group placed as a canvas: each child at its place, or, where a measure is past FAR, one under another
 * with its place in words.
 * @param {readonly BoardElement[]} children
 * @param {CanvasPlacement} canvas
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function canvasBody(children, { width, height }, place) {
  const spots = children.map(spotOf);
  const far =
    width > FAR ||
    height > FAR ||
    spots.some(
      (spot) =>
        spot !== undefined &&
        (spot.at.x > FAR ||
          spot.at.y > FAR ||
          (spot.size !== undefined && (spot.size.width > FAR || spot.size.height > FAR))),
    );
  if (far) {
    const words = `a canvas of ${width} by ${height}, too large to draw: its elements stand one under another`;
    return [
      `<div>${said(words)}</div><div class="body">`,
      ...children.flatMap((child, index) => {
        const spot = spots[index];
        if (spot === undefined) {
          return [childOf(child, place)];
        }
        const size = spot.size === undefined ? "" : `, ${spot.size.width} by ${spot.size.height}`;
        return [`<div>${said(`at ${spot.at.x}, ${spot.at.y}${size}`)}</div>`, childOf(child, place)];
      }),
      "</div>",
    ];
  }
  return [
    `<div class="body canvas" style="width:${width}px;height:${height}px">`,
    ...children.flatMap((child, index) => {
      const spot = spots[index];
      if (spot === undefined) {
        return [childOf(child, place)];
      }
      const { at, size } = spot;
      const sized = size === undefined ? "" : `;--w:${size.width}px;--h:${size.height}px`;
      return [
        `<div class="at${size === undefined ? "" : " sized"}" style="left:${at.x}px;top:${at.y}px${sized}">`,
        childOf(child, place),
        "</div>",
      ];
    }),
    "</div>",
  ];
}

/**
 * The body of a Group by its placement; one the page does not know is drawn as a column.
 * @param {GroupElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function placedBody(element, place) {
  const placement = element.place;
  switch (placement?.kind) {
    case "wrap":
      return childrenOf(element.children, place, { look: " wrap" });
    case "grid": {
      const { columns } = placement;
      return [
        ...(columns > MANY ? [`<div>${said(`${columns} columns, ${MANY} of them drawn`)}</div>`] : []),
        ...childrenOf(element.children, place, { look: " grid", style: `--n:${Math.min(columns, MANY)}` }),
      ];
    }
    case "canvas":
      return canvasBody(element.children ?? [], placement, place);
    default:
      return childrenOf(element.children, place);
  }
}

/**
 * A Group: its children, placed as it says, on a ground in its tone where it has one. A column is its default, and
 * stands for a placement the page does not know. Pure.
 * @param {GroupElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function group(element, place) {
  return holder(
    element,
    place,
    undefined,
    [
      ...(element.scroll === true ? [`<div>${said("scrolls: all of it is drawn here")}</div>`] : []),
      ...placedBody(element, place),
    ],
    element.background === true ? " tinted" : "",
  );
}
//endregion

//region Orbits
/**
 * Why an Orbit is listed for good and not drawn as circles.
 * @param {number} items
 * @param {number} tracks
 * @param {number} orbits  how many Orbits it stands in
 * @returns {string | undefined}  undefined for one that is drawn as circles
 */
function whyListed(items, tracks, orbits) {
  if (items > MANY || tracks > MANY) {
    return `${items} items on ${tracks} tracks, too many to stand round a centre: they are listed`;
  }
  return orbits >= NEST ? `within ${orbits} other Orbits: its items are listed` : undefined;
}

/**
 * An Orbit: its centre, and a track for each child, the items of which are a Group's children, or the child itself
 * where it is no Group. Of a track's Group its tone, state, marks, background and notes are drawn, and not how it
 * places its children. It is written as a list, marked for the page's script to stand it round its centre, unless it
 * holds no item, too many of them, or stands in too many other Orbits. Pure.
 * @param {OrbitElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function orbit(element, place) {
  const about = aboutElement(element, place.numbering);
  // An item stands in one Orbit more, and a Group's item a level deeper than a child that is its own track.
  const inside = { ...place, orbits: place.orbits + 1 };
  let count = 0;
  /** @type {string[]} */
  const notes = [];
  const tracks = (element.children ?? []).flatMap((child, index) => {
    let opening = `<div class="track t-neutral" style="--i:${index}">`;
    /** @type {readonly BoardElement[]} */
    let items = [child];
    let around = inside;
    if (child.kind === "Group") {
      const own = aboutElement(child, place.numbering);
      const tinted = child.background === true ? " tinted" : "";
      opening = `<div class="track ${own.classes}${tinted}" id="${own.id}" style="--i:${index}">${own.marks}`;
      items = child.children ?? [];
      around = { ...inside, level: place.level + 1 };
      notes.push(own.notes);
    }
    count += items.length;
    return [
      opening,
      ...items.flatMap((item) => ['<div class="at" data-item>', childOf(item, around), "</div>"]),
      "</div>",
    ];
  });
  const why = count === 0 ? undefined : whyListed(count, element.children?.length ?? 0, place.orbits);
  const circles = count > 0 && why === undefined ? ` data-orbit="${place.orbits}"` : "";
  return [
    `<div class="el box k-orbit ${about.classes}" id="${about.id}">${about.marks}<div class="stage"${circles}>` +
      `<div class="centre">${element.text === undefined ? "" : textHtml(element.text)}</div>`,
    ...tracks,
    `</div>${why === undefined ? "" : `<div>${said(why)}</div>`}`,
    ...notes,
    `${about.notes}</div>`,
  ];
}
//endregion
