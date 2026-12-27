// What the inspector of an issue's board shows for each key the board chooses: a Row with its four columns whole and,
// of a unit, what it waits on, its run and its merge; an option with why it was taken or not; and a section of a
// document with the statements that rest on it. Every function here is pure.
import { openLink, select } from "../../elements/actions.js";
import { CodeBlock, CodeLabel, Disclosure, Group, Label, Text } from "../../elements/elements.js";
import { blocksLines, dependencyEntries, waitsOnLines } from "../dependencies.js";
import { commitUrl } from "../links.js";
import { AS_BUILT, known, pillOf } from "../looks.js";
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
import { fileTree, isCommit, optionKey, referenceOf, rowKey, sectionKey } from "./references.js";
import {
  builtWords,
  dumpWords,
  landingChips,
  optionLine,
  optionPill,
  runLine,
  sectionLabel,
  stateElement,
  stateMeaning,
  statementList,
  systemLabel,
  unitLine,
} from "./row-parts.js";
import { momentFact, unitScope, waitLine } from "./run-parts.js";
import { isLandedState, nameOfUnit, rowState, settlementOf, unitsNamed, verdictKind } from "./standing.js";
import { OPTION_STATES } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { Dependency } from "../types.js" */
/** @import { Hold } from "../dependencies.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts */

//region Parts
/**
 * A column of a Row, open, which can be shut.
 * @param {string} key
 * @param {string} text  its heading
 * @param {Parts} children
 * @returns {Types.DisclosureElement}
 */
function columnOf(key, text, children) {
  return Disclosure({ key, text, open: true, children: kept(children) });
}

/**
 * A heading and a sentence under it.
 * @param {string} key
 * @param {string} words
 * @param {string | undefined} text
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  undefined for no sentence
 */
function headedProse(key, words, text, { place }) {
  return headed(key, words, [proseGroup(`${key}/text`, text, place)]);
}

/**
 * A heading and a list of sentences under it.
 * @param {string} key
 * @param {string} words
 * @param {readonly string[]} texts
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  undefined for an empty list
 */
function headedList(key, words, texts, { place }) {
  return headed(
    key,
    words,
    texts.map((text, index) => proseGroup(`${key}/${index + 1}`, text, place)),
  );
}

/**
 * A fact that is a reference.
 * @param {string} key
 * @param {string} label
 * @param {string | undefined} address
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}  undefined for no address
 */
function referenceFact(key, label, address, { refs }) {
  return factGroup(key, label, referenceOf(`${key}/ref`, address, refs));
}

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

/**
 * The name of a Row, which chooses it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.TextElement}
 */
function rowName(key, row, board) {
  const subject = rowKey(row, board.place);
  return Text({ key, subject, action: select({ keys: [subject] }), text: titleWords(row.name) ?? row.id });
}
//endregion

//region A Row's columns
/**
 * What was missing.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement}
 */
