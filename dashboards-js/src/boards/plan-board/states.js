// The states only an issue's board shows, each with its glyph, its word and its tone: of the board, of its run, of an
// option, a research question, a point, a stage, a unit's run and a review's result; and the look of an option, of a
// stage and of a unit read from another repository. Every table is frozen, its entries in the order a Legend lists
// them, and every function here is pure.
import { AS_BUILT, known, namesOf, table } from "../looks.js";

/** @import { Look } from "../looks.js" */
/** @import { Option, PlanStage, Question, Reading, Researched, Settlement } from "./types.js" */

//region Tables
/** The statuses of an issue. */
export const STATUSES = table({
  planned: { glyph: "…", word: "planned · nothing built", tone: "neutral", planned: true },
  building: { glyph: "●", word: "building", tone: "neutral" },
  built: { glyph: "✓", word: "built", tone: "good" },
  abandoned: { glyph: "✕", word: "abandoned", tone: "critical" },
});

/** Where a board's run stands, as the head of the WIP Panel says it. */
export const HEAD_STATES = table({
  working: { glyph: "●", word: "Work in progress", tone: "accent", meaning: "the run is under way" },
  halted: { glyph: "⏸", word: "Waiting on you", tone: "warning", meaning: "the run waits for your answer" },
  escalated: {
    glyph: "⇧",
    word: "Escalated",
    tone: "serious",
    meaning: "the run waits while the issue's scope is re-decided",
  },
  cancelled: {
    glyph: "✕",
    word: "Cancelled",
    tone: "critical",
    meaning: "the run was cancelled before it landed; nothing is at work",
  },
  landed: { glyph: "✓", word: "Landed", tone: "good", meaning: "merged; nothing is at work" },
  closed: {
    glyph: "✓",
    word: "Closed",
    tone: "good",
    meaning: "every unit closed, no merge of its own; nothing is at work",
  },
  "not-started": {
    glyph: "…",
    word: "Not started",
    tone: "neutral",
    planned: true,
    meaning: "its board was laid before its run",
  },
});

/** What the verdict made of an option. */
export const OPTION_STATES = table({
  accepted: { glyph: "✓", word: "accepted", tone: "good", meaning: "the option the verdict took" },
  partial: {
    glyph: "◐",
    word: "partial",
    tone: "warning",
    meaning: "adopted in part: what was taken, what wasn't",
  },
  deferred: {
    glyph: "◌",
    word: "deferred",
    tone: "warning",
    planned: true,
    meaning: "left open at plan time, settled in column 4",
  },
  declined: { glyph: "✕", word: "declined", tone: "critical", meaning: "ruled out, with the trade-off" },
});

/** How far a research question is, the least advanced first. */
export const RESEARCH_STATES = table({
  planning: { glyph: "✎", word: "planning", tone: "critical", meaning: "the question is being drafted" },
  researching: { glyph: "↻", word: "researching", tone: "serious", meaning: "being researched" },
  returned: {
    glyph: "✓",
    word: "returned",
    tone: "serious",
    meaning: "its findings are back, awaiting verification",
  },
  verifying: { glyph: "◇", word: "verifying", tone: "warning", meaning: "its findings are being verified" },
  complete: { glyph: "✔", word: "complete", tone: "good", meaning: "verified; kept until the plan is accepted" },
});

/** The states of an open point and of a question put to the user. */
export const POINT_STATES = table({
  open: { glyph: "!", word: "open", tone: "warning", meaning: "raised during the run, not resolved yet" },
  answered: { glyph: "✓", word: "answered", tone: "neutral", meaning: "a question put to you, answered" },
  waiting: {
    glyph: "?",
    word: "waiting on you",
    tone: "warning",
    meaning: "a question put to you, not answered yet",
  },
});

/**
 * Whether a question put to the user is answered.
 * @param {Question} question
 * @returns {boolean}
 */
export function isAnswered(question) {
  return question.answer !== undefined || question.answered !== undefined;
}

