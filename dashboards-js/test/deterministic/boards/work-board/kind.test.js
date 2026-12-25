// Holds that the repository work board's kind gives the same tree for the same data: the expected document of each
// fixture board, byte for byte, from its data once and again, frozen, and with its fields in another order; and that
// an issue more leaves every key as it was.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { workBoard } from "../../../../src/boards/work-board/kind.js";
import { expectedForm, fixtureBoards } from "../../../gating/boards/support.js";

const BOARDS = fixtureBoards("work-board");

/** @param {readonly unknown[]} documents */
function textOf(documents) {
  const made = workBoard.makeTree(documents);
  assert.ok(made.success);
  return expectedForm(made.value);
}

/** @param {unknown} value @returns {unknown} */
function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

/** @param {unknown} value @returns {unknown} */
function reversed(value) {
  if (Array.isArray(value)) {
    return value.map(reversed);
  }
  return typeof value === "object" && value !== null
    ? Object.fromEntries(Object.entries(value).toReversed().map(([name, held]) => [name, reversed(held)]))
    : value;
}

/** @param {unknown} value @returns {readonly string[]} */
function keysOf(value) {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  const own = "kind" in value && "key" in value ? [String(value.key)] : [];
  return [...own, ...Object.values(value).flatMap(keysOf)];
}

describe("src/boards/work-board/kind.js", () => {
  for (const { key, documents, expectedText } of BOARDS) {
    it(`gives the expected document of ${key}, byte for byte, each time`, () => {
      assert.ok(textOf(documents()) === expectedText(), "the first time");
      assert.ok(textOf(documents()) === expectedText(), "the second time");
    });

    it(`gives the expected document of ${key} from frozen data, and from data with its fields reversed`, () => {
      assert.ok(textOf(documents().map(frozen)) === expectedText(), "frozen");
      assert.ok(textOf(documents().map(reversed)) === expectedText(), "reversed");
    });
  }

  it("keeps every key when the data gains an issue", () => {
    const [data] = BOARDS.at(-1)?.documents() ?? [];
    assert.ok(typeof data === "object" && data !== null && "rows" in data && Array.isArray(data.rows));
    const more = { ...data, rows: [...data.rows, { issue: 99, title: "One more", status: "not-started" }] };
    const keys = new Set(keysOf(JSON.parse(textOf([more]))));
    const before = keysOf(JSON.parse(textOf([data])));
    assert.ok(before.length > 0);
    assert.deepEqual(before.filter((key) => !keys.has(key)), []);
  });
});
