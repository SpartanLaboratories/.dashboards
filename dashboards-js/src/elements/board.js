// The constructor of the top level of a board-elements/1 document: one board as elements. It is named for the schema
// it writes. It is pure.
import { build } from "./build.js";

/** @import { Tree } from "./types.js" */

/**
 * A board-elements/1 document: one board, its title and its lists of elements.
 * @param {Omit<Tree, "schema">} fields  the board's kind, one of the board kind ids, its title, and its header, tabs,
 *   inspector, legends and footer; no schema, which the constructor writes itself. An entry of tabs is a Tab, one of
 *   legends a Legend, and an inspector entry is { subject, text?, children? }
 * @returns {Tree}  a frozen plain value: schema first, then kind, title and the lists in the schema's order, none
 *   written when it is left out
 * @throws {TypeError} for an argument that breaks the form of the top level, naming the field: a kind outside the
 *   board kind ids, a missing title, a schema, an entry of tabs that is no Tab or of legends that is no Legend, or an
 *   inspector entry with no subject among them.
 */
export function boardElements(fields) {
  return /** @type {Tree} */ (build("boardElements", fields));
}
