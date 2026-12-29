// Holds that src/boards/flow.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LARGE_FRAME, SMALL_FRAME, dayKey, flowModel, flowOf, labelledDays } from "../../../src/boards/flow.js";
import { assertSteady, frozen, keysOf } from "./support.js";

/** @import { FlowItem, FlowSetting } from "../../../src/boards/flow.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
// 2027-01-02 is day 20,820.
const DAY = Object.freeze({ written: "2027-01-02", day: 20_820 });
const ITEMS = /** @type {readonly FlowItem[]} */ (
  frozen([{ number: 1, filed: DAY, landed: DAY, isLanded: true, isClosed: false }])
);
// Two of them, so that a list sorted in place would have to write to a frozen one.
const UNFILED = /** @type {readonly FlowItem[]} */ (
  frozen([
    { number: 2, isLanded: false, isClosed: false },
    { number: 4, isLanded: false, isClosed: false },
  ])
);
/** @type {FlowSetting} */
const SETTING = Object.freeze({
  key: "flow",
  about: "about",
  dayKey,
  frame: SMALL_FRAME,
  lede: () => "the lede",
  none: "Nothing to draw.",
  kicker: "one day",
  words: Object.freeze({ one: "unit", opened: "the units", closed: "dropped" }),
  until: (end) => `to day ${end}`,
});

describe("src/boards/flow.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    const flow = flowModel(ITEMS);
    assertSteady({
      flowModel: {
        call: () => flowModel(ITEMS, 20_822),
        expected: {
          days: [{ day: 20_820, filed: [ITEMS[0]], landed: [ITEMS[0]], filedTotal: 1, landedTotal: 1 }],
          end: 20_822,
          unfiled: 0,
          undated: 0,
          early: 0,
          closed: 0,
        },
        other: () => flowModel(UNFILED, 20_822),
      },
      dayKey: { call: () => dayKey(20_820), expected: "day:2027-01-02", other: () => dayKey(20_821) },
      labelledDays: {
        call: () => labelledDays(20_820, 3, (index) => 32 + 100 * index, 522),
        expected: [0, 1, 2],
        other: () => labelledDays(20_820, 1, (index) => 32 + 100 * index, 522),
      },
      flowOf: {
        call: () => flowOf(flowModel(UNFILED), SETTING, PLACE),
        expected: {
          kind: "Group",
          key: "flow",
          children: [
            {
              kind: "Text",
              key: "flow/none",
              text: "Nothing to draw. 2 units with no recorded filing date, not drawn.",
            },
          ],
        },
        other: () => flowOf(flow, SETTING, PLACE),
      },
      "flowOf, its keys": {
        call: () => keysOf(flowOf(flow, SETTING, PLACE)),
        expected: [
          "flow",
          "flow/lede",
          "flow/drawing",
          "flow/grid/0",
          "flow/grid/1",
          "flow/grid/0/count",
          "flow/grid/1/count",
          "flow/axis/2027-01-02",
          "flow/axis/2027-01-02/name",
          "flow/filed",
          "flow/landed",
          "flow/end/filed",
          "flow/end/landed",
          "flow/point/2027-01-02/filed",
          "flow/point/2027-01-02/landed",
          "flow/legend",
          ...["opened", "landed", "band", "point"].flatMap((name) => [
            `flow/legend/${name}`,
            `flow/legend/${name}/sample`,
            `flow/legend/${name}/words`,
          ]),
          "flow/until",
          "flow/days",
          "flow/days/2027-01-02",
          "flow/days/2027-01-02/filed",
          "flow/days/2027-01-02/filed/#1",
          "flow/days/2027-01-02/landed",
          "flow/days/2027-01-02/landed/#1",
          "flow/days/2027-01-02/open",
          "flow/days/2027-01-02/open/count",
        ],
        other: () => keysOf(flowOf(flowModel(UNFILED), SETTING, PLACE)),
      },
    });
  });

  it("gives frames that are frozen", () => {
    assert.ok(Object.isFrozen(LARGE_FRAME) && Object.isFrozen(SMALL_FRAME));
    assert.ok(Object.isFrozen(flowModel(ITEMS)) && Object.isFrozen(flowModel(ITEMS).days));
  });
});
