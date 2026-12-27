// The WIP Panel of an issue's board: its run, with where it stands, what it waits for, its steps, its facts and its
// Tabs; or, for an issue with units, a Card of its own run and one per unit at work, the unit up next and what waits on
// the user. What it drew is explained below it. Every function here is pure.
import { Card, CodeLabel, Group, Panel, StepBar, Text } from "../../elements/elements.js";
import { blocksLines, waitsOnLines } from "../dependencies.js";
import { issueLabel } from "../links.js";
import { marksOf, pillOf } from "../looks.js";
import { stepName } from "../names.js";
import { captionOf, factGroup, issueChip, kept, lineOf, momentText, proseGroup, titleWords } from "../parts.js";
import { nextLine } from "../progress.js";
import { reviewLine, verdictIn } from "../reviews.js";
import { counted } from "../words.js";
import { chainOf, chainSteps } from "./chain.js";
import { legendsOf } from "./legends.js";
import { rowKey } from "./references.js";
import { unitLine } from "./row-parts.js";
import { momentFact, ownScope, runState, unitScope, waitLine, waitingQuestions } from "./run-parts.js";
import { isAtWork, isLandedState, openBlockers, reviewsShown, rowState } from "./standing.js";
import { HEAD_STATES, RUN_KINDS, isReturned } from "./states.js";
import { stepTabs } from "./step-panel.js";
import { stepTitle } from "./steps.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Hold } from "../dependencies.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts */

//region The parts of a run
/**
 * Where the board's run stands: its state, its step and when it was updated, and since when where no Tab says it.
 * @param {Model.Scope} scope
 * @param {boolean} hasTabs  whether the run draws its Tabs
 * @returns {Types.GroupElement | undefined}
 */
function headLine({ base, board, run, standing }, hasTabs) {
  const { head, held } = board.standing;
  const look = HEAD_STATES[head];
  const into = board.model.asBuilt?.into;
  const words = head === "landed" && into !== undefined ? `${look.word} into ${into}` : look.word;
  const isGoing = head === "working" || held;
  const key = `${base}/head`;
  const { step } = standing;
  return lineOf(key, [
    pillOf(`${key}/state`, look, words, isGoing ? marksOf(held ? "held" : "active") : []),
    isGoing && step !== undefined
      ? Text({ key: `${key}/step`, text: `step ${stepTitle(step, standing.context)}` })
      : undefined,
    hasTabs ? undefined : datedWords(`${key}/since`, "since", run.since),
    datedWords(`${key}/updated`, "updated", run.updated),
  ]);
}

/**
 * A word and a moment.
 * @param {string} key
 * @param {string} word
 * @param {import("../reading.js").Moment | undefined} moment
 * @returns {Types.GroupElement | undefined}  undefined for no moment
 */
function datedWords(key, word, moment) {
  return moment && lineOf(key, [Text({ key: `${key}/text`, text: word }), momentText(`${key}/date`, moment)]);
}

/**
 * The steps of a run.
 * @param {Model.Scope} scope
 * @returns {Types.StepBarElement | undefined}  undefined for a run that was cancelled
 */
function strip({ base, board, standing }) {
  const { context, kind, over, step: now, steps } = standing;
  if (kind === "cancelled") {
    return undefined;
  }
  const key = `${base}/strip`;
  const place = now === undefined ? -1 : steps.indexOf(now);
  /** @param {number} index @returns {"done" | "current" | "todo"} */
  const statusOf = (index) => {
    if (over || index < place) {
      return "done";
    }
    return index === place ? "current" : "todo";
  };
  return StepBar({
    key,
    steps: steps.map((step, index) => ({
      key: `${key}/${step}`,
      text: step === "landed" && over && board.standing.closed ? "Closed" : stepName(step, context.route),
      status: statusOf(index),
    })),
  });
}

/**
 * How far the research of a run is, with the questions still open.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined once the run landed or was cancelled, and with nothing to say
 */
function researchFact(key, { run, standing }) {
  const { questions, research } = run;
  if (standing.over || standing.kind === "cancelled") {
    return undefined;
  }
  if (questions.length === 0) {
    const drafted = research?.drafted === undefined ? "" : ` · ${counted(research.drafted, "question")} drafted`;
    return research?.phase === "planning"
      ? factGroup(key, "research", [Text({ key: `${key}/text`, text: `planning${drafted}` })])
      : undefined;
  }
  const open = questions.filter((question) => !isReturned(question));
  const count = `${questions.length - open.length} of ${questions.length} returned`;
  return factGroup(key, "research", [
    Text({ key: `${key}/text`, text: `${count}${open.length === 0 ? "" : " · open:"}` }),
    ...open.map(({ question }) => CodeLabel({ key: `${key}/open/${question}`, text: question })),
  ]);
}

