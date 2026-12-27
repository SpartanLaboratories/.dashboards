// Holds src/boards/parts.js: the elements every display of a board repeats.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  boxEntry,
  cellOf,
  chipsOf,
  factGroup,
  footerLines,
  headed,
  issueChip,
  keyPart,
  legendEntry,
  legendOf,
  momentText,
  proseGroup,
  referenceLine,
  sampleBox,
  titleLine,
} from "../../../src/boards/parts.js";
import { openBoard } from "../../../src/elements/actions.js";
import { Text } from "../../../src/elements/elements.js";
import { Ring } from "../../../src/elements/marks.js";

const BOARD = openBoard({ board: "o/r/docs/plans/47-a/plan.json" });
/** @type {import("../../../src/boards/parts.js").Place} */
const PLACE = { prefix: "runs/", repo: "o/r", boardOf: (number, repo) => (number === 47 && !repo ? BOARD : undefined) };
/** @param {string} path */
const github = (path) => ({ kind: "openLink", href: `https://github.com/${path}` });

describe("src/boards/parts.js", () => {
  it("makes an issue's Chip: alone it opens the board, else GitHub; in a line it opens GitHub", () => {
    assert.deepEqual(issueChip("k", 47, undefined, PLACE), { kind: "Chip", key: "k", action: BOARD, text: "#47" });
    assert.deepEqual(issueChip("k", 48, undefined, PLACE).action, github("o/r/issues/48"));
    assert.deepEqual(issueChip("k", 47, undefined, PLACE, { lone: false }).action, github("o/r/issues/47"));
    const marks = [Ring({ tone: "accent" })];
    assert.deepEqual(issueChip("k", 5, "o/lib", PLACE, { subject: "o/lib#5", tone: "good", state: "planned", marks }), {
      kind: "Chip",
      key: "k",
      tone: "good",
      state: "planned",
      subject: "o/lib#5",
      marks,
      action: github("o/lib/issues/5"),
      text: "lib#5",
    });
  });

  it("makes the line of an issue: its Chip and its title, or the Chip alone", () => {
    assert.deepEqual(titleLine("t", { number: 47, title: "Move `a` in" }, PLACE, { role: "heading", subject: "s" }), {
      kind: "Group",
      key: "t",
      subject: "s",
      place: { kind: "wrap" },
      children: [
        { kind: "Chip", key: "t/number", action: github("o/r/issues/47"), text: "#47" },
        { kind: "Text", key: "t/title", action: BOARD, text: "Move a in", role: "heading" },
      ],
    });
    const boardless = titleLine("t", { number: 48, title: "A" }, PLACE);
    assert.deepEqual(boardless.children?.[1], { kind: "Text", key: "t/title", text: "A" }, "no board, no action");
    for (const title of [undefined, "``"]) {
      assert.deepEqual(titleLine("t", { number: 47, title }, PLACE).children, [
        { kind: "Chip", key: "t/number", action: BOARD, text: "#47" },
      ]);
    }
  });

  it("gives nothing for a fact, a Cell and a Legend with nothing to say", () => {
    assert.equal(factGroup("f", "fact", [undefined]), undefined);
    assert.equal(cellOf("c", "State", []), undefined);
    assert.equal(legendOf("l", "States", [undefined]), undefined);
    const text = Text({ key: "x", text: "x" });
    assert.deepEqual(factGroup("f", "fact", [text])?.children, [{ kind: "Label", key: "f/label", text: "fact" }, text]);
    assert.deepEqual(cellOf("c", "State", [undefined, text]), {
      kind: "Cell",
      key: "c",
      text: "State",
      children: [text],
    });
  });

  it("writes a stamp as a time and another moment as written", () => {
    assert.deepEqual(momentText("m", { written: "2026-10-22T01:00Z", stamp: "2026-10-22T01:00:00Z" }), {
      kind: "Text",
      key: "m",
      time: "2026-10-22T01:00:00Z",
    });
    assert.deepEqual(momentText("m", { written: "2026-10-22" }, "caption"), {
      kind: "Text",
      key: "m",
      text: "2026-10-22",
      role: "caption",
    });
  });

  it("writes a sentence as one line, its pieces numbered from 1, its references linked", () => {
    assert.deepEqual(proseGroup("p", "See `x` in PR #2, #47 and o/lib#5", PLACE), {
      kind: "Group",
      key: "p",
      place: { kind: "wrap" },
      children: [
        { kind: "Text", key: "p/1", text: "See" },
        { kind: "CodeLabel", key: "p/2", text: "x" },
        { kind: "Text", key: "p/3", text: "in" },
        { kind: "Chip", key: "p/4", action: github("o/r/pull/2"), text: "PR #2" },
        { kind: "Text", key: "p/5", text: "," },
        { kind: "Chip", key: "p/6", action: BOARD, text: "#47" },
        { kind: "Text", key: "p/7", text: "and" },
        { kind: "Chip", key: "p/8", action: github("o/lib/issues/5"), text: "lib#5" },
      ],
    });
    assert.equal(proseGroup("p", undefined, PLACE), undefined);
    assert.equal(proseGroup("p", "``", PLACE), undefined);
  });

  it("makes a Legend's entry of its samples and its words", () => {
    const round = sampleBox("e/dot", "good", { corners: "round" });
    assert.deepEqual(round, { kind: "Box", key: "e/dot", tone: "good", corners: "round" });
    const words = { kind: "Text", key: "e/words", text: "done", role: "label" };
    const entry = legendEntry("e", [round], "done");
    assert.deepEqual(entry, { kind: "Group", key: "e", place: { kind: "wrap" }, children: [round, words] });
    assert.deepEqual(boxEntry("e", { tone: "neutral", planned: true, marks: [Ring()] }, "done").children, [
      { kind: "Box", key: "e/sample", state: "planned", marks: [{ kind: "Ring" }] },
      words,
    ]);
    assert.deepEqual(legendOf("l", "States", [undefined, entry]), {
      kind: "Legend",
      key: "l",
      text: "States",
      children: [entry],
    });
    assert.equal(legendOf("l", undefined, [entry])?.text, undefined);
  });

  it("ends a board with its data file and what is authoritative", () => {
    const path = "docs/plans/org-work-board/board.json";
    assert.deepEqual(footerLines(path), [
      {
        kind: "Group",
        key: "footer/line",
        place: { kind: "wrap" },
        children: [
          { kind: "Text", key: "footer/line/words", text: "Corresponds to" },
          { kind: "CodeLabel", key: "footer/line/file", action: { kind: "openFile", path }, text: path },
        ],
      },
      {
        kind: "Text",
        key: "footer/authority",
        text: "Code and the Markdown beside this board are authoritative on any conflict.",
      },
    ]);
  });

  it("names an issue with its repository where the place has none", () => {
    /** @type {import("../../../src/boards/parts.js").Place} */
    const place = { prefix: "", repo: "", boardOf: () => undefined };
    const chip = issueChip("k", 5, "o/lib", place);
    assert.deepEqual(chip, { kind: "Chip", key: "k", action: github("o/lib/issues/5"), text: "lib#5" });
    assert.deepEqual(chipsOf("k", [{ number: 5, repo: "o/lib" }], place), [{ ...chip, key: "k/o/lib#5" }]);
  });

  it("writes a title line in such a place", () => {
    /** @type {import("../../../src/boards/parts.js").Place} */
    const place = { prefix: "", repo: "", boardOf: () => BOARD };
    assert.deepEqual(titleLine("k", { number: 5, repo: "o/lib", title: "T" }, place).children, [
      { kind: "Chip", key: "k/number", action: github("o/lib/issues/5"), text: "lib#5" },
      { kind: "Text", key: "k/title", action: BOARD, text: "T" },
    ]);
  });

  it("writes words before an issue's Chip", () => {
    assert.deepEqual(referenceLine("k", "fix to", 5, PLACE), {
      kind: "Group",
      key: "k",
      place: { kind: "wrap" },
      children: [
        { kind: "Text", key: "k/words", text: "fix to" },
        { kind: "Chip", key: "k/number", action: github("o/r/issues/5"), text: "#5" },
      ],
    });
    assert.equal(referenceLine("k", "fix to", undefined, PLACE), undefined);
  });

  it("writes free text as a key holds it", () => {
    // White space, '/', '#' and '%' stand as '%' and the four hexadecimal digits of their UTF-16 code unit.
    /** @type {readonly (readonly [string, string])[]} */
    const texts = [
      ["a b", "a%0020b"],
      ["\t", "%0009"],
      ["a/b", "a%002Fb"],
      ["#1", "%00231"],
      ["50%", "50%0025"],
      ["a·b", "a·b"],
      ["é", "é"],
      ["\ud800", "\ud800"],
      ["", ""],
    ];
    for (const [text, part] of texts) {
      assert.equal(keyPart(text), part);
    }
  });

  it("gives two keys for two texts that differ", () => {
    assert.equal(keyPart("a b"), "a%0020b");
    assert.equal(keyPart("a%0020b"), "a%00250020b");
  });

  it("heads what stands under a Label, and nothing where nothing does", () => {
    const child = Text({ key: "a", text: "a" });
    assert.deepEqual(headed("k", "Why", [undefined, child]), {
      kind: "Group",
      key: "k",
      children: [{ kind: "Label", key: "k/label", text: "Why" }, child],
    });
    assert.equal(headed("k", "Why", [undefined]), undefined);
  });
});
