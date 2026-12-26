// Holds src/boards/work-board/header.js: the header's facts and its six Tiles.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { headerOf } from "../../../../src/boards/work-board/header.js";
import { at, boardOf, keys, lines, wordsOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} [fields] */
function headerFor(fields) {
  const { model, place } = boardOf(fields);
  return headerOf(model, place);
}

/** @param {object} fields */
const facts = (fields) => headerFor(fields).filter(({ key }) => key === "header/facts").flatMap(lines);

/** @param {string} name @param {readonly object[]} rows @param {object} [fields] */
const tile = (name, rows, fields) => at(`tile/${name}`, ...headerFor({ rows, ...fields }));

/** @param {string} name @param {readonly object[]} rows */
function figureAndNote(name, rows) {
  const element = tile(name, rows);
  return `${"figure" in element ? element.figure : ""} | ${wordsOf(at(`tile/${name}/note`, element))}`;
}

/** @param {string} status @param {number} issue */
const row = (status, issue) => ({ issue, status });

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

  it("counts a board with no Row as nothing, with no bar", () => {
    const tiles = headerFor({}).flatMap(lines);
    assert.deepEqual(tiles, [
      "Runs 0 0 tracking issues",
      "Active now 0 in a FullPulse below",
      "Waiting on you 0 halted runs",
      "Landed 0 merged",
      "Up next 0 no unit named next",
      "Not started 0 none",
    ]);
  });

  it("counts the Rows by their state, each with a part of the bar and an entry", () => {
    const states = [
      "building",
      "planning",
      "in-progress",
      "halted",
      "escalated",
      "next",
      "not-started",
      "no-board",
      "abandoned",
      "not-planned",
      "duplicate",
      "merged",
      "complete",
      "landed",
      "landed",
    ].map((status, index) => row(status, index + 1));
    const rows = [...states, { issue: 99, status: "landed", closed: true, active: true }];
    const runs = tile("runs", rows, { roadmap: [{ issue: 1 }] });
    assert.deepEqual(lines(runs)[0], "1 tracking issue");
    assert.deepEqual("figure" in runs && runs.figure, "16");
    const bar = at("tile/runs/bar", runs);
    assert.deepEqual("parts" in bar && bar.parts, [
      { key: "tile/runs/bar/landed", value: 2, text: "✓ landed", tone: "good" },
      { key: "tile/runs/bar/merged", value: 1, text: "✓ merged · awaiting close", tone: "good" },
      { key: "tile/runs/bar/complete", value: 1, text: "☑ complete · not merged", tone: "good" },
      { key: "tile/runs/bar/building", value: 1, text: "● building", tone: "accent" },
      { key: "tile/runs/bar/planning", value: 1, text: "● planning", tone: "accent" },
      { key: "tile/runs/bar/in-progress", value: 1, text: "▸ in progress, no board", tone: "accent" },
      { key: "tile/runs/bar/halted", value: 1, text: "⏸ waiting on you", tone: "warning" },
      { key: "tile/runs/bar/escalated", value: 1, text: "⇧ escalated", tone: "serious" },
      { key: "tile/runs/bar/next", value: 1, text: "→ next · not started" },
      { key: "tile/runs/bar/not-started", value: 1, text: "… not started" },
      { key: "tile/runs/bar/no-board", value: 1, text: "– no board" },
      { key: "tile/runs/bar/abandoned", value: 1, text: "✕ cancelled", tone: "critical" },
      { key: "tile/runs/bar/not-planned", value: 1, text: "⊖ closed · not planned" },
      { key: "tile/runs/bar/duplicate", value: 1, text: "⊜ closed · duplicate" },
      { key: "tile/runs/bar/closed", value: 1, text: "✓ closed, no merge of its own" },
    ]);
    const legend = at("tile/runs/legend", runs);
    assert.equal(keys(legend).length, 15);
    assert.deepEqual(at("tile/runs/legend/halted/sample", legend), {
      kind: "Box",
      key: "tile/runs/legend/halted/sample",
      tone: "warning",
    });
    assert.deepEqual(at("tile/runs/legend/next/sample", legend), {
      kind: "Box",
      key: "tile/runs/legend/next/sample",
      state: "planned",
    });
    const landed = tile("landed", rows);
    assert.deepEqual("figure" in landed && landed.figure, "2");
    assert.deepEqual(keys(at("tile/landed/legend", landed)), [
      "tile/landed/legend/landed",
      "tile/landed/legend/merged",
      "tile/landed/legend/complete",
      "tile/landed/legend/not-planned",
      "tile/landed/legend/duplicate",
      "tile/landed/legend/closed",
    ]);
    assert.equal(figureAndNote("active", rows), "1 | in a FullPulse below");
    assert.equal(figureAndNote("waiting", rows), "1 | halted runs");
  });

  it("says beside Landed what else is done, and what is closed and not counted", () => {
    const [complete, merged, notPlanned, duplicate] = ["complete", "merged", "not-planned", "duplicate"].map(
      (status, index) => row(status, index + 1),
    );
    const closed = { issue: 8, status: "landed", closed: true };
    assert.equal(figureAndNote("landed", [{ issue: 1, status: "landed" }]), "1 | merged");
    assert.equal(figureAndNote("landed", [complete ?? {}]), "0 | 1 more complete, not merged");
    assert.equal(figureAndNote("landed", [merged ?? {}]), "0 | 1 merged, awaiting close");
    assert.equal(figureAndNote("landed", [notPlanned ?? {}]), "0 | 1 closed as not planned, not counted");
    assert.equal(figureAndNote("landed", [duplicate ?? {}]), "0 | 1 closed as duplicates, not counted");
    assert.equal(figureAndNote("landed", [closed]), "0 | 1 closed with no merge of its own, not counted");
    assert.equal(
      figureAndNote(
        "landed",
        [complete, merged, notPlanned, duplicate, closed, { ...closed, issue: 9 }].map((one) => one ?? {}),
      ),
      "0 | 1 more complete, not merged · 1 merged, awaiting close · 1 closed as not planned, not counted · " +
        "1 closed as duplicates, not counted · 2 closed with no merge of their own, not counted",
    );
  });

  it("names the units up next, and tells the units not started from the tracker's issues", () => {
    assert.equal(figureAndNote("next", [row("next", 5)]), "1 | #5 not started");
    assert.equal(figureAndNote("next", [7, 5, 6].map((issue) => row("next", issue))), "3 | #7 #5 #6 not started");
    assert.deepEqual(keys(at("tile/next/note", tile("next", [row("next", 5)]))), [
      "tile/next/note/#5",
      "tile/next/note/words",
    ]);
    const unit = { issue: 1, status: "not-started" };
    const tracked = { issue: 2, status: "not-started", tracker: {} };
    assert.equal(figureAndNote("not-started", [unit]), "1 | 1 unit of a tracking issue");
    assert.equal(figureAndNote("not-started", [tracked]), "1 | 1 other issue, from the tracker");
    assert.equal(
      figureAndNote("not-started", [unit, { ...unit, issue: 4 }, tracked, { issue: 3 }]),
      "4 | 2 units of a tracking issue · 2 other issues, from the tracker",
    );
  });
});
