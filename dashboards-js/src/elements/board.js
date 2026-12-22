// The constructor of the top level of a board-elements/1 document: one board as elements. It is named for the schema
// it writes. It is pure.
import { build } from "./build.js";

/** @import { Tree } from "./types.js" */

/**
 * A board-elements/1 document: one board, its title and its lists of elements. The constructor is pure. It takes plain
 * JSON alone: NaN and an infinity are refused, a field whose value is undefined is not written, and an entry of a list
 * that is undefined is refused. An entry of header, tabs, legends or footer is checked for its kind alone, then copied
 * and frozen as it is.
 * @param {Omit<Tree, "schema">} fields  the board's kind, one of the board kind ids, its title, and its header, tabs,
 *   inspector, legends and footer; no schema, which the constructor writes itself. An entry of tabs is a Tab, one of
 *   legends a Legend, and an inspector entry is { subject, text?, children? }
 * @returns {Tree}  a frozen plain object in the contract's JSON shape: schema first, "board-elements/1", then kind,
 *   title and the lists in the schema's order, none written when it is left out
 * @throws {TypeError} for an argument that breaks the form of the top level, naming the field: a kind outside the
 *   board kind ids, a missing title, a schema, an entry of header, tabs, legends or footer with no kind or of another
 *   kind than its list takes (an element; a Tab in tabs; a Legend in legends), an inspector entry with no subject, and
 *   a value that is no plain JSON among them.
 */
export function boardElements(fields) {
  return /** @type {Tree} */ (build("boardElements", fields));
}
