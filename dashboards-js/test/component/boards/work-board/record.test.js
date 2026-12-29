// Holds src/boards/work-board/record.js: where the Tab Run record stands, the order of the landed runs and of their
// groups, what each Row holds on both scales, and the Legend.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { landedRuns, recordTab } from "../../../../src/boards/work-board/record.js";
import { boardOf, modelOf } from "../runs/models.js";
import { at, keys, lines, wordsOf } from "../trees.js";

/** @param {object} fields */
function tabOf(fields) {
  const { model, place } = boardOf(fields);
  return recordTab(model, place);
}

/** @param {number} hour @param {number} [hours] */
const visit = (hour, hours = 1) => ({
  step: "implementation",
  label: "Implementation",
  family: "build",
  shade: 50,
  from: `2027-01-02T${String(hour).padStart(2, "0")}:00:00Z`,
  to: `2027-01-02T${String(hour + hours).padStart(2, "0")}:00:00Z`,
});

/** @param {number} issue @param {object} [fields] */
const landed = (issue, fields) => ({ issue, status: "landed", run: {}, ...fields });

/** @param {object} fields */
const order = (fields) =>
  landedRuns(modelOf(fields)).groups.map(
    ({ key, entries }) => `${key.replace("#", "")}: ${entries.map(({ number }) => number).join(" ")}`,
  );

