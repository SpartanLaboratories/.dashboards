// Holds the org work board's kind to the contract, on the fixture boards: the registry finds it for each board's data,
// makes the expected document of it and refuses data at fault; each expected document is valid and in the writer's
// form, names the boards it opens by keys of the contract's form and opens no file but its own data file; and it draws
// a repository's tree as the repository's own board does.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { repositoryPath } from "../../../../src/boards/links.js";
import { orgWorkBoard } from "../../../../src/boards/org-work-board/kind.js";
import { PATTERNS } from "../../../../src/elements/patterns.js";
import { validate } from "../../../../src/elements/validate.js";
import { boardKindOfDocument } from "../../../../src/kinds/registry.js";
import { boardKinds } from "../../../../src/kinds/shipped.js";
import { readContractJson, readSchema, writerFaults } from "../../contract/support.js";
import { fixtureBoards } from "../support.js";

/** @typedef {Record<string, unknown>} Fields */
/** @typedef {{ readonly issue: number; readonly board?: string | null }} BoardRow */
/**
 * What the tree case reads of a repository's work-board data.
 * @typedef {{ readonly repo: string; readonly live?: object | null; readonly rows: readonly BoardRow[] }} WorkBoardData
 */

const BOARDS = fixtureBoards("org-work-board");

/**
 * Every object of a JSON value, the value itself first.
 * @param {unknown} value
 * @returns {readonly Fields[]}
 */
function objectsOf(value) {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const own = Array.isArray(value) ? [] : [/** @type {Fields} */ (value)];
  return [...own, ...Object.values(value).flatMap(objectsOf)];
}

/**
 * The entry of a repository on an org work board made of its own work-board data, each of its boards on main.
 * @param {WorkBoardData} board
 */
function entryOf(board) {
  const [owner, name] = board.repo.split("/");
  const isLive = board.live !== undefined && board.live !== null;
  const boards = board.rows.flatMap((row) => {
    const path = typeof row.board === "string" ? repositoryPath(row.board, isLive) : undefined;
    return path === undefined ? [] : [[row.issue, { path, ref: "main" }]];
  });
  return { owner, name, defaultBranch: "main", boards: Object.fromEntries(boards), board };
}

describe("src/boards/org-work-board/kind.js, on the fixture boards", () => {
  it("is found by the registry for each board's data, and makes its expected document of it", () => {
    assert.equal(BOARDS.length, 2);
    for (const { key, documents, expected } of BOARDS) {
      const kind = boardKindOfDocument(boardKinds, documents()[0]);
      assert.equal(kind?.id, "org-work-board", key);
      const made = kind.makeTree(documents());
      assert.ok(made.success, key);
      assert.deepEqual(validate(made.value), [], key);
      assert.deepEqual(made.value, readContractJson(expected), key);
    }
  });

  it("refuses no document, another schema, a field at fault and a tree nested too deep", () => {
    const data = { schema: "org-work-board/2", organization: "o" };
    // 33 levels, each issue under the one before it: one more than the 32 a tree may nest.
    const rows = Array.from({ length: 33 }, (_, index) => ({ issue: index + 1, parent: index || null }));
    const nested = { owner: "o", name: "a", board: { schema: "work-board/1", repo: "o/a", rows } };
    /** @type {readonly (readonly [readonly unknown[], readonly string[]])[]} */
    const refused = [
      [[], ["data-document at ''"]],
      [[{ ...data, schema: "org-work-board/3" }], ["data-document at '/schema'"]],
      [
        [{ ...data, repositories: [{ owner: 1 }] }],
        ["field-required at '/repositories/0'", "field-type at '/repositories/0/owner'"],
      ],
      [[{ ...data, repositories: [nested] }], ["tree-depth at '/repositories/0/board/rows'"]],
    ];
    for (const [documents, problems] of refused) {
      const made = orgWorkBoard.makeTree(documents);
      assert.ok(!made.success, problems[0]);
      assert.deepEqual(made.problems.map(({ rule, at }) => `${rule} at '${at}'`), problems);
    }
  });

  it("has each expected document valid and in the writer's form", () => {
    const schema = readSchema("board-elements");
    for (const { key, expected } of BOARDS) {
      const document = readContractJson(expected);
      assert.deepEqual(validate(document), [], key);
      assert.deepEqual(writerFaults(document, schema), [], key);
    }
  });

  it("names every board it opens by a document key", () => {
    const form = PATTERNS.documentKey;
    for (const { key, expected } of BOARDS) {
      const boards = objectsOf(readContractJson(expected))
        .filter(({ kind }) => kind === "openBoard")
        .map(({ board }) => String(board));
      assert.ok(boards.length > 0, key);
      // 160 is the most characters a document key holds.
      assert.deepEqual(boards.filter((board) => !form.test(board) || board.length > 160), [], key);
    }
  });

  it("opens no file but the board's own data file", () => {
    const paths = BOARDS.map(({ expected }) => {
      const files = objectsOf(readContractJson(expected)).filter(({ kind }) => kind === "openFile");
      return [...new Set(files.map(({ path }) => path))];
    });
    assert.deepEqual(paths, [
      ["docs/plans/org-work-board/board.json"],
      ["docs/plans/.live/org-work-board/board.json"],
    ]);
  });

  it("draws a repository's tree as its own board does", () => {
    const own = fixtureBoards("work-board").map(({ documents, expected }) => ({
      data: /** @type {WorkBoardData} */ (/** @type {unknown} */ (documents()[0])),
      tree: readContractJson(expected),
    }));
    const [first, second, third] = own.map(({ data }) => entryOf(data));
    const made = orgWorkBoard.makeTree([
      {
        schema: "org-work-board/2",
        organization: "example-owner",
        repositories: [first, second],
        organizations: [{ owner: "other-owner", parent: "example-owner", repositories: [third] }],
      },
    ]);
    assert.ok(made.success);
    const elements = objectsOf(made.value);
    for (const { data, tree } of own) {
      const below = `repository/${data.repo}/runs/`;
      const here = elements.find(({ key }) => key === below.slice(0, -1));
      const there = objectsOf(tree).find(({ key }) => key === "tab/runs");
      assert.ok(Array.isArray(here?.children) && Array.isArray(there?.children), data.repo);
      const drawn = JSON.parse(JSON.stringify(here.children).replaceAll(`"${below}`, '"runs/'));
      // Beside its tree a Panel holds its systems' Legend; the repository's own board holds that at its foot, and the
      // figure, the heading and the lede beside its tree.
      const legend = drawn.at(-1);
      assert.equal(legend.key, "runs/legend/systems", data.repo);
      const beside = new Set(["runs/heading", "runs/lede", "flow"]);
      const expected = structuredClone(there.children.filter(({ key }) => !beside.has(key)));
      if (data.repo === "other-owner/.example-boards") {
        // The folder 28-Reader-page makes no document key.
        const page = "docs/plans/28-Reader-page/dashboard.html";
        const row = objectsOf(expected).find(({ key }) => key === "runs/#28");
        assert.deepEqual(row?.action, { kind: "openFile", path: page });
        row.action = { kind: "openLink", href: `https://github.com/other-owner/.example-boards/blob/main/${page}` };
      }
      assert.deepEqual(drawn.slice(0, -1), expected, data.repo);
    }
  });
});
