// Holds that src/boards/clock.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import { describe, it } from "node:test";
import { clockOf, clockRuns, landedAt } from "../../../src/boards/clock.js";
import { assertSteady, frozen, keysOf } from "./support.js";

/** @import { ClockGroup } from "../../../src/boards/clock.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
const SETTING = Object.freeze({ lede: "the lede", none: "Nothing to put on the clock.", opensOnMost: false });
// 2027-01-02, and noon of it: 20,820 days and 43,200 seconds.
const LANDED = Object.freeze({ written: "2027-01-02", day: 20_820 });
const NOON = 20_820 * 86_400 + 43_200;
const ITEM = frozen({ number: 1, title: "One", label: "#1", landed: LANDED, isOpen: false });
const GROUPS = /** @type {readonly ClockGroup[]} */ (frozen([{ key: "own", heading: "Own", items: [ITEM] }]));
// Two groups, so that a list sorted in place would have to write to a frozen one.
const EMPTY = /** @type {readonly ClockGroup[]} */ (
  frozen([
    { key: "own", items: [] },
    { key: "other", items: [] },
  ])
);

describe("src/boards/clock.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      landedAt: { call: () => landedAt({ landed: LANDED }), expected: NOON, other: () => landedAt({}) },
      clockRuns: {
        call: () => clockRuns(GROUPS),
        expected: {
          runs: [{ item: ITEM, group: GROUPS[0], visits: [], from: NOON, to: NOON }],
          unplaced: 0,
          peak: { count: 0, at: 0 },
        },
        other: () => clockRuns(EMPTY),
      },
      clockOf: {
        call: () => clockOf(EMPTY, PLACE, SETTING),
        expected: {
          kind: "Group",
          key: "clock",
          children: [{ kind: "Text", key: "clock/none", text: "Nothing to put on the clock." }],
        },
        other: () => clockOf(GROUPS, PLACE, SETTING),
      },
      "clockOf, its keys": {
        call: () => keysOf(clockOf(GROUPS, PLACE, SETTING)),
        expected: [
          "clock",
          "clock/lede",
          "clock/windows",
          ...["all", "days14"].flatMap((window) => [
            `clock/${window}`,
            `clock/${window}/own`,
            `clock/${window}/#1`,
            `clock/${window}/#1/on-the-clock`,
            `clock/${window}/#1/on-the-clock/none`,
          ]),
          "clock/legend",
          "clock/legend/no-times",
          "clock/legend/no-times/words",
        ],
        other: () => keysOf(clockOf(EMPTY, PLACE, SETTING)),
      },
    });
  });
});
