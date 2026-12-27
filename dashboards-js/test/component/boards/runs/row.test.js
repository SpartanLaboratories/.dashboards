// Holds src/boards/runs/row.js: a Row's six Cells and what each holds, its state Pill with its mark, a tracking
// issue's progress, and the Row of an issue the board has no Row for.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { bareRow, issueRow } from "../../../../src/boards/runs/row.js";
import { ROW_STATES } from "../../../../src/boards/runs/states.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/**
 * The Row of the first issue of a board.
 * @param {object} fields  the Row's
 * @param {object} [board]  the board's own; its rows stand after the Row
 */
function drawn(fields, board = {}) {
  const { rows = [], ...rest } = /** @type {{ readonly rows?: readonly object[] }} */ (board);
  const { model, forest, place } = boardOf({ rows: [{ issue: 1, ...fields }, ...rows], ...rest });
  const [node] = forest.nodes;
  assert.ok(node?.row !== undefined);
  return issueRow({ ...node, row: node.row }, model, place);
}

/**
 * The lines of a Row's Cell, or undefined for one left out.
 * @param {BoardElement} row
 * @param {string} column
 */
function cell(row, column) {
  const found = "children" in row ? row.children?.find((one) => "text" in one && one.text === column) : undefined;
  return found && lines(found);
}

/** @param {object} fields @param {object} [board] */
const states = (fields, board) => cell(drawn(fields, board), "State");

/** @param {object} fields */
function marks(fields) {
  const row = drawn(fields);
  return elementsOf(row).flatMap(({ key, marks = [] }) =>
    marks.map((mark) => `${key} ${mark.kind} ${"tone" in mark ? mark.tone : ""}`),
  );
}

