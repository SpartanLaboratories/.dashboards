// The Tab Design of an issue's board: its Rows by their groups, each in five Cells side by side below the head of the
// columns, with what is at work marked where it is, and the Legends of what the Rows drew. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Cell, CodeLabel, Group, Row, Tab, Tag, Text } from "../../elements/elements.js";
import { Arrow, Ring } from "../../elements/marks.js";
import { issueLabel } from "../links.js";
import { AS_BUILT, marksOf, pillOf } from "../looks.js";
import {
  captionOf,
  factGroup,
  issueChip,
  keyPart,
  kept,
  lineOf,
  momentText,
  proseGroup,
  titleWords,
} from "../parts.js";
import { nextLine } from "../progress.js";
import { systemOf, systemTone } from "../systems.js";
import { counted } from "../words.js";
import { legendsOf } from "./legends.js";
import { referenceOf, rowKey } from "./references.js";
import {
  builtWords,
  dumpWords,
  landingChips,
  optionLine,
  runLine,
  stateElement,
  statementList,
  systemLabel,
} from "./row-parts.js";
import { unitScope, workMarks } from "./run-parts.js";
import { columnsToFill, groupsOf, isLandedState, openBlockers, researchOf, rowState, verdictKind } from "./standing.js";
import { RESEARCH_STATES } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {readonly (Types.BoardElement | undefined)[]} Parts */
/** @typedef {typeof COLUMNS[number]["name"]} Column */

/** The columns of a Row, each with its heading and the question it answers. */
const COLUMNS = Object.freeze(
  /** @type {const} */ ([
    { name: "name", heading: "Row", question: undefined },
    { name: "gap", heading: "Gap", question: "What was missing or wrong at the baseline" },
    { name: "considered", heading: "Considered", question: "Every option weighed, each with its verdict" },
    { name: "verdict", heading: "Verdict", question: "The decision and its defence, or why the gap stays" },
    { name: "built", heading: "As built", question: "What exists now, and every change from the verdict" },
  ]),
);

/** The Legends the Tab asks for. */
const LEGENDS = Object.freeze([
  "options",
  "states",
  "kinds",
  "research",
  "runs",
  "reviews",
  "dependencies",
  "marks",
  "references",
]);

//region Cells
/**
 * The heading of a column.
 * @param {typeof COLUMNS[number]} column
 * @param {Model.Board} board
 * @returns {string}
 */
function headingOf({ name, heading }, board) {
  return name === "name" && board.model.tracking ? "Unit" : heading;
}

/**
 * The first Cell of a Row: its unit's number and issue, its system and where it is.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Parts}
 */
function nameParts(key, row, board) {
  const { model, place } = board;
  const unit = model.tracking ? row.unit : undefined;
  const { issue, repo } = unit?.named ?? {};
  const isArchived = systemOf(model, row.system)?.status === "archived";
  return [
    lineOf(`${key}/line`, [
      unit?.n === undefined ? undefined : Text({ key: `${key}/number`, text: `${unit.n}.` }),
      issue === undefined ? undefined : issueChip(`${key}/issue`, issue, repo, place),
      systemLabel(`${key}/system`, row, board),
      isArchived ? Tag({ key: `${key}/archived`, text: "⊟ archived" }) : undefined,
    ]),
    proseGroup(`${key}/where`, row.where, place),
  ];
}

/**
 * The Cell of a Row's gap.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Parts}
 */
function gapParts(key, { gap }, { place, refs }) {
  return [
    lineOf(`${key}/line`, [
      gap?.kind === undefined ? undefined : Tag({ key: `${key}/kind`, text: gap.kind }),
      captionOf(`${key}/evidence`, `${gap?.evidence.length ?? 0} evidence`),
    ]),
    proseGroup(`${key}/text`, gap?.summary, place) ?? Text({ key: `${key}/text`, text: "Not yet written." }),
    factGroup(`${key}/link`, "research", referenceOf(`${key}/link/ref`, gap?.link, refs)),
  ];
}

/**
 * The Cell of the options that were considered.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Parts}
 */
function consideredParts(key, row, board) {
  const { options } = row;
  const research = researchOf(row, board);
  const taken = options.find(({ chosen, verdict }) => verdict === "accepted" || (verdict === "partial" && chosen));
  const { link } = taken ?? options[0] ?? {};
  return [
    lineOf(`${key}/line`, [
      captionOf(`${key}/count`, counted(options.length, "option")),
      research && pillOf(`${key}/research`, RESEARCH_STATES[research]),
    ]),
    ...(options.length === 0
      ? [Text({ key: `${key}/text`, text: "Not yet written." })]
      : options.map((option) => optionLine(`${key}/option/${option.id}`, row, option))),
    factGroup(`${key}/link`, "alternatives", referenceOf(`${key}/link/ref`, link, board.refs)),
  ];
}

