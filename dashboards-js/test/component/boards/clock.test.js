// Holds src/boards/clock.js: the runs in their order, the most at work at once, the windows, the pieces of each
// window's clock and every bar's length, a group's heading, and the words for what is not drawn. The items are those a
// work board's Rows make.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { clockOf, clockRuns } from "../../../src/boards/clock.js";
import { repoName } from "../../../src/boards/links.js";
import { readRun } from "../../../src/boards/run-record.js";
import { clockItems } from "../../../src/boards/runs/items.js";
import { boardOf, modelOf } from "./runs/models.js";
import { at, keys, lines, wordsOf } from "./trees.js";

// The repository work board's words, but for lede.
const WORDS = {
  lede: "the lede",
  none: "No run on this board has a step time or a landing date recorded: there is nothing to put on the clock yet.",
  opensOnMost: false,
};

/**
 * The one group of a repository's Rows.
 * @param {readonly object[]} rows
 */
const groupOf = (rows) => ({ key: "runs", items: clockItems(modelOf({ rows })) });

/** @param {readonly object[]} rows */
function clockFor(rows) {
  return clockOf([groupOf(rows)], boardOf({}).place, WORDS);
}

/**
 * The clock of two repositories, each run under its repository's name.
 * @param {readonly object[]} first  the Rows of o/a
 * @param {readonly object[]} second  the Rows of o/b
 * @param {object} [words]
 */
function clockOfTwo(first, second, words) {
  const models = [modelOf({ repo: "o/a", rows: first }), modelOf({ repo: "o/b", rows: second })];
  const place = { prefix: "", repo: "", boardOf: () => undefined };
  const groups = models.map((model) => ({
    key: `repository/${model.repo}`,
    heading: repoName(model.repo),
    items: clockItems(model, model.repo),
  }));
  return clockOf(groups, place, { ...WORDS, ...words });
}

/** @param {string} from @param {string} to @param {object} [fields] */
const visit = (from, to, fields) => ({ step: "implementation", family: "build", from, to, ...fields });

/** @param {number} issue @param {readonly object[]} visits @param {object} [fields] */
const run = (issue, visits, fields) => ({ issue, status: "building", run: { visits }, ...fields });

/** @param {string} time */
const day2 = (time) => `2027-01-02T${time}:00Z`;

/**
 * An item of an issue with a run of some visits, as a board hands it in.
 * @param {number} number
 * @param {readonly object[]} visits
 * @returns {import("../../../src/boards/clock.js").ClockItem}
 */
function item(number, visits) {
  /** @type {import("../../../src/boards/reading.js").Gathered[]} */
  const found = [];
  const read = readRun({ visits }, [], found);
  assert.ok(read !== undefined && found.length === 0, JSON.stringify(found));
  return { number, label: `#${number}`, run: read, isOpen: false };
}

/**
 * The parts of a bar, each as "name: value", its key's end as its name.
 * @param {string} key
 * @param {import("../../../src/elements/types.js").BoardElement} clock
 */
function parts(key, clock) {
  const bar = at(key, clock);
  return "parts" in bar ? bar.parts.map((part) => `${part.key.slice(key.length + 1)}: ${part.value}`) : [];
}

/** @param {string} key @param {import("../../../src/elements/types.js").BoardElement} clock */
function total(key, clock) {
  const bar = at(key, clock);
  return "parts" in bar ? bar.parts.reduce((sum, { value }) => sum + value, 0) : undefined;
}

