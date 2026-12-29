// Holds src/boards/plan-board/wip.js: the parts of an issue board's Panel, the facts of a run, the Cards of a tracking
// board in their order and what each says, and the captions that explain what the Panel drew.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { wipPanel } from "../../../../src/boards/plan-board/wip.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

const AT = "2026-10-01T10:00:00Z";

/** @param {object} [wip] @param {object} [fields] */
const panel = (wip = {}, fields = {}) => wipPanel(boardOf({ wip, ...fields }));

/** @param {ReturnType<typeof panel>} drawn  the keys of its parts, its captions and Legends apart */
const parts = (drawn) => keys(drawn).filter((key) => !key.startsWith("wip/legend/") && !key.startsWith("wip/note/"));

/** @param {ReturnType<typeof panel>} drawn @param {string} key */
function steps(drawn, key) {
  const bar = at(key, drawn);
  assert.ok(bar.kind === "StepBar");
  return bar.steps.map(({ text, status = "todo" }) => `${text}: ${status}`);
}

/**
 * A tracking board's Panel, its units a and b.
 * @param {object} [wip]
 * @param {object} [a]  the first unit's fields
 * @param {object} [b]  the second's
 */
const tracking = (wip = {}, a = {}, b = {}) =>
  panel(
    { step: "implementation", ...wip },
    {
      kind: "tracking",
      rows: [
        { id: "a", name: "The `one`", unit: { n: 1, issue: 5, slug: "one", ...a } },
        { id: "b", name: "The two", unit: { n: 2, issue: 6, slug: "two", ...b } },
      ],
    },
  );

