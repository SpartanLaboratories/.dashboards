// Holds src/boards/landed-runs.js: each landed run on both scales, what a run has no record of, one scale over every
// group, a group's heading, the line of the runs with no record, and the verdicts its Legend explains.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { landedRunsOf } from "../../../src/boards/landed-runs.js";
import { readRun } from "../../../src/boards/run-record.js";
import { at, keys, lines, wordsOf } from "./trees.js";

/** @import { BoardElement } from "../../../src/elements/types.js" */
/** @import { LandedRun, RunGroup } from "../../../src/boards/landed-runs.js" */
/** @import { Review } from "../../../src/boards/types.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
/** A table of two results, each with what the Legend says of it, the second drawn dashed. */
const RESULTS = Object.freeze({
  passed: Object.freeze({ glyph: "✓", word: "passed", tone: "good", meaning: "a review's result" }),
  left: Object.freeze({
    glyph: "–",
    word: "left open",
    tone: "neutral",
    planned: true,
    meaning: "no result on record",
  }),
});
const SETTING = Object.freeze({ verdicts: RESULTS, unrecorded: "with no record here" });

/**
 * How these runs read a review: passed where it approved, else left open, which is no verdict.
 * @param {Review} review
 */
const lookOf = ({ verdict }) =>
  verdict === "approved"
    ? /** @type {const} */ ({ name: "passed", word: "passed", tone: "good", hasVerdict: true })
    : /** @type {const} */ ({ name: "left", word: "left open", tone: "neutral", hasVerdict: false });

/** @param {number} hour @param {number} hours @param {string} [family] */
const visit = (hour, hours, family = "build") => ({
  step: family,
  family,
  shade: 0,
  from: `2027-01-02T${String(hour).padStart(2, "0")}:00:00Z`,
  to: `2027-01-02T${String(hour + hours).padStart(2, "0")}:00:00Z`,
});

/**
 * A landed run of an issue.
 * @param {number} number
 * @param {object} [run]  its record, as data
 * @param {Partial<LandedRun>} [more]
 * @returns {LandedRun}
 */
function entry(number, run = {}, more = {}) {
  /** @type {import("../../../src/boards/reading.js").Gathered[]} */
  const found = [];
  const read = readRun(run, [], found);
  assert.ok(read !== undefined && found.length === 0, JSON.stringify(found));
  return { number, label: `#${number}`, run: read, lookOf, ...more };
}

/**
 * The elements of some groups and of what is missing, under one element.
 * @param {readonly RunGroup[]} groups
 * @param {readonly { readonly number: number; readonly repo?: string }[]} [missing]
 * @returns {BoardElement}
 */
function drawn(groups, missing = []) {
  return { kind: "Group", key: "root", children: landedRunsOf({ groups, missing }, SETTING, PLACE) };
}

/** @param {readonly LandedRun[]} entries @param {string} [key] */
const group = (entries, key = "none") => ({ key, heading: "Some runs", entries });

