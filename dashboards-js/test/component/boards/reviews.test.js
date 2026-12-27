// Holds src/boards/reviews.js: a Quality Review's verdict, what it found in words, its line, and the entries of the
// Legend that explains them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  FINDINGS_WORDS,
  VERDICTS,
  hasFindings,
  inPlaceOf,
  reviewEntries,
  reviewLine,
  reviewWords,
  verdictIn,
} from "../../../src/boards/reviews.js";
import { keys, lines, looks, wordsOf } from "./trees.js";

/** @typedef {import("../../../src/boards/types.js").Review} Review */

/**
 * A review of a few fields.
 * @param {Partial<Review>} [fields]  its fields beside its number, 1, none when left out
 * @returns {Review}
 */
const reviewOf = (fields = {}) => ({ pass: 1, findings: [], severity: [], ...fields });

describe("src/boards/reviews.js", () => {
  it("shows each verdict with its glyph, its word and its tone", () => {
    assert.deepEqual(looks(VERDICTS), [
      "approved: ✓ approved, good",
      "changes-requested: ✕ changes requested, critical",
      "running: … in progress, neutral, planned",
      "none: – no verdict recorded, neutral",
    ]);
    assert.ok(Object.isFrozen(VERDICTS) && Object.values(VERDICTS).every(Object.isFrozen));
  });

  it("reads a verdict: running where it is not known, none where a run that is over left one running", () => {
    for (const verdict of ["approved", "changes-requested", "running", "none"]) {
      assert.equal(verdictIn(reviewOf({ verdict }), false), verdict);
    }
    assert.equal(verdictIn(reviewOf({ verdict: "odd" }), false), "running");
    assert.equal(verdictIn(reviewOf(), true), "running");
    assert.equal(verdictIn(reviewOf({ verdict: "running" }), true), "none");
    assert.equal(verdictIn(reviewOf({ verdict: "running" }), false), "running");
  });

  it("says what a review found, and nothing of one recorded as running", () => {
    /** @type {Partial<Review>} */
    const found = {
      findings: [["documentation", 2], ["code", 3]],
      severity: [["minor", 1], ["other", 4]],
    };
    assert.equal(reviewWords(reviewOf(found)), "5 findings (1 minor, 4 other; 2 documentation, 3 code)");
    assert.equal(reviewWords(reviewOf({ findings: [["code", 1]] })), "1 finding (1 code)");
    assert.equal(reviewWords(reviewOf({ findings: [["code", 0]] })), "0 findings");
    assert.equal(reviewWords(reviewOf()), "findings not recorded");
    assert.equal(reviewWords(reviewOf({ ...found, verdict: "running" })), undefined);
  });

  it("reads a fix in place, and whether a review's findings are counted", () => {
    assert.equal(inPlaceOf(reviewOf({ inPlace: "fixing" })), "fixing");
    assert.equal(inPlaceOf(reviewOf({ inPlace: "fixed" })), "fixed");
    assert.equal(inPlaceOf(reviewOf({ inPlace: "odd" })), "fixed");
    assert.equal(inPlaceOf(reviewOf()), undefined);
    assert.equal(hasFindings(reviewOf({ findings: [["code", 1]] })), true);
    assert.equal(hasFindings(reviewOf()), false);
    assert.equal(hasFindings(reviewOf({ findings: [["code", 1]], verdict: "running" })), false);
  });

  it("writes a review's line: its verdict, a fix in place and what it found", () => {
    const asked = reviewOf({ pass: 2, verdict: "changes-requested" });
    const fixing = reviewLine("k", { ...asked, inPlace: "fixing", findings: [["code", 1]] }, "changes-requested");
    assert.deepEqual(lines(fixing), [
      "✕ Quality Review 2 · changes requested",
      "✎ fixing in place · no additional review",
      "1 finding (1 code)",
    ]);
    assert.deepEqual(keys(fixing), ["k/verdict", "k/in-place", "k/findings"]);
    const bare = reviewLine("k", asked, "changes-requested");
    assert.deepEqual(lines(bare), ["✕ Quality Review 2 · changes requested", "findings not recorded"]);
  });

  it("explains the verdicts and the fixes in place drawn", () => {
    assert.equal(
      FINDINGS_WORDS,
      "n findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by " +
        "severity (minor, other), then by kind (documentation, test, code)",
    );
    assert.deepEqual(reviewEntries("k", new Set(), new Set([undefined])), []);
    const entries = reviewEntries("k", new Set(/** @type {const} */ (["running", "approved"])), new Set(["fixed"]));
    assert.deepEqual(entries.map((entry) => [entry.key, wordsOf(entry)]), [
      ["k/approved", "✓ approved, a review verdict, by its Quality Review number"],
      ["k/running", "… in progress, the review running now, by its Quality Review number"],
      [
        "k/fixed",
        "✎ fixed in place · no additional review, the findings were fixed on the spot, and no additional review ran",
      ],
    ]);
  });
});
