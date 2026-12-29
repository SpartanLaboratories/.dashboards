// Holds src/boards/plan-board/classes.js: what a test class is known by, its test set, how its latest run ended, the
// worst of several, the list a class stands in, the Rows it is linked to, its short name and folder, and every other
// test counted by module and by set.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  TEST_SETS,
  classesOf,
  linkedTo,
  otherOf,
  outcomeOf,
  outcomeWords,
  setOf,
  testsIn,
  worstOf,
} from "../../../../src/boards/plan-board/classes.js";
import { boardOf, modelOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/boards/plan-board/types.js").Classed} Classed */
/** @typedef {import("../../../../src/boards/plan-board/types.js").Classes} Classes */

/**
 * The classes of an issue's board.
 * @param {object} tests
 * @param {readonly object[]} [rows]
 * @returns {Classes}
 */
const classes = (tests, rows = []) => classesOf(modelOf({ tests, rows }));

/** @param {readonly Classed[]} list */
const identities = (list) => list.map(({ identity }) => identity);

/**
 * A class as the model holds it.
 * @param {object} fields
 * @returns {import("../../../../src/boards/plan-board/types.js").TestClass}
 */
function classOf(fields) {
  const [one] = classes({ added: [{ class: "T", ...fields }] }).added;
  assert.ok(one !== undefined);
  return one.item;
}

describe("src/boards/plan-board/classes.js", () => {
  it("tells a class apart by its module, its name and what else it needs", () => {
    const { added } = classes({
      added: [
        // Two files of one name, by their paths, and one with no path, by its test set.
        { class: "kind.test.js", path: "test/gating/kind.test.js" },
        { class: "kind.test.js", path: "test/component/kind.test.js" },
        { class: "kind.test.js", testSet: "e2e" },
        { class: "kind.test.js" },
        // Two names with no package under two sets, and one by its older code.
        { class: "ATest", testSet: "gating" },
        { class: "ATest", testSet: "component" },
        { class: "ATest", testLevel: "4a" },
        // One name in two modules.
        { class: "o.r.BTest", module: "core" },
        { class: "o.r.BTest", module: "app" },
        // A qualified name and a sentence need nothing else, whatever else they hold.
        { class: "o.r.BTest", module: "app", testSet: "uat", path: "app/BTest.kt", tests: 9 },
        { class: "It runs. Twice", testSet: "gating" },
        { class: "It runs. Twice", testSet: "uat", tests: 9 },
        // One class twice: the first stands.
        { class: "ATest", testSet: "gating", tests: 9 },
        // Free text enters through keyPart.
        { class: "a b/c#d%e", module: "m n" },
      ],
    });
    assert.deepEqual(identities(added), [
      "/kind.test.js/test%002Fgating%002Fkind.test.js",
      "/kind.test.js/test%002Fcomponent%002Fkind.test.js",
      "/kind.test.js/e2e",
      "/kind.test.js/",
      "/ATest/gating",
      "/ATest/component",
      "/ATest/4a",
      "core/o.r.BTest/",
      "app/o.r.BTest/",
      "/It%0020runs.%0020Twice/",
      "m%0020n/a%0020b%002Fc%0023d%0025e/",
    ]);
    assert.equal(added.find(({ identity }) => identity === "/ATest/gating")?.item.tests, undefined);
    assert.equal(added.find(({ identity }) => identity === "app/o.r.BTest/")?.item.tests, undefined);
    assert.equal(added.find(({ identity }) => identity === "/It%0020runs.%0020Twice/")?.item.tests, undefined);
    // On a tracking board a class is its unit's: the Row's id comes first, and every identity has four segments.
    const tracking = classesOf(
      modelOf({
        kind: "tracking",
        tests: { added: [{ class: "Own" }] },
        rows: [
          { id: "b", unit: { n: 2, tests: { added: [{ class: "ATest", testSet: "gating" }] } } },
          { id: "a", unit: { n: 1, tests: { added: [{ class: "ATest", testSet: "gating" }, { class: "o.B" }] } } },
          { id: "c", unit: { n: 3 } },
          { id: "d" },
        ],
      }),
    );
    assert.deepEqual(identities(tracking.added), ["b//ATest/gating", "a//ATest/gating", "a//o.B/"]);
    assert.deepEqual(
      tracking.added.map(({ unit }) => unit?.id),
      ["b", "a", "a"],
    );
    assert.ok(Object.isFrozen(added) && added.every(Object.isFrozen));
  });

  it("reads a class's set by its name, else its older code, else its folder, else none", () => {
    /** @param {object} fields */
    const set = (fields) => setOf(classOf(fields));
    // Each alone.
    assert.equal(set({ testSet: "component" }), "component");
    assert.equal(set({ testLevel: "4c" }), "nonfunctional");
    assert.equal(set({ testLevel: 3 }), "integration");
    assert.equal(set({ path: "core/src/testing/e2e/o/r/T.kt" }), "e2e");
    assert.equal(set({ class: "o.r.testing.uat.T" }), "uat");
    assert.equal(set({ class: "testing/gating/t.test.js" }), "gating");
    assert.equal(set({ path: "testing\\deterministic" }), "deterministic");
    assert.equal(set({}), "none");
    // Each beside another that differs.
    assert.equal(set({ testSet: "gating", testLevel: "2", path: "x/testing/uat/T.kt" }), "gating");
    assert.equal(set({ testLevel: "2", path: "x/testing/uat/T.kt" }), "component");
    assert.equal(set({ class: "o.testing.e2e.T", path: "x/testing/uat/T.kt" }), "uat");
    assert.equal(set({ class: "o.testing.e2e.T", path: "x/T.kt" }), "none");
    // An unknown name goes on to the next.
    assert.equal(set({ testSet: "odd", testLevel: "1" }), "gating");
    assert.equal(set({ testSet: "none", testLevel: "9", path: "x/testing/component/T.kt" }), "component");
    assert.equal(set({ testSet: "Gating", testLevel: "4", class: "x.mytesting.uat.T" }), "none");
    assert.equal(set({ path: "x/testing/odd/T.kt" }), "none");
    assert.deepEqual(
      Object.entries(TEST_SETS).map(([name, { code, words, tone }]) => `${name} ${code}: ${words}, ${tone}`),
      [
        "gating 1: gating, test-set-gating",
        "component 2: component, test-set-component",
        "integration 3: integration, test-set-integration",
        "deterministic 4a: deterministic, test-set-deterministic",
        "e2e 4b: e2e, test-set-e2e",
        "nonfunctional 4c: nonfunctional, test-set-nonfunctional",
        "uat 5: uat, test-set-uat",
        "none undefined: no test set, neutral",
      ],
    );
    assert.ok(Object.isFrozen(TEST_SETS) && Object.values(TEST_SETS).every(Object.isFrozen));
    assert.equal(classes({ added: [{ class: "T", testLevel: "5" }] }).added[0]?.set, "uat");
  });

  it("reads how a class ended by its state, else by its counts", () => {
    /** @param {object | undefined} result @returns {readonly [string, string]} */
    const ended = (result) => {
      const { result: read } = classOf({ result });
      return [outcomeOf(read), outcomeWords(read)];
    };
    // Its state, whatever its counts.
    assert.deepEqual(ended({ state: "passed", failed: 2 }), ["passed", "passed · 2 failed"]);
    assert.deepEqual(ended({ state: "passed", passed: 5 }), ["passed", "passed"]);
    assert.deepEqual(ended({ state: "failed", passed: 5, failed: 1 }), ["failed", "failed · 5 passed, 1 failed"]);
    assert.deepEqual(ended({ state: "skipped", skipped: 3 }), ["skipped", "skipped"]);
    assert.deepEqual(ended({ state: "skipped", passed: 3 }), ["skipped", "skipped · 3 passed"]);
    assert.deepEqual(ended({ state: "not-run", failed: 1 }), ["not-run", "not run yet"]);
    assert.deepEqual(ended({ state: "passed" }), ["passed", "passed"]);
    // Counts alone, and a state no table knows: failed, then passed, then skipped.
    assert.deepEqual(ended({ passed: 4, failed: 1, skipped: 2 }), ["failed", "failed · 4 passed, 1 failed, 2 skipped"]);
    assert.deepEqual(ended({ passed: 4, skipped: 2 }), ["passed", "passed · 4 passed, 2 skipped"]);
    assert.deepEqual(ended({ passed: 4 }), ["passed", "passed"]);
    assert.deepEqual(ended({ skipped: 2 }), ["skipped", "skipped"]);
    assert.deepEqual(ended({ failed: 1 }), ["failed", "failed"]);
    assert.deepEqual(ended({ state: "odd", passed: 1, failed: 1 }), ["failed", "failed · 1 passed, 1 failed"]);
    assert.deepEqual(ended({ state: "untouched", passed: 2 }), ["passed", "passed"]);
    // None.
    assert.deepEqual(ended({ passed: 0, failed: 0, skipped: 0 }), ["not-run", "not run yet"]);
    assert.deepEqual(ended({ state: "odd" }), ["not-run", "not run yet"]);
    assert.deepEqual(ended({}), ["not-run", "not run yet"]);
    assert.deepEqual(ended(undefined), ["not-run", "not run yet"]);
    assert.equal(classes({ relevant: [{ class: "T", result: { failed: 1 } }] }).relevant[0]?.outcome, "failed");
  });

  it("takes the worst of several: failed, not run, skipped, passed", () => {
    const results = {
      failed: { state: "failed" },
      "not-run": undefined,
      skipped: { state: "skipped" },
      passed: { state: "passed" },
    };
    /** @param {readonly (keyof typeof results)[]} names */
    const worst = (names) =>
      worstOf(classes({ added: names.map((name, index) => ({ class: `T${index}`, result: results[name] })) }).added);
    const order = /** @type {const} */ (["failed", "not-run", "skipped", "passed"]);
    order.forEach((first, at) => {
      for (const second of order.slice(at)) {
        assert.equal(worst([first, second]), first, `${first}, ${second}`);
        assert.equal(worst([second, first]), first, `${second}, ${first}`);
      }
    });
    assert.equal(worst(["passed", "skipped", "not-run", "passed"]), "not-run");
    assert.equal(worst(["passed", "skipped", "failed", "not-run"]), "failed");
    assert.equal(worst([]), "not-run");
    // How many tests some classes hold: none where none of them counts.
    const counted = classes({ added: [{ class: "A", tests: 3 }, { class: "B" }, { class: "C", tests: 0 }] }).added;
    assert.equal(testsIn(counted), 3);
    assert.equal(testsIn(counted.slice(1, 2)), undefined);
    assert.equal(testsIn(counted.slice(2)), 0);
    assert.equal(testsIn([]), undefined);
  });

  it("stands a class once over the lists, in the first that has it", () => {
    const held = classes({
      added: [{ class: "A", tests: 1 }, { class: "B" }],
      amended: [{ class: "C" }, { class: "B", tests: 2 }, { class: "C", tests: 3 }],
      relevant: [{ class: "A", tests: 4 }, { class: "D" }, { class: "C" }],
    });
    /** @param {readonly Classed[]} list */
    const said = (list) => list.map(({ list: name, item }) => `${name} ${item.name} ${item.tests ?? "-"}`);
    assert.deepEqual(said(held.added), ["added A 1", "added B -"]);
    assert.deepEqual(said(held.amended), ["amended C -", "amended B 2"]);
    assert.deepEqual(said(held.relevant), ["relevant A 4", "relevant D -", "relevant C -"]);
    assert.deepEqual(said(held.each), ["added A 1", "added B -", "amended C -", "relevant D -"]);
    assert.equal(held.each[0], held.added[0]);
    assert.ok(Object.isFrozen(held) && Object.isFrozen(held.each));
    const none = classes({});
    assert.deepEqual([none.added, none.amended, none.relevant, none.each, [...none.byRow]], [[], [], [], [], []]);
    assert.deepEqual(classesOf(modelOf()).each, []);
  });

  it("links a class to its unit where it names any Row", () => {
    const tests = {
      // The ids a unit's class names are those of the unit's own board: no Row here has the first, and one the last.
      added: [{ class: "A", rows: ["of-its-own-board"] }, { class: "B" }, { class: "C", rows: ["x"] }],
      relevant: [
        { class: "D", rows: ["a"] },
        { class: "A", rows: [] },
      ],
    };
    const board = boardOf({
      kind: "tracking",
      rows: [
        { id: "a", unit: { n: 1, tests } },
        { id: "x", unit: { n: 2, tests: { amended: [{ class: "E", rows: ["a"] }] } } },
        { id: "y", unit: { n: 3 } },
      ],
    });
    /** @param {string} id */
    const linked = (id) => linkedTo(rowIn(board, id), board.classes).map(({ identity }) => identity);
    assert.deepEqual(linked("a"), ["a//A/", "a//C/", "a//D/"]);
    assert.deepEqual(linked("x"), ["x//E/"]);
    assert.deepEqual(linked("y"), []);
    assert.deepEqual(
      board.classes.each.map(({ identity, linked: ids }) => [identity, ids]),
      [
        ["a//A/", ["a"]],
        ["a//B/", []],
        ["a//C/", ["a"]],
        ["x//E/", ["x"]],
        ["a//D/", ["a"]],
      ],
    );
    // On an issue's board, the Rows of the board that it names, each once, and a class once for a Row.
    const own = boardOf({
      tests: {
        added: [
          { class: "A", rows: ["b", "nope", "a", "b"] },
          { class: "B", rows: ["nope"] },
        ],
        amended: [{ class: "C", rows: ["a"] }],
        relevant: [{ class: "A", rows: ["a", "c"] }],
      },
      rows: [{ id: "a" }, { id: "b" }, { id: "c" }],
    });
    assert.deepEqual(own.classes.added[0]?.linked, ["b", "a"]);
    assert.deepEqual(own.classes.added[1]?.linked, []);
    assert.deepEqual(
      ["a", "b", "c"].map((id) => linkedTo(rowIn(own, id), own.classes).map(({ identity }) => identity)),
      [["/A/", "/C/"], ["/A/"], []],
    );
  });

  it("shortens a name and gives its folder", () => {
    /** @param {object} fields */
    const short = (fields) => {
      const [one] = classes({ added: [{ class: "T", ...fields }] }).added;
      return [one?.short, one?.folder];
    };
    // A file's: what follows its last '/', its folder its path's where the path is a file's too.
    assert.deepEqual(short({ class: "test/gating/kind.test.js" }), ["kind.test.js", "test/gating"]);
    assert.deepEqual(short({ class: "kind.test.js" }), ["kind.test.js", undefined]);
    assert.deepEqual(short({ class: "kind.test.js", path: "pkg/test/kind.test.js" }), ["kind.test.js", "pkg/test"]);
    assert.deepEqual(short({ class: "a/kind.test.js", path: "pkg/test" }), ["kind.test.js", "a"]);
    assert.deepEqual(short({ class: "/kind.test.js" }), ["kind.test.js", undefined]);
    assert.deepEqual(short({ class: "o.r.Main.kt" }), ["o.r.Main.kt", undefined]);
    assert.deepEqual(short({ class: "run.sh", path: "tools/run.sh" }), ["run.sh", "tools"]);
    // A qualified one: what follows its last point.
    assert.deepEqual(short({ class: "o.r.ATest" }), ["ATest", "o.r"]);
    assert.deepEqual(short({ class: "o.r.ATest", path: "core/src/o/r/ATest.kt" }), ["ATest", "o.r"]);
    assert.deepEqual(short({ class: "o.r." }), ["o.r.", undefined]);
    assert.deepEqual(short({ class: ".hidden" }), [".hidden", undefined]);
    // One word, a name that begins with a capital, and a sentence: the name.
    assert.deepEqual(short({ class: "ATest" }), ["ATest", undefined]);
    assert.deepEqual(short({ class: "Outer.Inner" }), ["Outer.Inner", undefined]);
    assert.deepEqual(short({ class: "it runs. Twice" }), ["it runs. Twice", undefined]);
    assert.deepEqual(short({ class: "a file.js" }), ["a file.js", undefined]);
  });

  it("counts every other test by module, an unknown set under none", () => {
    /** @param {object} byModule */
    const counted = (byModule) =>
      otherOf(modelOf({ tests: { other: { byModule } } }).tests).map(({ module, sets, all }) => [
        module,
        [...sets].map(([set, { classes: count, tests }]) => `${set} ${count}${tests === undefined ? "" : `/${tests}`}`),
        all,
      ]);
    assert.deepEqual(
      counted({
        // A name; an older code; both, where the name's count stands alone; an unknown one.
        named: { uat: 1, gating: { classes: 2, tests: 7 } },
        coded: { "4a": 3, 1: { classes: 1, tests: 2 } },
        both: { component: 4, 2: 9, 3: 1 },
        unknown: { odd: 2, "my set": { classes: 3, tests: 5 }, none: 1, gating: 1 },
        empty: {},
      }),
      [
        ["both", ["component 4", "integration 1"], 5],
        ["coded", ["gating 1/2", "deterministic 3"], 4],
        ["empty", [], 0],
        ["named", ["gating 2/7", "uat 1"], 3],
        ["unknown", ["gating 1", "none 6/5"], 7],
      ],
    );
    assert.deepEqual(otherOf(undefined), []);
    assert.deepEqual(otherOf(modelOf({ tests: {} }).tests), []);
    assert.ok(Object.isFrozen(otherOf(modelOf({ tests: { other: { byModule: { m: { uat: 1 } } } } }).tests)[0]));
  });
});
