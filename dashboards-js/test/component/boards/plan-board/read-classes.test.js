// Holds src/boards/plan-board/read-classes.js: each field of the test classes of a board and of a unit read into the
// model, or refused at its place; the older code of a test set as a number and as a text; and a module of any name.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readTests } from "../../../../src/boards/plan-board/read-classes.js";
import { assertLeftOutAlike, assertRefused, faultsOf, modelOf, placed, planData } from "./models.js";

/** @typedef {import("../../../../src/boards/reading.js").Gathered} Gathered */

const STAMP = "2027-01-01T10:00:00Z";
// 2027-01-01 is the 20,819th day after 1970-01-01, and 1798797600 is 10:00 of it in seconds from 1970.
const TEN = { written: STAMP, stamp: STAMP, seconds: 1798797600, day: 20819 };

/** A class with every field the board reads. */
const CLASS = {
  class: "o.r.ATest",
  module: "core",
  path: "core/src/testing/component/o/r/ATest.kt",
  stage: "S1",
  testSet: "component",
  testLevel: "2",
  tests: 4,
  rows: ["a", "b"],
  result: { state: "passed", passed: 3, failed: 0, skipped: 1, pass: 2, at: STAMP, note: "n" },
};
/** The test classes with every field the board reads, and those it reads past, each 5. */
const TESTS = {
  base: 5,
  updated: 5,
  added: [CLASS],
  amended: [{ class: "BTest" }],
  relevant: [{ class: "CTest", tests: 0 }],
  other: { byModule: { core: { component: 3, gating: { classes: 2, tests: 9 }, 2: { tests: 1 } }, app: {} } },
  rowNames: { b: "The B", a: "The A" },
};
const FIELDS = { tests: TESTS };

/** What the reader makes of TESTS, written out by hand. */
const READ = {
  added: [
    {
      name: "o.r.ATest",
      module: "core",
      path: "core/src/testing/component/o/r/ATest.kt",
      stage: "S1",
      testSet: "component",
      testLevel: "2",
      tests: 4,
      rows: ["a", "b"],
      result: { state: "passed", passed: 3, failed: 0, skipped: 1, pass: 2, at: TEN, note: "n" },
    },
  ],
  amended: [{ name: "BTest", rows: [] }],
  relevant: [{ name: "CTest", tests: 0, rows: [] }],
  other: [
    ["app", []],
    [
      "core",
      [
        ["2", { classes: 0, tests: 1 }],
        ["component", { classes: 3 }],
        ["gating", { classes: 2, tests: 9 }],
      ],
    ],
  ],
  rowNames: [
    ["a", "The A"],
    ["b", "The B"],
  ],
};
const BARE = { added: [], amended: [], relevant: [], rowNames: [] };

/** A value of another JSON type than its field's, at each field the reader reads. */
const OF_ANOTHER_TYPE = {
  tests: 5,
  "tests.added": {},
  "tests.added.0": 5,
  "tests.added.0.class": 5,
  "tests.added.0.module": 5,
  "tests.added.0.path": 5,
  "tests.added.0.stage": 5,
  "tests.added.0.testSet": 5,
  "tests.added.0.testLevel": true,
  "tests.added.0.tests": "4",
  "tests.added.0.rows": "a",
  "tests.added.0.rows.0": 5,
  "tests.added.0.result": 5,
  "tests.added.0.result.state": 5,
  "tests.added.0.result.passed": "3",
  "tests.added.0.result.failed": "0",
  "tests.added.0.result.skipped": "1",
  "tests.added.0.result.pass": "2",
  "tests.added.0.result.at": 5,
  "tests.added.0.result.note": 5,
  "tests.amended": {},
  "tests.amended.0": 5,
  "tests.amended.0.class": 5,
  "tests.relevant": {},
  "tests.relevant.0": 5,
  "tests.relevant.0.class": 5,
  "tests.relevant.0.tests": "0",
  "tests.other": 5,
  "tests.other.byModule": [],
  "tests.other.byModule.core": 5,
  "tests.other.byModule.core.component": "3",
  "tests.other.byModule.core.gating.classes": "2",
  "tests.other.byModule.core.gating.tests": "9",
  "tests.rowNames": [],
  "tests.rowNames.a": 5,
};
/** A count below 0, at each count the reader reads. */
const COUNTS = [
  "tests.added.0.testLevel",
  "tests.added.0.tests",
  "tests.added.0.result.passed",
  "tests.added.0.result.failed",
  "tests.added.0.result.skipped",
  "tests.added.0.result.pass",
  "tests.other.byModule.core.component",
  "tests.other.byModule.core.gating.classes",
  "tests.other.byModule.core.gating.tests",
];

