// Holds that the org work board's kind gives the same tree for the same data: the expected document of each fixture
// board, byte for byte, from its data once and again, frozen, and with its fields in another order; and that a
// repository more, or an issue more, leaves every key as it was.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { orgWorkBoard } from "../../../../src/boards/org-work-board/kind.js";
import { expectedForm, fixtureBoards } from "../../../gating/boards/support.js";
import { frozen, keysOf, reversed } from "../support.js";

/**
 * What the last case reads of a repository's entry.
 * @typedef {{ readonly name: string; readonly board?: { readonly rows: readonly object[] } }} Entry
 */

const BOARDS = fixtureBoards("org-work-board");

/** @param {readonly unknown[]} documents */
function textOf(documents) {
  const made = orgWorkBoard.makeTree(documents);
  assert.ok(made.success);
  return expectedForm(made.value);
}

describe("src/boards/org-work-board/kind.js", () => {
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

  it("keeps every key when the board gains a repository, and a repository an issue", () => {
    const data = /** @type {{ readonly repositories: readonly Entry[] }} */ (BOARDS.at(-1)?.documents()[0]);
    const { repositories } = data;
    // Neither gives a date or a visit: the figures' days and the clock's cuts are keyed by the times they show.
    const added = {
      owner: "other-owner",
      name: "example-more",
      board: { schema: "work-board/1", repo: "other-owner/example-more", rows: [{ issue: 1, title: "One" }] },
    };
    const issue = { issue: 99, title: "One more", status: "not-started" };
    const grown = repositories.map((entry) =>
      entry.name === ".example-boards" && entry.board !== undefined
        ? { ...entry, board: { ...entry.board, rows: [...entry.board.rows, issue] } }
        : entry,
    );
    const before = keysOf(JSON.parse(textOf([data])));
    assert.ok(before.length > 0);
    for (const [more, key] of /** @type {const} */ ([
      [[...repositories, added], "repository/other-owner/example-more"],
      [grown, "repository/other-owner/.example-boards/runs/#99"],
    ])) {
      const keys = new Set(keysOf(JSON.parse(textOf([{ ...data, repositories: more }]))));
      assert.ok(keys.has(key), key);
      assert.deepEqual(before.filter((one) => !keys.has(one)), []);
    }
  });
});
