// Holds src/boards/plan-board/folders.js: a level of folders as a ShareBar with a Disclosure for each folder that
// holds folders, the two sides of the Switch with keys of their own, what is said where a side has no line and where
// only documents and boards changed, the largest files and what the rest hold, the entries of a folder and of a file,
// a Row's files in its entry, and what is said where the lines are not recorded.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { folderEntries, foldersPart, rowFilesPart } from "../../../../src/boards/plan-board/folders.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

const KEY = "how-built/lines";

/**
 * A folder of the data.
 * @param {string} path
 * @param {Readonly<Record<string, number>>} kinds  its lines by kind of file
 * @param {readonly object[]} [children]
 * @param {object} [more]  its other fields
 */
const folder = (path, kinds, children = [], more = {}) => ({ path, kinds, children, ...more });

/**
 * The fields of a landed board that records the lines its change touched.
 * @param {object} record  the record's fields beside empty totals, tree, largest files and rest
 * @param {object} [fields]  the board's other fields
 */
const recorded = (record, fields = {}) => ({
  status: "built",
  asBuilt: { footprint: { totals: { byKind: {} }, tree: [], largest: [], rest: {}, ...record } },
  ...fields,
});

/** @param {object} record @param {object} [fields] */
const panelOf = (record, fields) => foldersPart(KEY, boardOf(recorded(record, fields)));

/** @param {BoardElement} element */
const textOf = (element) => ("text" in element ? (element.text ?? "") : "");

/** @param {BoardElement} element  @returns the parts of a bar, each as its key below the bar's, value, text and tone */
const partsOf = (element) =>
  element.kind === "ShareBar"
    ? element.parts.map(({ key, text, tone, value }) => [key.slice(element.key.length), value, text, tone])
    : [];

/** @param {BoardElement} panel  @returns the two sides of the Switch */
const sidesOf = (panel) => {
  const control = at(`${KEY}/generated`, panel);
  assert.ok(control.kind === "Switch");
  return { control, off: control.offChildren ?? [], on: control.onChildren ?? [] };
};

/** @param {object} record @param {object} [fields]  @returns each entry by its subject, with its text and its lines */
const entriesOf = (record, fields) =>
  folderEntries(boardOf(recorded(record, fields))).map(({ children = [], subject, text }) => [
    subject,
    text,
    children.map(wordsOf),
  ]);

