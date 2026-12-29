// Holds src/boards/plan-board/tests-tab.js: why a list is empty, where By Row stands, the classes and the tests of a
// set, a class on its Card and in its entry, every other test by module, the units of a tracking issue's board that
// record tests and those that do not, a Row's Cells of By Row with their entries, a unit with none linked and one with
// no tests recorded, and the classes linked to no Row.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { classEntries, linkedEntries, rowClassesPart, testsTab } from "../../../../src/boards/plan-board/tests-tab.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} fields */
const tabOf = (fields) => testsTab(boardOf(fields));

/** @param {BoardElement} element */
const textOf = (element) => ("text" in element ? (element.text ?? "") : "");

/** @param {BoardElement} tab  @returns the Tabs of the lists, each as its key and its text */
const listsOf = (tab) => keys(at("tests/lists", tab)).map((key) => [key, textOf(at(key, tab))]);

/** @param {object} fields @param {string} subject  @returns the children of an entry of the inspector */
const entryOf = (fields, subject) => {
  const board = boardOf(fields);
  const entry = [...classEntries(board), ...linkedEntries(board)].find((one) => one.subject === subject);
  assert.ok(entry !== undefined, `no entry ${subject}`);
  return { text: entry.text, children: entry.children ?? [] };
};

/** A run at its implementation. */
const RUNNING = { wip: { step: "implementation" } };

