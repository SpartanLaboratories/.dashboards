// Holds that src/kinds/registry.js is pure: the same registry and kind give equal registries that are not the same
// object, the lookups give the same kind each time, and neither argument is changed, each compared with a copy made
// apart.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ruleProblem } from "../../../src/elements/problem.js";
import { failure } from "../../../src/kinds/outcome.js";
import {
  addBoardKind,
  boardKindById,
  boardKindOfDocument,
  emptyBoardKinds,
} from "../../../src/kinds/registry.js";

/** @typedef {import("../../../src/kinds/types.js").BoardKind} BoardKind */

const makeTree = () => failure([ruleProblem("unused", "", "never called")]);

/** @returns {BoardKind} */
function kind() {
  return { id: "work-board", schemas: ["work-board/1", "work-board/2"], makeTree };
}

describe("src/kinds/registry.js", () => {
  it("gives equal registries for the same registry and kind, never the same object", () => {
    const first = addBoardKind(emptyBoardKinds, kind());
    addBoardKind(emptyBoardKinds, { id: "plan-board", schemas: ["plan-board/1"], makeTree });
    const second = addBoardKind(emptyBoardKinds, kind());
    assert.deepStrictEqual(second, first);
    assert.notEqual(second, first);
  });

  it("finds the same kind each time", () => {
    const registry = addBoardKind(emptyBoardKinds, kind());
    assert.equal(boardKindById(registry, "work-board"), boardKindById(registry, "work-board"));
    const document = { schema: "work-board/2" };
    assert.equal(boardKindOfDocument(registry, document), boardKindOfDocument(registry, document));
    assert.deepStrictEqual(document, { schema: "work-board/2" });
  });

  it("changes neither the registry nor the kind, and freezes none of the kind", () => {
    const registry = addBoardKind(emptyBoardKinds, kind());
    const added = { id: /** @type {const} */ ("plan-board"), schemas: ["plan-board/1"], makeTree };
    addBoardKind(registry, added);
    assert.deepStrictEqual(registry, addBoardKind(emptyBoardKinds, kind()));
    assert.deepStrictEqual(added, { id: "plan-board", schemas: ["plan-board/1"], makeTree });
    assert.ok(!Object.isFrozen(added) && !Object.isFrozen(added.schemas));
  });
});
