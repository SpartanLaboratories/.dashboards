// The data the component tests of the org work board share: data documents of a few fields, and what a board is drawn
// from, made from one. It holds no expected value.
import assert from "node:assert/strict";
import { boardsOf, placeOf } from "../../../../src/boards/org-work-board/places.js";
import { readOrgBoard } from "../../../../src/boards/org-work-board/read.js";

/** @typedef {import("../../../../src/boards/org-work-board/types.js").OrgWorkBoard} OrgWorkBoard */
/** @typedef {import("../../../../src/boards/parts.js").Place} Place */
/** @typedef {import("../../../../src/boards/runs/inspector.js").Inspected} Inspected */

/** The organization of the tests' boards. */
export const ORG = "o";

/**
 * A data document of the organization.
 * @param {object} [fields]  its fields beside schema and organization, none when left out
 * @returns {object}
 */
export function orgData(fields = {}) {
  return { schema: "org-work-board/2", organization: ORG, ...fields };
}

/**
 * The entry of a repository.
 * @param {string} name
 * @param {object} [fields]  its fields beside owner and name, none when left out
 * @param {string} [owner]  the organization when left out
 * @returns {object}
 */
export function repositoryData(name, fields = {}, owner = ORG) {
  return { owner, name, ...fields };
}

/**
 * The work-board data of a repository.
 * @param {string} repo  <owner>/<name>
 * @param {object} [fields]  its fields beside schema and repo, none when left out
 * @returns {object}
 */
export function boardData(repo, fields = {}) {
  return { schema: "work-board/1", repo, ...fields };
}

/**
 * The model of a data document.
 * @param {object} [fields]  its fields beside schema and organization, none when left out
 * @returns {OrgWorkBoard}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function modelOf(fields = {}) {
  const outcome = readOrgBoard(orgData(fields));
  assert.ok(outcome.success, outcome.success ? undefined : JSON.stringify(outcome.problems));
  return outcome.value;
}

/**
 * The model of a data document, the place of a display of every repository, and what each repository is drawn from.
 * @param {object} [fields]  its fields beside schema and organization, none when left out
 * @returns {{ readonly model: OrgWorkBoard; readonly place: Place; readonly boards: ReadonlyMap<string, Inspected> }}
 * @throws {assert.AssertionError} for a document with a problem
 */
export function boardsFrom(fields = {}) {
  const model = modelOf(fields);
  const place = placeOf(model);
  return { model, place, boards: boardsOf(model, place) };
}
