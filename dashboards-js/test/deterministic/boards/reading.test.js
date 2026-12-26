// Holds that src/boards/reading.js is pure but for the list its readers gather into: a reader gives equal values and
// gathers equal faults for the same document, with another between; the document, the known names and the faults
// gathered are left as they were; and the same names stand in the same order whatever order they came in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  checkOnce,
  countFrom,
  countsOf,
  holds,
  isObject,
  knownFirst,
  listOf,
  objectOf,
  present,
  problemsOf,
  readFlag,
  readText,
} from "../../../src/boards/reading.js";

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
});
