// Holds src/boards/plan-board/design.js: the head of the columns, the order of the groups, why there is no Row, what
// each Cell of a Row holds, and what is marked, each with its words written out.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { builtMarks, designTab, noneWords } from "../../../../src/boards/plan-board/design.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

const COLUMNS = ["name", "gap", "considered", "verdict", "built"];

/** @param {object} fields */
const tabOf = (fields) => designTab(boardOf(fields));

/** @param {import("../../../../src/elements/types.js").TabElement} tab @param {string} key */
const marksAt = (tab, key) => at(key, tab).marks ?? [];

/** @param {import("../../../../src/elements/types.js").TabElement} tab */
const markedKeys = (tab) =>
  elementsOf(at("design/rows", tab))
    .filter(({ marks }) => marks !== undefined)
    .map(({ key }) => key);

describe("src/boards/plan-board/design.js", () => {
  it("heads the columns", () => {
    const tab = tabOf({
      milestones: [
        { column: "gap", label: "Gaps of `main`", date: "2026-10-01", ref: "plan.md" },
        { column: "gap", label: "a later one" },
        { column: "built", label: "Built" },
      ],
    });
    assert.equal(tab.key, "tab/design");
    assert.equal(tab.text, "Design");
    assert.equal(
      wordsOf(at("design/lede", tab)),
      "Choose a Row, an option or a statement's § reference for its detail and the section that holds the rest.",
    );
    const head = at("design/head", tab);
    assert.ok(head.kind === "Row");
    assert.equal(head.action, undefined);
    assert.deepEqual(
      keys(head),
      COLUMNS.map((name) => `design/head/${name}`),
    );
    assert.deepEqual(lines(head), [
      "Row",
      "Gap What was missing or wrong at the baseline Gaps of main 2026-10-01 plan.md",
      "Considered Every option weighed, each with its verdict",
      "Verdict The decision and its defence, or why the gap stays",
      "As built What exists now, and every change from the verdict Built",
    ]);
    assert.deepEqual(at("design/head/name", tab), { kind: "Cell", key: "design/head/name", text: "Row" });
    assert.deepEqual(keys(at("design/head/gap", tab)), ["design/head/gap/question", "design/head/gap/milestone"]);
    assert.deepEqual(keys(at("design/head/gap/milestone", tab)), [
      "design/head/gap/milestone/label",
      "design/head/gap/milestone/date",
      "design/head/gap/milestone/ref",
    ]);
  });

  it("says what has come of a column with no milestone", () => {
    /** @param {object} fields @param {string} column */
    const said = (fields, column) => lines(at(`design/head/${column}`, tabOf(fields))).slice(1);
    assert.deepEqual(said({}, "built"), ["not landed"]);
    assert.deepEqual(said({ status: "built" }, "built"), []);
    assert.deepEqual(said({}, "gap"), []);
    const foundation = { considered: true };
    assert.deepEqual(said({ foundation }, "gap"), ["being written"]);
    assert.deepEqual(said({ foundation }, "considered"), ["being written"]);
    assert.deepEqual(said({ foundation }, "verdict"), []);
    assert.deepEqual(said({ foundation: {} }, "considered"), []);
    assert.deepEqual(said({ foundation, status: "built" }, "gap"), []);
    const heads = lines(at("design/head", tabOf({ kind: "tracking" })));
    assert.deepEqual(
      heads.map((words) => words.split(" ")[0]),
      ["Unit", "Gap", "Considered", "Verdict", "As"],
    );
  });

  it("marks a column at work on its head", () => {
    const working = tabOf({ rows: [{ id: "a" }], wip: { step: "plan", current: ["verdict"] } });
    assert.deepEqual(markedKeys(working), ["design/head/verdict", "design/row/a/considered"]);
    assert.deepEqual(marksAt(working, "design/head/verdict"), [{ kind: "FullPulse", tone: "accent" }]);
    const held = tabOf({ wip: { step: "halted", resume: "plan", current: ["verdict"] } });
    assert.deepEqual(marksAt(held, "design/head/verdict"), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(markedKeys(tabOf({ foundation: {} })), ["design/head/gap"]);
  });

  it("orders the groups", () => {
    const groups = ["Left for later", undefined, "Other", "Release", "Documents", "Tests", "Code", "Code"];
    const rows = groups.map((group, index) => ({ id: `r${index}`, ...(group === undefined ? {} : { group }) }));
    assert.deepEqual(keys(at("design/rows", tabOf({ rows }))), [
      "design/head",
      "design/group/Code",
      "design/row/r6",
      "design/row/r7",
      "design/group/Tests",
      "design/row/r5",
      "design/group/Documents",
      "design/row/r4",
      "design/group/Release",
      "design/row/r3",
      "design/group/Left%0020for%0020later",
      "design/row/r0",
      "design/row/r1",
      "design/group/Other",
      "design/row/r2",
    ]);
    const tab = tabOf({ rows });
    assert.deepEqual(at("design/group/Code", tab), {
      kind: "Text",
      key: "design/group/Code",
      text: "Code · 2 Rows",
      role: "heading",
    });
    assert.equal(wordsOf(at("design/group/Tests", tab)), "Tests · 1 Row");
    const units = rows.map((row, index) => ({ ...row, unit: { n: index + 1 } }));
    const tracking = tabOf({ kind: "tracking", rows: units });
    const heads = keys(at("design/rows", tracking)).filter((key) => key.startsWith("design/group/"));
    assert.deepEqual(heads, [
      "design/group/Left%0020for%0020later",
      "design/group/Other",
      "design/group/Release",
      "design/group/Documents",
      "design/group/Tests",
      "design/group/Code",
    ]);
    assert.equal(wordsOf(at("design/group/Code", tracking)), "Code · 2 units");
  });

  it("says why there is no Row", () => {
    /** @param {object} fields */
    const none = (fields) => wordsOf(at("design/none", tabOf(fields)));
    assert.equal(none({ status: "built" }), "No Rows recorded.");
    assert.equal(none({ status: "abandoned" }), "No Rows recorded.");
    assert.equal(none({ kind: "tracking", status: "built" }), "No units recorded.");
    assert.equal(none({ kind: "tracking" }), "No units yet: they are written from the architecture at its sign-off.");
    assert.equal(
      none({ foundation: {} }),
      "The Gap column is being written from the issue and its documents: the Rows appear here as soon as they are.",
    );
    assert.equal(
      none({ foundation: { considered: true } }),
      "The Gap and Considered columns are being written from the issue and its documents: " +
        "the Rows appear here as soon as they are.",
    );
    assert.equal(none({}), "No Rows yet: they are named from the gaps before the research starts.");
    const ofParent = at("design/none", tabOf({ foundation: { considered: true }, parent: { issue: 7 } }));
    assert.deepEqual(lines(ofParent), [
      "The Gap and Considered columns are being written from",
      "#7",
      "'s documents: the Rows appear here as soon as they are.",
    ]);
  });

  const FULL = {
    id: "a",
    name: "The `reader`",
    system: "core",
    where: "`read.js`",
    gap: { kind: "missing", summary: "No reader.", evidence: ["one", "two"], link: "research.md" },
    options: [
      { id: "o1", name: "One", verdict: "declined", link: "plan.md#1" },
      { id: "o2", name: "Two", verdict: "accepted", link: "plan.md#2" },
    ],
    verdict: {
      statements: [{ text: "Read it." }],
      steps: [{ id: "s", what: "write" }],
      tests: ["a", "b"],
      risks: ["r"],
      link: "plan.md",
    },
    asBuilt: {
      state: "amended",
      statements: [{ text: "Reads it.", state: "amended" }],
      changes: [{ what: "a change" }],
      commits: ["abcdef1", "abcdef2"],
      link: "final-implementation.md",
    },
  };

  it("draws each Cell with everything", () => {
    const systems = [{ slug: "core", name: "Core", slot: 2, status: "archived" }];
    const tab = tabOf({ systems, rows: [FULL] });
    const row = at("design/row/a", tab);
    assert.ok(row.kind === "Row");
    assert.equal(row.text, "The reader");
    assert.equal(row.subject, "row:a");
    assert.deepEqual(row.action, { kind: "select", keys: ["row:a"] });
    assert.equal(row.state, undefined);
    assert.deepEqual(
      keys(row),
      COLUMNS.map((name) => `design/row/a/${name}`),
    );
    /** @param {string} column */
    const cell = (column) => lines(at(`design/row/a/${column}`, tab));
    assert.deepEqual(cell("name"), ["Core ⊟ archived", "read.js"]);
    assert.deepEqual(cell("gap"), ["missing 2 evidence", "No reader.", "research research.md"]);
    assert.deepEqual(cell("considered"), ["2 options", "✕ declined One", "✓ accepted Two", "alternatives plan.md#2"]);
    assert.deepEqual(cell("verdict"), ["build 1 step · 2 tests · 1 risk", "Read it.", "plan plan.md"]);
    assert.deepEqual(cell("built"), [
      "+ amended",
      "+ amended Reads it.",
      "1 change · 2 commits",
      "record final-implementation.md",
    ]);
    const built = at("design/row/a/built", tab);
    assert.equal(built.tone, "warning");
    assert.equal(built.state, undefined);
  });

  it("draws each Cell with nothing", () => {
    const tab = tabOf({ rows: [{ id: "a" }] });
    assert.equal(wordsOf(at("design/row/a", tab)).startsWith("a Row"), true);
    /** @param {string} column */
    const cell = (column) => lines(at(`design/row/a/${column}`, tab));
    assert.deepEqual(cell("name"), ["no system recorded"]);
    assert.deepEqual(cell("gap"), ["0 evidence", "Not yet written."]);
    assert.deepEqual(cell("considered"), ["0 options", "Not yet written."]);
    assert.deepEqual(cell("verdict"), ["0 steps · 0 tests · 0 risks", "Not yet written."]);
    assert.deepEqual(cell("built"), ["… pending", "Not built yet.", "0 changes · 0 commits"]);
    assert.deepEqual(
      elementsOf(at("design/row/a", tab)).flatMap(({ key, state }) => (state === undefined ? [] : [key])),
      ["design/row/a/built", "design/row/a/built/state/pill"],
    );
    assert.deepEqual(keys(tab), ["design/lede", "design/rows", "design/legend/states"]);
    assert.deepEqual(markedKeys(tab), []);
  });

  it("draws a unit's Cells", () => {
    const dump = {
      dumps: 1,
      changed: true,
      lines: [1, 2],
      classes: [3, 4],
      members: [5, 6],
      added: { classes: 1, members: 1 },
      removed: { classes: 0, members: 0 },
    };
    const tab = tabOf({
      kind: "tracking",
      rows: [
        { id: "a", unit: { n: 1, issue: 5, slug: "one", dump, folder: "docs/a" }, asBuilt: { state: "landed", pr: 9 } },
        {
          id: "b",
          unit: { n: 2, issue: 6, folder: "docs/b", board: "docs/b/dashboard.html" },
          asBuilt: { state: "landed" },
        },
        { id: "c", unit: { n: 3, issue: 7, blockedBy: [5, 8] } },
      ],
      wip: { step: "implementation", next: "c" },
    });
    const [lede] = lines(tab);
    assert.equal(
      lede,
      "One Row per unit, in landing order; each unit is planned and built on its own board. " +
        "Choose a Row, an option or a statement's § reference for its detail and the section that holds the rest.",
    );
    const first = at("design/row/a", tab);
    assert.equal(first.subject, "o/r#5");
    assert.deepEqual(lines(at("design/row/a/name", tab)), ["1. #5 no system recorded"]);
    assert.deepEqual(lines(at("design/row/a/built", tab)), [
      "✓ landed",
      "PR #9",
      "ABI dump · 3 → 4 classes (+1 −0) · 5 → 6 members (+1 −0)",
      "0 changes · 0 commits",
      "folder docs/a",
    ]);
    assert.deepEqual(lines(at("design/row/b/built", tab)), [
      "✓ landed",
      "ABI dump · not recorded",
      "0 changes · 0 commits",
    ]);
    assert.deepEqual(lines(at("design/row/c/built", tab)), [
      "… pending",
      "UP NEXT ⊘ blocked by #8",
      "Not built yet.",
      "0 changes · 0 commits",
    ]);
    assert.deepEqual(marksAt(tab, "design/row/c/built"), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(markedKeys(tab), ["design/row/c/built"]);
  });

  it("draws a tracking board's Row that is no unit", () => {
    const tab = tabOf({ kind: "tracking", rows: [{ id: "a", asBuilt: { state: "landed" } }] });
    assert.deepEqual(keys(at("design/row/a/built", tab)), ["design/row/a/built/state", "design/row/a/built/counts"]);
  });

  it("marks what each Cell shows", () => {
    const rows = [{ id: "a" }, { id: "b", verdict: { summary: "Do it." } }];
    const questions = [{ question: "q", rows: ["a"], state: "researching" }];
    const working = tabOf({ rows, wip: { step: "plan", current: ["a.considered", "b.verdict"], questions } });
    assert.deepEqual(marksAt(working, "design/row/a/considered"), [
      { kind: "Ring", tone: "serious" },
      { kind: "FullPulse", tone: "accent" },
      { kind: "Arrow", to: "design/row/a/verdict", tone: "accent" },
    ]);
    assert.equal(wordsOf(at("design/row/a/considered/research", working)), "↻ researching");
    assert.deepEqual(marksAt(working, "design/row/b/verdict"), [{ kind: "FullPulse", tone: "accent" }]);
    assert.deepEqual(markedKeys(working), ["design/row/a/considered", "design/row/b/verdict"]);
    const held = tabOf({ rows, wip: { step: "halted", resume: "implementation", current: ["a.gap"] } });
    assert.deepEqual(marksAt(held, "design/row/a/gap"), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(markedKeys(held), ["design/row/a/gap"]);
  });

  it("marks a unit by its own run, and one that is being filed", () => {
    const rows = [
      { id: "a", unit: { n: 1, issue: 5, live: { step: "halted", resume: "plan" } } },
      { id: "b", unit: { n: 2, issue: 6, live: { step: "plan" } } },
      { id: "c", unit: { n: 3 } },
    ];
    const current = ["a.built", "b.built", "c.units"];
    const tab = tabOf({ kind: "tracking", rows, wip: { step: "implementation", current } });
    assert.deepEqual(marksAt(tab, "design/row/a/built"), [{ kind: "Ring" }]);
    assert.deepEqual(marksAt(tab, "design/row/b/built"), [{ kind: "FullPulse" }]);
    assert.deepEqual(marksAt(tab, "design/row/c/name"), [{ kind: "FullPulse", tone: "accent" }]);
    assert.deepEqual(markedKeys(tab), ["design/row/a/built", "design/row/b/built", "design/row/c/name"]);
  });

  it("explains what the Rows drew", () => {
    const legends = (/** @type {object} */ fields) =>
      keys(tabOf(fields)).filter((key) => key.startsWith("design/legend/"));
    assert.deepEqual(legends({ rows: [FULL] }), [
      "design/legend/options",
      "design/legend/states",
      "design/legend/kinds",
    ]);
    assert.deepEqual(legends({}), []);
  });

  it("draws a Row that is left as it is, and one with two options taken", () => {
    const options = [
      { id: "o1", name: "One", verdict: "accepted", link: "plan.md#1" },
      { id: "o2", name: "Two", verdict: "partial", chosen: true, link: "plan.md#2" },
    ];
    const tab = tabOf({ rows: [{ id: "a", options, verdict: { kind: "leave", summary: "It stands." } }] });
    assert.deepEqual(lines(at("design/row/a/verdict", tab)), ["leave as is 0 steps · 0 tests · 0 risks", "It stands."]);
    assert.equal(wordsOf(at("design/row/a/considered/link", tab)), "alternatives plan.md#1");
    /** @param {readonly object[]} given */
    const link = (given) => wordsOf(at("design/row/a/considered/link", tabOf({ rows: [{ id: "a", options: given }] })));
    const accepted = { id: "o3", verdict: "accepted", link: "plan.md#3" };
    assert.equal(link([{ id: "o1", verdict: "partial", link: "plan.md#1" }, accepted]), "alternatives plan.md#3");
    assert.equal(
      link([{ id: "o1", verdict: "declined", chosen: true, link: "plan.md#1" }, accepted]),
      "alternatives plan.md#3",
    );
  });

  it("draws an issue board's Row as no unit", () => {
    const tab = tabOf({ rows: [{ id: "a", unit: { n: 1, issue: 5 }, asBuilt: { state: "landed" } }] });
    assert.deepEqual(lines(at("design/row/a/name", tab)), ["no system recorded"]);
    assert.deepEqual(lines(at("design/row/a/built", tab)), ["✓ landed", "0 changes · 0 commits"]);
  });

  it("gives the words for no Row, and the marks of a Row's As built Cell, by themselves", () => {
    assert.equal(noneWords(boardOf({})), "No Rows yet: they are named from the gaps before the research starts.");
    assert.equal(noneWords(boardOf({ status: "built" })), "No Rows recorded.");
    assert.equal(noneWords(boardOf({ kind: "tracking", status: "abandoned" })), "No units recorded.");
    assert.equal(
      noneWords(boardOf({ foundation: { considered: true }, parent: { issue: 7 } })),
      "The Gap and Considered columns are being written from #7's documents: " +
        "the Rows appear here as soon as they are.",
    );
    const rows = [
      { id: "a", unit: { n: 1, issue: 5, live: { step: "halted", resume: "plan" } } },
      { id: "b", unit: { n: 2, issue: 6, live: { step: "plan" } } },
      { id: "c", unit: { n: 3 } },
      { id: "d", unit: { n: 4 } },
    ];
    const wip = { step: "implementation", current: ["a.built", "b.built", "d.considered"], next: "c" };
    const board = boardOf({ kind: "tracking", rows, wip });
    // What the Cell carries on Design: a unit's own run at work or waiting, the unit up next, and nothing else.
    assert.deepEqual(builtMarks(rowIn(board, "a"), board), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(builtMarks(rowIn(board, "b"), board), [{ kind: "FullPulse", tone: "accent" }]);
    assert.deepEqual(builtMarks(rowIn(board, "c"), board), [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(builtMarks(rowIn(board, "d"), board), []);
    const own = boardOf({ rows: [{ id: "a" }], wip: { step: "implementation", current: ["a.built"] } });
    assert.deepEqual(builtMarks(rowIn(own), own), [{ kind: "FullPulse", tone: "accent" }]);
  });
});