describe("src/boards/landed-runs.js", () => {
  it("shows each run on both sides of the Switch, its bar in hours as long as the longest run", () => {
    const long = entry(1, { visits: [visit(1, 4, "planning"), visit(5, 6)] }, { title: "The `long` one" });
    const short = entry(2, { visits: [visit(1, 2, "planning"), visit(3, 3)] }, { repo: "o/lib", label: "lib#2" });
    const tree = drawn([group([long, short])]);
    const scale = at("record/scale", tree);
    assert.ok(scale.kind === "Switch");
    assert.deepEqual(scale.offChildren?.map(({ key }) => key), ["record/shares/group/none"]);
    assert.deepEqual(scale.onChildren?.map(({ key }) => key), ["record/hours/group/none"]);
    assert.equal(
      wordsOf(at("record/note", tree)),
      "Off: each Timeline at its full width, its mix compared. " +
        "On: hours on one scale, the longest run setting the width.",
    );
    const rows = keys(at("record/shares/group/none", tree)).slice(2);
    assert.deepEqual(rows, ["record/shares/#1", "record/shares/o/lib#2"]);
    const one = at("record/shares/#1", tree);
    assert.ok(one.kind === "Row");
    assert.deepEqual(
      [one.text, one.subject, one.action],
      ["#1 The long one", "o/r#1", { kind: "select", keys: ["o/r#1"] }],
    );
    const other = at("record/hours/o/lib#2", tree);
    assert.ok(other.kind === "Row");
    assert.deepEqual([other.text, other.subject], ["lib#2", "o/lib#2"]);
    /** @param {string} key @param {number} hours @param {string} family */
    const part = (key, hours, family) => ({
      key,
      value: hours * 3600,
      text: `${family} (${family}): ${hours} h`,
      tone: `work-${family}-a`,
    });
    // In shares each Timeline is whole: the run's own visits and no rest.
    for (const [row, planning, build] of /** @type {const} */ ([
      ["record/shares/#1", 4, 6],
      ["record/shares/o/lib#2", 2, 3],
    ])) {
      const bar = `${row}/timeline/bar`;
      assert.deepEqual(at(bar, tree), {
        kind: "Timeline",
        key: bar,
        parts: [
          part(`${bar}/planning/2027-01-02T01:00:00Z`, planning, "planning"),
          part(`${bar}/build/2027-01-02T0${planning + 1}:00:00Z`, build, "build"),
        ],
      });
    }
    // In hours the longest run's bar is whole, and the other's has a rest up to it.
    const longest = "record/hours/#1/timeline/bar";
    assert.deepEqual(at(longest, tree), {
      kind: "Bar",
      key: longest,
      parts: [
        part(`${longest}/planning/2027-01-02T01:00:00Z`, 4, "planning"),
        part(`${longest}/build/2027-01-02T05:00:00Z`, 6, "build"),
      ],
    });
    const bar = "record/hours/o/lib#2/timeline/bar";
    assert.deepEqual(at(bar, tree), {
      kind: "Bar",
      key: bar,
      parts: [
        part(`${bar}/planning/2027-01-02T01:00:00Z`, 2, "planning"),
        part(`${bar}/build/2027-01-02T03:00:00Z`, 3, "build"),
        { key: `${bar}/rest`, value: 5 * 3600, tone: "background" },
      ],
    });
    assert.equal(wordsOf(at("record/hours/#1/timeline/span", tree)), "10 h");
    assert.equal(wordsOf(at("record/hours/o/lib#2/timeline/span", tree)), "5 h");
  });

  it("says what a run has no record of", () => {
    const tree = drawn([group([entry(1), entry(2, { untimed: 1, visits: [visit(1, 1)] })])]);
    assert.deepEqual(lines(at("record/shares/#1", tree)), [
      "Rows —",
      "Landed not recorded",
      "Timeline · active time no step times recorded",
      "As built no Rows recorded",
      "Quality Reviews · findings no review recorded",
    ]);
    assert.equal(
      wordsOf(at("record/hours/#2/timeline/untimed", tree)),
      "1 visit with no time recorded, not summed",
    );
    // What is recorded stands in their place: the landing's day before the run's merge.
    const full = { rows: 3, merged: "2027-01-03T09:00:00Z", asBuilt: { amended: 3 }, qa: [{ pass: 1 }] };
    const told = drawn([
      group([entry(1, full), entry(2, full, { landed: { written: "2027-01-04", day: 20_822 } })]),
    ]);
    assert.deepEqual(lines(at("record/shares/#1", told)), [
      "Rows 3",
      "Landed 2027-01-03T09:00:00Z",
      "Timeline · active time no step times recorded",
      "As built 3 +",
      "Quality Reviews · findings Quality Review 1: left open",
    ]);
    assert.equal(wordsOf(at("record/shares/#2/landed", told)), "Landed 2027-01-04");
  });

  it("stands every group on one scale of hours and one count of slots", () => {
    const qa = [1, 2, 3].map((pass) => ({ pass, verdict: "approved" }));
    const first = group([entry(1, { visits: [visit(1, 5)], qa: qa.slice(0, 1) })], "first");
    const second = group([entry(2, { visits: [visit(1, 10)], qa })], "second");
    const tree = drawn([first, second]);
    const bar = at("record/hours/#1/timeline/bar", tree);
    assert.ok(bar.kind === "Bar");
    assert.deepEqual(
      bar.parts.map(({ value }) => value),
      [5 * 3600, 5 * 3600],
      "a run of half the longest, which is in another group, has a rest as long as itself",
    );
    const slots = at("record/hours/#1/reviews/bar", tree);
    assert.ok(slots.kind === "SlotBar");
    assert.deepEqual([slots.max, slots.slots?.length], [3, 1]);
    const most = at("record/shares/#2/reviews/bar", tree);
    assert.ok(most.kind === "SlotBar");
    assert.deepEqual([most.max, most.slots?.length], [3, 3]);
    const unused = "a review not used: the run had fewer passes than the most in view";
    assert.ok(lines(at("record/legend", tree)).includes(unused));
  });

  it("heads a group with words or with an issue, its note and what it is part of", () => {
    const tree = drawn([
      { key: "none", heading: "Not part of anything", entries: [entry(1)] },
      { key: "#9", heading: { number: 9, title: "Nine" }, partOf: 8, entries: [entry(2), entry(3)] },
      { key: "units/a", heading: { number: 5, repo: "o/lib" }, note: "its units' runs", entries: [entry(4)] },
    ]);
    assert.deepEqual(at("record/shares/group/none/title", tree), {
      kind: "Text",
      key: "record/shares/group/none/title",
      text: "Not part of anything",
      role: "heading",
    });
    assert.deepEqual(lines(at("record/shares/group/none", tree)).slice(0, 2), ["Not part of anything", "1 landed run"]);
    const nine = at("record/hours/group/#9", tree);
    assert.deepEqual(keys(nine), [
      "record/hours/group/#9/title",
      "record/hours/group/#9/part-of",
      "record/hours/group/#9/count",
      "record/hours/#2",
      "record/hours/#3",
    ]);
    assert.deepEqual(lines(nine).slice(0, 3), ["#9 Nine", "part of #8", "2 landed runs"]);
    const title = at("record/hours/group/#9/title/title", tree);
    assert.equal("role" in title && title.role, "heading");
    const units = at("record/shares/group/units/a", tree);
    assert.deepEqual(keys(units), [
      "record/shares/group/units/a/title",
      "record/shares/group/units/a/note",
      "record/shares/group/units/a/count",
      "record/shares/#4",
    ]);
    assert.deepEqual(at("record/shares/group/units/a/note", tree), {
      kind: "Text",
      key: "record/shares/group/units/a/note",
      text: "its units' runs",
      role: "caption",
    });
    assert.deepEqual(lines(units).slice(0, 3), ["lib#5", "its units' runs", "1 landed run"]);
    assert.equal(wordsOf(at("record/lede", tree)).slice(0, 14), "4 landed runs,");
  });

  it("names the landed runs with no record, beside the groups and alone", () => {
    const missing = [{ number: 7 }, { number: 5, repo: "o/lib" }];
    const beside = drawn([group([entry(1)])], missing);
    assert.deepEqual(keys(beside), ["record/lede", "record/scale", "record/note", "record/missing", "record/legend"]);
    assert.equal(wordsOf(at("record/missing", beside)), "2 landed runs with no record here: #7 lib#5");
    const alone = drawn([], [{ number: 7 }]);
    assert.deepEqual(keys(alone), ["record/missing"]);
    assert.deepEqual(keys(at("record/missing", alone)), ["record/missing/words", "record/missing/#7"]);
    assert.equal(wordsOf(at("record/missing", alone)), "1 landed run with no record here: #7");
    // A group with no run draws as none: the line alone again.
    assert.deepEqual(keys(drawn([group([])], [{ number: 7 }])), ["record/missing"]);
    assert.deepEqual(landedRunsOf({ groups: [], missing: [] }, SETTING, PLACE), []);
    assert.deepEqual(keys(drawn([group([entry(1)])])), ["record/lede", "record/scale", "record/note", "record/legend"]);
  });

  it("explains the verdicts of the table it is handed", () => {
    const tree = drawn([group([entry(1, { qa: [{ pass: 1, verdict: "approved" }] })])]);
    assert.deepEqual(keys(at("record/legend", tree)), [
      "record/legend/no-times",
      "record/legend/verdict-passed",
      "record/legend/switch",
      "record/legend/grouped",
    ]);
    assert.equal(wordsOf(at("record/legend/verdict-passed", tree)), "✓ passed: a review's result");
    const both = drawn([group([entry(1, { qa: [{ pass: 1 }, { pass: 2, verdict: "approved" }] })])]);
    assert.deepEqual(
      keys(at("record/legend", both)).filter((key) => key.includes("verdict")),
      ["record/legend/verdict-passed", "record/legend/verdict-left"],
      "in the table's order",
    );
    assert.equal(wordsOf(at("record/legend/verdict-left", both)), "– left open: no result on record");
    // An entry's Box is dashed where its look is: that of a verdict and of an as-built state by their tables, and that
    // of a review not used always.
    const looks = drawn([
      group([
        entry(1, { asBuilt: { amended: 2, pending: 1 }, qa: [{ pass: 1, verdict: "approved" }] }),
        entry(2, { qa: [{ pass: 1 }, { pass: 2 }] }),
      ]),
    ]);
    assert.deepEqual(
      ["verdict-passed", "verdict-left", "as-built-amended", "as-built-pending", "unused"].map(
        (name) => at(`record/legend/${name}/sample`, looks).state,
      ),
      [undefined, "planned", undefined, "planned", "planned"],
    );
    // An entry of the table with no meaning is explained by its word alone.
    const passed = { glyph: "✓", word: "passed", tone: /** @type {const} */ ("good") };
    const groups = [group([entry(1, { qa: [{ pass: 1, verdict: "approved" }] })])];
    const made = landedRunsOf({ groups, missing: [] }, { ...SETTING, verdicts: { passed } }, PLACE);
    const bare = made.find(({ key }) => key === "record/legend");
    assert.equal(bare && wordsOf(at("record/legend/verdict-passed", bare)), "✓ passed");
  });
});
