// Holds that src/elements/order.js is pure: the same document and problems give equal lists, with another call between,
// and neither the document nor the list of problems is changed, each compared with a copy made apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inDocumentOrder } from "../../../src/elements/order.js";
import { ruleProblem, schemaProblem } from "../../../src/elements/problem.js";

/** @returns {Record<string, unknown>} */
function document() {
  return { title: 5, header: [{ key: "a" }, { key: "a" }], footer: [] };
}

/** @returns {import("../../../src/elements/types.js").Problem[]} */
function problems() {
  return [
    ruleProblem("key-once", "/header/1/key", "second"),
    ruleProblem("key-once", "/missing", "lacking"),
    schemaProblem("type", "/title", "first"),
  ];
}

describe("src/elements/order.js", () => {
  it("gives equal lists for the same document and problems, with another call between", () => {
    const first = inDocumentOrder(document(), problems());
    inDocumentOrder({ other: [1] }, [ruleProblem("r", "/other/0", "x")]);
    assert.deepStrictEqual(inDocumentOrder(document(), problems()), first);
  });

  it("changes neither the document nor the list of problems", () => {
    const given = document();
    const list = problems();
    const ordered = inDocumentOrder(given, list);
    assert.deepStrictEqual(given, document());
    assert.deepStrictEqual(list, problems());
    assert.notEqual(ordered, list);
    assert.ok(!Object.isFrozen(given) && !Object.isFrozen(list));
  });
});
