// The finished steps of a run: which have finished, the visits each had, what identifies and names a visit and what it
// says of itself, and a step with no visit on record read back from what the board still holds: its trail, its
// milestones and what its run keeps. Every table is frozen, and every function here is pure.
import { DAY_SECONDS, formatDay } from "../calendar.js";
import { findingsOf } from "../names.js";
import { VERDICTS, verdictIn } from "../reviews.js";
import { counted } from "../words.js";
import { isAnswered } from "./states.js";
import { fixName, stepOfTrail } from "./steps.js";

/** @import { Moment } from "../reading.js" */
/** @import * as Model from "./types.js" */

/** @type {readonly never[]} */
const NONE = Object.freeze([]);

//region Which steps have finished
/**
 * The visits a run records to a step.
 * @param {Model.Run} run
 * @param {string} step
 * @returns {readonly Model.PastVisit[]}
 */
function visitsTo(run, step) {
  return run.history.find(([name]) => name === step)?.[1] ?? NONE;
}

/**
 * The finished steps of a run, in the order of its steps: those before the step it stands at, and any other it has
 * visited; every one of a run that landed, and none of one that was cancelled.
 * @param {Model.Scope} scope
 * @returns {readonly Model.Finished[]}
 */
export function finishedOf(scope) {
  const { board, run, standing, unit } = scope;
  const { kind, over, step: now, steps } = standing;
  if (kind === "cancelled") {
    return NONE;
  }
  const place = now === undefined ? -1 : steps.indexOf(now);
  const finished = steps.filter((step, index) => {
    const isPast = over || now === "landed" || index < place;
    return step !== "landed" && (isPast || (step !== now && visitsTo(run, step).length > 0));
  });
  return Object.freeze(
    finished.map((step) => {
      const visits = visitsTo(run, step);
      if (visits.length > 0) {
        return Object.freeze({ step, visits: visitedOf(step, visits, over) });
      }
      const mirrored = run.recon.find(([name]) => name === step)?.[1] ?? NOTHING;
      return Object.freeze({ step, recorded: unit === undefined ? recordedOf(board.model, step) : mirrored });
    }),
  );
}
//endregion

//region Visits
/**
 * A moment as an identity writes it: its stamp, else its day.
 * @param {Moment | undefined} moment
 * @returns {string | undefined}  undefined for one that writes neither
 */
function momentIdentity(moment) {
  return moment?.stamp ?? (moment?.day === undefined ? undefined : formatDay(moment.day));
}

/**
 * What identifies each visit of one step: the moment it began at, else to- and the moment it ended at, else running for
 * one under way and its number for any other. One whose start is known keeps its identity
 * when it ends.
 * @param {readonly { readonly since?: Moment; readonly ended?: Moment; readonly running?: boolean }[]} visits  in
 *   their order
 * @returns {readonly string[]}  one per visit; one whose moment stood before adds its count, such as /2
 */
export function identitiesOf(visits) {
  /** @type {Map<string, number>} */
  const seen = new Map();
  return Object.freeze(
    visits.map(({ since, ended, running = false }, index) => {
      const end = momentIdentity(ended);
      const own = momentIdentity(since) ?? (end === undefined ? undefined : `to-${end}`);
      if (own === undefined) {
        return running ? "running" : String(index + 1);
      }
      const count = (seen.get(own) ?? 0) + 1;
      seen.set(own, count);
      return count === 1 ? own : `${own}/${count}`;
    }),
  );
}

/**
 * The review a visit is one of the visits of.
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @returns {number | undefined}  undefined where the visit names none
 */
function reviewOf(step, visit) {
  switch (step) {
    case "remediation":
      return visit.remediation?.pass;
    case "qa":
      return visit.qa[0]?.pass;
    default:
      return undefined;
  }
}

/**
 * What a visit is called among those of its step.
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @param {readonly Model.PastVisit[]} visits  every visit of the step
 * @returns {string}
 */
function visitName(step, visit, visits) {
  const { qa, remediation } = visit;
  const review = reviewOf(step, visit);
  const alike = visits.filter((other) => review !== undefined && reviewOf(step, other) === review);
  const part = alike.length > 1 ? ` · visit ${alike.indexOf(visit) + 1}` : "";
  if (step === "remediation" && remediation !== undefined) {
    return `${fixName(remediation.route, remediation.pass)}${part}`;
  }
  if (step === "qa" && qa.length > 0) {
    return `Quality Review${qa.length === 1 ? "" : "s"} ${qa.map(({ pass }) => pass).join(", ")}${part}`;
  }
  return `Visit ${visits.indexOf(visit) + 1} of ${visits.length}`;
}

/**
 * How many of some entries are done.
 * @template T
 * @param {readonly T[]} entries
 * @param {string} noun
 * @param {string} verb
 * @param {(entry: T) => boolean} isDone
 * @returns {string | undefined}  such as 2 of 3 stages done; undefined for no entry
 */
