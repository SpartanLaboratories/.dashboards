// Holds that matches of src/elements/patterns.js is pure: the same pattern and value give the same answer, with
// another call between.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matches } from "../../../src/elements/patterns.js";

describe("src/elements/patterns.js", () => {
  it("gives the same answer for the same pattern and value, with another call between", () => {
    /** @type {readonly (readonly [Parameters<typeof matches>[0], string])[]} */
    const cases = [
      ["elementKey", "a"],
      ["elementKey", "a b"],
      ["stamp", "2026-12-20T14:07:00Z"],
      ["stamp", "2026-02-30T14:07:00Z"],
      ["href", "https://a"],
      ["path", "../a"],
    ];
    const first = cases.map(([name, value]) => matches(name, value));
    matches("documentKey", "o/r/x.json");
    assert.deepEqual(
      cases.map(([name, value]) => matches(name, value)),
      first,
    );
    assert.deepEqual(first, [true, false, true, false, true, false]);
  });
});
