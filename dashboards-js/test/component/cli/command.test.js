// Holds src/cli/command.js: the three ways a command ends, each with its code and its output, and no control character
// in any of them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { done, fileRefused, lineRefused } from "../../../src/cli/command.js";

describe("src/cli/command.js", () => {
  it("ends a command done, on standard output", () => {
    assert.deepEqual(done(["a", "b"]), { code: 0, out: "a\nb\n", err: "" });
  });

  it("ends a command that a file stopped, on standard error", () => {
    assert.deepEqual(fileRefused(["a", "b"]), { code: 1, out: "", err: "a\nb\n" });
  });

  it("ends a command whose line is not taken, with the usage", () => {
    assert.deepEqual(lineRefused("a", ["usage: b", "  c"]), {
      code: 2,
      out: "",
      err: "a\nusage: b\n  c\n(--help prints this)\n",
    });
  });

  it("writes a control character and a line feed as what they are, each text on one line", () => {
    assert.equal(done(["a\u001B[2J\nb"]).out, "a[U+001B][2J[U+000A]b\n");
    assert.equal(fileRefused(["\u0007"]).err, "[U+0007]\n");
    assert.equal(lineRefused("\r", ["\0"]).err, "[U+000D]\n[U+0000]\n(--help prints this)\n");
  });
});
