// Holds src/kinds/registry.js to the contract: addBoardKind takes each board kind id of board-elements/1 and refuses
// another, and takes the contract's own schema names, each <name>/<major>, as schema names; and a registry of a kind
// for each id finds each kind by its id and by the schema its documents name, and none for another.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { describe, it } from "node:test";
import {
  addBoardKind,
  boardKindById,
  boardKindOfDocument,
  emptyBoardKinds,
} from "../../../src/kinds/registry.js";
import { failure } from "../../../src/kinds/outcome.js";
import { ruleProblem } from "../../../src/elements/problem.js";
import { contractUrl, readSchema } from "../contract/support.js";

/** @typedef {import("../../../src/kinds/types.js").BoardKind} BoardKind */

const makeTree = () => failure([ruleProblem("unused", "", "never called")]);

/**
 * A kind of board for the tests, with no static type on its fields.
 * @param {unknown} id
 * @param {readonly unknown[]} schemas
 * @returns {BoardKind}
 */
function kind(id, schemas) {
  return /** @type {BoardKind} */ (/** @type {unknown} */ ({ id, schemas, makeTree }));
}

describe("src/kinds/registry.js", () => {
  it("takes each board kind id of board-elements/1, and refuses another, naming id", () => {
    /** @type {readonly string[]} */
    const ids = readSchema("board-elements").properties?.kind?.enum ?? [];
    assert.ok(ids.length > 0);
    for (const id of ids) {
      assert.equal(addBoardKind(emptyBoardKinds, kind(id, [`${id}/1`])).kinds[0]?.id, id);
    }
    assert.throws(() => addBoardKind(emptyBoardKinds, kind("gallery-board", ["gallery-board/1"])), {
      name: "TypeError",
      message: /^addBoardKind: the "id" field must be one of /,
    });
  });

  it("takes the names of the contract's own schemas as schema names, and refuses a name with no major", () => {
    const names = readdirSync(contractUrl("schema/"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `${entry.name}/1`);
    assert.ok(names.includes("board-elements/1"));
    assert.deepEqual(addBoardKind(emptyBoardKinds, kind("work-board", names)).kinds[0]?.schemas, names);
    assert.throws(() => addBoardKind(emptyBoardKinds, kind("work-board", ["board-elements"])), {
      name: "TypeError",
      message: /^addBoardKind: the "schemas\[0\]" field must be a schema name/,
    });
  });

  it("finds each kind by its id and by its schema, and none for another id, another major or board-elements", () => {
    /** @type {readonly string[]} */
    const ids = readSchema("board-elements").properties?.kind?.enum ?? [];
    const registry = ids.reduce((built, id) => addBoardKind(built, kind(id, [`${id}/1`])), emptyBoardKinds);
    ids.forEach((id, index) => {
      assert.equal(boardKindById(registry, id), registry.kinds[index], id);
      assert.equal(boardKindOfDocument(registry, { schema: `${id}/1` }), registry.kinds[index], id);
      assert.equal(boardKindOfDocument(registry, { schema: `${id}/2` }), undefined, id);
    });
    assert.equal(boardKindById(registry, "gallery-board"), undefined);
    assert.equal(boardKindOfDocument(registry, { schema: "board-elements/1", kind: ids[0] }), undefined);
  });
});
