// What a board reads of one run's record and draws in several places: its visits in their order, its active time and
// the time of each kind of work, its Rows as built, and its Quality Reviews as slots with their findings, each review
// in the look its board reads it in. Every function here is pure.
import { ShareBar, SlotBar, Text } from "../elements/elements.js";
import { DAY_SECONDS } from "./calendar.js";
import { asBuiltParts } from "./looks.js";
import { WORK_KINDS, findingsOf, passName, workKind } from "./names.js";
import { captionOf, kept } from "./parts.js";
import { reviewWords } from "./reviews.js";
import { joined, spanWords } from "./words.js";

/** @import { BoardElement, Part, Slot, Tone } from "../elements/types.js" */
/** @import { WorkKind } from "./names.js" */
/** @import { Moment } from "./reading.js" */
/** @import { Review, Run, Visit } from "./types.js" */

/**
 * How one review reads on a board: name, what the board's table of verdicts calls it; its word and its tone; and
 * hasVerdict, false for a review that no verdict is recorded of, which says its word in place of its findings.
 * @typedef {{
 *   readonly name: string;
 *   readonly word: string;
 *   readonly tone: Tone;
 *   readonly hasVerdict: boolean;
 * }} ReviewLook
 */

//region Time
/**
 * A run's visits in the order of their starts, then of their ends.
 * @param {Run | undefined} run  undefined for a run with no record, which reads as one with no visit
 * @returns {readonly Visit[]}
 */
export function visitsOf(run) {
  return (run?.visits ?? []).toSorted((a, b) => a.from - b.from || a.to - b.to);
}

/**
 * A run's active time: the sum of its visits' lengths.
 * @param {Run | undefined} run  undefined for a run with no record, which reads as one with no visit
 * @returns {number}  whole seconds
 */
export function activeSeconds(run) {
  return visitsOf(run).reduce((sum, { from, to }) => sum + to - from, 0);
}

/**
 * A run's active time by kind of work.
 * @param {Run | undefined} run  undefined for a run with no record, which reads as one with no visit
 * @returns {readonly (readonly [WorkKind, number])[]}  each kind its visits have with its whole seconds, in the kinds'
 *   order
 */
export function timeByKind(run) {
  const visits = visitsOf(run);
  return WORK_KINDS.flatMap((kind) => {
    const own = visits.filter(({ family }) => workKind(family) === kind);
    const seconds = own.reduce((sum, { from, to }) => sum + to - from, 0);
    return own.length === 0 ? [] : [/** @type {const} */ ([kind, seconds])];
  });
}

/**
 * The time a moment stands at among others, by its stamp, else by its day.
 * @param {Moment | undefined} moment
 * @param {number} second  the second of its day that a moment with a day alone stands at
 * @returns {number | undefined}  whole seconds from 1970; undefined for none, and for a moment that names no day
 */
export function timeOf(moment, second) {
  return moment?.seconds ?? (moment?.day === undefined ? undefined : moment.day * DAY_SECONDS + second);
}

/**
 * A run's active time in words, with `so far` after it for a run still under way.
 * @param {Run | undefined} run  undefined for a run with no record, which reads as one with no visit
 * @param {boolean} isOpen  whether the run is still under way
 * @returns {string}  such as 3 h 5 min active
 */
export function activeWords(run, isOpen) {
  return `${spanWords(activeSeconds(run))} active${isOpen ? " so far" : ""}`;
}
//endregion

//region As built
/**
 * The parts of a run's As built bar, a part per state its Rows are in.
 * @param {Run} args  the run, which gives asBuilt
 * @param {string} key  the key each state follows
 * @returns {readonly Part[]}
 */
export function asBuiltShares({ asBuilt }, key) {
  return asBuiltParts(asBuilt).map(({ state, count, word, tone }) => ({
    key: `${key}/${state}`,
    value: count,
    text: `${count} ${word}`,
    tone,
  }));
}

/**
 * A run's Rows as built: a bar with its counts under it.
 * @param {Run} run
 * @param {string} key  the key the elements stand below
 * @returns {readonly BoardElement[]}  the words for none where the run has no Rows recorded
 */
export function asBuiltBar(run, key) {
  const parts = asBuiltShares(run, `${key}/bar`);
  if (parts.length === 0) {
    return [Text({ key: `${key}/none`, text: "no Rows recorded" })];
  }
  const counts = asBuiltParts(run.asBuilt).map(({ count, glyph }) => `${count} ${glyph}`);
  return [ShareBar({ key: `${key}/bar`, parts }), Text({ key: `${key}/counts`, text: joined(counts) })];
}
//endregion

//region Quality Reviews
/**
 * A run's reviews as the slots of a SlotBar, each in the look its board reads it in.
 * @param {readonly Review[]} reviews
 * @param {(review: Review) => ReviewLook} lookOf  how the board reads a review
 * @param {string} key  the key each review's number follows
 * @returns {readonly Slot[]}
 */
export function slotsOf(reviews, lookOf, key) {
  return reviews.map((review) => {
    const { word, tone } = lookOf(review);
    return { key: `${key}/${review.pass}`, text: `${passName(review.pass)}: ${word}`, tone };
  });
}

/**
 * A run's Quality Reviews: a slot each, what each found, and, where more than one has its findings counted, the
 * counts one after the other, a ? for one that is not counted.
 * @param {Run} args  the run, which gives qa
 * @param {(review: Review) => ReviewLook} lookOf  how the board reads a review
 * @param {string} key  the key the elements stand below
 * @param {number} slots  the most reviews of any run beside it, so that every SlotBar has as many slots
 * @returns {readonly BoardElement[]}  the words for none where the run has no review
 */
export function reviewSlots({ qa }, lookOf, key, slots) {
  if (qa.length === 0) {
    return [Text({ key: `${key}/none`, text: "no review recorded" })];
  }
  const read = qa.map((review) => {
    const look = lookOf(review);
    const none = !look.hasVerdict;
    const words = none ? look.word : reviewWords(review);
    const { counted, total } = findingsOf(review.findings, review.severity);
    return { pass: review.pass, words, total: counted && !none && words !== undefined ? total : undefined };
  });
  const totals = read.map(({ total }) => total ?? "?");
  const counted = read.filter(({ total }) => total !== undefined).length;
  return kept([
    SlotBar({ key: `${key}/bar`, max: Math.max(slots, qa.length), slots: slotsOf(qa, lookOf, `${key}/bar`) }),
    ...read.map(({ pass, words }) =>
      captionOf(`${key}/${pass}`, words === undefined ? undefined : `${passName(pass)}: ${words}`),
    ),
    counted > 1
      ? Text({ key: `${key}/by-pass`, text: `findings, pass by pass: ${totals.join(" → ")}` })
      : undefined,
  ]);
}
//endregion
