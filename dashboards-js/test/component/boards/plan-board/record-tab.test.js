// Holds src/boards/plan-board/record-tab.js: where the Tab of the units' runs stands and what it holds, which days
// the figure draws a unit on and which units it leaves out, the day its lines end on, the runs the board has and the
// order they stand in, while a run goes on, how a review of a run reads, and the inspector's entries of a run and of
// a day.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dayEntries, landedRunPart, recordTab, runEntries } from "../../../../src/boards/plan-board/record-tab.js";
import { at, elementsOf, keys, lines, wordsOf } from "../trees.js";
import { boardOf, rowIn } from "./models.js";

/** @typedef {import("../../../../src/elements/types.js").BoardElement} BoardElement */

/** @param {object} fields  the fields of a tracking issue's board beside its kind */
const tracking = (fields) => boardOf({ kind: "tracking", ...fields });

/** @param {object} fields  @returns the Tab of a tracking issue's board, which stands */
function tabOf(fields) {
  const tab = recordTab(tracking(fields));
  assert.ok(tab !== undefined, "no Tab");
  return tab;
}

/** @param {number} day  of January 2027 @param {number} hour @param {number} [hours]  @returns a timed visit */
const visit = (day, hour, hours = 1) => ({
  step: "implementation",
  from: `2027-01-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:00:00Z`,
  to: `2027-01-${String(day).padStart(2, "0")}T${String(hour + hours).padStart(2, "0")}:00:00Z`,
});

/** @param {BoardElement} tab @param {string} start  @returns the keys of the Rows whose key begins so, without it */
const rowsAt = (tab, start) =>
  elementsOf(tab).flatMap(({ key, kind }) =>
    kind === "Row" && key.startsWith(start) ? [key.slice(start.length)] : [],
  );

/** @param {BoardElement} tab @param {string} key  @returns the words of an element, none where it does not stand */
const said = (tab, key) => elementsOf(tab).flatMap((element) => (element.key === key ? [wordsOf(element)] : []))[0];

const LANDED = { state: "landed" };

