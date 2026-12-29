// The issue board as a kind of board: it makes the data of an issue's board, plan.json of the schema plan-board/1, into
// the tree a renderer draws, or gives what is wrong with the data. It draws the header with the run; the Tabs Design,
// Timeline, Decisions, As built and Tests, and on a tracking issue's board Landing Order and, where a landed run is
// recorded, a run has a timed visit or a unit the figure counts has a filing day, Run record; the inspector; the
// systems' Legend; and a footer that begins with the Context. The HTML board's Tab Source is not among them. It is
// pure: the same data gives the same tree wherever the code runs, and it changes nothing of its argument and throws
// for no JSON value.
import { boardElements } from "../../elements/board.js";
import { success } from "../../kinds/outcome.js";
import { repoName } from "../links.js";
import { captionOf, footerLines, kept } from "../parts.js";
import { readFirst } from "../reading.js";
import { systemsLegend } from "../systems.js";
import { asBuiltTab } from "./as-built-tab.js";
import { chainOf } from "./chain.js";
import { classesOf } from "./classes.js";
import { contextPanel } from "./context.js";
import { decisionsTab } from "./decisions-tab.js";
import { designTab } from "./design.js";
import { linesOf } from "./footprint.js";
import { headerOf } from "./header.js";
import { weighedOf } from "./impact.js";
import { inspectorOf } from "./inspector.js";
import { landingOrderTab } from "./landing-order.js";
import { readPlanBoard } from "./read.js";
import { recordTab } from "./record-tab.js";
import { referencesOf } from "./references.js";
import { standingOf } from "./standing.js";
import { testsTab } from "./tests-tab.js";
import { timelineTab } from "./timeline-tab.js";
import { timelineOf } from "./timeline.js";

/** @import { BoardKind, Outcome } from "../../kinds/types.js" */
/** @import { Tree } from "../../elements/types.js" */
/** @import { Board, PlanBoard } from "./types.js" */

/**
 * A board with what several of its displays read, derived once: where it stands, where its addresses lead, its test
 * classes, a tracking board's chain of units, what its consequences come to and the lines its change touched.
 * @param {PlanBoard} model
 * @returns {Board}
 */
function boardOf(model) {
  const standing = standingOf(model);
  const refs = referencesOf(model, model.folder);
  /** @type {Board} */
  const board = Object.freeze({ model, standing, place: refs.place, refs, classes: classesOf(model) });
  const chain = model.tracking ? chainOf(board) : undefined;
  const weighed = weighedOf(model, standing, chain);
  const lines = linesOf(model, refs);
  return Object.freeze({
    ...board,
    ...(chain === undefined ? {} : { chain }),
    ...(weighed === undefined ? {} : { weighed }),
    ...(lines === undefined ? {} : { lines }),
  });
}

/**
 * Makes a board's tree from its data.
 * @param {readonly unknown[]} documents  the board's data documents, parsed; only the first is read
 * @returns {Outcome<Tree>}  a success with the tree, or a failure with every problem of the reading: data-document for
 *   no document or one of another schema, and field-required, field-type, field-form, entry-once or tree-depth for data
 *   at fault
 */
function makeTree(documents) {
  const read = readFirst(documents, readPlanBoard);
  if (!read.success) {
    return read;
  }
  const model = read.value;
  const board = boardOf(model);
  const { folder, issue, repo, rows, systems } = model;
  const slugs = [...systems.map(({ slug }) => slug), ...rows.map(({ system }) => system)];
  const archived = systems.some(({ status }) => status === "archived");
  return success(
    boardElements({
      kind: "plan-board",
      title: `${repoName(repo)} · #${issue} issue board`,
      header: headerOf(board),
      tabs: kept([
        designTab(board),
        timelineTab(board, timelineOf(model, board.standing)),
        decisionsTab(board),
        asBuiltTab(board),
        testsTab(board),
        model.tracking ? landingOrderTab(board) : undefined,
        recordTab(board),
      ]),
      inspector: inspectorOf(board),
      legends: kept([systemsLegend("legend/systems", model, slugs, archived)]),
      footer: [
        contextPanel(board),
        ...footerLines(`${folder}/plan.json`),
        ...kept([captionOf("footer/columns", "Columns 1 to 3 are written once; column 4 records every difference.")]),
      ],
    }),
  );
}

/**
 * The issue board's kind, the board of one issue. It reads the schema plan-board/1, and its makeTree gives the tree of
 * the first document, or the problems of it.
 * @type {BoardKind}
 */
export const planBoard = Object.freeze({
  id: "plan-board",
  schemas: Object.freeze(["plan-board/1"]),
  makeTree,
});
