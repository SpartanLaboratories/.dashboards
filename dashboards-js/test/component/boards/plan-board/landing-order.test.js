// Holds src/boards/plan-board/landing-order.js: the column each unit stands in, what an Arrow says by its tone, in
// which repository a unit is read to be under way, where a loop of waits ends, and, for a unit's entry, what waits on
// it, how far, and the class each waiting unit stands in.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { landingOrderTab, waitsPart } from "../../../../src/boards/plan-board/landing-order.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} fields  the fields of a tracking issue's board beside its kind */
const tabOf = (fields) => landingOrderTab(boardOf({ kind: "tracking", ...fields }));

/** @param {BoardElement} tab  @returns the units of each column, by the column's key */
const columns = (tab) => keys(at("landing-order/columns", tab)).map((key) => [key, keys(at(key, tab))]);

/** @param {BoardElement} tab @param {string} id  @returns where the Arrows of a unit's Card go, each with its tone */
const arrows = (tab, id) =>
  (at(`landing-order/unit/${id}`, tab).marks ?? []).flatMap((mark) =>
    mark.kind === "Arrow" ? [[mark.to, mark.tone ?? "the Card's"]] : [],
  );

/**
 * What waits on a unit, below the key w.
 * @param {object} fields  the fields of a tracking issue's board beside its kind
 * @param {string} id  the id of the unit's Row
 */
function waitsOf(fields, id) {
  const board = boardOf({ kind: "tracking", ...fields });
  const part = waitsPart("w", rowIn(board, id), board);
  assert.ok(part !== undefined);
  return part;
}

/** @param {BoardElement} part  @returns each Row of the list: its key's end, tone, state, text and Cells */
const listed = (part) =>
  elementsOf(part).flatMap((element) =>
    element.kind === "Row"
      ? [
          [
            element.key.slice("w/list/unit/".length),
            element.tone ?? "",
            element.state ?? "",
            element.text,
            ...lines(element),
          ],
        ]
      : [],
  );

const LANDED = { state: "landed" };

