// The header of an org work board: what the board is, when it was made and from what, which repositories and
// organizations it reads, and its six Tiles. Every function here is pure.
import { Text } from "../../elements/elements.js";
import { factGroup, kept, lineOf, momentText } from "../parts.js";
import { tilesOf } from "../runs/tiles.js";
import { counted, joined } from "../words.js";
import { repositoriesOf } from "./places.js";

/** @import { BoardElement } from "../../elements/types.js" */
/** @import { Place } from "../parts.js" */
/** @import { OrgWorkBoard } from "./types.js" */

/**
 * When the board was made, the live view it is, and the repositories and the organizations it reads.
 * @param {OrgWorkBoard} model
 * @returns {readonly (BoardElement | undefined)[]}
 */
function factsOf(model) {
  const key = "header/facts";
  const repositories = repositoriesOf(model);
  const read = repositories.filter(({ board }) => board !== undefined);
  const live = read.filter(({ source }) => source?.view === "live").length;
  const none = repositories.length - read.length;
  const organizations = model.organizations.map(({ owner, parent }) =>
    parent === undefined ? owner : `${owner} (sub-organization)`,
  );
  return [
    model.generated === undefined
      ? undefined
      : factGroup(`${key}/generated`, "generated", [momentText(`${key}/generated/at`, model.generated)]),
    model.live
      ? factGroup(`${key}/live`, "live view", [
          Text({ key: `${key}/live/from`, text: `${live} of ${read.length} repositories read from their live view` }),
        ])
      : undefined,
    factGroup(`${key}/repositories`, "repositories", [
      Text({
        key: `${key}/repositories/count`,
        text: `${repositories.length} · ${read.length} with work-board data, ${none} with none`,
      }),
    ]),
    factGroup(`${key}/organizations`, "organizations", [
      Text({ key: `${key}/organizations/names`, text: joined([model.organization, ...organizations]) }),
    ]),
  ];
}

/**
 * The header of a board.
 * @param {OrgWorkBoard} model
 * @param {Place} place  the place of a display of every repository
 * @returns {readonly BoardElement[]}  what the board is, its facts, and its Tiles
 */
export function headerOf(model, place) {
  const { organization, organizations } = model;
  const more = organizations.length === 0 ? "" : ` and of ${organizations.map(({ owner }) => owner).join(", ")}`;
  const does = "where each is, what it depends on, what it blocks or enables";
  const boards = repositoriesOf(model).flatMap(({ board }) => (board === undefined ? [] : [board.model]));
  const tracking = boards.reduce((sum, { roadmap }) => sum + roadmap.length, 0);
  const note = `${counted(tracking, "tracking issue")} in ${counted(boards.length, "repository", "repositories")}`;
  return kept([
    Text({
      key: "header/function",
      text: `Every planning and development run across the repositories of ${organization}${more}: ${does}.`,
    }),
    lineOf("header/facts", factsOf(model)),
    lineOf("header/tiles", tilesOf(boards, note, place)),
  ]);
}