describe("src/boards/work-board/record.js", () => {
  it("stands for a landed run's record, or for a run with a timed visit", () => {
    assert.equal(tabOf({ rows: [landed(1)] })?.key, "tab/record");
    assert.equal(tabOf({ rows: [{ issue: 1, status: "building", run: { visits: [visit(1)] } }] })?.text, "Run record");
    assert.equal(tabOf({ rows: [{ issue: 1, status: "landed", board: "a/x.html" }] }), undefined);
    assert.equal(tabOf({ rows: [{ issue: 1, status: "building", run: {} }] }), undefined);
    assert.equal(
      tabOf({ rows: [{ issue: 1, status: "building", chain: {}, run: { visits: [visit(1)] } }] }),
      undefined,
    );
    const chained = tabOf({ rows: [{ issue: 1, status: "building", run: { visits: [visit(1)] } }] });
    assert.deepEqual(keys(chained), ["clock"], "no landed run: the clock alone");
  });

  it("orders the runs of a group, and the groups, by when they landed", () => {
    const rows = [
      landed(1, { parent: 9, order: 5 }),
      landed(2, { parent: 9, order: 4, landed: { date: "2027-01-05" } }),
      landed(3, { parent: 9, order: 3, run: { merged: "2027-01-05T00:00:01Z" }, landed: { date: "2027-01-01" } }),
      landed(4, { parent: 9, order: 5 }),
      landed(5, { run: { merged: "2027-01-04T00:00:00Z" } }),
      landed(6, { run: { merged: "soon" } }),
      landed(7, { parent: 8 }),
      landed(10, { landed: { date: "2027-01-09" } }),
    ];
    const roadmap = [
      { issue: 12, spans: "x", items: [{ issue: 5 }] },
      { issue: 11, items: [{ issue: 10 }, { issue: 1 }] },
    ];
    assert.deepEqual(order({ rows, roadmap }), ["none: 5 6", "9: 2 3 1 4", "11: 10", "8: 7"]);
  });

  it("heads each group with its issue, what that is part of, and its count", () => {
    const fields = {
      rows: [
        landed(1, { parent: 9 }),
        landed(2, { parent: 8 }),
        landed(3, { parent: 7 }),
        landed(4, { parent: 6 }),
        landed(5),
      ],
      roadmap: [
        {
          issue: 9,
          title: "Nine",
          items: [
            { issue: 8, title: "Eight" },
            { issue: 6, repo: "o/lib", title: "Not six" },
          ],
        },
      ],
      groups: [{ key: "a", issue: 7, title: "Seven" }],
    };
    const shares = at("record/scale", tabOf(fields));
    assert.ok(shares.kind === "Switch");
    const heads = (shares.offChildren ?? []).map((group) =>
      lines(group).slice(0, -1).join(" | "),
    );
    assert.deepEqual(heads, [
      "#9 Nine | 1 landed run",
      "#8 Eight | part of #9 | 1 landed run",
      "#7 Seven | 1 landed run",
      "#6 | 1 landed run",
      "Not part of a tracking issue | 1 landed run",
    ]);
    assert.deepEqual((shares.onChildren ?? []).map(({ key }) => key), [
      "record/hours/group/#9",
      "record/hours/group/#8",
      "record/hours/group/#7",
      "record/hours/group/#6",
      "record/hours/group/none",
    ]);
    const title = at("record/shares/group/#9/title/title", shares);
    assert.equal("role" in title && title.role, "heading");
    // An issue that is its own parent is said to be part of nothing.
    const own = tabOf({ rows: [landed(1, { parent: 9 }), { issue: 9, parent: 9, status: "building" }] });
    assert.deepEqual(keys(at("record/shares/group/#9", own)), [
      "record/shares/group/#9/title",
      "record/shares/group/#9/count",
      "record/shares/#1",
    ]);
  });

  it("shows each run on both scales, its bar in hours as long as the longest run", () => {
    const rows = [
      landed(1, {
        title: "One",
        landed: { date: "2027-01-02" },
        run: {
          rows: 3,
          untimed: 1,
          visits: [visit(1, 3)],
          asBuilt: { landed: 3 },
          qa: [{ pass: 1, verdict: "approved" }],
        },
      }),
      landed(2, { run: { visits: [visit(5), visit(3)], merged: "2027-01-02T09:00:00Z" } }),
    ];
    const tab = tabOf({ rows });
    const one = at("record/shares/#1", tab);
    assert.ok(one.kind === "Row");
    assert.deepEqual([one.text, one.subject, one.action], ["#1 One", "o/r#1", { kind: "select", keys: ["o/r#1"] }]);
    assert.deepEqual(lines(one), [
      "Rows 3",
      "Landed 2027-01-02",
      "Timeline · active time 3 h 1 visit with no time recorded, not summed",
      "As built 3 ✓",
      "Quality Reviews · findings Quality Review 1: findings not recorded",
    ]);
    const bar = "timeline/bar";
    const key = "implementation/2027-01-02T";
    /** @param {number} value @param {string} words */
    const work = (value, words) => ({ value, text: `Implementation (build): ${words}`, tone: "work-build-b" });
    assert.deepEqual(at(`record/shares/#2/${bar}`, tab), {
      kind: "Timeline",
      key: `record/shares/#2/${bar}`,
      parts: [
        { key: `record/shares/#2/${bar}/${key}03:00:00Z`, ...work(3600, "1 h") },
        { key: `record/shares/#2/${bar}/${key}05:00:00Z`, ...work(3600, "1 h") },
      ],
    });
    assert.deepEqual(at(`record/hours/#2/${bar}`, tab), {
      kind: "Bar",
      key: `record/hours/#2/${bar}`,
      parts: [
        { key: `record/hours/#2/${bar}/${key}03:00:00Z`, ...work(3600, "1 h") },
        { key: `record/hours/#2/${bar}/${key}05:00:00Z`, ...work(3600, "1 h") },
        { key: `record/hours/#2/${bar}/rest`, value: 3600, tone: "background" },
      ],
    });
    assert.deepEqual(at(`record/hours/#1/${bar}`, tab), {
      kind: "Bar",
      key: `record/hours/#1/${bar}`,
      parts: [{ key: `record/hours/#1/${bar}/${key}01:00:00Z`, ...work(10800, "3 h") }],
    });
  });

  it("says what a run has no record of", () => {
    assert.deepEqual(lines(at("record/shares/#1", tabOf({ rows: [landed(1)] }))), [
      "Rows —",
      "Landed not recorded",
      "Timeline · active time no step times recorded",
      "As built no Rows recorded",
      "Quality Reviews · findings no review recorded",
    ]);
    const merged = landed(1, { run: { merged: "2027-01-02T09:00:00Z" } });
    assert.equal(lines(at("record/shares/#1", tabOf({ rows: [merged] })))[1], "Landed 2027-01-02T09:00:00Z");
  });

  it("names the landed issues with a board and no record, beside the groups and alone", () => {
    const board = "a/x.html";
    const without = [
      { issue: 2, status: "landed", board },
      { issue: 3, status: "landed" },
      { issue: 4, status: "landed", board, chain: {} },
      { issue: 5, status: "building", board, run: { visits: [visit(1)] } },
    ];
    const words = "1 landed run with no run record in this board's data: #2";
    assert.equal(wordsOf(at("record/missing", tabOf({ rows: [landed(1), ...without] }))), words);
    const alone = tabOf({ rows: without });
    assert.deepEqual(keys(alone), ["record/missing", "clock"]);
    assert.deepEqual(keys(at("record/missing", alone)), ["record/missing/words", "record/missing/#2"]);
  });

  it("holds its lede, its Switch, its note, what is missing and its Legend in order", () => {
    const tab = tabOf({ rows: [landed(1), { issue: 2, status: "landed", board: "a/x.html" }] });
    assert.deepEqual(keys(tab), [
      "record/lede",
      "record/scale",
      "record/note",
      "record/missing",
      "record/legend",
      "clock",
    ]);
    assert.equal(
      wordsOf(at("record/lede", tab)),
      "1 landed run, a Row each: grouped by the issue each is part of, in the order they landed.",
    );
    const { offChildren, onChildren, ...scale } = /** @type {Record<string, unknown>} */ (
      /** @type {unknown} */ (at("record/scale", tab))
    );
    assert.deepEqual(scale, { kind: "Switch", key: "record/scale", text: "Timelines in hours on one scale" });
  });

  it("explains what its Rows drew alone", () => {
    const qa = [{ pass: 1, verdict: "running" }, { pass: 2, verdict: "approved" }];
    const rows = [
      landed(1, {
        run: {
          untimed: 2,
          visits: [visit(1), { ...visit(2), shade: 0 }, { ...visit(4), family: "odd" }],
          asBuilt: { odd: 1, pending: 1 },
          qa,
        },
      }),
      landed(2, { run: { asBuilt: { landed: 1 }, qa: [{ pass: 1, verdict: "odd" }] } }),
    ];
    const legend = at("record/legend", tabOf({ rows }));
    assert.deepEqual(lines(legend), [
      "build",
      "other",
      "a Timeline: the run's timed step visits in order, each in its kind of work's colour at its step's shade, as " +
        "on its issue board's Timeline Tile; its figure their sum",
      '"no step times recorded": the run\'s board records no times for its steps, so no bar is drawn',
      '"with no time recorded, not summed": visits its board records without both times, left out of the bar and its ' +
        "figure",
      "✓ landed: the run's Rows in that as-built state, counted under the ShareBar",
      "… pending: the run's Rows in that as-built state, counted under the ShareBar",
      "? odd: the run's Rows in that as-built state, counted under the ShareBar",
      "✓ approved: a review's verdict, by its Quality Review number",
      "… in progress: the review running now",
      "– no verdict recorded: a review recorded as running on a landed run: no verdict on record",
      "a review not used: the run had fewer passes than the most in view",
      "the Switch: shares, each Timeline full width and its mix compared, or hours on one scale, the longest run " +
        "setting the width",
      "the Rows grouped by the issue each run is part of, in the order they landed; never sorted by a figure",
    ]);
    assert.deepEqual(keys(at("record/legend/kind-build", legend)), [
      "record/legend/kind-build/a",
      "record/legend/kind-build/b",
      "record/legend/kind-build/words",
    ]);
    const bare = tabOf({ rows: [landed(1)] });
    assert.deepEqual(keys(at("record/legend", bare)), [
      "record/legend/no-times",
      "record/legend/switch",
      "record/legend/grouped",
    ]);
  });
});
