// The steps of an issue's run: their order, their kinds of work, their names, what comes after each, and the step an
// event, a point, a milestone or a line of the trail belongs to. Every table is frozen, and every function here is
// pure.
import { STEP_NAMES, passName, stepName } from "../names.js";

/** @import { WorkKind } from "../names.js" */
/** @import { Run } from "./types.js" */

//region Order and kinds
/** The steps of a run that names none of its own, in their order. */
export const STEP_ORDER = Object.freeze([
  "sizing",
  "interview",
  "research",
  "architecture",
  "plan",
  "branch",
  "implementation",
  "qa",
  "remediation",
  "document",
  "landing",
  "merge",
  "landed",
]);

/**
 * The steps of a run, in their order.
 * @param {Run} run
 * @returns {readonly string[]}  its own where it names any
 */
export function stepsOf(run) {
  return run.steps.length > 0 ? run.steps : STEP_ORDER;
}

/** @type {Readonly<Record<string, WorkKind>>} */
const FAMILIES = Object.freeze({
  sizing: "planning",
  interview: "planning",
  research: "planning",
  architecture: "planning",
  plan: "planning",
  "sub-issues": "planning",
  boards: "planning",
  branch: "build",
  implementation: "build",
  qa: "checking",
  remediation: "checking",
  document: "landing",
  landing: "landing",
  "state-boards": "landing",
  merge: "landing",
});

/**
 * The kind of work of a step.
 * @param {string} step
 * @returns {WorkKind}
 */
export function familyOf(step) {
  return (Object.hasOwn(FAMILIES, step) ? FAMILIES[step] : undefined) ?? "other";
}
//endregion

//region Names
/**
 * The name of a fix step: its route's, with the review it answers after the first.
 * @param {string | undefined} route
 * @param {number | undefined} pass  the number of the review it answers
 * @returns {string}  such as Correction, or Resolution of Quality Review 2
 */
export function fixName(route, pass) {
  const name = stepName("remediation", route);
  return pass !== undefined && pass > 1 ? `${name} of ${passName(pass)}` : name;
}

/**
 * The title of a step of a run.
 * @param {string} step
 * @param {{ readonly route?: string; readonly pass?: number }} context  the route and the review of its fix step
 * @returns {string}
 */
export function stepTitle(step, context) {
  return step === "remediation" ? fixName(context.route, context.pass) : stepName(step);
}

/** @type {Readonly<Record<string, string>>} */
const ROUTES = Object.freeze({
  "on-the-spot": "fixed on the spot, no additional review",
  remediation: "a Correction, then the next review",
  "re-plan-then-remediation": "a Resolution: a plan re-pass, then the fixes, then the next review",
});

/**
 * The route a run takes from a review's findings, in words.
 * @param {string | undefined} route
 * @returns {string | undefined}  undefined for a route the board does not know, and for none
 */
export function routeWords(route) {
  return route !== undefined && Object.hasOwn(ROUTES, route) ? ROUTES[route] : undefined;
}
//endregion

//region Events and points
/** @type {Readonly<Record<string, string>>} */
const EVENT_STEPS = Object.freeze({
  sized: "sizing",
  "research-planning": "research",
  "research-started": "research",
  "research-returned": "research",
  "research-verifying": "research",
  "research-complete": "research",
  interview: "interview",
  "architecture-signed-off": "architecture",
  "sub-issues-filed": "sub-issues",
  "boards-created": "boards",
  "plan-accepted": "plan",
  "branch-cut": "branch",
  "implementation-stage": "implementation",
  "qa-pass": "qa",
  document: "document",
  landing: "landing",
  "state-boards": "state-boards",
  merge: "merge",
  landed: "landed",
});

/**
 * The step an event of a run belongs to.
 * @param {string | undefined} name  the event's
 * @returns {string | undefined}  undefined for an event of no one step
 */
export function stepOfEvent(name) {
  return name !== undefined && Object.hasOwn(EVENT_STEPS, name) ? EVENT_STEPS[name] : undefined;
}

