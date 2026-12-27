// Holds src/boards/work-board/kind.js: the kind's own form, the parts of the tree it makes, and what it refuses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { placeOf, workBoard } from "../../../../src/boards/work-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { modelOf } from "../runs/models.js";
import { at, keys, lines, wordsOf } from "../trees.js";

/** @param {object} [fields] */
const dataOf = (fields) => ({ schema: "work-board/1", repo: "o/r", rows: [{ issue: 1 }], ...fields });

/** @param {readonly unknown[]} documents */
function treeOf(documents) {
  const made = workBoard.makeTree(documents);
  assert.ok(made.success);
  return made.value;
}

/** @param {unknown} documents */
function problemsOf(documents) {
  const made = workBoard.makeTree(/** @type {readonly unknown[]} */ (documents));
  assert.ok(!made.success);
  return made.problems.map(({ rule, at }) => `${rule} at '${at}'`);
}

describe("src/boards/work-board/kind.js", () => {
  it("is the frozen kind of the repository work board", () => {
    assert.ok(Object.isFrozen(workBoard) && Object.isFrozen(workBoard.schemas));
    assert.deepEqual([workBoard.id, workBoard.schemas], ["work-board", ["work-board/1"]]);
  });

  it("makes a valid tree of one issue, with the Tab Runs alone", () => {
    const tree = treeOf([dataOf()]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual([tree.schema, tree.kind, tree.title], [
      "board-elements/1",
      "work-board",
      "r · repository work board",
    ]);
    assert.deepEqual(tree.tabs?.map(({ text }) => text), ["Runs"]);
    assert.deepEqual(tree.inspector?.map(({ subject }) => subject), ["o/r#1"]);
    assert.deepEqual(tree.legends?.map(({ key }) => key), ["legend/systems"]);
    assert.deepEqual(tree.footer?.map(({ key }) => key), ["context", "footer/line", "footer/authority"]);
    assert.ok((tree.header?.length ?? 0) > 0);
  });

  it("makes all three Tabs in their order of a landed run and a wait", () => {
    const rows = [{ issue: 1, status: "landed", run: {} }, { issue: 2, waitsOn: [{ issue: 1 }] }];
    const tree = treeOf([dataOf({ rows })]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual(tree.tabs?.map(({ text }) => text), ["Runs", "Run record", "Blocking"]);
  });

  it("opens the board of an issue of its own repository alone", () => {
    const rows = [{ issue: 1, board: "1-a/dashboard.html" }, { issue: 2 }];
    const { boardOf } = placeOf(modelOf({ rows }));
    const board = { kind: "openBoard", board: "o/r/docs/plans/1-a/plan.json" };
    assert.deepEqual(boardOf(1), board);
    assert.deepEqual(boardOf(1, "o/r"), board);
    assert.equal(boardOf(1, "o/lib"), undefined, "another repository's issue of the same number");
    assert.equal(boardOf(2), undefined);
    assert.equal(boardOf(3), undefined);
  });

  it("reads a board's address from the live board's folder on a live board", () => {
    const rows = [{ issue: 1, board: "../1-a/dashboard.html" }];
    const live = placeOf(modelOf({ rows, live: { worktrees: 1 } }));
    assert.deepEqual(live.boardOf(1), { kind: "openBoard", board: "o/r/docs/plans/1-a/plan.json" });
    assert.deepEqual(placeOf(modelOf({ rows })).boardOf(1), {
      kind: "openBoard",
      board: "o/r/docs/1-a/plan.json",
    });
  });

  it("refuses what is not a list of its data", () => {
    for (const documents of [undefined, null, {}, "x", [], [null]]) {
      assert.deepEqual(problemsOf(documents), ["data-document at ''"]);
    }
    assert.deepEqual(problemsOf([dataOf({ schema: "work-board/2" })]), ["data-document at '/schema'"]);
  });

  it("gives the data's faults, and refuses issues nested too deep", () => {
    assert.deepEqual(problemsOf([dataOf({ rows: [{ issue: "1" }, { issue: 2 }, { issue: 2 }] })]), [
      "field-type at '/rows/0/issue'",
      "entry-once at '/rows/2/issue'",
    ]);
    // Issues nest 32 levels deep at most.
    /** @param {number} levels */
    const nested = (levels) =>
      Array.from({ length: levels }, (_, index) => ({ issue: index + 1, ...(index === 0 ? {} : { parent: index }) }));
    assert.deepEqual(validate(treeOf([dataOf({ rows: nested(32) })])), []);
    assert.deepEqual(problemsOf([dataOf({ rows: nested(33) })]), ["tree-depth at '/rows'"]);
  });

  it("reads the first document alone", () => {
    assert.deepEqual(treeOf([dataOf(), dataOf({ rows: 5 })]), treeOf([dataOf()]));
  });

  it("gives the board's Legend the systems of its unarchived Rows, then of its unscheduled issues", () => {
    const systems = [
      { slug: "a", name: "A", slot: 3 },
      { slug: "b", name: "B", slot: 2 },
      { slug: "c", name: "C", slot: 3 },
    ];
    const rows = [
      { issue: 1, system: "a" },
      { issue: 2, system: "b", systemArchived: true },
    ];
    const [legend] = treeOf([dataOf({ systems, rows, unscheduled: [{ issue: 3, system: "c" }] })]).legends ?? [];
    assert.deepEqual(keys(legend), ["legend/systems/system-3", "legend/systems/archived"]);
    assert.equal(lines(legend)[0], "A, C");
  });

  it("ends the flow on the tracker's day where the data was generated on none", () => {
    const rows = [{ issue: 1, created: "2027-03-10" }];
    /** @param {object} fields */
    const until = (fields) => {
      const [runs] = treeOf([dataOf({ rows, asOf: "2027-03-12T08:00:00Z", ...fields })]).tabs ?? [];
      assert.ok(runs !== undefined);
      return wordsOf(at("flow/until", runs));
    };
    assert.equal(until({}), "no projection: the lines stop at the board's date, 12 Mar 2027");
    assert.equal(until({ generated: "one day" }), until({}));
    assert.notEqual(until({ generated: "2027-03-14" }), until({}));
  });

  it("names the file the board is made from, and what is right where the two differ", () => {
    for (const [fields, path] of /** @type {const} */ ([
      [{}, "docs/plans/board.json"],
      [{ live: {} }, "docs/plans/.live/board.json"],
    ])) {
      const made = workBoard.makeTree([{ schema: "work-board/1", repo: "o/r", ...fields }]);
      assert.ok(made.success);
      const [, line, authority] = made.value.footer ?? [];
      assert.ok(line !== undefined && authority !== undefined);
      assert.equal(wordsOf(line), `Corresponds to ${path}`);
      assert.deepEqual(at("footer/line/file", line).action, { kind: "openFile", path });
      assert.equal(wordsOf(authority), "Code and the Markdown beside this board are authoritative on any conflict.");
    }
  });
});
