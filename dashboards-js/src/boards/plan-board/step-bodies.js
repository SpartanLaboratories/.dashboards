// What the record of a run's step holds: while the run is at the step, and once a visit to it has ended. Each body is a
// list of elements below a key, from the step's own part of the run's data. Every table is frozen, and every function
// here is pure.
import { CodeLabel, Group, StepBar, Text } from "../../elements/elements.js";
import { issueLabel } from "../links.js";
import { pillOf } from "../looks.js";
import { stepName } from "../names.js";
import { captionOf, headed, kept, lineOf, momentText, proseGroup, titleLine, titleWords } from "../parts.js";
import { VERDICTS, verdictIn } from "../reviews.js";
import { counted } from "../words.js";
import { identitiesOf } from "./history.js";
import { referenceOf } from "./references.js";
import { momentFact, nameOfRow, questionList, reviewBlock, workMarks } from "./run-parts.js";
import { fixStageList, knownPlanStages, planStageList, planStageName, stageList } from "./stages.js";
import { isAtWork, reviewsInOrder, reviewsShown, verdictKind } from "./standing.js";
import { RESEARCH_STATES, STAGE_STATES, isReturned, researchState } from "./states.js";
import { fixName, routeWords } from "./steps.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Body */

//region Sentences and counts
/**
 * A sentence.
 * @param {string} key
 * @param {string | undefined} text
 * @returns {Types.TextElement | undefined}  undefined for none
 */
function said(key, text) {
  return text === undefined ? undefined : Text({ key, text });
}

/**
 * How many of some stages are done.
 * @param {readonly { readonly state?: string }[]} stages
 * @param {string} [noun]
 * @returns {string}  such as 2 of 5 stages done
 */
function doneWords(stages, noun = "stage") {
  return `${stages.filter(({ state }) => state === "done").length} of ${counted(stages.length, noun)} done`;
}

/**
 * The Group of a step's stages.
 * @param {string} key
 * @param {readonly Types.DisclosureElement[]} stages
 * @returns {Types.GroupElement | undefined}  undefined for none
 */
function stagesGroup(key, stages) {
  return stages.length === 0 ? undefined : Group({ key, children: stages });
}

/**
 * The name of a review by its number.
 * @param {number | undefined} pass
 * @returns {string}  such as Quality Review 2; with ? for a number that is not known
 */
function reviewName(pass) {
  return `Quality Review ${pass ?? "?"}`;
}
//endregion

//region Research
/** The phases of a research, in their order. */
const PHASES = Object.freeze(["planning", "research", "verification"]);

/**
 * The phase a research is in: the one its data names, else the one its questions' states tell.
 * @param {Model.Facts} facts
 * @returns {string | undefined}
 */
function phaseOf({ questions, research }) {
  if (research?.phase !== undefined) {
    return research.phase;
  }
  const states = questions.map(researchState);
  if (states.includes("verifying")) {
    return "verification";
  }
  if (states.length > 0 && states.every((state) => state === "complete")) {
    return "complete";
  }
  if (states.some((state) => state !== "planning")) {
    return "research";
  }
  return states.length > 0 ? "planning" : undefined;
}

/**
 * A research question: how far it is, the Rows it bears on, when it came back, and its findings.
 * @param {string} key
 * @param {Model.Researched} question
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement}
 */
function questionGroup(key, question, scope) {
  const { findings, question: name, returned, rows, started } = question;
  const names = rows.map((id) => titleWords(nameOfRow(id, scope)) ?? id);
  const bearing = names.length === 0 ? "no Row: the whole Considered column" : names.join(", ");
  return Group({
    key,
    children: kept([
      lineOf(`${key}/line`, [
        pillOf(`${key}/state`, RESEARCH_STATES[researchState(question)]),
        CodeLabel({ key: `${key}/name`, text: name }),
      ]),
      Text({ key: `${key}/rows`, text: `bears on ${bearing}` }),
      momentFact(`${key}/returned`, "returned", returned) ?? momentFact(`${key}/sent`, "sent", started),
      headed(`${key}/findings`, "findings", referenceOf(`${key}/findings/ref`, findings, scope.refs)),
    ]),
  });
}

/**
 * The record of a research.
 * @param {string} key
 * @param {Model.Facts} facts
 * @param {Model.Scope} scope
 * @param {boolean} finished  whether the visit has ended
 * @returns {Body}
 */
