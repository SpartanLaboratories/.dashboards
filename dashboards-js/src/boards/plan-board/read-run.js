// The reading of a run of an issue's board, its own or a unit's mirror, with its history, its reviews and its
// questions; of what names an issue; and of the lines of the trail and the milestones, which a mirror holds too. What
// the board does not show is left unread, whatever it holds. Every function here is pure and throws for no JSON value.
import { FINDING_KINDS, FINDING_SEVERITIES } from "../names.js";
import {
  MAX_LEVELS,
  blocksReader,
  countFrom,
  countsOf,
  isName,
  isObject,
  listOf,
  made,
  modelled,
  namedOf,
  objectOf,
  onceBy,
  onceOf,
  present,
  readFlag,
  readMoment,
  readName,
  readText,
  waitsOnReader,
  wrongForm,
} from "../reading.js";

/** @import { Reader } from "../reading.js" */
/** @import { Named } from "../types.js" */
/** @import * as Model from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);
const readCount = countFrom(0);
const readNumber = countFrom(1);
const readTexts = listOf(readText);

//region Issues
// An issue of another repository: <owner>/<name>, then '#' and its number, from 1.
//language=RegExp
const ISSUE_REFERENCE = /^([\w.-]+\/[\w.-]+)#([1-9][0-9]*)$/u;

/**
 * What a value that refers to an issue names.
 * @param {unknown} value
 * @param {string} own  the board's own repository
 * @param {boolean} units  whether it may name a unit by its number
 * @returns {Named | undefined}  undefined for a value of no form a reference has
 */
function namedIn(value, own, units) {
  /** @param {unknown} number @param {number} least @returns {number is number} */
  const isWhole = (number, least) => Number.isSafeInteger(number) && Number(number) >= least;
  if (typeof value === "string") {
    const [, repo, digits] = ISSUE_REFERENCE.exec(value) ?? [];
    const issue = Number(digits);
    if (repo === undefined || !repo.split("/").every(isName) || !isWhole(issue, 1)) {
      return undefined;
    }
    return repo === own ? { issue } : { issue, repo };
  }
  if (units && isObject(value)) {
    const { unit } = value;
    // -0, which JSON can write, is read as 0.
    return isWhole(unit, 0) ? { unit: unit + 0 } : undefined;
  }
  return isWhole(value, 1) ? { issue: value } : undefined;
}

/**
 * The reader of what names an issue: the number of one of the board's own repository, "<owner>/<name>#<n>" for one of
 * another, and, where a unit may be meant, { "unit": <n> } for one that has no issue. The board's own repository is
 * left out, so that an issue has one identity however it is written. Any other value is a field-form.
 * @param {string} own  the board's own repository
 * @param {boolean} units  whether a unit may be meant
 * @returns {Reader<Named>}
 */
export function namedReader(own, units) {
  const form = `an issue's number or "<owner>/<name>#<n>"${units ? ' or { "unit": <n> }' : ""}`;
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    const named = namedIn(value, own, units);
    return named === undefined ? wrongForm(form, value, path, found) : Object.freeze(named);
  };
}
//endregion

//region Lines of the history
/**
 * Reads the milestones of a board or of a run's mirror. A value that is no list is a field-type.
 * @type {Reader<readonly Model.Milestone[]>}
 */
export const readMilestones = listOf(
  objectOf({ column: readText, label: readText, date: readMoment, ref: readText, note: readText }),
);

/**
 * Reads the trail of a run's mirror, which holds no phase. A value that is no list is a field-type.
 * @type {Reader<readonly Model.TrailLine[]>}
 */
export const readTrail = listOf(objectOf({ date: readMoment, label: readText, ref: readText }));

/**
 * Reads the board's own trail, the column of each line held as its phase: a line is placed by its label alone, and one
 * that held a column would be placed by it, as a milestone is. A value that is no list is a field-type.
 * @type {Reader<readonly Model.PhasedLine[]>}
 */
export const readPhasedTrail = listOf(
  made(objectOf({ date: readMoment, label: readText, ref: readText, column: readText }), ({ column, ...line }) =>
    Object.freeze({ ...line, ...(column === undefined ? {} : { phase: column }) }),
  ),
);
//endregion

//region Questions and points
/** @type {Reader<readonly Model.Question[]>} */
const readQuestions = listOf(
  made(
    objectOf({
      text: readText,
      options: readTexts,
      answer: readText,
      asked: readMoment,
      answered: readMoment,
      step: readName,
    }),
    ({ text, ...question }) =>
      text === undefined ? undefined : Object.freeze({ ...question, text, options: question.options ?? NONE }),
  ),
);

