// One issue's Row in the tree of a repository's runs, with its six Cells, Issue, State, Now, Quality Reviews, Depends
// on and Blocks · enables, each left out where it has nothing to hold, and the Row of an issue the board has no Row
// for; and the Pill of each, which the tree's Legends are read from. A Row takes its keys, its repository and its
// boards from the place it is given, so that one board can hold the Rows of several repositories. Every function here
// is pure.
import { openLink } from "../../elements/actions.js";
import { Chip, CodeLabel, DualStatePill, Group, Label, Pill, Row, Tag, Text } from "../../elements/elements.js";
import { FullPulse, Ring } from "../../elements/marks.js";
import { issueIdentity, issueLabel, pullUrl, selectionKey } from "../links.js";
import { passName, stepName } from "../names.js";
import { captionOf, cellOf, issueChip, kept, lineOf, momentText, proseGroup, titleWords } from "../parts.js";
import { counted, joined } from "../words.js";
import {
  BLOCKED,
  BUILDS,
  HOLDS,
  IMPACTS,
  IN_PLACE,
  LOCALITIES,
  ROW_STATES,
  VERDICTS,
  buildOf,
  closedWord,
  holdOf,
  impactOf,
  inPlaceOf,
  landedInto,
  localityOf,
  reviewWords,
  reviewsShown,
  rowStatus,
  shownState,
  systemTone,
  verdictOf,
} from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Node } from "./forest.js" */
/** @import { Look, RowState } from "./states.js" */
/** @import * as Model from "./types.js" */
/** @import { WorkBoard } from "./types.js" */

/** The states a Row is drawn dashed in: nothing of it has started. */
export const NOT_STARTED = Object.freeze(/** @type {const} */ (["next", "not-started", "no-board"]));

/**
 * Whether a state is one of an issue not started.
 * @param {string | undefined} state
 * @returns {boolean}
 */
export function isNotStarted(state) {
  return NOT_STARTED.some((one) => one === state);
}

/**
 * An issue of the board's own repository, as a line names it.
 * @param {{ readonly issue: number; readonly title?: string }} args  its Row, or an entry of a list that names it,
 *   which gives issue and title
 * @returns {import("../parts.js").Issue}
 */
export function asIssue({ issue, title }) {
  return { number: issue, title };
}

/**
 * What names the issues of one repository in a display of several, each with its repository.
 * @param {string} repo
 * @returns {(row: { readonly issue: number; readonly title?: string }) => import("../parts.js").Issue}  given a Row,
 *   or an entry of a list that names an issue
 */
export function issueIn(repo) {
  return ({ issue, title }) => ({ number: issue, repo, title });
}

/**
 * A Row's issue in words: its label and its title.
 * @param {Model.Row} args  the Row, which gives issue and title
 * @returns {string}  such as #47 Raise the floor; the label alone for an issue with no title
 */
export function issueWords({ issue, title }) {
  return [`#${issue}`, titleWords(title)].filter((part) => part !== undefined).join(" ");
}

//region State Pills
/**
 * A Pill in the look of a state.
 * @param {string} key
 * @param {Look} look
 * @param {string} [text]  its words, where they are more than the state's
 * @param {readonly Types.Mark[]} [marks]
 * @returns {Types.PillElement}
 */
export function pillOf(key, look, text = look.word, marks = []) {
  return Pill({
    key,
    tone: look.tone,
    ...(look.planned === true ? { state: "planned" } : {}),
    ...(marks.length > 0 ? { marks } : {}),
    text,
    glyph: look.glyph,
  });
}

/**
 * What a Row's state Pill shows: its state, or landed-into for a unit merged into its tracking issue's branch; its look
 * and its words; and its mark, active for one being worked on, held for one that waits on a person and next for the one
 * up next.
 * @typedef {{
 *   readonly state: RowState | "landed-into";
 *   readonly look: Look;
 *   readonly words: string;
 *   readonly mark?: "active" | "held" | "next";
 * }} RowPill
 */

/**
 * What the state Pill of a Row shows.
 * @param {Model.Row} row
 * @param {readonly Model.Row[]} rows  the board's Rows
 * @returns {RowPill | undefined}  undefined for a tracking issue, whose progress stands in its place, save one that
 *   waits on a person or was cancelled
 */
