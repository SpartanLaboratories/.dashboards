// The inspector of a board of runs, of one repository or of several: one entry for each issue and each day the board
// lets a reader select, with everything the board says of it, whichever display it was chosen in. What it says of a run
// with a record and of a day is drawn by ../run-entries.js, which every board uses; what it says of an issue stands
// here. Every function here is pure.
import { Group, Label, Text } from "../../elements/elements.js";
import { dayOfSecond, shortDayWords } from "../calendar.js";
import { landedAt } from "../clock.js";
import { issueIdentity, issueLabel, selectionKey } from "../links.js";
import { pillOf } from "../looks.js";
import { captionOf, issueChip, kept, lineOf, titleLine, titleWords } from "../parts.js";
import { dayEntry, landedLine, runParts } from "../run-entries.js";
import { systemOf, systemTone } from "../systems.js";
import { reach } from "../waits.js";
import { depthFirst, parentsOf, roadmapParents } from "./forest.js";
import { overAt, runItem } from "./items.js";
import { bareStateElement, systemLabel } from "./row.js";
import { ROW_STATES, landedInto, shownState } from "./states.js";
import { rankedWaits, stateWord, waitingWords } from "./waits.js";

/** @import { BoardElement, InspectorEntry } from "../../elements/types.js" */
/** @import { Flow, FlowSetting } from "../flow.js" */
/** @import { Issue, Place } from "../parts.js" */
/** @import { WaitsGraph } from "../waits.js" */
/** @import { Forest, Node } from "./forest.js" */
/** @import * as Model from "./types.js" */
/** @import { Waiter } from "./waits.js" */

/**
 * What the inspector is given of one repository's board: its model, its issue tree, the repository's own place, its
 * flow and what the flow's figure is drawn with.
 * @typedef {Readonly<{
 *   model: Model.WorkBoard,
 *   forest: Forest,
 *   place: Place,
 *   flow: Flow,
 *   setting: FlowSetting,
 * }>} Inspected
 */
/**
 * An issue an entry is of: what a line names it by, with its repository always; its key; and where there is each, the
 * board of its repository, its Row, its place in a tree, what else names it says of its state, and its system's slug.
 * @typedef {Issue & {
 *   readonly repo: string;
 *   readonly board?: Inspected | undefined;
 *   readonly subject: string;
 *   readonly identity: string;
 *   readonly row?: Model.Row | undefined;
 *   readonly node?: Node | undefined;
 *   readonly said?: { readonly state?: string; readonly stateReason?: string };
 *   readonly system?: string | undefined;
 * }} Subject
 */

//region A run
/**
 * What the board records of an issue's run.
 * @param {string} key  the entry's
 * @param {Model.Row} row
 * @returns {readonly (BoardElement | undefined)[]}
 */
function runOf(key, row) {
  const item = runItem(row);
  if (item.run !== undefined) {
    return runParts(key, item);
  }
  const at = row.chain === undefined ? landedAt({ landed: overAt(row) }) : undefined;
  const words = "No step times recorded on its board; it landed";
  return [
    landedLine(`${key}/landed`, item),
    at === undefined
      ? undefined
      : Text({ key: `${key}/no-times`, text: `${words} ${shortDayWords(dayOfSecond(at))}.` }),
  ];
}
//endregion

//region An issue
/**
 * An issue's state, its system and the issue it is part of.
 * @param {string} key
 * @param {Subject} args  the issue, which gives board, row, node, said and system
 * @param {{ readonly number: number; readonly repo: string } | undefined} parent
 * @param {Place} place
 * @returns {BoardElement | undefined}
 */
function stateLine(key, { board, row, node, said, system: slug }, parent, place) {
  const system = board === undefined ? undefined : systemOf(board.model, slug);
  /** @type {(BoardElement | undefined)[]} */
  let state;
  if (row !== undefined && board !== undefined) {
    const look = ROW_STATES[shownState(row)];
    state = [
      pillOf(`${key}/pill`, look, landedInto(row, board.model.rows) ?? look.word),
      systemLabel(`${key}/system`, row, board.model),
    ];
  } else if (node !== undefined) {
    state = [bareStateElement(key, node)];
  } else {
    state = [captionOf(`${key}/word`, stateWord(said ?? {}, undefined))];
  }
  return lineOf(key, [
    ...state,
    row === undefined && system !== undefined
      ? Label({ key: `${key}/system`, tone: systemTone(system), text: system.name ?? system.slug })
      : undefined,
    ...(parent === undefined
      ? []
      : [
          Text({ key: `${key}/part-of`, text: "part of" }),
          issueChip(`${key}/parent`, parent.number, parent.repo, place),
        ]),
  ]);
}