/**
 * The reviews of a run, and the most it has.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined for a run with none
 */
function reviewsFact(key, { run, standing }) {
  const isOver = standing.over || standing.kind === "cancelled";
  const reviews = reviewsShown(run, isOver);
  return reviews.length === 0
    ? undefined
    : factGroup(key, "Quality Reviews", [
        ...reviews.map((review) => reviewLine(`${key}/review/${review.pass}`, review, verdictIn(review, isOver))),
        captionOf(`${key}/text`, run.qaMax === undefined ? undefined : `of at most ${run.qaMax}`),
      ]);
}

/**
 * What an issue does to those it holds up: once it is built, they can go ahead.
 * @param {Model.PlanBoard} model
 * @returns {Hold}
 */
function holdOf(model) {
  return model.status === "built" ? "enables" : "blocks";
}

/**
 * Facts one below another.
 * @param {string} key
 * @param {Parts} facts
 * @returns {Types.GroupElement | undefined}  undefined for none
 */
function factsOf(key, facts) {
  const held = kept(facts);
  return held.length === 0 ? undefined : Group({ key, children: held });
}

/**
 * The facts of the board's own run: its research, its reviews, what it waits on and what it holds up.
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}
 */
function ownFacts(scope) {
  const { base, board, run } = scope;
  const { model, place } = board;
  const key = `${base}/facts`;
  return factsOf(key, [
    researchFact(`${key}/research`, scope),
    reviewsFact(`${key}/reviews`, scope),
    factGroup(`${key}/depends`, "depends on", waitsOnLines(`${key}/depends/on`, run.waitsOn, place)),
    factGroup(
      `${key}/holds`,
      "blocks · enables",
      blocksLines(`${key}/holds/on`, run.blocks, () => holdOf(model), place),
    ),
  ]);
}

/**
 * Why a board that has not started has no Tabs.
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined for a board that has started
 */
function unstartedNote({ base, board }) {
  const { model, place, standing } = board;
  const { parent } = model;
  const whose = parent === undefined ? "its tracking issue" : issueLabel(parent.issue, parent.repo, place.repo);
  const text = `Its board was laid from ${whose}'s documents; its run starts when it is sized.`;
  return standing.notStarted ? proseGroup(`${base}/not-started`, text, place) : undefined;
}

/**
 * The parts of the board's own run.
 * @param {Model.Scope} scope
 * @returns {Readonly<Record<"head" | "strip" | "detail" | "facts" | "tabs" | "note", Types.BoardElement | undefined>>}
 */
function runParts(scope) {
  const { base, board, run } = scope;
  const tabs = stepTabs(scope);
  return Object.freeze({
    head: headLine(scope, tabs !== undefined),
    strip: strip(scope),
    detail: tabs === undefined ? proseGroup(`${base}/detail`, run.detail, board.place) : undefined,
    facts: ownFacts(scope),
    tabs,
    note: unstartedNote(scope),
  });
}
//endregion

//region The Cards of an issue with units
/**
 * What a Card says of a run that waits: a halt has its own Card, which says what it waits for.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.BoardElement | undefined}
 */
function cardWait(key, { board, run, standing }) {
  return standing.kind === "halted"
    ? Text({ key, tone: "warning", text: "What it waits on is under “Waiting on you”." })
    : waitLine(key, run, standing, board.place);
}

/**
 * How many units have landed, in a sentence, with those that stand apart from the count.
 * @param {Model.Board} board
 * @returns {string}
 */
function chainWords(board) {
  const chain = board.chain ?? chainOf(board);
  const { complete = 0, deferred, dropped, landed, left, total } = chain;
  if (board.model.rows.every(({ unit }) => unit === undefined)) {
    return "The chain · no units yet";
  }
  /** @type {readonly (readonly [number, string])[]} */
  const apart = [
    [complete, "complete, not merged"],
    [dropped, "dropped"],
    [deferred, "deferred"],
    [left, "left for later"],
  ];
  const words = apart.filter(([many]) => many > 0).map(([many, what]) => ` · ${many} ${what}`);
  return `The chain · ${landed} of ${counted(total, "unit")} landed${words.join("")}`;
}

