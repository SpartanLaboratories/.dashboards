// The constructors of the 7 kinds of action, one for each, named as the kind it writes. An element carries one action
// at most. Each constructor takes one object of the action's fields, kind aside, and returns a frozen plain value: kind
// first, then its fields in the schema's order. Every value an action carries is written in it, so an action never
// needs the board's data. That a target names an element of the right kind is the validation's to check. Every
// constructor is pure.
import { build } from "./build.js";

/** @import * as Types from "./types.js" */

/**
 * A select action: replaces the selection with its keys. The constructor is pure.
 * @param {Omit<Types.SelectAction, "kind">} fields  keys, one selection key or more, each a string that holds a
 *   character other than white space
 * @returns {Types.SelectAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a select action, naming the field.
 */
export function select(fields) {
  return /** @type {Types.SelectAction} */ (build("select", fields));
}

/**
 * A showTab action: shows the Tab whose key is target, in place of the one shown. The constructor is pure.
 * @param {Omit<Types.ShowTabAction, "kind">} fields  target, the Tab's key
 * @returns {Types.ShowTabAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a showTab action, naming the field.
 */
export function showTab(fields) {
  return /** @type {Types.ShowTabAction} */ (build("showTab", fields));
}

/**
 * A toggle action: shows or hides the body of the Disclosure whose key is target. The constructor is pure.
 * @param {Omit<Types.ToggleAction, "kind">} fields  target, the Disclosure's key
 * @returns {Types.ToggleAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a toggle action, naming the field.
 */
export function toggle(fields) {
  return /** @type {Types.ToggleAction} */ (build("toggle", fields));
}

/**
 * A setSwitch action: sets the Switch whose key is target to the position on. The constructor is pure.
 * @param {Omit<Types.SetSwitchAction, "kind">} fields  target, the Switch's key, and on, the position
 * @returns {Types.SetSwitchAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a setSwitch action, naming the field.
 */
export function setSwitch(fields) {
  return /** @type {Types.SetSwitchAction} */ (build("setSwitch", fields));
}

/**
 * An openBoard action: opens the board whose first data document has the key board in the index. The constructor is
 * pure.
 * @param {Omit<Types.OpenBoardAction, "kind">} fields  board, the key of a data document, <owner>/<repository>/<path>,
 *   at most 160 characters counted by code point: three segments or more, each of ASCII lower-case letters, digits,
 *   '.', '_' and '-' alone. Every segment but the last begins with a letter or a digit and does not end with '.'; the
 *   last, the file's name, begins with a letter or a digit and ends in .json. No segment is a name Windows reserves
 *   (con, prn, aux, nul, com1 to com9, lpt1 to lpt9) or begins with one followed by '.'. The repository's segment alone
 *   may instead be '!' and a name that begins with '.', '_' or '-', or that is a reserved name or begins with one
 *   followed by '.'; that name does not end with '.', and a '!' stands nowhere else
 * @returns {Types.OpenBoardAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an openBoard action, naming the field.
 */
export function openBoard(fields) {
  return /** @type {Types.OpenBoardAction} */ (build("openBoard", fields));
}

/**
 * An openLink action: opens the address href. The constructor is pure. Security: href is held to the https: and http:
 * schemes, so a javascript:, data: or file: address is refused.
 * @param {Omit<Types.OpenLinkAction, "kind">} fields  href, an absolute https: or http: address: https:// or http://,
 *   in lower case, then one character or more, none of them white space
 * @returns {Types.OpenLinkAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an openLink action, naming the field.
 */
export function openLink(fields) {
  return /** @type {Types.OpenLinkAction} */ (build("openLink", fields));
}

/**
 * An openFile action: opens or names the file of the board's own repository at path. The constructor is pure. Security:
 * path holds no '.' or '..' segment, no leading '/' and no backslash, so joined below the repository's root it names a
 * file under that root; it is not refused for a segment such as C:, so a renderer joins it below the root and never
 * resolves it on its own.
 * @param {Omit<Types.OpenFileAction, "kind">} fields  path, the file's path in its repository: segments of one
 *   character or more joined by '/', none of them '.' or '..', with no '/' at either end and no backslash
 * @returns {Types.OpenFileAction}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an openFile action, naming the field.
 */
export function openFile(fields) {
  return /** @type {Types.OpenFileAction} */ (build("openFile", fields));
}