export function rowPill(row, rows) {
  const status = rowStatus(row);
  const stopped = status === "halted" || status === "escalated";
  if (row.chain !== undefined && !stopped && status !== "abandoned") {
    return undefined;
  }
  const held = stopped && (row.board !== undefined || row.parent !== undefined) ? "held" : undefined;
  const own = row.active ? "active" : status === "next" ? "next" : undefined;
  const mark = (row.chain === undefined ? own : undefined) ?? held;
  const into = landedInto(row, rows);
  const state = into === undefined ? shownState(row) : "landed-into";
  const look = ROW_STATES[state === "landed-into" ? "landed" : state];
  return Object.freeze({ state, look, words: into ?? look.word, ...(mark === undefined ? {} : { mark }) });
}

/**
 * The mark of a state Pill.
 * @param {RowPill["mark"]} mark
 * @returns {readonly Types.Mark[]}
 */
export function marksOf(mark) {
  if (mark === undefined) {
    return [];
  }
  return [mark === "active" ? FullPulse({ tone: "accent" }) : Ring({ tone: "accent" })];
}

/**
 * What the tracker says of an issue the board has no Row for: the state its Pill shows, or a word.
 * @param {Node} args  the issue's node in the tree, which gives state, stateReason and kids
 * @returns {{ readonly state: RowState } | { readonly word: string } | undefined}  undefined where nothing is recorded
 */
export function bareState({ state, stateReason, kids }) {
  if (state === "CLOSED" && (stateReason === "NOT_PLANNED" || stateReason === "DUPLICATE")) {
    return { state: stateReason === "NOT_PLANNED" ? "not-planned" : "duplicate" };
  }
  if (state === "OPEN" && kids.length === 0) {
    return { state: "not-started" };
  }
  const word = closedWord(state, stateReason) ?? state?.toLowerCase();
  return word === undefined ? undefined : { word };
}

/**
 * The state of an issue the board has no Row for, as an element.
 * @param {string} key  the key its Pill's and its word's stand below
 * @param {Node} node
 * @returns {Types.BoardElement | undefined}
 */
export function bareStateElement(key, node) {
  const shown = bareState(node);
  if (shown === undefined) {
    return undefined;
  }
  return "word" in shown ? captionOf(`${key}/word`, shown.word) : pillOf(`${key}/pill`, ROW_STATES[shown.state]);
}
//endregion

//region The Cell Issue
/**
 * The Label of a Row's system.
 * @param {string} key
 * @param {Model.Row} row
 * @param {WorkBoard} model
 * @returns {Types.LabelElement}
 */
export function systemLabel(key, row, model) {
  return Label({ key, tone: systemTone(systemOf(model, row.system)), text: row.systemName ?? "no system recorded" });
}

/**
 * A system by its slug.
 * @param {WorkBoard} model
 * @param {string | undefined} slug
 * @returns {Model.System | undefined}
 */
export function systemOf(model, slug) {
  return slug === undefined ? undefined : model.systems.find((system) => system.slug === slug);
}

/**
 * Words before an issue's Chip, as one line.
 * @param {string} key
 * @param {string} words
 * @param {number | undefined} number  an issue of the place's repository
 * @param {Place} place
 * @returns {Types.GroupElement | undefined}  undefined for no issue
 */
export function referenceLine(key, words, number, place) {
  return number === undefined
    ? undefined
    : lineOf(key, [Text({ key: `${key}/words`, text: words }), issueChip(`${key}/number`, number, undefined, place)]);
}
//endregion

//region The Cell State
/**
 * What a unit or a blocker is called where it has an issue, its Chip, else its slug or its number among the units.
 * @param {string} key
 * @param {{ readonly issue?: number; readonly repo?: string; readonly slug?: string; readonly unit?: number }}
 *   args  the unit or the blocker, which gives issue, repo, slug and unit
 * @param {Place} place
 * @returns {Types.BoardElement}
 */
function nameOf(key, { issue, repo, slug, unit }, place) {
  return issue === undefined
    ? Text({ key, text: slug ?? `unit ${unit}` })
    : issueChip(key, issue, repo, place);
}

