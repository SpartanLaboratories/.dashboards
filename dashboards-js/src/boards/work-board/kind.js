// The repository work board as a kind of board: it makes a board's data, board.json of the schema work-board/1, into
// the tree a renderer draws, or gives what is wrong with the data. It is pure: the same data gives the same tree
// wherever the code runs, and it changes nothing of its argument and throws for no JSON value.
import { boardElements } from "../../elements/board.js";
import { ruleProblem } from "../../elements/problem.js";
import { describeReceived } from "../../elements/refusal.js";
import { failure, success } from "../../kinds/outcome.js";
import { boardAction, repoName } from "../links.js";
import { kept } from "../parts.js";
import { contextPanel, footerLine, systemsLegend } from "./context.js";
import { MAX_LEVELS, forestOf } from "./forest.js";
import { headerOf } from "./header.js";
import { inspectorOf } from "./inspector.js";
import { readWorkBoard } from "./read.js";
import { recordTab } from "./record.js";
import { runsTab } from "./runs.js";
import { blockingTab, waitsGraph } from "./waits.js";

/** @import { BoardKind, Outcome } from "../../kinds/types.js" */
/** @import { Tree } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "./types.js" */

/**
 * The place of a board's own Rows: their keys begin with runs/, their numbers stand in the board's repository, and an
 * issue's board is the one its Row names.
 * @param {WorkBoard} model
 * @returns {Place}
 */
export function placeOf(model) {
  const boards = new Map(model.rows.map(({ issue, board }) => [issue, board]));
  return Object.freeze({
    prefix: "runs/",
    repo: model.repo,
    /** @type {Place["boardOf"]} */
    boardOf: (number, repo) => {
      const board = repo === undefined || repo === model.repo ? boards.get(number) : undefined;
      return board === undefined ? undefined : boardAction(board, model.repo, model.live !== undefined);
    },
  });
}

/**
 * Makes a board's tree from its data.
 * @param {readonly unknown[]} documents  the board's data documents, parsed; only the first is read
 * @returns {Outcome<Tree>}  a success with the tree, or a failure with every problem found: data-document for no
 *   document or one of another schema, field-required, field-type, field-form or entry-once for data at fault, and
 *   tree-depth for issues nested deeper than 32 levels
 */
function makeTree(documents) {
  if (!Array.isArray(documents) || documents.length === 0) {
    const message = `must be a list that holds the board's data. Received ${describeReceived(documents)}`;
    return failure([ruleProblem("data-document", "", message)]);
  }
  const read = readWorkBoard(documents[0]);
  if (!read.success) {
    return read;
  }
  const model = read.value;
  const forest = forestOf(model);
  if (forest === undefined) {
    return failure([ruleProblem("tree-depth", "/rows", `must nest no deeper than ${MAX_LEVELS} levels`)]);
  }
  const place = placeOf(model);
  return success(
    boardElements({
      kind: "work-board",
      title: `${repoName(model.repo)} · repository work board`,
      header: headerOf(model, place),
      tabs: kept([runsTab(model, forest, place), recordTab(model, place), blockingTab(model, place)]),
      inspector: inspectorOf(model, forest, waitsGraph(model), place),
      legends: kept([systemsLegend(model)]),
      footer: [contextPanel(model, place), ...footerLine(model)],
    }),
  );
}

/**
 * The repository work board's kind.
 * @type {BoardKind}
 */
export const workBoard = Object.freeze({
  id: "work-board",
  schemas: Object.freeze(["work-board/1"]),
  makeTree,
});
