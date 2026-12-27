// The stages of a run's step, each a Disclosure that names it whole: those of an implementation with their substages
// and Rows, those of the plan and of an architecture with their earlier rounds, and those of a fix and of the Document
// step. While the run is at the step the stage at work stands open and marked; once it has ended every one is closed
// and none is marked. Every table is frozen, and every function here is pure.
import { Disclosure, Group, Label, Text } from "../../elements/elements.js";
import { AS_BUILT, known, pillOf } from "../looks.js";
import { factGroup, headed, kept, keyPart, lineOf, proseGroup, titleWords } from "../parts.js";
import { counted, joined } from "../words.js";
import { referenceOf } from "./references.js";
import { momentFact, nameOfRow, workMarks } from "./run-parts.js";
import { rowState } from "./standing.js";
import { PLAN_STAGE_STATES, planStageLook, stageLook } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Look } from "../looks.js" */
/** @import { Moment } from "../reading.js" */
/** @import * as Model from "./types.js" */

//region Names and times
// What stands between the words of an id: hyphens and underscores.
//language=RegExp
const BETWEEN_WORDS = /[-_]+/gu;

/**
 * An id as a name: its hyphens and underscores as spaces, its first letter a capital.
 * @param {string} id
 * @returns {string}  such as Dokka check for dokka-check
 */
function idWords(id) {
  const words = id.replace(BETWEEN_WORDS, " ").trim();
  return `${words.charAt(0).toUpperCase()}${words.slice(1)}`;
}

/**
 * The name of a stage or a substage: its own, else its id's words.
 * @param {{ readonly id?: string; readonly name?: string }} stage
 * @returns {string}  empty for one with neither
 */
function nameOfStage({ id = "", name }) {
  return titleWords(name) ?? idWords(id);
}

/**
 * What follows the name of a stage that runs, or ran, again.
 * @param {{ readonly state?: string; readonly rounds: readonly Model.Round[] }} stage
 * @returns {string}  such as `, round 2`; empty for its first round and for one to come
 */
function roundWords({ rounds, state }) {
  const isUnderWay = state === "done" || state === "current";
  return isUnderWay && rounds.length > 0 ? `, round ${rounds.length + 1}` : "";
}

/**
 * The key of a stage below its list's.
 * @param {string} key
 * @param {"stage" | "step"} what
 * @param {string | undefined} id
 * @param {number} place
 * @returns {string}
 */
function stageKey(key, what, id, place) {
  return id === undefined ? `${key}/${what}-at/${place}` : `${key}/${what}/${id}`;
}

/**
 * A fact that is a moment the record should hold.
 * @param {string} key
 * @param {string} label
 * @param {Moment | undefined} moment
 * @returns {Types.GroupElement | undefined}  not recorded for none
 */
function recordedFact(key, label, moment) {
  return momentFact(key, label, moment) ?? factGroup(key, label, [Text({ key: `${key}/date`, text: "not recorded" })]);
}

/**
 * The Disclosure of a stage.
 * @param {string} key
 * @param {{ readonly state?: string }} stage
 * @param {{ readonly text: string; readonly look: Look; readonly finished: boolean }} shown
 * @param {Model.Scope} scope
 * @param {readonly (Types.BoardElement | undefined)[]} children  undefined ones are left out
 * @returns {Types.DisclosureElement}
 */
function stageDisclosure(key, stage, { finished, look, text }, scope, children) {
  const isAtWork = stage.state === "current" && !finished;
  return Disclosure({
    key,
    tone: look.tone,
    ...(look.planned === true ? { state: "planned" } : {}),
    ...(isAtWork ? { marks: workMarks(scope), open: true } : {}),
    text,
    children: kept(children),
  });
}
//endregion

//region The stages of an implementation
/**
 * The status line of a stage: its state, how many Rows it names, and its times.
 * @param {string} key
 * @param {Look} look
 * @param {Pick<Model.Stage, "state" | "started" | "finished"> & { readonly late?: boolean }} stage
 * @param {number} [rows]
 * @returns {Types.GroupElement | undefined}
 */
function statusLine(key, look, { finished, late = false, started, state }, rows = 0) {
  const end = late
    ? recordedFact(`${key}/finished`, "finished", undefined)
    : momentFact(`${key}/finished`, "finished", finished);
  return lineOf(key, [
    pillOf(`${key}/state`, look),
    rows === 0 ? undefined : Text({ key: `${key}/rows`, text: counted(rows, "Row"), role: "caption" }),
    momentFact(`${key}/started`, "started", started),
    state === "done" ? end : undefined,
  ]);
}

