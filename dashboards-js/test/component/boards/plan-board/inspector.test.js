// Holds src/boards/plan-board/inspector.js: the order of the entries, and what each says of a Row, of a unit, of an
// option and of a section, with everything and with nothing.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inspectorOf } from "../../../../src/boards/plan-board/inspector.js";
import { at, elementsOf, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

const STAMP = "2026-10-01T10:00:00Z";
const FOLDER = "docs/plans/1-a";

/** @param {object} fields */
const entriesOf = (fields) => inspectorOf(boardOf(fields));

/** @param {object} fields @param {string} subject */
function entryOf(fields, subject) {
  const entry = entriesOf(fields).find((one) => one.subject === subject);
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

describe("src/boards/plan-board/inspector.js", () => {
  it("orders the entries", () => {
    const rows = [
      {
        id: "a",
        options: [{ id: "x" }, { id: "y" }],
        verdict: { statements: [{ text: "one", ref: "plan.md#two" }] },
        asBuilt: { statements: [{ text: "two", ref: "plan.md#one" }] },
      },
      { id: "b", options: [{ id: "x" }], verdict: { statements: [{ text: "three", ref: "plan.md#two" }] } },
    ];
    assert.deepEqual(
      entriesOf({ rows }).map(({ subject }) => subject),
      [
        "row:a",
        "row:b",
        "option:a/x",
        "option:a/y",
        "option:b/x",
        `section:${FOLDER}/plan.md#two`,
        `section:${FOLDER}/plan.md#one`,
      ],
    );
  });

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
      ["1 · Gap", "2 · Considered", "3 · Verdict", "4 · As built"],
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

  it("draws an option's entry", () => {
    const options = [
      {
        id: "x",
        name: "The `one`",
        signature: "one()",
        summary: "One of them.",
        verdict: "deferred",
        why: "Not known.",
        wins: "it were short",
        source: "the issue",
        link: "plan.md",
      },
      { id: "y", verdict: "accepted", why: "a" },
      { id: "z", verdict: "partial", why: "b" },
      { id: "v", verdict: "declined", why: "c" },
      { id: "w", why: "d" },
    ];
    const changes = [{ what: "took it", why: "it was short", ref: "PR #4", settles: { option: "x" } }];
    const fields = { rows: [{ id: "a", name: "A Row", options, asBuilt: { changes } }] };
    const { children, entry } = entryOf(fields, "option:a/x");
    assert.equal(entry.text, "The one");
    assert.deepEqual(children[0], { kind: "CodeBlock", key: "about/option/a/x/signature", text: "one()" });
    assert.deepEqual(children.slice(1).map(wordsOf), [
      "✓ deferred → accepted A Row",
      "One of them.",
      "Why it was left open Not known.",
      "Settled in column 4 took it it was short PR #4",
      "Would have won if it were short",
      "source the issue",
      "detail plan.md",
      "Weighed against ✓ accepted y ◐ partial z ✕ declined v ✕ declined w",
    ]);
    const name = at("about/option/a/x/line/row", ...children);
    assert.equal(name.subject, "row:a");
    assert.deepEqual(name.action, { kind: "select", keys: ["row:a"] });
    assert.equal(entryOf(fields, "option:a/y").entry.text, "y");
    /** @param {string} id */
    const why = (id) => entryOf(fields, `option:a/${id}`).words(`about/option/a/${id}/why`);
    assert.equal(why("y"), "Why it was taken a");
    assert.equal(why("z"), "What was taken, and what wasn't b");
    assert.equal(why("v"), "Why it was declined c");
    assert.equal(why("w"), "Why d");
  });

  it("draws a section's entry", () => {
    const excerpt = { heading: "4.2 The `reader`", paragraph: "It reads." };
    const rows = [
      { id: "a", verdict: { statements: [{ text: "one", state: "amended", ref: "plan.md#42-the-reader" }] } },
      {
        id: "b",
        asBuilt: {
          statements: [
            { text: "two", state: "deviated", ref: "./plan.md#42-the-reader", excerpt },
            { text: "three", ref: "plan.md#42-the-reader", excerpt: { heading: "Another", paragraph: "No." } },
          ],
        },
      },
    ];
    const subject = `section:${FOLDER}/plan.md#42-the-reader`;
    const encoded = "docs%002Fplans%002F1-a%002Fplan.md%002342-the-reader";
    const { children, entry } = entryOf({ rows }, subject);
    assert.equal(entry.text, "4.2 The reader");
    assert.deepEqual(children.map(wordsOf), [
      "A section of the plan",
      "It reads.",
      "open the section plan.md › 4.2 The reader",
      "Statements that rest on it a Verdict · statement 1 one b As built · statement 1 ≠ deviated two " +
        "b As built · statement 2 three",
    ]);
    const statements = `about/section/${encoded}/statements`;
    assert.equal(wordsOf(at(`${statements}/1/text`, ...children)), "one");
    assert.equal(children[0]?.key, `about/section/${encoded}/kind`);
  });

  it("says what a section's entry does not know", () => {
    /** @param {string} ref @param {object} [fields] */
    const entry = (ref, fields = {}) => {
      const rows = [{ id: "a", verdict: { statements: [{ text: "one", ref, ...fields }] } }];
      const [, section] = entriesOf({ rows });
      return [section?.text, ...(section?.children ?? []).slice(0, 2).map(wordsOf)];
    };
    const none = "The section's heading and first paragraph are not copied to this board yet.";
    const guessed = " The number is read from the link's anchor alone, which drops a heading's dots.";
    assert.deepEqual(entry("../architecture.md#the-form"), [
      "../architecture.md › the-form",
      "A section of the architecture",
      none,
    ]);
    const named = [{ id: "a", verdict: { statements: [{ text: "one", ref: "plan.md#the-form" }] } }];
    const section = entryOf({ rows: named }, `section:${FOLDER}/plan.md#the-form`);
    assert.equal(section.children.map(wordsOf)[2], "open the section plan.md › the-form");
    assert.deepEqual(entry("plan-one.md#4-x"), ["plan-one.md › 4-x", "A section of the plan", `${none}${guessed}`]);
    assert.deepEqual(entry("final-implementation.md#42-x"), [
      "final-implementation.md › 42-x",
      "A section of the as-built record",
      `${none}${guessed} 42 may be 4.2.`,
    ]);
    assert.deepEqual(entry("notes.md"), ["notes.md", "A section of a document", none]);
    assert.deepEqual(entry("notes.md#x", { excerpt: { heading: "X" } }), [
      "X",
      "A section of a document",
      "No paragraph under the heading.",
    ]);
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
      { id: "c", unit: { n: 3 } },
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
});
