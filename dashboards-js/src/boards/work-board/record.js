// The Tab Run record of a repository work board: which of its landed runs stand side by side, grouped by the issue each
// is part of in the order they landed, and what the board says of them; and below them the runs on one clock. Every
// function here is pure.
import { Tab } from "../../elements/elements.js";
import { clockOf } from "../clock.js";
import { landedRunsOf } from "../landed-runs.js";
import { table } from "../looks.js";
import { VERDICTS } from "../reviews.js";
import { timeOf } from "../run.js";
import { byNumber, parentsOf } from "../runs/forest.js";
import { clockItems, lookIn } from "../runs/items.js";
import { asIssue } from "../runs/row.js";
import { rowStatus } from "../runs/states.js";

/** @import { TabElement } from "../../elements/types.js" */
/** @import { RunGroup } from "../landed-runs.js" */
/** @import { Issue, Place } from "../parts.js" */
/** @import { Verdict } from "../reviews.js" */
/** @import * as Model from "../runs/types.js" */

//region The runs
/**
 * The title of an issue the runs are part of.
 * @param {Model.WorkBoard} args  the board's model, which gives rows, roadmap and groups
 * @param {number} number
 * @returns {string | undefined}  its Row's, else its roadmap entry's, else that of an item of the board's own
 *   repository, else its group's
 */
function parentTitle({ rows, roadmap, groups }, number) {
  /** @param {readonly { readonly issue?: number; readonly title?: string; readonly repo?: string }[]} issues */
  const titleIn = (issues) =>
    issues.find(({ issue, repo, title }) => issue === number && repo === undefined && title !== undefined)?.title;
  return titleIn(rows) ?? titleIn(roadmap) ?? titleIn(roadmap.flatMap(({ items }) => items)) ?? titleIn(groups);
}

/**
 * The landed runs of a board, grouped by the issue each is part of, and those with no record.
 * @param {Model.WorkBoard} model
 * @returns {{ readonly groups: readonly RunGroup[]; readonly missing: readonly Issue[] }}  the runs of a group in the
 *   order they landed, and the groups by their first run, the group of the runs that are part of no issue under the
 *   key none and each other under its issue's identity; missing, the landed Rows with a board, no chain and no run
 */
export function landedRuns(model) {
  const parentOf = parentsOf(model);
  const landed = model.rows
    .map((row, index) => ({ row, order: row.order ?? index }))
    .filter(({ row }) => rowStatus(row) === "landed");
  /**
   * A landed run as it is ordered: at, when it landed, in whole seconds from 1970, left out where no day is recorded.
   * @typedef {{
   *   readonly row: Model.Row;
   *   readonly run: Model.Run;
   *   readonly order: number;
   *   readonly at?: number;
   * }} At
   */
  /** @type {Map<number | undefined, At[]>} */
  const byParent = new Map();
  for (const { row, order } of landed) {
    const { run } = row;
    if (run === undefined) {
      continue;
    }
    // A landing with a day alone stands at the start of that day.
    const at = timeOf(run.merged ?? row.landed?.date, 0);
    const parent = parentOf(row.issue);
    const held = byParent.get(parent) ?? [];
    held.push({ row, run, order, ...(at === undefined ? {} : { at }) });
    byParent.set(parent, held);
  }
  const groups = [...byParent]
    .map(([parent, entries]) => {
      const above = parent === undefined ? undefined : parentOf(parent);
      const placed = entries.sort((a, b) => byNumber(a.at, b.at) || a.order - b.order || a.row.issue - b.row.issue);
      return {
        first: placed[0]?.at,
        group: {
          key: parent === undefined ? "none" : `#${parent}`,
          heading:
            parent === undefined
              ? "Not part of a tracking issue"
              : { number: parent, title: parentTitle(model, parent) },
          ...(above === undefined || above === parent ? {} : { partOf: above }),
          entries: placed.map(({ row, run }) => ({
            ...asIssue(row),
            label: `#${row.issue}`,
            run,
            landed: row.landed?.date,
            lookOf: lookIn(row),
          })),
        },
      };
    })
    .sort((a, b) => byNumber(a.first, b.first))
    .map(({ group }) => group);
  const missing = landed
    .map(({ row }) => row)
    .filter(({ board, chain, run }) => board !== undefined && chain === undefined && run === undefined)
    .map(asIssue);
  return { groups, missing };
}
//endregion

//region What the board says of them
/** @type {Readonly<Record<Verdict, string>>} */
const VERDICT_MEANINGS = Object.freeze({
  approved: "a review's verdict, by its Quality Review number",
  "changes-requested": "a review's verdict, by its Quality Review number",
  running: "the review running now",
  none: "a review recorded as running on a landed run: no verdict on record",
});

/** The verdicts as the Legend of the landed runs explains them. */
const RECORD_VERDICTS = table({
  approved: { ...VERDICTS.approved, meaning: VERDICT_MEANINGS.approved },
  "changes-requested": { ...VERDICTS["changes-requested"], meaning: VERDICT_MEANINGS["changes-requested"] },
  running: { ...VERDICTS.running, meaning: VERDICT_MEANINGS.running },
  none: { ...VERDICTS.none, meaning: VERDICT_MEANINGS.none },
});

/** What this board says of its landed runs. */
const RECORD_SETTING = Object.freeze({
  verdicts: RECORD_VERDICTS,
  unrecorded: "with no run record in this board's data",
});
//endregion

// What this board says of its clock.
const CLOCK_WORDS = Object.freeze({
  lede:
    "Every run on one clock, a bar each, a segment per visit; where no run was active the clock is cut for every bar " +
    "alike.",
  none: "No run on this board has a step time or a landing date recorded: there is nothing to put on the clock yet.",
  opensOnMost: false,
});

/**
 * The Tab Run record.
 * @param {Model.WorkBoard} model
 * @param {Place} place
 * @returns {TabElement | undefined}  undefined where no landed issue has a run's record and no run of an issue without
 *   units has a timed visit
 */
export function recordTab(model, place) {
  const stands = model.rows.some(
    (row) =>
      row.run !== undefined &&
      (rowStatus(row) === "landed" || (row.chain === undefined && row.run.visits.length > 0)),
  );
  return stands
    ? Tab({
        key: "tab/record",
        text: "Run record",
        children: [
          ...landedRunsOf(landedRuns(model), RECORD_SETTING, place),
          clockOf([{ key: "runs", items: clockItems(model) }], place, CLOCK_WORDS),
        ],
      })
    : undefined;
}
