// The runs of one repository or of several on one clock: a bar each, a segment per visit, in windows of the whole
// record, of its last fourteen days and of the days around the moment most runs were at work at once, the runs of each
// repository together. The clock of a window is cut where no run was at work, for every bar alike, so every bar of a
// window has one length. A day is a day in UTC. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Bar, Disclosure, Group, Row, Tab, Text } from "../../elements/elements.js";
import { DAY_SECONDS, MAX_SECOND, MIN_SECOND, dayOfSecond, formatStamp, shortDayWords } from "../calendar.js";
import { issueIdentity, selectionKey } from "../links.js";
import { workLabel, workTone } from "../names.js";
import { captionOf, cellOf, kept, legendEntry, legendOf } from "../parts.js";
import { kindEntries, visitIdentity, visitWords } from "../visits.js";
import { counted, spanWords } from "../words.js";
import { issueWords } from "./row.js";
import { activeWords, timeOf, visitsOf } from "./run.js";
import { rowStatus } from "./states.js";

/** @import { BoardElement, Part, TabElement, Tone } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Row as Issue, Visit, WorkBoard } from "./types.js" */

const NOON = DAY_SECONDS / 2;
// Visits no farther apart than JOIN_SECONDS stand on one piece of the clock, which reaches PAD_SECONDS past them.
const JOIN_SECONDS = 90 * 60;
const PAD_SECONDS = 15 * 60;

//region The runs
/**
 * A run on the clock: repo, its repository; its visits, by start; and from and to, its first start and its last end, or
 * for a run with no visit the moment it landed.
 * @typedef {{
 *   readonly row: Issue;
 *   readonly repo: string;
 *   readonly visits: readonly Visit[];
 *   readonly from: number;
 *   readonly to: number;
 * }} ClockRun
 */

/**
 * When a run with no timed visit landed.
 * @param {Issue} row
 * @returns {number | undefined}  whole seconds from 1970, noon for a day alone; undefined where it is not recorded
 */
export function landedAt(row) {
  const isOver = ["landed", "merged"].includes(rowStatus(row));
  return timeOf(row.run?.merged, NOON) ?? (isOver ? timeOf(row.landed?.date, NOON) : undefined);
}

/**
 * What a board says of its clock: lede, its first line; none, what stands where no run can be placed; opensOnMost,
 * whether the window of the most runs at once stands first, where there is one; and headingOf, the words of a
 * repository's heading over its runs, left out for a clock with no headings.
 * @typedef {{
 *   readonly lede: string;
 *   readonly none: string;
 *   readonly opensOnMost: boolean;
 *   readonly headingOf?: (repo: string) => string;
 * }} ClockWords
 */

/**
 * The most runs at work at once: the first moment their count is highest, a run whose own visits overlap counted once.
 * @param {readonly ClockRun[]} runs
 * @returns {{ readonly count: number; readonly at: number }}
 */
function peakOf(runs) {
  const turns = runs
    .flatMap(({ visits }, run) =>
      visits
        .filter(({ from, to }) => to > from)
        .flatMap(({ from, to }) => [
          { at: from, change: 1, run },
          { at: to, change: -1, run },
        ]),
    )
    // At one moment the visits that end come before those that begin, so the two are not at work at once.
    .sort((a, b) => a.at - b.at || a.change - b.change);
  /** @type {Map<number, number>} */
  const open = new Map();
  let peak = { count: 0, at: 0 };
  for (const { at, change, run } of turns) {
    const visits = (open.get(run) ?? 0) + change;
    if (visits === 0) {
      open.delete(run);
    } else {
      open.set(run, visits);
    }
    if (open.size > peak.count) {
      peak = { count: open.size, at };
    }
  }
  return peak;
}

/**
 * The runs of the clock: the repositories in the order given, the runs of each in the order they started.
 * @param {readonly WorkBoard[]} models  each repository's
 * @returns {{
 *   readonly runs: readonly ClockRun[];
 *   readonly unplaced: number;
 *   readonly peak: { readonly count: number; readonly at: number };
 * }}  unplaced, how many have neither a timed visit nor a landing day; peak, the most at work at once and when
 */
