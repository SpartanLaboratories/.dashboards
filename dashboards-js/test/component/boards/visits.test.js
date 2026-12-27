// Holds src/boards/visits.js: what identifies and names a visit to a step, the parts of a bar made of visits, and the
// Legend's entries for the kinds of work they are.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { kindEntries, visitIdentity, visitParts, visitWords } from "../../../src/boards/visits.js";
import { keys, wordsOf } from "./trees.js";

// 2027-01-01T23:30:00Z
const START = 1_798_846_200;
// 3900 seconds are 1 h 5 min.
const PLAN = { step: "plan", family: "planning", shade: 100, from: START, to: START + 3900 };

describe("src/boards/visits.js", () => {
  it("identifies a visit by its step and its start, and names it by its label, else its step", () => {
    assert.equal(visitIdentity(PLAN), "plan/2027-01-01T23:30:00Z");
    assert.equal(visitWords({ ...PLAN, label: "Planning, again" }), "Planning, again");
    assert.equal(visitWords(PLAN), "plan");
  });

  it("makes the parts of a bar, with a key's end and a length in words of its own where it is given them", () => {
    assert.deepEqual(visitParts([PLAN], "k"), [
      {
        key: "k/plan/2027-01-01T23:30:00Z",
        value: 3900,
        text: "plan (planning): 1 h 5 min",
        tone: "work-planning-b",
      },
    ]);
    const [part] = visitParts([PLAN], "k", { identity: () => "x", length: () => "≈ 5 min" });
    assert.equal(part?.key, "k/x");
    assert.equal(part?.text, "plan (planning): ≈ 5 min");
  });

  it("explains the kinds of work in their order, with a sample of each tone drawn", () => {
    const visits = [
      { ...PLAN, step: "build", family: "build", shade: 0 },
      { ...PLAN, shade: 0 },
      PLAN,
    ];
    const entries = kindEntries("k", visits, (kind) => `the work ${kind}`);
    assert.deepEqual(entries.map(keys), [
      ["k/kind-planning/a", "k/kind-planning/b", "k/kind-planning/words"],
      ["k/kind-build/a", "k/kind-build/words"],
    ]);
    assert.deepEqual(entries.map(wordsOf), ["the work planning", "the work build"]);
  });
});
