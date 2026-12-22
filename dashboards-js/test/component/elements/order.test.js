// Holds src/elements/order.js: the order of a document's problems, by the order their places stand in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inDocumentOrder } from "../../../src/elements/order.js";
import { ruleProblem, schemaProblem } from "../../../src/elements/problem.js";

/**
 * A rule problem at a place, its message the place.
 * @param {string} at
 * @returns {import("../../../src/elements/types.js").Problem}
 */
function at(at) {
  return ruleProblem("r", at, at);
}

describe("src/elements/order.js", () => {
  it("orders places as an object writes its fields, each value before what it holds, escaping ~ and /", () => {
    const document = { b: [1, { "a/b": 2, "c~d": 3 }], a: null };
    const places = ["", "/b", "/b/0", "/b/1", "/b/1/a~1b", "/b/1/c~0d", "/a"];
    const ordered = inDocumentOrder(document, places.toReversed().map(at));
    assert.deepEqual(
      ordered.map((problem) => problem.at),
      places,
    );
    assert.deepEqual(
      inDocumentOrder(5, [at("/x"), at("")]).map((problem) => problem.at),
      ["", "/x"],
    );
  });

  it("orders a list's entries by their index, and reads no index a list lacks or that is written otherwise", () => {
    const document = { list: Array.from({ length: 12 }, (_, index) => index) };
    const places = ["/list/11", "/list/01", "/list/2", "/list/12", "/list/-", "/list/10"];
    assert.deepEqual(
      inDocumentOrder(document, places.map(at)).map((problem) => problem.at),
      ["/list/2", "/list/10", "/list/11", "/list/01", "/list/12", "/list/-"],
    );
  });

  it("orders problems by place, keeps the order of one place, and puts a place the document lacks last", () => {
    const document = { title: 5, header: [{ key: "a" }] };
    const lacking = ruleProblem("key-once", "/footer/0", "x");
    const below = ruleProblem("key-once", "/title/0", "below a value that holds nothing");
    const first = schemaProblem("type", "/header/0", "first");
    const second = ruleProblem("tabs-together", "/header/0", "second");
    const title = schemaProblem("type", "/title", "x");
    const ordered = inDocumentOrder(document, [lacking, first, below, second, title]);
    assert.deepEqual(ordered, [title, first, second, lacking, below]);
    assert.ok(Object.isFrozen(ordered));
    const inOrder = [title, first, second];
    assert.deepEqual(inDocumentOrder(document, inOrder), inOrder);
    assert.deepEqual(inDocumentOrder(document, [second, first]), [second, first]);
  });

  it("orders the problems of a document 100,000 deep without running out of stack", () => {
    /** @type {Record<string, unknown>} */
    const document = {};
    let current = document;
    let place = "";
    for (let depth = 0; depth < 100_000; depth += 1) {
      /** @type {Record<string, unknown>} */
      const next = {};
      current["b"] = 1;
      current["a"] = [next];
      current = next;
      place += "/a/0";
    }
    const ordered = inDocumentOrder(document, [at(`${place}/x`), at(place), at("/b")]);
    assert.deepEqual(
      ordered.map((problem) => problem.at),
      ["/b", place, `${place}/x`],
    );
  });
});