export function clockRuns(models) {
  let unplaced = 0;
  const runs = models.flatMap(({ repo, rows }) => {
    const candidates = rows.filter(
      (row) =>
        row.chain === undefined &&
        (row.run !== undefined ||
          (["landed", "merged"].includes(rowStatus(row)) && row.landed?.date !== undefined)),
    );
    const placed = candidates.flatMap((row) => {
      const visits = visitsOf(row.run);
      const from = visits[0]?.from ?? landedAt(row);
      return from === undefined
        ? []
        : [{ row, repo, visits, from, to: visits.reduce((last, { to }) => Math.max(last, to), from) }];
    });
    unplaced += candidates.length - placed.length;
    return placed.sort((a, b) => a.from - b.from);
  });
  return { runs, unplaced, peak: peakOf(runs) };
}
//endregion

//region The windows
/**
 * A window of the clock: name, what its elements' keys hold; label, the text of its Tab; and its first and its last
 * moment, in whole seconds from 1970, both in it.
 * @typedef {{ readonly name: string; readonly label: string; readonly from: number; readonly to: number }} Window
 */
/**
 * A stretch of time from one moment to another, in whole seconds from 1970.
 * @typedef {{ readonly from: number; readonly to: number }} Span
 */

/**
 * The windows of the clock, the one of the most at once last.
 * @param {ReturnType<typeof clockRuns>} args  the runs of the clock, at least one, which gives runs and peak
 * @returns {readonly Window[]}
 */
function windowsOf({ runs, peak }) {
  const from = runs.reduce((first, run) => Math.min(first, run.from), MAX_SECOND);
  const to = runs.reduce((last, run) => Math.max(last, run.to), MIN_SECOND);
  const day = dayOfSecond(peak.at);
  return [
    { name: "all", label: "Whole record", from, to },
    { name: "days14", label: "Last 14 days", from: Math.max(from, to - 14 * DAY_SECONDS), to },
    ...(peak.count < 2
      ? []
      : [
          {
            name: "most",
            label: `Most at once (${peak.count}, ${shortDayWords(day)})`,
            from: (day - 1) * DAY_SECONDS + NOON,
            to: (day + 1) * DAY_SECONDS + NOON,
          },
        ]),
  ];
}

/**
 * Whether a span of time touches a window.
 * @param {Span} args  the span, which gives from and to
 * @param {Window} window
 * @returns {boolean}
 */
function touches({ from, to }, window) {
  return from <= window.to && to >= window.from;
}

/**
 * A visit cut to a window.
 * @param {Visit} args  the visit, which gives from and to
 * @param {Window} window
 * @returns {Span}
 */
function cutTo({ from, to }, window) {
  return { from: Math.max(from, window.from), to: Math.min(to, window.to) };
}

/**
 * The pieces of a window's clock: the stretches some run was at work in, those little apart joined, each with some time
 * on either side.
 * @param {readonly ClockRun[]} runs  those in the window
 * @param {Window} window
 * @returns {readonly Span[]}  in order, none touching another
 */
function piecesOf(runs, window) {
  const cuts = runs
    .flatMap(({ visits }) => visits.filter((visit) => touches(visit, window)).map((visit) => cutTo(visit, window)))
    .sort((a, b) => a.from - b.from || a.to - b.to);
  /** @type {{ from: number; to: number }[]} */
  const joined = [];
  for (const { from, to } of cuts) {
    const last = joined.at(-1);
    if (last !== undefined && from - last.to <= JOIN_SECONDS) {
      last.to = Math.max(last.to, to);
    } else {
      joined.push({ from, to });
    }
  }
  return joined.map(({ from, to }) => ({
    from: Math.max(MIN_SECOND, from - PAD_SECONDS),
    to: Math.min(MAX_SECOND, to + PAD_SECONDS),
  }));
}

