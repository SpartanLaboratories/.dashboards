// Holds src/boards/run-record.js: the record of a run read into its model, what each field reads as where it is left
// out or empty, the rule and the place of each value at fault, and what its own rules say of one.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readReviews, readRun } from "../../../src/boards/run-record.js";

/** @typedef {import("../../../src/boards/reading.js").Gathered} Gathered */

/**
 * What a reader gives for a value at the root, and what it gathers, each as "rule at place".
 * @template T
 * @param {import("../../../src/boards/reading.js").Reader<T>} reader
 * @param {unknown} value
 * @returns {{ readonly read: T | undefined; readonly faults: readonly string[] }}
 */
function reading(reader, value) {
  /** @type {Gathered[]} */
  const found = [];
  const read = reader(value, [], found);
  return { read, faults: found.map(({ rule, path }) => `${rule} at /${path.join("/")}`) };
}

/** @param {object} run  @returns what is said of each value at fault in the record of a run */
function messagesOf(run) {
  /** @type {Gathered[]} */
  const found = [];
  readRun(run, [], found);
  return found.map(({ message }) => message);
}

// 2027-01-01T00:00:00Z
const START = 1_798_761_600;
const VISIT = Object.freeze({ step: "plan", from: "2027-01-01T00:00:00Z", to: "2027-01-01T01:00:00Z" });
const READ_VISIT = { step: "plan", from: START, to: START + 3600 };
const EMPTY = { visits: [], untimed: 0, asBuilt: [], qa: [] };

/** @param {object} fields  of a visit, beside its step and its times */
const ofVisit = (fields) => reading(readRun, { visits: [{ ...VISIT, ...fields }] });
/** @param {object} fields  of a review, beside its number */
const ofReview = (fields) => reading(readRun, { qa: [{ pass: 1, ...fields }] });