describe("src/boards/plan-board/folders.js", () => {
  it("draws a level as a ShareBar with a Disclosure for each folder, and its own files last", () => {
    // Three levels: src/ holds a/ and b/ and 5 lines of its own; a/ holds deep/ and 10 lines of its own.
    const tree = [
      folder("src/", { code: 65 }, [
        folder("src/a/", { code: 40 }, [folder("src/a/deep/", { code: 30 })], { system: "core" }),
        folder("src/b/", { code: 20 }, [], { system: "odd" }),
      ]),
      folder("docs/", { documents: 30 }),
    ];
    const byKind = { documents: { files: 3, add: 20, del: 10 }, code: { files: 6, add: 50, del: 20 } };
    const totals = { files: 9, add: 70, del: 30, byKind };
    const systems = [{ slug: "core", name: "Core", slot: 3 }];
    const panel = panelOf({ totals, tree }, { systems, rows: [{ id: "a" }] });
    assert.deepEqual([panel.kind, panel.key, panel.text], ["Panel", KEY, "The lines this change touched"]);
    assert.deepEqual(keys(panel), [
      `${KEY}/lede`,
      `${KEY}/facts`,
      `${KEY}/kinds`,
      `${KEY}/generated`,
      `${KEY}/legend/systems`,
      `${KEY}/legend/lines`,
    ]);
    assert.equal(
      wordsOf(at(`${KEY}/lede`, panel)),
      "Where this change landed in the repository: each folder by the lines changed under it.",
    );
    // The lines drawn are those of the side that shows first: 65 and 30, and the 5 the folders leave of the totals.
    assert.deepEqual(lines(at(`${KEY}/facts`, panel)), [
      "9 files changed",
      "+70 −30 lines",
      "drawn: 100 lines of the kinds counted",
    ]);
    assert.deepEqual(keys(at(`${KEY}/facts`, panel)), [
      `${KEY}/facts/files`,
      `${KEY}/facts/lines`,
      `${KEY}/facts/drawn`,
    ]);
    const { control, off, on } = sidesOf(panel);
    assert.deepEqual(
      [control.text, control.on, off.length, on.length],
      ["Count the generated boards too", undefined, 1, 1],
    );
    const side = `${KEY}/without`;
    assert.deepEqual(
      off.map(({ key, kind }) => [kind, key]),
      [["Group", side]],
    );
    // The top level: a part for each top folder, the files at the root a folder among them, and no part of its own.
    assert.deepEqual(keys(at(side, panel)), [
      `${side}/bar`,
      `${side}/folder/src%002F`,
      `${side}/folder/docs%002F`,
      `${side}/folder/.%002F`,
      `${side}/files`,
    ]);
    assert.deepEqual(partsOf(at(`${side}/bar`, panel)), [
      ["/folder/src%002F", 65, "src/: 65 lines", "strong-neutral"],
      ["/folder/docs%002F", 30, "docs/: 30 lines", undefined],
      ["/folder/.%002F", 5, "files at the root: 5 lines", "strong-neutral"],
    ]);
    // A folder that holds folders: a Disclosure, closed, of its Chip, the bar of its level and its folders; its own
    // files are the last part of its bar, in the tone background.
    const top = at(`${side}/folder/src%002F`, panel);
    assert.deepEqual(
      [top.kind, textOf(top), top.kind === "Disclosure" ? top.open : "", keys(top)],
      [
        "Disclosure",
        "src/ · 65 lines",
        undefined,
        [
          `${side}/folder/src%002F/chip`,
          `${side}/folder/src%002F/bar`,
          `${side}/folder/src%002Fa%002F`,
          `${side}/folder/src%002Fb%002F`,
        ],
      ],
    );
    assert.deepEqual(partsOf(at(`${side}/folder/src%002F/bar`, panel)), [
      ["/folder/src%002Fa%002F", 40, "a/: 40 lines", "system-3"],
      ["/folder/src%002Fb%002F", 20, "b/: 20 lines", "strong-neutral"],
      ["/own", 5, "its own files: 5 lines", "background"],
    ]);
    const second = at(`${side}/folder/src%002Fa%002F`, panel);
    assert.deepEqual(
      [second.kind, textOf(second), keys(second)],
      [
        "Disclosure",
        "a/ · 40 lines",
        [
          `${side}/folder/src%002Fa%002F/chip`,
          `${side}/folder/src%002Fa%002F/bar`,
          `${side}/folder/src%002Fa%002Fdeep%002F`,
        ],
      ],
    );
    assert.deepEqual(partsOf(at(`${side}/folder/src%002Fa%002F/bar`, panel)), [
      ["/folder/src%002Fa%002Fdeep%002F", 30, "deep/: 30 lines", "strong-neutral"],
      ["/own", 10, "its own files: 10 lines", "background"],
    ]);
    // A folder with none shown in it: a line of its Chip and its lines, under the same key.
    for (const [path, words] of [
      ["src%002Fa%002Fdeep%002F", "src/a/deep/ 30 lines"],
      ["src%002Fb%002F", "src/b/ 20 lines"],
      ["docs%002F", "docs/ 30 lines"],
      [".%002F", "./ 5 lines"],
    ]) {
      const line = at(`${side}/folder/${path}`, panel);
      assert.deepEqual(
        [line.kind, "place" in line ? line.place : "", keys(line), wordsOf(line)],
        ["Group", { kind: "wrap" }, [`${side}/folder/${path}/chip`, `${side}/folder/${path}/lines`], words],
        path,
      );
    }
    // The Chip is of the folder's path, and chooses it.
    const chip = at(`${side}/folder/src%002F/chip`, panel);
    assert.deepEqual(
      [chip.kind, textOf(chip), chip.subject, chip.action],
      ["Chip", "src/", "folder:src/", { kind: "select", keys: ["folder:src/"] }],
    );
    assert.equal(at(`${side}/folder/.%002F/chip`, panel).subject, "folder:./");
    // Each kind the record counts, in the kinds' order.
    assert.deepEqual(lines(at(`${KEY}/kinds`, panel)), ["code 6 files · 70 lines", "documents 3 files · 30 lines"]);
    assert.deepEqual(keys(at(`${KEY}/kinds`, panel)), [`${KEY}/kinds/code`, `${KEY}/kinds/documents`]);
    assert.deepEqual(keys(at(`${KEY}/kinds/code`, panel)), [`${KEY}/kinds/code/label`, `${KEY}/kinds/code/words`]);
    // The Legends: the colour of the one system drawn in its own, and the tones that are no system's.
    assert.deepEqual(lines(at(`${KEY}/legend/systems`, panel)), ["Core"]);
    assert.deepEqual(lines(at(`${KEY}/legend/lines`, panel)), [
      "code, tests or ABI dumps of several systems, or of a system with no colour on this board",
      "documents, build files and generated boards only: no system colour",
      "a folder's own files: what its folders leave of it",
      "a part: the lines changed under the folder, added plus removed, of the kinds counted; a folder that holds one " +
        "folder alone is drawn as one with it",
    ]);
    assert.deepEqual(keys(at(`${KEY}/legend/lines`, panel)), [
      `${KEY}/legend/lines/several`,
      `${KEY}/legend/lines/documents`,
      `${KEY}/legend/lines/own`,
      `${KEY}/legend/lines/part`,
    ]);
    // With the merge the record was read at, the Legend says how; a base that is left out is no parent.
    /** @param {object} computed */
    const read = (computed) => wordsOf(at(`${KEY}/legend/lines/read`, panelOf({ totals, tree, computed })));
    const after = "; folders kept four levels below the repository's root, the largest files by name";
    assert.equal(
      read({ base: "aaaaaaa", merge: "bbbbbbb" }),
      `read with git at the landing, the merge against its first parent (aaaaaaa → bbbbbbb)${after}`,
    );
    assert.equal(
      read({ merge: "bbbbbbb" }),
      `read with git at the landing, the merge against its first parent (no parent → bbbbbbb)${after}`,
    );
  });

  it("draws two sides with keys of their own", () => {
    const tree = [
      folder("src/", { code: 20, boards: 10 }, [folder("src/a/", { code: 15 }), folder("src/gen/", { boards: 10 })]),
      folder("boards/", { boards: 40 }),
    ];
    const byKind = { code: { files: 2, add: 15, del: 5 }, boards: { files: 3, add: 30, del: 20 } };
    const largest = [
      { path: "src/a/one.js", add: 10, del: 5, kind: "code" },
      { path: "boards/plan.json", add: 30, del: 10, kind: "boards" },
    ];
    const panel = panelOf({ totals: { files: 5, add: 45, del: 25, byKind }, tree, largest });
    const { off, on } = sidesOf(panel);
    assert.deepEqual([off.map(({ key }) => key), on.map(({ key }) => key)], [[`${KEY}/without`], [`${KEY}/with`]]);
    // The side without the generated boards: src/ alone, one with the folder that holds its code.
    assert.deepEqual(keys(at(`${KEY}/without`, panel)), [
      `${KEY}/without/bar`,
      `${KEY}/without/folder/src%002F`,
      `${KEY}/without/files`,
    ]);
    assert.deepEqual(partsOf(at(`${KEY}/without/bar`, panel)), [
      ["/folder/src%002F", 20, "src/: 20 lines", "strong-neutral"],
    ]);
    assert.deepEqual(partsOf(at(`${KEY}/without/folder/src%002F/bar`, panel)), [
      ["/folder/src%002Fa%002F", 15, "a/: 15 lines", "strong-neutral"],
      ["/own", 5, "its own files: 5 lines", "background"],
    ]);
    // The side with them: the same folders by other lines, in another order, and two more.
    assert.deepEqual(keys(at(`${KEY}/with`, panel)), [
      `${KEY}/with/bar`,
      `${KEY}/with/folder/boards%002F`,
      `${KEY}/with/folder/src%002F`,
      `${KEY}/with/files`,
    ]);
    assert.deepEqual(partsOf(at(`${KEY}/with/bar`, panel)), [
      ["/folder/boards%002F", 40, "boards/: 40 lines", undefined],
      ["/folder/src%002F", 30, "src/: 30 lines", "strong-neutral"],
    ]);
    assert.deepEqual(partsOf(at(`${KEY}/with/folder/src%002F/bar`, panel)), [
      ["/folder/src%002Fa%002F", 15, "a/: 15 lines", "strong-neutral"],
      ["/folder/src%002Fgen%002F", 10, "gen/: 10 lines", undefined],
      ["/own", 5, "its own files: 5 lines", "background"],
    ]);
    // No key of one side is a key of the other, and both sides choose the same folder and file.
    const [first, second] = [off, on].map((side) => side.flatMap(elementsOf));
    const ownKeys = new Set(first?.map(({ key }) => key));
    assert.deepEqual(
      second?.filter(({ key }) => ownKeys.has(key)),
      [],
    );
    assert.ok(first?.every(({ key }) => key.startsWith(`${KEY}/without/`) || key === `${KEY}/without`));
    assert.ok(second?.every(({ key }) => key.startsWith(`${KEY}/with/`) || key === `${KEY}/with`));
    assert.deepEqual(
      ["without", "with"].map((side) => at(`${KEY}/${side}/folder/src%002F/chip`, panel).subject),
      ["folder:src/", "folder:src/"],
    );
    // A side lists the largest files of its own kinds.
    assert.deepEqual(
      ["without", "with"].map((side) => [
        textOf(at(`${KEY}/${side}/files`, panel)),
        lines(at(`${KEY}/${side}/files`, panel)),
      ]),
      [
        [
          "The files · 1 of the kinds counted",
          ["every file of the change is named", "src/a/one.js Kind code Lines +10 −5"],
        ],
        [
          "The files · 2 of the kinds counted",
          [
            "every file of the change is named",
            "src/a/one.js Kind code Lines +10 −5",
            "boards/plan.json Kind generated boards Lines +30 −10",
          ],
        ],
      ],
    );
    // An entry of the inspector stands once for a folder and for a file that both sides draw.
    assert.deepEqual(
      folderEntries(boardOf(recorded({ totals: { byKind }, tree, largest }))).map(({ subject }) => subject),
      [
        "folder:src/",
        "folder:src/a/",
        "folder:src/gen/",
        "folder:boards/",
        "file:src/a/one.js",
        "file:boards/plan.json",
      ],
    );
  });

  it("says so where a side has no line, and where only documents and boards changed", () => {
    const none = "No line of the kinds counted here changed.";
    const note =
      "No code, tests, ABI dump or build file changed in this repository: this change landed documents and boards " +
      "only.";
    // Generated boards alone: the side without them says that no line changed, in place of its bar, its folders and
    // its files.
    const boards = panelOf({
      totals: { files: 2, add: 30, del: 10, byKind: { boards: { files: 2, add: 30, del: 10 } } },
      tree: [folder("docs/", { boards: 40 })],
      largest: [{ path: "docs/plan.json", add: 30, del: 10, kind: "boards" }],
    });
    assert.deepEqual(keys(at(`${KEY}/without`, boards)), [`${KEY}/without/none`]);
    assert.deepEqual(
      [at(`${KEY}/without/none`, boards).kind, wordsOf(at(`${KEY}/without/none`, boards))],
      ["Text", none],
    );
    assert.deepEqual(keys(at(`${KEY}/with`, boards)), [
      `${KEY}/with/bar`,
      `${KEY}/with/folder/docs%002F`,
      `${KEY}/with/files`,
    ]);
    assert.equal(wordsOf(at(`${KEY}/facts/drawn`, boards)), "drawn: 0 lines of the kinds counted");
    assert.equal(wordsOf(at(`${KEY}/note`, boards)), note);
    assert.deepEqual(keys(boards).slice(0, 4), [`${KEY}/lede`, `${KEY}/facts`, `${KEY}/note`, `${KEY}/kinds`]);
    // Documents and boards: both sides draw, and the note stands.
    const documents = panelOf({
      totals: { byKind: { documents: { files: 1, add: 5, del: 0 }, boards: { files: 2, add: 30, del: 10 } } },
      tree: [folder("docs/", { documents: 5, boards: 40 })],
    });
    assert.deepEqual(keys(at(`${KEY}/without`, documents)).slice(0, 1), [`${KEY}/without/bar`]);
    assert.equal(wordsOf(at(`${KEY}/note`, documents)), note);
    assert.deepEqual(lines(at(`${KEY}/kinds`, documents)), [
      "documents 1 file · 5 lines",
      "generated boards 2 files · 40 lines",
    ]);
    // A file of code, of tests, of an ABI dump or of the build takes the note away; a kind counted with no file, and
    // one no table knows, do not.
    for (const kind of ["code", "tests", "dump", "build"]) {
      const built = panelOf({ totals: { byKind: { [kind]: { files: 1 }, documents: { files: 1 } } } });
      assert.ok(!keys(built).includes(`${KEY}/note`), kind);
    }
    const unknown = panelOf({ totals: { byKind: { code: { files: 0 }, odd: { files: 3, add: 9 } } } });
    assert.ok(keys(unknown).includes(`${KEY}/note`));
    // A kind no table knows is not listed, and where nothing is drawn the Legend has nothing to say of a part.
    assert.deepEqual(lines(at(`${KEY}/kinds`, unknown)), ["code 0 files · 0 lines"]);
    assert.deepEqual(keys(at(`${KEY}/with`, unknown)), [`${KEY}/with/none`]);
    assert.ok(!keys(unknown).some((key) => key.startsWith(`${KEY}/legend/`)));
  });

  it("says how many of the largest files stand, and what the rest hold", () => {
    const tree = [folder("src/", { code: 60 }, [folder("src/a/", { code: 30 })])];
    const largest = [
      { path: "src/a/one.js", add: 20, del: 10, kind: "code" },
      { path: "src/logo.png", bin: true, kind: "code" },
      { path: "src/data.bin", add: 4, del: 2, kind: "odd" },
      { path: "top.js", add: 1, del: 0, kind: "code" },
    ];
    const byKind = { code: { files: 9, add: 40, del: 20 } };
    const side = `${KEY}/without`;
    // A rest: how many of the largest stand, and what the others hold. A file of a kind no table knows is not listed.
    const some = panelOf({ totals: { byKind }, tree, largest, rest: { files: 6, add: 15, del: 9 } });
    const files = at(`${side}/files`, some);
    assert.deepEqual(
      [files.kind, textOf(files), files.kind === "Disclosure" ? files.open : ""],
      ["Disclosure", "The largest files · 3 of the kinds counted", undefined],
    );
    assert.deepEqual(keys(files), [
      `${side}/files/rest`,
      `${side}/file/src%002Fa%002Fone.js`,
      `${side}/file/src%002Flogo.png`,
      `${side}/file/top.js`,
    ]);
    assert.equal(
      wordsOf(at(`${side}/files/rest`, some)),
      "of the 4 largest; the other 6 files, +15 −9 lines, summed in their folders",
    );
    // A file: its path, its kind and its lines; a binary file has none counted.
    assert.deepEqual(lines(files).slice(1), [
      "src/a/one.js Kind code Lines +20 −10",
      "src/logo.png Kind code Lines binary",
      "top.js Kind code Lines +1 −0",
    ]);
    const row = at(`${side}/file/src%002Fa%002Fone.js`, some);
    assert.deepEqual(
      [row.kind, textOf(row), keys(row)],
      ["Row", "src/a/one.js", [`${side}/file/src%002Fa%002Fone.js/kind`, `${side}/file/src%002Fa%002Fone.js/lines`]],
    );
    // It chooses itself and the deepest folder the record keeps that holds it; a file at the root has none.
    assert.deepEqual(
      [row.subject, row.action],
      ["file:src/a/one.js", { kind: "select", keys: ["file:src/a/one.js", "folder:src/a/"] }],
    );
    assert.deepEqual(at(`${side}/file/src%002Flogo.png`, some).action, {
      kind: "select",
      keys: ["file:src/logo.png", "folder:src/"],
    });
    assert.deepEqual(at(`${side}/file/top.js`, some).action, { kind: "select", keys: ["file:top.js"] });
    assert.equal(
      wordsOf(at(`${side}/files/rest`, panelOf({ totals: { byKind }, tree, largest, rest: { files: 1, add: 2 } }))),
      "of the 4 largest; the other 1 file, +2 −0 lines, summed in their folders",
    );
    // No rest: every file is named.
    const every = panelOf({ totals: { byKind }, tree, largest });
    assert.equal(textOf(at(`${side}/files`, every)), "The files · 3 of the kinds counted");
    assert.equal(wordsOf(at(`${side}/files/rest`, every)), "every file of the change is named");
  });

  it("says in the entry of a folder and of a file whose it is", () => {
    const systems = [
      { slug: "core", name: "Core", slot: 3 },
      { slug: "bare", name: "Bare" },
    ];
    const tree = [
      folder("one/", { code: 10, tests: 5 }, [], { files: 2, add: 9, del: 6, system: "core", systems: 1 }),
      folder("two/", { code: 8 }, [], { files: 1, add: 8, systems: 2 }),
      folder("mixed/", { code: 6 }, [], { systems: 1 }),
      folder("none/", { documents: 4, odd: 9 }, [], { systems: 0 }),
      folder("bare/", { code: 3 }, [], { system: "bare" }),
      folder("gone/", { code: 2 }, [], { system: "lost" }),
      folder("outer/", { code: 1 }, [folder("outer/inner/", { code: 1 })]),
    ];
    const largest = [
      { path: "one/a.js", add: 5, del: 4, kind: "code", system: "core" },
      { path: "two/b.js", add: 8, del: 0, kind: "code" },
      { path: "one/logo.png", bin: true, kind: "documents" },
      { path: "none/c.odd", add: 1, del: 1, kind: "odd", system: "lost" },
      { path: "none/d", add: 2, del: 0 },
      { path: "none/e.x", add: 1, del: 0, kind: "constructor" },
    ];
    // The evidence of a Row names two files of kinds no table knows, which no side lists: the second by a name that
    // every object has.
    const rows = [{ id: "a", name: "The `first`", gap: { evidence: ["none/c.odd", "none/e.x"] } }];
    const fields = { systems, rows };
    const entries = entriesOf({ totals: { byKind: {} }, tree, largest }, fields);
    assert.deepEqual(entries, [
      [
        "folder:one/",
        "one/",
        ["2 files · +9 −6 lines", "Lines by kind code: 10 tests: 5", "systems Core", "Rows it reaches none found"],
      ],
      [
        "folder:two/",
        "two/",
        ["1 file · +8 −0 lines", "Lines by kind code: 8", "systems 2 systems", "Rows it reaches none found"],
      ],
      [
        "folder:mixed/",
        "mixed/",
        [
          "0 files · +0 −0 lines",
          "Lines by kind code: 6",
          "systems one system, and files outside every system's paths",
          "Rows it reaches none found",
        ],
      ],
      [
        "folder:none/",
        "none/",
        [
          "0 files · +0 −0 lines",
          "Lines by kind documents: 4",
          "systems none: outside every system's paths",
          "Rows it reaches The first",
        ],
      ],
      [
        "folder:bare/",
        "bare/",
        ["0 files · +0 −0 lines", "Lines by kind code: 3", "systems Bare", "Rows it reaches none found"],
      ],
      [
        "folder:gone/",
        "gone/",
        ["0 files · +0 −0 lines", "Lines by kind code: 2", "systems lost", "Rows it reaches none found"],
      ],
      // A folder drawn as one with the one it holds: the entry is of the innermost, whose lines they are.
      [
        "folder:outer/inner/",
        "outer/inner/",
        [
          "0 files · +0 −0 lines",
          "Lines by kind code: 1",
          "systems none: outside every system's paths",
          "Rows it reaches none found",
        ],
      ],
      ["file:one/a.js", "one/a.js", ["+5 −4 lines · code", "system Core", "Rows it reaches none found"]],
      [
        "file:two/b.js",
        "two/b.js",
        ["+8 −0 lines · code", "system none: outside every system's paths", "Rows it reaches none found"],
      ],
      [
        "file:one/logo.png",
        "one/logo.png",
        [
          "a binary file: no lines counted · documents",
          "system none: outside every system's paths",
          "Rows it reaches none found",
        ],
      ],
      // A file no side lists, which a line of a Row's entry chooses: its kind by its own word.
      ["file:none/c.odd", "none/c.odd", ["+1 −1 lines · odd", "system lost", "Rows it reaches The first"]],
      [
        "file:none/e.x",
        "none/e.x",
        ["+1 −0 lines · constructor", "system none: outside every system's paths", "Rows it reaches The first"],
      ],
    ]);
    const board = boardOf(recorded({ totals: { byKind: {} }, tree, largest }, fields));
    const [first] = folderEntries(board);
    assert.deepEqual(
      (first?.children ?? []).flatMap(elementsOf).map(({ key, kind }) => `${kind} ${key}`),
      [
        "Text about/folder/one%002F/size",
        "Group about/folder/one%002F/kinds",
        "Label about/folder/one%002F/kinds/label",
        "Text about/folder/one%002F/kinds/code",
        "Text about/folder/one%002F/kinds/tests",
        "Group about/folder/one%002F/systems",
        "Label about/folder/one%002F/systems/label",
        "Label about/folder/one%002F/systems/name",
        "Group about/folder/one%002F/rows",
        "Label about/folder/one%002F/rows/label",
        "Text about/folder/one%002F/rows/none",
      ],
    );
    // The system's name stands in its colour; a system with no colour and a slug no system has in none.
    const all = folderEntries(board).flatMap(({ children = [] }) => children);
    assert.deepEqual(
      ["one%002F", "bare%002F", "gone%002F"].map((path) => at(`about/folder/${path}/systems/name`, ...all).tone),
      ["system-3", undefined, undefined],
    );
    assert.equal(at("about/file/one%002Fa.js/system/name", ...all).tone, "system-3");
    // A Row it reaches is chosen by its name.
    const name = at("about/folder/none%002F/rows/row/a", ...all);
    assert.deepEqual([name.subject, name.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    // A folder that no side draws, since it holds no line of a kind the board knows, has its entry where a file a side
    // lists chooses it; the files at the root are a folder by their own words.
    const hidden = entriesOf({
      totals: { files: 3, add: 7, del: 2, byKind: { code: { files: 3, add: 7, del: 2 } } },
      tree: [folder("src/", { code: 5 }, [folder("src/x/", { odd: 3 })])],
      largest: [{ path: "src/x/one.js", add: 3, del: 0, kind: "code" }],
    });
    assert.deepEqual(
      hidden.map(([subject, text]) => [subject, text]),
      [
        ["folder:src/", "src/"],
        ["folder:src/x/", "src/x/"],
        ["folder:./", "Files at the root"],
        ["file:src/x/one.js", "src/x/one.js"],
      ],
    );
    assert.deepEqual(hidden[1]?.[2], [
      "0 files · +0 −0 lines",
      "systems none: outside every system's paths",
      "Rows it reaches none found",
    ]);
    assert.deepEqual(hidden[2]?.[2]?.slice(0, 2), ["3 files · +7 −2 lines", "Lines by kind code: 4"]);
    assert.deepEqual(folderEntries(boardOf({})), []);
  });

  it("says in a Row's entry how each of its files was found", () => {
    const tree = [folder("src/", { code: 9 }, [folder("src/a/", { code: 9 })]), folder("docs/", { documents: 3 })];
    const largest = [{ path: "src/a/one.test.js", add: 5, del: 4, kind: "tests" }];
    /** @param {string} path @param {string} row */
    const linked = (path, row) => ({ class: path, path, rows: [row] });
    const tests = {
      // A class among the largest files; one the change added, under a folder; one that is only relevant, under one.
      added: [linked("src/a/one.test.js", "a"), linked("src/a/new.test.js", "a")],
      relevant: [linked("src/a/old.test.js", "a")],
    };
    const rows = [{ id: "a", gap: { evidence: ["docs/notes.md — it says so", "src/a/one.test.js:3"] } }, { id: "b" }];
    const board = boardOf(recorded({ totals: { byKind: {} }, tree, largest }, { rows, tests }));
    const part = rowFilesPart("about/row/a/files", rowIn(board), board);
    assert.deepEqual(
      [part?.kind, part?.key, part?.text, part?.open],
      ["Disclosure", "about/row/a/files", "Its files in the change · 4", true],
    );
    assert.deepEqual(lines(part), [
      "linked test class src/a/one.test.js a file among the largest: src/a/one.test.js",
      "linked test class src/a/new.test.js under src/a/ , a folder this change touched; the class is one the change " +
        "added or amended",
      "gap evidence docs/notes.md under docs/ , a folder this change touched",
      "gap evidence src/a/one.test.js a file among the largest: src/a/one.test.js",
    ]);
    assert.deepEqual(
      elementsOf(at("about/row/a/files/1", part))
        .slice(1)
        .map(({ key, kind }) => `${kind} ${key.slice("about/row/a/files/1".length)}`),
      ["Text /how", "CodeLabel /reference", "Text /where", "CodeLabel /file"],
    );
    assert.deepEqual(
      elementsOf(at("about/row/a/files/2", part))
        .slice(1)
        .map(({ key, kind }) => `${kind} ${key.slice("about/row/a/files/2".length)}`),
      ["Text /how", "CodeLabel /reference", "Text /where", "CodeLabel /folder", "Text /after"],
    );
    // The file and the folder each choose themselves alone; the reference chooses nothing.
    const file = at("about/row/a/files/1/file", part);
    assert.deepEqual(
      [file.subject, file.action],
      ["file:src/a/one.test.js", { kind: "select", keys: ["file:src/a/one.test.js"] }],
    );
    const within = at("about/row/a/files/2/folder", part);
    assert.deepEqual([within.subject, within.action], ["folder:src/a/", { kind: "select", keys: ["folder:src/a/"] }]);
    assert.equal(at("about/row/a/files/1/reference", part).subject, undefined);
    // A Row that reaches none has no such part, and neither has any Row of a board with no lines recorded.
    assert.equal(rowFilesPart("about/row/b/files", rowIn(board, "b"), board), undefined);
    const bare = boardOf({ rows, tests });
    assert.equal(rowFilesPart("about/row/a/files", rowIn(bare), bare), undefined);
    // In the display the folder and the file choose the Rows they reach with themselves, and the Rows are named.
    const panel = foldersPart(KEY, board);
    assert.deepEqual(at(`${KEY}/without/folder/src%002Fa%002F/chip`, panel).action, {
      kind: "select",
      keys: ["folder:src/a/", "row:a"],
    });
    assert.deepEqual(at(`${KEY}/with/file/src%002Fa%002Fone.test.js`, panel).action, {
      kind: "select",
      keys: ["file:src/a/one.test.js", "folder:src/a/", "row:a"],
    });
    assert.deepEqual(lines(at(`${KEY}/rows`, panel)), ["Rows whose files are found here (1 of 2):", "a"]);
    assert.deepEqual(keys(at(`${KEY}/rows`, panel)), [`${KEY}/rows/words`, `${KEY}/rows/row/a`]);
    assert.equal(at(`${KEY}/rows/row/a`, panel).subject, "row:a");
    // With no Row that reaches a file, no such line.
    assert.ok(
      !keys(panelOf({ totals: { byKind: {} }, tree, largest }, { rows: [{ id: "b" }] })).includes(`${KEY}/rows`),
    );
  });

  it("says that the lines are not recorded, by the state of the run", () => {
    const read = "The lines this change touches, folder by folder, are read from git when it lands.";
    const not = "Not recorded: the lines this change touched, folder by folder, were not read at its landing.";
    /** @param {object} fields */
    const words = (fields) => {
      const panel = foldersPart(KEY, boardOf(fields));
      assert.deepEqual(
        [panel.kind, panel.text, keys(panel)],
        ["Panel", "The lines this change touched", [`${KEY}/none`]],
      );
      return wordsOf(at(`${KEY}/none`, panel));
    };
    // Before the landing they are still to be read; after it, and on a board that was stopped, they were not.
    assert.equal(words({ wip: { step: "implementation" } }), read);
    assert.equal(words({}), read);
    assert.equal(words({ status: "built" }), not);
    assert.equal(words({ wip: { step: "cancelled" } }), not);
    // A record that is not whole reads as none: here its rest is missing.
    const partial = { totals: { byKind: {} }, tree: [folder("src/", { code: 3 })], largest: [] };
    assert.equal(words({ status: "built", asBuilt: { footprint: partial } }), not);
    assert.equal(words({ asBuilt: { footprint: partial } }), read);
    assert.equal(at(`${KEY}/none`, foldersPart(KEY, boardOf({}))).kind, "Text");
  });
});
