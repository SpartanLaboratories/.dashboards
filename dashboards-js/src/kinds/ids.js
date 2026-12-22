// The ids of the kinds of board, as the package's own copy of the board kinds board-elements/1 and board-index/1 name,
// in their order. The list is frozen and shared; a gating test holds it equal to both schemas'.

/**
 * The board kind ids: the kinds of board a board-elements/1 document's kind and a registry's kinds name. The list is
 * frozen, and every import of it gets the same array.
 * @type {readonly import("./types.js").BoardKindId[]}
 */
export const BOARD_KIND_IDS = Object.freeze(["plan-board", "work-board", "org-work-board"]);
