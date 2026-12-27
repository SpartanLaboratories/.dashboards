// Holds that src/boards/looks.js is pure: each of its functions gives what it should for the same arguments, with a
// call for others between. The arguments that the calls share are frozen at every depth.
import { describe, it } from "node:test";
import {
  AS_BUILT,
  asBuiltParts,
  known,
  markEntries,
  marksOf,
  namesOf,
  pillOf,
  stateEntry,
  table,
} from "../../../src/boards/looks.js";
import { assertSteady, frozen } from "./support.js";

const LOOK = Object.freeze(/** @type {const} */ ({ glyph: "✓", word: "done", tone: "good" }));
const COUNTS = /** @type {import("../../../src/boards/types.js").Counts} */ (frozen([["odd", 2], ["landed", 0]]));
/** @param {string} key @param {object} sample @param {string} words */
const entry = (key, sample, words) => ({
  kind: "Group",
  key,
  place: { kind: "wrap" },
  children: [
    { kind: "Box", key: `${key}/sample`, ...sample },
    { kind: "Text", key: `${key}/words`, text: words, role: "label" },
  ],
});

describe("src/boards/looks.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      table: {
        call: () => table({ a: { glyph: "a", word: "a", tone: "good" } }),
        expected: { a: { glyph: "a", word: "a", tone: "good" } },
        other: () => table({ b: { glyph: "b", word: "b", tone: "good" } }),
      },
      known: { call: () => known(AS_BUILT, "landed"), expected: "landed", other: () => known(AS_BUILT, "odd") },
      namesOf: {
        call: () => namesOf(Object.freeze({ b: 1, a: 2 })),
        expected: ["b", "a"],
        other: () => namesOf(Object.freeze({ a: 2 })),
      },
      asBuiltParts: {
        call: () => asBuiltParts(COUNTS),
        expected: [{ glyph: "?", word: "odd", tone: "neutral", state: "odd", count: 2 }],
        other: () => asBuiltParts([["odd", 3]]),
      },
      pillOf: {
        call: () => pillOf("k", LOOK),
        expected: { kind: "Pill", key: "k", tone: "good", text: "done", glyph: "✓" },
        other: () => pillOf("k", LOOK, "x"),
      },
      marksOf: {
        call: () => marksOf("active"),
        expected: [{ kind: "FullPulse", tone: "accent" }],
        other: () => marksOf("held"),
      },
      stateEntry: {
        call: () => stateEntry("k", LOOK, "ready"),
        expected: entry("k", { tone: "good" }, "✓ done, ready"),
        other: () => stateEntry("k", LOOK),
      },
      markEntries: {
        call: () => markEntries("k", new Set(["next"])),
        expected: [
          entry(
            "k/next",
            { marks: [{ kind: "Ring", tone: "accent" }] },
            "UP NEXT still outer Ring: the next unit, not started",
          ),
        ],
        other: () => markEntries("k", new Set(["held"])),
      },
    });
  });
});
