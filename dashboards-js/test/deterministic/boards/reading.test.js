// Holds that src/boards/reading.js is pure but for the list its readers gather into: a reader gives equal values and
// gathers equal faults for the same document, with another between; the document, the known names and the faults
// gathered are left as they were; and the same names stand in the same order whatever order they came in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  blocksReader,
  byIssue,
  checkOnce,
  countFrom,
  countsOf,
  holds,
  isObject,
  knownFirst,
  listOf,
  namedOf,
  numberedOf,
  objectOf,
  onceOf,
  otherThan,
  pairsOf,
  present,
  problemsOf,
  readDocument,
  readFirst,
  readFlag,
  readText,
  waitsOnReader,
  wrongType,
} from "../../../src/boards/reading.js";
import { assertSteady, reversed } from "./support.js";

/** @typedef {import("../../../src/boards/reading.js").Gathered} Gathered */

const read = objectOf(
  {
    name: readText,
    open: readFlag,
    counts: countsOf(["b", "a"]),
    entries: listOf(objectOf({ number: countFrom(1) }, ["number"])),
  },
  ["name"],
);

/** @returns {Record<string, unknown>} */
const document = () => ({
  entries: [{ number: 1 }, { number: 0 }, {}, null, { number: "1" }],
  counts: { z: 1, a: 2, c: 3, b: 4, d: -1 },
  open: "yes",
});

/** @param {unknown} given */
function reading(given) {
  /** @type {Gathered[]} */
  const found = [];
  return { value: read(given, [], found), found };
}

/** @param {unknown} value @returns {unknown} */
function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