/**
 * What a stage reported at its end.
 * @param {string} key
 * @param {{ readonly state?: string; readonly report?: string }} stage
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}  undefined for a stage that is not done
 */
function reportOf(key, { report, state }, { refs }) {
  return state === "done" ? headed(key, "At its end", [proseGroup(`${key}/text`, report, refs.place)]) : undefined;
}

/**
 * What a stage's Rows are to it, in words.
 * @param {string | undefined} state  the stage's
 * @param {boolean} finished
 * @returns {string}
 */
function touchWords(state, finished) {
  if (finished || state === "done") {
    return "Touched";
  }
  return state === "current" ? "Touches" : "Will touch";
}

/**
 * The Rows a stage names, each as it stands: the state once where it is the same of all.
 * @param {string} key
 * @param {Model.Stage} stage
 * @param {Model.Scope} scope
 * @param {boolean} finished
 * @returns {Types.GroupElement | undefined}
 */
function rowsOf(key, stage, scope, finished) {
  const { board, refs, unit } = scope;
  const rows = [...new Set(stage.rows)].map((id) => {
    const row = unit === undefined ? board.model.rows.find((one) => one.id === id) : undefined;
    return {
      id,
      name: nameOfRow(id, scope),
      state: row && rowState(row, board.standing),
      summary: row?.asBuilt?.summary,
    };
  });
  if (rows.length === 0) {
    return undefined;
  }
  const [first, ...others] = new Set(rows.map(({ state }) => state).filter((state) => state !== undefined));
  const shared = others.length === 0 ? first : undefined;
  const head = `${key}/head`;
  const words = `${touchWords(stage.state, finished)} ${counted(rows.length, "Row")}`;
  return Group({
    key,
    children: kept([
      lineOf(head, [Label({ key: `${head}/label`, text: words }), shared && pillOf(`${head}/state`, AS_BUILT[shared])]),
      ...rows.map(({ id, name, state, summary }) => {
        const at = `${key}/row/${keyPart(id)}`;
        return lineOf(at, [
          state === undefined || state === shared ? undefined : pillOf(`${at}/state`, AS_BUILT[state]),
          proseGroup(`${at}/name`, name, refs.place),
          proseGroup(`${at}/summary`, summary, refs.place),
        ]);
      }),
    ]),
  });
}

/**
 * The stages of an implementation.
 * @param {string} key
 * @param {readonly Model.Stage[]} stages
 * @param {Model.Scope} scope
 * @param {{ readonly finished?: boolean }} options  whether the step has ended
 * @returns {readonly Types.DisclosureElement[]}
 */
export function stageList(key, stages, scope, { finished = false }) {
  return stages.map((stage, index) => {
    const { brief, id, name, ref, state } = stage;
    const { refs } = scope;
    const place = index + 1;
    const at = stageKey(key, "stage", id, place);
    const look = stageLook(stage, finished);
    const text = joined([id, titleWords(name), look.word]);
    return stageDisclosure(at, stage, { text, look, finished }, scope, [
      statusLine(`${at}/line`, look, stage, new Set(stage.rows).size),
      proseGroup(`${at}/brief`, brief, refs.place, "caption"),
      reportOf(`${at}/report`, stage, scope),
      finished && state !== "done" ? undefined : substagesOf(at, stage, place, scope),
      rowsOf(`${at}/rows`, stage, scope, finished),
      headed(`${at}/plan`, "in the plan", referenceOf(`${at}/plan/ref`, ref, refs)),
    ]);
  });
}
//endregion

//region Substages
/** How a substage is drawn, by its glyph; none for one of a stage to come. */
const SUBSTAGE_GLYPHS = Object.freeze({ done: "✓", current: "▶", todo: "…", plain: "" });
/** @typedef {keyof typeof SUBSTAGE_GLYPHS} SubstageState */

/**
 * The substage at work with every one it lies under, from the outermost: the first not done, at its innermost depth.
 * @param {readonly Model.Substage[]} steps
 * @returns {readonly Model.Substage[]}  empty where every one is done
 */
function pathAtWork(steps) {
  const first = steps.find(({ state }) => state !== "done");
  return first === undefined ? [] : [first, ...pathAtWork(first.steps)];
}

/**
 * The substages of a stage below their Label.
 * @param {string} key  the stage's
 * @param {Model.Stage} stage
 * @param {number} place  the stage's
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}
 */