/** @param {unknown} value */
function assertFrozen(value) {
  if (typeof value === "object" && value !== null) {
    assert.ok(Object.isFrozen(value), JSON.stringify(value));
    Object.values(value).forEach(assertFrozen);
  }
}

/** @param {object} tests @returns {import("../../../../src/boards/plan-board/types.js").Tests | undefined} */
const unitTests = (tests) => modelOf({ rows: [{ id: "a", unit: { tests } }] }).rows[0]?.unit?.tests;
/** @param {object} fields @returns {import("../../../../src/boards/plan-board/types.js").TestClass | undefined} */
const classOf = (fields) => modelOf({ tests: { added: [{ class: "T", ...fields }] } }).tests?.added[0];

describe("src/boards/plan-board/read-classes.js", () => {
  it(
    "reads each field of a test class and of the others counted, absent, empty, of another type, of another form " +
      "or unknown",
    () => {
      const before = JSON.stringify(FIELDS);
      const { tests } = modelOf(FIELDS);
      assert.deepEqual(tests, READ);
      assertFrozen(tests);
      assert.equal(JSON.stringify(FIELDS), before);
      assert.deepEqual(unitTests(TESTS), READ);

      // Absent: the block, each list, a class with no name, and the counts of the others.
      assert.equal(modelOf({}).tests, undefined);
      assert.equal(unitTests({})?.other, undefined);
      assert.deepEqual(modelOf({ tests: {} }).tests, BARE);
      assert.deepEqual(modelOf({ tests: { other: {} } }).tests, BARE);
      assert.deepEqual(modelOf({ tests: { other: { byModule: {} } } }).tests, { ...BARE, other: [] });
      assert.deepEqual(modelOf({ tests: { added: [{ module: "core", tests: 1 }, { class: "T" }] } }).tests?.added, [
        { name: "T", rows: [] },
      ]);
      assert.deepEqual(classOf({ result: {} }), { name: "T", rows: [], result: {} });
      assert.deepEqual(modelOf({ tests: { other: { byModule: { m: { s: {} } } } } }).tests?.other, [
        ["m", [["s", { classes: 0 }]]],
      ]);

      // Empty: null, an empty string and white space alone read as the field left out.
      assertLeftOutAlike(FIELDS, Object.keys(OF_ANOTHER_TYPE));
      assert.deepEqual(classOf({ rows: ["a", "", null, " ", "b"] })?.rows, ["a", "b"]);

      // Of another type, and of another form.
      assertRefused(FIELDS, "field-type", OF_ANOTHER_TYPE);
      assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, -1])));
      assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, 1.5])));
      assertRefused(FIELDS, "field-form", { "tests.added.0.result.pass": 0 });
      assert.deepEqual(faultsOf(planData({ tests: { rowNames: { "a b": "n", c: "n" } } })), [
        "field-form at '/tests/rowNames/a b'",
      ]);
      assert.deepEqual(faultsOf(planData({ rows: [{ id: "a", unit: { tests: { added: [{ tests: "1" }] } } }] })), [
        "field-type at '/rows/0/unit/tests/added/0/tests'",
      ]);

      // Unknown: a set, a code and a state no table knows are kept as they are written.
      const odd = classOf({ testSet: "odd", testLevel: "9z", rows: ["no-row"], result: { state: "odd" } });
      assert.deepEqual(odd, {
        name: "T",
        testSet: "odd",
        testLevel: "9z",
        rows: ["no-row"],
        result: { state: "odd" },
      });
      /** @type {Gathered[]} */
      const found = [];
      assert.deepEqual(readTests(TESTS, ["tests"], found), READ);
      assert.deepEqual(found, []);
    },
  );

  it("reads an older code as a number and as a text", () => {
    assert.equal(classOf({ testLevel: 2 })?.testLevel, "2");
    assert.equal(classOf({ testLevel: "4a" })?.testLevel, "4a");
    assert.equal(classOf({ testLevel: 0 })?.testLevel, "0");
    assert.equal(classOf({ testLevel: "2" })?.testLevel, "2");
    assert.equal(classOf({ testLevel: null })?.testLevel, undefined);
  });

  it("reads a module of any name", () => {
    const byModule = { "a b/c#d": { "my set": 1, "x/y": { classes: 2 } }, " ": { gating: 1 }, B: { "": 3 } };
    assert.deepEqual(modelOf({ tests: { other: { byModule } } }).tests?.other, [
      ["B", []],
      [
        "a b/c#d",
        [
          ["my set", { classes: 1 }],
          ["x/y", { classes: 2 }],
        ],
      ],
    ]);
    const odd = placed({ tests: { other: { byModule } } }, "tests.other.byModule.a b/c#d", 5);
    assert.deepEqual(faultsOf(planData(odd)), ["field-type at '/tests/other/byModule/a b~1c#d'"]);
  });
});
