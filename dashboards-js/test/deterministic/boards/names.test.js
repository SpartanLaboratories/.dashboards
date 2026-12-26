// Holds that src/boards/names.js is pure: an id gives the same name, kind and tone each time, with others between, and
// the counts of a review's findings are left as they were, whatever order they come in.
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

// What all() gives, by hand.
const EXPECTED = [
  ...["Sizing", "Interview", "Research", "Architecture", "Sub-issues", "Boards", "Plan", "Branch", "Implementation"],
  ...["Quality Review", "Document", "Landing", "State boards", "Merge", "Landed", "Waiting on you", "Escalated"],
  ...["Cancelled", "Correction", "odd", "Resolution", "Quality Review 2"],
  ...["planning", "work-planning-a", "work-planning-b", "planning"],
  ...["build", "work-build-a", "work-build-b", "building"],
  ...["checking", "work-checking-a", "work-checking-b", "checking"],
  ...["landing", "work-landing-a", "work-landing-b", "landing"],
  ...["other", "work-other-a", "work-other-b", "other"],
  ...["other", "work-other-a", "work-other-b", "other"],
  ...["other", "work-other-a", "work-other-b", "other"],
];

/** What the functions of an id give. */
const all = () => [
  ...[...Object.keys(STEP_NAMES), "remediation", "odd"].map((step) => stepName(step)),
  stepName("remediation", "re-plan-then-remediation"),
  passName(2),
  ...[...WORK_KINDS, "odd", undefined].flatMap((family) => [
    workKind(family),
    workTone(family, 0),
    workTone(family, undefined),
    workLabel(workKind(family)),
  ]),
];

/** @returns {[string, number][]} */
const findings = () => [["odd", 1], ["code", 15], ["another", 2], ["documentation", 3]];
/** @returns {[string, number][]} */
const severity = () => [["other", 16], ["minor", 5]];

describe("src/boards/names.js", () => {
  it("gives the same name, kind and tone for the same id, with others between", () => {
    assert.deepStrictEqual(all(), EXPECTED);
    assert.deepStrictEqual(all(), EXPECTED);
  });

  it("words the same findings alike each time and in any order, and changes nothing in their lists", () => {
    const [kinds, severities] = [findings(), severity()];
    const first = findingsOf(kinds, severities);
    assert.deepStrictEqual(first, {
      counted: true,
      total: 21,
      line: "21 findings (5 minor, 16 other; 3 documentation, 15 code, 2 another, 1 odd)",
    });
    findingsOf([["test", 1]], []);
    assert.deepStrictEqual(findingsOf(kinds, severities), first);
    assert.deepStrictEqual([kinds, severities], [findings(), severity()]);
    assert.deepStrictEqual(findingsOf(findings().toReversed(), severity().toReversed()), first);
  });
});
