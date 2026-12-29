// Holds that src/boards/run-entries.js is pure: each of its functions gives what it should for the same arguments,
// frozen at every depth, with a call for others between.
import { describe, it } from "node:test";
import { dayKey } from "../../../src/boards/flow.js";
import { dayEntry, landedLine, runParts } from "../../../src/boards/run-entries.js";
import { assertSteady, frozen } from "./support.js";

/** @import { FlowDay } from "../../../src/boards/flow.js" */
/** @import { RunItem } from "../../../src/boards/run-entries.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
const lookOf = () => /** @type {const} */ ({ name: "passed", word: "passed", tone: "good", hasVerdict: true });
// 2027-01-02 is day 20,820.
const DAY = Object.freeze({ written: "2027-01-02", day: 20_820 });
const RUN = frozen({ visits: [], untimed: 0, rows: 2, asBuilt: [], qa: [] });
const ITEM = /** @type {RunItem} */ (Object.freeze({ run: RUN, landed: DAY, isLanded: true, isOpen: false, lookOf }));
const OTHER = /** @type {RunItem} */ (Object.freeze({ isLanded: false, isOpen: true, lookOf }));
const ONE = Object.freeze({ number: 1, title: "One", filed: DAY, isLanded: false, isClosed: false });
const TWO = Object.freeze({ number: 2, title: "Two", filed: DAY, isLanded: false, isClosed: false });
// Two issues filed, so that a list sorted in place would have to write to a frozen one.
const FLOW_DAY = /** @type {FlowDay} */ (
  frozen({ day: 20_820, filed: [ONE, TWO], landed: [], filedTotal: 2, landedTotal: 0 })
);
const SETTING = Object.freeze({ about: "about", dayKey, kicker: "one day" });
const LANDED = {
  kind: "Group",
  key: "k/landed",
  place: { kind: "wrap" },
  children: [
    { kind: "Text", key: "k/landed/words", text: "landed" },
    { kind: "Text", key: "k/landed/at", text: "2027-01-02" },
    { kind: "Text", key: "k/landed/rows", text: "2 Rows" },
  ],
};

describe("src/boards/run-entries.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      landedLine: {
        call: () => landedLine("k/landed", ITEM),
        expected: LANDED,
        other: () => landedLine("k/landed", OTHER),
      },
      runParts: {
        call: () => runParts("k", ITEM),
        expected: [LANDED, { kind: "Text", key: "k/no-times", text: "no step times recorded" }],
        other: () => runParts("k", OTHER),
      },
      dayEntry: {
        call: () => dayEntry(FLOW_DAY, SETTING, PLACE),
        expected: {
          subject: "day:2027-01-02",
          text: "2 Jan 2027",
          children: [
            { kind: "Text", key: "about/2027-01-02/kicker", text: "one day", role: "caption" },
            {
              kind: "Text",
              key: "about/2027-01-02/counts",
              text: "2 filed; open on this board at the day's end: 2 of 2 filed by then.",
            },
            { kind: "Text", key: "about/2027-01-02/filed", text: "Filed that day" },
            {
              kind: "Group",
              key: "about/2027-01-02/filed/#1",
              place: { kind: "wrap" },
              children: [
                {
                  kind: "Chip",
                  key: "about/2027-01-02/filed/#1/number",
                  action: { kind: "openLink", href: "https://github.com/o/r/issues/1" },
                  text: "#1",
                },
                { kind: "Text", key: "about/2027-01-02/filed/#1/title", text: "One" },
              ],
            },
            {
              kind: "Group",
              key: "about/2027-01-02/filed/#2",
              place: { kind: "wrap" },
              children: [
                {
                  kind: "Chip",
                  key: "about/2027-01-02/filed/#2/number",
                  action: { kind: "openLink", href: "https://github.com/o/r/issues/2" },
                  text: "#2",
                },
                { kind: "Text", key: "about/2027-01-02/filed/#2/title", text: "Two" },
              ],
            },
          ],
        },
        other: () => dayEntry({ ...FLOW_DAY, filed: [], landed: [ONE], landedTotal: 1 }, SETTING, PLACE),
      },
    });
  });
});
