// The registry of board kinds the package ships. It holds no kind yet: each kind of board is added here, by
// addBoardKind, as its code lands.
import { emptyBoardKinds } from "./registry.js";

/**
 * The registry the package ships, frozen.
 * @type {import("./types.js").BoardKinds}
 */
export const boardKinds = emptyBoardKinds;
