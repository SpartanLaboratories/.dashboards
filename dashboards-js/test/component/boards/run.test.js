// Holds src/boards/run.js: a run's visits, its time, its Rows as built and its reviews, each read in the look it is
// handed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { VERDICTS, verdictIn } from "../../../src/boards/reviews.js";
import { readRun } from "../../../src/boards/run-record.js";
import {
  activeSeconds,
  activeWords,
  asBuiltBar,
  reviewSlots,
  slotsOf,
  timeByKind,
  timeOf,
  visitsOf,
} from "../../../src/boards/run.js";
import { visitParts } from "../../../src/boards/visits.js";

/** @import { Review } from "../../../src/boards/types.js" */

/**
 * A run's record, read.
 * @param {object} fields
 */
function runOf(fields) {
  /** @type {import("../../../src/boards/reading.js").Gathered[]} */
  const found = [];
  const run = readRun(fields, [], found);
  assert.ok(run !== undefined && found.length === 0, JSON.stringify(found));
  return { run };
}

/**
 * How a run that has landed reads a review: by the verdicts' table, one left running as one with no verdict.
 * @param {Review} review
 */
function landedLook(review) {
  const name = verdictIn(review, true);
  const { word, tone } = VERDICTS[name];
  return { name, word, tone, hasVerdict: name !== "none" };
}

const VISITS = [
  { step: "qa", from: "2027-01-02T12:00:00Z", to: "2027-01-02T12:00:00Z", family: "checking", shade: 0 },
  { step: "tidy", label: "Tidying", from: "2027-01-02T10:00:00Z", to: "2027-01-02T12:00:00Z" },
  { step: "plan", from: "2027-01-01T23:30:00Z", to: "2027-01-02T00:35:00Z", family: "planning", shade: 100 },
];

