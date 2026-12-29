// The Tab Landing Order of a tracking issue's board: its units in columns by the earliest each can start, with an
// Arrow from each to the units it blocks; and, for the inspector's entry of a unit, what waits on it, round it on
// tracks and as a list. A blocker that is no unit of the board is drawn by neither. Waits that form a loop end, so no
// data makes either go on: for the columns where the walk meets a unit again, for the tracks of a unit's entry with
// the rounds that settle the distances. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Card, Group, Tab, Tag, Text } from "../../elements/elements.js";
import { Arrow } from "../../elements/marks.js";
import { grid } from "../../elements/placements.js";
import { issueLabel } from "../links.js";
import { AS_BUILT, marksOf } from "../looks.js";
import { captionOf, issueChip, kept } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { reach, waitsGraph, waitsLegend, waitsList, waitsOrbit } from "../waits.js";
import { counted } from "../words.js";
import { noneWords } from "./design.js";
import { disclosed } from "./entry-parts.js";
import { legendsOf } from "./legends.js";
import { rowKey } from "./references.js";
import { stateElement } from "./row-parts.js";
import { runState, unitScope, workMarks } from "./run-parts.js";
import {
  isAtWork,
  isLandedState,
  isLeftForLater,
  isReadGoing,
  isUnitAtWork,
  rowState,
  unitsNamed,
} from "./standing.js";
import { readingWords } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { WaitClass, WaitNode } from "../waits.js" */
/** @import * as Model from "./types.js" */
/** @typedef {Model.Row & { readonly unit: Model.BoardUnit }} UnitRow  a Row that has a unit */
/** @typedef {WaitNode & { readonly row: UnitRow }} UnitNode  a unit among the waits, with its Row */

//region The units and their columns
/**
 * The units of a board, in the order of its Rows.
 * @param {Model.Board} board
 * @returns {readonly UnitRow[]}
 */
function unitsOf({ model }) {
  return model.rows.filter(isUnit);
}

/**
 * Whether a Row has a unit.
 * @param {Model.Row} row
 * @returns {row is UnitRow}
 */
function isUnit(row) {
  return row.unit !== undefined;
}

/**
 * What blocks a unit among the units of the board, itself left out.
 * @param {UnitRow} row
 * @param {readonly UnitRow[]} units  the board's
 * @param {Model.Board} board
 * @returns {readonly UnitRow[]}  each once; a blocker that is no unit of the board is left out
 */
function blockersOf(row, units, board) {
  return unitsNamed(row.unit.blockedBy, board).flatMap(({ row: blocker }) => {
    const unit = units.find(({ id }) => id === blocker?.id);
    return unit === undefined || unit.id === row.id ? [] : [unit];
  });
}

/**
 * The units with what blocks each and what each blocks, among the units of the board.
 * @param {Model.Board} board
 * @returns {readonly {
 *   readonly row: UnitRow;
 *   readonly blockers: readonly UnitRow[];
 *   readonly blocks: readonly UnitRow[];
 * }[]}  in the order of the Rows, and so are the units each blocks
 */
function blockingOf(board) {
  const units = unitsOf(board);
  const held = units.map((row) => ({ row, blockers: blockersOf(row, units, board) }));
  return held.map(({ row, blockers }) => ({
    row,
    blockers,
    blocks: held.filter((other) => other.blockers.some(({ id }) => id === row.id)).map((other) => other.row),
  }));
}

/**
 * The columns of the units: a unit stands one column after the furthest of its blockers, the first for one with none.
 * A unit met again before its own column is known, which only a loop brings, counts as standing in the first; a column
 * that a loop leaves with no unit is left out, so that the columns after it close up.
 * @param {ReturnType<typeof blockingOf>} blocking
 * @returns {readonly (readonly UnitRow[])[]}  the columns that hold a unit, the earliest first, the units of each in
 *   the order of the Rows
 */
function columnsOf(blocking) {
  /** @type {Map<string, number>} */
  const found = new Map();
  /** @type {Set<string>} */
  const open = new Set();
  /** @param {UnitRow} row @returns {number} */
  const columnOf = (row) => {
    const known = found.get(row.id);
    if (known !== undefined) {
      return known;
    }
    if (open.has(row.id)) {
      return 1;
    }
    open.add(row.id);
    const blockers = blocking.find((one) => one.row.id === row.id)?.blockers ?? [];
    const column = blockers.reduce((most, blocker) => Math.max(most, columnOf(blocker) + 1), 1);
    found.set(row.id, column);
    return column;
  };
  const placed = blocking.map(({ row }) => ({ row, column: columnOf(row) }));
  return [...new Set(placed.map(({ column }) => column))]
    .toSorted((first, second) => first - second)
    .map((column) => placed.filter((one) => one.column === column).map(({ row }) => row));
}
//endregion

