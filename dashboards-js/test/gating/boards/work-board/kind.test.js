// Holds the repository work board's kind to the contract, on the fixture boards: the registry finds it for each board's
// data, makes the expected document of it and refuses data at fault; each expected document is valid and in the
// writer's form, and the boards it opens are named by keys of the contract's form; and the expected documents together
// show every state the kind's tables hold.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BUILDS, HOLDS, LOCALITIES } from "../../../../src/boards/dependencies.js";
import { AS_BUILT } from "../../../../src/boards/looks.js";
import { VERDICTS } from "../../../../src/boards/reviews.js";
import { workBoard } from "../../../../src/boards/work-board/kind.js";
import { IMPACTS, ROW_STATES } from "../../../../src/boards/runs/states.js";
import { PATTERNS } from "../../../../src/elements/patterns.js";
import { validate } from "../../../../src/elements/validate.js";
import { boardKindOfDocument } from "../../../../src/kinds/registry.js";
import { boardKinds } from "../../../../src/kinds/shipped.js";
import { readContractJson, readSchema, writerFaults } from "../../contract/support.js";
import { fixtureBoards } from "../support.js";

const BOARDS = fixtureBoards("work-board");

/**
 * Every object of a JSON value, the value itself first.
 * @param {unknown} value
 * @returns {readonly Record<string, unknown>[]}
 */
function objectsOf(value) {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const own = Array.isArray(value) ? [] : [/** @type {Record<string, unknown>} */ (value)];
  return [...own, ...Object.values(value).flatMap(objectsOf)];
}

describe("src/boards/work-board/kind.js, on the fixture boards", () => {
  it("is found by the registry for each board's data, and makes its expected document of it", () => {
    assert.ok(BOARDS.length > 0);
    for (const { key, documents, expected } of BOARDS) {
      const kind = boardKindOfDocument(boardKinds, documents()[0]);
      assert.equal(kind?.id, "work-board", key);
      const made = kind.makeTree(documents());
      assert.ok(made.success, key);
      assert.deepEqual(validate(made.value), [], key);
      assert.deepEqual(made.value, readContractJson(expected), key);
    }
  });

  it("refuses no document, one of another schema, one with a field at fault, and one nested too deep", () => {
    const board = { schema: "work-board/1", repo: "o/r" };
    // One level more than the 32 that issues nest at most.
    const nested = Array.from({ length: 33 }, (_, index) => ({ issue: index + 1, parent: index || null }));
    /** @type {readonly (readonly [readonly unknown[], string])[]} */
    const refused = [
      [[], "data-document at ''"],
      [[{ ...board, schema: "work-board/2" }], "data-document at '/schema'"],
      [[{ ...board, rows: [{ issue: "1" }] }], "field-type at '/rows/0/issue'"],
      [[{ ...board, rows: nested }], "tree-depth at '/rows'"],
    ];
    for (const [documents, problem] of refused) {
      const made = workBoard.makeTree(documents);
      assert.ok(!made.success, problem);
      assert.deepEqual(made.problems.map(({ rule, at }) => `${rule} at '${at}'`), [problem]);
    }
    const none = workBoard.makeTree([]);
    assert.ok(!none.success && none.problems[0]?.message.startsWith("must be a list that holds the board's data"));
  });

  it("has an expected document for each board that is valid board-elements/1", () => {
    for (const { key, expected } of BOARDS) {
      assert.deepEqual(validate(readContractJson(expected)), [], key);
    }
  });

  it("has each expected document in the writer's form", () => {
    const schema = readSchema("board-elements");
    for (const { key, expected } of BOARDS) {
      assert.deepEqual(writerFaults(readContractJson(expected), schema), [], key);
    }
  });

  it("names every board it opens by a document key of the contract's form", () => {
    const form = PATTERNS.documentKey;
    const boards = BOARDS.flatMap(({ expected }) => objectsOf(readContractJson(expected)))
      .filter(({ kind }) => kind === "openBoard")
      .map(({ board }) => String(board));
    assert.ok(boards.length > 0);
    // 160 is the most characters a document key holds.
    assert.deepEqual(boards.filter((board) => !form.test(board) || board.length > 160), []);
  });

  it("shows every state its tables hold in one expected document or another", () => {
    const texts = BOARDS.flatMap(({ expected }) => objectsOf(readContractJson(expected))).flatMap(({ text }) =>
      typeof text === "string" ? [text] : [],
    );
    const tables = { ROW_STATES, VERDICTS, BUILDS, LOCALITIES, HOLDS, IMPACTS, AS_BUILT };
    for (const [name, table] of Object.entries(tables)) {
      for (const [state, { word }] of Object.entries(table)) {
        assert.ok(texts.some((text) => text.includes(word)), `${name}: ${state} is shown as "${word}"`);
      }
    }
  });
});
