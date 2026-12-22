// Holds src/elements/board.js: the top level's constructor, its order and its refusals.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { boardElements } from "../../../src/elements/board.js";

/**
 * The constructor, with no static type on its argument, for the cases that pass what the type check refuses.
 * @param {unknown} fields
 * @returns {unknown}
 */
function loose(fields) {
  return boardElements(/** @type {any} */ (fields));
}

describe("src/elements/board.js", () => {
  it("writes schema, kind and title first, and equals the minimal document", () => {
    const tree = boardElements({ kind: "work-board", title: "An empty repository work board" });
    assert.deepEqual(tree, {
      schema: "board-elements/1",
      kind: "work-board",
      title: "An empty repository work board",
    });
    assert.deepEqual(Object.keys(tree), ["schema", "kind", "title"]);
    const full = boardElements({
      footer: [{ kind: "Text", key: "updated", time: "2026-12-20T14:07:00Z" }],
      legends: [{ kind: "Legend", key: "legend" }],
      inspector: [{ subject: "row:a", text: "Row A", children: [] }],
      tabs: [{ kind: "Tab", key: "tab", text: "One" }],
      header: [],
      title: "A board",
      kind: "plan-board",
    });
    assert.deepEqual(Object.keys(full), [
      "schema",
      "kind",
      "title",
      "header",
      "tabs",
      "inspector",
      "legends",
      "footer",
    ]);
    assert.ok(Object.isFrozen(full));
  });

  it("refuses a kind outside the three, a missing title, a schema, and lists of the wrong kind", () => {
    assert.throws(() => boardElements(/** @type {any} */ ({ kind: "dashboard", title: "x" })), {
      name: "TypeError",
      message:
        'boardElements: the "kind" field must be one of "plan-board", "work-board" or "org-work-board". ' +
        'Received "dashboard"',
    });
    assert.throws(() => boardElements(/** @type {any} */ ({ kind: "work-board" })), {
      name: "TypeError",
      message: /^boardElements: the "title" field must be of type string/,
    });
    assert.throws(() => loose({ schema: "board-elements/1", kind: "work-board", title: "x" }), {
      name: "TypeError",
      message: 'boardElements: the "schema" field is not a field of boardElements',
    });
    assert.throws(
      () => loose({ kind: "work-board", title: "x", tabs: [{ kind: "Card", key: "c", text: "x" }] }),
      { name: "TypeError", message: /^boardElements: the "tabs\[0\]" field must be a Tab/ },
    );
    assert.throws(
      () => loose({ kind: "work-board", title: "x", legends: [{ kind: "Tab", key: "t", text: "x" }] }),
      { name: "TypeError", message: /^boardElements: the "legends\[0\]" field must be a Legend/ },
    );
  });

  it("holds an inspector entry to its subject", () => {
    assert.throws(() => loose({ kind: "work-board", title: "x", inspector: [{ text: "x" }] }), {
      name: "TypeError",
      message: /^boardElements: the "inspector\[0\]\.subject" field must be of type string/,
    });
    assert.throws(() => boardElements({ kind: "work-board", title: "x", inspector: [{ subject: "  " }] }), {
      name: "TypeError",
      message: /^boardElements: the "inspector\[0\]\.subject" field must be a selection key/,
    });
  });
});
