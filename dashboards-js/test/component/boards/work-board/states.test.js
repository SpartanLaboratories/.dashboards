// Holds src/boards/work-board/states.js: the glyph, the word and the tone of each state, and what an issue's data says
// of each.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AS_BUILT,
  BUILDS,
  HOLDS,
  IMPACTS,
  LOCALITIES,
  ROW_STATES,
  VERDICTS,
  asBuiltParts,
  closedWord,
  holdOf,
  impactOf,
  landedInto,
  localityOf,
  reviewsShown,
  rowStatus,
  shownState,
  systemTone,
  verdictOf,
} from "../../../../src/boards/work-board/states.js";
import { modelOf, rowOf } from "./models.js";

/**
 * A table's looks, each as one string.
 * @param {Readonly<Record<string, import("../../../../src/boards/work-board/states.js").Look>>} table
 */
const looks = (table) =>
  Object.entries(table).map(
    ([key, { glyph, word, tone, planned }]) => `${key}: ${glyph} ${word}, ${tone}${planned ? ", planned" : ""}`,
  );

describe("src/boards/work-board/states.js", () => {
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
    assert.deepEqual(looks(VERDICTS), [
      "approved: ✓ approved, good",
      "changes-requested: ✕ changes requested, critical",
      "running: … in progress, neutral, planned",
      "none: – no verdict recorded, neutral",
    ]);
    assert.deepEqual(looks(BUILDS), [
      "blocking: ⊘ blocking, warning",
      "clear: ✓ clear, good",
      "pre-built: ◼ pre-built, neutral",
      "dropped: ✕ dropped, critical",
    ]);
    assert.deepEqual(looks(LOCALITIES), [
      "local-repository: ⌂ repo, locality-repository",
      "local-organization: ◇ org, locality-organization",
      "local-parent-org: △ parent org, locality-parent-organization",
      "external: ↗ external, locality-external",
    ]);
    assert.deepEqual(looks(HOLDS), ["blocks: ⊘ blocks, warning", "enables: → enables, good"]);
    assert.deepEqual(looks(IMPACTS), [
      "planned: … impact planned, neutral, planned",
      "partial: ◐ impact partly reconciled, warning",
      "as-built: ✓ impact as built, good",
    ]);
    assert.deepEqual(looks(AS_BUILT), [
      "as-planned: ✓ as planned, good",
      "amended: + amended, warning",
      "deviated: ≠ deviated, serious",
      "dropped: ✕ dropped, critical",
      "landed: ✓ landed, good",
      "complete: ☑ complete, good",
      "partially-built: ◑ partially built, plain",
      "in-progress: ▶ in progress, accent",
      "deferred: → deferred, neutral, planned",
      "pending: … pending, neutral, planned",
    ]);
    for (const table of [ROW_STATES, VERDICTS, BUILDS, LOCALITIES, HOLDS, IMPACTS, AS_BUILT]) {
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

  it("says why an issue is closed, and nothing of an open one", () => {
    assert.equal(closedWord("CLOSED", "NOT_PLANNED"), "closed · not planned");
    assert.equal(closedWord("CLOSED", "DUPLICATE"), "closed · duplicate");
    assert.equal(closedWord("CLOSED", "COMPLETED"), "closed");
    assert.equal(closedWord("CLOSED", undefined), "closed");
    assert.equal(closedWord("OPEN", "NOT_PLANNED"), undefined);
    assert.equal(closedWord(undefined, undefined), undefined);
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
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 0 }).at(-1), "5 running");
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 5 }).at(-1), "5 running");
    assert.deepEqual(shown({ step: "qa", qa: passes, qaMax: 4 }), ["4 changes-requested", "2 changes-requested"]);
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, ...asked }], qaMax: 1 }), ["1 changes-requested fixed"]);
    assert.deepEqual(shown({ step: "remediation", qa: [{ pass: 1, ...asked }] }), ["1 changes-requested fixing"]);
    assert.deepEqual(shown({ step: "landing", qa: [{ pass: 1, ...asked }] }), ["1 changes-requested fixed"]);
    const replanned = { pass: 1, verdict: "changes-requested", route: "re-plan-then-remediation" };
    assert.deepEqual(shown({ step: "remediation", qa: [replanned] }), ["1 changes-requested"]);
  });

  it("reads a locality from the repository where none is recorded, and none where the data says none", () => {
    /** @param {object} fields */
    const locality = (fields) => {
      const [dependency] = rowOf({ waitsOn: [{ issue: 2, ...fields }] }).waitsOn;
      return dependency === undefined ? undefined : localityOf(dependency, "o/r");
    };
    assert.deepEqual(locality({}), { key: "local-repository" });
    assert.deepEqual(locality({ repo: "o/lib" }), { key: "local-organization" });
    assert.equal(locality({ repo: "p/lib" }), undefined);
    assert.equal(locality({ locality: null }), undefined);
    assert.equal(locality({ locality: "odd" }), undefined);
    assert.deepEqual(locality({ locality: "local-parent-org" }), { key: "local-parent-org" });
    assert.deepEqual(locality({ locality: "external-p" }), { key: "external", name: "p" });
    assert.deepEqual(locality({ locality: "external-" }), { key: "external" });
    assert.deepEqual(locality({ locality: "external" }), { key: "external" });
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

  it("lists the as-built states in the table's order, those it does not know last, by name", () => {
    const parts = asBuiltParts([["zeta", 1], ["pending", 2], ["alpha", 3], ["amended", 0], ["as-planned", 4]]);
    assert.deepEqual(parts, [
      { state: "as-planned", count: 4, glyph: "✓", word: "as planned", tone: "good" },
      { state: "pending", count: 2, glyph: "…", word: "pending", tone: "neutral", planned: true },
      { state: "alpha", count: 3, glyph: "?", word: "alpha", tone: "neutral" },
      { state: "zeta", count: 1, glyph: "?", word: "zeta", tone: "neutral" },
    ]);
  });

  it("gives a system its slot's tone", () => {
    assert.equal(systemTone(undefined), "neutral");
    assert.equal(systemTone({ slug: "a" }), "neutral");
    assert.deepEqual(
      [0, 1, 12, 13].map((slot) => systemTone({ slug: "a", slot })),
      ["neutral", "system-1", "system-12", "neutral"],
    );
    assert.equal(systemTone({ slug: "a", slot: 1, status: "archived" }), "neutral");
    assert.equal(systemTone({ slug: "a", slot: 1, top: "internal tooling" }), "plain");
    assert.equal(systemTone({ slug: "a", slot: 1, name: "Internal Tooling" }), "plain");
    assert.equal(systemTone({ slug: "a", slot: 1, name: "Internal Tooling", top: "Vault" }), "system-1");
  });
});
