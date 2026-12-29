// Holds src/boards/flow.js: the days it draws, where each line, band, label and point stands, what it leaves undrawn,
// every day as a list, and what it takes from its setting. The items are those a work board's Rows make, drawn with the
// repository work board's setting where a case names no other.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { dayNumber, formatDay } from "../../../src/boards/calendar.js";
import { SMALL_FRAME, flowModel, flowOf, labelledDays } from "../../../src/boards/flow.js";
import { flowItems } from "../../../src/boards/runs/items.js";
import { FLOW } from "../../../src/boards/work-board/runs.js";
import { boardOf, modelOf } from "./runs/models.js";
import { at, elementsOf, keys, lines, wordsOf } from "./trees.js";

/** @typedef {import("../../../src/elements/types.js").BoardElement} BoardElement */

/** @typedef {import("../../../src/boards/flow.js").FlowSetting} FlowSetting */

/** @param {object} fields @param {FlowSetting} [setting]  the repository work board's when left out */
function flowFor(fields, setting = FLOW) {
  const { place } = boardOf(fields);
  return flowOf(modelFor(fields), setting, place);
}

/** @param {object} fields */
function modelFor(fields) {
  const { rows, generated, asOf } = modelOf(fields);
  return flowModel(flowItems(rows), generated?.day ?? asOf?.day);
}

/** @param {number} issue @param {string} created @param {string} [date] */
const filed = (issue, created, date) => ({
  issue,
  created,
  status: date === undefined ? "building" : "landed",
  landed: date === undefined ? undefined : { date },
});

/**
 * Where the axis's names stand for a number of days from a first day.
 * @param {number} first
 * @param {number} count
 * @param {number} [width]  how wide the axis is; the large drawing's, 522, when left out
 */
const labels = (first, count, width = 522) =>
  // The drawing's left edge is 32 pixels.
  labelledDays(first, count, (index) => 32 + Math.floor((width * (2 * index + 1)) / (2 * count)), width);

const THREE_DAYS = {
  generated: "2027-01-05T10:00:00Z",
  rows: [
    filed(1, "2027-01-01", "2027-01-03T23:59:00Z"),
    filed(2, "2027-01-01T08:00:00Z"),
    filed(3, "2027-01-03", "2027-01-04"),
  ],
};

