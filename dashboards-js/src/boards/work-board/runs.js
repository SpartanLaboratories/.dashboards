// The Tab Runs of a repository work board: the issues filed and landed day by day, then every issue as a tree of its
// sub-issue chain with the Legends of what the tree drew. Every function here is pure.
import { Tab, Text } from "../../elements/elements.js";
import { LARGE_FRAME, dayKey, flowOf } from "../flow.js";
import { kept } from "../parts.js";
import { ISSUE_FLOW } from "../runs/items.js";
import { runsOf } from "../runs/tree.js";

/** @import { TabElement } from "../../elements/types.js" */
/** @import { Flow, FlowSetting } from "../flow.js" */
/** @import { Place } from "../parts.js" */
/** @import { Forest } from "../runs/forest.js" */
/** @import { WorkBoard } from "../runs/types.js" */

const LEDE = "Regenerated at each landing, so it may lag; a run's live state is on its own board.";
const LIVE_LEDE =
  "Each run read from its freshest board across the worktrees; regenerated at every event, never committed.";

/** What the board's one figure of its flow is drawn with. @type {FlowSetting} */
export const FLOW = Object.freeze({
  key: "flow",
  about: "about",
  dayKey,
  frame: LARGE_FRAME,
  lede: () =>
    "The issues on this board, filed and landed, day by day: the band between the two lines is the work still open.",
  none: "No issue on this board has a recorded filing date: there is nothing to draw yet.",
  kicker: "issues on this board · one day",
  ...ISSUE_FLOW,
});

/**
 * The Tab Runs.
 * @param {WorkBoard} model
 * @param {Forest} forest  the board's issue tree
 * @param {Flow} flow  the board's flow, whose figure a board with no Row does not show
 * @param {Place} place
 * @returns {TabElement}
 */
export function runsTab(model, forest, flow, place) {
  const heading = "Every run, as a tree of its sub-issue chain in landing order, then the rest by age";
  return Tab({
    key: "tab/runs",
    text: "Runs",
    children: kept([
      Text({ key: "runs/heading", text: heading, role: "heading" }),
      Text({ key: "runs/lede", text: model.live === undefined ? LEDE : LIVE_LEDE }),
      model.rows.length === 0 ? undefined : flowOf(flow, FLOW, place),
      ...runsOf(model, forest, place),
    ]),
  });
}
