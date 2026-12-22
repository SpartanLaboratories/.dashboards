// Holds src/elements/refusal.js to board-elements/1: keyRefusal words the refusal of each value the schema's pattern of
// an element's key refuses.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { keyRefusal } from "../../../src/elements/refusal.js";
import { readSchema } from "../contract/support.js";

describe("src/elements/refusal.js", () => {
  it("words the refusal of each value the schema's pattern of an element's key refuses", () => {
    const pattern = new RegExp(String(readSchema("board-elements").$defs?.elementKey?.pattern), "u");
    for (const value of ["", " ", "a b", "a\tb"]) {
      assert.equal(pattern.test(value), false, JSON.stringify(value));
      assert.equal(
        keyRefusal("Box", "key", value).message,
        `Box: the "key" field must be a key (one character or more, none of them white space). ` +
          `Received ${JSON.stringify(value)}`,
      );
    }
  });
});