// A point raised in a stage: the event's name, then the stage's id where one follows.
//language=RegExp
const RAISED_IN_STAGE = /^implementation-stage(?:\s+(\S+))?$/iu;
// A stage's id of the form S3, its number in the group.
//language=RegExp
const STAGE_NUMBER = /^S(\d+)$/iu;
// A point raised by a review: Quality Review 2, or qa pass #2, the '#' optional in both.
//language=RegExp
const RAISED_IN_REVIEW = /^(?:quality\s+review|qa\s+pass)\s+#?(\d+)$/iu;

/**
 * Where a point was raised, in words.
 * @param {string | undefined} raised  an event's or a step's name, with a stage or a review, or any words
 * @returns {string}  empty for none
 */
export function raisedWords(raised) {
  const text = raised?.trim() ?? "";
  if (text === "") {
    return "";
  }
  const inStage = RAISED_IN_STAGE.exec(text);
  if (inStage !== null) {
    const [, id] = inStage;
    const stage = id === undefined ? "" : `, stage ${STAGE_NUMBER.exec(id)?.[1] ?? id}`;
    return `raised during ${stepName("implementation")}${stage}`;
  }
  const [, pass] = RAISED_IN_REVIEW.exec(text) ?? [];
  if (pass !== undefined) {
    return `raised during ${passName(Number(pass))}`;
  }
  const isStep = text === "remediation" || Object.hasOwn(STEP_NAMES, text);
  const step = stepOfEvent(text) ?? (isStep ? text : undefined);
  return `raised at ${step === undefined ? text : stepName(step)}`;
}
//endregion

//region What comes next
const NEXT_REVIEW = "Quality Review: the next review";
const OR_FIXES = "or a Correction or Resolution if the review requests changes";

/**
 * What follows a step, in words.
 * @param {string} step
 * @param {{
 *   readonly steps: readonly string[];
 *   readonly route?: string;
 *   readonly oneBranch: boolean;
 *   readonly into?: string;
 * }} context  the run's own steps, empty where it names none; the route of its fix step; and whether the units of its
 *   issue land into one branch, and the branch's name
 * @returns {string | undefined}  undefined after the last step, and for a step that has no words of its own here and
 *   that the run's order lacks
 */
export function nextStepWords(step, context) {
  const { steps, route, oneBranch, into } = context;
  /** @param {string} name */
  const hasAfter = (name) => steps.includes(name) && steps.indexOf(name) > steps.indexOf(step);
  switch (step) {
    case "document": {
      const branch = into === undefined ? "the branch" : `the branch ${into}`;
      const own = `the tracking issue's own land, which merges ${branch} into the default branch`;
      return oneBranch ? `Landing: ${own}` : "Landing";
    }
    case "merge":
      return hasAfter("sub-issues") ? "Sub-issues: each unit filed" : "Landed";
    case "sub-issues":
      return hasAfter("boards")
        ? "Boards: creating each unit's board"
        : "Implementation: the first unit's run, its board laid when it starts";
    case "remediation":
      return route === "on-the-spot" ? "Document (no additional review)" : NEXT_REVIEW;
    case "qa":
      return `${steps.length > 0 && !steps.includes("document") ? "Landing" : "Document"}, ${OR_FIXES}`;
    case "landing":
      if (steps.includes("state-boards")) {
        return "State boards: the pre-merge refresh on the branch";
      }
      return steps.includes("merge") ? "Merge" : "Landed";
    case "state-boards":
      return "Merge";
    case "boards":
      return "Landing: the tracking plan's own";
    default: {
      const order = steps.length > 0 ? steps : STEP_ORDER;
      const next = order.includes(step) ? order[order.indexOf(step) + 1] : undefined;
      return next === undefined ? undefined : stepName(next, route);
    }
  }
}
//endregion

//region The trail and the milestones
// A line of a run that stopped or went on: what it did, then the words of the step it did it at.
//language=RegExp
const STOPPED_AT = /^(?:halted|resumed|escalated)\s+(?:at|in|during)\s+(.+)$/iu;

