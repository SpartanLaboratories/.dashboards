// What the drawing of every kind shares: the box of an element, with its marks, its facts and its words, in its two
// shapes, a leaf that holds no other element and a holder; the children still to be drawn; and the names of a newer
// document, read as their defaults and said. What it writes is HTML, in which every string of the document has gone
// through text.js. Every function is pure and total over a valid document.
import { FORMS } from "../elements/forms.js";
import { CORNERS, HEADS, STATES, TEXT_ROLES, TONES } from "../elements/names.js";
import { RINGS } from "./bounds.js";
import { idOf, linkTo, subjectHtml } from "./numbering.js";
import { attributeText, isShown, textHtml } from "./text.js";

/** @import { Action, BoardElement, Mark, State, Tone } from "../elements/types.js" */
/** @import { Numbering } from "./numbering.js" */
/** @import { Outline } from "./page-script.js" */

//region What a drawer takes and gives
/**
 * An element still to be drawn, with the level it stands at, counted from 1, and the number of Orbits it stands in.
 * @typedef {{ readonly element: BoardElement; readonly level: number; readonly orbits: number }} Child
 */

/**
 * What a drawer gives: written HTML, or a child to draw in its place.
 * @typedef {string | Child} Piece
 */

/**
 * Where an element is drawn: the numbering of its document, the level it stands at, counted from 1, and the number of
 * Orbits it stands in.
 * @typedef {{ readonly numbering: Numbering; readonly level: number; readonly orbits: number }} Place
 */

/**
 * What a box says of its element whatever its kind: its id; the tone it is drawn in; the classes of its tone, its state
 * and its marks; the marks that decorate it, as HTML; and its notes, the facts and the words, as HTML.
 * @typedef {{
 *   readonly id: string;
 *   readonly tone: Tone;
 *   readonly classes: string;
 *   readonly marks: string;
 *   readonly notes: string;
 * }} About
 */
//endregion

//region Words and names
/**
 * Words of the page itself, set apart from the document's. Pure.
 * @param {string} html
 * @returns {string}  HTML
 */
export function said(html) {
  return `<span class="said">${html}</span>`;
}

/**
 * Facts of an element, which the page's checkbox shows and hides. Pure.
 * @param {readonly string[]} facts  each as HTML
 * @returns {string}  HTML
 */
export function factHtml(facts) {
  return `<span class="fact">${facts.join(" · ")}</span>`;
}

/**
 * A named value as the page draws it: the value where its list holds it, else the fallback. Pure.
 * @template {string} T
 * @param {string | undefined} value
 * @param {readonly string[]} names  the names the page knows
 * @param {T} fallback
 * @returns {T}
 */
export function nameOr(value, names, fallback) {
  return value !== undefined && names.includes(value) ? /** @type {T} */ (value) : fallback;
}

/**
 * A tone as the page draws it: the tone where the token sets hold it, else the fallback. Pure.
 * @param {string | undefined} value
 * @param {Tone} fallback
 * @returns {Tone}
 */
export function toneOr(value, fallback) {
  return nameOr(value, TONES, fallback);
}

/**
 * A named value as the page says it: the name drawn, and, where the document gives a name the page does not know, that
 * name with what is drawn for it. Pure.
 * @param {string | undefined} value  the name the document gives, if it gives one
 * @param {string} drawn  the name that is drawn
 * @returns {string}  HTML
 */
export function nameHtml(value, drawn) {
  return value === undefined || value === drawn
    ? drawn
    : `${textHtml(value)}, a name this page does not know, drawn as ${drawn}`;
}
//endregion

//region Marks, facts and words of an element
// The named field of a kind that its facts name only when the page does not know the name given.
/** @typedef {{ readonly field: string; readonly names: readonly string[]; readonly drawn: string }} NamedField */
/** @type {ReadonlyMap<string, NamedField>} */
const NAMED = new Map([
  ["Box", { field: "corners", names: CORNERS, drawn: "square" }],
  ["Text", { field: "role", names: TEXT_ROLES, drawn: "body" }],
  ["Line", { field: "heads", names: HEADS, drawn: "none" }],
]);

