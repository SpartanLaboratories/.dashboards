// The Tab Timeline of an issue's board: the Tile of the run's time by its steps, a line and a part of its bar for each
// visit, what is not summed and what is approximate, and under it the KPI Tiles with their Tracers. Every function here
// is pure.
import { Group, Tab, Text, Timeline } from "../../elements/elements.js";
import { dayOfSecond, dayWords, formatStamp } from "../calendar.js";
import { stepName, workTone } from "../names.js";
import { captionOf, kept, legendOf, lineOf, sampleBox } from "../parts.js";
import { tileOf } from "../tiles.js";
import { kindEntries, visitParts } from "../visits.js";
import { joined } from "../words.js";
import { tracerLegend } from "./legends.js";
import { kpiTiles } from "./tiles.js";
import { lineKey, timedWords, tracingsOf } from "./timeline.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {Model.TimedVisit & { readonly from: number; readonly to: number }} Span */

const KEY = "tile/timeline";

//region The note
/**
 * The labels of some visits.
 * @param {readonly Model.TimedVisit[]} visits
 * @returns {string}
 */
function labelsOf(visits) {
  return visits.map(({ label }) => label).join(", ");
}

/**
 * A part of the note about some visits.
 * @param {readonly Model.TimedVisit[]} visits
 * @param {(labels: string) => string} words
 * @returns {string | undefined}  undefined for none
 */
function about(visits, words) {
  return visits.length === 0 ? undefined : words(labelsOf(visits));
}

/**
 * The days a run went over, in UTC.
 * @param {readonly Model.TimedVisit[]} visits
 * @returns {string | undefined}  undefined where no bound and no day is known
 */
function daysOf(visits) {
  const bounds = kept(visits.flatMap(({ end, start }) => [start, end])).filter(({ how }) => how !== "now");
  const days = bounds.length > 0 ? bounds.map(({ at }) => dayOfSecond(at)) : kept(visits.map(({ day }) => day));
  if (days.length === 0) {
    return undefined;
  }
  const first = days.reduce((least, day) => Math.min(least, day));
  const last = days.reduce((most, day) => Math.max(most, day));
  return first === last ? dayWords(first) : `${dayWords(first)} – ${dayWords(last)}`;
}

/**
 * What the Tile says of its time: whether it still goes on, the run's days, what is not summed and what is approximate.
 * @param {Model.Timed} timed
 * @returns {string}
 */
function noteOf({ left, visits }) {
  const untimed = visits.filter(({ seconds }) => seconds === undefined);
  const clamped = visits.flatMap(({ end, label, start }) => [
    start?.clamped === true ? `${label}'s start` : undefined,
    end?.clamped === true ? `${label}'s end` : undefined,
  ]);
  const said = joined([
    visits.some(({ running }) => running) ? "so far" : undefined,
    daysOf(visits),
    about(
      untimed.filter(({ disordered }) => !disordered),
      (labels) => `not summed: ${labels} (a bound not recorded)`,
    ),
    about(
      untimed.filter(({ disordered }) => disordered),
      (labels) => `not summed: ${labels} (bounds out of order)`,
    ),
    left.length === 0 ? undefined : `no record of: ${left.map((step) => stepName(step)).join(", ")}`,
    about(
      visits.filter(({ approx }) => approx),
      (labels) => `≈ approximate bounds: ${labels}`,
    ),
    ...kept(clamped).map((bound) => `a recorded time kept over the update's arrival: ${bound}`),
  ]);
  return said === "" ? "no step recorded" : said;
}
//endregion

//region The visits
/** @type {Readonly<Record<Model.Bound["how"], string | undefined>>} */
const HOW = Object.freeze({ exact: undefined, approx: "≈", by: "by", now: "as of" });

/**
 * A bound of a visit: its moment, and how it is known.
 * @param {string} key
 * @param {Model.Bound | undefined} bound
 * @returns {Types.BoardElement | undefined}  a dash for one that is not known
 */
function boundOf(key, bound) {
  if (bound === undefined) {
    return Text({ key, text: "—" });
  }
  const how = HOW[bound.how];
  return lineOf(key, [
    how === undefined ? undefined : Text({ key: `${key}/how`, text: how }),
    Text({ key: `${key}/at`, time: formatStamp(bound.at) }),
    bound.merge ? Text({ key: `${key}/merged`, text: "merged" }) : undefined,
  ]);
}

