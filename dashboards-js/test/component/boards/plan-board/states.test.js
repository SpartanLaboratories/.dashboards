// Holds src/boards/plan-board/states.js: the glyph, the word, the tone and the meaning of each state of an issue's
// board, the names a word alone says, the look of an option and of a stage, and the words of a unit read from another
// repository.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { AS_BUILT } from "../../../../src/boards/looks.js";
import {
  API_CHANGES,
  COMPATIBILITIES,
  DUMP_CHECKS,
  EFFECTS,
  EXTEND_TIERS,
  HEAD_STATES,
  NEEDS,
  OPTION_STATES,
  PARTY_KINDS,
  PLAN_STAGE_STATES,
  POINT_STATES,
  RECONCILIATIONS,
  RESEARCH_STATES,
  REVIEW_RESULTS,
  RUN_KINDS,
  STAGE_ENDS,
  STAGE_STATES,
  STATUSES,
  TEST_RESULTS,
  TIERS,
  optionLook,
  planStageLook,
  readingGoes,
  readingWords,
  stageLook,
} from "../../../../src/boards/plan-board/states.js";
import { VERDICTS } from "../../../../src/boards/reviews.js";

/** @typedef {import("../../../../src/boards/looks.js").Look} Look */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Option} Option */
/** @typedef {import("../../../../src/boards/plan-board/types.js").PlanStage} PlanStage */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Reading} Reading */

/** @param {Look} look */
const said = ({ glyph, word, tone, planned, meaning }) =>
  `${glyph} ${word}, ${tone}${planned ? ", planned" : ""}${meaning === undefined ? "" : ` — ${meaning}`}`;

/** @param {Look} look */
const drawn = ({ glyph, word, tone, planned }) => `${glyph} ${word}, ${tone}${planned ? ", planned" : ""}`;

/** @param {Readonly<Record<string, Look>>} table */
const written = (table) => Object.entries(table).map(([name, look]) => `${name}: ${said(look)}`);

