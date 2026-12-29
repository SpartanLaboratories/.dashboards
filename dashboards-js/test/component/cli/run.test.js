// Holds src/cli/run.js: the commands by their names, the program's own answers, and the rest of a line handed to its
// command.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COMMANDS, run } from "../../../src/cli/run.js";

const USAGE =
  "usage: dashboards <command>\n" +
  "  elements <data> --out <document>  makes a board's data into its board-elements/1 document\n" +
  "  preview <document> --out <page>  draws a board-elements/1 document as one HTML file to look at\n";

describe("src/cli/run.js", () => {
  it("holds each command once", () => {
    assert.deepEqual(COMMANDS.map(({ name }) => name), ["elements", "preview"]);
    assert.ok(Object.isFrozen(COMMANDS) && COMMANDS.every((command) => Object.isFrozen(command)));
  });

  it("refuses a line with no command, or with one it does not know", () => {
    const refused = (/** @type {string} */ message) => ({
      code: 2,
      out: "",
      err: `${message}\n${USAGE}(--help prints this)\n`,
    });
    assert.deepEqual(run([]), refused("a command must be given"));
    assert.deepEqual(run(["nope"]), refused("unknown command: nope"));
    assert.deepEqual(run(["--out", "b"]), refused("unknown command: --out"));
  });

  it("prints its usage where help is asked for in a command's place", () => {
    for (const help of ["--help", "-h"]) {
      assert.deepEqual(run([help]), { code: 0, out: USAGE, err: "" });
    }
  });

  it("hands the rest of the line to the command", () => {
    const usage = "usage: dashboards preview <document> --out <page>\n";
    assert.ok(run(["preview", "--help"]).out.startsWith(usage));
    assert.deepEqual(run(["preview", "a", "b"]), {
      code: 2,
      out: "",
      err: `<document> must be given, and nothing more; received 2\n${usage}(--help prints this)\n`,
    });
    const elementsUsage = "usage: dashboards elements <data> --out <document>\n";
    assert.ok(run(["elements", "--help"]).out.startsWith(elementsUsage));
    assert.deepEqual(run(["elements", "a", "b", "--out", "c"]), {
      code: 2,
      out: "",
      err: `<data> must be given, and nothing more; received 2\n${elementsUsage}(--help prints this)\n`,
    });
  });
});
