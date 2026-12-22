// The constructors of the 4 kinds of placement, one for each, named as the kind it writes. A placement is a Group's
// place: how it places its children. Each constructor takes one object of the placement's fields, kind aside, and
// returns a frozen plain value: kind first, then its fields in the schema's order. A column is a Group's default, which
// the Group leaves out. Every constructor is pure.
import { build } from "./build.js";

/** @import * as Types from "./types.js" */

/**
 * A column: one child under another, a Group's default. The constructor is pure.
 * @param {Omit<Types.ColumnPlacement, "kind">} [fields]  none: an argument, if given, is an empty object
 * @returns {Types.ColumnPlacement}  a frozen plain object in the contract's JSON shape, { kind: "column" }
 * @throws {TypeError} for an argument that is no object or that holds a field.
 */
export function column(fields) {
  return /** @type {Types.ColumnPlacement} */ (build("column", fields));
}

/**
 * A wrap: a wrapping line. The constructor is pure.
 * @param {Omit<Types.WrapPlacement, "kind">} [fields]  none: an argument, if given, is an empty object
 * @returns {Types.WrapPlacement}  a frozen plain object in the contract's JSON shape, { kind: "wrap" }
 * @throws {TypeError} for an argument that is no object or that holds a field.
 */
export function wrap(fields) {
  return /** @type {Types.WrapPlacement} */ (build("wrap", fields));
}

/**
 * A grid of columns. The constructor is pure.
 * @param {Omit<Types.GridPlacement, "kind">} fields  columns, a whole number of 1 or more
 * @returns {Types.GridPlacement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a grid, naming the field.
 */
export function grid(fields) {
  return /** @type {Types.GridPlacement} */ (build("grid", fields));
}

/**
 * A canvas of a set size: each child of the Group carries at, and may carry size (rule canvas-place, which the
 * validation checks). The constructor is pure.
 * @param {Omit<Types.CanvasPlacement, "kind">} fields  width and height, whole numbers of 1 or more
 * @returns {Types.CanvasPlacement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a canvas, naming the field.
 */
export function canvas(fields) {
  return /** @type {Types.CanvasPlacement} */ (build("canvas", fields));
}
