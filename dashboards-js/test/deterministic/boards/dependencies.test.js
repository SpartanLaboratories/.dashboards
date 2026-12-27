// Holds that src/boards/dependencies.js is pure: each of its functions gives what it should for the same arguments,
// with a call for others between. The arguments that the calls share are frozen at every depth.
import { describe, it } from "node:test";
import {
  blockersOf,
  blocksLines,
  buildOf,
  closedWord,
  dependencyEntries,
  dependencyState,
  identityIn,
  localityOf,
  nameOf,
  waitsOnLines,
} from "../../../src/boards/dependencies.js";
import { assertSteady } from "./support.js";

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
const WRAP = { kind: "wrap" };
const DEPENDENCY = Object.freeze({ issue: 5, build: "clear", locality: "external-p" });
const UNIT = Object.freeze({ unit: 3 });
const LIST = Object.freeze([DEPENDENCY]);
/** @param {string} key */
const chip = (key) => ({
  kind: "Chip",
  key,
  action: { kind: "openLink", href: "https://github.com/o/r/issues/5" },
  text: "#5",
});
/** @param {string} key */
const state = (key) => ({
  kind: "DualStatePill",
  key,
  first: { text: "clear", glyph: "✓", tone: "good" },
  second: { text: "external · p", glyph: "↗", tone: "locality-external" },
});

describe("src/boards/dependencies.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      closedWord: {
        call: () => closedWord("CLOSED", "DUPLICATE"),
        expected: "closed · duplicate",
        other: () => closedWord("CLOSED", undefined),
      },
      buildOf: { call: () => buildOf(DEPENDENCY), expected: "clear", other: () => buildOf(UNIT) },
      localityOf: {
        call: () => localityOf(DEPENDENCY, "o/r"),
        expected: { key: "external", name: "p" },
        other: () => localityOf(UNIT, "o/r"),
      },
      identityIn: {
        call: () => identityIn(DEPENDENCY, "o/r"),
        expected: "#5",
        other: () => identityIn(UNIT, "o/r"),
      },
      nameOf: { call: () => nameOf("k", DEPENDENCY, PLACE), expected: chip("k"), other: () => nameOf("k", UNIT, PLACE) },
      blockersOf: {
        call: () => blockersOf("k", LIST, PLACE),
        expected: [chip("k/#5")],
        other: () => blockersOf("k", [UNIT], PLACE),
      },
      dependencyState: {
        call: () => dependencyState("k", DEPENDENCY, "o/r"),
        expected: state("k"),
        other: () => dependencyState("k", UNIT, "o/r"),
      },
      waitsOnLines: {
        call: () => waitsOnLines("k", LIST, PLACE),
        expected: [{ kind: "Group", key: "k/#5", place: WRAP, children: [chip("k/#5/number"), state("k/#5/state")] }],
        other: () => waitsOnLines("k", [UNIT], PLACE),
      },
      blocksLines: {
        call: () => blocksLines("k", LIST, () => "blocks", PLACE),
        expected: [
          {
            kind: "Group",
            key: "k/#5",
            place: WRAP,
            children: [
              chip("k/#5/number"),
              { kind: "Pill", key: "k/#5/hold", tone: "warning", text: "blocks", glyph: "⊘" },
            ],
          },
        ],
        other: () => blocksLines("k", LIST, () => "enables", PLACE),
      },
      dependencyEntries: {
        call: () => dependencyEntries("k", { waitsOn: [], holds: new Set(["enables"]), blocked: false }, "o/r"),
        expected: [
          {
            kind: "Group",
            key: "k/hold-enables",
            place: WRAP,
            children: [
              { kind: "Box", key: "k/hold-enables/sample", tone: "good" },
              {
                kind: "Text",
                key: "k/hold-enables/words",
                text: "→ enables, this issue is done: these issues can go ahead",
                role: "label",
              },
            ],
          },
        ],
        other: () => dependencyEntries("k", { waitsOn: LIST, holds: new Set(), blocked: true }, "o/r"),
      },
    });
  });
});
