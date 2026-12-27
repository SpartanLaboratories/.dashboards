// Holds that src/boards/parts.js is pure: each of its functions gives the elements it should for the same arguments,
// with a call for others between, never the same object, and takes arguments frozen at every depth, so it changes none
// of them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  boxEntry,
  captionOf,
  cellOf,
  chipsOf,
  factGroup,
  footerLines,
  headed,
  issueChip,
  keyPart,
  kept,
  legendEntry,
  legendOf,
  lineOf,
  momentText,
  proseGroup,
  referenceLine,
  sampleBox,
  titleLine,
  titleWords,
} from "../../../src/boards/parts.js";
import { openBoard } from "../../../src/elements/actions.js";
import { Text } from "../../../src/elements/elements.js";
import { Ring } from "../../../src/elements/marks.js";

/**
 * A value frozen at every depth.
 * @template T
 * @param {T} value
 * @returns {T}
 */
function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

const BOARD = openBoard({ board: "o/r/docs/plans/47-a/plan.json" });
/** @type {import("../../../src/boards/parts.js").Place} */
const PLACE = frozen({
  prefix: "runs/",
  repo: "o/r",
  boardOf: (/** @type {number} */ number, /** @type {string | undefined} */ repo) =>
    number === 47 && repo === undefined ? BOARD : undefined,
});
const MARKS = frozen([Ring({ tone: "accent" })]);
/** @param {string} key */
const text = (key) => Text({ key, text: key });
/** @param {string} key */
const entry = (key) => legendEntry(key, [], key);

/**
 * Each function of the module on two sets of arguments.
 * @type {Readonly<Record<string, readonly [() => unknown, () => unknown]>>}
 */
const CALLS = {
  kept: [() => kept(frozen([1, undefined, 2])), () => kept(frozen([undefined, 3]))],
  lineOf: [
    () => lineOf("k", frozen([text("a"), undefined]), frozen({ subject: "s" })),
    () => lineOf("k", frozen([text("b")])),
  ],
  titleWords: [() => titleWords("Move `a` in"), () => titleWords("B")],
  issueChip: [
    () => issueChip("k", 47, undefined, PLACE, frozen({ tone: "good", marks: MARKS })),
    () => issueChip("k", 47, "o/lib", PLACE, frozen({ lone: false })),
  ],
  titleLine: [
    () =>
      titleLine(
        "k",
        frozen({ number: 47, title: "A" }),
        PLACE,
        frozen({ role: "heading", subject: "s", before: [text("a"), undefined], after: [text("b")] }),
      ),
    () => titleLine("k", frozen({ number: 48, title: "B" }), PLACE),
  ],
  chipsOf: [
    () => chipsOf("k", frozen([{ number: 47 }, { number: 5, repo: "o/lib" }]), PLACE),
    () => chipsOf("k", frozen([{ number: 48 }]), PLACE),
  ],
  captionOf: [() => captionOf("k", "a"), () => captionOf("k", "b")],
  factGroup: [
    () => factGroup("k", "A", frozen([text("a"), undefined])),
    () => factGroup("k", "B", frozen([text("a")])),
  ],
  cellOf: [() => cellOf("k", "A", frozen([text("a"), undefined])), () => cellOf("k", "B", frozen([text("a")]))],
  momentText: [
    () => momentText("k", frozen({ written: "x", stamp: "2027-01-02T00:00:00Z" }), "caption"),
    () => momentText("k", frozen({ written: "soon" })),
  ],
  proseGroup: [
    () => proseGroup("k", "see `a` in #47, o/lib#5 and PR #52", PLACE),
    () => proseGroup("k", "see #48", PLACE),
  ],
  sampleBox: [
    () => sampleBox("k", "good", frozen({ state: "planned", marks: MARKS, corners: "round" })),
    () => sampleBox("k", "critical"),
  ],
  legendEntry: [
    () => legendEntry("k", frozen([sampleBox("a", "good")]), "a"),
    () => legendEntry("k", frozen([]), "b"),
  ],
  boxEntry: [
    () => boxEntry("k", frozen({ tone: "good", planned: true, marks: MARKS }), "a"),
    () => boxEntry("k", frozen({ tone: "good" }), "b"),
  ],
  legendOf: [
    () => legendOf("k", "A", frozen([entry("a"), undefined])),
    () => legendOf("k", undefined, frozen([entry("a")])),
  ],
  footerLines: [() => footerLines("docs/a.json"), () => footerLines("docs/b.json")],
  referenceLine: [() => referenceLine("k", "fix to", 47, PLACE), () => referenceLine("k", "fix to", 48, PLACE)],
  keyPart: [() => keyPart("a b"), () => keyPart("a/b")],
  headed: [
    () => headed("k", "A", frozen([text("a"), undefined])),
    () => headed("k", "B", frozen([text("a")])),
  ],
};