function substagesOf(key, stage, place, scope) {
  const { state: stageState, steps } = stage;
  const path = stageState === "current" ? pathAtWork(steps) : [];
  /** @param {Model.Substage} step @returns {SubstageState} */
  const stateOf = (step) => {
    if (stageState === "done" || step.state === "done") {
      return "done";
    }
    if (stageState !== "current") {
      return "plain";
    }
    return path.includes(step) ? "current" : "todo";
  };
  /** @param {string} at @param {readonly Model.Substage[]} below @param {string} number */
  const listOf = (at, below, number) =>
    below.map((step, index) => elementOf(at, step, `${number}-${index + 1}`, index + 1));
  /**
   * @param {string} above
   * @param {Model.Substage} step
   * @param {string} number
   * @param {number} index
   * @returns {Types.BoardElement}
   */
  const elementOf = (above, step, number, index) => {
    const at = stageKey(above, "step", step.id, index);
    const state = stateOf(step);
    const isAtWork = state === "current";
    const words = [SUBSTAGE_GLYPHS[state], number, nameOfStage(step)].filter((word) => word !== "").join(" ");
    const looks = {
      ...(isAtWork ? { tone: /** @type {const} */ ("accent"), marks: workMarks(scope) } : {}),
      ...(state === "todo" ? { state: /** @type {const} */ ("planned") } : {}),
    };
    if (step.steps.length === 0) {
      return Text({ key: at, ...looks, text: words });
    }
    const states = step.steps.map(stateOf);
    const done = states.filter((one) => one === "done").length;
    const isBegun = done > 0 || states.includes("current");
    const count = isBegun ? `${done} of ${step.steps.length} done` : counted(step.steps.length, "substage");
    const inner = isAtWork ? innerNumber(step, number, path) : number;
    const isUnder = inner !== number;
    return Disclosure({
      key: at,
      ...looks,
      text: `${words} · ${count}${isUnder ? ` · at ${inner}` : ""}`,
      ...(isUnder ? { open: true } : {}),
      children: listOf(at, step.steps, number),
    });
  };
  const words = stageState === "current" ? "Inside the stage" : "Its substages";
  return headed(`${key}/steps`, words, listOf(`${key}/steps`, steps, String(place)));
}

/**
 * The number of the innermost substage at work under one.
 * @param {Model.Substage} step
 * @param {string} number  the substage's own
 * @param {readonly Model.Substage[]} path  the substages at work
 * @returns {string}  its own where none under it is at work
 */
function innerNumber(step, number, path) {
  const index = step.steps.findIndex((below) => path.includes(below));
  const below = step.steps[index];
  return below === undefined ? number : innerNumber(below, `${number}-${index + 1}`, path);
}
//endregion

//region The stages of a plan and of an architecture
/** The name of each stage of a plan or of an architecture. */
const PLAN_STAGE_NAMES = Object.freeze({
  "re-pass": "re-pass",
  write: "write",
  check: "check/accept",
  consequences: "write consequences",
  report: "report",
});
/** @typedef {keyof typeof PLAN_STAGE_NAMES} PlanStageId */

/**
 * What each stage does, of a plan and of an architecture.
 * @type {Readonly<Record<"plan" | "architecture", Readonly<Partial<Record<PlanStageId, string>>>>>}
 */
const BRIEFS = Object.freeze({
  plan: Object.freeze({
    "re-pass": "The parent's design re-validated against the code as it is now",
    write: "The plan drafted in full",
    check: "The plan checked, then accepted or sent back",
    consequences: "What the change does to its surroundings, written down",
    report: "The plan reported and put to you; it ends when the plan is accepted",
  }),
  architecture: Object.freeze({
    write: "The architecture drafted, with its units",
    check: "The architecture checked, then accepted or sent back",
    report: "The architecture and its units put to you; it ends at your sign-off",
    consequences: "What the change does to its surroundings, written down",
  }),
});

/**
 * The stages of a list that a plan or an architecture has.
 * @param {readonly Model.PlanStage[]} stages
 * @param {"plan" | "architecture"} plan  what they are of
 * @returns {readonly Model.PlanStage[]}
 */
export function knownPlanStages(stages, plan) {
  return stages.filter(({ id }) => Object.hasOwn(BRIEFS[plan], id));
}

/**
 * The name of a stage of a plan or of an architecture, with its round.
 * @param {Model.PlanStage} stage
 * @returns {string}  such as check/accept, round 2
 */
export function planStageName(stage) {
  const id = known(PLAN_STAGE_NAMES, stage.id);
  return `${id === undefined ? stage.id : PLAN_STAGE_NAMES[id]}${roundWords(stage)}`;
}

/**
 * The look of what a check came to.
 * @param {string | undefined} result
 * @returns {Look | undefined}  undefined for a result the board does not know and for none
 */
function resultLook(result) {
  switch (result) {
    case "accepted":
      return PLAN_STAGE_STATES.accepted;
    case "sent back":
      return PLAN_STAGE_STATES["sent-back"];
    default:
      return undefined;
  }
}

