// Holds src/boards/plan-board/read-run.js: the reading of a run, of its history and of what names an issue, and the
// problems of each.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { namedReader } from "../../../../src/boards/plan-board/read-run.js";
import { REPO, faultsOf, modelOf, planData } from "./models.js";

const STAMP = "2027-01-01T10:00:00Z";
// 2027-01-01 is the 20,819th day after 1970-01-01, and 1798797600 is 10:00 of it in seconds from 1970.
const TEN = { written: STAMP, stamp: STAMP, seconds: 1798797600, day: 20819 };
const DAY = { written: "2027-01-02", day: 20820 };

/** @param {object} wip */
const runOf = (wip) => modelOf({ wip }).run;
/** @param {object} wip */
const runFaults = (wip) => faultsOf(planData({ wip })).map((fault) => fault.replace("'/wip/", "'"));

/** A plan stage as the data writes it. */
const planStage = {
  id: "write",
  state: "done",
  started: STAMP,
  finished: "2027-01-02",
  report: "r",
  result: "x",
  late: true,
  reopened: "again",
  rounds: [{ started: STAMP, finished: STAMP, report: "r", result: "sent back", reopened: "why" }],
};
/** The same as the model has it. */
const readPlanStage = {
  ...planStage,
  started: TEN,
  finished: DAY,
  rounds: [{ started: TEN, finished: TEN, report: "r", result: "sent back", reopened: "why" }],
};

/** Every fact a run and a visit both hold, as the data writes them. */
const facts = {
  interview: [{ text: "Which?", options: ["a", "b"], answer: "a", asked: STAMP, answered: STAMP, step: "interview" }],
  asked: [{ text: "Go?" }],
  questions: [
    { question: "q-1", rows: ["a"], findings: "f.md", state: "returned", started: STAMP, returned: STAMP, notes: 5 },
  ],
  research: { phase: "research", drafted: 2, since: { research: STAMP }, nothing: true },
  plan: { state: "re-pass", from: "qa", pass: 1, against: "main", stages: [planStage], since: 5 },
  architecture: { stages: [planStage] },
  stages: [
    {
      id: "S1",
      name: "One",
      state: "current",
      brief: "b",
      kind: "check",
      ref: "plan.md#s1",
      rows: ["a"],
      started: STAMP,
      finished: STAMP,
      report: "r",
      result: "passed",
      late: true,
      steps: [{ id: "s", name: "Sub", state: "done", finished: STAMP, steps: [{ name: "Deep" }] }],
    },
  ],
  remediation: { pass: 1, route: "remediation", steps: [{ what: "Fixes" }] },
  document: {
    tasks: [
      {
        id: "dokka",
        name: "Dokka",
        state: "done",
        started: STAMP,
        finished: STAMP,
        report: "r",
        rounds: [{ report: "first" }],
        reopened: "why",
      },
    ],
  },
  qa: [
    {
      pass: 2,
      verdict: "approved",
      route: "on-the-spot",
      note: "n",
      report: "build/r.txt",
      date: "2027-01-02",
      at: STAMP,
      findings: { code: 1 },
      severity: { minor: 1 },
      reportCopy: 5,
    },
  ],
  open: [{ text: "p", raised: "plan", ref: "x.md", resolved: true }, { text: "q", resolved: "by S2" }, { text: "r" }],
  branch: "feat/x",
  detail: "Under way",
  units: { done: 1, total: 2 },
  event: { name: "landing", at: STAMP, note: "PR #3" },
};
/** The same as the model has them. */
const readFacts = {
  interview: [{ text: "Which?", options: ["a", "b"], answer: "a", asked: TEN, answered: TEN, step: "interview" }],
  asked: [{ text: "Go?", options: [] }],
  questions: [{ question: "q-1", rows: ["a"], findings: "f.md", state: "returned", started: TEN, returned: TEN }],
  research: { phase: "research", drafted: 2, since: [["research", TEN]], nothing: true },
  plan: { state: "re-pass", from: "qa", pass: 1, against: "main", stages: [readPlanStage] },
  architecture: [readPlanStage],
  stages: [
    {
      id: "S1",
      name: "One",
      state: "current",
      brief: "b",
      kind: "check",
      ref: "plan.md#s1",
      rows: ["a"],
      started: TEN,
      finished: TEN,
      report: "r",
      result: "passed",
      late: true,
      steps: [{ id: "s", name: "Sub", state: "done", finished: TEN, steps: [{ name: "Deep", steps: [] }] }],
    },
  ],
  remediation: { pass: 1, route: "remediation", steps: [{ name: "Fixes", rounds: [] }] },
  document: [
    {
      id: "dokka",
      name: "Dokka",
      state: "done",
      started: TEN,
      finished: TEN,
      report: "r",
      rounds: [{ report: "first" }],
      reopened: "why",
    },
  ],
  qa: [
    {
      pass: 2,
      verdict: "approved",
      route: "on-the-spot",
      note: "n",
      report: "build/r.txt",
      date: DAY,
      at: TEN,
      findings: [["code", 1]],
      severity: [["minor", 1]],
    },
  ],
  open: [
    { text: "p", raised: "plan", ref: "x.md", resolved: true },
    { text: "q", resolved: true },
    { text: "r", resolved: false },
  ],
  branch: "feat/x",
  detail: "Under way",
  units: { done: 1, total: 2 },
  event: { name: "landing", at: TEN, note: "PR #3" },
};
const noFacts = {
  interview: [],
  asked: [],
  questions: [],
  architecture: [],
  stages: [],
  document: [],
  qa: [],
  open: [],
};
const noRun = {
  ...noFacts,
  steps: [],
  current: [],
  waitsOn: [],
  blocks: [],
  waits: [],
  outages: [],
  history: [],
  rowNames: [],
  recon: [],
};

