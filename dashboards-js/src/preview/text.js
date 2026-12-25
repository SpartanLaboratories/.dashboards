// Every string of a document made safe to write: into the page's text, into an attribute, and into a line for a
// terminal. No string that passes through here can become a tag, an attribute or a control character, and a character
// that cannot be seen is written as its code point, so that a reader sees it is there. Every function is pure and takes
// any string, a lone surrogate among them.
import { NAME } from "./bounds.js";

// What cannot be seen, or would change what stands beside it: the controls but the tab and the line feed (the C0
// controls, delete and the C1 controls), the byte order mark, the characters that turn the direction of a text (the
// embeddings and overrides U+202A to U+202E and the isolates U+2066 to U+2069), a surrogate with no pair, and the
// characters Unicode keeps for no use. With the u flag a pair of surrogates is one character and is never split.
const UNSHOWN =
  //language=RegExp
  /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\uFEFF\u202A-\u202E\u2066-\u2069\p{Surrogate}\p{Noncharacter_Code_Point}]/u;
// The same, for every such character of a text.
const EACH_UNSHOWN = new RegExp(UNSHOWN.source, "gu");

// The five characters HTML gives a meaning in a text or in an attribute's value.
//language=RegExp
const MARKUP = /[&<>"']/gu;
// Each of the five, with the entity written for it.
/** @type {ReadonlyMap<string, string>} */
const ESCAPES = new Map([
  ["&", "&amp;"],
  ["<", "&lt;"],
  [">", "&gt;"],
  ['"', "&quot;"],
  ["'", "&#39;"],
]);

// A run of white space.
//language=RegExp
const SPACES = /\s+/gu;

/**
 * A text with the characters HTML gives a meaning written as entities.
 * @param {string} text
 * @returns {string}
 */
function escaped(text) {
  return text.replace(MARKUP, (character) => /** @type {string} */ (ESCAPES.get(character)));
}

/**
 * A character's code point, as U+ and four digits or more, in capitals.
 * @param {string} character
 * @returns {string}
 */
function codePoint(character) {
  return `U+${Number(character.codePointAt(0)).toString(16).toUpperCase().padStart(4, "0")}`;
}

/**
 * Whether every character of a text can be seen: none is a control other than a tab or a line feed, the byte order
 * mark, a character that turns the text's direction, a lone surrogate or a noncharacter. Pure.
 * @param {string} text
 * @returns {boolean}
 */
export function isShown(text) {
  return !UNSHOWN.test(text);
}

/**
 * A text as HTML: in a bdi element, so that its direction moves nothing beside it, its markup characters escaped, its
 * tabs and line feeds kept, and each character that cannot be seen as its code point in a span of the class ch. Pure.
 * @param {string} text
 * @returns {string}
 */
export function textHtml(text) {
  const shown = escaped(text).replace(EACH_UNSHOWN, (character) => `<span class="ch">${codePoint(character)}</span>`);
  return `<bdi>${shown}</bdi>`;
}

/**
 * A text as one line with no markup, for a terminal: each character that cannot be seen, and each line feed, as its
 * code point in square brackets. It is not escaped for HTML. Pure.
 * @param {string} text
 * @returns {string}
 */
export function plainText(text) {
  return text.replace(EACH_UNSHOWN, (character) => `[${codePoint(character)}]`).replaceAll("\n", "[U+000A]");
}

/**
 * A text as one line for an attribute's value in double quotes, for the page's title or for a text of an SVG: as
 * plainText has it, its markup characters escaped. Pure.
 * @param {string} text
 * @returns {string}
 */
export function attributeText(text) {
  return escaped(plainText(text));
}

/**
 * A text cut to a name's length: each run of white space as one space, none at either end, and, where it is longer than
 * NAME code points, its first NAME - 1 and an ellipsis. No character is halved. It is not escaped. Pure.
 * @param {string} text
 * @returns {string}  empty for a text of white space alone
 */
export function shorten(text) {
  const line = text.replace(SPACES, " ").trim();
  // A code point is one or two units of a string, so these units hold NAME + 1 of them where the line does, and a line
  // of any length is walked no further.
  const points = [...line.slice(0, 2 * (NAME + 1))];
  return points.length > NAME ? `${points.slice(0, NAME - 1).join("")}…` : line;
}
