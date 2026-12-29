// The sub-Tab Final state of an issue's board: the statements of what was built by their state, every Row as built
// behind a filter that holds one Tab for all of them and one for each state some Row is in, and how the consequences
// changed from the plan's; and the inspector's entry of the statements of one state. Every function here is pure.
import { select } from "../../elements/actions.js";
import { Card, Chip, CodeLabel, Group, Panel, ShareBar, Tab, Text } from "../../elements/elements.js";
import { wrap } from "../../elements/placements.js";
import { AS_BUILT, marksOf, namesOf, pillOf } from "../looks.js";
import { captionOf, factGroup, headed, issueChip, kept, lineOf, proseGroup, titleWords } from "../parts.js";
import { nextLine } from "../progress.js";
import { systemOf, systemTone } from "../systems.js";
import { counted } from "../words.js";
import { builtMarks, noneWords } from "./design.js";
import { rowName } from "./entry-parts.js";
import { SECTIONS } from "./impact.js";
import { legendsOf } from "./legends.js";
import { consequenceKey, referenceOf, rowKey, sectionKey, statementsKey } from "./references.js";
import {
  builtWords,
  changeLines,
  landingChips,
  numberedName,
  runLine,
  sectionLabel,
  stateElement,
  unitChoice,
} from "./row-parts.js";
import { openBlockers, rowState } from "./standing.js";
import { RECONCILIATIONS } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */
/** @typedef {typeof STATED[number]} Stated  a state a statement of what was built is counted by */

//region The statements by state
/** The states a statement of what was built is counted by, in the order they are drawn. */
const STATED = Object.freeze(/** @type {const} */ (["as-planned", "amended", "deviated"]));

/**
 * A statement of what was built in one of the three states: its Row, and its place among all the statements of its
 * Row, from 1.
 * @typedef {{
 *   readonly row: Model.Row;
 *   readonly statement: Model.Statement;
 *   readonly n: number;
 *   readonly state: Stated;
 * }} Stating
 */

/**
 * The statements of what was built that are counted: those of the Rows that are no unit, in one of the three states.
 * @param {Model.Board} board
 * @returns {readonly Stating[]}  none on a tracking issue's board
 */
function statementsOf({ model }) {
  if (model.tracking) {
    return [];
  }
  return model.rows
    .filter(({ unit }) => unit === undefined)
    .flatMap((row) =>
      (row.asBuilt?.statements ?? []).flatMap((statement, index) => {
        const state = STATED.find((name) => name === statement.state);
        return state === undefined ? [] : [{ row, statement, n: index + 1, state }];
      }),
    );
}

/**
 * The states that have a statement, in their order, each with its statements.
 * @param {readonly Stating[]} all
 * @returns {readonly (readonly [Stated, readonly Stating[]])[]}
 */
function byState(all) {
  return STATED.flatMap((state) => {
    const held = all.filter((one) => one.state === state);
    return held.length === 0 ? [] : [/** @type {const} */ ([state, held])];
  });
}

/**
 * The statements by state: a ShareBar of the states, how many are not as planned, and a Pill for each state, which
 * chooses its statements.
 * @param {string} key
 * @param {Model.Board} board
 * @returns {Types.GroupElement | undefined}  undefined where no statement is counted
 */
function statementsPart(key, board) {
  const all = statementsOf(board);
  if (all.length === 0) {
    return undefined;
  }
  const states = byState(all);
  const total = all.length;
  const apart = total - all.filter(({ state }) => state === "as-planned").length;
  const alike = total === 1 ? "1 of 1 as planned" : `all ${total} as planned`;
  const isOver = board.standing.landed || board.standing.stopped;
  /** @param {Stated} state @param {readonly Stating[]} held */
  const said = (state, held) => `${held.length} ${AS_BUILT[state].word}`;
  return Group({
    key,
    children: kept([
      Text({ key: `${key}/lede`, text: "Every As built statement by its state." }),
      ShareBar({
        key: `${key}/bar`,
        parts: states.map(([state, held]) => ({
          key: `${key}/bar/${state}`,
          value: held.length,
          text: said(state, held),
          tone: AS_BUILT[state].tone,
        })),
      }),
      Text({
        key: `${key}/figure`,
        text: `${apart > 0 ? `${apart} of ${total} not as planned` : alike}${isOver ? "" : " so far"}`,
      }),
      lineOf(
        `${key}/states`,
        states.map(([state, held]) => {
          const subject = statementsKey(state);
          return Object.freeze({
            ...pillOf(`${key}/states/${state}`, AS_BUILT[state], said(state, held)),
            subject,
            action: select({ keys: [subject] }),
          });
        }),
      ),
    ]),
  });
}
//endregion

