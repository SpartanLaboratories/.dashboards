// Holds that src/boards/reviews.js is pure: each of its functions gives what it should for the same arguments, with a
// call for others between. The arguments that the calls share are frozen at every depth.
import { describe, it } from "node:test";
import {
  hasFindings,
  inPlaceOf,
  reviewEntries,
  reviewLine,
  reviewWords,
  verdictIn,
} from "../../../src/boards/reviews.js";
import { assertSteady, frozen } from "./support.js";

/** @typedef {import("../../../src/boards/types.js").Review} Review */

const REVIEW = /** @type {Review} */ (
  frozen({ pass: 1, verdict: "approved", inPlace: "fixing", findings: [["code", 1]], severity: [] })
);
const RUNNING = /** @type {Review} */ (frozen({ pass: 2, verdict: "running", findings: [], severity: [] }));

describe("src/boards/reviews.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      verdictIn: { call: () => verdictIn(RUNNING, true), expected: "none", other: () => verdictIn(RUNNING, false) },
      reviewWords: {
        call: () => reviewWords(REVIEW),
        expected: "1 finding (1 code)",
        other: () => reviewWords(RUNNING),
      },
      inPlaceOf: { call: () => inPlaceOf(REVIEW), expected: "fixing", other: () => inPlaceOf(RUNNING) },
      hasFindings: { call: () => hasFindings(REVIEW), expected: true, other: () => hasFindings(RUNNING) },
      reviewLine: {
        call: () => reviewLine("k", RUNNING, "running"),
        expected: {
          kind: "Group",
          key: "k",
          place: { kind: "wrap" },
          children: [
            { kind: "Pill", key: "k/verdict", state: "planned", text: "Quality Review 2 · in progress", glyph: "…" },
          ],
        },
        other: () => reviewLine("k", REVIEW, "approved"),
      },
      reviewEntries: {
        call: () => reviewEntries("k", new Set(["approved"]), new Set()),
        expected: [
          {
            kind: "Group",
            key: "k/approved",
            place: { kind: "wrap" },
            children: [
              { kind: "Box", key: "k/approved/sample", tone: "good" },
              {
                kind: "Text",
                key: "k/approved/words",
                text: "✓ approved, a review verdict, by its Quality Review number",
                role: "label",
              },
            ],
          },
        ],
        other: () => reviewEntries("k", new Set(), new Set(["fixed"])),
      },
    });
  });
});
