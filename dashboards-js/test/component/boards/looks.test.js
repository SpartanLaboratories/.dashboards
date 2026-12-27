// Holds src/boards/looks.js: the as-built states, a name of a table, and a state's Pill, its marks and its entries in a
// Legend.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  AS_BUILT,
  asBuiltParts,
  known,
  markEntries,
  marksOf,
  namesOf,
  pillOf,
  stateEntry,
  table,
} from "../../../src/boards/looks.js";
import { FullPulse } from "../../../src/elements/marks.js";
import { at, looks, wordsOf } from "./trees.js";

const DONE = table({
  done: { glyph: "✓", word: "done", tone: "good" },
  due: { glyph: "…", word: "due", tone: "neutral", planned: true },
});

describe("src/boards/looks.js", () => {
  it("shows each as-built state with its glyph, its word, its tone and what it means", () => {
    assert.deepEqual(looks(AS_BUILT), [
      "as-planned: ✓ as planned, good",
      "amended: + amended, warning",
      "deviated: ≠ deviated, serious",
      "dropped: ✕ dropped, critical",
      "landed: ✓ landed, good",
      "complete: ☑ complete, good",
      "partially-built: ◑ partially built, plain",
      "in-progress: ▶ in progress, accent",
      "deferred: → deferred, neutral, planned",
      "pending: … pending, neutral, planned",
    ]);
    assert.deepEqual(Object.values(AS_BUILT).map(({ meaning }) => meaning), [
      "built as the verdict says",
      "built as decided, plus changes added in implementation or review",
      "the decision itself changed; each difference listed",
      "not built, with the reason",
      "merged into the default branch",
      "implemented and the review approved; not merged yet",
      "a finished stage built part of it; a later stage builds the rest",
      "being worked on now: a stage, a Row a current stage builds, or a unit whose run is under way",
      "not built here; moved to the issue named",
      "not built yet",
    ]);
    assert.ok(Object.isFrozen(AS_BUILT) && Object.values(AS_BUILT).every(Object.isFrozen));
  });

  it("lists the as-built states in the table's order, those it does not know last, by name", () => {
    const parts = asBuiltParts([["zeta", 1], ["pending", 2], ["alpha", 3], ["amended", 0], ["as-planned", 4]]);
    assert.deepEqual(parts, [
      {
        state: "as-planned",
        count: 4,
        glyph: "✓",
        word: "as planned",
        tone: "good",
        meaning: "built as the verdict says",
      },
      {
        state: "pending",
        count: 2,
        glyph: "…",
        word: "pending",
        tone: "neutral",
        planned: true,
        meaning: "not built yet",
      },
      { state: "alpha", count: 3, glyph: "?", word: "alpha", tone: "neutral" },
      { state: "zeta", count: 1, glyph: "?", word: "zeta", tone: "neutral" },
    ]);
  });

  it("knows a name of a table and no other", () => {
    assert.equal(known(AS_BUILT, "amended"), "amended");
    for (const name of ["odd", undefined, "constructor"]) {
      assert.equal(known(AS_BUILT, name), undefined);
    }
    assert.deepEqual(namesOf(DONE), ["done", "due"]);
  });

  it("makes a Pill in a look, dashed for one that is planned", () => {
    assert.deepEqual(pillOf("k", DONE.done), { kind: "Pill", key: "k", tone: "good", text: "done", glyph: "✓" });
    assert.deepEqual(pillOf("k", DONE.due, "due soon", [FullPulse({ tone: "accent" })]), {
      kind: "Pill",
      key: "k",
      state: "planned",
      marks: [{ kind: "FullPulse", tone: "accent" }],
      text: "due soon",
      glyph: "…",
    });
  });

  it("marks what is at work, held and up next", () => {
    assert.deepEqual(marksOf("active"), [{ kind: "FullPulse", tone: "accent" }]);
    assert.deepEqual(marksOf("held"), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(marksOf("next"), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(marksOf(undefined), []);
  });

  it("writes a Legend's entry of a look: its glyph, its word and what it means, beside a Box of its tone", () => {
    const entries = [
      stateEntry("k", AS_BUILT.landed, undefined),
      stateEntry("k", AS_BUILT.landed, "merged"),
      stateEntry("k", AS_BUILT.landed, undefined, "x"),
    ];
    assert.deepEqual(entries.map(wordsOf), ["✓ landed", "✓ landed, merged", "✓ x"]);
    for (const entry of entries) {
      assert.deepEqual(at("k/sample", entry), { kind: "Box", key: "k/sample", tone: "good" });
    }
  });

  it("writes the entries of the marks drawn", () => {
    const WORDS = {
      active: "FullPulse, breathing: being worked on now",
      held: "Ring alone, still: being worked on, paused while the run waits on you",
      next: "UP NEXT still outer Ring: the next unit, not started",
    };
    /** @param {...string} drawn */
    const entries = (...drawn) => markEntries("k", new Set(drawn)).map((entry) => [entry.key, wordsOf(entry)]);
    assert.deepEqual(entries("active"), [["k/active", WORDS.active]]);
    assert.deepEqual(entries("held"), [["k/held", WORDS.held]]);
    assert.deepEqual(entries("next"), [["k/next", WORDS.next]]);
    assert.deepEqual(entries("next", "held", "active"), [
      ["k/active", WORDS.active],
      ["k/held", WORDS.held],
      ["k/next", WORDS.next],
    ]);
    assert.deepEqual(entries(), []);
  });
});
