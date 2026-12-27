// What waits on each issue of one repository or of several, and the Tab Blocking: the open issues something waits on,
// ranked by how many wait on each, and for each of them the issues that wait on it, on tracks by their longest chain of
// waits, and as a list. Waits that form a loop end where the rounds of the reading do. Every function here is pure.
import { select, showTab } from "../../elements/actions.js";
import { Chip, Group, Orbit, Row, Tab, Text } from "../../elements/elements.js";
import { Arrow } from "../../elements/marks.js";
import { grid } from "../../elements/placements.js";
import { closedWord } from "../dependencies.js";
import { issueIdentity, issueLabel, selectionKey } from "../links.js";
import {
  captionOf,
  cellOf,
  issueChip,
  kept,
  legendEntry,
  legendOf,
  lineOf,
  sampleBox,
  titleWords,
} from "../parts.js";
import { byCodeUnits } from "../reading.js";
import { counted } from "../words.js";
import { ROW_STATES, rowStatus, shownState } from "./states.js";

/** @import { BoardElement, State, TabElement, Tone } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { RowState } from "./states.js" */
/** @import { Dependency, Row as Issue, WorkBoard } from "./types.js" */

// What the place of an issue's repository among the board's is multiplied by in the issues' order, its number added.
const ELSEWHERE = 1_000_000;

//region The waits
/**
 * An issue among the waits: a Row, or one a Row waits on that the board has no Row for, as the first Row that names it
 * says. key is its selection key, identity what its elements' keys hold, order its place among the issues, and repo its
 * repository.
 * @typedef {{
 *   readonly key: string;
 *   readonly identity: string;
 *   readonly label: string;
 *   readonly order: number;
 *   readonly number: number;
 *   readonly repo: string;
 *   readonly row?: Issue;
 *   readonly entry?: Dependency;
 * }} Waiter
 */
/**
 * The waits of a board: nodes, each issue by its key; up, the issues that wait on one, in the issues' order; and
 * compare, that order.
 * @typedef {{
 *   readonly nodes: ReadonlyMap<string, Waiter>;
 *   readonly up: ReadonlyMap<string, readonly Waiter[]>;
 *   readonly compare: (first: Waiter, second: Waiter) => number;
 * }} WaitsGraph
 */
/**
 * What waits on an issue: dist, how many waits away each issue stands, the issue itself at 0; via, the issue each
 * waits through; deepest, the most waits away; count, how many issues wait; and loop, whether the waits form one, so
 * that the distances are no longest chains.
 * @typedef {{
 *   readonly dist: ReadonlyMap<string, number>;
 *   readonly via: ReadonlyMap<string, string>;
 *   readonly deepest: number;
 *   readonly count: number;
 *   readonly loop: boolean;
 * }} Reach
 */

/**
 * The waits of a board, those of a roadmap over other issues left out.
 * @param {readonly WorkBoard[]} models  each repository's, in the board's order
 * @param {Place} place
 * @returns {WaitsGraph}  its nodes every Row first, then what the Rows wait on
 */
export function waitsGraph(models, place) {
  const places = new Map(models.map(({ repo }, index) => [repo, index]));
  /** @type {Map<string, Waiter>} */
  const nodes = new Map();
  /** @param {number} number @param {string} repo @param {Pick<Waiter, "row" | "entry">} read */
  const add = (number, repo, read) => {
    const key = selectionKey(repo, number);
    if (!nodes.has(key)) {
      nodes.set(key, {
        key,
        identity: issueIdentity(number, repo, place.repo),
        label: issueLabel(number, repo, place.repo),
        order: (places.get(repo) ?? models.length) * ELSEWHERE + number,
        number,
        repo,
        ...read,
      });
    }
    return key;
  };
  /** @param {Waiter} first @param {Waiter} second */
  const compare = (first, second) => first.order - second.order || byCodeUnits(first.key, second.key);
  const rows = models.flatMap((model) => model.rows.map((row) => ({ row, repo: model.repo })));
  rows.forEach(({ row, repo }) => add(row.issue, repo, { row }));
  /** @type {Map<string, Waiter[]>} */
  const up = new Map();
  for (const { row, repo } of rows.filter((one) => !one.row.spans)) {
    const waiting = nodes.get(selectionKey(repo, row.issue));
    for (const entry of row.waitsOn) {
      const key = add(entry.issue, entry.repo ?? repo, { entry });
      if (waiting !== undefined && key !== waiting.key) {
        up.set(key, [...(up.get(key) ?? []), waiting]);
      }
    }
  }
  up.forEach((waiting) => waiting.sort(compare));
  return { nodes, up, compare };
}

