// The Tab Run record of a tracking issue's board: its units' landed runs side by side, every run on one clock, and
// the units filed and landed day by day, each drawn by the module any board uses; and, for the inspector, a unit's
// run in its Row's entry, the entry of a run of a unit's own unit, and the entry of a day. An issue stands once
// among the runs, so that no two elements share a key. Every function here is pure.
import { Tab, Text } from "../../elements/elements.js";
import { dayWords } from "../calendar.js";
import { clockOf } from "../clock.js";
import { LARGE_FRAME, dayKey, flowModel, flowOf } from "../flow.js";
import { landedRunsOf } from "../landed-runs.js";
import { issueIdentity, issueLabel, selectionKey } from "../links.js";
import { table } from "../looks.js";
import { captionOf, issueChip, kept, lineOf, titleWords } from "../parts.js";
import { dayEntry, runParts } from "../run-entries.js";
import { timeOf } from "../run.js";
import { disclosed } from "./entry-parts.js";
import { isLandedState, isLeftForLater, rowState } from "./standing.js";
import { REVIEW_RESULTS } from "./states.js";
import { resultOf } from "./tiles.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { ClockGroup, ClockItem } from "../clock.js" */
/** @import { Flow, FlowItem, FlowSetting } from "../flow.js" */
/** @import { LandedRun, RunGroup } from "../landed-runs.js" */
/** @import { Issue } from "../parts.js" */
/** @import { RunItem } from "../run-entries.js" */
/** @import { Named, Review, Run } from "../types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {Model.Row & { readonly unit: Model.BoardUnit }} UnitRow  a Row that has a unit */
/**
 * A Row whose unit has an issue.
 * @typedef {Model.Row & {
 *   readonly unit: Model.BoardUnit & { readonly named: Named & { readonly issue: number } };
 * }} FiledRow
 */
/**
 * A run of the board: its issue's number, the record, and the Row of the unit it is the run of; or, for a run of a
 * unit's own unit, of, the Row of the unit whose list of runs names it.
 * @typedef {{
 *   readonly number: number;
 *   readonly run: Run;
 *   readonly row?: UnitRow;
 *   readonly of?: FiledRow;
 * }} UnitRun
 */

//region The runs of the board
/**
 * Whether a Row is a unit with an issue.
 * @param {Model.Row} row
 * @returns {row is FiledRow}
 */
function isFiled(row) {
  return row.unit?.named.issue !== undefined;
}

/**
 * Whether a unit has landed, by its state.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {boolean}
 */
function hasLanded(row, { standing }) {
  return isLandedState(rowState(row, standing));
}

/**
 * The runs of the board: the run of each unit with an issue, in the order of the Rows; and the runs of the units of
 * each unit that is itself a tracking issue, in the order of its list. An issue counts once, at its first place, a
 * unit of this board before any that only a list of runs names. A unit whose data has such a list is a heading, and
 * never a run.
 * @param {Model.Board} board
 * @returns {{
 *   readonly units: readonly FiledRow[];
 *   readonly own: readonly UnitRun[];
 *   readonly nested: readonly (readonly [FiledRow, readonly UnitRun[]])[];
 * }}  units, those with an issue; own, the units' own runs; nested, each unit with a list of runs, with its runs
 */
function unitRuns({ model, place }) {
  const units = model.rows.filter(isFiled);
  const seen = new Set(units.map(({ unit }) => issueIdentity(unit.named.issue, unit.named.repo, place.repo)));
  const own = units.flatMap((row) => {
    const { named, run, runs } = row.unit;
    return run === undefined || runs !== undefined ? [] : [{ number: named.issue, run, row }];
  });
  /** @type {(readonly [FiledRow, readonly UnitRun[]])[]} */
  const nested = [];
  for (const row of units) {
    const { runs } = row.unit;
    if (runs !== undefined) {
      const held = runs.flatMap(({ issue, run }) => {
        // The data has the number alone: the issue is of the board's own repository.
        const identity = issueIdentity(issue, undefined, place.repo);
        if (seen.has(identity)) {
          return [];
        }
        seen.add(identity);
        return [{ number: issue, run, of: row }];
      });
      nested.push([row, held]);
    }
  }
  return { units, own, nested };
}

