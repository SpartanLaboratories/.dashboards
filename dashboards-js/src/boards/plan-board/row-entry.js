// The inspector's entry of a Row of an issue's board: its line, its four columns whole and, of a unit, what it waits
// on, its run and its merge; and after them what each display has of the Row, where it applies. The parts a display
// gives are called in one order and this module knows nothing of what they draw. Every function here is pure.
import { openLink } from "../../elements/actions.js";
import { CodeLabel, Disclosure, Group, Label, Text } from "../../elements/elements.js";
import { blocksLines, dependencyEntries, waitsOnLines } from "../dependencies.js";
import { commitUrl } from "../links.js";
import {
  captionOf,
  factGroup,
  headed,
  issueChip,
  keyPart,
  kept,
  legendOf,
  lineOf,
  proseGroup,
  titleWords,
} from "../parts.js";
import { counted } from "../words.js";
import { unitConsequence } from "./consequences.js";
import { disclosed, headedList, headedProse, referenceFact } from "./entry-parts.js";
import { rowFilesPart } from "./folders.js";
import { stagesPart } from "./how-built.js";
import { waitsPart } from "./landing-order.js";
import { landedRunPart } from "./record-tab.js";
import { fileTree, isCommit, referenceOf, rowKey } from "./references.js";
import {
  builtWords,
  changeLines,
  dumpWords,
  landingChips,
  optionLine,
  runLine,
  stateElement,
  stateMeaning,
  statementList,
  systemLabel,
  unitLine,
} from "./row-parts.js";
import { momentFact, unitScope, waitLine } from "./run-parts.js";
import { isLandedState, nameOfUnit, rowState, unitsNamed, verdictKind } from "./standing.js";
import { rowClassesPart } from "./tests-tab.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Dependency } from "../types.js" */
/** @import { Hold } from "../dependencies.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts  the parts of an entry, undefined for one left out */

//region Parts
/**
 * Files nested by their folders.
 * @param {string} key
 * @param {readonly string[]} files
 * @returns {Types.GroupElement | undefined}  undefined for none
 */
function treeOf(key, files) {
  /** @param {string} parent @param {readonly Model.FileNode[]} nodes @returns {readonly Types.BoardElement[]} */
  const drawn = (parent, nodes) =>
    nodes.map(({ count, kids, level, name, path }) => {
      if (level === "file") {
        return CodeLabel({ key: `${parent}/file/${keyPart(path)}`, text: name });
      }
      const at = `${parent}/${level}/${keyPart(name)}`;
      return Disclosure({
        key: at,
        text: `${name} · ${counted(count, "file")}`,
        open: true,
        children: drawn(at, kids),
      });
    });
  const nodes = fileTree(files);
  return nodes.length === 0 ? undefined : Group({ key, children: drawn(key, nodes) });
}

//endregion

//region A Row's columns
/**
 * What was missing.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}
 */
function gapColumn(key, { gap }, board) {
  const sha = board.model.baseline?.sha;
  return disclosed(key, `1 · Gap${gap?.kind === undefined ? "" : ` · ${gap.kind}`}`, [
    proseGroup(`${key}/text`, gap?.summary, board.place) ?? Text({ key: `${key}/text`, text: "Not yet written." }),
    proseGroup(`${key}/detail`, gap?.detail, board.place),
    headedList(`${key}/evidence`, `Evidence at ${sha ?? "the baseline"}`, gap?.evidence ?? [], board),
    referenceFact(`${key}/source`, "source", gap?.source, board),
    referenceFact(`${key}/link`, "detail", gap?.link, board),
  ]);
}

/**
 * What was considered.
 * @param {string} key
 * @param {Model.Row} row
 * @returns {Types.DisclosureElement | undefined}
 */
function consideredColumn(key, row) {
  const { options } = row;
  const count = options.length === 0 ? "" : ` · ${counted(options.length, "option")}`;
  const none = [Text({ key: `${key}/none`, text: "No options recorded yet." })];
  const drawn = options.map((option) => optionLine(`${key}/option/${option.id}`, row, option));
  return disclosed(key, `2 · Considered${count}`, options.length === 0 ? none : drawn);
}

/**
 * The steps of a verdict.
 * @param {string} key
 * @param {Model.Verdict["steps"]} steps
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function stepsPart(key, steps, board) {
  const drawn = steps.map(({ check, files, id, link, what }, index) => {
    const at = `${key}/${index + 1}`;
    return Group({
      key: at,
      children: kept([
        lineOf(`${at}/line`, [
          Label({ key: `${at}/line/id`, text: id ?? "·" }),
          proseGroup(`${at}/line/what`, what, board.place),
        ]),
        treeOf(`${at}/files`, files),
        factGroup(`${at}/check`, "check", [proseGroup(`${at}/check/text`, check, board.place)]),
        referenceFact(`${at}/link`, "in the plan", link, board),
      ]),
    });
  });
  return headed(key, "Steps", drawn);
}

/**
 * What was decided.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}
 */
