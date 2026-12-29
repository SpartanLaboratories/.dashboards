// The Tab As built of an issue's board: the list of its sub-Tabs, each of which holds its display and its Legends. How
// it was built stands on an issue's board alone: a tracking issue's units have their stages and their lines on their
// own boards. Every function here is pure.
import { Tab } from "../../elements/elements.js";
import { consequencesTab } from "./consequences.js";
import { finalState } from "./final-state.js";
import { howItWasBuilt } from "./how-built.js";
import { whoFeelsIt } from "./who.js";

/** @import { TabElement } from "../../elements/types.js" */
/** @import { Board } from "./types.js" */

/**
 * The Tab As built.
 * @param {Board} board
 * @returns {TabElement}  its children its sub-Tabs alone
 */
export function asBuiltTab(board) {
  return Tab({
    key: "tab/as-built",
    text: "As built",
    children: [
      finalState(board),
      whoFeelsIt(board),
      consequencesTab(board),
      ...(board.model.tracking ? [] : [howItWasBuilt(board)]),
    ],
  });
}
