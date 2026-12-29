// The repository work board as a kind of board: it makes a board's data, board.json of the schema work-board/1, into
// the tree a renderer draws, or gives what is wrong with the data. It is pure: the same data gives the same tree
// wherever the code runs, and it changes nothing of its argument and throws for no JSON value.
import { boardElements } from "../../elements/board.js";
import { ruleProblem } from "../../elements/problem.js";
import { failure, success } from "../../kinds/outcome.js";
import { flowModel } from "../flow.js";
import { boardAction, repoName } from "../links.js";
import { footerLines, kept } from "../parts.js";
import { MAX_LEVELS, readFirst } from "../reading.js";
import { systemsLegend } from "../systems.js";
import { waitsGraph } from "../waits.js";
import { forestOf } from "../runs/forest.js";
import { inspectorOf } from "../runs/inspector.js";
import { flowItems } from "../runs/items.js";
import { readWorkBoard } from "../runs/read.js";
import { blockingTab, issueNodes } from "../runs/waits.js";
import { contextPanel } from "./context.js";
import { headerOf } from "./header.js";
import { recordTab } from "./record.js";
import { FLOW, runsTab } from "./runs.js";

/** @import { BoardKind, Outcome } from "../../kinds/types.js" */
/** @import { Tree } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "../runs/types.js" */

// What this board says of its waits.
const WAITS_WORDS = Object.freeze({
  lede: "The open issues something waits on, ranked by how many wait on each, directly or through others.",
  none: "Nothing open on this board has anything waiting on it.",
});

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
 * @returns {Outcome<Tree>}  a success with the tree, or a failure: with every problem of the reading, data-document for
 *   no document or one of another schema, field-required, field-type, field-form or entry-once for data at fault; or,
 *   for data that reads with no problem, with tree-depth alone where its issues nest deeper than 32 levels
 */
function makeTree(documents) {
  const read = readFirst(documents, readWorkBoard);
  if (!read.success) {
    return read;
  }
  const model = read.value;
  const forest = forestOf(model);
  if (forest === undefined) {
    return failure([ruleProblem("tree-depth", "/rows", `must nest no deeper than ${MAX_LEVELS} levels`)]);
  }
  const place = placeOf(model);
  const flow = flowModel(flowItems(model.rows), model.generated?.day ?? model.asOf?.day);
  const graph = waitsGraph(issueNodes([model], place));
  const path = model.live === undefined ? "docs/plans/board.json" : "docs/plans/.live/board.json";
  // The systems the Rows and the Context are drawn in the colours of.
  const slugs = [...model.rows.filter((row) => !row.systemArchived), ...model.unscheduled].map(({ system }) => system);
  const archived = model.rows.some(({ systemArchived }) => systemArchived);
  return success(
    boardElements({
      kind: "work-board",
      title: `${repoName(model.repo)} · repository work board`,
      header: headerOf(model, place),
      tabs: kept([
        runsTab(model, forest, flow, place),
        recordTab(model, place),
        blockingTab([model], graph, place, WAITS_WORDS),
      ]),
      inspector: inspectorOf([{ model, forest, place, flow, setting: FLOW }], graph, place),
      legends: kept([systemsLegend("legend/systems", model, slugs, archived)]),
      footer: [contextPanel(model, place), ...footerLines(path)],
    }),
  );
}

/**
 * The repository work board's kind. It reads the schema work-board/1, and its makeTree gives the tree of the first
 * document, or the problems of it.
 * @type {BoardKind}
 */
export const workBoard = Object.freeze({
  id: "work-board",
  schemas: Object.freeze(["work-board/1"]),
  makeTree,
});
