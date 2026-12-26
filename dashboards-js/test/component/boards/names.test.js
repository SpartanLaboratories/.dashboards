// Holds src/boards/names.js: the names of the steps, of a Quality Review and its findings, and the kinds of work with
// their tones.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  STEP_NAMES,
  WORK_KINDS,
  findingsOf,
  passName,
  stepName,
  workKind,
  workLabel,
  workTone,
} from "../../../src/boards/names.js";

describe("src/boards/names.js", () => {
  it("names each step of the table, and an unknown one by its id", () => {
    const names = {
      sizing: "Sizing",
      interview: "Interview",
      research: "Research",
      architecture: "Architecture",
      "sub-issues": "Sub-issues",
      boards: "Boards",
      plan: "Plan",
      branch: "Branch",
      implementation: "Implementation",
      qa: "Quality Review",
      document: "Document",
      landing: "Landing",
      "state-boards": "State boards",
      merge: "Merge",
      landed: "Landed",
      halted: "Waiting on you",
      escalated: "Escalated",
      cancelled: "Cancelled",
    };
    assert.deepEqual(STEP_NAMES, names);
    assert.ok(Object.isFrozen(STEP_NAMES));
    for (const [step, name] of Object.entries(names)) {
      assert.equal(stepName(step), name);
    }
    assert.equal(stepName("tidy"), "tidy");
    assert.equal(stepName("constructor"), "constructor");
  });

  it("names the fix step by its route", () => {
    assert.equal(stepName("remediation", "re-plan-then-remediation"), "Resolution");
    for (const route of ["on-the-spot", "another", undefined]) {
      assert.equal(stepName("remediation", route), "Correction");
    }
  });

  it("names a Quality Review by its number", () => {
    assert.equal(passName(1), "Quality Review 1");
  });

  it("writes a review's findings, the known severities and kinds first, no count of 0", () => {
    assert.deepEqual(findingsOf([], []), { counted: false, total: 0, line: "findings not recorded" });
    assert.deepEqual(findingsOf([["code", 0]], []), { counted: true, total: 0, line: "0 findings" });
    const kinds = /** @type {const} */ ([["zeta", 1], ["code", 1], ["alpha", 1], ["test", 1], ["documentation", 1]]);
    assert.deepEqual(findingsOf(kinds, [["high", 1], ["other", 3], ["minor", 1]]), {
      counted: true,
      total: 5,
      line: "5 findings (1 minor, 3 other, 1 high; 1 documentation, 1 test, 1 code, 1 alpha, 1 zeta)",
    });
    assert.equal(findingsOf([], [["minor", 1]]).line, "1 finding (1 minor)");
    assert.equal(findingsOf([["code", 0]], [["minor", 2]]).total, 2);
    assert.equal(
      findingsOf(
        [
          ["documentation", 14],
          ["test", 9],
          ["code", 0],
        ],
        [],
      ).line,
      "23 findings (14 documentation, 9 test)",
    );
  });

  it("reads a kind of work and its tone, any other as other, a shade under 50 as the first", () => {
    assert.deepEqual(WORK_KINDS, ["planning", "build", "checking", "landing", "other"]);
    for (const kind of WORK_KINDS) {
      assert.equal(workKind(kind), kind);
      assert.deepEqual(
        [0, 49, 50, 100, undefined].map((shade) => workTone(kind, shade)),
        ["a", "a", "b", "b", "b"].map((end) => `work-${kind}-${end}`),
      );
    }
    assert.equal(workKind("housekeeping"), "other");
    assert.equal(workTone(undefined, 0), "work-other-a");
    assert.deepEqual(WORK_KINDS.map(workLabel), ["planning", "building", "checking", "landing", "other"]);
  });
});