function researchBody(key, facts, scope, finished) {
  const { questions, research } = facts;
  /** @param {string} name */
  const began = (name) => research?.since.find(([phase]) => phase === name)?.[1];
  if (research?.nothing === true && questions.length === 0) {
    const end = began("complete");
    const line = `${key}/words`;
    return [
      lineOf(line, [
        said(`${line}/text`, "Nothing to research: no question needed research, so the next step followed."),
        end && Text({ key: `${line}/at`, text: "at" }),
        end && momentText(`${line}/date`, end),
      ]),
    ];
  }
  const phase = phaseOf(facts);
  const place = phase === "complete" ? PHASES.length : PHASES.indexOf(phase ?? "");
  /** @param {number} index @returns {"done" | "current" | "todo"} */
  const statusOf = (index) => {
    if (index < place || (finished && index === place)) {
      return "done";
    }
    return index === place ? "current" : "todo";
  };
  const none = finished ? "No research event was recorded." : "No research event recorded yet.";
  const drafted = research?.drafted === undefined ? "" : `: ${research.drafted} drafted so far`;
  const planning = phase === "planning" ? `Planning the research questions${drafted}.` : undefined;
  const verifying = questions.filter((question) => researchState(question) === "verifying").length;
  const isComplete = questions.every((question) => researchState(question) === "complete");
  const count =
    `${questions.filter(isReturned).length} of ${counted(questions.length, "question")} returned` +
    `${verifying === 0 ? "" : ` · ${verifying} verifying`}${isComplete ? " · research complete" : ""}`;
  return [
    StepBar({
      key: `${key}/bar`,
      steps: PHASES.map((name, index) => ({ key: `${key}/bar/${name}`, text: name, status: statusOf(index) })),
    }),
    ...PHASES.map((name) => momentFact(`${key}/times/${name}`, `${name} from`, began(name))),
    said(`${key}/words`, place === -1 ? none : planning),
    questions.length === 0 ? undefined : Text({ key: `${key}/count`, text: count }),
    ...questions.map((question) => questionGroup(`${key}/question/${question.question}`, question, scope)),
  ];
}
//endregion

//region The plan and the architecture
/**
 * The line above some stages of a plan or of an architecture: the one at work, or how many are done.
 * @param {readonly Model.PlanStage[]} stages
 * @param {string} noun
 * @returns {string}  such as Plan stage 2 of 5: write · 1 done
 */
function planStageWords(stages, noun) {
  const place = stages.findIndex(({ state }) => state === "current");
  const current = stages[place];
  if (current === undefined) {
    return doneWords(stages, noun);
  }
  const done = stages.filter(({ state }) => state === "done").length;
  const name = `${noun.charAt(0).toUpperCase()}${noun.slice(1)}`;
  return `${name} ${place + 1} of ${stages.length}: ${planStageName(current)} · ${done} done`;
}

/**
 * The record of an architecture while it is written.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function architectureBody(key, scope) {
  const { board, run, unit } = scope;
  const { rows } = board.model;
  const stages = knownPlanStages(run.architecture, "architecture");
  const options = rows.reduce((sum, row) => sum + row.options.length, 0);
  const isOwn = unit === undefined && rows.every((row) => row.unit === undefined);
  const weighed = said(`${key}/options`, isOwn ? `${counted(options, "option")} weighed so far` : undefined);
  if (stages.length === 0) {
    const words =
      "The architecture weighs the options and decomposes the work into its units; the step ends at its sign-off.";
    return [said(`${key}/words`, words), weighed];
  }
  const words =
    "The architecture is drafted with its units, checked and accepted, and put to you; once you sign it off, its " +
    "consequences are written.";
  return [
    said(`${key}/count`, planStageWords(stages, "architecture stage")),
    said(`${key}/words`, words),
    stagesGroup(`${key}/stages`, planStageList(`${key}/stages`, stages, scope, { plan: "architecture" })),
    weighed,
  ];
}

/**
 * What the writing of a plan is called: a first writing, or a pass again and from what.
 * @param {Model.PlanStep | undefined} plan
 * @param {Model.Scope} scope
 * @returns {string}
 */
function writingWords(plan, { board, unit }) {
  if (plan?.state !== "re-pass") {
    return "plan writing";
  }
  const { model, place } = board;
  const parent = unit === undefined ? model.parent : { issue: model.issue };
  switch (plan.from) {
    case "qa":
      return `re-pass after ${reviewName(plan.pass)}`;
    case "parent":
      return parent === undefined
        ? "re-pass from the parent's plan"
        : `re-pass from ${issueLabel(parent.issue, parent.repo, place.repo)}'s plan`;
    case "existing": {
      const against = plan.against === undefined ? "" : ` against ${plan.against}`;
      return `re-pass verifying the existing plan${against}`;
    }
    default:
      return "re-pass";
  }
}