//region The Rows as built
/**
 * A Row as built, as a Card of one Tab of the filter, which chooses it.
 * @param {string} tab  the Tab's name
 * @param {Model.Row} row
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function rowCard(tab, row, board) {
  const key = `final/shown/${tab}/row/${row.id}`;
  const { model, place, refs, standing } = board;
  const { asBuilt, unit } = row;
  const { changes = [], commits = [], files = [], link, verified } = asBuilt ?? {};
  const marks = builtMarks(row, board);
  const name = titleWords(row.name) ?? row.id;
  const subject = rowKey(row, place);
  const { issue, repo } = unit?.named ?? {};
  const facts = `${key}/facts`;
  const folder = unit?.board === undefined ? unit?.folder : undefined;
  return Card({
    key,
    tone: systemTone(systemOf(model, row.system)),
    ...(AS_BUILT[rowState(row, standing)].planned === true ? { state: "planned" } : {}),
    ...(marks.length === 0 ? {} : { marks }),
    subject,
    action: select({ keys: [subject] }),
    text: unit?.n === undefined ? name : `${unit.n} · ${name}`,
    children: kept([
      stateElement(`${key}/state`, row, board),
      standing.next === row
        ? nextLine(
            `${key}/next`,
            openBlockers(row, board).map(({ named }) => named),
            place,
          )
        : undefined,
      proseGroup(`${key}/where`, row.where, place),
      issue === undefined
        ? undefined
        : factGroup(`${key}/issue`, "issue", [issueChip(`${key}/issue/chip`, issue, repo, place)]),
      landingChips(`${key}/landing`, row, board),
      ...builtWords(key, row, board),
      ...runLine(`${key}/unit`, row, board),
      changes.length === 0
        ? undefined
        : Group({ key: `${key}/changes`, children: changeLines(`${key}/changes`, changes, board) }),
      lineOf(facts, [
        factGroup(
          `${facts}/commits`,
          "commits",
          commits.flatMap((commit, index) => referenceOf(`${facts}/commits/${index + 1}`, commit, refs)),
        ),
        files.length === 0 ? undefined : captionOf(`${facts}/files`, counted(files.length, "file")),
        verified === undefined ? undefined : captionOf(`${facts}/verified`, "verified"),
        link === undefined && folder !== undefined
          ? factGroup(`${facts}/record`, "folder", [CodeLabel({ key: `${facts}/record/code`, text: folder })])
          : factGroup(`${facts}/record`, "record", referenceOf(`${facts}/record/ref`, link, refs)),
      ]),
    ]),
  });
}

/**
 * The filter of the Rows as built: a Tab of all of them, then one for each state some Row is in. It carries the mark of
 * the column As built at work where the run names the column and no single Row.
 * @param {Model.Board} board
 * @returns {Types.GroupElement}
 */
function shownRows(board) {
  const { model, standing } = board;
  const { rows } = model;
  const marks = standing.atWork.includes("built") ? marksOf(standing.held ? "held" : "active") : [];
  /** @param {string} name @param {string} text @param {readonly Model.Row[]} held */
  const tabOf = (name, text, held) =>
    Tab({ key: `final/shown/${name}`, text, children: held.map((row) => rowCard(name, row, board)) });
  return Group({
    key: "final/shown",
    ...(marks.length === 0 ? {} : { marks }),
    children: [
      tabOf("all", `all ${rows.length}`, rows),
      ...namesOf(AS_BUILT).flatMap((state) => {
        const held = rows.filter((row) => rowState(row, standing) === state);
        return held.length === 0 ? [] : [tabOf(state, `${AS_BUILT[state].word} ${held.length}`, held)];
      }),
    ],
  });
}
//endregion

//region The changes from the planned consequences
/**
 * The changes of a unit's consequences that are drawn: those that record more than that nothing changed.
 * @param {Model.UnitImpact | undefined} entry
 * @returns {readonly Model.ImpactChange[]}
 */
function drawnChanges(entry) {
  return (entry?.changes ?? []).filter(
    ({ none, ref, what, when, why }) => !none && (what ?? why ?? when ?? ref) !== undefined,
  );
}

/**
 * A change of the initiative's consequences as a Card: what changed, why, the unit it names, when, its reference and
 * the entry of the consequences it leads to, which chooses that entry.
 * @param {string} key  the key its number follows
 * @param {Model.WeighedChange} weighed
 * @param {Model.Board} board
 * @returns {Types.CardElement}
 */
