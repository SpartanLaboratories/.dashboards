// Holds src/boards/runs/context.js: the lines the Context's Cards share, each under the key it is given.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Group } from "../../../../src/elements/elements.js";
import {
  boardLines,
  countLine,
  documentLine,
  roadmapLines,
  unscheduledLines,
} from "../../../../src/boards/runs/context.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf, modelOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */
/** @typedef {import("../../../../src/boards/runs/types.js").WorkBoard} WorkBoard */
/** @typedef {import("../../../../src/boards/parts.js").Place} Place */

/**
 * The lines of a board, in a Group of the test's own.
 * @param {(key: string, model: WorkBoard, place: Place) => readonly BoardElement[]} make
 * @param {string} key
 * @param {object} fields
 */
function linesOf(make, key, fields) {
  const { model, place } = boardOf(fields);
  return Group({ key: "test", children: make(key, model, place) });
}

describe("src/boards/runs/context.js", () => {
  it("lists the roadmap with each item's state", () => {
    const items = [
      { issue: 2, title: "The `two`", state: "OPEN" },
      { issue: 3, state: "CLOSED", stateReason: "NOT_PLANNED" },
      { issue: 4, repo: "o/lib", title: "Four", state: "CLOSED" },
      { issue: 5 },
    ];
    const rows = [{ issue: 2, board: "2-b/dashboard.html" }];
    const roadmap = linesOf(roadmapLines, "context/roadmap", {
      rows,
      roadmap: [{ issue: 1, title: "One", items }],
    });
    assert.deepEqual(lines(roadmap), [
      "#1 One",
      "#2 The two open",
      "#3 closed · not planned",
      "lib#4 Four closed",
      "#5",
    ]);
    assert.deepEqual(keys(roadmap), [
      "context/roadmap/#1",
      "context/roadmap/#1/#2",
      "context/roadmap/#1/#3",
      "context/roadmap/#1/o/lib#4",
      "context/roadmap/#1/#5",
    ]);
    assert.equal(at("context/roadmap/#1", roadmap).subject, "o/r#1");
    assert.equal(at("context/roadmap/#1/o/lib#4", roadmap).subject, "o/lib#4");
    assert.deepEqual(at("context/roadmap/#1/#2/title", roadmap).action, {
      kind: "openBoard",
      board: "o/r/docs/plans/2-b/plan.json",
    });
  });

  it("lists the issues on no roadmap with their system's colour and their labels", () => {
    const unscheduled = linesOf(unscheduledLines, "context/unscheduled", {
      systems: [{ slug: "a", slot: 3 }],
      unscheduled: [{ issue: 5, title: "Five", labels: ["bug", "good first issue"], system: "a" }, { issue: 6 }],
    });
    assert.deepEqual(lines(unscheduled), ["#5 Five bug · good first issue", "#6"]);
    assert.deepEqual(keys(at("context/unscheduled/#5", unscheduled)), [
      "context/unscheduled/#5/system",
      "context/unscheduled/#5/number",
      "context/unscheduled/#5/title",
      "context/unscheduled/#5/labels",
    ]);
    assert.equal(at("context/unscheduled/#5/system", unscheduled).tone, "system-3");
    assert.equal(at("context/unscheduled/#6/system", unscheduled).tone, undefined);
    assert.equal(at("context/unscheduled/#6", unscheduled).subject, "o/r#6");
  });
  it("lists the Rows it is given", () => {
    const rows = [
      { issue: 1, title: "One", board: "1-a/dashboard.html" },
      { issue: 2, title: "Two" },
    ];
    const boards = linesOf((key, model, place) => boardLines(key, model.rows, place), "k", { rows });
    assert.deepEqual(keys(boards), ["k/#1", "k/#2"]);
    assert.deepEqual(lines(boards), ["#1 One issue board", "#2 Two issue board"]);
    assert.equal(at("k/#2", boards).subject, "o/r#2");
  });

  it("says an entry's own state where asked", () => {
    const items = [{ issue: 2, state: "CLOSED", stateReason: "NOT_PLANNED" }];
    const fields = { roadmap: [{ issue: 1, title: "One", state: "OPEN", items }] };
    const asked = linesOf((key, model, place) => roadmapLines(key, model, place, { entryStates: true }), "k", fields);
    assert.deepEqual(lines(asked), ["#1 One open", "#2 closed · not planned"]);
    assert.equal(wordsOf(at("k/#1/state", asked)), "open");
    assert.deepEqual(lines(linesOf(roadmapLines, "k", fields)), ["#1 One", "#2 closed · not planned"]);
  });

  it("counts with or without a time", () => {
    const counted = countLine("k", "2 items", undefined);
    assert.deepEqual([counted?.key, lines(counted)], ["k/count", ["2 items"]]);
    const { asOf } = modelOf({ asOf: "2027-03-12T08:15:00Z" });
    assert.deepEqual(lines(countLine("k", "2 items", asOf)), ["2 items", "2027-03-12T08:15:00Z"]);
  });

  it("names a document that opens nothing", () => {
    const line = documentLine("k", "A document", undefined, "what it is");
    assert.deepEqual(lines(line), ["A document", "what it is"]);
    assert.equal(at("k/name", line).action, undefined);
  });
});