/**
 * When a run merged, among others.
 * @param {Run} run
 * @returns {number | undefined}  whole seconds from 1970, the start of the day for a day alone; undefined where the
 *   record has no time for its merge
 */
function mergedAt(run) {
  return timeOf(run.merged, 0);
}

/**
 * Entries in the order of a time each has, one with none after them, in the order they were given.
 * @template T
 * @param {readonly T[]} entries
 * @param {(entry: T) => number | undefined} timeIn
 * @returns {readonly T[]}
 */
function byTime(entries, timeIn) {
  return entries
    .map((entry, index) => ({ entry, index, at: timeIn(entry) ?? Infinity }))
    .toSorted((first, second) => (first.at === second.at ? first.index - second.index : first.at - second.at))
    .map(({ entry }) => entry);
}
//endregion

//region How a run reads
/** What the Legend of the landed runs says of each result of a review. */
const MEANINGS = Object.freeze({
  pass: "a review's result, by its Quality Review number",
  minor: "a review's result, by its Quality Review number",
  other: "a review's result, by its Quality Review number",
  none: "a review recorded as running on a landed run: no verdict on record",
});

/** The results the Legend of the landed runs explains the slots by; a review not used keeps the Legend's own entry. */
const VERDICTS = table({
  pass: { ...REVIEW_RESULTS.pass, meaning: MEANINGS.pass },
  minor: { ...REVIEW_RESULTS.minor, meaning: MEANINGS.minor },
  other: { ...REVIEW_RESULTS.other, meaning: MEANINGS.other },
  running: REVIEW_RESULTS.running,
  none: { ...REVIEW_RESULTS.none, meaning: MEANINGS.none },
});

/** What this board says of its landed runs. */
const RECORD_SETTING = Object.freeze({
  verdicts: VERDICTS,
  unrecorded: "with no run record mirrored on this board",
});

/**
 * How a board reads the reviews of one run: by what each came to, with the route the review itself records, since a
 * unit's record holds no fixes to look for one in.
 * @param {boolean} over  whether the run is of a unit that has landed, or has merged
 * @returns {(review: Review) => import("../run.js").ReviewLook}  a review left running, or with no verdict on
 *   record, has none
 */
function lookIn(over) {
  return (review) => {
    const name = resultOf(review, { route: review.route, over });
    const { tone, word } = REVIEW_RESULTS[name];
    return Object.freeze({ name, word, tone, hasVerdict: name !== "running" && name !== "none" });
  };
}

/**
 * Whether a run is over: its unit has landed, or it has merged.
 * @param {UnitRun} one
 * @param {Model.Board} board
 * @returns {boolean}
 */
function isOver({ row, run }, board) {
  return (row !== undefined && hasLanded(row, board)) || run.merged !== undefined;
}

/**
 * A run's issue as the displays name it.
 * @param {UnitRun} one
 * @param {Model.Board} board
 * @returns {Issue & { readonly label: string }}  with its Row's name as its title; none for a run of a unit's unit,
 *   of which the data has the number alone
 */
function issueOf({ number, row }, { place }) {
  const repo = row?.unit.named.repo;
  return {
    number,
    ...(repo === undefined ? {} : { repo }),
    ...(row?.name === undefined ? {} : { title: row.name }),
    label: issueLabel(number, repo, place.repo),
  };
}

/**
 * A run as the inspector's entry reads it.
 * @param {UnitRun} one
 * @param {Model.Board} board
 * @returns {RunItem & { readonly run: Run }}  landed, when it merged; isLanded, by its unit's state, or for a run of
 *   a unit's unit by its merge; and isOpen while neither its unit has landed nor it has merged
 */
