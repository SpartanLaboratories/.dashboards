// One drawer for each kind of element, by its kind alone, and the one line for a kind the page does not know. The type
// of the table asks a drawer of every kind, so that a kind added to the package has one or fails the type check. Every
// function is pure and total over a valid document.
import { CORNERS, TEXT_ROLES } from "../elements/names.js";
import { partsBar, slotBar, statBar, stepBar } from "./bars.js";
import { aboutElement, childOf, childrenOf, factHtml, holder, leaf, nameHtml, nameOr, said, toneOr } from "./boxes.js";
import { line } from "./line.js";
import { idOf } from "./numbering.js";
import { group, orbit } from "./places.js";
import { attributeText, textHtml } from "./text.js";

/** @import { BoardElement, Corners, DualStatePillElement, PillSide } from "../elements/types.js" */
/** @import { RowElement, SwitchElement, TextElement } from "../elements/types.js" */
/** @import { Piece, Place } from "./boxes.js" */

/** @typedef {BoardElement["kind"]} ElementKind */

/**
 * What draws an element of one kind: from the element and where it stands, its HTML with the children still to be drawn
 * in their places.
 * @template {ElementKind} K
 * @typedef {(element: Extract<BoardElement, { readonly kind: K }>, place: Place) => readonly Piece[]} Drawer
 */

//region The kinds that hold no element
/**
 * A leaf that holds its text alone.
 * @param {BoardElement & { readonly text: string }} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function textLeaf(element, place) {
  return leaf(element, place, textHtml(element.text));
}

/**
 * A Text: its text, or its time, as its stamp in UTC, which the page's script rewrites in the viewer's own zone.
 * @param {TextElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function text(element, place) {
  const look = ` r-${nameOr(element.role, TEXT_ROLES, "body")}`;
  if (element.time === undefined) {
    return leaf(element, place, textHtml(/** @type {string} */ (element.text)), { look });
  }
  const stamp = attributeText(element.time);
  const words = stamp.replace("T", " ").replace("Z", " UTC");
  return leaf(element, place, `<time datetime="${stamp}" title="${stamp}">${words}</time>`, { look });
}

/**
 * A DualStatePill: its two sides, each in its own tone, else the pill's.
 * @param {DualStatePillElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function dualStatePill(element, place) {
  /** @param {PillSide} side @returns {string} */
  const half = (side) => {
    const tone = toneOr(side.tone, toneOr(element.tone, "neutral"));
    const glyph = side.glyph === undefined ? "" : `${textHtml(side.glyph)} `;
    const fact = factHtml([`tone ${nameHtml(side.tone, tone)}`]);
    return `<span class="half t-${tone}">${glyph}${textHtml(side.text)} ${fact}</span>`;
  };
  return leaf(element, place, `${half(element.first)}${half(element.second)}`, { outline: "pill" });
}
//endregion

//region The kinds that hold elements
/**
 * A holder titled by its text, where it has one, round its children.
 * @param {BoardElement & { readonly text?: string; readonly children?: readonly BoardElement[] }} element
 * @param {Place} place
 * @param {string} [look]  classes of the children's body, beginning with a space
 * @returns {readonly Piece[]}
 */
function titled(element, place, look = "") {
  const title = element.text === undefined ? undefined : textHtml(element.text);
  return holder(element, place, title, childrenOf(element.children, place, { look }));
}

