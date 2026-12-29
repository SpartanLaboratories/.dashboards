// Holds src/boards/plan-board/inspector.js: the order of the entries, that each subject has one, and what the entry of
// an option and of a section says, with everything and with nothing.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inspectorOf } from "../../../../src/boards/plan-board/inspector.js";
import { at, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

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
    words: (key) => wordsOf(at(key, ...children)),
  };
}

describe("src/boards/plan-board/inspector.js", () => {
  it("orders the entries", () => {
    const rows = [
      {
        id: "a",
        options: [{ id: "x" }, { id: "y" }],
        verdict: { statements: [{ text: "one", ref: "plan.md#two" }] },
        asBuilt: {
          statements: [
            { text: "two", ref: "plan.md#one", state: "deviated" },
            { text: "four", state: "amended" },
          ],
        },
      },
      { id: "b", options: [{ id: "x" }], verdict: { statements: [{ text: "three", ref: "plan.md#two" }] } },
    ];
    const dump = {
      path: "api/a.api",
      changed: true,
      seams: [{ name: "Form" }, { name: "Key" }],
    };
    const impact = {
      downstream: [{ who: "a" }],
      api: [{ surface: "x" }, { surface: "y" }],
      conversion: [{ what: "w" }],
      dump: { dumps: [dump, { changed: true, seams: [{ name: "Other" }] }] },
    };
    const stages = [
      { id: "S1", rows: ["b", "a"] },
      { name: "The last", rows: ["a"] },
    ];
    const tests = {
      added: [{ class: "x.OneTest", testSet: "gating", rows: ["b"] }],
      amended: [{ class: "x.TwoTest", testSet: "component", rows: ["a", "b"] }],
      relevant: [{ class: "x.ThreeTest", testSet: "gating", rows: ["a"] }],
    };
    const footprint = {
      totals: { byKind: {} },
      tree: [
        { path: "src/", kinds: { code: 3 }, children: [{ path: "src/a/", kinds: { code: 3 } }] },
        { path: "docs/" },
      ],
      largest: [
        { path: "src/a/one.js", kind: "code" },
        { path: "docs/notes.md", kind: "odd" },
      ],
      rest: {},
    };
    // After the Rows, the options and the sections: the statements' states, in the table's order; the entries of the
    // consequences by section and number; the new interfaces and abstract classes by dump; the stages, then the
    // Cells of the Rows by stage, Row by Row; the test classes by list, then the Cells of By Row, Row by Row and by
    // set; and the folders, then the files, of the change.
    assert.deepEqual(
      entriesOf({ rows, impact, tests, asBuilt: { footprint }, wip: { step: "implementation", stages } }).map(
        ({ subject }) => subject,
      ),
      [
        "row:a",
        "row:b",
        "option:a/x",
        "option:a/y",
        "option:b/x",
        `section:${FOLDER}/plan.md#two`,
        `section:${FOLDER}/plan.md#one`,
        "statements:amended",
        "statements:deviated",
        "consequence:downstream/1",
        "consequence:api/1",
        "consequence:api/2",
        "consequence:conversion/1",
        "seam:api%002Fa.api/Form",
        "seam:api%002Fa.api/Key",
        "seam:at/2/Other",
        "stage:S1",
        "stage:at/2",
        "cell:a/S1",
        "cell:a/at/2",
        "cell:b/S1",
        "test:added//x.OneTest/",
        "test:amended//x.TwoTest/",
        "test:relevant//x.ThreeTest/",
        "tests:a/gating",
        "tests:a/component",
        "tests:b/gating",
        "tests:b/component",
        "folder:src/a/",
        "file:src/a/one.js",
      ],
    );
    // On a tracking issue's board, after them: the runs of the units' own units, in the order of their lists, and
    // then the days units were filed and landed on.
    const run = { merged: "2027-01-03T10:00:00Z" };
    const units = [
      {
        id: "a",
        unit: { issue: 5, dates: { created: "2027-01-02", landed: "2027-01-04" } },
        asBuilt: { state: "landed" },
      },
      {
        id: "b",
        unit: {
          issue: 6,
          runs: [
            { issue: 22, run },
            { issue: 21, run },
          ],
          dates: { created: "2027-01-01" },
        },
      },
    ];
    assert.deepEqual(
      entriesOf({ kind: "tracking", rows: units, tests: { added: [{ class: "x.OneTest", unit: "a" }] } }).map(
        ({ subject }) => subject,
      ),
      ["o/r#5", "o/r#6", "o/r#22", "o/r#21", "day:2027-01-01", "day:2027-01-02", "day:2027-01-04"],
    );
  });

  it("has one entry for each subject", () => {
    // A folder and a file that both sides of the Switch draw, without the generated boards and with them, have one
    // entry each; so has a folder that one side alone draws.
    const footprint = {
      totals: { byKind: {} },
      tree: [
        { path: "src/", kinds: { code: 3, boards: 2 } },
        { path: "boards/", kinds: { boards: 5 } },
      ],
      largest: [
        { path: "src/one.js", kind: "code" },
        { path: "boards/plan.json", kind: "boards" },
      ],
      rest: {},
    };
    const subjects = entriesOf({ rows: [{ id: "a" }], asBuilt: { footprint } }).map(({ subject }) => subject);
    assert.deepEqual(subjects, ["row:a", "folder:src/", "folder:boards/", "file:src/one.js", "file:boards/plan.json"]);
    assert.equal(new Set(subjects).size, subjects.length);
    // An issue that is a unit of the board and stands in another unit's list of runs has the unit's entry alone,
    // and one that two lists name has one.
    const run = { merged: "2027-01-03T10:00:00Z" };
    const units = [
      { id: "a", unit: { issue: 5, run } },
      {
        id: "b",
        unit: {
          issue: 6,
          runs: [
            { issue: 5, run },
            { issue: 21, run },
          ],
        },
      },
      {
        id: "c",
        unit: {
          issue: 7,
          runs: [
            { issue: 21, run },
            { issue: 6, run },
          ],
        },
      },
    ];
    const ofRuns = entriesOf({ kind: "tracking", rows: units }).map(({ subject }) => subject);
    assert.deepEqual(ofRuns, ["o/r#5", "o/r#6", "o/r#7", "o/r#21"]);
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
});