describe("src/boards/plan-board/landing-order.js", () => {
  it("stands a unit after the last of its blockers on this board", () => {
    const tab = tabOf({
      systems: [{ slug: "core", name: "Core", slot: 2 }],
      rows: [
        { id: "a", system: "core", unit: { n: 1, issue: 5, slug: "one" }, asBuilt: LANDED },
        { id: "b", unit: { n: 2, issue: 6, blockedBy: [5] } },
        // Its blockers stand in columns 1 and 2, and one is no unit of the board.
        { id: "c", unit: { n: 3, blockedBy: [5, 6, 40] } },
        { id: "d", unit: { issue: "o/lib#9", blockedBy: [40] } },
        { id: "e" },
      ],
      wip: { step: "implementation", current: ["b.built"], next: "c" },
    });
    assert.deepEqual([tab.kind, tab.key, tab.text], ["Tab", "tab/landing-order", "Landing Order"]);
    assert.deepEqual(keys(tab), [
      "landing-order/lede",
      "landing-order/columns",
      "landing-order/legend/systems",
      "landing-order/legend/states",
      "landing-order/legend/blocks",
      "landing-order/legend/marks",
    ]);
    assert.equal(wordsOf(at("landing-order/lede", tab)), "Columns are the earliest a unit can start.");
    const grid = at("landing-order/columns", tab);
    assert.deepEqual("place" in grid ? grid.place : undefined, { kind: "grid", columns: 3 });
    // A unit with no blocker on the board stands in the first column; a Row that is no unit in none.
    assert.deepEqual(columns(tab), [
      ["landing-order/column/1", ["landing-order/unit/a", "landing-order/unit/d"]],
      ["landing-order/column/2", ["landing-order/unit/b"]],
      ["landing-order/column/3", ["landing-order/unit/c"]],
    ]);
    // A blocker that is no unit of the board has no Arrow.
    assert.deepEqual(
      arrows(tab, "a").map(([to]) => to),
      ["landing-order/unit/b", "landing-order/unit/c"],
    );
    assert.deepEqual(
      arrows(tab, "b").map(([to]) => to),
      ["landing-order/unit/c"],
    );
    assert.deepEqual([arrows(tab, "c"), arrows(tab, "d")], [[], []]);
    /** @param {string} id  @returns what a Card says of itself, and what it holds */
    const card = (id) => {
      const drawn = at(`landing-order/unit/${id}`, tab);
      assert.ok(drawn.kind === "Card");
      const chosen = drawn.action?.kind === "select" ? drawn.action.keys : [];
      return [drawn.text, drawn.tone ?? "", drawn.state ?? "", drawn.subject, chosen, keys(drawn), lines(drawn)];
    };
    const key = "landing-order/unit";
    assert.deepEqual(card("a"), [
      "1 · one",
      "system-2",
      "",
      "o/r#5",
      ["o/r#5"],
      [`${key}/a/issue`, `${key}/a/state`],
      ["#5", "✓ landed"],
    ]);
    assert.deepEqual(card("b").slice(0, 3), ["2 · b", "", ""]);
    assert.deepEqual(card("b").slice(-1), [["#6", "▶ in progress"]]);
    // One not filed yet, and up next: dashed as its state is, with the Tag and the mark.
    assert.deepEqual(card("c"), [
      "3 · c",
      "",
      "planned",
      "row:c",
      ["row:c"],
      [`${key}/c/issue`, `${key}/c/state`, `${key}/c/next`],
      ["not filed yet", "… pending", "UP NEXT"],
    ]);
    const unfiled = at(`${key}/c/issue`, tab);
    assert.equal("role" in unfiled ? unfiled.role : "", "caption");
    assert.equal(at(`${key}/c/next`, tab).kind, "Tag");
    assert.deepEqual(
      (at(`${key}/c`, tab).marks ?? []).map(({ kind }) => kind),
      ["Ring"],
    );
    assert.deepEqual(
      (at(`${key}/b`, tab).marks ?? []).map(({ kind }) => kind),
      ["FullPulse", "Arrow"],
    );
    // One with no number is named by its slug, else its Row's id, alone.
    assert.deepEqual([card("d")[0], card("d")[3], card("d")[6]], ["d", "o/lib#9", ["lib#9", "… pending"]]);
    assert.deepEqual(lines(at("landing-order/legend/systems", tab)), ["Core", "no system colour"]);
    // With no unit the Tab says why, and nothing after it.
    const none = tabOf({ rows: [] });
    assert.deepEqual(keys(none), ["landing-order/lede", "landing-order/none"]);
    assert.equal(
      wordsOf(at("landing-order/none", none)),
      "No units yet: they are written from the architecture at its sign-off.",
    );
  });

  it("tells by an Arrow's tone whether its blocker has landed", () => {
    const systems = [{ slug: "core", name: "Core", slot: 2 }];
    const tab = tabOf({
      systems,
      rows: [
        { id: "a", system: "core", unit: { n: 1, issue: 5 }, asBuilt: LANDED },
        { id: "b", system: "core", unit: { n: 2, issue: 6 } },
        { id: "c", system: "core", unit: { n: 3, issue: 7 }, asBuilt: { state: "dropped" } },
        // It waits on the three, and has not landed.
        { id: "d", unit: { n: 4, issue: 8, blockedBy: [5, 6, 7] } },
        // A landed unit that waits on one that has not landed.
        { id: "e", unit: { n: 5, issue: 9, blockedBy: [6] }, asBuilt: LANDED },
        { id: "f", unit: { n: 6, issue: 10 }, asBuilt: LANDED },
        { id: "g", unit: { n: 7, issue: 11, blockedBy: [10] } },
      ],
      wip: { step: "implementation", current: ["b.built"] },
    });
    assert.deepEqual(arrows(tab, "a"), [["landing-order/unit/d", "neutral"]]);
    assert.deepEqual(arrows(tab, "b"), [
      ["landing-order/unit/d", "warning"],
      ["landing-order/unit/e", "warning"],
    ]);
    assert.deepEqual(arrows(tab, "c"), [["landing-order/unit/d", "warning"]]);
    // An Arrow in its Card's own tone is written with none, and has its entry all the same.
    assert.deepEqual(arrows(tab, "f"), [["landing-order/unit/g", "the Card's"]]);
    const legend = at("landing-order/legend/blocks", tab);
    assert.equal("text" in legend ? legend.text : "", "What blocks what");
    assert.deepEqual(keys(legend), ["landing-order/legend/blocks/landed", "landing-order/legend/blocks/open"]);
    assert.deepEqual(lines(legend), [
      "an Arrow: from a unit to one it blocks; it has landed",
      "an Arrow in this tone: its blocker has not landed",
    ]);
    const sample = at("landing-order/legend/blocks/open/sample", tab);
    assert.deepEqual([sample.kind, sample.tone, "heads" in sample ? sample.heads : ""], ["Line", "warning", "end"]);
    // An Arrow of a unit's blocker is no Arrow to a Verdict being written: Marks has the mark of the work alone.
    assert.deepEqual(keys(at("landing-order/legend/marks", tab)), ["landing-order/legend/marks/active"]);
    // Each entry stands only where such an Arrow is drawn.
    const landed = tabOf({
      rows: [
        { id: "a", unit: { n: 1, issue: 5 }, asBuilt: LANDED },
        { id: "b", unit: { n: 2, issue: 6, blockedBy: [5] } },
      ],
    });
    assert.deepEqual(keys(at("landing-order/legend/blocks", landed)), ["landing-order/legend/blocks/landed"]);
    assert.equal(keys(landed).includes("landing-order/legend/marks"), false);
  });

  it("says in which repository a unit is read to be under way, where no run of its own is embedded", () => {
    const reading = { status: "building" };
    const tab = tabOf({
      rows: [
        { id: "a", unit: { n: 1, issue: 5, reading } },
        { id: "b", unit: { n: 2, issue: "o/lib#7", reading } },
        { id: "c", unit: { n: 3, issue: 6, reading, live: { step: "implementation" } } },
        { id: "d", unit: { n: 4, issue: 8, reading: { status: "landed" } } },
      ],
      wip: { step: "implementation", current: ["c.built"] },
    });
    const key = "landing-order/unit";
    // The board's own repository is named too, where the unit's issue names none.
    assert.equal(wordsOf(at(`${key}/a/reading`, tab)), "in o/r: in progress");
    assert.equal(wordsOf(at(`${key}/b/reading`, tab)), "in o/lib: in progress");
    // Its own run says how it goes, and a unit read as landed is under way no more.
    assert.deepEqual(keys(at(`${key}/c`, tab)), [`${key}/c/issue`, `${key}/c/state`, `${key}/c/run`]);
    assert.deepEqual(keys(at(`${key}/d`, tab)), [`${key}/d/issue`, `${key}/d/state`]);
  });

  it("ends a loop, and closes up a column it leaves empty", () => {
    const loop = [
      { id: "a", unit: { n: 1, issue: 5, blockedBy: [6] } },
      { id: "b", unit: { n: 2, issue: 6, blockedBy: [5] } },
      { id: "c", unit: { n: 3, issue: 7, blockedBy: [5, 6] } },
    ];
    // The walk from the first unit meets it again at the second, which so counts the first as in column 1 and stands
    // in 2; the first then stands in 3 and the third in 4. Column 1 holds no unit and is left out.
    const three = tabOf({ rows: loop });
    assert.deepEqual(columns(three), [
      ["landing-order/column/1", ["landing-order/unit/b"]],
      ["landing-order/column/2", ["landing-order/unit/a"]],
      ["landing-order/column/3", ["landing-order/unit/c"]],
    ]);
    const grid = at("landing-order/columns", three);
    assert.deepEqual("place" in grid ? grid.place : undefined, { kind: "grid", columns: 3 });
    // Beside a unit that waits for nothing the first column holds one, and the loop's stand as far out as they were.
    const four = tabOf({ rows: [...loop, { id: "d", unit: { n: 4, issue: 8 } }] });
    assert.deepEqual(columns(four), [
      ["landing-order/column/1", ["landing-order/unit/d"]],
      ["landing-order/column/2", ["landing-order/unit/b"]],
      ["landing-order/column/3", ["landing-order/unit/a"]],
      ["landing-order/column/4", ["landing-order/unit/c"]],
    ]);
    // A unit that names itself waits on nothing.
    const own = tabOf({ rows: [{ id: "a", unit: { n: 1, issue: 5, blockedBy: [5] } }] });
    assert.deepEqual(columns(own), [["landing-order/column/1", ["landing-order/unit/a"]]]);
    assert.deepEqual(arrows(own, "a"), []);
  });

  it("says what waits on a unit, how far, and that nothing does", () => {
    const chain = {
      rows: [
        { id: "a", unit: { n: 1, issue: 5 } },
        { id: "b", unit: { n: 2, issue: 6, slug: "two", blockedBy: [5] } },
        { id: "c", unit: { n: 3, issue: "o/lib#7", blockedBy: [6] } },
        { id: "d", unit: { n: 4, blockedBy: [{ unit: 3 }] } },
        { id: "e", unit: { blockedBy: [{ unit: 4 }, 6] } },
        { id: "f" },
      ],
    };
    const four = waitsOf(chain, "a");
    assert.deepEqual(
      [four.kind, four.key, "text" in four ? four.text : "", four.kind === "Disclosure" ? four.open : false],
      ["Disclosure", "w", "What waits on it", true],
    );
    assert.deepEqual(keys(four), [
      "w/words",
      "w/orbit",
      "w/list/unit/b",
      "w/list/unit/c",
      "w/list/unit/d",
      "w/list/unit/e",
      "w/legend",
    ]);
    assert.equal(
      wordsOf(at("w/words", four)),
      "4 units wait on it, directly or through others; the longest chain is 4 waits.",
    );
    const orbit = at("w/orbit", four);
    assert.deepEqual([orbit.kind, "text" in orbit ? orbit.text : "", orbit.subject], ["Orbit", "#5", "o/r#5"]);
    // A track for each distance, the nearest first; one not filed yet is u and its number, else its Row's id.
    assert.deepEqual(
      keys(orbit).map((key) => [key, lines(at(key, four))]),
      [
        ["w/orbit/1", ["#6"]],
        ["w/orbit/2", ["lib#7"]],
        ["w/orbit/3", ["u4"]],
        ["w/orbit/4", ["e"]],
      ],
    );
    assert.deepEqual(keys(at("w/orbit/4", four)), ["w/orbit/unit/e"]);
    assert.deepEqual(
      [at("w/orbit/unit/b", four).subject, at("w/orbit/unit/d", four).subject, at("w/orbit/unit/e", four).subject],
      ["o/r#6", "row:d", "row:e"],
    );
    assert.deepEqual(listed(four), [
      ["b", "", "planned", "2 · two · #6", "State not started", "Waits waits on #5 directly"],
      ["c", "", "planned", "3 · c · lib#7", "State not started", "Waits 2 waits from #5 · via #6"],
      ["d", "", "planned", "4 · d · not filed yet", "State not started", "Waits 3 waits from #5 · via lib#7"],
      ["e", "", "planned", "e · not filed yet", "State not started", "Waits 4 waits from #5 · via u4"],
    ]);
    assert.deepEqual(lines(at("w/legend", four)), [
      "at the centre: the unit whose waits are drawn",
      "round it: what waits on it that many waits away, by its longest chain of waits; nearer first",
      "not started",
    ]);
    // One unit, one wait.
    const one = waitsOf(chain, "d");
    assert.equal(
      wordsOf(at("w/words", one)),
      "1 unit waits on it, directly or through others; the longest chain is 1 wait.",
    );
    assert.deepEqual(keys(one), ["w/words", "w/orbit", "w/list/unit/e", "w/legend"]);
    assert.equal(wordsOf(at("w/list/unit/e/waits", one)), "Waits waits on u4 directly");
    // None: the sentence alone, the unit by its number, else by its Row's id.
    const none = waitsOf(chain, "e");
    assert.deepEqual([keys(none), lines(none)], [["w/words"], ["Nothing on this board waits on unit e."]]);
    const numbered = waitsOf({ rows: [{ id: "a", unit: { n: 7 } }] }, "a");
    assert.deepEqual(lines(numbered), ["Nothing on this board waits on unit 7."]);
    // A loop among the units that wait: each of it stands as far out as the loop allowed, and the part says so.
    const loop = waitsOf(
      {
        rows: [
          { id: "a", unit: { n: 1, issue: 5 } },
          { id: "b", unit: { n: 2, issue: 6, blockedBy: [5, 7] } },
          { id: "c", unit: { n: 3, issue: 7, blockedBy: [6] } },
        ],
      },
      "a",
    );
    assert.deepEqual(keys(loop).slice(-2), ["w/loop", "w/legend"]);
    assert.equal(wordsOf(at("w/words", loop)).startsWith("2 units wait on it"), true);
    assert.equal(
      wordsOf(at("w/loop", loop)),
      "The waits recorded form a loop: a unit in it stands as far out as the loop allowed, not by a longest chain.",
    );
    const said = at("w/loop", loop);
    assert.equal("role" in said ? said.role : "", "caption");
    // An issue's board has no such part, and neither has a Row that is no unit.
    const issue = boardOf({ rows: [{ id: "a" }] });
    assert.equal(waitsPart("w", rowIn(issue), issue), undefined);
    const tracking = boardOf({ kind: "tracking", ...chain });
    assert.equal(waitsPart("w", rowIn(tracking, "f"), tracking), undefined);
  });

  it("stands each unit in its class among the waits", () => {
    const live = { step: "halted", resume: "plan" };
    const rows = [
      { id: "a", unit: { n: 1, issue: 5 }, asBuilt: LANDED },
      { id: "b", unit: { n: 2, issue: 6, blockedBy: [5] }, asBuilt: { state: "deviated" } },
      { id: "c", unit: { n: 3, issue: 7, blockedBy: [5] }, asBuilt: { state: "complete" } },
      { id: "d", unit: { n: 4, issue: 8, blockedBy: [5] }, asBuilt: { state: "dropped" } },
      { id: "e", unit: { n: 5, issue: 9, blockedBy: [5] }, asBuilt: { state: "deferred" } },
      { id: "f", unit: { n: 6, issue: 10, blockedBy: [5] }, verdict: { kind: "leave", summary: "Later." } },
      { id: "g", unit: { n: 7, issue: 11, blockedBy: [5] } },
      { id: "h", unit: { n: 8, issue: 12, blockedBy: [5], live } },
      { id: "i", unit: { n: 9, issue: 13, blockedBy: [5] }, asBuilt: { state: "in-progress" } },
      { id: "j", unit: { n: 10, issue: 14, blockedBy: [5] }, asBuilt: { state: "partially-built" } },
      { id: "k", unit: { n: 11, issue: 15, blockedBy: [5] } },
      { id: "l", unit: { n: 12, issue: 16, blockedBy: [5] } },
    ];
    const wip = { step: "implementation", current: ["g.built", "h.built"], next: "k" };
    /** @param {BoardElement} part  @returns the class of each unit, by what its Row looks like and says */
    const classes = (part) => listed(part).map(([id, tone, state, , said]) => [id, tone, state, said].join(" | "));
    const going = waitsOf({ rows, wip }, "a");
    assert.deepEqual(classes(going), [
      "b | good |  | State landed",
      "c | good |  | State complete · not merged",
      "d |  |  | State dropped",
      "e |  |  | State deferred",
      "f |  |  | State left for later",
      "g | accent |  | State at work",
      // Its own run waits.
      "h | accent |  | State at work · waiting on you",
      // Recorded in progress and partially built, with no run that names them: at work.
      "i | accent |  | State at work",
      "j | accent |  | State at work",
      "k | accent | planned | State up next · not started",
      "l |  | planned | State not started",
    ]);
    // A Chip on its track looks as its Row in the list does.
    assert.deepEqual(
      ["b", "d", "i", "k", "l"].map((id) => {
        const chip = at(`w/orbit/unit/${id}`, going);
        return [chip.kind, chip.tone ?? "", chip.state ?? ""].join(" ");
      }),
      ["Chip good ", "Chip  ", "Chip accent ", "Chip accent planned", "Chip  planned"],
    );
    // The Legend holds the classes drawn, in the table's order, each in its own words.
    assert.deepEqual(keys(at("w/legend", going)), [
      "w/legend/centre",
      "w/legend/rings",
      "w/legend/landed",
      "w/legend/complete",
      "w/legend/closed",
      "w/legend/work",
      "w/legend/next",
      "w/legend/pending",
    ]);
    assert.deepEqual(lines(at("w/legend", going)).slice(2), [
      "landed",
      "complete · not merged",
      "not built in this plan: dropped, deferred or left for later",
      "at work",
      "up next · not started",
      "not started",
    ]);
    // While the board's own run waits, every unit at work waits with it.
    const held = waitsOf({ rows, wip: { ...wip, step: "halted", resume: "implementation" } }, "a");
    assert.deepEqual(
      classes(held).filter((said) => said.includes("at work")),
      ["g", "h", "i", "j"].map((id) => `${id} | accent |  | State at work · waiting on you`),
    );
    // On a board that is over no unit is at work or up next: each says the word of its state.
    const over = waitsOf({ rows, wip: { ...wip, step: "cancelled" } }, "a");
    assert.deepEqual(classes(over).slice(5), [
      "g |  | planned | State not started",
      "h |  | planned | State not started",
      "i |  | planned | State in progress",
      "j |  | planned | State partially built",
      "k |  | planned | State not started",
      "l |  | planned | State not started",
    ]);
    assert.equal(keys(at("w/legend", over)).includes("w/legend/work"), false);
  });
});
