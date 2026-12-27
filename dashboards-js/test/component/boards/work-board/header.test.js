// Holds src/boards/work-board/header.js: what the board is, the header's facts, and that its six Tiles follow them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { headerOf } from "../../../../src/boards/work-board/header.js";
import { boardOf } from "../runs/models.js";
import { keys, lines, wordsOf } from "../trees.js";

/** @param {object} [fields] */
function headerFor(fields) {
  const { model, place } = boardOf(fields);
  return headerOf(model, place);
}

/** @param {object} fields */
const facts = (fields) => headerFor(fields).filter(({ key }) => key === "header/facts").flatMap(lines);

describe("src/boards/work-board/header.js", () => {
  it("says what the board is, then its facts, then its Tiles", () => {
    const header = headerFor({ generated: "2027-03-12", asOf: "2027-03-12T08:15:00.4Z" });
    assert.deepEqual(header.map(({ key }) => key), ["header/function", "header/facts", "header/tiles"]);
    assert.equal(
      header[0] && wordsOf(header[0]),
      "Every planning and development run in o/r: where each is, what it depends on, what it blocks or enables.",
    );
    assert.deepEqual(lines(header[1]), ["generated 2027-03-12", "tracker as of 2027-03-12T08:15:00Z"]);
    assert.deepEqual(keys(header[2]), [
      "tile/runs",
      "tile/active",
      "tile/waiting",
      "tile/landed",
      "tile/next",
      "tile/not-started",
    ]);
  });

  it("leaves out a fact with nothing to say", () => {
    assert.deepEqual(headerFor({}).map(({ key }) => key), ["header/function", "header/tiles"]);
    const tree = { ref: "main", sha: "0a1b2c3" };
    assert.deepEqual(facts({ generated: "2027-03-12T10:30:00+02:00", tree }), [
      "generated 2027-03-12T08:30:00Z from main 0a1b2c3",
    ]);
    assert.deepEqual(facts({ generated: "today", tree: { sha: "0a1b2c3" } }), ["generated today from 0a1b2c3"]);
    assert.deepEqual(facts({ generated: "today", tree: { ref: "main" } }), ["generated today"]);
    assert.deepEqual(facts({ live: { worktrees: 2 } }), ["live view from 2 worktrees, each issue's freshest board"]);
    assert.deepEqual(facts({ live: { worktrees: 1 } }), ["live view from 1 worktree, each issue's freshest board"]);
    assert.deepEqual(facts({ live: {} }), ["live view each issue's freshest board"]);
  });

});