//region The Tab
/** The Legends the Tab asks for. */
const LEGENDS = Object.freeze(["systems", "states", "runs", "blocks", "marks"]);

/**
 * The key of a unit's Card.
 * @param {Model.Row} row
 * @returns {string}
 */
function cardKey({ id }) {
  return `landing-order/unit/${id}`;
}

/**
 * The Card of a unit: its number and its short name, its issue, its state, how its run goes and whether it is up next;
 * with the marks of its work, and an Arrow to the Card of each unit it blocks.
 * @param {UnitRow} row
 * @param {readonly UnitRow[]} blocks  the units it blocks, in the order of the Rows
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function unitCard(row, blocks, board) {
  const { model, place, standing } = board;
  const { unit } = row;
  const { issue, repo } = unit.named;
  const key = cardKey(row);
  const subject = rowKey(row, place);
  const state = rowState(row, standing);
  const scope = unitScope(row, key, board);
  const isNext = standing.next?.id === row.id;
  /** @returns {readonly Types.Mark[]} */
  const workOf = () => {
    if (standing.landed || standing.stopped) {
      return [];
    }
    if (isAtWork(row, standing)) {
      return scope === undefined ? marksOf(standing.held ? "held" : "active") : workMarks(scope);
    }
    return isNext ? marksOf("next") : [];
  };
  // An Arrow tells by its tone whether the unit it goes from has landed: a mark is never dashed.
  const tone = isLandedState(state) ? "neutral" : "warning";
  const marks = [...workOf(), ...blocks.map((blocked) => Arrow({ to: cardKey(blocked), tone }))];
  return Card({
    key,
    tone: systemTone(systemOf(model, row.system)),
    ...(AS_BUILT[state].planned === true ? { state: "planned" } : {}),
    subject,
    ...(marks.length === 0 ? {} : { marks }),
    action: select({ keys: [subject] }),
    text: `${unit.n === undefined ? "" : `${unit.n} · `}${unit.slug ?? row.id}`,
    children: kept([
      issue === undefined ? captionOf(`${key}/issue`, "not filed yet") : issueChip(`${key}/issue`, issue, repo, place),
      stateElement(`${key}/state`, row, board),
      scope && runState(`${key}/run`, scope, false),
      scope === undefined && unit.reading !== undefined && isReadGoing(row)
        ? captionOf(`${key}/reading`, `in ${repo ?? place.repo}: ${readingWords(unit.reading)}`)
        : undefined,
      isNext ? Tag({ key: `${key}/next`, text: "UP NEXT" }) : undefined,
    ]),
  });
}

/**
 * The Tab Landing Order: a tracking board's units in columns by the earliest each can start, and what blocks each.
 * @param {Model.Board} board  a tracking issue's
 * @returns {Types.TabElement}
 */
export function landingOrderTab(board) {
  const lede = Text({ key: "landing-order/lede", text: "Columns are the earliest a unit can start." });
  /** @param {readonly Types.BoardElement[]} children */
  const tabOf = (children) => Tab({ key: "tab/landing-order", text: "Landing Order", children });
  const blocking = blockingOf(board);
  if (blocking.length === 0) {
    return tabOf([lede, Text({ key: "landing-order/none", text: noneWords(board) })]);
  }
  const columns = columnsOf(blocking);
  const drawn = [
    lede,
    Group({
      key: "landing-order/columns",
      place: grid({ columns: columns.length }),
      children: columns.map((units, index) =>
        Group({
          key: `landing-order/column/${index + 1}`,
          children: units.map((row) =>
            unitCard(row, blocking.find((one) => one.row.id === row.id)?.blocks ?? [], board),
          ),
        }),
      ),
    }),
  ];
  return tabOf([
    ...drawn,
    ...legendsOf("landing-order/legend", drawn, LEGENDS, {
      board,
      waitsOn: [],
      holds: [],
      systems: blocking.map(({ row }) => systemOf(board.model, row.system)?.slug),
      display: "landing-order",
    }),
  ]);
}
//endregion

//region What waits on a unit
/**
 * The classes a unit stands in among the waits, in the order the Legend lists them.
 * @type {Readonly<Record<"landed" | "complete" | "closed" | "work" | "next" | "pending", WaitClass>>}
 */
const CLASSES = Object.freeze({
  landed: Object.freeze({ name: "landed", tone: "good", words: "landed" }),
  complete: Object.freeze({ name: "complete", tone: "good", words: "complete · not merged" }),
  closed: Object.freeze({
    name: "closed",
    tone: "neutral",
    words: "not built in this plan: dropped, deferred or left for later",
  }),
  work: Object.freeze({ name: "work", tone: "accent", words: "at work" }),
  next: Object.freeze({ name: "next", tone: "accent", planned: true, words: "up next · not started" }),
  pending: Object.freeze({ name: "pending", tone: "neutral", planned: true, words: "not started" }),
});