describe("src/boards/runs/row.js", () => {
  it("holds six Cells in order, each one with nothing to hold left out", () => {
    const full = drawn(
      {
        title: "The `index`",
        status: "building",
        system: "a",
        systemName: "Vault",
        board: "1-a/dashboard.html",
        detail: "At `x`.",
        qa: [{ pass: 1, verdict: "approved" }],
        waitsOn: [{ issue: 2 }],
        blocks: [{ issue: 3 }],
      },
      { systems: [{ slug: "a", slot: 4 }] },
    );
    assert.deepEqual(keys(full), [
      "runs/#1/issue",
      "runs/#1/state",
      "runs/#1/now",
      "runs/#1/reviews",
      "runs/#1/waits-on",
      "runs/#1/blocks",
    ]);
    assert.deepEqual("children" in full && full.children?.map((one) => "text" in one && one.text), [
      "Issue",
      "State",
      "Now",
      "Quality Reviews",
      "Depends on",
      "Blocks · enables",
    ]);
    const { children, ...own } = full;
    assert.deepEqual(own, {
      kind: "Row",
      key: "runs/#1",
      tone: "system-4",
      subject: "o/r#1",
      action: { kind: "openBoard", board: "o/r/docs/plans/1-a/plan.json" },
      text: "The index",
    });
    assert.deepEqual(keys(drawn({})), ["runs/#1/issue", "runs/#1/state"]);
    assert.equal(drawn({}).text, "#1");
    assert.equal(drawn({}).action, undefined);
  });

  it("is called by the Row's title, else its group's, else the roadmap's, else its number", () => {
    const groups = [{ key: "a", issue: 1, title: "The `group`" }];
    const entry = { roadmap: [{ issue: 1, title: "The `entry`" }] };
    const item = { roadmap: [{ issue: 9, items: [{ issue: 1, title: "The `item`" }] }] };
    assert.equal(drawn({ title: "The `Row`" }, { groups, ...entry }).text, "The Row");
    assert.equal(drawn({}, { groups, ...entry }).text, "The group");
    assert.equal(drawn({}, entry).text, "The entry");
    assert.equal(drawn({}, item).text, "The item");
    assert.equal(drawn({}).text, "#1");
  });

  it("names the issue, its system, and what it is part of or a fix to", () => {
    assert.deepEqual(cell(drawn({ parent: 9, fixOf: 4 }), "Issue"), [
      "#1 no system recorded",
      "part of #9",
      "fix to #4",
    ]);
    const under = drawn({ parent: 9, systemName: "Old", system: "a", systemArchived: true }, {
      rows: [{ issue: 9 }],
      systems: [{ slug: "a", slot: 1, status: "archived" }],
    });
    assert.deepEqual(cell(under, "Issue"), ["#1 Old ⊟ archived"], "the tree says what it is part of");
    assert.equal(under.tone, undefined);
    const number = at("runs/#1/issue/number", drawn({ title: "A", board: "1-a/dashboard.html" }));
    assert.deepEqual(number.action, { kind: "openLink", href: "https://github.com/o/r/issues/1" });
  });

  it("shows each state in a Pill, a Row not started dashed", () => {
    for (const [status, look] of Object.entries(ROW_STATES)) {
      const row = drawn({ status });
      const dashed = ["next", "not-started", "no-board"].includes(status);
      assert.equal(wordsOf(at("runs/#1/state/pill", row)), `${look.glyph} ${look.word}`);
      assert.equal(at("runs/#1/state/pill", row).state, dashed ? "planned" : undefined);
      assert.equal(row.state, dashed ? "planned" : undefined);
    }
    assert.deepEqual(states({ status: "landed", closed: true }), ["✓ closed"]);
    assert.deepEqual(states({ status: "landed", landed: { into: "feat/x" } }), ["✓ landed into feat/x"]);
  });

  it("marks what is at work, what waits on a person and what is up next", () => {
    const pill = "runs/#1/state/pill";
    const board = "1-a/dashboard.html";
    assert.deepEqual(marks({ status: "building", active: true }), [`${pill} FullPulse accent`]);
    assert.deepEqual(marks({ status: "next" }), [`${pill} Ring accent`]);
    assert.deepEqual(marks({ status: "halted", board }), [`${pill} Ring accent`]);
    assert.deepEqual(marks({ status: "escalated", parent: 2 }), [`${pill} Ring accent`]);
    assert.deepEqual(marks({ status: "halted", active: true, board }), [`${pill} FullPulse accent`]);
    assert.deepEqual(marks({ status: "halted" }), []);
    assert.deepEqual(marks({ status: "building" }), []);
    const chain = { total: 1 };
    assert.deepEqual(marks({ status: "halted", board, active: true, chain }), [`${pill} Ring accent`]);
    assert.deepEqual(marks({ status: "building", board, active: true, chain }), []);
  });

  it("shows a tracking issue's progress in place of its Pill, save one stopped or cancelled", () => {
    /** @param {object} chain */
    const progress = (chain) => lines(at("runs/#1/state/chain", drawn({ status: "building", chain })));
    const current = [
      { issue: 12, step: "remediation", route: "re-plan-then-remediation" },
      { issue: 5, repo: "o/lib", step: "halted" },
      { slug: "third", step: "escalated" },
      { issue: 13, step: "cancelled" },
      { issue: 14 },
    ];
    const next = { slug: "later", blockedBy: [{ issue: 12 }, { unit: 5, slug: "export" }, { unit: 6 }] };
    assert.deepEqual(progress({ total: 6, landed: 1, dropped: 1, left: 2, current, next }), [
      "1 of 6 landed",
      "#12 in progress (Resolution)",
      "lib#5 waiting on you",
      "third escalated",
      "#13 run cancelled",
      "#14 in progress",
      "later up next blocked by #12 export unit 6",
      "1 dropped · 2 left for later",
    ]);
    assert.deepEqual(progress({ total: 2, next: { issue: 3 } }), ["0 of 2 landed", "#3 up next"]);
    assert.deepEqual(progress({ total: 6, landed: 6, done: true, current, next }), ["landed · 6 of 6"]);
    assert.deepEqual(progress({ total: 6, landed: 5, done: true, closed: true, deferred: 1 }), [
      "closed · 5 of 6",
      "1 deferred",
    ]);
    assert.deepEqual(progress({ total: 1, planned: true, next }), ["planned · 1 unit"]);
    assert.deepEqual(progress({ planned: true }), ["planned · no units yet"]);
    for (const status of Object.keys(ROW_STATES)) {
      const stopped = ["halted", "escalated", "abandoned"].includes(status);
      const pills = keys(at("runs/#1/state", drawn({ status, chain: {} }))).filter((key) => key.endsWith("/pill"));
      assert.equal(pills.length, stopped ? 1 : 0, status);
    }
  });

  it("says what holds up the unit up next, its impact, its pull request, its step and its branch", () => {
    assert.deepEqual(states({ status: "next", blockedBy: [{ issue: 12 }, { unit: 5 }] }), [
      "→ next · not started",
      "UP NEXT ⊘ blocked by #12 unit 5",
    ]);
    assert.deepEqual(states({ status: "building", blockedBy: [{ issue: 12 }] }), ["● building"]);
    assert.deepEqual(states({ status: "building", reconciliation: { state: "partial", landed: 1, total: 6 } }), [
      "● building",
      "◐ impact partly reconciled · 1 of 6",
    ]);
    assert.deepEqual(states({ reconciliation: { state: "partial" } })?.[1], "◐ impact partly reconciled");
    assert.deepEqual(states({ reconciliation: { state: "planned", landed: 1, total: 6 } })?.[1], "… impact planned");
    const asked = { pass: 1, verdict: "changes-requested", route: "re-plan-then-remediation" };
    assert.deepEqual(
      states({
        status: "building",
        tracker: { pr: { number: 52, state: "OPEN" } },
        step: "remediation",
        qa: [asked, { pass: 2, verdict: "approved", route: "on-the-spot" }],
        branch: "feat/x",
      }),
      ["● building", "PR #52 open", "step Resolution", "branch feat/x"],
    );
    assert.equal(states({ tracker: { pr: { number: 52, state: "MERGED" } } })?.[1], "PR #52 merged");
    assert.equal(states({ tracker: { pr: { state: "OPEN" } } })?.length, 1);
  });

  it("says what the run is at, and its landing", () => {
    assert.deepEqual(cell(drawn({ detail: "At `x`.", landed: { pr: 5, version: "1.0", date: "2027-01-02" } }), "Now"), [
      "At x .",
      "PR #5 1.0 2027-01-02",
    ]);
    const landed = drawn({ landed: { date: "2027-01-02T03:04:05Z" } });
    assert.deepEqual(at("runs/#1/now/landed/date", landed), {
      kind: "Text",
      key: "runs/#1/now/landed/date",
      time: "2027-01-02T03:04:05Z",
      role: "caption",
    });
    assert.equal(cell(drawn({ landed: {} }), "Now"), undefined);
  });

  it("shows each review with its verdict, its fix in place and its findings", () => {
    const qa = [
      { pass: 1, verdict: "changes-requested", inPlace: "fixed", findings: { code: 2 } },
      { pass: 2, verdict: "changes-requested", inPlace: "fixing" },
      { pass: 3, verdict: "running", findings: { code: 1 } },
    ];
    assert.deepEqual(cell(drawn({ qa, qaMax: 3 }), "Quality Reviews"), [
      "✕ Quality Review 1 · changes requested ✎ fixed in place · no additional review 2 findings (2 code)",
      "✕ Quality Review 2 · changes requested ✎ fixing in place · no additional review findings not recorded",
      "… Quality Review 3 · in progress",
      "of at most 3",
    ]);
    assert.equal(cell(drawn({ qaMax: 3 }), "Quality Reviews"), undefined);
    assert.deepEqual(cell(drawn({ status: "landed", qa: [{ pass: 1, verdict: "running" }] }), "Quality Reviews"), [
      "– Quality Review 1 · no verdict recorded",
    ]);
  });

  it("shows a dependency's build state and its locality, each alone or both", () => {
    const closed = { state: "CLOSED", stateReason: "COMPLETED" };
    const row = drawn({
      waitsOn: [
        { issue: 2, build: "clear", ...closed },
        { issue: 3, build: "blocking", locality: null, why: "because", via: "#9" },
        { issue: 4, locality: "external-them", via: "#9" },
        { issue: 5, repo: "o/lib", build: "pre-built", ...closed },
        { issue: 6, build: "clear", locality: null, state: "CLOSED", stateReason: "DUPLICATE" },
        { issue: 7, locality: null },
      ],
    });
    assert.deepEqual(cell(row, "Depends on"), [
      "#2 ✓ clear ⌂ repo",
      "#3 ⊘ blocking because",
      "#4 ↗ external · them a duplicate: the state of #9",
      "lib#5 ◼ pre-built ◇ org closed",
      "#6 ✓ clear closed · duplicate",
      "#7",
    ]);
    assert.deepEqual(at("runs/#1/waits-on/#2/state", row), {
      kind: "DualStatePill",
      key: "runs/#1/waits-on/#2/state",
      first: { text: "clear", glyph: "✓", tone: "good" },
      second: { text: "repo", glyph: "⌂", tone: "locality-repository" },
    });
    assert.equal(at("runs/#1/waits-on/#3/state", row).kind, "Pill");
    assert.deepEqual(at("runs/#1/waits-on/#4/state", row), {
      kind: "Tag",
      key: "runs/#1/waits-on/#4/state",
      tone: "locality-external",
      text: "↗ external · them",
    });
    assert.equal(at("runs/#1/waits-on/o/lib#5", row).kind, "Group");
  });

  it("shows what a Row holds up or lets go ahead", () => {
    const blocks = [{ issue: 2 }, { issue: 3, repo: "o/lib", hold: "enables", state: "CLOSED" }];
    assert.deepEqual(cell(drawn({ blocks }), "Blocks · enables"), ["#2 ⊘ blocks", "lib#3 → enables closed"]);
  });

  it("makes the Row of an issue with none from the tracker", () => {
    /** @param {object} item @param {readonly object[]} [rows] */
    const bare = (item, rows = []) => {
      const { forest, place } = boardOf({ rows, roadmap: [{ issue: 9, items: [{ issue: 2, ...item }] }] });
      const node = forest.nodes.find(({ number, row }) => number === 2 && row === undefined);
      assert.ok(node !== undefined);
      return bareRow(node, place);
    };
    const open = bare({ title: "Two", state: "OPEN" });
    assert.deepEqual(open, {
      kind: "Row",
      key: "runs/#2",
      state: "planned",
      subject: "o/r#2",
      text: "Two",
      children: [
        {
          kind: "Cell",
          key: "runs/#2/issue",
          text: "Issue",
          children: [
            {
              kind: "Chip",
              key: "runs/#2/issue/number",
              action: { kind: "openLink", href: "https://github.com/o/r/issues/2" },
              text: "#2",
            },
          ],
        },
        {
          kind: "Cell",
          key: "runs/#2/state",
          text: "State",
          children: [{ kind: "Pill", key: "runs/#2/state/pill", state: "planned", text: "not started", glyph: "…" }],
        },
      ],
    });
    assert.deepEqual(cell(bare({ state: "OPEN" }, [{ issue: 3, parent: 2 }]), "State"), ["open"]);
    assert.deepEqual(cell(bare({ state: "CLOSED" }), "State"), ["closed"]);
    assert.deepEqual(cell(bare({ state: "CLOSED", stateReason: "NOT_PLANNED" }), "State"), ["⊖ closed · not planned"]);
    assert.deepEqual(cell(bare({ state: "CLOSED", stateReason: "DUPLICATE" }), "State"), ["⊜ closed · duplicate"]);
    assert.equal(cell(bare({}), "State"), undefined);
    const other = bare({ repo: "o/lib" });
    assert.deepEqual([other.key, other.text, other.subject], ["runs/o/lib#2", "lib#2", "o/lib#2"]);
  });

  it("stands under the keys, the repository and the boards of its place", () => {
    const { model, forest } = boardOf({
      rows: [
        { issue: 1, title: "A", detail: "#2", blocks: [{ issue: 3 }], fixOf: 4, chain: { current: [{ issue: 5 }] } },
      ],
    });
    const [node] = forest.nodes;
    assert.ok(node?.row !== undefined);
    /** @type {import("../../../../src/elements/types.js").Action} */
    const action = { kind: "openFile", path: "a.html" };
    const row = issueRow({ ...node, row: node.row }, model, { prefix: "org/p/q/", repo: "p/q", boardOf: () => action });
    assert.ok(elementsOf(row).every(({ key }) => key.startsWith("org/p/q/#1")));
    assert.equal(row.subject, "p/q#1");
    assert.deepEqual(row.action, action);
    assert.deepEqual(at("org/p/q/#1/now/detail/1", row).action, action);
  });
});
