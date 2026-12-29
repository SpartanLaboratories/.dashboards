// Holds src/boards/plan-board/row-entry.js: what the inspector's entry of a Row says, with everything and with nothing,
// what it says of a unit, and what each display adds to it, in one order and only where it applies.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { rowEntry } from "../../../../src/boards/plan-board/row-entry.js";
import { at, elementsOf, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

const STAMP = "2026-10-01T10:00:00Z";

/** @param {object} fields @param {string} subject */
function entryOf(fields, subject) {
  const board = boardOf(fields);
  const entry = board.model.rows.map((row) => rowEntry(row, board)).find((one) => one.subject === subject);
  assert.ok(entry !== undefined, `no entry ${subject}`);
  const { children = [] } = entry;
  return {
    entry,
    children,
    /** @param {string} key */
    lines: (key) => lines(at(key, ...children)),
    /** @param {string} key */
    words: (key) => wordsOf(at(key, ...children)),
    /** @param {string} key */
    has: (key) => children.flatMap(elementsOf).some((element) => element.key === key),
  };
}

describe("src/boards/plan-board/row-entry.js", () => {
  it("draws a Row's entry with everything", () => {
    const row = {
      id: "a",
      name: "The `reader`",
      system: "core",
      where: "`read.js`",
      gap: {
        kind: "missing",
        summary: "No reader.",
        detail: "It is asked for.",
        evidence: ["one", "two"],
        source: "the issue",
        link: "research.md",
      },
      options: [{ id: "x", name: "One", verdict: "accepted" }],
      verdict: {
        statements: [{ text: "Read it." }],
        defense: "It is short.",
        steps: [{ id: "s1", what: "write", files: ["src/a.js"], check: "run it", link: "plan.md#1" }, { what: "end" }],
        tests: ["a test"],
        leaves: ["a unit"],
        risks: ["a risk"],
        source: "the plan",
        link: "plan.md",
      },
      asBuilt: {
        state: "amended",
        statements: [{ text: "Reads it.", state: "amended" }],
        changes: [{ what: "more", why: "asked", when: "in review", ref: "abcdef1", link: "plan.md#2" }],
        files: ["src/a.js"],
        tests: "All pass.",
        verified: "By hand.",
        commits: ["abcdef1", "PR #4"],
        issue: 9,
        link: "final-implementation.md",
      },
    };
    const fields = {
      systems: [{ slug: "core", name: "Core" }],
      baseline: { sha: "1234567" },
      asBuilt: { sha: "7654321" },
      rows: [row],
    };
    const { children, entry, has, lines: of, words } = entryOf(fields, "row:a");
    assert.equal(entry.text, "The reader");
    assert.equal(words("about/row/a/where"), "Core read.js");
    const columns = children.slice(1).map((child) => {
      assert.ok(child.kind === "Disclosure" && child.open === true);
      return [child.key, child.text];
    });
    assert.deepEqual(columns, [
      ["about/row/a/gap", "1 · Gap · missing"],
      ["about/row/a/considered", "2 · Considered · 1 option"],
      ["about/row/a/verdict", "3 · Verdict · build"],
      ["about/row/a/built", "4 · As built · at 7654321"],
      ["about/row/a/stages", "Its stages · 0"],
    ]);
    assert.deepEqual(of("about/row/a/gap"), [
      "No reader.",
      "It is asked for.",
      "Evidence at 1234567 one two",
      "source the issue",
      "detail research.md",
    ]);
    assert.deepEqual(of("about/row/a/considered"), ["✓ accepted One"]);
    assert.deepEqual(of("about/row/a/verdict"), [
      "Read it.",
      "It is short.",
      "Steps s1 write src · 1 file a.js check run it in the plan plan.md#1 · end",
      "Tests a test",
      "Leaves to other units a unit",
      "Risks and what bounds them a risk",
      "source the plan",
      "detail plan.md",
    ]);
    assert.deepEqual(of("about/row/a/built"), [
      "+ amended",
      "built as decided, plus changes added in implementation or review",
      "+ amended Reads it.",
      "Changes from the verdict more asked in review abcdef1 the reason plan.md#2",
      "Files src · 1 file a.js",
      "Tests All pass.",
      "Verified By hand.",
      "Commits abcdef1 PR #4",
      "moved to #9",
      "detail final-implementation.md",
    ]);
    for (const first of ["verdict/tests/1", "verdict/steps/1", "built/changes/1", "built/commits/line/1"]) {
      assert.ok(has(`about/row/a/${first}`), first);
    }
  });

  it("draws a Row's entry with nothing", () => {
    const { children, entry, lines: of } = entryOf({ rows: [{ id: "a" }] }, "row:a");
    assert.equal(entry.text, "a");
    assert.deepEqual(
      children.slice(1).map((child) => (child.kind === "Disclosure" ? child.text : undefined)),
      ["1 · Gap", "2 · Considered", "3 · Verdict", "4 · As built", "Its stages · 0"],
    );
    assert.deepEqual(of("about/row/a/gap"), ["Not yet written."]);
    assert.deepEqual(of("about/row/a/considered"), ["No options recorded yet."]);
    assert.deepEqual(of("about/row/a/verdict"), ["Not yet written."]);
    assert.deepEqual(of("about/row/a/built"), ["… pending", "not built yet", "Not built yet."]);
    const left = entryOf({ rows: [{ id: "a", verdict: { kind: "leave", summary: "It stands." } }] }, "row:a");
    const verdict = at("about/row/a/verdict", ...left.children);
    assert.equal(wordsOf(verdict), "3 · Verdict · leave as is It stands.");
    const evidence = entryOf({ rows: [{ id: "a", gap: { evidence: ["one"] } }] }, "row:a");
    assert.equal(evidence.words("about/row/a/gap/evidence"), "Evidence at the baseline one");
    const moved = entryOf({ rows: [{ id: "a", asBuilt: { state: "deferred", issue: 9 } }] }, "row:a");
    assert.equal(moved.has("about/row/a/built/moved"), false);
  });

  it("draws a unit's part", () => {
    const dump = {
      merge: "abcdef1",
      dumps: 2,
      changed: true,
      lines: [1, 2],
      classes: [3, 4],
      members: [5, 6],
      added: { classes: 1, members: 1 },
      removed: { classes: 0, members: 0 },
    };
    const live = {
      step: "halted",
      resume: "plan",
      waitingOn: "an answer",
      detail: "Two are open.",
      since: STAMP,
      branch: "feat/b",
    };
    const fields = {
      kind: "tracking",
      rows: [
        { id: "a", unit: { n: 1, issue: 5, slug: "one", dump, versions: "`1.2.0`" }, asBuilt: { state: "landed" } },
        { id: "b", unit: { n: 2, issue: 6, slug: "two", blockedBy: [5, 40], live } },
        { id: "c", unit: { n: 3, blockedBy: [{ unit: 2 }, 6], folder: "../3-c/", branch: "feat/c" } },
        { id: "d", unit: { n: 4, issue: 8 }, asBuilt: { state: "landed" } },
      ],
      wip: { step: "implementation", current: ["b.built"] },
    };
    const landed = entryOf(fields, "o/r#5");
    const a = "about/row/a/built";
    assert.deepEqual(landed.lines(`${a}/unit`), [
      "Unit",
      "1. #5 one",
      "blocks · enables #6 → enables",
      "Dependencies → enables, this issue is done: these issues can go ahead",
      "versions 1.2.0",
      "no plan folder yet",
    ]);
    assert.deepEqual(landed.lines(`${a}/dump`), [
      "ABI dump at its merge",
      "1 → 2 lines · 3 → 4 classes (+1 −0) · 5 → 6 members (+1 −0)",
      "read at its merge abcdef1 summed over its 2 dumps",
    ]);
    const working = entryOf(fields, "o/r#6");
    const b = "about/row/b/built";
    assert.deepEqual(working.lines(`${b}/unit/depends`), ["depends on", "#5 ✓ clear ⌂ repo", "#40 ⌂ repo"]);
    assert.deepEqual(working.lines(`${b}/unit/holds`), ["blocks · enables", "c ⊘ blocks"]);
    assert.equal(working.words(`${b}/unit/branch`), "branch feat/b");
    assert.deepEqual(working.lines(`${b}/run`), [
      "Its run now, from its board",
      "⏸ waiting on you at Plan",
      `since ${STAMP}`,
      "Waiting on you: an answer",
      "Two are open.",
    ]);
    assert.equal(
      working.words(`${b}/dump`),
      "ABI dump at its merge Not recorded yet: it is recorded when the unit lands.",
    );
    const unfiled = entryOf(fields, "row:c");
    const c = "about/row/c/built";
    assert.deepEqual(unfiled.lines(`${c}/unit/name`), ["3.", "c"]);
    assert.deepEqual(unfiled.lines(`${c}/unit/depends`), ["depends on", "#6 ⊘ blocking ⌂ repo"]);
    assert.equal(unfiled.words(`${c}/unit/folder`), "folder ../3-c/");
    assert.equal(unfiled.has(`${c}/run`), false);
    assert.equal(
      entryOf(fields, "o/r#8").words("about/row/d/built/dump"),
      "ABI dump at its merge Not recorded for this unit.",
    );
  });

  it("draws a file tree as a Group of its own", () => {
    const files = ["a/b/src/main/X.kt", "a/b/README.md"];
    const { children, has } = entryOf({ rows: [{ id: "a", asBuilt: { files } }] }, "row:a");
    const tree = "about/row/a/built/files/tree";
    const drawn = elementsOf(at(tree, ...children)).map(({ key, kind }) => [kind, key.slice(tree.length)]);
    assert.deepEqual(drawn, [
      ["Group", ""],
      ["Disclosure", "/module/a%002Fb"],
      ["Disclosure", "/module/a%002Fb/set/main"],
      ["CodeLabel", "/module/a%002Fb/set/main/file/a%002Fb%002Fsrc%002Fmain%002FX.kt"],
      ["Disclosure", "/module/a"],
      ["Disclosure", "/module/a/folder/b%002F"],
      ["CodeLabel", "/module/a/folder/b%002F/file/a%002Fb%002FREADME.md"],
    ]);
    assert.equal(has("about/row/a/verdict/steps"), false);
    assert.equal(entryOf({ rows: [{ id: "a" }] }, "row:a").has(tree), false);
  });

  it("draws what a unit waits on, what it holds up and what it is known by", () => {
    const rows = [
      {
        id: "a",
        unit: {
          n: 1,
          issue: 5,
          blockedBy: [{ unit: 3 }, "o/lib#9", 8],
          branch: "feat/u",
          live: { step: "plan", branch: "feat/b" },
        },
      },
      { id: "c", unit: { n: 3, blockedBy: [8] } },
      {
        id: "d",
        unit: { issue: 8, slug: "four", folder: "../8-d/", board: "../8-d/dashboard.html" },
        asBuilt: { state: "dropped" },
      },
      { id: "e", unit: { n: 5, issue: 9, branch: "feat/e" }, asBuilt: { state: "landed" } },
      { id: "z" },
    ];
    const fields = { kind: "tracking", rows, wip: { step: "implementation", current: ["a.built"] } };
    const { has, lines: of, words } = entryOf(fields, "o/r#5");
    const a = "about/row/a/built/unit";
    assert.deepEqual(of(`${a}/depends`), ["depends on", "c ⊘ blocking ⌂ repo", "lib#9 ◇ org", "#8 ✕ dropped ⌂ repo"]);
    assert.equal(has(`${a}/holds`), false);
    assert.deepEqual(
      of(`${a}/legend`).filter((entry) => entry.includes("this issue")),
      [],
    );
    assert.equal(words(`${a}/branch`), "branch feat/u");
    const unnumbered = entryOf(fields, "o/r#8");
    assert.deepEqual(unnumbered.lines("about/row/d/built/unit/name"), ["#8 four"]);
    assert.equal(unnumbered.has("about/row/d/built/unit/folder"), false);
    // A dropped unit holds nothing up, though one is recorded as waiting on it, and no merge of it is to come.
    assert.equal(unnumbered.has("about/row/d/built/unit/holds"), false);
    assert.equal(
      unnumbered.words("about/row/d/built/dump"),
      "ABI dump at its merge Not recorded: the unit was dropped.",
    );
    assert.equal(entryOf(fields, "o/r#9").has("about/row/e/built/unit/branch"), false);
  });

  it("says a unit's report once, and of its dump what is recorded", () => {
    /** @param {object} unit */
    const drawn = (unit) => {
      const rows = [{ id: "a", unit: { n: 1, issue: 5, ...unit } }];
      return entryOf({ kind: "tracking", rows, wip: { step: "implementation", current: ["a.built"] } }, "o/r#5");
    };
    const run = "about/row/a/built/run";
    assert.deepEqual(
      drawn({ live: { step: "plan", detail: "At work" } })
        .lines(run)
        .slice(1),
      ["▶ run at Plan", "At work"],
    );
    assert.deepEqual(
      drawn({ live: { step: "halted", detail: "Stopped" } })
        .lines(run)
        .slice(1),
      ["⏸ waiting on you", "Waiting on you: Stopped"],
    );
    const shape = { classes: 0, members: 0 };
    const dump = {
      dumps: 1,
      changed: true,
      lines: [1, 2],
      classes: [3, 4],
      members: [5, 6],
      added: shape,
      removed: shape,
    };
    const read = "about/row/a/built/dump/read";
    assert.equal(drawn({ dump }).has(read), false);
    const merged = drawn({ dump: { ...dump, merge: "abcdef1" } });
    assert.equal(merged.words(read), "read at its merge abcdef1");
    assert.deepEqual(at(`${read}/merge`, ...merged.children).action, {
      kind: "openLink",
      href: "https://github.com/o/r/commit/abcdef1",
    });
    const named = drawn({ dump: { ...dump, merge: "main" } });
    assert.equal(named.words(read), "read at its merge main");
    assert.equal(at(`${read}/merge`, ...named.children).action, undefined);
  });

  it("adds a Row's six further parts in their order, each only where it applies", () => {
    /** @param {object} fields @param {string} subject  @returns the keys of the entry's parts after its line */
    const parts = (fields, subject) =>
      entryOf(fields, subject)
        .children.slice(1)
        .map(({ key }) => key);
    const columns = ["gap", "considered", "verdict", "built"];
    /** @param {string} id @param {readonly string[]} further */
    const keysOf = (id, further) => [...columns, ...further].map((name) => `about/row/${id}/${name}`);
    const rows = [{ id: "a", unit: { n: 1 } }, { id: "b" }];
    const impact = { units: [{ unit: "a", summary: "It reads." }] };
    // A unit of a tracking issue's board that records consequences: its own, after the four columns, and what waits
    // on it, which every unit of such a board has.
    const tracking = { kind: "tracking", rows, impact };
    assert.deepEqual(parts(tracking, "row:a"), keysOf("a", ["consequences", "waits"]));
    const { children, words } = entryOf(tracking, "row:a");
    const own = children.at(-2);
    const waits = children.at(-1);
    assert.deepEqual(
      [waits?.kind, waits?.kind === "Disclosure" ? [waits.text, waits.open] : []],
      ["Disclosure", ["What waits on it", true]],
    );
    assert.equal(words("about/row/a/waits"), "What waits on it Nothing on this board waits on unit 1.");
    assert.deepEqual(
      [own?.kind, own?.kind === "Disclosure" ? [own.text, own.open] : []],
      ["Disclosure", ["Its consequences", true]],
    );
    assert.equal(words("about/row/a/consequences"), "Its consequences It reads.");
    // Each taken away: a Row that is no unit, and a board with no consequences.
    assert.deepEqual(parts(tracking, "row:b"), keysOf("b", []));
    assert.deepEqual(parts({ kind: "tracking", rows }, "row:a"), keysOf("a", ["waits"]));
    // A Row of an issue's board: its stages, and its files in the change where the board records the lines by folder
    // and the Row reaches one; its consequences are a unit's alone.
    const footprint = {
      totals: { byKind: {} },
      tree: [{ path: "src/", kinds: { code: 3 } }],
      largest: [{ path: "src/one.js", kind: "code" }],
      rest: {},
    };
    const stages = [{ id: "S1", state: "done", rows: ["a"] }];
    const issue = {
      rows: [{ id: "a", gap: { evidence: ["src/one.js"] } }, { id: "b" }],
      impact,
      asBuilt: { footprint },
      wip: { step: "implementation", stages },
    };
    assert.deepEqual(parts(issue, "row:a"), keysOf("a", ["stages", "files"]));
    // With a class recorded on the board, each Row has its classes between the two, though none names it.
    const tests = { added: [{ class: "x.OneTest", rows: ["a"] }] };
    assert.deepEqual(parts({ ...issue, tests }, "row:a"), keysOf("a", ["stages", "classes", "files"]));
    assert.deepEqual(parts({ ...issue, tests }, "row:b"), keysOf("b", ["stages", "classes"]));
    assert.deepEqual(
      entryOf({ ...issue, tests }, "row:b")
        .children.slice(-2)
        .map((part) => (part.kind === "Disclosure" ? [part.text, part.open] : [])),
      [
        ["Its stages · 0", true],
        ["Its test classes · 0", true],
      ],
    );
    // A unit of a tracking issue's board that records consequences and a class: its consequences, then its classes.
    const unitTests = { added: [{ class: "x.UnitTest", rows: ["r1"] }] };
    const withTests = { ...tracking, rows: [{ id: "a", unit: { n: 1, tests: unitTests } }, { id: "b" }] };
    assert.deepEqual(parts(withTests, "row:a"), keysOf("a", ["consequences", "classes", "waits"]));
    // A unit with a run has its run, as its board records it, last; an issue's board has neither of the two.
    const ran = {
      ...tracking,
      rows: [{ id: "a", unit: { n: 1, tests: unitTests, run: { untimed: 2 } } }, { id: "b" }],
    };
    assert.deepEqual(parts(ran, "row:a"), keysOf("a", ["consequences", "classes", "waits", "record"]));
    const record = entryOf(ran, "row:a").children.at(-1);
    assert.deepEqual(
      [record?.kind, record?.kind === "Disclosure" ? [record.text, record.open] : []],
      ["Disclosure", ["Its run, as its board records it", true]],
    );
    assert.deepEqual(entryOf(ran, "row:a").lines("about/row/a/record"), ["no step times recorded"]);
    assert.deepEqual(
      parts({ rows: [{ id: "a", unit: { n: 1, run: { untimed: 2 } } }] }, "row:a"),
      keysOf("a", ["stages"]),
    );
    const further = entryOf(issue, "row:a").children.slice(-2);
    assert.deepEqual(
      further.map((part) => (part.kind === "Disclosure" ? [part.text, part.open] : [])),
      [
        ["Its stages · 1", true],
        ["Its files in the change · 1", true],
      ],
    );
    // Each taken away: a Row that reaches no file, a board with no lines recorded, and a tracking issue's board.
    assert.deepEqual(parts(issue, "row:b"), keysOf("b", ["stages"]));
    assert.deepEqual(parts({ ...issue, asBuilt: {} }, "row:a"), keysOf("a", ["stages"]));
    assert.deepEqual(parts({ kind: "tracking", rows, asBuilt: { footprint } }, "row:a"), keysOf("a", ["waits"]));
  });
});
