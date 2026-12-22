// Holds src/elements/validate.js on its own: the schema's problems before the rules' at one place, every problem
// frozen, and no throw for any JSON value.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validate } from "../../../src/elements/validate.js";

/**
 * A board-elements/1 document with these fields beside its schema, kind and title.
 * @param {Record<string, unknown>} fields
 * @returns {Record<string, unknown>}
 */
function board(fields) {
  return { schema: "board-elements/1", kind: "work-board", title: "A board", ...fields };
}

describe("src/elements/validate.js", () => {
  it("gives the schema's problems before the rules' at one place, in document order", () => {
    const problems = validate(
      board({
        footer: [{ kind: "Text", key: "t", text: "x" }],
        header: [
          { kind: "Group", key: "g", place: { kind: "canvas", width: 2, height: 2 }, children: [{ kind: "Text" }] },
        ],
      }),
    );
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [
        ["required", "/header/0/children/0"],
        ["canvas-place", "/header/0/children/0"],
        ["text-or-time", "/header/0/children/0"],
      ],
    );
  });

  it("orders the problems of two places by the order the places stand in, a rule's before a schema's after it", () => {
    const problems = validate(board({ header: [{ kind: "Box", key: "a" }, { kind: "Box", key: "a", tone: 5 }] }));
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [
        ["key-once", "/header/1/key"],
        ["enum", "/header/1/tone"],
      ],
    );
  });

  it("reads the rules beside a const problem at a place other than /schema", () => {
    const problems = validate(
      board({
        header: [
          { kind: "Box", key: "a" },
          { kind: "Box", key: "a" },
        ],
        tabs: [{ kind: "Card", key: "c", text: "x" }],
      }),
    );
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [
        ["key-once", "/header/1/key"],
        ["const", "/tabs/0/kind"],
      ],
    );
  });

  it("gives a break of a rule within one element at the field it names", () => {
    const problems = validate(board({ header: [{ kind: "StatBar", key: "s", value: 3, total: 2 }] }));
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [["bar-bounds", "/header/0/value"]],
    );
  });

  it("gives a frozen list of frozen problems, each with one of keyword and rule, and one shared empty list", () => {
    const problems = validate(board({ header: [{ kind: "Box", key: "a" }, { kind: "Box", key: "a", tone: 5 }] }));
    assert.equal(problems.length, 2);
    assert.ok(Object.isFrozen(problems) && problems.every(Object.isFrozen));
    for (const problem of problems) {
      assert.equal(Object.hasOwn(problem, "keyword") !== Object.hasOwn(problem, "rule"), true);
      const id = problem.keyword === undefined ? "rule" : "keyword";
      assert.deepEqual(Object.keys(problem).toSorted(), ["at", "message", id].toSorted());
    }
    assert.equal(validate(board({})), validate(board({ header: [] })));
    assert.ok(Object.isFrozen(validate(board({}))));
  });

  it("gives const at /schema alone for another major, with no rule read", () => {
    // Each of these breaks a rule that is read from the document itself, not from the elements read.
    const header = [
      { kind: "Tab", key: "t", text: "x" },
      { kind: "Box", key: "b" },
    ];
    const inspector = [{ subject: "row:a" }, { subject: "row:a" }];
    const problems = validate({ schema: "board-elements/2", header, footer: header, inspector });
    assert.deepEqual(
      problems.map((problem) => [problem.keyword ?? problem.rule, problem.at]),
      [["const", "/schema"]],
    );
  });

  it("throws for no JSON value", () => {
    /** @type {Record<string, unknown>} */
    let garbage = { kind: { x: [] }, header: { a: 1 } };
    for (let depth = 0; depth < 50; depth += 1) {
      garbage = { header: [garbage, 5, "x", null, [{ kind: depth }]], tabs: { kind: "Tab" }, kind: [depth] };
    }
    /** @type {unknown} */
    let deep = [];
    for (let depth = 0; depth < 5_000; depth += 1) {
      deep = [deep];
    }
    const unprintable = { toString: 1, valueOf: 1 };
    const values = [
      null,
      true,
      0,
      "",
      [],
      {},
      board({ header: {}, footer: [[]], tabs: "x", inspector: [[], { subject: {} }], legends: 5 }),
      board({ header: [{ kind: "Group", key: "g", place: [], children: {} }] }),
      board({ kind: { a: 1 } }),
      "x".repeat(1_000_000),
      board({ header: [{ kind: "Box", key: "k".repeat(100_000), tone: "t".repeat(100_000) }] }),
      { schema: "board-elements/1", ...garbage },
      board({ tabs: [{ kind: unprintable, key: "t", text: "x" }] }),
      board({ legends: [{ kind: unprintable, key: "l" }] }),
      board({ tabs: [{ kind: deep, key: "t", text: "x" }], legends: [{ kind: deep, key: "l" }] }),
      { schema: deep },
      { schema: unprintable },
    ];
    for (const value of values) {
      assert.doesNotThrow(() => validate(value));
      assert.ok(Array.isArray(validate(value)));
    }
  });
});
