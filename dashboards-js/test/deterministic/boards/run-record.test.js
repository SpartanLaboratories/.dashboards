// Holds that src/boards/run-record.js is pure: each of its readers gives what it should for the same value, with a
// call for others between, gathers the same faults each time, and leaves a frozen value as it was.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readReviews, readRun } from "../../../src/boards/run-record.js";
import { assertSteady, frozen } from "./support.js";

/** @typedef {import("../../../src/boards/reading.js").Gathered} Gathered */

/**
 * What a reader gives for a value, with the rules and places it gathers.
 * @param {import("../../../src/boards/reading.js").Reader<unknown>} reader
 * @param {unknown} value
 * @returns {unknown}
 */
function reading(reader, value) {
  /** @type {Gathered[]} */
  const found = [];
  const read = reader(value, ["run"], found);
  return { read, faults: found.map(({ rule, path }) => `${rule} at ${path.join("/")}`) };
}

const RUN = frozen({
  visits: [{ step: "plan", from: "2027-01-01T00:00:00Z", to: "2027-01-01T01:00:00Z" }],
  untimed: 1,
  asBuilt: { amended: 1 },
  qa: [{ pass: 1, verdict: "approved" }],
  merged: "2027-01-02",
});
const OTHER = frozen({ visits: [{ step: "plan" }], rows: -1 });
const REVIEWS = frozen([{ pass: 1, findings: { code: 2 } }, { pass: 1 }]);

describe("src/boards/run-record.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      readRun: {
        call: () => reading(readRun, RUN),
        expected: {
          read: {
            visits: [{ step: "plan", from: 1_798_761_600, to: 1_798_765_200 }],
            untimed: 1,
            asBuilt: [["amended", 1]],
            qa: [{ pass: 1, verdict: "approved", findings: [], severity: [] }],
            merged: { written: "2027-01-02", day: 20_820 },
          },
          faults: [],
        },
        other: () => reading(readRun, OTHER),
      },
      readReviews: {
        call: () => reading(readReviews, REVIEWS),
        expected: {
          read: [
            { pass: 1, findings: [["code", 2]], severity: [] },
            { pass: 1, findings: [], severity: [] },
          ],
          faults: ["entry-once at run/1/pass"],
        },
        other: () => reading(readReviews, [{ pass: 2 }]),
      },
    });
    assert.deepEqual(reading(readRun, OTHER), {
      read: { visits: [{ step: "plan" }], untimed: 0, asBuilt: [], qa: [] },
      faults: ["field-required at run/visits/0", "field-required at run/visits/0", "field-form at run/rows"],
    });
  });

  it("gives a model that is frozen at every depth", () => {
    const { read } = /** @type {{ read: unknown }} */ (reading(readRun, RUN));
    /** @param {unknown} value @returns {boolean} */
    const isDeepFrozen = (value) =>
      typeof value !== "object" ||
      value === null ||
      (Object.isFrozen(value) && Object.values(value).every(isDeepFrozen));
    assert.ok(isDeepFrozen(read));
  });
});