/** @type {Reader<readonly Model.Researched[]>} */
const readResearched = onceBy(
  made(
    objectOf(
      {
        question: readName,
        rows: readTexts,
        findings: readText,
        state: readText,
        started: readMoment,
        returned: readMoment,
      },
      ["question"],
    ),
    (question) => modelled({ ...question, rows: question.rows ?? NONE }),
  ),
  ({ question }) => (question === undefined ? undefined : [question, "question"]),
);

/** @type {Reader<Model.Research>} */
const readResearch = made(
  objectOf({ phase: readText, drafted: readCount, since: namedOf(readMoment), nothing: readFlag }),
  (research) => Object.freeze({ ...research, since: research.since ?? NONE, nothing: research.nothing ?? false }),
);

/**
 * Reads whether a point is resolved: any words say so, as true does.
 * @type {Reader<boolean>}
 */
function readResolved(value, path, found) {
  return typeof value === "boolean" ? value : readText(value, path, found) !== undefined;
}

/** @type {Reader<readonly Model.Point[]>} */
const readPoints = listOf(
  made(objectOf({ text: readText, raised: readText, ref: readText, resolved: readResolved }), ({ text, ...point }) =>
    text === undefined ? undefined : Object.freeze({ ...point, text, resolved: point.resolved ?? false }),
  ),
);
//endregion

//region Stages
/**
 * What gives an entry its identity by its id.
 * @param {{ readonly id?: string }} entry
 * @returns {readonly [string, string] | undefined}  undefined for an entry that has none and stands by its place
 */
function byId({ id }) {
  return id === undefined ? undefined : [id, "id"];
}

const ROUND = {
  started: readMoment,
  finished: readMoment,
  report: readText,
  result: readText,
  reopened: readText,
};
/** @type {Reader<readonly Model.Round[]>} */
const readRounds = listOf(objectOf(ROUND));

/** @type {Reader<readonly Model.PlanStage[]>} */
const readPlanStages = onceBy(
  /** @type {Reader<Model.PlanStage>} */ (
    made(objectOf({ ...ROUND, id: readName, state: readText, late: readFlag, rounds: readRounds }, ["id"]), (stage) =>
      modelled({ ...stage, late: stage.late ?? false, rounds: stage.rounds ?? NONE }),
    )
  ),
  byId,
);

/**
 * The reader of the substages at a level below a stage, those they hold among them. A list below the most levels that
 * holds an entry is a tree-depth at it, and is not read.
 * @param {number} level  1 for the substages of a stage
 * @returns {Reader<readonly Model.Substage[]>}
 */
function substagesAt(level) {
  return (value, path, found) => {
    if (level > MAX_LEVELS && Array.isArray(value) && value.length > 0) {
      found.push({ rule: "tree-depth", path, message: `must nest no deeper than ${MAX_LEVELS} levels` });
      return undefined;
    }
    const fields = {
      id: readName,
      name: readText,
      state: readText,
      finished: readMoment,
      steps: substagesAt(level + 1),
    };
    const readSubstage = made(objectOf(fields), (stage) => Object.freeze({ ...stage, steps: stage.steps ?? NONE }));
    return onceBy(readSubstage, byId)(value, path, found);
  };
}

/** @type {Reader<readonly Model.Stage[]>} */
const readStages = onceBy(
  made(
    objectOf({
      id: readName,
      name: readText,
      state: readText,
      brief: readText,
      kind: readText,
      ref: readText,
      rows: readTexts,
      started: readMoment,
      finished: readMoment,
      report: readText,
      result: readText,
      late: readFlag,
      steps: substagesAt(1),
    }),
    (stage) =>
      Object.freeze({
        ...stage,
        rows: stage.rows ?? NONE,
        late: stage.late ?? false,
        steps: stage.steps ?? NONE,
      }),
  ),
  byId,
);

/** @type {Reader<readonly Model.FixStage[]>} */
const readFixStages = onceBy(
  made(
    objectOf({
      id: readName,
      name: readText,
      what: readText,
      state: readText,
      started: readMoment,
      finished: readMoment,
      report: readText,
      rounds: readRounds,
      reopened: readText,
    }),
    ({ what, name = what, ...stage }) =>
      Object.freeze({ ...stage, ...(name === undefined ? {} : { name }), rounds: stage.rounds ?? NONE }),
  ),
  byId,
);
//endregion

//region Reviews
/** @type {Reader<readonly Model.RunReview[]>} */
const readReviews = onceBy(
  made(
    objectOf(
      {
        pass: readNumber,
        verdict: readText,
        route: readText,
        note: readText,
        report: readText,
        date: readMoment,
        at: readMoment,
        findings: countsOf(FINDING_KINDS),
        severity: countsOf(FINDING_SEVERITIES),
      },
      ["pass"],
    ),
    (review) => modelled({ ...review, findings: review.findings ?? NONE, severity: review.severity ?? NONE }),
  ),
  ({ pass }) => (pass === undefined ? undefined : [String(pass), "pass"]),
);
//endregion