/**
 * The line of a visit: its sample where the bar draws it, its name, its two bounds and its time.
 * @param {Model.TimedVisit} visit
 * @returns {Types.BoardElement | undefined}
 */
function visitLine(visit) {
  const key = lineKey(visit);
  const { end, family, label, seconds, shade, start } = visit;
  return lineOf(key, [
    seconds === undefined ? undefined : sampleBox(`${key}/sample`, workTone(family, shade)),
    Text({ key: `${key}/label`, text: label, role: "label" }),
    boundOf(`${key}/start`, start),
    Text({ key: `${key}/to`, text: "→" }),
    boundOf(`${key}/end`, end),
    Text({ key: `${key}/span`, text: timedWords(visit) }),
  ]);
}

/**
 * What the words of the lines mean, each where a line uses it.
 * @param {readonly Model.TimedVisit[]} visits
 * @returns {string | undefined}
 */
function wordsUsed(visits) {
  const bounds = visits.flatMap(({ end, start }) => [start, end]);
  /** @param {Model.Bound["how"]} name */
  const isKnownBy = (name) => bounds.some((bound) => bound?.how === name);
  const words = joined([
    isKnownBy("now") ? "as of: the step running, to the board's last update" : undefined,
    bounds.includes(undefined) || visits.some(({ seconds }) => seconds === undefined) ? "— not recorded" : undefined,
    isKnownBy("approx") ? "≈ the time the update arrived" : undefined,
    isKnownBy("by") ? "by: the step under way at its first commit" : undefined,
    bounds.some((bound) => bound?.merge) ? "merged: the run's end, the merge" : undefined,
  ]);
  return words === "" ? undefined : words;
}

/**
 * The names of the steps of some visits, each once; a fix step by the route of the first of its visits that has one.
 * @param {readonly Model.TimedVisit[]} visits
 * @returns {string}
 */
function stepsNamed(visits) {
  const steps = [...new Set(visits.map(({ step }) => step))];
  const route = visits.find((visit) => visit.route !== undefined)?.route;
  return steps.map((step) => stepName(step, route)).join(" · ");
}
//endregion

//region The Tile and the Tab
/**
 * The Timeline Tile.
 * @param {Model.Timed} timed
 * @returns {Types.BoardElement}
 */
function timelineTile(timed) {
  const { visits } = timed;
  const spans = visits.flatMap((visit) => {
    const { end, seconds, start } = visit;
    return seconds === undefined || start === undefined || end === undefined
      ? []
      : [{ ...visit, from: start.at, to: end.at }];
  });
  const isTimed = spans.length > 0;
  const total = spans.reduce((sum, { from, to }) => sum + to - from, 0);
  const figure = timedWords({
    ...(isTimed ? { seconds: total } : {}),
    approx: spans.some(({ approx }) => approx),
    running: false,
  });
  const entries = kindEntries(
    `${KEY}/legend`,
    spans,
    (kind) => `${kind}: ${stepsNamed(spans.filter(({ family }) => family === kind))}`,
  );
  const parts = visitParts(spans, `${KEY}/bar`, {
    identity: ({ identity, step }) => `${step}/${identity}`,
    length: timedWords,
  });
  return tileOf("timeline", "Timeline", figure, noteOf(timed), [
    legendOf(`${KEY}/legend`, undefined, entries),
    visits.length === 0 ? undefined : Group({ key: `${KEY}/visits`, children: kept(visits.map(visitLine)) }),
    captionOf(`${KEY}/words`, wordsUsed(visits)),
    isTimed ? Timeline({ key: `${KEY}/bar`, parts }) : undefined,
  ]);
}

/**
 * The Tab Timeline.
 * @param {Model.Board} board
 * @param {Model.Timed} timed  the visits of the board's own run
 * @returns {Types.TabElement}
 */
export function timelineTab(board, timed) {
  const tracings = tracingsOf(timed, board.model.tracking);
  const isRunning = timed.visits.some(({ running }) => running);
  const lede = "The running step is open-ended: its time runs to the board's last update.";
  return Tab({
    key: "tab/timeline",
    text: "Timeline",
    children: kept([
      captionOf("timeline/lede", isRunning ? lede : undefined),
      timelineTile(timed),
      lineOf("timeline/tiles", kpiTiles(board, tracings)),
      tracerLegend("timeline/legend", tracings),
    ]),
  });
}
//endregion
