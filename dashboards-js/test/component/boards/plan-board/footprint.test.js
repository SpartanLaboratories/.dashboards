// Holds src/boards/plan-board/footprint.js: the files at the repository's root, a folder's own files, the folders
// drawn as one, their order, the generated boards left out, a folder's tone, what a Row's references find, the
// references of a gap's evidence, the Rows a folder and a file reach, and a folder and a file taken once.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  COUNTED,
  FILE_KINDS,
  countedIn,
  folderTone,
  foldersIn,
  rowsAt,
} from "../../../../src/boards/plan-board/footprint.js";
import { FOLDER, boardOf } from "./models.js";

/** @typedef {import("../../../../src/boards/plan-board/types.js").Lined} Lined */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Shown} Shown */

const ALL = Object.keys(FILE_KINDS);

/**
 * A folder of the data.
 * @param {string} path
 * @param {Readonly<Record<string, number>>} kinds  its lines by kind of file
 * @param {readonly object[]} [children]
 * @param {object} [more]  its other fields
 */
const folder = (path, kinds, children = [], more = {}) => ({ path, kinds, children, ...more });

/**
 * The lines of an issue's board.
 * @param {{ readonly totals?: object; readonly tree?: readonly object[]; readonly largest?: readonly object[] }} record
 * @param {object} [fields]  the board's other fields
 * @returns {Lined}
 */
function linedOf({ totals = {}, tree = [], largest = [] }, fields = {}) {
  const footprint = { totals: { byKind: {}, ...totals }, tree, largest, rest: {} };
  const { lines } = boardOf({ asBuilt: { footprint }, ...fields });
  assert.ok(lines !== undefined);
  return lines;
}

/**
 * The folders shown below the repository's root, each as "<label> <lines>/<own>" with those shown in it.
 * @param {Lined} lines
 * @param {readonly string[]} [kinds]
 */
function shownIn(lines, kinds = COUNTED) {
  /** @param {Shown} shown @returns {unknown} */
  const said = ({ label, lines: count, own, folders }) =>
    folders.length === 0 ? `${label} ${count}/${own}` : [`${label} ${count}/${own}`, folders.map(said)];
  return foldersIn(lines.root, kinds).map(said);
}

/** @param {Lined} lines @param {string} id */
const reached = (lines, id) =>
  (lines.reach.get(id) ?? []).map(({ reference, how, file, folder: within, changed }) =>
    [reference, how, file ?? "-", within ?? "-", changed ? "changed" : "not changed"].join(" | "),
  );