describe("src/boards/run.js", () => {
  it("gives a run's visits in the order they began, each as long as it was", () => {
    const { run } = runOf({ visits: VISITS });
    assert.deepEqual(visitParts(visitsOf(run), "k"), [
      { key: "k/plan/2027-01-01T23:30:00Z", value: 3900, text: "plan (planning): 1 h 5 min", tone: "work-planning-b" },
      { key: "k/tidy/2027-01-02T10:00:00Z", value: 7200, text: "Tidying (other): 2 h", tone: "work-other-b" },
      { key: "k/qa/2027-01-02T12:00:00Z", value: 0, text: "qa (checking): under 1 min", tone: "work-checking-a" },
    ]);
  });

  it("gives of two visits that began together the one that ended first", () => {
    const from = "2027-01-02T10:00:00Z";
    const long = { step: "a", from, to: "2027-01-02T12:00:00Z" };
    const short = { step: "b", from, to: "2027-01-02T11:00:00Z" };
    for (const visits of [[long, short], [short, long]]) {
      assert.deepEqual(visitsOf(runOf({ visits }).run).map(({ step }) => step), ["b", "a"]);
    }
  });

  it("sums a run's time, and each kind of work's in the kinds' order", () => {
    const { run } = runOf({ visits: VISITS });
    assert.equal(activeSeconds(run), 11100);
    assert.deepEqual(timeByKind(run), [["planning", 3900], ["checking", 0], ["other", 7200]]);
    assert.equal(activeSeconds(undefined), 0);
    assert.equal(activeWords(run, false), "3 h 5 min active");
    assert.equal(activeWords(run, true), "3 h 5 min active so far");
  });

  it("reads the time of a moment by its stamp, else by its day", () => {
    assert.equal(timeOf({ written: "x", stamp: "x", seconds: 5, day: 0 }, 7), 5);
    // Seven seconds into the second day: 86,400 and 7.
    assert.equal(timeOf({ written: "1970-01-02", day: 1 }, 7), 86407);
    assert.equal(timeOf({ written: "soon" }, 7), undefined);
    assert.equal(timeOf(undefined, 7), undefined);
  });

  it("shows a run's Rows as built, a state it does not know last", () => {
    const asBuilt = {
      odd: 1,
      pending: 1,
      deferred: 1,
      "in-progress": 1,
      "partially-built": 1,
      complete: 1,
      landed: 1,
      dropped: 1,
      deviated: 1,
      amended: 6,
      "as-planned": 5,
    };
    const [bar, counts] = asBuiltBar(runOf({ asBuilt }).run, "k");
    assert.deepEqual(bar, {
      kind: "ShareBar",
      key: "k/bar",
      parts: [
        { key: "k/bar/as-planned", value: 5, text: "5 as planned", tone: "good" },
        { key: "k/bar/amended", value: 6, text: "6 amended", tone: "warning" },
        { key: "k/bar/deviated", value: 1, text: "1 deviated", tone: "serious" },
        { key: "k/bar/dropped", value: 1, text: "1 dropped", tone: "critical" },
        { key: "k/bar/landed", value: 1, text: "1 landed", tone: "good" },
        { key: "k/bar/complete", value: 1, text: "1 complete", tone: "good" },
        { key: "k/bar/partially-built", value: 1, text: "1 partially built", tone: "plain" },
        { key: "k/bar/in-progress", value: 1, text: "1 in progress", tone: "accent" },
        { key: "k/bar/deferred", value: 1, text: "1 deferred" },
        { key: "k/bar/pending", value: 1, text: "1 pending" },
        { key: "k/bar/odd", value: 1, text: "1 odd" },
      ],
    });
    assert.deepEqual(counts, {
      kind: "Text",
      key: "k/counts",
      text: "5 ✓ · 6 + · 1 ≠ · 1 ✕ · 1 ✓ · 1 ☑ · 1 ◑ · 1 ▶ · 1 → · 1 … · 1 ?",
    });
    const none = [{ kind: "Text", key: "k/none", text: "no Rows recorded" }];
    assert.deepEqual(asBuiltBar(runOf({}).run, "k"), none);
    assert.deepEqual(asBuiltBar(runOf({ asBuilt: { landed: 0 } }).run, "k"), none);
  });

  it("shows a run's reviews as slots of the most in view, with what each found", () => {
    const qa = [
      { pass: 1, verdict: "changes-requested", findings: { code: 3 } },
      { pass: 2, verdict: "changes-requested" },
      { pass: 3, verdict: "running", findings: { code: 9 } },
      { pass: 4, verdict: "approved", findings: { code: 0 } },
    ];
    const { run } = runOf({ qa });
    assert.deepEqual(reviewSlots(run, landedLook, "k", 6), [
      {
        kind: "SlotBar",
        key: "k/bar",
        slots: [
          { key: "k/bar/1", text: "Quality Review 1: changes requested", tone: "critical" },
          { key: "k/bar/2", text: "Quality Review 2: changes requested", tone: "critical" },
          { key: "k/bar/3", text: "Quality Review 3: no verdict recorded" },
          { key: "k/bar/4", text: "Quality Review 4: approved", tone: "good" },
        ],
        max: 6,
      },
      { kind: "Text", key: "k/1", text: "Quality Review 1: 3 findings (3 code)", role: "caption" },
      { kind: "Text", key: "k/2", text: "Quality Review 2: findings not recorded", role: "caption" },
      { kind: "Text", key: "k/3", text: "Quality Review 3: no verdict recorded", role: "caption" },
      { kind: "Text", key: "k/4", text: "Quality Review 4: 0 findings", role: "caption" },
      { kind: "Text", key: "k/by-pass", text: "findings, pass by pass: 3 → ? → ? → 0" },
    ]);
    const one = runOf({ qa: qa.slice(0, 2) });
    assert.deepEqual(reviewSlots(one.run, landedLook, "k", 2).map(({ key }) => key), ["k/bar", "k/1", "k/2"]);
    assert.deepEqual(reviewSlots(runOf({}).run, landedLook, "k", 2), [
      { kind: "Text", key: "k/none", text: "no review recorded" },
    ]);
  });

  it("reads a review in the look it is handed", () => {
    const qa = [
      { pass: 1, verdict: "approved", findings: { code: 2 } },
      { pass: 2, verdict: "approved", findings: { code: 1 } },
      { pass: 3, verdict: "approved", findings: { test: 4 } },
    ];
    /** @param {Review} review */
    const lookOf = ({ pass }) =>
      pass === 1
        ? /** @type {const} */ ({ name: "left", word: "no verdict recorded", tone: "neutral", hasVerdict: false })
        : /** @type {const} */ ({ name: "passed", word: "passed", tone: "good", hasVerdict: true });
    const { run } = runOf({ qa });
    assert.deepEqual(slotsOf(run.qa, lookOf, "s"), [
      { key: "s/1", text: "Quality Review 1: no verdict recorded", tone: "neutral" },
      { key: "s/2", text: "Quality Review 2: passed", tone: "good" },
      { key: "s/3", text: "Quality Review 3: passed", tone: "good" },
    ]);
    // The first says its look's word in place of its findings, and stands in no total.
    assert.deepEqual(reviewSlots(run, lookOf, "k", 3), [
      {
        kind: "SlotBar",
        key: "k/bar",
        slots: [
          { key: "k/bar/1", text: "Quality Review 1: no verdict recorded" },
          { key: "k/bar/2", text: "Quality Review 2: passed", tone: "good" },
          { key: "k/bar/3", text: "Quality Review 3: passed", tone: "good" },
        ],
        max: 3,
      },
      { kind: "Text", key: "k/1", text: "Quality Review 1: no verdict recorded", role: "caption" },
      { kind: "Text", key: "k/2", text: "Quality Review 2: 1 finding (1 code)", role: "caption" },
      { kind: "Text", key: "k/3", text: "Quality Review 3: 4 findings (4 test)", role: "caption" },
      { kind: "Text", key: "k/by-pass", text: "findings, pass by pass: ? → 1 → 4" },
    ]);
  });

  it("says that a run is still going only where it is open", () => {
    const visits = [{ step: "plan", from: "2027-01-02T10:00:00Z", to: "2027-01-02T11:00:00Z" }];
    const { run } = runOf({ visits });
    assert.equal(activeWords(run, true), "1 h active so far");
    assert.equal(activeWords(run, false), "1 h active");
    // What the board says decides, and not whether the record holds a merge.
    const merged = runOf({ visits, merged: "2027-01-03" }).run;
    assert.equal(activeWords(merged, true), "1 h active so far");
    assert.equal(activeWords(merged, false), "1 h active");
    assert.equal(activeWords(undefined, true), "under 1 min active so far");
  });
});
