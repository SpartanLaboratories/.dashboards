// Holds src/boards/plan-board/kind.js: the kind's own form, the trees of the smallest boards, and what it refuses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { planBoard } from "../../../../src/boards/plan-board/kind.js";
import { validate } from "../../../../src/elements/validate.js";
import { at, elementsOf, keys, wordsOf } from "../trees.js";
import { planData } from "./models.js";

/** @param {readonly unknown[]} documents */
function treeOf(documents) {
  const made = planBoard.makeTree(documents);
  assert.ok(made.success, JSON.stringify(made));
  return made.value;
}

/**
 * The keys that the actions of a value choose.
 * @param {unknown} value  any part of a tree
 * @returns {ReadonlySet<string>}
 */
function chosenIn(value) {
  /** @type {Set<string>} */
  const chosen = new Set();
  /** @param {unknown} held */
  const walk = (held) => {
    if (typeof held !== "object" || held === null) {
      return;
    }
    const object = /** @type {Readonly<Record<string, unknown>>} */ (held);
    if (object["kind"] === "select" && Array.isArray(object["keys"])) {
      object["keys"].forEach((key) => chosen.add(String(key)));
    }
    Object.values(object).forEach(walk);
  };
  walk(value);
  return chosen;
}

/** @param {readonly unknown[]} documents */
function problemsOf(documents) {
  const made = planBoard.makeTree(documents);
  assert.ok(!made.success);
  return made.problems.map(({ rule, at: place }) => `${rule} at '${place}'`);
}