describe("src/boards/plan-board/tests-tab.js", () => {
  it("says why a list is empty", () => {
    const lists = ["added", "amended", "relevant", "other"];
    /** @param {object} fields  @returns what each of the four lists says, with nothing else in its Tab */
    const said = (fields) => {
      const tab = tabOf(fields);
      return lists.map((list) => {
        assert.deepEqual(keys(at(`tab/tests/${list}`, tab)), [`tests/${list}/none`], list);
        assert.equal(at(`tests/${list}/none`, tab).kind, "Text");
        return wordsOf(at(`tests/${list}/none`, tab));
      });
    };
    const growing = [
      "No test class added on the branch yet: Added grows with each implementation stage, from the branch's diff " +
        "against its base.",
      "No existing test class changed on the branch yet: Amended grows with each implementation stage, from the same " +
        "diff.",
      "Nothing recorded yet: Relevant arrives with each review, the tests it ran beyond Added and Amended.",
      "Not counted yet: every other test, per module and test set, is counted with the review.",
    ];
    /** @param {string} words */
    const four = (words) => lists.map(() => words);
    // The run goes on: an issue's board says of each list what fills it, whether or not it records tests; a tracking
    // issue's says one thing of all four.
    assert.deepEqual(said(RUNNING), growing);
    assert.deepEqual(said({}), growing);
    assert.deepEqual(said({ ...RUNNING, tests: {} }), growing);
    assert.deepEqual(said({ kind: "tracking", ...RUNNING }), four("None recorded on its units' boards yet."));
    // The run is over, landed or stopped: by whether the board records tests, which is whether its block stands and
    // not whether a list of it does; and a tracking issue's.
    for (const over of [{ status: "built" }, { wip: { step: "cancelled" } }]) {
      assert.deepEqual(said({ ...over, tests: {} }), four("None recorded for this change."));
      assert.deepEqual(
        said({ ...over, tests: { added: [], other: { byModule: {} } } }),
        four("None recorded for this change."),
      );
      assert.deepEqual(said(over), four("No tests recorded on this board."));
      assert.deepEqual(said({ kind: "tracking", ...over }), four("None recorded on its units' boards."));
    }
    // A list that holds a class says nothing of the kind, and the empty ones beside it still do.
    const tab = tabOf({ status: "built", tests: { added: [{ class: "One" }] } });
    assert.ok(!keys(at("tab/tests/added", tab)).includes("tests/added/none"));
    assert.equal(wordsOf(at("tests/amended/none", tab)), "None recorded for this change.");
    assert.equal(wordsOf(at("tests/other/none", tab)), "None recorded for this change.");
  });

  it("stands By Row only where a class is recorded", () => {
    const four = [
      ["tab/tests/added", "Added 0"],
      ["tab/tests/amended", "Amended 0"],
      ["tab/tests/relevant", "Relevant 0"],
      ["tab/tests/other", "Other 0"],
    ];
    // No tests block; a block with no class, though it counts other tests.
    const none = tabOf({});
    assert.deepEqual(
      [none.kind, none.key, none.text, keys(none)],
      ["Tab", "tab/tests", "Tests", ["tests/lede", "tests/lists"]],
    );
    assert.equal(wordsOf(at("tests/lede", none)), "What the change adds, amends and runs, by test set.");
    assert.equal(at("tests/lists", none).kind, "Group");
    assert.deepEqual(listsOf(none), four);
    assert.deepEqual(listsOf(tabOf({ tests: {} })), four);
    assert.deepEqual(listsOf(tabOf({ tests: { other: { byModule: { core: { gating: 3 } } } } })), [
      ...four.slice(0, 3),
      ["tab/tests/other", "Other 3"],
    ]);
    // One class, in any list: By Row stands first, and each list says how many it holds.
    assert.deepEqual(listsOf(tabOf({ tests: { relevant: [{ class: "One" }] } })), [
      ["tab/tests/by-row", "By Row"],
      ["tab/tests/added", "Added 0"],
      ["tab/tests/amended", "Amended 0"],
      ["tab/tests/relevant", "Relevant 1"],
      ["tab/tests/other", "Other 0"],
    ]);
    const lists = keys(at("tests/lists", tabOf({ tests: { added: [{ class: "One" }, { class: "Two" }] } })));
    assert.equal(lists[0], "tab/tests/by-row");
    // A tracking issue's board: its units' classes, and never its own.
    const unit = { id: "a", unit: { n: 1, tests: { amended: [{ class: "One" }] } } };
    const tracking = tabOf({ kind: "tracking", rows: [unit], tests: { added: [{ class: "Own" }] } });
    assert.equal(wordsOf(at("tests/lede", tracking)), "Every unit's tests, summed.");
    assert.deepEqual(listsOf(tracking), [
      ["tab/tests/by-row", "By Row"],
      ["tab/tests/added", "Added 0"],
      ["tab/tests/amended", "Amended 1"],
      ["tab/tests/relevant", "Relevant 0"],
      ["tab/tests/other", "Other 0"],
    ]);
    assert.deepEqual(
      listsOf(tabOf({ kind: "tracking", rows: [{ id: "a", unit: {} }], tests: { added: [{ class: "Own" }] } })),
      four,
    );
    // A Row's entry has its classes only on a board that records one.
    const bare = boardOf({ rows: [{ id: "a" }], tests: {} });
    assert.equal(rowClassesPart("about/row/a/classes", rowIn(bare), bare), undefined);
    assert.deepEqual(linkedEntries(bare), []);
    assert.deepEqual(classEntries(bare), []);
  });

  it("counts the classes and the tests of each set, a 0 as 0", () => {
    const added = [
      { class: "a.OneTest", testSet: "gating", tests: 0 },
      { class: "a.TwoTest", testSet: "component" },
      { class: "a.ThreeTest", testSet: "component" },
      { class: "a.FourTest", testSet: "uat", tests: 3 },
      { class: "a.FiveTest", testSet: "uat" },
      { class: "a.SixTest", testSet: "uat", tests: 2 },
    ];
    const tab = tabOf({ tests: { added } });
    // The sets in the order they are drawn, each a Group of its heading and its Cards.
    assert.deepEqual(keys(at("tab/tests/added", tab)), [
      "tests/added/set/gating",
      "tests/added/set/component",
      "tests/added/set/uat",
      "tests/added/legend/sets",
      "tests/added/legend/results",
    ]);
    // A count of 0 is said; a set none of whose classes counts its tests says no count of them; a class that counts
    // none adds none to its set's.
    assert.deepEqual(
      ["gating", "component", "uat"].map((set) => {
        const head = at(`tests/added/set/${set}/head`, tab);
        return [head.kind, "role" in head ? head.role : "", textOf(head)];
      }),
      [
        ["Text", "heading", "gating · 1 class · 0 tests"],
        ["Text", "heading", "component · 2 classes"],
        ["Text", "heading", "uat · 3 classes · 5 tests"],
      ],
    );
    assert.deepEqual(keys(at("tests/added/set/component", tab)), [
      "tests/added/set/component/head",
      "tests/added/class//a.TwoTest/",
      "tests/added/class//a.ThreeTest/",
    ]);
    // On its Card a class says its own count, a 0 too, or that it has none.
    assert.deepEqual(
      ["a.OneTest", "a.TwoTest", "a.FourTest"].map((name) => wordsOf(at(`tests/added/class//${name}//facts`, tab))),
      ["0 tests", "tests not counted", "3 tests"],
    );
    // So in its entry, and in the Cell of By Row with its entry.
    const rows = [{ id: "a" }];
    const linked = added.map((item) => ({ ...item, rows: ["a"] }));
    const fields = { rows, tests: { added: linked } };
    assert.deepEqual(
      ["a.OneTest", "a.TwoTest", "a.FourTest"].map((name) =>
        wordsOf(at(`about/test/added//${name}//tests`, ...entryOf(fields, `test:added//${name}/`).children)),
      ),
      ["tests 0", "tests not counted", "tests 3"],
    );
    const byRow = tabOf(fields);
    assert.deepEqual(
      ["gating", "component", "uat"].map((set) => wordsOf(at(`tests/by-row/row/a/set/${set}/count`, byRow))),
      ["1 class · 0 tests", "2 classes", "3 classes · 5 tests"],
    );
    assert.deepEqual(
      ["gating", "component", "uat"].map((set) =>
        wordsOf(at(`about/tests/a/${set}/words`, ...entryOf(fields, `tests:a/${set}`).children)),
      ),
      [
        "1 class of this test set linked to this Row, 0 tests in all; the state above is the worst latest result " +
          "among them.",
        "2 classes of this test set linked to this Row; the state above is the worst latest result among them.",
        "3 classes of this test set linked to this Row, 5 tests in all; the state above is the worst latest result " +
          "among them.",
      ],
    );
    assert.deepEqual(lines(at("tests/added/legend/sets", tab)), ["gating", "component", "uat"]);
    assert.deepEqual(
      ["gating", "component", "uat"].map((set) => at(`tests/added/legend/sets/${set}/sample`, tab).tone),
      ["test-set-gating", "test-set-component", "test-set-uat"],
    );
  });

  it("says what a class is, ran and verifies, on its Card and in its entry", () => {
    const whole = {
      class: "com.example.reader.ReaderTest",
      module: "core",
      path: "core/src/testing/component/ReaderTest.kt",
      stage: "S2",
      tests: 3,
      rows: ["a", "ghost", "a"],
      result: {
        state: "failed",
        passed: 2,
        failed: 1,
        pass: 2,
        at: "2027-01-02T10:00:00Z",
        note: "One `case` fails.",
      },
    };
    const rows = [{ id: "a", name: "The `first`" }];
    const fields = { rows, tests: { added: [whole], relevant: [{ class: "Bare" }] } };
    const tab = tabOf(fields);
    // Every field: its Card, in its set's tone, chooses it.
    const key = "tests/added/class/core/com.example.reader.ReaderTest/";
    const card = at(key, tab);
    assert.deepEqual(
      [card.kind, textOf(card), card.tone, card.subject, card.action],
      [
        "Card",
        "ReaderTest",
        "test-set-component",
        "test:added/core/com.example.reader.ReaderTest/",
        { kind: "select", keys: ["test:added/core/com.example.reader.ReaderTest/"] },
      ],
    );
    assert.deepEqual(
      keys(card).map((held) => [at(held, tab).kind, held.slice(key.length), wordsOf(at(held, tab))]),
      [
        ["Pill", "/result", "✕ failed · 2 passed, 1 failed"],
        ["Text", "/folder", "com.example.reader"],
        ["Text", "/facts", "core · 3 tests · stage S2 · Quality Review 2"],
        ["Group", "/note", "One case fails."],
        // A Row of the board by its name, once; an id no Row has as it is.
        ["Group", "/rows", "verifies The first ghost"],
      ],
    );
    assert.deepEqual(keys(at(`${key}/rows`, tab)), [`${key}/rows/words`, `${key}/rows/row/a`, `${key}/rows/row/ghost`]);
    const named = at(`${key}/rows/row/a`, tab);
    assert.deepEqual([named.subject, named.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    assert.deepEqual(
      [at(`${key}/rows/row/ghost`, tab).kind, at(`${key}/rows/row/ghost`, tab).subject],
      ["Text", undefined],
    );
    // None but its name: its result and that its tests are not counted.
    const bare = "tests/relevant/class//Bare/";
    assert.deepEqual(
      keys(at(bare, tab)).map((held) => [held.slice(bare.length), wordsOf(at(held, tab))]),
      [
        ["/result", "… not run yet"],
        ["/facts", "tests not counted"],
      ],
    );
    assert.deepEqual([at(bare, tab).tone, textOf(at(bare, tab))], [undefined, "Bare"]);
    // The entry of the class with every field.
    const entry = entryOf(fields, "test:added/core/com.example.reader.ReaderTest/");
    const about = "about/test/added/core/com.example.reader.ReaderTest/";
    assert.equal(entry.text, "ReaderTest");
    assert.deepEqual(
      entry.children.map((child) => [child.kind, child.key.slice(about.length), wordsOf(child)]),
      [
        ["CodeLabel", "/name", "com.example.reader.ReaderTest"],
        ["Group", "/line", "Added component ✕ failed"],
        ["Group", "/path", "path core/src/testing/component/ReaderTest.kt"],
        ["Group", "/module", "module core"],
        ["Group", "/tests", "tests 3"],
        ["Group", "/latest", "latest result failed · 2 passed, 1 failed Quality Review 2 2027-01-02T10:00:00Z"],
        ["Group", "/note", "One case fails."],
        ["Group", "/rows", "Board Rows it verifies verifies The first ghost"],
        ["Group", "/stage", "stage S2"],
      ],
    );
    const held = entry.children.flatMap(elementsOf);
    /** @param {string} below */
    const kindsBelow = (below) =>
      held
        .filter((element) => element.key.startsWith(`${about}${below}/`))
        .map((element) => `${element.kind} ${element.key.slice(about.length)}`);
    assert.deepEqual(kindsBelow("/line"), ["Text /line/list", "Label /line/set", "Pill /line/result"]);
    assert.equal(at(`${about}/line/set`, ...entry.children).tone, "test-set-component");
    assert.deepEqual(kindsBelow("/latest"), [
      "Label /latest/label",
      "Text /latest/words",
      "Text /latest/review",
      "Text /latest/at",
    ]);
    assert.deepEqual(kindsBelow("/path"), ["Label /path/label", "CodeLabel /path/code"]);
    assert.equal(at(`${about}/rows/line/row/a`, ...entry.children).subject, "row:a");
    // The entry of the class with none: its name, its line, and that nothing is counted or run.
    const none = entryOf(fields, "test:relevant//Bare/");
    assert.deepEqual(
      none.children.map((child) => [child.key.slice("about/test/relevant//Bare/".length), wordsOf(child)]),
      [
        ["/name", "Bare"],
        ["/line", "Relevant no test set … not run yet"],
        ["/tests", "tests not counted"],
        ["/latest", "latest result not run yet"],
      ],
    );
    // A unit's class: the names its unit's board has for the Rows it names, else their ids, never a Row of this board
    // though one has the id, and its unit.
    const unit = {
      added: [{ class: "x.UnitTest", testSet: "gating", rows: ["r1", "a", "r2"] }],
      rowNames: { r1: "The `reader`" },
    };
    const tracking = {
      kind: "tracking",
      rows: [{ id: "a", name: "Unit `one`", unit: { n: 3, issue: 11, tests: unit } }],
    };
    const of = tabOf(tracking);
    const own = "tests/added/class/a//x.UnitTest/";
    assert.deepEqual(
      keys(at(own, of)).map((part) => [part.slice(own.length), wordsOf(at(part, of))]),
      [
        ["/result", "… not run yet"],
        ["/folder", "x"],
        ["/facts", "tests not counted"],
        ["/rows", "verifies The reader a r2 on its board"],
        ["/unit", "unit 3. Unit one"],
      ],
    );
    assert.deepEqual(keys(at(`${own}/rows`, of)), [
      `${own}/rows/words`,
      `${own}/rows/row/r1`,
      `${own}/rows/row/a`,
      `${own}/rows/row/r2`,
      `${own}/rows/there`,
    ]);
    assert.equal(at(`${own}/rows/row/a`, of).subject, undefined);
    const chosen = at(`${own}/unit/name`, of);
    assert.deepEqual([chosen.subject, chosen.action], ["o/r#11", { kind: "select", keys: ["o/r#11"] }]);
    const ofUnit = entryOf(tracking, "test:added/a//x.UnitTest/");
    assert.deepEqual(
      ofUnit.children.slice(-2).map((child) => wordsOf(child)),
      ["Board Rows it verifies verifies The reader a r2 on its board", "unit 3. Unit one"],
    );
    assert.equal(at("about/test/added/a//x.UnitTest//unit/name", ...ofUnit.children).subject, "o/r#11");
  });

  it("draws every other test by module, its Cells adding up", () => {
    const byModule = {
      core: { gating: { classes: 2, tests: 9 }, uat: 1, odd: { classes: 3 }, "my set": 2 },
      app: { component: 4 },
      "a b": {},
    };
    const tab = tabOf({ tests: { other: { byModule } } });
    const other = at("tab/tests/other", tab);
    assert.equal(textOf(other), "Other 12");
    // The modules in the order of their names, each a Row; then the Pill that says such a test is never run here.
    assert.deepEqual(keys(other), [
      "tests/other/module/a%0020b",
      "tests/other/module/app",
      "tests/other/module/core",
      "tests/other/untouched",
      "tests/other/legend/sets",
      "tests/other/legend/results",
    ]);
    /** @param {string} module  @returns the Row's text, and each of its Cells as its key below it, text, tone, words */
    const cells = (module) => {
      const row = at(`tests/other/module/${module}`, tab);
      assert.deepEqual([row.kind, row.subject], ["Row", undefined]);
      return [
        textOf(row),
        keys(row).map((key) => {
          const cell = at(key, tab);
          return [cell.kind, key.slice(row.key.length), textOf(cell), cell.tone, lines(cell)];
        }),
      ];
    };
    // A set a module has none of has no Cell in its Row; a set under a name no table knows counts under no test set,
    // so that a module's Cells add up to its sum; the tests where the data counts them.
    assert.deepEqual(cells("core"), [
      "core",
      [
        ["Cell", "/set/gating", "gating", "test-set-gating", ["2 (9 tests)"]],
        ["Cell", "/set/uat", "uat", "test-set-uat", ["1"]],
        ["Cell", "/set/none", "no test set", undefined, ["5"]],
        ["Cell", "/all", "All", undefined, ["8"]],
      ],
    ]);
    assert.deepEqual(cells("app"), [
      "app",
      [
        ["Cell", "/set/component", "component", "test-set-component", ["4"]],
        ["Cell", "/all", "All", undefined, ["4"]],
      ],
    ]);
    assert.deepEqual(cells("a%0020b"), ["a b", [["Cell", "/all", "All", undefined, ["0"]]]]);
    assert.deepEqual(keys(at("tests/other/module/core/set/gating", tab)), ["tests/other/module/core/set/gating/count"]);
    const pill = at("tests/other/untouched", tab);
    assert.deepEqual([pill.kind, wordsOf(pill), pill.tone], ["Pill", "⊘ not run: untouched by this change", undefined]);
    // The Legends: the sets drawn, in their order, no test set among them, and the look of what is counted only.
    assert.deepEqual(lines(at("tests/other/legend/sets", tab)), ["gating", "component", "uat", "no test set"]);
    assert.deepEqual(keys(at("tests/other/legend/sets", tab)).at(-1), "tests/other/legend/sets/none");
    assert.deepEqual(lines(at("tests/other/legend/results", tab)), [
      "⊘ not run: untouched by this change, counted only: never run for this change",
    ]);
    // On a tracking issue's board unit by unit, each under its name, which chooses it.
    const units = [
      { id: "a", name: "Unit `one`", unit: { n: 1, tests: { other: { byModule: { lib: { e2e: 3 } } } } } },
      { id: "b", unit: { tests: { other: { byModule: { lib: { e2e: 1, gating: 1 } } } } } },
      { id: "c", unit: { tests: {} } },
    ];
    const tracking = tabOf({ kind: "tracking", rows: units });
    assert.equal(textOf(at("tab/tests/other", tracking)), "Other 5");
    assert.deepEqual(keys(at("tab/tests/other", tracking)).slice(1, 6), [
      "tests/other/unit/a/name",
      "tests/other/unit/a/module/lib",
      "tests/other/unit/b/name",
      "tests/other/unit/b/module/lib",
      "tests/other/untouched",
    ]);
    const name = at("tests/other/unit/a/name", tracking);
    assert.deepEqual(
      [name.kind, textOf(name), name.subject, name.action],
      ["Text", "1. Unit one", "row:a", { kind: "select", keys: ["row:a"] }],
    );
    assert.deepEqual(lines(at("tests/other/unit/b/module/lib", tracking)), ["gating 1", "e2e 1", "All 2"]);
    // What the list says of each unit that records tests: its other classes, or that none is counted yet.
    assert.deepEqual(
      ["a", "b", "c"].map((id) => wordsOf(at(`tests/other/units/unit/${id}/count`, tracking))),
      ["3 other classes", "2 other classes", "not counted yet"],
    );
    const one = tabOf({
      kind: "tracking",
      rows: [{ id: "a", unit: { tests: { other: { byModule: { m: { uat: 1 } } } } } }],
    });
    assert.equal(wordsOf(at("tests/other/units/unit/a/count", one)), "1 other class");
  });

  it("names the units that record tests, and those that do not", () => {
    const tests = {
      added: [
        { class: "x.One", result: { state: "passed" } },
        { class: "x.Two", result: { state: "failed" } },
        { class: "x.Three", result: { state: "passed" } },
        { class: "x.Four" },
      ],
    };
    const rows = [
      { id: "a", name: "Unit `one`", unit: { n: 1, issue: 11, tests } },
      { id: "b", name: "Unit two", unit: { n: 2, issue: 12 } },
      { id: "c", unit: { tests: {} } },
      { id: "d", name: "Unit four", unit: {} },
      { id: "plain" },
    ];
    const tab = tabOf({ kind: "tracking", rows });
    // Some record tests: each of the four lists opens with a line for each of them, then one line that names the
    // others, by its Chip, or by its name where it has no issue. A Row that is no unit is in neither.
    for (const list of ["added", "amended", "relevant", "other"]) {
      const units = `tests/${list}/units`;
      assert.equal(keys(at(`tab/tests/${list}`, tab))[0], units, list);
      assert.equal(at(units, tab).kind, "Group");
      assert.deepEqual(keys(at(units, tab)), [`${units}/unit/a`, `${units}/unit/c`, `${units}/rest`], list);
      assert.deepEqual(
        keys(at(`${units}/rest`, tab)).map((key) => [
          at(key, tab).kind,
          key.slice(units.length),
          wordsOf(at(key, tab)),
        ]),
        [
          ["Text", "/rest/words", "The other units record no tests yet:"],
          ["Chip", "/rest/unit/b", "#12"],
          ["Text", "/rest/unit/d", "Unit four"],
        ],
        list,
      );
    }
    // A unit's line: its number, its Chip, its name, which chooses it, how many classes of the list it has, and a
    // Pill for each result they have, in the table's order.
    const line = "tests/added/units/unit/a";
    assert.deepEqual(
      keys(at(line, tab)).map((key) => [at(key, tab).kind, key.slice(line.length), wordsOf(at(key, tab))]),
      [
        ["Text", "/number", "1."],
        ["Chip", "/issue", "#11"],
        ["Text", "/name", "Unit one"],
        ["Text", "/count", "4 classes"],
        ["Pill", "/result/passed", "✓ 2 passed"],
        ["Pill", "/result/failed", "✕ 1 failed"],
        ["Pill", "/result/not-run", "… 1 not run yet"],
      ],
    );
    const name = at(`${line}/name`, tab);
    assert.deepEqual([name.subject, name.action], ["o/r#11", { kind: "select", keys: ["o/r#11"] }]);
    assert.equal(at(`${line}/issue`, tab).subject, undefined);
    // A unit with no number and no issue: its name and its count alone.
    assert.deepEqual(lines(at("tests/added/units/unit/c", tab)), ["c", "0 classes"]);
    assert.deepEqual(lines(at("tests/amended/units/unit/a", tab)), ["1.", "#11", "Unit one", "0 classes"]);
    assert.equal(at("tests/added/units/rest/unit/d", tab).subject, "row:d");
    // The Legend explains a result behind its count.
    assert.deepEqual(lines(at("tests/added/legend/results", tab)), [
      "✓ passed, its latest run passed",
      "✕ failed, its latest run failed",
      "… not run yet, no result recorded yet (pending)",
    ]);
    // None records any: one line, by its own words.
    const none = tabOf({ kind: "tracking", rows: [rows[1], rows[3]] });
    for (const list of ["added", "other"]) {
      assert.deepEqual(keys(at(`tests/${list}/units`, none)), [`tests/${list}/units/rest`], list);
      assert.deepEqual(
        lines(at(`tests/${list}/units/rest`, none)),
        ["No unit records any tests yet:", "#12", "Unit four"],
        list,
      );
    }
    // Every unit records tests: no line of others. No unit on the board: nothing; an issue's board: nothing.
    const all = tabOf({ kind: "tracking", rows: [rows[0], rows[2]] });
    assert.deepEqual(keys(at("tests/added/units", all)), ["tests/added/units/unit/a", "tests/added/units/unit/c"]);
    assert.deepEqual(keys(at("tab/tests/added", tabOf({ kind: "tracking", rows: [{ id: "plain" }] }))), [
      "tests/added/none",
    ]);
    assert.ok(!elementsOf(tabOf({ rows: [{ id: "a" }], tests })).some(({ key }) => key.endsWith("/units")));
  });

  it("gives a Row a Cell for each set, with the worst result, and the Cell an entry of its classes", () => {
    const tests = {
      added: [
        {
          class: "x.FailedTest",
          module: "core",
          testSet: "component",
          tests: 2,
          rows: ["a"],
          result: { state: "failed" },
        },
        { class: "x.PassedTest", testSet: "component", tests: 3, rows: ["a", "b"], result: { state: "passed" } },
      ],
      amended: [
        { class: "x.SkippedTest", testSet: "gating", rows: ["a"], result: { state: "skipped" } },
        { class: "x.NewTest", testSet: "gating", rows: ["a"] },
        // The same class again in a later list counts once, in the first that has it.
        { class: "x.PassedTest", testSet: "component", tests: 3, rows: ["a", "b"] },
      ],
      relevant: [{ class: "x.UatTest", testSet: "uat", rows: ["b"], result: { state: "passed" } }],
    };
    const rows = [
      { id: "a", name: "The `first`", system: "core", group: "Code" },
      { id: "b", group: "Code" },
      { id: "c", group: "Tests" },
    ];
    const fields = { systems: [{ slug: "core", name: "Core", slot: 3 }], rows, tests };
    const tab = at("tab/tests/by-row", tabOf(fields));
    assert.deepEqual(keys(tab), [
      "tests/by-row/lede",
      "tests/by-row/group/Code",
      "tests/by-row/row/a",
      "tests/by-row/row/b",
      "tests/by-row/group/Tests",
      "tests/by-row/row/c",
      "tests/by-row/facts",
      "tests/by-row/legend/systems",
      "tests/by-row/legend/sets",
      "tests/by-row/legend/results",
      "tests/by-row/legend/linked",
    ]);
    assert.equal(wordsOf(at("tests/by-row/lede", tab)), "Each Row against the test sets of the classes linked to it.");
    const group = at("tests/by-row/group/Code", tab);
    assert.deepEqual([group.kind, textOf(group), "role" in group ? group.role : ""], ["Text", "Code", "heading"]);
    const first = at("tests/by-row/row/a", tab);
    assert.deepEqual(
      [first.kind, textOf(first), first.tone, first.subject, first.action],
      ["Row", "The first", "system-3", "row:a", { kind: "select", keys: ["row:a"] }],
    );
    /** @param {string} id  @returns the Cells of a Row, each as its key below the Row's, text, tone, subject, words */
    const cells = (id) =>
      keys(at(`tests/by-row/row/${id}`, tab)).map((key) => {
        const cell = at(key, tab);
        const below = key.slice(`tests/by-row/row/${id}`.length);
        return [cell.kind, below, textOf(cell), cell.tone, cell.subject, lines(cell)];
      });
    // A Cell for each set one of its classes has, in the sets' order, with the worst latest result among them: failed
    // before passed, and one with no result before one that was skipped.
    assert.deepEqual(cells("a"), [
      ["Cell", "/set/gating", "gating", "test-set-gating", "tests:a/gating", ["… not run yet", "2 classes"]],
      [
        "Cell",
        "/set/component",
        "component",
        "test-set-component",
        "tests:a/component",
        ["✕ failed", "2 classes · 5 tests"],
      ],
      ["Cell", "/end", "Linked", undefined, undefined, ["4 classes"]],
    ]);
    // A set the board draws for another Row has no Cell in this one.
    assert.deepEqual(cells("b"), [
      [
        "Cell",
        "/set/component",
        "component",
        "test-set-component",
        "tests:b/component",
        ["✓ passed", "1 class · 3 tests"],
      ],
      ["Cell", "/set/uat", "uat", "test-set-uat", "tests:b/uat", ["✓ passed", "1 class"]],
      ["Cell", "/end", "Linked", undefined, undefined, ["2 classes"]],
    ]);
    assert.deepEqual(cells("c"), [["Cell", "/end", "Linked", undefined, undefined, ["none linked"]]]);
    const cell = at("tests/by-row/row/a/set/component", tab);
    assert.deepEqual(cell.action, { kind: "select", keys: ["tests:a/component"] });
    assert.deepEqual(keys(cell), ["tests/by-row/row/a/set/component/worst", "tests/by-row/row/a/set/component/count"]);
    assert.equal(at("tests/by-row/row/a/set/component/worst", tab).kind, "Pill");
    assert.deepEqual(lines(at("tests/by-row/facts", tab)), [
      "5 classes recorded · 5 linked to a Row",
      "Code Rows with a linked class: 2 of 2",
    ]);
    assert.deepEqual(keys(at("tests/by-row/facts", tab)), ["tests/by-row/facts/classes", "tests/by-row/facts/rows"]);
    // Its Legends: the systems of the Rows, the sets and the results drawn, and what a Cell and none linked say.
    assert.deepEqual(lines(at("tests/by-row/legend/systems", tab)), ["Core", "no system colour"]);
    assert.deepEqual(lines(at("tests/by-row/legend/sets", tab)), ["gating", "component", "uat"]);
    assert.deepEqual(lines(at("tests/by-row/legend/results", tab)), [
      "✓ passed, its latest run passed",
      "✕ failed, its latest run failed",
      "… not run yet, no result recorded yet (pending)",
    ]);
    assert.deepEqual(lines(at("tests/by-row/legend/linked", tab)), [
      "a Cell: the classes of that test set linked to the Row, their tests, and the worst latest result among them",
      "none linked, no class names this Row: not a failed test, and nothing pending",
    ]);
    assert.deepEqual(keys(at("tests/by-row/legend/linked", tab)), [
      "tests/by-row/legend/linked/cell",
      "tests/by-row/legend/linked/none",
    ]);
    // The inspector has an entry for each Cell, Row by Row, after those of the classes, list by list.
    const board = boardOf(fields);
    assert.deepEqual(
      [...classEntries(board), ...linkedEntries(board)].map(({ subject }) => subject),
      [
        "test:added/core/x.FailedTest/",
        "test:added//x.PassedTest/",
        "test:amended//x.SkippedTest/",
        "test:amended//x.NewTest/",
        "test:amended//x.PassedTest/",
        "test:relevant//x.UatTest/",
        "tests:a/gating",
        "tests:a/component",
        "tests:b/component",
        "tests:b/uat",
      ],
    );
    // The entry of a Cell: the worst, how many classes and tests, and each class, which is chosen by the list that
    // has it first, with how its latest run ended, its tests and its module.
    const entry = entryOf(fields, "tests:a/component");
    assert.equal(entry.text, "The first · component");
    assert.deepEqual(
      entry.children.map((child) => [child.kind, child.key, wordsOf(child)]),
      [
        ["Pill", "about/tests/a/component/worst", "✕ failed"],
        [
          "Text",
          "about/tests/a/component/words",
          "2 classes of this test set linked to this Row, 5 tests in all; the state above is the worst latest result " +
            "among them.",
        ],
        ["Group", "about/tests/a/component/class/core/x.FailedTest/", "FailedTest ✕ failed 2 tests · core"],
        ["Group", "about/tests/a/component/class//x.PassedTest/", "PassedTest ✓ passed 3 tests"],
      ],
    );
    const line = "about/tests/a/component/class//x.PassedTest/";
    assert.deepEqual(keys(at(line, ...entry.children)), [`${line}/name`, `${line}/result`, `${line}/facts`]);
    const name = at(`${line}/name`, ...entry.children);
    assert.deepEqual(
      [name.subject, name.action],
      ["test:added//x.PassedTest/", { kind: "select", keys: ["test:added//x.PassedTest/"] }],
    );
    // Where none of a Cell's classes counts its tests, its entry says no count of them, and each line says so.
    assert.equal(
      wordsOf(at("about/tests/a/gating/words", ...entryOf(fields, "tests:a/gating").children)),
      "2 classes of this test set linked to this Row; the state above is the worst latest result among them.",
    );
    assert.equal(
      wordsOf(at("about/tests/a/gating/class//x.NewTest//facts", ...entryOf(fields, "tests:a/gating").children)),
      "tests not counted",
    );
    // A Row's entry: its classes under each set that has one; with none, that no class names it.
    const part = rowClassesPart("about/row/a/classes", rowIn(board), board);
    assert.deepEqual(
      [part?.kind, part?.text, part?.open, lines(part)],
      [
        "Disclosure",
        "Its test classes · 4",
        true,
        ["gating SkippedTest ↷ skipped NewTest … not run yet", "component FailedTest ✕ failed PassedTest ✓ passed"],
      ],
    );
    assert.deepEqual(keys(part), ["about/row/a/classes/set/gating", "about/row/a/classes/set/component"]);
    assert.deepEqual(keys(at("about/row/a/classes/set/gating", part)), [
      "about/row/a/classes/set/gating/label",
      "about/row/a/classes/set/gating/class//x.SkippedTest/",
      "about/row/a/classes/set/gating/class//x.NewTest/",
    ]);
    assert.equal(at("about/row/a/classes/set/gating/class//x.NewTest//name", part).subject, "test:amended//x.NewTest/");
    const none = rowClassesPart("about/row/c/classes", rowIn(board, "c"), board);
    assert.deepEqual(
      [none?.text, keys(none), lines(none)],
      ["Its test classes · 0", ["about/row/c/classes/none"], ["No test class names this Row."]],
    );
  });

  it("tells none linked from no tests recorded", () => {
    const rows = [
      // Its class names a Row of its own board; its class names none; its board records tests and no class; its board
      // records none; and a Row that is no unit, alone in its group.
      {
        id: "a",
        name: "Unit `one`",
        group: "Units",
        unit: { n: 1, issue: 11, tests: { added: [{ class: "x.One", rows: ["r1"] }] } },
      },
      { id: "b", group: "Units", unit: { n: 2, tests: { added: [{ class: "x.Two", testSet: "gating" }] } } },
      { id: "c", group: "Units", unit: { n: 3, tests: {} } },
      { id: "d", group: "Units", unit: { n: 4 } },
      { id: "plain", group: "Notes" },
    ];
    const fields = { kind: "tracking", rows };
    const tab = at("tab/tests/by-row", tabOf(fields));
    assert.equal(
      wordsOf(at("tests/by-row/lede", tab)),
      "Each unit against the test sets of its classes linked to a Row.",
    );
    // A group that holds a unit has its heading, and one that holds none has not.
    assert.deepEqual(
      keys(tab).filter((key) => key.startsWith("tests/by-row/group/")),
      ["tests/by-row/group/Units"],
    );
    // The units, each by its number and its name, and no Row that is none.
    assert.deepEqual(
      keys(tab)
        .filter((key) => key.startsWith("tests/by-row/row/"))
        .map((key) => [key, textOf(at(key, tab)), at(key, tab).subject]),
      [
        ["tests/by-row/row/a", "1. Unit one", "o/r#11"],
        ["tests/by-row/row/b", "2. b", "row:b"],
        ["tests/by-row/row/c", "3. c", "row:c"],
        ["tests/by-row/row/d", "4. d", "row:d"],
      ],
    );
    // A class is linked to its unit where it names any Row. A unit none of whose classes does reads none linked; one
    // whose board records no tests reads so, since nothing is known of it.
    assert.deepEqual(
      ["a", "b", "c", "d"].map((id) => lines(at(`tests/by-row/row/${id}`, tab))),
      [
        ["no test set … not run yet 1 class", "Linked 1 class"],
        ["Linked none linked"],
        ["Linked none linked"],
        ["Linked no tests recorded"],
      ],
    );
    assert.equal(at("tests/by-row/row/a/set/none", tab).subject, "tests:a/none");
    assert.deepEqual(keys(at("tests/by-row/row/d/end", tab)), ["tests/by-row/row/d/end/words"]);
    assert.deepEqual(lines(at("tests/by-row/facts", tab)), [
      "2 classes recorded · 1 linked to a Row",
      "Units with a linked class: 1 of 4",
    ]);
    // The Legend explains both, each where it is drawn, in the words of a tracking issue's board.
    assert.deepEqual(lines(at("tests/by-row/legend/linked", tab)), [
      "a Cell: the classes of that test set linked to the unit's Rows, their tests, and the worst latest result " +
        "among them",
      "none linked, no class names this Row: not a failed test, and nothing pending",
      "no tests recorded, the unit's board records no test class",
    ]);
    assert.deepEqual(keys(at("tests/by-row/legend/linked", tab)), [
      "tests/by-row/legend/linked/cell",
      "tests/by-row/legend/linked/none",
      "tests/by-row/legend/linked/unrecorded",
    ]);
    const recorded = at("tab/tests/by-row", tabOf({ kind: "tracking", rows: rows.slice(0, 3) }));
    assert.deepEqual(keys(at("tests/by-row/legend/linked", recorded)), [
      "tests/by-row/legend/linked/cell",
      "tests/by-row/legend/linked/none",
    ]);
    // The entry of the unit's Cell says where the Rows are.
    const entry = entryOf(fields, "tests:a/none");
    assert.equal(entry.text, "Unit one · no test set");
    assert.equal(
      wordsOf(at("about/tests/a/none/words", ...entry.children)),
      "1 class of this test set linked to a Row of the unit's board; the state above is the worst latest result " +
        "among them.",
    );
    // No class of any unit names a Row: the sentence, in place of the units.
    const unlinked = at("tab/tests/by-row", tabOf({ kind: "tracking", rows: rows.slice(1) }));
    assert.deepEqual(keys(unlinked), [
      "tests/by-row/lede",
      "tests/by-row/none",
      "tests/by-row/unlinked",
      "tests/by-row/facts",
    ]);
    assert.equal(
      wordsOf(at("tests/by-row/none", unlinked)),
      "No class recorded on the units' boards names one of their Rows, so no unit has a linked class.",
    );
    assert.deepEqual(lines(at("tests/by-row/facts", unlinked)), [
      "1 class recorded · 0 linked to a Row",
      "Units with a linked class: 0 of 3",
    ]);
  });

  it("lists the classes linked to no Row, and the Row a board does not have", () => {
    const rows = [{ id: "a", group: "Code" }, { id: "b" }];
    const tests = {
      added: [
        // None named; one the board does not have; one of each; and one the board has.
        { class: "x.LooseTest", testSet: "gating" },
        { class: "x.AwayTest", rows: ["ghost", "gone", "ghost"] },
        { class: "x.BothTest", rows: ["ghost", "a"] },
        { class: "x.HeldTest", rows: ["a"] },
      ],
    };
    const fields = { rows, tests };
    const tab = at("tab/tests/by-row", tabOf(fields));
    // A class that names only Rows the board does not have is linked to none.
    assert.deepEqual(lines(at("tests/by-row/facts", tab)), [
      "4 classes recorded · 2 linked to a Row",
      "Code Rows with a linked class: 1 of 1",
    ]);
    assert.equal(wordsOf(at("tests/by-row/row/a/end", tab)), "Linked 2 classes");
    const list = at("tests/by-row/unlinked", tab);
    assert.deepEqual(
      [list.kind, textOf(list), list.kind === "Disclosure" ? list.open : ""],
      ["Disclosure", "2 classes linked to no Row", undefined],
    );
    assert.deepEqual(
      keys(list).map((key) => [key, keys(at(key, tab)).map((held) => held.slice(key.length)), wordsOf(at(key, tab))]),
      [
        ["tests/by-row/unlinked//x.LooseTest/", ["/name", "/set"], "LooseTest gating"],
        [
          "tests/by-row/unlinked//x.AwayTest/",
          ["/name", "/set", "/away"],
          "AwayTest no test set names ghost, gone, not a Row of this board",
        ],
      ],
    );
    const name = at("tests/by-row/unlinked//x.AwayTest//name", tab);
    assert.deepEqual(
      [name.kind, name.subject, name.action],
      ["Text", "test:added//x.AwayTest/", { kind: "select", keys: ["test:added//x.AwayTest/"] }],
    );
    // A class that names a Row of the board too is linked, and its Card names the other as it is.
    assert.equal(wordsOf(at("tests/added/class//x.BothTest//rows", tabOf(fields))), "verifies ghost a");
    // No class is linked: the sentence in place of the Rows, and the list of them all.
    const none = at("tab/tests/by-row", tabOf({ rows, tests: { added: tests.added.slice(0, 2) } }));
    assert.deepEqual(keys(none), [
      "tests/by-row/lede",
      "tests/by-row/none",
      "tests/by-row/unlinked",
      "tests/by-row/facts",
    ]);
    assert.equal(
      wordsOf(at("tests/by-row/none", none)),
      "This board records no class linked to a Row, so every Row reads none linked.",
    );
    assert.deepEqual(lines(at("tests/by-row/facts", none)), [
      "2 classes recorded · 0 linked to a Row",
      "Code Rows with a linked class: 0 of 1",
    ]);
    // Every class is linked: no such list. No Row of the group Code: no count of them.
    const all = at(
      "tab/tests/by-row",
      tabOf({ rows: [{ id: "b" }], tests: { added: [{ class: "x.One", rows: ["b"] }] } }),
    );
    assert.ok(!keys(all).includes("tests/by-row/unlinked"));
    assert.deepEqual(lines(at("tests/by-row/facts", all)), ["1 class recorded · 1 linked to a Row"]);
    // On a tracking issue's board a class's line names its unit, which chooses it, and no Row of this board.
    const unit = { id: "u", name: "Unit `one`", unit: { n: 1, tests: { added: [{ class: "x.UnitTest" }] } } };
    const tracking = at("tab/tests/by-row", tabOf({ kind: "tracking", rows: [unit] }));
    const line = "tests/by-row/unlinked/u//x.UnitTest/";
    assert.deepEqual(
      keys(at(line, tracking)).map((key) => [key.slice(line.length), wordsOf(at(key, tracking))]),
      [
        ["/name", "UnitTest"],
        ["/set", "no test set"],
        ["/unit", "1. Unit one"],
      ],
    );
    assert.equal(at(`${line}/unit`, tracking).subject, "row:u");
  });
});