const WRAP = { kind: "wrap" };
const RING = { kind: "Ring", tone: "accent" };
const A = { kind: "Text", key: "a", text: "a" };
const B = { kind: "Text", key: "b", text: "b" };
/** @param {string} path */
const github = (path) => ({ kind: "openLink", href: `https://github.com/${path}` });
/** @param {string} key @param {string} words */
const label = (key, words) => ({ kind: "Text", key, text: words, role: "label" });

/**
 * What the first call of each function gives, by hand.
 * @type {Readonly<Record<string, unknown>>}
 */
const EXPECTED = {
  kept: [1, 2],
  lineOf: { kind: "Group", key: "k", subject: "s", place: WRAP, children: [A] },
  titleWords: "Move a in",
  issueChip: { kind: "Chip", key: "k", tone: "good", marks: [RING], action: BOARD, text: "#47" },
  titleLine: {
    kind: "Group",
    key: "k",
    subject: "s",
    place: WRAP,
    children: [
      A,
      { kind: "Chip", key: "k/number", action: github("o/r/issues/47"), text: "#47" },
      { kind: "Text", key: "k/title", action: BOARD, text: "A", role: "heading" },
      B,
    ],
  },
  chipsOf: [
    { kind: "Chip", key: "k/#47", action: BOARD, text: "#47" },
    { kind: "Chip", key: "k/o/lib#5", action: github("o/lib/issues/5"), text: "lib#5" },
  ],
  captionOf: { kind: "Text", key: "k", text: "a", role: "caption" },
  factGroup: { kind: "Group", key: "k", place: WRAP, children: [{ kind: "Label", key: "k/label", text: "A" }, A] },
  cellOf: { kind: "Cell", key: "k", text: "A", children: [A] },
  momentText: { kind: "Text", key: "k", time: "2027-01-02T00:00:00Z", role: "caption" },
  proseGroup: {
    kind: "Group",
    key: "k",
    place: WRAP,
    children: [
      { kind: "Text", key: "k/1", text: "see" },
      { kind: "CodeLabel", key: "k/2", text: "a" },
      { kind: "Text", key: "k/3", text: "in" },
      { kind: "Chip", key: "k/4", action: BOARD, text: "#47" },
      { kind: "Text", key: "k/5", text: "," },
      { kind: "Chip", key: "k/6", action: github("o/lib/issues/5"), text: "lib#5" },
      { kind: "Text", key: "k/7", text: "and" },
      { kind: "Chip", key: "k/8", action: github("o/r/pull/52"), text: "PR #52" },
    ],
  },
  sampleBox: { kind: "Box", key: "k", tone: "good", state: "planned", marks: [RING], corners: "round" },
  legendEntry: {
    kind: "Group",
    key: "k",
    place: WRAP,
    children: [{ kind: "Box", key: "a", tone: "good" }, label("k/words", "a")],
  },
  boxEntry: {
    kind: "Group",
    key: "k",
    place: WRAP,
    children: [
      { kind: "Box", key: "k/sample", tone: "good", state: "planned", marks: [RING] },
      label("k/words", "a"),
    ],
  },
  legendOf: {
    kind: "Legend",
    key: "k",
    text: "A",
    children: [{ kind: "Group", key: "a", place: WRAP, children: [label("a/words", "a")] }],
  },
  footerLines: [
    {
      kind: "Group",
      key: "footer/line",
      place: WRAP,
      children: [
        { kind: "Text", key: "footer/line/words", text: "Corresponds to" },
        {
          kind: "CodeLabel",
          key: "footer/line/file",
          action: { kind: "openFile", path: "docs/a.json" },
          text: "docs/a.json",
        },
      ],
    },
    {
      kind: "Text",
      key: "footer/authority",
      text: "Code and the Markdown beside this board are authoritative on any conflict.",
    },
  ],
  referenceLine: {
    kind: "Group",
    key: "k",
    place: WRAP,
    children: [
      { kind: "Text", key: "k/words", text: "fix to" },
      { kind: "Chip", key: "k/number", action: BOARD, text: "#47" },
    ],
  },
  // A space stands as '%' and the four hexadecimal digits of its UTF-16 code unit.
  keyPart: "a%0020b",
  headed: { kind: "Group", key: "k", children: [{ kind: "Label", key: "k/label", text: "A" }, A] },
};

describe("src/boards/parts.js", () => {
  it("gives the elements it should for the same frozen arguments each time, never the same object", () => {
    for (const [name, [call, other]] of Object.entries(CALLS)) {
      const first = call();
      assert.deepEqual(first, EXPECTED[name], name);
      const between = other();
      const second = call();
      assert.deepStrictEqual(second, first, name);
      assert.notDeepStrictEqual(between, first, name);
      assert.deepStrictEqual(other(), between, name);
      assert.ok(typeof first !== "object" || second !== first, name);
    }
  });
});
