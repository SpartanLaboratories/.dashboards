// Holds that src/elements/validate.js is pure: every document of the contract validated twice, with another between,
// gives equal lists, and no document is changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validate } from "../../../src/elements/validate.js";
import { readContractJson, readRecord } from "../../gating/contract/support.js";

/** @typedef {import("../../gating/contract/support.js").Json} Json */

/**
 * Every document of board-elements/1, read afresh.
 * @returns {readonly { readonly name: string; readonly document: Json }[]}
 */
function documents() {
  return (/** @type {const} */ (["valid", "newer", "invalid"])).flatMap((group) =>
    readRecord("board-elements", group).entries.map((entry) => ({
      name: `${group}/${entry.file}`,
      document: readContractJson(`fixtures/board-elements/${group}/${entry.file}`),
    })),
  );
}

describe("src/elements/validate.js", () => {
  it("gives equal lists for a document validated twice, with another document validated between", () => {
    const all = documents();
    all.forEach(({ name, document }, index) => {
      const first = validate(document);
      validate(all[(index + 1) % all.length]?.document ?? null);
      assert.deepEqual(validate(document), first, name);
    });
  });

  it("changes no document", () => {
    for (const { name, document } of documents()) {
      const before = JSON.stringify(document);
      validate(document);
      assert.equal(JSON.stringify(document), before, name);
    }
  });
});
