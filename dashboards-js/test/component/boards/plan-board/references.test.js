// Holds src/boards/plan-board/references.js: where the addresses of an issue's board lead, what is written for each,
// the keys that choose a Row, an option, a section and what the further Tabs choose, and the tree of a Row's files.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cellKey,
  classKey,
  consequenceKey,
  fileKey,
  fileTree,
  folderKey,
  linkedKey,
  optionKey,
  placeOf,
  referenceOf,
  rowKey,
  seamKey,
  sectionKey,
  stageKey,
  statementsKey,
  systemAction,
  unitReferences,
} from "../../../../src/boards/plan-board/references.js";
import { wordsOf } from "../trees.js";
import { boardOf, modelOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").Action} Action */
/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */
/** @typedef {import("../../../../src/boards/plan-board/types.js").FileNode} FileNode */

/** @param {Action | undefined} action */
const leads = (action) => {
  switch (action?.kind) {
    case "openLink":
      return action.href;
    case "openFile":
      return `file ${action.path}`;
    case "openBoard":
      return `board ${action.board}`;
    default:
      return undefined;
  }
};
/** @param {BoardElement} element */
const drawn = (element) => {
  const action = "action" in element ? leads(element.action) : undefined;
  return `${element.kind} ${element.key} ${wordsOf(element)}${action === undefined ? "" : ` → ${action}`}`;
};
const { refs } = boardOf();
/** @param {string | undefined} address @param {string} [label] */
const reference = (address, label) => referenceOf("k", address, refs, label).map(drawn);

describe("src/boards/plan-board/references.js", () => {
  it("draws each form of reference", () => {
    assert.deepEqual(reference("abc1234"), ["CodeLabel k abc1234 → https://github.com/o/r/commit/abc1234"]);
    assert.deepEqual(reference("PR #5"), ["Chip k PR #5 → https://github.com/o/r/pull/5"]);
    assert.deepEqual(reference("PR 5"), ["Chip k PR #5 → https://github.com/o/r/pull/5"]);
    assert.deepEqual(reference("#5"), ["Chip k #5 → https://github.com/o/r/issues/5"]);
    assert.deepEqual(reference("o/r#5"), ["Chip k #5 → https://github.com/o/r/issues/5"]);
    assert.deepEqual(reference("o/lib#5"), ["Chip k lib#5 → https://github.com/o/lib/issues/5"]);
    const pull = "https://github.com/o/r/pull/3";
    assert.deepEqual(reference(pull), [`Text k o/r/pull/3 → ${pull}`]);
    assert.deepEqual(reference(pull, "the pull request"), [`Text k the pull request → ${pull}`]);
    assert.deepEqual(reference("http://e.example/x"), ["Text k http://e.example/x → http://e.example/x"]);
    // GitHub's own address: nothing is left of it without its beginning, so it stands whole.
    assert.deepEqual(reference("https://github.com/"), ["Text k https://github.com/ → https://github.com/"]);
    assert.deepEqual(reference("plan.md#2-x"), ["CodeLabel k plan.md#2-x → file docs/plans/1-a/plan.md"]);
    assert.deepEqual(reference("plan.md#2-x", "plan.md › X"), [
      "CodeLabel k plan.md › X → file docs/plans/1-a/plan.md",
    ]);
    assert.deepEqual(reference("build.gradle.kts"), [
      "CodeLabel k build.gradle.kts → file docs/plans/1-a/build.gradle.kts",
    ]);
    assert.deepEqual(reference("plan.md:12"), ["CodeLabel k plan.md → file docs/plans/1-a/plan.md", "Text k/rest :12"]);
    assert.deepEqual(reference("a/b/"), ["CodeLabel k a/b/"]);
    const [sentence, ...more] = referenceOf("k", "see the `plan`", refs);
    assert.equal(sentence?.kind, "Group");
    assert.equal(sentence && wordsOf(sentence), "see the plan");
    assert.deepEqual(more, []);
    assert.deepEqual(reference(undefined), []);
  });

  it("opens nothing outside the repository", () => {
    assert.deepEqual(reference("../../../../x.md"), ["CodeLabel k ../../../../x.md"]);
    assert.deepEqual(reference("/etc/x.md"), ["CodeLabel k /etc/x.md"]);
  });

  it("reads a mirror's address from the unit's folder", () => {
    /** @param {string} [address] */
    const opened = (address) => {
      const board = boardOf({ rows: [{ id: "a", unit: { board: address } }] });
      return referenceOf("k", "plan.md", unitReferences(rowIn(board), board.refs), undefined).map(drawn);
    };
    assert.deepEqual(opened("2-b/dashboard.html"), ["CodeLabel k plan.md → file docs/plans/1-a/2-b/plan.md"]);
    assert.deepEqual(opened("dashboard.html"), ["CodeLabel k plan.md → file docs/plans/1-a/plan.md"]);
    assert.deepEqual(opened(), ["CodeLabel k plan.md → file docs/plans/1-a/plan.md"]);
    assert.deepEqual(opened("../../../../x/dashboard.html"), ["CodeLabel k plan.md → file docs/plans/1-a/plan.md"]);
  });

  it("keys a section", () => {
    assert.equal(sectionKey("plan.md#1-a", refs), "section:docs/plans/1-a/plan.md#1-a");
    assert.equal(sectionKey("plan.md", refs), "section:docs/plans/1-a/plan.md");
    assert.equal(sectionKey("plan.md#", refs), "section:docs/plans/1-a/plan.md");
    for (const address of ["https://e.example/a.md", "#x", "a b.md", "a/", "../../../../x.md", undefined]) {
      assert.equal(sectionKey(address, refs), undefined);
    }
  });

  it("knows whose board an issue has", () => {
    const place = placeOf(
      modelOf({
        kind: "tracking",
        issueBoards: {
          1: "x/dashboard.html",
          5: "5-a/dashboard.html",
          6: "6-a/dashboard.html",
          7: "7-a/dashboard.html",
        },
        parent: { issue: 6, board: "../6-b/dashboard.html" },
        fixOf: { issue: 7, board: "../7-b/dashboard.html" },
        rows: [
          { id: "a", unit: { issue: 8, board: "8-a/dashboard.html" } },
          { id: "b", unit: { issue: 7, board: "7-c/dashboard.html" } },
          { id: "c", unit: { issue: 9 } },
          { id: "d" },
        ],
      }),
    );
    /** @param {number} issue */
    const opened = (issue) => leads(place.boardOf(issue));
    assert.equal(opened(5), "board o/r/docs/plans/1-a/5-a/plan.json");
    assert.equal(opened(6), "board o/r/docs/plans/6-b/plan.json");
    assert.equal(opened(7), "board o/r/docs/plans/1-a/7-c/plan.json");
    assert.equal(opened(8), "board o/r/docs/plans/1-a/8-a/plan.json");
    assert.equal(opened(1), undefined);
    assert.equal(opened(9), undefined);
    const fix = placeOf(modelOf({ fixOf: { issue: 7, board: "../7-b/dashboard.html" } }));
    assert.equal(leads(fix.boardOf(7)), "board o/r/docs/plans/7-b/plan.json");
    const issueBoard = modelOf({ rows: [{ id: "a", unit: { issue: 8, board: "8-a/dashboard.html" } }] });
    assert.equal(placeOf(issueBoard).boardOf(8), undefined);
  });

  it("opens another repository's unit by its reading", () => {
    /** @param {string} [board] */
    const opened = (board) => {
      const rows = [{ id: "a", unit: { issue: "o/lib#5", board: "5-a/dashboard.html", reading: { board } } }];
      return leads(placeOf(modelOf({ kind: "tracking", rows })).boardOf(5, "o/lib"));
    };
    const pages = "https://github.com/o/lib/blob/main/docs/plans";
    assert.equal(opened(`${pages}/7-a/dashboard.html`), "board o/lib/docs/plans/7-a/plan.json");
    assert.equal(opened(`${pages}/7-A/dashboard.html`), `${pages}/7-A/dashboard.html`);
    assert.equal(opened("https://e.example/7"), "https://e.example/7");
    assert.equal(opened("../7-a/dashboard.html"), undefined);
    assert.equal(opened(), undefined);
  });

  it("keys a Row and an option", () => {
    /** @param {object} [unit] */
    const key = (unit) => {
      const board = boardOf({ rows: [{ id: "a", unit, options: [{ id: "b" }] }] });
      return rowKey(rowIn(board), board.place);
    };
    assert.equal(key(), "row:a");
    assert.equal(key({ issue: 5 }), "o/r#5");
    assert.equal(key({ issue: "o/lib#5" }), "o/lib#5");
    assert.equal(key({ n: 1 }), "row:a");
    const row = rowIn(boardOf({ rows: [{ id: "a", options: [{ id: "b" }] }] }));
    assert.ok(row.options[0] !== undefined);
    assert.equal(optionKey(row, row.options[0]), "option:a/b");
  });

  it("finds what a system's name opens", () => {
    /** @param {object} system @param {object} [links] */
    const opened = (system, links) => {
      const model = modelOf({ systems: [{ slug: "s", ...system }], links });
      assert.ok(model.systems[0] !== undefined);
      return leads(systemAction(model.systems[0], model));
    };
    const page = { s: "../../p.html" };
    assert.equal(opened({}, { boards: { s: "../../b.html" }, pages: page }), "file docs/b.html");
    assert.equal(opened({}, { pages: page }), "file docs/p.html");
    assert.equal(opened({ board: "b.html" }, {}), undefined);
    assert.equal(opened({ board: "docs/b.html", page: "docs/p.html" }), "file docs/b.html");
    assert.equal(opened({ page: "docs/p.html" }), "file docs/p.html");
    assert.equal(opened({}), undefined);
  });

  it("nests files by their folders", () => {
    /** @param {FileNode} node @returns {readonly string[]} */
    const lines = ({ level, name, path, count, kids }) => [
      `${level} ${name} (${path}) ${count}`,
      ...kids.flatMap(lines).map((line) => `  ${line}`),
    ];
    /** @param {...string} files */
    const tree = (...files) => fileTree(files).flatMap(lines);
    assert.deepEqual(tree("m/src/main/kotlin/a/B.kt"), [
      "module m (m/) 1",
      "  set main (m/src/main/) 1",
      "    folder kotlin/a/ (m/src/main/kotlin/a/) 1",
      "      file B.kt (m/src/main/kotlin/a/B.kt) 1",
    ]);
    assert.deepEqual(tree("README.md"), ["file README.md (README.md) 1"]);
    assert.deepEqual(tree("a/b/"), ["module a (a/) 1", "  file b/ (a/b/) 1"]);
    assert.deepEqual(tree(".\\a\\c.txt", "a/c.txt"), ["module a (a/) 1", "  file c.txt (a/c.txt) 1"]);
    assert.deepEqual(tree("a/b/src/main/X.kt", "a/b/README.md"), [
      "module a/b (a/b/) 1",
      "  set main (a/b/src/main/) 1",
      "    file X.kt (a/b/src/main/X.kt) 1",
      "module a (a/) 1",
      "  folder b/ (a/b/) 1",
      "    file README.md (a/b/README.md) 1",
    ]);
    assert.deepEqual(tree("src/main/a/X.js", "z.txt", "src/main/a/Y.js"), [
      "set main (src/main/) 2",
      "  folder a/ (src/main/a/) 2",
      "    file X.js (src/main/a/X.js) 1",
      "    file Y.js (src/main/a/Y.js) 1",
      "file z.txt (z.txt) 1",
    ]);
    assert.deepEqual(tree("", "/", " "), []);
  });

  it("makes each new form of selection key", () => {
    const row = rowIn(boardOf({ rows: [{ id: "a" }] }));
    assert.equal(statementsKey("as-planned"), "statements:as-planned");
    assert.equal(stageKey("S1", 3), "stage:S1");
    assert.equal(stageKey(undefined, 3), "stage:at/3");
    assert.equal(stageKey("3", 2), "stage:3");
    assert.notEqual(stageKey("2", 1), stageKey(undefined, 2));
    assert.equal(cellKey(row, "S1", 3), "cell:a/S1");
    assert.equal(cellKey(row, undefined, 3), "cell:a/at/3");
    assert.equal(linkedKey(row, "component"), "tests:a/component");
    assert.equal(linkedKey(row, "none"), "tests:a/none");
    assert.equal(classKey("added", "core/o.r.ATest/"), "test:added/core/o.r.ATest/");
    assert.equal(classKey("relevant", "a/%0020/x%0023/"), "test:relevant/a/%0020/x%0023/");
    assert.equal(consequenceKey("api", 2), "consequence:api/2");
    assert.equal(seamKey("api/a.api", 3, "o.r.Port"), "seam:api%002Fa.api/o.r.Port");
    assert.equal(seamKey(undefined, 3, "a b/c#d%e"), "seam:at/3/a%0020b%002Fc%0023d%0025e");
    assert.equal(seamKey("at/3", 1, "Port"), "seam:at%002F3/Port");
    assert.equal(folderKey("src/a b/"), "folder:src/a b/");
    assert.equal(folderKey("./"), "folder:./");
    assert.equal(fileKey("src/a#b %c.js"), "file:src/a#b %c.js");
  });
});
