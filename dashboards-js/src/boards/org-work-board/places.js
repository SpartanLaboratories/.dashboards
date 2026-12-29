// The repositories of an org work board: their order, their shown names, what opens the board of an issue in any of
// them, and what each repository with work-board data of its own is drawn from, its place, its flow and its flow's
// figure. Every function here is pure.
import { formatDay } from "../calendar.js";
import { SMALL_FRAME, flowModel } from "../flow.js";
import { boardLink, selectionKey } from "../links.js";
import { ISSUE_FLOW, flowItems } from "../runs/items.js";

/** @import { Action } from "../../elements/types.js" */
/** @import { Flow, FlowSetting } from "../flow.js" */
/** @import { Place } from "../parts.js" */
/** @import { Inspected } from "../runs/inspector.js" */
/** @import { OrgWorkBoard, Repository } from "./types.js" */

/**
 * The repositories of a board, in its order: the organization's own, then each sub-organization's.
 * @param {OrgWorkBoard} model
 * @returns {readonly Repository[]}  frozen
 */
export function repositoriesOf(model) {
  return Object.freeze([
    ...model.repositories,
    ...model.organizations.flatMap((organization) => organization.repositories),
  ]);
}

/**
 * A repository's name as the board writes it outside its own Panel.
 * @param {Repository} args  the repository, which gives owner, name and repo
 * @param {string} organization  the board's
 * @returns {string}  its name alone, or <owner>/<name> where its owner is not the board's organization
 */
export function shownName({ owner, name, repo }, organization) {
  return owner === organization ? name : repo;
}

/**
 * The place of a display of every repository: each issue is written with its repository, and opens its issue board
 * where the data lists one. A board GitHub holds stands before one it does not hold yet.
 * @param {OrgWorkBoard} model
 * @returns {Place}  frozen
 */
export function placeOf(model) {
  /** @type {Map<string, Action>} */
  const table = new Map();
  for (const { repo, boards, unlinked } of repositoriesOf(model)) {
    // GitHub does not hold these, so a page of one that no key leads to has no address either.
    const local = unlinked.map(({ issue, path }) => /** @type {const} */ ([issue, path === undefined ? {} : { path }]));
    for (const [issue, page] of [...local, ...boards]) {
      const action = boardLink(repo, page);
      if (action !== undefined) {
        table.set(selectionKey(repo, issue), action);
      }
    }
  }
  return Object.freeze({
    prefix: "",
    repo: "",
    /** @type {Place["boardOf"]} */
    boardOf: (number, repo) => (repo === undefined ? undefined : table.get(selectionKey(repo, number))),
  });
}

/**
 * What the figure of a repository's flow is drawn with.
 * @param {Repository} args  the repository, which gives name and repo
 * @param {FlowSetting["span"]} span  the dates every figure shares; undefined where none has a day
 * @returns {FlowSetting}
 */
function settingOf({ name, repo }, span) {
  return Object.freeze({
    key: `repository/${repo}/flow`,
    about: `about/${repo}`,
    dayKey: (day) => `day:${repo}:${formatDay(day)}`,
    frame: SMALL_FRAME,
    ...(span === undefined ? {} : { span }),
    lede: ({ days }) => {
      const { filedTotal, landedTotal } = days.at(-1) ?? { filedTotal: 0, landedTotal: 0 };
      const totals = `opened ${filedTotal}, landed ${landedTotal}, open ${filedTotal - landedTotal}`;
      return `Issues on this repository's work board, filed and landed: ${totals}; every Panel shares the dates.`;
    },
    none: "No issue on this repository's work board has a recorded filing date: there is nothing to draw yet.",
    kicker: `${name} · issues on its work board · one day`,
    ...ISSUE_FLOW,
  });
}

/**
 * The dates that several flows share: from the first day of any to the last day of any.
 * @param {readonly Flow[]} flows
 * @returns {FlowSetting["span"]}  undefined where none has a day
 */
function spanOf(flows) {
  const drawn = flows.filter(({ days }) => days.length > 0);
  if (drawn.length === 0) {
    return undefined;
  }
  return Object.freeze({
    first: drawn.reduce((least, { days }) => Math.min(least, days[0]?.day ?? least), Infinity),
    last: drawn.reduce((most, { end }) => Math.max(most, end), -Infinity),
  });
}

/**
 * What each repository with work-board data of its own is drawn from.
 * @param {OrgWorkBoard} model
 * @param {Place} place  the place of a display of every repository
 * @returns {ReadonlyMap<string, Inspected>}  by <owner>/<name>, in the board's order
 */
export function boardsOf(model, place) {
  const read = repositoriesOf(model).flatMap((repository) => {
    const { board } = repository;
    // Every figure runs to the day this board was made, not to the repository's own dates, which say when its data was
    // read. One with a later day recorded runs to that day.
    return board === undefined
      ? []
      : [{ repository, ...board, flow: flowModel(flowItems(board.model.rows), model.generated?.day) }];
  });
  const span = spanOf(read.map(({ flow }) => flow));
  return new Map(
    read.map(({ repository, model: own, forest, flow }) => {
      const { repo } = repository;
      const inspected = Object.freeze({
        model: own,
        forest,
        place: Object.freeze({
          prefix: `repository/${repo}/runs/`,
          repo,
          /** @type {Place["boardOf"]} */
          boardOf: (number, other) => place.boardOf(number, other ?? repo),
        }),
        flow,
        setting: settingOf(repository, span),
      });
      return [repo, inspected];
    }),
  );
}
