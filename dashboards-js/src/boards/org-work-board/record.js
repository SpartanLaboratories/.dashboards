// The Tab Run record of an org work board: the runs of every repository on one clock, and their landings by week. Every
// function here is pure.
import { Tab } from "../../elements/elements.js";
import { clockOf } from "../clock.js";
import { clockItems } from "../runs/items.js";
import { shownState } from "../runs/states.js";
import { repositoriesOf, shownName } from "./places.js";
import { weeksOf } from "./weeks.js";

/** @import { TabElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { Inspected } from "../runs/inspector.js" */
/** @import { OrgWorkBoard } from "./types.js" */
/** @import { Weeks } from "./weeks.js" */

const LEDE =
  "Every run of every repository on one clock, grouped by repository; where no run was active the clock is cut for " +
  "every bar alike.";
const NONE =
  "No repository's run has a step time or a landing date recorded: there is nothing to put on the clock yet.";

/**
 * The Tab Run record: the runs of every repository on one clock, each repository's under its name, then the landings of
 * every repository by week.
 * @param {OrgWorkBoard} model
 * @param {ReadonlyMap<string, Inspected>} boards  what each repository with work-board data is drawn from, by its
 *   <owner>/<name>
 * @param {Weeks} weeks  the board's landings by week
 * @param {Place} place  the place of a display of every repository
 * @returns {TabElement | undefined}  undefined where nothing has landed and no run of an issue without units has a
 *   timed visit
 */
export function recordTab(model, boards, weeks, place) {
  const models = [...boards.values()].map((board) => board.model);
  const stands = models
    .flatMap(({ rows }) => rows)
    .some((row) => shownState(row) === "landed" || (row.chain === undefined && (row.run?.visits.length ?? 0) > 0));
  if (!stands) {
    return undefined;
  }
  const names = new Map(
    repositoriesOf(model).map((repository) => [repository.repo, shownName(repository, model.organization)]),
  );
  const groups = models.map((own) => ({
    key: `repository/${own.repo}`,
    heading: names.get(own.repo) ?? own.repo,
    items: clockItems(own, own.repo),
  }));
  return Tab({
    key: "tab/record",
    text: "Run record",
    children: [
      clockOf(groups, place, { lede: LEDE, none: NONE, opensOnMost: true }),
      weeksOf(weeks, model.organization, place),
    ],
  });
}