/**
 * What holds up the unit up next, each by its name.
 * @param {string} key  the key each one's identity follows
 * @param {readonly Model.Blocker[]} blockers
 * @param {Place} place
 * @returns {readonly Types.BoardElement[]}
 */
function blockersOf(key, blockers, place) {
  return blockers.map((blocker) => {
    const { issue, repo, unit } = blocker;
    const identity = issue === undefined ? `unit-${unit}` : issueIdentity(issue, repo, place.repo);
    return nameOf(`${key}/${identity}`, blocker, place);
  });
}

/**
 * What the run of a unit at work does, in words.
 * @param {Model.Unit} args  the unit, which gives step and route
 * @returns {string}
 */
function unitWords({ step, route }) {
  switch (step) {
    case undefined:
      return "in progress";
    case "halted":
      return "waiting on you";
    case "escalated":
      return "escalated";
    case "cancelled":
      return "run cancelled";
    default:
      return `in progress (${stepName(step, route)})`;
  }
}

/**
 * A tracking issue's progress: its units landed of all, those at work, the one up next, and those out of the count.
 * @param {string} key
 * @param {Model.Chain} chain
 * @param {Place} place
 * @returns {Types.GroupElement}
 */
function progressOf(key, chain, place) {
  const { total, landed, done, planned, closed, current, next } = chain;
  const units = total === 0 ? "no units yet" : counted(total, "unit");
  const words = done
    ? `${closed ? "closed" : "landed"} · ${landed} of ${total}`
    : planned
      ? `planned · ${units}`
      : `${landed} of ${total} landed`;
  const underWay = !done && !planned;
  const atWork = (underWay ? current : []).map((unit) => {
    const { issue, repo, slug } = unit;
    const identity = issue === undefined ? `slug-${slug}` : issueIdentity(issue, repo, place.repo);
    const line = `${key}/current/${identity}`;
    return lineOf(line, [nameOf(`${line}/name`, unit, place), Text({ key: `${line}/words`, text: unitWords(unit) })]);
  });
  const line = `${key}/next`;
  const upNext =
    underWay && next !== undefined
      ? lineOf(line, [
          nameOf(`${line}/name`, next, place),
          Text({ key: `${line}/words`, text: "up next" }),
          next.blockedBy.length === 0 ? undefined : Text({ key: `${line}/blocked`, text: "blocked by" }),
          ...blockersOf(`${line}/blocked`, next.blockedBy, place),
        ])
      : undefined;
  /** @type {readonly (readonly [number, string])[]} */
  const out = [
    [chain.dropped, "dropped"],
    [chain.deferred, "deferred"],
    [chain.left, "left for later"],
  ];
  const note = joined(out.map(([count, what]) => (count > 0 ? `${count} ${what}` : undefined)));
  return Group({
    key,
    children: kept([
      Text({ key: `${key}/total`, text: words }),
      ...atWork,
      upNext,
      captionOf(`${key}/note`, note === "" ? undefined : note),
    ]),
  });
}

/**
 * What the Cell State holds.
 * @param {string} key
 * @param {Model.Row} row
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {readonly (Types.BoardElement | undefined)[]}
 */
function stateCell(key, row, model, place) {
  const { chain, blockedBy, reconciliation, step, branch } = row;
  const pill = rowPill(row, model.rows);
  const impact = impactOf(row);
  const { landed = 0, total = 0 } = reconciliation ?? {};
  const pull = row.tracker?.pr;
  // The fix step is named by the route of the last review that asked for changes.
  const route = row.qa.findLast(({ verdict }) => verdict === "changes-requested")?.route;
  return [
    pill && pillOf(`${key}/pill`, pill.look, pill.words, marksOf(pill.mark)),
    chain && progressOf(`${key}/chain`, chain, place),
    rowStatus(row) === "next"
      ? lineOf(`${key}/next`, [
          Tag({ key: `${key}/next/tag`, text: "UP NEXT" }),
          blockedBy.length === 0 ? undefined : pillOf(`${key}/next/blocked`, BLOCKED),
          ...blockersOf(`${key}/next/blocked`, blockedBy, place),
        ])
      : undefined,
    impact &&
      pillOf(
        `${key}/impact`,
        IMPACTS[impact],
        joined([IMPACTS[impact].word, impact === "partial" && total > 0 ? `${landed} of ${total}` : undefined]),
      ),
    pull?.number === undefined
      ? undefined
      : lineOf(`${key}/pull-request`, [
          Chip({
            key: `${key}/pull-request/number`,
            action: openLink({ href: pullUrl(place.repo, pull.number) }),
            text: `PR #${pull.number}`,
          }),
          Text({ key: `${key}/pull-request/words`, text: pull.state === "MERGED" ? "merged" : "open" }),
        ]),
    captionOf(`${key}/step`, step === undefined ? undefined : `step ${stepName(step, route)}`),
    branch === undefined
      ? undefined
      : lineOf(`${key}/branch`, [
          Text({ key: `${key}/branch/words`, text: "branch" }),
          CodeLabel({ key: `${key}/branch/name`, text: branch }),
        ]),
  ];
}
//endregion