describe("src/boards/run-record.js", () => {
  it("reads each field of a run's record absent, empty, of another type and of another form", () => {
    // The record itself.
    for (const none of [undefined, null, "", " "]) {
      assert.deepEqual(reading(readRun, none), { read: undefined, faults: [] });
    }
    for (const other of [[], "x", 5, true]) {
      assert.deepEqual(reading(readRun, other).faults, ["field-type at /"]);
    }
    assert.deepEqual(reading(readRun, {}), { read: EMPTY, faults: [] });
    // Its own fields: absent and empty, each reads as left out.
    assert.deepEqual(
      reading(readRun, { visits: null, untimed: "", rows: " ", asBuilt: null, qa: null, merged: null, more: 1 }),
      { read: EMPTY, faults: [] },
    );
    assert.deepEqual(reading(readRun, { visits: [], asBuilt: {}, qa: [] }), { read: EMPTY, faults: [] });
    // Of another type, by a table: the field, a value, and the place of its fault.
    for (const [field, value] of /** @type {const} */ ([
      ["visits", {}],
      ["untimed", "1"],
      ["rows", []],
      ["asBuilt", []],
      ["qa", {}],
      ["merged", 5],
    ])) {
      assert.deepEqual(reading(readRun, { [field]: value }), { read: EMPTY, faults: [`field-type at /${field}`] });
    }
    assert.deepEqual(reading(readRun, { visits: [5], qa: ["x"] }).faults, [
      "field-type at /visits/0",
      "field-type at /qa/0",
    ]);
    assert.deepEqual(reading(readRun, { asBuilt: { amended: "2" } }).faults, ["field-type at /asBuilt/amended"]);
    // Of another form.
    for (const [field, value] of /** @type {const} */ ([
      ["untimed", -1],
      ["rows", 1.5],
    ])) {
      assert.deepEqual(reading(readRun, { [field]: value }).faults, [`field-form at /${field}`]);
    }
    assert.deepEqual(reading(readRun, { asBuilt: { amended: -1 } }).faults, ["field-form at /asBuilt/amended"]);
    for (const name of ["a b", "a/b", "a#b"]) {
      assert.deepEqual(reading(readRun, { asBuilt: { [name]: 1 } }).faults, [`field-form at /asBuilt/${name}`]);
      assert.deepEqual(messagesOf({ asBuilt: { [name]: 1 } }), [
        `must be under a name without white space, '/' or '#'. Received type string ("${name}")`,
      ]);
    }
    // A moment that names no day is kept as it is written.
    assert.deepEqual(reading(readRun, { merged: "soon" }), {
      read: { ...EMPTY, merged: { written: "soon" } },
      faults: [],
    });

    // A visit: its step is required, and so are its times.
    assert.deepEqual(ofVisit({}), { read: { ...EMPTY, visits: [READ_VISIT] }, faults: [] });
    assert.deepEqual(ofVisit({ label: "", family: " ", shade: null }).read, { ...EMPTY, visits: [READ_VISIT] });
    for (const empty of [undefined, null, "", " "]) {
      assert.deepEqual(ofVisit({ step: empty }).faults, ["field-required at /visits/0"], `step ${empty}`);
    }
    for (const [field, value] of /** @type {const} */ ([
      ["step", 5],
      ["label", 5],
      ["family", []],
      ["shade", "0"],
      ["from", START],
      ["to", {}],
    ])) {
      assert.deepEqual(ofVisit({ [field]: value }).faults, [`field-type at /visits/0/${field}`]);
    }
    for (const [field, value] of /** @type {const} */ ([
      ["step", "a b"],
      ["step", "a/b"],
      ["shade", -1],
      ["from", "2027-01-01"],
      ["to", "x"],
    ])) {
      assert.deepEqual(ofVisit({ [field]: value }).faults, [`field-form at /visits/0/${field}`]);
    }
    assert.deepEqual(ofVisit({ label: "Plan", family: "planning", shade: 1 }).read?.visits, [
      { ...READ_VISIT, label: "Plan", family: "planning", shade: 1 },
    ]);

    // A review.
    const bare = { pass: 1, findings: [], severity: [] };
    assert.deepEqual(ofReview({}), { read: { ...EMPTY, qa: [bare] }, faults: [] });
    assert.deepEqual(
      ofReview({ verdict: "", route: null, inPlace: " ", findings: null, severity: {} }).read?.qa,
      [bare],
    );
    for (const [field, value] of /** @type {const} */ ([
      ["pass", "1"],
      ["verdict", 5],
      ["route", []],
      ["inPlace", {}],
      ["findings", []],
      ["severity", "x"],
    ])) {
      assert.deepEqual(ofReview({ [field]: value }).faults, [`field-type at /qa/0/${field}`]);
    }
    for (const pass of [0, 1.5, -1]) {
      assert.deepEqual(ofReview({ pass }).faults, ["field-form at /qa/0/pass"]);
    }
    assert.deepEqual(ofReview({ findings: { code: -1 }, severity: { minor: 1.5 } }).faults, [
      "field-form at /qa/0/findings/code",
      "field-form at /qa/0/severity/minor",
    ]);
    // Every field given: the names a table knows first, in its order, then the others.
    assert.deepEqual(
      reading(readRun, {
        visits: [VISIT],
        untimed: 2,
        rows: 3,
        asBuilt: { zeta: 1, amended: 2, "as-planned": 1 },
        qa: [
          {
            pass: 2,
            verdict: "approved",
            route: "fix",
            inPlace: "fixed",
            findings: { zebra: 1, code: 1, documentation: 0 },
            severity: { other: 1, minor: 2 },
          },
        ],
        merged: "2027-01-02",
      }),
      {
        read: {
          visits: [READ_VISIT],
          untimed: 2,
          rows: 3,
          asBuilt: [
            ["as-planned", 1],
            ["amended", 2],
            ["zeta", 1],
          ],
          qa: [
            {
              pass: 2,
              verdict: "approved",
              route: "fix",
              inPlace: "fixed",
              findings: [
                ["documentation", 0],
                ["code", 1],
                ["zebra", 1],
              ],
              severity: [
                ["minor", 2],
                ["other", 1],
              ],
            },
          ],
          merged: { written: "2027-01-02", day: 20_820 },
        },
        faults: [],
      },
    );
  });

  it("requires what a visit and a review are known by", () => {
    const { step: _step, ...noStep } = VISIT;
    const { from: _from, ...noFrom } = VISIT;
    const { to: _to, ...noTo } = VISIT;
    assert.deepEqual(reading(readRun, { visits: [noStep, noFrom, noTo, {}] }).faults, [
      "field-required at /visits/0",
      "field-required at /visits/1",
      "field-required at /visits/2",
      "field-required at /visits/3",
      "field-required at /visits/3",
      "field-required at /visits/3",
    ]);
    assert.deepEqual(reading(readRun, { qa: [{ verdict: "approved" }] }).faults, ["field-required at /qa/0"]);
    assert.deepEqual(reading(readReviews, [{ pass: 1 }, { verdict: "approved" }, { pass: null }]).faults, [
      "field-required at /1",
      "field-required at /2",
    ]);
  });

  it("takes a visit and a review once, and no visit that ends before it begins", () => {
    // A visit is known by its step and its start: another step at the same start, and the step later, are others.
    const later = { ...VISIT, from: "2027-01-01T02:00:00Z", to: "2027-01-01T03:00:00Z" };
    assert.deepEqual(reading(readRun, { visits: [VISIT, { ...VISIT, step: "build" }, later, { ...VISIT }] }).faults, [
      "entry-once at /visits/3/step",
    ]);
    assert.deepEqual(reading(readRun, { qa: [{ pass: 1 }, { pass: 2 }, { pass: 1, verdict: "approved" }] }).faults, [
      "entry-once at /qa/2/pass",
    ]);
    assert.deepEqual(reading(readReviews, [{ pass: 3 }, { pass: 3 }]).faults, ["entry-once at /1/pass"]);
    const backwards = { visits: [{ ...VISIT, to: "2026-12-31T23:59:59Z" }] };
    assert.deepEqual(reading(readRun, backwards).faults, ["field-form at /visits/0/to"]);
    assert.deepEqual(messagesOf(backwards), [
      'must be no earlier than its from. Received type string ("2026-12-31T23:59:59Z")',
    ]);
    // A visit of no length is one.
    assert.deepEqual(reading(readRun, { visits: [{ ...VISIT, to: VISIT.from }] }).faults, []);
  });
});
