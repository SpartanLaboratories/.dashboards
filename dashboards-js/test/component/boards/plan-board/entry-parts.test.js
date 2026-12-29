// Holds src/boards/plan-board/entry-parts.js: the parts the inspector's entries are made of, each with what it holds
// and with nothing to say.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  disclosed,
  headedList,
  headedProse,
  referenceFact,
  rowName,
} from "../../../../src/boards/plan-board/entry-parts.js";
import { Text } from "../../../../src/elements/elements.js";
import { keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

describe("src/boards/plan-board/entry-parts.js", () => {
  it("draws a part that opens and shuts, and none of nothing", () => {
    const part = disclosed("k", "Its stages · 2", [undefined, Text({ key: "k/one", text: "one" }), undefined]);
    assert.deepEqual(
      [part?.kind, part?.key, part?.text, part?.open, keys(part)],
      ["Disclosure", "k", "Its stages · 2", true, ["k/one"]],
    );
    assert.equal(disclosed("k", "Its stages · 0", [undefined]), undefined);
    assert.equal(disclosed("k", "Its stages · 0", []), undefined);
  });

  it("heads a sentence and a list of sentences", () => {
    const board = boardOf({});
    const prose = headedProse("k", "Tests", "All `pass`.", board);
    assert.deepEqual(keys(prose), ["k/label", "k/text"]);
    assert.deepEqual(lines(prose), ["Tests", "All pass ."]);
    assert.equal(headedProse("k", "Tests", undefined, board), undefined);
    const list = headedList("k", "Risks and what bounds them", ["one", "two"], board);
    assert.deepEqual(keys(list), ["k/label", "k/1", "k/2"]);
    assert.deepEqual(lines(list), ["Risks and what bounds them", "one", "two"]);
    assert.equal(headedList("k", "Risks and what bounds them", [], board), undefined);
  });

  it("draws a fact that is a reference", () => {
    const board = boardOf({});
    const fact = referenceFact("k", "detail", "plan.md#one", board);
    assert.deepEqual(keys(fact), ["k/label", "k/ref"]);
    assert.equal(fact === undefined ? "" : wordsOf(fact), "detail plan.md#one");
    assert.equal(referenceFact("k", "detail", undefined, board), undefined);
  });

  it("names a Row, which chooses it", () => {
    const board = boardOf({
      kind: "tracking",
      rows: [
        { id: "a", name: "The `reader`" },
        { id: "b", unit: { n: 1, issue: 5 } },
      ],
    });
    const name = rowName("k", rowIn(board), board);
    assert.deepEqual(
      [name.kind, name.key, name.text, name.subject, name.action],
      ["Text", "k", "The reader", "row:a", { kind: "select", keys: ["row:a"] }],
    );
    const unit = rowName("k", rowIn(board, "b"), board);
    assert.deepEqual([unit.text, unit.subject], ["b", "o/r#5"]);
  });
});