/**
 * What waits on an issue, directly or through others.
 * @param {WaitsGraph} args  the board's waits, which gives up
 * @param {string} centre  the issue's key
 * @returns {Reach}  each waiting issue's distance from it and the issue it is reached through, the greatest distance,
 *   how many wait, and whether the waits form a loop
 */
export function reach({ up }, centre) {
  const seen = new Set([centre]);
  // A Set gives what is added to it while it is walked, so this is the walk breadth first.
  for (const key of seen) {
    up.get(key)?.forEach((waiting) => seen.add(waiting.key));
  }
  const dist = new Map([[centre, 0]]);
  /** @type {Map<string, string>} */
  const via = new Map();
  let changed = true;
  // Without a loop the longest chain settles each distance within as many rounds as there are issues, and one more
  // round changes nothing; with one the distances grow for ever, so the rounds end there.
  for (let round = 0; changed && round <= seen.size; round += 1) {
    changed = false;
    for (const key of seen) {
      const from = dist.get(key);
      if (from === undefined) {
        continue;
      }
      for (const { key: waiting } of up.get(key) ?? []) {
        if (waiting !== centre && (dist.get(waiting) ?? 0) <= from) {
          dist.set(waiting, from + 1);
          via.set(waiting, key);
          changed = true;
        }
      }
    }
  }
  const deepest = [...dist.values()].reduce((most, distance) => Math.max(most, distance), 0);
  return { dist, via, deepest, count: dist.size - 1, loop: changed };
}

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
 * @param {WaitsGraph} graph  the board's waits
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

/**
 * How the Chips of the issues in some states are drawn, and what the Legend says of them.
 * @typedef {{
 *   readonly name: string;
 *   readonly states: readonly RowState[];
 *   readonly tone: Tone;
 *   readonly planned?: true;
 *   readonly words: string;
 * }} StateClass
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
 * @param {Waiter} args  the issue, which gives row
 * @returns {StateClass}
 */
function classOf({ row }) {
  return CLASSES.find(({ states }) => row !== undefined && states.includes(rowStatus(row))) ?? NO_BOARD;
}

/**
 * The tone and the state of a class, as an element's fields.
 * @param {StateClass} args  the class, which gives tone and planned
 * @returns {{ readonly tone: Tone; readonly state?: State }}
 */
function lookOf({ tone, planned }) {
  return { tone, ...(planned === true ? { state: "planned" } : {}) };
}
//endregion

//region The elements
/**
 * The issues round a centre, track by track, the nearest first. Those of a track stand by the place of the issue each
 * waits through on its own track, then in the issues' order.
 * @param {WaitsGraph} args  the board's waits, which gives nodes and compare
 * @param {Reach} moreArgs  what waits on the issue, which gives dist, via and deepest
 * @returns {readonly (readonly [number, readonly Waiter[]])[]}  each distance that holds an issue, with its issues
 */
function tracksOf({ nodes, compare }, { dist, via, deepest }) {
  /** @type {Map<number, Waiter[]>} */
  const byDistance = new Map();
  for (const [key, distance] of dist) {
    const node = nodes.get(key);
    if (node !== undefined && distance > 0) {
      byDistance.set(distance, [...(byDistance.get(distance) ?? []), node]);
    }
  }
  // Where each issue stands on its track, as a share of the track: the first number of the second.
  /** @type {Map<string, readonly [number, number]>} */
  const places = new Map();
  // An issue that waits on the centre itself takes the middle of the track, 1 of 2: the centre has no place on one.
  /**
   * @param {Waiter} args  the issue, which gives key
   * @returns {readonly [number, number]}
   */
  const through = ({ key }) => places.get(via.get(key) ?? "") ?? [1, 2];
  /** @type {(readonly [number, readonly Waiter[]])[]} */
  const tracks = [];
  for (let distance = 1; distance <= deepest; distance += 1) {
    const track = byDistance.get(distance);
    if (track !== undefined) {
      track.sort((a, b) => {
        const [first, ofFirst] = through(a);
        const [second, ofSecond] = through(b);
        // The two shares compared in whole numbers, each multiplied by the other's second.
        return first * ofSecond - second * ofFirst || compare(a, b);
      });
      track.forEach(({ key }, index) => places.set(key, [index + 1, track.length + 1]));
      tracks.push([distance, track]);
    }
  }
  return tracks;
}

