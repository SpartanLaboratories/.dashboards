// Holds src/boards/runs/tiles.js: the six Tiles, each a count of the Rows of every board it is given, and the parts and
// entries of their bars.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { tilesOf } from "../../../../src/boards/runs/tiles.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, modelOf } from "./models.js";

const NOTE = "a note";
/** The place of a display of several repositories. */
const EVERYWHERE = { prefix: "", repo: "", boardOf: () => undefined };

const FIRST = modelOf({
  repo: "o/a",
  rows: [
    { issue: 1, status: "next" },
    { issue: 2, status: "landed" },
  ],
});
const SECOND = modelOf({ repo: "o/b", rows: [{ issue: 1, status: "halted", active: true }] });

/** @param {object} [fields] */
function tilesFor(fields) {
  const { model, place } = boardOf(fields);
  return tilesOf([model], NOTE, place);
}

/** @param {string} name @param {readonly object[]} rows @param {object} [fields] */
const tile = (name, rows, fields) => at(`tile/${name}`, ...tilesFor({ rows, ...fields }));

/** @param {string} name @param {readonly object[]} rows */
function figureAndNote(name, rows) {
  const element = tile(name, rows);
  return `${"figure" in element ? element.figure : ""} | ${wordsOf(at(`tile/${name}/note`, element))}`;
}

/** @param {string} status @param {number} issue */
const row = (status, issue) => ({ issue, status });

describe("src/boards/runs/tiles.js", () => {
  it("counts a board with no Row as nothing, with no bar", () => {
    const tiles = tilesFor().map(wordsOf);
    assert.deepEqual(tiles, [
      "Runs 0 a note",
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
    const runs = tile("runs", rows);
    assert.deepEqual(lines(runs)[0], NOTE);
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
  it("counts the Rows of several boards together", () => {
    const tiles = tilesOf([FIRST, SECOND], NOTE, EVERYWHERE);
    assert.deepEqual(
      tiles.map((one) => `${"text" in one ? one.text : ""} ${"figure" in one ? one.figure : ""}`),
      ["Runs 3", "Active now 1", "Waiting on you 1", "Landed 1", "Up next 1", "Not started 0"],
    );
    assert.equal(wordsOf(at("tile/runs/note", ...tiles)), NOTE);
  });

  it("names each unit up next by its repository", () => {
    const note = at("tile/next/note", ...tilesOf([FIRST, SECOND], NOTE, EVERYWHERE));
    assert.equal(wordsOf(at("tile/next/note/o/a#1", note)), "a#1");
    assert.deepEqual(keys(note), ["tile/next/note/o/a#1", "tile/next/note/words"]);
  });

  it("counts nothing with no board", () => {
    const tiles = tilesOf([], NOTE, EVERYWHERE);
    assert.deepEqual(tiles.map(wordsOf), [
      "Runs 0 a note",
      "Active now 0 in a FullPulse below",
      "Waiting on you 0 halted runs",
      "Landed 0 merged",
      "Up next 0 no unit named next",
      "Not started 0 none",
    ]);
    assert.ok(!tiles.flatMap(elementsOf).some(({ kind }) => kind === "ShareBar"));
  });
});