describe("src/boards/plan-board/states.js", () => {
  it("shows each state with its glyph, its word, its tone and its meaning", () => {
    assert.deepEqual(written(STATUSES), [
      "planned: … planned · nothing built, neutral, planned",
      "building: ● building, neutral",
      "built: ✓ built, good",
      "abandoned: ✕ abandoned, critical",
    ]);
    assert.deepEqual(written(HEAD_STATES), [
      "working: ● Work in progress, accent — the run is under way",
      "halted: ⏸ Waiting on you, warning — the run waits for your answer",
      "escalated: ⇧ Escalated, serious — the run waits while the issue's scope is re-decided",
      "cancelled: ✕ Cancelled, critical — the run was cancelled before it landed; nothing is at work",
      "landed: ✓ Landed, good — merged; nothing is at work",
      "closed: ✓ Closed, good — every unit closed, no merge of its own; nothing is at work",
      "not-started: … Not started, neutral, planned — its board was laid before its run",
    ]);
    assert.deepEqual(written(OPTION_STATES), [
      "accepted: ✓ accepted, good — the option the verdict took",
      "partial: ◐ partial, warning — adopted in part: what was taken, what wasn't",
      "deferred: ◌ deferred, warning, planned — left open at plan time, settled in column 4",
      "declined: ✕ declined, critical — ruled out, with the trade-off",
    ]);
    assert.deepEqual(written(RESEARCH_STATES), [
      "planning: ✎ planning, critical — the question is being drafted",
      "researching: ↻ researching, serious — being researched",
      "returned: ✓ returned, serious — its findings are back, awaiting verification",
      "verifying: ◇ verifying, warning — its findings are being verified",
      "complete: ✔ complete, good — verified; kept until the plan is accepted",
    ]);
    assert.deepEqual(written(POINT_STATES), [
      "open: ! open, warning — raised during the run, not resolved yet",
      "answered: ✓ answered, neutral — a question put to you, answered",
      "waiting: ? waiting on you, warning — a question put to you, not answered yet",
    ]);
    assert.deepEqual(written(STAGE_STATES), [
      "done: ✓ done, strong-neutral — a stage finished, or a unit whose part of the step is done",
      "passed: ✓ passed, good — a check stage that passed",
      "failed: ✕ failed, critical — a check stage that failed",
      "current: ▶ in progress, accent — being worked on now: a stage, a Row a current stage builds, or a unit whose " +
        "run is under way",
      "todo: … to come, neutral, planned — a stage to come, or a unit whose part of the step is to come",
      "unfinished: … in progress when the step ended, neutral, planned — a stage at work when its step ended",
      "unstarted: … not started, neutral, planned — a stage not started when its step ended",
    ]);
    assert.deepEqual(written(PLAN_STAGE_STATES), [
      "accepted: ✓ accepted, good — a check/accept round that accepted it",
      "sent-back: ↺ sent back, warning — a check/accept round that sent it back to be revised, not failed",
      "unrecorded: … not recorded, neutral, planned — a stage passed over, its report not recorded",
    ]);
    assert.deepEqual(written(RUN_KINDS), [
      "run: ▶ run, neutral — a unit in progress: its own run's step, from its board",
      "halted: ⏸ waiting on you, warning — the unit's run waits on you",
      "escalated: ⇧ escalated, serious — the unit's scope is being re-decided",
      "cancelled: ✕ run cancelled, critical — the unit's run was abandoned",
    ]);
    assert.deepEqual(written(REVIEW_RESULTS), [
      "pass: ✓ passed, good",
      "minor: ~ minor findings only, or an on-the-spot fix, warning",
      "other: ✕ other findings, critical",
      "running: … running, accent",
      "none: – no verdict recorded, neutral",
      "unused: … a review not used, neutral, planned",
    ]);
    const tables = [
      STATUSES,
      HEAD_STATES,
      OPTION_STATES,
      RESEARCH_STATES,
      POINT_STATES,
      STAGE_STATES,
      PLAN_STAGE_STATES,
      RUN_KINDS,
      REVIEW_RESULTS,
    ];
    for (const table of tables) {
      assert.ok(Object.isFrozen(table) && Object.values(table).every(Object.isFrozen));
    }
    assert.equal(STAGE_STATES.current, AS_BUILT["in-progress"]);
  });

  it("holds each state's look, frozen, in its order", () => {
    assert.deepEqual(written(RECONCILIATIONS), [
      "planned: … planned, neutral, planned — impact planned: the plan's, nothing reconciled yet",
      "partial: ◐ partly reconciled, warning — impact partly reconciled: changes recorded as the work lands",
      "as-built: ✓ as built, good — impact as built: reconciled with the build",
    ]);
    assert.deepEqual(written(COMPATIBILITIES), ["breaking: ✕ breaking, critical", "notable: ⚠ worth noting, warning"]);
    assert.deepEqual(written(EFFECTS), [
      "none: ○ no change, neutral — effect downstream",
      "additive: + additive, neutral — effect downstream",
      "behaviour: ~ behaviour change, warning — effect downstream",
      "breaking: ! breaking, critical — effect downstream",
    ]);
    assert.deepEqual(written(NEEDS), [
      "none: ○ nothing to change, neutral",
      "optional: ◇ optional change, neutral",
      "required: ! required change, warning — it does not break",
      "breaking: ! required change, critical — not adapting breaks it",
    ]);
    assert.deepEqual(written(API_CHANGES), [
      "added: + added, neutral — API change",
      "changed: ~ changed, warning — API change",
      "deprecated: ⚠ deprecated, warning — API change",
      "removed: ✕ removed, critical — API change",
      "unreleased: ✕ removed, neutral — API change: no released version had it, so nothing breaks",
    ]);
    assert.deepEqual(written(DUMP_CHECKS), [
      "kept: ✓ nothing removed, good — the dump lost no class or member",
      "recorded: ! a recorded removal, warning — the dump lost a class or member, and an API entry records it",
      "unrecorded: ✕ an unrecorded removal, critical — the dump lost a class or member that no API entry records",
    ]);
    assert.deepEqual(written(STAGE_ENDS), [
      "stopped: … not finished when the run ended, neutral, planned — a stage not finished when the run ended",
    ]);
    assert.deepEqual(written(TEST_RESULTS), [
      "passed: ✓ passed, good — its latest run passed",
      "failed: ✕ failed, critical — its latest run failed",
      "skipped: ↷ skipped, neutral — its latest run skipped it",
      "not-run: … not run yet, neutral, planned — no result recorded yet (pending)",
      "untouched: ⊘ not run: untouched by this change, neutral — counted only: never run for this change",
    ]);
    assert.deepEqual(Object.entries(PARTY_KINDS), [
      ["consumer", "consumer"],
      ["system", "system"],
      ["repository", "repository"],
      ["artifact", "published artifact"],
      ["operator", "operator"],
    ]);
    const tiers = [
      ["stable-core", "Stable Core"],
      ["supported-extension", "Supported Extension"],
      ["experimental", "Experimental"],
      ["internal", "internal"],
    ];
    assert.deepEqual(Object.entries(TIERS), tiers);
    assert.deepEqual(Object.entries(EXTEND_TIERS), [...tiers, ["closed", "closed"]]);
    const tables = [
      RECONCILIATIONS,
      COMPATIBILITIES,
      EFFECTS,
      NEEDS,
      API_CHANGES,
      DUMP_CHECKS,
      STAGE_ENDS,
      TEST_RESULTS,
    ];
    for (const table of tables) {
      assert.ok(Object.isFrozen(table) && Object.values(table).every(Object.isFrozen));
    }
    assert.ok([PARTY_KINDS, TIERS, EXTEND_TIERS].every(Object.isFrozen));
  });

  it("gives an option the look of its verdict or of what settled it", () => {
    /** @param {string} verdict @param {{ chosen?: boolean, settled?: string }} [fields] */
    const read = (verdict, { chosen = false, settled } = {}) => {
      const settlement = settled === undefined ? undefined : { verdict: settled, change: {} };
      return drawn(optionLook({ id: "a", verdict, chosen }, settlement));
    };
    assert.equal(read("accepted"), "✓ accepted, good");
    assert.equal(read("partial"), "◐ partial, warning");
    assert.equal(read("partial", { chosen: true }), "◐ partial · chosen, warning");
    assert.equal(read("deferred"), "◌ deferred, warning, planned");
    assert.equal(read("deferred", { settled: "declined" }), "✕ deferred → declined, critical");
    assert.equal(read("deferred", { settled: "partial" }), "◐ deferred → partial, warning");
    assert.equal(read("deferred", { settled: "odd" }), "✓ deferred → accepted, good");
    assert.equal(read("deferred", { settled: "deferred" }), "✓ deferred → accepted, good");
    assert.equal(read("accepted", { settled: "declined" }), "✓ accepted, good");
    assert.equal(read("odd"), "✕ declined, critical");
  });

  it("gives a stage its look while its step runs and after", () => {
    /** @param {Parameters<typeof stageLook>[0]} stage @param {boolean} [finished] */
    const read = (stage, finished = false) => drawn(stageLook(stage, finished));
    assert.equal(read({ state: "done", kind: "work", result: "passed" }), "✓ done, strong-neutral");
    assert.equal(read({ state: "done", kind: "check", result: "passed" }), "✓ passed, good");
    assert.equal(read({ state: "done", kind: "check", result: "failed" }), "✕ failed, critical");
    assert.equal(read({ state: "done", kind: "check" }), "✓ done, strong-neutral");
    assert.equal(read({ state: "done", late: true }), "✓ done · time not recorded, strong-neutral");
    assert.equal(stageLook({ state: "current" }, false), AS_BUILT["in-progress"]);
    assert.equal(read({ state: "todo" }), "… to come, neutral, planned");
    assert.equal(read({}), "… to come, neutral, planned");
    assert.equal(read({ state: "done" }, true), "✓ done, strong-neutral");
    assert.equal(read({ state: "current" }, true), "… in progress when the step ended, neutral, planned");
    assert.equal(read({ state: "todo" }, true), "… not started, neutral, planned");
  });

  it("gives a plan stage its look", () => {
    /** @param {Partial<PlanStage>} fields @param {{ passed?: boolean, finished?: boolean }} [when] */
    const read = (fields, { passed = false, finished = false } = {}) =>
      drawn(planStageLook({ id: "check", late: false, rounds: [], ...fields }, passed, finished));
    assert.equal(read({ state: "done", result: "accepted" }), "✓ accepted, good");
    assert.equal(read({ state: "done", result: "sent back" }), "↺ sent back, warning");
    assert.equal(read({ state: "done" }), "✓ done, strong-neutral");
    assert.equal(read({ id: "write", state: "done", result: "accepted" }), "✓ done, strong-neutral");
    assert.equal(read({ state: "done", result: "accepted", late: true }), "✓ accepted · time not recorded, good");
    assert.equal(read({ state: "current" }), "▶ in progress, accent");
    assert.equal(read({ state: "todo" }, { passed: true }), "… not recorded, neutral, planned");
    assert.equal(read({ state: "todo" }), "… to come, neutral, planned");
    assert.equal(read({ state: "current" }, { finished: true }), "… in progress when the step ended, neutral, planned");
    assert.equal(read({ state: "todo" }, { finished: true }), "… not recorded, neutral, planned");
  });

  const chain = { landed: 0, total: 3, started: false };

  it("says whether a reading is going", () => {
    /** @param {Partial<Reading>} fields */
    const goes = (fields) => readingGoes({ unread: false, ...fields });
    for (const status of ["planning", "building", "in-progress", "complete", "merged", "halted", "escalated"]) {
      assert.equal(goes({ status }), true, status);
    }
    for (const status of ["landed", "abandoned", "not-planned", "duplicate", "not-started", "odd", "constructor"]) {
      assert.equal(goes({ status }), false, status);
    }
    assert.equal(goes({}), false);
    for (const step of ["merge", "sub-issues", "boards"]) {
      assert.equal(goes({ status: "building", step, chain }), false, step);
    }
    assert.equal(goes({ status: "building", step: "plan", chain }), true);
    assert.equal(goes({ status: "building", step: "sub-issues", chain: { ...chain, started: true } }), true);
    assert.equal(goes({ status: "building", step: "sub-issues" }), true);
  });

  it("says where a unit read elsewhere stands", () => {
    /** @param {Partial<Reading>} fields */
    const words = (fields) => readingWords({ unread: false, ...fields });
    const expected = {
      landed: "landed",
      merged: "merged, awaiting close",
      complete: "complete, not merged",
      building: "in progress",
      planning: "in progress",
      "in-progress": "in progress",
      halted: "waiting on you",
      escalated: "escalated",
      abandoned: "cancelled",
      "not-planned": "closed, not planned",
      duplicate: "closed as a duplicate",
      odd: "not started",
    };
    for (const [status, word] of Object.entries(expected)) {
      assert.equal(words({ status }), word);
    }
    assert.equal(words({}), "not started");
    assert.equal(words({ status: "building", step: "boards", chain }), "planned, no unit of its own started");
    assert.equal(words({ status: "halted", step: "boards", chain }), "waiting on you");
    assert.equal(words({ status: "building", unread: true }), "");
  });

  it("keeps the looks of one display apart", () => {
    const wip = [
      HEAD_STATES,
      STAGE_STATES,
      PLAN_STAGE_STATES,
      RUN_KINDS,
      POINT_STATES,
      RESEARCH_STATES,
      VERDICTS,
      AS_BUILT,
    ];
    const design = [AS_BUILT, OPTION_STATES, RESEARCH_STATES, RUN_KINDS, VERDICTS];
    for (const tables of [wip, design]) {
      const seen = tables.flatMap((table) =>
        Object.values(table).filter((look) => table !== STAGE_STATES || look !== AS_BUILT["in-progress"]),
      );
      const looks = seen.map(({ glyph, tone, word }) => `${glyph} ${word}, ${tone}`);
      assert.deepEqual(looks.toSorted(), [...new Set(looks)].toSorted());
    }
  });
});
