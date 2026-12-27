// Holds src/boards/plan-board/step-bodies.js: what the record of each step holds while the run is at it and once a
// visit to it has ended, from the smallest record and from a full one, with every word written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { finishedBody, runningBody } from "../../../../src/boards/plan-board/step-bodies.js";
import { at, lines, wordsOf } from "../trees.js";
import { scopeOf, unitScopeOf } from "./models.js";

const AT = "2026-10-01T10:00:00Z";

/** @param {string} step @param {object} [wip] @param {object} [fields] */
function running(step, wip = {}, fields = {}) {
  return runningBody("k", step, scopeOf({ wip: { step, ...wip }, ...fields }));
}

/** @param {string} step @param {object} [wip] @param {object} [fields] */
const says = (step, wip, fields) => running(step, wip, fields).map(wordsOf);

/**
 * The words of a finished visit to a step.
 * @param {string} step
 * @param {object} [visit]
 * @param {object} [wip]
 * @param {object} [fields]
 */
function said(step, visit = {}, wip = {}, fields = {}) {
  const scope = scopeOf({ wip: { step: "landed", history: { [step]: [visit] }, ...wip }, ...fields });
  const past = scope.run.history[0]?.[1][0];
  assert.ok(past !== undefined);
  return finishedBody("k", step, past, scope).map(wordsOf);
}

/** @param {readonly import("../../../../src/elements/types.js").BoardElement[]} body @param {string} key */
function statuses(body, key) {
  const bar = at(key, ...body);
  assert.ok(bar.kind === "StepBar");
  return bar.steps.map(({ text, status = "todo" }) => `${text}: ${status}`);
}

