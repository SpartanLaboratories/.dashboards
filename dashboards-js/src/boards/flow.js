// The cumulative flow of some work: the issues or the units of a board filed and landed, day by day, as two step lines
// with the work still open between them, drawn on a canvas in whole numbers, with its Legend, what it leaves undrawn
// and every day as a list. Its keys, its size, its axis and its words are its setting's, so that one board can hold
// several flows and each kind of board names what it counts. A day is a day in UTC. Every function here is pure, and
// the drawing costs no more than its days and its labels, however many days lie between them.
import { select } from "../elements/actions.js";
import { Box, Disclosure, Group, Line, Row, Text } from "../elements/elements.js";
import { canvas } from "../elements/placements.js";
import { dateOfDay, dayNumber, dayWords, formatDay, shortDayWords, weekdayOfDay } from "./calendar.js";
import { selectionKey } from "./links.js";
import { captionOf, cellOf, chipsOf, kept, legendEntry, legendOf, sampleBox } from "./parts.js";
import { counted } from "./words.js";

/** @import { Action, BoardElement, GroupElement, Point, Tone } from "../elements/types.js" */
/** @import { Issue, Place } from "./parts.js" */
/** @import { Moment } from "./reading.js" */

//region The model
/**
 * What the flow counts: an issue; filed and landed, the days it was filed and landed on; isLanded, whether it has
 * landed; and isClosed, whether it is closed without landing, so that it is out of the figure whatever its days.
 * @typedef {Issue & {
 *   readonly filed?: Moment | undefined;
 *   readonly landed?: Moment | undefined;
 *   readonly isLanded: boolean;
 *   readonly isClosed: boolean;
 * }} FlowItem
 */
/**
 * A day something was filed or landed on, by its number: the items of each, and the totals filed and landed to its
 * end.
 * @typedef {{
 *   readonly day: number;
 *   readonly filed: readonly FlowItem[];
 *   readonly landed: readonly FlowItem[];
 *   readonly filedTotal: number;
 *   readonly landedTotal: number;
 * }} FlowDay
 */
/**
 * What the flow draws: its days, in order; end, the last day drawn; and how many items it leaves out, or draws as open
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
/**
 * The size of a drawing in pixels: the canvas's width and height; right, where the lines end; foot, the height of no
 * issue; and open, whether the count of the open issues is written at the lines' end.
 * @typedef {Readonly<{ width: number, height: number, right: number, foot: number, open: boolean }>} FlowFrame
 */
/**
 * What one figure is drawn with: key, what its elements' keys begin with; about, what the keys of its days' entries in
 * the inspector begin with; dayKey, a day's selection key; frame; span, the first and the last day of its axis, where
 * several figures share one; lede; none, what stands where nothing can be drawn; kicker, the first line of a day's
 * entry in the inspector; words, what the figure calls what it counts: one, the noun of a count, its plural with an s,
 * opened, what its Legend says is filed, and closed, what the note on those closed says after their count; and until,
 * the caption of the figure's end, by the last day of its axis.
 * @typedef {Readonly<{
 *   key: string,
 *   about: string,
 *   dayKey: (day: number) => string,
 *   frame: FlowFrame,
 *   span?: Readonly<{ first: number, last: number }>,
 *   lede: (flow: Flow) => string,
 *   none: string,
 *   kicker: string,
 *   words: Readonly<{ one: string, opened: string, closed: string }>,
 *   until: (end: number) => string,
 * }>} FlowSetting
 */

/** The size of the one figure of a board. @type {FlowFrame} */
export const LARGE_FRAME = Object.freeze({ width: 640, height: 196, right: 554, foot: 170, open: true });
/** The size of a figure that stands among several. @type {FlowFrame} */
export const SMALL_FRAME = Object.freeze({ width: 640, height: 118, right: 570, foot: 98, open: false });

/**
 * The flow of some issues or units: those filed and those landed on each day.
 * @param {readonly FlowItem[]} items
 * @param {number} [boardDay]  the day the board shows, by its number. The flow ends on it, or on the last day recorded
 *   where that is later or boardDay is left out
 * @returns {Flow}  its days empty where nothing that counts has a filing day: an item closed without landing does not
 *   count
 */
