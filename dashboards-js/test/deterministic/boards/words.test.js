// Holds that src/boards/words.js is pure: the same figures give the same words, with others between, and the list of
// parts is left as it was.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { counted, joined, percentOf, spanWords } from "../../../src/boards/words.js";

const SECONDS = [0, 29, 30, 3569, 3570, 86_369, 86_370, 170_969, 170_970, 10_000_000];

// What all() gives, by hand.
const EXPECTED = [
  ...["under 1 min", "under 1 min", "1 min", "59 min", "1 h", "23 h 59 min", "1 day", "1 day 23 h", "2 days"],
  "115 days 18 h",
  ...[0, 0, 0, 0, 0, 1, 1, 2, 2, 100],
  ...["0 units", "0 entries", "1 unit", "1 entry", "2 units", "2 entries"],
];

/** What the functions of one figure give. */
const all = () => [
  ...SECONDS.map(spanWords),
  ...SECONDS.map((part) => percentOf(part, 10_000_000)),
  ...[0, 1, 2].flatMap((count) => [counted(count, "unit"), counted(count, "entry", "entries")]),
];

describe("src/boards/words.js", () => {
  it("gives the same words for the same figures, with others between", () => {
    assert.deepStrictEqual(all(), EXPECTED);
    assert.deepStrictEqual(all(), EXPECTED);
  });

  it("joins the same parts alike each time, and changes nothing in their list", () => {
    const parts = () => ["a", undefined, "", "b"];
    const given = parts();
    assert.equal(joined(given), "a · b");
    joined(["c"]);
    assert.equal(joined(given), "a · b");
    assert.deepStrictEqual(given, parts());
    assert.equal(joined(Object.freeze(parts())), "a · b");
  });
});