/**
 * The Cell of a Row's verdict.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Parts}
 */
function verdictParts(key, row, { place, refs }) {
  const { numbered = false, risks = [], statements = [], steps = [], tests = [] } = row.verdict ?? {};
  const kind = verdictKind(row);
  const counts = [counted(steps.length, "step"), counted(tests.length, "test"), counted(risks.length, "risk")];
  return [
    lineOf(`${key}/line`, [
      kind && Tag({ key: `${key}/kind`, text: kind === "leave" ? "leave as is" : "build" }),
      captionOf(`${key}/counts`, counts.join(" · ")),
    ]),
    statementList(`${key}/statements`, statements, refs, { numbered, marked: false }) ??
      proseGroup(`${key}/text`, row.verdict?.summary, place) ??
      Text({ key: `${key}/text`, text: "Not yet written." }),
    factGroup(`${key}/link`, "plan", referenceOf(`${key}/link/ref`, row.verdict?.link, refs)),
  ];
}

/**
 * The caption of what a unit's merge did to the API dumps, on a board of units.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function dumpCaption(key, row, { model, standing }) {
  if (!model.tracking || row.unit === undefined) {
    return undefined;
  }
  const { dump } = row.unit;
  if (dump !== undefined) {
    return captionOf(key, `ABI dump · ${dumpWords(dump, false)}`);
  }
  return isLandedState(rowState(row, standing)) ? captionOf(key, "ABI dump · not recorded") : undefined;
}

/**
 * The Cell of what was built of a Row.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Parts}
 */
function builtParts(key, row, board) {
  const { refs, standing, place } = board;
  const { changes = [], commits = [], link } = row.asBuilt ?? {};
  const folder = row.unit?.board === undefined ? row.unit?.folder : undefined;
  const blockers = openBlockers(row, board).map(({ named }) => named);
  return [
    stateElement(`${key}/state`, row, board),
    standing.next === row ? nextLine(`${key}/next`, blockers, place) : undefined,
    landingChips(`${key}/landing`, row, board),
    ...builtWords(key, row, board),
    ...runLine(`${key}/unit`, row, board),
    dumpCaption(`${key}/dump`, row, board),
    captionOf(`${key}/counts`, `${counted(changes.length, "change")} · ${counted(commits.length, "commit")}`),
    link === undefined && folder !== undefined
      ? factGroup(`${key}/link`, "folder", [CodeLabel({ key: `${key}/link/code`, text: folder })])
      : factGroup(`${key}/link`, "record", referenceOf(`${key}/link/ref`, link, refs)),
  ];
}

const PARTS = Object.freeze({
  name: nameParts,
  gap: gapParts,
  considered: consideredParts,
  verdict: verdictParts,
  built: builtParts,
});
//endregion

//region Marks
/**
 * What a Cell carries as marks: how far its research is, that it is at work, the verdict it leads to while that is
 * being written, and that it is up next.
 * @param {string} key  the Row's
 * @param {Column} column
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Types.Mark[]}
 */
function cellMarks(key, column, row, board) {
  const { standing } = board;
  const isConsidered = column === "considered";
  const research = isConsidered ? researchOf(row, board) : undefined;
  const address = `${row.id}.${column === "name" ? "units" : column}`;
  const scope = unitScope(row, key, board);
  const working = scope === undefined ? marksOf(standing.held ? "held" : "active") : workMarks(scope);
  const isWritten = verdictKind(row) !== undefined;
  const marks = [
    ...(research === undefined ? [] : [Ring({ tone: RESEARCH_STATES[research].tone })]),
    ...(standing.atWork.includes(address) ? working : []),
    ...(isConsidered && standing.charging && !isWritten ? [Arrow({ to: `${key}/verdict`, tone: "accent" })] : []),
  ];
  return marks.length === 0 && column === "built" && standing.next === row ? marksOf("next") : marks;
}

/**
 * The marks a Row's As built Cell carries on this Tab: that it is at work, by its own run where it has one, or that it
 * is up next.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Types.Mark[]}
 */
export function builtMarks(row, board) {
  return cellMarks(`design/row/${row.id}`, "built", row, board);
}
//endregion

//region Rows
/**
 * A Cell, with what it carries where it carries it.
 * @param {string} key
 * @param {string} text  its column
 * @param {readonly Types.Mark[]} marks
 * @param {Parts} children  undefined ones are left out
 * @param {{ readonly tone?: Types.Tone; readonly planned?: boolean }} [look]
 * @returns {Types.CellElement}
 */
