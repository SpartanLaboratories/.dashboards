// Holds src/boards/plan-board/read-footprint.js: each field of the lines a change touched, folder by folder, read into
// the model, or refused at its place; a record that is not whole read as none; and folders nested too deep refused.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFootprint } from "../../../../src/boards/plan-board/read-footprint.js";
import { assertLeftOutAlike, assertRefused, faultsOf, messagesOf, modelOf, placed, planData } from "./models.js";

/** @typedef {import("../../../../src/boards/reading.js").Gathered} Gathered */

/** The lines by folder with every field the board reads, and the one it reads past, 5. */
const FOOTPRINT = {
  computed: { base: "abc1234", merge: "def5678", from: 5 },
  totals: {
    files: 9,
    add: 120,
    del: 30,
    byKind: { tests: { files: 3, add: 40, del: 10 }, code: { files: 5, add: 70, del: 20 }, "my kind": { files: 1 } },
  },
  tree: [
    {
      path: "src/",
      files: 5,
      add: 70,
      del: 20,
      kinds: { code: 90, "my kind": 0 },
      system: "core",
      systems: 1,
      children: [{ path: "src/a/", files: 2, add: 30, del: 5, kinds: { code: 35 }, children: [] }],
    },
  ],
  largest: [{ path: "src/a/x.js", add: 20, del: 5, bin: true, kind: "code", system: "core" }],
  rest: { files: 8, add: 100, del: 25 },
};
const FIELDS = { asBuilt: { footprint: FOOTPRINT } };

/** What the reader makes of FOOTPRINT, written out by hand. */
const READ = {
  base: "abc1234",
  merge: "def5678",
  totals: {
    files: 9,
    add: 120,
    del: 30,
    byKind: [
      ["code", { files: 5, add: 70, del: 20 }],
      ["my kind", { files: 1, add: 0, del: 0 }],
      ["tests", { files: 3, add: 40, del: 10 }],
    ],
  },
  tree: [
    {
      path: "src/",
      files: 5,
      add: 70,
      del: 20,
      kinds: [
        ["code", 90],
        ["my kind", 0],
      ],
      system: "core",
      systems: 1,
      children: [{ path: "src/a/", files: 2, add: 30, del: 5, kinds: [["code", 35]], children: [] }],
    },
  ],
  largest: [{ path: "src/a/x.js", add: 20, del: 5, binary: true, kind: "code", system: "core" }],
  rest: { files: 8, add: 100, del: 25 },
};
const NO_LINES = { files: 0, add: 0, del: 0 };
/** The least record that stands. */
const LEAST = { totals: { byKind: {} }, tree: [], largest: [], rest: {} };

const AT = "asBuilt.footprint";
const FOLDER = `${AT}.tree.0`;
const FILE = `${AT}.largest.0`;
/** A value of another JSON type than its field's, at each field the reader reads. */
const OF_ANOTHER_TYPE = {
  [AT]: 5,
  [`${AT}.computed`]: 5,
  [`${AT}.computed.base`]: 5,
  [`${AT}.computed.merge`]: 5,
  [`${AT}.totals`]: 5,
  [`${AT}.totals.files`]: "9",
  [`${AT}.totals.add`]: "120",
  [`${AT}.totals.del`]: "30",
  [`${AT}.totals.byKind`]: [],
  [`${AT}.totals.byKind.code`]: 5,
  [`${AT}.totals.byKind.code.files`]: "5",
  [`${AT}.totals.byKind.code.add`]: "70",
  [`${AT}.totals.byKind.code.del`]: "20",
  [`${AT}.totals.byKind.my kind.files`]: "1",
  [`${AT}.tree`]: {},
  [FOLDER]: 5,
  [`${FOLDER}.path`]: 5,
  [`${FOLDER}.files`]: "5",
  [`${FOLDER}.add`]: "70",
  [`${FOLDER}.del`]: "20",
  [`${FOLDER}.kinds`]: [],
  [`${FOLDER}.kinds.code`]: "90",
  [`${FOLDER}.system`]: 5,
  [`${FOLDER}.systems`]: "1",
  [`${FOLDER}.children`]: {},
  [`${FOLDER}.children.0`]: 5,
  [`${FOLDER}.children.0.path`]: 5,
  [`${FOLDER}.children.0.add`]: "30",
  [`${AT}.largest`]: {},
  [FILE]: 5,
  [`${FILE}.path`]: 5,
  [`${FILE}.add`]: "20",
  [`${FILE}.del`]: "5",
  [`${FILE}.bin`]: "yes",
  [`${FILE}.kind`]: 5,
  [`${FILE}.system`]: 5,
  [`${AT}.rest`]: 5,
  [`${AT}.rest.files`]: "8",
  [`${AT}.rest.add`]: "100",
  [`${AT}.rest.del`]: "25",
};
/** The places of the counts. */
const COUNTS = [
  `${AT}.totals.files`,
  `${AT}.totals.add`,
  `${AT}.totals.del`,
  `${AT}.totals.byKind.code.files`,
  `${AT}.totals.byKind.code.add`,
  `${AT}.totals.byKind.code.del`,
  `${FOLDER}.files`,
  `${FOLDER}.add`,
  `${FOLDER}.del`,
  `${FOLDER}.kinds.code`,
  `${FOLDER}.systems`,
  `${FOLDER}.children.0.files`,
  `${FILE}.add`,
  `${FILE}.del`,
  `${AT}.rest.files`,
  `${AT}.rest.add`,
  `${AT}.rest.del`,
];