/** The states of a stage, and of a unit's part of a step. One at work looks as a Row in progress does. */
export const STAGE_STATES = table({
  done: {
    glyph: "✓",
    word: "done",
    tone: "strong-neutral",
    meaning: "a stage finished, or a unit whose part of the step is done",
  },
  passed: { glyph: "✓", word: "passed", tone: "good", meaning: "a check stage that passed" },
  failed: { glyph: "✕", word: "failed", tone: "critical", meaning: "a check stage that failed" },
  current: AS_BUILT["in-progress"],
  todo: {
    glyph: "…",
    word: "to come",
    tone: "neutral",
    planned: true,
    meaning: "a stage to come, or a unit whose part of the step is to come",
  },
  unfinished: {
    glyph: "…",
    word: "in progress when the step ended",
    tone: "neutral",
    planned: true,
    meaning: "a stage at work when its step ended",
  },
  unstarted: {
    glyph: "…",
    word: "not started",
    tone: "neutral",
    planned: true,
    meaning: "a stage not started when its step ended",
  },
});

/** The states only a stage of the plan or of an architecture has. */
export const PLAN_STAGE_STATES = table({
  accepted: { glyph: "✓", word: "accepted", tone: "good", meaning: "a check/accept round that accepted it" },
  "sent-back": {
    glyph: "↺",
    word: "sent back",
    tone: "warning",
    meaning: "a check/accept round that sent it back to be revised, not failed",
  },
  unrecorded: {
    glyph: "…",
    word: "not recorded",
    tone: "neutral",
    planned: true,
    meaning: "a stage passed over, its report not recorded",
  },
});

/** How the run of a unit at work goes. */
export const RUN_KINDS = table({
  run: { glyph: "▶", word: "run", tone: "neutral", meaning: "a unit in progress: its own run's step, from its board" },
  halted: { glyph: "⏸", word: "waiting on you", tone: "warning", meaning: "the unit's run waits on you" },
  escalated: { glyph: "⇧", word: "escalated", tone: "serious", meaning: "the unit's scope is being re-decided" },
  cancelled: { glyph: "✕", word: "run cancelled", tone: "critical", meaning: "the unit's run was abandoned" },
});

/** What a review came to, by its verdict and the severity of its findings. */
export const REVIEW_RESULTS = table({
  pass: { glyph: "✓", word: "passed", tone: "good" },
  minor: { glyph: "~", word: "minor findings only", tone: "warning" },
  other: { glyph: "✕", word: "other findings", tone: "critical" },
  running: { glyph: "…", word: "running", tone: "accent" },
  none: { glyph: "–", word: "no verdict recorded", tone: "neutral" },
  unused: { glyph: "…", word: "a review not used", tone: "neutral", planned: true },
});
//endregion

//region Looks
/**
 * A look with other words than its state's.
 * @param {Look} look
 * @param {string} word
 * @returns {Look}
 */
function worded(look, word) {
  return Object.freeze({ ...look, word });
}

/**
 * The look of an option: its verdict's, which says so where a partial one was chosen, or, for one left open that a
 * change settled, the settling verdict's.
 * @param {Option} option
 * @param {Settlement | undefined} settlement  how the change settled it
 * @returns {Look}  declined for a verdict the board does not know and for none; accepted for one that settles and is
 *   not among accepted, partial and declined
 */
export function optionLook(option, settlement) {
  const state = known(OPTION_STATES, option.verdict) ?? "declined";
  if (state === "deferred" && settlement !== undefined) {
    const settled = known(OPTION_STATES, settlement.verdict) ?? "accepted";
    const look = OPTION_STATES[settled === "deferred" ? "accepted" : settled];
    return worded(look, `${OPTION_STATES.deferred.word} → ${look.word}`);
  }
  const look = OPTION_STATES[state];
  return state === "partial" && option.chosen ? worded(look, `${look.word} · chosen`) : look;
}

/**
 * A done stage's look, which says so where the stage was recorded after its time.
 * @param {Look} look
 * @param {boolean | undefined} late
 * @returns {Look}
 */
function timedLook(look, late) {
  return late === true ? worded(look, `${look.word} · time not recorded`) : look;
}

