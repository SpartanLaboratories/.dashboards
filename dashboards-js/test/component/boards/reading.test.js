// Holds src/boards/reading.js: what each reader takes, what it reads as left out, and what it gathers, where and in
// which order; and how a document is read by the schema it names.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAX_LEVELS,
  blocksReader,
  byIssue,
  checkOnce,
  countFrom,
  countsOf,
  listOf,
  namedOf,
  numberedOf,
  objectOf,
  onceBy,
  onceOf,
  otherThan,
  pairsOf,
  present,
  problemsOf,
  readDocument,
  readFirst,
  readFlag,
  readMoment,
  readName,
  readRepository,
  readStamp,
  readText,
  waitsOnReader,
  withOneOf,
} from "../../../src/boards/reading.js";
import { success } from "../../../src/kinds/outcome.js";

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

/**
 * The problems a reading refuses its value with, each as "rule at 'place': message".
 * @param {import("../../../src/kinds/types.js").Outcome<unknown>} outcome
 * @returns {readonly string[]}
 */
function refusals(outcome) {
  assert.ok(!outcome.success);
  return outcome.problems.map((problem) => {
    assert.ok("rule" in problem);
    return `${problem.rule} at '${problem.at}': ${problem.message}`;
  });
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

  it("reads a repository, a name, a stamp and a moment", () => {
    assert.deepEqual(reading(readRepository, "o/r"), { read: "o/r", faults: [] });
    assert.deepEqual(reading(readName, "a"), { read: "a", faults: [] });
    const written = "2026-10-22T01:30:00+02:00";
    // 1792625400 is that instant in whole seconds from 1970.
    assert.deepEqual(reading(readStamp, written), { read: 1792625400, faults: [] });
    const { read, faults } = reading(readMoment, written);
    // 20748 is the number of 22 Oct 2026, the day the string is written with.
    assert.deepEqual(read, { written, stamp: "2026-10-21T23:30:00Z", seconds: 1792625400, day: 20748 });
    assert.deepEqual(faults, []);
    assert.ok(Object.isFrozen(read));
  });

  it("refuses a repository, a name and a stamp of another form", () => {
    assert.deepEqual(reading(readRepository, "o").faults, ["field-form at "]);
    assert.deepEqual(reading(readName, "a b").faults, ["field-form at "]);
    assert.deepEqual(reading(readName, "a#").faults, ["field-form at "]);
    assert.deepEqual(reading(readStamp, "2026-10-22").faults, ["field-form at "]);
  });

  it("requires one of some fields", () => {
    const reader = withOneOf(objectOf({ a: readText, b: readText }), ["a", "b"]);
    /** @type {Gathered[]} */
    const found = [];
    reader({ c: "x" }, ["k"], found);
    assert.deepEqual(found, [{ rule: "field-required", path: ["k"], message: 'must hold the field "a" or "b"' }]);
    assert.deepEqual(reading(reader, { b: "x" }), { read: { b: "x" }, faults: [] });
  });

  it("takes an entry once by what onceBy reads", () => {
    const reader = onceBy(objectOf({ a: readText }), ({ a }) => (a === undefined ? undefined : [a, "a"]));
    assert.deepEqual(reading(reader, [{ a: "x" }, { a: "y" }, null, { a: "x" }]).faults, ["entry-once at 3.a"]);
  });

  it("reads numbered entries in the order of their numbers", () => {
    const { read, faults } = reading(numberedOf(readText), { 10: "b", 9007199254740991: "c", 2: "a" });
    assert.deepEqual(read, [[2, "a"], [10, "b"], [9007199254740991, "c"]]);
    assert.deepEqual(faults, []);
    assert.ok(Object.isFrozen(read) && read?.every(Object.isFrozen));
  });

  it("refuses a name that is no issue number", () => {
    for (const name of ["07", "0", "x", "9007199254740993"]) {
      /** @type {Gathered[]} */
      const found = [];
      assert.deepEqual(numberedOf(readText)({ [name]: 5 }, ["boards"], found), []);
      assert.deepEqual(found, [
        {
          rule: "field-form",
          path: ["boards", name],
          message: `must be under an issue's number, a whole number of 1 or more. Received type string ("${name}")`,
        },
      ]);
    }
  });

  it("leaves out an entry read as nothing, and takes no list", () => {
    assert.deepEqual(reading(numberedOf(readText), { 7: null }), { read: [], faults: [] });
    assert.deepEqual(reading(numberedOf(readText), { 7: 5 }), { read: [], faults: ["field-type at 7"] });
    assert.deepEqual(reading(numberedOf(readText), []), { read: undefined, faults: ["field-type at "] });
  });

  it("reads the first document, and takes nothing else", () => {
    /** @type {unknown[]} */
    const seen = [];
    /** @param {unknown} document */
    const record = (document) => {
      seen.push(document);
      return success(`read ${document}`);
    };
    assert.deepEqual(readFirst(["a", "b"], record), { success: true, value: "read a" });
    assert.deepEqual(seen, ["a"]);
    for (const documents of [[], "x"]) {
      const given = /** @type {readonly unknown[]} */ (documents);
      const [refusal = "", ...others] = refusals(readFirst(given, record));
      assert.ok(refusal.startsWith("data-document at '': must be a list that holds the board's data. Received "));
      assert.deepEqual(others, []);
    }
    assert.deepEqual(seen, ["a"]);
  });

  it("names one schema as before and two in turn", () => {
    /** @param {unknown} document @param {readonly string[]} schemas */
    const refused = (document, schemas) =>
      refusals(readDocument(document, schemas, () => readText))[0]?.split(" Received")[0];
    assert.equal(refused(5, ["a/1"]), "data-document at '': must be an object that names its schema, a/1.");
    assert.equal(
      refused(5, ["a/1", "a/2"]),
      "data-document at '': must be an object that names its schema, a/1 or a/2.",
    );
    assert.equal(refused({ schema: "x/1" }, ["a/1"]), "data-document at '/schema': must be \"a/1\".");
    assert.equal(refused({ schema: "x/1" }, ["a/1", "a/2"]), "data-document at '/schema': must be \"a/1\" or \"a/2\".");
  });

  it("refuses an object with no schema given", () => {
    for (const document of [{}, { schema: "  " }]) {
      const [refusal = ""] = refusals(readDocument(document, ["a/1"], () => readText));
      assert.ok(refusal.startsWith("data-document at '': "));
    }
  });

  it("gathers what a reader found in the document's order", () => {
    const document = { schema: "a/1", first: 1, second: 2 };
    const outcome = readDocument(document, ["a/1"], () => (_, path, found) => {
      found.push({ rule: "field-type", path: [...path, "second"], message: "m" });
      found.push({ rule: "field-form", path: [...path, "first"], message: "m" });
      return "read";
    });
    assert.deepEqual(refusals(outcome), ["field-form at '/first': m", "field-type at '/second': m"]);
  });

  it("says where an entry stands once", () => {
    /** @param {string} [where] */
    const said = (where) => {
      /** @type {Gathered[]} */
      const found = [];
      checkOnce(["a", "a"], (entry) => entry, (_, index) => [index], found, ...(where === undefined ? [] : [where]));
      return found.map(({ message }) => message);
    };
    assert.deepEqual(said("on the board"), ['must stand once on the board. type string ("a") stands before it']);
    assert.deepEqual(said(), ['must stand once in its list. type string ("a") stands before it']);
  });

  it("holds a tree to 32 levels", () => {
    assert.equal(MAX_LEVELS, 32);
  });

  it("leaves out the board's own repository", () => {
    assert.deepEqual(reading(otherThan("o/r"), "o/r"), { read: undefined, faults: [] });
    assert.deepEqual(reading(otherThan("o/r"), "o/lib"), { read: "o/lib", faults: [] });
    assert.deepEqual(reading(otherThan("o/r"), "x"), { read: undefined, faults: ["field-form at "] });
  });

  it("identifies an entry by its issue", () => {
    const identity = byIssue("o/r");
    assert.deepEqual(identity({ issue: 5 }), ["#5", "issue"]);
    assert.deepEqual(identity({ issue: 5, repo: "o/lib" }), ["o/lib#5", "issue"]);
    assert.equal(identity({}), undefined);
  });

  it("reads what waits on what and what is held up, each issue once and the own repository left out", () => {
    for (const reader of [waitsOnReader("o/r"), blocksReader("o/r")]) {
      assert.deepEqual(reading(reader, [{ repo: "o/lib" }]).faults, ["field-required at 0"]);
      assert.deepEqual(reading(reader, [{ issue: 5 }, { issue: 5, repo: "o/r" }]), {
        read: [{ issue: 5 }, { issue: 5 }],
        faults: ["entry-once at 1.issue"],
      });
    }
    assert.deepEqual(reading(waitsOnReader("o/r"), [{ issue: 5, locality: null, build: "clear" }]).read, [
      { issue: 5, locality: null, build: "clear" },
    ]);
    assert.deepEqual(reading(blocksReader("o/r"), [{ issue: 5, hold: "enables" }]).read, [
      { issue: 5, hold: "enables" },
    ]);
  });

  it("reads names as pairs in the order of their code units, and nothing under what is no name", () => {
    assert.deepEqual(reading(namedOf(readText), { b: "1", a: "2", B: "3" }), {
      read: [["B", "3"], ["a", "2"], ["b", "1"]],
      faults: [],
    });
    assert.deepEqual(reading(namedOf(readText), { "a b": 1 }), { read: [], faults: ["field-form at a b"] });
    assert.deepEqual(reading(namedOf(readText), []), { read: undefined, faults: ["field-type at "] });
    assert.deepEqual(reading(namedOf(readText), { a: 1 }), { read: [], faults: ["field-type at a"] });
  });

  it("reads an object's entries as pairs in the order of their names, and refuses no name", () => {
    const { read, faults } = reading(pairsOf(countFrom(0)), { b: 1, "a/c": 2, "#": 3, "a b": 4, " ": 5 });
    assert.deepEqual(read, [["#", 3], ["a b", 4], ["a/c", 2], ["b", 1]]);
    assert.deepEqual(faults, []);
    assert.ok(Object.isFrozen(read) && read?.every(Object.isFrozen));
    assert.deepEqual(reading(pairsOf(countFrom(0)), [1]), { read: undefined, faults: ["field-type at "] });
    assert.deepEqual(reading(pairsOf(countFrom(0)), "a"), { read: undefined, faults: ["field-type at "] });
    /** @type {Gathered[]} */
    const found = [];
    pairsOf(readText)([1], [], found);
    assert.deepEqual(found, [
      { rule: "field-type", path: [], message: "must be an object. Received an instance of Array" },
    ]);
    assert.deepEqual(reading(pairsOf(countFrom(0)), { "a b": "1", "c/d": -1, e: null, "": "x", "\t": [] }), {
      read: [],
      faults: ["field-type at a b", "field-form at c/d"],
    });
    assert.deepEqual(reading(pairsOf(readText), {}), { read: [], faults: [] });
    for (const absent of [undefined, null, "", "  "]) {
      assert.deepEqual(reading(pairsOf(readText), absent), { read: undefined, faults: [] });
    }
  });

  it("reads plain values that each stand once", () => {
    const { read, faults } = reading(onceOf(readName), ["a", "b"]);
    assert.deepEqual(read, ["a", "b"]);
    assert.deepEqual(faults, []);
    assert.ok(Object.isFrozen(read));
    assert.deepEqual(reading(onceOf(readName), ["a", 5, "a"]).faults, ["field-type at 1", "entry-once at 2"]);
    assert.deepEqual(reading(onceOf(readName), 5), { read: undefined, faults: ["field-type at "] });
  });
});
