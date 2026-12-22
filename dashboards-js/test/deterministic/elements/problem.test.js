// Holds that src/elements/problem.js is pure: the same arguments give equal problems that are not the same object, with
// another call between, and the places it reads and writes are the same for the same text.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isPointer, pointerTo, ruleProblem, schemaProblem } from "../../../src/elements/problem.js";

describe("src/elements/problem.js", () => {
  it("gives equal problems for the same arguments, never the same object, with another call between", () => {
    const first = ruleProblem("key-once", "/header/1/key", "the key a stands a second time");
    schemaProblem("type", "/title", "the value is no string");
    const second = ruleProblem("key-once", "/header/1/key", "the key a stands a second time");
    assert.deepStrictEqual(second, first);
    assert.notEqual(second, first);
    assert.deepStrictEqual(schemaProblem("type", "", "x"), schemaProblem("type", "", "x"));
  });

  it("reads and writes the same places for the same text", () => {
    assert.equal(pointerTo("/a", "b/c", 0), pointerTo("/a", "b/c", 0));
    for (const text of ["", "/a~0b", "/a~2", "a"]) {
      assert.equal(isPointer(text), isPointer(text), text);
    }
  });
});
