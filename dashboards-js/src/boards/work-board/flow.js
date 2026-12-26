// The cumulative flow of a repository work board: its issues filed and landed, day by day, as two step lines with the
// work still open between them, drawn on a canvas in whole numbers, with its Legend, what it leaves undrawn and every
// day as a list. A day is a day in UTC. Every function here is pure, and the drawing costs no more than its days and
// its labels, however many days lie between them.
import { select } from "../../elements/actions.js";
import { Box, Disclosure, Group, Line, Row, Text } from "../../elements/elements.js";
import { canvas } from "../../elements/placements.js";
import { dateOfDay, dayNumber, dayWords, formatDay, shortDayWords, weekdayOfDay } from "../calendar.js";
import { selectionKey } from "../links.js";
import { captionOf, cellOf, chipsOf, kept, legendEntry, legendOf, sampleBox } from "../parts.js";
import { counted } from "../words.js";
import { asIssue } from "./row.js";
import { rowStatus } from "./states.js";

/** @import { Action, BoardElement, GroupElement, Point, Tone } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Row as Issue, WorkBoard } from "./types.js" */

//region The model
/**
 * A day something was filed or landed on, by its number: the issues of each, and the totals filed and landed to its
 * end.
 * @typedef {{
 *   readonly day: number;
 *   readonly filed: readonly Issue[];
 *   readonly landed: readonly Issue[];
 *   readonly filedTotal: number;
 *   readonly landedTotal: number;
 * }} FlowDay
 */
/**
 * What the flow draws: its days, in order; end, the last day drawn; and how many issues it leaves out, or draws as open
 * though they landed.
 * @typedef {{
 *   readonly days: readonly FlowDay[];
 *   readonly end: number;
 *   readonly unfiled: number;
 *   readonly undated: number;
 *   readonly early: number;
 *   readonly closed: number;
 * }} Flow
 */

const CLOSED = Object.freeze(["abandoned", "not-planned", "duplicate"]);

/**
 * The flow of a board.
 * @param {WorkBoard} args  the board's model, which gives rows, generated and asOf
 * @returns {Flow}  its days empty where no issue has a filing day
 */
export function flowModel({ rows, generated, asOf }) {
  /** @type {Map<number, { readonly filed: Issue[]; readonly landed: Issue[] }>} */
  const byDay = new Map();
  /** @param {number} day */
  const dayOf = (day) => {
    const held = byDay.get(day) ?? { filed: [], landed: [] };
    byDay.set(day, held);
    return held;
  };
  let [unfiled, undated, early, closed] = [0, 0, 0, 0];
  for (const row of rows) {
    const status = rowStatus(row);
    const filedOn = row.created?.day;
    const landedOn = row.landed?.date?.day;
    // An issue is counted once: as closed without landing, whatever its dates; else as unfiled, with no filing day;
    // else it is drawn on its filing day. A landing with no day, or with one before the filing, leaves its issue drawn
    // as open.
    if (row.closed || CLOSED.includes(status)) {
      closed += 1;
    } else if (filedOn === undefined) {
      unfiled += 1;
    } else {
      dayOf(filedOn).filed.push(row);
      if (status !== "landed") {
        continue;
      }
      if (landedOn === undefined) {
        undated += 1;
      } else if (landedOn < filedOn) {
        early += 1;
      } else {
        dayOf(landedOn).landed.push(row);
      }
    }
  }
  let [filedTotal, landedTotal] = [0, 0];
  const days = [...byDay]
    .sort(([first], [second]) => first - second)
    .map(([day, held]) => {
      filedTotal += held.filed.length;
      landedTotal += held.landed.length;
      return Object.freeze({ day, ...held, filedTotal, landedTotal });
    });
  const last = days.at(-1)?.day ?? 0;
  const end = Math.max(last, generated?.day ?? asOf?.day ?? last);
  return Object.freeze({ days: Object.freeze(days), end, unfiled, undated, early, closed });
}

/**
 * What the flow leaves undrawn, in words, each by its name.
 * @param {Flow} args  the flow, which gives unfiled, undated, early and closed
 * @returns {readonly (readonly [string, string])[]}  those whose count is over 0
 */
