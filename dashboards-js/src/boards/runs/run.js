// What the boards of runs read of one run and draw in several places: its visits as the parts of a bar, its active time
// and the time of each kind of work, its Rows as built, and its Quality Reviews as slots with their findings. Every
// function here is pure.
import { ShareBar, SlotBar, Text } from "../../elements/elements.js";
import { DAY_SECONDS, formatStamp } from "../calendar.js";
import { WORK_KINDS, findingsOf, passName, workKind, workTone } from "../names.js";
import { captionOf, kept, legendEntry, sampleBox } from "../parts.js";
import { joined, spanWords } from "../words.js";
import { VERDICTS, asBuiltParts, reviewWords, verdictOf } from "./states.js";

/** @import { BoardElement, GroupElement, Part, Slot, Tone } from "../../elements/types.js" */
/** @import { WorkKind } from "../names.js" */
/** @import { Moment, Review, Row, Run, Visit } from "./types.js" */

//region Visits
/**
 * A run's visits in the order of their starts, then of their ends.
 * @param {Run | undefined} run
 * @returns {readonly Visit[]}
 */
export function visitsOf(run) {
  return (run?.visits ?? []).toSorted((a, b) => a.from - b.from || a.to - b.to);
}

/**
 * A visit's identity, which its elements' keys hold.
 * @param {Visit} args  the visit, which gives step and from
 * @returns {string}  <step>/<from>
 */
export function visitIdentity({ step, from }) {
  return `${step}/${formatStamp(from)}`;
}

/**
 * What a visit is called.
 * @param {Visit} args  the visit, which gives label and step
 * @returns {string}  its label, else its step's id
 */
export function visitWords({ label, step }) {
  return label ?? step;
}

/**
 * A run's visits as the parts of a Timeline or a Bar, in their order, each as long as its seconds.
 * @param {readonly Visit[]} visits
 * @param {string} key  the key each visit's identity follows
 * @returns {readonly Part[]}
 */
export function visitParts(visits, key) {
  return visits.map((visit) => {
    const { family, shade, from, to } = visit;
    return {
      key: `${key}/${visitIdentity(visit)}`,
      value: to - from,
      text: `${visitWords(visit)} (${workKind(family)}): ${spanWords(to - from)}`,
      tone: workTone(family, shade),
    };
  });
}

/**
 * A run's active time: the sum of its visits' lengths.
 * @param {Run | undefined} run
 * @returns {number}  whole seconds
 */
export function activeSeconds(run) {
  return visitsOf(run).reduce((sum, { from, to }) => sum + to - from, 0);
}

/**
 * A run's active time by kind of work.
 * @param {Run | undefined} run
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
 * The entries of a Legend for the kinds of work some visits have, each with a sample of every tone they have of it.
 * @param {string} key  the Legend's
 * @param {readonly Visit[]} visits
 * @param {(kind: WorkKind) => string} name  what the Legend calls a kind
 * @returns {readonly GroupElement[]}
 */
export function kindEntries(key, visits, name) {
  const tones = new Set(visits.map(({ family, shade }) => workTone(family, shade)));
  return WORK_KINDS.flatMap((kind) => {
    const entry = `${key}/kind-${kind}`;
    const samples = ["a", "b"].flatMap((end) => {
      const tone = /** @type {Tone} */ (`work-${kind}-${end}`);
      return tones.has(tone) ? [sampleBox(`${entry}/${end}`, tone)] : [];
    });
    return samples.length === 0 ? [] : [legendEntry(entry, samples, name(kind))];
  });
}

/**
 * The time a moment stands at among others, by its stamp, else by its day.
 * @param {Moment | undefined} moment
 * @param {number} second  the second of its day that a moment with a day alone stands at
 * @returns {number | undefined}  whole seconds from 1970; undefined for a moment that names no day
 */
export function timeOf(moment, second) {
  return moment?.seconds ?? (moment?.day === undefined ? undefined : moment.day * DAY_SECONDS + second);
}

const UNDER_WAY = Object.freeze(["building", "planning", "halted", "escalated", "in-progress"]);

/**
 * A run's active time in words.
 * @param {Run | undefined} run
 * @param {string} status  its Row's
 * @returns {string}  such as 3 h 5 min active, with so far after it for a run under way
 */
export function activeWords(run, status) {
  return `${spanWords(activeSeconds(run))} active${UNDER_WAY.includes(status) ? " so far" : ""}`;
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
 * A run's reviews as the slots of a SlotBar.
 * @param {readonly Review[]} reviews
 * @param {Row} row  the Row the run is of
 * @param {string} key  the key each review's number follows
 * @returns {readonly Slot[]}
 */
export function slotsOf(reviews, row, key) {
  return reviews.map((review) => {
    const { word, tone } = VERDICTS[verdictOf(row, review)];
    return { key: `${key}/${review.pass}`, text: `${passName(review.pass)}: ${word}`, tone };
  });
}

/**
 * A run's Quality Reviews: a slot each, what each found, and their counts one after the other.
 * @param {Run} args  the run, which gives qa
 * @param {Row} row  the Row the run is of
 * @param {string} key  the key the elements stand below
 * @param {number} slots  the most reviews of any run beside it, so that every SlotBar has as many slots
 * @returns {readonly BoardElement[]}  the words for none where the run has no review
 */
export function reviewSlots({ qa }, row, key, slots) {
  if (qa.length === 0) {
    return [Text({ key: `${key}/none`, text: "no review recorded" })];
  }
  const read = qa.map((review) => {
    const none = verdictOf(row, review) === "none";
    const words = none ? VERDICTS.none.word : reviewWords(review);
    const { counted, total } = findingsOf(review.findings, review.severity);
    return { pass: review.pass, words, total: counted && !none && words !== undefined ? total : undefined };
  });
  const totals = read.map(({ total }) => total ?? "?");
  const counted = read.filter(({ total }) => total !== undefined).length;
  return kept([
    SlotBar({ key: `${key}/bar`, max: Math.max(slots, qa.length), slots: slotsOf(qa, row, `${key}/bar`) }),
    ...read.map(({ pass, words }) =>
      captionOf(`${key}/${pass}`, words === undefined ? undefined : `${passName(pass)}: ${words}`),
    ),
    counted > 1
      ? Text({ key: `${key}/by-pass`, text: `findings, pass by pass: ${totals.join(" → ")}` })
      : undefined,
  ]);
}
//endregion