/**
 * What waits on an issue, and what it waits on.
 * @param {string} key  the entry's
 * @param {Subject} args  the issue, which gives subject, repo and row
 * @param {WaitsGraph<Waiter>} graph
 * @param {(subject: string) => string | undefined} titleOf  an issue's title by its selection key
 * @param {ReadonlyMap<string, Model.Row>} rows  every board's Rows by their selection keys
 * @param {Place} place
 * @returns {readonly (BoardElement | undefined)[]}
 */
function waitsOf(key, { subject, repo: own, row }, graph, titleOf, rows, place) {
  const waitsOn = (row?.waitsOn ?? [])
    .map((dependency) => ({ ...dependency, repo: dependency.repo ?? own }))
    // A wait of an issue on itself is left out.
    .filter(({ issue, repo }) => selectionKey(repo, issue) !== subject);
  const waited = graph.up.has(subject);
  if (!waited && waitsOn.length === 0) {
    return [];
  }
  const line = `${key}/waits-on`;
  const words = waited
    ? waitingWords(reach(graph, subject), ", directly or through others; ")
    : "nothing on this board";
  const issues = waitsOn.map((dependency) => {
    const { issue, repo } = dependency;
    const at = `${line}/${issueIdentity(issue, repo, place.repo)}`;
    const named = selectionKey(repo, issue);
    return titleLine(at, { number: issue, repo, title: titleOf(named) }, place, {
      after: [captionOf(`${at}/state`, stateWord(dependency, rows.get(named)))],
    });
  });
  return [
    Text({ key: `${key}/waiting`, text: `Waiting on it: ${words}` }),
    issues.length === 0
      ? undefined
      : Group({ key: line, children: [Text({ key: `${line}/words`, text: "It waits on" }), ...issues] }),
  ];
}

/**
 * The issues the board lets a reader select, each once: every repository's Rows, the trees' issues with none, those
 * only a wait names, and those only the Context lists.
 * @param {readonly Inspected[]} boards
 * @param {WaitsGraph<Waiter>} graph
 * @param {Place} place
 * @returns {readonly Subject[]}
 */
