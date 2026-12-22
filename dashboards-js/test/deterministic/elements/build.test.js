// Holds that src/elements/build.js is pure: the same fields give equal values that are not the same object, an argument
// frozen beforehand is read as any other, and nothing in an argument is changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "../../../src/elements/build.js";

/**
 * A deep freeze of a value, for an argument frozen beforehand.
 * @template T
 * @param {T} value
 * @returns {T}
 */
function deepFreeze(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

/** @returns {Record<string, unknown>} */
function fields() {
  return {
    key: "bar",
    tone: "good",
    marks: [{ kind: "Ring", tone: "good" }, { kind: "Arrow", to: "card" }],
    parts: [
      { key: "a", value: 1, tone: "good" },
      { key: "b", value: 2, text: "two" },
    ],
  };
}

describe("src/elements/build.js", () => {
  it("gives equal values for the same fields, never the same object", () => {
    const first = build("Bar", fields());
    const second = build("Bar", fields());
    assert.deepEqual(first, second);
    assert.notEqual(first, second);
  });

  it("reads an argument frozen beforehand as any other", () => {
    assert.deepEqual(build("Bar", deepFreeze(fields())), build("Bar", fields()));
  });

  it("changes nothing in its argument, and freezes none of it", () => {
    const argument = fields();
    const child = { kind: "Bar", ...argument };
    const before = JSON.stringify(argument);
    build("Bar", argument);
    build("Group", { key: "g", children: [child], place: { kind: "column" } });
    assert.equal(JSON.stringify(argument), before);
    for (const value of [argument, child, ...Object.values(argument), ...Object.values(child)]) {
      if (typeof value === "object" && value !== null) {
        assert.ok(!Object.isFrozen(value), `${JSON.stringify(value)} is left as it was, not frozen`);
        Object.values(value).forEach((entry) => assert.ok(typeof entry !== "object" || !Object.isFrozen(entry)));
      }
    }
  });
});
