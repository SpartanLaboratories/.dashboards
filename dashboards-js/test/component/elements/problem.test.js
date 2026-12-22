// Holds src/elements/problem.js: the two builders of a problem, the check of a JSON Pointer and the place below
// another.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isPointer, pointerTo, ruleProblem, schemaProblem } from "../../../src/elements/problem.js";

describe("src/elements/problem.js", () => {
  it("builds a frozen schema problem and a frozen rule problem, the other member absent", () => {
    const schema = schemaProblem("pattern", "/footer/0/time", "a time that names no instant");
    assert.deepEqual(schema, { keyword: "pattern", at: "/footer/0/time", message: "a time that names no instant" });
    assert.ok(Object.isFrozen(schema));
    assert.equal(Object.hasOwn(schema, "rule"), false);
    const rule = ruleProblem("key-once", "/header/1/key", "the key fact stands a second time");
    assert.deepEqual(rule, { rule: "key-once", at: "/header/1/key", message: "the key fact stands a second time" });
    assert.ok(Object.isFrozen(rule));
    assert.equal(Object.hasOwn(rule, "keyword"), false);
    assert.deepEqual(Object.keys(ruleProblem("own-rule", "", "")), ["rule", "at", "message"]);
  });

  it("refuses an id that is no string or empty, an at that is no JSON Pointer and a message that is no string", () => {
    /** @type {readonly (readonly [string, () => unknown, RegExp])[]} */
    const refusals = [
      ["a keyword that is a number", () => schemaProblem(/** @type {any} */ (5), "", ""), /"keyword" argument/],
      ["an empty keyword", () => schemaProblem("", "", ""), /"keyword" argument/],
      ["a rule that is undefined", () => ruleProblem(/** @type {any} */ (undefined), "", ""), /"rule" argument/],
      ["an empty rule", () => ruleProblem("", "", ""), /"rule" argument/],
      ["an at with no leading slash", () => ruleProblem("key-once", "a", ""), /"at" argument/],
      ["an at with a bare tilde", () => ruleProblem("key-once", "/a~", ""), /"at" argument/],
      ["an at with ~2", () => schemaProblem("type", "/a~2", ""), /"at" argument/],
      ["an at that is a number", () => schemaProblem("type", /** @type {any} */ (0), ""), /"at" argument/],
      ["a message that is null", () => schemaProblem("type", "", /** @type {any} */ (null)), /"message" argument/],
    ];
    for (const [what, call, message] of refusals) {
      assert.throws(call, { name: "TypeError", message }, `a builder refuses ${what}`);
    }
  });

  it("reads a JSON Pointer and writes the place below another", () => {
    /** @type {readonly (readonly [unknown, boolean])[]} */
    const pointers = [
      ["", true],
      ["/a/0", true],
      ["/", true],
      ["/a~0b/c~1d", true],
      ["a/b", false],
      ["/a~", false],
      ["/a~2", false],
      [5, false],
    ];
    for (const [text, expected] of pointers) {
      assert.equal(isPointer(text), expected, `isPointer(${JSON.stringify(text)})`);
    }
    assert.equal(pointerTo("", "header", 0), "/header/0");
    assert.equal(pointerTo("/a", "b/c", "d~e"), "/a/b~1c/d~0e");
    assert.equal(pointerTo("/a"), "/a");
    assert.equal(pointerTo("", "~/"), "/~0~1");
  });
});