function runItem(one, board) {
  const { row, run } = one;
  const over = isOver(one, board);
  return {
    run,
    ...(run.merged === undefined ? {} : { landed: run.merged }),
    isLanded: row === undefined ? run.merged !== undefined : hasLanded(row, board),
    isOpen: !over,
    lookOf: lookIn(over),
  };
}

/**
 * A landed run, as the landed runs side by side take it.
 * @param {UnitRun} one
 * @param {Model.Board} board
 * @returns {LandedRun}
 */
function landedRun(one, board) {
  const { landed, lookOf, run } = runItem(one, board);
  return { ...issueOf(one, board), run, ...(landed === undefined ? {} : { landed }), lookOf };
}

/**
 * A run as the clock takes it: open while it goes on, and with no day of a landing, so that one with no timed visit
 * stands at its merge.
 * @param {UnitRun} one
 * @param {Model.Board} board
 * @returns {ClockItem}
 */
function clockItem(one, board) {
  return { ...issueOf(one, board), run: one.run, isOpen: runItem(one, board).isOpen };
}
//endregion

//region The three parts
/**
 * The landed runs in their groups, and the landed units with no record.
 * @param {ReturnType<typeof unitRuns>} runs  the runs of the board
 * @param {Model.Board} board
 * @returns {{ readonly groups: readonly RunGroup[]; readonly missing: readonly Issue[] }}  the units' own runs under
 *   this issue, those of the units that have landed; then a group for each unit with a list of runs, those with a
 *   time for their merge; a group's runs in the order they merged, and the groups in the order of their first; a
 *   group with no run is left out
 */
function landedGroups({ nested, own, units }, board) {
  const { model } = board;
  const title = model.title ?? model.issueTitle;
  /** @type {readonly (Omit<RunGroup, "entries"> & { readonly held: readonly UnitRun[] })[]} */
  const all = [
    {
      key: "own",
      heading: { number: model.issue, ...(title === undefined ? {} : { title }) },
      note: "its units' runs",
      held: own.filter(({ row }) => row !== undefined && hasLanded(row, board)),
    },
    ...nested.map(([row, held]) => {
      const { issue, repo } = row.unit.named;
      return {
        key: `units/${row.id}`,
        heading: {
          number: issue,
          ...(repo === undefined ? {} : { repo }),
          ...(row.name === undefined ? {} : { title: row.name }),
        },
        note: `a unit of #${model.issue} that is itself a tracking issue: its units' runs`,
        held: held.filter(({ run }) => mergedAt(run) !== undefined),
      };
    }),
  ];
  const groups = all
    .filter(({ held }) => held.length > 0)
    .map(({ held, ...group }) => ({ ...group, runs: byTime(held, ({ run }) => mergedAt(run)) }));
  return {
    groups: byTime(groups, ({ runs }) => runs.map(({ run }) => mergedAt(run))[0]).map(({ runs, ...group }) => ({
      ...group,
      entries: runs.map((one) => landedRun(one, board)),
    })),
    missing: units
      .filter((row) => hasLanded(row, board) && row.unit.run === undefined && row.unit.runs === undefined)
      .map(({ unit }) => ({
        number: unit.named.issue,
        ...(unit.named.repo === undefined ? {} : { repo: unit.named.repo }),
      })),
  };
}

/** What this board says of its clock. */
const CLOCK_SETTING = Object.freeze({
  lede:
    "Its units' runs on one clock, a bar each, a segment per visit; where no run was active the clock is cut for " +
    "every bar alike.",
  none: "No unit's run has a step time or a merge recorded yet: there is nothing to put on the clock.",
  opensOnMost: false,
});

/**
 * The runs of the clock in their groups: every unit's own run, landed or not, with no heading; and those of each unit
 * with a list of runs under that unit's number, issue and name.
 * @param {ReturnType<typeof unitRuns>} runs  the runs of the board
 * @param {Model.Board} board
 * @returns {readonly ClockGroup[]}
 */
