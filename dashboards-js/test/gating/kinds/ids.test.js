// Holds src/kinds/ids.js to the contract: the board kind ids are the enum of the top level's kind in board-elements/1
// and of a board's kind in board-index/1, in their order.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BOARD_KIND_IDS } from "../../../src/kinds/ids.js";
import { readSchema } from "../contract/support.js";

describe("src/kinds/ids.js", () => {
  it("equals the enum of the top level's kind in board-elements/1, in order", () => {
    assert.deepEqual(BOARD_KIND_IDS, readSchema("board-elements").properties?.kind?.enum);
  });

  it("equals the enum of a board's kind in board-index/1, in order, frozen", () => {
    assert.deepEqual(BOARD_KIND_IDS, readSchema("board-index").$defs?.board?.properties?.kind?.enum);
    assert.ok(Object.isFrozen(BOARD_KIND_IDS));
  });
});
