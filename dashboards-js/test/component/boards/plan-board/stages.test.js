// Holds src/boards/plan-board/stages.js: each stage of a step as a Disclosure that names it whole, what stands in it,
// its substages, and the names, the briefs and the rounds of the plan's stages, with their words written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fixStageList, planStageList, stageList } from "../../../../src/boards/plan-board/stages.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { modelOf, scopeOf, unitScopeOf } from "./models.js";

const START = "2026-10-01T10:00:00Z";
const END = "2026-10-01T11:00:00Z";

/** @param {readonly object[]} stages @param {object} [fields] */
const scopeWith = (stages, fields = {}) => scopeOf({ wip: { step: "implementation", stages }, ...fields });

/** @param {readonly object[]} stages @param {boolean} [finished] @param {object} [fields] */
function drawn(stages, finished = false, fields = {}) {
  const scope = scopeWith(stages, fields);
  return stageList("k", scope.run.stages, scope, { finished });
}

const FOUR = [
  { id: "S1", name: "One", state: "done" },
  { id: "S2", name: "Two", state: "current" },
  { name: "Three", state: "todo" },
  { id: "S4", name: "Four" },
];

/** @param {import("../../../../src/elements/types.js").DisclosureElement} stage */
const shown = ({ key, marks, open, state, text, tone }) => [
  key,
  text,
  tone,
  state,
  open === true ? `open ${marks?.map(({ kind }) => kind).join()}` : marks,
];

