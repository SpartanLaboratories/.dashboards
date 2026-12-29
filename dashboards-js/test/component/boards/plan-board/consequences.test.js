// Holds src/boards/plan-board/consequences.js: the four sections with their counts and what an entry says in one line,
// the box of words in its four cases, where a Card names its system, the units of a tracking issue's board, the
// inspector's entry of an entry, and a unit's own consequences in its Row's entry.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  consequenceEntries,
  consequencesTab,
  entryPills,
  releaseBadge,
  unitConsequence,
} from "../../../../src/boards/plan-board/consequences.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @param {object} impact @param {object} [fields] */
const tabOf = (impact, fields = {}) => consequencesTab(boardOf({ impact, ...fields }));

/** @param {import("../../../../src/elements/types.js").BoardElement} element */
const textOf = (element) => ("text" in element ? (element.text ?? "") : "");

const SYSTEMS = [{ slug: "core", name: "Core", slot: 3 }];

describe("src/boards/plan-board/consequences.js", () => {
  it("says each section's count, and None recorded where it is empty", () => {
    const api = [
      {
        surface: "`Reader.read(key)`",
        change: "added",
        tier: "stable-core",
        extendTier: "closed",
        summary: "It reads.",
      },
      { surface: "Old", change: "removed", tier: "odd", link: "plan.md#api" },
    ];
    const tab = tabOf({ api, summary: "Two `surfaces`.", source: "consequences.md", link: "plan.md#impact" });
    assert.deepEqual([tab.kind, tab.key, tab.text], ["Tab", "tab/as-built/consequences", "Consequences"]);
    assert.deepEqual(keys(tab), [
      "consequences/lede",
      "consequences/head",
      "consequences/summary",
      "consequences/downstream",
      "consequences/adaptation",
      "consequences/api",
      "consequences/conversion",
      "consequences/legend/compatibilities",
      "consequences/legend/systems",
      "consequences/legend/changes",
      "consequences/legend/tiers",
    ]);
    assert.equal(
      wordsOf(at("consequences/lede", tab)),
      "The change's impact as best known now. How it differed from the plan is under Final state.",
    );
    assert.deepEqual(lines(at("consequences/head", tab)), ["source consequences.md", "detail plan.md#impact"]);
    assert.deepEqual(keys(at("consequences/head", tab)), ["consequences/head/source", "consequences/head/link"]);
    assert.equal(wordsOf(at("consequences/summary", tab)), "Two surfaces .");
    // Each section a Panel with its title, its count and its question; an empty one says so, and is never left out.
    assert.deepEqual(
      ["downstream", "adaptation", "api", "conversion"].map((section) => {
        const panel = at(`consequences/${section}`, tab);
        return [panel.kind, textOf(panel), ...lines(panel)];
      }),
      [
        [
          "Panel",
          "Downstream effects · 0",
          "Who or what downstream is affected: consumers, other systems and repositories, published artifacts.",
          "None recorded.",
        ],
        [
          "Panel",
          "Adaptation requirements · 0",
          "What a consumer or another system must change to adopt it.",
          "None recorded.",
        ],
        [
          "Panel",
          "API changes · 2",
          "Public surface added, changed, deprecated or removed, with its stability tier where known.",
          "Reader.read(key) + added call · Stable Core implement · closed It reads.",
          "Old ✕ removed call · not stated ? implement · not stated ? outside the repository's systems " +
            "detail plan.md#api",
        ],
        ["Panel", "Conversion steps · 0", "The ordered migration steps a consumer follows.", "None recorded."],
      ],
    );
    assert.deepEqual(keys(at("consequences/adaptation", tab)), [
      "consequences/adaptation/question",
      "consequences/adaptation/none",
    ]);
    const card = at("consequences/api/2", tab);
    assert.deepEqual(
      [card.kind, card.tone, card.subject, card.action, textOf(card)],
      ["Card", "critical", "consequence:api/2", { kind: "select", keys: ["consequence:api/2"] }, "Old"],
    );
    assert.deepEqual(
      elementsOf(card)
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice("consequences/api/2".length)}`),
      [
        "Group /line",
        "Pill /line/change",
        "Badge /line/call",
        "Badge /line/implement",
        "Tag /line/system",
        "Group /link",
        "Label /link/label",
        "CodeLabel /link/ref",
      ],
    );
    assert.deepEqual(keys(at("consequences/api/1", tab)), ["consequences/api/1/line", "consequences/api/1/text"]);
    assert.deepEqual(lines(at("consequences/legend/changes", tab)), ["+ added, API change", "✕ removed, API change"]);
    assert.deepEqual(lines(at("consequences/legend/tiers", tab)), [
      "call · … and implement · …, its stability tiers, to call it and to implement or subclass it, as its API " +
        "entry records them; closed: nothing can implement it; not stated ?: none recorded",
    ]);
    assert.deepEqual(lines(at("consequences/legend/compatibilities", tab)), [
      "breaking: a consumer breaks unless it adapts",
      "a system's colour: nothing breaks, nothing to note; a red or yellow card names its system as a Tag",
    ]);
  });

  it("gives the box of words in its four cases", () => {
    /** @param {object} fields  the whole board's */
    const box = (fields) => {
      const tab = consequencesTab(boardOf(fields));
      const none = elementsOf(tab).find(({ key }) => key === "consequences/none");
      return none === undefined ? undefined : [textOf(none), ...lines(none)];
    };
    const filled =
      "This Tab is filled from consequences.md, and plan.md where it states API or migration facts, when the plan " +
      "is accepted, and reconciled from final-implementation.md at the landing.";
    // Nothing recorded, with the run at a step and at none.
    assert.deepEqual(box({ wip: { step: "plan" } }), [
      "No downstream impact recorded yet.",
      "Source: nothing written so far (the run is at Plan).",
      filled,
    ]);
    assert.deepEqual(box({}), ["No downstream impact recorded yet.", "Source: nothing written so far.", filled]);
    assert.deepEqual(keys(consequencesTab(boardOf({}))), ["consequences/lede", "consequences/none"]);
    // The data says there is none.
    assert.deepEqual(box({ impact: { none: "Nothing `outside` sees it.", downstream: [{ who: "a" }] } }), [
      "No downstream impact recorded.",
      "Nothing outside sees it.",
      "Source: not stated",
    ]);
    // No version moves, because nobody downstream would see a difference.
    const moves =
      "No downstream effect, so no version moves: a version moves only when a consumer of a published artifact " +
      "would see a difference.";
    const still = { release: { bump: "none" }, downstream: [{ who: "a", effect: "none" }], source: "consequences.md" };
    assert.deepEqual(box({ impact: still }), ["No downstream impact recorded.", moves, "Source: consequences.md"]);
    assert.deepEqual(keys(at("consequences/none", tabOf(still))), [
      "consequences/none/version",
      "consequences/none/source",
    ]);
    assert.deepEqual(keys(at("consequences/none/source", tabOf(still))), [
      "consequences/none/source/label",
      "consequences/none/source/ref",
    ]);
    // The four lists are empty.
    assert.deepEqual(box({ impact: {} }), ["No downstream impact recorded.", "Source: not stated"]);
    assert.deepEqual(keys(tabOf({})).slice(0, 6), [
      "consequences/lede",
      "consequences/none",
      "consequences/downstream",
      "consequences/adaptation",
      "consequences/api",
      "consequences/conversion",
    ]);
    // An entry, and a version that may move: no box.
    assert.equal(box({ impact: { downstream: [{ who: "a" }] } }), undefined);
    assert.equal(
      box({ impact: { release: { bump: "none" }, downstream: [{ who: "a", effect: "additive" }] } }),
      undefined,
    );
  });

  it("names the system of a red or yellow Card, and none for a step", () => {
    const impact = {
      release: { bump: "major", version: "2.0.0", unreleased: true, note: "With the `reader`." },
      downstream: [
        { who: "Of the system", kind: "system", system: "core", effect: "breaking" },
        { who: "Of none", kind: "consumer", effect: "behaviour" },
        { who: "Compatible", system: "core", effect: "additive" },
        { who: "Raised", system: "gone", effect: "additive", compat: "notable" },
        { who: "Of one with no name", system: "bare", effect: "breaking" },
      ],
      adaptation: [
        { who: "Must", need: "required", system: "core" },
        { who: "Breaks", need: "required", compat: "breaking" },
        { who: "May", need: "optional" },
      ],
      conversion: [{ what: "Move the `key`.", compat: "breaking" }, { what: "Read it." }],
    };
    const systems = [...SYSTEMS, { slug: "bare" }];
    const tab = tabOf(impact, { systems });
    /** @param {string} key */
    const line = (key) => [at(key, tab).tone, wordsOf(at(`${key}/line`, tab))];
    assert.deepEqual(line("consequences/downstream/1"), ["critical", "system ! breaking Core"]);
    assert.deepEqual(line("consequences/downstream/2"), [
      "warning",
      "consumer ~ behaviour change outside the repository's systems",
    ]);
    // A compatible Card stands in its system's colour, and names none.
    assert.deepEqual(line("consequences/downstream/3"), ["system-3", "+ additive"]);
    // A raised entry: the Pill of its compatibility, since none of its own has that tone; a slug no system has is none.
    assert.deepEqual(line("consequences/downstream/4"), [
      "warning",
      "⚠ worth noting + additive outside the repository's systems",
    ]);
    assert.deepEqual(keys(at("consequences/downstream/4/line", tab)), [
      "consequences/downstream/4/line/compatibility",
      "consequences/downstream/4/line/effect",
      "consequences/downstream/4/line/system",
    ]);
    assert.deepEqual(keys(at("consequences/downstream/1/line", tab)), [
      "consequences/downstream/1/line/kind",
      "consequences/downstream/1/line/effect",
      "consequences/downstream/1/line/system",
    ]);
    assert.equal(at("consequences/downstream/1/line/system", tab).kind, "Tag");
    // A system with no name goes by its slug, on the Card and in the entry of the inspector.
    assert.deepEqual(line("consequences/downstream/5"), ["critical", "! breaking bare"]);
    const entry = consequenceEntries(boardOf({ impact, systems })).find(
      ({ subject }) => subject === "consequence:downstream/5",
    );
    assert.equal(wordsOf(at("about/consequence/downstream/5/system", ...(entry?.children ?? []))), "system bare");
    assert.deepEqual(line("consequences/adaptation/1"), ["warning", "! required change Core"]);
    assert.deepEqual(line("consequences/adaptation/2"), [
      "critical",
      "! required change outside the repository's systems",
    ]);
    assert.equal(at("consequences/adaptation/2/line/need", tab).tone, "critical");
    assert.deepEqual(line("consequences/adaptation/3"), [undefined, "◇ optional change"]);
    // A step of the conversion has no system and no such Tag, red or not.
    assert.deepEqual(line("consequences/conversion/1"), ["critical", "✕ breaking"]);
    const step = at("consequences/conversion/2", tab);
    assert.deepEqual([step.tone, textOf(step), lines(step)], [undefined, "Step 2", ["Read it."]]);
    assert.equal(wordsOf(at("consequences/conversion/1/text", tab)), "Move the key .");
    // The head: the release's Badge and its note.
    assert.deepEqual(lines(at("consequences/head", tab)), [
      "version · major · a breaking release · new, unreleased: its first release is its own · 2.0.0",
      "With the reader .",
    ]);
    assert.deepEqual(keys(at("consequences/head", tab)), ["consequences/head/release", "consequences/head/note"]);
    assert.deepEqual(lines(at("consequences/legend/release", tab)), [
      "version · …, the release this change takes; new, unreleased: the artifact has no release yet, so no " +
        "existing version moves",
    ]);
    assert.deepEqual(lines(at("consequences/legend/systems", tab)), ["Core", "outside this repository's systems"]);
    assert.deepEqual(lines(at("consequences/legend/compatibilities", tab)), [
      "breaking: a consumer breaks unless it adapts",
      "worth noting: a deprecation or other non-breaking change",
      "✕ breaking, the card's compatibility, where no mark on it says so",
      "⚠ worth noting, the card's compatibility, where no mark on it says so",
      "a system's colour: nothing breaks, nothing to note; a red or yellow card names its system as a Tag",
    ]);
    assert.deepEqual(lines(at("consequences/legend/needs", tab)), [
      "◇ optional change, what a consumer must change",
      "! required change, what a consumer must change: it does not break",
      "! required change, what a consumer must change: not adapting breaks it",
    ]);
    // A unit: by what the data says of it alone, its system its Row's.
    const rows = [
      { id: "a", system: "core", unit: { n: 1, slug: "the-reader", versions: "`reader` 1.3.0" } },
      { id: "b", unit: { n: 2 } },
      { id: "c", system: "core", unit: {} },
    ];
    const units = [
      {
        unit: "a",
        compat: "breaking",
        summary: "It breaks.",
        release: { bump: "feat", unreleased: true },
        link: "u.md",
      },
      { unit: "b", compat: "notable", release: { bump: "odd" } },
      { unit: "c", summary: "It grows." },
    ];
    const tracking = tabOf({ units }, { kind: "tracking", systems: SYSTEMS, rows });
    /** @param {string} id */
    const unit = (id) => {
      const card = at(`consequences/units/unit/${id}`, tracking);
      return [card.tone, textOf(card), ...lines(card)];
    };
    assert.deepEqual(unit("a"), [
      "critical",
      "1. the-reader",
      "✕ breaking version · feat · a feature release · new, unreleased Core",
      "It breaks.",
      "versions reader 1.3.0",
      "detail u.md",
    ]);
    assert.deepEqual(unit("b"), ["warning", "2. b", "⚠ worth noting outside the repository's systems"]);
    assert.deepEqual(unit("c"), ["system-3", "c", "It grows."]);
    assert.deepEqual(keys(at("consequences/units/unit/a", tracking)), [
      "consequences/units/unit/a/line",
      "consequences/units/unit/a/text",
      "consequences/units/unit/a/versions",
      "consequences/units/unit/a/link",
    ]);
    assert.deepEqual(keys(at("consequences/units/unit/a/line", tracking)), [
      "consequences/units/unit/a/line/compatibility",
      "consequences/units/unit/a/line/release",
      "consequences/units/unit/a/line/system",
    ]);
    const chosen = at("consequences/units/unit/a", tracking);
    assert.deepEqual([chosen.subject, chosen.action], ["row:a", { kind: "select", keys: ["row:a"] }]);
  });

  it("counts the units recorded, and says of the others that they are not", () => {
    const rows = [{ id: "a", unit: { n: 1 } }, { id: "b", unit: { n: 2 } }, { id: "c", unit: { n: 3 } }, { id: "d" }];
    // Two of three, beside an entry that names no Row, one that names a Row that is no unit, and a second of one unit.
    const units = [
      { unit: "a", summary: "One." },
      { unit: "gone", summary: "No Row." },
      { unit: "c", summary: "Three." },
      { unit: "d", summary: "No unit." },
      { unit: "a", summary: "Again." },
    ];
    const tab = tabOf({ units }, { kind: "tracking", rows });
    const panel = at("consequences/units", tab);
    assert.deepEqual([panel.kind, textOf(panel)], ["Panel", "Units · 2 of 3 recorded"]);
    assert.deepEqual(lines(panel), [
      "Each unit's own impact in a sentence or two; its board holds the rest.",
      "1. a One.",
      "2. b Not recorded yet: summarised from the unit's own impact once its plan is accepted.",
      "3. c Three.",
    ]);
    assert.deepEqual(keys(panel), [
      "consequences/units/question",
      "consequences/units/unit/a",
      "consequences/units/unit/b",
      "consequences/units/unit/c",
    ]);
    // With no consequences recorded the units stand all the same, none recorded.
    const bare = consequencesTab(boardOf({ kind: "tracking", rows }));
    assert.equal(textOf(at("consequences/units", bare)), "Units · 0 of 3 recorded");
    assert.deepEqual(keys(bare).slice(0, 3), ["consequences/lede", "consequences/none", "consequences/units"]);
    // No unit.
    const none = tabOf({}, { kind: "tracking", rows: [{ id: "d" }] });
    assert.deepEqual(
      [textOf(at("consequences/units", none)), ...lines(at("consequences/units", none))],
      [
        "Units · 0 of 0 recorded",
        "Each unit's own impact in a sentence or two; its board holds the rest.",
        "No units yet: they appear when the architecture is signed off.",
      ],
    );
    assert.equal(at("consequences/units/none", none).kind, "Text");
    // An issue's board has no such Panel.
    assert.equal(
      elementsOf(tabOf({ units })).some(({ key }) => key === "consequences/units"),
      false,
    );
  });

  it("gives an entry of the inspector with the changes that name it", () => {
    const impact = {
      source: "consequences.md",
      downstream: [
        {
          who: "The `readers`",
          kind: "consumer",
          effect: "behaviour",
          system: "core",
          summary: "They see it.",
          link: "plan.md#who",
        },
      ],
      api: [{ surface: "Old", change: "removed" }],
      conversion: [{ what: "Move it.", link: "plan.md#steps" }],
      changes: [
        { what: "It grew.", why: "asked", when: "in review", ref: "abcdef1", entry: "downstream.0" },
        { what: "Another.", entry: "api.0" },
        { why: "Again.", entry: "downstream.0" },
      ],
    };
    const board = boardOf({ impact, systems: SYSTEMS });
    const entries = consequenceEntries(board);
    assert.deepEqual(
      entries.map(({ subject, text }) => [subject, text]),
      [
        ["consequence:downstream/1", "The readers"],
        ["consequence:api/1", "Old"],
        ["consequence:conversion/1", "Step 1"],
      ],
    );
    const [downstream, api, step] = entries.map(({ children = [] }) => children);
    const key = "about/consequence/downstream/1";
    assert.deepEqual((downstream ?? []).map(wordsOf), [
      "Downstream effects",
      "consumer ~ behaviour change Core",
      "They see it.",
      "system Core",
      "source consequences.md",
      "detail plan.md#who",
      "Changed since the plan It grew. asked in review abcdef1 Again.",
    ]);
    assert.deepEqual(
      (downstream ?? []).map((one) => one.key),
      [
        `${key}/section`,
        `${key}/line`,
        `${key}/text`,
        `${key}/system`,
        `${key}/source`,
        `${key}/link`,
        `${key}/changes`,
      ],
    );
    // The two of the three changes that name it, numbered among themselves.
    assert.deepEqual(keys(at(`${key}/changes`, ...(downstream ?? []))), [
      `${key}/changes/label`,
      `${key}/changes/1`,
      `${key}/changes/2`,
    ]);
    const system = at(`${key}/system/name`, ...(downstream ?? []));
    assert.deepEqual([system.kind, system.tone], ["Label", "system-3"]);
    assert.deepEqual((api ?? []).map(wordsOf), [
      "API changes",
      "✕ removed call · not stated ? implement · not stated ? outside the repository's systems",
      "system outside this repository's systems",
      "source consequences.md",
      "Changed since the plan Another.",
    ]);
    // A step has no system.
    assert.deepEqual((step ?? []).map(wordsOf), [
      "Conversion steps",
      "Move it.",
      "source consequences.md",
      "detail plan.md#steps",
    ]);
    assert.deepEqual(consequenceEntries(boardOf({})), []);
    // What an entry says in one line is drawn alike on its Card and in its entry.
    const [weighed] = board.weighed?.sections.downstream ?? [];
    assert.ok(weighed !== undefined);
    assert.deepEqual(
      entryPills("k", weighed, board).map((one) => [one.kind, one.key, wordsOf(one)]),
      [
        ["Tag", "k/kind", "consumer"],
        ["Pill", "k/effect", "~ behaviour change"],
        ["Tag", "k/system", "Core"],
      ],
    );
    // A removal that no released version had breaks nothing, and keeps that look where the data raises it.
    const unreleased = boardOf({
      impact: {
        release: { bump: "odd", first: "1.0.0" },
        api: [
          { surface: "Old", change: "removed" },
          { surface: "Raised", change: "removed", compat: "notable" },
          { surface: "Odd", change: "unreleased" },
        ],
      },
    });
    const [old, raised, odd] = unreleased.weighed?.sections.api ?? [];
    assert.ok(old !== undefined && raised !== undefined && odd !== undefined);
    /** @param {typeof old} one */
    const said = (one) => entryPills("k", one, unreleased).map((part) => `${part.tone ?? "neutral"} ${wordsOf(part)}`);
    assert.deepEqual(said(old), [
      "neutral ✕ removed",
      "neutral call · not stated ?",
      "neutral implement · not stated ?",
    ]);
    assert.deepEqual(said(raised), [
      "warning ⚠ worth noting",
      "neutral ✕ removed",
      "neutral call · not stated ?",
      "neutral implement · not stated ?",
      "neutral outside the repository's systems",
    ]);
    assert.deepEqual(said(odd), ["neutral call · not stated ?", "neutral implement · not stated ?"]);
    // The release's Badge, one form wherever it is drawn.
    const release = /** @type {const} */ ({ bump: "none", unreleased: true, nothingPublished: false });
    assert.deepEqual(releaseBadge("k", release), {
      kind: "Badge",
      key: "k",
      text: "version · no version moves · new, unreleased: its first release is its own",
    });
    assert.equal(releaseBadge("k", release, true)?.text, "version · no version moves · new, unreleased");
    assert.equal(releaseBadge("k", undefined), undefined);
  });

  it("gives a unit's entry its own consequences", () => {
    const rows = [{ id: "a", unit: { n: 1, versions: "`reader` 1.3.0" } }, { id: "b", unit: { n: 2 } }, { id: "c" }];
    const units = [
      {
        unit: "a",
        summary: "It `reads`.",
        release: { bump: "feat", version: "1.3.0", unreleased: true },
        source: "consequences.md",
        link: "plan.md#impact",
      },
    ];
    const board = boardOf({ kind: "tracking", rows, impact: { units } });
    const own = unitConsequence("about/row/a/consequences", rowIn(board, "a"), board);
    assert.deepEqual(
      [own?.kind, own?.key, own?.text, own?.open],
      ["Disclosure", "about/row/a/consequences", "Its consequences", true],
    );
    assert.deepEqual(lines(own), [
      "It reads .",
      "version feat · a feature release · new, unreleased: its first release is its own · 1.3.0",
      "versions in the architecture reader 1.3.0",
      "source consequences.md",
      "detail plan.md#impact",
    ]);
    assert.deepEqual(keys(own), [
      "about/row/a/consequences/text",
      "about/row/a/consequences/version",
      "about/row/a/consequences/versions",
      "about/row/a/consequences/source",
      "about/row/a/consequences/link",
    ]);
    // A unit with no entry.
    assert.deepEqual(lines(unitConsequence("k", rowIn(board, "b"), board)), ["Not recorded yet."]);
    // A Row that is no unit, a board with no consequences, and an issue's board: nothing.
    assert.equal(unitConsequence("k", rowIn(board, "c"), board), undefined);
    const bare = boardOf({ kind: "tracking", rows });
    assert.equal(unitConsequence("k", rowIn(bare, "a"), bare), undefined);
    const issue = boardOf({ rows, impact: { units } });
    assert.equal(unitConsequence("k", rowIn(issue, "a"), issue), undefined);
  });
});