/**
 * What a plan passed again answers or verifies, in a sentence.
 * @param {Model.PlanStep | undefined} plan
 * @param {Model.Scope} scope
 * @returns {string | undefined}  undefined for a first writing
 */
function rePassWords(plan, { standing }) {
  if (plan?.state !== "re-pass") {
    return undefined;
  }
  switch (plan.from) {
    case "qa": {
      const isResolution = standing.context.route === "re-plan-then-remediation";
      const next = isResolution ? "; the fixes and the next review follow" : "";
      return `The plan is re-passed to answer ${reviewName(plan.pass)}'s findings${next}.`;
    }
    case "existing": {
      const against = plan.against === undefined ? "the code" : `\`${plan.against}\``;
      return `The plan already written is verified against ${against} as it stands now, and each delta recorded.`;
    }
    default:
      return "The plan this unit takes from its parent's architecture is verified, and the unit's own written.";
  }
}

/**
 * The two steps of a plan without stages: it is written, then accepted.
 * @param {string} key
 * @param {string} writing
 * @param {"writing" | "refused" | "accepted"} state
 * @returns {Types.StepBarElement}
 */
function planBar(key, writing, state) {
  return StepBar({
    key,
    steps: [
      { key: `${key}/plan`, text: writing, status: state === "writing" ? "current" : "done" },
      { key: `${key}/accepted`, text: "plan accepted", status: state === "accepted" ? "done" : "todo" },
    ],
  });
}

/** The most Rows named that still have no verdict. */
const NAMED_ROWS = 6;

/**
 * How many verdicts are written, and the Rows still without one.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function verdictLines(key, { board, run, unit }) {
  const { rows } = board.model;
  const open = unit === undefined ? rows.filter((row) => verdictKind(row) === undefined) : [];
  const own = { written: rows.length - open.length, total: rows.length };
  const { total, written } = (unit === undefined ? own : run.verdicts) ?? { total: 0, written: 0 };
  const names = open.slice(0, NAMED_ROWS).map(({ id, name }) => titleWords(name) ?? id);
  const more = open.length > NAMED_ROWS ? `, and ${open.length - NAMED_ROWS} more` : "";
  return [
    said(`${key}/verdicts`, total === 0 ? undefined : `${written} of ${counted(total, "verdict")} written`),
    said(`${key}/to-write`, open.length === 0 ? undefined : `Still to write: ${names.join(", ")}${more}.`),
  ];
}

/**
 * The record of a plan while it is written.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function planBody(key, scope) {
  const { board, run } = scope;
  const { plan } = run;
  const stages = knownPlanStages(plan?.stages ?? [], "plan");
  if (stages.length === 0) {
    return [
      planBar(`${key}/bar`, writingWords(plan, scope), "writing"),
      proseGroup(`${key}/words`, rePassWords(plan, scope), board.place),
      ...verdictLines(key, scope),
    ];
  }
  const words =
    plan?.state === "re-pass"
      ? "The plan this unit takes from its parent's architecture is re-validated against the code as it is now, then " +
        "drafted in full, checked and accepted, its consequences written, and reported to you."
      : "The plan is drafted in full, checked and accepted, its consequences written, and reported to you.";
  return [
    said(`${key}/count`, planStageWords(stages, "plan stage")),
    said(`${key}/words`, words),
    stagesGroup(`${key}/stages`, planStageList(`${key}/stages`, stages, scope, { plan: "plan" })),
    ...verdictLines(key, scope),
  ];
}
//endregion

//region The build, the reviews and the fixes
/**
 * The record of an implementation while it runs.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function implementationBody(key, scope) {
  const { board, run, unit } = scope;
  const { stages } = run;
  if (unit === undefined && board.standing.tracking) {
    const units = board.model.rows.filter((row) => row.unit !== undefined && isAtWork(row, board.standing)).length;
    const each = units === 1 ? "it has its own Card below" : "each has its own Card below";
    return [said(`${key}/words`, units === 0 ? "No unit is at work." : `${counted(units, "unit")} at work: ${each}.`)];
  }
  if (stages.length === 0) {
    return [said(`${key}/words`, "Its stages are in the plan; none recorded here yet.")];
  }
  const place = stages.findIndex(({ state }) => state === "current");
  const current = stages[place];
  const done = stages.filter(({ state }) => state === "done").length;
  const words =
    current === undefined ? doneWords(stages) : `Stage ${current.id ?? place + 1} of ${stages.length} · ${done} done`;
  return [said(`${key}/count`, words), stagesGroup(`${key}/stages`, stageList(`${key}/stages`, stages, scope, {}))];
}

/**
 * The record of a Quality Review while it runs.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function reviewBody(key, { board, run, standing }) {
  const reviews = reviewsShown(run, standing.over);
  const last = reviews.at(-1);
  const isRunning = last !== undefined && verdictIn(last, standing.over) === "running";
  const pass = isRunning ? last.pass : (last?.pass ?? 0) + 1;
  const most = run.qaMax === undefined ? "" : ` · at most ${counted(run.qaMax, "review")}`;
  return [
    said(`${key}/count`, `${reviewName(pass)} running${most}`),
    ...reviews.map((review) => reviewBlock(`${key}/review/${review.pass}`, review, standing.over, board.place)),
  ];
}

/**
 * The stages a fix takes while none is recorded, by its route.
 * @param {string | undefined} route
 * @param {number | undefined} pass  the review it answers
 * @param {number | undefined} most  the most reviews the run has
 * @returns {readonly Model.FixStage[]}  the first at work
 */