/**
 * The Card of the tracking issue's own run, with its chain.
 * @param {Model.Scope} scope
 * @returns {Types.CardElement}
 */
function phaseCard(scope) {
  const { base, board } = scope;
  const { model, standing } = board;
  const { detail, facts, head, note, strip: steps, tabs } = runParts(scope);
  /** @param {Model.Row} row */
  const unitText = (row) => {
    const name = titleWords(row.name) ?? row.unit?.slug ?? row.id;
    const isComplete = rowState(row, standing) === "complete";
    return `${name}${isComplete ? " · ☑ complete" : ""}${row === standing.next ? " · UP NEXT" : ""}`;
  };
  return Card({
    key: base,
    text: `#${model.issue} · the tracking issue's own phase`,
    ...(standing.held || standing.stopped ? { tone: HEAD_STATES[standing.head].tone } : {}),
    children: kept([
      head,
      cardWait(`${base}/wait`, scope),
      steps,
      detail,
      Text({ key: `${base}/chain`, text: chainWords(board) }),
      chainSteps(`${base}/units`, board, unitText),
      facts,
      tabs,
      note,
    ]),
  });
}

/**
 * What the Card of a unit is called.
 * @param {string} words
 * @param {Model.Row} row
 * @returns {string}  with the unit's number, where it has one
 */
function unitHeading(words, { unit }) {
  return unit?.n === undefined ? words : `${words} · unit ${unit.n}`;
}

/**
 * The Card of a unit at work.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function unitCard(row, board) {
  const { place } = board;
  const key = `wip/unit/${row.id}`;
  const common = { key, subject: rowKey(row, place), text: unitHeading("In progress", row) };
  const name = unitLine(`${key}/name`, row, board);
  const scope = unitScope(row, key, board);
  if (scope === undefined) {
    const text = "Its run is not mirrored here: its board is not in this tree yet.";
    return Card({ ...common, children: [name, Text({ key: `${key}/unread`, text })] });
  }
  const { run, standing } = scope;
  const { kind } = standing;
  const facts = `${key}/facts`;
  const branch = isLandedState(rowState(row, board.standing)) ? undefined : run.branch;
  return Card({
    ...common,
    tone: kind === "run" ? "accent" : RUN_KINDS[kind].tone,
    children: kept([
      name,
      runState(`${key}/run`, scope, true),
      cardWait(`${key}/wait`, scope),
      strip(scope),
      kind === "cancelled" ? proseGroup(`${key}/detail`, run.detail, place) : undefined,
      factsOf(facts, [
        researchFact(`${facts}/research`, scope),
        momentFact(`${facts}/updated`, "updated", run.updated),
        reviewsFact(`${facts}/reviews`, scope),
        factGroup(`${facts}/branch`, "branch", [
          branch === undefined ? undefined : CodeLabel({ key: `${facts}/branch/code`, text: branch }),
        ]),
      ]),
      stepTabs(scope),
    ]),
  });
}

/**
 * The Card of the unit up next.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function nextCard(row, board) {
  const key = "wip/next";
  const blockers = openBlockers(row, board).map(({ named }) => named);
  const text = blockers.length === 0 ? "Not started." : "Not started: it starts once its blockers have landed.";
  return Card({
    key,
    subject: rowKey(row, board.place),
    marks: marksOf("next"),
    text: unitHeading("Up next", row),
    children: kept([
      unitLine(`${key}/name`, row, board),
      nextLine(`${key}/line`, blockers, board.place),
      Text({ key: `${key}/words`, text }),
    ]),
  });
}

/**
 * What one run waits for: whose it is, the words, the questions and where it goes on.
 * @param {string} key
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement}
 */
function waitingGroup(key, { board, run, standing, unit }) {
  const { model, place } = board;
  const questions = waitingQuestions(run, standing.step);
  const hasOptions = questions.some(({ options }) => options.length > 0);
  const { resume } = run;
  const resumes = resume === undefined ? undefined : `resumes at ${stepName(resume, standing.context.route)}`;
  const name = `${key}/name`;
  const own = lineOf(name, [
    issueChip(`${name}/chip`, model.issue, undefined, place),
    Text({ key: `${name}/text`, text: "the tracking issue" }),
  ]);
  return Group({
    key,
    children: kept([
      unit === undefined ? own : unitLine(name, unit, board),
      proseGroup(`${key}/text`, run.waitingOn ?? run.detail ?? "(not stated)", place),
      ...questions.map(({ text }, index) => proseGroup(`${key}/question/${index + 1}`, text, place)),
      captionOf(`${key}/options`, hasOptions ? "the options: in its step Panel" : undefined),
      captionOf(`${key}/resumes`, resumes && `${unit === undefined ? "" : "its run "}${resumes}`),
    ]),
  });
}

