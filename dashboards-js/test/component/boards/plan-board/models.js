// What the component tests of the issue board share: a data document of a few fields, its model, the Board of it with
// what is derived of it, a Row of one, the scopes the displays of a run are drawn from, the problems of a document the
// reader refuses, a JSON value with another put at a place in it, and two checks: that a document reads alike with a
// field left out, and that one is refused. It holds no expected value.
import assert from "node:assert/strict";
import { chainOf } from "../../../../src/boards/plan-board/chain.js";
import { classesOf } from "../../../../src/boards/plan-board/classes.js";
import { linesOf } from "../../../../src/boards/plan-board/footprint.js";
import { weighedOf } from "../../../../src/boards/plan-board/impact.js";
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
 * The board of a data document, with what the kind derives of it once: its test classes, its chain where its issue is
 * a tracking issue, what its consequences come to where it records any, and the lines its change touched where its
 * record holds them.
 * @param {object} [fields]  its fields beside those planData adds, none when left out
 * @returns {Board}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function boardOf(fields = {}) {
  const model = modelOf(fields);
  const standing = standingOf(model);
  const refs = referencesOf(model, model.folder);
  /** @type {Board} */
  const board = { model, standing, place: refs.place, refs, classes: classesOf(model) };
  const chain = model.tracking ? chainOf(board) : undefined;
  const weighed = weighedOf(model, standing, chain);
  const lines = linesOf(model, refs);
  return {
    ...board,
    ...(chain === undefined ? {} : { chain }),
    ...(weighed === undefined ? {} : { weighed }),
    ...(lines === undefined ? {} : { lines }),
  };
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
 * @throws {assert.AssertionError} for a document the reader takes
 */
function problemsIn(document) {
  const outcome = readPlanBoard(document);
  assert.ok(!outcome.success, "the reader takes the document");
  return outcome.problems;
}

/**
 * Where a data document is at fault.
 * @param {unknown} document
 * @returns {readonly string[]}  the rule and the place of each problem
 * @throws {assert.AssertionError} for a document the reader takes
 */
export function faultsOf(document) {
  return problemsIn(document).map(({ rule, at }) => `${rule} at '${at}'`);
}

/**
 * What is said of each problem of a data document.
 * @param {unknown} document
 * @returns {readonly string[]}
 * @throws {assert.AssertionError} for a document the reader takes
 */
export function messagesOf(document) {
  return problemsIn(document).map(({ message }) => message);
}

/**
 * A JSON value with another put at a place in it.
 * @param {unknown} value  the value, which is left as it was
 * @param {string} place  the names and the indexes that lead to the place, parted by points
 * @param {unknown} [held]  what stands there; left out, the field is taken away, and an entry out of its list
 * @returns {any}  a copy, sharing nothing with the value
 * @throws {assert.AssertionError} for a place that does not stand in the value
 */
export function placed(value, place, held) {
  const copy = structuredClone({ value });
  const names = ["value", ...place.split(".")];
  const last = names.pop() ?? "";
  /** @type {any} */
  let at = copy;
  for (const name of names) {
    assert.ok(typeof at[name] === "object" && at[name] !== null, `nothing at ${name} of ${place}`);
    at = at[name];
  }
  assert.ok(Object.hasOwn(at, last), `nothing at ${last} of ${place}`);
  if (held !== undefined) {
    at[last] = held;
  } else if (Array.isArray(at)) {
    at.splice(Number(last), 1);
  } else {
    delete at[last];
  }
  return copy.value;
}

/**
 * Checks, for each place of a table, that a document reads alike with the field there taken away, null, empty and
 * of white space alone.
 * @param {object} fields  the document's fields, as modelOf takes them
 * @param {readonly string[]} places
 * @throws {assert.AssertionError} for a place where it does not
 */
export function assertLeftOutAlike(fields, places) {
  for (const place of places) {
    const absent = modelOf(placed(fields, place));
    for (const empty of [null, "", " \t\n"]) {
      assert.deepEqual(modelOf(placed(fields, place, empty)), absent, `${place} as ${JSON.stringify(empty)}`);
    }
  }
}

/**
 * Checks that a document with one value put at a place is refused with one problem, of a rule, at that place.
 * @param {object} fields  the document's fields, as modelOf takes them
 * @param {string} rule
 * @param {Readonly<Record<string, unknown>>} values  the value to put at each place
 * @throws {assert.AssertionError} for a place where it is not
 */
export function assertRefused(fields, rule, values) {
  for (const [place, held] of Object.entries(values)) {
    const pointer = place.replaceAll(".", "/");
    assert.deepEqual(faultsOf(planData(placed(fields, place, held))), [`${rule} at '/${pointer}'`], place);
  }
}
