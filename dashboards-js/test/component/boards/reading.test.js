// Holds src/boards/reading.js: what each reader takes, what it reads as left out, and what it gathers, where and in
// which order.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  checkOnce,
  countFrom,
  countsOf,
  listOf,
  objectOf,
  present,
  problemsOf,
  readFlag,
  readText,
} from "../../../src/boards/reading.js";

/** @typedef {import("../../../src/boards/reading.js").Gathered} Gathered */

/**
 * What a reader gives for a value at the root, and what it gathers, each as "rule at path".
 * @template T
 * @param {import("../../../src/boards/reading.js").Reader<T>} reader
 * @param {unknown} value
 * @returns {{ readonly read: T | undefined; readonly faults: readonly string[] }}
 */
function reading(reader, value) {
  /** @type {Gathered[]} */
  const found = [];
  const read = reader(value, [], found);
  return { read, faults: found.map(({ rule, path }) => `${rule} at ${path.join(".")}`) };
}

describe("src/boards/reading.js", () => {
  it("reads a value of its type as it stands", () => {
    assert.deepEqual(reading(readText, " a "), { read: " a ", faults: [] });
    assert.deepEqual(reading(readFlag, true), { read: true, faults: [] });
    assert.deepEqual(reading(countFrom(0), 0), { read: 0, faults: [] });
    assert.deepEqual(reading(countFrom(1), 7), { read: 7, faults: [] });
    assert.deepStrictEqual(reading(countFrom(0), -0), { read: 0, faults: [] });
    const list = reading(listOf(readText), ["a", null, "b"]).read;
    assert.deepEqual(list, ["a", "b"]);
    assert.ok(Object.isFrozen(list));
  });

  it("takes null and white space as left out", () => {
    const readers = [readText, readFlag, countFrom(1), listOf(readText), objectOf({}), countsOf([])];
    for (const value of [null, "", "  \n", undefined]) {
      assert.equal(present(value), false);
      for (const reader of readers) {
        assert.deepEqual(reading(reader, value), { read: undefined, faults: [] });
      }
    }
    assert.ok([0, false, "a", [], {}].every(present));
  });

  it("gathers field-type at each depth", () => {
    assert.deepEqual(reading(readText, 5).faults, ["field-type at "]);
    assert.deepEqual(reading(readFlag, "true").faults, ["field-type at "]);
    assert.deepEqual(reading(countFrom(0), "1").faults, ["field-type at "]);
    assert.deepEqual(reading(listOf(readText), "a").faults, ["field-type at "]);
    assert.deepEqual(reading(objectOf({}), []).faults, ["field-type at "]);
    assert.deepEqual(reading(countsOf([]), []).faults, ["field-type at "]);
    assert.deepEqual(reading(listOf(readText), ["a", 1]).faults, ["field-type at 1"]);
    const deep = objectOf({ a: objectOf({ b: objectOf({ c: readText }) }) });
    assert.deepEqual(reading(deep, { a: { b: { c: 1 } } }).faults, ["field-type at a.b.c"]);
  });

  it("gathers field-form for a count of the wrong form", () => {
    for (const value of [-1, 1.5, 2 ** 53]) {
      assert.deepEqual(reading(countFrom(0), value), { read: undefined, faults: ["field-form at "] });
    }
    assert.deepEqual(reading(countFrom(1), 0).faults, ["field-form at "]);
  });

  it("gathers field-required at the object", () => {
    const reader = listOf(objectOf({ a: readText, b: readText }, ["a"]));
    /** @type {Gathered[]} */
    const found = [];
    assert.deepEqual(reader([{ a: "", b: "x" }], [], found), [{ b: "x" }]);
    assert.deepEqual(found, [{ rule: "field-required", path: [0], message: 'must hold the field "a"' }]);
    assert.deepEqual(reading(reader, [{ a: 5 }]).faults, ["field-type at 0.a"], "a field at fault is held");
  });

  it("leaves unknown fields unread", () => {
    const reader = objectOf({ a: readText });
    //language=JSON
    const value = JSON.parse('{ "x": 5, "__proto__": { "a": 1 }, "constructor": 7, "a": "b" }');
    const { read, faults } = reading(reader, value);
    assert.deepEqual(faults, []);
    assert.deepEqual(Object.entries(read ?? {}), [["a", "b"]]);
    assert.ok(Object.isFrozen(read));
  });

  it("reads an open map with its known names first", () => {
    const reader = countsOf(["documentation", "test", "code"]);
    assert.deepEqual(reading(reader, { zeta: 1, code: 2, alpha: 0, test: 3 }), {
      read: [["test", 3], ["code", 2], ["alpha", 0], ["zeta", 1]],
      faults: [],
    });
    assert.deepEqual(reading(reader, { code: -1, test: "3" }).faults, ["field-form at code", "field-type at test"]);
  });

  it("gathers entry-once for each repeat after the first", () => {
    /** @type {Gathered[]} */
    const found = [];
    const entries = ["a", "b", "a", undefined, undefined, "a"];
    checkOnce(entries, (entry) => entry, (_, index) => ["list", index, "issue"], found);
    assert.deepEqual(
      found.map(({ rule, path }) => [rule, path]),
      [["entry-once", ["list", 2, "issue"]], ["entry-once", ["list", 5, "issue"]]],
    );
  });

  it("orders problems as the document's fields stand", () => {
    const document = { b: [{ "x/y": 1 }], a: { "c~d": 2 } };
    /** @type {(path: readonly (string | number)[]) => Gathered} */
    const at = (path) => ({ rule: "field-type", path, message: "m" });
    const problems = problemsOf(document, [at(["a", "c~d"]), at(["b", 0, "x/y"]), at(["b"])]);
    assert.deepEqual(problems, [
      { rule: "field-type", at: "/b", message: "m" },
      { rule: "field-type", at: "/b/0/x~1y", message: "m" },
      { rule: "field-type", at: "/a/c~0d", message: "m" },
    ]);
    assert.ok(Object.isFrozen(problems));
  });
});