/**
 * The marks of an element that the page knows, in their order. Pure.
 * @param {BoardElement} element
 * @returns {readonly Mark[]}
 */
export function knownMarks(element) {
  return (element.marks ?? []).filter(({ kind }) => FORMS.get(kind)?.group === "mark");
}

/**
 * The marks that decorate a box, each a span: rings one outside another, and a fill behind the words. An Arrow and a
 * Tracer are connectors, and decorate nothing.
 * @param {readonly Mark[]} marks
 * @param {Tone} tone  the element's, for a mark that names none
 * @returns {string}  HTML, empty where no mark decorates
 */
function decoration(marks, tone) {
  let rings = 0;
  /** @type {string[]} */
  const spans = [];
  for (const mark of marks) {
    const own = toneOr(mark.tone, tone);
    if (mark.kind === "Arrow" || mark.kind === "Tracer") {
      continue;
    }
    // Every mark but a FillPulse has a ring, which stands still for a Ring alone; a FillPulse and a FullPulse have a
    // fill.
    if (mark.kind !== "FillPulse") {
      const pulse = mark.kind === "Ring" ? "" : " pulse";
      spans.push(`<span class="mark ring${pulse} t-${own}" style="--n:${Math.min(rings, RINGS)}"></span>`);
      rings += 1;
    }
    if (mark.kind === "FillPulse" || mark.kind === "FullPulse") {
      spans.push(`<span class="mark fill pulse t-${own}"></span>`);
    }
  }
  return spans.join("");
}

/**
 * What choosing an element does, in words.
 * @param {Action} action
 * @param {Numbering} numbering
 * @returns {string | undefined}  HTML; undefined for an action the page does not know
 */
function actionWords(action, numbering) {
  switch (action.kind) {
    case "select":
      return `Selects ${action.keys.map((key) => subjectHtml(numbering, key)).join(", ")}`;
    case "showTab":
      return `Shows the Tab ${linkTo(numbering, action.target)}`;
    case "toggle":
      return `Shows or hides ${linkTo(numbering, action.target)}`;
    case "setSwitch":
      return `Sets ${linkTo(numbering, action.target)} ${action.on ? "on" : "off"}`;
    case "openBoard":
      return `Opens the board ${textHtml(action.board)}`;
    case "openLink": {
      const { href } = action;
      // An address is linked only where it holds no character the page marks as one that cannot be seen, and a browser
      // takes it as an address. The contract's pattern already keeps it to http and https.
      return isShown(href) && URL.canParse(href)
        ? `Opens <a href="${attributeText(href)}" rel="noreferrer">${textHtml(href)}</a>`
        : `Opens ${textHtml(href)}`;
    }
    case "openFile":
      return `Opens the file ${textHtml(action.path)}`;
    default:
      return undefined;
  }
}

/**
 * What a box says of its element whatever its kind. A mark's tone is its own, or, where it names none or one the page
 * does not know, the tone the element is drawn in. Pure.
 * @param {BoardElement} element  of a kind the page knows
 * @param {Numbering} numbering
 * @returns {About}
 */
