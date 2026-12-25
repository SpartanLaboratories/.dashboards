// Holds src/boards/work-board/runs.js: what the Tab Runs holds and in which order, its tree, and its Legends, each of
// what the Tab drew alone.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { runsTab } from "../../../../src/boards/work-board/runs.js";
import { at, boardOf, elementsOf, keys, lines, wordsOf } from "./models.js";

/** @param {object} [fields] */
function tabOf(fields) {
  const { model, forest, place } = boardOf(fields);
  return runsTab(model, forest, place);
}

/**
 * The words of a Legend's entries.
 * @param {string} name
 * @param {readonly object[]} rows
 * @param {object} [fields]
 * @returns {readonly string[] | undefined}  undefined where the Legend is left out
 */
function legend(name, rows, fields) {
  const found = tabOf({ rows, ...fields }).children?.find(({ key }) => key === `runs/legend/${name}`);
  return found && lines(found);
}

describe("src/boards/work-board/runs.js", () => {
  it("holds its heading, its lede, the flow, the tree and its Legends in order", () => {
    const tab = tabOf({ rows: [{ issue: 1, status: "building", chain: { units: [{ n: 1 }] } }, { issue: 2 }] });
    assert.deepEqual(keys(tab), [
      "runs/heading",
      "runs/lede",
      "flow",
      "runs/tree",
      "runs/units",
      "runs/legend/states",
    ]);
    assert.deepEqual(lines(tab).slice(0, 2), [
      "Every run, as a tree of its sub-issue chain in landing order, then the rest by age",
      "Regenerated at each landing, so it may lag; a run's live state is on its own board.",
    ]);
    assert.equal(
      wordsOf(at("runs/lede", tabOf({ live: {} }))),
      "Each run read from its freshest board across the worktrees; regenerated at every event, never committed.",
    );
    const { children, ...own } = tab;
    assert.deepEqual(own, { kind: "Tab", key: "tab/runs", text: "Runs" });
  });

  it("says so where no run is recorded, the tracker's issues still drawn", () => {
    assert.deepEqual(keys(tabOf()), ["runs/heading", "runs/lede", "runs/none"]);
    assert.equal(wordsOf(at("runs/none", tabOf())), "No runs recorded yet.");
    const tab = tabOf({ roadmap: [{ issue: 5, state: "OPEN" }] });
    assert.deepEqual(keys(tab), ["runs/heading", "runs/lede", "runs/tree", "runs/none", "runs/legend/states"]);
  });

  it("puts a group's heading before its first root alone, for a group with a title, no issue and a root", () => {
    const groups = [
      { key: "a", issue: 1, title: "One" },
      { key: "b", title: "The rest" },
      { key: "c" },
      { key: "d", title: "Empty" },
    ];
    const rows = [
      { issue: 1, group: "a" },
      { issue: 2, group: "b" },
      { issue: 3, group: "b" },
      { issue: 4, group: "c" },
    ];
    const tree = at("runs/tree", tabOf({ groups, rows }));
    assert.deepEqual(keys(tree), ["runs/#1", "runs/group/b", "runs/#2", "runs/#3", "runs/#4"]);
    assert.deepEqual(at("runs/group/b", tree), {
      kind: "Text",
      key: "runs/group/b",
      text: "The rest",
      role: "heading",
    });
  });

  it("draws an issue as its Row, its units and what stands below it", () => {
    const rows = [
      {
        issue: 1,
        status: "building",
        chain: { units: [{ n: 1, name: "One", state: "done" }, { n: 2, state: "current" }, { n: 3 }] },
      },
      { issue: 2, parent: 1, status: "landed", title: "Two" },
      { issue: 3, status: "landed" },
      { issue: 4, parent: 3, status: "landed", title: "Four" },
    ];
    const tree = at("runs/tree", tabOf({ rows }));
    assert.deepEqual(keys(tree), [
      "runs/#1",
      "runs/#1/units",
      "runs/#1/below",
      "runs/#3",
      "runs/#3/units",
      "runs/#3/below",
    ]);
    assert.deepEqual(at("runs/#1/units", tree), {
      kind: "StepBar",
      key: "runs/#1/units",
      steps: [
        { key: "runs/#1/units/unit-1", text: "One", status: "done" },
        { key: "runs/#1/units/unit-2", status: "current" },
        { key: "runs/#1/units/unit-3" },
      ],
    });
    const below = at("runs/#1/below", tree);
    assert.ok(below.kind === "Disclosure");
    assert.deepEqual([below.text, below.open, keys(below)], ["1 sub-issue · 1 landed", true, ["runs/#2"]]);
    const closed = at("runs/#3/below", tree);
    assert.equal("open" in closed && closed.open, false);
    assert.deepEqual(at("runs/#3/units", tree), {
      kind: "StepBar",
      key: "runs/#3/units",
      steps: [{ key: "runs/#3/units/#4", text: "Four", status: "done" }],
    });
  });

  it("explains the states its Pills show", () => {
    assert.deepEqual(legend("states", [{ issue: 1, status: "building", active: true }]), ["● building"]);
    const rows = [
      { issue: 1, status: "in-progress" },
      { issue: 2, status: "landed" },
      { issue: 3, status: "not-planned" },
      { issue: 4, status: "building", chain: {} },
      { issue: 5, status: "next" },
    ];
    assert.deepEqual(legend("states", rows, { roadmap: [{ issue: 6, state: "OPEN" }] }), [
      "✓ landed",
      "→ next · not started",
      "… not started",
      "▸ in progress, no board: a branch or an open pull request refers to it",
      "⊖ closed · not planned, no board: closed on the tracker as not planned",
      "dashed: not started",
    ]);
    const into = { issue: 1, status: "landed", landed: { into: "feat/x" } };
    assert.deepEqual(legend("states", [into]), [
      "✓ landed into <branch>, a unit merged into its tracking issue's branch, which reaches the default branch in " +
        "one merge at the end",
    ]);
    assert.equal(legend("states", [{ issue: 4, status: "building", chain: {} }]), undefined);
    const samples = at("runs/legend/states", tabOf({ rows: [{ issue: 1 }] }));
    assert.deepEqual(at("runs/legend/states/no-board/sample", samples), {
      kind: "Box",
      key: "runs/legend/states/no-board/sample",
      state: "planned",
    });
  });

  it("explains the reviews, and their findings only where a count stands", () => {
    const findings = { pass: 1, verdict: "changes-requested", route: "on-the-spot", findings: { code: 0 } };
    const rows = [
      { issue: 1, status: "building", step: "remediation", qa: [findings] },
      { issue: 2, status: "building", step: "qa" },
      {
        issue: 3,
        status: "landed",
        qa: [
          { pass: 1, verdict: "running" },
          { pass: 2, verdict: "approved", inPlace: "x" },
        ],
      },
    ];
    assert.deepEqual(legend("reviews", rows), [
      "✓ approved, a review verdict, by its Quality Review number",
      "✕ changes requested, a review verdict, by its Quality Review number",
      "… in progress, the review running now, by its Quality Review number",
      "– no verdict recorded, a review recorded as running on a board that has landed or was cancelled: no verdict " +
        "on record, by its Quality Review number",
      "✎ fixed in place · no additional review, the findings were fixed on the spot, and no additional review ran",
      "✎ fixing in place · no additional review, the findings are being fixed on the spot; " +
        "no additional review will run",
    ]);
    const caption = "runs/legend/findings";
    assert.equal(
      wordsOf(at(caption, tabOf({ rows }))),
      "n findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by " +
        "severity (minor, other), then by kind (documentation, test, code)",
    );
    const without = [
      {
        issue: 1,
        qa: [
          { pass: 1, verdict: "approved" },
          { pass: 2, verdict: "running", findings: { code: 1 } },
        ],
      },
    ];
    assert.ok(!keys(tabOf({ rows: without })).includes(caption));
    assert.equal(legend("reviews", [{ issue: 1 }]), undefined);
  });

  it("explains the dependencies, the holds and what blocks the unit up next", () => {
    const waitsOn = [
      { issue: 2, build: "blocking" },
      { issue: 3, build: "dropped", locality: "external-x", why: "because" },
      { issue: 4, locality: "local-parent-org" },
    ];
    const rows = [
      { issue: 1, status: "next", waitsOn, blocks: [{ issue: 5 }], blockedBy: [{ issue: 2 }] },
      { issue: 6, status: "landed", blocks: [{ issue: 5 }], blockedBy: [{ issue: 2 }] },
    ];
    assert.deepEqual(legend("dependencies", rows), [
      "⊘ blocking, a dependency's build state: its code is not merged yet",
      "✕ dropped, a dependency's build state: closed as not planned: its code will never arrive, and the plan needs " +
        "another look",
      "⌂ repo, a dependency's locality: this repository",
      "△ parent org, a dependency's locality: a repository of the parent organization",
      "↗ external · name, a dependency's locality: outside both organizations, named by its owner",
      "a dependency with no build state or locality drawn: no rule fits",
      "⊘ blocks, this issue is still open: it holds these issues up",
      "→ enables, this issue is done: these issues can go ahead",
      "⊘ blocked by #n, a blocker of the next unit has not landed",
    ]);
    assert.equal(legend("dependencies", [{ issue: 6, blockedBy: [{ issue: 2 }] }]), undefined);
  });

  it("explains the marks and the impacts drawn", () => {
    const rows = [
      { issue: 1, status: "building", active: true, reconciliation: { state: "partial", landed: 1, total: 2 } },
      { issue: 2, status: "halted", parent: 9 },
      { issue: 3, status: "next", chain: {}, reconciliation: { state: "planned" } },
    ];
    assert.deepEqual(legend("marks", rows), [
      "FullPulse, breathing: being worked on now",
      "Ring alone, still: being worked on, paused while the run waits on you",
      "UP NEXT still outer Ring: the next unit, not started",
    ]);
    const tab = tabOf({ rows });
    assert.deepEqual(at("runs/legend/marks/active/sample", tab).marks, [{ kind: "FullPulse", tone: "accent" }]);
    assert.deepEqual(at("runs/legend/marks/held/sample", tab).marks, [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(legend("impact", rows), [
      "… impact planned, the plan's impact, nothing reconciled yet",
      "◐ impact partly reconciled, changes recorded as the work lands",
    ]);
    assert.equal(legend("marks", [{ issue: 1, status: "halted" }]), undefined);
    assert.equal(legend("impact", [{ issue: 1 }]), undefined);
  });

  it("gives each element a key of its own", () => {
    const rows = [{ issue: 1, waitsOn: [{ issue: 2 }, { issue: 2, repo: "o/lib" }] }, { issue: 2, parent: 1 }];
    const all = elementsOf(tabOf({ rows, roadmap: [{ issue: 1, items: [{ issue: 2, repo: "o/lib" }] }] }));
    assert.equal(new Set(all.map(({ key }) => key)).size, all.length);
  });
});
