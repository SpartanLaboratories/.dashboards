// What the displays of an issue's board draw alike of a Row: its system, its state and what that means, an option, the
// statements of its verdict and of what was built with the sections they cite, the changes from what was decided, and
// of a unit its name, its landing, how its run goes, what holds it back and what its merge did to the API dumps. Every
// function here is pure.
import { openLink, select } from "../../elements/actions.js";
import { Chip, CodeLabel, Group, Label, Text } from "../../elements/elements.js";
import { wrap } from "../../elements/placements.js";
import { identityIn, nameOf } from "../dependencies.js";
import { commitUrl, pullUrl } from "../links.js";
import { AS_BUILT, known, pillOf } from "../looks.js";
import { stepName } from "../names.js";
import { factGroup, issueChip, kept, lineOf, momentText, proseGroup, titleLine, titleWords } from "../parts.js";
import { reviewLine, verdictIn } from "../reviews.js";
import { systemOf, systemTone } from "../systems.js";
import { counted } from "../words.js";
import { isCommit, optionKey, referenceOf, rowKey, sectionKey } from "./references.js";
import { landedTogether, runState, unitScope } from "./run-parts.js";
import { heldBy, isReadGoing, reviewsShown, rowState, settlementOf, unitNamed } from "./standing.js";
import { optionLook, readingWords } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import { RowState } from "./standing.js" */
/** @import * as Model from "./types.js" */

//region A Row
/**
 * The name of a Row's system, in its colour.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.LabelElement}
 */
export function systemLabel(key, row, board) {
  const system = systemOf(board.model, row.system);
  const text = system?.name ?? system?.slug ?? row.system ?? "no system recorded";
  return Label({ key, tone: systemTone(system), text });
}

/**
 * A Row's state, and the issue it moved to where it was deferred to one.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
export function stateElement(key, row, board) {
  const state = rowState(row, board.standing);
  const { issue, repo } = row.asBuilt?.issue ?? {};
  const moved =
    state === "deferred" && issue !== undefined
      ? [Text({ key: `${key}/to`, text: "→" }), issueChip(`${key}/issue`, issue, repo, board.place)]
      : [];
  return Group({ key, place: wrap(), children: [pillOf(`${key}/pill`, AS_BUILT[state]), ...moved] });
}

/**
 * What an as-built state means for some Rows: the table's words, or, of units landed into a branch, the branches.
 * @param {RowState} state
 * @param {readonly Model.Row[]} rows
 * @param {Model.Standing} standing
 * @returns {string}
 */
export function stateMeaning(state, rows, standing) {
  const landed = state === "landed" ? rows.filter((row) => rowState(row, standing) === "landed") : [];
  const branches = landed.map((row) => (row.asBuilt?.into ?? row.unit?.landing?.into ?? "").trim());
  const named = [...new Set(branches.filter((branch) => branch !== ""))];
  if (named.length === 0) {
    return AS_BUILT[state].meaning ?? AS_BUILT[state].word;
  }
  const others = branches.includes("") ? "; a unit with no branch named, into the default branch" : "";
  return `merged into the ${named.length === 1 ? "branch" : "branches"} ${named.join(", ")}${others}`;
}
//endregion

//region Options
/**
 * An option's verdict, with how a change settled it.
 * @param {string} key
 * @param {Model.Row} row  the Row it stands in
 * @param {Model.Option} option
 * @returns {Types.PillElement}
 */
export function optionPill(key, row, option) {
  return pillOf(key, optionLook(option, settlementOf(row, option)));
}

/**
 * An option in one line, which chooses it: its verdict, its name and its signature.
 * @param {string} key
 * @param {Model.Row} row  the Row it stands in
 * @param {Model.Option} option
 * @returns {Types.GroupElement}
 */
export function optionLine(key, row, option) {
  const chosen = optionKey(row, option);
  const { signature } = option;
  const isOpen = optionLook(option, settlementOf(row, option)).planned === true;
  return Group({
    key,
    ...(isOpen ? { state: "planned" } : {}),
    subject: chosen,
    action: select({ keys: [chosen] }),
    place: wrap(),
    children: kept([
      optionPill(`${key}/verdict`, row, option),
      Text({ key: `${key}/name`, text: titleWords(option.name) ?? option.id }),
      signature === undefined ? undefined : CodeLabel({ key: `${key}/signature`, text: signature }),
    ]),
  });
}
//endregion

