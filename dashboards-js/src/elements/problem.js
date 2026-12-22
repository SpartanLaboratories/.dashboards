// A problem of a document, and the places it names. A problem is a frozen plain object of one of two forms, a schema
// problem or a rule problem, the other's member absent; its place is a JSON Pointer (RFC 6901). Every function here is
// pure.
import { describeReceived } from "./refusal.js";

/** @typedef {import("./types.js").SchemaProblem} SchemaProblem */
/** @typedef {import("./types.js").RuleProblem} RuleProblem */

/**
 * Whether a text is a JSON Pointer: "", or segments that each begin with '/' and write '~' only as ~0 or ~1.
 * @param {unknown} text
 * @returns {boolean}
 */
export function isPointer(text) {
  if (typeof text !== "string") {
    return false;
  }
  if (text !== "" && !text.startsWith("/")) {
    return false;
  }
  // One pass over the text, with no regular expression, so that the place of an element nested very deep costs no
  // stack.
  for (let tilde = text.indexOf("~"); tilde !== -1; tilde = text.indexOf("~", tilde + 1)) {
    const next = text[tilde + 1];
    if (next !== "0" && next !== "1") {
      return false;
    }
  }
  return true;
}

/**
 * The place below another, as a JSON Pointer: each segment after the last, with '~' written ~0 and '/' written ~1.
 * @param {string} at  a JSON Pointer
 * @param {...(string | number)} segments  the names and indexes below it, unescaped
 * @returns {string}
 */
export function pointerTo(at, ...segments) {
  let place = at;
  for (const segment of segments) {
    place = `${place}/${String(segment).replaceAll("~", "~0").replaceAll("/", "~1")}`;
  }
  return place;
}

/**
 * Checks the arguments of a problem's builder.
 * @param {string} builder  the builder's name
 * @param {string} idName  the name of its first argument
 * @param {unknown} id
 * @param {unknown} at
 * @param {unknown} message
 * @returns {void}
 * @throws {TypeError} for an id that is no string or is empty, an at that is no JSON Pointer, or a message that is no
 *   string.
 */
function checkArguments(builder, idName, id, at, message) {
  if (typeof id !== "string" || id === "") {
    throw new TypeError(
      `${builder}: the "${idName}" argument must be a string that is not empty. Received ${describeReceived(id)}`,
    );
  }
  if (!isPointer(at)) {
    throw new TypeError(`${builder}: the "at" argument must be a JSON Pointer. Received ${describeReceived(at)}`);
  }
  if (typeof message !== "string") {
    throw new TypeError(
      `${builder}: the "message" argument must be of type string. Received ${describeReceived(message)}`,
    );
  }
}

/**
 * A requirement of the schema that a document breaks. It is pure.
 * @param {string} keyword  the schema keyword that refuses the value
 * @param {string} at  the place of the value, a JSON Pointer
 * @param {string} message  what was found there, for a person
 * @returns {SchemaProblem}  a frozen plain object with keyword, at and message, and no rule
 * @throws {TypeError} for a keyword that is no string or is empty, an at that is no JSON Pointer, or a message that is
 *   no string: a defect of the caller.
 */
export function schemaProblem(keyword, at, message) {
  checkArguments("schemaProblem", "keyword", keyword, at, message);
  return Object.freeze({ keyword, at, message });
}

/**
 * A break of a rule beyond the schema: one of the contract's rules, or one of a kind's code, with an id of its
 * choosing, lower case with hyphens. That form is the caller's convention: the id is checked only to be a string that
 * is not empty. It is pure.
 * @param {string} rule  the rule's id
 * @param {string} at  the place of the break, a JSON Pointer
 * @param {string} message  what was found there, for a person
 * @returns {RuleProblem}  a frozen plain object with rule, at and message, and no keyword
 * @throws {TypeError} for a rule that is no string or is empty, an at that is no JSON Pointer, or a message that is no
 *   string: a defect of the caller.
 */
export function ruleProblem(rule, at, message) {
  checkArguments("ruleProblem", "rule", rule, at, message);
  return Object.freeze({ rule, at, message });
}