function changeCard(key, { change, entry, n, row, system }, board) {
  const at = `${key}/${n}`;
  const facts = `${at}/facts`;
  const chosen = entry && consequenceKey(entry.section, entry.n);
  return Card({
    key: at,
    tone: systemTone(system),
    text: titleWords(change.what) ?? `Change ${n}`,
    children: kept([
      proseGroup(`${at}/why`, change.why, board.place),
      lineOf(facts, [
        row && unitChoice(`${facts}/unit`, row, board),
        change.when === undefined ? undefined : Text({ key: `${facts}/when`, text: change.when }),
        ...referenceOf(`${facts}/ref`, change.ref, board.refs),
        entry === undefined || chosen === undefined
          ? undefined
          : Text({
              key: `${facts}/entry`,
              subject: chosen,
              action: select({ keys: [chosen] }),
              text: `Consequences: ${SECTIONS[entry.section].title} · ${entry.name}`,
            }),
      ]),
    ]),
  });
}

/**
 * A sentence of the initiative that names units: its words, the units, each of which chooses its own, and the words
 * after them.
 * @param {string} key
 * @param {string} before
 * @param {readonly Model.Row[]} rows
 * @param {string} after
 * @param {Model.Board} board
 * @param {boolean} [planned]  whether it is drawn dashed
 * @returns {Types.GroupElement}
 */
function unitsSentence(key, before, rows, after, board, planned = false) {
  return Group({
    key,
    ...(planned ? { state: "planned" } : {}),
    place: wrap(),
    children: [
      Text({ key: `${key}/before`, text: before }),
      ...rows.map((row) => unitChoice(`${key}/unit/${row.id}`, row, board)),
      Text({ key: `${key}/after`, text: after }),
    ],
  });
}

/**
 * What the initiative's own consequences changed by: a Card for each change, or that there was none where they are
 * reconciled, then what is said of the units that recorded none and of those that have not recorded.
 * @param {string} key
 * @param {Model.Weighed} weighed
 * @param {Model.Board} board
 * @returns {readonly Types.BoardElement[]}
 */
function ownParts(key, weighed, board) {
  const { changes, impact, reconciliation } = weighed;
  const { missing, state, unchanged } = reconciliation;
  const isReconciled = state === "as-built";
  const recorded = "recorded no change to the initiative's impact.";
  const soFar = !isReconciled && changes.length === 0 && unchanged.length > 0 && missing.length === 0;
  const landed =
    missing.length === 1
      ? "has landed, and its effect on the initiative's impact is not recorded."
      : "have landed, and their effect on the initiative's impact is not recorded.";
  return kept([
    ...changes.map((change) => changeCard(key, change, board)),
    isReconciled && changes.length === 0
      ? lineOf(`${key}/none`, [
          Text({
            key: `${key}/none/words`,
            text: "None: the impact as built is the impact the plan recorded.",
          }),
          ...(impact.source === undefined
            ? []
            : [
                Text({ key: `${key}/none/source`, text: "Source" }),
                ...referenceOf(`${key}/none/ref`, impact.source, board.refs),
              ]),
        ])
      : undefined,
    soFar ? unitsSentence(`${key}/none-so-far`, "None so far:", unchanged, recorded, board) : undefined,
    !soFar && unchanged.length > 0
      ? unitsSentence(`${key}/no-change`, "No change:", unchanged, recorded, board)
      : undefined,
    missing.length === 0
      ? undefined
      : unitsSentence(`${key}/missing`, "Not recorded yet:", missing, landed, board, true),
  ]);
}

/**
 * What is said of how far the consequences are reconciled, but on a tracking issue's board that is partly reconciled,
 * which counts its units.
 */
const RECONCILED_WORDS = Object.freeze({
  "as-built": "Reconciled with the build.",
  planned: "Nothing reconciled yet: changes are recorded here as the work lands.",
  partial: "So far, as implementation recorded them; the landing reconciles the rest.",
});

/**
 * How the consequences changed from the plan's: how far they are reconciled, the initiative's changes and, on a
 * tracking issue's board, those of each unit.
 * @param {Model.Board} board
 * @returns {Types.PanelElement | undefined}  undefined where the board records no consequences
 */
