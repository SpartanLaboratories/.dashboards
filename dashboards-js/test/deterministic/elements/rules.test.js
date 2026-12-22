// Holds that src/elements/rules.js is pure: inOneElement and acrossElements give equal lists for the same arguments,
// with other calls between, and change nothing they read, each compared with a copy made apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readDocument } from "../../../src/elements/reading.js";
import { acrossElements, inOneElement } from "../../../src/elements/rules.js";

/** @returns {Record<string, unknown>} */
function document() {
  return {
    schema: "board-elements/1",
    kind: "work-board",
    title: "A board",
    header: [
      { kind: "Tab", key: "a", text: "x" },
      { kind: "Box", key: "a", at: { x: 0, y: 0 } },
      { kind: "Button", key: "b", text: "x", action: { kind: "toggle", target: "none" } },
    ],
    inspector: [{ subject: "row:a" }, { subject: "row:a" }],
  };
}

describe("src/elements/rules.js", () => {
  it("inOneElement gives equal breaks for the same element, with another between, and changes nothing", () => {
    const fields = { key: "s", value: 3, total: 2 };
    const first = inOneElement("StatBar", fields);
    inOneElement("Text", { key: "t" });
    assert.deepStrictEqual(inOneElement("StatBar", fields), first);
    assert.deepStrictEqual(fields, { key: "s", value: 3, total: 2 });
    assert.equal(first.length, 1);
  });

  it("acrossElements gives equal problems for the same document, with another between, and changes nothing", () => {
    const given = document();
    const placed = readDocument(given).placed;
    const first = acrossElements(given, placed);
    const other = document();
    acrossElements(other, readDocument(other).placed);
    assert.deepStrictEqual(acrossElements(given, placed), first);
    assert.deepStrictEqual(given, document());
    assert.ok(first.length > 3);
  });
});
