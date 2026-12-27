// Holds that src/boards/systems.js is pure: each of its functions gives what it should for the same arguments, frozen
// at every depth, with a call for others between.
import { describe, it } from "node:test";
import { systemEntries, systemNames, systemOf, systemTone, systemsLegend } from "../../../src/boards/systems.js";
import { assertSteady } from "./support.js";

const SYSTEM = Object.freeze({ slug: "a", name: "A", slot: 2 });
const MODEL = Object.freeze({ systems: Object.freeze([SYSTEM]) });
const SLUGS = Object.freeze(["a"]);
const WORDS = Object.freeze({ none: "none" });
const ENTRY = {
  kind: "Group",
  key: "k/system-2",
  place: { kind: "wrap" },
  children: [
    { kind: "Box", key: "k/system-2/sample", tone: "system-2" },
    { kind: "Text", key: "k/system-2/words", text: "A", role: "label" },
  ],
};

describe("src/boards/systems.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      systemTone: { call: () => systemTone(SYSTEM), expected: "system-2", other: () => systemTone(undefined) },
      systemOf: { call: () => systemOf(MODEL, "a"), expected: SYSTEM, other: () => systemOf(MODEL, "b") },
      systemNames: {
        call: () => systemNames(MODEL, SLUGS, "none"),
        expected: [["system-2", ["A"]]],
        other: () => systemNames(MODEL, ["b"], "none"),
      },
      systemEntries: {
        call: () => systemEntries("k", MODEL, SLUGS, WORDS),
        expected: [ENTRY],
        other: () => systemEntries("k", MODEL, ["b"], WORDS),
      },
      systemsLegend: {
        call: () => systemsLegend("k", MODEL, SLUGS, false),
        expected: { kind: "Legend", key: "k", text: "Systems", children: [ENTRY] },
        other: () => systemsLegend("k", MODEL, SLUGS, true),
      },
    });
  });
});
