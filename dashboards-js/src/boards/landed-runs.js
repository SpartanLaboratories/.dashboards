// The landed runs of a board side by side: a Row each, group by group, with their Timelines as shares or in hours on
// one scale, their Rows as built and their Quality Reviews, and the Legend of what the Rows drew. A board hands in the
// runs it has picked and ordered, each with how its reviews read. Every function here is pure.
import { select } from "../elements/actions.js";
import { Bar, Group, Row, Switch, Text, Timeline } from "../elements/elements.js";
import { issueIdentity, selectionKey } from "./links.js";
import { asBuiltParts } from "./looks.js";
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
  titleWords,
} from "./parts.js";
import { activeSeconds, asBuiltBar, reviewSlots, visitsOf } from "./run.js";
import { kindEntries, visitParts } from "./visits.js";
import { counted, spanWords } from "./words.js";

/** @import { BoardElement } from "../elements/types.js" */
/** @import { Look } from "./looks.js" */
/** @import { Issue, Place } from "./parts.js" */
/** @import { Moment } from "./reading.js" */
/** @import { ReviewLook } from "./run.js" */
/** @import { Review, Run } from "./types.js" */

//region The records
/**
 * A landed run: the issue it is of; label, what the board writes for the issue's number before its title; what the
 * board records of the run; landed, the day of its landing, the run's merge standing in where it is left out; and
 * lookOf, how the board reads each of its reviews.
 * @typedef {Issue & {
 *   readonly label: string;
 *   readonly run: Run;
 *   readonly landed?: Moment | undefined;
 *   readonly lookOf: (review: Review) => ReviewLook;
 * }} LandedRun
 */
/**
 * The landed runs that stand together: key, what follows record/<scale>/group/ in its elements' keys; heading, its
 * words, or an issue drawn with its title; note, a caption under the heading; partOf, the number of an issue of the
 * place's repository that the heading's is part of; and its runs, in the order they are drawn.
 * @typedef {{
 *   readonly key: string;
 *   readonly heading: string | Issue;
 *   readonly note?: string | undefined;
 *   readonly partOf?: number | undefined;
 *   readonly entries: readonly LandedRun[];
 * }} RunGroup
 */
/**
 * What a board says of its landed runs: verdicts, the table its Legend explains the slots by, each entry's meaning
 * after its word where it has one; and unrecorded, what follows the count of the landed runs with no record.
 * @typedef {{
 *   readonly verdicts: Readonly<Record<string, Look>>;
 *   readonly unrecorded: string;
 * }} RecordSetting
 */
/**
 * What the length of a run's bar stands for: shares, every bar at full width and each visit a share of its own run; or
 * hours, every bar on one scale that the longest run sets.
 * @typedef {"shares" | "hours"} Scale
 */
/**
 * The longest active time, and the most reviews, of the runs in view.
 * @typedef {{ readonly longest: number; readonly slots: number }} Most
 */
//endregion

//region The Rows
/**
 * What the Cell of a run's times holds: its visits, each as long as its share of the run or on one scale of hours,
 * and their sum.
 * @param {Run} run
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
 * @param {LandedRun} entry
 * @param {Scale} scale
 * @param {Most} most
 * @param {Place} place
 * @returns {BoardElement}
 */
function runRow({ number, repo, title, label, run, landed, lookOf }, scale, most, place) {
  const key = `record/${scale}/${issueIdentity(number, repo, place.repo)}`;
  const subject = selectionKey(repo ?? place.repo, number);
  const day = landed ?? run.merged;
  return Row({
    key,
    subject,
    action: select({ keys: [subject] }),
    text: [label, titleWords(title)].filter((part) => part !== undefined).join(" "),
    children: kept([
      cellOf(`${key}/rows`, "Rows", [Text({ key: `${key}/rows/count`, text: String(run.rows ?? "—") })]),
      cellOf(`${key}/landed`, "Landed", [momentText(`${key}/landed/day`, day ?? { written: "not recorded" })]),
      cellOf(`${key}/timeline`, "Timeline · active time", timesOf(run, `${key}/timeline`, scale, most.longest)),
      cellOf(`${key}/as-built`, "As built", asBuiltBar(run, `${key}/as-built`)),
      cellOf(
        `${key}/reviews`,
        "Quality Reviews · findings",
        reviewSlots(run, lookOf, `${key}/reviews`, most.slots),
      ),
    ]),
  });
}

/**
 * The landed runs of one group, under its heading.
 * @param {RunGroup} group
 * @param {Scale} scale
 * @param {Most} most
 * @param {Place} place
 * @returns {BoardElement}
 */
function groupOf({ key: name, heading, note, partOf, entries }, scale, most, place) {
  const key = `record/${scale}/group/${name}`;
  return Group({
    key,
    children: kept([
      typeof heading === "string"
        ? Text({ key: `${key}/title`, text: heading, role: "heading" })
        : titleLine(`${key}/title`, heading, place, { role: "heading" }),
      captionOf(`${key}/note`, note),
      referenceLine(`${key}/part-of`, "part of", partOf, place),
      captionOf(`${key}/count`, counted(entries.length, "landed run")),
      ...entries.map((entry) => runRow(entry, scale, most, place)),
    ]),
  });
}
//endregion

//region The Legend
/**
 * The Legend of what the Rows drew.
 * @param {readonly LandedRun[]} entries
 * @param {number} slots  the most reviews of any of the runs
 * @param {RecordSetting["verdicts"]} verdicts  the table the slots are explained by
 * @returns {BoardElement | undefined}
 */
function recordLegend(entries, slots, verdicts) {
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
  const drawn = new Set(entries.flatMap(({ run, lookOf }) => run.qa.map((review) => lookOf(review).name)));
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
    ...Object.entries(verdicts)
      .filter(([name]) => drawn.has(name))
      .map(([name, { glyph, word, tone, planned, meaning }]) => {
        const words = `${glyph} ${word}${meaning === undefined ? "" : `: ${meaning}`}`;
        return boxEntry(`${key}/verdict-${name}`, { tone, planned: planned === true }, words);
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
 * The landed runs side by side, group by group, in shares and in hours on one scale.
 * @param {{ readonly groups: readonly RunGroup[]; readonly missing: readonly Issue[] }} runs  the groups in the
 *   board's order, each with its runs; and missing, the landed issues with no record of a run
 * @param {RecordSetting} setting
 * @param {Place} place
 * @returns {readonly BoardElement[]}  how many landed runs have a record, their Timelines under a Switch of scale with
 *   its note, the line of the runs with no record where there are any, and the Legend; where no landed run has a
 *   record, that line alone, or nothing
 */
export function landedRunsOf({ groups, missing }, setting, place) {
  const entries = groups.flatMap((group) => group.entries);
  const line = "record/missing";
  const words = `${counted(missing.length, "landed run")} ${setting.unrecorded}:`;
  const unrecorded =
    missing.length === 0
      ? undefined
      : lineOf(line, [Text({ key: `${line}/words`, text: words }), ...chipsOf(line, missing, place)]);
  if (entries.length === 0) {
    return kept([unrecorded]);
  }
  // Over every group, so that every bar and every SlotBar stands on one scale.
  const most = {
    longest: entries.reduce((longest, { run }) => Math.max(longest, activeSeconds(run)), 0),
    slots: entries.reduce((slots, { run }) => Math.max(slots, run.qa.length), 0),
  };
  const lede = "a Row each: grouped by the issue each is part of, in the order they landed.";
  /** @param {Scale} scale */
  const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, place));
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
    recordLegend(entries, most.slots, setting.verdicts),
  ]);
}
