// The states of a Row and of an impact, each with its glyph, its word and its tone; and what a repository's data says
// of each, of which statuses are of a run under way, and of a Row's Quality Reviews and of the issues it holds up.
// Every table is frozen, its entries in the order a Legend lists them, and every function here is pure.
import { HOLDS } from "../dependencies.js";
import { known, table } from "../looks.js";
import { verdictIn } from "../reviews.js";

/** @import { Hold } from "../dependencies.js" */
/** @import { Verdict } from "../reviews.js" */
/** @import { Blocked, Review, Row } from "./types.js" */

//region Tables
/** The states of a Row. */
export const ROW_STATES = table({
  landed: { glyph: "✓", word: "landed", tone: "good" },
  complete: { glyph: "☑", word: "complete · not merged", tone: "good" },
  building: { glyph: "●", word: "building", tone: "neutral" },
  planning: { glyph: "●", word: "planning", tone: "neutral" },
  halted: { glyph: "⏸", word: "waiting on you", tone: "warning" },
  escalated: { glyph: "⇧", word: "escalated", tone: "serious" },
  abandoned: { glyph: "✕", word: "cancelled", tone: "critical" },
  next: { glyph: "→", word: "next · not started", tone: "neutral", planned: true },
  "not-started": { glyph: "…", word: "not started", tone: "neutral", planned: true },
  "in-progress": {
    glyph: "▸",
    word: "in progress",
    tone: "neutral",
    meaning: "no board: a branch or an open pull request refers to it",
  },
  merged: {
    glyph: "✓",
    word: "merged · awaiting close",
    tone: "good",
    meaning: "no board: its pull request merged, the issue still open",
  },
  "not-planned": {
    glyph: "⊖",
    word: "closed · not planned",
    tone: "neutral",
    meaning: "no board: closed on the tracker as not planned",
  },
  duplicate: {
    glyph: "⊜",
    word: "closed · duplicate",
    tone: "neutral",
    meaning: "no board: closed on the tracker as a duplicate of another issue",
  },
  closed: {
    glyph: "✓",
    word: "closed",
    tone: "good",
    meaning: "a tracking issue closed with every sub-issue of it closed: no merge of its own",
  },
  "no-board": { glyph: "–", word: "no board", tone: "neutral", planned: true },
});
/** @typedef {keyof typeof ROW_STATES} RowState */

/** How far an impact is reconciled with what was built. */
export const IMPACTS = table({
  planned: {
    glyph: "…",
    word: "impact planned",
    tone: "neutral",
    planned: true,
    meaning: "the plan's impact, nothing reconciled yet",
  },
  partial: {
    glyph: "◐",
    word: "impact partly reconciled",
    tone: "warning",
    meaning: "changes recorded as the work lands",
  },
  "as-built": { glyph: "✓", word: "impact as built", tone: "good", meaning: "reconciled with the build" },
});
/** @typedef {keyof typeof IMPACTS} Impact */
//endregion

//region Rows
/**
 * A Row's status.
 * @param {Row} row
 * @returns {RowState}  no-board for a status the board does not know, and for none
 */
export function rowStatus(row) {
  return known(ROW_STATES, row.status) ?? "no-board";
}

/**
 * The state a Row shows: its status, or closed for a landed issue that was closed with no merge of its own.
 * @param {Row} row
 * @returns {RowState}
 */
export function shownState(row) {
  const status = rowStatus(row);
  return status === "landed" && row.closed ? "closed" : status;
}

/**
 * The words of a landed Row that was merged into its tracking issue's branch, while that issue has not landed.
 * @param {Row} row
 * @param {readonly Row[]} rows  the board's Rows, its parent among them where the board has one
 * @returns {string | undefined}  such as landed into feat/issue-10-vault; undefined for any other Row
 */
export function landedInto(row, rows) {
  const into = row.landed?.into;
  if (rowStatus(row) !== "landed" || into === undefined) {
    return undefined;
  }
  const parent = rows.find((other) => other !== row && other.issue === row.parent);
  return parent !== undefined && rowStatus(parent) === "landed" ? undefined : `landed into ${into}`;
}
//endregion

//region Runs under way
const UNDER_WAY = Object.freeze(["building", "planning", "halted", "escalated", "in-progress"]);

/**
 * Whether a status says that a run is under way: its active time is then its time so far.
 * @param {string} status  a Row's
 * @returns {boolean}
 */
export function isUnderWay(status) {
  return UNDER_WAY.includes(status);
}
//endregion

//region Quality Reviews
/**
 * A review's verdict as the board reads it.
 * @param {Row} row  the Row the review is of
 * @param {Review} review
 * @returns {Verdict}  none for a review left running on a Row that landed or was cancelled; running for a verdict that
 *   is left out or that the board does not know
 */
export function verdictOf(row, review) {
  return verdictIn(review, ["landed", "abandoned"].includes(rowStatus(row)));
}

/**
 * The reviews a Row shows: those its board records and, where it records none running and has not approved, the one the
 * Row's step says is running now, unless its number is over a qaMax that is not 0; or, where the last asked for changes
 * on the spot and records no fix, that one marked as fixed in place, or as being fixed at the step remediation.
 * @param {Row} row
 * @returns {readonly Review[]}  the Row's own list where neither is due
 */
export function reviewsShown(row) {
  const { qa, qaMax = 0, step } = row;
  const last = qa.at(-1);
  if (qa.some(({ verdict }) => verdict === "running") || last?.verdict === "approved") {
    return qa;
  }
  if (step === "qa") {
    const pass = qa.reduce((highest, review) => Math.max(highest, review.pass), 0) + 1;
    if (qaMax === 0 || pass <= qaMax) {
      return Object.freeze([...qa, Object.freeze({ pass, verdict: "running", findings: [], severity: [] })]);
    }
  }
  if (last?.verdict === "changes-requested" && last.route === "on-the-spot" && last.inPlace === undefined) {
    const inPlace = step === "remediation" ? "fixing" : "fixed";
    return Object.freeze([...qa.slice(0, -1), Object.freeze({ ...last, inPlace })]);
  }
  return qa;
}
//endregion

//region Holds and impacts
/**
 * What a Row does to an issue it holds up: what the data records, else enables once the Row is done and blocks before.
 * @param {Blocked} blocked
 * @param {Row} row
 * @returns {Hold}
 */
export function holdOf(blocked, row) {
  return known(HOLDS, blocked.hold) ?? (row.state === "CLOSED" || rowStatus(row) === "landed" ? "enables" : "blocks");
}

/**
 * How far a Row's impact is reconciled.
 * @param {Row} row
 * @returns {Impact | undefined}  undefined where nothing is recorded, or a state the board does not know
 */
export function impactOf(row) {
  return known(IMPACTS, row.reconciliation?.state);
}
//endregion
