// Holds src/boards/run-entries.js: what the inspector says of a run, when it landed, how long it took, what was built
// and what each review found in the look handed in; and what it says of a day of a figure of days.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dayNumber } from "../../../src/boards/calendar.js";
import { dayKey, flowModel } from "../../../src/boards/flow.js";
import { dayEntry, landedLine, runParts } from "../../../src/boards/run-entries.js";
import { readRun } from "../../../src/boards/run-record.js";
import { wordsOf } from "./trees.js";

/** @import { RunItem } from "../../../src/boards/run-entries.js" */
/** @import { Review } from "../../../src/boards/types.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });

/**
 * How these runs read a review: passed where it approved, else left open, which is no verdict.
 * @param {Review} review
 */
const lookOf = ({ verdict }) =>
  verdict === "approved"
    ? /** @type {const} */ ({ name: "passed", word: "passed", tone: "good", hasVerdict: true })
    : /** @type {const} */ ({ name: "left", word: "left open", tone: "neutral", hasVerdict: false });

/**
 * What a board knows of a run, its record given as data: over and not landed where nothing else is said.
 * @param {object | undefined} run
 * @param {Partial<RunItem>} [more]
 * @returns {RunItem}
 */
function item(run, more = {}) {
  /** @type {import("../../../src/boards/reading.js").Gathered[]} */
  const found = [];
  const read = readRun(run, [], found);
  assert.equal(found.length, 0, JSON.stringify(found));
  return { run: read, isLanded: false, isOpen: false, lookOf, ...more };
}

/** @param {RunItem} one  @returns {readonly string[]}  the words of each part of its entry */
const said = (one) => runParts("k", one).map(wordsOf);
/** @param {RunItem} one  @returns {readonly string[]}  the keys of the parts of its entry */
const keysOf = (one) => runParts("k", one).map(({ key }) => key);

const DAY = Object.freeze({ written: "2027-01-02", day: dayNumber(2027, 1, 2) });
const VISITS = [
  {
    step: "plan",
    label: "Plan",
    family: "planning",
    shade: 0,
    from: "2027-01-02T10:00:00Z",
    to: "2027-01-02T11:00:00Z",
  },
  { step: "implementation", family: "build", from: "2027-01-02T11:00:00Z", to: "2027-01-02T14:00:00Z" },
];