function verdictColumn(key, row, board) {
  const { place, refs } = board;
  const kind = verdictKind(row);
  const written = kind === "leave" ? " · leave as is" : " · build";
  const { verdict } = row;
  const { leaves = [], numbered = false, risks = [], statements = [], steps = [], tests = [] } = verdict ?? {};
  return disclosed(key, `3 · Verdict${kind === undefined ? "" : written}`, [
    statementList(`${key}/statements`, statements, refs, { numbered, marked: false }) ??
      proseGroup(`${key}/text`, verdict?.summary, place) ??
      Text({ key: `${key}/text`, text: "Not yet written." }),
    proseGroup(`${key}/defense`, verdict?.defense, place),
    stepsPart(`${key}/steps`, steps, board),
    headedList(`${key}/tests`, "Tests", tests, board),
    headedList(`${key}/leaves`, "Leaves to other units", leaves, board),
    headedList(`${key}/risks`, "Risks and what bounds them", risks, board),
    referenceFact(`${key}/source`, "source", verdict?.source, board),
    referenceFact(`${key}/link`, "detail", verdict?.link, board),
  ]);
}

/**
 * The changes from the verdict.
 * @param {string} key
 * @param {readonly Model.Change[]} changes
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function changesPart(key, changes, board) {
  return headed(key, "Changes from the verdict", changeLines(key, changes, board));
}

/**
 * What was built.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement | undefined}
 */
function builtColumn(key, row, board) {
  const { model, place, refs, standing } = board;
  const state = rowState(row, standing);
  const sha = model.asBuilt?.sha;
  const { changes = [], commits = [], files = [], issue: moved, link, tests, verified } = row.asBuilt ?? {};
  const isMoved = state !== "deferred" && moved?.issue !== undefined;
  const line = `${key}/commits/line`;
  return disclosed(key, `4 · As built${sha === undefined ? "" : ` · at ${sha}`}`, [
    stateElement(`${key}/state`, row, board),
    captionOf(`${key}/meaning`, stateMeaning(state, [row], standing)),
    landingChips(`${key}/landing`, row, board),
    ...builtWords(key, row, board),
    changesPart(`${key}/changes`, changes, board),
    headed(`${key}/files`, "Files", [treeOf(`${key}/files/tree`, files)]),
    headedProse(`${key}/tests`, "Tests", tests, board),
    headedProse(`${key}/verified`, "Verified", verified, board),
    headed(`${key}/commits`, "Commits", [
      lineOf(
        line,
        commits.flatMap((commit, index) => referenceOf(`${line}/${index + 1}`, commit, refs)),
      ),
    ]),
    isMoved
      ? factGroup(`${key}/moved`, "moved to", [issueChip(`${key}/moved/chip`, moved.issue, moved.repo, place)])
      : undefined,
    ...(row.unit === undefined ? [] : unitParts(key, row, row.unit, board)),
    referenceFact(`${key}/link`, "detail", link, board),
  ]);
}
//endregion

//region A unit
/**
 * What a unit waits on, each with its build state among the units of the board.
 * @param {Model.BoardUnit} unit
 * @param {Model.Board} board
 * @returns {readonly Dependency[]}  one that names no unit of the board with no build state
 */
function dependenciesOf(unit, board) {
  return unitsNamed(unit.blockedBy, board).map(({ named, row }) => {
    // A unit with no issue yet is one of this board's own.
    const local = named.issue === undefined ? { locality: "local-repository" } : {};
    if (row === undefined) {
      return { ...named, ...local };
    }
    const state = rowState(row, board.standing);
    const open = state === "dropped" ? "dropped" : "blocking";
    return { ...named, ...local, build: isLandedState(state) ? "clear" : open };
  });
}

/**
 * The units of the board that wait on a unit, in the order of their Rows.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Model.Row[]}
 */
function heldUnits(row, board) {
  return board.model.rows.filter((other) =>
    unitsNamed(other.unit?.blockedBy ?? [], board).some((blocker) => blocker.row === row),
  );
}

/**
 * What names a unit: its number, its issue, what it waits on and what it holds up, its versions, its branch and its
 * folder.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.BoardUnit} unit
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function unitFacts(key, row, unit, board) {
  const { place } = board;
  const isLanded = isLandedState(rowState(row, board.standing));
  /** @type {Hold} */
  const hold = isLanded ? "enables" : "blocks";
  const waitsOn = dependenciesOf(unit, board);
  // A dropped unit holds nothing up, since it will never land: its own entry draws no blocks. A unit that waits on it
  // still lists it, as dropped, under depends on.
  const isDropped = rowState(row, board.standing) === "dropped";
  const held = isDropped ? [] : heldUnits(row, board).map(nameOfUnit);
  const drawn = { waitsOn, holds: new Set(held.length === 0 ? [] : [hold]), blocked: false };
  const branch = isLanded ? undefined : (unit.branch ?? unitScope(row, key, board)?.run.branch);
  const folder = unit.folder === undefined ? [] : referenceOf(`${key}/folder/ref`, unit.folder, board.refs);
  return headed(key, "Unit", [
    lineOf(`${key}/name`, [
      unit.n === undefined ? undefined : Text({ key: `${key}/name/number`, text: `${unit.n}.` }),
      unitLine(`${key}/name/unit`, row, board),
    ]),
    headed(`${key}/depends`, "depends on", waitsOnLines(`${key}/depends`, waitsOn, place)),
    headed(
      `${key}/holds`,
      "blocks · enables",
      blocksLines(`${key}/holds`, held, () => hold, place),
    ),
    legendOf(`${key}/legend`, "Dependencies", dependencyEntries(`${key}/legend`, drawn, place.repo)),
    factGroup(`${key}/versions`, "versions", [proseGroup(`${key}/versions/text`, unit.versions, place)]),
    branch === undefined
      ? undefined
      : factGroup(`${key}/branch`, "branch", [CodeLabel({ key: `${key}/branch/code`, text: branch })]),
    unit.board === undefined
      ? (factGroup(`${key}/folder`, "folder", folder) ?? Text({ key: `${key}/folder`, text: "no plan folder yet" }))
      : undefined,
  ]);
}

