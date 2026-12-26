// Holds src/boards/org-work-board/kind.js: the kind's own form, the parts of the tree it makes, and what it refuses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { orgWorkBoard } from "../../../../src/boards/org-work-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { keys, wordsOf } from "../runs/models.js";
import { boardData, orgData, repositoryData } from "./models.js";

/** @param {readonly unknown[]} documents */
function treeOf(documents) {
  const made = orgWorkBoard.makeTree(documents);
  assert.ok(made.success);
  return made.value;
}

/** @param {unknown} documents */
function problemsOf(documents) {
  const made = orgWorkBoard.makeTree(/** @type {readonly unknown[]} */ (documents));
  assert.ok(!made.success);
  return made.problems.map(({ rule, at }) => `${rule} at '${at}'`);
}

const ROWS = [
  { issue: 1, status: "landed", landed: { date: "2026-10-27" } },
  { issue: 2, waitsOn: [{ issue: 1 }] },
];
const DRAWN = orgData({ repositories: [repositoryData("a", { board: boardData("o/a", { rows: ROWS }) })] });

describe("src/boards/org-work-board/kind.js", () => {
  it("is the frozen kind of the org work board", () => {
    assert.ok(Object.isFrozen(orgWorkBoard) && Object.isFrozen(orgWorkBoard.schemas));
    assert.deepEqual(
      [orgWorkBoard.id, orgWorkBoard.schemas],
      ["org-work-board", ["org-work-board/1", "org-work-board/2"]],
    );
  });

  it("makes a valid tree of the smallest board", () => {
    const tree = treeOf([orgData()]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual([tree.schema, tree.kind, tree.title], [
      "board-elements/1",
      "org-work-board",
      "o · org work board",
    ]);
    assert.deepEqual(tree.tabs?.map(({ text }) => text), ["Repositories"]);
    assert.deepEqual([tree.legends, tree.inspector], [[], []]);
    const footer = tree.footer ?? [];
    assert.deepEqual(footer.map(({ key }) => key), ["context", "footer/line", "footer/authority"]);
    assert.deepEqual(footer.slice(1).map(wordsOf), [
      "Corresponds to docs/plans/org-work-board/board.json",
      "Code and the Markdown beside this board are authoritative on any conflict.",
    ]);
  });

  it("makes the same tree under both schema names", () => {
    assert.deepEqual(treeOf([{ ...DRAWN, schema: "org-work-board/1" }]), treeOf([DRAWN]));
  });

  it("names the live file on a live board", () => {
    const line = treeOf([orgData({ live: true })]).footer?.[1];
    assert.ok(line !== undefined);
    assert.equal(wordsOf(line), "Corresponds to docs/plans/.live/org-work-board/board.json");
  });

  it("makes all three Tabs", () => {
    const tree = treeOf([DRAWN]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual(tree.tabs?.map(({ text }) => text), ["Repositories", "Run record", "Blocking"]);
    assert.deepEqual(tree.inspector?.map(({ subject }) => subject), ["o/a#1", "o/a#2", "week:o/a:2026-W44"]);
  });

  it("stands where no repository holds data", () => {
    const tree = treeOf([orgData({ repositories: [repositoryData("a"), repositoryData("b")] })]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual(tree.tabs?.map(({ text }) => text), ["Repositories"]);
    const [tab] = tree.tabs ?? [];
    assert.deepEqual(keys(tab).slice(3, 5), ["repository/o/a", "repository/o/b"]);
    const tiles = tree.header?.find(({ key }) => key === "header/tiles");
    assert.ok(tiles !== undefined && "children" in tiles);
    const figures = (tiles.children ?? []).map((tile) => ("figure" in tile ? tile.figure : undefined));
    assert.deepEqual(new Set(figures), new Set(["0"]));
  });

  it("reads the first document alone, and refuses what is no list", () => {
    assert.deepEqual(treeOf([DRAWN, orgData({ repositories: 5 })]), treeOf([DRAWN]));
    for (const documents of [undefined, null, {}, "x", [], [null]]) {
      assert.deepEqual(problemsOf(documents), ["data-document at ''"]);
    }
    assert.deepEqual(problemsOf([orgData({ schema: "org-work-board/3" })]), ["data-document at '/schema'"]);
  });

  it("gives the data's faults and no tree", () => {
    const board = boardData("o/a", { rows: [{ issue: "1" }] });
    assert.deepEqual(problemsOf([orgData({ repositories: [repositoryData("a", { board })] })]), [
      "field-type at '/repositories/0/board/rows/0/issue'",
    ]);
  });

  it("takes no ideas", () => {
    for (const ideas of [undefined, null, 5, "x", [{ issue: 1 }], { a: {} }]) {
      assert.deepEqual(treeOf([{ ...DRAWN, ideas }]), treeOf([DRAWN]));
    }
  });
});