function shareOf(entries, noun, verb, isDone) {
  return entries.length === 0
    ? undefined
    : `${entries.filter(isDone).length} of ${counted(entries.length, noun)} ${verb}`;
}

/**
 * Whether a stage is done.
 * @param {{ readonly state?: string }} stage
 * @returns {boolean}
 */
function isDone(stage) {
  return stage.state === "done";
}

/**
 * What a visit to the plan's step came to.
 * @param {Model.PastVisit} visit
 * @returns {string | undefined}
 */
function planAccount(visit) {
  const { endedBy, plan } = visit;
  const stages = shareOf(plan?.stages ?? NONE, "plan stage", "done", isDone);
  if (stages !== undefined || endedBy === undefined) {
    return stages;
  }
  return endedBy === "plan-accepted" ? "plan accepted" : "not accepted in this visit";
}

/**
 * What a visit did, in a few words.
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @returns {string | undefined}  undefined where its record says nothing of it
 */
function accountOf(step, visit) {
  const { architecture, branch, document, interview, qa, questions, remediation, research, stages, units } = visit;
  switch (step) {
    case "implementation":
      return shareOf(stages, "stage", "done", isDone);
    case "remediation":
      return shareOf(remediation?.steps ?? NONE, "stage", "done", isDone);
    case "document":
      return shareOf(document, "stage", "done", isDone);
    case "research":
      return research?.nothing === true && questions.length === 0
        ? "nothing to research"
        : shareOf(questions, "question", "returned", ({ findings }) => findings !== undefined);
    case "interview":
      return shareOf(interview, "question", "answered", isAnswered);
    case "qa": {
      const [review] = qa;
      const found = review && findingsOf(review.findings, review.severity);
      return found?.counted === true ? found.line : undefined;
    }
    case "plan":
      return planAccount(visit);
    case "architecture":
      return shareOf(architecture, "architecture stage", "done", isDone);
    case "branch":
      return branch === undefined ? undefined : `branch ${branch}`;
    default:
      return units && `${units.done} of ${counted(units.total, "unit")}`;
  }
}

/**
 * The visits of a step with their identities and their words.
 * @param {string} step
 * @param {readonly Model.PastVisit[]} visits
 * @param {boolean} over  whether the run landed or was cancelled
 * @returns {readonly Model.Visited[]}
 */
function visitedOf(step, visits, over) {
  const identities = identitiesOf(visits);
  return Object.freeze(
    visits.map((visit, index) => {
      const [review] = visit.qa;
      const verdict = review?.verdict === undefined ? undefined : verdictIn(review, over);
      const account = accountOf(step, visit);
      const waited = visit.held && visit.outage === undefined ? "waited on you" : undefined;
      const end = verdict === undefined ? waited : VERDICTS[verdict].word;
      return Object.freeze({
        visit,
        identity: identities[index] ?? String(index + 1),
        name: visitName(step, visit, visits),
        ...(account === undefined ? {} : { account }),
        ...(end === undefined ? {} : { end }),
        ...(verdict === undefined ? {} : { verdict }),
      });
    }),
  );
}
//endregion

//region A step read back from the board
/** A step of which nothing is held. */
const NOTHING = Object.freeze({
  interview: NONE,
  asked: NONE,
  questions: NONE,
  architecture: NONE,
  stages: NONE,
  document: NONE,
  qa: NONE,
  open: NONE,
  trail: NONE,
  milestones: NONE,
  planStages: NONE,
  archStages: NONE,
});

/**
 * The latest of some moments.
 * @param {readonly (Moment | undefined)[]} moments
 * @returns {Moment | undefined}  undefined where none writes a stamp or a day
 */
function latestOf(moments) {
  /** @param {Moment} moment  read as the start of its day where it writes no time */
  const secondsOf = ({ day, seconds }) => seconds ?? (day ?? 0) * DAY_SECONDS;
  return moments
    .filter((moment) => moment !== undefined)
    .filter(({ day, seconds }) => seconds !== undefined || day !== undefined)
    .reduce(
      (/** @type {Moment | undefined} */ latest, moment) =>
        latest === undefined || secondsOf(moment) > secondsOf(latest) ? moment : latest,
      undefined,
    );
}

/**
 * How many of a board's units are filed, or have a board.
 * @param {Model.PlanBoard} model
 * @param {(unit: Model.BoardUnit) => boolean} has
 * @returns {{ readonly done: number; readonly total: number } | undefined}  undefined on a board with no unit
 */
function unitsWith(model, has) {
  const units = model.rows.map(({ unit }) => unit).filter((unit) => unit !== undefined);
  return units.length === 0 ? undefined : Object.freeze({ done: units.filter(has).length, total: units.length });
}

