// Holds src/elements/problem.js to the contract: ruleProblem takes the place each invalid document of board-elements/1
// records, and pointerTo writes it again from its segments; and ruleProblem refuses a rule that is empty and a place
// that is no JSON Pointer.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pointerTo, ruleProblem } from "../../../src/elements/problem.js";
import { readRecord } from "../contract/support.js";

describe("src/elements/problem.js", () => {
  it("takes the place each invalid document of board-elements/1 records, and writes it again from its segments", () => {
    const { entries } = readRecord("board-elements", "invalid");
    assert.ok(entries.length > 0);
    for (const entry of entries) {
      const at = entry.at ?? "";
      assert.equal(ruleProblem(entry.rule ?? "a-rule", at, entry.about).at, at, entry.file);
      const segments = at === "" ? [] : at.slice(1).split("/");
      const unescaped = segments.map((segment) => segment.replaceAll("~1", "/").replaceAll("~0", "~"));
      assert.equal(pointerTo("", ...unescaped), at, entry.file);
    }
  });

  it("refuses a rule that is empty and a place that is no JSON Pointer", () => {
    assert.throws(() => ruleProblem("", "/header/0", "x"), {
      name: "TypeError",
      message: 'ruleProblem: the "rule" argument must be a string that is not empty. Received type string ("")',
    });
    for (const at of ["header/0", "/header/~2"]) {
      assert.throws(() => ruleProblem("key-once", at, "x"), {
        name: "TypeError",
        message: `ruleProblem: the "at" argument must be a JSON Pointer. Received type string (${JSON.stringify(at)})`,
      });
    }
  });
});