/**
 * A Row: its text as its title with its notes under it, and beside them its Cells.
 * @param {RowElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function row(element, place) {
  const { id, classes, marks, notes } = aboutElement(element, place.numbering);
  return [
    `<div class="el box k-row ${classes}" id="${id}">${marks}` +
      `<div class="lead"><div class="title">${textHtml(element.text)}</div>${notes}</div>`,
    ...childrenOf(element.children, place, { look: " cells" }),
    "</div>",
  ];
}

/**
 * A Switch: its label with the position it starts in, and what it shows in both positions.
 * @param {SwitchElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
function switched(element, place) {
  const on = element.on === true;
  const slide = `<span class="slide${on ? " on" : ""}" aria-hidden="true"><span></span></span>`;
  /**
   * @param {string} words
   * @param {readonly BoardElement[] | undefined} list
   * @returns {readonly Piece[]}
   */
  const side = (words, list) =>
    list === undefined || list.length === 0
      ? []
      : [`<div class="side">${said(words)}`, ...list.map((child) => childOf(child, place)), "</div>"];
  return holder(element, place, `${slide} ${textHtml(element.text)} ${said(on ? "starts on" : "starts off")}`, [
    ...side("While off", element.offChildren),
    ...side("While on", element.onChildren),
  ]);
}
//endregion

/**
 * The drawer of each kind of element. Frozen; each is pure.
 * @type {{ readonly [K in ElementKind]: Drawer<K> }}
 */
export const DRAWERS = Object.freeze({
  Box: (element, place) => {
    const corners = nameOr(element.corners, CORNERS, /** @type {Corners} */ ("square"));
    return leaf(element, place, "", { look: ` c-${corners}`, outline: corners === "round" ? "round" : "" });
  },
  Text: text,
  Image: (element, place) => leaf(element, place, ""),
  Line: line,
  Group: group,
  Panel: titled,
  Card: titled,
  TextBoard: (element, place) => leaf(element, place, textHtml(element.text), { broad: true }),
  Cell: titled,
  Row: row,
  Orbit: orbit,
  Tab: titled,
  Disclosure: (element, place) =>
    holder(
      element,
      place,
      `${textHtml(element.text)} ${said(element.open === true ? "starts open" : "starts closed")}`,
      childrenOf(element.children, place),
    ),
  Tile: (element, place) =>
    holder(element, place, textHtml(element.text), [
      `<div class="r-figure">${textHtml(element.figure)}</div>`,
      ...childrenOf(element.children, place),
    ]),
  CodeBlock: (element, place) => leaf(element, place, `<code>${textHtml(element.text)}</code>`, { broad: true }),
  Label: textLeaf,
  Pill: (element, place) => {
    const glyph = element.glyph === undefined ? "" : `${textHtml(element.glyph)} `;
    return leaf(element, place, `${glyph}${textHtml(element.text)}`, { outline: "pill" });
  },
  Chip: textLeaf,
  Badge: (element, place) => leaf(element, place, textHtml(element.text), { outline: "pill" }),
  Tag: textLeaf,
  CodeLabel: (element, place) => leaf(element, place, `<code>${textHtml(element.text)}</code>`),
  DualStatePill: dualStatePill,
  Bar: partsBar,
  ShareBar: partsBar,
  SlotBar: slotBar,
  StatBar: statBar,
  StepBar: stepBar,
  Timeline: partsBar,
  Legend: (element, place) => titled(element, place, " wrap"),
  Switch: switched,
  Button: textLeaf,
});

/**
 * An element by its kind's drawer. One of a kind the page does not know is one line, of which its kind and its key
 * alone are read. Pure.
 * @param {BoardElement} element
 * @param {Place} place
 * @returns {readonly Piece[]}
 */
export function drawElement(element, place) {
  // A kind is any string of the document, constructor and __proto__ among them, so the table is asked for its own.
  if (Object.hasOwn(DRAWERS, element.kind)) {
    const drawer = /** @type {Drawer<any>} */ (DRAWERS[element.kind]);
    return drawer(element, place);
  }
  return [
    `<div class="el leaf broad"><div class="box k-unknown t-neutral" id="${idOf(place.numbering, element.key)}">` +
      "This part could not be drawn from the board&#39;s data; the rest of the board is unaffected.</div>" +
      `<div class="notes">${factHtml([textHtml(element.kind), `key ${textHtml(element.key)}`])}</div></div>`,
  ];
}
