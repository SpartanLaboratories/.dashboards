// Holds src/boards/plan-board/final-state.js: the statements by their state and how many are not as planned, the Tabs
// of the filter and the Card of a Row as built, what is said with no Row, how far the consequences are reconciled and
// what is said of the units, a change of the consequences, and the inspector's entry of a state's statements.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { finalState, statementEntries } from "../../../../src/boards/plan-board/final-state.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @param {object} fields */
const tabOf = (fields) => finalState(boardOf(fields));

/** @param {import("../../../../src/elements/types.js").BoardElement} element */
const held = (element) => ("children" in element ? (element.children ?? []) : []);

/** @param {object} fields @param {string} key */
const has = (fields, key) => elementsOf(tabOf(fields)).some((element) => element.key === key);

/** @param {string} id @param {readonly string[]} states  the states of its statements, in their order */
const stating = (id, states) => ({
  id,
  asBuilt: { statements: states.map((state, index) => ({ text: `${id} ${index + 1}`, state })) },
});

/** @param {string} id @param {object} unit @param {string} [state] @param {object} [fields] */
const unitRow = (id, unit, state, fields = {}) => ({
  id,
  unit,
  ...(state === undefined ? {} : { asBuilt: { state } }),
  ...fields,
});

describe("src/boards/plan-board/final-state.js", () => {
  it("stands the statements in the order as planned, amended, deviated", () => {
    // One as planned, three amended and two deviated, written in another order.
    const rows = [
      stating("a", ["deviated", "amended", "amended"]),
      stating("b", ["amended", "as-planned", "deviated"]),
    ];
    const tab = tabOf({ rows });
    assert.deepEqual(keys(at("final/statements", tab)), [
      "final/statements/lede",
      "final/statements/bar",
      "final/statements/figure",
      "final/statements/states",
    ]);
    assert.equal(wordsOf(at("final/statements/lede", tab)), "Every As built statement by its state.");
    const bar = at("final/statements/bar", tab);
    assert.deepEqual(bar.kind === "ShareBar" ? bar.parts : [], [
      { key: "final/statements/bar/as-planned", value: 1, text: "1 as planned", tone: "good" },
      { key: "final/statements/bar/amended", value: 3, text: "3 amended", tone: "warning" },
      { key: "final/statements/bar/deviated", value: 2, text: "2 deviated", tone: "serious" },
    ]);
    assert.deepEqual(
      held(at("final/statements/states", tab)).map((pill) => [
        pill.kind,
        pill.key,
        wordsOf(pill),
        pill.tone,
        pill.subject,
        pill.action,
      ]),
      [
        [
          "Pill",
          "final/statements/states/as-planned",
          "✓ 1 as planned",
          "good",
          "statements:as-planned",
          { kind: "select", keys: ["statements:as-planned"] },
        ],
        [
          "Pill",
          "final/statements/states/amended",
          "+ 3 amended",
          "warning",
          "statements:amended",
          { kind: "select", keys: ["statements:amended"] },
        ],
        [
          "Pill",
          "final/statements/states/deviated",
          "≠ 2 deviated",
          "serious",
          "statements:deviated",
          { kind: "select", keys: ["statements:deviated"] },
        ],
      ],
    );
    // A state with no statement has neither a part nor a Pill.
    const two = tabOf({ rows: [stating("a", ["deviated", "as-planned"])] });
    assert.deepEqual(keys(at("final/statements/states", two)), [
      "final/statements/states/as-planned",
      "final/statements/states/deviated",
    ]);
  });

  it("says how many are not as planned, in three forms, and so far while the run goes on", () => {
    /** @param {readonly string[]} states @param {object} [fields] */
    const figure = (states, fields = {}) =>
      wordsOf(at("final/statements/figure", tabOf({ rows: [stating("a", states)], ...fields })));
    const mixed = ["as-planned", "amended", "as-planned", "deviated", "as-planned"];
    const alike = ["as-planned", "as-planned", "as-planned"];
    for (const over of [{ status: "built" }, { status: "abandoned" }]) {
      assert.equal(figure(mixed, over), "2 of 5 not as planned");
      assert.equal(figure(alike, over), "all 3 as planned");
      assert.equal(figure(["as-planned"], over), "1 of 1 as planned");
      assert.equal(figure(["amended"], over), "1 of 1 not as planned");
    }
    const running = { wip: { step: "implementation" } };
    assert.equal(figure(mixed, running), "2 of 5 not as planned so far");
    assert.equal(figure(alike, running), "all 3 as planned so far");
    assert.equal(figure(["as-planned"], running), "1 of 1 as planned so far");
    assert.equal(figure(["as-planned"]), "1 of 1 as planned so far");
  });

  it("draws no statement of a unit, or of a state no table knows", () => {
    const odd = { id: "a", asBuilt: { statements: [{ text: "one", state: "odd" }, { text: "two" }] } };
    assert.equal(has({ rows: [odd] }, "final/statements"), false);
    const counted = tabOf({ rows: [odd, stating("b", ["amended"])] });
    assert.equal(wordsOf(at("final/statements/figure", counted)), "1 of 1 not as planned so far");
    // A unit's statements are its own board's: none is counted, on a tracking issue's board or beside a Row.
    const unit = { ...stating("a", ["amended", "deviated"]), unit: { n: 1 } };
    assert.equal(has({ kind: "tracking", rows: [unit] }, "final/statements"), false);
    assert.equal(has({ kind: "tracking", rows: [unit, stating("b", ["amended"])] }, "final/statements"), false);
    assert.deepEqual(statementEntries(boardOf({ kind: "tracking", rows: [unit] })), []);
  });

  it("holds all first, then each state some Row is in", () => {
    const rows = [
      { id: "a" },
      { id: "b", asBuilt: { state: "deviated" } },
      { id: "c", asBuilt: { state: "as-planned" } },
      { id: "d", asBuilt: { state: "deviated" } },
    ];
    const tab = tabOf({ rows });
    assert.deepEqual(
      held(at("final/shown", tab)).map((one) => [one.kind, one.key, "text" in one ? one.text : ""]),
      [
        ["Tab", "final/shown/all", "all 4"],
        ["Tab", "final/shown/as-planned", "as planned 1"],
        ["Tab", "final/shown/deviated", "deviated 2"],
        ["Tab", "final/shown/pending", "pending 1"],
      ],
    );
    assert.deepEqual(keys(at("final/shown/all", tab)), [
      "final/shown/all/row/a",
      "final/shown/all/row/b",
      "final/shown/all/row/c",
      "final/shown/all/row/d",
    ]);
    assert.deepEqual(keys(at("final/shown/deviated", tab)), [
      "final/shown/deviated/row/b",
      "final/shown/deviated/row/d",
    ]);
    assert.deepEqual(keys(tab), ["final/lede", "final/shown", "final/legend/systems", "final/legend/states"]);
    assert.equal(
      wordsOf(at("final/lede", tab)),
      "The verdict is never edited to match what was built: every difference lives here.",
    );
    // The column As built at work with no single Row named: the filter carries its mark, the Ring alone while held.
    const working = tabOf({ rows, wip: { step: "implementation", current: ["built"] } });
    assert.deepEqual(at("final/shown", working).marks, [{ kind: "FullPulse", tone: "accent" }]);
    const waiting = tabOf({ rows, wip: { step: "halted", resume: "implementation", current: ["built"] } });
    assert.deepEqual(at("final/shown", waiting).marks, [{ kind: "Ring", tone: "accent" }]);
    assert.equal(at("final/shown", tab).marks, undefined);
  });

  it("draws a Card for each Row with what was built of it", () => {
    const full = {
      id: "a",
      name: "The `reader`",
      system: "core",
      where: "`read.js`",
      verdict: { list: "numbered", statements: [{ text: "Read it." }] },
      asBuilt: {
        state: "amended",
        statements: [{ text: "Reads it.", state: "amended", ref: "plan.md#3-reading" }],
        changes: [{ what: "more", why: "asked", when: "in review", ref: "abcdef1", link: "plan.md#2" }],
        files: ["src/a.js", "src/b.js", "src/c.js"],
        commits: ["abcdef1", "PR #4"],
        verified: "By hand.",
        link: "final-implementation.md",
      },
    };
    const tab = tabOf({ systems: [{ slug: "core", name: "Core", slot: 3 }], rows: [full, { id: "b" }] });
    const key = "final/shown/all/row/a";
    const card = at(key, tab);
    assert.deepEqual(
      [card.kind, card.tone, card.state, card.subject, card.action, "text" in card ? card.text : ""],
      ["Card", "system-3", undefined, "row:a", { kind: "select", keys: ["row:a"] }, "The reader"],
    );
    assert.deepEqual(keys(card), [
      `${key}/state`,
      `${key}/where`,
      `${key}/statements`,
      `${key}/changes`,
      `${key}/facts`,
    ]);
    assert.deepEqual(lines(card), [
      "+ amended",
      "read.js",
      "+ amended 1. Reads it. §3?",
      "more asked in review abcdef1 the reason plan.md#2",
      "commits abcdef1 PR #4 3 files verified record final-implementation.md",
    ]);
    assert.deepEqual(keys(at(`${key}/changes`, tab)), [`${key}/changes/1`]);
    assert.deepEqual(keys(at(`${key}/changes/1`, tab)), [
      `${key}/changes/1/what`,
      `${key}/changes/1/why`,
      `${key}/changes/1/facts`,
    ]);
    assert.deepEqual(
      elementsOf(at(`${key}/facts`, tab))
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice(key.length)}`),
      [
        "Group /facts/commits",
        "Label /facts/commits/label",
        "CodeLabel /facts/commits/1",
        "Chip /facts/commits/2",
        "Text /facts/files",
        "Text /facts/verified",
        "Group /facts/record",
        "Label /facts/record/label",
        "CodeLabel /facts/record/ref",
      ],
    );
    // A pending Row: dashed, and nothing built of it yet.
    const pending = at("final/shown/all/row/b", tab);
    assert.deepEqual([pending.tone, pending.state, "text" in pending ? pending.text : ""], [undefined, "planned", "b"]);
    assert.deepEqual(lines(pending), ["… pending", "Not built yet."]);
    assert.deepEqual(keys(at("final/shown/pending", tab)), ["final/shown/pending/row/b"]);
    // One file, and a unit: its number, its issue, its landing, and its folder where it has no record and no board.
    const unit = {
      id: "u",
      name: "A unit",
      unit: { n: 2, issue: 7, folder: "docs/plans/7-u", landing: { pr: 9 } },
      asBuilt: { state: "landed", summary: "It landed.", files: ["a.js"] },
    };
    const next = { id: "v", unit: { n: 3, issue: 8, blockedBy: [7] } };
    const fields = { kind: "tracking", rows: [unit, next], wip: { step: "implementation", next: "v" } };
    const tracking = tabOf(fields);
    const ofUnit = at("final/shown/all/row/u", tracking);
    assert.equal("text" in ofUnit ? ofUnit.text : "", "2 · A unit");
    assert.deepEqual(lines(ofUnit), ["✓ landed", "issue #7", "PR #9", "It landed.", "1 file folder docs/plans/7-u"]);
    assert.equal(at("final/shown/all/row/u/facts/record/code", tracking).kind, "CodeLabel");
    // The unit up next: its mark and its line, as on Design.
    const ofNext = at("final/shown/all/row/v", tracking);
    assert.deepEqual(ofNext.marks, [{ kind: "Ring", tone: "accent" }]);
    assert.deepEqual(lines(ofNext), ["… pending", "UP NEXT", "issue #8", "Not built yet."]);
    assert.deepEqual(keys(at("final/legend/marks", tracking)), ["final/legend/marks/next"]);
  });

  it("says the words of Design on a board with no Row", () => {
    /** @param {object} fields */
    const none = (fields) => {
      const tab = tabOf(fields);
      assert.deepEqual(keys(tab), ["final/lede", "final/none"]);
      return wordsOf(at("final/none", tab));
    };
    assert.equal(none({}), "No Rows yet: they are named from the gaps before the research starts.");
    assert.equal(none({ status: "built" }), "No Rows recorded.");
    assert.equal(none({ kind: "tracking" }), "No units yet: they are written from the architecture at its sign-off.");
  });

  it("says how far the consequences are reconciled", () => {
    /** @param {object} fields */
    const state = (fields) => lines(at("final/changes/state", tabOf(fields)));
    const landed = unitRow("a", { n: 1 }, "landed");
    const open = unitRow("b", { n: 2 });
    // An issue's board.
    assert.deepEqual(state({ impact: { basis: "as-built" } }), ["✓ as built", "Reconciled with the build."]);
    assert.deepEqual(state({ impact: {} }), [
      "… planned",
      "Nothing reconciled yet: changes are recorded here as the work lands.",
    ]);
    assert.deepEqual(state({ impact: { changes: [{ what: "w" }] } }), [
      "◐ partly reconciled",
      "So far, as implementation recorded them; the landing reconciles the rest.",
    ]);
    // A tracking issue's board.
    const tracking = { kind: "tracking", rows: [landed, open] };
    assert.deepEqual(state({ ...tracking, impact: { basis: "as-built" } }), [
      "✓ as built",
      "Reconciled with the build.",
    ]);
    assert.deepEqual(state({ kind: "tracking", rows: [open], impact: {} }), [
      "… planned",
      "Nothing reconciled yet: changes are recorded here as the work lands.",
    ]);
    assert.deepEqual(state({ ...tracking, impact: {} }), [
      "◐ partly reconciled · 1 of 2 units",
      "So far, with 1 of 2 units landed; the rest is reconciled as the others land.",
    ]);
    assert.deepEqual(state({ kind: "tracking", rows: [landed], impact: {} }), [
      "◐ partly reconciled · 1 of 1 unit",
      "So far, with 1 of 1 unit landed; the rest is reconciled as the others land.",
    ]);
    const planned = tabOf({ impact: {} });
    assert.equal(at("final/changes/state/pill", planned).state, "planned");
    // An issue's board, planned and with no change, has the state's line alone.
    assert.deepEqual(keys(at("final/changes", planned)), ["final/changes/lede", "final/changes/state"]);
    const panel = at("final/changes", planned);
    assert.deepEqual(
      [panel.kind, "text" in panel ? panel.text : ""],
      ["Panel", "Consequences: changes from the plan · 0"],
    );
    assert.equal(
      wordsOf(at("final/changes/lede", planned)),
      "How the consequences differed from the plan; Consequences shows them as they now stand.",
    );
    assert.equal(has({}, "final/changes"), false);
    assert.deepEqual(lines(at("final/legend/reconciliation", planned)), [
      "… planned, impact planned: the plan's, nothing reconciled yet",
    ]);
  });

  it("says none so far only from what units recorded", () => {
    const recorded = unitRow("a", { n: 1 }, "landed", { name: "First" });
    const missing = unitRow("b", { n: 2 }, "landed", { name: "Second" });
    const open = unitRow("c", { n: 3 });
    const none = { none: true, unit: "a" };
    /** @param {readonly object[]} rows @param {object} impact */
    const own = (rows, impact) => {
      const tab = tabOf({ kind: "tracking", rows, impact });
      return elementsOf(tab).some(({ key }) => key === "final/changes/own")
        ? held(at("final/changes/own", tab))
            .slice(1)
            .map((one) => `${one.key}: ${wordsOf(one)}`)
        : [];
    };
    // A unit recorded that nothing changed, and no landed unit is missing.
    assert.deepEqual(own([recorded, open], { changes: [none] }), [
      "final/changes/own/none-so-far: None so far: 1. First recorded no change to the initiative's impact.",
    ]);
    // A landed unit with no record beside it: the absence of a record is never read as no change.
    assert.deepEqual(own([recorded, missing, open], { changes: [none] }), [
      "final/changes/own/no-change: No change: 1. First recorded no change to the initiative's impact.",
      "final/changes/own/missing: Not recorded yet: 2. Second has landed, " +
        "and its effect on the initiative's impact is not recorded.",
    ]);
    // No record at all.
    assert.deepEqual(own([recorded, open], {}), [
      "final/changes/own/missing: Not recorded yet: 1. First has landed, " +
        "and its effect on the initiative's impact is not recorded.",
    ]);
    assert.deepEqual(own([open], {}), []);
    // Reconciled, and no change drawn: said of the impact, with its source.
    assert.deepEqual(own([recorded], { basis: "as-built", changes: [none], source: "final-implementation.md" }), [
      "final/changes/own/none: None: the impact as built is the impact the plan recorded. " +
        "Source final-implementation.md",
      "final/changes/own/no-change: No change: 1. First recorded no change to the initiative's impact.",
    ]);
    const tab = tabOf({ kind: "tracking", rows: [recorded, open], impact: { changes: [none] } });
    assert.equal(wordsOf(at("final/changes/own/label", tab)), "The initiative");
    const unit = at("final/changes/own/none-so-far/unit/a", tab);
    assert.deepEqual([unit.subject, unit.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    assert.deepEqual(keys(at("final/changes/own/none-so-far", tab)), [
      "final/changes/own/none-so-far/before",
      "final/changes/own/none-so-far/unit/a",
      "final/changes/own/none-so-far/after",
    ]);
  });

  it("names the units that recorded no change, and those with no record", () => {
    const rows = [
      unitRow("a", { n: 1 }, "landed", { name: "First" }),
      unitRow("b", { n: 2 }, "landed"),
      unitRow("c", { n: 3 }, "landed", { name: "Third" }),
      unitRow("d", { issue: 9 }, "landed", { name: "Fourth" }),
    ];
    /** @param {object} impact @param {string} key */
    const said = (impact, key) => wordsOf(at(key, tabOf({ kind: "tracking", rows, impact })));
    const none = (/** @type {string} */ unit) => ({ none: true, unit });
    const landed = "landed, and its effect on the initiative's impact is not recorded.";
    assert.equal(
      said({ changes: [none("a"), none("b"), none("c")] }, "final/changes/own/missing"),
      `Not recorded yet: Fourth has ${landed}`,
    );
    assert.equal(
      said({ changes: [none("a"), none("b")] }, "final/changes/own/missing"),
      "Not recorded yet: 3. Third Fourth have landed, and their effect on the initiative's impact is not recorded.",
    );
    assert.equal(
      said({ changes: [none("a"), none("b")] }, "final/changes/own/no-change"),
      "No change: 1. First 2. b recorded no change to the initiative's impact.",
    );
    assert.equal(
      said({ changes: [none("c")] }, "final/changes/own/no-change"),
      "No change: 3. Third recorded no change to the initiative's impact.",
    );
    const tab = tabOf({ kind: "tracking", rows, impact: { changes: [none("a")] } });
    const missing = at("final/changes/own/missing", tab);
    assert.equal(missing.state, "planned");
    assert.deepEqual(keys(missing), [
      "final/changes/own/missing/before",
      "final/changes/own/missing/unit/b",
      "final/changes/own/missing/unit/c",
      "final/changes/own/missing/unit/d",
      "final/changes/own/missing/after",
    ]);
    assert.deepEqual(lines(at("final/legend/reconciliation", tab)), [
      "◐ partly reconciled, impact partly reconciled: changes recorded as the work lands",
      "a landed unit whose effect on the impact is not recorded yet",
    ]);
    // The units reconciled with no change of their own, and those whose own consequences changed.
    const units = [
      { unit: "a", basis: "as-built" },
      { unit: "b", basis: "as-built", changes: [{ none: true }] },
      { unit: "c", basis: "as-built", changes: [{ what: "It grew.", why: "asked", when: "at its landing" }] },
      { unit: "d", changes: [{ none: true }] },
    ];
    const ofUnits = tabOf({ kind: "tracking", rows, impact: { units } });
    assert.deepEqual(lines(at("final/changes/units", ofUnits)), [
      "Units",
      "3. Third It grew. asked at its landing",
      "Reconciled with no change from the planned impact: 1. First 2. b",
    ]);
    const card = at("final/changes/units/unit/c", ofUnits);
    assert.deepEqual(
      [card.kind, "text" in card ? card.text : "", card.subject, keys(card)],
      ["Card", "3. Third", "row:c", ["final/changes/units/unit/c/changes/1"]],
    );
    assert.deepEqual(keys(at("final/changes/units/none", ofUnits)), [
      "final/changes/units/none/words",
      "final/changes/units/none/unit/a",
      "final/changes/units/none/unit/b",
    ]);
    const panel = at("final/changes", ofUnits);
    assert.equal("text" in panel ? panel.text : "", "Consequences: changes from the plan · 1");
    // With no unit reconciled without a change, no line says so; with one, the line names it.
    const partsOf = (/** @type {object | undefined} */ one) =>
      keys(at("final/changes/units", tabOf({ kind: "tracking", rows, impact: { units: [one] } })));
    assert.deepEqual(partsOf(units[2]), ["final/changes/units/label", "final/changes/units/unit/c"]);
    assert.deepEqual(partsOf(units[0]), ["final/changes/units/label", "final/changes/units/none"]);
  });

  it("draws a change with what, why, when, its reference and the entry it names", () => {
    const systems = [{ slug: "core", name: "Core", slot: 3 }];
    const downstream = [{ who: "Readers" }, { who: "The `pages`", system: "core" }];
    /** @param {readonly object[]} changes @param {object} [fields] */
    const tabWith = (changes, fields = {}) => tabOf({ systems, impact: { downstream, changes }, ...fields });
    /** @param {object} change */
    const card = (change) => {
      const drawn = at("final/changes/own/1", tabWith([change]));
      return ["text" in drawn ? drawn.text : "", ...lines(drawn)];
    };
    // Each alone.
    assert.deepEqual(card({ what: "The `form` grew" }), ["The form grew"]);
    assert.deepEqual(card({ why: "It was asked." }), ["Change 1", "It was asked."]);
    assert.deepEqual(card({ when: "in review" }), ["Change 1", "in review"]);
    assert.deepEqual(card({ ref: "abcdef1" }), ["Change 1", "abcdef1"]);
    // The entry it names, counted from 0 in the data, by its section's title and its name.
    assert.deepEqual(card({ what: "w", entry: "downstream.1" }), ["w", "Consequences: Downstream effects · The pages"]);
    assert.deepEqual(card({ what: "w", entry: "downstream.7" }), ["w"]);
    // It chooses that entry, by its number from 1.
    const named = at("final/changes/own/1/facts/entry", tabWith([{ what: "w", entry: "downstream.1" }]));
    assert.deepEqual(
      [named.kind, named.subject, named.action],
      ["Text", "consequence:downstream/2", { kind: "select", keys: ["consequence:downstream/2"] }],
    );
    const all = tabWith([
      { none: true, unit: "x" },
      { why: "y", when: "later", ref: "abcdef1", entry: "downstream.1" },
      {},
      { what: "Of a system", system: "core" },
    ]);
    // After a recorded "no change", a change with no what: by its place in the data's list, the others counted too.
    assert.deepEqual(keys(at("final/changes/own", all)), ["final/changes/own/2", "final/changes/own/4"]);
    const second = at("final/changes/own/2", all);
    assert.deepEqual([second.kind, "text" in second ? second.text : "", second.tone], ["Card", "Change 2", "system-3"]);
    assert.deepEqual(keys(second), ["final/changes/own/2/why", "final/changes/own/2/facts"]);
    assert.deepEqual(keys(at("final/changes/own/2/facts", all)), [
      "final/changes/own/2/facts/when",
      "final/changes/own/2/facts/ref",
      "final/changes/own/2/facts/entry",
    ]);
    assert.equal(at("final/changes/own/4", all).tone, "system-3");
    const panel = at("final/changes", all);
    assert.equal("text" in panel ? panel.text : "", "Consequences: changes from the plan · 2");
    // A change of no single system: its Card has no colour, and the Legend says so.
    const apart = tabWith([{ what: "w" }]);
    assert.equal(at("final/changes/own/1", apart).tone, undefined);
    assert.deepEqual(lines(at("final/legend/systems", apart)), [
      "no system colour",
      "an impact change of no single system: the impact as a whole, or a party outside this repository's systems",
    ]);
    assert.deepEqual(lines(at("final/legend/systems", all)), ["Core"]);
    // On a tracking issue's board a change names its unit, which chooses it.
    const rows = [unitRow("u", { n: 4 }, "landed", { name: "A unit" })];
    const tracking = tabWith([{ what: "w", unit: "u", when: "at its landing" }], { kind: "tracking", rows });
    assert.deepEqual(lines(at("final/changes/own/1/facts", tracking)), ["4. A unit", "at its landing"]);
    const unit = at("final/changes/own/1/facts/unit", tracking);
    assert.deepEqual([unit.subject, unit.action], ["row:u", { kind: "select", keys: ["row:u"] }]);
  });

  it("gives an entry for each state with a Pill", () => {
    const rows = [
      {
        id: "a",
        name: "The `reader`",
        verdict: { list: "numbered" },
        asBuilt: {
          statements: [
            { text: "one", state: "as-planned" },
            { text: "two", state: "amended", ref: "plan.md#3-reading" },
            { text: "three" },
          ],
        },
      },
      stating("b", ["as-planned"]),
      stating("c", ["as-planned", "amended"]),
    ];
    const board = boardOf({ rows });
    const entries = statementEntries(board);
    assert.deepEqual(
      entries.map(({ subject, text }) => [subject, text]),
      [
        ["statements:as-planned", "3 statements as planned"],
        ["statements:amended", "2 statements amended"],
      ],
    );
    const [planned, amended] = entries.map(({ children = [] }) => children);
    assert.deepEqual((planned ?? []).map(wordsOf), [
      "✓ as planned built as the verdict says",
      "3 of the 5 statements the As built Cells record, in 3 Rows.",
      "The reader 1. one",
      "b b 1",
      "c c 1",
    ]);
    assert.deepEqual((amended ?? []).map(wordsOf), [
      "+ amended built as decided, plus changes added in implementation or review",
      "2 of the 5 statements the As built Cells record, in 2 Rows.",
      "The reader 2. two §3?",
      "c c 2",
    ]);
    // A statement keeps its place among all of its Row: the amended one is its Row's second.
    const key = "about/statements/amended";
    assert.deepEqual(
      (amended ?? []).map((one) => one.key),
      [`${key}/state`, `${key}/count`, `${key}/row/a`, `${key}/row/c`],
    );
    assert.deepEqual(
      elementsOf(at(`${key}/row/a`, ...(amended ?? [])))
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice(key.length)}`),
      [
        "Text /row/a/name",
        "Group /row/a/2",
        "Text /row/a/2/number",
        "Group /row/a/2/text",
        "Text /row/a/2/text/1",
        "Chip /row/a/2/section",
      ],
    );
    const name = at(`${key}/row/a/name`, ...(amended ?? []));
    assert.deepEqual([name.subject, name.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
    assert.deepEqual(keys(at(`${key}/state`, ...(amended ?? []))), [`${key}/state/pill`, `${key}/state/meaning`]);
    // One statement, in one Row.
    const [one] = statementEntries(boardOf({ rows: [stating("a", ["deviated"])] }));
    assert.equal(one?.text, "1 statement deviated");
    assert.equal(
      wordsOf(at("about/statements/deviated/count", ...(one?.children ?? []))),
      "1 of the 1 statement the As built Cells record, in 1 Row.",
    );
    assert.deepEqual(statementEntries(boardOf({ rows: [{ id: "a" }] })), []);
  });
});