// White space of any length, a line's end among it.
//language=RegExp
const WHITE_SPACE = /\s+/gu;

/**
 * What the board's own run and its issue keep of a step, beside the trail and the milestones.
 * @param {Model.PlanBoard} model
 * @param {string} step
 * @param {readonly Model.TrailLine[]} trail  the lines of the step
 * @returns {Partial<Model.Recon>}
 */
function keptOf(model, step, trail) {
  const { branch, parent, run, sized, tracking } = model;
  const labels = trail.map(({ label = "" }) => label.replaceAll("`", "").replace(WHITE_SPACE, " ").trim());
  switch (step) {
    case "sizing":
      return sized === undefined ? {} : { sized };
    case "interview":
      return { interview: run.interview };
    case "research":
      return { questions: questionsInTrail(trail) };
    case "architecture":
      return tracking ? { archStages: reconstructedStages(labels, ARCHITECTURE_RULES) } : {};
    case "plan": {
      // The re-pass stands only where a plan is passed again: an issue that is part of another, or a line that says so.
      const isPassedAgain = parent !== undefined || labels.some((label) => RE_PASS.test(label));
      const stages = isPassedAgain ? PLAN_RULES.stages : PLAN_RULES.stages.filter((id) => id !== "re-pass");
      return tracking ? {} : { planStages: reconstructedStages(labels, { ...PLAN_RULES, stages }) };
    }
    case "branch":
      return branch === undefined ? {} : { branch };
    case "implementation":
      return { stages: run.stages };
    case "document":
      return { document: run.document };
    case "qa":
      return { qa: run.qa };
    case "remediation":
      return { qa: run.qa.filter(({ verdict }) => verdict === "changes-requested") };
    case "sub-issues":
    case "boards": {
      const units = unitsWith(model, ({ board, named }) =>
        step === "boards" ? board !== undefined : named.issue !== undefined,
      );
      return units === undefined ? {} : { units };
    }
    default:
      return {};
  }
}

/**
 * A finished step of the board's own run with no visit on record, read back from what the board holds.
 * @param {Model.PlanBoard} model
 * @param {string} step
 * @returns {Model.Recon}  its end the latest moment of what tells of it
 */
export function recordedOf(model, step) {
  const { run, tracking } = model;
  /** @param {{ readonly label?: string; readonly column?: string }} entry */
  const isOfStep = (entry) => entry.label !== undefined && stepOfTrail(entry, { tracking, steps: run.steps }) === step;
  const trail = Object.freeze(model.trail.filter(isOfStep));
  const milestones = Object.freeze(model.milestones.filter(isOfStep));
  const held = keptOf(model, step, trail);
  const ended = latestOf([
    ...[...trail, ...milestones].map(({ date }) => date),
    held.sized,
    ...(held.qa ?? NONE).map(({ at, date }) => at ?? date),
  ]);
  return Object.freeze({
    ...NOTHING,
    ...held,
    trail,
    milestones,
    asked: Object.freeze(run.asked.filter((question) => question.step === step)),
    ...(ended === undefined ? {} : { ended }),
  });
}
//endregion

//region What the trail tells
// A line that sends questions out, or brings their findings back: the word that says which.
//language=RegExp
const RESEARCH_LINE = /^research (started|returned):/iu;
// The name of a question in a line, in backticks: small letters, digits and hyphens.
//language=RegExp
const QUESTION_NAME = /`([a-z0-9][a-z0-9-]*)`/gu;

/**
 * The research questions the lines of a trail name.
 * @param {readonly Model.TrailLine[]} lines
 * @returns {readonly Model.Researched[]}  each once, at its first place, with the findings of the line that returned it
 */
function questionsInTrail(lines) {
  /** @type {Map<string, Model.Researched>} */
  const questions = new Map();
  for (const { label = "", ref } of lines) {
    const words = label.replace(WHITE_SPACE, " ");
    const [, how] = RESEARCH_LINE.exec(words) ?? [];
    const names = how === undefined ? [] : [...words.matchAll(QUESTION_NAME)].map(([, name = ""]) => name);
    for (const question of names) {
      const known = questions.get(question) ?? { question, rows: NONE };
      const isBack = how?.toLowerCase() === "returned" && ref !== undefined;
      questions.set(question, Object.freeze(isBack ? { ...known, findings: ref } : known));
    }
  }
  return Object.freeze([...questions.values()]);
}

/**
 * How the lines of a trail tell the stages of a step: stages, their ids in order; moves, the line that opens one, its
 * name in the first group and what the stage it closes reported in the second; signs, the line that opens the
 * consequences; and closes, the line that ends the last.
 * @typedef {{
 *   readonly stages: readonly string[];
 *   readonly moves: RegExp;
 *   readonly signs?: RegExp;
 *   readonly closes: RegExp;
 * }} StageRules
 */

