// The registry of board kinds the package ships. It holds the repository work board and the org work board; a further
// kind of board is added here, by addBoardKind.
import { orgWorkBoard } from "../boards/org-work-board/kind.js";
import { workBoard } from "../boards/work-board/kind.js";
import { addBoardKind, emptyBoardKinds } from "./registry.js";

/**
 * The registry the package ships, frozen.
 * @type {import("./types.js").BoardKinds}
 */
export const boardKinds = addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard);