describe("src/boards/plan-board/wip.js", () => {
  it("draws the parts of an issue board's Panel", () => {
    const working = panel({ step: "plan", since: AT, updated: AT, detail: "At work", steps: ["plan", "landed"] });
    assert.deepEqual(parts(working), ["wip/head", "wip/strip", "wip/steps"]);
    assert.equal(wordsOf(at("wip/head", working)), `● Work in progress step Plan updated ${AT}`);
    assert.equal(at("wip/head/state", working).marks?.[0]?.kind, "FullPulse");
    assert.equal(wordsOf(at("wip/head", panel({}, { asBuilt: { into: "feat/x" } }))), "● Work in progress");
    assert.deepEqual(steps(working, "wip/strip"), ["Plan: current", "Landed: todo"]);

    const waiting = panel({ step: "halted", resume: "plan", waitingOn: "a `word`" });
    assert.deepEqual(parts(waiting), ["wip/head", "wip/wait", "wip/strip", "wip/steps"]);
    assert.equal(wordsOf(at("wip/wait", waiting)), "Waiting on you: a word");
    assert.equal(at("wip/head/state", waiting).marks?.[0]?.kind, "Ring");

    const landed = panel({ step: "landed", steps: ["qa", "landed"] }, { asBuilt: { into: "feat/x", pr: 7 } });
    assert.deepEqual(parts(landed), ["wip/head", "wip/strip", "wip/steps"]);
    assert.equal(wordsOf(at("wip/head", landed)), "✓ Landed into feat/x");
    assert.equal(at("wip/head/state", landed).marks, undefined);
    assert.deepEqual(steps(landed, "wip/strip"), ["Quality Review: done", "Landed: done"]);

    const cancelled = panel({ step: "cancelled", detail: "Given up", since: AT });
    assert.deepEqual(parts(cancelled), ["wip/head", "wip/detail"]);
    assert.equal(wordsOf(at("wip/head", cancelled)), `✕ Cancelled since ${AT}`);
    assert.equal(wordsOf(at("wip/detail", cancelled)), "Given up");

    const unstarted = panel({ steps: ["plan", "landed"] }, { status: "planned", parent: { issue: 7 } });
    assert.deepEqual(parts(unstarted), ["wip/head", "wip/strip", "wip/not-started"]);
    assert.deepEqual(steps(unstarted, "wip/strip"), ["Plan: todo", "Landed: todo"]);
    assert.equal(
      wordsOf(at("wip/not-started", unstarted)),
      "Its board was laid from #7 's documents; its run starts when it is sized.",
    );
    assert.equal(
      wordsOf(at("wip/not-started", panel({}, { status: "planned" }))),
      "Its board was laid from its tracking issue's documents; its run starts when it is sized.",
    );
  });

  it("names a fix step bare in the StepBar and Closed on a closed board", () => {
    const remediation = { pass: 2, route: "re-plan-then-remediation" };
    const fixing = panel({ step: "remediation", steps: ["qa", "remediation"], remediation });
    assert.deepEqual(steps(fixing, "wip/strip"), ["Quality Review: done", "Resolution: current"]);
    assert.equal(wordsOf(at("wip/head/step", fixing)), "step Resolution of Quality Review 2");
    const closed = panel({ step: "landed", steps: ["plan", "landed"] }, { kind: "tracking", closed: {} });
    assert.deepEqual(steps(closed, "wip/phase/strip"), ["Plan: done", "Closed: done"]);
    assert.equal(wordsOf(at("wip/phase/head", closed)), "✓ Closed");
    assert.deepEqual(steps(panel({ step: "odd", steps: ["plan"] }), "wip/strip"), ["Plan: todo"]);
  });

  it("draws the facts of a run", () => {
    const questions = [{ question: "one", state: "returned" }, { question: "two" }];
    const qa = [{ pass: 1, verdict: "approved" }];
    const blockers = { waitsOn: [{ issue: 5, build: "blocking" }], blocks: [{ issue: 6 }] };
    const drawn = panel({ step: "plan", questions, qa, qaMax: 3, blockers });
    assert.deepEqual(lines(at("wip/facts", drawn)), [
      "research 1 of 2 returned · open: two",
      "Quality Reviews ✓ Quality Review 1 · approved findings not recorded of at most 3",
      "depends on #5 ⊘ blocking ⌂ repo",
      "blocks · enables #6 ⊘ blocks",
    ]);
    assert.deepEqual(keys(at("wip/facts", drawn)), [
      "wip/facts/research",
      "wip/facts/reviews",
      "wip/facts/depends",
      "wip/facts/holds",
    ]);
    /** @param {object} wip @param {object} [fields] */
    const facts = (wip, fields) => lines(at("wip/facts", panel(wip, fields)));
    const planning = { phase: "planning", drafted: 3 };
    assert.deepEqual(facts({ step: "research", research: planning }), ["research planning · 3 questions drafted"]);
    assert.deepEqual(facts({ step: "research", research: { phase: "planning" } }), ["research planning"]);
    assert.deepEqual(facts({ step: "plan", questions: [{ question: "one", state: "complete" }] }), [
      "research 1 of 1 returned",
    ]);
    assert.deepEqual(facts({ step: "landed", questions, blockers: { blocks: [{ issue: 6 }] } }, { status: "built" }), [
      "blocks · enables #6 → enables",
    ]);
    const under = [{ pass: 1, verdict: "running" }];
    assert.deepEqual(facts({ step: "plan", qa: under }), ["Quality Reviews … Quality Review 1 · in progress"]);
    assert.deepEqual(facts({ step: "plan", qa: under }, { status: "built" }), [
      "Quality Reviews – Quality Review 1 · no verdict recorded",
    ]);
    assert.ok(!parts(panel({ step: "plan", qaMax: 3 })).includes("wip/facts"));
    assert.ok(keys(drawn).includes("wip/legend/dependencies"));
    assert.ok(lines(at("wip/legend/dependencies", drawn)).some((entry) => entry.startsWith("⊘ blocks,")));
  });

  it("draws a tracking board's Cards in their order", () => {
    const live = { step: "halted", resume: "plan", detail: "Stopped" };
    const drawn = tracking({ current: ["a.asBuilt", "b.asBuilt"] }, { live: { step: "plan", updated: AT } }, { live });
    assert.deepEqual(parts(drawn), ["wip/phase", "wip/unit/a", "wip/unit/b", "wip/waiting"]);
    const phase = at("wip/phase", drawn);
    assert.equal("text" in phase && phase.text, "#1 · the tracking issue's own phase");
    assert.equal(phase.tone, undefined);
    assert.deepEqual(keys(phase), [
      "wip/phase/head",
      "wip/phase/strip",
      "wip/phase/chain",
      "wip/phase/units",
      "wip/phase/steps",
    ]);
    assert.equal(wordsOf(at("wip/phase/chain", drawn)), "The chain · 0 of 2 units landed");
    assert.deepEqual(steps(drawn, "wip/phase/units"), ["The one: current", "The two: current"]);
    const card = at("wip/unit/a", drawn);
    assert.deepEqual([card.tone, card.subject, card.action], ["accent", "o/r#5", undefined]);
    assert.equal("text" in card && card.text, "In progress · unit 1");
    assert.deepEqual(keys(card), [
      "wip/unit/a/name",
      "wip/unit/a/run",
      "wip/unit/a/strip",
      "wip/unit/a/facts",
      "wip/unit/a/steps",
    ]);
    const halted = at("wip/unit/b", drawn);
    assert.equal(halted.tone, "warning");
    assert.equal(wordsOf(at("wip/unit/b/wait", drawn)), "What it waits on is under “Waiting on you”.");
    assert.ok(!keys(halted).includes("wip/unit/b/detail"));
    assert.equal(wordsOf(at("wip/waiting/unit/b/text", drawn)), "Stopped");
  });

  it("names a unit by what it has, and draws no Card of a Row that is none", () => {
    const rows = [{ id: "a", unit: { slug: "one" } }, { id: "b", unit: {} }, { id: "c" }];
    const current = ["a.asBuilt", "c.asBuilt"];
    const drawn = panel({ step: "implementation", current }, { kind: "tracking", rows });
    assert.deepEqual(steps(drawn, "wip/phase/units"), ["one: current", "b: todo"]);
    assert.deepEqual(parts(drawn), ["wip/phase", "wip/unit/a"]);
    const card = at("wip/unit/a", drawn);
    assert.equal("text" in card && card.text, "In progress");
    const cancelled = panel({ step: "cancelled" }, { kind: "tracking", rows });
    assert.equal(at("wip/phase", cancelled).tone, "critical");
    assert.deepEqual(
      keys(cancelled).filter((key) => key.startsWith("wip/note/")),
      ["wip/note/units"],
    );
  });

  it("draws the facts of a unit while it has not landed", () => {
    const live = { step: "qa", updated: AT, branch: "feat/u", qaMax: 3 };
    const drawn = tracking({ current: ["a.asBuilt"] }, { live });
    assert.deepEqual(lines(at("wip/unit/a/facts", drawn)), [
      `updated ${AT}`,
      "Quality Reviews … Quality Review 1 · in progress of at most 3",
      "branch feat/u",
    ]);
    const landed = [{ id: "a", unit: { n: 1, live }, asBuilt: { state: "landed" } }];
    const card = panel({ step: "implementation", current: ["a.asBuilt"] }, { kind: "tracking", rows: landed });
    assert.deepEqual(keys(at("wip/unit/a/facts", card)), ["wip/unit/a/facts/updated", "wip/unit/a/facts/reviews"]);
  });

  it("says how far the chain is", () => {
    const rows = [
      { id: "a", unit: { n: 1 }, asBuilt: { state: "landed" } },
      { id: "b", unit: { n: 2 }, asBuilt: { state: "complete" } },
      { id: "c", unit: { n: 3 }, asBuilt: { state: "dropped" } },
      { id: "d", unit: { n: 4 }, asBuilt: { state: "deferred" } },
      { id: "e", unit: { n: 5 }, verdict: { kind: "leave", summary: "Later" } },
      { id: "f", unit: { n: 6 } },
    ];
    const drawn = panel({ step: "implementation", next: "f" }, { kind: "tracking", rows });
    assert.equal(
      wordsOf(at("wip/phase/chain", drawn)),
      "The chain · 1 of 3 units landed · 1 complete, not merged · 1 dropped · 1 deferred · 1 left for later",
    );
    assert.deepEqual(steps(drawn, "wip/phase/units"), ["a: done", "b · ☑ complete: current", "f · UP NEXT: todo"]);
    const empty = panel({ step: "architecture" }, { kind: "tracking" });
    assert.equal(wordsOf(at("wip/phase/chain", empty)), "The chain · no units yet");
    assert.deepEqual(parts(empty), ["wip/phase"]);
  });

  it("draws the Card up next where no mirror is drawn", () => {
    const drawn = tracking({ next: "b" }, {}, { blockedBy: [5] });
    assert.deepEqual(parts(drawn), ["wip/phase", "wip/next"]);
    const card = at("wip/next", drawn);
    assert.equal("text" in card && card.text, "Up next · unit 2");
    assert.equal(card.subject, "o/r#6");
    assert.equal(card.marks?.[0]?.kind, "Ring");
    assert.deepEqual(lines(card), [
      "#6 two",
      "UP NEXT ⊘ blocked by #5",
      "Not started: it starts once its blockers have landed.",
    ]);
    assert.deepEqual(lines(at("wip/next", tracking({ next: "b" })))[2], "Not started.");
    // A blocker that was dropped is not one the unit waits for.
    const gone = [
      { id: "a", unit: { n: 1, issue: 5, slug: "one" }, asBuilt: { state: "dropped" } },
      { id: "b", unit: { n: 2, issue: 6, slug: "two", blockedBy: [5] } },
    ];
    const freed = panel({ step: "implementation", next: "b" }, { kind: "tracking", rows: gone });
    assert.deepEqual(lines(at("wip/next", freed)), ["#6 two", "UP NEXT", "Not started."]);
    assert.deepEqual(parts(tracking({ next: "b", current: ["a.asBuilt"] })), ["wip/phase", "wip/unit/a", "wip/next"]);
    const mirrored = tracking({ next: "b", current: ["a.asBuilt"] }, { live: { step: "plan" } });
    assert.deepEqual(parts(mirrored), ["wip/phase", "wip/unit/a"]);
  });

  it("draws what waits, the tracking issue's first", () => {
    const asked = [
      { text: "Which?", options: ["This", "That"], step: "plan" },
      { text: "Past?", answer: "Yes", step: "plan" },
    ];
    const live = { step: "halted", resume: "remediation", remediation: { pass: 2, route: "remediation" } };
    const drawn = tracking(
      { step: "halted", resume: "plan", waitingOn: "a word", asked, current: ["a.asBuilt"] },
      { live },
    );
    const waiting = at("wip/waiting", drawn);
    assert.equal(waiting.tone, "warning");
    assert.equal("text" in waiting && waiting.text, "⏸ Waiting on you");
    assert.deepEqual(keys(waiting), ["wip/waiting/phase", "wip/waiting/unit/a"]);
    assert.deepEqual(lines(at("wip/waiting/phase", drawn)), [
      "#1 the tracking issue",
      "a word",
      "Which?",
      "the options: in its step Panel",
      "resumes at Plan",
    ]);
    assert.deepEqual(lines(at("wip/waiting/unit/a", drawn)), [
      "#5 one",
      "(not stated)",
      "its run resumes at Correction",
    ]);
    assert.equal(wordsOf(at("wip/waiting/phase/question/1", drawn)), "Which?");
    const bare = tracking({ step: "halted", current: ["a.asBuilt"] }, { live: { step: "halted" } });
    assert.deepEqual(lines(at("wip/waiting/phase", bare)), ["#1 the tracking issue", "(not stated)"]);
    assert.deepEqual(lines(at("wip/waiting/unit/a", bare)), ["#5 one", "(not stated)"]);
    assert.equal(at("wip/phase", drawn).tone, "warning");
    assert.equal(at("wip/unit/a/run/state", drawn).marks?.[0]?.kind, "Ring");
  });

  it("draws no wait on a board that has landed", () => {
    const wip = { step: "halted", resume: "qa", waitingOn: "x" };
    const issue = panel(wip, { status: "built" });
    assert.deepEqual(parts(issue), ["wip/head", "wip/strip", "wip/steps"]);
    assert.equal(wordsOf(at("wip/head", issue)), "✓ Landed");
    const units = panel(wip, { status: "built", kind: "tracking", rows: [{ id: "a", unit: { n: 1 } }] });
    assert.deepEqual(parts(units), ["wip/phase"]);
    assert.ok(!keys(at("wip/phase", units)).includes("wip/phase/wait"));
  });

  it("says that an escalated run waits", () => {
    const words = "Escalated: the run waits while the issue's scope is re-decided.";
    const drawn = tracking(
      { step: "escalated", resume: "plan", current: ["a.asBuilt"] },
      { live: { step: "escalated" } },
    );
    assert.equal(wordsOf(at("wip/phase/wait", drawn)), words);
    assert.equal(wordsOf(at("wip/unit/a/wait", drawn)), words);
    assert.equal(at("wip/phase", drawn).tone, "serious");
    assert.ok(!parts(drawn).includes("wip/waiting"));
  });

  it("says an unmirrored unit and a cancelled run", () => {
    const drawn = tracking(
      { current: ["a.asBuilt", "b.asBuilt"] },
      {},
      { live: { step: "cancelled", detail: "Given up" } },
    );
    assert.deepEqual(lines(at("wip/unit/a", drawn)), [
      "#5 one",
      "Its run is not mirrored here: its board is not in this tree yet.",
    ]);
    assert.equal(at("wip/unit/a", drawn).tone, undefined);
    assert.deepEqual(keys(at("wip/unit/b", drawn)), ["wip/unit/b/name", "wip/unit/b/run", "wip/unit/b/detail"]);
    assert.equal(at("wip/unit/b", drawn).tone, "critical");
    assert.equal(wordsOf(at("wip/unit/b/detail", drawn)), "Given up");
  });

  it("says what the StepBars' looks mean", () => {
    /** @param {ReturnType<typeof panel>} drawn */
    const notes = (drawn) => keys(drawn).filter((key) => key.startsWith("wip/note/"));
    assert.deepEqual(notes(panel({ step: "cancelled" })), []);
    assert.deepEqual(notes(panel({ step: "branch" })), ["wip/note/steps"]);
    assert.deepEqual(notes(tracking()), ["wip/note/steps", "wip/note/units"]);
    const stages = [{ id: "S1", state: "current", steps: [{ id: "one" }] }];
    const nested = panel({ step: "implementation", stages });
    assert.deepEqual(notes(nested), ["wip/note/steps", "wip/note/substages"]);
    assert.equal(
      wordsOf(at("wip/note/substages", nested)),
      "✓ done, ▶ at work, … to come; no glyph in a stage not started.",
    );
  });

  it("explains what it drew, and gives no key twice", () => {
    const drawn = tracking({ current: ["a.asBuilt"], next: "b" }, { live: { step: "plan", detail: "At work" } });
    assert.deepEqual(
      keys(drawn).filter((key) => key.startsWith("wip/legend/")),
      ["wip/legend/run", "wip/legend/runs", "wip/legend/marks"],
    );
    const all = elementsOf(drawn).map(({ key }) => key);
    assert.deepEqual(
      all.filter((key, index) => all.indexOf(key) !== index),
      [],
    );
  });
});