function expectedStages(route, pass, most) {
  const review = reviewName(pass);
  const limit = most === undefined ? "" : `, of at most ${most}`;
  const next = `${reviewName(pass === undefined ? undefined : pass + 1)}${limit}`;
  /** @type {Readonly<Record<string, readonly string[]>>} */
  const names = {
    "on-the-spot": [`Minor fixes for ${review}, made on the spot`, "The Document step, with no additional review"],
    "re-plan-then-remediation": [`Plan re-pass for ${review}'s findings`, "Fixes", next],
    remediation: [`Fixes for ${review}'s findings`, next],
  };
  const unknown = [
    `Fixes for the findings of ${review}, with a plan re-pass first where the plan itself is wrong`,
    next,
  ];
  const known = route !== undefined && Object.hasOwn(names, route) ? names[route] : undefined;
  return (known ?? unknown).map((name, index) => ({ name, state: index === 0 ? "current" : "todo", rounds: [] }));
}

/**
 * The fixes that answered other reviews, before the one under way.
 * @param {string} key
 * @param {number | undefined} pass  the review answered now
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined for none
 */
function fixesBefore(key, pass, { run }) {
  const visits = run.history.find(([step]) => step === "remediation")?.[1] ?? [];
  const identities = identitiesOf(visits);
  const lines = visits.map(({ ended, remediation }, index) => {
    if (remediation === undefined || remediation.pass === pass) {
      return undefined;
    }
    const at = `${key}/${identities[index]}`;
    const route = routeWords(remediation.route);
    const what = `${fixName(remediation.route, remediation.pass)}: answering ${reviewName(remediation.pass)}`;
    return lineOf(at, [
      Text({ key: `${at}/words`, text: `${what}${route === undefined ? "" : ` · ${route}`}` }),
      momentFact(`${at}/ended`, "ended", ended),
    ]);
  });
  const held = kept(lines);
  return held.length === 0
    ? undefined
    : Group({ key, children: [Text({ key: `${key}/text`, text: "Before this one" }), ...held] });
}

/**
 * The record of a fix while it runs.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function fixBody(key, scope) {
  const { board, run, standing } = scope;
  const { qa, remediation } = run;
  const last = reviewsShown(run, standing.over).findLast(({ pass }) => qa.some((review) => review.pass === pass));
  const pass = remediation?.pass ?? last?.pass;
  const route = remediation?.route ?? last?.route;
  const words = routeWords(route);
  const recorded = remediation?.steps ?? [];
  const stages = recorded.length > 0 ? recorded : expectedStages(route, pass, run.qaMax);
  const verdict = last === undefined ? "" : ` · ${VERDICTS[verdictIn(last, standing.over)].word}`;
  return [
    said(`${key}/answering`, `Answering ${reviewName(pass)}${verdict}`),
    said(`${key}/route`, words === undefined ? undefined : `Route: ${words}.`),
    last && reviewBlock(`${key}/review/${last.pass}`, last, standing.over, board.place),
    stagesGroup(`${key}/stages`, fixStageList(`${key}/stages`, stages, scope, {})),
    recorded.length > 0
      ? undefined
      : said(`${key}/note`, "Correction or Resolution after a Quality Review; each stage is recorded as it runs."),
    fixesBefore(`${key}/before`, pass, scope),
  ];
}
//endregion

//region The documents and the landing
/**
 * The branch the units of an issue land into, as a sentence names it.
 * @param {Model.Run} run
 * @returns {string}
 */
