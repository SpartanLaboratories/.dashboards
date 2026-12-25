// Holds src/boards/words.js: counts with their nouns, joined parts, spans of time and shares.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { counted, joined, percentOf, spanWords } from "../../../src/boards/words.js";

describe("src/boards/words.js", () => {
  it("writes a count with its noun, one, many and a plural of its own", () => {
    assert.equal(counted(1, "unit"), "1 unit");
    assert.equal(counted(0, "unit"), "0 units");
    assert.equal(counted(2, "entry", "entries"), "2 entries");
  });

  it("joins the parts that say something", () => {
    assert.equal(joined(["a", undefined, "", "b"]), "a · b");
    assert.equal(joined([undefined, ""]), "");
  });

  it("writes a span of time to the minute, and from a day on to the hour", () => {
    /** @type {readonly (readonly [number, string])[]} */
    const spans = [
      [0, "under 1 min"],
      [29, "under 1 min"],
      [30, "1 min"],
      [59, "1 min"],
      [60, "1 min"],
      [3599, "1 h"],
      [3600, "1 h"],
      [3660, "1 h 1 min"],
      [86399, "1 day"],
      [86400, "1 day"],
      [90000, "1 day 1 h"],
      [172800, "2 days"],
      // 1 day, 23 h and 40 min: the hours round to 24, a day more.
      [171600, "2 days"],
    ];
    for (const [seconds, words] of spans) {
      assert.equal(spanWords(seconds), words, String(seconds));
    }
  });

  it("rounds a share half up, and gives 0 of nothing", () => {
    assert.equal(percentOf(1, 8), 13);
    assert.equal(percentOf(1, 200), 1);
    assert.equal(percentOf(1, 201), 0);
    assert.equal(percentOf(3, 3), 100);
    assert.equal(percentOf(0, 0), 0);
  });
});
