// Holds src/boards/plan-board/kind.js: the kind's own form, the trees of the smallest boards, and what it refuses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { at, keys, wordsOf } from "../trees.js";
import { planData } from "./models.js";

/** @param {readonly unknown[]} documents */
function treeOf(documents) {
  const made = planBoard.makeTree(documents);
  assert.ok(made.success, JSON.stringify(made));
  return made.value;
}

/** @param {readonly unknown[]} documents */
function problemsOf(documents) {
  const made = planBoard.makeTree(documents);
  assert.ok(!made.success);
  return made.problems.map(({ rule, at: place }) => `${rule} at '${place}'`);
}

describe("src/boards/plan-board/kind.js", () => {
  it("is a frozen kind of one schema", () => {
    assert.ok(Object.isFrozen(planBoard) && Object.isFrozen(planBoard.schemas));
    assert.deepEqual([planBoard.id, planBoard.schemas], ["plan-board", ["plan-board/1"]]);
  });

  it("makes a valid document of the smallest board", () => {
    const tree = treeOf([{ schema: "plan-board/1", repo: "o/r", issue: 1 }]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual([tree.schema, tree.kind, tree.title], ["board-elements/1", "plan-board", "r · #1 issue board"]);
    assert.deepEqual(
      tree.tabs?.map(({ text }) => text),
      ["Design", "Timeline"],
    );
    assert.deepEqual(
      tree.footer?.map(({ key }) => key),
      ["footer/line", "footer/authority", "footer/columns"],
    );
    assert.equal(
      wordsOf(at("footer/columns", ...(tree.footer ?? []))),
      "Columns 1 to 3 are written once; column 4 records every difference.",
    );
  });

  it("makes a tracking board and a roadmap with no unit", () => {
    for (const spans of [{}, { spans: "two places" }]) {
      const tree = treeOf([planData({ kind: "tracking", ...spans, wip: { step: "architecture" } })]);
      assert.deepEqual(validate(tree), []);
      const panel = at("wip", ...(tree.header ?? []));
      assert.equal(keys(panel).includes("wip/phase"), true);
      assert.equal(
        wordsOf(at("design/none", ...(tree.tabs ?? []))),
        "No units yet: they are written from the architecture at its sign-off.",
      );
    }
  });

  it("explains the systems' colours", () => {
    const systems = [
      { slug: "core", name: "Core", slot: 1 },
      { slug: "old", status: "archived" },
    ];
    const tree = treeOf([planData({ systems, rows: [{ id: "a", system: "core" }, { id: "b" }] })]);
    assert.deepEqual(tree.legends?.map(wordsOf), [
      "Systems Core no system colour " +
        "⊟ archived, its system is archived: no longer developed, no colour of its own",
    ]);
  });

  it("reads the first document alone", () => {
    assert.deepEqual(treeOf([planData(), { schema: "none" }]), treeOf([planData()]));
  });

  it("gives the problems and no tree", () => {
    assert.deepEqual(problemsOf([]), ["data-document at ''"]);
    assert.deepEqual(problemsOf([planData({ rows: [{}] })]), ["field-required at '/rows/0'"]);
  });
});