describe("src/boards/clock.js", () => {
  it("stands the runs in the order they started, one with no visit at its landing", () => {
    const rows = [
      run(1, [visit(day2("15:00"), day2("16:00")), visit(day2("10:00"), day2("11:00"))]),
      { issue: 2, status: "landed", landed: { date: "2027-01-02" } },
      { issue: 3, status: "merged", landed: { date: "2027-01-01T05:00:00Z" } },
      { issue: 4, status: "building", run: { merged: "2027-01-03" } },
      { issue: 5, status: "landed", run: { merged: "soon" }, landed: { date: "2027-01-02T12:00:00Z" } },
      run(6, [visit(day2("10:00"), day2("10:00"))]),
      { issue: 7, status: "building", landed: { date: "2027-01-01" } },
      { issue: 8, status: "building", landed: { date: "2027-01-01" }, run: {} },
      { issue: 9, status: "landed", landed: { date: "soon" } },
      { issue: 10, status: "landed", landed: { date: "2027-01-01" }, chain: {} },
    ];
    const { runs, unplaced } = clockRuns([groupOf(rows)]);
    assert.deepEqual(runs.map(({ item }) => item.number), [3, 1, 6, 2, 5, 4]);
    assert.equal(unplaced, 2);
  });

  it("finds the first moment most runs were at work at once", () => {
    /** @param {readonly (readonly object[])[]} runs */
    const peak = (runs) => clockRuns([groupOf(runs.map((visits, index) => run(index + 1, visits)))]).peak;
    const [a, b, c] = [
      visit(day2("10:00"), day2("12:00")),
      visit(day2("11:00"), day2("13:00")),
      visit(day2("11:30"), day2("14:00")),
    ];
    const second = Date.parse(day2("00:00")) / 1000;
    // Half past eleven, when the third begins.
    assert.deepEqual(peak([[a], [b], [c]]), { count: 3, at: second + 11.5 * 3600 });
    assert.equal(peak([[a], [visit(day2("12:00"), day2("13:00"))]]).count, 1, "one ends as another begins");
    assert.equal(peak([[a, b, c]]).count, 1, "one run's own visits");
    assert.equal(peak([[a], [visit(day2("11:00"), day2("11:00"))]]).count, 1, "a visit of no length");
  });

  it("gives the whole record, its last fourteen days, and the days round the most at once", () => {
    const both = [run(1, [visit(day2("10:00"), day2("12:00"))]), run(2, [visit(day2("11:00"), day2("13:00"))])];
    const windows = at("clock/windows", clockFor(both));
    assert.deepEqual("children" in windows && windows.children?.map((tab) => "text" in tab && tab.text), [
      "Whole record",
      "Last 14 days",
      "Most at once (2, 2 Jan)",
    ]);
    const alone = clockFor(both.slice(0, 1));
    assert.deepEqual(keys(at("clock/windows", alone)), ["clock/all", "clock/days14"]);
    assert.deepEqual(parts("clock/days14/#1/on-the-clock/bar", alone), parts("clock/all/#1/on-the-clock/bar", alone));
    // Noon of the day before to noon of the day after, both ends in.
    const around = [
      ...both,
      run(3, [visit("2027-01-01T11:00:00Z", "2027-01-01T12:00:00Z")]),
      run(4, [visit("2027-01-01T11:00:00Z", "2027-01-01T11:59:59Z", { step: "plan" })]),
      run(5, [visit("2027-01-03T12:00:00Z", "2027-01-03T13:00:00Z")]),
      run(6, [visit("2027-01-03T12:00:01Z", "2027-01-03T13:00:00Z")]),
    ];
    // Runs 3 and 4 were at work at once first, on 1 January.
    const label = at("clock/most", clockFor(around));
    assert.equal("text" in label && label.text, "Most at once (2, 1 Jan)");
    const second = clockFor([...both, ...around.slice(4)]);
    assert.deepEqual(keys(at("clock/most", second)), [
      "clock/most/axis",
      "clock/most/#1",
      "clock/most/#2",
      "clock/most/#5",
      "clock/most/outside",
    ]);
  });

  it("cuts a run at a window's edge, and counts those outside it", () => {
    const clock = clockFor([
      run(1, [visit("2027-01-01T00:00:00Z", "2027-01-01T01:00:00Z")]),
      run(2, [visit("2027-01-09T23:00:00Z", "2027-01-10T01:00:00Z")]),
      run(3, [visit("2027-01-24T00:00:00Z", "2027-01-24T00:00:00Z")]),
    ]);
    assert.deepEqual(keys(at("clock/days14", clock)), [
      "clock/days14/axis",
      "clock/days14/#2",
      "clock/days14/#3",
      "clock/days14/outside",
    ]);
    assert.equal(wordsOf(at("clock/days14/outside", clock)), "1 run outside this window");
    // In seconds, with 15 min on either side: the hour of run 2 that is left from midnight, and run 3, which has no
    // length.
    assert.deepEqual(parts("clock/days14/axis/bar", clock).map((part) => part.split(" ")[1]), ["5400", "1800"]);
    const bar = at("clock/days14/#2/on-the-clock/bar", clock);
    assert.deepEqual("parts" in bar && bar.parts[1], {
      key: "clock/days14/#2/on-the-clock/bar/implementation/2027-01-09T23:00:00Z",
      value: 3600,
      text: "implementation: 1 h of 2 h in this window",
      tone: "work-build-b",
    });
    // The whole record cuts it nowhere.
    const whole = at("clock/all/#2/on-the-clock/bar", clock);
    assert.deepEqual("parts" in whole && whole.parts.flatMap(({ text }) => text ?? []), ["implementation: 2 h"]);
  });

  it("says of a visit the window cuts how much of it stands in the window", () => {
    // Runs 1 and 2 are at work at once on the 10th, as are runs 4 and 5 on the 11th. The first such moment is the peak,
    // so the window of the most at once is from noon of the 9th to noon of the 11th.
    const clock = clockFor([
      run(1, [visit("2027-01-10T10:00:00Z", "2027-01-10T11:00:00Z")]),
      run(2, [visit("2027-01-10T10:30:00Z", "2027-01-10T11:30:00Z")]),
      // Begins before the window.
      run(3, [visit("2027-01-09T11:00:00Z", "2027-01-09T13:00:00Z")]),
      // Ends after it.
      run(4, [visit("2027-01-11T11:30:00Z", "2027-01-11T14:00:00Z")]),
      // Ends 20 seconds after it: what stands inside reads as the whole does.
      run(5, [visit("2027-01-11T11:00:00Z", "2027-01-11T12:00:20Z")]),
    ]);
    /** @param {string} window @param {number} issue */
    const words = (window, issue) => {
      const bar = at(`clock/${window}/#${issue}/on-the-clock/bar`, clock);
      return "parts" in bar ? bar.parts.flatMap(({ text }) => text ?? []) : [];
    };
    assert.deepEqual(
      [3, 4, 5].flatMap((issue) => words("most", issue)),
      [
        "implementation: 1 h of 2 h in this window",
        "implementation: 30 min of 2 h 30 min in this window",
        "implementation: 1 h",
      ],
    );
    assert.deepEqual(
      [3, 4].flatMap((issue) => words("all", issue)),
      ["implementation: 2 h", "implementation: 2 h 30 min"],
    );
  });

  it("joins what 90 minutes or less part, and lays the pieces end to end", () => {
    const near = [visit(day2("10:00"), day2("11:00")), visit(day2("12:30"), day2("13:00"))];
    const far = [visit(day2("10:00"), day2("11:00")), visit(day2("12:31"), day2("13:00"))];
    // From 10:00 to 13:00 with 15 min on either side: 3 h 30 min, in seconds.
    assert.equal(total("clock/all/axis/bar", clockFor([run(1, near)])), 12600);
    assert.deepEqual(keys(at("clock/all/axis/pieces", clockFor([run(1, near)]))), [
      "clock/all/axis/pieces/2027-01-02T09:45:00Z",
    ]);
    const clock = clockFor([run(1, far)]);
    const axis = at("clock/all/axis", clock);
    assert.deepEqual(axis, {
      kind: "Group",
      key: "clock/all/axis",
      children: [
        {
          kind: "Bar",
          key: "clock/all/axis/bar",
          parts: [
            { key: "clock/all/axis/2027-01-02T09:45:00Z", value: 5400, text: "1" },
            { key: "clock/all/axis/2027-01-02T12:16:00Z", value: 3540, text: "2", tone: "strong-neutral" },
          ],
        },
        at("clock/all/axis/pieces", clock),
      ],
    });
    const pieces = at("clock/all/axis/pieces", clock);
    assert.equal("text" in pieces && pieces.text, "When each piece begins and ends (2 pieces)");
    assert.deepEqual(lines(pieces), [
      "1 From 2027-01-02T09:45:00Z To 2027-01-02T11:15:00Z",
      "2 From 2027-01-02T12:16:00Z To 2027-01-02T13:15:00Z",
    ]);
  });

  it("keeps a piece within the years a stamp can write", () => {
    const clock = clockFor([
      run(1, [visit("0000-01-01T00:00:00Z", "0000-01-01T01:00:00Z")]),
      run(2, [visit("9999-12-31T23:00:00Z", "9999-12-31T23:59:59Z")]),
    ]);
    assert.deepEqual(lines(at("clock/all/axis/pieces", clock)), [
      "1 From 0000-01-01T00:00:00Z To 0000-01-01T01:15:00Z",
      "2 From 9999-12-31T22:45:00Z To 9999-12-31T23:59:59Z",
    ]);
  });

  it("gives every bar of a window the clock's length, a visit inside another none of its own", () => {
    const clock = clockFor([
      run(1, [visit(day2("10:00"), day2("11:00")), visit(day2("12:00"), day2("13:00"), { step: "qa" })]),
      run(2, [
        visit(day2("11:00"), day2("12:00")),
        visit(day2("11:10"), day2("11:20"), { step: "inside" }),
        visit(day2("11:50"), day2("12:10"), { step: "over" }),
      ]),
    ]);
    // One piece, 09:45 to 13:15.
    assert.equal(total("clock/all/axis/bar", clock), 12600);
    assert.deepEqual(parts("clock/all/#1/on-the-clock/bar", clock), [
      "before: 900",
      "implementation/2027-01-02T10:00:00Z: 3600",
      "implementation/2027-01-02T10:00:00Z/after: 3600",
      "qa/2027-01-02T12:00:00Z: 3600",
      "qa/2027-01-02T12:00:00Z/after: 900",
    ]);
    assert.deepEqual(parts("clock/all/#2/on-the-clock/bar", clock), [
      "before: 4500",
      "implementation/2027-01-02T11:00:00Z: 3600",
      "inside/2027-01-02T11:10:00Z: 0",
      "over/2027-01-02T11:50:00Z: 600",
      "over/2027-01-02T11:50:00Z/after: 3900",
    ]);
    for (const name of ["all", "days14", "most"]) {
      for (const issue of ["#1", "#2"]) {
        assert.equal(total(`clock/${name}/${issue}/on-the-clock/bar`, clock), 12600);
      }
    }
    const blank = at("clock/all/#1/on-the-clock/bar", clock);
    assert.deepEqual("parts" in blank && blank.parts[0], {
      key: "clock/all/#1/on-the-clock/bar/before",
      value: 900,
      tone: "background",
    });
  });

  it("says how long each run was at work, and where one landed with no times", () => {
    const clock = clockFor([
      run(1, [visit(day2("10:00"), day2("11:00"))], { title: "One" }),
      { issue: 2, status: "landed", landed: { date: "2027-01-02" } },
    ]);
    const one = at("clock/all/#1", clock);
    assert.ok(one.kind === "Row");
    assert.deepEqual([one.text, one.subject, one.action], ["#1 One", "o/r#1", { kind: "select", keys: ["o/r#1"] }]);
    assert.deepEqual(lines(one), ["Active 1 h active so far", "On the clock"]);
    assert.deepEqual(lines(at("clock/all/#2", clock)), ["On the clock landed 2 Jan · no step times recorded"]);
  });

  it("explains what it drew alone", () => {
    const one = run(1, [visit(day2("10:00"), day2("11:00"))]);
    const legend = (/** @type {readonly object[]} */ rows) => lines(at("clock/legend", clockFor(rows)));
    const segment = "a segment: one visit to a step, at its step's shade within its kind of work";
    const blank = "a blank stretch within a bar: no visit of that run active; nothing is drawn there";
    assert.deepEqual(legend([one]), ["building", segment, blank]);
    const landed = { issue: 2, status: "landed", landed: { date: "2027-01-02" } };
    assert.deepEqual(legend([landed]), ["a run with no step times: its landing day only"]);
    const apart = run(3, [visit(day2("20:00"), day2("21:00"), { family: "planning" })]);
    assert.deepEqual(legend([one, landed, apart]), [
      "planning",
      "building",
      segment,
      blank,
      "the clock cut where no run was active, for every bar alike",
      "a run with no step times: its landing day only",
    ]);
    assert.ok(!keys(at("clock/all", clockFor([landed]))).includes("clock/all/axis"));
  });

  it("says so where no run can be placed, and how many are not drawn", () => {
    const none =
      "No run on this board has a step time or a landing date recorded: there is nothing to put on the clock yet.";
    assert.deepEqual(lines(clockFor([{ issue: 1 }])), [none]);
    assert.deepEqual(lines(clockFor([{ issue: 1, run: {} }, { issue: 2, run: {} }])), [
      `${none} 2 runs with no step times and no landing date, not drawn.`,
    ]);
    const clock = clockFor([run(1, [visit(day2("10:00"), day2("11:00"))]), { issue: 2, run: {} }]);
    assert.deepEqual(keys(clock), ["clock/lede", "clock/windows", "clock/legend", "clock/unplaced"]);
    assert.equal(wordsOf(at("clock/unplaced", clock)), "1 run with no step times and no landing date, not drawn");
  });

  it("puts the runs of two boards under their repositories", () => {
    const clock = clockOfTwo(
      [run(1, [visit(day2("12:00"), day2("13:00"))], { title: "A" })],
      [run(1, [visit(day2("10:00"), day2("11:00"))], { title: "B" })],
    );
    const all = at("clock/all", clock);
    assert.deepEqual(keys(all), [
      "clock/all/axis",
      "clock/all/repository/o/a",
      "clock/all/o/a#1",
      "clock/all/repository/o/b",
      "clock/all/o/b#1",
    ]);
    const rows = ["o/a#1", "o/b#1"].map((identity) => at(`clock/all/${identity}`, all));
    assert.deepEqual(rows.map((row) => [row.subject, "text" in row && row.text]), [
      ["o/a#1", "#1 A"],
      ["o/b#1", "#1 B"],
    ]);
    assert.deepEqual(at("clock/all/repository/o/b", all), {
      kind: "Text",
      key: "clock/all/repository/o/b",
      text: "b",
      role: "heading",
    });
  });

  it("opens on the most at once where asked", () => {
    const first = [run(1, [visit(day2("10:00"), day2("12:00"))])];
    const second = [run(1, [visit(day2("11:00"), day2("13:00"))])];
    /** @param {boolean} opensOnMost */
    const windows = (opensOnMost) => keys(at("clock/windows", clockOfTwo(first, second, { opensOnMost })));
    assert.deepEqual(windows(true), ["clock/most", "clock/all", "clock/days14"]);
    assert.deepEqual(windows(false), ["clock/all", "clock/days14", "clock/most"]);
  });

  it("cuts the clock only where no run of any group was active", () => {
    // The first run pauses for four hours, which is more than a piece joins; the second is at work through the pause.
    const paused = item(1, [visit(day2("10:00"), day2("11:00")), visit(day2("15:00"), day2("16:00"))]);
    const through = item(2, [visit(day2("10:30"), day2("15:30"))]);
    const place = boardOf({}).place;
    /** @param {import("../../../src/elements/types.js").BoardElement} clock */
    const pieces = (clock) => {
      const bar = at("clock/all/axis/bar", clock);
      const from = "clock/all/axis/".length;
      return "parts" in bar ? bar.parts.map(({ key, value }) => `${key.slice(from)}: ${value}`) : [];
    };
    const alone = clockOf([{ key: "a", items: [paused] }], place, WORDS);
    assert.deepEqual(pieces(alone), ["2027-01-02T09:45:00Z: 5400", "2027-01-02T14:45:00Z: 5400"]);
    assert.ok(keys(at("clock/legend", alone)).includes("clock/legend/cut"));
    const both = clockOf([{ key: "a", items: [paused] }, { key: "b", items: [through] }], place, WORDS);
    // One piece, from a quarter of an hour before the first start to as long after the last end: six and a half hours.
    assert.deepEqual(pieces(both), ["2027-01-02T09:45:00Z: 23400"]);
    assert.ok(!keys(at("clock/legend", both)).includes("clock/legend/cut"));
    assert.equal(total("clock/all/#1/on-the-clock/bar", both), 23400);
    assert.equal(total("clock/all/#2/on-the-clock/bar", both), 23400);
  });

  it("heads each group once in a window, before its first Row", () => {
    /** @param {number} number @param {string} hour */
    const at10 = (number, hour) => item(number, [visit(day2(`${hour}:00`), day2(`${hour}:30`))]);
    const groups = [
      { key: "units/a", heading: "First", items: [at10(1, "11"), at10(2, "10")] },
      { key: "own", items: [at10(3, "12")] },
      { key: "units/c", heading: "Third", items: [at10(4, "13"), at10(5, "14"), item(6, [])] },
    ];
    const clock = clockOf(groups, boardOf({}).place, WORDS);
    assert.deepEqual(keys(at("clock/all", clock)), [
      "clock/all/axis",
      "clock/all/units/a",
      "clock/all/#2",
      "clock/all/#1",
      "clock/all/#3",
      "clock/all/units/c",
      "clock/all/#4",
      "clock/all/#5",
    ]);
    assert.deepEqual(at("clock/all/units/c", clock), {
      kind: "Text",
      key: "clock/all/units/c",
      text: "Third",
      role: "heading",
    });
    assert.deepEqual(keys(at("clock/days14", clock)).filter((key) => !key.includes("#")), [
      "clock/days14/axis",
      "clock/days14/units/a",
      "clock/days14/units/c",
    ]);
    assert.equal(wordsOf(at("clock/unplaced", clock)), "1 run with no step times and no landing date, not drawn");
  });
});