describe("src/boards/plan-board/footprint.js", () => {
  it("counts the files at the root as what the folders leave", () => {
    const tree = [
      { ...folder("a/", { code: 50 }), files: 6, add: 30, del: 20 },
      { ...folder("b/", { documents: 15, odd: 4 }), files: 1, add: 10, del: 10 },
    ];
    const byKind = { code: { add: 50, del: 30 }, documents: { add: 10, del: 10 }, odd: { add: 5 }, build: {} };
    // Above the folders' sum: the files at the root are a folder of their own, whatever the largest files say.
    const largest = [{ path: "README.md", add: 900, del: 900, kind: "documents" }];
    const above = linedOf({ totals: { files: 10, add: 60, del: 40, byKind }, tree, largest });
    assert.deepEqual(above.root.children.at(-1), {
      path: "./",
      files: 3,
      add: 20,
      del: 10,
      kinds: [
        ["code", 30],
        ["documents", 5],
      ],
      children: [],
    });
    assert.deepEqual(
      [above.root.path, above.root.files, above.root.add, above.root.del, above.root.kinds],
      [
        "",
        10,
        60,
        40,
        [
          ["build", 0],
          ["code", 80],
          ["documents", 20],
        ],
      ],
    );
    assert.deepEqual([...above.folders.keys()], ["a/", "b/", "./"]);
    assert.equal(above.folders.get("./"), above.root.children[2]);
    assert.deepEqual(shownIn(above), ["a/ 50/50", "files at the root 35/35", "b/ 15/15"]);
    // Equal, and below: no file is left, so no such folder stands.
    const equal = linedOf({ totals: { files: 7, add: 60, del: 40, byKind }, tree });
    assert.deepEqual([...equal.folders.keys()], ["a/", "b/"]);
    const below = linedOf({ totals: { files: 5, add: 60, del: 40, byKind }, tree });
    assert.deepEqual([...below.folders.keys()], ["a/", "b/"]);
    // A file is left and no line: none below 0.
    const fewer = linedOf({ totals: { files: 9, add: 10, del: 5, byKind: { code: { add: 10, del: 5 } } }, tree });
    assert.deepEqual(fewer.root.children.at(-1), { path: "./", files: 2, add: 0, del: 0, kinds: [], children: [] });
    assert.ok(Object.isFrozen(above) && Object.isFrozen(above.root) && Object.isFrozen(above.root.children));
    // No record, and a tracking board: none.
    assert.equal(boardOf().lines, undefined);
    assert.equal(boardOf({ asBuilt: { footprint: { tree: [] } } }).lines, undefined);
    const whole = { totals: { byKind: {} }, tree: [], largest: [], rest: {} };
    assert.equal(boardOf({ kind: "tracking", asBuilt: { footprint: whole } }).lines, undefined);
    assert.deepEqual(Object.entries(FILE_KINDS), [
      ["code", "code"],
      ["tests", "tests"],
      ["dump", "ABI dumps"],
      ["build", "build files"],
      ["documents", "documents"],
      ["boards", "generated boards"],
    ]);
    assert.deepEqual(COUNTED, ["code", "tests", "dump", "build", "documents"]);
    assert.ok(Object.isFrozen(FILE_KINDS) && Object.isFrozen(COUNTED));
  });

  it("counts a folder's own files as what its folders leave of it", () => {
    const lines = linedOf({
      tree: [
        // 10 of which 7 below; 7 of 7; 7 of 9.
        folder("a/", { code: 6, tests: 4 }, [folder("a/x/", { code: 4 }), folder("a/y/", { tests: 3 })]),
        folder("b/", { code: 7 }, [folder("b/x/", { code: 4 }), folder("b/y/", { code: 3 })]),
        folder("c/", { code: 7 }, [folder("c/x/", { code: 5 }), folder("c/y/", { code: 4 })]),
        // A kind no table knows is counted nowhere.
        folder("d/", { code: 2, odd: 50 }, [folder("d/x/", { code: 1, odd: 50 })]),
      ],
    });
    assert.deepEqual(shownIn(lines), [
      ["a/ 10/3", ["x/ 4/4", "y/ 3/3"]],
      ["b/ 7/0", ["x/ 4/4", "y/ 3/3"]],
      ["c/ 7/0", ["x/ 5/5", "y/ 4/4"]],
      ["d/ 2/1", ["x/ 1/1"]],
    ]);
    const a = lines.folders.get("a/");
    assert.ok(a !== undefined);
    assert.deepEqual([countedIn(a, ["code"]), countedIn(a, ["tests", "code"]), countedIn(a, ["dump"])], [6, 10, 0]);
    assert.equal(countedIn(a, []), 0);
  });

  it("draws a folder as one with the one it holds only where one holds a line, and as many", () => {
    const lines = linedOf({
      tree: [
        // One child of the same count.
        folder("a/", { code: 9 }, [folder("a/b/", { code: 9 })]),
        // One of fewer: it has files of its own that changed.
        folder("c/", { code: 8 }, [folder("c/d/", { code: 3 })]),
        // Two, of which one has no line of the kinds counted.
        folder("e/", { code: 7, boards: 2 }, [folder("e/f/", { code: 7 }), folder("e/g/", { boards: 2 })]),
        // Three levels.
        folder("h/", { code: 6 }, [
          folder("h/i/", { code: 6 }, [folder("h/i/j/", { code: 6 }, [folder("h/i/j/k/", { code: 1 })])]),
        ]),
        // Two with lines.
        folder("l/", { code: 5 }, [folder("l/m/", { code: 3 }), folder("l/n/", { code: 2 })]),
        // A folder whose path does not begin with the one it stands in keeps its whole path.
        folder("o/", { code: 4 }, [folder("elsewhere/p/", { code: 4 })]),
      ],
    });
    assert.deepEqual(shownIn(lines), [
      "a/b/ 9/9",
      ["c/ 8/5", ["d/ 3/3"]],
      "e/f/ 7/7",
      ["h/i/j/ 6/5", ["k/ 1/1"]],
      ["l/ 5/0", ["m/ 3/3", "n/ 2/2"]],
      "o/elsewhere/p/ 4/4",
    ]);
    const shown = foldersIn(lines.root, COUNTED);
    assert.deepEqual(
      shown.map(({ folder: held }) => held.path),
      ["a/b/", "c/", "e/f/", "h/i/j/", "l/", "elsewhere/p/"],
    );
    assert.ok(Object.isFrozen(shown) && shown.every(Object.isFrozen));
  });

  it("orders folders by their lines, then by the code units of their paths", () => {
    const tree = [folder("a/", { code: 3 }), folder("m/", {}), folder("z/", { code: 9 }), folder("B/", { code: 3 })];
    assert.deepEqual(shownIn(linedOf({ tree })), ["z/ 9/9", "B/ 3/3", "a/ 3/3"]);
    const deep = [
      folder("top/", { code: 9 }, [
        folder("top/b/", { code: 2 }),
        folder("top/A/", { code: 2 }),
        folder("top/c/", { code: 5 }),
      ]),
    ];
    assert.deepEqual(shownIn(linedOf({ tree: deep })), [["top/ 9/0", ["c/ 5/5", "A/ 2/2", "b/ 2/2"]]]);
  });

  it("leaves the generated boards out of every sum", () => {
    const lines = linedOf({
      tree: [
        // Boards at the third level, beside documents.
        folder("docs/", { documents: 4, boards: 20 }, [
          folder("docs/plans/", { documents: 4, boards: 20 }, [
            folder("docs/plans/x/", { boards: 20 }),
            folder("docs/plans/y/", { documents: 4 }),
          ]),
        ]),
        folder("gen/", { code: 1, boards: 50 }),
        folder("src/", { code: 10 }),
        folder("p/", { code: 9, boards: 5 }, [folder("p/q/", { code: 6, boards: 5 })]),
        folder("only/", { boards: 3 }),
      ],
    });
    assert.deepEqual(shownIn(lines), ["src/ 10/10", ["p/ 9/3", ["q/ 6/6"]], "docs/plans/y/ 4/4", "gen/ 1/1"]);
    assert.deepEqual(shownIn(lines, ALL), [
      "gen/ 51/51",
      ["docs/plans/ 24/0", ["x/ 20/20", "y/ 4/4"]],
      ["p/ 14/3", ["q/ 11/11"]],
      "src/ 10/10",
      "only/ 3/3",
    ]);
  });

  it("takes a folder's tone from the one system that owns its code", () => {
    const systems = [
      { slug: "s", slot: 2 },
      { slug: "t" },
      { slug: "tool", name: "Internal Tooling", slot: 3 },
      { slug: "old", slot: 4, status: "archived" },
    ];
    const tree = [
      folder("slot/", { code: 1 }, [], { system: "s" }),
      folder("none/", { code: 1 }, [], { system: "t" }),
      folder("several/", { code: 1 }, [], { systems: 2 }),
      folder("no-system/", { code: 1 }),
      folder("unknown/", { code: 1 }, [], { system: "odd" }),
      folder("tooling/", { tests: 1 }, [], { system: "tool" }),
      folder("archived/", { dump: 1 }, [], { system: "old" }),
      folder("tests/", { tests: 1, documents: 5 }, [], { system: "s" }),
      folder("dump/", { dump: 1 }, [], { system: "s" }),
      folder("documents/", { documents: 1, build: 1, boards: 1 }, [], { system: "s" }),
    ];
    const lines = linedOf({ tree }, { systems });
    const { model } = boardOf({ systems });
    /** @param {readonly string[]} kinds */
    const tones = (kinds) =>
      Object.fromEntries([...lines.folders].map(([path, held]) => [path, folderTone(held, kinds, model)]));
    assert.deepEqual(tones(COUNTED), {
      "slot/": "system-2",
      "none/": "strong-neutral",
      "several/": "strong-neutral",
      "no-system/": "strong-neutral",
      "unknown/": "strong-neutral",
      "tooling/": "plain",
      "archived/": "strong-neutral",
      "tests/": "system-2",
      "dump/": "system-2",
      "documents/": "neutral",
    });
    // The kinds counted decide: with no kind a system owns among them, every folder is neutral.
    assert.deepEqual([...new Set(Object.values(tones(["documents", "build", "boards"])))], ["neutral"]);
    assert.equal(tones(["tests"])["slot/"], "neutral");
    assert.equal(tones(["tests"])["tests/"], "system-2");
  });

  it("finds a Row's files by the first rule that holds", () => {
    const largest = [
      { path: "src/a/one.test.js" },
      { path: `${FOLDER}/notes.md` },
      { path: "other/notes.md" },
      { path: "pkg/src/deep/inner/two.test.js" },
      { path: "x/dup.js" },
      { path: "y/dup.js" },
      { path: "q/solo.test.js" },
      { path: "top.js" },
    ];
    const tree = [
      folder("src/", {}, [folder("src/a/", {})]),
      folder("pkg/", {}),
      folder(`${FOLDER}/research/`, {}),
      folder("lib/", {}, [folder("lib/b/", {})]),
      folder("q/", {}),
    ];
    /** @param {string} path @param {string} [row] */
    const linked = (path, row = "a") => ({ class: path, path, rows: [row] });
    const lines = linedOf(
      { tree, largest },
      {
        tests: {
          added: [
            // 1: the same path.
            linked("src/a/one.test.js"),
            // 2: the same path from the board's own folder, though two files carry the name.
            linked("notes.md"),
            // 3: the same name with the reference's folders in order, an ellipsis standing for any; not out of order.
            linked("pkg/…/inner/two.test.js"),
            linked("./pkg/.../deep/two.test.js"),
            linked("inner/pkg/two.test.js"),
            linked("y/dup.js", "b"),
            // 4: a bare name one file has, and one two have.
            linked("solo.test.js"),
            linked("dup.js"),
            // 5: for a class the change added, the deepest folder the record keeps.
            linked("lib/b/new.test.js"),
            linked("research/found.test.js"),
            linked("nowhere/new.test.js"),
            // A class with no path, and one of another Row, give none.
            { class: "NoPath", rows: ["a"] },
            linked("top.js", "c"),
          ],
          amended: [linked("lib/amended.test.js"), linked("src/a/one.test.js")],
          // 6: a class that is only relevant is found among the largest files, or left out.
          relevant: [linked("lib/b/old.test.js"), linked("q/solo.test.js"), linked("src/a/one.test.js", "b")],
        },
        rows: [
          { id: "a", gap: { evidence: ["lib/b/gone.js:3 — words", "research/x.md", "bare.md — nowhere"] } },
          { id: "b" },
          { id: "c" },
          { id: "d", gap: { evidence: ["nowhere/at/all.js"] } },
        ],
      },
    );
    assert.deepEqual(reached(lines, "a"), [
      "src/a/one.test.js | linked test class | src/a/one.test.js | src/a/ | changed",
      `notes.md | linked test class | ${FOLDER}/notes.md | - | changed`,
      "pkg/…/inner/two.test.js | linked test class | pkg/src/deep/inner/two.test.js | pkg/ | changed",
      "./pkg/.../deep/two.test.js | linked test class | pkg/src/deep/inner/two.test.js | pkg/ | changed",
      "solo.test.js | linked test class | q/solo.test.js | q/ | changed",
      "lib/b/new.test.js | linked test class | - | lib/b/ | changed",
      `research/found.test.js | linked test class | - | ${FOLDER}/research/ | changed`,
      "lib/amended.test.js | linked test class | - | lib/ | changed",
      "q/solo.test.js | linked test class | q/solo.test.js | q/ | changed",
      "lib/b/gone.js | gap evidence | - | lib/b/ | not changed",
      `research/x.md | gap evidence | - | ${FOLDER}/research/ | not changed`,
    ]);
    assert.deepEqual(reached(lines, "b"), [
      "y/dup.js | linked test class | y/dup.js | - | changed",
      "src/a/one.test.js | linked test class | src/a/one.test.js | src/a/ | changed",
    ]);
    assert.deepEqual(reached(lines, "c"), ["top.js | linked test class | top.js | - | changed"]);
    assert.deepEqual([...lines.reach.keys()], ["a", "b", "c"]);
    // A bare name is in no folder as it is written, whatever folder's name begins it; from the board's own folder it
    // is in the deepest the record keeps.
    const bare = linedOf(
      { tree: [folder("bare", {}), folder("docs/", {})] },
      { rows: [{ id: "a", gap: { evidence: ["bare.md — words"] } }] },
    );
    assert.deepEqual(reached(bare, "a"), ["bare.md | gap evidence | - | docs/ | not changed"]);
    assert.ok([...lines.reach.values()].every((held) => Object.isFrozen(held) && held.every(Object.isFrozen)));
  });

  it("reads the references of a gap's evidence", () => {
    const largest = ["src/a.js", "src/b.js", "src/c.js", "#x.js", "https://e.example/src/a.js", "Nothing", "words"];
    const lines = linedOf(
      { tree: [folder("src/", {})], largest: largest.map((path) => ({ path })) },
      {
        rows: [
          {
            id: "a",
            gap: {
              evidence: [
                "src/a.js:12 — the number of a line, and words after a dash",
                "./src/b.js:3; src/c.js:40-52 - two parted by a semicolon",
                "#x.js — an issue's number is none",
                "https://e.example/src/a.js — an address is none",
                "Nothing here names src/a.js, and words has no ending",
                "src/a.js – once for the Row",
                "src/d.js",
                "words — src/c.js after the dash is not read",
              ],
            },
          },
        ],
      },
    );
    assert.deepEqual(reached(lines, "a"), [
      "src/a.js | gap evidence | src/a.js | src/ | changed",
      "src/b.js | gap evidence | src/b.js | src/ | changed",
      "src/c.js | gap evidence | src/c.js | src/ | changed",
      "src/d.js | gap evidence | - | src/ | not changed",
    ]);
  });

  it("gives the Rows a folder and a file reach, in the board's order", () => {
    const tree = [
      folder("src/", {}, [folder("src/a/", {}, [folder("src/a/b/", {})]), folder("src/c/", {})]),
      folder("other/", {}),
    ];
    const lines = linedOf(
      { totals: { files: 9 }, tree, largest: [{ path: "src/a/f.js" }, { path: "root.js" }] },
      {
        tests: {
          added: [
            { class: "F", path: "src/a/f.js", rows: ["r2"] },
            { class: "R", path: "root.js", rows: ["r4", "r2"] },
          ],
        },
        rows: [
          { id: "r2" },
          { id: "r1", gap: { evidence: ["src/a/b/gone.js"] } },
          { id: "r3", gap: { evidence: ["src/zzz.js"] } },
          { id: "r4" },
          { id: "r5" },
        ],
      },
    );
    // A folder: the Rows with a file below it, or a folder below it or above it.
    assert.deepEqual(rowsAt(lines, "src/a/"), ["r2", "r1", "r3"]);
    assert.deepEqual(rowsAt(lines, "src/"), ["r2", "r1", "r3"]);
    assert.deepEqual(rowsAt(lines, "src/a/b/"), ["r2", "r1", "r3"]);
    assert.deepEqual(rowsAt(lines, "src/c/"), ["r3"]);
    assert.deepEqual(rowsAt(lines, "other/"), []);
    // The root's own: the Rows with a file that has no folder.
    assert.deepEqual(rowsAt(lines, "./"), ["r2", "r4"]);
    // A file: the Rows whose reference found it.
    assert.deepEqual(rowsAt(lines, "src/a/f.js"), ["r2"]);
    assert.deepEqual(rowsAt(lines, "root.js"), ["r2", "r4"]);
    assert.deepEqual(rowsAt(lines, "src/a/nope.js"), []);
    assert.deepEqual(rowsAt(linedOf({}), "./"), []);
  });

  it("takes a folder and a file once, the first that names it", () => {
    const lines = linedOf({
      tree: [
        folder("a/", { code: 5 }),
        folder("a/", { code: 9 }, [folder("a/x/", { code: 9 })]),
        folder("b/", { code: 3 }, [folder("b/x/", { code: 1 }), folder("b/x/", { code: 2 })]),
      ],
      largest: [
        { path: "f.js", add: 1 },
        { path: "g.js", add: 2 },
        { path: "f.js", add: 9 },
      ],
    });
    assert.deepEqual(
      lines.root.children.map(({ path }) => path),
      ["a/", "b/"],
    );
    assert.deepEqual([...lines.folders.keys()], ["a/", "b/", "b/x/"]);
    assert.deepEqual(lines.folders.get("a/")?.kinds, [["code", 5]]);
    assert.deepEqual(lines.folders.get("b/x/")?.kinds, [["code", 1]]);
    assert.deepEqual(shownIn(lines), ["a/ 5/5", ["b/ 3/2", ["x/ 1/1"]]]);
    assert.deepEqual(
      lines.files.map(({ path, add }) => [path, add]),
      [
        ["f.js", 1],
        ["g.js", 2],
      ],
    );
    assert.equal(lines.record.largest.length, 3);
    // Once over the whole record, not among its neighbours alone, a folder before those it holds: one inside itself,
    // one that a folder before it holds, and the files at the root, where the record names a folder by their path.
    const again = folder("a/x/", { code: 2 }, [folder("a/x/y/", { code: 2 })]);
    const whole = linedOf({
      totals: { files: 9, byKind: { code: { add: 40 } } },
      tree: [
        folder("a/", { code: 5 }, [folder("a/", { code: 4 }), folder("a/x/", { code: 3 })]),
        folder("b/", { code: 3 }, [again, folder("b/x/", { code: 1 })]),
        folder("a/x/", { code: 8 }),
        folder("./", { code: 1 }),
      ],
    });
    assert.deepEqual([...whole.folders.keys()], ["a/", "a/x/", "b/", "b/x/", "./"]);
    assert.deepEqual(shownIn(whole), [["a/ 5/2", ["x/ 3/3"]], ["b/ 3/2", ["x/ 1/1"]], "files at the root 1/1"]);
    assert.ok(Object.isFrozen(whole.root.children) && Object.isFrozen(whole.folders.get("a/")?.children));
  });
});
