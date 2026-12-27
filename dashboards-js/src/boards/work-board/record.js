// The Tab Run record of a repository work board: its landed runs side by side, a Row each, grouped by the issue each is
// part of in the order they landed, with their Timelines as shares or in hours on one scale; and below them the runs
// on one clock. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Bar, Group, Row, Switch, Tab, Text, Timeline } from "../../elements/elements.js";
import { selectionKey } from "../links.js";
import { asBuiltParts, namesOf } from "../looks.js";
import {
  boxEntry,
  captionOf,
  cellOf,
  chipsOf,
  kept,
  legendEntry,
  legendOf,
  lineOf,
  momentText,
  referenceLine,
  titleLine,
} from "../parts.js";
import { VERDICTS } from "../reviews.js";
import { kindEntries, visitParts } from "../visits.js";
import { counted, spanWords } from "../words.js";
import { clockOf } from "../runs/clock.js";
import { byNumber, parentsOf } from "../runs/forest.js";
import { asIssue, issueWords } from "../runs/row.js";
import {
  activeSeconds,
  asBuiltBar,
  reviewSlots,
  timeOf,
  visitsOf,
} from "../runs/run.js";
import { rowStatus, verdictOf } from "../runs/states.js";

/** @import { BoardElement, TabElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Verdict } from "../reviews.js" */
/** @import * as Model from "../runs/types.js" */

//region The entries
/**
 * A landed run: the Row it is of, what the board records of it, and at, when it landed, in whole seconds from 1970,
 * left out where no day is recorded.
 * @typedef {{ readonly row: Model.Row; readonly run: Model.Run; readonly at?: number }} Entry
 */
/**
 * The landed runs that are part of one issue: parent, its number, left out for the runs that are part of none; and
 * above, the number of another issue that one is part of itself.
 * @typedef {{ readonly parent?: number; readonly above?: number; readonly entries: readonly Entry[] }} RunGroup
 */

/**
 * The landed runs of a board, grouped by the issue each is part of, and those with no record.
 * @param {Model.WorkBoard} model
 * @returns {{ readonly groups: readonly RunGroup[]; readonly missing: readonly Model.Row[] }}  the runs of a group in
 *   the order they landed, and the groups by their first run; missing, the landed Rows with a board, no chain and no
 *   run
 */
export function landedRuns(model) {
  const parentOf = parentsOf(model);
  const landed = model.rows
    .map((row, index) => ({ row, order: row.order ?? index }))
    .filter(({ row }) => rowStatus(row) === "landed");
  /** @type {Map<number | undefined, (Entry & { readonly order: number })[]>} */
  const byParent = new Map();
  for (const { row, order } of landed) {
    const { run } = row;
    if (run === undefined) {
      continue;
    }
    // A landing with a day alone stands at the start of that day.
    const at = timeOf(run.merged ?? row.landed?.date, 0);
    const parent = parentOf(row.issue);
    const held = byParent.get(parent) ?? [];
    held.push({ row, run, order, ...(at === undefined ? {} : { at }) });
    byParent.set(parent, held);
  }
  const groups = [...byParent]
    .map(([parent, entries]) => {
      const above = parent === undefined ? undefined : parentOf(parent);
      return {
        ...(parent === undefined ? {} : { parent }),
        ...(above === undefined || above === parent ? {} : { above }),
        entries: entries.sort((a, b) => byNumber(a.at, b.at) || a.order - b.order || a.row.issue - b.row.issue),
      };
    })
    .sort((a, b) => byNumber(a.entries[0]?.at, b.entries[0]?.at));
  const missing = landed
    .map(({ row }) => row)
    .filter(({ board, chain, run }) => board !== undefined && chain === undefined && run === undefined);
  return { groups, missing };
}

/**
 * The title of an issue the runs are part of.
 * @param {Model.WorkBoard} args  the board's model, which gives rows, roadmap and groups
 * @param {number} number
 * @returns {string | undefined}  its Row's, else its roadmap entry's, else that of an item of the board's own
 *   repository, else its group's
 */
function parentTitle({ rows, roadmap, groups }, number) {
  /** @param {readonly { readonly issue?: number; readonly title?: string; readonly repo?: string }[]} issues */
  const titleIn = (issues) =>
    issues.find(({ issue, repo, title }) => issue === number && repo === undefined && title !== undefined)?.title;
  return titleIn(rows) ?? titleIn(roadmap) ?? titleIn(roadmap.flatMap(({ items }) => items)) ?? titleIn(groups);
}
//endregion

//region The Rows
/**
 * What the length of a run's bar stands for: shares, every bar at full width and each visit a share of its own run; or
 * hours, every bar on one scale that the longest run sets.
 * @typedef {"shares" | "hours"} Scale
 */
