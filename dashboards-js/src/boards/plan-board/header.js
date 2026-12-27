// The header of an issue's board: its issue, its title and what it is for, the chain of a tracking issue, the facts of
// the issue, its branch and its versions, and the WIP Panel. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { Chip, CodeLabel, Label, Pill, Text } from "../../elements/elements.js";
import { commitUrl, issueLabel, pullUrl } from "../links.js";
import { known, pillOf } from "../looks.js";
import { factGroup, headed, issueChip, kept, lineOf, momentText, proseGroup, titleLine } from "../parts.js";
import { progressOf } from "../progress.js";
import { systemTone } from "../systems.js";
import { chainOf, chainSteps } from "./chain.js";
import { isCommit, systemAction } from "./references.js";
import { STATUSES } from "./states.js";
import { wipPanel } from "./wip.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

const FACTS = "header/facts";

/**
 * The status of an issue.
 * @param {string} key
 * @param {string | undefined} status
 * @returns {Types.PillElement | undefined}  its own words for one the board does not know; undefined for none
 */
function statusPill(key, status) {
  const name = known(STATUSES, status);
  if (name !== undefined) {
    return pillOf(key, STATUSES[name]);
  }
  return status === undefined ? undefined : Pill({ key, text: status });
}

/**
 * A system the issue touches, which opens its board or its page.
 * @param {string} key
 * @param {Model.PlanSystem} system
 * @param {Model.PlanBoard} model
 * @returns {Types.LabelElement}
 */
function systemLabel(key, system, model) {
  const { name, slug, status } = system;
  const action = systemAction(system, model);
  const planned = status === "planned" ? " · planned" : "";
  return Label({
    key,
    tone: systemTone(system),
    ...(action === undefined ? {} : { action }),
    text: `${name ?? slug}${status === "archived" ? " · ⊟ archived" : planned}`,
  });
}

/**
 * The issue this one is part of, or a fix to.
 * @param {string} key
 * @param {string} label
 * @param {Model.Related | undefined} related
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function relatedFact(key, label, related, { place }) {
  return related && factGroup(key, label, [issueChip(`${key}/chip`, related.issue, related.repo, place)]);
}

/**
 * A commit: its branch or tag, its hash, which opens it, and its day.
 * @param {string} key
 * @param {Model.Commit} commit
 * @param {Model.PlanBoard} model
 * @returns {readonly Types.BoardElement[]}  none for a commit with none of the three
 */
function commitParts(key, { date, ref, sha }, { repo }) {
  const action = sha !== undefined && isCommit(sha) ? { action: openLink({ href: commitUrl(repo, sha) }) } : {};
  return kept([
    ref === undefined ? undefined : Text({ key: `${key}/text`, text: ref }),
    sha === undefined ? undefined : CodeLabel({ key: `${key}/code`, ...action, text: sha }),
    date && momentText(`${key}/date`, date),
  ]);
}

/**
 * What the issue was planned against.
 * @param {Model.PlanBoard} model
 * @returns {Types.GroupElement | undefined}
 */
function baselineFact(model) {
  const key = `${FACTS}/baseline`;
  const parts = commitParts(key, model.baseline ?? {}, model);
  return factGroup(key, "baseline", parts.length === 0 ? [Text({ key: `${key}/text`, text: "—" })] : parts);
}

/**
 * What the issue's work landed as.
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function builtFact({ model, standing }) {
  const key = `${FACTS}/as-built`;
  const { asBuilt } = model;
  if (asBuilt === undefined) {
    const text = standing.closed ? "— · closed, no merge of its own" : "— · not landed";
    return factGroup(key, "as built", [Text({ key: `${key}/text`, state: "planned", text })]);
  }
  const { into, pr, ref, ...commit } = asBuilt;
  const name = into ?? ref;
  const parts = kept([
    ...commitParts(key, { ...commit, ...(name === undefined ? {} : { ref: name }) }, model),
    pr === undefined
      ? undefined
      : Chip({ key: `${key}/chip`, action: openLink({ href: pullUrl(model.repo, pr) }), text: `PR #${pr}` }),
  ]);
  return factGroup(key, "as built", parts.length === 0 ? [Text({ key: `${key}/text`, text: "—" })] : parts);
}

/**
 * The facts of the issue, in one wrapping line.
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function factsLine(board) {
  const { model, standing } = board;
  const { asBuilt, fixOf, parent, systems } = model;
  const { branch } = standing;
  const version = asBuilt?.version;
  return lineOf(FACTS, [
    // The chain of a tracking issue says its status.
    standing.tracking
      ? undefined
      : factGroup(`${FACTS}/status`, "status", [statusPill(`${FACTS}/status/pill`, model.status)]),
    factGroup(
      `${FACTS}/systems`,
      systems.length > 1 ? "systems" : "system",
      systems.map((system) => systemLabel(`${FACTS}/systems/system/${system.slug}`, system, model)),
    ),
    relatedFact(`${FACTS}/parent`, "part of", parent, board),
    relatedFact(`${FACTS}/fix`, "fix to", fixOf, board),
    factGroup(`${FACTS}/branch`, "branch", [
      branch === undefined ? undefined : CodeLabel({ key: `${FACTS}/branch/name`, text: branch }),
    ]),
    baselineFact(model),
    builtFact(board),
    factGroup(`${FACTS}/version`, "ships as", [
      version === undefined ? undefined : Text({ key: `${FACTS}/version/text`, text: version }),
    ]),
  ]);
}

/**
 * The chain of a tracking issue: how far its units are, and a step per unit.
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for an issue that is no tracking issue
 */
function chainGroup(board) {
  const { place, standing } = board;
  /** @param {Model.Row} row */
  const nameIn = ({ id, unit }) => {
    const { issue, repo } = unit?.named ?? {};
    return issue === undefined ? String(unit?.n ?? unit?.slug ?? id) : issueLabel(issue, repo, place.repo);
  };
  return standing.tracking
    ? headed("header/chain", "tracking issue · chain", [
        progressOf("header/chain/progress", board.chain ?? chainOf(board), place),
        chainSteps("header/chain/bar", board, nameIn),
      ])
    : undefined;
}

/**
 * The header of an issue's board.
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}
 */
export function headerOf(board) {
  const { model, place } = board;
  return kept([
    titleLine("header/title", { number: model.issue, title: model.title }, place, { role: "title" }),
    proseGroup("header/issue", model.issueTitle, place),
    proseGroup("header/function", model.function, place),
    chainGroup(board),
    factsLine(board),
    wipPanel(board),
  ]);
}