function lineBranch(run) {
  return run.line?.into === undefined ? "its branch" : `the branch \`${run.line.into}\``;
}

/**
 * The record of the Document step while it runs.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function documentBody(key, scope) {
  const { board, run, unit } = scope;
  const { document } = run;
  const words =
    "The documents are brought up to the build on the branch: the documentation reviewed and reconciled, the Dokka " +
    "check, the plan and its consequences reconciled, the README and the CHANGELOG, and the state boards as built, " +
    "then the Document commit that carries them.";
  const tested = reviewsInOrder(run).findLast(({ report }) => report !== undefined);
  const report =
    tested && `The test report of ${reviewName(tested.pass)}: \`${tested.report}\` (a build output, not committed)`;
  const parallel = document.filter(({ state }) => state === "current").length;
  const isLine = unit === undefined && board.standing.oneBranch;
  const none = isLine
    ? "No stage recorded yet: the tracking issue's own landing, after its last unit, brings the documents up to the " +
      `build on ${lineBranch(run)}, and then merges the branch into the default branch.`
    : "No stage recorded yet.";
  const count = `${doneWords(document)}${parallel > 1 ? ` · ${parallel} in parallel` : ""}`;
  return [
    said(`${key}/words`, words),
    proseGroup(`${key}/report`, report, board.place),
    proseGroup(`${key}/count`, document.length === 0 ? none : count, board.place),
    stagesGroup(`${key}/stages`, fixStageList(`${key}/stages`, document, scope, {})),
  ];
}

// The pull request an event's note names: PR #5.
//language=RegExp
const PULL = /PR #(\d+)/u;

/**
 * The pull request the last event names, where it is the event asked for.
 * @param {Model.Facts} facts
 * @param {string} name  the event's
 * @returns {string | undefined}  such as PR #5
 */
function pullOf({ event }, name) {
  return event?.name === name ? PULL.exec(event.note ?? "")?.[0] : undefined;
}

const BRANCH_CARRIES = "the code, the version bump, the reconciled documents and the state boards";
const BRANCH_HOLDS =
  "the branch brought up to date, the code, the version bump and the reconciled documents committed on it";

/**
 * Where a landing stands, in a sentence.
 * @param {Model.Run} run
 * @returns {string}
 */
function landingWords(run) {
  const { event, steps } = run;
  const isAccepted = event?.name === "landing";
  const pull = pullOf(run, "landing");
  const accepted = `the land is accepted${pull === undefined ? "" : ` (${pull})`}`;
  if (steps.includes("document")) {
    const state = isAccepted ? `${accepted}: the branch carries ${BRANCH_CARRIES}` : "the land follows";
    return `The documents and the state boards are on the branch; ${state}; the merge is next.`;
  }
  const last = reviewsInOrder(run).at(-1);
  const approved = `${last === undefined ? "The review" : reviewName(last.pass)} approved`;
  if (steps.includes("merge")) {
    return `${approved}; ${isAccepted ? accepted : "the land follows"}: ${BRANCH_HOLDS}.`;
  }
  const merging = `the land is accepted and being merged${pull === undefined ? "" : ` in ${pull}`}, its state boards`;
  return isAccepted
    ? `${approved}; ${merging} refreshed on the branch before the merge.`
    : `${approved}; the land follows: its state boards refreshed on the branch, then the merge.`;
}

/**
 * How a landing went, in a sentence.
 * @param {Model.PastVisit} visit
 * @param {readonly string[]} steps  the run's own
 * @returns {string}
 */
function landedWords(visit, steps) {
  const pull = pullOf(visit, "landing");
  const number = pull === undefined ? "" : ` (${pull})`;
  if (steps.includes("document")) {
    return `The land was accepted${number}: the branch carried ${BRANCH_CARRIES}.`;
  }
  if (steps.includes("merge")) {
    return `The review had approved; the land was accepted${number}: ${BRANCH_HOLDS}.`;
  }
  return visit.event?.name === "landing"
    ? `The review had approved; the land was accepted and merged${pull === undefined ? "" : ` in ${pull}`}.`
    : "The review had approved; the merge followed.";
}
//endregion