//region Statements
// The number a heading begins with: 4 or 4.2, or R2 and S1.3, or a name such as D-12; a point may follow it, and then
// white space or the end does.
//language=RegExp
const HEADING_NUMBER = /^((?:\d+\.)*\d+|[A-Z]\d+(?:\.\d+)*|[A-Z][A-Za-z0-9]?-[A-Za-z0-9]+)\.?(?=\s|$)/u;
// The last white space of a string and the word after it.
//language=RegExp
const LAST_WORD = /\s+\S*$/u;
// The digits an anchor begins with, up to a hyphen or its end.
//language=RegExp
const ANCHOR_NUMBER = /^(\d+)(?=-|$)/u;
/** The most characters of a heading a Chip shows whole. */
const HEADING_LENGTH = 32;

/**
 * A heading as a section's Chip shows it: the number it begins with, else its words, a long one cut at a word.
 * @param {string} heading
 * @returns {string}
 */
function headingLabel(heading) {
  const [, number] = HEADING_NUMBER.exec(heading) ?? [];
  if (number !== undefined) {
    return `§${number}`;
  }
  const characters = [...heading];
  const isLong = characters.length > HEADING_LENGTH;
  const short = characters
    .slice(0, HEADING_LENGTH - 1)
    .join("")
    .replace(LAST_WORD, "");
  return `§ ${isLong ? `${short}…` : heading}`.replaceAll("`", "");
}

/**
 * What the Chip of the section a statement cites says.
 * @param {Model.Statement} statement
 * @returns {{ readonly text: string; readonly guessed: boolean }}  guessed, whether its number is read from the
 *   link's anchor alone, which it ends with ? for
 */
export function sectionLabel({ excerpt, label, ref = "", refNumber }) {
  const own = label?.trim() ?? "";
  if (own !== "") {
    return Object.freeze({ text: own, guessed: false });
  }
  if (excerpt?.heading !== undefined) {
    return Object.freeze({ text: headingLabel(excerpt.heading), guessed: false });
  }
  if (refNumber?.ref === ref.trim() && refNumber.label?.startsWith("§") === true) {
    const guessed = refNumber.from !== "headings";
    return Object.freeze({ text: `${refNumber.label}${guessed ? "?" : ""}`, guessed });
  }
  const [, anchor = ""] = ref.trim().split("#");
  const [, number] = ANCHOR_NUMBER.exec(anchor) ?? [];
  if (number !== undefined) {
    return Object.freeze({ text: `§${number}?`, guessed: true });
  }
  return Object.freeze({ text: anchor === "" ? "§" : `§ ${anchor}`, guessed: false });
}

/**
 * The statements of a verdict or of what was built, a line each, with the section each cites.
 * @param {string} key
 * @param {readonly Model.Statement[]} statements
 * @param {Model.References} refs
 * @param {{ readonly numbered: boolean; readonly marked: boolean }} options  marked, whether each says how it stands to
 *   the plan; numbered, whether each has its number
 * @returns {Types.GroupElement | undefined}  undefined for none
 */
export function statementList(key, statements, refs, { marked, numbered }) {
  const lines = statements.map((statement, index) => {
    const at = `${key}/${index + 1}`;
    const state = marked ? known(AS_BUILT, statement.state) : undefined;
    const section = sectionKey(statement.ref, refs);
    return lineOf(at, [
      state && pillOf(`${at}/state`, AS_BUILT[state]),
      numbered ? Text({ key: `${at}/number`, text: `${index + 1}.` }) : undefined,
      proseGroup(`${at}/text`, statement.text, refs.place),
      section === undefined
        ? undefined
        : Chip({
            key: `${at}/section`,
            subject: section,
            action: select({ keys: [section] }),
            text: sectionLabel(statement).text,
          }),
    ]);
  });
  return lines.length === 0 ? undefined : Group({ key, children: kept(lines) });
}

/**
 * What was built of a Row in words: its statements, with its summary before them while it is being built; with none,
 * its summary, or, for one to come that has no summary, that it is not built yet.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}
 */