describe("src/boards/run-entries.js", () => {
  it("says when a run landed", () => {
    /** @param {RunItem} one */
    const line = (one) => {
      const made = landedLine("k/landed", one);
      return made === undefined ? undefined : wordsOf(made);
    };
    // The day of its landing, with its Rows by their count.
    assert.equal(line(item({ rows: 1 }, { landed: DAY, isLanded: true })), "landed 2027-01-02 1 Row");
    assert.equal(line(item({ rows: 14 }, { landed: DAY, isLanded: true })), "landed 2027-01-02 14 Rows");
    // Landed with no day: it says so.
    assert.equal(line(item({}, { isLanded: true })), "its landing day not recorded");
    assert.equal(line(item(undefined, { isLanded: true })), "its landing day not recorded");
    // Under way with a merge: the merge.
    const merged = { merged: "2027-01-02T03:00:00Z" };
    assert.equal(line(item(merged, { isOpen: true })), "landed 2027-01-02T03:00:00Z");
    assert.equal(line(item(merged, { landed: DAY, isLanded: true })), "landed 2027-01-02", "the day before the merge");
    // Under way with neither: nothing.
    assert.equal(line(item({ rows: 3 }, { isOpen: true })), undefined);
    assert.equal(line(item(undefined)), undefined);
    assert.deepEqual(landedLine("k/landed", item({ rows: 2 }, { landed: DAY, isLanded: true })), {
      kind: "Group",
      key: "k/landed",
      place: { kind: "wrap" },
      children: [
        { kind: "Text", key: "k/landed/words", text: "landed" },
        { kind: "Text", key: "k/landed/at", text: "2027-01-02" },
        { kind: "Text", key: "k/landed/rows", text: "2 Rows" },
      ],
    });
    // It is the first part of a run's entry, and an item with no record has no entry.
    assert.deepEqual(keysOf(item({}, { isLanded: true })), ["k/landed", "k/no-times"]);
    assert.deepEqual(runParts("k", item(undefined, { landed: DAY, isLanded: true })), []);
  });

  it("says how long a run took, by kind of work and visit by visit", () => {
    const run = { visits: VISITS, untimed: 1 };
    const over = runParts("k", item(run));
    assert.deepEqual(over.map(({ key }) => key), [
      "k/active",
      "k/timeline",
      "k/kinds",
      "k/visits/plan/2027-01-02T10:00:00Z",
      "k/visits/implementation/2027-01-02T11:00:00Z",
    ]);
    assert.deepEqual(over.map(wordsOf), [
      "4 h active over 2 timed visits (1 visit without times, not counted).",
      "",
      "planning 1 h (25 %), building 3 h (75 %)",
      "Plan From 2027-01-02T10:00:00Z To 2027-01-02T11:00:00Z Time 1 h",
      "implementation From 2027-01-02T11:00:00Z To 2027-01-02T14:00:00Z Time 3 h",
    ]);
    assert.equal(
      said(item(run, { isOpen: true }))[0],
      "4 h active so far over 2 timed visits (1 visit without times, not counted).",
    );
    assert.equal(said(item({ visits: VISITS.slice(0, 1) }))[0], "1 h active over 1 timed visit.");
    const [, timeline, , plan] = over;
    assert.deepEqual(timeline, {
      kind: "Timeline",
      key: "k/timeline",
      parts: [
        {
          key: "k/timeline/plan/2027-01-02T10:00:00Z",
          value: 3600,
          text: "Plan (planning): 1 h",
          tone: "work-planning-a",
        },
        {
          key: "k/timeline/implementation/2027-01-02T11:00:00Z",
          value: 10800,
          text: "implementation (build): 3 h",
          tone: "work-build-b",
        },
      ],
    });
    assert.equal(plan?.kind === "Row" && plan.tone, "work-planning-a");
    // With no timed visit it says so, the visits without times not counted as one.
    assert.deepEqual(said(item({ untimed: 2 })), ["no step times recorded"]);
    // A run of no length has no shares.
    const instant = [{ step: "plan", family: "planning", from: "2027-01-02T10:00:00Z", to: "2027-01-02T10:00:00Z" }];
    assert.equal(said(item({ visits: instant }))[2], "planning under 1 min");
  });

  it("says what was built and what each review found, in the look it is handed", () => {
    const qa = [
      { pass: 1, verdict: "changes-requested", findings: { code: 2 } },
      { pass: 2, verdict: "approved", findings: { code: 0 } },
    ];
    const parts = runParts("k", item({ asBuilt: { amended: 2, "as-planned": 3, odd: 1 }, qa }));
    assert.deepEqual(parts.map(({ key }) => key), [
      "k/no-times",
      "k/as-built",
      "k/as-built/counts",
      "k/reviews",
      "k/reviews/1",
      "k/reviews/2",
    ]);
    assert.deepEqual(parts.map(wordsOf).slice(2), [
      "3 as planned · 2 amended · 1 odd",
      "",
      "Quality Review 1: left open · 2 findings (2 code)",
      "Quality Review 2: passed · 0 findings",
    ]);
    assert.deepEqual(parts[1], {
      kind: "ShareBar",
      key: "k/as-built",
      parts: [
        { key: "k/as-built/bar/as-planned", value: 3, text: "3 as planned", tone: "good" },
        { key: "k/as-built/bar/amended", value: 2, text: "2 amended", tone: "warning" },
        { key: "k/as-built/bar/odd", value: 1, text: "1 odd" },
      ],
    });
    assert.deepEqual(parts[3], {
      kind: "SlotBar",
      key: "k/reviews",
      slots: [
        { key: "k/reviews/bar/1", text: "Quality Review 1: left open" },
        { key: "k/reviews/bar/2", text: "Quality Review 2: passed", tone: "good" },
      ],
      max: 2,
    });
    // Neither recorded: nothing of either.
    assert.deepEqual(keysOf(item({})), ["k/no-times"]);
    assert.deepEqual(keysOf(item({ asBuilt: { landed: 0 }, qa: [] })), ["k/no-times"]);
  });

  it("says what was filed and landed on a day, one list or both", () => {
    /** @param {number} day  of January 2027 */
    const on = (day) => ({ written: `2027-01-0${day}`, day: dayNumber(2027, 1, day) });
    const items = [
      { number: 1, title: "One", filed: on(1), landed: on(2), isLanded: true, isClosed: false },
      { number: 2, filed: on(2), isLanded: false, isClosed: false },
      { number: 5, repo: "o/lib", title: "Five", filed: on(2), landed: on(3), isLanded: true, isClosed: false },
    ];
    const setting = { about: "about/day", dayKey, kicker: "units on this board · one day" };
    const [first, second, third] = flowModel(items).days.map((day) => dayEntry(day, setting, PLACE));
    assert.deepEqual([first?.subject, first?.text], ["day:2027-01-01", "1 Jan 2027"]);
    // Only a filing: one list.
    assert.deepEqual(first?.children?.map(({ key }) => key), [
      "about/day/2027-01-01/kicker",
      "about/day/2027-01-01/counts",
      "about/day/2027-01-01/filed",
      "about/day/2027-01-01/filed/#1",
    ]);
    // Both, an issue of another repository by its own identity.
    assert.deepEqual(second?.children?.map(({ key }) => key), [
      "about/day/2027-01-02/kicker",
      "about/day/2027-01-02/counts",
      "about/day/2027-01-02/filed",
      "about/day/2027-01-02/filed/#2",
      "about/day/2027-01-02/filed/o/lib#5",
      "about/day/2027-01-02/landed",
      "about/day/2027-01-02/landed/#1",
    ]);
    assert.deepEqual(second?.children?.map(wordsOf), [
      "units on this board · one day",
      "2 filed · 1 landed; open on this board at the day's end: 2 of 3 filed by then.",
      "Filed that day",
      "#2",
      "lib#5 Five",
      "Landed that day",
      "#1 One",
    ]);
    // Only a landing: one list.
    assert.deepEqual(third?.children?.map(({ key }) => key), [
      "about/day/2027-01-03/kicker",
      "about/day/2027-01-03/counts",
      "about/day/2027-01-03/landed",
      "about/day/2027-01-03/landed/o/lib#5",
    ]);
    assert.equal(
      third?.children?.[1] && wordsOf(third.children[1]),
      "1 landed; open on this board at the day's end: 1 of 3 filed by then.",
    );
  });
});
