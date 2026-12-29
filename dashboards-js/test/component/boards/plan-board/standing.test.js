// Holds src/boards/plan-board/standing.js: where an issue's board, its run, its Rows and its units stand.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  eachOnce,
  heldBy,
  isAtWork,
  isLeftForLater,
  isUnitAtWork,
  mirrorOf,
  openBlockers,
  researchOf,
  reviewsShown,
  routeOf,
  rowState,
  runStandingOf,
  settlementOf,
  standingOf,
  unitNamed,
  unitsNamed,
  verdictKind,
} from "../../../../src/boards/plan-board/standing.js";
import { boardOf, modelOf, rowIn } from "./models.js";

/** @param {object} [fields] */
const standing = (fields) => standingOf(modelOf(fields));
/** @param {object} wip */
const runOf = (wip) => modelOf({ wip }).run;
/** @param {object} fields */
const tracking = (fields) => ({ kind: "tracking", ...fields });
const built = (/** @type {string} */ state) => ({ asBuilt: { state } });

describe("src/boards/plan-board/standing.js", () => {
  it("names how the board's head stands", () => {
    /** @param {string} step @param {object} [fields] */
    const head = (step, fields) => standing({ wip: { step }, ...fields }).head;
    assert.equal(head("landed", tracking({ closed: {} })), "closed");
    assert.equal(head("landed", { closed: {} }), "landed");
    assert.equal(head("landed"), "landed");
    assert.equal(standing({ status: "built" }).head, "landed");
    assert.equal(head("cancelled"), "cancelled");
    assert.equal(standing({ status: "abandoned" }).head, "cancelled");
    assert.equal(head("halted"), "halted");
    assert.equal(head("escalated"), "escalated");
    assert.equal(standing({ status: "planned" }).head, "not-started");
    assert.equal(head("plan"), "working");
    assert.equal(standing({}).head, "working");
  });

  it("stands a waiting run where it resumes", () => {
    /** @param {object} wip */
    const step = (wip) => standing({ wip }).step;
    assert.equal(step({ step: "halted", resume: "plan", last: "qa" }), "plan");
    assert.equal(step({ step: "halted", last: "qa" }), "qa");
    assert.equal(step({ step: "escalated" }), undefined);
    assert.equal(step({ step: "plan", resume: "qa" }), "plan");
    assert.equal(standing({ status: "built", wip: { step: "merge" } }).step, "landed");
  });

  it("sees verdicts being written", () => {
    assert.equal(standing({ wip: { step: "plan" } }).charging, true);
    assert.equal(standing({ wip: { step: "halted", resume: "plan" } }).charging, true);
    assert.equal(standing({ status: "built", wip: { step: "plan" } }).charging, false);
  });

  it("lists what is at work, a foundation's columns among it", () => {
    const wip = { current: ["a.gap", "a.gap"] };
    const rows = [{ id: "a" }];
    assert.deepEqual(standing({ wip, rows }).atWork, ["a.gap"]);
    assert.deepEqual(standing({ wip, foundation: {} }).atWork, ["a.gap", "gap"]);
    assert.deepEqual(standing({ rows, foundation: { considered: true } }).atWork, ["considered"]);
    assert.deepEqual(standing({ foundation: { considered: true } }).atWork, ["gap", "considered"]);
    const options = [{ id: "a", options: [{ id: "x" }] }];
    assert.deepEqual(standing({ rows: options, foundation: { considered: true } }).atWork, []);
    assert.deepEqual(standing(tracking({ foundation: { considered: true } })).atWork, []);
    assert.deepEqual(standing({ wip, status: "built", foundation: {} }).atWork, []);
  });

  it("names the unit up next or says why none", () => {
    /** @param {object} row @param {object} [wip] @param {object} [fields] */
    const next = (row, wip, fields) =>
      standing(tracking({ rows: [{ id: "a", unit: {}, ...row }], wip: { next: "a", ...wip }, ...fields })).next?.id;
    assert.equal(next({}), "a");
    assert.equal(next({}, { current: ["a.built"] }), undefined);
    assert.equal(next(built("landed")), undefined);
    assert.equal(next({ verdict: { kind: "leave", summary: "s" } }), undefined);
    assert.equal(next({ unit: null }), undefined);
    assert.equal(next({}, {}, { status: "built" }), undefined);
    assert.equal(next({}, { next: "b" }), undefined);
    assert.equal(next({}, {}, { kind: "issue" }), undefined);
  });

  it("names the branch until it is merged", () => {
    /** @param {object} [fields] */
    const branch = (fields) => standing({ branch: "feat/x", ...fields }).branch;
    assert.equal(branch(), "feat/x");
    assert.equal(branch({ status: "built" }), undefined);
    assert.equal(branch({ branch: null }), undefined);
    assert.equal(branch(tracking({ status: "planned", wip: { step: "plan" } })), "feat/x");
    assert.equal(branch(tracking({ status: "building" })), undefined);
    assert.equal(branch(tracking({ wip: { step: "implementation" } })), undefined);
    assert.equal(branch(tracking({ wip: { landing: { pr: 3 } } })), undefined);
    assert.equal(branch(tracking({ wip: { landing: { merge: "abc1234" } } })), undefined);
    /** @param {object} row @param {readonly string[]} [current] */
    const withUnit = (row, current) => branch(tracking({ rows: [{ id: "a", unit: {}, ...row }], wip: { current } }));
    assert.equal(withUnit({}), "feat/x");
    assert.equal(withUnit(built("complete")), undefined);
    assert.equal(withUnit({ ...built("landed"), unit: { prior: "landed" } }), "feat/x");
    assert.equal(withUnit({ ...built("complete"), unit: { prior: "in-progress" } }), "feat/x");
    assert.equal(withUnit({}, ["a.built"]), undefined);
    assert.equal(withUnit({}, ["a.units"]), "feat/x");
    assert.equal(withUnit({ unit: null }, ["a.built"]), "feat/x");
    const line = { name: "one-branch", into: "feat/y" };
    assert.equal(branch(tracking({ status: "building", wip: { line } })), "feat/y");
    assert.equal(branch(tracking({ status: "building", wip: { line: { name: "one-branch" } } })), "feat/x");
    assert.equal(branch(tracking({ status: "built", wip: { line } })), undefined);
    assert.equal(branch(tracking({ status: "built", rows: [{ id: "a", unit: {} }] })), undefined);
    assert.equal(branch(tracking({ wip: { line: { name: "per-unit", into: "feat/y" } } })), "feat/x");
    assert.equal(standing(tracking({ wip: { line } })).oneBranch, true);
    assert.equal(standing({ wip: { line } }).oneBranch, false);
  });

  it("reads a unit's mirror's run", () => {
    /** @param {object} wip */
    const read = (wip) => {
      const { kind, step, held, over } = runStandingOf(runOf(wip), false);
      return { kind, step, held, over };
    };
    const running = { step: undefined, held: false, over: false };
    assert.deepEqual(read({ step: "halted", resume: "qa" }), { ...running, kind: "halted", step: "qa", held: true });
    assert.deepEqual(read({ step: "escalated", last: "plan" }), {
      ...running,
      kind: "escalated",
      step: "plan",
      held: true,
    });
    assert.deepEqual(read({ step: "cancelled" }), { ...running, kind: "cancelled", step: "cancelled" });
    assert.deepEqual(read({ status: "abandoned" }), { ...running, kind: "cancelled" });
    assert.deepEqual(read({ step: "plan" }), { ...running, kind: "run", step: "plan" });
    assert.equal(runStandingOf(runOf({}), true).over, true);
    assert.deepEqual(runStandingOf(runOf({ steps: ["plan", "qa"] }), false).steps, ["plan", "qa"]);
    /** @param {object} wip */
    const context = (wip) => runStandingOf(runOf(wip), false).context;
    const remediation = { pass: 3, route: "remediation" };
    const qa = [
      { pass: 2, verdict: "changes-requested", route: "on-the-spot" },
      { pass: 1, verdict: "changes-requested", route: "remediation" },
      { pass: 3, verdict: "approved" },
    ];
    const history = {
      remediation: [{ remediation: { pass: 1 } }, { remediation: { pass: 1, route: "re-plan-then-remediation" } }],
    };
    assert.deepEqual(context({ remediation, qa, history }), { pass: 3, route: "remediation" });
    assert.deepEqual(context({ remediation: { pass: 3 }, qa, history }), { pass: 3, route: "on-the-spot" });
    assert.deepEqual(context({ qa, history }), { pass: 2, route: "on-the-spot" });
    assert.deepEqual(context({ history }), { pass: 1, route: "re-plan-then-remediation" });
    assert.deepEqual(context({}), {});
  });

  it("shows the review running now", () => {
    /** @param {object} wip @param {boolean} [over] */
    const shown = (wip, over = false) =>
      reviewsShown(runOf(wip), over).map(({ pass, verdict, inPlace }) =>
        [pass, verdict, inPlace].filter(Boolean).join(" "),
      );
    const asked = { verdict: "changes-requested" };
    const onTheSpot = { ...asked, route: "on-the-spot" };
    assert.deepEqual(shown({ step: "qa" }), ["1 running"]);
    assert.deepEqual(
      shown({
        step: "qa",
        qa: [
          { pass: 2, ...asked },
          { pass: 1, ...asked },
        ],
      }),
      ["1 changes-requested", "2 changes-requested", "3 running"],
    );
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, verdict: "running" }] }), ["1 running"]);
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, verdict: "approved" }] }), ["1 approved"]);
    assert.deepEqual(shown({ step: "qa", qa: [{ pass: 1, ...asked }], qaMax: 1 }), ["1 changes-requested"]);
    assert.deepEqual(shown({ step: "plan" }), []);
    assert.deepEqual(shown({ step: "qa" }, true), []);
    /** @param {string} name */
    const fix = (name) => ({ steps: [{ name: "Quality Review 9" }, { name, state: "current" }] });
    const one = [{ pass: 1, ...asked }];
    assert.deepEqual(shown({ step: "remediation", qa: one, remediation: fix("Quality Review 2") }), [
      "1 changes-requested",
      "2 running",
    ]);
    assert.deepEqual(shown({ step: "qa", qa: one, remediation: fix("the QA pass #3, last") }), [
      "1 changes-requested",
      "3 running",
    ]);
    assert.deepEqual(shown({ step: "remediation", qa: one, remediation: fix("Quality Review 1") }), [
      "1 changes-requested",
    ]);
    assert.deepEqual(shown({ step: "remediation", qa: one, remediation: fix("Fixes") }), ["1 changes-requested"]);
    const spot = [{ pass: 1, ...onTheSpot }];
    assert.deepEqual(shown({ step: "remediation", qa: spot }), ["1 changes-requested fixing"]);
    assert.deepEqual(shown({ step: "halted", resume: "remediation", qa: spot }), ["1 changes-requested fixing"]);
    assert.deepEqual(shown({ step: "document", qa: spot }), ["1 changes-requested fixed"]);
    assert.deepEqual(shown({ step: "remediation", qa: spot }, true), ["1 changes-requested fixed"]);
    assert.deepEqual(shown({ step: "document", qa: one, remediation: { route: "on-the-spot" } }), [
      "1 changes-requested fixed",
    ]);
  });

  it("shows the last review the run may have while it runs", () => {
    const qa = [{ pass: 1, verdict: "changes-requested" }];
    const shown = reviewsShown(runOf({ step: "qa", qa, qaMax: 2 }), false);
    assert.deepEqual(
      shown.map(({ pass, verdict }) => [pass, verdict]),
      [
        [1, "changes-requested"],
        [2, "running"],
      ],
    );
  });

  it("shows a fix in place under way while the run waits to go back to it", () => {
    const qa = [{ pass: 1, verdict: "changes-requested", route: "on-the-spot" }];
    /** @param {object} wip */
    const inPlace = (wip) => reviewsShown(runOf({ qa, ...wip }), false).at(-1)?.inPlace;
    for (const step of ["halted", "escalated"]) {
      assert.equal(inPlace({ step, resume: "remediation" }), "fixing", step);
      assert.equal(inPlace({ step, last: "remediation" }), "fixing", step);
      assert.equal(inPlace({ step, resume: "document", last: "remediation" }), "fixed", step);
    }
    assert.equal(inPlace({ step: "document", resume: "remediation" }), "fixed");
  });

  it("holds no run that is over", () => {
    for (const step of ["halted", "escalated"]) {
      const { held, kind, over } = runStandingOf(runOf({ step, resume: "qa" }), true);
      assert.deepEqual({ held, kind, over }, { held: false, kind: "run", over: true }, step);
    }
  });

  it("finds a review's route", () => {
    const asked = { pass: 1, verdict: "changes-requested" };
    const remediation = { pass: 1, route: "remediation" };
    const history = { remediation: [{ remediation: { pass: 1, route: "re-plan-then-remediation" } }] };
    /** @param {object} wip */
    const route = (wip) => routeOf(runOf(wip), 1);
    assert.equal(route({ qa: [{ ...asked, route: "on-the-spot" }], remediation, history }), "on-the-spot");
    assert.equal(route({ qa: [asked], remediation, history }), "remediation");
    assert.equal(route({ qa: [asked], remediation: { route: "remediation" }, history }), "remediation");
    assert.equal(
      route({ qa: [asked], remediation: { pass: 2, route: "remediation" }, history }),
      "re-plan-then-remediation",
    );
    assert.equal(route({ qa: [asked] }), undefined);
    const bare = { remediation: { pass: 1 } };
    assert.equal(
      route({ qa: [asked], history: { remediation: [bare, ...history.remediation] } }),
      "re-plan-then-remediation",
    );
  });

  it("gives each Row its state", () => {
    /** @param {object} row @param {object} [fields] */
    const state = (row, fields) => {
      const board = boardOf({ rows: [{ id: "a", ...row }], ...fields });
      return rowState(rowIn(board), board.standing);
    };
    for (const stored of ["as-planned", "amended", "deviated", "dropped", "landed", "complete", "deferred"]) {
      assert.equal(state(built(stored)), stored);
    }
    assert.equal(state(built("odd")), "pending");
    assert.equal(state({}), "pending");
    /** @param {...(string | undefined)} states */
    const said = (...states) => ({ asBuilt: { statements: states.map((one) => ({ text: "t", state: one })) } });
    assert.equal(state(said("as-planned", "deviated", "amended")), "deviated");
    assert.equal(state(said("as-planned", "amended")), "amended");
    assert.equal(state(said("as-planned")), "as-planned");
    assert.equal(state(said("as-planned", undefined)), "pending");
    assert.equal(state(said("as-planned", "odd")), "pending");
    assert.equal(state({ ...said("as-planned"), unit: {} }, tracking({})), "pending");
    const wip = { current: ["a.built"] };
    assert.equal(state({ unit: {} }, tracking({ wip })), "in-progress");
    assert.equal(state({ unit: {} }, tracking({ wip: { current: ["a.units"] } })), "pending");
    assert.equal(state({ unit: {}, ...built("complete") }, tracking({ wip })), "complete");
    /** @param {...string} states */
    const stages = (...states) => ({ wip: { stages: states.map((one) => ({ state: one, rows: ["a"] })) } });
    assert.equal(state({}, stages("done", "current")), "in-progress");
    assert.equal(state({}, stages("done", "todo")), "partially-built");
    assert.equal(state(built("as-planned"), stages("todo", "todo")), "pending");
    assert.equal(state(built("as-planned"), stages("done", "done")), "as-planned");
    assert.equal(state(built("dropped"), stages("current")), "dropped");
    assert.equal(state(built("as-planned"), { wip: { stages: [{ state: "current", rows: ["b"] }] } }), "as-planned");
    assert.equal(state(built("as-planned"), { status: "built", ...stages("current") }), "as-planned");
  });

  it("reads a verdict, what is left and what is settled", () => {
    /** @param {object} row */
    const read = (row) => {
      const board = boardOf({ rows: [{ id: "a", ...row }] });
      return { row: rowIn(board), standing: board.standing };
    };
    const leave = { verdict: { kind: "leave", statements: [{ text: "t" }] } };
    assert.equal(verdictKind(read(leave).row), "leave");
    assert.equal(verdictKind(read({ verdict: { kind: "odd", summary: "s" } }).row), "build");
    assert.equal(verdictKind(read({ verdict: { kind: "leave" } }).row), undefined);
    assert.equal(verdictKind(read({}).row), undefined);
    /** @param {object} row */
    const isLeft = (row) => {
      const { row: one, standing: where } = read(row);
      return isLeftForLater(one, where);
    };
    assert.equal(isLeft(leave), true);
    assert.equal(isLeft({ ...leave, ...built("as-planned") }), true);
    for (const state of ["deviated", "dropped", "deferred", "complete", "landed"]) {
      assert.equal(isLeft({ ...leave, ...built(state) }), false);
    }
    assert.equal(isLeft({ verdict: { summary: "s" } }), false);
    const changes = [{ what: "w", settles: "x" }, { settles: "x" }, { settles: { option: "y", verdict: "declined" } }];
    const { row } = read({ options: [{ id: "x" }, { id: "y" }, { id: "z" }], asBuilt: { changes } });
    const settled = row.options.map((option) => settlementOf(row, option));
    assert.deepEqual(settled, [
      { verdict: "accepted", change: { what: "w", settles: { option: "x" } } },
      { verdict: "declined", change: { settles: { option: "y", verdict: "declined" } } },
      undefined,
    ]);
  });

  it("knows what is at work", () => {
    /** @param {readonly string[]} current @param {object} [fields] */
    const read = (current, fields) => {
      const rows = [{ id: "a", unit: { live: { step: "qa" } } }, { id: "a.b" }];
      const board = boardOf(tracking({ rows, wip: { current }, ...fields }));
      return [isAtWork(rowIn(board), board.standing), mirrorOf(rowIn(board), board.standing)?.step];
    };
    assert.deepEqual(read(["a.gap"]), [true, "qa"]);
    assert.deepEqual(read(["a.units"]), [false, undefined]);
    assert.deepEqual(read(["gap"]), [false, undefined]);
    assert.deepEqual(read(["a.gap"], { kind: "issue" }), [true, undefined]);
    assert.deepEqual(read(["a.gap"], { status: "built" }), [false, undefined]);
  });

  it("knows a unit at work from elsewhere", () => {
    /** @param {object} row */
    const read = (row) => {
      const board = boardOf(tracking({ rows: [{ id: "a", ...row }] }));
      return isUnitAtWork(rowIn(board), board.standing);
    };
    assert.equal(read({ unit: { reading: { status: "building" } } }), true);
    assert.equal(read({ unit: { prior: "in-progress" }, ...built("complete") }), true);
    assert.equal(read({ unit: { reading: { status: "landed" } } }), false);
    assert.equal(read({ unit: { prior: "in-progress" }, ...built("landed") }), false);
    assert.equal(read({ unit: { reading: { status: "building" } }, ...built("landed") }), false);
  });

  const units = tracking({
    rows: [
      { id: "a", unit: { n: 1, issue: 5 } },
      { id: "b", unit: { n: 2, slug: "bee" } },
      { id: "c", unit: { n: 3 } },
      { id: "d", unit: { n: 4, issue: "o/lib#5" } },
    ],
  });

  it("finds the unit a reference names", () => {
    const board = boardOf(units);
    /** @param {import("../../../../src/boards/types.js").Named} named */
    const found = (named) => {
      const read = unitNamed(named, board);
      return [read.named, read.row?.id];
    };
    assert.deepEqual(found({ unit: 1 }), [{ issue: 5 }, "a"]);
    assert.deepEqual(found({ issue: 5 }), [{ issue: 5 }, "a"]);
    assert.deepEqual(found({ issue: 5, repo: "o/lib" }), [{ issue: 5, repo: "o/lib" }, "d"]);
    assert.deepEqual(found({ unit: 2 }), [{ unit: 2, slug: "bee" }, "b"]);
    assert.deepEqual(found({ unit: 3 }), [{ unit: 3, slug: "c" }, "c"]);
    assert.deepEqual(found({ issue: 9 }), [{ issue: 9 }, undefined]);
    assert.deepEqual(found({ unit: 9 }), [{ unit: 9 }, undefined]);
    const unknown = [{ issue: 3 }, { issue: 4 }, { issue: 3, repo: "o/lib" }, { unit: 7 }, { unit: 8 }];
    assert.deepEqual(
      unitsNamed([...unknown, ...unknown], board).map(({ named }) => named),
      unknown,
    );
  });

  it("keeps the blockers that are still to land, each once", () => {
    const board = boardOf(
      tracking({
        rows: [
          { id: "a", unit: { blockedBy: [{ unit: 2 }, 6, { unit: 3 }, { unit: 4 }, { unit: 5 }, 9, 9] } },
          { id: "b", unit: { n: 2, issue: 6 } },
          { id: "c", unit: { n: 3 }, ...built("amended") },
          { id: "d", unit: { n: 4 }, ...built("dropped") },
          { id: "e", unit: { n: 5 }, ...built("deferred") },
        ],
      }),
    );
    // Landed and dropped: neither is still to land. A deferred unit's work may still land, elsewhere or
    // later, so the unit is still waited on.
    assert.deepEqual(
      openBlockers(rowIn(board), board).map(({ named, row }) => [named, row?.id]),
      [
        [{ issue: 6 }, "b"],
        [{ slug: "e", unit: 5 }, "e"],
        [{ issue: 9 }, undefined],
      ],
    );
  });

  it("holds a roadmap's unit back", () => {
    /** @param {object} [fields] @param {object} [unit] */
    const held = (fields, unit) => {
      const needs = [{ artifact: "g:a" }, { artifact: "g:b", out: true }];
      const after = [{ unit: 1 }, { unit: 2 }, { unit: 3 }, { unit: 4 }, { unit: 5 }, 99];
      const rows = [
        { id: "a", unit: { n: 1, needs, after, ...unit } },
        { id: "b", unit: { n: 2 }, ...built("landed") },
        { id: "c", unit: { n: 3 }, ...built("dropped") },
        { id: "d", unit: { n: 4, reading: { status: "landed" } } },
        { id: "e", unit: { n: 5 } },
      ];
      const board = boardOf(tracking({ spans: "repositories", rows, ...fields }));
      const read = heldBy(rowIn(board), board);
      return read && [read.needs.map(({ artifact }) => artifact), read.after.map(({ row }) => row?.id)];
    };
    assert.deepEqual(held(), [["g:a"], ["e"]]);
    assert.equal(held({ spans: null }), undefined);
    assert.equal(held({}, { needs: [], after: [] }), undefined);
    assert.equal(held({}, { reading: { status: "building" } }), undefined);
    assert.equal(held({}, { reading: { status: "landed" } }), undefined);
    assert.equal(held({ wip: { current: ["a.built"] } }), undefined);
  });

  it("gives the least advanced research of a Row", () => {
    /** @param {object} [fields] @param {string} [id] */
    const research = (fields, id) => {
      const questions = [
        { question: "p", rows: ["a"], state: "complete" },
        { question: "q", rows: ["a", "b"], findings: "f.md" },
        { question: "r", rows: ["c"] },
      ];
      const board = boardOf({ rows: ["a", "b", "c", "d"].map((one) => ({ id: one })), wip: { questions }, ...fields });
      return researchOf(rowIn(board, id), board);
    };
    assert.equal(research(), "returned");
    assert.equal(research({}, "c"), "researching");
    assert.equal(research({}, "d"), undefined);
    assert.equal(research({ status: "built" }), undefined);
    assert.equal(research({ status: "abandoned" }), undefined);
  });

  it("keeps the first of the entries that are one, and every one with no identity", () => {
    const entries = Object.freeze([
      { name: "a", at: 1 },
      { at: 2 },
      { name: "b", at: 3 },
      { name: "a", at: 4 },
      { at: 5 },
      { name: "a", at: 6 },
    ]);
    const once = eachOnce(entries, ({ name }) => name);
    assert.deepEqual(
      once.map(({ at }) => at),
      [1, 2, 3, 5],
    );
    assert.equal(once[0], entries[0]);
    assert.ok(Object.isFrozen(once));
    assert.deepEqual(eachOnce([], () => "a"), []);
  });
});
