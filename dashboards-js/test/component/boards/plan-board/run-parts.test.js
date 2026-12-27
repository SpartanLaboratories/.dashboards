// Holds src/boards/plan-board/run-parts.js: the scope of a unit's run, its questions, a review, its open points, what
// it waits for, the issues that landed together with one, and how a unit's run goes, each with its words written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  landedTogether,
  momentFact,
  nameOfRow,
  pointList,
  questionList,
  reviewBlock,
  runState,
  unitScope,
  waitLine,
  waitingQuestions,
} from "../../../../src/boards/plan-board/run-parts.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf, modelOf, rowIn, scopeOf, unitScopeOf } from "./models.js";

const STAMP = "2026-10-01T10:00:00Z";
const { place, refs } = boardOf();

/** @param {object} live @param {object} [wip]  the board's own run's, beside its step */
const unitRun = (live, wip = {}) =>
  unitScopeOf({
    kind: "tracking",
    wip: { step: "implementation", current: ["a.asBuilt"], ...wip },
    rows: [{ id: "a", unit: { n: 1, issue: 5, board: "5-a/dashboard.html", live } }],
  });

describe("src/boards/plan-board/run-parts.js", () => {
  it("draws the scope of a unit at work", () => {
    const scope = unitRun({ step: "halted", resume: "plan" });
    assert.deepEqual(
      [scope.base, scope.run.step, scope.standing.step, scope.standing.kind, scope.refs.folder, scope.unit?.id],
      ["wip/unit/a", "halted", "plan", "halted", "docs/plans/1-a/5-a", "a"],
    );
    assert.equal(scopeOf({ wip: { step: "halted", resume: "plan" } }).standing.step, "plan");
    const board = boardOf({ kind: "tracking", rows: [{ id: "a", unit: { n: 1, live: { step: "plan" } } }] });
    assert.equal(unitScope(rowIn(board), "k", board), undefined);
  });

  it("draws questions and their count", () => {
    const { run } = modelOf({
      wip: {
        asked: [
          { text: "Which `one`?", answer: "The first", answered: STAMP },
          { text: "And then?", options: ["go", "stop"], asked: STAMP },
          { text: "Now?", asked: "2026-10-01", answered: STAMP },
          { text: "Why?", answer: "So" },
        ],
      },
    });
    const list = questionList("k", run.asked, place, "Asked at the halt");
    assert.deepEqual(lines(list), [
      "Asked at the halt: 3 of 4 questions answered · 1 waiting",
      `✓ answered Which one ? answer The first ${STAMP}`,
      `? waiting on you And then? options go stop asked ${STAMP}`,
      `✓ answered Now? answered ${STAMP}`,
      "✓ answered Why? answer So",
    ]);
    assert.equal(at("k/2/options/1", list).kind, "Group");
    const one = questionList("k", run.asked.slice(0, 1), place);
    assert.equal(wordsOf(at("k/count", one)), "1 of 1 question answered");
    assert.equal(questionList("k", [], place), undefined);
  });

  it("draws a review's block", () => {
    const { run } = modelOf({
      wip: {
        qa: [
          {
            pass: 1,
            verdict: "changes-requested",
            findings: { code: 1 },
            date: "2026-10-01",
            route: "remediation",
            note: "One fault",
            report: "build/report.html",
          },
          { pass: 2, verdict: "approved", at: STAMP, date: "2026-10-02" },
          { pass: 3, verdict: "approved" },
        ],
      },
    });
    const [first, second, third] = run.qa;
    assert.ok(first !== undefined && second !== undefined && third !== undefined);
    assert.deepEqual(lines(reviewBlock("k", first, false, place)), [
      "✕ Quality Review 1 · changes requested 1 finding (1 code)",
      "2026-10-01",
      "route: a Correction, then the next review",
      "One fault",
      "the test report: build/report.html (a build output, not committed)",
    ]);
    assert.deepEqual(lines(reviewBlock("k", second, false, place)), [
      "✓ Quality Review 2 · approved findings not recorded",
      STAMP,
    ]);
    assert.deepEqual(lines(reviewBlock("k", third, false, place)), [
      "✓ Quality Review 3 · approved findings not recorded",
    ]);
  });

  it("draws open points", () => {
    const { run } = modelOf({
      wip: {
        open: [
          { text: "A fault", raised: "qa pass 1", ref: "notes.md" },
          { text: "Another", raised: "plan" },
          { text: "A third" },
        ],
      },
    });
    const list = pointList("k", run.open, refs, " when it ended");
    assert.deepEqual(keys(list), ["k/count", "k/1", "k/2", "k/3"]);
    assert.deepEqual(keys(at("k/3", list)), ["k/3/state", "k/3/text"]);
    assert.deepEqual(lines(list), [
      "3 open points when it ended",
      "! open A fault raised during Quality Review 1 notes.md",
      "! open Another raised at Plan",
      "! open A third",
    ]);
    assert.equal(wordsOf(at("k/count", pointList("k", run.open.slice(0, 1), refs))), "1 open point");
    assert.equal(pointList("k", [], refs), undefined);
  });

  it("finds what a halt waits on", () => {
    const { run } = modelOf({
      wip: {
        interview: [{ text: "Which?" }],
        asked: [
          { text: "One?", step: "plan", answer: "yes" },
          { text: "Two?", step: "plan" },
          { text: "Three?", step: "qa" },
        ],
      },
    });
    /** @param {string} step */
    const texts = (step) => waitingQuestions(run, step).map(({ text }) => text);
    assert.deepEqual(texts("interview"), ["Which?"]);
    assert.deepEqual(texts("plan"), ["Two?"]);
  });

  it("says what a run waits for", () => {
    /** @param {object} wip */
    const said = (wip) => {
      const { run, standing } = scopeOf({ wip });
      return waitLine("k", run, standing, place);
    };
    const halted = { step: "halted", resume: "plan" };
    const line = said({ ...halted, waitingOn: "your word on `x`", detail: "other" });
    assert.equal(line && wordsOf(line), "Waiting on you: your word on x");
    assert.equal(line?.tone, "warning");
    assert.deepEqual(lines(said({ ...halted, detail: "other" })), ["Waiting on you:", "other"]);
    assert.deepEqual(lines(said(halted)), ["Waiting on you:", "(not stated)"]);
    const escalated = said({ step: "escalated" });
    assert.equal(escalated && wordsOf(escalated), "Escalated: the run waits while the issue's scope is re-decided.");
    assert.equal(escalated?.tone, "serious");
    assert.equal(said({ step: "plan" }), undefined);
  });

  it("says nothing of a wait on a board that has landed or was stopped", () => {
    for (const step of ["halted", "escalated"]) {
      for (const status of ["built", "abandoned"]) {
        const { run, standing } = scopeOf({ status, wip: { step, resume: "qa", waitingOn: "x" } });
        assert.equal(waitLine("k", run, standing, place), undefined, `${status}, ${step}`);
        assert.equal(standing.held, false, `${status}, ${step}`);
        assert.equal(standing.kind, status === "built" ? "run" : "cancelled", `${status}, ${step}`);
      }
    }
  });

  it("says which issues landed together with one", () => {
    const own = landedTogether("k", [34, 43], undefined, place);
    assert.deepEqual(lines(own), ["landed together with", "#34", "#43"]);
    const other = landedTogether("k", [33], "o/lib", place);
    assert.deepEqual(lines(other), ["landed together with", "lib#33"]);
    assert.deepEqual(at("k/o/lib#33", other).action, { kind: "openLink", href: "https://github.com/o/lib/issues/33" });
    assert.equal(landedTogether("k", [], undefined, place), undefined);
  });

  it("says a unit's run in a word", () => {
    /** @param {object} live @param {object} [wip] */
    const said = (live, wip) => {
      const line = runState("k", unitRun(live, wip), true);
      return [wordsOf(line), at("k/state", line).marks?.map(({ kind }) => kind)];
    };
    assert.deepEqual(said({ step: "qa" }), ["▶ run at Quality Review", ["FullPulse"]]);
    assert.deepEqual(said({ detail: "x" }), ["▶ run at ?", ["FullPulse"]]);
    const fixing = { remediation: { pass: 2, route: "remediation" } };
    assert.deepEqual(said({ step: "halted", resume: "remediation", ...fixing }), [
      "⏸ waiting on you at Correction",
      ["Ring"],
    ]);
    assert.deepEqual(said({ step: "escalated", last: "remediation", ...fixing }), [
      "⇧ escalated at Correction of Quality Review 2",
      ["Ring"],
    ]);
    assert.deepEqual(said({ step: "halted" }), ["⏸ waiting on you", ["Ring"]]);
    assert.deepEqual(said({ step: "cancelled" }), ["✕ run cancelled", undefined]);
    assert.deepEqual(said({ step: "qa" }, { step: "halted" }), ["▶ run at Quality Review", ["Ring"]]);
    assert.equal(at("k/state", runState("k", unitRun({ step: "qa" }), false)).marks, undefined);
  });

  it("names a Row, and dates a fact, where the data does", () => {
    const own = scopeOf({ rows: [{ id: "x", name: "The first" }, { id: "a", name: "The one" }, { id: "b" }] });
    assert.deepEqual(
      ["a", "b"].map((id) => nameOfRow(id, own)),
      ["The one", "b"],
    );
    const unit = unitRun({ step: "plan", rowNames: { x: "The first", b: "Its own" } });
    assert.deepEqual(
      ["a", "b"].map((id) => nameOfRow(id, unit)),
      ["a", "Its own"],
    );
    assert.equal(momentFact("k", "since", undefined), undefined);
  });
});
