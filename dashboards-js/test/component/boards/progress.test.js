// Holds src/boards/progress.js: where a tracking issue's units stand, those at work, the one up next, and what stands
// apart from their count.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextLine, progressOf, unitWords } from "../../../src/boards/progress.js";
import { at, keys, lines, wordsOf } from "./trees.js";

/** @typedef {import("../../../src/boards/types.js").Chain} Chain */

/** @type {import("../../../src/boards/parts.js").Place} */
const PLACE = { prefix: "", repo: "o/r", boardOf: () => undefined };
/** @type {Pick<Chain, "current" | "next">} */
const UNDER_WAY = { current: [{ issue: 2, step: "qa", blockedBy: [] }], next: { issue: 4, blockedBy: [] } };

/**
 * The progress of a chain of a few fields.
 * @param {Partial<Chain>} [fields]  its fields beside counts of 0 and flags of false, none when left out
 */
const progress = (fields = {}) => {
  /** @type {Chain} */
  const chain = {
    total: 0,
    landed: 0,
    dropped: 0,
    deferred: 0,
    left: 0,
    planned: false,
    done: false,
    closed: false,
    current: [],
    ...fields,
  };
  return progressOf("k", chain, PLACE);
};

describe("src/boards/progress.js", () => {
  it("says where a tracking issue's units stand", () => {
    /** @type {readonly (readonly [Partial<Chain>, string])[]} */
    const chains = [
      [{ planned: true, total: 3 }, "planned · 3 units"],
      [{ landed: 1, total: 3 }, "1 of 3 landed"],
      [{ done: true, landed: 3, total: 3 }, "landed · 3 of 3"],
      [{ done: true, closed: true, landed: 2, total: 2 }, "closed · 2 of 2"],
      [{ stopped: true, landed: 1, total: 3 }, "cancelled · 1 of 3 landed"],
      [{ planned: true, total: 0 }, "planned · no units yet"],
      [{ planned: true, total: 1 }, "planned · 1 unit"],
    ];
    for (const [fields, words] of chains) {
      assert.deepEqual(lines(progress(fields)), [words]);
    }
  });

  it("draws no unit at work and none up next where nothing is under way", () => {
    for (const fields of [{ done: true }, { planned: true }, { stopped: /** @type {const} */ (true) }]) {
      assert.deepEqual(keys(progress({ ...UNDER_WAY, ...fields })), ["k/total"]);
    }
  });

  it("names what stands apart from the count, where there is any", () => {
    assert.deepEqual(lines(progress({ total: 5, complete: 1, dropped: 1, deferred: 1, left: 1 })), [
      "0 of 5 landed",
      "1 complete, not merged · 1 dropped · 1 deferred · 1 left for later",
    ]);
    assert.deepEqual(keys(progress({ total: 5, complete: 0 })), ["k/total"]);
  });

  it("says what a unit at work does, in its own words where it has them", () => {
    assert.equal(unitWords({ step: "qa", blockedBy: [] }), "in progress (Quality Review)");
    assert.equal(unitWords({ step: "qa", words: "in progress (Plan)", blockedBy: [] }), "in progress (Plan)");
    const current = [{ issue: 2, words: "in progress (Plan)", blockedBy: [] }];
    assert.equal(wordsOf(at("k/current/#2", progress({ current }))), "#2 in progress (Plan)");
  });

  it("names the unit up next and what blocks it", () => {
    /** @param {readonly import("../../../src/boards/types.js").Named[]} blockedBy */
    const next = (blockedBy) => wordsOf(at("k/next", progress({ next: { issue: 4, blockedBy } })));
    assert.equal(next([]), "#4 up next");
    assert.equal(next([{ issue: 3 }]), "#4 up next blocked by #3");
    assert.equal(next([{ issue: 3 }, { issue: 2 }]), "#4 up next blocked by #3 #2");
  });

  it("writes the line of what is up next", () => {
    assert.deepEqual(lines(nextLine("k", [], PLACE)), ["UP NEXT"]);
    const blocked = nextLine("k", [{ issue: 3 }], PLACE);
    assert.deepEqual(lines(blocked), ["UP NEXT", "⊘ blocked by", "#3"]);
    assert.deepEqual(keys(blocked), ["k/tag", "k/blocked", "k/blocked/#3"]);
  });
});