//region The units
/**
 * How far the filing of the units is, or the laying of their boards: their count, and a line per unit.
 * @param {string} key
 * @param {"filed" | "boards"} what
 * @param {Model.Scope} scope
 * @returns {Types.BoardElement}
 */
function unitsProgress(key, what, scope) {
  const { board, run, standing } = scope;
  const { model, place } = board;
  const units = model.rows.flatMap((row) => (row.unit === undefined ? [] : [{ row, unit: row.unit }]));
  if (units.length === 0) {
    return Text({ key, text: "The units come from the architecture; none is on the board yet." });
  }
  /** @param {Model.BoardUnit} unit */
  const isDone = ({ board: address, named }) => (what === "boards" ? address !== undefined : named.issue !== undefined);
  const addresses = run.current.filter((address) => address.endsWith(".units"));
  const first = units.find(({ unit }) => !isDone(unit));
  /** @param {Model.Row} row */
  const isNow = (row) =>
    !standing.held && (addresses.length === 0 ? row === first?.row : addresses.includes(`${row.id}.units`));
  const done = units.filter(({ unit }) => isDone(unit)).length;
  const lines = units.map(({ row, unit }, index) => {
    const at = `${key}/unit/${row.id}`;
    const { issue, repo } = unit.named;
    const state = isDone(unit) ? "done" : isNow(row) ? "current" : "todo";
    const look = STAGE_STATES[state];
    const title = row.name ?? unit.slug ?? row.id;
    return lineOf(at, [
      pillOf(`${at}/state`, look, look.word, state === "current" ? workMarks(scope) : []),
      Text({ key: `${at}/n`, text: `${unit.n ?? index + 1}.` }),
      issue === undefined
        ? proseGroup(`${at}/name`, title, place)
        : titleLine(`${at}/name`, { number: issue, repo, title: row.name }, place),
      captionOf(`${at}/words`, unitWords(unit, what, model.spans)),
    ]);
  });
  const count = `${done} of ${counted(units.length, "unit")} ${unitsVerb(what, model.spans)}`;
  return Group({ key, children: [Text({ key: `${key}/count`, text: count }), ...kept(lines)] });
}

/**
 * What a count of units says of them.
 * @param {"filed" | "boards"} what
 * @param {boolean} spans  whether they stand in several repositories
 * @returns {string}
 */
function unitsVerb(what, spans) {
  const filed = spans ? "filed" : "filed as sub-issues";
  return what === "boards" ? "with a board" : filed;
}

/**
 * What came of a unit, or is to come of it.
 * @param {Model.BoardUnit} unit
 * @param {"filed" | "boards"} what
 * @param {boolean} spans  whether the units stand in several repositories
 * @returns {string}
 */
function unitWords({ board, named }, what, spans) {
  if (what === "filed") {
    return named.issue === undefined ? "to file" : "filed";
  }
  if (board !== undefined) {
    return "board created";
  }
  const first = spans ? "its issue first" : "its sub-issue first";
  return named.issue === undefined ? first : "its board to create";
}

/**
 * The plan's Document stages, on an issue whose units land into one branch.
 * @param {string} key
 * @param {readonly Model.FixStage[]} stages
 * @param {Model.Scope} scope
 * @param {boolean} finished  whether the visit has ended
 * @returns {Body}
 */
function planDocuments(key, stages, scope, finished) {
  if (stages.length === 0 || !scope.board.standing.oneBranch) {
    return [];
  }
  const done = stages.filter(({ state }) => state === "done").length;
  return [
    said(`${key}/count`, `The plan's Document stages: ${done} of ${stages.length} done`),
    stagesGroup(`${key}/stages`, fixStageList(`${key}/stages`, stages, scope, { finished })),
  ];
}

/**
 * The record of the filing of the units while it runs.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function filingBody(key, scope) {
  const { board, run } = scope;
  const { model, place, standing } = board;
  const appears = "A unit's board appears when its run starts.";
  const own = model.spans
    ? "The plan has landed: each unit of its architecture is filed in its own repository, as an issue this one waits " +
      "on."
    : `The plan has landed: each unit of its architecture is filed as a sub-issue of this one. ${appears}`;
  const line =
    `The plan's documents are on ${lineBranch(run)}: each unit of its architecture is filed as a sub-issue of this ` +
    "one; each unit lands into that branch, and the tracking issue's own landing, after the last of them, merges the " +
    `branch into the default branch. ${appears}`;
  return [
    proseGroup(`${key}/words`, standing.oneBranch && !model.spans ? line : own, place),
    ...planDocuments(key, run.document, scope, false),
    unitsProgress(`${key}/units`, "filed", scope),
  ];
}
//endregion

//region While the run is at the step
/** @typedef {(key: string, scope: Model.Scope) => Body} RunningBody */

