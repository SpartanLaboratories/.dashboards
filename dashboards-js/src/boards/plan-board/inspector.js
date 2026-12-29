// What the inspector of an issue's board shows for each key the board chooses, in one order that does not depend on
// what is shown: the Rows, their options and the sections their statements cite, then the entries of each display's
// own subjects, which its module gives. Here stand the entry of an option, with why it was taken or not, and that of a
// section of a document, with the statements that rest on it. Every function here is pure.
import { CodeBlock, Group, Text } from "../../elements/elements.js";
import { AS_BUILT, known, pillOf } from "../looks.js";
import { captionOf, factGroup, headed, keyPart, kept, lineOf, proseGroup, titleWords } from "../parts.js";
import { consequenceEntries } from "./consequences.js";
import { seamEntries } from "./dumps.js";
import { headedProse, referenceFact, rowName } from "./entry-parts.js";
import { statementEntries } from "./final-state.js";
import { folderEntries } from "./folders.js";
import { cellEntries, stageEntries } from "./how-built.js";
import { dayEntries, runEntries } from "./record-tab.js";
import { optionKey, referenceOf, sectionKey } from "./references.js";
import { rowEntry } from "./row-entry.js";
import { optionLine, optionPill, sectionLabel } from "./row-parts.js";
import { settlementOf } from "./standing.js";
import { classEntries, linkedEntries } from "./tests-tab.js";
import { OPTION_STATES } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

//region Options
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
 * What the inspector shows for each key the board chooses: its Rows, their options, the sections their statements
 * cite, the states of the statements of what was built, the entries of the consequences by section and number, the
 * new interfaces and abstract classes by dump, the stages, the Cells of the Rows by stage, Row by Row, the
 * test classes by list, the Cells of By Row, the folders and the files of the change, the runs of the units' own
 * units, and the days units were filed and landed on.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  in that order, each key once
 */
export function inspectorOf(board) {
  const { rows } = board.model;
  return Object.freeze([
    ...rows.map((row) => rowEntry(row, board)),
    ...rows.flatMap((row) => row.options.map((option) => optionEntry(row, option, board))),
    ...[...sectionsOf(board)].map(([subject, citations]) => sectionEntry(subject, citations, board)),
    ...statementEntries(board),
    ...consequenceEntries(board),
    ...seamEntries(board),
    ...stageEntries(board),
    ...cellEntries(board),
    ...classEntries(board),
    ...linkedEntries(board),
    ...folderEntries(board),
    ...runEntries(board),
    ...dayEntries(board),
  ]);
}
