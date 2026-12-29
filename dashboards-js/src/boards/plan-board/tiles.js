// The five KPI Tiles of an issue's board: its Rows, the options weighed, the verdicts, what was built and its Quality
// Reviews, each a figure with what it counts, the bar of what it is made of, and the Tracer to the steps that made it.
// Every function here is pure.
import { ShareBar, SlotBar } from "../../elements/elements.js";
import { Tracer } from "../../elements/marks.js";
import { AS_BUILT, known, namesOf } from "../looks.js";
import { findingsOf, passName } from "../names.js";
import { boxEntry, captionOf, keyPart, kept, legendOf } from "../parts.js";
import { IN_PLACE, VERDICTS, inPlaceOf, reviewWords, verdictIn } from "../reviews.js";
import { systemEntries, systemNames, systemOf, systemTone } from "../systems.js";
import { sharesOf, tileOf } from "../tiles.js";
import { counted, joined } from "../words.js";
import {
  groupsOf,
  isLandedState,
  isLeftForLater,
  reviewsShown,
  routeOf,
  rowState,
  settlementOf,
  verdictKind,
} from "./standing.js";
import { OPTION_STATES, REVIEW_RESULTS } from "./states.js";
import { stepsOf } from "./steps.js";
import { timedWords } from "./timeline.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Review } from "../types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts */

/**
 * What a Tile says: its name, its figure, its caption and what else it holds.
 * @typedef {{
 *   readonly text: string;
 *   readonly figure: string;
 *   readonly note?: string | undefined;
 *   readonly more: Parts;
 * }} Said
 */

/** The slots of the bar of reviews where the run does not say how many it may have. */
const SLOTS = 3;
/** What stands for what has no system's colour. */
const NO_SYSTEM = "no system colour";

//region Rows, options and verdicts
/**
 * The Tile of the Rows, its bar by their groups and by their systems' colours.
 * @param {Model.Board} board
 * @returns {Said}
 */
function rowsTile({ model }) {
  const { rows, tracking } = model;
  const text = tracking ? "Units" : "Rows";
  if (rows.length === 0) {
    return { text, figure: "0", note: tracking ? "no units yet" : "no Rows yet", more: [] };
  }
  const groups = groupsOf(model);
  const names = kept(groups.map(([name]) => name));
  const parts = groups.flatMap(([name, held]) => {
    const at = `tile/rows/bar/${name === undefined ? "none" : `group/${keyPart(name)}`}`;
    const tones = systemNames(
      model,
      held.map(({ system }) => system),
      NO_SYSTEM,
    );
    return tones.map(([tone, systems]) => {
      const value = held.filter(({ system }) => systemTone(systemOf(model, system)) === tone).length;
      return { key: `${at}/${tone}`, value, text: `${name ?? "Rows"}: ${value} · ${systems.join(", ")}`, tone };
    });
  });
  const key = "tile/rows/legend";
  const slugs = rows.map(({ system }) => system);
  return {
    text,
    figure: String(rows.length),
    note: names.length === 0 ? undefined : `${counted(names.length, "group")}: ${names.join(", ")}`,
    more: [
      ShareBar({ key: "tile/rows/bar", parts }),
      legendOf(key, undefined, systemEntries(key, model, slugs, { none: NO_SYSTEM })),
    ],
  };
}

/** The verdicts that settle an option left open. */
const SETTLING = Object.freeze(/** @type {const} */ (["accepted", "partial", "declined"]));

/**
 * The share of the bar an option counts in: its verdict, or, for one left open that a change settled, how it did.
 * @param {Model.Row} row
 * @param {Model.Option} option
 * @returns {string}
 */
function optionShare(row, option) {
  const verdict = known(OPTION_STATES, option.verdict) ?? "declined";
  const settlement = verdict === "deferred" ? settlementOf(row, option) : undefined;
  return settlement === undefined
    ? verdict
    : `settled-${SETTLING.find((name) => name === settlement.verdict) ?? "accepted"}`;
}

/**
 * The Tile of the options weighed.
 * @param {Model.Board} board
 * @returns {Said}
 */
