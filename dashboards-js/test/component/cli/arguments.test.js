// Holds src/cli/arguments.js: the command lines it takes, those it refuses, in the words it refuses them in, and an
// error that is none of the line's, thrown on.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readArguments } from "../../../src/cli/arguments.js";

const FORM = Object.freeze({ positionals: ["document"], options: ["out"] });

describe("src/cli/arguments.js", () => {
  it("gives the arguments of a line it takes", () => {
    for (const args of [["a", "--out", "b"], ["--out", "b", "a"], ["a", "--out=b"]]) {
      assert.deepEqual(readArguments(args, FORM), {
        kind: "given",
        positionals: ["a"],
        options: new Map([["out", "b"]]),
      });
    }
    const two = readArguments(["a", "b"], { positionals: ["one", "two"], options: [] });
    assert.deepEqual(two, { kind: "given", positionals: ["a", "b"], options: new Map() });
  });

  it("gives help where it is asked for, before it counts anything", () => {
    for (const args of [["--help"], ["-h"], ["a", "b", "--help"], ["--out", "b", "-h"]]) {
      assert.deepEqual(readArguments(args, FORM), { kind: "help" });
    }
  });

  it("refuses a line it does not take, and says why", () => {
    /** @type {readonly (readonly [readonly string[], string])[]} */
    const table = [
      [[], "<document> must be given, and nothing more; received 0"],
      [["a", "b", "--out", "c"], "<document> must be given, and nothing more; received 2"],
      [["a"], "--out must be given, with a value"],
      [["a", "--out", ""], "--out must be given, with a value"],
      [["a", "--out="], "--out must be given, with a value"],
      [["a", "--out"], "Option '--out <value>' argument missing"],
      [["a", "--out", "b", "--out", "c"], "--out must be given once"],
      [["a", "--out", "--help"], "Option '--out' argument is ambiguous."],
    ];
    for (const [args, message] of table) {
      assert.deepEqual(readArguments(args, FORM), { kind: "refused", message }, args.join(" "));
    }
    // The rest of this message is Node's to word.
    const unknown = readArguments(["a", "--out", "b", "--look"], FORM);
    assert.ok(unknown.kind === "refused" && unknown.message.startsWith("Unknown option '--look'."));
    assert.ok(!unknown.message.includes("\n"));
  });

  it("throws on an error that is none of the line's", () => {
    assert.throws(() => readArguments(/** @type {any} */ ("a"), FORM), { code: "ERR_INVALID_ARG_TYPE" });
  });
});
