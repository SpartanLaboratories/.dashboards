// Holds src/cli/arguments.js to be pure: one line gives one reading, whatever was read between, and none is changed.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readArguments } from "../../../src/cli/arguments.js";

const LINES = [["a", "--out", "b"], ["--help"], [], ["a", "--out", "b", "--out", "c"], ["a", "--look"]];

describe("src/cli/arguments.js", () => {
  it("gives one line one reading, others read between, and changes neither the line nor the form", () => {
    const form = { positionals: ["document"], options: ["out"] };
    const first = LINES.map((args) => readArguments(args, form));
    assert.deepEqual(LINES.toReversed().map((args) => readArguments(args, form)).reverse(), first);
    assert.deepEqual(LINES, [["a", "--out", "b"], ["--help"], [], ["a", "--out", "b", "--out", "c"], ["a", "--look"]]);
    assert.deepEqual(form, { positionals: ["document"], options: ["out"] });
    const frozen = Object.freeze({ positionals: Object.freeze(["document"]), options: Object.freeze(["out"]) });
    assert.deepEqual(LINES.map((args) => readArguments(Object.freeze([...args]), frozen)), first);
  });
});
