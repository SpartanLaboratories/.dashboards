// The Tabs under a run's StepBar: the first says where the run is now, with its latest report, its questions and its
// record of the step; then one per finished step, with its visits, or with what the board still holds of a step that
// has none on record. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { Chip, CodeLabel, Disclosure, Group, Tab, Text } from "../../elements/elements.js";
import { commitUrl, pullUrl } from "../links.js";
import { marksOf } from "../looks.js";
import { stepName } from "../names.js";
import { captionOf, factGroup, headed, kept, lineOf, momentText, proseGroup } from "../parts.js";
import { VERDICTS } from "../reviews.js";
import { counted } from "../words.js";
import { finishedOf } from "./history.js";
import { isCommit, referenceOf } from "./references.js";
import { landedTogether, momentFact, pointList, questionList, reviewBlock, waitingQuestions } from "./run-parts.js";
import { fixStageList, knownPlanStages, planStageList, stageList } from "./stages.js";
import { finishedBody, runningBody } from "./step-bodies.js";
import { nextStepWords, routeWords, stepTitle } from "./steps.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts */

/** What the count of the questions asked where a run stopped begins with. */
const ASKED = "Asked at the halt";

//region Parts
/**
 * Elements one below another.
 * @param {string} key
 * @param {Parts} children  undefined ones are left out
 * @returns {Types.GroupElement | undefined}  undefined where nothing is left
 */
function stackOf(key, children) {
  const held = kept(children);
  return held.length === 0 ? undefined : Group({ key, children: held });
}

/**
 * The last event of a run or of a visit.
 * @param {string} key
 * @param {Model.Facts} facts
 * @returns {Types.GroupElement | undefined}
 */
function eventFact(key, { event }) {
  return event?.name === undefined
    ? undefined
    : factGroup(key, "last event", [
        CodeLabel({ key: `${key}/code`, text: event.name }),
        event.at && momentText(`${key}/date`, event.at),
      ]);
}
//endregion

//region The first Tab
/**
 * What the first Tab is headed with: where the run is.
 * @param {Model.Scope} scope
 * @returns {string}
 */
function nowWords({ board, standing }) {
  const { context, kind, over, step } = standing;
  if (over) {
    return board.standing.closed ? "Closed" : "Landed";
  }
  const title = step === undefined ? undefined : stepTitle(step, context);
  if (kind === "halted") {
    return `Now: Waiting on you${step === undefined ? "" : ` (${stepName(step, context.route)})`}`;
  }
  if (kind === "escalated") {
    return `Now: Escalated${title === undefined ? "" : ` (${title})`}`;
  }
  return title === undefined ? "Now" : `Now: ${title}`;
}

/**
 * The latest report of a run under way.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined where the wait line above it says the report
 */
function latestReport(key, { board, run, standing }) {
  if (run.detail === undefined || standing.over || (standing.kind === "halted" && run.waitingOn === undefined)) {
    return undefined;
  }
  const marks = marksOf(standing.held ? "held" : "active");
  return lineOf(key, [
    Chip({ key: `${key}/mark`, tone: "accent", marks, text: "Now" }),
    proseGroup(`${key}/text`, run.detail, board.place),
  ]);
}

/**
 * How the board landed, or that it was closed.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function landingFacts(key, { model, place, standing }) {
  const { asBuilt, closed, run, spans } = model;
  const isMerged = asBuilt?.pr !== undefined || asBuilt?.merge !== undefined;
  // The pull request and the merge are of one record, so that neither stands beside the other's of another.
  const { merge, pr, version } = (isMerged ? asBuilt : run.landing) ?? {};
  const date = isMerged ? (asBuilt.at ?? asBuilt.date) : run.landing?.date;
  const into = isMerged ? asBuilt.into : undefined;
  const pull = `${key}/pull-request/chip`;
  return stackOf(key, [
    factGroup(`${key}/pull-request`, "pull request", [
      pr === undefined
        ? undefined
        : Chip({ key: pull, action: openLink({ href: pullUrl(model.repo, pr) }), text: `PR #${pr}` }),
    ]),
    factGroup(`${key}/merge`, "merge", [merge === undefined ? undefined : shaLabel(`${key}/merge/code`, merge, model)]),
    factGroup(`${key}/version`, "ships as", [
      version === undefined ? undefined : Text({ key: `${key}/version/text`, text: version }),
    ]),
    momentFact(`${key}/date`, "landed", date),
    factGroup(`${key}/into`, "into", [
      into === undefined ? undefined : CodeLabel({ key: `${key}/into/code`, text: into }),
    ]),
    isMerged ? landedTogether(`${key}/with`, asBuilt.landedWith, undefined, place) : undefined,
    standing.closed
      ? factGroup(`${key}/closed`, "closed", [
          closed?.at && momentText(`${key}/closed/date`, closed.at),
          Text({
            key: `${key}/closed/text`,
            text: `every ${spans ? "unit" : "sub-issue"} closed, no merge of its own`,
          }),
        ])
      : undefined,
  ]);
}

/**
 * A commit's hash, which opens the commit where it has the form of one.
 * @param {string} key
 * @param {string} sha
 * @param {Model.PlanBoard} model
 * @returns {Types.CodeLabelElement}
 */
