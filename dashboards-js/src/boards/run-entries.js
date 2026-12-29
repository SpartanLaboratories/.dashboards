// What the inspector says of a run and of a day, on any board: when a run landed, how long it took by kind of work and
// visit by visit, its Rows as built and what each of its reviews found; and what was filed and landed on a day of a
// figure of days. A board hands in what it knows of the run, with how its reviews read. Every function here is pure.
import { Cell, Row, ShareBar, SlotBar, Text, Timeline } from "../elements/elements.js";
import { dayWords, formatDay, formatStamp } from "./calendar.js";
import { issueIdentity } from "./links.js";
import { asBuiltParts } from "./looks.js";
import { passName, workLabel, workTone } from "./names.js";
import { captionOf, kept, lineOf, momentText, titleLine } from "./parts.js";
import { reviewWords } from "./reviews.js";
import { activeSeconds, activeWords, asBuiltShares, slotsOf, timeByKind, visitsOf } from "./run.js";
import { visitIdentity, visitParts, visitWords } from "./visits.js";
import { counted, joined, percentOf, spanWords } from "./words.js";

/** @import { BoardElement, InspectorEntry } from "../elements/types.js" */
/** @import { FlowDay, FlowItem, FlowSetting } from "./flow.js" */
/** @import { LandedRun } from "./landed-runs.js" */
/** @import { Place } from "./parts.js" */
/** @import { Moment } from "./reading.js" */
/** @import { Run } from "./types.js" */

/**
 * What a board knows of a run for its entry: the run's record, where there is one; landed, the day of its landing;
 * isLanded, whether the work has landed; isOpen, whether the run is still under way; and lookOf, how the board reads
 * each of its reviews.
 * @typedef {{
 *   readonly run?: Run | undefined;
 *   readonly landed?: Moment | undefined;
 *   readonly isLanded: boolean;
 *   readonly isOpen: boolean;
 *   readonly lookOf: LandedRun["lookOf"];
 * }} RunItem
 */

//region A run
/**
 * The line of a run's landing: when it landed or, for work that has landed with neither a day nor a merge recorded,
 * that its landing day is not recorded, and, where its record counts them, how many Rows the run had.
 * @param {string} key
 * @param {RunItem} item
 * @returns {BoardElement | undefined}  undefined for work that has not landed and records no day or merge of it
 */
export function landedLine(key, { run, landed, isLanded }) {
  const at = landed ?? run?.merged;
  if (at === undefined && !isLanded) {
    return undefined;
  }
  const rows = run?.rows;
  return lineOf(key, [
    Text({ key: `${key}/words`, text: at === undefined ? "its landing day not recorded" : "landed" }),
    at && momentText(`${key}/at`, at),
    rows === undefined ? undefined : Text({ key: `${key}/rows`, text: counted(rows, "Row") }),
  ]);
}

/**
 * The times of a run: its active time, its Timeline, the time of each kind of work, and each visit.
 * @param {string} key  the entry's
 * @param {Run} run
 * @param {boolean} isOpen  whether the run is still under way
 * @returns {readonly (BoardElement | undefined)[]}
 */
function timesOf(key, run, isOpen) {
  const visits = visitsOf(run);
  if (visits.length === 0) {
    return [Text({ key: `${key}/no-times`, text: "no step times recorded" })];
  }
  const { untimed } = run;
  const without = untimed > 0 ? ` (${counted(untimed, "visit")} without times, not counted)` : "";
  const total = activeSeconds(run);
  const kinds = timeByKind(run).map(([kind, seconds]) => {
    const share = total === 0 ? "" : ` (${percentOf(seconds, total)} %)`;
    return `${workLabel(kind)} ${spanWords(seconds)}${share}`;
  });
  return [
    Text({
      key: `${key}/active`,
      text: `${activeWords(run, isOpen)} over ${counted(visits.length, "timed visit")}${without}.`,
    }),
    Timeline({ key: `${key}/timeline`, parts: visitParts(visits, `${key}/timeline`) }),
    Text({ key: `${key}/kinds`, text: kinds.join(", ") }),
    ...visits.map((visit) => {
      const line = `${key}/visits/${visitIdentity(visit)}`;
      const { from, to, family, shade } = visit;
      /**
       * @param {string} name
       * @param {string} column
       * @param {{ readonly time: string } | { readonly text: string }} said
       */
      const cell = (name, column, said) =>
        Cell({ key: `${line}/${name}`, text: column, children: [Text({ key: `${line}/${name}/at`, ...said })] });
      return Row({
        key: line,
        tone: workTone(family, shade),
        text: visitWords(visit),
        children: [
          cell("from", "From", { time: formatStamp(from) }),
          cell("to", "To", { time: formatStamp(to) }),
          cell("time", "Time", { text: spanWords(to - from) }),
        ],
      });
    }),
  ];
}