function cell(key, text, marks, children, { tone, planned = false } = {}) {
  const held = kept(children);
  return Cell({
    key,
    ...(tone === undefined ? {} : { tone }),
    ...(planned ? { state: "planned" } : {}),
    ...(marks.length === 0 ? {} : { marks }),
    text,
    ...(held.length === 0 ? {} : { children: held }),
  });
}

/**
 * A Row with its five Cells.
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function rowElement(row, board) {
  const key = `design/row/${row.id}`;
  const subject = rowKey(row, board.place);
  const { planned = false, tone } = AS_BUILT[rowState(row, board.standing)];
  return Row({
    key,
    tone: systemTone(systemOf(board.model, row.system)),
    subject,
    action: select({ keys: [subject] }),
    text: titleWords(row.name) ?? row.id,
    children: COLUMNS.map((column) => {
      const { name } = column;
      const at = `${key}/${name}`;
      const look = name === "built" ? { tone, planned } : {};
      return cell(at, headingOf(column, board), cellMarks(key, name, row, board), PARTS[name](at, row, board), look);
    }),
  });
}

/**
 * What has come of a column: its milestone, or that it is being written, or not landed yet.
 * @param {string} key
 * @param {Column} column
 * @param {Model.Board} board
 * @returns {Types.BoardElement | undefined}
 */
function columnState(key, column, { model, place, refs, standing }) {
  const milestone = model.milestones.find((one) => one.column === column);
  const at = `${key}/milestone`;
  if (milestone !== undefined) {
    const { date, label, ref } = milestone;
    return lineOf(at, [
      proseGroup(`${at}/label`, label, place),
      date && momentText(`${at}/date`, date),
      ...referenceOf(`${at}/ref`, ref, refs),
    ]);
  }
  /** @param {string} text */
  const said = (text) => Text({ key: `${key}/state`, text });
  const isOver = standing.landed || standing.stopped;
  if (!isOver && columnsToFill(model).includes(column)) {
    return said("being written");
  }
  return column === "built" && !standing.landed ? said("not landed") : undefined;
}

/**
 * The head of the columns.
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function headRow(board) {
  const { atWork, held } = board.standing;
  return Row({
    key: "design/head",
    text: "Columns",
    children: COLUMNS.map((column) => {
      const { name, question } = column;
      const key = `design/head/${name}`;
      const marks = atWork.includes(name) ? marksOf(held ? "held" : "active") : [];
      const children =
        question === undefined ? [] : [captionOf(`${key}/question`, question), columnState(key, name, board)];
      return cell(key, headingOf(column, board), marks, children);
    }),
  });
}

/**
 * Why the board has no Row.
 * @param {Model.Board} board
 * @returns {string}
 */
export function noneWords({ model, standing }) {
  const { parent, repo, tracking } = model;
  if (standing.landed || standing.stopped) {
    return tracking ? "No units recorded." : "No Rows recorded.";
  }
  if (tracking) {
    return "No units yet: they are written from the architecture at its sign-off.";
  }
  const columns = columnsToFill(model);
  if (columns.length === 0) {
    return "No Rows yet: they are named from the gaps before the research starts.";
  }
  const documents = "the issue and its documents";
  const source =
    columns.includes("considered") && parent !== undefined
      ? `${issueLabel(parent.issue, parent.repo, repo)}'s documents`
      : documents;
  const which = columns.includes("considered") ? "Gap and Considered columns are" : "Gap column is";
  return `The ${which} being written from ${source}: the Rows appear here as soon as they are.`;
}

/**
 * The Tab Design.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
export function designTab(board) {
  const { model, place } = board;
  const { rows, tracking } = model;
  const [one, many] = tracking ? ["unit", "units"] : ["Row", "Rows"];
  const units = "One Row per unit, in landing order; each unit is planned and built on its own board. ";
  const choose =
    "Choose a Row, an option or a statement's § reference for its detail and the section that holds the rest.";
  const drawn = Group({
    key: "design/rows",
    children: [
      headRow(board),
      ...groupsOf(model).flatMap(([name, held]) => [
        ...(name === undefined
          ? []
          : [
              Text({
                key: `design/group/${keyPart(name)}`,
                text: `${name} · ${counted(held.length, one, many)}`,
                role: "heading",
              }),
            ]),
        ...held.map((row) => rowElement(row, board)),
      ]),
    ],
  });
  return Tab({
    key: "tab/design",
    text: "Design",
    children: kept([
      captionOf("design/lede", `${tracking ? units : ""}${choose}`),
      drawn,
      rows.length === 0 ? proseGroup("design/none", noneWords(board), place) : undefined,
      ...legendsOf("design/legend", [drawn], LEGENDS, { board, waitsOn: [], holds: [] }),
    ]),
  });
}
//endregion
