// What the component tests of the issue board share: a data document of a few fields, its model, and the problems of
// one the reader refuses. It holds no expected value.
import assert from "node:assert/strict";
import { chainOf } from "../../../../src/boards/plan-board/chain.js";
import { readPlanBoard } from "../../../../src/boards/plan-board/read.js";
import { referencesOf } from "../../../../src/boards/plan-board/references.js";
import { ownScope, unitScope } from "../../../../src/boards/plan-board/run-parts.js";
import { standingOf } from "../../../../src/boards/plan-board/standing.js";

/** @typedef {import("../../../../src/boards/plan-board/types.js").Board} Board */
/** @typedef {import("../../../../src/boards/plan-board/types.js").PlanBoard} PlanBoard */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Row} Row */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Scope} Scope */

/** The repository of the tests' boards. */
export const REPO = "o/r";
/** The folder of the tests' boards. */
export const FOLDER = "docs/plans/1-a";

/**
 * A data document of issue 1.
 * @param {object} [fields]  its fields beside schema, repo, issue and folder, or in place of them
 * @returns {Readonly<Record<string, unknown>>}
 */
export function planData(fields = {}) {
  return { schema: "plan-board/1", repo: REPO, issue: 1, folder: FOLDER, ...fields };
}

/**
 * The model of a data document.
 * @param {object} [fields]  its fields beside those planData adds, none when left out
 * @returns {PlanBoard}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function modelOf(fields = {}) {
  const outcome = readPlanBoard(planData(fields));
  assert.ok(outcome.success, JSON.stringify(outcome));
  return outcome.value;
}

/**
 * The board of a data document, with its chain where its issue is a tracking issue.
 * @param {object} [fields]  its fields beside those planData adds, none when left out
 * @returns {Board}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function boardOf(fields = {}) {
  const model = modelOf(fields);
  const standing = standingOf(model);
  const refs = referencesOf(model, model.folder);
  /** @type {Board} */
  const board = { model, standing, place: refs.place, refs };
  return model.tracking ? { ...board, chain: chainOf(board) } : board;
}

/**
 * A Row of a board.
 * @param {Board} board
 * @param {string} [id]  a when left out
 * @returns {Row}
 * @throws {assert.AssertionError} for an id no Row has
 */
export function rowIn(board, id = "a") {
  const row = board.model.rows.find((one) => one.id === id);
  assert.ok(row !== undefined, `no Row ${id}`);
  return row;
}

/**
 * What the displays of a board's own run are drawn from, below the key wip.
 * @param {object} [fields]  the board's, as boardOf takes them
 * @returns {Scope}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function scopeOf(fields = {}) {
  return ownScope("wip", boardOf(fields));
}

/**
 * What the displays of a unit's run are drawn from, below its Card's key.
 * @param {object} fields  the board's, as boardOf takes them
 * @param {string} [id]  the id of the unit's Row
 * @returns {Scope}
 * @throws {assert.AssertionError} for a document with a problem, and for a unit with no mirror drawn
 */
export function unitScopeOf(fields, id = "a") {
  const board = boardOf(fields);
  const scope = unitScope(rowIn(board, id), `wip/unit/${id}`, board);
  assert.ok(scope !== undefined, `no run of ${id}`);
  return scope;
}

/**
 * The problems of a data document.
 * @param {unknown} document
 * @returns {readonly string[]}  the rule and the place of each
 * @throws {assert.AssertionError} for a document the reader takes
 */
export function faultsOf(document) {
  const outcome = readPlanBoard(document);
  assert.ok(!outcome.success, "the reader takes the document");
  return outcome.problems.map(({ rule, at }) => `${rule} at '${at}'`);
}