function clockGroups({ nested, own }, board) {
  return [
    { key: "own", items: own.map((one) => clockItem(one, board)) },
    ...nested.map(([row, held]) => {
      const { n, named } = row.unit;
      const label = issueLabel(named.issue, named.repo, board.place.repo);
      const name = titleWords(row.name);
      return {
        key: `units/${row.id}`,
        heading: `${n === undefined ? "" : `${n}. `}${label}${name === undefined ? "" : ` ${name}`}`,
        items: held.map((one) => clockItem(one, board)),
      };
    }),
  ];
}

/**
 * The day the board shows: the latest among its run's last update, the start of the step its run stands at and the
 * last updates of its units' mirrors; with none of them, the day of its landing.
 * @param {Model.PlanBoard} model
 * @returns {number | undefined}  the day's number; undefined where none of them names a day
 */
function boardDay({ asBuilt, rows, run }) {
  const days = [run.updated, run.since, ...rows.map(({ unit }) => unit?.live?.updated)].flatMap(
    (moment) => moment?.day ?? [],
  );
  return days.length === 0 ? asBuilt?.date?.day : Math.max(...days);
}

/**
 * The units filed and landed, as the figure counts them: a unit with an issue each, in the order of the Rows.
 * @param {readonly FiledRow[]} units  those with an issue
 * @param {Model.Board} board
 * @returns {readonly FlowItem[]}  one that has landed by its state, or has a recorded day of its landing whatever its
 *   state, is landed; one that is dropped, deferred or left for later is closed, out of the figure
 */
function flowItems(units, board) {
  const { standing } = board;
  return units.map((row) => {
    const { dates, named, slug } = row.unit;
    const state = rowState(row, standing);
    const title = row.name ?? slug;
    return {
      number: named.issue,
      ...(named.repo === undefined ? {} : { repo: named.repo }),
      ...(title === undefined ? {} : { title }),
      ...(dates?.created === undefined ? {} : { filed: dates.created }),
      ...(dates?.landed === undefined ? {} : { landed: dates.landed }),
      isLanded: isLandedState(state) || dates?.landed?.day !== undefined,
      isClosed: state === "dropped" || state === "deferred" || isLeftForLater(row, standing),
    };
  });
}

/**
 * What this board says of the figure of its units filed and landed.
 * @param {number | undefined} shown  the day the board shows
 * @returns {FlowSetting}  its caption names the board's date where the lines end on it, else the last day recorded
 */
function flowSetting(shown) {
  return Object.freeze({
    key: "flow",
    about: "about/day",
    dayKey,
    frame: LARGE_FRAME,
    lede: () =>
      "The units on this board, filed and landed, day by day: the band between the two lines is the units still open.",
    none:
      "No unit on this board has a filing date mirrored from the repository work board: there is nothing to draw " +
      "yet.",
    kicker: "units on this board · one day",
    words: Object.freeze({
      one: "unit",
      opened: "the units on this board (issues on this board)",
      closed: "dropped, deferred or left for later",
    }),
    until: (end) =>
      end === shown
        ? `no projection: the lines stop at the board's date, ${dayWords(end)}`
        : `no projection: the lines stop at the last day recorded, ${dayWords(end)}`,
  });
}

/**
 * What the Tab, and the inspector's entries of its runs and its days, are drawn from, the same for all of them.
 * @param {Model.Board} board
 * @returns {{
 *   readonly landed: ReturnType<typeof landedGroups>;
 *   readonly clock: readonly ClockGroup[];
 *   readonly flow: Flow;
 *   readonly setting: FlowSetting;
 *   readonly nested: readonly UnitRun[];
 * } | undefined}  nested, the runs of the units' own units; undefined on an issue's board, and where none of the three
 *   parts has something to draw: no landed run with a record, no run with a timed visit, and no unit the figure
 *   counts with a filing day
 */
