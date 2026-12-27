// The data that the component tests of the repository work board, of src/boards/runs/ and of what the boards share have
// in common: a repository's model made from a data document of a few fields. It holds no expected value.
import assert from "node:assert/strict";
import { forestOf } from "../../../../src/boards/runs/forest.js";
import { placeOf } from "../../../../src/boards/work-board/kind.js";
import { readWorkBoard } from "../../../../src/boards/runs/read.js";

/** @typedef {import("../../../../src/boards/runs/types.js").WorkBoard} WorkBoard */
/** @typedef {import("../../../../src/boards/runs/types.js").Row} Row */
/** @typedef {import("../../../../src/boards/runs/forest.js").Forest} Forest */
/** @typedef {import("../../../../src/boards/parts.js").Place} Place */

/** The repository of the tests' boards. */
export const REPO = "o/r";

/**
 * The model of a data document.
 * @param {object} [fields]  its fields beside schema and repo, none when left out
 * @returns {WorkBoard}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function modelOf(fields = {}) {
  const outcome = readWorkBoard({ schema: "work-board/1", repo: REPO, ...fields });
  assert.ok(outcome.success, JSON.stringify(outcome));
  return outcome.value;
}

/**
 * The model of a data document, with its tree and its place.
 * @param {object | undefined} fields  its fields beside schema and repo, none for undefined
 * @returns {{ readonly model: WorkBoard; readonly forest: Forest; readonly place: Place }}
 * @throws {assert.AssertionError} for a document with a problem, and for a tree nested too deep
 */
export function boardOf(fields) {
  const model = modelOf(fields);
  const forest = forestOf(model);
  assert.ok(forest !== undefined);
  return { model, forest, place: placeOf(model) };
}

/**
 * The model of one Row.
 * @param {object | undefined} fields  its fields beside its issue, 1, none for undefined
 * @returns {Row}
 * @throws {assert.AssertionError} for a Row with a problem
 */
export function rowOf(fields) {
  const [row] = modelOf({ rows: [{ issue: 1, ...fields }] }).rows;
  assert.ok(row !== undefined);
  return row;
}