/** The words such a line begins its step with, in lower case, and the step they name. */
const STOPPED_WORDS = Object.freeze(
  /** @type {const} */ ([
    ["filing the units", "sub-issues"],
    ["creating the units", "boards"],
    ["the interview", "interview"],
    ["interview", "interview"],
    ["research", "research"],
    ["the architecture", "architecture"],
    ["architecture", "architecture"],
    ["the plan", "plan"],
    ["plan", "plan"],
    ["the branch", "branch"],
    ["branch", "branch"],
    ["implementation", "implementation"],
    ["quality review", "qa"],
    ["qa", "qa"],
    ["the correction", "remediation"],
    ["the resolution", "remediation"],
    ["correction", "remediation"],
    ["resolution", "remediation"],
    ["remediation", "remediation"],
    ["the document step", "document"],
    ["document", "document"],
    ["the landing", "landing"],
    ["landing", "landing"],
    ["the state boards", "state-boards"],
    ["state boards", "state-boards"],
    ["the merge", "merge"],
    ["merge", "merge"],
    ["sizing", "sizing"],
  ]),
);

// How any other line begins, and the step it belongs to: the first that fits. '\b' after a word asks that it ends
// there.
/** @type {readonly (readonly [RegExp, string])[]} */
const LINE_STEPS = Object.freeze([
  //language=RegExp
  [/^(?:run started|sized|sizing|re-?sized)\b/iu, "sizing"],
  //language=RegExp
  [/^interview/iu, "interview"],
  //language=RegExp
  [/^(?:research|verification|findings|nothing to research)/iu, "research"],
  //language=RegExp
  [/^architecture/iu, "architecture"],
  // Such as 3 of 5 units filed.
  //language=RegExp
  [/^(?:\d+ of \d+ units? filed|sub-issues filed)/iu, "sub-issues"],
  // Such as 2 of 5 unit boards created.
  //language=RegExp
  [/^\d+ of \d+ unit boards? created/iu, "boards"],
  //language=RegExp
  [/^plan\b/iu, "plan"],
  //language=RegExp
  [/^branch\b/iu, "branch"],
  // A stage's id, such as S2, or the step's own name.
  //language=RegExp
  [/^(?:S\d+|implementation|stage)\b/iu, "implementation"],
  //language=RegExp
  [/^(?:qa pass|quality review)/iu, "qa"],
  //language=RegExp
  [/^(?:remediation|correction|resolution)\b/iu, "remediation"],
  //language=RegExp
  [/^document\b/iu, "document"],
  //language=RegExp
  [/^state boards\b/iu, "state-boards"],
  //language=RegExp
  [/^merg(?:e|ing)\b/iu, "merge"],
  //language=RegExp
  [/^land(?:ing|ed)\b/iu, "landing"],
]);

// White space of any length, a line's end among it.
//language=RegExp
const WHITE_SPACE = /\s+/gu;

/**
 * The step the words of a line name.
 * @param {string} label
 * @returns {string | undefined}
 */
function stepInWords(label) {
  const words = label.replaceAll("`", "").replace(WHITE_SPACE, " ").trim();
  const [, stopped] = STOPPED_AT.exec(words) ?? [];
  if (stopped !== undefined) {
    const at = stopped.toLowerCase();
    return STOPPED_WORDS.find(([begins]) => at.startsWith(begins))?.[1];
  }
  return LINE_STEPS.find(([begins]) => begins.test(words))?.[1];
}

/**
 * The step a milestone of a column belongs to where its words name none.
 * @param {string | undefined} column
 * @param {boolean} tracking
 * @returns {string | undefined}
 */
function stepOfColumn(column, tracking) {
  switch (column) {
    case "gap":
      return "research";
    case "considered":
      return tracking ? "architecture" : "plan";
    case "verdict":
      return "plan";
    case "built":
      return "landing";
    default:
      return undefined;
  }
}

/**
 * The step a line of the trail or a milestone belongs to.
 * @param {{ readonly label?: string; readonly column?: string }} entry  a milestone has a column
 * @param {{ readonly tracking: boolean; readonly steps: readonly string[] }} context  whether the issue has units, and
 *   the run's own steps, empty where it names none
 * @returns {string | undefined}  plan for a line of the research where the run has no such step, and landing for one of
 *   the plan on a tracking board, whose plan lands at its landing step
 */
export function stepOfTrail(entry, context) {
  const { tracking, steps } = context;
  const named = stepInWords(entry.label ?? "") ?? stepOfColumn(entry.column, tracking);
  const step = named === "research" && steps.length > 0 && !steps.includes("research") ? "plan" : named;
  return step === "plan" && tracking ? "landing" : step;
}
//endregion
