// Holds src/boards/prose.js: a sentence taken apart into its text, its code and its references.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { piecesOf } from "../../../src/boards/prose.js";

/** @param {string} text */
const text = (text) => ({ kind: "text", text });
/** @param {string} code */
const code = (code) => ({ kind: "code", text: code });
/** @param {number} number */
const pull = (number) => ({ kind: "pull", number });
/** @param {number} number @param {string} [repo] */
const issue = (number, repo) => ({ kind: "issue", ...(repo === undefined ? {} : { repo }), number });

describe("src/boards/prose.js", () => {
  it("takes a sentence apart into text, code and references", () => {
    /** @type {readonly (readonly [string, readonly object[]])[]} */
    const cases = [
      ["", []],
      ["  ", []],
      [" plain words ", [text("plain words")]],
      ["see `index.rebuild()` first", [text("see"), code("index.rebuild()"), text("first")]],
      ["an odd one`", [text("an odd one")]],
      ["an odd `one", [text("an odd"), code("one")]],
      ["a``b", [text("a"), text("b")]],
      ["#47", [issue(47)]],
      ["after PR #52, done", [text("after"), pull(52), text(", done")]],
      ["owner/name#5", [issue(5, "owner/name")]],
      ["#11 follows (.o/n-1.x#2)", [issue(11), text("follows ("), issue(2, ".o/n-1.x"), text(")")]],
      ["ends with #9", [text("ends with"), issue(9)]],
      ["#1 #2", [issue(1), issue(2)]],
      ["#1#2", [issue(1), text("#2")]],
      ["`#47` stays", [code("#47"), text("stays")]],
      ["# and #x and #4a and x#5 and a/b/c#6 and /b#7", [text("# and #x and #4a and x#5 and a/b/c#6 and /b#7")]],
      ["xPR #5", [text("xPR"), issue(5)]],
      [`#${2 ** 53}`, [text(`#${2 ** 53}`)]],
    ];
    for (const [sentence, pieces] of cases) {
      assert.deepEqual(piecesOf(sentence), pieces, sentence);
    }
    assert.ok(Object.isFrozen(piecesOf("#1")));
  });

  it("reads a long run of backticks and of number signs in one pass", () => {
    // Lengths that a reading which goes back over the text, or keeps a stack as long as it, does not get through.
    assert.deepEqual(piecesOf("`".repeat(200_000)), []);
    const signs = "#".repeat(200_000);
    assert.deepEqual(piecesOf(signs), [text(signs)]);
    const word = `${"a".repeat(1_000_000)}/b#5`;
    assert.deepEqual(piecesOf(word), [issue(5, word.slice(0, -2))]);
  });
});