describe("src/boards/reading.js", () => {
  it("reads the same document alike each time, with another between, and changes nothing in it", () => {
    const given = document();
    const first = reading(given);
    reading({ name: 5, counts: { q: 1 } });
    assert.deepStrictEqual(reading(given), first);
    assert.deepStrictEqual(given, document());
    assert.deepStrictEqual(reading(frozen(document())), first);
    assert.deepStrictEqual(first.value, {
      entries: [{ number: 1 }, {}, {}, {}],
      counts: [["b", 4], ["a", 2], ["c", 3], ["z", 1]],
    });
    assert.deepStrictEqual(
      first.found.map(({ rule, path }) => `${rule} at ${path.join("/")}`),
      [
        "field-required at ",
        "field-form at entries/1/number",
        "field-required at entries/2",
        "field-type at entries/4/number",
        "field-form at counts/d",
        "field-type at open",
      ],
    );
  });

  it("orders names alike whatever order they came in, and changes nothing in the known ones", () => {
    const known = ["b", "a"];
    const names = ["z", "a", "c", "b", "B"];
    const sorted = ["b", "a", "B", "c", "z"];
    assert.deepStrictEqual(names.toSorted(knownFirst(known)), sorted);
    assert.deepStrictEqual(names.toReversed().toSorted(knownFirst(known)), sorted);
    assert.deepStrictEqual(known, ["b", "a"]);
    const readCounts = countsOf(known);
    const counts = [["b", 1], ["a", 1], ["z", 1]];
    assert.deepStrictEqual(readCounts({ z: 1, a: 1, b: 1 }, [], []), counts);
    assert.deepStrictEqual(readCounts({ b: 1, z: 1, a: 1 }, [], []), counts);
  });

  it("finds the same entries twice in a list each time, and changes nothing in it", () => {
    const entries = () => ["a", "b", "a"];
    const given = entries();
    const faults = () => {
      /** @type {Gathered[]} */
      const found = [];
      checkOnce(given, (entry) => entry, (_, index) => [index], found);
      return found;
    };
    const first = faults();
    assert.deepStrictEqual(first.map(({ rule, path }) => [rule, path]), [["entry-once", [2]]]);
    assert.deepStrictEqual(faults(), first);
    assert.deepStrictEqual(given, entries());
  });

  it("gives equal problems for the same faults in any order, and changes nothing in their list", () => {
    const { found } = reading(document());
    const before = structuredClone(found);
    const first = problemsOf(document(), found);
    assert.deepStrictEqual(found, before);
    assert.deepStrictEqual(first.map(({ rule, at }) => `${rule} at ${at}`), [
      "field-required at ",
      "field-form at /entries/1/number",
      "field-required at /entries/2",
      "field-type at /entries/4/number",
      "field-form at /counts/d",
      "field-type at /open",
    ]);
    problemsOf({}, []);
    assert.deepStrictEqual(problemsOf(document(), found), first);
    assert.deepStrictEqual(
      problemsOf(document(), found.toReversed()).map(({ at }) => at),
      first.map(({ at }) => at),
    );
  });

  it("tells the same of a value each time", () => {
    const values = [undefined, null, "", " ", "x", 0, false, [], {}, { name: null }, { name: 1 }];
    const told = () =>
      values.map((value) => [present(value), isObject(value), isObject(value) && holds(value, "name")]);
    const [no, yes] = [false, true];
    const expected = [
      [no, no, no],
      [no, no, no],
      [no, no, no],
      [no, no, no],
      [yes, no, no],
      [yes, no, no],
      [yes, no, no],
      [yes, no, no],
      [yes, yes, no],
      [yes, yes, no],
      [yes, yes, yes],
    ];
    assert.deepStrictEqual(told(), expected);
    assert.deepStrictEqual(told(), expected);
  });

  it("reads entries under issue numbers alike each time and in any order, and changes nothing in them", () => {
    const readNumbered = numberedOf(readText);
    // 9007199254740991 is Number.MAX_SAFE_INTEGER, the greatest issue number that is read.
    const given = () => ({ 10: "b", 2: "a", x: "c", 9007199254740991: "d" });
    /** @param {unknown} value */
    const gives = (value) => {
      /** @type {Gathered[]} */
      const found = [];
      return { read: readNumbered(value, ["at"], found), faults: found.map(({ rule, path }) => [rule, path]) };
    };
    const value = given();
    const first = gives(value);
    assert.deepStrictEqual(first, {
      read: [[2, "a"], [10, "b"], [9007199254740991, "d"]],
      faults: [["field-form", ["at", "x"]]],
    });
    gives({ 7: "e" });
    assert.deepStrictEqual(gives(value), first);
    assert.deepStrictEqual(gives(frozen(Object.fromEntries(Object.entries(given()).toReversed()))), first);
    assert.deepStrictEqual(value, given());
  });

  it("reads a list's first document and a document of a schema alike each time, and changes nothing in them", () => {
    /** @param {unknown} one */
    const readOne = (one) => readDocument(one, ["a/1", "a/2"], () => read);
    const good = () => ({ schema: "a/2", name: "x", open: true });
    const bad = () => ({ schema: "a/1", open: "yes", counts: 5 });
    const documents = [good(), bad()];
    const first = readFirst(documents, readOne);
    assert.deepStrictEqual(first, { success: true, value: { name: "x", open: true } });
    const faulty = readFirst([bad()], readOne);
    assert.deepStrictEqual(faulty.success ? [] : faulty.problems.map(({ at, rule }) => `${rule} at ${at}`), [
      "field-required at ",
      "field-type at /open",
      "field-type at /counts",
    ]);
    assert.deepStrictEqual(readFirst(documents, readOne), first);
    assert.deepStrictEqual(readOne(frozen(bad())), faulty);
    assert.deepStrictEqual(documents, [good(), bad()]);
  });

  it("reads issues, names and plain values alike each time, with another between, and changes nothing in them", () => {
    /** @type {readonly (readonly [import("../../../src/boards/reading.js").Reader<unknown>, unknown, unknown])[]} */
    const cases = [
      [otherThan("o/r"), "o/lib", "o/lib"],
      [waitsOnReader("o/r"), [{ issue: 2, repo: "o/r" }, { issue: 2 }], [{ issue: 2 }, { issue: 2 }]],
      [blocksReader("o/r"), [{ issue: 3, hold: "blocks" }], [{ issue: 3, hold: "blocks" }]],
      [namedOf(readText), { b: "1", a: "2" }, [["a", "2"], ["b", "1"]]],
      [onceOf(readText), ["a", "b", "a"], ["a", "b", "a"]],
    ];
    for (const [reader, value, expected] of cases) {
      const given = frozen(structuredClone(value));
      const told = () => {
        /** @type {Gathered[]} */
        const found = [];
        return { value: reader(given, [], found), found };
      };
      const first = told();
      cases.forEach(([other, between]) => other(between, [], []));
      assert.deepStrictEqual(first.value, expected);
      assert.deepStrictEqual(told(), first);
      assert.deepStrictEqual(given, value);
    }
    const identity = byIssue("o/r");
    const entry = Object.freeze({ issue: 5, repo: "o/lib" });
    assert.deepStrictEqual(identity(entry), ["o/lib#5", "issue"]);
    assert.deepStrictEqual(identity({ issue: 6 }), ["#6", "issue"]);
    assert.deepStrictEqual(identity(entry), ["o/lib#5", "issue"]);
  });

  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    const given = { b: 1, "a/c": 2, "#": 3, "a b": "x", " ": 5 };
    const kept = frozen(structuredClone(given));
    /** @param {import("../../../src/boards/reading.js").Reader<unknown>} reader @param {unknown} value */
    const told = (reader, value) => {
      /** @type {Gathered[]} */
      const found = [];
      return { value: reader(value, ["at"], found), found };
    };
    const fault = (/** @type {unknown} */ value) => {
      /** @type {Gathered[]} */
      const found = [];
      return { value: wrongType("a list", value, ["at"], found), found };
    };
    const expected = {
      value: [["#", 3], ["a/c", 2], ["b", 1]],
      found: [{ rule: "field-type", path: ["at", "a b"], message: 'must be a number. Received type string ("x")' }],
    };
    assertSteady({
      pairsOf: {
        call: () => told(pairsOf(countFrom(0)), kept),
        expected,
        other: () => told(pairsOf(countFrom(0)), { z: 1 }),
      },
      wrongType: {
        call: () => fault(5),
        expected: {
          value: undefined,
          found: [{ rule: "field-type", path: ["at"], message: "must be a list. Received type number (5)" }],
        },
        other: () => fault("a"),
      },
    });
    assert.deepStrictEqual(told(pairsOf(countFrom(0)), reversed(given)), expected);
    assert.deepStrictEqual(kept, given);
  });
});