describe("src/boards/plan-board/step-bodies.js", () => {
  it("draws the body of the running steps before the plan", () => {
    assert.deepEqual(says("sizing"), ["The issue is being sized: its systems and how much planning it takes."]);
    assert.deepEqual(says("interview"), ["No interview question recorded yet."]);
    assert.deepEqual(says("interview", { interview: [{ text: "Which?" }] }), [
      "0 of 1 question answered · 1 waiting ? waiting on you Which?",
    ]);
    assert.deepEqual(says("research").slice(1), ["No research event recorded yet."]);
    assert.deepEqual(says("research", { research: { nothing: true, since: { complete: AT } } }), [
      `Nothing to research: no question needed research, so the next step followed. at ${AT}`,
    ]);
    assert.deepEqual(says("research", { research: { phase: "planning", drafted: 3 } }).slice(1), [
      "Planning the research questions: 3 drafted so far.",
    ]);
    const questions = [
      { question: "one", state: "verifying", rows: ["a", "x"], findings: "research/one.md", returned: AT },
      { question: "two", started: AT },
    ];
    const full = running(
      "research",
      { questions, research: { since: { planning: AT } } },
      { rows: [{ id: "a", name: "The `one`" }] },
    );
    assert.deepEqual(full.slice(1).map(wordsOf), [
      `planning from ${AT}`,
      "1 of 2 questions returned · 1 verifying",
      `◇ verifying one bears on The one, x returned ${AT} findings research/one.md`,
      `↻ researching two bears on no Row: the whole Considered column sent ${AT}`,
    ]);
  });

  it("draws the body of the running architecture and plan", () => {
    assert.deepEqual(says("architecture", {}, { rows: [{ id: "a", options: [{ id: "x" }] }] }), [
      "The architecture weighs the options and decomposes the work into its units; the step ends at its sign-off.",
      "1 option weighed so far",
    ]);
    const architecture = {
      stages: [
        { id: "write", state: "done" },
        { id: "check", state: "current" },
      ],
    };
    const drafted = running(
      "architecture",
      { architecture },
      { kind: "tracking", rows: [{ id: "a", unit: { n: 1 } }] },
    );
    assert.deepEqual(drafted.slice(0, 2).map(wordsOf), [
      "Architecture stage 2 of 2: check/accept · 1 done",
      "The architecture is drafted with its units, checked and accepted, and put to you; once you sign it off, its " +
        "consequences are written.",
    ]);
    assert.equal(drafted.length, 3);
    const names = ["`a`", "b", "c", "d", "e", "f", "g"];
    const rows = [{ id: "w", verdict: { summary: "Yes" } }, ...names.map((name, index) => ({ id: `r${index}`, name }))];
    assert.deepEqual(says("plan", {}, { rows }).slice(1), [
      "1 of 8 verdicts written",
      "Still to write: a, b, c, d, e, f, and 1 more.",
    ]);
    const plan = { state: "re-pass", stages: [{ id: "write", state: "done" }] };
    assert.deepEqual(says("plan", { plan }).slice(0, 2), [
      "1 of 1 plan stage done",
      "The plan this unit takes from its parent's architecture is re-validated against the code as it is now, then " +
        "drafted in full, checked and accepted, its consequences written, and reported to you.",
    ]);
  });

  it("says what a plan is passed again for", () => {
    /** @param {object} plan @param {object} [wip] @param {object} [fields] */
    const passed = (plan, wip = {}, fields = {}) => {
      const body = running("plan", { plan: { state: "re-pass", ...plan }, ...wip }, fields);
      return [statuses(body, "k/bar")[0], ...body.slice(1).map(wordsOf)];
    };
    assert.deepEqual(statuses(running("plan"), "k/bar"), ["plan writing: current", "plan accepted: todo"]);
    const resolution = { remediation: { route: "re-plan-then-remediation" } };
    assert.deepEqual(passed({ from: "qa", pass: 2 }, resolution), [
      "re-pass after Quality Review 2: current",
      "The plan is re-passed to answer Quality Review 2's findings; the fixes and the next review follow.",
    ]);
    const verified = "The plan this unit takes from its parent's architecture is verified, and the unit's own written.";
    assert.deepEqual(passed({ from: "parent" }, {}, { parent: { issue: 7 } }), [
      "re-pass from #7's plan: current",
      verified,
    ]);
    assert.deepEqual(passed({ from: "parent" }), ["re-pass from the parent's plan: current", verified]);
    assert.deepEqual(passed({ from: "existing", against: "main" }), [
      "re-pass verifying the existing plan against main: current",
      "The plan already written is verified against main as it stands now, and each delta recorded.",
    ]);
    assert.deepEqual(passed({ from: "existing" }), [
      "re-pass verifying the existing plan: current",
      "The plan already written is verified against the code as it stands now, and each delta recorded.",
    ]);
    assert.deepEqual(passed({}), ["re-pass: current", verified]);
    const live = { step: "plan", plan: { state: "re-pass", from: "parent" }, verdicts: { written: 1, total: 3 } };
    const unit = unitScopeOf({
      kind: "tracking",
      wip: { step: "implementation", current: ["a.asBuilt"] },
      rows: [{ id: "a", unit: { n: 1, live } }],
    });
    const body = runningBody("k", "plan", unit);
    assert.equal(statuses(body, "k/bar")[0], "re-pass from #1's plan: current");
    assert.equal(wordsOf(at("k/verdicts", ...body)), "1 of 3 verdicts written");
    assert.equal(body.length, 3);
  });

  it("draws the body of the running build and reviews", () => {
    assert.deepEqual(says("branch"), ["Plan accepted; the branch is confirmed next."]);
    assert.deepEqual(says("implementation"), ["Its stages are in the plan; none recorded here yet."]);
    const stages = [{ id: "S1", state: "done" }, { id: "S2", state: "current" }, { id: "S3" }];
    assert.equal(says("implementation", { stages })[0], "Stage S2 of 3 · 1 done");
    assert.equal(says("implementation", { stages: stages.slice(0, 1) })[0], "1 of 1 stage done");
    const units = {
      kind: "tracking",
      rows: [
        { id: "a", unit: { n: 1 } },
        { id: "b", unit: { n: 2 } },
      ],
    };
    assert.deepEqual(says("implementation", {}, units), ["No unit is at work."]);
    assert.deepEqual(says("implementation", { current: ["a.asBuilt"] }, units), [
      "1 unit at work: it has its own Card below.",
    ]);
    assert.deepEqual(says("implementation", { current: ["a.asBuilt", "b.asBuilt"] }, units), [
      "2 units at work: each has its own Card below.",
    ]);
    const review = { pass: 1, verdict: "changes-requested", route: "remediation", findings: { code: 2 } };
    assert.deepEqual(says("qa", { qa: [review], qaMax: 3 }), [
      "Quality Review 2 running · at most 3 reviews",
      "✕ Quality Review 1 · changes requested 2 findings (2 code) route: a Correction, then the next review",
      "… Quality Review 2 · in progress",
    ]);
    const history = {
      remediation: [
        { remediation: { pass: 1, route: "remediation" }, since: AT, ended: AT },
        { remediation: { pass: 2 } },
      ],
    };
    const second = { ...review, pass: 2 };
    const steps = [{ name: "Fixes", state: "current" }];
    const fix = running("remediation", { qa: [review, second], remediation: { pass: 2, steps }, history });
    assert.deepEqual(fix.filter(({ key }) => key !== "k/stages").map(wordsOf), [
      "Answering Quality Review 2 · changes requested",
      "Route: a Correction, then the next review.",
      "✕ Quality Review 2 · changes requested 2 findings (2 code) route: a Correction, then the next review",
      "Before this one Correction: answering Quality Review 1 · a Correction, then the next review " + `ended ${AT}`,
    ]);
    assert.equal(at(`k/before/${AT}`, ...fix).kind, "Group");
  });

  it("draws the body of the running landing", () => {
    const document =
      "The documents are brought up to the build on the branch: the documentation reviewed and reconciled, the Dokka " +
      "check, the plan and its consequences reconciled, the README and the CHANGELOG, and the state boards as built, " +
      "then the Document commit that carries them.";
    assert.deepEqual(says("document"), [document, "No stage recorded yet."]);
    const line = { line: { name: "one-branch", into: "feat/x" } };
    assert.deepEqual(says("document", line, { kind: "tracking" }), [
      document,
      "No stage recorded yet: the tracking issue's own landing, after its last unit, brings the documents up to the " +
        "build on the branch feat/x , and then merges the branch into the default branch.",
    ]);
    const tasks = [
      { id: "readme", state: "current" },
      { id: "boards", state: "current" },
      { id: "plan", state: "done" },
    ];
    const qa = [{ pass: 1, verdict: "approved", report: "build/r.html" }];
    assert.deepEqual(says("document", { document: { tasks }, qa }).slice(1, 3), [
      "The test report of Quality Review 1: build/r.html (a build output, not committed)",
      "1 of 3 stages done · 2 in parallel",
    ]);
    const event = { name: "landing", note: "accepted, PR #7" };
    assert.deepEqual(says("landing", { steps: ["document", "landing"], event }), [
      "The documents and the state boards are on the branch; the land is accepted ( PR #7 ): the branch carries the " +
        "code, the version bump, the reconciled documents and the state boards; the merge is next.",
    ]);
    assert.deepEqual(says("landing", { steps: ["document", "landing"] }), [
      "The documents and the state boards are on the branch; the land follows; the merge is next.",
    ]);
    const holds =
      "the branch brought up to date, the code, the version bump and the reconciled documents committed on it.";
    assert.deepEqual(says("landing", { steps: ["landing", "merge"], qa, event: { name: "landing" } }), [
      `Quality Review 1 approved; the land is accepted: ${holds}`,
    ]);
    assert.deepEqual(says("landing", { steps: ["landing", "merge"] }), [
      `The review approved; the land follows: ${holds}`,
    ]);
    assert.deepEqual(says("landing", { event }), [
      "The review approved; the land is accepted and being merged in PR #7 , its state boards refreshed on the branch " +
        "before the merge.",
    ]);
    assert.deepEqual(says("landing"), [
      "The review approved; the land follows: its state boards refreshed on the branch, then the merge.",
    ]);
    assert.deepEqual(says("state-boards"), [
      "The pre-merge refresh: the state boards brought up on the branch as built, stamped at its head, and committed " +
        "there in one board commit; the merge follows.",
    ]);
    assert.deepEqual(says("merge", { event: { name: "merge", note: "PR #7" } }), [
      "The pull request PR #7 is being merged; landed follows the merge.",
    ]);
    assert.deepEqual(says("merge", { event }), ["The pull request is being merged; landed follows the merge."]);
  });

  it("names the review with the highest number as the last, whatever the order of the data", () => {
    const qa = [
      { pass: 2, verdict: "approved", report: "b/two.md" },
      { pass: 1, verdict: "changes-requested", report: "a/one.md" },
    ];
    assert.equal(
      says("document", { qa })[1],
      "The test report of Quality Review 2: b/two.md (a build output, not committed)",
    );
    assert.deepEqual(says("landing", { qa }), [
      "Quality Review 2 approved; the land follows: its state boards refreshed on the branch, then the merge.",
    ]);
  });

  it("draws the smallest record of a running review, fix and landing", () => {
    assert.deepEqual(says("qa"), ["Quality Review 1 running", "… Quality Review 1 · in progress"]);
    const fix = running("remediation");
    assert.deepEqual(
      fix.map(({ key }) => key),
      ["k/answering", "k/stages", "k/note"],
    );
    assert.equal(wordsOf(at("k/answering", ...fix)), "Answering Quality Review ?");
    assert.deepEqual(says("landing", { event: { name: "landing" } }), [
      "The review approved; the land is accepted and being merged, its state boards refreshed on the branch before the " +
        "merge.",
    ]);
  });

  it("draws the smallest record of a finished fix, landing and merge", () => {
    assert.deepEqual(said("remediation"), ["Answering Quality Review ?", "No stage was recorded."]);
    assert.deepEqual(said("remediation", { remediation: { pass: 1 } }), [
      "Answering Quality Review 1",
      "No stage was recorded.",
    ]);
    assert.deepEqual(said("landing", { event: { name: "landing" } }), [
      "The review had approved; the land was accepted and merged.",
    ]);
    assert.deepEqual(said("merge"), ["The pull request was merged."]);
  });

  it("draws the body of a step the board does not know", () => {
    assert.deepEqual(says("other"), ["Nothing recorded for this step."]);
    assert.deepEqual(says("other", { detail: "x" }), []);
    assert.deepEqual(runningBody("k", undefined, scopeOf()).map(wordsOf), ["Nothing recorded for this step."]);
  });

  it("draws the body of each finished step", () => {
    assert.deepEqual(said("sizing", { to: "interview" }), ["Sized: the run starts at Interview."]);
    assert.deepEqual(said("sizing"), ["Sized."]);
    assert.deepEqual(said("interview"), ["No interview question was recorded."]);
    assert.deepEqual(said("research").slice(1), ["No research event was recorded."]);
    assert.deepEqual(said("architecture"), [
      "The architecture weighed the options and decomposed the work into its units.",
    ]);
    const written = { stages: [{ id: "write", state: "done" }, { id: "check" }] };
    assert.equal(
      said("architecture", { architecture: written, endedBy: "plan-accepted" })[0],
      "1 of 2 architecture stages done · architecture final",
    );
    assert.equal(
      said("architecture", { architecture: written })[0],
      "1 of 2 architecture stages done · not made final in this visit",
    );
    assert.equal(
      said("plan", { plan: written, endedBy: "plan-accepted" })[0],
      "1 of 2 plan stages done · plan accepted",
    );
    assert.deepEqual(said("plan", { endedBy: "halted" }).slice(1), ["The plan was not accepted in this visit."]);
    assert.equal(said("plan", { endedBy: "plan-accepted" }).length, 1);
    assert.deepEqual(said("branch"), ["No branch is recorded for this step."]);
    assert.deepEqual(said("branch", { branch: "feat/x" }), ["The branch: feat/x ."]);
    assert.deepEqual(said("implementation"), ["No stage was recorded."]);
    assert.equal(said("implementation", { stages: [{ id: "S1", state: "done" }] })[0], "1 of 1 stage done");
    assert.deepEqual(said("qa"), ["No review verdict was recorded in this visit."]);
    const qa = [{ pass: 1, verdict: "approved" }];
    assert.deepEqual(said("qa", { qa }), ["✓ Quality Review 1 · approved findings not recorded"]);
    assert.deepEqual(said("remediation", { remediation: { pass: 1, route: "on-the-spot" } }), [
      "Answering Quality Review 1",
      "Route: fixed on the spot, no additional review.",
      "No stage was recorded.",
    ]);
    assert.deepEqual(said("document"), ["No stage was recorded."]);
    assert.equal(said("document", { document: { tasks: [{ id: "readme" }] } })[0], "0 of 1 stage done");
    assert.deepEqual(said("state-boards"), [
      "The state boards were brought up on the branch as built, stamped at its head, and committed there before the " +
        "merge.",
    ]);
    assert.deepEqual(said("merge", { event: { name: "merge", note: "PR #7" } }), [
      "The pull request PR #7 was merged.",
    ]);
    const units = { units: { done: 1, total: 2 } };
    assert.deepEqual(said("sub-issues", units), ["1 of 2 units filed as sub-issues"]);
    assert.deepEqual(said("sub-issues", units, {}, { spans: "repos" }), ["1 of 2 units filed"]);
    assert.deepEqual(said("boards", units), ["1 of 2 units with a board"]);
    assert.deepEqual(said("other"), []);
  });

  it("says how a landing went", () => {
    const event = { name: "landing", note: "PR #7" };
    assert.deepEqual(said("landing", { event }, { steps: ["document", "landing"] }), [
      "The land was accepted ( PR #7 ): the branch carried the code, the version bump, the reconciled documents and " +
        "the state boards.",
    ]);
    assert.deepEqual(said("landing", {}, { steps: ["landing", "merge"] }), [
      "The review had approved; the land was accepted: the branch brought up to date, the code, the version bump and " +
        "the reconciled documents committed on it.",
    ]);
    assert.deepEqual(said("landing", { event }), [
      "The review had approved; the land was accepted and merged in PR #7 .",
    ]);
    assert.deepEqual(said("landing"), ["The review had approved; the merge followed."]);
  });

  it("reads the research phase from the questions where none is named", () => {
    /** @param {readonly string[]} states @param {object} [research] */
    const bar = (states, research = {}) => {
      const questions = states.map((state, index) => ({ question: `q${index}`, state }));
      return statuses(running("research", { questions, research }), "k/bar").map((step) => step.replace(/^.*: /u, ""));
    };
    assert.deepEqual(bar(["returned", "verifying"]), ["done", "done", "current"]);
    assert.deepEqual(bar(["complete", "complete"]), ["done", "done", "done"]);
    assert.deepEqual(bar(["planning", "returned"]), ["done", "current", "todo"]);
    assert.deepEqual(bar(["planning", "planning"]), ["current", "todo", "todo"]);
    assert.deepEqual(bar([]), ["todo", "todo", "todo"]);
    assert.deepEqual(bar(["planning"], { phase: "verification" }), ["done", "done", "current"]);
    const visit = { research: { phase: "research" } };
    const scope = scopeOf({ wip: { step: "landed", history: { research: [visit] } } });
    const past = scope.run.history[0]?.[1][0];
    assert.ok(past !== undefined);
    assert.deepEqual(statuses(finishedBody("k", "research", past, scope), "k/bar"), [
      "planning: done",
      "research: done",
      "verification: todo",
    ]);
  });

  it("says the stages a fix takes while none is recorded", () => {
    /** @param {string} [route] */
    const expected = (route) => {
      const body = running("remediation", { qaMax: 3, remediation: { pass: 1, ...(route && { route }) } });
      assert.equal(
        wordsOf(at("k/note", ...body)),
        "Correction or Resolution after a Quality Review; each stage is recorded as it runs.",
      );
      const stages = at("k/stages", ...body);
      return "children" in stages ? (stages.children ?? []).map((stage) => ("text" in stage ? stage.text : "")) : [];
    };
    const next = "Quality Review 2, of at most 3 · to come";
    assert.deepEqual(expected("on-the-spot"), [
      "Minor fixes for Quality Review 1, made on the spot · in progress",
      "The Document step, with no additional review · to come",
    ]);
    assert.deepEqual(expected("re-plan-then-remediation"), [
      "Plan re-pass for Quality Review 1's findings · in progress",
      "Fixes · to come",
      next,
    ]);
    assert.deepEqual(expected("remediation"), ["Fixes for Quality Review 1's findings · in progress", next]);
    assert.deepEqual(expected(), [
      "Fixes for the findings of Quality Review 1, with a plan re-pass first where the plan itself is wrong · in progress",
      next,
    ]);
  });

  it("counts the units filed and with a board", () => {
    const rows = [
      { id: "a", name: "The one", unit: { n: 1, issue: 5, board: "5-a/dashboard.html" } },
      { id: "b", name: "The two", unit: { n: 2, issue: 6 } },
      { id: "c", unit: { n: 3 } },
    ];
    /** @param {string} step @param {object} [wip] @param {object} [fields] */
    const units = (step, wip = {}, fields = {}) => {
      const body = running(step, wip, { kind: "tracking", rows, ...fields });
      const group = at("k/units", ...body);
      const marked = body
        .flatMap((one) => ("children" in one ? (one.children ?? []) : []))
        .filter((line) => "children" in line && line.children?.some(({ marks }) => marks !== undefined));
      return [...lines(group), marked.map(({ key }) => key)];
    };
    assert.deepEqual(units("sub-issues"), [
      "2 of 3 units filed as sub-issues",
      "✓ done 1. #5 The one filed",
      "✓ done 2. #6 The two filed",
      "▶ in progress 3. c to file",
      ["k/units/unit/c"],
    ]);
    assert.equal(units("sub-issues", {}, { spans: "repos" })[0], "2 of 3 units filed");
    assert.deepEqual(units("boards", { current: ["b.units", "c.units"] }), [
      "1 of 3 units with a board",
      "✓ done 1. #5 The one board created",
      "▶ in progress 2. #6 The two its board to create",
      "▶ in progress 3. c its sub-issue first",
      ["k/units/unit/b", "k/units/unit/c"],
    ]);
    assert.equal(units("boards", {}, { spans: "repos" })[3], "… to come 3. c its issue first");
    const waiting = runningBody("k", "sub-issues", scopeOf({ kind: "tracking", rows, wip: { step: "halted" } }));
    assert.equal(lines(at("k/units", ...waiting))[3], "… to come 3. c to file");
    assert.deepEqual(says("boards"), [
      "Each unit's board was created ahead of its run, from this issue's documents: its Gap and Considered columns, " +
        "not started.",
      "The units come from the architecture; none is on the board yet.",
    ]);
    const line = { line: { name: "one-branch" }, document: { tasks: [{ id: "readme", state: "done" }] } };
    assert.deepEqual(says("sub-issues", line, { kind: "tracking" }).slice(0, 2), [
      "The plan's documents are on its branch: each unit of its architecture is filed as a sub-issue of this one; each " +
        "unit lands into that branch, and the tracking issue's own landing, after the last of them, merges the branch " +
        "into the default branch. A unit's board appears when its run starts.",
      "The plan's Document stages: 1 of 1 done",
    ]);
  });
});
