// Holds src/kinds/registry.js: the empty registry, a kind added to a new registry with the first left as it was, the
// refusals of addBoardKind, and the two lookups.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { failure } from "../../../src/kinds/outcome.js";
import { ruleProblem } from "../../../src/elements/problem.js";
import {
  addBoardKind,
  boardKindById,
  boardKindOfDocument,
  emptyBoardKinds,
} from "../../../src/kinds/registry.js";

/** @typedef {import("../../../src/kinds/types.js").BoardKind} BoardKind */

let calls = 0;
/** @type {BoardKind["makeTree"]} */
const makeTree = () => {
  calls += 1;
  return failure([ruleProblem("unused", "", "never called")]);
};

/**
 * A kind of board for the tests.
 * @param {Record<string, unknown>} [fields]  fields that take the place of the kind's own, or are added
 * @returns {BoardKind}
 */
function kind(fields = {}) {
  return /** @type {BoardKind} */ ({ id: "work-board", schemas: ["work-board/1"], makeTree, ...fields });
}

/**
 * Asserts that adding a kind to a registry throws a TypeError that names a field.
 * @param {unknown} registry
 * @param {unknown} added
 * @param {string} field
 */
function refuses(registry, added, field) {
  assert.throws(() => addBoardKind(/** @type {any} */ (registry), /** @type {any} */ (added)), (error) => {
    assert.ok(error instanceof TypeError);
    assert.ok(error.message.startsWith("addBoardKind: "), error.message);
    assert.ok(error.message.includes(`"${field}"`), `${error.message} names ${field}`);
    return true;
  });
}

describe("src/kinds/registry.js", () => {
  it("holds no kind in the empty registry, which is frozen", () => {
    assert.deepEqual(emptyBoardKinds, { kinds: [] });
    assert.ok(Object.isFrozen(emptyBoardKinds) && Object.isFrozen(emptyBoardKinds.kinds));
  });

  it("adds a kind to a new frozen registry, a frozen copy of it, and leaves the first as it was", () => {
    const schemas = ["work-board/1"];
    const first = addBoardKind(emptyBoardKinds, kind({ schemas }));
    const second = addBoardKind(
      first,
      kind({ id: "org-work-board", schemas: ["org-work-board/1", "org-work-board/2"] }),
    );
    assert.deepEqual(emptyBoardKinds.kinds, []);
    assert.deepEqual(
      first.kinds.map((each) => each.id),
      ["work-board"],
    );
    assert.deepEqual(
      second.kinds.map((each) => each.id),
      ["work-board", "org-work-board"],
    );
    const added = first.kinds[0];
    assert.ok(added !== undefined);
    assert.ok(Object.isFrozen(second) && Object.isFrozen(second.kinds) && Object.isFrozen(added));
    assert.ok(Object.isFrozen(added.schemas) && added.schemas !== schemas);
    schemas.push("work-board/2");
    assert.deepEqual(added.schemas, ["work-board/1"]);
    assert.equal(added.makeTree, makeTree);
    assert.equal(calls, 0, "the registry never calls makeTree");
  });

  it("refuses a registry that is no registry and a kind that is no plain object or holds another field", () => {
    for (const registry of [null, {}, { kinds: "x" }, []]) {
      refuses(registry, kind(), "registry.kinds");
    }
    for (const added of [null, "work-board", [], new Map()]) {
      assert.throws(() => addBoardKind(emptyBoardKinds, /** @type {any} */ (added)), {
        name: "TypeError",
        message: /^addBoardKind: the argument must be of type object\. Received /,
      });
    }
    refuses(emptyBoardKinds, kind({ name: "Work board" }), "name");
  });

  it("refuses an id outside the three and one the registry holds", () => {
    refuses(emptyBoardKinds, kind({ id: "gallery-board" }), "id");
    refuses(emptyBoardKinds, kind({ id: 5 }), "id");
    refuses(emptyBoardKinds, kind({ id: undefined }), "id");
    const registry = addBoardKind(emptyBoardKinds, kind());
    refuses(registry, kind({ schemas: ["work-board/2"] }), "id");
  });

  it("refuses schemas that are missing, empty, malformed, twice in the kind or named by another kind", () => {
    refuses(emptyBoardKinds, kind({ schemas: undefined }), "schemas");
    refuses(emptyBoardKinds, kind({ schemas: "work-board/1" }), "schemas");
    refuses(emptyBoardKinds, kind({ schemas: [] }), "schemas");
    for (const schema of [5, "work-board", "work-board/0", "work-board/01", "Work-Board/1", "work board/1", "/1"]) {
      refuses(emptyBoardKinds, kind({ schemas: ["work-board/1", schema] }), "schemas[1]");
    }
    refuses(emptyBoardKinds, kind({ schemas: ["work-board/1", "work-board/1"] }), "schemas[1]");
    // A name too long for the regular expression engine to test is no schema name.
    refuses(emptyBoardKinds, kind({ schemas: [`a${"-a".repeat(4_000_000)}!`] }), "schemas[0]");
    // A hole in the list is an entry that is no string.
    refuses(emptyBoardKinds, kind({ schemas: new Array(1) }), "schemas[0]");
    const registry = addBoardKind(emptyBoardKinds, kind());
    refuses(registry, kind({ id: "plan-board", schemas: ["plan-board/1", "work-board/1"] }), "schemas[1]");
  });

  it("refuses a makeTree that is no function", () => {
    refuses(emptyBoardKinds, kind({ makeTree: undefined }), "makeTree");
    refuses(emptyBoardKinds, kind({ makeTree: "tree" }), "makeTree");
  });

  it("finds a kind by its id, or none", () => {
    const first = addBoardKind(emptyBoardKinds, kind());
    const registry = addBoardKind(first, kind({ id: "plan-board", schemas: ["plan-board/1"] }));
    assert.equal(boardKindById(registry, "plan-board"), registry.kinds[1]);
    assert.equal(boardKindById(registry, "org-work-board"), undefined);
    assert.equal(boardKindById(emptyBoardKinds, "work-board"), undefined);
  });

  it("finds the kind of a data document by the schema it names, or none", () => {
    let registry = addBoardKind(emptyBoardKinds, kind());
    registry = addBoardKind(registry, kind({ id: "plan-board", schemas: ["plan-board/1"] }));
    const org = kind({ id: "org-work-board", schemas: ["org-work-board/1", "org-work-board/2"] });
    registry = addBoardKind(registry, org);
    assert.equal(boardKindOfDocument(registry, { schema: "work-board/1" }), registry.kinds[0]);
    assert.equal(boardKindOfDocument(registry, { schema: "plan-board/1", kind: "x" }), registry.kinds[1]);
    assert.equal(boardKindOfDocument(registry, { schema: "org-work-board/1" }), registry.kinds[2]);
    assert.equal(boardKindOfDocument(registry, { schema: "org-work-board/2" }), registry.kinds[2]);
    for (const document of [null, 5, [], {}, { schema: 5 }, { schema: "unknown/1" }, "work-board/1"]) {
      assert.equal(boardKindOfDocument(registry, document), undefined);
    }
    assert.equal(boardKindOfDocument(registry, Object.create({ schema: "work-board/1" })), undefined);
  });
});