function gapColumn(key, { gap }, board) {
  const sha = board.model.baseline?.sha;
  return columnOf(key, `1 · Gap${gap?.kind === undefined ? "" : ` · ${gap.kind}`}`, [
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
 * @returns {Types.DisclosureElement}
 */
function consideredColumn(key, row) {
  const { options } = row;
  const count = options.length === 0 ? "" : ` · ${counted(options.length, "option")}`;
  const none = [Text({ key: `${key}/none`, text: "No options recorded yet." })];
  const drawn = options.map((option) => optionLine(`${key}/option/${option.id}`, row, option));
  return columnOf(key, `2 · Considered${count}`, options.length === 0 ? none : drawn);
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
 * @returns {Types.DisclosureElement}
 */
function verdictColumn(key, row, board) {
  const { place, refs } = board;
  const kind = verdictKind(row);
  const written = kind === "leave" ? " · leave as is" : " · build";
  const { verdict } = row;
  const { leaves = [], numbered = false, risks = [], statements = [], steps = [], tests = [] } = verdict ?? {};
  return columnOf(key, `3 · Verdict${kind === undefined ? "" : written}`, [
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
  const drawn = changes.map(({ link, ref, what, when, why }, index) => {
    const at = `${key}/${index + 1}`;
    return Group({
      key: at,
      children: kept([
        proseGroup(`${at}/what`, what, board.place),
        proseGroup(`${at}/why`, why, board.place),
        lineOf(`${at}/facts`, [
          when === undefined ? undefined : Text({ key: `${at}/facts/when`, text: when }),
          ...referenceOf(`${at}/facts/ref`, ref, board.refs),
          referenceFact(`${at}/facts/link`, "the reason", link, board),
        ]),
      ]),
    });
  });
  return headed(key, "Changes from the verdict", drawn);
}

/**
 * What was built.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.DisclosureElement}
 */
function builtColumn(key, row, board) {
  const { model, place, refs, standing } = board;
  const state = rowState(row, standing);
  const sha = model.asBuilt?.sha;
  const { changes = [], commits = [], files = [], issue: moved, link, tests, verified } = row.asBuilt ?? {};
  const isMoved = state !== "deferred" && moved?.issue !== undefined;
  const line = `${key}/commits/line`;
  return columnOf(key, `4 · As built${sha === undefined ? "" : ` · at ${sha}`}`, [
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
  const held = heldUnits(row, board).map(nameOfUnit);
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
    const text = isLandedState(rowState(row, board.standing))
      ? "Not recorded for this unit."
      : "Not recorded yet: it is recorded when the unit lands.";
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

//region Rows and options
/**
 * The entry of a Row.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.InspectorEntry}
 */
function rowEntry(row, board) {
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
      ]),
    ),
  });
}

const WHY = Object.freeze({
  accepted: "Why it was taken",
  partial: "What was taken, and what wasn't",
  deferred: "Why it was left open",
  declined: "Why it was declined",
});

/**
 * The entry of an option.
 * @param {Model.Row} row  the Row it stands in
 * @param {Model.Option} option
 * @param {Model.Board} board
 * @returns {Types.InspectorEntry}
 */
function optionEntry(row, option, board) {
  const key = `about/option/${row.id}/${option.id}`;
  const { id, link, signature, source, summary, why, wins } = option;
  const { place, refs } = board;
  const verdict = known(OPTION_STATES, option.verdict);
  const change = settlementOf(row, option)?.change;
  const others = row.options.filter((other) => other !== option);
  return Object.freeze({
    subject: optionKey(row, option),
    text: titleWords(option.name) ?? id,
    children: Object.freeze(
      kept([
        signature === undefined ? undefined : CodeBlock({ key: `${key}/signature`, text: signature }),
        lineOf(`${key}/line`, [optionPill(`${key}/line/verdict`, row, option), rowName(`${key}/line/row`, row, board)]),
        proseGroup(`${key}/summary`, summary, place),
        headedProse(`${key}/why`, verdict === undefined ? "Why" : WHY[verdict], why, board),
        change &&
          headed(`${key}/settled`, "Settled in column 4", [
            proseGroup(`${key}/settled/what`, change.what, place),
            proseGroup(`${key}/settled/why`, change.why, place),
            ...referenceOf(`${key}/settled/ref`, change.ref, refs),
          ]),
        headedProse(`${key}/wins`, "Would have won if", wins, board),
        referenceFact(`${key}/source`, "source", source, board),
        referenceFact(`${key}/link`, "detail", link, board),
        headed(
          `${key}/others`,
          "Weighed against",
          others.map((other) => optionLine(`${key}/others/option/${other.id}`, row, other)),
        ),
      ]),
    ),
  });
}
//endregion

//region Sections
/**
 * A statement that cites a section: column, the one it stands in, and place, its number there.
 * @typedef {{
 *   readonly row: Model.Row;
 *   readonly column: "Verdict" | "As built";
 *   readonly place: number;
 *   readonly statement: Model.Statement;
 * }} Citation
 */

/**
 * The sections the statements of the Rows cite, in the order they first do, each with its citations.
 * @param {Model.Board} board
 * @returns {ReadonlyMap<string, readonly [Citation, ...Citation[]]>}  by their selection keys
 */
function sectionsOf({ model, refs }) {
  /** @type {Map<string, [Citation, ...Citation[]]>} */
  const sections = new Map();
  /** @param {Model.Row} row @param {Citation["column"]} column @param {readonly Model.Statement[]} statements */
  const add = (row, column, statements) =>
    statements.forEach((statement, index) => {
      const subject = sectionKey(statement.ref, refs);
      if (subject === undefined) {
        return;
      }
      const citation = Object.freeze({ row, column, place: index + 1, statement });
      const held = sections.get(subject);
      if (held === undefined) {
        sections.set(subject, [citation]);
      } else {
        held.push(citation);
      }
    });
  for (const row of model.rows) {
    add(row, "Verdict", row.verdict?.statements ?? []);
    add(row, "As built", row.asBuilt?.statements ?? []);
  }
  return sections;
}

// A plan: plan.md, or plan-<name>.md of one of several.
//language=RegExp
const PLAN = /(^|\/)plan(-[\w-]+)?\.md$/u;
// An architecture.
//language=RegExp
const ARCHITECTURE = /(^|\/)architecture\.md$/u;
// The record of what was built.
//language=RegExp
const RECORD = /(^|\/)final-implementation\.md$/u;

/**
 * What kind of document a section is of.
 * @param {string} path
 * @returns {string}
 */
function documentWords(path) {
  if (PLAN.test(path)) {
    return "A section of the plan";
  }
  if (ARCHITECTURE.test(path)) {
    return "A section of the architecture";
  }
  return RECORD.test(path) ? "A section of the as-built record" : "A section of a document";
}

// The digits an anchor begins with, two or more, up to a hyphen or its end.
//language=RegExp
const LONG_NUMBER = /^(\d+)(\d)(?=-|$)/u;

/**
 * What is said of a section whose words the board does not hold.
 * @param {readonly Citation[]} citations
 * @param {string} anchor
 * @returns {string}
 */
function notCopiedWords(citations, anchor) {
  const words = "The section's heading and first paragraph are not copied to this board yet.";
  if (!citations.some(({ statement }) => sectionLabel(statement).guessed)) {
    return words;
  }
  const [, first, last] = LONG_NUMBER.exec(anchor) ?? [];
  const example = first === undefined ? "" : ` ${first}${last} may be ${first}.${last}.`;
  return `${words} The number is read from the link's anchor alone, which drops a heading's dots.${example}`;
}

/**
 * A statement that rests on a section: its Row, its place among the statements there, and its text.
 * @param {string} key
 * @param {Citation} citation
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
function citationGroup(key, { column, place, row, statement }, board) {
  const line = `${key}/line`;
  const state = column === "As built" ? known(AS_BUILT, statement.state) : undefined;
  return Group({
    key,
    children: kept([
      lineOf(line, [
        rowName(`${line}/row`, row, board),
        captionOf(`${line}/place`, `${column} · statement ${place}`),
        state && pillOf(`${line}/state`, AS_BUILT[state]),
      ]),
      proseGroup(`${key}/text`, statement.text, board.place),
    ]),
  });
}

/**
 * The entry of a section.
 * @param {string} subject  its selection key
 * @param {readonly [Citation, ...Citation[]]} citations
 * @param {Model.Board} board
 * @returns {Types.InspectorEntry}
 */
function sectionEntry(subject, citations, board) {
  const address = subject.slice("section:".length);
  const key = `about/section/${keyPart(address)}`;
  const [path = ""] = address.split("#");
  const anchor = address.slice(path.length + 1);
  const [{ statement }] = citations;
  const { ref = "" } = statement;
  const [file = ""] = ref.split("#");
  const excerpt = citations.find((citation) => citation.statement.excerpt !== undefined)?.statement.excerpt;
  const heading = titleWords(excerpt?.heading);
  /** @param {string} words */
  const within = (words) => (words === "" ? file : `${file} › ${words}`);
  return Object.freeze({
    subject,
    text: heading ?? within(anchor),
    children: Object.freeze(
      kept([
        captionOf(`${key}/kind`, documentWords(path)),
        excerpt === undefined
          ? Text({ key: `${key}/none`, text: notCopiedWords(citations, anchor) })
          : (proseGroup(`${key}/paragraph`, excerpt.paragraph, board.place) ??
            Text({ key: `${key}/paragraph`, text: "No paragraph under the heading." })),
        factGroup(
          `${key}/open`,
          "open the section",
          referenceOf(`${key}/open/ref`, ref, board.refs, within(heading ?? anchor)),
        ),
        headed(
          `${key}/statements`,
          "Statements that rest on it",
          citations.map((citation, index) => citationGroup(`${key}/statements/${index + 1}`, citation, board)),
        ),
      ]),
    ),
  });
}
//endregion

/**
 * What the inspector shows for each key the board chooses: its Rows, their options, and the sections their statements
 * cite.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  in that order, each key once
 */
export function inspectorOf(board) {
  const { rows } = board.model;
  return Object.freeze([
    ...rows.map((row) => rowEntry(row, board)),
    ...rows.flatMap((row) => row.options.map((option) => optionEntry(row, option, board))),
    ...[...sectionsOf(board)].map(([subject, citations]) => sectionEntry(subject, citations, board)),
  ]);
}