/** @type {Readonly<Record<string, RunningBody>>} */
const RUNNING = Object.freeze({
  sizing: (key) => [said(`${key}/words`, "The issue is being sized: its systems and how much planning it takes.")],
  interview: (key, { board, run }) => [
    questionList(`${key}/questions`, run.interview, board.place) ??
      said(`${key}/words`, "No interview question recorded yet."),
  ],
  research: (key, scope) => researchBody(key, scope.run, scope, false),
  architecture: architectureBody,
  plan: planBody,
  branch: (key) => [said(`${key}/words`, "Plan accepted; the branch is confirmed next.")],
  implementation: implementationBody,
  qa: reviewBody,
  remediation: fixBody,
  document: documentBody,
  landing: (key, { board, run }) => [proseGroup(`${key}/words`, landingWords(run), board.place)],
  "state-boards": (key) => [
    said(
      `${key}/words`,
      "The pre-merge refresh: the state boards brought up on the branch as built, stamped at its head, and committed " +
        "there in one board commit; the merge follows.",
    ),
  ],
  merge: (key, { board, run }) => {
    const pull = pullOf(run, "merge");
    const words = `The pull request${pull === undefined ? "" : ` ${pull}`} is being merged; landed follows the merge.`;
    return [proseGroup(`${key}/words`, words, board.place)];
  },
  "sub-issues": filingBody,
  boards: (key, scope) => [
    said(
      `${key}/words`,
      "Each unit's board was created ahead of its run, from this issue's documents: its Gap and Considered columns, " +
        "not started.",
    ),
    unitsProgress(`${key}/units`, "boards", scope),
  ],
});

/**
 * What the record of the step a run is at holds.
 * @param {string} key  the key its elements stand below
 * @param {string | undefined} step
 * @param {Model.Scope} scope
 * @returns {readonly Types.BoardElement[]}  for a step the board does not know, a sentence where the run says nothing
 *   of itself
 */
export function runningBody(key, step, scope) {
  const body = step !== undefined && Object.hasOwn(RUNNING, step) ? RUNNING[step] : undefined;
  if (body !== undefined) {
    return kept(body(key, scope));
  }
  return scope.run.detail === undefined ? [Text({ key: `${key}/words`, text: "Nothing recorded for this step." })] : [];
}
//endregion

//region Once a visit has ended
/**
 * The record of a finished visit to the architecture or to the plan that has stages.
 * @param {string} key
 * @param {readonly Model.PlanStage[]} stages
 * @param {"plan" | "architecture"} plan
 * @param {Model.PastVisit} visit
 * @param {Model.Scope} scope
 * @returns {Body}
 */
function finishedPlanStages(key, stages, plan, visit, scope) {
  const isAccepted = visit.endedBy === "plan-accepted";
  const ends = {
    plan: isAccepted ? "plan accepted" : "not accepted in this visit",
    architecture: isAccepted ? "architecture final" : "not made final in this visit",
  };
  return [
    said(`${key}/count`, `${doneWords(stages, `${plan} stage`)} · ${ends[plan]}`),
    stagesGroup(`${key}/stages`, planStageList(`${key}/stages`, stages, scope, { finished: true, plan })),
  ];
}

/**
 * How many units a visit filed, or laid the boards of.
 * @param {string} key
 * @param {"filed" | "boards"} what
 * @param {Model.Facts} facts
 * @param {Model.Scope} scope
 * @returns {Types.TextElement | undefined}
 */
function unitsCount(key, what, { units }, { board }) {
  return said(key, units && `${units.done} of ${counted(units.total, "unit")} ${unitsVerb(what, board.model.spans)}`);
}

/** @typedef {(key: string, visit: Model.PastVisit, scope: Model.Scope) => Body} FinishedBody */

