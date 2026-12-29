// Holds src/boards/plan-board/who.js: the three tracks of the Orbit and where an entry stands on them, its number, the
// list beside the Orbit with what each party must do and the release, what is said where nothing is drawn, and where
// a compatibility's Pill stands.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { whoFeelsIt } from "../../../../src/boards/plan-board/who.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @param {object} impact @param {object} [fields] */
const tabOf = (impact, fields = {}) => whoFeelsIt(boardOf({ impact, ...fields }));

/** @param {import("../../../../src/elements/types.js").TabElement} tab  @returns each track as its key and its Chips */
const tracks = (tab) => keys(at("who/orbit", tab)).map((key) => [key, lines(at(key, tab))]);

describe("src/boards/plan-board/who.js", () => {
  it("holds three tracks on every board, an empty one an empty Group", () => {
    const tab = tabOf(
      { summary: "It reaches one.", downstream: [{ who: "The `readers`", kind: "consumer" }] },
      { issue: 7 },
    );
    assert.deepEqual([tab.kind, tab.key, tab.text], ["Tab", "tab/as-built/who", "Who feels it"]);
    assert.deepEqual(keys(tab), ["who/lede", "who/summary", "who/board", "who/legend/parties", "who/legend/systems"]);
    assert.equal(wordsOf(at("who/lede", tab)), "Each party Orbit is a kind of party further from the change.");
    assert.equal(wordsOf(at("who/summary", tab)), "It reaches one.");
    const board = at("who/board", tab);
    assert.deepEqual(
      [board.kind, "place" in board ? board.place : undefined, keys(board)],
      ["Group", { kind: "grid", columns: 2 }, ["who/reach", "who/list"]],
    );
    assert.deepEqual(keys(at("who/reach", tab)), ["who/orbit", "who/tracks"]);
    assert.equal(
      wordsOf(at("who/tracks", tab)),
      "From the change outwards: systems; published artifacts; repositories, consumers, operators.",
    );
    const orbit = at("who/orbit", tab);
    assert.deepEqual([orbit.kind, "text" in orbit ? orbit.text : ""], ["Orbit", "#7"]);
    // The same three Groups whatever stands on them, the innermost first.
    assert.deepEqual(tracks(tab), [
      ["who/orbit/systems", []],
      ["who/orbit/artifacts", []],
      ["who/orbit/others", ["1"]],
    ]);
    for (const key of ["who/orbit/systems", "who/orbit/artifacts"]) {
      assert.deepEqual([at(key, tab).kind, keys(at(key, tab))], ["Group", []], key);
    }
    assert.deepEqual(lines(at("who/legend/parties", tab)), [
      "the change, at the centre",
      "a party Orbit: one kind of party, further from the change outwards",
    ]);
    assert.equal(at("who/legend/parties/centre/sample", tab).kind, "Box");
    assert.deepEqual(lines(at("who/legend/systems", tab)), ["outside this repository's systems"]);
  });

  it("stands an unknown kind on the outermost track", () => {
    const downstream = [
      { who: "a", kind: "odd" },
      { who: "b" },
      { who: "c", kind: "system" },
      { who: "d", kind: "artifact" },
      { who: "e", kind: "repository" },
      { who: "f", kind: "consumer" },
      { who: "g", kind: "operator" },
    ];
    const tab = tabOf({ downstream });
    assert.deepEqual(tracks(tab), [
      ["who/orbit/systems", ["3"]],
      ["who/orbit/artifacts", ["4"]],
      ["who/orbit/others", ["1", "2", "5", "6", "7"]],
    ]);
    // A kind no table knows has no word of its own; a known one has its Tag.
    assert.deepEqual(keys(at("who/list/1", tab)), []);
    assert.deepEqual(keys(at("who/list/2", tab)), []);
    assert.deepEqual(
      [3, 4, 5, 6, 7].map((n) => wordsOf(at(`who/list/${n}/kind`, tab))),
      ["Kind system", "Kind published artifact", "Kind repository", "Kind consumer", "Kind operator"],
    );
    assert.equal(at("who/list/3/kind/tag", tab).kind, "Tag");
  });

  it("numbers an entry by its place in the data, on every track", () => {
    const systems = [{ slug: "core", name: "Core", slot: 3 }];
    const downstream = [
      { who: "First", kind: "consumer" },
      { who: "Second", kind: "artifact", effect: "behaviour" },
      { who: "The `third`", kind: "system", system: "core", effect: "additive", summary: "It gains a field." },
      { kind: "consumer", effect: "breaking" },
    ];
    const tab = tabOf({ downstream }, { systems });
    assert.deepEqual(tracks(tab), [
      ["who/orbit/systems", ["3"]],
      ["who/orbit/artifacts", ["2"]],
      ["who/orbit/others", ["1", "4"]],
    ]);
    const chip = at("who/orbit/systems/3", tab);
    assert.deepEqual(
      [chip.kind, chip.tone, chip.subject, chip.action],
      ["Chip", "system-3", "consequence:downstream/3", { kind: "select", keys: ["consequence:downstream/3"] }],
    );
    // Its tone: its compatibility's, else its system's, else none.
    assert.deepEqual(
      ["who/orbit/others/1", "who/orbit/artifacts/2", "who/orbit/others/4"].map((key) => at(key, tab).tone),
      [undefined, "warning", "critical"],
    );
    const row = at("who/list/3", tab);
    assert.deepEqual(
      [row.kind, row.tone, row.subject, row.action, "text" in row ? row.text : ""],
      [
        "Row",
        "system-3",
        "consequence:downstream/3",
        { kind: "select", keys: ["consequence:downstream/3"] },
        "3 · The third",
      ],
    );
    assert.deepEqual(lines(row), ["Kind system", "Effect + additive", "What it is It gains a field."]);
    assert.deepEqual(
      elementsOf(row)
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice("who/list/3".length)}`),
      [
        "Cell /kind",
        "Tag /kind/tag",
        "Cell /effect",
        "Pill /effect/pill",
        "Cell /what",
        "Group /what/text",
        "Text /what/text/1",
      ],
    );
    assert.deepEqual(
      keys(at("who/list", tab)).map((key) => {
        const one = at(key, tab);
        return "text" in one ? one.text : "";
      }),
      ["1 · First", "2 · Second", "3 · The third", "4 · Entry 4"],
    );
    assert.deepEqual(lines(at("who/legend/systems", tab)), ["Core", "outside this repository's systems"]);
    assert.deepEqual(lines(at("who/legend/effects", tab)), [
      "+ additive, effect downstream",
      "~ behaviour change, effect downstream",
      "! breaking, effect downstream",
    ]);
  });

  it("says which is missing, the record or an entry", () => {
    // No consequences recorded.
    const none = whoFeelsIt(boardOf({}));
    assert.deepEqual(keys(none), ["who/none"]);
    const box = at("who/none", none);
    assert.deepEqual([box.kind, "text" in box ? box.text : ""], ["Card", "No downstream impact recorded yet."]);
    assert.deepEqual(lines(box), ["Filled from consequences.md when the plan is accepted, as Consequences is."]);
    assert.deepEqual(keys(box), ["who/none/words"]);
    // Recorded, with no downstream entry: the data's words, and its source.
    const stated = tabOf({ none: "Nothing `outside` sees it.", source: "consequences.md", api: [{ surface: "x" }] });
    assert.deepEqual(keys(stated), ["who/none"]);
    const said = at("who/none", stated);
    assert.equal("text" in said ? said.text : "", "No downstream entry recorded.");
    assert.deepEqual(lines(said), ["Nothing outside sees it.", "Source consequences.md"]);
    assert.deepEqual(keys(at("who/none/source", stated)), ["who/none/source/label", "who/none/source/ref"]);
    assert.equal(at("who/none/source/ref", stated).kind, "CodeLabel");
    const bare = tabOf({});
    assert.equal(wordsOf(at("who/none", bare)), "No downstream entry recorded. Source not stated");
    assert.deepEqual(keys(at("who/none", bare)), ["who/none/source"]);
    assert.equal(at("who/none/source/ref", bare).kind, "Text");
  });

  it("draws a compatibility only where the effect does not say it", () => {
    const downstream = [
      { who: "Raised", effect: "behaviour", compat: "breaking" },
      { who: "Breaking", effect: "breaking" },
      { who: "Noted", effect: "none", compat: "notable" },
      { who: "Behaves", effect: "behaviour" },
      { who: "Odd", effect: "odd", compat: "breaking" },
    ];
    const adaptation = [
      { who: "The `caller`", need: "required", summary: "Pass the key." },
      { who: "A reader", need: "required", compat: "breaking", summary: "Read the head." },
      { need: "optional" },
      { who: "None", need: "none" },
      { who: "Odd", need: "breaking" },
    ];
    const release = { bump: "feat", version: "1.3.0", note: "With the `reader`." };
    const tab = tabOf({ downstream, adaptation, release });
    assert.deepEqual(
      [1, 2, 3, 4, 5].map((n) => wordsOf(at(`who/list/${n}/effect`, tab))),
      [
        "Effect ✕ breaking ~ behaviour change",
        "Effect ! breaking",
        "Effect ⚠ worth noting ○ no change",
        "Effect ~ behaviour change",
        "Effect ✕ breaking",
      ],
    );
    assert.deepEqual(keys(at("who/list/1/effect", tab)), ["who/list/1/effect/compatibility", "who/list/1/effect/pill"]);
    assert.deepEqual(keys(at("who/list/2/effect", tab)), ["who/list/2/effect/pill"]);
    assert.deepEqual(keys(at("who/list/5/effect", tab)), ["who/list/5/effect/compatibility"]);
    assert.deepEqual(
      [1, 2, 3, 4, 5].map((n) => at(`who/list/${n}`, tab).tone),
      ["critical", "critical", "warning", "warning", "critical"],
    );
    // What each must do: the need's Pill, red where not adapting breaks, the party and what it does.
    assert.deepEqual(lines(at("who/needs", tab)), [
      "What each must do",
      "! required change The caller. Pass the key.",
      "! required change A reader. Read the head.",
      "◇ optional change Entry 3.",
      "○ nothing to change None.",
      "Odd.",
    ]);
    assert.deepEqual(keys(at("who/needs/1", tab)), ["who/needs/1/need", "who/needs/1/name", "who/needs/1/text"]);
    assert.deepEqual(
      [1, 2].map((n) => at(`who/needs/${n}/need`, tab).tone),
      ["warning", "critical"],
    );
    // The release under the Orbit.
    assert.deepEqual(keys(at("who/reach", tab)), ["who/orbit", "who/tracks", "who/release"]);
    assert.deepEqual(lines(at("who/release", tab)), [
      "version · feat · a feature release · 1.3.0",
      "With the reader .",
    ]);
    assert.deepEqual(
      [at("who/release/badge", tab).kind, keys(at("who/release", tab))],
      ["Badge", ["who/release/badge", "who/release/note"]],
    );
    assert.deepEqual(keys(tab).slice(2), [
      "who/legend/parties",
      "who/legend/compatibilities",
      "who/legend/effects",
      "who/legend/needs",
      "who/legend/release",
    ]);
    assert.deepEqual(lines(at("who/legend/compatibilities", tab)), [
      "breaking: a consumer breaks unless it adapts",
      "worth noting: a deprecation or other non-breaking change",
      "✕ breaking, the entry's compatibility, where its effect does not say so",
      "⚠ worth noting, the entry's compatibility, where its effect does not say so",
    ]);
    assert.deepEqual(keys(at("who/legend/compatibilities", tab)), [
      "who/legend/compatibilities/tone-breaking",
      "who/legend/compatibilities/tone-notable",
      "who/legend/compatibilities/breaking",
      "who/legend/compatibilities/notable",
    ]);
    assert.deepEqual(lines(at("who/legend/needs", tab)), [
      "○ nothing to change, what a consumer must change",
      "◇ optional change, what a consumer must change",
      "! required change, what a consumer must change: it does not break",
      "! required change, what a consumer must change: not adapting breaks it",
    ]);
    assert.deepEqual(lines(at("who/legend/release", tab)), ["version · …, the release this change takes"]);
    // With no adaptation and a release whose bump no table knows: neither stands.
    const plain = tabOf({ downstream: [{ who: "a" }], release: { bump: "odd", note: "n" } });
    assert.deepEqual(keys(at("who/list", plain)), ["who/list/1"]);
    assert.deepEqual(keys(at("who/reach", plain)), ["who/orbit", "who/tracks"]);
  });
});
