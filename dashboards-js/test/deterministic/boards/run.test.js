// Holds that src/boards/run.js is pure: each of its functions gives what it should for the same arguments, frozen at
// every depth, with a call for others between.
import { describe, it } from "node:test";
import {
  activeSeconds,
  activeWords,
  asBuiltBar,
  asBuiltShares,
  reviewSlots,
  slotsOf,
  timeByKind,
  timeOf,
  visitsOf,
} from "../../../src/boards/run.js";
import { assertSteady, frozen } from "./support.js";

/** @import { Review, Run } from "../../../src/boards/types.js" */

// 2027-01-01T23:30:00Z
const START = 1_798_846_200;
const PLAN = { step: "plan", family: "planning", shade: 0, from: START, to: START + 3900 };
const BUILD = { step: "check", family: "checking", shade: 0, from: START + 7200, to: START + 7260 };
const RUN = /** @type {Run} */ (
  frozen({
    visits: [BUILD, PLAN],
    untimed: 0,
    asBuilt: [["amended", 2]],
    qa: [
      { pass: 1, verdict: "changes-requested", findings: [["code", 2]], severity: [] },
      { pass: 2, verdict: "approved", findings: [], severity: [] },
    ],
  })
);
const OTHER = /** @type {Run} */ (frozen({ visits: [], untimed: 0, asBuilt: [], qa: [] }));

/** @param {Review} review */
const lookOf = ({ verdict }) =>
  verdict === "approved"
    ? /** @type {const} */ ({ name: "approved", word: "approved", tone: "good", hasVerdict: true })
    : /** @type {const} */ ({ name: "none", word: "no verdict recorded", tone: "neutral", hasVerdict: false });

describe("src/boards/run.js", () => {
  it("gives the same result for the same arguments, with other calls between, and leaves them as they were", () => {
    assertSteady({
      visitsOf: { call: () => visitsOf(RUN), expected: [PLAN, BUILD], other: () => visitsOf(OTHER) },
      activeSeconds: { call: () => activeSeconds(RUN), expected: 3960, other: () => activeSeconds(undefined) },
      timeByKind: {
        call: () => timeByKind(RUN),
        expected: [
          ["planning", 3900],
          ["checking", 60],
        ],
        other: () => timeByKind(OTHER),
      },
      timeOf: {
        call: () => timeOf({ written: "1970-01-02", day: 1 }, 7),
        expected: 86_407,
        other: () => timeOf(undefined, 7),
      },
      activeWords: {
        call: () => activeWords(RUN, true),
        expected: "1 h 6 min active so far",
        other: () => activeWords(RUN, false),
      },
      asBuiltShares: {
        call: () => asBuiltShares(RUN, "k"),
        expected: [{ key: "k/amended", value: 2, text: "2 amended", tone: "warning" }],
        other: () => asBuiltShares(OTHER, "k"),
      },
      asBuiltBar: {
        call: () => asBuiltBar(RUN, "k"),
        expected: [
          {
            kind: "ShareBar",
            key: "k/bar",
            parts: [{ key: "k/bar/amended", value: 2, text: "2 amended", tone: "warning" }],
          },
          { kind: "Text", key: "k/counts", text: "2 +" },
        ],
        other: () => asBuiltBar(OTHER, "k"),
      },
      slotsOf: {
        call: () => slotsOf(RUN.qa, lookOf, "k"),
        expected: [
          { key: "k/1", text: "Quality Review 1: no verdict recorded", tone: "neutral" },
          { key: "k/2", text: "Quality Review 2: approved", tone: "good" },
        ],
        other: () => slotsOf(RUN.qa.slice(1), lookOf, "k"),
      },
      reviewSlots: {
        call: () => reviewSlots(RUN, lookOf, "k", 3),
        expected: [
          {
            kind: "SlotBar",
            key: "k/bar",
            slots: [
              { key: "k/bar/1", text: "Quality Review 1: no verdict recorded" },
              { key: "k/bar/2", text: "Quality Review 2: approved", tone: "good" },
            ],
            max: 3,
          },
          { kind: "Text", key: "k/1", text: "Quality Review 1: no verdict recorded", role: "caption" },
          { kind: "Text", key: "k/2", text: "Quality Review 2: findings not recorded", role: "caption" },
        ],
        other: () => reviewSlots(OTHER, lookOf, "k", 3),
      },
    });
  });
});
