// Holds that src/elements/reading.js is pure: readDocument gives equal readings for the same document, with another
// between, and changes nothing in it, compared with a copy made apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";

/** @returns {Record<string, unknown>} */
function document() {
  return {
    schema: "board-elements/1",
    kind: "work-board",
    title: 5,
    header: [{ kind: "Group", key: "g", children: [{ kind: "Box", key: "b", tone: 5 }, { kind: "Gauge" }] }],
    tabs: [{ kind: "Card", key: "c", text: "x" }],
  };
}

describe("src/elements/reading.js", () => {
  it("gives equal readings for the same document, with another between, and changes nothing in it", () => {
    const given = document();
    const first = readDocument(given);
    readDocument({ schema: "board-elements/1", header: [{ kind: "Box" }] });
    assert.deepStrictEqual(readDocument(given), first);
    assert.deepStrictEqual(given, document());
    assert.ok(first.problems.length > 3 && first.placed.length === 4);
  });
});
