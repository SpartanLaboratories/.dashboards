// A Quality Review as every board shows it: its verdict, what it found in words, whether its findings are fixed in
// place, its line and its entries in a Legend. Every table is frozen, its entries in the order a Legend lists them, and
// every function here is pure.
import { Tag } from "../elements/elements.js";
import { known, namesOf, pillOf, stateEntry, table } from "./looks.js";
import { findingsOf, passName } from "./names.js";
import { boxEntry, captionOf, lineOf } from "./parts.js";

/** @import { GroupElement } from "../elements/types.js" */
/** @import { Review } from "./types.js" */

//region Tables
/** The verdicts of a Quality Review. */
export const VERDICTS = table({
  approved: { glyph: "✓", word: "approved", tone: "good" },
  "changes-requested": { glyph: "✕", word: "changes requested", tone: "critical" },
  running: { glyph: "…", word: "in progress", tone: "neutral", planned: true },
  none: { glyph: "–", word: "no verdict recorded", tone: "neutral" },
});
/** @typedef {keyof typeof VERDICTS} Verdict */

/** What stands beside a review whose findings are fixed with no additional review, by whether they are fixed yet. */
export const IN_PLACE = Object.freeze({
  fixed: Object.freeze({
    words: "✎ fixed in place · no additional review",
    meaning: "the findings were fixed on the spot, and no additional review ran",
  }),
  fixing: Object.freeze({
    words: "✎ fixing in place · no additional review",
    meaning: "the findings are being fixed on the spot; no additional review will run",
  }),
});

/** What the figures beside a review's Pill are. */
export const FINDINGS_WORDS =
  "n findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by severity " +
  "(minor, other), then by kind (documentation, test, code)";

/** @type {Readonly<Record<Verdict, string>>} */
const VERDICT_MEANINGS = Object.freeze({
  approved: "a review verdict",
  "changes-requested": "a review verdict",
  running: "the review running now",
  none: "a review recorded as running on a board that has landed or was cancelled: no verdict on record",
});
//endregion

//region What a review's data says
/**
 * A review's verdict as the board reads it.
 * @param {Review} review
 * @param {boolean} over  whether the run the review is of has landed or was cancelled
 * @returns {Verdict}  none for a review left running on a run that is over; running for a verdict that is left out or
 *   that the board does not know
 */
export function verdictIn(review, over) {
  const verdict = known(VERDICTS, review.verdict) ?? "running";
  return review.verdict === "running" && over ? "none" : verdict;
}

/**
 * What a review found, in words.
 * @param {Review} review
 * @returns {string | undefined}  its findings' line, or findings not recorded; undefined for a review recorded as
 *   running
 */
export function reviewWords(review) {
  return review.verdict === "running" ? undefined : findingsOf(review.findings, review.severity).line;
}

/**
 * The key of the words beside a review whose findings are fixed in place.
 * @param {Review} review
 * @returns {keyof typeof IN_PLACE | undefined}  undefined where they are not
 */
export function inPlaceOf(review) {
  if (review.inPlace === undefined) {
    return undefined;
  }
  return review.inPlace === "fixing" ? "fixing" : "fixed";
}

/**
 * Whether the count of a review's findings is written beside it.
 * @param {Review} review
 * @returns {boolean}
 */
export function hasFindings(review) {
  return reviewWords(review) !== undefined && review.findings.length + review.severity.length > 0;
}
//endregion

//region What is drawn of it
/**
 * A review as one line: its number and its verdict, whether its findings are fixed in place, and what it found.
 * @param {string} key
 * @param {Review} review
 * @param {Verdict} verdict  the one its Pill shows
 * @returns {GroupElement | undefined}  as lineOf gives it, with the Pill always in it
 */
export function reviewLine(key, review, verdict) {
  const look = VERDICTS[verdict];
  const inPlace = inPlaceOf(review);
  return lineOf(key, [
    pillOf(`${key}/verdict`, look, `${passName(review.pass)} · ${look.word}`),
    inPlace && Tag({ key: `${key}/in-place`, text: IN_PLACE[inPlace].words }),
    captionOf(`${key}/findings`, reviewWords(review)),
  ]);
}

/**
 * The entries of a Legend for the verdicts and the fixes in place drawn.
 * @param {string} key  the Legend's
 * @param {ReadonlySet<Verdict>} verdicts
 * @param {ReadonlySet<string | undefined>} inPlace  those of the reviews drawn; undefined for a review with
 *   none
 * @returns {readonly GroupElement[]}
 */
export function reviewEntries(key, verdicts, inPlace) {
  return [
    ...namesOf(VERDICTS)
      .filter((verdict) => verdicts.has(verdict))
      .map((verdict) => {
        const meaning = `${VERDICT_MEANINGS[verdict]}, by its Quality Review number`;
        return stateEntry(`${key}/${verdict}`, VERDICTS[verdict], meaning);
      }),
    ...namesOf(IN_PLACE)
      .filter((how) => inPlace.has(how))
      .map((how) =>
        boxEntry(`${key}/${how}`, { tone: "neutral" }, `${IN_PLACE[how].words}, ${IN_PLACE[how].meaning}`),
      ),
  ];
}
//endregion