function notesOf({ unfiled, undated, early, closed }) {
  const why = "(cancelled, not planned, a duplicate, or a tracking issue closed with no merge of its own)";
  /** @type {readonly (readonly [string, number, string, string])[]} */
  const notes = [
    ["unfiled", unfiled, "issue", "with no recorded filing date"],
    ["undated", undated, "landing", "with no recorded date"],
    ["early", early, "landing", "dated before the issue's filing"],
    ["closed", closed, "issue", `closed without landing ${why}`],
  ];
  return notes.flatMap(([name, count, noun, words]) =>
    count > 0 ? [/** @type {const} */ ([name, `${counted(count, noun)} ${words}, not drawn`])] : [],
  );
}

/**
 * The selection key of a day.
 * @param {number} day  its number
 * @returns {string}  day:<date>
 */
export function dayKey(day) {
  return `day:${formatDay(day)}`;
}

/**
 * The action that selects a day and its issues, those filed first, each once.
 * @param {FlowDay} args  the day, which gives day, filed and landed
 * @param {string} repo  the board's repository
 * @returns {Action}
 */
function selectDay({ day, filed, landed }, repo) {
  const issues = new Set([...filed, ...landed].map(({ issue }) => selectionKey(repo, issue)));
  return select({ keys: [dayKey(day), ...issues] });
}
//endregion

//region The drawing
// The drawing's canvas in pixels: its size, the edges the lines run between, and the heights of the most issues filed
// and of none. What is left of LEFT holds the counts, right of RIGHT the lines' totals, below FOOT the days.
const WIDTH = 640;
const HEIGHT = 196;
const LEFT = 32;
const RIGHT = 554;
const TOP = 10;
const FOOT = 170;
// How far apart two labels' days stand at least.
const LABEL_WIDTH = 48;
// Every Line stands at the canvas's own corner, its points in the canvas's numbers.
const CORNER = Object.freeze({ x: 0, y: 0 });

/**
 * The distance between two lines of the grid: the first of its steps that gives four or fewer above the foot.
 * @param {number} most  the most issues filed
 * @returns {number}
 */
function gridStep(most) {
  // Past 2,000 issues the lines stand 1,000 apart, however many that makes.
  return [1, 2, 5, 10, 20, 50, 100, 200, 500].find((step) => most / step <= 4) ?? 1000;
}

/**
 * The days the axis names: every day of ten or fewer, the Mondays of 76 or fewer, else the first days of the months;
 * the first day where that gives none; none that stands too near the one before it.
 * @param {number} first  the first day's number
 * @param {number} count  how many days are drawn
 * @param {(index: number) => number} x  where a day stands, by its place from 0
 * @returns {readonly number[]}  their places from 0
 */
export function labelledDays(first, count, x) {
  /**
   * The first day at or after one that the axis may name.
   * @param {number} index
   */
  const candidate = (index) => {
    if (count <= 10) {
      return index;
    }
    if (count <= 76) {
      return index + ((8 - weekdayOfDay(first + index)) % 7);
    }
    const { year, month, day } = dateOfDay(first + index);
    if (day === 1) {
      return index;
    }
    return (month === 12 ? dayNumber(year + 1, 1, 1) : dayNumber(year, month + 1, 1)) - first;
  };
  /** @type {number[]} */
  const labelled = [];
  let index = candidate(0);
  while (index < count) {
    labelled.push(index);
    // The first day far enough past this one: no nearer than its places allow, then held to x.
    let next = index + Math.max(1, Math.floor(((LABEL_WIDTH - 1) * count) / (RIGHT - LEFT)));
    while (next < count && x(next) < x(index) + LABEL_WIDTH) {
      next += 1;
    }
    index = candidate(next);
  }
  return labelled.length === 0 ? [0] : labelled;
}

/**
 * The points of a step line: from the foot at the left, a corner at each day its total changes, to the right end.
 * @param {readonly FlowDay[]} days
 * @param {(day: FlowDay) => number} total
 * @param {(day: number) => number} x
 * @param {(value: number) => number} y
 * @returns {readonly Point[]}  the corners alone: no point twice in a row and none between two on its own line
 */