export function flowModel(items, boardDay) {
  /** @type {Map<number, { readonly filed: FlowItem[]; readonly landed: FlowItem[] }>} */
  const byDay = new Map();
  /** @param {number} day */
  const dayOf = (day) => {
    const held = byDay.get(day) ?? { filed: [], landed: [] };
    byDay.set(day, held);
    return held;
  };
  let [unfiled, undated, early, closed] = [0, 0, 0, 0];
  for (const item of items) {
    const filedOn = item.filed?.day;
    const landedOn = item.landed?.day;
    // An item is counted once: as closed without landing, whatever its dates; else as unfiled, with no filing day;
    // else it is drawn on its filing day. A landing with no day, or with one before the filing, leaves its item drawn
    // as open.
    if (item.isClosed) {
      closed += 1;
    } else if (filedOn === undefined) {
      unfiled += 1;
    } else {
      dayOf(filedOn).filed.push(item);
      if (!item.isLanded) {
        continue;
      }
      if (landedOn === undefined) {
        undated += 1;
      } else if (landedOn < filedOn) {
        early += 1;
      } else {
        dayOf(landedOn).landed.push(item);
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
  const end = Math.max(last, boardDay ?? last);
  return Object.freeze({ days: Object.freeze(days), end, unfiled, undated, early, closed });
}

/**
 * What the flow leaves undrawn, in words, each by its name.
 * @param {Flow} args  the flow, which gives unfiled, undated, early and closed
 * @param {FlowSetting["words"]} words  which gives one, the noun of what is counted, and closed
 * @returns {readonly (readonly [string, string])[]}  those whose count is over 0
 */
function notesOf({ unfiled, undated, early, closed }, { one, closed: closedWords }) {
  /** @type {readonly (readonly [string, number, string, string])[]} */
  const notes = [
    ["unfiled", unfiled, one, "with no recorded filing date"],
    ["undated", undated, "landing", "with no recorded date"],
    ["early", early, "landing", `dated before the ${one}'s filing`],
    ["closed", closed, one, closedWords],
  ];
  return notes.flatMap(([name, count, noun, words]) =>
    count > 0 ? [/** @type {const} */ ([name, `${counted(count, noun)} ${words}, not drawn`])] : [],
  );
}

/**
 * The selection key of a day on a board of one repository.
 * @param {number} day  its number
 * @returns {string}  day:<date>
 */
export function dayKey(day) {
  return `day:${formatDay(day)}`;
}

/**
 * The action that selects a day and its issues, those filed first, each once.
 * @param {FlowDay} args  the day, which gives day, filed and landed
 * @param {string} own  the repository of an issue that names none
 * @param {FlowSetting["dayKey"]} dayKey
 * @returns {Action}
 */
function selectDay({ day, filed, landed }, own, dayKey) {
  const issues = new Set([...filed, ...landed].map(({ number, repo }) => selectionKey(repo ?? own, number)));
  return select({ keys: [dayKey(day), ...issues] });
}
//endregion

//region The drawing
// Where the lines of a drawing begin and the height of the most issues filed, in the pixels of every frame. What is
// left of LEFT holds the counts, right of a frame's right edge the lines' totals, below its foot the days.
const LEFT = 32;
const TOP = 10;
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
 * The days the axis names: every day where each has a label's width, the Mondays where a week has, else the first days
 * of the months; the first day where that gives none; none that stands too near the one before it.
 * @param {number} first  the first day's number
 * @param {number} count  how many days are drawn
 * @param {(index: number) => number} x  where a day stands, by its place from 0
 * @param {number} width  how wide the days stand in all, in pixels
 * @returns {readonly number[]}  their places from 0
 */
export function labelledDays(first, count, x, width) {
  /**
   * The first day at or after one that the axis may name.
   * @param {number} index
   */
  const candidate = (index) => {
    if (count <= Math.floor(width / LABEL_WIDTH)) {
      return index;
    }
    if (count <= Math.floor((width * 7) / LABEL_WIDTH)) {
      // The days to the next Monday, 0 on a Monday: a weekday counts from Sunday, so a Monday is 1.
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
    let next = index + Math.max(1, Math.floor(((LABEL_WIDTH - 1) * count) / width));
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
 * @param {FlowFrame} frame
 * @returns {readonly Point[]}  the corners alone: no point twice in a row and none between two on its own line
 */
function stepPoints(days, total, x, y, frame) {
  const points = [{ x: LEFT, y: frame.foot }];
  let height = frame.foot;
  for (const day of days) {
    const next = y(total(day));
    points.push({ x: x(day.day), y: height }, { x: x(day.day), y: next });
    height = next;
  }
  points.push({ x: frame.right, y: height });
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
 * @param {FlowSetting} setting
 * @param {string} repo  the repository of an issue that names none
 * @returns {GroupElement}
 */
function drawingOf({ days, end }, setting, repo) {
  const { key, dayKey, frame } = setting;
  const { right, foot } = frame;
  const { first, last } = setting.span ?? { first: days[0]?.day ?? end, last: end };
  const count = last - first + 1;
  const { filedTotal, landedTotal } = days.at(-1) ?? { filedTotal: 0, landedTotal: 0 };
  const most = Math.max(1, filedTotal);
  // The days share the width evenly, and each stands at the centre of its slot, half a slot past the slot's start,
  // rounded down to a whole pixel.
  /** @param {number} index */
  const placeX = (index) => LEFT + Math.floor(((right - LEFT) * (2 * index + 1)) / (2 * count));
  /** @param {number} day */
  const x = (day) => placeX(day - first);
  /** @param {number} value */
  const y = (value) => TOP + Math.floor(((foot - TOP) * (most - value)) / most);
  /** @param {string} name @param {Tone} tone @param {readonly Point[]} points */
  const line = (name, tone, points) => Line({ key: `${key}/${name}`, tone, at: CORNER, points });
  /** @param {string} name @param {string} text @param {Point} at @param {"caption" | "label"} role */
  const words = (name, text, at, role) => Text({ key: `${key}/${name}`, at, text, role });

  const step = gridStep(most);
  const grid = Array.from({ length: Math.floor(most / step) + 1 }, (_, index) => index * step);
  const labelled = labelledDays(first, count, placeX, right - LEFT).map((index) => first + index);
  const bands = days.flatMap(({ day, filedTotal: filed, landedTotal: landed }, index) => {
    const next = days[index + 1];
    const width = (next === undefined ? right : x(next.day)) - x(day);
    const height = y(landed) - y(filed);
    return width < 1 || height < 1
      ? []
      : [Box({ key: `${key}/band/${formatDay(day)}`, at: { x: x(day), y: y(filed) }, size: { width, height } })];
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
              key: `${key}/point/${formatDay(day.day)}/${name}`,
              tone,
              subject: dayKey(day.day),
              // A point of 8 by 8, its middle on the line.
              at: { x: x(day.day) - 4, y: y(total) - 4 },
              size: { width: 8, height: 8 },
              action: selectDay(day, repo, dayKey),
              corners: "round",
            }),
          ],
    );
  });
  return Group({
    key: `${key}/drawing`,
    place: canvas({ width: frame.width, height: frame.height }),
    children: [
      ...grid.map((value) =>
        line(`grid/${value}`, "neutral", [
          { x: LEFT, y: y(value) },
          { x: right, y: y(value) },
        ]),
      ),
      ...grid.map((value) =>
        // A count stands with its middle at its line.
        words(`grid/${value}/count`, String(value), { x: 0, y: Math.max(0, y(value) - 8) }, "caption"),
      ),
      ...labelled.map((day) =>
        // A stroke of 4 below the foot marks a day.
        line(`axis/${formatDay(day)}`, "neutral", [
          { x: x(day), y: foot },
          { x: x(day), y: foot + 4 },
        ]),
      ),
      ...labelled.map((day) => {
        // The day's name begins 20 to the left of its stroke, about half its width, and 6 below the foot.
        const at = { x: Math.max(0, x(day) - 20), y: foot + 6 };
        return words(`axis/${formatDay(day)}/name`, shortDayWords(day), at, "caption");
      }),
      ...bands,
      line("filed", "strong-neutral", stepPoints(days, (day) => day.filedTotal, x, y, frame)),
      line("landed", "plain", stepPoints(days, (day) => day.landedTotal, x, y, frame)),
      words("end/filed", `opened ${filedTotal}`, { x: right + 6, y: filedAt }, "label"),
      words("end/landed", `landed ${landedTotal}`, { x: right + 6, y: landedAt }, "label"),
      ...(frame.open
        ? [words("end/open", `open ${filedTotal - landedTotal}`, { x: right + 6, y: landedAt + 14 }, "label")]
        : []),
      ...points,
    ],
  });
}
//endregion

//region Beside the drawing
/**
 * The Legend of the drawing.
 * @param {string} key
 * @param {FlowSetting["words"]} words  which gives one, the noun of what is counted, and opened
 * @returns {BoardElement | undefined}
 */
function flowLegend(key, { one, opened }) {
  /** @type {readonly (readonly [string, (key: string) => BoardElement, string])[]} */
  const entries = [
    [
      "opened",
      (sample) => Line({ key: sample, tone: "strong-neutral" }),
      `opened: ${opened}, by the day each was filed`,
    ],
    ["landed", (sample) => Line({ key: sample, tone: "plain" }), "landed: by the day each landed"],
    [
      "band",
      (sample) => sampleBox(sample, "neutral"),
      `the band between the lines: ${one}s on this board still open`,
    ],
    [
      "point",
      (sample) => sampleBox(sample, "strong-neutral", { corners: "round" }),
      `a point: a day something was filed or landed; select it for that day's ${one}s`,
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
 * @param {FlowSetting} setting
 * @param {Place} place
 * @returns {BoardElement}
 */
function daysList(days, setting, place) {
  const list = `${setting.key}/days`;
  const rows = days.map((flowDay) => {
    const { day, filed, landed, filedTotal, landedTotal } = flowDay;
    const key = `${list}/${formatDay(day)}`;
    return Row({
      key,
      subject: setting.dayKey(day),
      action: selectDay(flowDay, place.repo, setting.dayKey),
      text: dayWords(day),
      children: kept([
        cellOf(`${key}/filed`, "Filed", chipsOf(`${key}/filed`, filed, place)),
        cellOf(`${key}/landed`, "Landed", chipsOf(`${key}/landed`, landed, place)),
        cellOf(`${key}/open`, "Open", [Text({ key: `${key}/open/count`, text: String(filedTotal - landedTotal) })]),
      ]),
    });
  });
  return Disclosure({
    key: list,
    text: `Every point as a list (${counted(days.length, "day")})`,
    children: rows,
  });
}
//endregion

/**
 * The cumulative flow as a figure.
 * @param {Flow} flow
 * @param {FlowSetting} setting
 * @param {Place} place  the place of its issues: one that names no repository is of the place's
 * @returns {GroupElement}  a Group of one line of words where nothing that counts has a filing day: an item closed
 *   without landing does not count
 */
export function flowOf(flow, setting, place) {
  const { key } = setting;
  const notes = notesOf(flow, setting.words);
  if (flow.days.length === 0) {
    const text = notes.length === 0 ? setting.none : `${setting.none} ${notes.map(([, words]) => words).join("; ")}.`;
    return Group({ key, children: [Text({ key: `${key}/none`, text })] });
  }
  const last = setting.span?.last ?? flow.end;
  return Group({
    key,
    children: kept([
      Text({ key: `${key}/lede`, text: setting.lede(flow) }),
      drawingOf(flow, setting, place.repo),
      flowLegend(`${key}/legend`, setting.words),
      ...notes.map(([name, words]) => captionOf(`${key}/notes/${name}`, words)),
      captionOf(`${key}/until`, setting.until(last)),
      daysList(flow.days, setting, place),
    ]),
  });
}