/**
 * The class of a unit among the waits: the first of the table's that it is in. A unit recorded in progress or
 * partially built is at work, with a run that names it or without; on a board that is over none is at work or up next.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {keyof typeof CLASSES}
 */
function classOf(row, { standing }) {
  const state = rowState(row, standing);
  if (isLandedState(state)) {
    return "landed";
  }
  if (state === "complete") {
    return "complete";
  }
  if (state === "dropped" || state === "deferred" || isLeftForLater(row, standing)) {
    return "closed";
  }
  if (standing.landed || standing.stopped) {
    return "pending";
  }
  if (isUnitAtWork(row, standing) || state === "in-progress" || state === "partially-built") {
    return "work";
  }
  return standing.next?.id === row.id ? "next" : "pending";
}

/**
 * A unit's state in the list of what waits, in words.
 * @param {UnitRow} row
 * @param {Model.Board} board
 * @returns {string}
 */
function stateWords(row, board) {
  const { standing } = board;
  const state = rowState(row, standing);
  const name = classOf(row, board);
  switch (name) {
    case "closed":
      return state === "dropped" || state === "deferred" ? AS_BUILT[state].word : "left for later";
    case "work": {
      const isHeld = standing.held || unitScope(row, "", board)?.standing.held === true;
      return isHeld ? "at work · waiting on you" : "at work";
    }
    case "pending":
      return state === "pending" ? "not started" : AS_BUILT[state].word;
    default:
      return CLASSES[name].words;
  }
}

/**
 * What a unit is called on a track: its issue's label; for one not filed yet u and its number, or its Row's id where
 * it has no number either.
 * @param {UnitRow} row
 * @param {Model.Board} board
 * @returns {string}
 */
function labelOf({ id, unit }, { place }) {
  const { issue, repo } = unit.named;
  if (issue !== undefined) {
    return issueLabel(issue, repo, place.repo);
  }
  return unit.n === undefined ? id : `u${unit.n}`;
}

/**
 * The nodes of the waits among a board's units, one per unit.
 * @param {Model.Board} board
 * @returns {readonly UnitNode[]}  each chosen by its unit's key, its identity unit/<Row id>, its order its number,
 *   else 0, and waiting on the keys of its blockers among the units
 */
function nodesOf(board) {
  return blockingOf(board).map(({ row, blockers }) =>
    Object.freeze({
      key: rowKey(row, board.place),
      identity: `unit/${row.id}`,
      label: labelOf(row, board),
      order: row.unit.n ?? 0,
      look: CLASSES[classOf(row, board)],
      waitsOn: Object.freeze(blockers.map((blocker) => rowKey(blocker, board.place))),
      row,
    }),
  );
}

/**
 * What waits on a unit, for its entry of the inspector: how many units and how far, the units round it on tracks by
 * their longest chain of waits, the same as a list, and the Legend of what the tracks drew.
 * @param {string} key  the part's
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  for a unit nothing waits on, one sentence that says so; undefined on an
 *   issue's board, and for a Row that is no unit
 */
export function waitsPart(key, row, board) {
  if (!board.model.tracking || row.unit === undefined) {
    return undefined;
  }
  const text = "What waits on it";
  const graph = waitsGraph(nodesOf(board));
  const node = graph.nodes.get(rowKey(row, board.place));
  const reached = node && reach(graph, node.key);
  if (node === undefined || reached === undefined || reached.count === 0) {
    const words = `Nothing on this board waits on unit ${row.unit.n ?? row.id}.`;
    return disclosed(key, text, [Text({ key: `${key}/words`, text: words })]);
  }
  const { count, deepest, dist, loop } = reached;
  const drawn = [...dist.keys()].flatMap((waiting) => {
    const found = waiting === node.key ? undefined : graph.nodes.get(waiting);
    return found === undefined ? [] : [found];
  });
  /** @param {UnitNode} waiting */
  const wordsOf = ({ label, row: other }) => {
    const { n, named, slug = other.id } = other.unit;
    const name = [n, slug, named.issue === undefined ? "not filed yet" : label];
    return { name: name.filter((part) => part !== undefined).join(" · "), state: stateWords(other, board) };
  };
  return disclosed(key, text, [
    Text({
      key: `${key}/words`,
      text:
        `${counted(count, "unit")} ${count === 1 ? "waits" : "wait"} on it, directly or through others; ` +
        `the longest chain is ${counted(deepest, "wait")}.`,
    }),
    waitsOrbit(key, graph, node, reached),
    ...waitsList(key, graph, node, reached, wordsOf),
    loop
      ? captionOf(
          `${key}/loop`,
          "The waits recorded form a loop: a unit in it stands as far out as the loop allowed, not by a longest chain.",
        )
      : undefined,
    waitsLegend(`${key}/legend`, Object.values(CLASSES), drawn, "at the centre: the unit whose waits are drawn"),
  ]);
}
//endregion