/**
 * How the run of a unit goes, from the mirror of its board.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  undefined for a unit with no mirror
 */
function unitRun(key, row, board) {
  const scope = unitScope(row, key, board);
  if (scope === undefined) {
    return undefined;
  }
  const { run, standing } = scope;
  const isSaid = standing.kind === "halted" && run.waitingOn === undefined;
  return headed(key, "Its run now, from its board", [
    ...runLine(key, row, board),
    momentFact(`${key}/since`, "since", run.since),
    waitLine(`${key}/wait`, run, standing, board.place),
    isSaid ? undefined : proseGroup(`${key}/detail`, run.detail, board.place),
  ]);
}

/**
 * What the merge of a unit did to the API dumps of its repository.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.BoardUnit} unit
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function unitDump(key, row, { dump, named }, board) {
  const words = "ABI dump at its merge";
  if (dump === undefined) {
    const state = rowState(row, board.standing);
    const notLanded =
      state === "dropped"
        ? "Not recorded: the unit was dropped."
        : "Not recorded yet: it is recorded when the unit lands.";
    const text = isLandedState(state) ? "Not recorded for this unit." : notLanded;
    return headed(key, words, [Text({ key: `${key}/words`, text })]);
  }
  const { dumps, merge } = dump;
  const at = `${key}/read`;
  const repo = named.repo ?? board.place.repo;
  const opens = merge !== undefined && isCommit(merge) ? { action: openLink({ href: commitUrl(repo, merge) }) } : {};
  return headed(key, words, [
    Text({ key: `${key}/words`, text: dumpWords(dump, true) }),
    lineOf(at, [
      merge === undefined ? undefined : Text({ key: `${at}/words`, text: "read at its merge" }),
      merge === undefined ? undefined : CodeLabel({ key: `${at}/merge`, ...opens, text: merge }),
      dumps > 1 ? Text({ key: `${at}/sum`, text: `summed over its ${dumps} dumps` }) : undefined,
    ]),
  ]);
}

/**
 * What the column of what was built says of a unit alone.
 * @param {string} key  the column's
 * @param {Model.Row} row
 * @param {Model.BoardUnit} unit
 * @param {Model.Board} board
 * @returns {Parts}
 */
function unitParts(key, row, unit, board) {
  return [
    unitFacts(`${key}/unit`, row, unit, board),
    unitRun(`${key}/run`, row, board),
    unitDump(`${key}/dump`, row, unit, board),
  ];
}
//endregion

//region The entry
/**
 * What each display has of a Row, after its four columns, in the order they stand: the name each part's key ends
 * with, and what makes it, which gives undefined where it does not apply.
 * @type {readonly (readonly [
 *   string,
 *   (key: string, row: Model.Row, board: Model.Board) => Types.BoardElement | undefined,
 * ])[]}
 */
const FURTHER = Object.freeze(
  /** @type {const} */ ([
    ["consequences", unitConsequence],
    ["stages", stagesPart],
    ["classes", rowClassesPart],
    ["files", rowFilesPart],
    ["waits", waitsPart],
    ["record", landedRunPart],
  ]),
);

/**
 * The entry of a Row: its line, its four columns, and what each display has of it.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.InspectorEntry}
 */
export function rowEntry(row, board) {
  const key = `about/row/${row.id}`;
  return Object.freeze({
    subject: rowKey(row, board.place),
    text: titleWords(row.name) ?? row.id,
    children: Object.freeze(
      kept([
        lineOf(`${key}/where`, [
          systemLabel(`${key}/where/system`, row, board),
          proseGroup(`${key}/where/text`, row.where, board.place),
        ]),
        gapColumn(`${key}/gap`, row, board),
        consideredColumn(`${key}/considered`, row),
        verdictColumn(`${key}/verdict`, row, board),
        builtColumn(`${key}/built`, row, board),
        ...FURTHER.map(([name, part]) => part(`${key}/${name}`, row, board)),
      ]),
    ),
  });
}
//endregion
