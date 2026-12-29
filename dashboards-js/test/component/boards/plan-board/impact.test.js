// Holds src/boards/plan-board/impact.js: how compatible each entry of the consequences is, the words of a release,
// whether no version moves, how far the consequences are reconciled, the entry a change names, the consequences of a
// unit, and the name of every entry.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  SECTIONS,
  compatFloor,
  compatOf,
  entryNamed,
  releaseWords,
  systemOfEntry,
} from "../../../../src/boards/plan-board/impact.js";
import { boardOf } from "./models.js";

/** @typedef {import("../../../../src/boards/plan-board/types.js").Weighed} Weighed */

/**
 * What the consequences of a board come to.
 * @param {object} impact
 * @param {object} [fields]  the board's other fields
 * @returns {Weighed}
 */
function weighedOf(impact, fields = {}) {
  const { weighed } = boardOf({ impact, ...fields });
  assert.ok(weighed !== undefined);
  return weighed;
}

/** @param {object} impact @returns {readonly string[]}  each entry as <section> <n>: <its compatibility> */
const compats = (impact) =>
  Object.values(weighedOf(impact).sections).flatMap((entries) =>
    entries.map(({ section, n, compat }) => `${section} ${n}: ${compat}`),
  );

/** @param {object} unit @param {string} [state] */
const unitRow = (unit, state) => ({ unit, ...(state === undefined ? {} : { asBuilt: { state } }) });

