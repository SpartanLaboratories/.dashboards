// Holds src/boards/runs/forest.js: where each issue hangs and in which order, the depth of the tree, and what is
// read from it.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  MAX_LEVELS,
  belowWords,
  depthFirst,
  forestOf,
  inFlight,
  unitsOf,
} from "../../../../src/boards/runs/forest.js";
import { boardOf, modelOf } from "./models.js";

/** @typedef {import("../../../../src/boards/runs/forest.js").Node} Node */

/**
 * A tree as nested text: each issue's identity, then those below it in brackets.
 * @param {readonly Node[]} nodes
 * @returns {string}
 */
const drawn = (nodes) =>
  nodes.map(({ identity, kids }) => (kids.length === 0 ? identity : `${identity} (${drawn(kids)})`)).join(", ");

/** @param {object} fields */
const treeOf = (fields) => drawn(boardOf(fields).forest.roots);

/** @param {object} fields @param {string} [identity] */
function nodeOf(fields, identity = "#1") {
  const { forest, model } = boardOf(fields);
  const node = forest.nodes.find((one) => one.identity === identity);
  assert.ok(node !== undefined);
  return { node, model };
}

/** @param {object} fields @param {string} [identity] */
function units(fields, identity) {
  const { node, model } = nodeOf(fields, identity);
  return unitsOf(node, model).map(({ identity, name, status }) => `${identity} ${name}: ${status}`);
}

