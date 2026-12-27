// A tracking issue's units as counts and as steps: how many landed of those its total counts, those at work with what
// each does, the one up next, and a StepBar of a step per unit. Every function here is pure.
import { StepBar } from "../../elements/elements.js";
import {
  isLandedState,
  isLeftForLater,
  isReadGoing,
  isUnitAtWork,
  mirrorOf,
  nameOfUnit,
  openBlockers,
  rowState,
  runStandingOf,
} from "./standing.js";
import { RUN_KINDS, readingWords } from "./states.js";
import { stepTitle } from "./steps.js";

/** @import { StepBarElement } from "../../elements/types.js" */
/** @import { Unit } from "../types.js" */
/** @import * as Model from "./types.js" */

/**
 * What a unit at work does, in words.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {string}
 */
function wordsOfUnit(row, standing) {
  const mirror = mirrorOf(row, standing);
  if (mirror !== undefined) {
    const { context, kind, step } = runStandingOf(mirror, false);
    const running = step === undefined ? "in progress" : `in progress (${stepTitle(step, context)})`;
    return kind === "run" ? running : RUN_KINDS[kind].word;
  }
  const { live, reading } = row.unit ?? {};
  const isRead = live === undefined && rowState(row, standing) === "pending" && isReadGoing(row);
  return isRead && reading !== undefined ? readingWords(reading) : "in progress";
}

/**
 * A unit as the progress of its tracking issue names it.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Unit}
 */
function unitOf(row, board) {
  const { issue, repo, slug } = nameOfUnit(row);
  const n = row.unit?.n;
  return Object.freeze({
    ...(n === undefined ? {} : { n }),
    ...(issue === undefined ? {} : { issue }),
    ...(repo === undefined ? {} : { repo }),
    ...(slug === undefined ? {} : { slug: row.id }),
    blockedBy: Object.freeze(openBlockers(row, board).map(({ named }) => named)),
    words: wordsOfUnit(row, board.standing),
  });
}

/**
 * A tracking issue's units in landing order, with how many have landed.
 * @param {Model.Board} board  with no chain yet
 * @returns {Model.UnitChain}
 */
export function chainOf(board) {
  const { model, standing } = board;
  const units = model.rows.filter(({ unit }) => unit !== undefined);
  /** @param {string} state */
  const inState = (state) => units.filter((row) => rowState(row, standing) === state).length;
  /** @param {Model.Row} row */
  const isOut = (row) => ["dropped", "deferred"].includes(rowState(row, standing)) || isLeftForLater(row, standing);
  const counted = Object.freeze(units.filter((row) => !isOut(row)));
  const landed = counted.filter((row) => isLandedState(rowState(row, standing))).length;
  const complete = inState("complete");
  const isOver = standing.landed || standing.stopped;
  const atWork = isOver ? [] : units.filter((row) => isUnitAtWork(row, standing));
  const done = standing.landed || (counted.length > 0 && landed === counted.length);
  const isStopped = standing.stopped && !done;
  const isStarted = landed + atWork.length + complete > 0;
  return Object.freeze({
    counted,
    total: counted.length,
    landed,
    dropped: inState("dropped"),
    deferred: inState("deferred"),
    left: units.filter((row) => isLeftForLater(row, standing)).length,
    planned: !isStarted && !done && !isStopped,
    done,
    closed: standing.closed,
    current: Object.freeze(atWork.map((row) => unitOf(row, board))),
    ...(standing.next === undefined ? {} : { next: unitOf(standing.next, board) }),
    complete,
    ...(isStopped ? { stopped: /** @type {const} */ (true) } : {}),
  });
}

/**
 * Where a unit's step of the chain stands.
 * @param {Model.Row} row
 * @param {Model.Standing} standing
 * @returns {"done" | "current" | "todo"}
 */
function statusOf(row, standing) {
  const state = rowState(row, standing);
  if (isLandedState(state)) {
    return "done";
  }
  const isGoing = !standing.landed && !standing.stopped && isUnitAtWork(row, standing);
  return isGoing || ["complete", "in-progress", "partially-built"].includes(state) ? "current" : "todo";
}

/**
 * The units a tracking issue counts, as a StepBar.
 * @param {string} key
 * @param {Model.Board} board
 * @param {(row: Model.Row) => string} text  what a unit's step says
 * @returns {StepBarElement | undefined}  undefined where none is counted
 */
export function chainSteps(key, board, text) {
  const { counted } = board.chain ?? chainOf(board);
  return counted.length === 0
    ? undefined
    : StepBar({
        key,
        steps: counted.map((row) => ({
          key: `${key}/${row.id}`,
          text: text(row),
          status: statusOf(row, board.standing),
        })),
      });
}
