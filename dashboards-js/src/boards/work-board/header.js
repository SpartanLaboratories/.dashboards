// The header of a repository work board: what the board is, when it was made and from what, and its six Tiles. Every
// function here is pure.
import { Text } from "../../elements/elements.js";
import { factGroup, kept, lineOf, momentText } from "../parts.js";
import { tilesOf } from "../runs/tiles.js";
import { counted } from "../words.js";

/** @import { BoardElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { WorkBoard } from "../runs/types.js" */

/**
 * When the board was made and from what, the live view it is, and how recent the tracker's part of it is.
 * @param {WorkBoard} args  the board's model, which gives generated, asOf, tree and live
 * @returns {readonly (BoardElement | undefined)[]}
 */
function factsOf({ generated, asOf, tree, live }) {
  const key = "header/facts";
  const from = tree?.sha === undefined ? undefined : ["from", tree.ref, tree.sha].filter((part) => part !== undefined);
  const each = "each issue's freshest board";
  const { worktrees } = live ?? {};
  const seen = worktrees === undefined ? each : `from ${counted(worktrees, "worktree")}, ${each}`;
  return [
    factGroup(`${key}/generated`, "generated", [
      generated === undefined ? undefined : momentText(`${key}/generated/at`, generated),
      from === undefined ? undefined : Text({ key: `${key}/generated/from`, text: from.join(" ") }),
    ]),
    live === undefined
      ? undefined
      : factGroup(`${key}/live`, "live view", [Text({ key: `${key}/live/from`, text: seen })]),
    asOf === undefined
      ? undefined
      : factGroup(`${key}/tracker`, "tracker as of", [momentText(`${key}/tracker/at`, asOf)]),
  ];
}

/**
 * The header of a board.
 * @param {WorkBoard} model
 * @param {Place} place
 * @returns {readonly BoardElement[]}  what the board is, its facts, and its Tiles
 */
export function headerOf(model, place) {
  const does = "where each is, what it depends on, what it blocks or enables";
  return kept([
    Text({ key: "header/function", text: `Every planning and development run in ${model.repo}: ${does}.` }),
    lineOf("header/facts", factsOf(model)),
    lineOf("header/tiles", tilesOf([model], counted(model.roadmap.length, "tracking issue"), place)),
  ]);
}
