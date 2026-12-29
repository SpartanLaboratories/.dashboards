// The issues of one repository or of several as the nodes of what waits on what, and the Tab Blocking: the open issues
// something waits on, ranked by how many wait on each, and for each of them the issues that wait on it, on tracks by
// their longest chain of waits, and as a list. Every function here is pure.
import { showTab } from "../../elements/actions.js";
import { Group, Row, Tab, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { closedWord } from "../dependencies.js";
import { issueIdentity, issueLabel, selectionKey } from "../links.js";
import { captionOf, cellOf, issueChip, kept, lineOf, titleWords } from "../parts.js";
import { reach, waitsLegend, waitsList, waitsOrbit } from "../waits.js";
import { counted } from "../words.js";
import { ROW_STATES, rowStatus, shownState } from "./states.js";

/** @import { BoardElement, TabElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Reach, WaitClass, WaitNode, WaitsGraph } from "../waits.js" */
/** @import { RowState } from "./states.js" */
/** @import { Dependency, Row as Issue, WorkBoard } from "./types.js" */

// What the place of an issue's repository among the board's is multiplied by in the issues' order, its number added.
const ELSEWHERE = 1_000_000;

//region The nodes
/**
 * How the Chips of the issues in some states are drawn, and what the Legend says of them.
 * @typedef {WaitClass & { readonly states: readonly RowState[] }} StateClass
 */
/** @type {readonly StateClass[]} */
const CLASSES = Object.freeze([
  { name: "landed", states: ["landed", "merged"], tone: "good", words: "landed, or merged and awaiting close" },
  { name: "complete", states: ["complete"], tone: "good", words: "complete · not merged" },
  {
    name: "work",
    states: ["building", "planning", "in-progress", "halted", "escalated"],
    tone: "accent",
    words: "at work: planning, building, in progress, or waiting on you",
  },
  { name: "next", states: ["next"], tone: "accent", planned: true, words: "up next · not started" },
  { name: "pending", states: ["not-started"], tone: "neutral", planned: true, words: "not started" },
  {
    name: "closed",
    states: ["abandoned", "not-planned", "duplicate"],
    tone: "neutral",
    words: "closed without landing: cancelled, not planned or a duplicate",
  },
]);
/** @type {StateClass} */
const NO_BOARD = Object.freeze({
  name: "none",
  states: Object.freeze(/** @type {const} */ (["no-board"])),
  tone: "neutral",
  words: "no board: by its number only",
});

/**
 * How an issue's Chip is drawn.
 * @param {Issue | undefined} row  its Row, where the board has one
 * @returns {StateClass}
 */
function classOf(row) {
  return CLASSES.find(({ states }) => row !== undefined && states.includes(rowStatus(row))) ?? NO_BOARD;
}


/**
 * An issue among the waits: a Row, or one a Row waits on that the board has no Row for, as the first Row that names it
 * says. key is its selection key, identity what its elements' keys hold, order its place among the issues, and repo its
 * repository.
 * @typedef {WaitNode & {
 *   readonly number: number;
 *   readonly repo: string;
 *   readonly row?: Issue;
 *   readonly entry?: Dependency;
 * }} Waiter
 */

/**
 * The issues of some repositories as the nodes of their waits, those of a roadmap over other issues waiting on none.
 * @param {readonly WorkBoard[]} models  each repository's, in the board's order
 * @param {Place} place
 * @returns {readonly Waiter[]}  every Row first, then what the Rows wait on, each once
 */
export function issueNodes(models, place) {
  const places = new Map(models.map(({ repo }, index) => [repo, index]));
  /** @type {Map<string, Waiter>} */
  const nodes = new Map();
  /**
   * @param {number} number
   * @param {string} repo
   * @param {Pick<Waiter, "row" | "entry">} read
   * @param {readonly string[]} waitsOn
   */
  const add = (number, repo, read, waitsOn) => {
    const key = selectionKey(repo, number);
    if (!nodes.has(key)) {
      nodes.set(key, {
        key,
        identity: issueIdentity(number, repo, place.repo),
        label: issueLabel(number, repo, place.repo),
        order: (places.get(repo) ?? models.length) * ELSEWHERE + number,
        look: classOf(read.row),
        waitsOn,
        number,
        repo,
        ...read,
      });
    }
  };
  const rows = models.flatMap((model) => model.rows.map((row) => ({ row, repo: model.repo })));
  /** @param {Dependency} entry @param {string} repo  the repository of the Row that waits */
  const keyOf = (entry, repo) => selectionKey(entry.repo ?? repo, entry.issue);
  for (const { row, repo } of rows) {
    add(row.issue, repo, { row }, row.spans ? [] : row.waitsOn.map((entry) => keyOf(entry, repo)));
  }
  for (const { row, repo } of rows.filter((one) => !one.row.spans)) {
    row.waitsOn.forEach((entry) => add(entry.issue, entry.repo ?? repo, { entry }, []));
  }
  return [...nodes.values()];
}
//endregion

//region The ranking
const OVER = Object.freeze(["landed", "merged", "abandoned", "not-planned", "duplicate"]);
const SETTLED = Object.freeze(["clear", "dropped", "pre-built"]);

/**
 * Whether an issue is open still.
 * @param {Waiter} args  the issue, which gives row and entry
 * @returns {boolean}
 */
function isOpen({ row, entry }) {
  return row === undefined
    ? entry?.state === "OPEN" && !SETTLED.includes(entry.build ?? "")
    : row.state !== "CLOSED" && !OVER.includes(rowStatus(row));
}

/**
 * The open issues something waits on: those most wait on first, then those with the longest chain of waits.
 * @param {WaitsGraph<Waiter>} graph  the board's waits
 * @returns {readonly { readonly node: Waiter; readonly reached: Reach }[]}
 */
export function rankedWaits(graph) {
  return [...graph.nodes.values()]
    .filter((node) => graph.up.has(node.key) && isOpen(node))
    .map((node) => ({ node, reached: reach(graph, node.key) }))
    .sort(
      (a, b) =>
        b.reached.count - a.reached.count ||
        b.reached.deepest - a.reached.deepest ||
        graph.compare(a.node, b.node),
    );
}
//endregion

//region Words and looks
/**
 * The state of an issue in words, as its Row has it, or as an entry that names it does.
 * @param {{ readonly state?: string; readonly stateReason?: string }} args  what the data says of the issue, which
 *   gives state and stateReason
 * @param {Issue | undefined} row
 * @returns {string}
 */
export function stateWord({ state, stateReason }, row) {
  return row === undefined
    ? `no board here · ${closedWord(state, stateReason) ?? "open"}`
    : ROW_STATES[shownState(row)].word;
}

/** @param {Waiter} args  the issue, which gives row and entry */
const wordOf = ({ row, entry }) => stateWord(entry ?? {}, row);

/**
 * What a list names an issue by: its label and its title for one with a Row, else its full name.
 * @param {Waiter} args  the issue, which gives row, identity and label
 * @returns {string}
 */
function nameOf({ row, identity, label }) {
  const title = titleWords(row?.title);
  return row === undefined ? identity : `${label}${title === undefined ? "" : ` ${title}`}`;
}

/**
 * How many issues wait, and the longest chain they wait by.
 * @param {Reach} args  what waits on the issue, which gives count and deepest
 * @param {string} between  what stands between the two
 * @returns {string}
 */
export function waitingWords({ count, deepest }, between) {
  return `${counted(count, "issue")}${between}the longest chain ${counted(deepest, "wait")}`;
}

//endregion

//region The elements
/**
 * The Tab of one issue: what waits on it, round it and as a list.
 * @param {WaitsGraph<Waiter>} graph
 * @param {{ readonly node: Waiter; readonly reached: Reach }} args  the issue and what waits on it, which gives node
 *   and reached
 * @param {Place} place
 * @returns {TabElement}
 */
function centreTab(graph, { node, reached }, place) {
  const key = `waits/on/${node.identity}`;
  const title = titleWords(node.row?.title);
  return Tab({
    key,
    text: node.label,
    children: kept([
      lineOf(`${key}/line`, [
        Text({ key: `${key}/line/words`, text: "What waits on" }),
        issueChip(`${key}/line/number`, node.number, node.repo, place),
        title === undefined ? undefined : Text({ key: `${key}/line/title`, text: title }),
        Text({ key: `${key}/line/count`, text: waitingWords(reached, " · ") }),
      ]),
      waitsOrbit(key, graph, node, reached),
      ...waitsList(key, graph, node, reached, (waiter) => ({ name: nameOf(waiter), state: wordOf(waiter) })),
      captionOf(
        `${key}/loop`,
        reached.loop
          ? "the waits recorded form a loop: an issue in it stands as far out as the loop allowed, " +
            "not by a longest chain"
          : undefined,
      ),
    ]),
  });
}

/**
 * The Row of an issue in the ranking, which shows its Tab.
 * @param {{ readonly node: Waiter; readonly reached: Reach }} args  the issue and what waits on it, which gives node
 *   and reached
 * @returns {BoardElement}
 */
function rankRow({ node, reached }) {
  const key = `waits/rank/${node.identity}`;
  const { count, deepest } = reached;
  const words = `${counted(count, "issue")} waiting · the longest chain ${counted(deepest, "wait")}`;
  return Row({
    key,
    subject: node.key,
    action: showTab({ target: `waits/on/${node.identity}` }),
    text: nameOf(node),
    children: kept([
      cellOf(`${key}/state`, "State", [Text({ key: `${key}/state/word`, text: wordOf(node) })]),
      cellOf(`${key}/waiting`, "Waiting on it", [Text({ key: `${key}/waiting/words`, text: words })]),
    ]),
  });
}

/**
 * The Tab Blocking: the open issues something waits on, ranked, each with a Tab of what waits on it, and the Legend; or
 * the words that no open issue is waited on.
 * @param {readonly WorkBoard[]} models  each repository's
 * @param {WaitsGraph<Waiter>} graph  their waits
 * @param {Place} place
 * @param {{ readonly lede: string; readonly none: string }} words  what the board says first, and where no open issue
 *   is waited on
 * @returns {TabElement | undefined}  undefined where no issue of the board waits on another, a roadmap's waits not
 *   counted
 */
export function blockingTab(models, graph, place, { lede, none }) {
  if (graph.up.size === 0) {
    return undefined;
  }
  const ranked = rankedWaits(graph);
  /** @param {readonly (BoardElement | undefined)[]} children */
  const tabOf = (children) => Tab({ key: "tab/blocking", text: "Blocking", children: kept(children) });
  if (ranked.length === 0) {
    return tabOf([
      Text({ key: "waits/none", text: none }),
      captionOf("waits/none/why", "Every issue something here waits on has landed, merged or closed."),
    ]);
  }
  const drawn = ranked.flatMap(({ node, reached }) =>
    [...reached.dist.keys()].flatMap((key) => {
      const waiter = key === node.key ? undefined : graph.nodes.get(key);
      return waiter === undefined ? [] : [waiter];
    }),
  );
  return tabOf([
    Text({ key: "waits/lede", text: lede }),
    Group({
      key: "waits/board",
      place: grid({ columns: 2 }),
      children: [
        Group({ key: "waits/rank", children: ranked.map(rankRow) }),
        Group({ key: "waits/on", children: ranked.map((one) => centreTab(graph, one, place)) }),
      ],
    }),
    waitsLegend("waits/legend", [...CLASSES, NO_BOARD], drawn, "at the centre: the issue whose waits are drawn"),
    captionOf(
      "waits/roadmaps",
      models.some(({ rows }) => rows.some(({ spans }) => spans))
        ? "a roadmap waits on all its units, and is not counted as waiting on them"
        : undefined,
    ),
  ]);
}
//endregion