describe("src/boards/plan-board/impact.js", () => {
  it("raises an entry's compatibility and never lowers it", () => {
    // Absent: each section's floors.
    const floors = {
      downstream: [{ effect: "breaking" }, { effect: "behaviour" }, { effect: "additive" }, { effect: "none" }, {}],
      adaptation: [{ need: "required" }, { need: "optional" }, { need: "none" }, {}],
      api: [{ change: "removed" }, { change: "deprecated" }, { change: "changed" }, { change: "added" }, {}],
      conversion: [{ what: "w" }],
    };
    assert.deepEqual(compats(floors), [
      "downstream 1: breaking",
      "downstream 2: notable",
      "downstream 3: compatible",
      "downstream 4: compatible",
      "downstream 5: compatible",
      "adaptation 1: notable",
      "adaptation 2: compatible",
      "adaptation 3: compatible",
      "adaptation 4: compatible",
      "api 1: breaking",
      "api 2: notable",
      "api 3: notable",
      "api 4: compatible",
      "api 5: compatible",
      "conversion 1: compatible",
    ]);
    // Above: what the data says raises it.
    const above = {
      downstream: [
        { effect: "behaviour", compat: "breaking" },
        { effect: "additive", compat: "notable" },
        { compat: "breaking" },
      ],
      adaptation: [
        { need: "required", compat: "breaking" },
        { need: "optional", compat: "notable" },
      ],
      api: [
        { change: "changed", compat: "breaking" },
        { change: "added", compat: "notable" },
      ],
      conversion: [{ compat: "notable" }, { compat: "breaking" }],
    };
    assert.deepEqual(compats(above), [
      "downstream 1: breaking",
      "downstream 2: notable",
      "downstream 3: breaking",
      "adaptation 1: breaking",
      "adaptation 2: notable",
      "api 1: breaking",
      "api 2: notable",
      "conversion 1: notable",
      "conversion 2: breaking",
    ]);
    // Below, and a word no table knows: it stays what it is.
    const below = {
      downstream: [
        { effect: "breaking", compat: "compatible" },
        { effect: "breaking", compat: "notable" },
        { effect: "behaviour", compat: "compatible" },
        { effect: "behaviour", compat: "odd" },
        { effect: "odd", compat: "odd" },
      ],
      adaptation: [
        { need: "required", compat: "compatible" },
        { need: "breaking", compat: "odd" },
      ],
      api: [
        { change: "removed", compat: "notable" },
        { change: "deprecated", compat: "compatible" },
        { change: "unreleased", compat: "odd" },
      ],
      conversion: [{ compat: "compatible" }, { compat: "odd" }],
    };
    assert.deepEqual(compats(below), [
      "downstream 1: breaking",
      "downstream 2: breaking",
      "downstream 3: notable",
      "downstream 4: notable",
      "downstream 5: compatible",
      "adaptation 1: notable",
      "adaptation 2: compatible",
      "api 1: breaking",
      "api 2: notable",
      "api 3: compatible",
      "conversion 1: compatible",
      "conversion 2: compatible",
    ]);
    // A unit takes what the data says alone.
    assert.deepEqual(
      [undefined, "odd", "compatible", "notable", "breaking"].map((compat) => compatOf("compatible", compat)),
      ["compatible", "compatible", "compatible", "notable", "breaking"],
    );
    assert.equal(compatOf("breaking", "notable"), "breaking");
    assert.equal(
      compatFloor("conversion", { change: "removed", effect: "breaking", need: "required" }, undefined),
      "compatible",
    );
  });

  it("takes a removal as compatible only where no released version had it", () => {
    /** @param {object | undefined} release */
    const removal = (release) => weighedOf({ release, api: [{ change: "removed" }] }).sections.api[0]?.compat;
    for (const bump of ["feat", "none", "odd", undefined]) {
      assert.equal(removal({ bump, unreleased: true }), "compatible", `${bump}, unreleased`);
      assert.equal(removal({ bump, first: "0.1.0" }), "compatible", `${bump}, first`);
      assert.equal(removal({ bump, nothingPublished: true }), "breaking", `${bump}, nothing published`);
      assert.equal(removal({ bump, rides: "2.0" }), "breaking", `${bump}, rides`);
      assert.equal(removal({ bump, version: "2.0.0" }), "breaking", `${bump}, none`);
      assert.equal(removal({ bump, unreleased: false }), "breaking", `${bump}, released`);
    }
    assert.equal(removal(undefined), "breaking");
    // What the data says still raises it, and no other change is read so.
    const said = weighedOf({
      release: { unreleased: true },
      api: [{ change: "removed", compat: "breaking" }, { change: "deprecated" }],
      downstream: [{ effect: "breaking" }],
    });
    assert.deepEqual(
      [said.sections.api[0]?.compat, said.sections.api[1]?.compat, said.sections.downstream[0]?.compat],
      ["breaking", "notable", "breaking"],
    );
  });

  it("words a release, one mark standing in place of another", () => {
    /** @param {object} release @returns {readonly (string | undefined)[]}  in full, then short */
    const words = (release) => {
      const read = weighedOf({ release }).release;
      return [releaseWords(read, false), releaseWords(read, true)];
    };
    const fresh = "new, unreleased: its first release is its own";
    /** @type {readonly (readonly [object, string, string?])[]} */
    const lines = [
      [{ bump: "none" }, "no version moves"],
      [{ bump: "fix" }, "fix · a bugfix release"],
      [{ bump: "feat" }, "feat · a feature release"],
      [{ bump: "major" }, "major · a breaking release"],
      [{ bump: "fix", version: "1.0.1" }, "fix · a bugfix release · 1.0.1"],
      [
        { bump: "feat", unreleased: true },
        `feat · a feature release · ${fresh}`,
        "feat · a feature release · new, unreleased",
      ],
      [{ bump: "none", nothingPublished: true }, "no version moves · nothing published"],
      [{ bump: "feat", rides: "2.0" }, "feat · a feature release · rides 2.0, unreleased"],
      [{ bump: "feat", first: "0.1.0" }, "feat · a feature release · first release, 0.1.0"],
      [{ bump: "none", first: "0.1.0" }, "first release, 0.1.0"],
      // Each pair of marks.
      [
        { bump: "feat", unreleased: true, version: "1.1.0" },
        `feat · a feature release · ${fresh} · 1.1.0`,
        "feat · a feature release · new, unreleased · 1.1.0",
      ],
      [
        { bump: "feat", unreleased: true, nothingPublished: true },
        `feat · a feature release · ${fresh} · nothing published`,
        "feat · a feature release · new, unreleased · nothing published",
      ],
      [
        { bump: "feat", unreleased: true, rides: "2.0" },
        `feat · a feature release · ${fresh} · rides 2.0, unreleased`,
        "feat · a feature release · new, unreleased · rides 2.0, unreleased",
      ],
      [{ bump: "feat", unreleased: true, first: "0.1.0" }, "feat · a feature release · first release, 0.1.0"],
      [
        { bump: "major", nothingPublished: true, version: "2.0.0" },
        "major · a breaking release · nothing published · 2.0.0",
      ],
      [
        { bump: "major", nothingPublished: true, rides: "2.0" },
        "major · a breaking release · nothing published · rides 2.0, unreleased",
      ],
      [{ bump: "major", nothingPublished: true, first: "0.1.0" }, "major · a breaking release · first release, 0.1.0"],
      [{ bump: "feat", rides: "2.0", version: "1.1.0" }, "feat · a feature release · rides 2.0, unreleased"],
      [{ bump: "feat", rides: "2.0", first: "0.1.0" }, "feat · a feature release · first release, 0.1.0"],
      [{ bump: "feat", first: "0.1.0", version: "1.1.0" }, "feat · a feature release · first release, 0.1.0"],
      [
        { bump: "none", first: "0.1.0", version: "1.1.0", unreleased: true, nothingPublished: true, rides: "2.0" },
        "first release, 0.1.0",
      ],
    ];
    for (const [release, full, short = full] of lines) {
      assert.deepEqual(words(release), [full, short], JSON.stringify(release));
    }
    // A release stands only with a bump the board knows.
    assert.deepEqual(words({ bump: "odd", version: "1.0.0" }), [undefined, undefined]);
    assert.deepEqual(words({ version: "1.0.0", first: "0.1.0" }), [undefined, undefined]);
    assert.equal(weighedOf({ release: { bump: "odd" } }).release, undefined);
    assert.equal(weighedOf({}).release, undefined);
    const read = weighedOf({ release: { bump: "fix", version: "1.0.1", note: "n" } }).release;
    assert.deepEqual(read, { bump: "fix", version: "1.0.1", note: "n", unreleased: false, nothingPublished: false });
    assert.ok(Object.isFrozen(read));
  });

  it("says that no version moves only where nobody would see a difference", () => {
    const met = {
      release: { bump: "none", version: "1.0.0", unreleased: true, nothingPublished: true, rides: "2.0" },
      downstream: [{ effect: "none" }, { who: "w" }],
      adaptation: [{ need: "optional" }, { need: "none" }, { need: "odd" }, {}],
      conversion: [{ what: "w", compat: "breaking" }],
    };
    assert.equal(weighedOf(met).movesNothing, true);
    assert.equal(weighedOf({ release: { bump: "none" } }).movesNothing, true);
    /** @type {Readonly<Record<string, object>>} */
    const takenAway = {
      "a bump that moves": { ...met, release: { bump: "fix" } },
      "a bump no table knows": { ...met, release: { bump: "odd" } },
      "no release": { ...met, release: undefined },
      "a first release": { ...met, release: { bump: "none", first: "0.1.0" } },
      "an effect downstream": { ...met, downstream: [{ effect: "none" }, { effect: "additive" }] },
      "an effect no table knows": { ...met, downstream: [{ effect: "odd" }] },
      "an API entry": { ...met, api: [{}] },
      "a required adaptation": { ...met, adaptation: [{ need: "optional" }, { need: "required" }] },
    };
    for (const [what, impact] of Object.entries(takenAway)) {
      assert.equal(weighedOf(impact).movesNothing, false, what);
    }
    assert.equal(weighedOf(met, { kind: "tracking" }).movesNothing, false);
  });

  it("says how far the consequences are reconciled", () => {
    const before = { id: "a", ...unitRow({ n: 1, prior: "landed" }, "landed") };
    const since = { id: "b", ...unitRow({ n: 2 }, "landed") };
    const open = { id: "c", ...unitRow({ n: 3 }) };
    const dropped = { id: "d", ...unitRow({ n: 4 }, "dropped") };
    /** @param {object} impact @param {readonly object[]} rows */
    const reconciled = (impact, rows) => {
      const { state, landed, total, unchanged, missing } = weighedOf(impact, { kind: "tracking", rows }).reconciliation;
      const ids = (/** @type {readonly { readonly id: string }[]} */ held) => held.map(({ id }) => id).join(",");
      return `${state}, ${landed} of ${total}, unchanged: ${ids(unchanged)}, missing: ${ids(missing)}`;
    };
    const all = [before, since, open, dropped, { id: "e" }];
    assert.equal(reconciled({ basis: "as-built" }, all), "as-built, 2 of 3, unchanged: , missing: b");
    assert.equal(reconciled({ basis: "as-built" }, [open]), "as-built, 0 of 1, unchanged: , missing: ");
    assert.equal(reconciled({ changes: [{ what: "w" }] }, [before, open]), "partial, 1 of 2, unchanged: , missing: ");
    assert.equal(
      reconciled(
        {
          changes: [
            { none: true, unit: "c" },
            { none: true, unit: "d" },
          ],
        },
        [before, open, dropped],
      ),
      "partial, 1 of 2, unchanged: c, missing: ",
    );
    assert.equal(reconciled({}, all), "partial, 2 of 3, unchanged: , missing: b");
    assert.equal(
      reconciled(
        {
          changes: [
            { what: "w", unit: "b" },
            { none: true, unit: "a" },
          ],
        },
        all,
      ),
      "partial, 2 of 3, unchanged: a, missing: ",
    );
    assert.equal(reconciled({ basis: "plan" }, [before, open]), "planned, 1 of 2, unchanged: , missing: ");
    assert.equal(reconciled({ changes: [{}] }, [before, open]), "partial, 1 of 2, unchanged: , missing: ");
    assert.equal(reconciled({}, [open, dropped]), "planned, 0 of 1, unchanged: , missing: ");
    assert.equal(reconciled({}, []), "planned, 0 of 0, unchanged: , missing: ");
    // An issue's board counts no unit.
    assert.deepEqual(weighedOf({ changes: [{ what: "w" }] }).reconciliation, {
      state: "partial",
      landed: 0,
      total: 0,
      unchanged: [],
      missing: [],
    });
    assert.equal(weighedOf({}).reconciliation.state, "planned");
    assert.equal(weighedOf({ basis: "as-built" }).reconciliation.state, "as-built");
  });

  it("finds the entry a change names, counted from 0", () => {
    const impact = {
      downstream: [{ who: "D1", system: "s" }],
      api: [{ surface: "A1" }, { surface: "A2", system: "t" }],
      changes: [
        { none: true, unit: "a", what: "no change" },
        {},
        { what: "w", entry: "downstream.0", unit: "a", system: "t" },
        { why: "y", entry: "api.1", unit: "b" },
        { when: "then", entry: "api.9", unit: "nope", system: "odd" },
        { ref: "plan.md", entry: "odd" },
        { entry: "api.0" },
      ],
    };
    const systems = [{ slug: "s" }, { slug: "t" }];
    const rows = [{ id: "a", unit: { n: 1 } }, { id: "b" }];
    const weighed = weighedOf(impact, { kind: "tracking", systems, rows });
    /** @param {string | undefined} address */
    const named = (address) => {
      const entry = entryNamed(address, weighed);
      return entry === undefined ? undefined : `${entry.section} ${entry.n}: ${entry.name}`;
    };
    assert.equal(named("downstream.0"), "downstream 1: D1");
    assert.equal(named("api.0"), "api 1: A1");
    assert.equal(named("api.1"), "api 2: A2");
    assert.equal(named(" api.1\n"), "api 2: A2");
    assert.equal(entryNamed("api.1", weighed), weighed.sections.api[1]);
    for (const address of [
      "api.9",
      "api.2",
      "downstream.1",
      "adaptation.0",
      "odd",
      "odd.0",
      "api",
      "api.-1",
      "API.0",
    ]) {
      assert.equal(named(address), undefined, address);
    }
    assert.equal(named(undefined), undefined);
    // The changes drawn, each with its number in the data's list, its entry, its unit's Row and its system.
    assert.deepEqual(
      weighed.changes.map(({ n, change, entry, row, system }) => [n, change.entry, entry?.name, row?.id, system?.slug]),
      [
        [3, "downstream.0", "D1", "a", "t"],
        [4, "api.1", "A2", undefined, "t"],
        [5, "api.9", undefined, undefined, undefined],
        [6, "odd", undefined, undefined, undefined],
      ],
    );
    assert.equal(
      weighedOf({ ...impact, changes: [{ what: "w", entry: "downstream.0" }] }, { systems }).changes[0]?.system?.slug,
      "s",
    );
    assert.ok(Object.isFrozen(weighed.changes) && weighed.changes.every(Object.isFrozen));
  });

  it("takes the first of two entries of one unit, and none for no Row of a unit", () => {
    const units = [
      { unit: "a", summary: "first" },
      { unit: "b", summary: "of a Row that is no unit" },
      { unit: "a", summary: "second" },
      { unit: "nope", summary: "of no Row" },
      { summary: "of none" },
      { unit: "c", basis: "as-built" },
    ];
    const rows = [{ id: "a", unit: { n: 1 } }, { id: "b" }, { id: "c", unit: { n: 2 } }, { id: "d", unit: { n: 3 } }];
    const weighed = weighedOf({ units }, { kind: "tracking", rows });
    assert.deepEqual(
      [...weighed.units].map(([id, { summary, reconciled }]) => [id, summary, reconciled]),
      [
        ["a", "first", false],
        ["c", undefined, true],
      ],
    );
    assert.equal(weighed.units.get("a"), weighed.impact.units[0]);
    assert.equal(weighedOf({}).units.size, 0);
  });

  it("names every entry", () => {
    const weighed = weighedOf(
      {
        downstream: [{ who: "The `app`", system: "s" }, { who: "``" }, { system: "odd" }, { who: " " }],
        adaptation: [{ who: "A consumer" }, {}],
        api: [{ surface: "f()" }, {}, { surface: "`g()`", system: "s" }],
        conversion: [{ what: "Run it" }, {}],
      },
      { systems: [{ slug: "s", name: "S" }] },
    );
    /** @param {keyof Weighed["sections"]} section */
    const names = (section) => weighed.sections[section].map(({ n, name, system }) => [n, name, system?.name]);
    assert.deepEqual(names("downstream"), [
      [1, "The app", "S"],
      [2, "Entry 2", undefined],
      [3, "Entry 3", undefined],
      [4, "Entry 4", undefined],
    ]);
    assert.deepEqual(names("adaptation"), [
      [1, "A consumer", undefined],
      [2, "Entry 2", undefined],
    ]);
    assert.deepEqual(names("api"), [
      [1, "f()", undefined],
      [2, "Entry 2", undefined],
      [3, "g()", "S"],
    ]);
    assert.deepEqual(names("conversion"), [
      [1, "Step 1", undefined],
      [2, "Step 2", undefined],
    ]);
    assert.equal(weighed.sections.api[0]?.entry, weighed.impact.api[0]);
    assert.ok(
      Object.values(weighed.sections).every((entries) => Object.isFrozen(entries) && entries.every(Object.isFrozen)),
    );
    assert.ok(Object.isFrozen(weighed) && Object.isFrozen(weighed.sections) && Object.isFrozen(weighed.reconciliation));
    const { model } = boardOf({ systems: [{ slug: "s" }] });
    assert.equal(systemOfEntry({ system: "s" }, model)?.slug, "s");
    assert.equal(systemOfEntry({ system: "odd" }, model), undefined);
    assert.equal(systemOfEntry({}, model), undefined);
    assert.equal(boardOf().weighed, undefined);
    // The sections, in the order they are drawn, with their titles and their questions.
    assert.deepEqual(
      Object.entries(SECTIONS).map(([name, { title, question }]) => `${name}: ${title} — ${question}`),
      [
        "downstream: Downstream effects — Who or what downstream is affected: consumers, other systems and " +
          "repositories, published artifacts.",
        "adaptation: Adaptation requirements — What a consumer or another system must change to adopt it.",
        "api: API changes — Public surface added, changed, deprecated or removed, with its stability tier where known.",
        "conversion: Conversion steps — The ordered migration steps a consumer follows.",
      ],
    );
    assert.ok(Object.isFrozen(SECTIONS) && Object.values(SECTIONS).every(Object.isFrozen));
  });
});