function subjectsOf(boards, graph, place) {
  // The first title the data gives each issue beside its Row's, by its key, the boards in turn and the lists of each in
  // the order its tree takes them: one that names an issue may give none.
  /** @type {Map<string, string>} */
  const contextTitles = new Map();
  for (const { model } of boards) {
    const items = model.roadmap.flatMap((entry) => entry.items);
    /** @type {readonly { readonly issue?: number; readonly repo?: string; readonly title?: string }[]} */
    const said = [...model.groups, ...model.roadmap, ...items, ...model.unscheduled];
    for (const { issue, repo, title } of said) {
      const key = issue === undefined ? undefined : selectionKey(repo ?? model.repo, issue);
      if (key !== undefined && title !== undefined && !contextTitles.has(key)) {
        contextTitles.set(key, title);
      }
    }
  }
  const boardsByRepo = new Map(boards.map((board) => [board.model.repo, board]));
  // Each repository's own tree by its issues' keys, and the systems of its open issues on no roadmap.
  const nodes = new Map(
    boards.flatMap(({ model, forest }) =>
      forest.nodes
        .filter(({ repo }) => repo === undefined)
        .map((node) => /** @type {const} */ ([selectionKey(model.repo, node.number), node])),
    ),
  );
  const listed = new Map(
    boards.flatMap(({ model }) =>
      model.unscheduled.map(({ issue, system }) => /** @type {const} */ ([selectionKey(model.repo, issue), system])),
    ),
  );
  /** @type {Map<string, Subject>} */
  const subjects = new Map();
  /**
   * @param {{ readonly number: number; readonly repo: string; readonly title?: string | undefined }} args  the issue,
   *   which gives number, repo and title
   * @param {Pick<Subject, "row" | "node" | "said" | "system">} [more]
   */
  const add = ({ number, repo, title }, more) => {
    const subject = selectionKey(repo, number);
    if (!subjects.has(subject)) {
      subjects.set(subject, {
        number,
        repo,
        title: title ?? contextTitles.get(subject),
        board: boardsByRepo.get(repo),
        subject,
        identity: issueIdentity(number, repo, place.repo),
        system: listed.get(subject),
        ...more,
      });
    }
  };
  for (const { model } of boards) {
    for (const row of model.rows) {
      const node = nodes.get(selectionKey(model.repo, row.issue));
      add({ number: row.issue, repo: model.repo, title: row.title }, { row, node, system: row.system });
    }
  }
  for (const { model, forest } of boards) {
    for (const node of depthFirst(forest.roots)) {
      const { number, repo = model.repo, title } = node;
      add({ number, repo, title }, { node: nodes.get(selectionKey(repo, number)) ?? node });
    }
  }
  for (const { node } of rankedWaits(graph)) {
    add({ number: node.number, repo: node.repo }, { said: node.entry ?? {} });
  }
  for (const { model } of boards) {
    for (const { issue, repo = model.repo, title, ...said } of model.roadmap.flatMap((entry) => entry.items)) {
      add({ number: issue, repo, title }, { said });
    }
  }
  for (const { model } of boards) {
    for (const { issue, title } of model.unscheduled) {
      add({ number: issue, repo: model.repo, title });
    }
  }
  return [...subjects.values()];
}
//endregion

/**
 * What gives an issue the issue it is part of: what its own board says, else the first board whose roadmap lists it.
 * @param {readonly Inspected[]} boards
 * @returns {(subject: Subject) => { readonly number: number; readonly repo: string } | undefined}
 */
function parentIn(boards) {
  const read = boards.map(({ model }) => ({
    repo: model.repo,
    own: parentsOf(model),
    listed: roadmapParents(model),
  }));
  return ({ number, repo }) => {
    const own = read.find((board) => board.repo === repo)?.own(number);
    if (own !== undefined) {
      return { number: own, repo };
    }
    for (const board of read) {
      const entry = board.listed.get(issueIdentity(number, repo, board.repo));
      if (entry !== undefined) {
        return { number: entry.issue, repo: board.repo };
      }
    }
    return undefined;
  };
}

/**
 * The entries of the inspector: one for each issue and each day that stands on the board as a subject, the issues first
 * and then each repository's days.
 * @param {readonly Inspected[]} boards  each repository's, in the board's order
 * @param {WaitsGraph<Waiter>} graph  their waits
 * @param {Place} place  the place the board writes issues in outside a repository's own
 * @returns {readonly InspectorEntry[]}
 */
export function inspectorOf(boards, graph, place) {
  const parentOf = parentIn(boards);
  const subjects = subjectsOf(boards, graph, place);
  const titles = new Map(subjects.map(({ subject, title }) => [subject, title]));
  /** @type {Map<string, Model.Row>} */
  const rows = new Map();
  for (const { subject, row } of subjects) {
    if (row !== undefined) {
      rows.set(subject, row);
    }
  }
  const issues = subjects.map((subject) => {
    const { number, repo, title, identity, row } = subject;
    const key = `about/${identity}`;
    const words = titleWords(title);
    return {
      subject: subject.subject,
      text: words === undefined ? identity : `${issueLabel(number, repo, place.repo)} ${words}`,
      children: kept([
        titleLine(`${key}/title`, { number, repo, title }, place),
        stateLine(`${key}/state`, subject, parentOf(subject), place),
        ...(row === undefined ? [] : runOf(key, row)),
        ...waitsOf(key, subject, graph, (named) => titles.get(named), rows, place),
      ]),
    };
  });
  return [
    ...issues,
    ...boards.flatMap(({ flow, setting, place: own }) => flow.days.map((day) => dayEntry(day, setting, own))),
  ];
}