function stepPoints(days, total, x, y) {
  const points = [{ x: LEFT, y: FOOT }];
  let height = FOOT;
  for (const day of days) {
    const next = y(total(day));
    points.push({ x: x(day.day), y: height }, { x: x(day.day), y: next });
    height = next;
  }
  points.push({ x: RIGHT, y: height });
  // Days that share a pixel give a point twice, so those go before the points the line only passes through.
  const places = points.filter(({ x: left, y: top }, index) => {
    const before = points[index - 1];
    return before === undefined || before.x !== left || before.y !== top;
  });
  return places.filter((point, index) => {
    const before = places[index - 1];
    const after = places[index + 1];
    if (before === undefined || after === undefined) {
      return true;
    }
    const level = before.y === point.y && point.y === after.y;
    const upright = before.x === point.x && point.x === after.x;
    return !level && !upright;
  });
}

/**
 * The drawing: the grid and the axis, the band, the two lines with what they end at, and a point for each day's
 * filings and landings.
 * @param {Flow} args  the flow, one with a day, which gives days and end
 * @param {string} repo  the board's repository
 * @returns {GroupElement}
 */
function drawingOf({ days, end }, repo) {
  const first = days[0]?.day ?? end;
  const count = end - first + 1;
  const { filedTotal, landedTotal } = days.at(-1) ?? { filedTotal: 0, landedTotal: 0 };
  const most = Math.max(1, filedTotal);
  /** @param {number} index */
  const placeX = (index) => LEFT + Math.floor(((RIGHT - LEFT) * (2 * index + 1)) / (2 * count));
  /** @param {number} day */
  const x = (day) => placeX(day - first);
  /** @param {number} value */
  const y = (value) => TOP + Math.floor(((FOOT - TOP) * (most - value)) / most);
  /** @param {string} key @param {Tone} tone @param {readonly Point[]} points */
  const line = (key, tone, points) => Line({ key, tone, at: CORNER, points });
  /** @param {string} key @param {string} text @param {Point} at @param {"caption" | "label"} role */
  const words = (key, text, at, role) => Text({ key, at, text, role });

  const step = gridStep(most);
  const grid = Array.from({ length: Math.floor(most / step) + 1 }, (_, index) => index * step);
  const labelled = labelledDays(first, count, placeX).map((index) => first + index);
  const bands = days.flatMap(({ day, filedTotal: filed, landedTotal: landed }, index) => {
    const next = days[index + 1];
    const width = (next === undefined ? RIGHT : x(next.day)) - x(day);
    const height = y(landed) - y(filed);
    return width < 1 || height < 1
      ? []
      : [Box({ key: `flow/band/${formatDay(day)}`, at: { x: x(day), y: y(filed) }, size: { width, height } })];
  });
  // A total stands 8 above its line's end, half the height of a line of words, and each total 14 below the last at
  // least.
  const filedAt = Math.max(0, y(filedTotal) - 8);
  const landedAt = Math.max(y(landedTotal) - 8, filedAt + 14);
  const points = days.flatMap((day) => {
    /** @type {readonly (readonly [string, Tone, number, number])[]} */
    const lines = [
      ["filed", "strong-neutral", day.filed.length, day.filedTotal],
      ["landed", "plain", day.landed.length, day.landedTotal],
    ];
    return lines.flatMap(([name, tone, onDay, total]) =>
      onDay === 0
        ? []
        : [
            Box({
              key: `flow/point/${formatDay(day.day)}/${name}`,
              tone,
              subject: dayKey(day.day),
              // A point of 8 by 8, its middle on the line.
              at: { x: x(day.day) - 4, y: y(total) - 4 },
              size: { width: 8, height: 8 },
              action: selectDay(day, repo),
              corners: "round",
            }),
          ],
    );
  });
  return Group({
    key: "flow/drawing",
    place: canvas({ width: WIDTH, height: HEIGHT }),
    children: [
      ...grid.map((value) =>
        line(`flow/grid/${value}`, "neutral", [
          { x: LEFT, y: y(value) },
          { x: RIGHT, y: y(value) },
        ]),
      ),
      ...grid.map((value) =>
        // A count stands with its middle at its line.
        words(`flow/grid/${value}/count`, String(value), { x: 0, y: Math.max(0, y(value) - 8) }, "caption"),
      ),
      ...labelled.map((day) =>
        // A stroke of 4 below the foot marks a day.
        line(`flow/axis/${formatDay(day)}`, "neutral", [
          { x: x(day), y: FOOT },
          { x: x(day), y: FOOT + 4 },
        ]),
      ),
      ...labelled.map((day) => {
        // The day's name begins 20 to the left of its stroke, about half its width, and 6 below the foot.
        const at = { x: Math.max(0, x(day) - 20), y: FOOT + 6 };
        return words(`flow/axis/${formatDay(day)}/name`, shortDayWords(day), at, "caption");
      }),
      ...bands,
      line("flow/filed", "strong-neutral", stepPoints(days, (day) => day.filedTotal, x, y)),
      line("flow/landed", "plain", stepPoints(days, (day) => day.landedTotal, x, y)),
      words("flow/end/filed", `opened ${filedTotal}`, { x: RIGHT + 6, y: filedAt }, "label"),
      words("flow/end/landed", `landed ${landedTotal}`, { x: RIGHT + 6, y: landedAt }, "label"),
      words("flow/end/open", `open ${filedTotal - landedTotal}`, { x: RIGHT + 6, y: landedAt + 14 }, "label"),
      ...points,
    ],
  });
}
//endregion