function recordOf(board) {
  const { model } = board;
  if (!model.tracking) {
    return undefined;
  }
  const runs = unitRuns(board);
  const landed = landedGroups(runs, board);
  const shown = boardDay(model);
  const flow = flowModel(flowItems(runs.units, board), shown);
  const nested = runs.nested.flatMap(([, held]) => held);
  const isTimed = [...runs.own, ...nested].some(({ run }) => run.visits.length > 0);
  return landed.groups.length > 0 || isTimed || flow.days.length > 0
    ? { landed, clock: clockGroups(runs, board), flow, setting: flowSetting(shown), nested }
    : undefined;
}
//endregion

//region The Tab and the inspector
/**
 * The Tab Run record: the landed runs side by side, where one stands or is missing, then the runs on one clock and
 * the units filed and landed, each of the two saying so in its own words where it has nothing.
 * @param {Model.Board} board
 * @returns {Types.TabElement | undefined}  undefined on an issue's board, and where none of the three has something
 *   to draw
 */
export function recordTab(board) {
  const record = recordOf(board);
  if (record === undefined) {
    return undefined;
  }
  const { place } = board;
  return Tab({
    key: "tab/record",
    text: "Run record",
    children: [
      ...landedRunsOf(record.landed, RECORD_SETTING, place),
      clockOf(record.clock, place, CLOCK_SETTING),
      flowOf(record.flow, record.setting, place),
    ],
  });
}

/**
 * The inspector's entries of the runs of the units' own units that the Tab draws: one that merged, or has a timed
 * visit. An issue that is a unit of this board has that unit's entry, and none of these.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  each chosen by its issue's key; empty where the Tab does not stand
 */
export function runEntries(board) {
  const { place } = board;
  return (recordOf(board)?.nested ?? [])
    .filter(({ run }) => mergedAt(run) !== undefined || run.visits.length > 0)
    .flatMap((one) => {
      const { number, of, run } = one;
      if (of === undefined) {
        return [];
      }
      const { issue, repo } = of.unit.named;
      const key = `about/run/${issueIdentity(number, undefined, place.repo)}`;
      const kicker =
        run.merged === undefined ? "a run, read from its issue board" : "a landed run, read from its issue board";
      return [
        Object.freeze({
          subject: selectionKey(place.repo, number),
          text: issueLabel(number, undefined, place.repo),
          children: Object.freeze(
            kept([
              captionOf(`${key}/kicker`, kicker),
              lineOf(`${key}/part-of`, [
                Text({ key: `${key}/part-of/words`, text: "a unit of" }),
                issueChip(`${key}/part-of/unit`, issue, repo, place),
              ]),
              ...runParts(key, runItem(one, board)),
            ]),
          ),
        }),
      ];
    });
}

/**
 * The inspector's entries of the days of the figure of the units filed and landed.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  empty where the Tab does not stand
 */
export function dayEntries(board) {
  const record = recordOf(board);
  return record === undefined ? [] : record.flow.days.map((day) => dayEntry(day, record.setting, board.place));
}

/**
 * A unit's run as its own board records it, for its Row's entry of the inspector.
 * @param {string} key  the part's
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  undefined on an issue's board, and for a Row that is no unit with a run
 */
export function landedRunPart(key, row, board) {
  const run = row.unit?.run;
  if (!board.model.tracking || !isUnit(row) || run === undefined) {
    return undefined;
  }
  // The entry reads the record and the unit's state alone, and nothing of its issue.
  const item = runItem({ number: row.unit.named.issue ?? 0, run, row }, board);
  return disclosed(key, "Its run, as its board records it", runParts(key, item));
}

/**
 * Whether a Row has a unit.
 * @param {Model.Row} row
 * @returns {row is UnitRow}
 */
function isUnit(row) {
  return row.unit !== undefined;
}
//endregion