export function builtWords(key, row, { place, refs, standing }) {
  const state = rowState(row, standing);
  const { statements = [], summary } = row.asBuilt ?? {};
  const list = statementList(`${key}/statements`, statements, refs, {
    marked: true,
    numbered: row.verdict?.numbered === true,
  });
  if (list !== undefined) {
    const isUnderWay = state === "in-progress" || state === "partially-built";
    return kept([isUnderWay ? proseGroup(`${key}/lead`, summary, place) : undefined, list]);
  }
  const none = state === "pending" ? Text({ key: `${key}/text`, text: "Not built yet." }) : undefined;
  return kept([proseGroup(`${key}/text`, summary, place) ?? none]);
}
//endregion

//region Units
/**
 * A unit by its issue and its short name; the name alone where it is not filed yet.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.BoardElement}
 */
export function unitLine(key, row, board) {
  const { issue, repo } = row.unit?.named ?? {};
  const title = row.unit?.slug ?? row.id;
  return issue === undefined ? Text({ key, text: title }) : titleLine(key, { number: issue, repo, title }, board.place);
}

/**
 * A unit by its number and its name: the name is its Row's, else the Row's id, and stands alone where the unit has no
 * number.
 * @param {Model.Row} row
 * @returns {string}
 */
export function numberedName(row) {
  const name = titleWords(row.name) ?? row.id;
  return row.unit?.n === undefined ? name : `${row.unit.n}. ${name}`;
}

/**
 * A unit by its number and its name as one Text, which chooses it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.TextElement}
 */
export function unitChoice(key, row, board) {
  const subject = rowKey(row, board.place);
  return Text({ key, subject, action: select({ keys: [subject] }), text: numberedName(row) });
}

/**
 * The pull request and the merge a unit landed by, where that is a commit's hash, and the issues that landed together
 * with it.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined for a Row that is no unit, and for one with neither of the two
 */
export function landingChips(key, row, board) {
  const { asBuilt, unit } = row;
  if (unit === undefined) {
    return undefined;
  }
  const { place } = board;
  const { landing, named } = unit;
  const repo = named.repo ?? place.repo;
  const pull = landing?.pr ?? asBuilt?.pr;
  const merge = landing?.merge ?? asBuilt?.merge;
  const chips = kept([
    pull === undefined
      ? undefined
      : Chip({ key: `${key}/pull-request`, action: openLink({ href: pullUrl(repo, pull) }), text: `PR #${pull}` }),
    merge === undefined || !isCommit(merge)
      ? undefined
      : Chip({
          key: `${key}/merge`,
          action: openLink({ href: commitUrl(repo, merge) }),
          // The first seven characters, as a short hash has.
          text: `merge ${merge.slice(0, 7)}`,
        }),
  ]);
  const others = landedTogether(`${key}/with`, landing?.landedWith ?? [], named.repo, place);
  return chips.length === 0 ? undefined : lineOf(key, [...chips, others]);
}

/**
 * What a unit waits for of another: a version that is not published yet.
 * @param {string} key
 * @param {Model.Need} need
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function needLine(key, { artifact, from, version }, board) {
  /** @param {string} words @returns {Types.BoardElement} */
  const said = (words) => Text({ key: `${key}/words`, text: words });
  /** @param {string} text */
  const code = (text) => CodeLabel({ key: `${key}/artifact`, text });
  /** @param {string} text */
  const after = (text) => Text({ key: `${key}/from`, text });
  const hasSource = from !== undefined;
  const unit = from && nameOf(`${key}/unit`, unitNamed(from, board).named, board.place);
  if (artifact === undefined) {
    return lineOf(key, [said(`held: waits for a version to be published${hasSource ? ", from" : ""}`), unit]);
  }
  if (version === undefined) {
    const words = said("held: waits for the next version of");
    return lineOf(key, [words, code(artifact), hasSource ? after(", from") : undefined, unit]);
  }
  const published = after(`to be published${hasSource ? ", from" : ""}`);
  return lineOf(key, [said("held: waits for"), code(`${artifact}:${version}`), published, unit]);
}

/**
 * What is read of a unit of another repository, in one line.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Reading} reading
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}
 */
