// Holds src/boards/plan-board/step-panel.js: how the first Tab is headed and what stands in it, a Tab per finished
// step, its visits and how each ended, a step read back from what the board holds, and the runs that have no Tabs.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { stepTabs } from "../../../../src/boards/plan-board/step-panel.js";
import { at, keys, lines, wordsOf } from "../trees.js";
import { scopeOf, unitScopeOf } from "./models.js";

const AT = "2026-10-01T10:00:00Z";
const LATER = "2026-10-01T12:00:00Z";
const SHA = "0123456789abcdef";

/** @param {object} [wip] @param {object} [fields] */
const tabsOf = (wip = {}, fields = {}) => stepTabs(scopeOf({ wip, ...fields }));

/** @param {object} [wip] @param {object} [fields] */
function first(wip = {}, fields = {}) {
  const tab = at("wip/now", tabsOf(wip, fields));
  assert.ok(tab.kind === "Tab");
  return tab;
}

/** @param {string} step @param {readonly object[]} visits @param {object} [wip] */
function finished(step, visits, wip = {}) {
  return at(`wip/steps/${step}`, tabsOf({ step: "landed", history: { [step]: visits }, ...wip }));
}

describe("src/boards/plan-board/step-panel.js", () => {
  it("heads the first Tab with where the run is", () => {
    assert.equal(first({ step: "plan" }).text, "Now: Plan");
    assert.equal(first({ step: "halted", resume: "plan" }).text, "Now: Waiting on you (Plan)");
    assert.equal(first({ step: "escalated", resume: "plan" }).text, "Now: Escalated (Plan)");
    assert.equal(first({ step: "landed" }).text, "Landed");
    assert.equal(first({ step: "landed" }, { kind: "tracking", closed: { at: AT } }).text, "Closed");
    assert.equal(first().text, "Now");
    assert.deepEqual(keys(first()), ["wip/now/body"]);
    assert.equal(first({ step: "halted" }).text, "Now: Waiting on you");
    assert.equal(first({ step: "escalated" }).text, "Now: Escalated");
    const fix = { resume: "remediation", remediation: { pass: 2, route: "remediation" } };
    assert.equal(first({ step: "halted", ...fix }).text, "Now: Waiting on you (Correction)");
    assert.equal(first({ step: "escalated", ...fix }).text, "Now: Escalated (Correction of Quality Review 2)");
  });

  it("gives one Tab per finished step in the StepBar's order", () => {
    const tabs = tabsOf({ step: "implementation" });
    assert.equal(tabs?.key, "wip/steps");
    assert.deepEqual(keys(tabs), [
      "wip/now",
      "wip/steps/sizing",
      "wip/steps/interview",
      "wip/steps/research",
      "wip/steps/architecture",
      "wip/steps/plan",
      "wip/steps/branch",
    ]);
    const review = { pass: 1, verdict: "changes-requested", route: "remediation" };
    const fixed = tabsOf({ step: "landing", steps: ["qa", "remediation", "landing"], qa: [review] });
    assert.deepEqual(tabs?.children?.length && fixed?.children?.map((tab) => ("text" in tab ? tab.text : "")), [
      "Now: Landing",
      "Quality Review",
      "Correction",
    ]);
  });

  it("draws one visit open with no head, more as Disclosures", () => {
    const one = finished("branch", [{ since: AT, branch: "feat/x" }]);
    assert.deepEqual(keys(one), [`wip/steps/branch/visit/${AT}`]);
    assert.equal(at(`wip/steps/branch/visit/${AT}`, one).kind, "Group");
    const reviews = [
      { since: AT, qa: [{ pass: 1, verdict: "changes-requested", findings: { code: 2 } }] },
      { since: LATER, qa: [{ pass: 2, verdict: "approved" }] },
    ];
    const two = finished("qa", reviews);
    assert.equal(wordsOf(at("wip/steps/qa/line", two)), "2 Quality Reviews");
    const [, early, late] = "children" in two ? (two.children ?? []) : [];
    assert.ok(early?.kind === "Disclosure" && late?.kind === "Disclosure");
    assert.deepEqual(
      [early.text, early.tone, early.open],
      ["Quality Review 1 · 2 findings (2 code) · changes requested", "critical", undefined],
    );
    assert.deepEqual([late.text, late.tone, late.open], ["Quality Review 2 · approved", "good", true]);
    const plans = finished("plan", [
      { since: AT, held: true },
      { since: LATER, endedBy: "plan-accepted" },
    ]);
    assert.deepEqual("children" in plans && plans.children?.map((visit) => ("text" in visit ? visit.text : "")), [
      "2 visits",
      "Visit 1 of 2 · waited on you",
      "Visit 2 of 2 · plan accepted",
    ]);
  });

  it("reads a step back", () => {
    const trail = [
      { date: AT, label: "Branch `feat/x` cut", ref: "PR #3" },
      { date: AT, label: "research started: `one`, `two`" },
      { date: LATER, label: "research returned: `one`", ref: "research/one.md" },
      { label: "Plan stage: write" },
      { date: LATER, label: "Plan accepted" },
      { label: "1 of 1 units filed" },
    ];
    const milestones = [
      { column: "verdict", label: "Plan accepted", date: LATER, ref: "plan.md", note: "with `#4`" },
      { column: "built", label: "Built" },
      { column: "built", label: "Built again" },
    ];
    const qa = [
      { pass: 1, verdict: "changes-requested", route: "remediation", at: AT },
      { pass: 2, verdict: "changes-requested" },
    ];
    const fields = { branch: "feat/x", sized: AT, trail, milestones };
    const wip = {
      step: "landed",
      qa,
      stages: [{ id: "S1", state: "done" }],
      document: { tasks: [{ id: "readme", state: "done" }, { id: "plan" }, { id: "boards" }] },
      interview: [{ text: "Which?", answer: "This" }],
      asked: [{ text: "Now?", step: "plan" }],
    };
    const tabs = tabsOf(wip, fields);
    /** @param {string} step */
    const tab = (step) => lines(at(`wip/steps/${step}`, tabs));
    /** @param {string} step */
    const recorded = (step) => lines(at(`wip/steps/${step}/recorded`, tabs));
    assert.deepEqual(tab("sizing"), [`reconstructed from the history finished ${AT}`, `Sized ${AT}`]);
    assert.deepEqual(tab("interview"), [
      "reconstructed from the history",
      "1 of 1 question answered ✓ answered Which? answer This",
    ]);
    assert.deepEqual(tab("architecture"), [
      "reconstructed from the history",
      "The history records nothing for this step.",
    ]);
    assert.deepEqual(recorded("research"), [
      "2 questions in the trail one findings research/one.md two no findings in the trail",
      `The trail ${AT} research started: one , two ${LATER} research returned: one research/one.md`,
    ]);
    assert.deepEqual(keys(at("wip/steps/plan/recorded", tabs)), [
      "wip/steps/plan/recorded/asked",
      "wip/steps/plan/recorded/stages",
      "wip/steps/plan/recorded/milestones",
      "wip/steps/plan/recorded/trail",
    ]);
    assert.equal(
      wordsOf(at("wip/steps/plan/recorded/stages/text", tabs)),
      "The plan stages as the trail tells them, with no time",
    );
    assert.equal(recorded("plan")[2], `Milestone ${LATER} Plan accepted plan.md with #4`);
    assert.deepEqual(recorded("branch"), ["The branch: feat/x .", `The trail ${AT} Branch feat/x cut PR #3`]);
    assert.equal(
      wordsOf(at("wip/steps/implementation/recorded/stages/text", tabs)),
      "The stages as the board holds them now",
    );
    assert.equal(wordsOf(at("wip/steps/document/recorded/stages/text", tabs)), "1 of 3 stages done");
    assert.deepEqual(keys(at("wip/steps/qa/recorded", tabs)), [
      "wip/steps/qa/recorded/review/1",
      "wip/steps/qa/recorded/review/2",
    ]);
    const answers = recorded("remediation");
    assert.deepEqual(
      [answers[0], answers[2]],
      ["Answering Quality Review 1 · a Correction, then the next review", "Answering Quality Review 2"],
    );
    const built = "wip/steps/landing/recorded/milestones";
    assert.equal(wordsOf(at(built, tabs)), "Milestones Built Built again");
    assert.deepEqual([wordsOf(at(`${built}/1`, tabs)), wordsOf(at(`${built}/2`, tabs))], ["Built", "Built again"]);
    assert.equal(wordsOf(at("wip/steps/plan/recorded/trail/1", tabs)), "Plan stage: write");
  });

  it("reads a step of the units back", () => {
    const trail = [{ label: "Architecture stage: write" }, { label: "2 of 2 units filed" }];
    const rows = [
      { id: "a", unit: { n: 1, issue: 5 } },
      { id: "b", unit: { n: 2 } },
    ];
    const steps = ["architecture", "sub-issues", "boards", "landed"];
    const tabs = tabsOf({ step: "landed", steps }, { kind: "tracking", trail, rows });
    assert.equal(
      wordsOf(at("wip/steps/architecture/recorded/stages/text", tabs)),
      "The architecture stages as the trail tells them, with no time",
    );
    assert.deepEqual(lines(at("wip/steps/sub-issues/recorded", tabs)), [
      "1 of 2 units filed as sub-issues",
      "The trail 2 of 2 units filed",
    ]);
    assert.deepEqual(lines(at("wip/steps/boards/recorded", tabs)), ["0 of 2 units with a board"]);
  });

  it("says how a visit ended", () => {
    /** @param {object} visit */
    const facts = (visit) => {
      const [key] = keys(finished("plan", [visit]));
      return lines(at(`${key}/facts`, finished("plan", [visit])));
    };
    const event = { name: "plan-accepted", at: LATER };
    assert.deepEqual(facts({ since: AT, ended: LATER, endedBy: "plan-accepted", to: "branch", event }), [
      `last event plan-accepted ${LATER}`,
      `since ${AT}`,
      `ended ${LATER} by plan-accepted`,
      "then Branch",
    ]);
    assert.deepEqual(facts({ ended: LATER, held: true, endedBy: "halted" }), [
      `ended, waiting on you ${LATER} by halted`,
    ]);
    assert.deepEqual(facts({ ended: LATER, held: true, endedBy: "halted", outage: "a cut" }), [`ended ${LATER}`]);
    assert.deepEqual(facts({ to: "plan", event: { name: "x" } }), ["last event x", "ended not recorded"]);
  });

  it("draws the parts of a visit", () => {
    const visit = {
      since: AT,
      ended: LATER,
      detail: "It went `well`",
      asked: [{ text: "Now?", answered: LATER, step: "plan" }],
      open: [{ text: "Later", raised: "plan" }],
    };
    const key = `wip/steps/plan/visit/${AT}`;
    const tab = finished("plan", [visit]);
    assert.deepEqual(keys(at(key, tab)), [
      `${key}/body`,
      `${key}/asked`,
      `${key}/detail`,
      `${key}/open`,
      `${key}/facts`,
    ]);
    assert.equal(wordsOf(at(`${key}/asked/count`, tab)), "Asked at the halt: 1 of 1 question answered");
    assert.equal(wordsOf(at(`${key}/open/count`, tab)), "1 open point when it ended");
    const sized = `wip/steps/sizing/visit/${AT}`;
    assert.equal(keys(at(sized, finished("sizing", [visit]))).includes(`${sized}/detail`), false);
  });

  it("draws the parts of the first Tab", () => {
    const event = { name: "plan-stage", at: AT };
    const open = [{ text: "Later" }, { text: "Past", resolved: true }];
    const asked = [{ text: "Now?", step: "plan" }];
    const documents = [{ path: "architecture.md" }, { path: "plan-core.md" }];
    const now = first({ step: "plan", detail: "At work", since: AT, event, open, asked }, { documents });
    assert.deepEqual(keys(now), ["wip/now/latest", "wip/now/asked", "wip/now/body", "wip/now/open", "wip/now/facts"]);
    assert.equal(wordsOf(at("wip/now/latest", now)), "Now At work");
    assert.deepEqual(at("wip/now/latest/mark", now).marks, [{ kind: "FullPulse" }]);
    assert.equal(wordsOf(at("wip/now/asked/count", now)), "Asked at the halt: 0 of 1 question answered · 1 waiting");
    assert.deepEqual(lines(at("wip/now/open", now)), ["1 open point", "! open Later"]);
    assert.deepEqual(lines(at("wip/now/facts", now)), [
      `last event plan-stage ${AT}`,
      `since ${AT}`,
      "next Branch",
      "plan plan-core.md",
    ]);
    const halted = { step: "halted", resume: "plan", since: AT, detail: "Stopped" };
    assert.deepEqual(keys(first(halted)), ["wip/now/body", "wip/now/facts"]);
    const waiting = first({ ...halted, waitingOn: "a word" });
    assert.deepEqual(at("wip/now/latest/mark", waiting).marks, [{ kind: "Ring" }]);
    assert.equal(lines(at("wip/now/facts", waiting))[0], `waiting since ${AT}`);
    const interview = first({ step: "interview", interview: [{ text: "Which?" }] });
    assert.deepEqual(keys(interview), ["wip/now/body", "wip/now/facts"]);
  });

  it("draws the facts a step has of its own", () => {
    const rows = [{ id: "a", asBuilt: { changes: [{ what: "x" }] } }, { id: "b" }];
    /** @param {string} step @param {object} [fields] */
    const facts = (step, fields = {}) => lines(at("wip/now/facts", first({ step }, { branch: "feat/x", ...fields })));
    assert.deepEqual(facts("branch"), ["next Implementation", "branch feat/x"]);
    assert.deepEqual(facts("implementation", { rows }), ["next Quality Review", "deviations 1 recorded"]);
    assert.deepEqual(facts("implementation", { rows: [{ id: "a" }] })[1], "deviations 0 recorded");
    assert.deepEqual(facts("implementation"), ["next Quality Review"]);
    const documents = [{ path: "plan.md" }];
    assert.deepEqual(facts("implementation", { documents }), ["next Quality Review", "plan plan.md"]);
    assert.deepEqual(facts("plan", { rows }), ["next Branch"]);
    assert.deepEqual(facts("remediation", { documents, rows }), [
      "next Quality Review: the next review",
      "deviations 1 recorded",
    ]);
    assert.deepEqual(keys(first({ step: "implementation" }, { asBuilt: { pr: 7 } })), [
      "wip/now/body",
      "wip/now/facts",
    ]);
    /** @param {object} live */
    const unit = (live) =>
      unitScopeOf({
        kind: "tracking",
        documents: [{ path: "plan.md" }],
        wip: { step: "implementation", current: ["a.asBuilt"], line: { name: "one-branch" } },
        rows: [{ id: "a", unit: { n: 1, live } }],
      });
    const building = stepTabs(unit({ step: "implementation", deviations: 2 }));
    assert.deepEqual(lines(at("wip/unit/a/now/facts", building)), ["next Quality Review", "deviations 2 recorded"]);
    const documented = stepTabs(unit({ step: "document" }));
    assert.deepEqual(lines(at("wip/unit/a/now/facts", documented)), ["next Landing"]);
    const branching = stepTabs(unit({ step: "branch", branch: "feat/u" }));
    assert.deepEqual(lines(at("wip/unit/a/now/facts", branching)), ["next Implementation", "branch feat/u"]);
  });

  it("draws how the board landed", () => {
    const asBuilt = {
      pr: 7,
      merge: SHA,
      version: "1.2.0",
      at: LATER,
      date: "2026-10-01",
      into: "feat/x",
      landedWith: [34, 43],
    };
    const landing = { pr: 9, merge: "fedcba9876543210", version: "2.0.0", date: "2026-10-02" };
    const landed = first({ step: "landed", detail: "Merged", landing }, { asBuilt });
    assert.deepEqual(keys(landed), ["wip/now/detail", "wip/now/landing"]);
    assert.deepEqual(lines(at("wip/now/landing", landed)), [
      "pull request PR #7",
      `merge ${SHA}`,
      "ships as 1.2.0",
      `landed ${LATER}`,
      "into feat/x",
      "landed together with #34 #43",
    ]);
    assert.deepEqual(at("wip/now/landing/merge/code", landed).action, {
      kind: "openLink",
      href: `https://github.com/o/r/commit/${SHA}`,
    });
    assert.deepEqual(lines(at("wip/now/landing", first({ step: "landed", landing }, { asBuilt: { sha: SHA } }))), [
      "pull request PR #9",
      "merge fedcba9876543210",
      "ships as 2.0.0",
      "landed 2026-10-02",
    ]);
    /** @param {object} asBuilt */
    const facts = (asBuilt) => lines(at("wip/now/landing", first({ step: "landed", landing }, { asBuilt })));
    assert.deepEqual(facts({ pr: 7, date: "2026-10-01" }), ["pull request PR #7", "landed 2026-10-01"]);
    assert.deepEqual(facts({ merge: SHA }), [`merge ${SHA}`]);
    const named = at("wip/now/landing/merge/code", first({ step: "landed" }, { asBuilt: { merge: "main" } }));
    assert.deepEqual([wordsOf(named), named.action], ["main", undefined]);
    assert.deepEqual(keys(first({ step: "landed", since: AT }, { asBuilt })), ["wip/now/landing"]);
    const closed = { kind: "tracking", closed: { at: AT } };
    assert.deepEqual(lines(at("wip/now/landing", first({ step: "landed" }, closed))), [
      `closed ${AT} every sub-issue closed, no merge of its own`,
    ]);
    assert.deepEqual(lines(at("wip/now/landing", first({ step: "landed" }, { ...closed, spans: "repos" }))), [
      `closed ${AT} every unit closed, no merge of its own`,
    ]);
    assert.deepEqual(lines(at("wip/now/landing", first({ step: "landed" }, { ...closed, closed: {} }))), [
      "closed every sub-issue closed, no merge of its own",
    ]);
  });

  it("draws no Tabs for a cancelled or unstarted run", () => {
    assert.equal(tabsOf({ step: "cancelled" }), undefined);
    assert.equal(tabsOf({}, { status: "planned" }), undefined);
  });

  it("says what follows a step", () => {
    /** @param {object} wip @param {object} [fields] */
    const next = (wip, fields) => wordsOf(at("wip/now/facts/next/text", first(wip, fields)));
    const tracking = { kind: "tracking" };
    assert.equal(next({ step: "document" }, tracking), "Landing");
    assert.equal(
      next({ step: "document", line: { name: "one-branch", into: "feat/x" } }, tracking),
      "Landing: the tracking issue's own land, which merges the branch feat/x into the default branch",
    );
    const fixing = { step: "remediation", remediation: { pass: 1, route: "on-the-spot" } };
    assert.equal(next(fixing), "Document (no additional review)");
  });
});
