// What the displays of a run draw alike: the scope they are drawn from, a dated fact, its questions, a review, its open
// points, what it waits for, the issues that landed together with one, and how the run of a unit goes. Every function
// here is pure, and gives undefined where there is nothing to say.
import { Group, Text } from "../../elements/elements.js";
import { wrap } from "../../elements/placements.js";
import { marksOf, pillOf } from "../looks.js";
import { stepName } from "../names.js";
import { chipsOf, factGroup, headed, kept, lineOf, momentText, proseGroup } from "../parts.js";
import { reviewLine, verdictIn } from "../reviews.js";
import { counted } from "../words.js";
import { referenceOf, unitReferences } from "./references.js";
import { mirrorOf, runStandingOf } from "./standing.js";
import { POINT_STATES, RUN_KINDS, isAnswered } from "./states.js";
import { raisedWords, routeWords, stepTitle } from "./steps.js";

/** @import { BoardElement, GroupElement, Mark } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Moment } from "../reading.js" */
/** @import * as Model from "./types.js" */

//region Scopes
/**
 * What the displays of the board's own run are drawn from.
 * @param {string} base  the key they stand below
 * @param {Model.Board} board
 * @returns {Model.Scope}
 */
export function ownScope(base, board) {
  const { model, refs, standing } = board;
  const { landed, step, stopped } = standing;
  const { step: _, ...own } = runStandingOf(model.run, landed || stopped);
  return Object.freeze({
    base,
    run: model.run,
    standing: Object.freeze({
      ...own,
      ...(stopped ? { kind: "cancelled" } : {}),
      ...(step === undefined ? {} : { step }),
    }),
    refs,
    board,
  });
}

/**
 * What the displays of a unit's run are drawn from.
 * @param {Model.Row} row
 * @param {string} base  the key they stand below
 * @param {Model.Board} board
 * @returns {Model.Scope | undefined}  undefined for a unit that is not at work, and for one whose run is not mirrored
 */
export function unitScope(row, base, board) {
  const run = mirrorOf(row, board.standing);
  return (
    run &&
    Object.freeze({
      base,
      run,
      standing: runStandingOf(run, false),
      refs: unitReferences(row, board.refs),
      board,
      unit: row,
    })
  );
}
//endregion

//region Facts and marks
/**
 * A fact that is a moment.
 * @param {string} key
 * @param {string} label
 * @param {Moment | undefined} moment
 * @returns {GroupElement | undefined}  undefined for no moment
 */
export function momentFact(key, label, moment) {
  return moment && factGroup(key, label, [momentText(`${key}/date`, moment)]);
}

/**
 * The name of a Row that a run names.
 * @param {string} id
 * @param {Model.Scope} scope
 * @returns {string}  the board's own, or, of a unit's run, its mirror's; its id where neither gives one
 */
export function nameOfRow(id, { board, run, unit }) {
  const row = board.model.rows.find((one) => one.id === id);
  const mirrored = run.rowNames.find(([name]) => name === id)?.[1];
  return (unit === undefined ? row?.name : mirrored) ?? id;
}

/**
 * The marks of what a run has at work: still while that run or the board's own waits.
 * @param {Model.Scope} scope
 * @returns {readonly Mark[]}
 */
export function workMarks({ board, standing }) {
  return marksOf(standing.held || board.standing.held ? "held" : "active");
}
//endregion

//region Questions and points
/**
 * The questions put to the user, each with its options and its answer, below their count.
 * @param {string} key
 * @param {readonly Model.Question[]} questions
 * @param {Place} place
 * @param {string} [lead]  what the count begins with
 * @returns {GroupElement | undefined}
 */
export function questionList(key, questions, place, lead) {
  if (questions.length === 0) {
    return undefined;
  }
  const answered = questions.filter(isAnswered).length;
  const waiting = questions.length - answered;
  const count = `${answered} of ${counted(questions.length, "question")} answered`;
  const words = `${lead === undefined ? "" : `${lead}: `}${count}${waiting === 0 ? "" : ` · ${waiting} waiting`}`;
  const lines = questions.map((question, index) => {
    const at = `${key}/${index + 1}`;
    const look = POINT_STATES[isAnswered(question) ? "answered" : "waiting"];
    const options = question.options.map((option, number) => proseGroup(`${at}/options/${number + 1}`, option, place));
    return Group({
      key: at,
      children: kept([
        lineOf(`${at}/line`, [pillOf(`${at}/state`, look), proseGroup(`${at}/text`, question.text, place)]),
        headed(`${at}/options`, "options", options),
        answerFact(`${at}/answer`, question, place),
      ]),
    });
  });
  return Group({ key, children: [Text({ key: `${key}/count`, text: words }), ...lines] });
}

/**
 * What came of a question: its answer, or when it was answered or asked.
 * @param {string} key
 * @param {Model.Question} question
 * @param {Place} place
 * @returns {GroupElement | undefined}
 */
