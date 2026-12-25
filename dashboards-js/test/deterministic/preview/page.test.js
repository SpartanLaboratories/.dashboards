// Holds src/preview/page.js to be pure: one document gives one text, whatever was drawn between, and none is changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { previewPage } from "../../../src/preview/page.js";
import { drawnDocuments } from "../../gating/preview/support.js";

/**
 * Freezes a value and everything in it.
 * @template T
 * @param {T} value
 * @returns {T}
 */
function deepFrozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(deepFrozen);
    Object.freeze(value);
  }
  return value;
}

describe("src/preview/page.js", () => {
  it("gives one document one text, another drawn between", () => {
    drawnDocuments.forEach(({ name, document }, index) => {
      const first = previewPage(document);
      const other = drawnDocuments.at(index - 1)?.document;
      assert.ok(other);
      assert.notEqual(previewPage(other), first);
      assert.equal(previewPage(document), first, name);
    });
  });

  it("draws a document frozen at every depth the same, and changes none", () => {
    for (const { name, document } of drawnDocuments) {
      const copy = structuredClone(document);
      const page = previewPage(document);
      assert.deepEqual(document, copy, name);
      assert.equal(previewPage(deepFrozen(copy)), page, name);
    }
  });
});
