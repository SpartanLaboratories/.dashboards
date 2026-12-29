// A problem of a document as a command prints it.

/** @import { Problem } from "../elements/types.js" */

/**
 * A problem of a document, as one line under the line that names the document: its rule or the schema's keyword, its
 * place and its words. Pure.
 * @param {Problem} problem
 * @returns {string}
 */
export function problemLine({ keyword, rule, at, message }) {
  return `  ${keyword ?? rule} at ${at === "" ? "the document" : at}: ${message}`;
}