/**
 * The parts of a run's bar in a window: its visits, each where it stands on the clock, and the blanks between them.
 * @param {ClockRun} args  the run, one with a visit in the window, which gives visits
 * @param {Window} window
 * @param {readonly Span[]} pieces
 * @param {string} key  the bar's
 * @returns {readonly Part[]}  their values the length of the clock
 */
function barParts({ visits }, window, pieces, key) {
  /**
   * The place of a moment on the clock, in seconds from its left end.
   * @param {number} moment
   */
  const placeOf = (moment) =>
    pieces.reduce((sum, { from, to }) => sum + Math.max(0, Math.min(moment, to) - from), 0);
  /** @type {Part[]} */
  const parts = [];
  let end = 0;
  let blank = `${key}/before`;
  /** @param {number} until */
  const addBlank = (until) => {
    if (until > end) {
      parts.push({ key: blank, value: until - end, tone: "background" });
      end = until;
    }
  };
  for (const visit of visits.filter((one) => touches(one, window))) {
    const { from, to } = cutTo(visit, window);
    addBlank(placeOf(from));
    // A visit that began before those before it ended begins where they end.
    const until = Math.max(end, placeOf(to));
    parts.push({
      key: `${key}/${visitIdentity(visit)}`,
      value: until - end,
      text: `${visitWords(visit)}: ${spanWords(visit.to - visit.from)}`,
      tone: workTone(visit.family, visit.shade),
    });
    end = until;
    blank = `${key}/${visitIdentity(visit)}/after`;
  }
  addBlank(placeOf(MAX_SECOND));
  return parts;
}
//endregion

//region The elements
/**
 * The axis of a window: its pieces as a bar, and when each begins and ends.
 * @param {string} key
 * @param {readonly Span[]} pieces
 * @returns {BoardElement | undefined}  undefined for a window with none
 */
function axisOf(key, pieces) {
  if (pieces.length === 0) {
    return undefined;
  }
  const parts = pieces.map(({ from, to }, index) => ({
    key: `${key}/${formatStamp(from)}`,
    value: to - from,
    text: String(index + 1),
    tone: /** @type {Tone} */ (index % 2 === 0 ? "neutral" : "strong-neutral"),
  }));
  const rows = pieces.map(({ from, to }, index) => {
    const row = `${key}/pieces/${formatStamp(from)}`;
    return Row({
      key: row,
      text: String(index + 1),
      children: kept([
        cellOf(`${row}/from`, "From", [Text({ key: `${row}/from/time`, time: formatStamp(from) })]),
        cellOf(`${row}/to`, "To", [Text({ key: `${row}/to/time`, time: formatStamp(to) })]),
      ]),
    });
  });
  const text = `When each piece begins and ends (${counted(pieces.length, "piece")})`;
  return Group({
    key,
    children: [Bar({ key: `${key}/bar`, parts }), Disclosure({ key: `${key}/pieces`, text, children: rows })],
  });
}

/**
 * The Row of a run in a window.
 * @param {ClockRun} run
 * @param {Window} window
 * @param {readonly Span[]} pieces
 * @param {Place} place
 * @returns {BoardElement}
 */
function runRow(run, window, pieces, place) {
  const { row, repo, visits, from } = run;
  const key = `clock/${window.name}/${issueIdentity(row.issue, repo, place.repo)}`;
  const subject = selectionKey(repo, row.issue);
  const bar = `${key}/on-the-clock`;
  const cells =
    visits.length === 0
      ? [
          cellOf(bar, "On the clock", [
            Text({
              key: `${bar}/none`,
              text: `landed ${shortDayWords(dayOfSecond(from))} · no step times recorded`,
            }),
          ]),
        ]
      : [
          cellOf(`${key}/active`, "Active", [
            Text({ key: `${key}/active/span`, text: activeWords(row.run, rowStatus(row)) }),
          ]),
          cellOf(bar, "On the clock", [Bar({ key: `${bar}/bar`, parts: barParts(run, window, pieces, `${bar}/bar`) })]),
        ];
  return Row({ key, subject, action: select({ keys: [subject] }), text: issueWords(row), children: kept(cells) });
}

