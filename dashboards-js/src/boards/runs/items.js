// The small records that a work board's Rows hand to the modules every board shares, made once for both work boards.
// Every function here is pure.
import { dayWords } from "../calendar.js";
import { VERDICTS } from "../reviews.js";
import { isUnderWay, rowStatus, verdictOf } from "./states.js";

/** @import { ClockItem } from "../clock.js" */
/** @import { FlowItem, FlowSetting } from "../flow.js" */
/** @import { ReviewLook } from "../run.js" */
/** @import { RunItem } from "../run-entries.js" */
/** @import { Moment, Review, Row, WorkBoard } from "./types.js" */

/**
 * How a work board reads the reviews of one of its Rows: each by the verdicts' table, a review left running on a Row
 * that landed or was cancelled as one with no verdict.
 * @param {Row} row
 * @returns {(review: Review) => ReviewLook}
 */
export function lookIn(row) {
  return (review) => {
    const name = verdictOf(row, review);
    const { word, tone } = VERDICTS[name];
    return { name, word, tone, hasVerdict: name !== "none" };
  };
}

/**
 * The day of a Row's landing, where its work is over.
 * @param {Row} row
 * @returns {Moment | undefined}  the landing's day of a Row that has landed or is merged; undefined for any other,
 *   whatever day it holds
 */
export function overAt(row) {
  return ["landed", "merged"].includes(rowStatus(row)) ? row.landed?.date : undefined;
}

/**
 * What one repository places on a clock: its Rows with no chain that have a run or the day of a landing that is over.
 * @param {WorkBoard} model  the repository's, which gives rows
 * @param {string} [repo]  its repository, given on a board of several repositories alone
 * @returns {readonly ClockItem[]}  in the order of the Rows
 */
export function clockItems({ rows }, repo) {
  return rows
    .filter((row) => row.chain === undefined && (row.run !== undefined || overAt(row) !== undefined))
    .map((row) => ({
      number: row.issue,
      ...(repo === undefined ? {} : { repo }),
      title: row.title,
      label: `#${row.issue}`,
      run: row.run,
      landed: overAt(row),
      isOpen: isUnderWay(rowStatus(row)),
    }));
}

// The statuses of a Row that is closed without landing.
const CLOSED = Object.freeze(["abandoned", "not-planned", "duplicate"]);

/**
 * What the figure of issues filed and landed counts of some Rows.
 * @param {readonly Row[]} rows
 * @returns {readonly FlowItem[]}  an item per Row, in their order: filed on the day its issue was created, landed on
 *   its landing's day, and closed for a closed Row and for one that is cancelled, not planned or a duplicate; only a
 *   Row of the status landed counts as landed, and a merged one counts as open still
 */
export function flowItems(rows) {
  return rows.map((row) => {
    const status = rowStatus(row);
    return {
      number: row.issue,
      title: row.title,
      filed: row.created,
      landed: row.landed?.date,
      isLanded: status === "landed",
      isClosed: row.closed || CLOSED.includes(status),
    };
  });
}

/**
 * What the figure of both work boards calls what it counts, and the caption of its end.
 * @type {Pick<FlowSetting, "words" | "until">}
 */
export const ISSUE_FLOW = Object.freeze({
  words: Object.freeze({
    one: "issue",
    opened: "the issues on this board",
    closed:
      "closed without landing (cancelled, not planned, a duplicate, or a tracking issue closed with no merge of its " +
      "own)",
  }),
  until: (end) => `no projection: the lines stop at the board's date, ${dayWords(end)}`,
});

/**
 * What a work board knows of a Row's run, for its entry in the inspector.
 * @param {Row} row
 * @returns {RunItem}  landed, its landing's date; isLanded for the status landed; and isOpen for a status under way
 */
export function runItem(row) {
  const status = rowStatus(row);
  return {
    run: row.run,
    landed: row.landed?.date,
    isLanded: status === "landed",
    isOpen: isUnderWay(status),
    lookOf: lookIn(row),
  };
}