function answerFact(key, { answer, answered, asked }, place) {
  if (answer === undefined) {
    return momentFact(key, answered === undefined ? "asked" : "answered", answered ?? asked);
  }
  return factGroup(key, "answer", [
    proseGroup(`${key}/text`, answer, place),
    answered && momentText(`${key}/date`, answered),
  ]);
}

/**
 * The questions a run that waits has still to have answered.
 * @param {Model.Run} run
 * @param {string | undefined} step  the step it waits at
 * @returns {readonly Model.Question[]}  those of the interview at that step, and at another those asked there
 */
export function waitingQuestions(run, step) {
  const asked = step === "interview" ? run.interview : run.asked.filter((question) => question.step === step);
  return asked.filter((question) => !isAnswered(question));
}

/**
 * The open points of a run, below their count.
 * @param {string} key
 * @param {readonly Model.Point[]} points
 * @param {Model.References} refs
 * @param {string} [words]  what the count ends with
 * @returns {GroupElement | undefined}
 */
export function pointList(key, points, refs, words = "") {
  if (points.length === 0) {
    return undefined;
  }
  const lines = points.map(({ raised, ref, text }, index) => {
    const at = `${key}/${index + 1}`;
    const where = raisedWords(raised);
    return lineOf(at, [
      pillOf(`${at}/state`, POINT_STATES.open),
      proseGroup(`${at}/text`, text, refs.place),
      where === "" ? undefined : Text({ key: `${at}/raised`, text: where }),
      ...referenceOf(`${at}/ref`, ref, refs),
    ]);
  });
  const count = `${counted(points.length, "open point")}${words}`;
  return Group({ key, children: kept([Text({ key: `${key}/count`, text: count }), ...lines]) });
}
//endregion

//region Reviews and landings
/**
 * A review with everything its data says of it.
 * @param {string} key
 * @param {Model.RunReview} review
 * @param {boolean} over  whether the run landed or was cancelled
 * @param {Place} place
 * @returns {GroupElement}
 */
export function reviewBlock(key, review, over, place) {
  const { at, date, note, report, route } = review;
  const when = at ?? date;
  const taken = routeWords(route);
  const tested = report === undefined ? undefined : `the test report: \`${report}\` (a build output, not committed)`;
  return Group({
    key,
    children: kept([
      reviewLine(`${key}/line`, review, verdictIn(review, over)),
      when && momentText(`${key}/when`, when),
      taken === undefined ? undefined : Text({ key: `${key}/route`, text: `route: ${taken}` }),
      proseGroup(`${key}/note`, note, place),
      proseGroup(`${key}/report`, tested, place),
    ]),
  });
}

/**
 * The issues that landed together with one: the others its pull request closed.
 * @param {string} key
 * @param {readonly number[]} numbers
 * @param {string | undefined} repo  the repository they are of; undefined for the board's own
 * @param {Place} place
 * @returns {GroupElement | undefined}
 */
export function landedTogether(key, numbers, repo, place) {
  const issues = numbers.map((number) => ({ number, repo }));
  return factGroup(key, "landed together with", chipsOf(key, issues, place));
}
//endregion

//region How a run goes
/**
 * What a run waits for.
 * @param {string} key
 * @param {Model.Run} run
 * @param {Model.RunStanding} standing
 * @param {Place} place
 * @returns {BoardElement | undefined}  undefined for a run that does not wait
 */
export function waitLine(key, run, standing, place) {
  const { kind } = standing;
  if (kind === "escalated") {
    const text = "Escalated: the run waits while the issue's scope is re-decided.";
    return Text({ key, tone: "serious", text });
  }
  if (kind !== "halted") {
    return undefined;
  }
  const what =
    proseGroup(`${key}/text`, run.waitingOn ?? run.detail, place) ?? Text({ key: `${key}/text`, text: "(not stated)" });
  return Group({
    key,
    tone: "warning",
    place: wrap(),
    children: [Text({ key: `${key}/label`, text: "Waiting on you:" }), what],
  });
}

/**
 * How the run of a unit goes, in one line: its step, or that it waits and where, or that it was cancelled.
 * @param {string} key
 * @param {Model.Scope} scope
 * @param {boolean} marked  whether its Pill carries the mark of what is at work
 * @returns {GroupElement}
 */
export function runState(key, scope, marked) {
  const { context, kind, step } = scope.standing;
  const look = RUN_KINDS[kind];
  const at = step === undefined ? "?" : stepTitle(step, context);
  const words = kind === "run" ? `run at ${at}` : look.word;
  const marks = marked && kind !== "cancelled" ? workMarks(scope) : [];
  // A run that waits on the user names a fix step by its route alone.
  const where = kind === "halted" && step !== undefined ? stepName(step, context.route) : at;
  const isWaiting = (kind === "halted" || kind === "escalated") && step !== undefined;
  return Group({
    key,
    place: wrap(),
    children: kept([
      pillOf(`${key}/state`, look, words, marks),
      isWaiting ? Text({ key: `${key}/at`, text: `at ${where}` }) : undefined,
    ]),
  });
}
//endregion