/**
 * The Tab of one issue: what waits on it, round it and as a list.
 * @param {WaitsGraph} graph
 * @param {{ readonly node: Waiter; readonly reached: Reach }} args  the issue and what waits on it, which gives node
 *   and reached
 * @param {Place} place
 * @returns {TabElement}
 */
function centreTab(graph, { node, reached }, place) {
  const key = `waits/on/${node.identity}`;
  const { dist, via, loop } = reached;
  const tracks = tracksOf(graph, reached);
  /** @type {Map<string, Waiter[]>} */
  const arrows = new Map();
  for (const waiter of tracks.flatMap(([, track]) => track)) {
    const through = via.get(waiter.key);
    if (through !== undefined && through !== node.key) {
      arrows.set(through, [...(arrows.get(through) ?? []), waiter]);
    }
  }
  /** @param {Waiter} args  the issue, which gives identity */
  const chipKey = ({ identity }) => `${key}/orbit/${identity}`;
  /** @param {Waiter} waiter */
  const chipOf = (waiter) => {
    const marks = (arrows.get(waiter.key) ?? []).map((next) => Arrow({ to: chipKey(next) }));
    return Chip({
      key: chipKey(waiter),
      ...lookOf(classOf(waiter)),
      subject: waiter.key,
      ...(marks.length === 0 ? {} : { marks }),
      action: select({ keys: [waiter.key] }),
      text: waiter.label,
    });
  };
  /** @param {Waiter} waiter */
  const rowOf = (waiter) => {
    const row = `${key}/list/${waiter.identity}`;
    const distance = dist.get(waiter.key) ?? 0;
    const through = via.get(waiter.key) ?? node.key;
    const passing = through === node.key ? "" : ` · via ${graph.nodes.get(through)?.label ?? through}`;
    const waits =
      distance === 1 ? `waits on ${node.label} directly` : `${counted(distance, "wait")} from ${node.label}${passing}`;
    return Row({
      key: row,
      ...lookOf(classOf(waiter)),
      subject: waiter.key,
      action: select({ keys: [waiter.key] }),
      text: nameOf(waiter),
      children: kept([
        cellOf(`${row}/state`, "State", [Text({ key: `${row}/state/word`, text: wordOf(waiter) })]),
        cellOf(`${row}/waits`, "Waits", [Text({ key: `${row}/waits/words`, text: waits })]),
      ]),
    });
  };
  const listed = tracks.flatMap(([, track]) => track.toSorted(graph.compare));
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
      Orbit({
        key: `${key}/orbit`,
        subject: node.key,
        action: select({ keys: [node.key] }),
        text: node.label,
        children: tracks.map(([distance, track]) =>
          Group({ key: `${key}/orbit/${distance}`, children: track.map(chipOf) }),
        ),
      }),
      ...listed.map(rowOf),
      captionOf(
        `${key}/loop`,
        loop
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
 * The Legend of the Tabs' tracks.
 * @param {ReadonlySet<StateClass>} drawn
 * @returns {BoardElement | undefined}
 */
function waitsLegend(drawn) {
  const key = "waits/legend";
  const rings =
    "round it: what waits on it that many waits away, by its longest chain of waits; nearer first";
  return legendOf(key, undefined, [
    legendEntry(
      `${key}/centre`,
      [sampleBox(`${key}/centre/sample`, "neutral", { corners: "round" })],
      "at the centre: the issue whose waits are drawn",
    ),
    legendEntry(`${key}/rings`, [], rings),
    ...[...CLASSES, NO_BOARD]
      .filter((shown) => drawn.has(shown))
      .map((shown) => {
        const { tone, ...state } = lookOf(shown);
        const entry = `${key}/${shown.name}`;
        return legendEntry(entry, [sampleBox(`${entry}/sample`, tone, state)], shown.words);
      }),
  ]);
}

/**
 * The Tab Blocking: the open issues something waits on, ranked, each with a Tab of what waits on it, and the Legend; or
 * the words that no open issue is waited on.
 * @param {readonly WorkBoard[]} models  each repository's
 * @param {WaitsGraph} graph  their waits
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
  const drawn = new Set(
    ranked.flatMap(({ node, reached }) =>
      [...reached.dist.keys()].flatMap((key) => {
        const waiter = key === node.key ? undefined : graph.nodes.get(key);
        return waiter === undefined ? [] : [classOf(waiter)];
      }),
    ),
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
    waitsLegend(drawn),
    captionOf(
      "waits/roadmaps",
      models.some(({ rows }) => rows.some(({ spans }) => spans))
        ? "a roadmap waits on all its units, and is not counted as waiting on them"
        : undefined,
    ),
  ]);
}
//endregion