/**
 * The look of a stage of an implementation, of a fix or of the Document step.
 * @param {{ readonly state?: string; readonly kind?: string; readonly result?: string; readonly late?: boolean }} stage
 * @param {boolean} finished  whether its step has ended
 * @returns {Look}  for a state the board does not know, to come, or not started once its step has ended
 */
export function stageLook(stage, finished) {
  const { state, kind, result, late } = stage;
  if (state === "done") {
    const checked = kind === "check" && (result === "passed" || result === "failed") ? result : "done";
    return timedLook(STAGE_STATES[checked], late);
  }
  if (state === "current") {
    return STAGE_STATES[finished ? "unfinished" : "current"];
  }
  return STAGE_STATES[finished ? "unstarted" : "todo"];
}

/**
 * The look of a stage of the plan or of an architecture.
 * @param {PlanStage} stage
 * @param {boolean} passed  whether a later stage of its list is not to come
 * @param {boolean} finished  whether its step has ended
 * @returns {Look}
 */
export function planStageLook(stage, passed, finished) {
  const { id, state, result, late } = stage;
  if (state === "done") {
    const accepted = result === "accepted" ? PLAN_STAGE_STATES.accepted : STAGE_STATES.done;
    const checked = result === "sent back" ? PLAN_STAGE_STATES["sent-back"] : accepted;
    return timedLook(id === "check" ? checked : STAGE_STATES.done, late);
  }
  if (state === "current") {
    return STAGE_STATES[finished ? "unfinished" : "current"];
  }
  return passed || finished ? PLAN_STAGE_STATES.unrecorded : STAGE_STATES.todo;
}
//endregion

//region Research
/**
 * How far a research question is.
 * @param {Researched} question
 * @returns {keyof typeof RESEARCH_STATES}  for a state the board does not know and for none, returned where it has
 *   findings, else researching
 */
export function researchState(question) {
  return known(RESEARCH_STATES, question.state) ?? (question.findings === undefined ? "researching" : "returned");
}

/**
 * Whether the findings of a research question have come back.
 * @param {Researched} question
 * @returns {boolean}
 */
export function isReturned(question) {
  const order = namesOf(RESEARCH_STATES);
  return order.indexOf(researchState(question)) >= order.indexOf("returned");
}
//endregion

//region A unit read from another repository
/** The statuses of a unit under way, and their words. */
const GOING = Object.freeze(
  /** @type {const} */ ({
    planning: "in progress",
    building: "in progress",
    "in-progress": "in progress",
    complete: "complete, not merged",
    merged: "merged, awaiting close",
    halted: "waiting on you",
    escalated: "escalated",
  }),
);
/** The words of a unit that has ended. */
const ENDED = Object.freeze(
  /** @type {const} */ ({
    landed: "landed",
    abandoned: "cancelled",
    "not-planned": "closed, not planned",
    duplicate: "closed as a duplicate",
  }),
);
/** The steps of a tracking issue that has landed its plan and started no unit. */
const BEFORE_UNITS = Object.freeze(["merge", "sub-issues", "boards"]);

/**
 * Whether a unit read from another repository is under way.
 * @param {Reading} reading
 * @returns {boolean}  false for a status that is not of a unit under way, and for a tracking issue whose plan has
 *   landed and that has started no unit of its own
 */
export function readingGoes(reading) {
  const { status, step, chain } = reading;
  const waitsForUnits = chain?.started === false && step !== undefined && BEFORE_UNITS.includes(step);
  return known(GOING, status) !== undefined && !waitsForUnits;
}

/**
 * Where a unit read from another repository stands, in words: those of its status, or, for one in progress that
 * readingGoes says is not under way, that no unit of its own has started.
 * @param {Reading} reading
 * @returns {string}  not started for a status the board does not know and for none; empty for a unit nothing is read of
 */
export function readingWords(reading) {
  if (reading.unread) {
    return "";
  }
  const going = known(GOING, reading.status);
  if (going === undefined) {
    const ended = known(ENDED, reading.status);
    return ended === undefined ? "not started" : ENDED[ended];
  }
  const words = GOING[going];
  return words === "in progress" && !readingGoes(reading) ? "planned, no unit of its own started" : words;
}
//endregion
