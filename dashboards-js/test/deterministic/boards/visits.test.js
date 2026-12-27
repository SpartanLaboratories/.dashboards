// Holds that src/boards/visits.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import { describe, it } from "node:test";
import { kindEntries, visitIdentity, visitParts, visitWords } from "../../../src/boards/visits.js";
import { assertSteady } from "./support.js";

// 2027-01-01T23:30:00Z
const START = 1_798_846_200;
// 3900 seconds are 1 h 5 min.
const VISIT = Object.freeze({ step: "plan", family: "planning", shade: 0, from: START, to: START + 3900 });
const OTHER = Object.freeze({ step: "qa", label: "Review", from: START, to: START + 60 });
const VISITS = Object.freeze([VISIT]);

describe("src/boards/visits.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      visitIdentity: {
        call: () => visitIdentity(VISIT),
        expected: "plan/2027-01-01T23:30:00Z",
        other: () => visitIdentity(OTHER),
      },
      visitWords: { call: () => visitWords(VISIT), expected: "plan", other: () => visitWords(OTHER) },
      visitParts: {
        call: () => visitParts(VISITS, "k"),
        expected: [
          {
            key: "k/plan/2027-01-01T23:30:00Z",
            value: 3900,
            text: "plan (planning): 1 h 5 min",
            tone: "work-planning-a",
          },
        ],
        other: () => visitParts([OTHER], "k"),
      },
      kindEntries: {
        call: () => kindEntries("k", VISITS, (kind) => kind),
        expected: [
          {
            kind: "Group",
            key: "k/kind-planning",
            place: { kind: "wrap" },
            children: [
              { kind: "Box", key: "k/kind-planning/a", tone: "work-planning-a" },
              { kind: "Text", key: "k/kind-planning/words", text: "planning", role: "label" },
            ],
          },
        ],
        other: () => kindEntries("k", [OTHER], (kind) => kind),
      },
    });
  });
});
