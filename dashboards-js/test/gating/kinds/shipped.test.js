// Holds src/kinds/shipped.js to the contract: the registry the package ships is frozen, and each kind it holds has a
// board kind id of board-elements/1, once, and is one addBoardKind takes, added in its order to the empty registry.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { addBoardKind, emptyBoardKinds } from "../../../src/kinds/registry.js";
import { boardKinds } from "../../../src/kinds/shipped.js";
import { readSchema } from "../contract/support.js";

describe("src/kinds/shipped.js", () => {
  it("ships a frozen registry whose kinds have the contract's ids and are each a kind addBoardKind takes", () => {
    assert.ok(Object.isFrozen(boardKinds) && Object.isFrozen(boardKinds.kinds));
    /** @type {readonly string[]} */
    const ids = readSchema("board-elements").properties?.kind?.enum ?? [];
    for (const each of boardKinds.kinds) {
      assert.ok(ids.includes(each.id), `${each.id} is a board kind id of board-elements/1`);
    }
    const rebuilt = boardKinds.kinds.reduce((built, each) => addBoardKind(built, { ...each }), emptyBoardKinds);
    assert.deepStrictEqual(rebuilt, boardKinds);
  });
});