/**
 * The longest active time, and the most reviews, of the runs in view.
 * @typedef {{ readonly longest: number; readonly slots: number }} Most
 */

/**
 * What the Cell of a run's times holds: its visits, each as long as its share of the run or on one scale of hours,
 * and their sum.
 * @param {Model.Run} run
 * @param {string} key
 * @param {Scale} scale
 * @param {number} longest  the longest active time of the runs in view
 * @returns {readonly BoardElement[]}
 */
function timesOf(run, key, scale, longest) {
  const visits = visitsOf(run);
  if (visits.length === 0) {
    return [Text({ key: `${key}/none`, text: "no step times recorded" })];
  }
  const active = activeSeconds(run);
  const bar = `${key}/bar`;
  const parts = visitParts(visits, bar);
  const rest = /** @type {const} */ ({ key: `${bar}/rest`, value: longest - active, tone: "background" });
  const drawn =
    scale === "shares"
      ? Timeline({ key: bar, parts })
      : Bar({ key: bar, parts: active < longest ? [...parts, rest] : parts });
  const untimed = `${counted(run.untimed, "visit")} with no time recorded, not summed`;
  return [
    drawn,
    Text({ key: `${key}/span`, text: spanWords(active) }),
    ...(run.untimed > 0 ? [Text({ key: `${key}/untimed`, text: untimed })] : []),
  ];
}

/**
 * The Row of a landed run.
 * @param {Entry} args  the entry, which gives row and run
 * @param {Scale} scale
 * @param {Most} most
 * @param {Place} place
 * @returns {BoardElement}
 */
function runRow({ row, run }, scale, most, place) {
  const key = `record/${scale}/#${row.issue}`;
  const subject = selectionKey(place.repo, row.issue);
  const landed = row.landed?.date ?? run.merged;
  return Row({
    key,
    subject,
    action: select({ keys: [subject] }),
    text: issueWords(row),
    children: kept([
      cellOf(`${key}/rows`, "Rows", [Text({ key: `${key}/rows/count`, text: String(run.rows ?? "—") })]),
      cellOf(`${key}/landed`, "Landed", [momentText(`${key}/landed/day`, landed ?? { written: "not recorded" })]),
      cellOf(`${key}/timeline`, "Timeline · active time", timesOf(run, `${key}/timeline`, scale, most.longest)),
      cellOf(`${key}/as-built`, "As built", asBuiltBar(run, `${key}/as-built`)),
      cellOf(
        `${key}/reviews`,
        "Quality Reviews · findings",
        reviewSlots(run, row, `${key}/reviews`, most.slots),
      ),
    ]),
  });
}

/**
 * The landed runs that are part of one issue, under its title.
 * @param {RunGroup} args  the group, which gives parent, above and entries
 * @param {Scale} scale
 * @param {Most} most
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement}
 */
function groupOf({ parent, above, entries }, scale, most, model, place) {
  const key = `record/${scale}/group/${parent === undefined ? "none" : `#${parent}`}`;
  const heading =
    parent === undefined
      ? Text({ key: `${key}/title`, text: "Not part of a tracking issue", role: "heading" })
      : titleLine(`${key}/title`, { number: parent, title: parentTitle(model, parent) }, place, { role: "heading" });
  return Group({
    key,
    children: kept([
      heading,
      referenceLine(`${key}/part-of`, "part of", above, place),
      captionOf(`${key}/count`, counted(entries.length, "landed run")),
      ...entries.map((entry) => runRow(entry, scale, most, place)),
    ]),
  });
}
//endregion

//region The Legend
/** @type {Readonly<Record<Verdict, string>>} */
const VERDICT_MEANINGS = Object.freeze({
  approved: "a review's verdict, by its Quality Review number",
  "changes-requested": "a review's verdict, by its Quality Review number",
  running: "the review running now",
  none: "a review recorded as running on a landed run: no verdict on record",
});

/**
 * The Legend of what the Rows drew.
 * @param {readonly Entry[]} entries
 * @param {number} slots  the most reviews of any of the runs
 * @returns {BoardElement | undefined}
 */
