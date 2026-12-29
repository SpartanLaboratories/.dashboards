// The org work board as a kind of board: it makes a board's data, board.json of the schema org-work-board/1 or
// org-work-board/2, into the tree a renderer draws, or gives what is wrong with the data. It is pure: the same data
// gives the same tree wherever the code runs, and it changes nothing of its argument and throws for no JSON value.
import { boardElements } from "../../elements/board.js";
import { success } from "../../kinds/outcome.js";
import { footerLines, kept } from "../parts.js";
import { readFirst } from "../reading.js";
import { inspectorOf } from "../runs/inspector.js";
import { blockingTab, issueNodes } from "../runs/waits.js";
import { waitsGraph } from "../waits.js";
import { contextPanel } from "./context.js";
import { headerOf } from "./header.js";
import { boardsOf, placeOf } from "./places.js";
import { SCHEMAS, readOrgBoard } from "./read.js";
import { recordTab } from "./record.js";
import { repositoriesTab } from "./repositories.js";
import { weekEntries, weeksModel } from "./weeks.js";

/** @import { BoardKind, Outcome } from "../../kinds/types.js" */
/** @import { Tree } from "../../elements/types.js" */

// What this board says of its waits.
const WAITS_WORDS = Object.freeze({
  lede: "The open issues something waits on, across the repositories, ranked by how many wait on each.",
  none: "Nothing open on this board has anything waiting on it, in any repository.",
});

/**
 * Makes a board's tree from its data.
 * @param {readonly unknown[]} documents  the board's data documents, parsed; only the first is read
 * @returns {Outcome<Tree>}  a success with the tree, or a failure with every problem of the reading: data-document for
 *   no document or one of another schema, field-required, field-type, field-form or entry-once for data at fault, and
 *   tree-depth for issues nested deeper than 32 levels in a repository whose own data reads with no problem
 */
function makeTree(documents) {
  const read = readFirst(documents, readOrgBoard);
  if (!read.success) {
    return read;
  }
  const model = read.value;
  const place = placeOf(model);
  const boards = boardsOf(model, place);
  const drawn = [...boards.values()];
  const models = drawn.map((board) => board.model);
  const graph = waitsGraph(issueNodes(models, place));
  const weeks = weeksModel(model);
  const path = `docs/plans/${model.live ? ".live/" : ""}org-work-board/board.json`;
  return success(
    boardElements({
      kind: "org-work-board",
      title: `${model.organization} · org work board`,
      header: headerOf(model, place),
      tabs: kept([
        repositoriesTab(model, boards),
        recordTab(model, boards, weeks, place),
        blockingTab(models, graph, place, WAITS_WORDS),
      ]),
      inspector: [...inspectorOf(drawn, graph, place), ...weekEntries(weeks, model.organization, place)],
      legends: [],
      footer: [contextPanel(model, boards), ...footerLines(path)],
    }),
  );
}

/**
 * The org work board's kind. It reads the schemas org-work-board/1 and org-work-board/2, and its makeTree gives the
 * tree of the first document, or the problems of it.
 * @type {BoardKind}
 */
export const orgWorkBoard = Object.freeze({ id: "org-work-board", schemas: SCHEMAS, makeTree });