// A line that sends a plan to be passed again.
//language=RegExp
const RE_PASS = /^plan stage(?: reopened)?: re-pass\b/iu;

/** @type {StageRules} */
const PLAN_RULES = Object.freeze({
  stages: Object.freeze(["re-pass", "write", "check", "consequences", "report"]),
  // The stage that opens, the first time or again, with its round; then the stage it closes, how, and its report.
  moves:
    //language=RegExp
    /^plan stage(?: reopened)?: (re-pass|write consequences|write|check\/accept|report)(?:, round \d+)?(?: · (?:re-pass|write consequences|write|check\/accept|report): (?:done|accepted|sent back)(?: — (.*))?)?$/iu,
  //language=RegExp
  closes: /^plan accepted\b/iu,
});

/** @type {StageRules} */
const ARCHITECTURE_RULES = Object.freeze({
  stages: Object.freeze(["write", "check", "report", "consequences"]),
  // The stage that opens, the first time or again, with its round; then the stage it closes, how, and its report.
  moves:
    //language=RegExp
    /^architecture stage(?: reopened)?: (write consequences|write|check\/accept|report)(?:, round \d+)?(?: · (?:write consequences|write|check\/accept|report): (?:done|accepted|sent back)(?: — (.*))?)?$/iu,
  //language=RegExp
  signs: /^architecture signed off\b/iu,
  //language=RegExp
  closes: /^architecture final\b/iu,
});

/** The stages whose name in a line is not their id. @type {Readonly<Record<string, string>>} */
const STAGE_IDS = Object.freeze({ "check/accept": "check", "write consequences": "consequences" });

/**
 * A stage that is done.
 * @param {Model.PlanStage} stage
 * @param {string | undefined} report
 * @param {string} next  the id of the stage that follows
 * @returns {Model.PlanStage}  the stage marked done, a check with its result
 */
function closedStage(stage, report, next) {
  const { id, late, rounds } = stage;
  const result = next === "write" || next === "re-pass" ? "sent back" : "accepted";
  return Object.freeze({
    id,
    late,
    rounds,
    state: "done",
    ...(report === undefined || report === "" ? {} : { report }),
    ...(id === "check" ? { result } : {}),
  });
}

/**
 * A stage that is to come again: what it had becomes a round.
 * @param {Model.PlanStage} stage
 * @returns {Model.PlanStage}  the stage itself where it has not run
 */
function againStage(stage) {
  const { id, late, report, result, rounds, state } = stage;
  if (state === "todo") {
    return stage;
  }
  const round = Object.freeze({
    ...(report === undefined ? {} : { report }),
    ...(result === undefined ? {} : { result }),
  });
  return Object.freeze({ id, late, rounds: Object.freeze([...rounds, round]), state: "todo" });
}

/**
 * The stages after one opens: the current one is done, and where the one opened stands before it, those after that one
 * are to come again.
 * @param {readonly Model.PlanStage[]} stages
 * @param {string} id  the stage that opens
 * @param {string} [report]  of the stage it closes
 * @returns {readonly Model.PlanStage[]}
 */
function openedStages(stages, id, report) {
  const from = stages.findIndex(({ state }) => state === "current");
  const to = stages.findIndex((stage) => stage.id === id);
  if (to === -1 || to === from) {
    return stages;
  }
  return stages.map((stage, index) => {
    if (index === to) {
      return Object.freeze({ ...againStage(stage), state: "current" });
    }
    const own = index === from ? closedStage(stage, report, id) : stage;
    return to < from && index > to ? againStage(own) : own;
  });
}

/**
 * The stages of a step as the lines of the trail tell them, with no time.
 * @param {readonly string[]} labels  the lines' labels, with no backtick and each white space one space
 * @param {StageRules} rules
 * @returns {readonly Model.PlanStage[]}  empty where no line opens one
 */
function reconstructedStages(labels, rules) {
  const { closes, moves, signs, stages: ids } = rules;
  if (!labels.some((label) => moves.test(label))) {
    return NONE;
  }
  /** @type {readonly Model.PlanStage[]} */
  let stages = ids.map((id, index) =>
    Object.freeze({ id, state: index === 0 ? "current" : "todo", late: false, rounds: NONE }),
  );
  for (const label of labels) {
    const [, opened, report] = moves.exec(label) ?? [];
    if (opened !== undefined) {
      const name = opened.toLowerCase();
      stages = openedStages(stages, STAGE_IDS[name] ?? name, report);
    } else if (signs?.test(label) === true) {
      stages = openedStages(stages, "consequences");
    } else if (closes.test(label)) {
      stages = stages.map((stage) => (stage.state === "current" ? closedStage(stage, undefined, "") : stage));
    }
  }
  return Object.freeze(stages);
}
//endregion
