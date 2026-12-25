// Holds src/kinds/shipped.js: the registry the package ships.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { workBoard } from "../../../src/boards/work-board/kind.js";
import { boardKinds } from "../../../src/kinds/shipped.js";

describe("src/kinds/shipped.js", () => {
  it("ships a frozen registry that holds the work board", () => {
    assert.ok(Object.isFrozen(boardKinds) && Object.isFrozen(boardKinds.kinds));
    assert.deepEqual(boardKinds.kinds, [workBoard]);
  });
});