//region Beside the drawing
/**
 * The Legend of the drawing.
 * @returns {BoardElement | undefined}
 */
function flowLegend() {
  const key = "flow/legend";
  /** @type {readonly (readonly [string, (key: string) => BoardElement, string])[]} */
  const entries = [
    [
      "opened",
      (sample) => Line({ key: sample, tone: "strong-neutral" }),
      "opened: the issues on this board, by the day each was filed",
    ],
    ["landed", (sample) => Line({ key: sample, tone: "plain" }), "landed: by the day each landed"],
    ["band", (sample) => sampleBox(sample, "neutral"), "the band between the lines: issues on this board still open"],
    [
      "point",
      (sample) => sampleBox(sample, "strong-neutral", { corners: "round" }),
      "a point: a day something was filed or landed; select it for that day's issues",
    ],
  ];
  return legendOf(
    key,
    undefined,
    entries.map(([name, sample, words]) => legendEntry(`${key}/${name}`, [sample(`${key}/${name}/sample`)], words)),
  );
}

/**
 * Every day of the drawing as a list.
 * @param {readonly FlowDay[]} days
 * @param {Place} place
 * @returns {BoardElement}
 */
function daysList(days, place) {
  const rows = days.map((flowDay) => {
    const { day, filed, landed, filedTotal, landedTotal } = flowDay;
    const key = `flow/days/${formatDay(day)}`;
    return Row({
      key,
      subject: dayKey(day),
      action: selectDay(flowDay, place.repo),
      text: dayWords(day),
      children: kept([
        cellOf(`${key}/filed`, "Filed", chipsOf(`${key}/filed`, filed.map(asIssue), place)),
        cellOf(`${key}/landed`, "Landed", chipsOf(`${key}/landed`, landed.map(asIssue), place)),
        cellOf(`${key}/open`, "Open", [Text({ key: `${key}/open/count`, text: String(filedTotal - landedTotal) })]),
      ]),
    });
  });
  return Disclosure({
    key: "flow/days",
    text: `Every point as a list (${counted(days.length, "day")})`,
    children: rows,
  });
}
//endregion

/**
 * The cumulative flow.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {GroupElement | undefined}  a Group of one line of words where no issue has a filing day; undefined for a
 *   board with no Row
 */
export function flowOf(model, place) {
  if (model.rows.length === 0) {
    return undefined;
  }
  const flow = flowModel(model);
  const notes = notesOf(flow);
  if (flow.days.length === 0) {
    const none = "No issue on this board has a recorded filing date: there is nothing to draw yet.";
    const text = notes.length === 0 ? none : `${none} ${notes.map(([, words]) => words).join("; ")}.`;
    return Group({ key: "flow", children: [Text({ key: "flow/none", text })] });
  }
  const lede =
    "The issues on this board, filed and landed, day by day: the band between the two lines is the work still open.";
  return Group({
    key: "flow",
    children: kept([
      Text({ key: "flow/lede", text: lede }),
      drawingOf(flow, model.repo),
      flowLegend(),
      ...notes.map(([name, words]) => captionOf(`flow/notes/${name}`, words)),
      captionOf("flow/until", `no projection: the lines stop at the board's date, ${dayWords(flow.end)}`),
      daysList(flow.days, place),
    ]),
  });
}