/**
 * The Tab of a window: its axis, a Row for each run in it, under the heading of the run's repository where the clock
 * has headings, and how many runs stand outside it.
 * @param {Window} window
 * @param {readonly ClockRun[]} inside  the runs in the window
 * @param {readonly Span[]} pieces
 * @param {number} outside  how many runs are not in it
 * @param {Place} place
 * @param {ClockWords["headingOf"]} headingOf
 * @returns {TabElement}
 */
function windowTab(window, inside, pieces, outside, place, headingOf) {
  const key = `clock/${window.name}`;
  const rows = inside.flatMap((run, index) => {
    const row = runRow(run, window, pieces, place);
    return headingOf === undefined || run.repo === inside[index - 1]?.repo
      ? [row]
      : [Text({ key: `${key}/repository/${run.repo}`, text: headingOf(run.repo), role: "heading" }), row];
  });
  return Tab({
    key,
    text: window.label,
    children: kept([
      axisOf(`${key}/axis`, pieces),
      ...rows,
      captionOf(`${key}/outside`, outside === 0 ? undefined : `${counted(outside, "run")} outside this window`),
    ]),
  });
}

/**
 * The Legend of the clock.
 * @param {readonly ClockRun[]} runs
 * @param {boolean} isCut  whether a window's clock has two pieces or more
 * @returns {BoardElement | undefined}
 */
function clockLegend(runs, isCut) {
  const key = "clock/legend";
  const visits = runs.flatMap((run) => run.visits);
  /** @type {readonly (readonly [string, boolean, string])[]} */
  const entries = [
    ["segment", visits.length > 0, "a segment: one visit to a step, at its step's shade within its kind of work"],
    [
      "blank",
      visits.length > 0,
      "a blank stretch within a bar: no visit of that run active; nothing is drawn there",
    ],
    ["cut", isCut, "the clock cut where no run was active, for every bar alike"],
    [
      "no-times",
      runs.some((run) => run.visits.length === 0),
      "a run with no step times: its landing day only",
    ],
  ];
  return legendOf(key, undefined, [
    ...kindEntries(key, visits, workLabel),
    ...entries.map(([name, drawn, words]) => (drawn ? legendEntry(`${key}/${name}`, [], words) : undefined)),
  ]);
}

/**
 * The runs on one clock.
 * @param {readonly WorkBoard[]} models  each repository's, in the board's order
 * @param {Place} place
 * @param {ClockWords} words
 * @returns {BoardElement}  a Group of one line of words where no run can be placed
 */
export function clockOf(models, place, { lede, none, opensOnMost, headingOf }) {
  const clock = clockRuns(models);
  const { runs, unplaced } = clock;
  const note =
    unplaced === 0 ? undefined : `${counted(unplaced, "run")} with no step times and no landing date, not drawn`;
  if (runs.length === 0) {
    return Group({
      key: "clock",
      children: [Text({ key: "clock/none", text: note === undefined ? none : `${none} ${note}.` })],
    });
  }
  const standing = windowsOf(clock);
  const isFirst = (/** @type {Window} */ { name }) => opensOnMost && name === "most";
  const ordered = [...standing.filter(isFirst), ...standing.filter((window) => !isFirst(window))];
  const windows = ordered.map((window) => {
    const inside = runs.filter(({ visits, from, to }) =>
      visits.length === 0 ? touches({ from, to }, window) : visits.some((visit) => touches(visit, window)),
    );
    return { window, inside, pieces: piecesOf(inside, window) };
  });
  return Group({
    key: "clock",
    children: kept([
      Text({ key: "clock/lede", text: lede }),
      Group({
        key: "clock/windows",
        children: windows.map(({ window, inside, pieces }) =>
          windowTab(window, inside, pieces, runs.length - inside.length, place, headingOf),
        ),
      }),
      clockLegend(runs, windows.some(({ pieces }) => pieces.length > 1)),
      captionOf("clock/unplaced", note),
    ]),
  });
}
//endregion