function recordLegend(entries, slots) {
  const key = "record/legend";
  /** @param {string} name @param {boolean} drawn @param {string} words */
  const wordsAlone = (name, drawn, words) => (drawn ? legendEntry(`${key}/${name}`, [], words) : undefined);
  const visits = entries.flatMap(({ run }) => visitsOf(run));
  const timed = entries.filter(({ run }) => run.visits.length > 0);
  const states = asBuiltParts(
    // Each state once, whatever its counts, so that the parts come in the order the bars have.
    [...new Set(entries.flatMap(({ run }) => asBuiltParts(run.asBuilt).map(({ state }) => state)))].map((state) => [
      state,
      1,
    ]),
  );
  const verdicts = new Set(entries.flatMap(({ row, run }) => run.qa.map((review) => verdictOf(row, review))));
  return legendOf(key, undefined, [
    ...kindEntries(key, visits, (kind) => kind),
    wordsAlone(
      "timeline",
      timed.length > 0,
      "a Timeline: the run's timed step visits in order, each in its kind of work's colour at its step's shade, as " +
        "on its issue board's Timeline Tile; its figure their sum",
    ),
    wordsAlone(
      "no-times",
      timed.length < entries.length,
      '"no step times recorded": the run\'s board records no times for its steps, so no bar is drawn',
    ),
    wordsAlone(
      "untimed",
      timed.some(({ run }) => run.untimed > 0),
      '"with no time recorded, not summed": visits its board records without both times, left out of the bar and its ' +
        "figure",
    ),
    ...states.map(({ state, glyph, word, tone, planned }) =>
      boxEntry(
        `${key}/as-built-${state}`,
        { tone, planned: planned === true },
        `${glyph} ${word}: the run's Rows in that as-built state, counted under the ShareBar`,
      ),
    ),
    ...namesOf(VERDICTS)
      .filter((verdict) => verdicts.has(verdict))
      .map((verdict) => {
        const { glyph, word, tone, planned } = VERDICTS[verdict];
        const look = { tone, planned: planned === true };
        return boxEntry(`${key}/verdict-${verdict}`, look, `${glyph} ${word}: ${VERDICT_MEANINGS[verdict]}`);
      }),
    entries.some(({ run }) => run.qa.length > 0 && run.qa.length < slots)
      ? boxEntry(
          `${key}/unused`,
          { tone: "neutral", planned: true },
          "a review not used: the run had fewer passes than the most in view",
        )
      : undefined,
    wordsAlone(
      "switch",
      true,
      "the Switch: shares, each Timeline full width and its mix compared, or hours on one scale, the longest run " +
        "setting the width",
    ),
    wordsAlone(
      "grouped",
      true,
      "the Rows grouped by the issue each run is part of, in the order they landed; never sorted by a figure",
    ),
  ]);
}
//endregion

/**
 * The landed runs side by side.
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {readonly BoardElement[]}  how many landed runs have a record, their Timelines under a Switch of scale with
 *   its note, the line of the runs with no record where there are any, and the Legend; where no landed run has a
 *   record, that line alone, or nothing
 */
function recordOf(model, place) {
  const { groups, missing } = landedRuns(model);
  const entries = groups.flatMap((group) => group.entries);
  const line = "record/missing";
  const words = `${counted(missing.length, "landed run")} with no run record in this board's data:`;
  const unrecorded =
    missing.length === 0
      ? undefined
      : lineOf(line, [Text({ key: `${line}/words`, text: words }), ...chipsOf(line, missing.map(asIssue), place)]);
  if (entries.length === 0) {
    return kept([unrecorded]);
  }
  const most = {
    longest: entries.reduce((longest, { run }) => Math.max(longest, activeSeconds(run)), 0),
    slots: entries.reduce((slots, { run }) => Math.max(slots, run.qa.length), 0),
  };
  const lede = "a Row each: grouped by the issue each is part of, in the order they landed.";
  /** @param {Scale} scale */
  const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, model, place));
  return kept([
    Text({ key: "record/lede", text: `${counted(entries.length, "landed run")}, ${lede}` }),
    Switch({
      key: "record/scale",
      text: "Timelines in hours on one scale",
      offChildren: drawn("shares"),
      onChildren: drawn("hours"),
    }),
    captionOf(
      "record/note",
      "Off: each Timeline at its full width, its mix compared. " +
        "On: hours on one scale, the longest run setting the width.",
    ),
    unrecorded,
    recordLegend(entries, most.slots),
  ]);
}

// What this board says of its clock.
const CLOCK_WORDS = Object.freeze({
  lede:
    "Every run on one clock, a bar each, a segment per visit; where no run was active the clock is cut for every bar " +
    "alike.",
  none: "No run on this board has a step time or a landing date recorded: there is nothing to put on the clock yet.",
  opensOnMost: false,
});

/**
 * The Tab Run record.
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {TabElement | undefined}  undefined where no landed issue has a run's record and no run of an issue without
 *   units has a timed visit
 */
export function recordTab(model, place) {
  const stands = model.rows.some(
    (row) =>
      row.run !== undefined &&
      (rowStatus(row) === "landed" || (row.chain === undefined && row.run.visits.length > 0)),
  );
  return stands
    ? Tab({
        key: "tab/record",
        text: "Run record",
        children: [...recordOf(model, place), clockOf([model], place, CLOCK_WORDS)],
      })
    : undefined;
}
