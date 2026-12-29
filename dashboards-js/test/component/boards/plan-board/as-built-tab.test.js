// Holds src/boards/plan-board/as-built-tab.js: the Tab As built holds its sub-Tabs alone, in their order.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { asBuiltTab } from "../../../../src/boards/plan-board/as-built-tab.js";
import { boardOf } from "./models.js";

/** @param {object} fields @returns {readonly (readonly string[])[]}  each child as its kind, its key and its text */
const subTabs = (fields) =>
  (asBuiltTab(boardOf(fields)).children ?? []).map((tab) => [tab.kind, tab.key, "text" in tab ? (tab.text ?? "") : ""]);

describe("src/boards/plan-board/as-built-tab.js", () => {
  it("holds its sub-Tabs in their order, How it was built on an issue's board alone", () => {
    const tab = asBuiltTab(boardOf({}));
    assert.deepEqual([tab.kind, tab.key, tab.text], ["Tab", "tab/as-built", "As built"]);
    const three = [
      ["Tab", "tab/as-built/final", "Final state"],
      ["Tab", "tab/as-built/who", "Who feels it"],
      ["Tab", "tab/as-built/consequences", "Consequences"],
    ];
    // An issue's board has How it was built last; a tracking issue's units have theirs on their own boards.
    assert.deepEqual(subTabs({}), [...three, ["Tab", "tab/as-built/how-built", "How it was built"]]);
    assert.deepEqual(subTabs({ kind: "tracking" }), three);
  });
});
