// Holds src/boards/plan-board/decisions-tab.js: the Tabs of the filter with their counts, where an option with no
// known verdict stands, what a Row of an option holds, and what is said where no option is recorded.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { decisionsTab } from "../../../../src/boards/plan-board/decisions-tab.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf } from "./models.js";

/** @param {object} fields */
const tabOf = (fields) => decisionsTab(boardOf(fields));

/** @param {object} fields  @returns {readonly string[]}  each Tab of the filter as its key and its text */
const shown = (fields) =>
  elementsOf(at("decisions/shown", tabOf(fields))).flatMap((element) =>
    element.kind === "Tab" ? [`${element.key}: ${element.text}`] : [],
  );

describe("src/boards/plan-board/decisions-tab.js", () => {
  it("holds all first, then a Tab for each verdict some option has", () => {
    const four = [
      {
        id: "a",
        options: [
          { id: "o1", verdict: "declined" },
          { id: "o2", verdict: "accepted" },
          { id: "o3", verdict: "declined" },
        ],
      },
      {
        id: "b",
        options: [
          { id: "o1", verdict: "deferred" },
          { id: "o2", verdict: "partial" },
          { id: "o3", verdict: "declined" },
        ],
      },
    ];
    assert.deepEqual(shown({ rows: four }), [
      "decisions/shown/all: all 6",
      "decisions/shown/accepted: accepted 1",
      "decisions/shown/partial: partial 1",
      "decisions/shown/deferred: deferred 1",
      "decisions/shown/declined: declined 3",
    ]);
    const tab = tabOf({ rows: four });
    assert.deepEqual([tab.key, tab.text], ["tab/decisions", "Decisions"]);
    assert.deepEqual(keys(tab), [
      "decisions/lede",
      "decisions/shown",
      "decisions/legend/systems",
      "decisions/legend/options",
    ]);
    assert.equal(
      wordsOf(at("decisions/lede", tab)),
      "Declined options stay on record: a later plan argues against them before reopening a question.",
    );
    // In the order of the Rows and of each Row's options, under the Tab's own name.
    assert.deepEqual(keys(at("decisions/shown/all", tab)), [
      "decisions/shown/all/option/a/o1",
      "decisions/shown/all/option/a/o2",
      "decisions/shown/all/option/a/o3",
      "decisions/shown/all/option/b/o1",
      "decisions/shown/all/option/b/o2",
      "decisions/shown/all/option/b/o3",
    ]);
    assert.deepEqual(keys(at("decisions/shown/declined", tab)), [
      "decisions/shown/declined/option/a/o1",
      "decisions/shown/declined/option/a/o3",
      "decisions/shown/declined/option/b/o3",
    ]);
    const two = [
      {
        id: "a",
        options: [
          { id: "o1", verdict: "partial" },
          { id: "o2", verdict: "accepted" },
        ],
      },
    ];
    assert.deepEqual(shown({ rows: two }), [
      "decisions/shown/all: all 2",
      "decisions/shown/accepted: accepted 1",
      "decisions/shown/partial: partial 1",
    ]);
  });

  it("stands an option with no verdict or an unknown one under all alone", () => {
    const rows = [
      {
        id: "a",
        options: [{ id: "o1" }, { id: "o2", verdict: "odd" }, { id: "o3", verdict: "deferred" }],
        asBuilt: { changes: [{ what: "settled", settles: { option: "o3", verdict: "accepted" } }] },
      },
    ];
    assert.deepEqual(shown({ rows }), ["decisions/shown/all: all 3", "decisions/shown/deferred: deferred 1"]);
    const tab = tabOf({ rows });
    // Its Pill reads declined there, as on Design.
    assert.equal(wordsOf(at("decisions/shown/all/option/a/o1/verdict", tab)), "Verdict ✕ declined");
    assert.equal(wordsOf(at("decisions/shown/all/option/a/o2/verdict", tab)), "Verdict ✕ declined");
    // A deferred option that a change settled stands under deferred.
    assert.deepEqual(keys(at("decisions/shown/deferred", tab)), ["decisions/shown/deferred/option/a/o3"]);
    assert.equal(wordsOf(at("decisions/shown/deferred/option/a/o3/verdict", tab)), "Verdict ✓ deferred → accepted");
    assert.deepEqual(lines(at("decisions/legend/options", tab)), [
      "✕ declined, ruled out, with the trade-off",
      "✓ deferred → accepted, left open at plan time, settled in column 4",
    ]);
  });

  it("draws what an option is, why, and where it is from", () => {
    const full = {
      id: "o1",
      name: "Read `twice`",
      signature: "read(twice)",
      summary: "Reads it again.",
      verdict: "accepted",
      why: "It is short.",
      wins: "the file were large",
      source: "plan.md#options",
    };
    const rows = [
      { id: "a", name: "The `reader`", system: "core", options: [full] },
      { id: "b", options: [{ id: "o2" }] },
    ];
    const tab = tabOf({ systems: [{ slug: "core", name: "Core", slot: 3 }], rows });
    const key = "decisions/shown/all/option/a/o1";
    const row = at(key, tab);
    assert.deepEqual(
      [row.kind, row.tone, row.subject, row.action, "text" in row ? row.text : undefined],
      ["Row", "system-3", "option:a/o1", { kind: "select", keys: ["option:a/o1"] }, "Read twice"],
    );
    assert.deepEqual(
      elementsOf(row)
        .slice(1)
        .map((element) => `${element.kind} ${element.key.slice(key.length)}`),
      [
        "Cell /row",
        "Text /row/name",
        "Cell /option",
        "Group /option/name",
        "Text /option/name/1",
        "CodeLabel /option/name/2",
        "CodeLabel /option/signature",
        "Group /option/summary",
        "Text /option/summary/1",
        "Cell /verdict",
        "Pill /verdict/pill",
        "Cell /why",
        "Group /why/text",
        "Text /why/text/1",
        "Group /why/wins",
        "Text /why/wins/1",
        "Cell /source",
        "CodeLabel /source/ref",
      ],
    );
    assert.deepEqual(lines(row), [
      "Row The reader",
      "Option Read twice read(twice) Reads it again.",
      "Verdict ✓ accepted",
      "Why It is short. Would have won if: the file were large",
      "Source plan.md#options",
    ]);
    // An option with none but its id: its Row's name, and its verdict.
    const bare = at("decisions/shown/all/option/b/o2", tab);
    assert.deepEqual(
      ["tone" in bare ? bare.tone : undefined, "text" in bare ? bare.text : undefined],
      [undefined, "o2"],
    );
    assert.deepEqual(lines(bare), ["Row b", "Verdict ✕ declined"]);
    assert.deepEqual(lines(at("decisions/legend/systems", tab)), ["Core", "no system colour"]);
  });

  it("says so where no option is recorded", () => {
    for (const fields of [{}, { rows: [{ id: "a" }] }]) {
      const tab = tabOf(fields);
      assert.deepEqual(keys(tab), ["decisions/lede", "decisions/none"]);
      assert.equal(wordsOf(at("decisions/none", tab)), "no options recorded yet");
      assert.deepEqual(
        elementsOf(tab)
          .filter(({ kind }) => kind === "Tab")
          .map(({ key }) => key),
        ["tab/decisions"],
      );
    }
  });
});
