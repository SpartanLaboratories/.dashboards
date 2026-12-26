// What stands under the Tabs of a repository work board: the Context, three Cards of its roadmap, its open issues on no
// roadmap and its documents. Every function here is pure.
import { openFile } from "../../elements/actions.js";
import { Card, Group, Panel, Text } from "../../elements/elements.js";
import { grid } from "../../elements/placements.js";
import { fileAction } from "../links.js";
import { kept } from "../parts.js";
import { boardLines, countLine, documentLine, roadmapLines, unscheduledLines } from "../runs/context.js";
import { counted } from "../words.js";

/** @import { BoardElement, PanelElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "../runs/types.js" */

//region The Cards
/**
 * The Card of the roadmap: each of its entries and the issues it lists, with their state on the tracker.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement}
 */
function roadmapCard(model, place) {
  const key = "context/roadmap";
  const entries = roadmapLines(key, model, place);
  const none = Text({ key: `${key}/none`, text: "No tracking issue is open." });
  return Card({
    key,
    text: "Roadmap",
    children: kept([
      countLine(key, counted(model.roadmap.length, "item"), model.asOf),
      ...(entries.length === 0 ? [none] : entries),
    ]),
  });
}

/**
 * The Card of the open issues on no roadmap, each with its system's colour and its labels.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {BoardElement}
 */
function unscheduledCard(model, place) {
  const key = "context/unscheduled";
  const issues = unscheduledLines(key, model, place);
  const none = Text({ key: `${key}/none`, text: "Every open issue sits on a roadmap item." });
  return Card({
    key,
    text: "Unscheduled issues",
    children: kept([
      countLine(key, `${issues.length} open`, model.asOf),
      ...(issues.length === 0 ? [none] : issues),
    ]),
  });
}

/**
 * The Card of the documents: the repository's state board, the README of its plans, and each issue board.
 * @param {WorkBoard} args  the board's model, which gives rows, links and live
 * @param {Place} place
 * @returns {BoardElement}
 */
function documentsCard({ rows, links, live }, place) {
  const key = "context/documents";
  /** @param {string | undefined} address @param {string} path */
  const actionOf = (address, path) => {
    if (links === undefined) {
      // A board written before its data named the two has them at their old places.
      return openFile({ path });
    }
    return address === undefined ? undefined : fileAction(address, live !== undefined);
  };
  const board = actionOf(links?.repoBoard, "docs/dashboards/index.html");
  const readme = actionOf(links?.readme, "docs/plans/README.md");
  return Card({
    key,
    text: "Plans and documents",
    children: kept([
      documentLine(`${key}/state-board`, "Repository state board", board, "the repository as built"),
      documentLine(`${key}/readme`, "docs/plans/README.md", readme, "how to read an issue board"),
      ...boardLines(key, rows.filter((row) => row.board !== undefined), place),
    ]),
  });
}
//endregion

/**
 * The Context: its three Cards.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {PanelElement}
 */
export function contextPanel(model, place) {
  const cards = [roadmapCard(model, place), unscheduledCard(model, place), documentsCard(model, place)];
  return Panel({
    key: "context",
    text: "Context",
    children: [Group({ key: "context/cards", place: grid({ columns: 3 }), children: cards })],
  });
}