export function aboutElement(element, numbering) {
  const id = idOf(numbering, element.key);
  const tone = toneOr(element.tone, "neutral");
  const state = nameOr(element.state, STATES, /** @type {State} */ ("live"));
  const known = knownMarks(element);
  const marks = decoration(known, tone);

  const facts = [
    element.kind,
    `key ${textHtml(element.key)}`,
    `tone ${nameHtml(element.tone, tone)}`,
    nameHtml(element.state, state),
  ];
  const named = NAMED.get(element.kind);
  if (named !== undefined) {
    const value = /** @type {{ readonly [field: string]: string | undefined }} */ (/** @type {unknown} */ (element))[
      named.field
    ];
    if (value !== undefined && !named.names.includes(value)) {
      facts.push(`${named.field} ${nameHtml(value, named.drawn)}`);
    }
  }
  if (element.subject !== undefined) {
    facts.push(`subject ${subjectHtml(numbering, element.subject)}`);
  }
  // An Image is a stand-in: its box is as large as the picture, so its text stands under it.
  const words = element.kind === "Image" ? [`${said("Image")} ${textHtml(element.text)}`] : [];
  for (const mark of known) {
    facts.push(`${mark.kind} ${nameHtml(mark.tone, toneOr(mark.tone, tone))}`);
    if (mark.kind === "Arrow") {
      words.push(`Arrow to ${linkTo(numbering, mark.to)}`);
    } else if (mark.kind === "Tracer") {
      words.push(`${textHtml(mark.text)}, drawn from ${linkTo(numbering, mark.to)}`);
    }
  }
  const action = element.action && actionWords(element.action, numbering);
  if (action !== undefined) {
    words.push(action);
  }

  const toned = tone === "neutral" ? "" : " toned";
  const planned = state === "planned" ? " planned" : "";
  const marked = marks === "" ? "" : " marked";
  const wordsHtml = words.map((word) => `<div class="word">${word}</div>`).join("");
  return Object.freeze({
    id,
    tone,
    classes: `t-${tone}${toned}${planned}${marked}`,
    marks,
    notes: `<div class="notes">${factHtml(facts)}${wordsHtml}</div>`,
  });
}
//endregion

//region The two shapes and the children
/**
 * An element that holds no other: its box, and its notes under it, so that a small box never breaks its words. Pure.
 * @param {BoardElement} element  of a kind the page knows
 * @param {Place} place
 * @param {string} inner  what the box holds, as HTML
 * @param {{ readonly look?: string; readonly broad?: boolean; readonly outline?: Outline }} [form]  look: classes of
 *   the box beside its kind's, beginning with a space; broad: whether it takes the width there is; outline: what is
 *   drawn in it where that does not fill it, for the connectors that end there
 * @returns {readonly Piece[]}
 */
export function leaf(element, place, inner, { look = "", broad = false, outline = "" } = {}) {
  const { id, classes, marks, notes } = aboutElement(element, place.numbering);
  const kind = element.kind.toLowerCase();
  const drawn = outline === "" ? "" : ` data-outline="${outline}"`;
  return [
    `<div class="el leaf${broad ? " broad" : ""}"><div class="box k-${kind}${look} ${classes}" id="${id}"${drawn}>` +
      `${marks}${inner}</div>${notes}</div>`,
  ];
}

/**
 * An element that holds others, or a bar with its entries: its title, its notes and its body, in one box. Pure.
 * @param {BoardElement} element  of a kind the page knows
 * @param {Place} place
 * @param {string | undefined} title  as HTML; undefined for none
 * @param {readonly Piece[]} body
 * @param {string} [look]  classes of the box beside its kind's, beginning with a space
 * @returns {readonly Piece[]}
 */
export function holder(element, place, title, body, look = "") {
  const { id, classes, marks, notes } = aboutElement(element, place.numbering);
  const heading = title === undefined ? "" : `<div class="title">${title}</div>`;
  return [
    `<div class="el box k-${element.kind.toLowerCase()}${look} ${classes}" id="${id}">${marks}${heading}${notes}`,
    ...body,
    "</div>",
  ];
}

/**
 * An element as a child of the one drawn at a place: one level deeper, in as many Orbits. Pure.
 * @param {BoardElement} element
 * @param {Place} place  the holder's
 * @returns {Child}
 */
export function childOf(element, place) {
  return { element, level: place.level + 1, orbits: place.orbits };
}

/**
 * The children of an element, in one body. Pure.
 * @param {readonly BoardElement[] | undefined} list
 * @param {Place} place  the holder's
 * @param {{ readonly look?: string; readonly style?: string }} [form]  look: classes of the body, beginning with a
 *   space; style: the value of its style attribute, of numbers alone
 * @returns {readonly Piece[]}  empty where there are no children
 */
export function childrenOf(list, place, { look = "", style } = {}) {
  if (list === undefined || list.length === 0) {
    return [];
  }
  const styled = style === undefined ? "" : ` style="${style}"`;
  return [`<div class="body${look}"${styled}>`, ...list.map((child) => childOf(child, place)), "</div>"];
}
//endregion
