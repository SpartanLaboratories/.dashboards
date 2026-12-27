// Holds src/boards/plan-board/steps.js: the order, the kinds of work and the names of a run's steps, what follows each,
// and the step an event, a point and a line of the trail belong to.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  STEP_ORDER,
  familyOf,
  fixName,
  nextStepWords,
  raisedWords,
  routeWords,
  stepOfEvent,
  stepOfTrail,
  stepTitle,
  stepsOf,
} from "../../../../src/boards/plan-board/steps.js";
import { modelOf } from "./models.js";

/** @param {readonly string[]} [steps] */
const order = (steps) => stepsOf(modelOf({ wip: { steps } }).run);

describe("src/boards/plan-board/steps.js", () => {
  it("orders a run's steps, its own where it gives any", () => {
    assert.deepEqual(order(), [
      "sizing",
      "interview",
      "research",
      "architecture",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed",
    ]);
    assert.equal(order(), STEP_ORDER);
    assert.ok(Object.isFrozen(STEP_ORDER));
    assert.deepEqual(order(["sizing", "tidy"]), ["sizing", "tidy"]);
  });

  it("gives each step its kind of work", () => {
    const kinds = {
      planning: ["sizing", "interview", "research", "architecture", "plan", "sub-issues", "boards"],
      build: ["branch", "implementation"],
      checking: ["qa", "remediation"],
      landing: ["document", "landing", "state-boards", "merge"],
      other: ["landed", "tidy", "constructor"],
    };
    for (const [kind, steps] of Object.entries(kinds)) {
      assert.deepEqual(new Set(steps.map(familyOf)), new Set([kind]));
    }
  });

  it("names a fix step by its route and its review", () => {
    for (const route of ["on-the-spot", "remediation", "odd", undefined]) {
      assert.equal(fixName(route, 1), "Correction");
      assert.equal(fixName(route, 2), "Correction of Quality Review 2");
      assert.equal(fixName(route, undefined), "Correction");
    }
    assert.equal(fixName("re-plan-then-remediation", 1), "Resolution");
    assert.equal(fixName("re-plan-then-remediation", 2), "Resolution of Quality Review 2");
    assert.equal(stepTitle("qa", { pass: 2 }), "Quality Review");
    assert.equal(stepTitle("remediation", { pass: 2 }), "Correction of Quality Review 2");
    assert.equal(stepTitle("tidy", {}), "tidy");
  });

  it("says a known route in words", () => {
    assert.equal(routeWords("on-the-spot"), "fixed on the spot, no additional review");
    assert.equal(routeWords("remediation"), "a Correction, then the next review");
    assert.equal(
      routeWords("re-plan-then-remediation"),
      "a Resolution: a plan re-pass, then the fixes, then the next review",
    );
    for (const route of ["odd", "constructor", undefined]) {
      assert.equal(routeWords(route), undefined);
    }
  });

  it("finds the step of each event", () => {
    const steps = {
      sized: "sizing",
      "research-planning": "research",
      "research-started": "research",
      "research-returned": "research",
      "research-verifying": "research",
      "research-complete": "research",
      interview: "interview",
      "architecture-signed-off": "architecture",
      "sub-issues-filed": "sub-issues",
      "boards-created": "boards",
      "plan-accepted": "plan",
      "branch-cut": "branch",
      "implementation-stage": "implementation",
      "qa-pass": "qa",
      document: "document",
      landing: "landing",
      "state-boards": "state-boards",
      merge: "merge",
      landed: "landed",
    };
    for (const [event, step] of Object.entries(steps)) {
      assert.equal(stepOfEvent(event), step);
    }
    for (const event of ["halted", "constructor", undefined]) {
      assert.equal(stepOfEvent(event), undefined);
    }
  });

  it("says where a point was raised", () => {
    const words = {
      "implementation-stage S3": "raised during Implementation, stage 3",
      "implementation-stage docs": "raised during Implementation, stage docs",
      "implementation-stage": "raised during Implementation",
      "Quality Review 2": "raised during Quality Review 2",
      "qa pass #2": "raised during Quality Review 2",
      "qa-pass": "raised at Quality Review",
      plan: "raised at Plan",
      remediation: "raised at Correction",
      " a call ": "raised at a call",
      "": "",
    };
    for (const [raised, said] of Object.entries(words)) {
      assert.equal(raisedWords(raised), said);
    }
    assert.equal(raisedWords(undefined), "");
  });

  it("says what comes next", () => {
    /** @param {string} step @param {Partial<Parameters<typeof nextStepWords>[1]>} [context] */
    const next = (step, context) => nextStepWords(step, { steps: [], oneBranch: false, ...context });
    assert.equal(
      next("document", { oneBranch: true, into: "feat/x" }),
      "Landing: the tracking issue's own land, which merges the branch feat/x into the default branch",
    );
    assert.equal(
      next("document", { oneBranch: true }),
      "Landing: the tracking issue's own land, which merges the branch into the default branch",
    );
    assert.equal(next("merge", { steps: ["merge", "sub-issues"] }), "Sub-issues: each unit filed");
    assert.equal(next("merge", { steps: ["sub-issues", "merge"] }), "Landed");
    assert.equal(next("sub-issues", { steps: ["sub-issues", "boards"] }), "Boards: creating each unit's board");
    assert.equal(
      next("sub-issues", { steps: ["boards", "sub-issues"] }),
      "Implementation: the first unit's run, its board laid when it starts",
    );
    assert.equal(next("remediation", { route: "on-the-spot" }), "Document (no additional review)");
    assert.equal(next("remediation", { route: "re-plan-then-remediation" }), "Quality Review: the next review");
    assert.equal(
      next("qa", { steps: ["qa", "landing"] }),
      "Landing, or a Correction or Resolution if the review requests changes",
    );
    assert.equal(
      next("landing", { steps: ["landing", "state-boards", "merge"] }),
      "State boards: the pre-merge refresh on the branch",
    );
    assert.equal(next("landing"), "Landed");
    assert.equal(next("landing", { steps: ["landing"] }), "Landed");
    assert.equal(next("landing", { steps: ["landing", "merge"] }), "Merge");
    const orFixes = "or a Correction or Resolution if the review requests changes";
    assert.equal(next("qa", { steps: ["qa", "document"] }), `Document, ${orFixes}`);
    assert.equal(next("qa"), "Document, or a Correction or Resolution if the review requests changes");
    assert.equal(next("remediation"), "Quality Review: the next review");
    assert.equal(next("document"), "Landing");
    assert.equal(next("state-boards"), "Merge");
    assert.equal(next("merge"), "Landed");
    assert.equal(next("boards"), "Landing: the tracking plan's own");
    assert.equal(next("sizing"), "Interview");
    assert.equal(next("sizing", { steps: ["sizing", "tidy"] }), "tidy");
    assert.equal(next("landed"), undefined);
    assert.equal(next("tidy", { steps: ["sizing", "tidy"] }), undefined);
    assert.equal(next("tidy"), undefined);
  });

  /** @param {{ label?: string, column?: string }} entry @param {{ tracking?: boolean, steps?: string[] }} [context] */
  const stepAt = (entry, { tracking = false, steps = [] } = {}) => stepOfTrail(entry, { tracking, steps });

  it("finds the step of a line of the trail", () => {
    const lines = {
      "Halted at filing the units": "sub-issues",
      "Resumed at creating the units": "boards",
      "Halted at the interview": "interview",
      "Halted in interview": "interview",
      "Escalated during research": "research",
      "Halted at the architecture": "architecture",
      "Halted at architecture": "architecture",
      "Halted at the plan": "plan",
      "halted at `plan`": "plan",
      "Halted at the branch": "branch",
      "Halted at branch": "branch",
      "Halted at  implementation, S2": "implementation",
      "Halted at Quality Review 2": "qa",
      "Halted at qa": "qa",
      "Halted at the Correction": "remediation",
      "Halted at the Resolution": "remediation",
      "Halted at Correction": "remediation",
      "Halted at Resolution": "remediation",
      "Halted at remediation": "remediation",
      "Halted at the Document step": "document",
      "Halted at document": "document",
      "Halted at the landing": "landing",
      "Halted at landing": "landing",
      "Halted at the state boards": "state-boards",
      "Halted at state boards": "state-boards",
      "Halted at the merge": "merge",
      "Halted at merge": "merge",
      "Halted at sizing": "sizing",
      "Run started": "sizing",
      "Sized: grade 3": "sizing",
      Sizing: "sizing",
      Resized: "sizing",
      "Re-sized": "sizing",
      "Interview: 3 questions": "interview",
      "Research started: `a`": "research",
      "Verification done": "research",
      "Findings returned": "research",
      "Nothing to research": "research",
      "Architecture signed off": "architecture",
      "3 of 5 units filed": "sub-issues",
      "1 of 1 unit filed": "sub-issues",
      "Sub-issues filed": "sub-issues",
      "2 of 5 unit boards created": "boards",
      "1 of 5 unit board created": "boards",
      "Plan accepted": "plan",
      "Branch cut": "branch",
      "S2 done": "implementation",
      "Implementation done": "implementation",
      "Stage 2": "implementation",
      "QA pass 1": "qa",
      "Quality Review 1 approved": "qa",
      Remediation: "remediation",
      "Correction done": "remediation",
      "Resolution done": "remediation",
      "Document commit": "document",
      "State boards refreshed": "state-boards",
      "Merge accepted": "merge",
      "Merging PR #3": "merge",
      "Landing accepted": "landing",
      Landed: "landing",
    };
    for (const [label, step] of Object.entries(lines)) {
      assert.equal(stepAt({ label }), step, label);
    }
    for (const label of ["Halted at lunch", "Issue filed", "Planning", "", undefined]) {
      assert.equal(stepAt(label === undefined ? {} : { label }), undefined, label);
    }
    const label = "Decided";
    assert.equal(stepAt({ label, column: "gap" }), "research");
    assert.equal(stepAt({ label, column: "considered" }, { tracking: true }), "architecture");
    assert.equal(stepAt({ label, column: "considered" }), "plan");
    assert.equal(stepAt({ label, column: "verdict" }), "plan");
    assert.equal(stepAt({ label, column: "built" }), "landing");
    assert.equal(stepAt({ label, column: "odd" }), undefined);
    assert.equal(stepAt({ label: "Sized", column: "built" }), "sizing");
  });

  it("moves a step a board does not have", () => {
    assert.equal(stepAt({ label: "Findings returned" }, { steps: ["sizing", "plan"] }), "plan");
    assert.equal(stepAt({ label: "Findings returned" }, { steps: ["sizing", "research"] }), "research");
    assert.equal(stepAt({ label: "Halted at the branch" }, { steps: ["sizing", "plan"] }), "branch");
    assert.equal(stepAt({ label: "Plan accepted" }, { tracking: true }), "landing");
    assert.equal(stepAt({ label: "Findings returned" }, { tracking: true, steps: ["plan"] }), "landing");
  });
});