function shaLabel(key, sha, { repo }) {
  const action = isCommit(sha) ? { action: openLink({ href: commitUrl(repo, sha) }) } : {};
  return CodeLabel({ key, ...action, text: sha });
}

// The path of a document that is a plan: plan.md, or plan-<name>.md, in any folder and with any anchor.
//language=RegExp
const PLAN_DOCUMENT = /(?:^|\/)plan(?:-[\w-]+)?\.md(?:#.*)?$/u;

/**
 * How many deviations are recorded of what a run builds.
 * @param {Model.Scope} scope
 * @returns {number | undefined}  undefined where a unit's mirror gives none, and on a board with no Row
 */
function deviationsOf({ board, run, unit }) {
  const { rows } = board.model;
  if (unit !== undefined) {
    return run.deviations;
  }
  return rows.length === 0 ? undefined : rows.reduce((sum, { asBuilt }) => sum + (asBuilt?.changes.length ?? 0), 0);
}

/**
 * What else is known of the step a run is at: its last event, since when, what follows, its branch, its plan and its
 * deviations.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}
 */
function nowFacts(key, scope) {
  const { board, refs, run, standing, unit } = scope;
  const { context, held, step } = standing;
  const isOwn = unit === undefined;
  const into = run.line?.into;
  const next =
    step === undefined
      ? undefined
      : nextStepWords(step, {
          steps: run.steps,
          oneBranch: isOwn && board.standing.oneBranch,
          ...(context.route === undefined ? {} : { route: context.route }),
          ...(into === undefined ? {} : { into }),
        });
  const own = isOwn ? board.standing.branch : run.branch;
  const branch = step === "branch" ? own : undefined;
  const plan =
    isOwn && (step === "plan" || step === "implementation")
      ? board.model.documents.find(({ path = "" }) => PLAN_DOCUMENT.test(path))?.path
      : undefined;
  const deviations = step === "implementation" || step === "remediation" ? deviationsOf(scope) : undefined;
  return stackOf(key, [
    eventFact(`${key}/event`, run),
    momentFact(`${key}/since`, held ? "waiting since" : "since", run.since),
    factGroup(`${key}/next`, "next", [next === undefined ? undefined : Text({ key: `${key}/next/text`, text: next })]),
    factGroup(`${key}/branch`, "branch", [
      branch === undefined ? undefined : CodeLabel({ key: `${key}/branch/code`, text: branch }),
    ]),
    factGroup(`${key}/plan`, "plan", referenceOf(`${key}/plan/ref`, plan, refs)),
    factGroup(`${key}/deviations`, "deviations", [
      deviations === undefined ? undefined : Text({ key: `${key}/deviations/text`, text: `${deviations} recorded` }),
    ]),
  ]);
}

/**
 * The Tab of where a run is now, or of how it landed.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.TabElement}
 */
function nowTab(key, scope) {
  const { board, refs, run, standing } = scope;
  const { over, step } = standing;
  const asked = step === "interview" ? [] : waitingQuestions(run, step);
  const open = run.open.filter(({ resolved }) => !resolved);
  return Tab({
    key,
    text: nowWords(scope),
    children: kept([
      latestReport(`${key}/latest`, scope),
      over ? proseGroup(`${key}/detail`, run.detail, board.place) : undefined,
      over ? landingFacts(`${key}/landing`, board) : undefined,
      questionList(`${key}/asked`, asked, board.place, ASKED),
      over ? undefined : stackOf(`${key}/body`, runningBody(`${key}/body`, step, scope)),
      pointList(`${key}/open`, open, refs),
      over ? undefined : nowFacts(`${key}/facts`, scope),
    ]),
  });
}
//endregion

//region A finished step
/**
 * What is known of how a visit began and ended.
 * @param {string} key
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @param {string | undefined} route  the run's own
 * @returns {Types.GroupElement | undefined}
 */
function visitFacts(key, step, visit, route) {
  const { ended, endedBy, held, outage, since, to } = visit;
  const at = `${key}/ended`;
  // What cut a visit off is no end of its own: neither a wait nor an event.
  const isCutOff = outage !== undefined;
  const by = isCutOff ? undefined : endedBy;
  return stackOf(key, [
    eventFact(`${key}/event`, visit),
    momentFact(`${key}/since`, "since", since),
    factGroup(at, held && !isCutOff ? "ended, waiting on you" : "ended", [
      ended === undefined ? Text({ key: `${at}/text`, text: "not recorded" }) : momentText(`${at}/date`, ended),
      by === undefined ? undefined : Text({ key: `${at}/by`, text: "by" }),
      by === undefined ? undefined : CodeLabel({ key: `${at}/code`, text: by }),
    ]),
    factGroup(`${key}/then`, "then", [
      to === undefined || to === step ? undefined : Text({ key: `${key}/then/text`, text: stepName(to, route) }),
    ]),
  ]);
}

/**
 * What a visit to a step left on record.
 * @param {string} key
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @param {Model.Scope} scope
 * @returns {readonly Types.BoardElement[]}
 */
function visitParts(key, step, visit, scope) {
  const { board, refs, standing } = scope;
  return kept([
    stackOf(`${key}/body`, finishedBody(`${key}/body`, step, visit, scope)),
    questionList(`${key}/asked`, visit.asked, board.place, ASKED),
    step === "sizing" ? undefined : proseGroup(`${key}/detail`, visit.detail, board.place),
    pointList(`${key}/open`, visit.open, refs, " when it ended"),
    visitFacts(`${key}/facts`, step, visit, standing.context.route),
  ]);
}

/**
 * The visits of a finished step: one alone stands open, and more are Disclosures, the latest open.
 * @param {string} key
 * @param {string} step
 * @param {readonly Model.Visited[]} visits
 * @param {Model.Scope} scope
 * @returns {readonly Types.BoardElement[]}
 */
function visitsOf(key, step, visits, scope) {
  /** @param {Model.Visited} visited */
  const keyOf = ({ identity }) => `${key}/visit/${identity}`;
  const [only] = visits;
  if (visits.length === 1 && only !== undefined) {
    return [Group({ key: keyOf(only), children: visitParts(keyOf(only), step, only.visit, scope) })];
  }
  const count = counted(visits.length, step === "qa" ? "Quality Review" : "visit");
  return [
    ...kept([captionOf(`${key}/line`, count)]),
    ...visits.map((visited, index) => {
      const { account, end, name, verdict, visit } = visited;
      return Disclosure({
        key: keyOf(visited),
        ...(verdict === undefined ? {} : { tone: VERDICTS[verdict].tone }),
        text: kept([name, account, end]).join(" · "),
        ...(index === visits.length - 1 ? { open: true } : {}),
        children: visitParts(keyOf(visited), step, visit, scope),
      });
    }),
  ];
}

/**
 * The stages the board holds of a step with no visit on record, below what says where they come from.
 * @param {string} key
 * @param {Model.Recon} recorded
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}
 */
function recordedStages(key, recorded, scope) {
  const { archStages, document, planStages, stages } = recorded;
  const finished = true;
  const plan = knownPlanStages(planStages, "plan");
  const architecture = knownPlanStages(archStages, "architecture");
  const done = document.filter(({ state }) => state === "done").length;
  /** @type {readonly (readonly [string, readonly Types.DisclosureElement[]])[]} */
  const lists = [
    [
      "The plan stages as the trail tells them, with no time",
      planStageList(key, plan, scope, { finished, plan: "plan" }),
    ],
    [
      "The architecture stages as the trail tells them, with no time",
      planStageList(key, architecture, scope, { finished, plan: "architecture" }),
    ],
    ["The stages as the board holds them now", stageList(key, stages, scope, { finished })],
    [`${done} of ${counted(document.length, "stage")} done`, fixStageList(key, document, scope, { finished })],
  ];
  const [words, list] = lists.find(([, held]) => held.length > 0) ?? [];
  return list && Group({ key, children: [...kept([captionOf(`${key}/text`, words)]), ...list] });
}

/**
 * The questions of a research as the trail names them.
 * @param {string} key
 * @param {readonly Model.Researched[]} questions
 * @param {Model.References} refs
 * @returns {Types.GroupElement | undefined}
 */
function recordedQuestions(key, questions, refs) {
  if (questions.length === 0) {
    return undefined;
  }
  const lines = questions.map(({ findings, question }) => {
    const at = `${key}/question/${question}`;
    return lineOf(at, [
      CodeLabel({ key: `${at}/code`, text: question }),
      factGroup(`${at}/findings`, "findings", referenceOf(`${at}/findings/ref`, findings, refs)) ??
        captionOf(`${at}/text`, "no findings in the trail"),
    ]);
  });
  return stackOf(key, [
    Text({ key: `${key}/count`, text: `${counted(questions.length, "question")} in the trail` }),
    ...lines,
  ]);
}

/**
 * A line of the trail, or a milestone: its moment, its words, its reference and its note.
 * @param {string} key
 * @param {Model.TrailLine & { readonly note?: string }} line
 * @param {Model.References} refs
 * @returns {Types.GroupElement | undefined}
 */
function trailLine(key, { date, label, note, ref }, refs) {
  return lineOf(key, [
    date && momentText(`${key}/date`, date),
    proseGroup(`${key}/text`, label, refs.place),
    ...referenceOf(`${key}/ref`, ref, refs),
    proseGroup(`${key}/note`, note, refs.place),
  ]);
}

/**
 * What the board still holds of a finished step with no visit on record.
 * @param {string} key
 * @param {string} step
 * @param {Model.Recon} recorded
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement}
 */
function recordedParts(key, step, recorded, scope) {
  const { board, refs, standing } = scope;
  const { asked, branch, interview, milestones, qa, questions, sized, trail, units } = recorded;
  const { place } = board;
  /** @type {Model.PastVisit} */
  const visit = { ...recorded, held: false };
  const reviews = qa.flatMap((review) => {
    const at = `${key}/review/${review.pass}`;
    const route = routeWords(review.route);
    const words = `Answering Quality Review ${review.pass}${route === undefined ? "" : ` · ${route}`}`;
    return [
      step === "remediation" ? Text({ key: `${at}/answering`, text: words }) : undefined,
      reviewBlock(at, review, standing.over, place),
    ];
  });
  const children = kept([
    sized &&
      lineOf(`${key}/sized`, [
        Text({ key: `${key}/sized/text`, text: "Sized" }),
        momentText(`${key}/sized/date`, sized),
      ]),
    questionList(`${key}/questions`, interview, place),
    questionList(`${key}/asked`, asked, place, ASKED),
    recordedQuestions(`${key}/research`, questions, refs),
    branch === undefined ? undefined : stackOf(`${key}/branch`, finishedBody(`${key}/branch`, "branch", visit, scope)),
    recordedStages(`${key}/stages`, recorded, scope),
    ...reviews,
    ...(units === undefined
      ? []
      : finishedBody(key, step === "boards" ? step : "sub-issues", { ...visit, document: [] }, scope)),
    headed(
      `${key}/milestones`,
      milestones.length === 1 ? "Milestone" : "Milestones",
      milestones.map((line, index) => trailLine(`${key}/milestones/${index + 1}`, line, refs)),
    ),
    headed(
      `${key}/trail`,
      "The trail",
      trail.map((line, index) => trailLine(`${key}/trail/${index + 1}`, line, refs)),
    ),
  ]);
  const none = Text({ key: `${key}/none`, text: "The history records nothing for this step." });
  return Group({ key, children: children.length === 0 ? [none] : children });
}

/**
 * The Tab of a finished step.
 * @param {string} key
 * @param {Model.Finished} finished
 * @param {Model.Scope} scope
 * @returns {Types.TabElement}
 */
function finishedTab(key, finished, scope) {
  const { step } = finished;
  const text = stepName(step, scope.standing.context.route);
  if ("visits" in finished) {
    return Tab({ key, text, children: visitsOf(key, step, finished.visits, scope) });
  }
  const { recorded } = finished;
  const line = `${key}/line`;
  return Tab({
    key,
    text,
    children: kept([
      lineOf(line, [
        Text({ key: `${line}/text`, text: "reconstructed from the history" }),
        recorded.ended && Text({ key: `${line}/finished`, text: "finished" }),
        recorded.ended && momentText(`${line}/date`, recorded.ended),
      ]),
      recordedParts(`${key}/recorded`, step, recorded, scope),
    ]),
  });
}
//endregion

/**
 * The Tabs under the StepBar of a run: where it is now, then its finished steps in their order.
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined for a run that was cancelled or has not started
 */
export function stepTabs(scope) {
  const { base, board, standing, unit } = scope;
  if (standing.kind === "cancelled" || (unit === undefined && board.standing.notStarted)) {
    return undefined;
  }
  const finished = finishedOf(scope).map((one) => finishedTab(`${base}/steps/${one.step}`, one, scope));
  return Group({ key: `${base}/steps`, children: [nowTab(`${base}/now`, scope), ...finished] });
}