/** @param {unknown} value */
function assertFrozen(value) {
  if (typeof value === "object" && value !== null) {
    assert.ok(Object.isFrozen(value), JSON.stringify(value));
    Object.values(value).forEach(assertFrozen);
  }
}

/** @param {unknown} footprint */
const read = (footprint) => modelOf({ asBuilt: { footprint } }).asBuilt?.footprint;

/**
 * Folders nested one in another.
 * @param {number} levels
 * @returns {readonly object[]}  the top folders, one
 */
function nested(levels) {
  /** @type {object[]} */
  let folders = [];
  for (let level = levels; level >= 1; level -= 1) {
    folders = [{ path: `${"a/".repeat(level)}`, children: folders }];
  }
  return folders;
}

describe("src/boards/plan-board/read-footprint.js", () => {
  it("reads each field of the lines by folder absent, empty, of another type, of another form or unknown", () => {
    const before = JSON.stringify(FIELDS);
    const footprint = read(FOOTPRINT);
    assert.deepEqual(footprint, READ);
    assertFrozen(footprint);
    assert.equal(JSON.stringify(FIELDS), before);

    // Absent: with the totals by kind, the tree, the largest files or the rest missing, no record.
    assert.equal(modelOf({ asBuilt: {} }).asBuilt?.footprint, undefined);
    assert.deepEqual(read(LEAST), { totals: { ...NO_LINES, byKind: [] }, tree: [], largest: [], rest: NO_LINES });
    for (const part of ["totals", "totals.byKind", "tree", "largest", "rest"]) {
      assert.equal(read(placed(LEAST, part)), undefined, part);
      assert.equal(read(placed(FOOTPRINT, part)), undefined, part);
      assert.equal(read(placed(FOOTPRINT, part, null)), undefined, part);
    }
    assert.equal(read({}), undefined);
    assert.deepEqual(read(placed(FOOTPRINT, "computed")), placed(placed(READ, "base"), "merge"));
    assert.deepEqual(read(placed(FOOTPRINT, "computed.base")), placed(READ, "base"));
    const bare = { ...LEAST, tree: [{ files: 1 }, { path: "a/" }], largest: [{ add: 1 }, { path: "x" }] };
    assert.deepEqual(read(bare), {
      totals: { ...NO_LINES, byKind: [] },
      tree: [{ path: "a/", ...NO_LINES, kinds: [], children: [] }],
      largest: [{ path: "x", add: 0, del: 0, binary: false }],
      rest: NO_LINES,
    });

    // Empty: null, an empty string and white space alone read as the field left out.
    assertLeftOutAlike(FIELDS, Object.keys(OF_ANOTHER_TYPE));

    // Of another type, and of another form.
    assertRefused(FIELDS, "field-type", OF_ANOTHER_TYPE);
    assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, -1])));
    assertRefused(FIELDS, "field-form", Object.fromEntries(COUNTS.map((place) => [place, 1.5])));
    // A record that is not whole is still read through.
    assert.deepEqual(faultsOf(planData({ asBuilt: { footprint: { tree: [{ path: 5 }], largest: "x" } } })), [
      "field-type at '/asBuilt/footprint/tree/0/path'",
      "field-type at '/asBuilt/footprint/largest'",
    ]);

    // Unknown: a kind of file and a system no table knows are kept as they are written.
    const odd = read({
      ...LEAST,
      totals: { byKind: { "a b/c#d": { add: 1 } } },
      tree: [{ path: "a/", kinds: { "a b/c#d": 1 }, system: "odd" }],
      largest: [{ path: "x", kind: "odd", system: "odd" }],
    });
    assert.deepEqual(odd?.totals.byKind, [["a b/c#d", { files: 0, add: 1, del: 0 }]]);
    assert.deepEqual(odd?.tree[0]?.kinds, [["a b/c#d", 1]]);
    assert.equal(odd?.tree[0]?.system, "odd");
    assert.deepEqual(odd?.largest, [{ path: "x", add: 0, del: 0, binary: false, kind: "odd", system: "odd" }]);
    /** @type {Gathered[]} */
    const found = [];
    assert.deepEqual(readFootprint(FOOTPRINT, [], found), READ);
    assert.deepEqual(found, []);
  });

  it("refuses folders nested too deep", () => {
    /** @param {number} levels */
    const depthOf = (levels) => {
      let depth = 0;
      for (let folders = read({ ...LEAST, tree: nested(levels) })?.tree ?? []; folders.length > 0; depth += 1) {
        folders = folders[0]?.children ?? [];
      }
      return depth;
    };
    assert.equal(depthOf(32), 32);
    const place = `/asBuilt/footprint/tree${"/0/children".repeat(32)}`;
    const tooDeep = planData({ asBuilt: { footprint: { ...LEAST, tree: nested(33) } } });
    assert.deepEqual(faultsOf(tooDeep), [`tree-depth at '${place}'`]);
    assert.deepEqual(messagesOf(tooDeep), ["must nest no deeper than 32 levels"]);
    assert.deepEqual(faultsOf(planData({ asBuilt: { footprint: { ...LEAST, tree: nested(40) } } })), [
      `tree-depth at '${place}'`,
    ]);
  });
});