function readingLine(key, row, reading, board) {
  const repo = row.unit?.named.repo ?? board.place.repo;
  const { asOf, chain, step, unread } = reading;
  if (unread) {
    const text = `its progress is not read on this board: ${repo}'s own work board has it`;
    return lineOf(key, [Text({ key: `${key}/words`, text })]);
  }
  const isAtStep = isReadGoing(row) && step !== undefined && step !== "halted" && step !== "escalated";
  const units =
    chain === undefined || chain.total === 0
      ? ""
      : ` · ${chain.landed} of ${counted(chain.total, "unit")} of its own landed`;
  const words = `in ${repo}: ${readingWords(reading)}${isAtStep ? ` (${stepName(step)})` : ""}${units}`;
  return lineOf(key, [
    Text({ key: `${key}/words`, text: words }),
    asOf && Text({ key: `${key}/as-of`, text: "as of" }),
    asOf && momentText(`${key}/date`, asOf),
  ]);
}

/**
 * What is known of a unit's run: from its mirror, how it goes, its last review and when it was updated; with none, what
 * holds the unit back and what is read of it from its own repository.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}  empty for a Row with none of them
 */
export function runLine(key, row, board) {
  const scope = unitScope(row, key, board);
  if (scope !== undefined) {
    const review = reviewsShown(scope.run, false).at(-1);
    const { updated } = scope.run;
    return kept([
      runState(`${key}/run`, scope, false),
      review && reviewLine(`${key}/review`, review, verdictIn(review, false)),
      updated &&
        lineOf(`${key}/updated`, [
          Text({ key: `${key}/updated/words`, text: "updated" }),
          momentText(`${key}/updated/date`, updated),
        ]),
    ]);
  }
  return heldLines(key, row, board);
}

/**
 * What holds a unit back and what is read of it from its own repository: the versions it waits for, the units it comes
 * after, and its reading.
 * @param {string} key
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}  empty for a Row with none of them
 */
export function heldLines(key, row, board) {
  const held = heldBy(row, board);
  const reading = row.unit?.reading;
  const after = held?.after ?? [];
  const last = `${key}/held/after`;
  return kept([
    ...(held?.needs ?? []).map((need, index) => needLine(`${key}/held/need/${index + 1}`, need, board)),
    after.length === 0
      ? undefined
      : lineOf(last, [
          Text({ key: `${last}/words`, text: "comes after" }),
          ...after.map(({ named }) => nameOf(`${last}/${identityIn(named, board.place.repo)}`, named, board.place)),
        ]),
    reading && readingLine(`${key}/reading`, row, reading, board),
  ]);
}

/**
 * Changes, each a Group numbered from 1 under a key: what changed and why as sentences, and a line of when, the
 * reference and the reason.
 * @param {string} key  the key each one's number follows
 * @param {readonly (Model.Change | Model.ImpactChange)[]} changes
 * @param {Model.Board} board
 * @returns {readonly Types.GroupElement[]}
 */
export function changeLines(key, changes, { place, refs }) {
  return changes.map((change, index) => {
    const at = `${key}/${index + 1}`;
    const { ref, what, when, why } = change;
    const link = "link" in change ? change.link : undefined;
    return Group({
      key: at,
      children: kept([
        proseGroup(`${at}/what`, what, place),
        proseGroup(`${at}/why`, why, place),
        lineOf(`${at}/facts`, [
          when === undefined ? undefined : Text({ key: `${at}/facts/when`, text: when }),
          ...referenceOf(`${at}/facts/ref`, ref, refs),
          factGroup(`${at}/facts/link`, "the reason", referenceOf(`${at}/facts/link/ref`, link, refs)),
        ]),
      ]),
    });
  });
}

/**
 * What the merge of a unit did to the API dumps of its repository.
 * @param {Model.Dump} dump
 * @param {boolean} whole  whether the lines are said too
 * @returns {string}
 */
export function dumpWords({ added, changed, classes, dumps, lines, members, removed }, whole) {
  if (dumps === 0) {
    return "no ABI dump in this repository at its merge";
  }
  if (!changed) {
    const which = dumps === 1 ? "the ABI dump" : `the ${dumps} ABI dumps`;
    return `${which} did not change: ${classes[1]} classes, ${members[1]} members`;
  }
  const size = whole ? `${lines[0]} → ${lines[1]} lines · ` : "";
  const ofClasses = `${classes[0]} → ${classes[1]} classes (+${added.classes} −${removed.classes})`;
  const ofMembers = `${members[0]} → ${members[1]} members (+${added.members} −${removed.members})`;
  return `${size}${ofClasses} · ${ofMembers}`;
}
//endregion