function optionsTile({ model }) {
  const drawn = model.rows.flatMap((row) => row.options.map((option) => optionShare(row, option)));
  /** @param {(share: string) => boolean} isOne */
  const count = (isOne) => drawn.filter(isOne).length;
  const said = namesOf(OPTION_STATES).map((name) => {
    const many = count((share) => share === name || (name === "deferred" && share.startsWith("settled-")));
    return many === 0 ? undefined : `${many} ${OPTION_STATES[name].word}`;
  });
  const own = namesOf(OPTION_STATES).map((name) => {
    const { glyph, planned = false, tone, word } = OPTION_STATES[name];
    const text = `${glyph} ${word}${planned ? ", open" : ""}`;
    return { name, value: count((share) => share === name), text, tone, planned };
  });
  const settled = SETTLING.map((verdict) => {
    const name = `settled-${verdict}`;
    const { glyph, tone } = OPTION_STATES[verdict];
    const text = `${glyph} ${OPTION_STATES.deferred.word} → ${OPTION_STATES[verdict].word}`;
    return { name, value: count((share) => share === name), text, tone };
  });
  return {
    text: "Options weighed",
    figure: String(drawn.length),
    note: joined(said) || "none yet",
    more: sharesOf("options", [...own, ...settled]),
  };
}

/**
 * The Tile of the verdicts.
 * @param {Model.Board} board
 * @returns {Said}
 */
function verdictsTile({ model }) {
  const kinds = model.rows.map(verdictKind);
  const total = kinds.length;
  const build = kinds.filter((kind) => kind === "build").length;
  const leave = kinds.filter((kind) => kind === "leave").length;
  const open = total - build - leave;
  const none = joined([total === 0 ? undefined : `of ${total}`, "none written yet"]);
  const words = joined(["build", `${leave} left for later`, open === 0 ? undefined : `${open} not yet written`]);
  return {
    text: "Verdicts",
    figure: String(build),
    note: build + leave === 0 ? none : words,
    more: sharesOf("verdicts", [
      { name: "build", value: build, text: "build", tone: "strong-neutral" },
      { name: "leave", value: leave, text: "left for later", tone: "neutral" },
      { name: "open", value: open, text: "not yet written", tone: "neutral", planned: true },
    ]),
  };
}
//endregion

//region What was built
/** The as-built states that stand outside the count. */
const APART = Object.freeze(["dropped", "deferred"]);

/**
 * The Tile of what was built.
 * @param {Model.Board} board
 * @returns {Said}
 */
function builtTile({ model, standing }) {
  const { rows, tracking } = model;
  const stands = rows.filter((row) => !isLeftForLater(row, standing));
  const states = stands.map((row) => rowState(row, standing));
  const left = rows.length - stands.length;
  const inCount = states.filter((state) => !APART.includes(state));
  const built = inCount.filter((state) => isLandedState(state) && (tracking || state !== "landed")).length;
  const changes = rows.reduce((sum, { asBuilt }) => sum + (asBuilt?.changes.length ?? 0), 0);
  const counts = namesOf(AS_BUILT).map((state) => ({
    state,
    look: AS_BUILT[state],
    count: states.filter((one) => one === state).length,
  }));
  return {
    text: "As built",
    figure: `${built} / ${inCount.length}`,
    note: joined([
      tracking ? "units landed" : "Rows built",
      ...counts.map(({ count, look }) => (count === 0 ? undefined : `${count} ${look.word}`)),
      left === 0 ? undefined : `${left} left for later`,
      changes === 0 ? undefined : counted(changes, "change"),
    ]),
    more: sharesOf("built", [
      ...counts.map(({ count, look, state }) => ({
        name: state,
        value: count,
        text: `${look.glyph} ${look.word}`,
        tone: look.tone,
        planned: look.planned === true,
      })),
      { name: "left", value: left, text: "left for later", tone: "neutral" },
    ]),
  };
}
//endregion

//region Quality Reviews
/**
 * How a review ended, as its slot shows it.
 * @param {Review} review
 * @param {{ readonly route?: string | undefined; readonly over: boolean }} args  the route that answers the review,
 *   which is not read from the review itself, and whether its run landed, merged or was cancelled
 * @returns {keyof typeof REVIEW_RESULTS}  pass for an approved one; for one that asked for changes, minor where all it
 *   found is minor or it was answered on the spot, else other; none for a review left running on a run that is over;
 *   running for one under way, and for a verdict that is left out or unknown, on a run that is over too
 */
export function resultOf(review, { route, over }) {
  const verdict = verdictIn(review, over);
  switch (verdict) {
    case "approved":
      return "pass";
    case "changes-requested": {
      const found = review.severity.filter(([, count]) => count > 0);
      const isMinor = found.length > 0 && found.every(([name]) => name === "minor");
      return isMinor || route === "on-the-spot" ? "minor" : "other";
    }
    default:
      return verdict;
  }
}

/**
 * The Tile of the Quality Reviews: a slot for each the run may have, and under them what each found.
 * @param {Model.Board} board
 * @returns {Said}
 */