function changesPanel(board) {
  const { model, weighed } = board;
  if (weighed === undefined) {
    return undefined;
  }
  const key = "final/changes";
  const { tracking } = model;
  const { reconciliation, units } = weighed;
  const { landed, state, total } = reconciliation;
  const ofUnits = model.rows.filter(({ unit }) => unit !== undefined);
  const changed = ofUnits.flatMap((row) => {
    const drawn = drawnChanges(units.get(row.id));
    return drawn.length === 0 ? [] : [/** @type {const} */ ([row, drawn])];
  });
  const same = ofUnits.filter((row) => {
    const entry = units.get(row.id);
    return entry?.reconciled === true && drawnChanges(entry).length === 0;
  });
  const look = RECONCILIATIONS[state];
  const sums = `${landed} of ${counted(total, "unit")}`;
  const isPartly = tracking && state === "partial";
  const words = isPartly
    ? `So far, with ${sums} landed; the rest is reconciled as the others land.`
    : RECONCILED_WORDS[state];
  const own = ownParts(`${key}/own`, weighed, board);
  const count = weighed.changes.length + changed.reduce((sum, [, drawn]) => sum + drawn.length, 0);
  return Panel({
    key,
    text: `Consequences: changes from the plan · ${count}`,
    children: kept([
      Text({
        key: `${key}/lede`,
        text: "How the consequences differed from the plan; Consequences shows them as they now stand.",
      }),
      lineOf(`${key}/state`, [
        pillOf(`${key}/state/pill`, look, isPartly ? `${look.word} · ${sums}` : look.word),
        Text({ key: `${key}/state/words`, text: words }),
      ]),
      tracking
        ? headed(`${key}/own`, "The initiative", own)
        : own.length === 0
          ? undefined
          : Group({ key: `${key}/own`, children: own }),
      tracking
        ? headed(`${key}/units`, "Units", [
            ...changed.map(([row, drawn]) => {
              const at = `${key}/units/unit/${row.id}`;
              const subject = rowKey(row, board.place);
              return Card({
                key: at,
                tone: systemTone(systemOf(model, row.system)),
                subject,
                action: select({ keys: [subject] }),
                text: numberedName(row),
                children: changeLines(`${at}/changes`, drawn, board),
              });
            }),
            same.length === 0
              ? undefined
              : lineOf(`${key}/units/none`, [
                  Text({
                    key: `${key}/units/none/words`,
                    text: "Reconciled with no change from the planned impact:",
                  }),
                  ...same.map((row) => unitChoice(`${key}/units/none/unit/${row.id}`, row, board)),
                ]),
          ])
        : undefined,
    ]),
  });
}
//endregion

//region The Tab
/** The Legends the sub-Tab asks for. */
const LEGENDS = Object.freeze([
  "systems",
  "reconciliation",
  "states",
  "runs",
  "reviews",
  "dependencies",
  "marks",
  "references",
]);

/**
 * The sub-Tab Final state.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
export function finalState(board) {
  const { model, weighed } = board;
  const changes = weighed?.changes ?? [];
  const drawn = kept([
    Text({
      key: "final/lede",
      text: "The verdict is never edited to match what was built: every difference lives here.",
    }),
    statementsPart("final/statements", board),
    model.rows.length === 0 ? Text({ key: "final/none", text: noneWords(board) }) : shownRows(board),
    changesPanel(board),
  ]);
  return Tab({
    key: "tab/as-built/final",
    text: "Final state",
    children: [
      ...drawn,
      ...legendsOf("final/legend", drawn, LEGENDS, {
        board,
        waitsOn: [],
        holds: [],
        systems: [...model.rows.map(({ system }) => system), ...changes.map(({ system }) => system?.slug)],
        none: "no system colour",
        apart: changes.some(({ system }) => system === undefined),
      }),
    ],
  });
}
//endregion

//region The inspector
/**
 * The inspector's entries of the statements of what was built, one for each state that has a Pill beside the ShareBar:
 * the state and what it means, how many statements it holds, and those statements Row by Row.
 * @param {Model.Board} board
 * @returns {readonly Types.InspectorEntry[]}  in the order of the states
 */
export function statementEntries(board) {
  const all = statementsOf(board);
  return byState(all).map(([state, held]) => {
    const key = `about/statements/${state}`;
    const look = AS_BUILT[state];
    const rows = [...new Set(held.map(({ row }) => row))];
    const count = `${held.length} of the ${counted(all.length, "statement")}`;
    return Object.freeze({
      subject: statementsKey(state),
      text: `${counted(held.length, "statement")} ${look.word}`,
      children: Object.freeze(
        kept([
          lineOf(`${key}/state`, [pillOf(`${key}/state/pill`, look), captionOf(`${key}/state/meaning`, look.meaning)]),
          Text({
            key: `${key}/count`,
            text: `${count} the As built Cells record, in ${counted(rows.length, "Row")}.`,
          }),
          ...rows.map((row) => {
            const at = `${key}/row/${row.id}`;
            return Group({
              key: at,
              children: kept([
                rowName(`${at}/name`, row, board),
                ...held
                  .filter((one) => one.row === row)
                  .map(({ n, statement }) => {
                    const section = sectionKey(statement.ref, board.refs);
                    return lineOf(`${at}/${n}`, [
                      row.verdict?.numbered === true ? Text({ key: `${at}/${n}/number`, text: `${n}.` }) : undefined,
                      proseGroup(`${at}/${n}/text`, statement.text, board.place),
                      section === undefined
                        ? undefined
                        : Chip({
                            key: `${at}/${n}/section`,
                            subject: section,
                            action: select({ keys: [section] }),
                            text: sectionLabel(statement).text,
                          }),
                    ]);
                  }),
              ]),
            });
          }),
        ]),
      ),
    });
  });
}
//endregion
