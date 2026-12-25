// Holds src/cli/errors.js: the code of an error that carries one, and none for anything else.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { codeOf } from "../../../src/cli/errors.js";

describe("src/cli/errors.js", () => {
  it("gives the code of an error, where it is a string", () => {
    assert.equal(codeOf(Object.assign(new Error("x"), { code: "ENOENT" })), "ENOENT");
    assert.equal(codeOf(new Error("x")), undefined);
    assert.equal(codeOf(Object.assign(new Error("x"), { code: 5 })), undefined);
    for (const thrown of [undefined, null, "ENOENT", { code: "ENOENT" }]) {
      assert.equal(codeOf(thrown), undefined);
    }
  });
});