//region Runs
/** What a run, a visit of its history and a step read back all hold. */
const FACTS = {
  interview: readQuestions,
  asked: readQuestions,
  questions: readResearched,
  research: readResearch,
  plan: made(
    objectOf({ state: readText, from: readText, pass: readNumber, against: readText, stages: readPlanStages }),
    (plan) => Object.freeze({ ...plan, stages: plan.stages ?? NONE }),
  ),
  architecture: made(objectOf({ stages: readPlanStages }), ({ stages }) => stages),
  stages: readStages,
  remediation: made(objectOf({ pass: readNumber, route: readText, steps: readFixStages }), (fix) =>
    Object.freeze({ ...fix, steps: fix.steps ?? NONE }),
  ),
  document: made(objectOf({ tasks: readFixStages }), ({ tasks }) => tasks),
  qa: readReviews,
  open: readPoints,
  branch: readText,
  detail: readText,
  units: made(objectOf({ done: readCount, total: readCount }), ({ done, total }) =>
    done === undefined || total === undefined ? undefined : Object.freeze({ done, total }),
  ),
  event: objectOf({ name: readText, at: readMoment, note: readText }),
};

/**
 * What is read of a run with an empty list for each one its data leaves out.
 * @template {{
 *   readonly interview?: Model.Facts["interview"];
 *   readonly asked?: Model.Facts["asked"];
 *   readonly questions?: Model.Facts["questions"];
 *   readonly architecture?: Model.Facts["architecture"];
 *   readonly stages?: Model.Facts["stages"];
 *   readonly document?: Model.Facts["document"];
 *   readonly qa?: Model.Facts["qa"];
 *   readonly open?: Model.Facts["open"];
 * }} T
 * @param {T} read
 */
function withLists(read) {
  return {
    ...read,
    interview: read.interview ?? NONE,
    asked: read.asked ?? NONE,
    questions: read.questions ?? NONE,
    architecture: read.architecture ?? NONE,
    stages: read.stages ?? NONE,
    document: read.document ?? NONE,
    qa: read.qa ?? NONE,
    open: read.open ?? NONE,
  };
}

/** @type {Reader<Model.PastVisit>} */
const readVisit = made(
  objectOf({
    ...FACTS,
    since: readMoment,
    ended: readMoment,
    endedBy: readText,
    to: readText,
    held: readFlag,
    outage: readText,
  }),
  (visit) => Object.freeze({ ...withLists(visit), held: visit.held ?? false }),
);

/** @type {Reader<Model.Recon>} */
const readRecon = made(
  objectOf({
    ...FACTS,
    ended: readMoment,
    sized: readMoment,
    trail: readTrail,
    milestones: readMilestones,
    planStages: readPlanStages,
    archStages: readPlanStages,
  }),
  (step) =>
    Object.freeze({
      ...withLists(step),
      trail: step.trail ?? NONE,
      milestones: step.milestones ?? NONE,
      planStages: step.planStages ?? NONE,
      archStages: step.archStages ?? NONE,
    }),
);

/** @type {Reader<readonly Model.Stretch[]>} */
const readStretches = listOf(objectOf({ step: readText, since: readMoment, ended: readMoment }));

/**
 * The reader of a run: the board's own, or a unit's mirror.
 * @param {string} own  the board's own repository
 * @returns {Reader<Model.Run>}  an object with no field reads as a run that holds nothing
 */
export function runReader(own) {
  const fields = {
    ...FACTS,
    step: readName,
    resume: readName,
    last: readName,
    since: readMoment,
    updated: readMoment,
    steps: onceOf(readName),
    current: readTexts,
    next: readText,
    waitingOn: readText,
    qaMax: readCount,
    blockers: objectOf({ waitsOn: waitsOnReader(own), blocks: blocksReader(own) }),
    waits: readStretches,
    outages: readStretches,
    history: namedOf(listOf(readVisit)),
    landing: objectOf({ pr: readNumber, merge: readText, version: readText, date: readMoment }),
    line: objectOf({ name: readText, into: readText }),
    status: readText,
    verdicts: made(objectOf({ written: readCount, total: readCount }), ({ written, total }) =>
      written === undefined || total === undefined ? undefined : Object.freeze({ written, total }),
    ),
    deviations: readCount,
    rowNames: namedOf(readText),
    recon: namedOf(readRecon),
  };
  return made(objectOf(fields), ({ blockers, ...run }) =>
    Object.freeze({
      ...withLists(run),
      steps: run.steps ?? NONE,
      current: run.current ?? NONE,
      waitsOn: blockers?.waitsOn ?? NONE,
      blocks: blockers?.blocks ?? NONE,
      waits: run.waits ?? NONE,
      outages: run.outages ?? NONE,
      history: run.history ?? NONE,
      rowNames: run.rowNames ?? NONE,
      recon: run.recon ?? NONE,
    }),
  );
}
//endregion
