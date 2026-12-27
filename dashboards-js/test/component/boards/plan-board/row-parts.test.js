// Holds src/boards/plan-board/row-parts.js: what the displays draw alike of a Row, of an option, of statements and of a
// unit, each with its words written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  builtWords,
  dumpWords,
  landingChips,
  optionLine,
  runLine,
  sectionLabel,
  stateElement,
  stateMeaning,
  statementList,
  systemLabel,
  unitLine,
} from "../../../../src/boards/plan-board/row-parts.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

const STAMP = "2026-10-01T10:00:00Z";

/** @param {object} row @param {object} [fields]  the board's */
const drawn = (row, fields = {}) => {
  const board = boardOf({ rows: [{ id: "a", ...row }], ...fields });
  return { board, row: rowIn(board) };
};

describe("src/boards/plan-board/row-parts.js", () => {
  it("names a Row's system", () => {
    const systems = [{ slug: "core", name: "Core", slot: 3 }];
    const { board, row } = drawn({ system: "core" }, { systems });
    assert.deepEqual(systemLabel("k", row, board), { kind: "Label", key: "k", tone: "system-3", text: "Core" });
    const none = drawn({}, { systems });
    assert.equal(wordsOf(systemLabel("k", none.row, none.board)), "no system recorded");
  });

  it("shows a Row's state, and where it moved", () => {
    const moved = drawn({ asBuilt: { state: "deferred", issue: 5 } });
    assert.deepEqual(lines(stateElement("k", moved.row, moved.board)), ["→ deferred", "→", "#5"]);
    const { board, row } = drawn({});
    assert.deepEqual(lines(stateElement("k", row, board)), ["… pending"]);
  });

  it("labels a section by the first rule that holds", () => {
    /** @param {object} fields */
    const label = (fields) => {
      const { text, guessed } = sectionLabel({ text: "x", ...fields });
      return `${text}${guessed ? " guessed" : ""}`;
    };
    /** @param {string} heading */
    const headed = (heading) => label({ ref: "p.md#7-x", excerpt: { heading } });
    assert.equal(label({ label: " §3 ", ref: "p.md#7-x" }), "§3");
    assert.equal(headed("2.1 The size"), "§2.1");
    assert.equal(headed("R2. Name"), "§R2");
    assert.equal(headed("The `name` it has"), "§ The name it has");
    assert.equal(
      headed("What a list does when two of its entries have the same number"),
      "§ What a list does when two of…",
    );
    const ref = "p.md#42-x";
    assert.equal(label({ ref, refNumber: { ref, label: "§4.2", from: "headings" } }), "§4.2");
    assert.equal(label({ ref, refNumber: { ref, label: "§42", from: "anchor" } }), "§42? guessed");
    assert.equal(label({ ref: "p.md#7-x" }), "§7? guessed");
    assert.equal(label({ ref: "p.md#the-x" }), "§ the-x");
    assert.equal(label({ ref: "p.md" }), "§");
  });

  it("lists statements with their § Chips", () => {
    const statements = [
      { text: "One", state: "amended", ref: "plan.md#1-x" },
      { text: "Two", ref: "https://e.example/x#1" },
      { text: "Three" },
    ];
    const { board, row } = drawn({ verdict: { statements } });
    const all = row.verdict?.statements ?? [];
    const list = statementList("k", all, board.refs, { numbered: true, marked: true });
    assert.deepEqual(lines(list), ["+ amended 1. One §1?", "2. Two", "3. Three"]);
    const chip = at("k/1/section", list);
    assert.equal(chip.subject, "section:docs/plans/1-a/plan.md#1-x");
    assert.deepEqual(chip.action, { kind: "select", keys: ["section:docs/plans/1-a/plan.md#1-x"] });
    const plain = statementList("k", all.slice(0, 1), board.refs, { numbered: false, marked: false });
    assert.deepEqual(lines(plain), ["One §1?"]);
    assert.equal(statementList("k", [], board.refs, { numbered: false, marked: false }), undefined);
  });

  it("says a built Row in its statements, else in its summary", () => {
    /** @param {object} asBuilt */
    const words = (asBuilt) => {
      const { board, row } = drawn({ asBuilt: { summary: "In short", ...asBuilt } });
      return builtWords("k", row, board).map(wordsOf);
    };
    const statements = [{ text: "One" }];
    assert.deepEqual(words({ state: "landed", statements }), ["One"]);
    assert.deepEqual(words({ state: "partially-built", statements }), ["In short", "One"]);
    assert.deepEqual(words({ state: "landed" }), ["In short"]);
  });

  it("shows a unit's landing", () => {
    const merge = "abcdef1234";
    /** @param {object} unit */
    const chips = (unit) => {
      const { board, row } = drawn({ unit: { n: 1, issue: 5, ...unit } }, { kind: "tracking" });
      return landingChips("k", row, board);
    };
    assert.deepEqual(lines(chips({ landing: { pr: 7, merge } })), ["PR #7", "merge abcdef1"]);
    const together = chips({ issue: "o/lib#5", landing: { pr: 7, merge, landedWith: [8, 9] } });
    assert.deepEqual(lines(together), ["PR #7", "merge abcdef1", "landed together with lib#8 lib#9"]);
    assert.deepEqual(at("k/pull-request", together).action, {
      kind: "openLink",
      href: "https://github.com/o/lib/pull/7",
    });
    assert.deepEqual(at("k/merge", together).action, {
      kind: "openLink",
      href: `https://github.com/o/lib/commit/${merge}`,
    });
    assert.deepEqual(lines(chips({ landing: { pr: 7, merge: "main" } })), ["PR #7"]);
    assert.equal(chips({ landing: { landedWith: [8] } }), undefined);
    const { board, row } = drawn({ asBuilt: { pr: 7 } });
    assert.equal(landingChips("k", row, board), undefined);
  });

  it("says what a unit's run or reading is", () => {
    /** @param {readonly object[]} rows @param {object} [fields] */
    const said = (rows, fields = {}) => {
      const board = boardOf({ kind: "tracking", rows, ...fields });
      return runLine("k", rowIn(board), board).map(wordsOf);
    };
    const live = {
      step: "remediation",
      updated: STAMP,
      qa: [{ pass: 1, verdict: "changes-requested", route: "on-the-spot", findings: { code: 1 } }],
    };
    const wip = { step: "implementation", current: ["a.asBuilt"] };
    assert.deepEqual(said([{ id: "a", unit: { n: 1, issue: 5, live } }], { wip }), [
      "▶ run at Correction",
      "✕ Quality Review 1 · changes requested ✎ fixing in place · no additional review 1 finding (1 code)",
      `updated ${STAMP}`,
    ]);
    const reading = { status: "building", step: "plan", chain: { landed: 1, total: 2, started: true }, asOf: STAMP };
    assert.deepEqual(said([{ id: "a", unit: { n: 1, issue: "o/lib#5", reading } }]), [
      `in o/lib: in progress (Plan) · 1 of 2 units of its own landed as of ${STAMP}`,
    ]);
    const none = { ...reading, chain: { landed: 0, total: 0 } };
    assert.deepEqual(said([{ id: "a", unit: { n: 1, issue: "o/lib#5", reading: none } }]), [
      `in o/lib: in progress (Plan) as of ${STAMP}`,
    ]);
    assert.deepEqual(said([{ id: "a", unit: { n: 1, issue: "o/lib#5", reading: { unread: true } } }]), [
      "its progress is not read on this board: o/lib's own work board has it",
    ]);
    const needs = [
      { from: 2, artifact: "core", version: "1.2" },
      { artifact: "core", version: "1.3" },
      { from: "o/lib#3", artifact: "ui" },
      { artifact: "ui" },
      { from: 2 },
      {},
      { from: 2, artifact: "core", version: "1", out: true },
    ];
    const rows = [
      { id: "a", unit: { n: 1, issue: 5, needs, after: [2, 3] } },
      { id: "b", unit: { n: 2, issue: 2 } },
      { id: "c", unit: { n: 3, issue: 3 } },
    ];
    assert.deepEqual(said(rows, { spans: "repos" }), [
      "held: waits for core:1.2 to be published, from #2",
      "held: waits for core:1.3 to be published",
      "held: waits for the next version of ui , from lib#3",
      "held: waits for the next version of ui",
      "held: waits for a version to be published, from #2",
      "held: waits for a version to be published",
      "comes after #2 #3",
    ]);
    assert.deepEqual(said([{ id: "a", unit: { n: 1, issue: 5 } }]), []);
  });

  it("writes a dump in words", () => {
    const dump = {
      dumps: 1,
      changed: true,
      lines: /** @type {const} */ ([420, 455]),
      classes: /** @type {const} */ ([40, 43]),
      members: /** @type {const} */ ([210, 231]),
      added: { classes: 4, members: 25 },
      removed: { classes: 1, members: 4 },
    };
    const none = { classes: 0, members: 0 };
    assert.equal(dumpWords({ ...dump, dumps: 0 }, true), "no ABI dump in this repository at its merge");
    const same = /** @type {const} */ ({ ...dump, changed: false, classes: [10, 10], members: [20, 20] });
    assert.equal(dumpWords(same, true), "the ABI dump did not change: 10 classes, 20 members");
    assert.equal(dumpWords({ ...same, dumps: 3 }, true), "the 3 ABI dumps did not change: 10 classes, 20 members");
    const words = "40 → 43 classes (+4 −1) · 210 → 231 members (+25 −4)";
    assert.equal(dumpWords(dump, false), words);
    assert.equal(dumpWords(dump, true), `420 → 455 lines · ${words}`);
    assert.equal(dumpWords({ ...dump, removed: none }, false), "40 → 43 classes (+4 −0) · 210 → 231 members (+25 −0)");
  });

  it("draws an option as one line", () => {
    const options = [
      { id: "x", name: "Leave `it`", verdict: "deferred", signature: "f()" },
      { id: "y", verdict: "partial", chosen: true },
    ];
    const { row } = drawn({ options });
    const [first, second] = row.options;
    assert.ok(first !== undefined && second !== undefined);
    const line = optionLine("k", row, first);
    assert.deepEqual(lines(line), ["◌ deferred", "Leave it", "f()"]);
    assert.deepEqual([line.state, line.subject], ["planned", "option:a/x"]);
    assert.deepEqual(line.action, { kind: "select", keys: ["option:a/x"] });
    const chosen = optionLine("k", row, second);
    assert.deepEqual([keys(chosen), chosen.state], [["k/verdict", "k/name"], undefined]);
  });

  it("names a unit", () => {
    const filed = drawn({ unit: { n: 1, issue: 5, slug: "first" } }, { kind: "tracking" });
    assert.deepEqual(lines(unitLine("k", filed.row, filed.board)), ["#5", "first"]);
    const { board, row } = drawn({ unit: { n: 1, slug: "first" } }, { kind: "tracking" });
    assert.deepEqual(unitLine("k", row, board), { kind: "Text", key: "k", text: "first" });
  });

  it("says what a state means", () => {
    /** @param {readonly (string | undefined)[]} branches */
    const landed = (...branches) => {
      const rows = branches.map((into, index) => ({
        id: `r${index}`,
        unit: { n: index + 1 },
        asBuilt: { state: "landed", into },
      }));
      const { model, standing } = boardOf({ kind: "tracking", rows });
      return stateMeaning("landed", model.rows, standing);
    };
    const { model, standing } = boardOf();
    assert.equal(
      stateMeaning("amended", model.rows, standing),
      "built as decided, plus changes added in implementation or review",
    );
    assert.equal(landed("x"), "merged into the branch x");
    assert.equal(landed("x", "y", "x"), "merged into the branches x, y");
    assert.equal(
      landed("x", undefined),
      "merged into the branch x; a unit with no branch named, into the default branch",
    );
    assert.equal(landed(undefined), "merged into the default branch");
  });
});