describe("src/boards/plan-board/record-tab.js", () => {
  it("stands where a landed run, a timed visit or a filing day does, its three parts in their order", () => {
    const parts = ["record/lede", "record/scale", "record/note", "record/legend", "clock", "flow"];
    // A landed unit with a run: the landed runs, then the clock and the figure, each in its own words for nothing.
    const landed = tabOf({ rows: [{ id: "a", unit: { issue: 5, run: {} }, asBuilt: LANDED }] });
    assert.deepEqual([landed.kind, landed.key, landed.text], ["Tab", "tab/record", "Run record"]);
    assert.deepEqual(keys(landed), parts);
    assert.equal(
      said(landed, "clock/none"),
      "No unit's run has a step time or a merge recorded yet: there is nothing to put on the clock. " +
        "1 run with no step times and no landing date, not drawn.",
    );
    assert.equal(
      said(landed, "flow/none"),
      "No unit on this board has a filing date mirrored from the repository work board: there is nothing to draw " +
        "yet. 1 unit with no recorded filing date, not drawn.",
    );
    // A run of a unit's own unit that merged.
    const merged = { issue: 9, run: { merged: "2027-01-02" } };
    assert.deepEqual(keys(tabOf({ rows: [{ id: "a", unit: { issue: 5, runs: [merged] } }] })), parts);
    // A timed visit alone: no landed run, so the clock stands first.
    const timed = tabOf({ rows: [{ id: "a", unit: { issue: 5, run: { visits: [visit(2, 9)] } } }] });
    assert.deepEqual(keys(timed), ["clock", "flow"]);
    assert.deepEqual(keys(at("clock", timed)), ["clock/lede", "clock/windows", "clock/legend"]);
    assert.equal(
      said(timed, "clock/lede"),
      "Its units' runs on one clock, a bar each, a segment per visit; where no run was active the clock is cut for " +
        "every bar alike.",
    );
    // Two runs at once: the clock can show the most at once, and opens on the whole record.
    const atOnce = tabOf({
      rows: [
        { id: "a", unit: { issue: 5, run: { visits: [visit(2, 9, 2)] } } },
        { id: "b", unit: { issue: 6, run: { visits: [visit(2, 10, 2)] } } },
      ],
    });
    assert.deepEqual(keys(at("clock/windows", atOnce)), ["clock/all", "clock/days14", "clock/most"]);
    // A filing day alone.
    const filed = tabOf({ rows: [{ id: "a", unit: { issue: 5, dates: { created: "2027-01-02" } } }] });
    assert.deepEqual(keys(filed), ["clock", "flow"]);
    assert.equal(
      said(filed, "clock/none"),
      "No unit's run has a step time or a merge recorded yet: there is nothing to put on the clock.",
    );
    assert.equal(
      said(filed, "flow/lede"),
      "The units on this board, filed and landed, day by day: the band between the two lines is the units still open.",
    );
    // None of the three: a run with nothing timed, a unit not filed, a landed unit with no record, a run of a unit's
    // unit that did not merge, and a filing day of a unit the figure leaves out.
    for (const rows of [
      [],
      [{ id: "a", unit: { issue: 5, run: {} } }],
      [{ id: "a", unit: { n: 1, dates: { created: "2027-01-02" }, run: { visits: [visit(2, 9)] } } }],
      [{ id: "a", unit: { issue: 5 }, asBuilt: LANDED }],
      [{ id: "a", unit: { issue: 5, runs: [{ issue: 9, run: {} }] } }],
      [{ id: "a", unit: { issue: 5, dates: { created: "2027-01-02" } }, asBuilt: { state: "dropped" } }],
    ]) {
      const board = tracking({ rows });
      assert.equal(recordTab(board), undefined, JSON.stringify(rows));
      assert.deepEqual([runEntries(board), dayEntries(board)], [[], []]);
    }
    // An issue's board has no such Tab, whatever its Rows hold.
    const issue = boardOf({ rows: [{ id: "a", unit: { issue: 5, run: {} }, asBuilt: LANDED }] });
    assert.equal(recordTab(issue), undefined);
    // With the Tab, the line of the landed units that have no record stands after the landed runs.
    const missing = tabOf({
      rows: [
        { id: "a", unit: { issue: 5, run: {} }, asBuilt: LANDED },
        { id: "b", unit: { issue: 6 }, asBuilt: LANDED },
        { id: "c", unit: { issue: 7, runs: [] }, asBuilt: LANDED },
        { id: "d", unit: { n: 4 }, asBuilt: LANDED },
      ],
    });
    assert.equal(said(missing, "record/missing"), "1 landed run with no run record mirrored on this board: #6");
    assert.deepEqual(keys(missing).slice(0, 5), [
      "record/lede",
      "record/scale",
      "record/note",
      "record/missing",
      "record/legend",
    ]);
  });

  it("takes a unit's own days, else those read of its board", () => {
    const reading = { created: "2027-01-04", landed: { date: "2027-01-05" } };
    const tab = tabOf({
      rows: [
        // Its own days, and they alone, though its board was read too.
        { id: "a", unit: { issue: 5, dates: { created: "2027-01-01", landed: "2027-01-02" }, reading } },
        { id: "b", unit: { issue: 6, dates: { created: "2027-01-03" }, reading } },
        // No days of its own at all: those read of its board.
        { id: "c", unit: { issue: 7, reading } },
      ],
    });
    assert.deepEqual(rowsAt(tab, "flow/days/"), ["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04", "2027-01-05"]);
    const days = dayEntries(
      tracking({ rows: [{ id: "c", name: "Third", unit: { issue: 7, slug: "three", reading } }] }),
    );
    assert.deepEqual(
      days.map(({ subject, text }) => [subject, text]),
      [
        ["day:2027-01-04", "4 Jan 2027"],
        ["day:2027-01-05", "5 Jan 2027"],
      ],
    );
    const [filed, landed] = days.map(({ children = [] }) => children.map((child) => [child.key, wordsOf(child)]));
    assert.deepEqual(filed, [
      ["about/day/2027-01-04/kicker", "units on this board · one day"],
      ["about/day/2027-01-04/counts", "1 filed; open on this board at the day's end: 1 of 1 filed by then."],
      ["about/day/2027-01-04/filed", "Filed that day"],
      // A unit's title is its Row's name.
      ["about/day/2027-01-04/filed/#7", "#7 Third"],
    ]);
    assert.deepEqual(landed?.slice(1), [
      ["about/day/2027-01-05/counts", "1 landed; open on this board at the day's end: 0 of 1 filed by then."],
      ["about/day/2027-01-05/landed", "Landed that day"],
      ["about/day/2027-01-05/landed/#7", "#7 Third"],
    ]);
    // With no name, its slug; and a unit that landed by its day, whatever its state says.
    const named = dayEntries(tracking({ rows: [{ id: "c", unit: { issue: 7, slug: "three", reading } }] }));
    assert.equal(wordsOf(at("about/day/2027-01-05/landed/#7", ...(named[1]?.children ?? []))), "#7 three");
  });

  it("leaves a unit out of the figure that is dropped, deferred or left for later, and counts it", () => {
    const dates = { created: "2027-01-02" };
    const tab = tabOf({
      rows: [
        { id: "a", unit: { issue: 5, dates }, asBuilt: { state: "dropped" } },
        { id: "b", unit: { issue: 6, dates }, asBuilt: { state: "deferred" } },
        { id: "c", unit: { issue: 7, dates }, verdict: { kind: "leave", summary: "Later." } },
        { id: "d", unit: { issue: 8, dates: { created: "2027-01-03" } } },
        // One with no filing day, and one that landed with no day for it.
        { id: "e", unit: { issue: 9 } },
        { id: "f", unit: { issue: 10, dates }, asBuilt: LANDED },
        // One not filed is no unit of the figure.
        { id: "g", unit: { n: 7, dates } },
      ],
    });
    // The open one and the landed one are drawn, each on its filing day.
    assert.deepEqual(rowsAt(tab, "flow/days/"), ["2027-01-02", "2027-01-03"]);
    assert.deepEqual(
      keys(at("flow", tab)).filter((key) => key.startsWith("flow/notes/")),
      ["flow/notes/unfiled", "flow/notes/undated", "flow/notes/closed"],
    );
    assert.equal(said(tab, "flow/notes/closed"), "3 units dropped, deferred or left for later, not drawn");
    assert.equal(said(tab, "flow/notes/unfiled"), "1 unit with no recorded filing date, not drawn");
    assert.deepEqual(lines(at("flow/legend", tab)), [
      "opened: the units on this board (issues on this board), by the day each was filed",
      "landed: by the day each landed",
      "the band between the lines: units on this board still open",
      "a point: a day something was filed or landed; select it for that day's units",
    ]);
    assert.equal(said(tab, "flow/end/open"), "open 2");
  });

  it("names the last day recorded where it is later than the board's", () => {
    const rows = [{ id: "a", unit: { issue: 5, dates: { created: "2027-01-02", landed: "2027-01-06" } } }];
    /** @param {object} fields  @returns the caption of the figure's end */
    const until = (fields) => said(tabOf({ rows, ...fields }), "flow/until");
    const [board, last] = [
      "no projection: the lines stop at the board's date, ",
      "no projection: the lines stop at the last day recorded, ",
    ];
    // The last day recorded is 6 January: earlier than the board's, the same, and later.
    assert.equal(until({ wip: { updated: "2027-01-08T10:00:00Z" } }), `${board}8 Jan 2027`);
    assert.equal(until({ wip: { updated: "2027-01-06T10:00:00Z" } }), `${board}6 Jan 2027`);
    assert.equal(until({ wip: { updated: "2027-01-04T10:00:00Z" } }), `${last}6 Jan 2027`);
    // No day of the board at all.
    assert.equal(until({}), `${last}6 Jan 2027`);
    // The board's day is the latest of its run's last update, the start of the step its run stands at and its
    // units' mirrors' last updates.
    assert.equal(until({ wip: { updated: "2027-01-04", since: "2027-01-09" } }), `${board}9 Jan 2027`);
    const mirrored = [...rows, { id: "b", unit: { issue: 6, live: { step: "plan", updated: "2027-01-10" } } }];
    assert.equal(until({ rows: mirrored, wip: { updated: "2027-01-08" } }), `${board}10 Jan 2027`);
    // With none of them, the day of its landing.
    assert.equal(until({ asBuilt: { date: "2027-01-07" } }), `${board}7 Jan 2027`);
    assert.equal(until({ asBuilt: { date: "2027-01-07" }, wip: { updated: "2027-01-08" } }), `${board}8 Jan 2027`);
  });

  it("counts an issue once among the runs, a unit's first", () => {
    const board = tracking({
      rows: [
        { id: "a", name: "First", unit: { issue: 5, run: { visits: [visit(2, 9)] } } },
        // Its list names a unit of this board, one issue twice, and a unit that stands after it.
        {
          id: "b",
          unit: {
            issue: 6,
            runs: [
              { issue: 5, run: { visits: [visit(3, 9, 2)], merged: "2027-01-03T12:00:00Z" } },
              { issue: 9, run: { visits: [visit(4, 9)] } },
              { issue: 9, run: { visits: [visit(5, 9, 3)] } },
              { issue: 7, run: { visits: [visit(6, 9, 2)] } },
            ],
          },
        },
        { id: "c", name: "Third", unit: { issue: 7 } },
      ],
    });
    const tab = recordTab(board);
    assert.ok(tab !== undefined);
    // Each issue stands once on the clock: #5 as the unit it is, #9 by the first of its two runs, and #7, a unit
    // with no run of its own, nowhere.
    assert.deepEqual(rowsAt(tab, "clock/all/#"), ["5", "9"]);
    const first = at("clock/all/#5", tab);
    assert.equal("text" in first ? first.text : "", "#5 First");
    assert.equal(said(tab, "clock/all/#5/active/span"), "1 h active so far");
    assert.equal(said(tab, "clock/all/#9/active/span"), "1 h active so far");
    assert.deepEqual(
      runEntries(board).map(({ subject }) => subject),
      ["o/r#9"],
    );
    // A unit whose data has a list of runs is a heading, and never a run, though it has a run of its own.
    const heading = tabOf({
      rows: [
        {
          id: "a",
          name: "First",
          unit: {
            n: 1,
            issue: 5,
            run: { visits: [visit(2, 9)] },
            runs: [{ issue: 9, run: { visits: [visit(3, 9)] } }],
          },
        },
      ],
    });
    assert.deepEqual(rowsAt(heading, "clock/all/#"), ["9"]);
    const head = at("clock/all/units/a", heading);
    assert.deepEqual([head.kind, wordsOf(head), "role" in head ? head.role : ""], ["Text", "1. #5 First", "heading"]);
  });

  it("says that a run goes on only while neither its unit has landed nor it has merged", () => {
    const run = { visits: [visit(2, 9, 2)] };
    const board = tracking({
      rows: [
        // A landed unit whose run has no merge; one at work; and one not landed whose run merged.
        { id: "a", unit: { issue: 5, run }, asBuilt: LANDED },
        { id: "b", unit: { issue: 6, run } },
        { id: "c", unit: { issue: 7, run: { ...run, merged: "2027-01-03" } } },
        {
          id: "d",
          unit: {
            issue: 8,
            runs: [
              { issue: 21, run },
              { issue: 22, run: { ...run, merged: "2027-01-03" } },
            ],
          },
        },
      ],
      wip: { step: "implementation", current: ["b.built"] },
    });
    const tab = recordTab(board);
    assert.ok(tab !== undefined);
    assert.deepEqual(
      [5, 6, 7, 21, 22].map((number) => said(tab, `clock/all/#${number}/active/span`)),
      ["2 h active", "2 h active so far", "2 h active", "2 h active so far", "2 h active"],
    );
    /** @param {string} id  @returns the line of a unit's run's times in its Row's entry */
    const active = (id) => {
      const part = landedRunPart("r", rowIn(board, id), board);
      assert.ok(part !== undefined);
      return wordsOf(at("r/active", part));
    };
    assert.deepEqual(["a", "b", "c"].map(active), [
      "2 h active over 1 timed visit.",
      "2 h active so far over 1 timed visit.",
      "2 h active over 1 timed visit.",
    ]);
    assert.deepEqual(
      runEntries(board).map(({ children = [] }) =>
        wordsOf(at(children.map(({ key }) => key).find((key) => key.endsWith("/active")) ?? "", ...children)),
      ),
      ["2 h active so far over 1 timed visit.", "2 h active over 1 timed visit."],
    );
  });

  it("draws the clock and the figure where no unit has landed, and no landed runs", () => {
    const tab = tabOf({
      rows: [{ id: "a", unit: { issue: 5, run: { visits: [visit(2, 9)] }, dates: { created: "2027-01-01" } } }],
      wip: { step: "implementation", current: ["a.built"] },
    });
    // The first element is the clock's: no lede of the landed runs, no Switch and no Legend of them.
    assert.deepEqual(keys(tab), ["clock", "flow"]);
    assert.equal(
      elementsOf(tab).some(({ key }) => key.startsWith("record/")),
      false,
    );
    assert.deepEqual(rowsAt(tab, "clock/all/#"), ["5"]);
    assert.deepEqual(rowsAt(tab, "flow/days/"), ["2027-01-01"]);
  });

  it("orders the runs and the groups by when they landed", () => {
    const tab = tabOf({
      issue: 1,
      title: "The plan",
      rows: [
        // The units' own runs: the third merged first, the first has no time for its merge.
        { id: "a", name: "First", unit: { issue: 5, run: {} }, asBuilt: LANDED },
        { id: "b", unit: { issue: 6, run: { merged: "2027-01-08T10:00:00Z" } }, asBuilt: LANDED },
        { id: "c", unit: { issue: 7, run: { merged: "2027-01-07" } }, asBuilt: LANDED },
        // A unit not landed has no landed run, whatever its run says.
        { id: "d", unit: { issue: 8, run: { merged: "2027-01-01" } } },
        // The runs of a unit's own units: by their merge, one with no time for it left out; its first before any
        // of the board's own.
        {
          id: "e",
          name: "Fifth",
          unit: {
            issue: "o/lib#9",
            runs: [
              { issue: 23, run: { merged: "2027-01-05" } },
              { issue: 24, run: {} },
              { issue: 22, run: { merged: "2027-01-04" } },
            ],
          },
        },
        // A group with no entry is left out.
        { id: "f", unit: { issue: 10, runs: [{ issue: 30, run: {} }] } },
      ],
    });
    assert.deepEqual(rowsAt(tab, "record/shares/"), ["#22", "#23", "#7", "#6", "#5"]);
    assert.deepEqual(rowsAt(tab, "record/hours/"), ["#22", "#23", "#7", "#6", "#5"]);
    assert.deepEqual(
      elementsOf(at("record/scale", tab))
        .map(({ key }) => key)
        // The key of a group itself, the board's own or a unit's, and not of what it holds.
        //language=RegExp
        .filter((key) => /^record\/shares\/group\/(?:own|units\/[^/]+)$/u.test(key)),
      ["record/shares/group/units/e", "record/shares/group/own"],
    );
    // A group's heading is its issue with its title, and its note says whose runs they are.
    assert.deepEqual(lines(at("record/shares/group/units/e", tab)).slice(0, 3), [
      "lib#9 Fifth",
      "a unit of #1 that is itself a tracking issue: its units' runs",
      "2 landed runs",
    ]);
    assert.deepEqual(lines(at("record/shares/group/own", tab)).slice(0, 3), [
      "#1 The plan",
      "its units' runs",
      "3 landed runs",
    ]);
    assert.equal(said(tab, "record/lede")?.startsWith("5 landed runs, a Row each"), true);
    // A run's title is its Row's name; a run of a unit's own unit has its number alone.
    assert.deepEqual(
      [at("record/shares/#5", tab), at("record/shares/#22", tab)].map((row) => ("text" in row ? row.text : "")),
      ["#5 First", "#22"],
    );
    // The groups by their first landing, one whose first has no time last.
    const late = tabOf({
      rows: [
        { id: "a", unit: { issue: 5, run: {} }, asBuilt: LANDED },
        { id: "e", unit: { issue: 9, runs: [{ issue: 22, run: { merged: "2027-01-04" } }] } },
      ],
    });
    assert.deepEqual(rowsAt(late, "record/shares/"), ["#22", "#5"]);
    const early = tabOf({
      rows: [
        { id: "e", unit: { issue: 9, runs: [{ issue: 22, run: { merged: "2027-01-04" } }] } },
        { id: "a", unit: { issue: 5, run: { merged: "2027-01-03" } }, asBuilt: LANDED },
      ],
    });
    assert.deepEqual(rowsAt(early, "record/shares/"), ["#5", "#22"]);
  });

  it("gives an entry to a run of a unit's unit, and none to one that is a unit", () => {
    const board = tracking({
      rows: [
        { id: "a", unit: { issue: 5, run: { visits: [visit(2, 9)] } } },
        {
          id: "b",
          unit: {
            issue: "o/lib#6",
            runs: [
              // One that merged, one with a timed visit alone, one with neither, and one that is a unit.
              { issue: 21, run: { merged: "2027-01-03T10:00:00Z", rows: 2 } },
              { issue: 22, run: { visits: [visit(4, 9)] } },
              { issue: 23, run: { untimed: 2 } },
              { issue: 5, run: { merged: "2027-01-05" } },
            ],
          },
        },
      ],
    });
    const entries = runEntries(board);
    assert.deepEqual(
      entries.map(({ subject, text }) => [subject, text]),
      [
        ["o/r#21", "#21"],
        ["o/r#22", "#22"],
      ],
    );
    const [merged, timed] = entries.map(({ children = [] }) => children.map((child) => [child.key, wordsOf(child)]));
    assert.deepEqual(merged?.slice(0, 4), [
      ["about/run/#21/kicker", "a landed run, read from its issue board"],
      ["about/run/#21/part-of", "a unit of lib#6"],
      ["about/run/#21/landed", "landed 2027-01-03T10:00:00Z 2 Rows"],
      ["about/run/#21/no-times", "no step times recorded"],
    ]);
    assert.deepEqual(timed?.slice(0, 3), [
      ["about/run/#22/kicker", "a run, read from its issue board"],
      ["about/run/#22/part-of", "a unit of lib#6"],
      ["about/run/#22/active", "1 h active so far over 1 timed visit."],
    ]);
    const [kicker, partOf] = entries[0]?.children ?? [];
    assert.equal(kicker !== undefined && "role" in kicker ? kicker.role : "", "caption");
    assert.deepEqual(keys(partOf), ["about/run/#21/part-of/words", "about/run/#21/part-of/unit"]);
    assert.equal(at("about/run/#21/part-of/unit", partOf).kind, "Chip");
    // The Tab chooses each by its issue's key, on the clock and among the landed runs.
    const tab = recordTab(board);
    assert.ok(tab !== undefined);
    assert.deepEqual(
      ["clock/all/#22", "record/shares/#21", "clock/all/#5"].map((key) => at(key, tab).subject),
      ["o/r#22", "o/r#21", "o/r#5"],
    );
  });

  it("reads a review left running on a run that landed as one with no verdict", () => {
    const qa = [
      { pass: 1, verdict: "running" },
      { pass: 2, verdict: "changes-requested", route: "on-the-spot" },
      { pass: 3, verdict: "changes-requested" },
      { pass: 4, verdict: "approved" },
    ];
    const board = tracking({
      rows: [
        { id: "a", unit: { issue: 5, run: { qa } }, asBuilt: LANDED },
        { id: "b", unit: { issue: 6, run: { qa } } },
        // Not landed by its state, and merged all the same: its run is over.
        { id: "c", unit: { issue: 7, run: { qa, merged: "2027-01-03" } } },
        {
          id: "d",
          unit: {
            issue: 8,
            runs: [
              { issue: 21, run: { qa, merged: "2027-01-03" } },
              { issue: 22, run: { qa, visits: [visit(2, 9)] } },
            ],
          },
        },
      ],
      wip: { step: "implementation", current: ["b.built"] },
    });
    /** @param {readonly BoardElement[]} children @param {string} key  @returns what the entry says of each review */
    const reviews = (children, key) => [1, 2, 3, 4].map((pass) => wordsOf(at(`${key}/reviews/${pass}`, ...children)));
    /** @param {string} id */
    const inEntry = (id) => {
      const part = landedRunPart("r", rowIn(board, id), board);
      assert.ok(part !== undefined);
      return reviews([part], "r");
    };
    const over = [
      "Quality Review 1: no verdict recorded",
      // The route is the review's own: a unit's record has no fixes to look for one in.
      "Quality Review 2: minor findings only, or an on-the-spot fix · findings not recorded",
      "Quality Review 3: other findings · findings not recorded",
      "Quality Review 4: passed · findings not recorded",
    ];
    const going = ["Quality Review 1: running", ...over.slice(1)];
    assert.deepEqual(inEntry("a"), over);
    assert.deepEqual(inEntry("b"), going);
    assert.deepEqual(inEntry("c"), over);
    const [merged, timed] = runEntries(board);
    assert.deepEqual(reviews(merged?.children ?? [], "about/run/#21"), over);
    assert.deepEqual(reviews(timed?.children ?? [], "about/run/#22"), going);
    // Among the landed runs, and in their Legend: its own table of results, with what each says.
    const tab = recordTab(board);
    assert.ok(tab !== undefined);
    // There a review with a verdict says what it found, and one with none its word.
    assert.deepEqual(
      [1, 2, 3, 4].map((pass) => said(tab, `record/shares/#5/reviews/${pass}`)),
      [
        "Quality Review 1: no verdict recorded",
        "Quality Review 2: findings not recorded",
        "Quality Review 3: findings not recorded",
        "Quality Review 4: findings not recorded",
      ],
    );
    const legend = lines(at("record/legend", tab));
    assert.deepEqual(
      // An entry that begins with a glyph and the word of a review's result.
      //language=RegExp
      legend.filter((words) => /^. (?:passed|minor|other|running|no verdict)/u.test(words)),
      [
        "✓ passed: a review's result, by its Quality Review number",
        "~ minor findings only, or an on-the-spot fix: a review's result, by its Quality Review number",
        "✕ other findings: a review's result, by its Quality Review number",
        "– no verdict recorded: a review recorded as running on a landed run: no verdict on record",
      ],
    );
  });
});
