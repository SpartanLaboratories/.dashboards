// Holds src/boards/runs/states.js: the glyph, the word and the tone of each state, and what an issue's data says
// of each.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  IMPACTS,
  ROW_STATES,
  holdOf,
  impactOf,
  isUnderWay,
  landedInto,
  reviewsShown,
  rowStatus,
  shownState,
  verdictOf,
} from "../../../../src/boards/runs/states.js";
import { looks } from "../trees.js";
import { modelOf, rowOf } from "./models.js";

describe("src/boards/runs/states.js", () => {
  it("shows each state with its glyph, its word and its tone", () => {
    assert.deepEqual(looks(ROW_STATES), [
      "landed: ✓ landed, good",
      "complete: ☑ complete · not merged, good",
      "building: ● building, neutral",
      "planning: ● planning, neutral",
      "halted: ⏸ waiting on you, warning",
      "escalated: ⇧ escalated, serious",
      "abandoned: ✕ cancelled, critical",
      "next: → next · not started, neutral, planned",
      "not-started: … not started, neutral, planned",
      "in-progress: ▸ in progress, neutral",
      "merged: ✓ merged · awaiting close, good",
      "not-planned: ⊖ closed · not planned, neutral",
      "duplicate: ⊜ closed · duplicate, neutral",
      "closed: ✓ closed, good",
      "no-board: – no board, neutral, planned",
    ]);
    assert.deepEqual(looks(IMPACTS), [
      "planned: … impact planned, neutral, planned",
      "partial: ◐ impact partly reconciled, warning",
      "as-built: ✓ impact as built, good",
    ]);
    for (const table of [ROW_STATES, IMPACTS]) {
      assert.ok(Object.isFrozen(table) && Object.values(table).every(Object.isFrozen));
    }
  });

  it("reads a status it does not know, and none, as no board; a landed Row closed with no merge as closed", () => {
    for (const status of Object.keys(ROW_STATES)) {
      assert.equal(rowStatus(rowOf({ status })), status);
    }
    for (const status of ["paused", "constructor", undefined]) {
      assert.equal(rowStatus(rowOf({ status })), "no-board");
    }
    assert.equal(shownState(rowOf({ status: "landed", closed: true })), "closed");
    assert.equal(shownState(rowOf({ status: "landed" })), "landed");
    assert.equal(shownState(rowOf({ status: "building", closed: true })), "building");
  });

  it("reads a verdict: running where it is not known, none where a run that is over left one running", () => {
    /** @param {string | undefined} verdict @param {string} [status] */
    const read = (verdict, status = "building") => {
      const row = rowOf({ status, qa: [{ pass: 1, verdict }] });
      return row.qa.map((review) => verdictOf(row, review)).join();
    };
    for (const verdict of ["approved", "changes-requested", "running", "none"]) {
      assert.equal(read(verdict), verdict);
    }
    assert.equal(read("odd"), "running");
    assert.equal(read(undefined, "landed"), "running");
    assert.equal(read("running", "landed"), "none");
    assert.equal(read("running", "abandoned"), "none");
    assert.equal(read("approved", "landed"), "approved");
  });

  it("names the statuses under way", () => {
    const underWay = ["building", "planning", "halted", "escalated", "in-progress"];
    for (const status of underWay) {
      assert.ok(isUnderWay(status), status);
    }
    const others = [...Object.keys(ROW_STATES).filter((status) => !underWay.includes(status)), "odd", "", "Building"];
    assert.deepEqual(others.filter(isUnderWay), []);
    assert.equal(Object.keys(ROW_STATES).length - underWay.length, 10, "every other state of the table is asked");
  });

  it("shows the review running now after those recorded, or the last as fixed in place", () => {
    /** @param {object} fields */
    const shown = (fields) =>
      reviewsShown(rowOf(fields)).map(({ pass, verdict, inPlace }) =>
        [pass, verdict, inPlace].filter(Boolean).join(" "),
      );
    const asked = { verdict: "changes-requested", route: "on-the-spot" };
    const running = [{ pass: 1, verdict: "running" }, { pass: 2, ...asked }];
    assert.deepEqual(shown({ step: "qa", qa: running }), ["1 running", "2 changes-requested"]);
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, verdict: "approved" }] }), ["1 approved"]);
    assert.deepEqual(shown({ step: "qa" }), ["1 running"]);
    const passes = [{ pass: 4, verdict: "changes-requested" }, { pass: 2, verdict: "changes-requested" }];
    // A qaMax of 0 is no limit.
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 0 }).at(-1), "5 running");
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 5 }).at(-1), "5 running");
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 4 }), ["4 changes-requested", "2 changes-requested"]);
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, ...asked }], qaMax: 1 }), ["1 changes-requested fixed"]);
    assert.deepEqual(shown({ step: "remediation", qa: [{ pass: 1, ...asked }] }), ["1 changes-requested fixing"]);
    assert.deepEqual(shown({ step: "landing", qa: [{ pass: 1, ...asked }] }), ["1 changes-requested fixed"]);
    const replanned = { pass: 1, verdict: "changes-requested", route: "re-plan-then-remediation" };
    assert.deepEqual(shown({ step: "remediation", qa: [replanned] }), ["1 changes-requested"]);
  });

  it("reads a hold from the entry, else from the Row's state and status", () => {
    /** @param {object} row @param {string} [hold] */
    const read = (row, hold) => {
      const read = rowOf({ ...row, blocks: [{ issue: 2, hold }] });
      return read.blocks.map((blocked) => holdOf(blocked, read)).join();
    };
    assert.equal(read({ state: "CLOSED" }, "blocks"), "blocks");
    assert.equal(read({ state: "OPEN" }, "enables"), "enables");
    assert.equal(read({ state: "CLOSED" }, "odd"), "enables");
    assert.equal(read({ status: "landed" }), "enables");
    assert.equal(read({ status: "building" }), "blocks");
  });

  it("names the branch a unit landed into until its tracking issue lands", () => {
    /** @param {object} landed @param {readonly object[]} [others] */
    const read = (landed, others = []) => {
      const { rows } = modelOf({ rows: [{ issue: 1, parent: 2, status: "landed", landed }, ...others] });
      return rows[0] === undefined ? undefined : landedInto(rows[0], rows);
    };
    assert.equal(read({ into: "feat/x" }), "landed into feat/x");
    assert.equal(read({ into: "feat/x" }, [{ issue: 2, status: "building" }]), "landed into feat/x");
    assert.equal(read({ into: "feat/x" }, [{ issue: 2, status: "landed" }]), undefined);
    assert.equal(read({}), undefined);
    assert.equal(landedInto(rowOf({ landed: { into: "x" } }), []), undefined);
  });

  it("gives an impact's state where it knows it", () => {
    assert.equal(impactOf(rowOf({ reconciliation: { state: "partial" } })), "partial");
    assert.equal(impactOf(rowOf({ reconciliation: { state: "odd" } })), undefined);
    assert.equal(impactOf(rowOf({})), undefined);
  });
});
