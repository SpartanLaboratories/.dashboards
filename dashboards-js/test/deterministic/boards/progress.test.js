// Holds that src/boards/progress.js is pure: each of its functions gives what it should for the same arguments, frozen
// at every depth, with a call for others between.
import { describe, it } from "node:test";
import { nextLine, progressOf, unitWords } from "../../../src/boards/progress.js";
import { assertSteady, frozen } from "./support.js";

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
/** @param {number} number */
const issue = (number) => ({ kind: "openLink", href: `https://github.com/o/r/issues/${number}` });
const WRAP = { kind: "wrap" };
const BLOCKERS = Object.freeze([Object.freeze({ issue: 3 })]);
const UNIT = Object.freeze({ issue: 2, step: "qa", blockedBy: Object.freeze([]) });
const CHAIN = /** @type {import("../../../src/boards/types.js").Chain} */ (
  frozen({
    total: 3,
    landed: 1,
    dropped: 0,
    deferred: 0,
    left: 0,
    planned: false,
    done: false,
    closed: false,
    current: [UNIT],
  })
);

describe("src/boards/progress.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      unitWords: {
        call: () => unitWords(UNIT),
        expected: "in progress (Quality Review)",
        other: () => unitWords({ blockedBy: [] }),
      },
      progressOf: {
        call: () => progressOf("k", CHAIN, PLACE),
        expected: {
          kind: "Group",
          key: "k",
          children: [
            { kind: "Text", key: "k/total", text: "1 of 3 landed" },
            {
              kind: "Group",
              key: "k/current/#2",
              place: WRAP,
              children: [
                { kind: "Chip", key: "k/current/#2/name", action: issue(2), text: "#2" },
                { kind: "Text", key: "k/current/#2/words", text: "in progress (Quality Review)" },
              ],
            },
          ],
        },
        other: () => progressOf("k", { ...CHAIN, stopped: true }, PLACE),
      },
      nextLine: {
        call: () => nextLine("k", BLOCKERS, PLACE),
        expected: {
          kind: "Group",
          key: "k",
          place: WRAP,
          children: [
            { kind: "Tag", key: "k/tag", text: "UP NEXT" },
            { kind: "Pill", key: "k/blocked", tone: "warning", text: "blocked by", glyph: "⊘" },
            { kind: "Chip", key: "k/blocked/#3", action: issue(3), text: "#3" },
          ],
        },
        other: () => nextLine("k", [], PLACE),
      },
    });
  });
});