/** @param {unknown} value */
function assertFrozen(value) {
  if (typeof value === "object" && value !== null) {
    assert.ok(Object.isFrozen(value), JSON.stringify(value));
    Object.values(value).forEach(assertFrozen);
  }
}

describe("src/boards/plan-board/read-run.js", () => {
  it("reads each field of a run and of a visit", () => {
    const stretch = { step: "plan", since: STAMP, ended: STAMP, by: 5 };
    const run = runOf({
      ...facts,
      step: "halted",
      resume: "plan",
      last: "plan",
      since: STAMP,
      updated: STAMP,
      steps: ["sizing", "plan"],
      current: ["a.gap"],
      next: "b",
      waitingOn: "you",
      qaMax: 3,
      blockers: { waitsOn: [{ issue: 5, build: "clear" }], blocks: [{ issue: 6, repo: REPO, hold: "blocks" }] },
      waits: [stretch],
      outages: [stretch],
      history: {
        sizing: [{ ...facts, since: STAMP, ended: STAMP, endedBy: "sized", to: "plan", held: true, outage: "o" }],
        plan: [{}],
      },
      landing: { pr: 3, merge: "abc1234", version: "1.0.0", date: "2027-01-02" },
      line: { name: "one-branch", into: "feat/x", at: 5 },
      status: "building",
      verdicts: { written: 1, total: 2 },
      deviations: 4,
      rowNames: { b: "B", a: "A" },
      recon: {
        plan: {
          ...facts,
          ended: STAMP,
          sized: STAMP,
          trail: [{ date: STAMP, label: "l", ref: "r" }],
          milestones: [{ date: STAMP, column: "gap", label: "l", ref: "r", note: "n" }],
          planStages: [planStage],
          archStages: [planStage],
          reconstructed: 5,
        },
      },
      updating: 5,
    });
    const read = { step: "plan", since: TEN, ended: TEN };
    assert.deepEqual(run, {
      ...readFacts,
      step: "halted",
      resume: "plan",
      last: "plan",
      since: TEN,
      updated: TEN,
      steps: ["sizing", "plan"],
      current: ["a.gap"],
      next: "b",
      waitingOn: "you",
      qaMax: 3,
      waitsOn: [{ issue: 5, build: "clear" }],
      blocks: [{ issue: 6, hold: "blocks" }],
      waits: [read],
      outages: [read],
      history: [
        ["plan", [{ ...noFacts, held: false }]],
        ["sizing", [{ ...readFacts, since: TEN, ended: TEN, endedBy: "sized", to: "plan", held: true, outage: "o" }]],
      ],
      landing: { pr: 3, merge: "abc1234", version: "1.0.0", date: DAY },
      line: { name: "one-branch", into: "feat/x" },
      status: "building",
      verdicts: { written: 1, total: 2 },
      deviations: 4,
      rowNames: [
        ["a", "A"],
        ["b", "B"],
      ],
      recon: [
        [
          "plan",
          {
            ...readFacts,
            ended: TEN,
            sized: TEN,
            trail: [{ date: TEN, label: "l", ref: "r" }],
            milestones: [{ date: TEN, column: "gap", label: "l", ref: "r", note: "n" }],
            planStages: [readPlanStage],
            archStages: [readPlanStage],
          },
        ],
      ],
    });
    assertFrozen(run);
  });

  it("takes a field left out as none", () => {
    assert.deepEqual(modelOf().run, noRun);
    const names = Object.keys({ ...facts, step: 0, since: 0, steps: 0, history: 0, line: 0, landing: 0, blockers: 0 });
    for (const nothing of [null, "  "]) {
      const wip = Object.fromEntries(names.map((name) => [name, nothing]));
      assert.deepEqual(runOf(wip), noRun);
      assert.deepEqual(runOf({ history: { plan: [wip] }, recon: { plan: wip } }), {
        ...noRun,
        history: [["plan", [{ ...noFacts, held: false }]]],
        recon: [["plan", { ...noFacts, trail: [], milestones: [], planStages: [], archStages: [] }]],
      });
    }
    assert.deepEqual(runOf({ units: { done: 1 }, verdicts: { total: 1 } }), noRun);
    assert.deepEqual(runOf({ units: { total: 1 }, verdicts: { written: 1 } }), noRun);
  });

  it("refuses a value of another type or form", () => {
    /** @type {readonly (readonly [object, string])[]} */
    const wrong = [
      [{ step: 5 }, "field-type at 'step'"],
      [{ step: "a b" }, "field-form at 'step'"],
      [{ resume: "a/b" }, "field-form at 'resume'"],
      [{ last: "#" }, "field-form at 'last'"],
      [{ since: 5 }, "field-type at 'since'"],
      [{ steps: "plan" }, "field-type at 'steps'"],
      [{ steps: ["a b"] }, "field-form at 'steps/0'"],
      [{ current: [5] }, "field-type at 'current/0'"],
      [{ qaMax: "x" }, "field-type at 'qaMax'"],
      [{ qaMax: -1 }, "field-form at 'qaMax'"],
      [{ blockers: { waitsOn: [{ issue: 0 }] } }, "field-form at 'blockers/waitsOn/0/issue'"],
      [{ history: { "a b": [] } }, "field-form at 'history/a b'"],
      [{ history: { plan: {} } }, "field-type at 'history/plan'"],
      [{ history: { plan: [{ held: "x" }] } }, "field-type at 'history/plan/0/held'"],
      [{ landing: { pr: 0 } }, "field-form at 'landing/pr'"],
      [{ line: "x" }, "field-type at 'line'"],
      [{ rowNames: { a: 5 } }, "field-type at 'rowNames/a'"],
      [{ recon: { plan: [] } }, "field-type at 'recon/plan'"],
      [{ interview: [{ text: 5 }] }, "field-type at 'interview/0/text'"],
      [{ asked: [{ text: "a", step: "a b" }] }, "field-form at 'asked/0/step'"],
      [{ questions: [{ question: "a b" }] }, "field-form at 'questions/0/question'"],
      [{ research: { drafted: 1.5 } }, "field-form at 'research/drafted'"],
      [{ plan: { pass: 0 } }, "field-form at 'plan/pass'"],
      [{ architecture: [] }, "field-type at 'architecture'"],
      [{ stages: [{ id: "a b" }] }, "field-form at 'stages/0/id'"],
      [{ stages: [{ late: "x" }] }, "field-type at 'stages/0/late'"],
      [{ remediation: { steps: [{ rounds: 5 }] } }, "field-type at 'remediation/steps/0/rounds'"],
      [{ document: { tasks: 5 } }, "field-type at 'document/tasks'"],
      [{ qa: [{ pass: 0 }] }, "field-form at 'qa/0/pass'"],
      [{ qa: [{ pass: 1, findings: { code: "x" } }] }, "field-type at 'qa/0/findings/code'"],
      [{ open: [{ text: "a", resolved: 5 }] }, "field-type at 'open/0/resolved'"],
      [{ units: { done: -1, total: 2 } }, "field-form at 'units/done'"],
      [{ event: "landing" }, "field-type at 'event'"],
    ];
    for (const [wip, fault] of wrong) {
      assert.deepEqual(runFaults(wip), [fault]);
    }
    assert.deepEqual(faultsOf(planData({ wip: 5 })), ["field-type at '/wip'"]);
  });

  it("requires what names a thing", () => {
    assert.deepEqual(runFaults({ questions: [{}] }), ["field-required at 'questions/0'"]);
    assert.deepEqual(runFaults({ plan: { stages: [{}] } }), ["field-required at 'plan/stages/0'"]);
    assert.deepEqual(runFaults({ qa: [{ verdict: "approved" }] }), ["field-required at 'qa/0'"]);
    const { interview, open } = runOf({ interview: [{ text: " " }, { text: "a" }], open: [{ raised: "plan" }] });
    assert.deepEqual(interview, [{ text: "a", options: [] }]);
    assert.deepEqual(open, []);
  });

  it("holds each entry once", () => {
    /** @type {readonly (readonly [object, string])[]} */
    const twice = [
      [{ questions: [{ question: "a" }, { question: "a" }] }, "questions/1/question"],
      [{ plan: { stages: [{ id: "write" }, { id: "write" }] } }, "plan/stages/1/id"],
      [{ stages: [{ id: "S1" }, {}, {}, { id: "S1" }] }, "stages/3/id"],
      [{ stages: [{ steps: [{ id: "a" }, {}, { id: "a" }] }] }, "stages/0/steps/2/id"],
      [{ remediation: { steps: [{ id: "a" }, { id: "a" }] } }, "remediation/steps/1/id"],
      [{ qa: [{ pass: 1 }, { pass: 1 }] }, "qa/1/pass"],
      [{ steps: ["plan", "qa", "plan"] }, "steps/2"],
    ];
    for (const [wip, place] of twice) {
      assert.deepEqual(runFaults(wip), [`entry-once at '${place}'`]);
    }
  });

  it("reads substages to 32 levels", () => {
    /** @param {number} levels @param {object} [last] @returns {{ steps?: readonly object[] }} */
    const nested = (levels, last = {}) => (levels === 0 ? last : { steps: [nested(levels - 1, last)] });
    /** @param {readonly import("../../../../src/boards/plan-board/types.js").Substage[]} steps @returns {number} */
    const depthOf = (steps) => (steps[0] === undefined ? 0 : 1 + depthOf(steps[0].steps));
    assert.equal(depthOf(runOf({ stages: [nested(32)] }).stages[0]?.steps ?? []), 32);
    assert.equal(depthOf(runOf({ stages: [nested(32, { steps: [] })] }).stages[0]?.steps ?? []), 32);
    assert.deepEqual(runFaults({ stages: [nested(33)] }), [`tree-depth at 'stages/0${"/steps/0".repeat(32)}/steps'`]);
  });

  it("reads the phase of a line of the board's trail, and none of a mirror's", () => {
    const trail = [{ date: STAMP, label: "l", ref: "r", column: "gap" }, { label: "m" }, { column: "odd" }];
    const model = modelOf({
      trail,
      wip: { recon: { plan: { trail } } },
      rows: [{ id: "a", unit: { live: { recon: { plan: { trail } } } } }],
    });
    const phased = [{ date: TEN, label: "l", ref: "r", phase: "gap" }, { label: "m" }, { phase: "odd" }];
    assert.deepEqual(model.trail, phased);
    const mirrored = [{ date: TEN, label: "l", ref: "r" }, { label: "m" }, {}];
    assert.deepEqual(model.run.recon[0]?.[1].trail, mirrored);
    assert.deepEqual(model.rows[0]?.unit?.live?.recon[0]?.[1].trail, mirrored);
    assert.ok(model.trail.every(Object.isFrozen));
    const odd = [{ column: 5 }];
    assert.deepEqual(faultsOf(planData({ trail: odd, wip: { recon: { plan: { trail: odd } } } })), [
      "field-type at '/trail/0/column'",
    ]);
    assert.deepEqual(faultsOf(planData({ trail: {} })), ["field-type at '/trail'"]);
  });

  it("reads an issue's reference in its forms", () => {
    /** @param {unknown} value @param {boolean} [units] */
    const read = (value, units = true) => {
      /** @type {import("../../../../src/boards/reading.js").Gathered[]} */
      const found = [];
      const named = namedReader(REPO, units)(value, ["x"], found);
      return found.length === 0 ? named : found.map(({ rule, message }) => `${rule}: ${message}`);
    };
    assert.deepEqual(read(1), { issue: 1 });
    assert.deepEqual(read(5), { issue: 5 });
    assert.deepEqual(read("o/lib#5"), { issue: 5, repo: "o/lib" });
    assert.deepEqual(read("o/r#5"), { issue: 5 });
    assert.deepEqual(read({ unit: 3 }), { unit: 3 });
    assert.deepEqual(read({ unit: 0 }), { unit: 0 });
    assert.equal(read(null), undefined);
    const form = `field-form: must be an issue's number or "<owner>/<name>#<n>"`;
    assert.deepEqual(read("#5"), [`${form} or { "unit": <n> }. Received type string ("#5")`]);
    assert.deepEqual(read(0), [`${form} or { "unit": <n> }. Received type number (0)`]);
    assert.deepEqual(read({ unit: 3 }, false), [`${form}. Received an instance of Object`]);
    assert.deepEqual(read({ unit: "x" }), [`${form} or { "unit": <n> }. Received an instance of Object`]);
    const inexact = "o/lib#9007199254740993";
    assert.deepEqual(read(inexact), [`${form} or { "unit": <n> }. Received type string ("${inexact}")`]);
  });
});