function reviewsTile({ model, standing }) {
  const { run } = model;
  const over = standing.landed || standing.stopped;
  const reviews = reviewsShown(run, over).map((review) => ({
    review,
    verdict: verdictIn(review, over),
    result: resultOf(review, { route: routeOf(run, review.pass), over }),
  }));
  const { qaMax = 0 } = run;
  const max = Math.max(reviews.length, qaMax === 0 ? SLOTS : qaMax);
  const results = new Set(reviews.map(({ result }) => result));
  const isPartOf = reviews.length < max;
  const key = "tile/reviews/legend";
  const ended = reviews.filter(({ verdict }) => verdict !== "running" && verdict !== "none");
  const found = ended.map(({ review }) => findingsOf(review.findings, review.severity));
  const totals = found.map(({ counted: isCounted, total }) => (isCounted ? String(total) : "?"));
  const isCompared = found.filter(({ counted: isCounted }) => isCounted).length > 1;
  return {
    text: "Quality Reviews",
    figure: String(reviews.length),
    note:
      joined([
        qaMax === 0 ? undefined : `of at most ${qaMax}`,
        reviews.length === 0 ? "no Quality Review yet" : undefined,
      ]) || undefined,
    more: [
      SlotBar({
        key: "tile/reviews/bar",
        max,
        slots: reviews.map(({ result, review }) => ({
          key: `tile/reviews/bar/${review.pass}`,
          text: `${passName(review.pass)}: ${REVIEW_RESULTS[result].word}`,
          tone: REVIEW_RESULTS[result].tone,
        })),
      }),
      legendOf(
        key,
        undefined,
        namesOf(REVIEW_RESULTS)
          .filter((name) => (name === "unused" ? isPartOf : results.has(name)))
          .map((name) => {
            const { glyph, word } = REVIEW_RESULTS[name];
            return boxEntry(`${key}/${name}`, REVIEW_RESULTS[name], name === "unused" ? word : `${glyph} ${word}`);
          }),
      ),
      ...reviews.map(({ review, verdict }) => {
        const inPlace = inPlaceOf(review);
        const words = `${VERDICTS[verdict].word}${inPlace === undefined ? "" : `, ${IN_PLACE[inPlace].words}`}`;
        const text = joined([`${passName(review.pass)}: ${words}`, reviewWords(review)]);
        return captionOf(`tile/reviews/review/${review.pass}`, text);
      }),
      captionOf("tile/reviews/by-pass", isCompared ? `findings, pass by pass: ${totals.join(" → ")}` : undefined),
    ],
  };
}
//endregion

//region The Tiles
/**
 * What stands for the time of a Tile's steps where no visit of any of them is recorded.
 * @param {Model.Board} board
 * @param {readonly string[]} steps  those the Tile is traced to
 * @returns {string}  not yet, while the run goes on and one of the steps is at or after the one it stands at; else not
 *   recorded
 */
function untracedWords({ model, standing }, steps) {
  const order = stepsOf(model.run);
  // A run with no step, or with one its list does not hold, stands before the first step.
  const at = Math.max(0, order.indexOf(standing.step ?? ""));
  const isOver = standing.landed || standing.stopped;
  return !isOver && steps.some((step) => order.indexOf(step) >= at) ? "not yet" : "not recorded";
}

/** @type {Readonly<Record<string, (board: Model.Board) => Said>>} */
const TILES = Object.freeze({
  rows: rowsTile,
  options: optionsTile,
  verdicts: verdictsTile,
  built: builtTile,
  reviews: reviewsTile,
});

/**
 * The five KPI Tiles.
 * @param {Model.Board} board
 * @param {readonly Model.Tracing[]} tracings  what each is traced to
 * @returns {readonly Types.BoardElement[]}
 */
export function kpiTiles(board, tracings) {
  return Object.entries(TILES).map(([name, said]) => {
    const { figure, more, note, text } = said(board);
    const tracing = tracings.find(({ tile }) => tile === name);
    const { steps = [], to, tone, words = "" } = tracing ?? {};
    const marks =
      tracing === undefined || to === undefined
        ? []
        : [Tracer({ to, ...(tone === undefined ? {} : { tone }), text: `${words} · ${timedWords(tracing)}` })];
    const none = steps.length === 0 ? "no step of its own: no tracer" : `${words} · ${untracedWords(board, steps)}`;
    const untraced = captionOf(`tile/${name}/tracer`, marks.length === 0 ? none : undefined);
    return tileOf(name, text, figure, note, [...more, untraced], marks);
  });
}
//endregion
