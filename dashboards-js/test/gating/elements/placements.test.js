// Holds src/elements/placements.js to board-elements/1: column() writes the column placement as the schema states it,
// its kind alone.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { column } from "../../../src/elements/placements.js";
import { readSchema } from "../contract/support.js";

describe("src/elements/placements.js", () => {
  it("writes column() as the schema's column placement, its kind alone", () => {
    const def = readSchema("board-elements").$defs?.["placement-column"];
    const kind = def?.properties?.kind?.const;
    assert.equal(typeof kind, "string");
    assert.deepEqual(Object.keys(def?.properties ?? {}), ["kind"]);
    assert.deepStrictEqual(column(), { kind });
  });
});
