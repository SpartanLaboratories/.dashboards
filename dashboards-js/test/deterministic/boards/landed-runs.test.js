// Holds that src/boards/landed-runs.js is pure: its function gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import { describe, it } from "node:test";
import { landedRunsOf } from "../../../src/boards/landed-runs.js";
import { assertSteady, frozen, keysOf } from "./support.js";

/** @import { RunGroup } from "../../../src/boards/landed-runs.js" */

const PLACE = Object.freeze({ prefix: "", repo: "o/r", boardOf: () => undefined });
const SETTING = Object.freeze({ verdicts: Object.freeze({}), unrecorded: "with no record here" });
const lookOf = () => /** @type {const} */ ({ name: "passed", word: "passed", tone: "good", hasVerdict: true });
const GROUPS = /** @type {readonly RunGroup[]} */ (
  frozen([
    {
      key: "none",
      heading: "Some runs",
      entries: [{ number: 1, label: "#1", run: { visits: [], untimed: 0, asBuilt: [], qa: [] }, lookOf }],
    },
  ])
);
// Two of them, so that a list sorted in place would have to write to a frozen one.
const MISSING = Object.freeze([Object.freeze({ number: 7 }), Object.freeze({ number: 9 })]);

describe("src/boards/landed-runs.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    /** @param {"shares" | "hours"} scale */
    const side = (scale) => [
      `record/${scale}/group/none`,
      `record/${scale}/group/none/title`,
      `record/${scale}/group/none/count`,
      `record/${scale}/#1`,
      `record/${scale}/#1/rows`,
      `record/${scale}/#1/rows/count`,
      `record/${scale}/#1/landed`,
      `record/${scale}/#1/landed/day`,
      `record/${scale}/#1/timeline`,
      `record/${scale}/#1/timeline/none`,
      `record/${scale}/#1/as-built`,
      `record/${scale}/#1/as-built/none`,
      `record/${scale}/#1/reviews`,
      `record/${scale}/#1/reviews/none`,
    ];
    assertSteady({
      landedRunsOf: {
        call: () => landedRunsOf({ groups: [], missing: MISSING }, SETTING, PLACE),
        expected: [
          {
            kind: "Group",
            key: "record/missing",
            place: { kind: "wrap" },
            children: [
              { kind: "Text", key: "record/missing/words", text: "2 landed runs with no record here:" },
              {
                kind: "Chip",
                key: "record/missing/#7",
                action: { kind: "openLink", href: "https://github.com/o/r/issues/7" },
                text: "#7",
              },
              {
                kind: "Chip",
                key: "record/missing/#9",
                action: { kind: "openLink", href: "https://github.com/o/r/issues/9" },
                text: "#9",
              },
            ],
          },
        ],
        other: () => landedRunsOf({ groups: [], missing: [] }, SETTING, PLACE),
      },
      "landedRunsOf, its keys": {
        call: () => keysOf(landedRunsOf({ groups: GROUPS, missing: [] }, SETTING, PLACE)),
        expected: [
          "record/lede",
          "record/scale",
          ...side("shares"),
          ...side("hours"),
          "record/note",
          "record/legend",
          "record/legend/no-times",
          "record/legend/no-times/words",
          "record/legend/switch",
          "record/legend/switch/words",
          "record/legend/grouped",
          "record/legend/grouped/words",
        ],
        other: () => keysOf(landedRunsOf({ groups: GROUPS, missing: MISSING }, SETTING, PLACE)),
      },
    });
  });
});