/**
 * The Cards of an issue with units: its own run's, one per unit at work, the unit up next where no unit's run is
 * mirrored, and what waits on the user.
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}
 */
function cardsOf(board) {
  const { model, standing } = board;
  const phase = ownScope("wip/phase", board);
  const atWork = model.rows.filter((row) => row.unit !== undefined && isAtWork(row, standing));
  const mirrored = kept(atWork.map((row) => unitScope(row, `wip/unit/${row.id}`, board)));
  const waiting = [phase, ...mirrored]
    .filter((scope) => scope.standing.kind === "halted")
    .map((scope) =>
      waitingGroup(scope.unit === undefined ? "wip/waiting/phase" : `wip/waiting/unit/${scope.unit.id}`, scope),
    );
  return kept([
    phaseCard(phase),
    ...atWork.map((row) => unitCard(row, board)),
    standing.next !== undefined && mirrored.length === 0 ? nextCard(standing.next, board) : undefined,
    waiting.length === 0
      ? undefined
      : Card({ key: "wip/waiting", tone: "warning", text: "⏸ Waiting on you", children: waiting }),
  ]);
}
//endregion

//region The Panel
/** The Legends the Panel asks for, in their order. */
const LEGENDS = Object.freeze([
  "run",
  "points",
  "research",
  "stages",
  "states",
  "runs",
  "reviews",
  "dependencies",
  "marks",
]);
/** The key of the StepBar of the units. */
const UNITS = "wip/phase/units";
// The key of a substage: it stands below its stage's, which is named by its id or by its place.
//language=RegExp
const SUBSTAGE = /\/stage(?:-at)?\/[^/]+\/(?:.*\/)?step(?:-at)?\//u;

/**
 * Whether one of some elements, or of what they hold, is such a one.
 * @param {readonly Types.BoardElement[]} elements
 * @param {(element: Types.BoardElement) => boolean} isSuch
 * @returns {boolean}
 */
function holds(elements, isSuch) {
  return elements.some(
    (element) => isSuch(element) || ("children" in element && holds(element.children ?? [], isSuch)),
  );
}

/**
 * What the StepBars and the substages drawn mean by their looks.
 * @param {readonly Types.BoardElement[]} drawn
 * @returns {readonly Types.TextElement[]}
 */
function notesOf(drawn) {
  /** @type {readonly (readonly [string, (element: Types.BoardElement) => boolean, string])[]} */
  const notes = [
    [
      "steps",
      ({ key, kind }) => kind === "StepBar" && key !== UNITS,
      "The steps of a run, and the stages of one, in their order: done; the one it is at; to come.",
    ],
    [
      "units",
      ({ key }) => key === UNITS,
      "The tracking issue's units, in landing order: landed; in progress, or complete and not merged; to come.",
    ],
    ["substages", ({ key }) => SUBSTAGE.test(key), "✓ done, ▶ at work, … to come; no glyph in a stage not started."],
  ];
  return kept(
    notes.filter(([, isSuch]) => holds(drawn, isSuch)).map(([name, , words]) => captionOf(`wip/note/${name}`, words)),
  );
}

/**
 * The WIP Panel.
 * @param {Model.Board} board
 * @returns {Types.PanelElement}
 */
export function wipPanel(board) {
  const { model, place, standing } = board;
  const own = () => {
    const scope = ownScope("wip", board);
    const { detail, facts, head, note, strip: steps, tabs } = runParts(scope);
    return kept([head, waitLine("wip/wait", scope.run, scope.standing, place), steps, detail, facts, tabs, note]);
  };
  const drawn = standing.tracking ? cardsOf(board) : own();
  const { blocks, waitsOn } = model.run;
  const context = { board, waitsOn, holds: blocks.length === 0 ? [] : [holdOf(model)] };
  return Panel({
    key: "wip",
    children: [...drawn, ...notesOf(drawn), ...legendsOf("wip/legend", drawn, LEGENDS, context)],
  });
}
//endregion