//region The other Cells
/**
 * What the Cell Now holds: what the run says of itself, and its landing.
 * @param {string} key
 * @param {Model.Row} args  the Row, which gives detail and landed
 * @param {Place} place
 * @returns {readonly (Types.BoardElement | undefined)[]}
 */
function nowCell(key, { detail, landed }, place) {
  const line = `${key}/landed`;
  return [
    proseGroup(`${key}/detail`, detail, place),
    lineOf(line, [
      captionOf(`${line}/pull-request`, landed?.pr === undefined ? undefined : `PR #${landed.pr}`),
      captionOf(`${line}/version`, landed?.version),
      landed?.date && momentText(`${line}/date`, landed.date, "caption"),
    ]),
  ];
}

/**
 * What the Cell Quality Reviews holds: each review shown, with its verdict and its findings.
 * @param {string} key
 * @param {Model.Row} row
 * @returns {readonly (Types.BoardElement | undefined)[]}
 */
function reviewsCell(key, row) {
  const { qaMax = 0 } = row;
  const reviews = reviewsShown(row);
  const lines = reviews.map((review) => {
    const line = `${key}/${review.pass}`;
    const look = VERDICTS[verdictOf(row, review)];
    const inPlace = inPlaceOf(review);
    return lineOf(line, [
      pillOf(`${line}/verdict`, look, `${passName(review.pass)} · ${look.word}`),
      inPlace && Tag({ key: `${line}/in-place`, text: IN_PLACE[inPlace].words }),
      captionOf(`${line}/findings`, reviewWords(review)),
    ]);
  });
  return [...lines, captionOf(`${key}/most`, lines.length > 0 && qaMax > 0 ? `of at most ${qaMax}` : undefined)];
}

/**
 * The words of a dependency's locality.
 * @param {NonNullable<ReturnType<typeof localityOf>>} args  the locality, which gives key and name
 * @returns {string}
 */
function localityWord({ key, name }) {
  return joined([LOCALITIES[key].word, name]);
}

/**
 * The state of a dependency: its build state, its locality, or both.
 * @param {string} key
 * @param {Model.Dependency} dependency
 * @param {string} repo  the board's own repository
 * @returns {Types.BoardElement | undefined}  undefined where neither is known
 */
function dependencyState(key, dependency, repo) {
  const build = buildOf(dependency);
  const locality = localityOf(dependency, repo);
  if (locality === undefined) {
    return build && pillOf(key, BUILDS[build]);
  }
  const { glyph, tone } = LOCALITIES[locality.key];
  const word = localityWord(locality);
  if (build === undefined) {
    return Tag({ key, tone, text: `${glyph} ${word}` });
  }
  const first = BUILDS[build];
  return DualStatePill({
    key,
    first: { text: first.word, glyph: first.glyph, tone: first.tone },
    second: { text: word, glyph, tone },
  });
}

/**
 * What the Cell Depends on holds: each issue the Row waits on, with its state and why it is so.
 * @param {string} key
 * @param {Model.Row} args  the Row, which gives waitsOn
 * @param {Place} place
 * @returns {readonly (Types.BoardElement | undefined)[]}
 */