describe("src/boards/flow.js", () => {
  it("counts what was filed and landed on each day, and to its end", () => {
    const { days, end } = modelFor(THREE_DAYS);
    assert.deepEqual(
      days.map((one) => [
        one.day,
        one.filed.map(({ number }) => number),
        one.landed.map(({ number }) => number),
        one.filedTotal,
        one.landedTotal,
      ]),
      [
        [dayNumber(2027, 1, 1), [1, 2], [], 2, 0],
        [dayNumber(2027, 1, 3), [3], [1], 3, 1],
        [dayNumber(2027, 1, 4), [], [3], 3, 2],
      ],
    );
    assert.equal(end, dayNumber(2027, 1, 5));
  });

  it("draws to the day it was made, else the tracker's, never before the last day recorded", () => {
    const rows = [filed(1, "2027-01-02")];
    /** @param {object} fields */
    const until = (fields) => wordsOf(at("flow/until", flowFor({ rows, ...fields })));
    const words = "no projection: the lines stop at the board's date, ";
    assert.equal(until({ generated: "2027-01-05", asOf: "2027-01-09" }), `${words}5 Jan 2027`);
    assert.equal(until({ generated: "today", asOf: "2027-01-09" }), `${words}9 Jan 2027`);
    assert.equal(until({ generated: "2027-01-01" }), `${words}2 Jan 2027`);
    assert.equal(until({}), `${words}2 Jan 2027`);
  });

  it("names every day of ten or fewer, the Mondays of 76 or fewer, else the first days of months", () => {
    // 2027-01-04 is a Monday.
    const monday = dayNumber(2027, 1, 4);
    assert.deepEqual(labels(monday, 1), [0]);
    assert.deepEqual(labels(monday, 7), [0, 1, 2, 3, 4, 5, 6]);
    assert.deepEqual(labels(monday, 10), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    assert.deepEqual(labels(monday, 11), [0, 7]);
    assert.deepEqual(labels(monday + 1, 11), [6]);
    assert.deepEqual(labels(monday, 76), [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70]);
    // 1 Feb and 1 Mar 2027 stand 28 and 56 days after 4 Jan.
    assert.deepEqual(labels(monday, 77), [28, 56]);
  });

  it("names by the width of the lines", () => {
    // 2026-12-14 is a Monday.
    const monday = dayNumber(2026, 12, 14);
    assert.deepEqual(labels(monday, 11, 538), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.deepEqual(labels(monday, 11, 522), [0, 7]);
    assert.deepEqual(labels(monday, 78, 538), [0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77]);
    // 1 Jan, 1 Feb and 1 Mar 2027.
    assert.deepEqual(labels(monday, 79, 538), [18, 49, 77]);
  });

  it("leaves out a day too near the last one named, and walks no further than its names", () => {
    assert.deepEqual(labels(dayNumber(2027, 1, 2), 80), [30, 58]);
    // Two years: the first days of the months stand some 21 px apart, so every third is named.
    assert.deepEqual(
      labels(dayNumber(2027, 1, 1), 730).slice(0, 4),
      [0, 90, 181, 273],
    );
    // Every year there is, 0 to 9999, in days: a handful of labels, found without walking over the days.
    const all = labels(dayNumber(0, 1, 1), 3_652_425);
    assert.ok(all.length > 8 && all.length < 12, String(all.length));
  });

  it("draws three days of counts in whole numbers", () => {
    const drawing = at("flow/drawing", flowFor(THREE_DAYS));
    assert.ok(drawing.kind === "Group");
    const { children = [], ...own } = drawing;
    assert.deepEqual(own, { kind: "Group", key: "flow/drawing", place: { kind: "canvas", width: 640, height: 196 } });
    // Five days: 84, 188, 293, 397 and 501; three filed at most: 10, 63, 116 and 170.
    /** @param {string} name */
    const drawn = (name) =>
      children
        .filter(({ key }) => key.startsWith(`flow/${name}/`) || key === `flow/${name}`)
        .map((element) => {
          const { x, y } = element.at ?? {};
          const points =
            "points" in element ? element.points?.map((point) => `${point.x},${point.y}`).join(" ") : undefined;
          const size = element.size === undefined ? "" : ` ${element.size.width}x${element.size.height}`;
          return `${element.key.slice(5)}: ${points ?? `${x},${y}${size} ${wordsOf(element)}`.trim()}`;
        });
    assert.deepEqual(drawn("grid"), [
      "grid/0: 32,170 554,170",
      "grid/1: 32,116 554,116",
      "grid/2: 32,63 554,63",
      "grid/3: 32,10 554,10",
      "grid/0/count: 0,162 0",
      "grid/1/count: 0,108 1",
      "grid/2/count: 0,55 2",
      "grid/3/count: 0,2 3",
    ]);
    assert.deepEqual(drawn("axis"), [
      "axis/2027-01-01: 84,170 84,174",
      "axis/2027-01-02: 188,170 188,174",
      "axis/2027-01-03: 293,170 293,174",
      "axis/2027-01-04: 397,170 397,174",
      "axis/2027-01-05: 501,170 501,174",
      "axis/2027-01-01/name: 64,176 1 Jan",
      "axis/2027-01-02/name: 168,176 2 Jan",
      "axis/2027-01-03/name: 273,176 3 Jan",
      "axis/2027-01-04/name: 377,176 4 Jan",
      "axis/2027-01-05/name: 481,176 5 Jan",
    ]);
    assert.deepEqual(drawn("band"), [
      "band/2027-01-01: 84,63 209x107",
      "band/2027-01-03: 293,10 104x106",
      "band/2027-01-04: 397,10 157x53",
    ]);
    assert.deepEqual(drawn("filed"), ["filed: 32,170 84,170 84,63 293,63 293,10 554,10"]);
    assert.deepEqual(drawn("landed"), ["landed: 32,170 293,170 293,116 397,116 397,63 554,63"]);
    assert.deepEqual(drawn("end"), [
      "end/filed: 560,2 opened 3",
      "end/landed: 560,55 landed 2",
      "end/open: 560,69 open 1",
    ]);
    assert.deepEqual(drawn("point"), [
      "point/2027-01-01/filed: 80,59 8x8",
      "point/2027-01-03/filed: 289,6 8x8",
      "point/2027-01-03/landed: 289,112 8x8",
      "point/2027-01-04/landed: 393,59 8x8",
    ]);
    assert.deepEqual(at("flow/point/2027-01-03/landed", drawing), {
      kind: "Box",
      key: "flow/point/2027-01-03/landed",
      tone: "plain",
      subject: "day:2027-01-03",
      at: { x: 289, y: 112 },
      size: { width: 8, height: 8 },
      action: { kind: "select", keys: ["day:2027-01-03", "o/r#3", "o/r#1"] },
      corners: "round",
    });
    const order = ["grid", "axis", "band", "filed", "landed", "end", "point"];
    const places = children.map(({ key }) => order.indexOf(key.split("/")[1] ?? ""));
    assert.deepEqual(places, places.toSorted((a, b) => a - b));
  });

  it("draws four lines of the grid or fewer above the foot, each at its count", () => {
    /** @param {number} most */
    const grid = (most) => {
      const rows = Array.from({ length: most }, (_, index) => filed(index + 1, "2027-01-01"));
      const drawing = at("flow/drawing", flowFor({ rows }));
      return keys(drawing)
        .filter((key) => key.startsWith("flow/grid/") && !key.endsWith("/count"))
        .map((key) => {
          const element = at(key, drawing);
          const heights = "points" in element ? element.points?.map(({ y }) => y) : undefined;
          const count = at(`${key}/count`, drawing);
          return `${wordsOf(count)} at ${count.at?.y}, its line at ${heights?.join(" and ")}`;
        });
    };
    assert.deepEqual(grid(4), [
      "0 at 162, its line at 170 and 170",
      "1 at 122, its line at 130 and 130",
      "2 at 82, its line at 90 and 90",
      "3 at 42, its line at 50 and 50",
      "4 at 2, its line at 10 and 10",
    ]);
    assert.deepEqual(grid(5), [
      "0 at 162, its line at 170 and 170",
      "2 at 98, its line at 106 and 106",
      "4 at 34, its line at 42 and 42",
    ]);
    assert.deepEqual(grid(9), ["0 at 162, its line at 170 and 170", "5 at 73, its line at 81 and 81"]);
    assert.deepEqual(grid(41), [
      "0 at 162, its line at 170 and 170",
      "20 at 83, its line at 91 and 91",
      "40 at 5, its line at 13 and 13",
    ]);
    assert.deepEqual(grid(2001), [
      "0 at 162, its line at 170 and 170",
      "1000 at 82, its line at 90 and 90",
      "2000 at 2, its line at 10 and 10",
    ]);
  });

  it("turns each line only at right angles, on days that share a pixel too", () => {
    // 731 days on 522 pixels: 30 and 31 Oct 2025, 302 and 303 days after the first, both stand at 248.
    const rows = [
      filed(1, "2025-01-01", "2025-01-11"),
      filed(2, "2025-10-30"),
      filed(3, "2025-01-02", "2025-10-31"),
    ];
    const drawing = at("flow/drawing", flowFor({ generated: "2027-01-01", rows }));
    /** @param {string} key */
    const points = (key) => {
      const element = at(key, drawing);
      return "points" in element ? element.points?.map(({ x, y }) => `${x},${y}`).join(" ") : undefined;
    };
    assert.equal(points("flow/filed"), "32,170 32,116 33,116 33,63 248,63 248,10 554,10");
    assert.equal(points("flow/landed"), "32,170 39,170 39,116 248,116 248,63 554,63");
    // The band of 30 Oct has no width, so it is left out; its point stays.
    assert.deepEqual(keys(drawing).filter((key) => key.startsWith("flow/band/")), [
      "flow/band/2025-01-01",
      "flow/band/2025-01-02",
      "flow/band/2025-01-11",
      "flow/band/2025-10-31",
    ]);
    assert.ok(keys(drawing).includes("flow/point/2025-10-30/filed"));
    // Both days file: the line goes up at their pixel once, past the first day's count.
    const both = at("flow/filed", flowFor({ generated: "2027-01-01", rows: [...rows, filed(4, "2025-10-31")] }));
    assert.deepEqual("points" in both && both.points?.slice(-3), [
      { x: 248, y: 90 },
      { x: 248, y: 10 },
      { x: 554, y: 10 },
    ]);
  });

  it("keeps the words at the lines' ends apart, and draws no band where nothing is open", () => {
    const flow = flowFor({ rows: [filed(1, "2027-01-01", "2027-01-01")] });
    const drawing = at("flow/drawing", flow);
    assert.deepEqual(at("flow/end/landed", drawing).at, { x: 560, y: 16 });
    assert.deepEqual(at("flow/end/open", drawing).at, { x: 560, y: 30 });
    assert.ok(!keys(drawing).some((key) => key.startsWith("flow/band/")));
    const both = at("flow/days/2027-01-01", flow);
    assert.deepEqual(both.action, { kind: "select", keys: ["day:2027-01-01", "o/r#1"] });
  });

  it("notes what is not drawn", () => {
    const base = filed(1, "2027-01-02");
    /** @param {...object} rows */
    const notes = (...rows) =>
      keys(flowFor({ rows: [base, ...rows] }))
        .filter((key) => key.startsWith("flow/notes/"))
        .map((key) => `${key.slice(11)}: ${wordsOf(at(key, flowFor({ rows: [base, ...rows] })))}`);
    assert.deepEqual(notes(), []);
    assert.deepEqual(notes({ issue: 2 }), ["unfiled: 1 issue with no recorded filing date, not drawn"]);
    const undated = { issue: 3, status: "landed", created: "2027-01-02" };
    const early = filed(4, "2027-01-02", "2027-01-01");
    assert.deepEqual(notes(undated), ["undated: 1 landing with no recorded date, not drawn"]);
    assert.deepEqual(notes(early), ["early: 1 landing dated before the issue's filing, not drawn"]);
    const why = "(cancelled, not planned, a duplicate, or a tracking issue closed with no merge of its own)";
    const closed = ["abandoned", "not-planned", "duplicate"].map((status, index) => ({ issue: 5 + index, status }));
    assert.deepEqual(notes(...closed, { issue: 9, closed: true, status: "landed" }), [
      `closed: 4 issues closed without landing ${why}, not drawn`,
    ]);
    // Both landings leave their issues filed and open.
    const { days } = modelFor({ rows: [undated, early] });
    assert.deepEqual(days.map(({ filedTotal, landedTotal }) => [filedTotal, landedTotal]), [[2, 0]]);
    assert.equal(notes({ issue: 2 }, undated, early, { issue: 5, closed: true }).length, 4);
  });

  it("says so where no issue has a filing day", () => {
    const none = "No issue on this board has a recorded filing date: there is nothing to draw yet.";
    assert.deepEqual(flowFor({ rows: [{ issue: 1 }, { issue: 2, closed: true }] }), {
      kind: "Group",
      key: "flow",
      children: [
        {
          kind: "Text",
          key: "flow/none",
          text:
            `${none} 1 issue with no recorded filing date, not drawn; 1 issue closed without landing (cancelled, not ` +
            "planned, a duplicate, or a tracking issue closed with no merge of its own), not drawn.",
        },
      ],
    });
  });

  it("explains the lines, the band and the points, and lists every day", () => {
    const flow = flowFor(THREE_DAYS);
    assert.deepEqual(keys(flow), ["flow/lede", "flow/drawing", "flow/legend", "flow/until", "flow/days"]);
    assert.deepEqual(lines(at("flow/legend", flow)), [
      "opened: the issues on this board, by the day each was filed",
      "landed: by the day each landed",
      "the band between the lines: issues on this board still open",
      "a point: a day something was filed or landed; select it for that day's issues",
    ]);
    assert.equal(at("flow/legend/opened/sample", flow).kind, "Line");
    const days = at("flow/days", flow);
    assert.equal("text" in days && days.text, "Every point as a list (3 days)");
    assert.deepEqual(lines(days), [
      "1 Jan 2027 Filed #1 #2 Open 2",
      "3 Jan 2027 Filed #3 Landed #1 Open 2",
      "4 Jan 2027 Landed #3 Open 1",
    ]);
  });

  it("draws the small frame over a span wider than its days", () => {
    const setting = {
      ...FLOW,
      frame: SMALL_FRAME,
      span: { first: dayNumber(2027, 1, 1), last: dayNumber(2027, 1, 10) },
    };
    const flow = flowFor({ rows: [filed(1, "2027-01-04", "2027-01-05")] }, setting);
    const drawing = at("flow/drawing", flow);
    assert.deepEqual("place" in drawing && drawing.place, { kind: "canvas", width: 640, height: 118 });
    assert.ok(!elementsOf(flow).some(({ key }) => key === "flow/end/open"));
    assert.ok(keys(drawing).includes("flow/end/landed"));
    /** @param {string} key */
    const points = (key) => {
      const element = at(key, drawing);
      return "points" in element ? element.points?.map(({ x, y }) => `${x},${y}`).join(" ") : undefined;
    };
    // Ten days of 538 pixels: the fourth stands at 220 and the fifth at 274.
    assert.equal(points("flow/filed"), "32,98 220,98 220,10 570,10");
    assert.equal(points("flow/landed"), "32,98 274,98 274,10 570,10");
    assert.equal(keys(drawing).filter((key) => key.startsWith("flow/axis/") && !key.endsWith("/name")).length, 10);
    assert.ok(wordsOf(at("flow/until", flow)).endsWith("10 Jan 2027"));
  });

  it("takes its keys, its words and its day's key from the setting", () => {
    const setting = {
      ...FLOW,
      key: "k",
      about: "about/o/r",
      dayKey: (/** @type {number} */ day) => `day:o/r:${formatDay(day)}`,
      lede: (/** @type {{ readonly end: number }} */ { end }) => `to ${formatDay(end)}`,
    };
    const flow = flowFor({ rows: [filed(1, "2027-01-04", "2027-01-05")] }, setting);
    assert.deepEqual(
      elementsOf(flow).filter(({ key }) => key !== "k" && !key.startsWith("k/")),
      [],
    );
    assert.equal(wordsOf(at("k/lede", flow)), "to 2027-01-05");
    for (const key of ["k/point/2027-01-04/filed", "k/days/2027-01-04"]) {
      const { subject, action } = at(key, flow);
      assert.equal(subject, "day:o/r:2027-01-04");
      assert.deepEqual(action, { kind: "select", keys: ["day:o/r:2027-01-04", "o/r#1"] });
    }
    assert.equal(wordsOf(at("k/none", flowFor({ rows: [] }, { ...setting, none: "nothing" }))), "nothing");
  });

  it("takes its noun, its words for the closed and its end's caption from the setting", () => {
    const setting = {
      ...FLOW,
      words: { one: "unit", opened: "the units here", closed: "dropped" },
      until: (/** @type {number} */ end) => `the lines stop on ${formatDay(end)}`,
    };
    /** @param {string} written */
    const on = (written) => ({ written, day: dayNumber(2027, 1, Number(written.slice(-2))) });
    const open = { isLanded: false, isClosed: false };
    const unfiled = { number: 2, ...open };
    const dropped = { number: 4, filed: on("2027-01-02"), isLanded: false, isClosed: true };
    const items = [
      { number: 1, filed: on("2027-01-02"), ...open },
      unfiled,
      { number: 3, filed: on("2027-01-02"), landed: on("2027-01-01"), isLanded: true, isClosed: false },
      dropped,
    ];
    const { place } = boardOf({});
    const flow = flowOf(flowModel(items, dayNumber(2027, 1, 4)), setting, place);
    assert.deepEqual(
      keys(flow)
        .filter((key) => key.startsWith("flow/notes/"))
        .map((key) => wordsOf(at(key, flow))),
      [
        "1 unit with no recorded filing date, not drawn",
        "1 landing dated before the unit's filing, not drawn",
        "1 unit dropped, not drawn",
      ],
    );
    assert.deepEqual(lines(at("flow/legend", flow)), [
      "opened: the units here, by the day each was filed",
      "landed: by the day each landed",
      "the band between the lines: units on this board still open",
      "a point: a day something was filed or landed; select it for that day's units",
    ]);
    assert.equal(wordsOf(at("flow/until", flow)), "the lines stop on 2027-01-04");
    // Where nothing can be drawn, the notes stand after the setting's words, in the same nouns.
    const none = flowOf(flowModel([unfiled, dropped]), setting, place);
    assert.equal(
      wordsOf(at("flow/none", none)),
      `${FLOW.none} 1 unit with no recorded filing date, not drawn; 1 unit dropped, not drawn.`,
    );
    const two = flowOf(flowModel([unfiled, unfiled, dropped, dropped]), setting, place);
    assert.equal(
      wordsOf(at("flow/none", two)),
      `${FLOW.none} 2 units with no recorded filing date, not drawn; 2 units dropped, not drawn.`,
    );
  });

  it("chooses an item of another repository by its own key", () => {
    const day = { written: "2027-01-02", day: dayNumber(2027, 1, 2) };
    const items = [
      { number: 5, repo: "o/lib", filed: day, landed: day, isLanded: true, isClosed: false },
      { number: 1, filed: day, isLanded: false, isClosed: false },
    ];
    const flow = flowOf(flowModel(items), FLOW, boardOf({}).place);
    const chosen = { kind: "select", keys: ["day:2027-01-02", "o/lib#5", "o/r#1"] };
    for (const key of ["flow/point/2027-01-02/filed", "flow/point/2027-01-02/landed", "flow/days/2027-01-02"]) {
      assert.deepEqual(at(key, flow).action, chosen, key);
    }
    assert.deepEqual(keys(at("flow/days/2027-01-02/filed", flow)), [
      "flow/days/2027-01-02/filed/o/lib#5",
      "flow/days/2027-01-02/filed/#1",
    ]);
    assert.deepEqual(lines(at("flow/days", flow)), ["2 Jan 2027 Filed lib#5 #1 Landed lib#5 Open 1"]);
  });
});
