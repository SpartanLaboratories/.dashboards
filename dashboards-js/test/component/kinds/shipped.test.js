// Holds src/kinds/shipped.js: the registry the package ships.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { boardKinds } from "../../../src/kinds/shipped.js";

describe("src/kinds/shipped.js", () => {
  it("ships a frozen registry that holds no kind", () => {
    assert.deepEqual(boardKinds, { kinds: [] });
    assert.ok(Object.isFrozen(boardKinds) && Object.isFrozen(boardKinds.kinds));
  });
});