/**
 * A run's Rows as built.
 * @param {string} key  the entry's
 * @param {Run} run
 * @returns {readonly BoardElement[]}  empty for a run with none recorded
 */
function asBuiltOf(key, run) {
  const bar = `${key}/as-built`;
  const parts = asBuiltShares(run, `${bar}/bar`);
  const words = asBuiltParts(run.asBuilt).map(({ count, word }) => `${count} ${word}`);
  return parts.length === 0
    ? []
    : [ShareBar({ key: bar, parts }), Text({ key: `${bar}/counts`, text: joined(words) })];
}

/**
 * A run's Quality Reviews, each in the look the board reads it in, with its findings.
 * @param {string} key  the entry's
 * @param {Run} args  the run, which gives qa
 * @param {RunItem["lookOf"]} lookOf
 * @returns {readonly BoardElement[]}  empty for a run with none
 */
function reviewsOf(key, { qa }, lookOf) {
  const bar = `${key}/reviews`;
  return qa.length === 0
    ? []
    : [
        SlotBar({ key: bar, max: qa.length, slots: slotsOf(qa, lookOf, `${bar}/bar`) }),
        ...qa.map((review) => {
          const { word } = lookOf(review);
          const words = joined([`${passName(review.pass)}: ${word}`, reviewWords(review)]);
          return Text({ key: `${bar}/${review.pass}`, text: words });
        }),
      ];
}

/**
 * What a board records of a run: its landing, its times, its Rows as built and its reviews.
 * @param {string} key  the entry's
 * @param {RunItem} item
 * @returns {readonly BoardElement[]}  empty for an item with no record of a run
 */
export function runParts(key, item) {
  const { run, isOpen, lookOf } = item;
  return run === undefined
    ? []
    : kept([
        landedLine(`${key}/landed`, item),
        ...timesOf(key, run, isOpen),
        ...asBuiltOf(key, run),
        ...reviewsOf(key, run, lookOf),
      ]);
}
//endregion

//region A day
/**
 * The inspector's entry of a day: what was filed and landed on it.
 * @param {FlowDay} args  the day, which gives day, filed, landed, filedTotal and landedTotal
 * @param {Pick<FlowSetting, "about" | "dayKey" | "kicker">} setting  the setting of the day's figure
 * @param {Place} place  the place of the figure's issues
 * @returns {InspectorEntry}  each issue of the day below a key that holds its identity
 */
export function dayEntry({ day, filed, landed, filedTotal, landedTotal }, setting, place) {
  const key = `${setting.about}/${formatDay(day)}`;
  const counts = joined([
    filed.length === 0 ? undefined : `${filed.length} filed`,
    landed.length === 0 ? undefined : `${landed.length} landed`,
  ]);
  const open = `open on this board at the day's end: ${filedTotal - landedTotal} of ${filedTotal} filed by then.`;
  /** @param {string} name @param {string} words @param {readonly FlowItem[]} items */
  const list = (name, words, items) =>
    items.length === 0
      ? []
      : [
          Text({ key: `${key}/${name}`, text: words }),
          ...items.map((item) =>
            titleLine(`${key}/${name}/${issueIdentity(item.number, item.repo, place.repo)}`, item, place),
          ),
        ];
  return {
    subject: setting.dayKey(day),
    text: dayWords(day),
    children: kept([
      captionOf(`${key}/kicker`, setting.kicker),
      Text({ key: `${key}/counts`, text: `${counts}; ${open}` }),
      ...list("filed", "Filed that day", filed),
      ...list("landed", "Landed that day", landed),
    ]),
  };
}
//endregion
