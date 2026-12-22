// The constructors of the 7 kinds of action, one for each, named as the kind it writes. An element carries one action
// at most. Each constructor takes one object of the action's fields, kind aside, and returns a frozen plain value: kind
// first, then its fields in the schema's order. Every value an action carries is written in it, so an action never
// needs the board's data. That a target names an element of the right kind is the validation's to check. Every
// constructor is pure.
import { build } from "./build.js";

/** @import * as Types from "./types.js" */

/**
 * A select action: replaces the selection with its keys.
 * @param {Omit<Types.SelectAction, "kind">} fields  keys, one selection key or more
 * @returns {Types.SelectAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a select action, naming the field.
 */
export function select(fields) {
  return /** @type {Types.SelectAction} */ (build("select", fields));
}

/**
 * A showTab action: shows the Tab whose key is target, in place of the one shown.
 * @param {Omit<Types.ShowTabAction, "kind">} fields  target, the Tab's key
 * @returns {Types.ShowTabAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a showTab action, naming the field.
 */
export function showTab(fields) {
  return /** @type {Types.ShowTabAction} */ (build("showTab", fields));
}

/**
 * A toggle action: shows or hides the body of the Disclosure whose key is target.
 * @param {Omit<Types.ToggleAction, "kind">} fields  target, the Disclosure's key
 * @returns {Types.ToggleAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a toggle action, naming the field.
 */
export function toggle(fields) {
  return /** @type {Types.ToggleAction} */ (build("toggle", fields));
}

/**
 * A setSwitch action: sets the Switch whose key is target to the position on.
 * @param {Omit<Types.SetSwitchAction, "kind">} fields  target, the Switch's key, and on, the position
 * @returns {Types.SetSwitchAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a setSwitch action, naming the field.
 */
export function setSwitch(fields) {
  return /** @type {Types.SetSwitchAction} */ (build("setSwitch", fields));
}

/**
 * An openBoard action: opens the board whose first data document has the key board in the index.
 * @param {Omit<Types.OpenBoardAction, "kind">} fields  board, the key of a data document, 160 characters or less
 * @returns {Types.OpenBoardAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of an openBoard action, naming the field.
 */
export function openBoard(fields) {
  return /** @type {Types.OpenBoardAction} */ (build("openBoard", fields));
}

/**
 * An openLink action: opens the address href.
 * @param {Omit<Types.OpenLinkAction, "kind">} fields  href, an absolute https: or http: address
 * @returns {Types.OpenLinkAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of an openLink action, naming the field.
 */
export function openLink(fields) {
  return /** @type {Types.OpenLinkAction} */ (build("openLink", fields));
}

/**
 * An openFile action: opens or names the file of the board's own repository at path.
 * @param {Omit<Types.OpenFileAction, "kind">} fields  path, the file's path in its repository
 * @returns {Types.OpenFileAction}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of an openFile action, naming the field.
 */
export function openFile(fields) {
  return /** @type {Types.OpenFileAction} */ (build("openFile", fields));
}