/**
 * The earlier rounds of a stage, one Group each.
 * @param {string} key  the stage's
 * @param {readonly Model.Round[]} rounds
 * @param {Model.Scope} scope
 * @param {boolean} ofPlan  whether the stage is one of a plan or of an architecture, whose times are said where the
 *   record lacks them
 * @returns {readonly Types.GroupElement[]}
 */
function roundsOf(key, rounds, { refs }, ofPlan) {
  const timeOf = ofPlan ? recordedFact : momentFact;
  return rounds.map(({ finished, reopened, report, result, started }, index) => {
    const at = `${key}/round/${index + 1}`;
    const look = ofPlan ? resultLook(result) : undefined;
    const reason = proseGroup(`${at}/reopened/text`, reopened, refs.place);
    return Group({
      key: at,
      children: kept([
        lineOf(`${at}/head`, [
          Label({ key: `${at}/head/label`, text: `Round ${index + 1}` }),
          look && pillOf(`${at}/head/result`, look),
        ]),
        reason && lineOf(`${at}/reopened`, [Text({ key: `${at}/reopened/label`, text: "Reopened:" }), reason]),
        proseGroup(`${at}/report`, report, refs.place),
        timeOf(`${at}/started`, "started", started),
        timeOf(`${at}/ended`, "ended", finished),
      ]),
    });
  });
}

/**
 * Why a stage runs again.
 * @param {string} key
 * @param {string | undefined} reason
 * @param {Model.Scope} scope
 * @returns {Types.GroupElement | undefined}
 */
function reopenedOf(key, reason, { refs }) {
  return headed(key, "Reopened", [proseGroup(`${key}/text`, reason, refs.place)]);
}

/**
 * The stages of a plan or of an architecture.
 * @param {string} key
 * @param {readonly Model.PlanStage[]} stages
 * @param {Model.Scope} scope
 * @param {{ readonly finished?: boolean; readonly plan: "plan" | "architecture" }} options  whether the step has
 *   ended, and what the stages are of
 * @returns {readonly Types.DisclosureElement[]}  none of a stage the board does not know
 */
export function planStageList(key, stages, scope, { finished = false, plan }) {
  const shown = knownPlanStages(stages, plan);
  return shown.map((stage, index) => {
    const { id, late, reopened, rounds, state } = stage;
    const at = `${key}/stage/${id}`;
    const isPassed = shown.slice(index + 1).some((later) => later.state === "done" || later.state === "current");
    const look = planStageLook(stage, isPassed, finished);
    const before = rounds.length === 0 ? undefined : `after round ${rounds.length}`;
    const result = resultLook(rounds.at(-1)?.result)?.word;
    const earlier = before === undefined || result === undefined ? before : `${before}, ${result}`;
    const line = `${at}/line`;
    const isBegun = state === "done" || state === "current";
    return stageDisclosure(
      at,
      stage,
      { text: joined([String(index + 1), planStageName(stage), look.word, earlier]), look, finished },
      scope,
      [
        lineOf(line, [
          pillOf(`${line}/state`, look),
          isBegun ? recordedFact(`${line}/started`, "started", late ? undefined : stage.started) : undefined,
          state === "done" ? recordedFact(`${line}/ended`, "ended", late ? undefined : stage.finished) : undefined,
        ]),
        Text({ key: `${at}/brief`, text: BRIEFS[plan][/** @type {PlanStageId} */ (id)] ?? "", role: "caption" }),
        reopenedOf(`${at}/reopened`, reopened, scope),
        reportOf(`${at}/report`, stage, scope),
        ...roundsOf(at, rounds, scope, true),
      ],
    );
  });
}
//endregion

//region The stages of a fix and of the Document step
/**
 * The stages of a fix, or of the Document step.
 * @param {string} key
 * @param {readonly Model.FixStage[]} stages
 * @param {Model.Scope} scope
 * @param {{ readonly finished?: boolean }} options  whether the step has ended
 * @returns {readonly Types.DisclosureElement[]}
 */
export function fixStageList(key, stages, scope, { finished = false }) {
  return stages.map((stage, index) => {
    const at = stageKey(key, "stage", stage.id, index + 1);
    const look = stageLook(stage, finished);
    const name = `${nameOfStage(stage)}${roundWords(stage)}`;
    return stageDisclosure(at, stage, { text: joined([name, look.word]), look, finished }, scope, [
      statusLine(`${at}/line`, look, stage),
      reopenedOf(`${at}/reopened`, stage.reopened, scope),
      reportOf(`${at}/report`, stage, scope),
      ...roundsOf(at, stage.rounds, scope, false),
    ]);
  });
}
//endregion