describe("src/boards/plan-board/stages.js", () => {
  it("draws a stage as a Disclosure that names it whole", () => {
    assert.deepEqual(drawn(FOUR).map(shown), [
      ["k/stage/S1", "S1 · One · done", "strong-neutral", undefined, undefined],
      ["k/stage/S2", "S2 · Two · in progress", "accent", undefined, "open FullPulse"],
      ["k/stage-at/3", "Three · to come", undefined, "planned", undefined],
      ["k/stage/S4", "S4 · Four · to come", undefined, "planned", undefined],
    ]);
    const waiting = scopeOf({ wip: { step: "halted", resume: "implementation", stages: FOUR } });
    const [, second] = stageList("k", waiting.run.stages, waiting, {});
    assert.deepEqual(second?.marks, [{ kind: "Ring" }]);
  });

  it("closes every stage of a finished view", () => {
    assert.deepEqual(drawn(FOUR, true).map(shown), [
      ["k/stage/S1", "S1 · One · done", "strong-neutral", undefined, undefined],
      ["k/stage/S2", "S2 · Two · in progress when the step ended", undefined, "planned", undefined],
      ["k/stage-at/3", "Three · not started", undefined, "planned", undefined],
      ["k/stage/S4", "S4 · Four · not started", undefined, "planned", undefined],
    ]);
  });

  it("holds a stage's parts", () => {
    const rows = [
      { id: "a", name: "The `one`", asBuilt: { state: "amended", summary: "It stands" } },
      { id: "b", asBuilt: { state: "deviated" } },
    ];
    const stage = {
      id: "S1",
      state: "done",
      brief: "Build `it`",
      report: "All of it",
      ref: "plan.md#s1",
      rows: ["a", "b", "a"],
      started: START,
      finished: END,
      steps: [{ id: "one" }],
    };
    const [first] = drawn([stage], false, { rows });
    assert.deepEqual(keys(first), [
      "k/stage/S1/line",
      "k/stage/S1/brief",
      "k/stage/S1/report",
      "k/stage/S1/steps",
      "k/stage/S1/rows",
      "k/stage/S1/plan",
    ]);
    assert.deepEqual(lines(first), [
      `✓ done 2 Rows started ${START} finished ${END}`,
      "Build it",
      "At its end All of it",
      "Its substages ✓ 1-1 One",
      "Touched 2 Rows + amended The one It stands ≠ deviated b",
      "in the plan plan.md#s1",
    ]);
    const [late] = drawn([{ ...stage, late: true, rows: ["a"] }], false, { rows });
    assert.equal(late?.text, "S1 · done · time not recorded");
    assert.equal(wordsOf(at("k/stage/S1/line/finished", late)), "finished not recorded");
    assert.equal(wordsOf(at("k/stage/S1/rows", late)), "Touched 1 Row + amended The one It stands");
    assert.equal(at("k/stage/S1/rows/head/state", late).kind, "Pill");
  });

  it("says of a stage what its state allows", () => {
    /** @param {string} state @param {boolean} [finished] */
    const words = (state, finished) => {
      const stage = { id: "S1", state, report: "Half", rows: ["a"], started: START, finished: END };
      return lines(drawn([{ ...stage, steps: [{ id: "one" }] }], finished)[0]);
    };
    const inside = "Inside the stage ▶ 1-1 One";
    assert.deepEqual(words("current"), [`▶ in progress 1 Row started ${START}`, inside, "Touches 1 Row a"]);
    assert.deepEqual(words("todo"), [
      `… to come 1 Row started ${START}`,
      "Its substages 1-1 One",
      "Will touch 1 Row a",
    ]);
    assert.deepEqual(words("current", true).slice(1), ["Touched 1 Row a"]);
    assert.deepEqual(words("done", true).slice(1), ["At its end Half", "Its substages ✓ 1-1 One", "Touched 1 Row a"]);
  });

  it("says a stage's Rows' state once where they share it, whatever Row the board lacks", () => {
    const rows = [
      { id: "a", asBuilt: { state: "amended" } },
      { id: "b", asBuilt: { state: "deviated" } },
    ];
    /** @param {readonly string[]} ids */
    const touched = (ids) => {
      const [stage] = drawn([{ id: "S1", state: "done", rows: ids }], false, { rows });
      const group = at("k/stage/S1/rows", stage);
      return [keys(at("k/stage/S1/rows/head", group)).length, ...lines(group)];
    };
    assert.deepEqual(touched(["a", "zz"]), [2, "Touched 2 Rows + amended", "a", "zz"]);
    assert.deepEqual(touched(["a", "b"]), [1, "Touched 2 Rows", "+ amended a", "≠ deviated b"]);
  });

  it("draws a stage's substages by where they stand", () => {
    const steps = [
      { id: "done-one", state: "done" },
      { id: "b", name: "Both", steps: [{ id: "x", state: "done" }, { id: "y" }, { id: "z" }] },
      { name: "Last", steps: [{ id: "q" }] },
    ];
    /** @param {string} state */
    const texts = (state) => {
      const [stage] = drawn([{ id: "S0" }, { id: "S1", state, steps }]).slice(1);
      return elementsOf(at("k/stage/S1/steps", stage)).flatMap((one) => ("text" in one && one.text ? [one.text] : []));
    };
    assert.deepEqual(texts("current"), [
      "Inside the stage",
      "✓ 2-1 Done one",
      "▶ 2-2 Both · 1 of 3 done · at 2-2-2",
      "✓ 2-2-1 X",
      "▶ 2-2-2 Y",
      "… 2-2-3 Z",
      "… 2-3 Last · 1 substage",
      "… 2-3-1 Q",
    ]);
    assert.deepEqual(texts("todo"), [
      "Its substages",
      "✓ 2-1 Done one",
      "2-2 Both · 1 of 3 done",
      "✓ 2-2-1 X",
      "2-2-2 Y",
      "2-2-3 Z",
      "2-3 Last · 1 substage",
      "2-3-1 Q",
    ]);
    const [stage] = drawn([{ id: "S1", state: "current", steps }]);
    const both = at("k/stage/S1/steps/step/b", stage);
    assert.ok(both.kind === "Disclosure");
    assert.deepEqual([both.open, both.tone, both.marks], [true, "accent", [{ kind: "FullPulse" }]]);
    assert.deepEqual(at("k/stage/S1/steps/step/b/step/y", stage).marks, [{ kind: "FullPulse" }]);
    assert.equal(at("k/stage/S1/steps/step/b/step/z", stage).state, "planned");
    assert.equal(at("k/stage/S1/steps/step-at/3", stage).state, "planned");
    /** @param {import("../../../../src/elements/types.js").BoardElement} step */
    const look = (step) => [step.tone, step.state, step.marks, "open" in step];
    assert.deepEqual(look(at("k/stage/S1/steps/step/done-one", stage)), [undefined, undefined, undefined, false]);
    assert.deepEqual(look(at("k/stage/S1/steps/step-at/3", stage)), [undefined, "planned", undefined, false]);
    const [begun] = drawn([{ id: "S1", state: "current", steps: steps.slice(2) }]);
    const last = at("k/stage/S1/steps/step-at/1", begun);
    assert.equal("text" in last && last.text, "▶ 1-1 Last · 0 of 1 done · at 1-1-1");
    const [ended] = drawn([{ id: "S1", state: "current", steps }], true);
    assert.deepEqual(keys(ended), ["k/stage/S1/line"]);
  });

  it("names a unit's Rows from its mirror", () => {
    const live = {
      step: "implementation",
      rowNames: { x: "The x" },
      stages: [{ id: "S1", state: "current", rows: ["x", "y", "a"] }],
    };
    const scope = unitScopeOf({
      kind: "tracking",
      wip: { step: "implementation", current: ["a.asBuilt"] },
      rows: [{ id: "a", unit: { n: 1, live } }],
    });
    const [stage] = stageList("k", scope.run.stages, scope, {});
    assert.deepEqual(lines(at("k/stage/S1/rows", stage)), ["Touches 3 Rows", "The x", "y", "a"]);
  });

  it("names a stage by its id where it has no name", () => {
    const scope = scopeOf({ wip: { step: "document", document: { tasks: [{ id: "dokka-check" }] } } });
    assert.deepEqual(
      fixStageList("k", scope.run.document, scope, {}).map(({ text }) => text),
      ["Dokka check · to come"],
    );
  });

  it("draws the plan and architecture stages", () => {
    const stages = [
      { id: "write", state: "done", late: true },
      {
        id: "check",
        state: "current",
        started: START,
        reopened: "Two faults",
        rounds: [{ started: START, finished: END, report: "No", result: "sent back", reopened: "Once more" }],
      },
      { id: "other" },
      { id: "report" },
    ];
    const scope = scopeOf({ wip: { step: "plan", plan: { stages } } });
    const drawnStages = planStageList("k", scope.run.plan?.stages ?? [], scope, { plan: "plan" });
    assert.deepEqual(
      drawnStages.map(({ text }) => text),
      [
        "1 · write · done · time not recorded",
        "2 · check/accept, round 2 · in progress · after round 1, sent back",
        "3 · report · to come",
      ],
    );
    const [write, check] = drawnStages;
    assert.deepEqual(lines(write), [
      "✓ done · time not recorded started not recorded ended not recorded",
      "The plan drafted in full",
    ]);
    assert.deepEqual(lines(check), [
      `▶ in progress started ${START}`,
      "The plan checked, then accepted or sent back",
      "Reopened Two faults",
      `Round 1 ↺ sent back Reopened: Once more No started ${START} ended ${END}`,
    ]);
    const architecture = modelOf({ wip: { architecture: { stages: [{ id: "re-pass" }, { id: "write" }] } } });
    assert.deepEqual(planStageList("k", architecture.run.architecture, scope, { plan: "architecture" }).map(lines), [
      ["… to come", "The architecture drafted, with its units"],
    ]);
  });

  it("says that a round of a plan's stage was accepted", () => {
    const stages = [{ id: "check", state: "current", rounds: [{ report: "Yes", result: "accepted" }] }];
    const scope = scopeOf({ wip: { step: "plan", plan: { stages } } });
    const [check] = planStageList("k", scope.run.plan?.stages ?? [], scope, { plan: "plan" });
    assert.equal(check?.text, "1 · check/accept, round 2 · in progress · after round 1, accepted");
    assert.equal(
      wordsOf(at("k/stage/check/round/1", check)),
      "Round 1 ✓ accepted Yes started not recorded ended not recorded",
    );
  });

  it("says of a plan's stage what its record allows", () => {
    /** @param {readonly object[]} stages */
    const plan = (stages) => {
      const scope = scopeOf({ wip: { step: "plan", plan: { stages } } });
      return planStageList("k", scope.run.plan?.stages ?? [], scope, { plan: "plan" });
    };
    /** @param {readonly object[]} stages */
    const texts = (stages) => plan(stages).map(({ text }) => text);
    const passed = "1 · write · not recorded";
    assert.equal(texts([{ id: "write" }, { id: "check", state: "done" }])[0], passed);
    assert.equal(texts([{ id: "write" }, { id: "check", state: "current" }])[0], passed);
    assert.equal(texts([{ id: "write" }, { id: "check" }])[0], "1 · write · to come");
    assert.deepEqual(texts([{ id: "write", rounds: [{ result: "odd" }] }]), ["1 · write · to come · after round 1"]);
    const timed = { id: "write", state: "done", started: START, finished: END };
    /** @param {object} stage */
    const line = (stage) => wordsOf(at("k/stage/write/line", ...plan([stage])));
    assert.equal(line(timed), `✓ done started ${START} ended ${END}`);
    assert.equal(line({ ...timed, late: true }), "✓ done · time not recorded started not recorded ended not recorded");
  });

  it("draws the stages of a fix and of the Document step", () => {
    const steps = [
      {
        name: "The `fixes`",
        state: "done",
        report: "Fixed",
        rounds: [{ report: "Once", result: "accepted" }],
        reopened: "Again",
      },
      { what: "The next review" },
    ];
    const scope = scopeOf({ wip: { step: "remediation", remediation: { pass: 1, steps } } });
    const list = fixStageList("k", scope.run.remediation?.steps ?? [], scope, {});
    assert.deepEqual(
      list.map(({ text }) => text),
      ["The fixes, round 2 · done", "The next review · to come"],
    );
    assert.deepEqual(
      list.map(({ key }) => key),
      ["k/stage-at/1", "k/stage-at/2"],
    );
    assert.deepEqual(list.map(lines), [
      ["✓ done", "Reopened Again", "At its end Fixed", "Round 1 Once"],
      ["… to come"],
    ]);
  });

  it("draws nothing of no stage", () => {
    const scope = scopeOf();
    assert.deepEqual(stageList("k", [], scope, {}), []);
    assert.deepEqual(planStageList("k", [], scope, { plan: "plan" }), []);
    assert.deepEqual(fixStageList("k", [], scope, {}), []);
  });
});
