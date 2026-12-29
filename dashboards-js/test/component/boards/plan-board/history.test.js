// Holds src/boards/plan-board/history.js: which steps of a run have finished, what identifies, names and sums up each
// visit, and a step with no visit on record read back from what the board holds.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { finishedOf, identitiesOf, recordedOf } from "../../../../src/boards/plan-board/history.js";
import { modelOf, scopeOf, unitScopeOf } from "./models.js";

/** @param {object} fields */
const finishedSteps = (fields) => finishedOf(scopeOf(fields)).map(({ step }) => step);

const STEPS = ["sizing", "interview", "research", "plan", "branch", "implementation"];

describe("src/boards/plan-board/history.js", () => {
  it("finishes the steps before the one the run is at", () => {
    const before = ["sizing", "interview", "research"];
    assert.deepEqual(finishedSteps({ wip: { step: "plan", steps: STEPS } }), before);
    assert.deepEqual(finishedSteps({ wip: { step: "halted", resume: "plan", steps: STEPS } }), before);
    const visited = { step: "plan", steps: STEPS, history: { implementation: [{}], plan: [{}] } };
    assert.deepEqual(finishedSteps({ wip: visited }), [...before, "implementation"]);
    assert.deepEqual(finishedSteps({ wip: { step: "landed", steps: ["sizing", "merge", "landed"] } }), [
      "sizing",
      "merge",
    ]);
    assert.deepEqual(finishedSteps({ wip: { step: "landed", steps: ["sizing", "merge"] } }), ["sizing", "merge"]);
    assert.deepEqual(finishedSteps({ wip: { step: "cancelled", steps: STEPS, history: { plan: [{}] } } }), []);
    assert.deepEqual(finishedSteps({ status: "abandoned", wip: { step: "plan", steps: STEPS } }), []);
  });

  it("shows a step's visits, or reads it back", () => {
    const steps = ["sizing", "plan", "qa"];
    const own = finishedOf(
      scopeOf({ sized: "2026-10-01T09:00:00Z", wip: { step: "qa", steps, history: { plan: [{}, {}] } } }),
    );
    assert.deepEqual(
      own.map((finished) => ("visits" in finished ? finished.visits.length : finished.recorded.sized?.stamp)),
      ["2026-10-01T09:00:00Z", 2],
    );
    const live = { step: "qa", steps, recon: { plan: { detail: "as mirrored" } } };
    const unit = finishedOf(
      unitScopeOf({
        kind: "tracking",
        sized: "2026-10-01T09:00:00Z",
        wip: { step: "implementation", current: ["a.asBuilt"] },
        rows: [{ id: "a", unit: { n: 1, issue: 5, live } }],
      }),
    );
    assert.deepEqual(
      unit.map((finished) => "recorded" in finished && [finished.recorded.sized, finished.recorded.detail]),
      [
        [undefined, undefined],
        [undefined, "as mirrored"],
      ],
    );
  });

  it("identifies a visit", () => {
    // 2024-10-04 is the 20,000th day after 1970-01-01.
    /** @param {string} written @param {string} [stamp] */
    const moment = (written, stamp) => ({ written, ...(stamp === undefined ? { day: 20_000 } : { stamp }) });
    const since = moment("2026-10-01T09:00Z", "2026-10-01T09:00:00Z");
    assert.deepEqual(
      identitiesOf([{ since }, { ended: since }, { since: moment("2024-10-04") }, { since }, {}, { running: true }]),
      ["2026-10-01T09:00:00Z", "to-2026-10-01T09:00:00Z", "2024-10-04", "2026-10-01T09:00:00Z/2", "5", "running"],
    );
  });

  it("reads back each step from what the board holds", () => {
    const model = modelOf({
      sized: "2026-10-01T09:00:00Z",
      branch: "feat/x",
      trail: [
        { date: "2026-10-01T08:00:00Z", label: "Run started" },
        { date: "2026-10-02", label: "Plan accepted" },
        { label: "Nothing of a step" },
        { date: "2026-10-02T10:00:00Z", label: "Research started: `one`" },
        { date: "2026-10-01T08:30:00Z", label: "Plan stage: write" },
      ],
      milestones: [{ date: "2026-10-05", label: "All is built", column: "built" }],
      wip: {
        step: "landed",
        interview: [{ text: "Which?" }],
        asked: [
          { text: "Then?", step: "plan" },
          { text: "Now?", step: "branch" },
        ],
        stages: [{ id: "S1" }],
        document: { tasks: [{ id: "readme" }] },
        qa: [
          { pass: 1, verdict: "changes-requested", at: "2026-10-04T10:00:00Z" },
          { pass: 2, verdict: "approved", date: "2026-10-05" },
        ],
      },
    });
    /** @param {string} step */
    const read = (step) => recordedOf(model, step);
    assert.equal(read("sizing").ended?.stamp, "2026-10-01T09:00:00Z");
    assert.equal(read("sizing").trail.length, 1);
    assert.equal(read("interview").interview[0]?.text, "Which?");
    assert.deepEqual(read("research").questions, [{ question: "one", rows: [] }]);
    assert.equal(read("plan").ended?.written, "2026-10-02");
    assert.equal(read("branch").branch, "feat/x");
    assert.equal(read("branch").asked[0]?.text, "Now?");
    assert.equal(read("implementation").stages[0]?.id, "S1");
    assert.equal(read("document").document[0]?.id, "readme");
    assert.deepEqual([read("qa").qa.length, read("qa").ended?.written], [2, "2026-10-05"]);
    assert.deepEqual([read("remediation").qa.length, read("remediation").ended?.stamp], [1, "2026-10-04T10:00:00Z"]);
    assert.equal(read("landing").milestones[0]?.label, "All is built");
    assert.equal(read("merge").ended, undefined);
    const units = modelOf({
      kind: "tracking",
      rows: [
        { id: "a", unit: { n: 1, issue: 5, board: "../5-a/dashboard.html" } },
        { id: "b", unit: { n: 2, issue: 6 } },
        { id: "c", unit: { n: 3 } },
        { id: "d" },
      ],
    });
    assert.deepEqual(recordedOf(units, "sub-issues").units, { done: 2, total: 3 });
    assert.deepEqual(recordedOf(units, "boards").units, { done: 1, total: 3 });
    assert.equal(recordedOf(modelOf({ kind: "tracking", rows: [{ id: "a" }] }), "boards").units, undefined);
    // A board that records no branch names none.
    assert.equal(recordedOf(units, "branch").branch, undefined);
  });

  it("places a line of the trail by its label alone, whatever its phase", () => {
    const model = modelOf({
      trail: [
        { date: "2026-10-02T10:00:00Z", label: "Research started: `one`", column: "verdict" },
        { date: "2026-10-03", label: "Nothing of a step", column: "verdict" },
        { date: "2026-10-04", label: "Plan accepted", column: "built" },
      ],
      milestones: [{ date: "2026-10-05", label: "Nothing of a step", column: "verdict" }],
      wip: { step: "landed" },
    });
    /** @param {string} step */
    const labels = (step) => recordedOf(model, step).trail.map(({ label }) => label);
    assert.deepEqual(labels("research"), ["Research started: `one`"]);
    assert.deepEqual(labels("plan"), ["Plan accepted"]);
    assert.deepEqual(labels("landing"), []);
    assert.deepEqual(
      recordedOf(model, "plan").milestones.map(({ label }) => label),
      ["Nothing of a step"],
    );
    assert.equal(model.trail[0]?.phase, "verdict");
  });

  it("reads the stages the trail tells", () => {
    /** @param {readonly string[]} labels @param {object} [fields] */
    const told = (labels, fields = {}) => modelOf({ trail: labels.map((label) => ({ label })), ...fields });
    const plan = told([
      "Plan stage: check/accept · write: done — wrote `it`",
      "Plan stage reopened: write, round 2 · check/accept: sent back — two faults",
      "Plan stage: check/accept, round 2 · write: done",
      "Plan stage: write consequences · check/accept: accepted — sound",
      "Plan accepted",
    ]);
    const base = { late: false, rounds: [] };
    assert.deepEqual(recordedOf(plan, "plan").planStages, [
      { id: "write", late: false, state: "done", rounds: [{ report: "wrote it" }] },
      {
        id: "check",
        late: false,
        state: "done",
        report: "sound",
        result: "accepted",
        rounds: [{ report: "two faults", result: "sent back" }],
      },
      { id: "consequences", ...base, state: "done" },
      { id: "report", ...base, state: "todo" },
    ]);
    const passed = told(["Plan stage: write · re-pass: done"], { parent: { issue: 3 } });
    assert.deepEqual(
      recordedOf(passed, "plan").planStages.map(({ id, state }) => `${id} ${state}`),
      ["re-pass done", "write current", "check todo", "consequences todo", "report todo"],
    );
    const signed = told(
      [
        "Architecture stage: check/accept · write: done",
        "Architecture stage: report · check/accept: accepted",
        "Architecture signed off",
        "Architecture final",
      ],
      { kind: "tracking" },
    );
    assert.deepEqual(
      recordedOf(signed, "architecture").archStages.map(({ id, result, state }) => [id, state, result]),
      [
        ["write", "done", undefined],
        ["check", "done", "accepted"],
        ["report", "done", undefined],
        ["consequences", "done", undefined],
      ],
    );
    assert.deepEqual(recordedOf(told(["Plan accepted"]), "plan").planStages, []);
    const [write] = recordedOf(told(["Plan stage: write"]), "plan").planStages;
    assert.deepEqual(write, { id: "write", ...base, state: "current" });
  });

  it("reads the questions the trail names", () => {
    const model = modelOf({
      trail: [
        { label: "Research started: `one`, `two`" },
        { label: "Research returned: `one`", ref: "research/one.md" },
        { label: "Research returned: `two`" },
        { label: "Research verified: `three`" },
      ],
    });
    assert.deepEqual(recordedOf(model, "research").questions, [
      { question: "one", rows: [], findings: "research/one.md" },
      { question: "two", rows: [] },
    ]);
  });

  it("names and sums up each visit", () => {
    /** @param {string} step @param {readonly object[]} visits */
    const words = (step, visits) => {
      const [finished] = finishedOf(scopeOf({ wip: { step: "landed", steps: [step], history: { [step]: visits } } }));
      assert.ok(finished !== undefined && "visits" in finished);
      return finished.visits.map(({ name, account, end }) => [name, account, end]);
    };
    const review = { pass: 1, verdict: "changes-requested", findings: { code: 2 } };
    assert.deepEqual(
      words("qa", [
        { qa: [review] },
        { qa: [{ pass: 1, verdict: "approved" }], held: true },
        { qa: [review, { pass: 2 }] },
      ]),
      [
        ["Quality Review 1 · visit 1", "2 findings (2 code)", "changes requested"],
        ["Quality Review 1 · visit 2", undefined, "approved"],
        ["Quality Reviews 1, 2 · visit 3", "2 findings (2 code)", "changes requested"],
      ],
    );
    const passes = [{ qa: [{ pass: 1 }] }, { qa: [{ pass: 2 }] }, {}];
    assert.deepEqual(
      words("qa", passes).map(([name]) => name),
      ["Quality Review 1", "Quality Review 2", "Visit 3 of 3"],
    );
    const steps = [{ name: "x", state: "done" }, { name: "y" }];
    assert.deepEqual(words("remediation", [{ remediation: { pass: 1, route: "remediation", steps } }]), [
      ["Correction", "1 of 2 stages done", undefined],
    ]);
    const unnumbered = { remediation: { route: "remediation" } };
    assert.deepEqual(words("remediation", [unnumbered, unnumbered, {}]), [
      ["Correction", undefined, undefined],
      ["Correction", undefined, undefined],
      ["Visit 3 of 3", undefined, undefined],
    ]);
    assert.deepEqual(
      words("plan", [
        { plan: { stages: [{ id: "write", state: "done" }] }, held: true },
        { endedBy: "plan-accepted" },
        { endedBy: "halted" },
        {},
        { plan: { stages: [{ id: "write" }] }, endedBy: "halted" },
      ]),
      [
        ["Visit 1 of 5", "1 of 1 plan stage done", "waited on you"],
        ["Visit 2 of 5", "plan accepted", undefined],
        ["Visit 3 of 5", "not accepted in this visit", undefined],
        ["Visit 4 of 5", undefined, undefined],
        ["Visit 5 of 5", "0 of 1 plan stage done", undefined],
      ],
    );
    assert.deepEqual(
      words("research", [
        { research: { nothing: true } },
        { questions: [{ question: "q", findings: "f.md" }] },
        { research: { nothing: true }, questions: [{ question: "q" }] },
        {},
      ]),
      [
        ["Visit 1 of 4", "nothing to research", undefined],
        ["Visit 2 of 4", "1 of 1 question returned", undefined],
        ["Visit 3 of 4", "0 of 1 question returned", undefined],
        ["Visit 4 of 4", undefined, undefined],
      ],
    );
    assert.deepEqual(
      [
        words("interview", [{ interview: [{ text: "a", answer: "b" }, { text: "c" }], held: true, outage: "cut" }])[0],
        words("branch", [{ branch: "feat/x" }])[0],
        words("branch", [{}])[0],
        words("boards", [{ units: { done: 1, total: 2 } }])[0],
        words("boards", [{}])[0],
      ],
      [
        ["Visit 1 of 1", "1 of 2 questions answered", undefined],
        ["Visit 1 of 1", "branch feat/x", undefined],
        ["Visit 1 of 1", undefined, undefined],
        ["Visit 1 of 1", "1 of 2 units", undefined],
        ["Visit 1 of 1", undefined, undefined],
      ],
    );
  });

  it("gives each visit its identity and its verdict", () => {
    const qa = [{ since: "2026-10-01T09:00:00Z", qa: [{ pass: 1, verdict: "approved" }] }, {}];
    const [finished] = finishedOf(scopeOf({ wip: { step: "landed", steps: ["qa"], history: { qa } } }));
    assert.ok(finished !== undefined && "visits" in finished);
    assert.deepEqual(
      finished.visits.map(({ identity, verdict }) => [identity, verdict]),
      [
        ["2026-10-01T09:00:00Z", "approved"],
        ["2", undefined],
      ],
    );
  });
});