/** @type {Readonly<Record<string, FinishedBody>>} */
const FINISHED = Object.freeze({
  sizing: (key, { to }, { standing }) => {
    const next = to === undefined ? "" : `: the run starts at ${stepName(to, standing.context.route)}`;
    return [said(`${key}/words`, `Sized${next}.`)];
  },
  interview: (key, { interview }, { board }) => [
    questionList(`${key}/questions`, interview, board.place) ??
      said(`${key}/words`, "No interview question was recorded."),
  ],
  research: (key, visit, scope) => researchBody(key, visit, scope, true),
  architecture: (key, visit, scope) => {
    const stages = knownPlanStages(visit.architecture, "architecture");
    const words = "The architecture weighed the options and decomposed the work into its units.";
    return stages.length === 0
      ? [said(`${key}/words`, words)]
      : finishedPlanStages(key, stages, "architecture", visit, scope);
  },
  plan: (key, visit, scope) => {
    const stages = knownPlanStages(visit.plan?.stages ?? [], "plan");
    if (stages.length > 0) {
      return finishedPlanStages(key, stages, "plan", visit, scope);
    }
    const isAccepted = visit.endedBy === "plan-accepted";
    return [
      planBar(`${key}/bar`, writingWords(visit.plan, scope), isAccepted ? "accepted" : "refused"),
      said(`${key}/words`, isAccepted ? undefined : "The plan was not accepted in this visit."),
    ];
  },
  branch: (key, { branch }, { board }) => {
    const words = branch === undefined ? "No branch is recorded for this step." : `The branch: \`${branch}\`.`;
    return [proseGroup(`${key}/words`, words, board.place)];
  },
  implementation: (key, { stages }, scope) =>
    stages.length === 0
      ? [said(`${key}/words`, "No stage was recorded.")]
      : [
          said(`${key}/count`, doneWords(stages)),
          stagesGroup(`${key}/stages`, stageList(`${key}/stages`, stages, scope, { finished: true })),
        ],
  qa: (key, { qa }, { board, standing }) =>
    qa.length === 0
      ? [said(`${key}/words`, "No review verdict was recorded in this visit.")]
      : qa.map((review) => reviewBlock(`${key}/review/${review.pass}`, review, standing.over, board.place)),
  remediation: (key, { qa, remediation }, scope) => {
    const { board, standing } = scope;
    const [review] = qa;
    const route = routeWords(remediation?.route ?? review?.route);
    const stages = remediation?.steps ?? [];
    return [
      said(`${key}/answering`, `Answering ${reviewName(remediation?.pass ?? review?.pass)}`),
      said(`${key}/route`, route === undefined ? undefined : `Route: ${route}.`),
      review && reviewBlock(`${key}/review/${review.pass}`, review, standing.over, board.place),
      stagesGroup(`${key}/stages`, fixStageList(`${key}/stages`, stages, scope, { finished: true })) ??
        said(`${key}/words`, "No stage was recorded."),
    ];
  },
  document: (key, { document }, scope) =>
    document.length === 0
      ? [said(`${key}/words`, "No stage was recorded.")]
      : [
          said(`${key}/count`, doneWords(document)),
          stagesGroup(`${key}/stages`, fixStageList(`${key}/stages`, document, scope, { finished: true })),
        ],
  landing: (key, visit, { board, run }) => [proseGroup(`${key}/words`, landedWords(visit, run.steps), board.place)],
  "state-boards": (key) => [
    said(
      `${key}/words`,
      "The state boards were brought up on the branch as built, stamped at its head, and committed there before the " +
        "merge.",
    ),
  ],
  merge: (key, visit, { board }) => {
    const pull = pullOf(visit, "merge");
    return [
      proseGroup(`${key}/words`, `The pull request${pull === undefined ? "" : ` ${pull}`} was merged.`, board.place),
    ];
  },
  "sub-issues": (key, visit, scope) => [
    unitsCount(`${key}/units`, "filed", visit, scope),
    ...planDocuments(key, visit.document, scope, true),
  ],
  boards: (key, visit, scope) => [unitsCount(`${key}/units`, "boards", visit, scope)],
});

/**
 * What the record of a finished visit to a step holds.
 * @param {string} key  the key its elements stand below
 * @param {string} step
 * @param {Model.PastVisit} visit
 * @param {Model.Scope} scope
 * @returns {readonly Types.BoardElement[]}  none for a step the board does not know
 */
export function finishedBody(key, step, visit, scope) {
  const body = Object.hasOwn(FINISHED, step) ? FINISHED[step] : undefined;
  return body === undefined ? [] : kept(body(key, visit, scope));
}
//endregion
