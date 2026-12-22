// Holds src/elements/placements.js: the 4 constructors of a placement and their whole numbers.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { canvas, column, grid, wrap } from "../../../src/elements/placements.js";

describe("src/elements/placements.js", () => {
  it("writes a column and a wrap as their kind alone", () => {
    assert.deepEqual(column(), { kind: "column" });
    assert.deepEqual(column({}), { kind: "column" });
    assert.deepEqual(wrap(), { kind: "wrap" });
    assert.deepEqual(wrap({}), { kind: "wrap" });
    assert.ok(Object.isFrozen(column()) && Object.isFrozen(wrap()));
  });

  it("holds a grid's columns and a canvas's width and height to whole numbers of 1 or more", () => {
    assert.deepEqual(grid({ columns: 3 }), { kind: "grid", columns: 3 });
    assert.deepEqual(canvas({ height: 4, width: 5 }), { kind: "canvas", width: 5, height: 4 });
    assert.throws(() => grid(/** @type {any} */ ({})), { name: "TypeError", message: /^grid: the "columns" field/ });
    assert.throws(() => grid({ columns: 0 }), {
      name: "TypeError",
      message: /^grid: the "columns" field must be a whole/,
    });
    assert.throws(() => grid({ columns: 1.5 }), { name: "TypeError", message: /^grid: the "columns"/ });
    assert.throws(() => canvas(/** @type {any} */ ({ width: 5 })), {
      name: "TypeError",
      message: /^canvas: the "height" field/,
    });
    assert.throws(() => canvas({ width: 0, height: 1 }), { name: "TypeError", message: /^canvas: the "width"/ });
  });

  it("refuses a field a placement does not take", () => {
    assert.throws(() => wrap(/** @type {any} */ ({ gap: 2 })), {
      name: "TypeError",
      message: /^wrap: the "gap" field is not a field of wrap$/,
    });
    assert.throws(() => column(/** @type {any} */ ({ kind: "column" })), {
      name: "TypeError",
      message: /^column: the "kind" field is not a field of column$/,
    });
    assert.throws(() => grid(/** @type {any} */ ({ columns: 2, rows: 2 })), { name: "TypeError", message: /"rows"/ });
  });
});