describe("src/boards/plan-board/kind.js", () => {
  it("is a frozen kind of one schema", () => {
    assert.ok(Object.isFrozen(planBoard) && Object.isFrozen(planBoard.schemas));
    assert.deepEqual([planBoard.id, planBoard.schemas], ["plan-board", ["plan-board/1"]]);
  });

  it("makes a valid document of the smallest board", () => {
    const tree = treeOf([{ schema: "plan-board/1", repo: "o/r", issue: 1 }]);
    assert.deepEqual(validate(tree), []);
    assert.deepEqual([tree.schema, tree.kind, tree.title], ["board-elements/1", "plan-board", "r · #1 issue board"]);
    assert.deepEqual(
      tree.tabs?.map(({ text }) => text),
      ["Design", "Timeline", "Decisions", "As built", "Tests"],
    );
    assert.deepEqual(
      tree.tabs?.map(({ key }) => key),
      ["tab/design", "tab/timeline", "tab/decisions", "tab/as-built", "tab/tests"],
    );
    // With no class recorded Tests holds its four lists, and no By Row.
    assert.deepEqual(keys(at("tests/lists", ...(tree.tabs ?? []))), [
      "tab/tests/added",
      "tab/tests/amended",
      "tab/tests/relevant",
      "tab/tests/other",
    ]);
    assert.deepEqual(keys(at("tab/as-built", ...(tree.tabs ?? []))), [
      "tab/as-built/final",
      "tab/as-built/who",
      "tab/as-built/consequences",
      "tab/as-built/how-built",
    ]);
    assert.deepEqual(
      tree.footer?.map(({ key }) => key),
      ["context", "footer/line", "footer/authority", "footer/columns"],
    );
    // The Context stands before the footer's two parts, with the four Cards every board has.
    const [context] = tree.footer ?? [];
    assert.deepEqual([context?.kind, context?.kind === "Panel" ? context.text : ""], ["Panel", "Context"]);
    assert.deepEqual(keys(at("context/cards", context)), [
      "context/roadmap",
      "context/follow-ups",
      "context/trail",
      "context/documents",
    ]);
    assert.equal(
      wordsOf(at("footer/columns", ...(tree.footer ?? []))),
      "Columns 1 to 3 are written once; column 4 records every difference.",
    );
  });

  it("makes a tracking board and a roadmap with no unit", () => {
    for (const spans of [{}, { spans: "two places" }]) {
      const tree = treeOf([planData({ kind: "tracking", ...spans, wip: { step: "architecture" } })]);
      assert.deepEqual(validate(tree), []);
      const panel = at("wip", ...(tree.header ?? []));
      assert.equal(keys(panel).includes("wip/phase"), true);
      // A tracking issue's board has Landing Order after the Tabs of every board.
      assert.deepEqual(
        tree.tabs?.map(({ key, text }) => [key, text]),
        [
          ["tab/design", "Design"],
          ["tab/timeline", "Timeline"],
          ["tab/decisions", "Decisions"],
          ["tab/as-built", "As built"],
          ["tab/tests", "Tests"],
          ["tab/landing-order", "Landing Order"],
        ],
      );
      // Run record stands last, where a unit's run or filing day is recorded.
      const unit = { issue: 5, dates: { created: "2027-01-02" } };
      const recorded = treeOf([planData({ kind: "tracking", ...spans, rows: [{ id: "a", unit }] })]);
      assert.deepEqual(validate(recorded), []);
      assert.deepEqual(
        recorded.tabs?.slice(-2).map(({ key, text }) => [key, text]),
        [
          ["tab/landing-order", "Landing Order"],
          ["tab/record", "Run record"],
        ],
      );
      assert.equal(
        wordsOf(at("design/none", ...(tree.tabs ?? []))),
        "No units yet: they are written from the architecture at its sign-off.",
      );
    }
  });

  it("hands its displays what it derived once", () => {
    /** @param {object} fields  @returns what the displays say of the three things the kind derives */
    const said = (fields) => {
      const tree = treeOf([planData(fields)]);
      assert.deepEqual(validate(tree), []);
      const tabs = tree.tabs ?? [];
      return {
        who: keys(at("tab/as-built/who", ...tabs)),
        changes: tabs.some((tab) => elementsOf(tab).some(({ key }) => key === "final/changes")),
        tests: keys(at("tests/lists", ...tabs)).includes("tab/tests/by-row"),
        lines: wordsOf(at("how-built/lines", ...tabs)),
      };
    };
    // A board with none of the three: nothing weighed, no class linked, and no lines by folder.
    const none = said({});
    assert.deepEqual(none.who, ["who/none"]);
    assert.deepEqual([none.changes, none.tests], [false, false]);
    assert.equal(
      none.lines,
      "The lines this change touched " +
        "The lines this change touches, folder by folder, are read from git when it lands.",
    );
    const bare = treeOf([planData({})]);
    assert.equal(
      wordsOf(at("who/none", ...(bare.tabs ?? []))),
      "No downstream impact recorded yet. Filled from consequences.md when the plan is accepted, as Consequences is.",
    );
    // A board with all three: its consequences weighed, its classes by Row, and the folders by their lines.
    const footprint = {
      totals: { byKind: {} },
      tree: [{ path: "src/", kinds: { code: 3 } }],
      largest: [{ path: "src/one.js", kind: "code" }],
      rest: {},
    };
    const all = said({
      rows: [{ id: "a", gap: { evidence: ["src/one.js"] } }],
      impact: { downstream: [{ who: "The readers" }] },
      tests: { added: [{ class: "x.OneTest", rows: ["a"] }] },
      asBuilt: { footprint },
    });
    assert.deepEqual(all.who, ["who/lede", "who/board", "who/legend/parties", "who/legend/systems"]);
    assert.deepEqual([all.changes, all.tests], [true, true]);
    assert.equal(
      all.lines.startsWith("The lines this change touched Where this change landed in the repository"),
      true,
    );
    // A tracking issue's board derives its chain too, and has no lines by folder, whatever its data holds.
    const unit = { n: 1, issue: 5, tests: { added: [{ class: "x.OneTest" }] } };
    const tracking = treeOf([
      planData({
        kind: "tracking",
        rows: [{ id: "a", unit, asBuilt: { state: "landed" } }],
        impact: { units: [{ unit: "a", summary: "It reads." }] },
        asBuilt: { footprint },
      }),
    ]);
    assert.deepEqual(validate(tracking), []);
    assert.equal(
      tracking.header?.some(({ key }) => key === "header/chain"),
      true,
    );
    assert.equal(
      bare.header?.some(({ key }) => key === "header/chain"),
      false,
    );
    assert.equal(keys(at("tests/lists", ...(tracking.tabs ?? []))).includes("tab/tests/by-row"), true);
    assert.equal(
      (tracking.tabs ?? []).some((tab) => elementsOf(tab).some(({ key }) => key === "how-built/lines")),
      false,
    );
  });

  it("keeps each key its own where the data's names are words of the keys", () => {
    // Words that stand as fixed parts of keys, and texts that hold white space, '/', '#' and '%'.
    const words = ["none", "label", "rest", "before", "end", "1"];
    const texts = ["a b", "a/b", "a#b", "a%b", ...words];
    /** @param {number} index */
    const wordAt = (index) => words[index % words.length] ?? "";
    // Two classes of one name, one of no set and one of a set called result, beside one for each text.
    const twins = [{ class: "Name" }, { class: "Name", testSet: "result" }];
    const classes = [
      ...texts.map((name, index) => ({
        class: name,
        module: texts[(index + 1) % texts.length],
        rows: [wordAt(index)],
      })),
      ...twins,
    ];
    const seams = texts.map((name) => ({ name, kind: "interface", implementations: [{ name }], takenBy: [name] }));
    const named = Object.fromEntries(texts.map((name) => [name, "a"]));
    const issue = {
      rows: words.map((id) => ({
        id,
        name: id,
        group: "Code",
        gap: { evidence: [`${id}/x.js`] },
        options: words.map((option) => ({ id: option, name: option, verdict: "accepted" })),
        verdict: { statements: [{ text: "a" }] },
        asBuilt: { statements: [{ text: "a", state: "as-planned" }] },
      })),
      wip: {
        step: "implementation",
        stages: [
          ...words.map((id) => ({ id, name: id, state: "done", rows: words })),
          { name: "no id", rows: ["none"] },
        ],
      },
      tests: {
        added: classes,
        amended: classes.slice(0, 3),
        other: { byModule: Object.fromEntries(texts.map((module) => [module, { gating: 1 }])) },
      },
      impact: {
        downstream: words.map((who) => ({ who })),
        api: words.map((surface) => ({ surface })),
        changes: words.map((what, index) => ({ what, entry: `downstream.${index}` })),
        dump: { dumps: texts.map((path) => ({ path, changed: true, seams })) },
      },
      asBuilt: {
        footprint: {
          totals: { byKind: {} },
          tree: texts.map((path) => ({
            path: `${path}/`,
            kinds: { code: 3 },
            children: [{ path: `${path}/none/`, kinds: { code: 2 } }],
          })),
          largest: texts.map((path) => ({ path: `${path}/none/x.js`, kind: "code" })),
          rest: {},
        },
      },
      followUps: texts.map((name) => ({ name })),
      notes: named,
      documents: texts.map((path) => ({ path })),
    };
    const run = {
      visits: [{ step: "plan", from: "2027-03-01T08:00:00Z", to: "2027-03-01T09:00:00Z" }],
      merged: "2027-03-02T08:00:00Z",
    };
    const dump = {
      merge: "b",
      dumps: 1,
      changed: true,
      lines: [1, 2],
      classes: [1, 2],
      members: [1, 2],
      added: { classes: 1, members: 1 },
      removed: { classes: 0, members: 0 },
    };
    const tracking = {
      kind: "tracking",
      rows: words.map((id, index) => ({
        id,
        name: id,
        asBuilt: { state: index % 2 === 0 ? "landed" : "pending" },
        unit: {
          n: index + 1,
          slug: id,
          issue: 100 + index,
          blockedBy: index > 0 ? [99 + index] : [],
          // One unit is itself a tracking issue: a heading among the runs.
          ...(index === 3 ? { runs: [{ issue: 500, run }] } : { run }),
          dates: { created: "2027-02-01" },
          tests: { added: [{ class: id, module: id }, ...twins] },
          dump,
        },
      })),
      impact: {
        units: words.map((id) => ({ unit: id, summary: "s", changes: [{ what: "w" }] })),
        changes: ["rest", "none", "label"].map((id) => ({ unit: id, what: "w" })),
      },
      roadmap: { issue: 9, items: [{ issue: 1 }, { issue: 1, repo: "o/lib" }] },
      notes: named,
    };
    for (const [name, fields] of Object.entries({ issue, tracking })) {
      const tree = treeOf([planData(fields)]);
      // No key stands twice, and what else the contract asks of a document holds.
      assert.deepEqual(validate(tree), [], name);
      // One entry of the inspector for each key chosen, in the header, the Tabs, the inspector and the footer.
      const chosen = chosenIn([tree.header, tree.tabs, tree.inspector, tree.footer]);
      const subjects = (tree.inspector ?? []).map(({ subject }) => subject);
      assert.deepEqual([...new Set(subjects)].length, subjects.length, name);
      assert.deepEqual([...chosen].sort(), [...subjects].sort(), name);
    }
    // The two classes of one name have an entry each, on an issue's board and below each unit.
    /** @param {object} fields  @returns the subjects of the classes called Name */
    const twinsOf = (fields) =>
      (treeOf([planData(fields)]).inspector ?? []).flatMap(({ subject }) =>
        subject.includes("/Name") ? [subject] : [],
      );
    assert.deepEqual(twinsOf(issue), ["test:added//Name/", "test:added//Name/result"]);
    assert.deepEqual(
      twinsOf(tracking),
      words.flatMap((id) => [`test:added/${id}//Name/`, `test:added/${id}//Name/result`]),
    );
  });

  it("explains the systems' colours", () => {
    const systems = [
      { slug: "core", name: "Core", slot: 1 },
      { slug: "old", status: "archived" },
    ];
    const tree = treeOf([planData({ systems, rows: [{ id: "a", system: "core" }, { id: "b" }] })]);
    assert.deepEqual(tree.legends?.map(wordsOf), [
      "Systems Core no system colour " +
        "⊟ archived, its system is archived: no longer developed, no colour of its own",
    ]);
  });

  it("reads the first document alone", () => {
    assert.deepEqual(treeOf([planData(), { schema: "none" }]), treeOf([planData()]));
  });

  it("gives the problems and no tree", () => {
    assert.deepEqual(problemsOf([]), ["data-document at ''"]);
    assert.deepEqual(problemsOf([planData({ rows: [{}] })]), ["field-required at '/rows/0'"]);
  });
});
