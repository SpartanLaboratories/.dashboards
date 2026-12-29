// The Tab Decisions of an issue's board: every option of every Row by the verdict it got, behind a filter that holds
// one Tab for all of them and one for each verdict some option has, so that every selection stands in the document.
// An option whose verdict is left out, or is one no table knows, stands under the Tab for all alone. Every function
// here is pure.
import { select } from "../../elements/actions.js";
import { CodeLabel, Group, Row, Tab, Text } from "../../elements/elements.js";
import { known, namesOf } from "../looks.js";
import { cellOf, kept, proseGroup, titleWords } from "../parts.js";
import { systemOf, systemTone } from "../systems.js";
import { legendsOf } from "./legends.js";
import { optionKey, referenceOf } from "./references.js";
import { optionPill } from "./row-parts.js";
import { OPTION_STATES } from "./states.js";

/** @import * as Types from "../../elements/types.js" */
/** @import * as Model from "./types.js" */

/**
 * An option with the Row it stands in and the verdict its data names, where a table knows it: undefined for a verdict
 * that is left out or that no table knows. The option then stands under the Tab for all alone, though its Pill reads
 * declined.
 * @typedef {{
 *   readonly row: Model.Row;
 *   readonly option: Model.Option;
 *   readonly verdict: keyof typeof OPTION_STATES | undefined;
 * }} Decided
 */

/**
 * An option as a Row of one Tab of the filter, which chooses it: the Row it stands in, what it is, its verdict, why,
 * and where it is from.
 * @param {string} tab  the Tab's name
 * @param {Decided} decided
 * @param {Model.Board} board
 * @returns {Types.RowElement}
 */
function optionRow(tab, { option, row }, { model, place, refs }) {
  const key = `decisions/shown/${tab}/option/${row.id}/${option.id}`;
  const chosen = optionKey(row, option);
  const { name, signature, source, summary, why, wins } = option;
  return Row({
    key,
    tone: systemTone(systemOf(model, row.system)),
    subject: chosen,
    action: select({ keys: [chosen] }),
    text: titleWords(name) ?? option.id,
    children: kept([
      cellOf(`${key}/row`, "Row", [Text({ key: `${key}/row/name`, text: titleWords(row.name) ?? row.id })]),
      cellOf(`${key}/option`, "Option", [
        proseGroup(`${key}/option/name`, name, place),
        signature === undefined ? undefined : CodeLabel({ key: `${key}/option/signature`, text: signature }),
        proseGroup(`${key}/option/summary`, summary, place),
      ]),
      cellOf(`${key}/verdict`, "Verdict", [optionPill(`${key}/verdict/pill`, row, option)]),
      cellOf(`${key}/why`, "Why", [
        proseGroup(`${key}/why/text`, why, place),
        proseGroup(`${key}/why/wins`, wins === undefined ? undefined : `Would have won if: ${wins}`, place),
      ]),
      cellOf(`${key}/source`, "Source", referenceOf(`${key}/source/ref`, source, refs)),
    ]),
  });
}

/**
 * The Tab Decisions, with one line of words in place of the filter where no option is recorded.
 * @param {Model.Board} board
 * @returns {Types.TabElement}
 */
export function decisionsTab(board) {
  /** @type {readonly Decided[]} */
  const options = board.model.rows.flatMap((row) =>
    row.options.map((option) => ({ row, option, verdict: known(OPTION_STATES, option.verdict) })),
  );
  /** @param {string} name @param {readonly Decided[]} held */
  const tabOf = (name, held) =>
    Tab({
      key: `decisions/shown/${name}`,
      text: `${name} ${held.length}`,
      children: held.map((decided) => optionRow(name, decided, board)),
    });
  const byVerdict = namesOf(OPTION_STATES).flatMap((name) => {
    const held = options.filter(({ verdict }) => verdict === name);
    return held.length === 0 ? [] : [tabOf(name, held)];
  });
  const shown =
    options.length === 0
      ? Text({ key: "decisions/none", text: "no options recorded yet" })
      : Group({ key: "decisions/shown", children: [tabOf("all", options), ...byVerdict] });
  return Tab({
    key: "tab/decisions",
    text: "Decisions",
    children: [
      Text({
        key: "decisions/lede",
        text: "Declined options stay on record: a later plan argues against them before reopening a question.",
      }),
      shown,
      ...legendsOf("decisions/legend", [shown], ["systems", "options"], {
        board,
        waitsOn: [],
        holds: [],
        systems: options.map(({ row }) => row.system),
        none: "no system colour",
      }),
    ],
  });
}