describe("src/boards/runs/forest.js", () => {
  it("hangs an issue under its Row's parent, else its roadmap entry's, else its folder's", () => {
    const rows = [
      { issue: 1 },
      { issue: 2 },
      { issue: 3 },
      { issue: 4, parent: 1, folder: "3-c/4-d" },
      { issue: 5, folder: "3-c\\x\\5-e" },
      { issue: 6, folder: "3-c/6-f" },
      { issue: 7, folder: "3-c/7-g", fixOf: 3 },
      { issue: 8, folder: "9-gone/8-h" },
      { issue: 9, parent: 99 },
    ];
    const roadmap = [{ issue: 2, items: [{ issue: 5 }, { issue: 4 }] }, { issue: 1, items: [{ issue: 5 }] }];
    // #8 hangs under #9 by its folder, 9-gone/8-h.
    assert.equal(treeOf({ rows, roadmap }), "#1 (#4), #2 (#5), #3 (#6), #7, #8, #9".replace("#8, #9", "#9 (#8)"));
    const { nodes } = boardOf({ rows, roadmap }).forest;
    assert.deepEqual(nodes.filter(({ byFolder }) => byFolder).map(({ identity }) => identity), ["#6", "#8"]);
  });

  it("takes no parent from a chain's units nor from an entry that spans other issues", () => {
    const chain = { units: [{ issue: 2 }] };
    const roadmap = [{ issue: 1, spans: "x", items: [{ issue: 2 }, { issue: 3 }] }];
    assert.equal(treeOf({ rows: [{ issue: 1, chain }, { issue: 2 }], roadmap }), "#1, #2");
  });

  it("holds the groups' and the roadmap's issues, their titles and states", () => {
    const { nodes } = boardOf({
      rows: [{ issue: 1, title: "Row" }],
      groups: [
        { key: "a", issue: 1, title: "Group" },
        { key: "b", issue: 2, title: "Group" },
      ],
      roadmap: [
        {
          issue: 3,
          items: [
            { issue: 1, title: "Item", state: "CLOSED", stateReason: "COMPLETED" },
            { issue: 4, repo: "o/lib" },
          ],
        },
        {
          issue: 5,
          items: [
            { issue: 3, title: "Three", state: "OPEN" },
            { issue: 1, state: "OPEN" },
          ],
        },
      ],
    }).forest;
    assert.deepEqual(
      nodes.map(({ identity, title, state, stateReason }) => [identity, title, state, stateReason].filter(Boolean)),
      [["#1", "Row", "CLOSED", "COMPLETED"], ["#2", "Group"], ["#3", "Three", "OPEN"], ["o/lib#4"], ["#5"]],
    );
    assert.ok(nodes.every(Object.isFrozen));
  });

  it("hangs an issue on a loop of parents under none, and one below a loop under it", () => {
    const rows = [
      { issue: 5, parent: 1 },
      { issue: 1, parent: 2 },
      { issue: 2, parent: 1 },
      { issue: 3, parent: 3 },
      { issue: 6, parent: 7 },
      { issue: 7, parent: 8 },
      { issue: 8, parent: 6 },
      { issue: 9, parent: 5 },
    ];
    assert.equal(treeOf({ rows }), "#1 (#5 (#9)), #2, #3, #6, #7, #8");
  });

  it("orders sub-issues by their order, a Row first, then by number", () => {
    const rows = [
      { issue: 1 },
      { issue: 2, parent: 1, order: 3 },
      { issue: 3, parent: 1, order: 1 },
      { issue: 4, parent: 1 },
      { issue: 6, parent: 1 },
    ];
    const items = [{ issue: 9 }, { issue: 8 }, { issue: 7 }, { issue: 6 }];
    assert.equal(treeOf({ rows, roadmap: [{ issue: 1, items }] }), "#1 (#3, #9, #8, #2, #7, #6, #4)");
  });

  it("orders the roots: the groups' issues, the others, then the Rows of a group with no issue", () => {
    const groups = [{ key: "x" }, { key: "b", issue: 2 }, { key: "a", issue: 1 }];
    const rows = [
      { issue: 3, group: "x", order: 9 },
      { issue: 4, group: "x", order: 2 },
      { issue: 5, order: 1 },
      { issue: 6, group: "a", order: 7 },
      { issue: 7, group: "b", order: 8 },
      { issue: 1, group: "x" },
      { issue: 2 },
    ];
    const { roots } = boardOf({ groups, rows, roadmap: [{ issue: 8 }] }).forest;
    assert.equal(drawn(roots), "#2, #1, #7, #6, #5, #8, #4, #3");
    assert.deepEqual(roots.map(({ heading }) => heading?.key).filter(Boolean), ["x", "x"]);
  });

  it("takes no issue of another repository for the issue of a group", () => {
    const groups = [{ key: "a", issue: 7 }, { key: "b", issue: 8 }];
    const roadmap = [{ issue: 1, items: [{ issue: 7, repo: "o/lib" }] }];
    assert.equal(treeOf({ groups, rows: [{ issue: 9 }, { issue: 8 }], roadmap }), "#7, #8, #1 (o/lib#7), #9");
  });

  it("builds a tree of 32 levels and none deeper", () => {
    /** @param {number} levels */
    const chain = (levels) =>
      modelOf({ rows: Array.from({ length: levels }, (_, n) => ({ issue: n + 1, parent: n || null })) });
    assert.equal(MAX_LEVELS, 32);
    assert.equal(depthFirst(forestOf(chain(32))?.roots ?? []).length, 32);
    assert.equal(forestOf(chain(33)), undefined);
    // Far more levels than a call stack holds.
    assert.equal(forestOf(chain(100_000)), undefined);
  });

  it("reads a tracking issue's units from its board, else from the Rows, else from the tree", () => {
    const recorded = [
      { n: 1, issue: 2, name: "Two", slug: "two", state: "done" },
      { n: 2, issue: 3, repo: "o/lib", slug: "three", state: "current" },
      { n: 3, issue: 4, state: "odd" },
      { n: 4 },
    ];
    assert.deepEqual(units({ rows: [{ issue: 1, chain: { units: recorded } }] }), [
      "#2 Two: done",
      "o/lib#3 three: current",
      "#4 #4: todo",
      "unit-4 undefined: todo",
    ]);
    const rows = [
      { issue: 2, status: "landed", order: 5, title: "The `a`" },
      { issue: 3, status: "abandoned" },
      { issue: 4, status: "in-progress", order: 1 },
      { issue: 5, status: "merged", order: 2 },
      { issue: 6, status: "next", order: 3 },
      { issue: 7, status: "building", group: "b", order: 4 },
    ].map((row) => ({ parent: 1, group: "a", ...row }));
    assert.deepEqual(units({ rows: [{ issue: 1, group: "a", chain: {} }, ...rows] }), [
      "#4 #4: current",
      "#5 #5: todo",
      "#6 #6: todo",
      "#2 The a: done",
    ]);
    assert.deepEqual(units({ rows: [{ issue: 1, group: "a" }, ...rows] }), [
      "#4 #4: current",
      "#5 #5: done",
      "#6 #6: todo",
      "#7 #7: current",
      "#2 The a: done",
    ]);
  });

  it("names a unit its board records by its name with no backticks, else by its slug, else by its number", () => {
    const recorded = [
      { n: 1, issue: 2, name: "The `index` and `more`", slug: "two" },
      { n: 2, issue: 3, name: "``", slug: "three" },
      { n: 3, issue: 4, name: "``" },
    ];
    assert.deepEqual(units({ rows: [{ issue: 1, chain: { units: recorded } }] }), [
      "#2 The index and more: todo",
      "#3 three: todo",
      "#4 #4: todo",
    ]);
  });

  it("names a unit that a Row gives by the Row's title, else its group's, else the roadmap's, else its number", () => {
    const groups = [2, 3].map((issue) => ({ key: `g${issue}`, issue, title: `The \`group\` of ${issue}` }));
    const roadmap = [
      { issue: 3, title: "Not the first" },
      { issue: 4, title: "The `entry`", items: [{ issue: 5, title: "The `item`" }] },
      { issue: 9, spans: "x", items: [{ issue: 6, title: "Not the tree's" }] },
    ];
    const rows = [2, 3, 4, 5, 6].map((issue) => ({ issue, parent: 1, order: issue }));
    const [first, ...others] = rows;
    const titled = [{ ...first, title: "The `Row`" }, ...others];
    assert.deepEqual(units({ rows: [{ issue: 1, chain: {} }, ...titled], groups, roadmap }), [
      "#2 The Row: todo",
      "#3 The group of 3: todo",
      "#4 The entry: todo",
      "#5 The item: todo",
      "#6 #6: todo",
    ]);
    // Issues 1 and 2 are on a loop of parents, so that 2 does not hang under 1.
    const looped = [{ issue: 1, parent: 2, chain: {} }, { issue: 2, parent: 1 }];
    assert.deepEqual(units({ rows: looped, groups }), ["#2 The group of 2: todo"]);
  });

  it("reads a sub-issue with no Row from the tracker, and one with units at work below it as at work", () => {
    const items = [
      { issue: 2, state: "OPEN" },
      { issue: 3, repo: "o/lib", state: "CLOSED" },
      { issue: 4, state: "CLOSED", stateReason: "NOT_PLANNED" },
      { issue: 5, state: "CLOSED", stateReason: "DUPLICATE" },
      { issue: 6 },
      { issue: 7 },
      { issue: 8 },
    ];
    const rows = [
      { issue: 9, parent: 7, status: "building" },
      { issue: 10, parent: 8, status: "not-started" },
      { issue: 11, status: "building", folder: "2-b/11-k" },
    ];
    assert.deepEqual(units({ rows, roadmap: [{ issue: 1, items }] }), [
      "#2 #2: todo",
      "o/lib#3 lib#3: done",
      "#7 #7: current",
      "#8 #8: todo",
    ]);
  });

  it("finds what is in flight at an issue or below it", () => {
    /** @param {object} row @param {object} [kid] */
    const flight = (row, kid) =>
      inFlight(
        nodeOf({ rows: [{ issue: 1, ...row }, ...(kid === undefined ? [] : [{ issue: 2, parent: 1, ...kid }])] }).node,
      );
    for (const status of ["building", "planning", "halted", "escalated", "complete", "in-progress", "next"]) {
      assert.ok(flight({ status }));
      assert.ok(flight({ status: "landed" }, { status }));
    }
    assert.ok(flight({ active: true }));
    for (const status of [
      "landed",
      "merged",
      "abandoned",
      "not-planned",
      "duplicate",
      "closed",
      "not-started",
      "no-board",
    ]) {
      assert.equal(flight({ status }, { status }), false);
    }
  });

  it("counts what stands below an issue, one with sub-issues by theirs", () => {
    /** @param {readonly object[]} rows */
    const words = (rows) => belowWords(nodeOf({ rows: [{ issue: 1 }, ...rows] }).node);
    assert.equal(words([{ issue: 2, parent: 1 }]), "1 sub-issue");
    assert.equal(
      words([
        { issue: 2, parent: 1, active: true, status: "halted" },
        { issue: 3, parent: 1, status: "escalated" },
        { issue: 4, parent: 1, status: "next" },
        { issue: 5, parent: 1, status: "landed" },
        { issue: 6, parent: 5, status: "landed" },
        { issue: 7, parent: 5, status: "landed" },
        { issue: 8, parent: 1, status: "landed" },
        { issue: 9, parent: 8 },
        { issue: 10, parent: 1, status: "landed", closed: true },
      ]),
      "6 sub-issues · 1 at work · 2 waiting on you · 1 up next · 3 landed",
    );
  });
});
