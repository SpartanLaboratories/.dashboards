// The drawing of a whole document: its sections in their order, and, after them, what stands too deep to be drawn in
// its place. The walk is by a list of work and never by recursion, so that a document's depth costs heap and not stack.
// It is pure and total over a valid document.
import { LEVELS } from "./bounds.js";
import { said } from "./boxes.js";
import { drawElement } from "./kinds.js";
import { idOf, linkTo } from "./numbering.js";
import { textHtml } from "./text.js";

/** @import { BoardElement, InspectorEntry, Tree } from "../elements/types.js" */
/** @import { Piece } from "./boxes.js" */
/** @import { Numbering } from "./numbering.js" */

/**
 * An element of the top level, or one drawn apart: at the first level, in no Orbit.
 * @param {BoardElement} element
 * @returns {Piece}
 */
const atTop = (element) => ({ element, level: 1, orbits: 0 });

/**
 * A section of the page.
 * @param {string} heading
 * @param {readonly Piece[]} body
 * @returns {readonly Piece[]}  empty where the body is
 */
function section(heading, body) {
  return body.length === 0 ? [] : [`<section><h2>${heading}</h2>`, ...body, "</section>"];
}

/**
 * An entry of the inspector: its subject, its heading and its body.
 * @param {InspectorEntry} entry
 * @param {Numbering} numbering
 * @returns {readonly Piece[]}
 */
function entryPieces({ subject, text, children }, numbering) {
  const title = text === undefined ? "" : `<div class="title">${textHtml(text)}</div>`;
  return [
    `<section id="${numbering.entries.get(subject)}"><h3>${textHtml(subject)}</h3>${title}`,
    ...(children ?? []).map(atTop),
    "</section>",
  ];
}

/**
 * Everything a document holds, as the page's body has it: the sections Header, Tabs, Inspector, Legends and Footer,
 * each absent where its list is, or one line where the document holds nothing in the five; then, for what stands deeper
 * than LEVELS, the section Drawn apart, with a link each way. Pure.
 * @param {Tree} document  a valid document
 * @param {Numbering} numbering  its own
 * @returns {string}  HTML
 */
export function drawBody(document, numbering) {
  /** @type {string[]} */
  const out = [];
  /** @type {BoardElement[]} */
  const apart = [];
  /**
   * Writes pieces in their order, each child drawn in its place, and lists what stands too deep.
   * @param {readonly Piece[]} pieces
   */
  const write = (pieces) => {
    // The next piece is the last of the list, so that what a child is drawn as is written before what follows it.
    const work = pieces.toReversed();
    for (let piece = work.pop(); piece !== undefined; piece = work.pop()) {
      if (typeof piece === "string") {
        out.push(piece);
      } else if (piece.level > LEVELS) {
        const { key } = piece.element;
        out.push(
          `<div class="el leaf" id="${cutId(numbering, key)}"><div class="word">${linkTo(numbering, key)} ` +
            `${said("is drawn apart, below")}</div></div>`,
        );
        apart.push(piece.element);
      } else {
        const { element, level, orbits } = piece;
        const drawn = drawElement(element, { numbering, level, orbits });
        for (let index = drawn.length - 1; index >= 0; index -= 1) {
          work.push(/** @type {Piece} */ (drawn[index]));
        }
      }
    }
  };

  const sections = [
    ...section("Header", (document.header ?? []).map(atTop)),
    ...section("Tabs", (document.tabs ?? []).map(atTop)),
    ...section(
      "Inspector",
      (document.inspector ?? []).flatMap((entry) => entryPieces(entry, numbering)),
    ),
    ...section("Legends", (document.legends ?? []).map(atTop)),
    ...section("Footer", (document.footer ?? []).map(atTop)),
  ];
  write(sections.length === 0 ? [`<p>${said("The document holds no element.")}</p>`] : sections);

  if (apart.length > 0) {
    out.push("<section><h2>Drawn apart</h2>");
    // The list grows while it is walked: what is drawn apart may itself be cut.
    for (const element of apart) {
      const back = `<a href="#${cutId(numbering, element.key)}">${said("Where it stands")}</a>`;
      write([`<section><div>${back}</div>`, atTop(element), "</section>"]);
    }
    out.push("</section>");
  }
  return out.join("");
}

/**
 * The id of the line that stands where an element drawn apart would: c, with the number of the element's own id.
 * @param {Numbering} numbering
 * @param {string} key
 * @returns {string}
 */
function cutId(numbering, key) {
  return `c${idOf(numbering, key).slice(1)}`;
}