function waitsOnCell(key, { waitsOn }, place) {
  return waitsOn.map((dependency) => {
    const { issue, repo, state, stateReason, via, why } = dependency;
    const line = `${key}/${issueIdentity(issue, repo, place.repo)}`;
    const closed = closedWord(state, stateReason);
    // The word closed beside a clear dependency says nothing its state does not.
    const said = closed === "closed" && buildOf(dependency) === "clear" ? undefined : closed;
    return lineOf(line, [
      issueChip(`${line}/number`, issue, repo, place),
      dependencyState(`${line}/state`, dependency, place.repo),
      captionOf(`${line}/why`, why ?? (via === undefined ? undefined : `a duplicate: the state of ${via}`)),
      captionOf(`${line}/closed`, said),
    ]);
  });
}

/**
 * What the Cell Blocks · enables holds: each issue the Row holds up or lets go ahead.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Place} place
 * @returns {readonly (Types.BoardElement | undefined)[]}
 */
function blocksCell(key, row, place) {
  return row.blocks.map((blocked) => {
    const { issue, repo, state, stateReason } = blocked;
    const line = `${key}/${issueIdentity(issue, repo, place.repo)}`;
    return lineOf(line, [
      issueChip(`${line}/number`, issue, repo, place),
      pillOf(`${line}/hold`, HOLDS[holdOf(blocked, row)]),
      captionOf(`${line}/closed`, closedWord(state, stateReason)),
    ]);
  });
}
//endregion

//region Rows
/**
 * The Row of an issue of the board.
 * @param {Node & { readonly row: Model.Row }} node  the issue in the tree
 * @param {WorkBoard} model
 * @param {Place} place  where the Row stands: what its keys begin with, its repository and its boards
 * @returns {Types.RowElement}
 */
export function issueRow(node, model, place) {
  const { row, identity, title } = node;
  const key = `${place.prefix}${identity}`;
  const action = place.boardOf(row.issue);
  const issueKey = `${key}/issue`;
  return Row({
    key,
    tone: systemTone(systemOf(model, row.system)),
    ...(isNotStarted(rowStatus(row)) ? { state: "planned" } : {}),
    subject: selectionKey(place.repo, row.issue),
    ...(action === undefined ? {} : { action }),
    text: titleWords(title) ?? issueLabel(row.issue, undefined, place.repo),
    children: kept([
      cellOf(issueKey, "Issue", [
        lineOf(`${issueKey}/line`, [
          issueChip(`${issueKey}/number`, row.issue, undefined, place, { lone: false }),
          systemLabel(`${issueKey}/system`, row, model),
          row.systemArchived ? Tag({ key: `${issueKey}/archived`, text: "⊟ archived" }) : undefined,
        ]),
        referenceLine(`${issueKey}/parent`, "part of", node.up === undefined ? row.parent : undefined, place),
        referenceLine(`${issueKey}/fix`, "fix to", row.fixOf, place),
      ]),
      cellOf(`${key}/state`, "State", stateCell(`${key}/state`, row, model, place)),
      cellOf(`${key}/now`, "Now", nowCell(`${key}/now`, row, place)),
      cellOf(`${key}/reviews`, "Quality Reviews", reviewsCell(`${key}/reviews`, row)),
      cellOf(`${key}/waits-on`, "Depends on", waitsOnCell(`${key}/waits-on`, row, place)),
      cellOf(`${key}/blocks`, "Blocks · enables", blocksCell(`${key}/blocks`, row, place)),
    ]),
  });
}

/**
 * The Row of an issue of the tree that the board has no Row for: its number and what the tracker says of its state.
 * @param {Node} node
 * @param {Place} place
 * @returns {Types.RowElement}
 */
export function bareRow(node, place) {
  const { identity, number, repo, title } = node;
  const key = `${place.prefix}${identity}`;
  const shown = bareState(node);
  const planned = shown !== undefined && "state" in shown && isNotStarted(shown.state);
  return Row({
    key,
    ...(planned ? { state: "planned" } : {}),
    subject: selectionKey(repo ?? place.repo, number),
    text: titleWords(title) ?? issueLabel(number, repo, place.repo),
    children: kept([
      cellOf(`${key}/issue`, "Issue", [issueChip(`${key}/issue/number`, number, repo, place, { lone: false })]),
      cellOf(`${key}/state`, "State", [bareStateElement(`${key}/state`, node)]),
    ]),
  });
}
//endregion
