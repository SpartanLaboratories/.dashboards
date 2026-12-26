// Holds that src/boards/prose.js is pure: a sentence gives equal pieces each time, with another sentence between, in a
// list of their own.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { piecesOf } from "../../../src/boards/prose.js";

describe("src/boards/prose.js", () => {
  it("gives equal pieces for the same sentence, never the same list, with another between", () => {
    const sentence = "see `index.rebuild()` in #47, o/lib#5 and PR #52";
    const first = piecesOf(sentence);
    piecesOf("an odd ` one, #1");
    const second = piecesOf(sentence);
    assert.deepStrictEqual(second, first);
    assert.notEqual(second, first);
    assert.deepStrictEqual(first, [
      { kind: "text", text: "see" },
      { kind: "code", text: "index.rebuild()" },
      { kind: "text", text: "in" },
      { kind: "issue", number: 47 },
      { kind: "text", text: "," },
      { kind: "issue", repo: "o/lib", number: 5 },
      { kind: "text", text: "and" },
      { kind: "pull", number: 52 },
    ]);
  });
});
