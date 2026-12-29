// Holds bin/dashboards.js as a person runs it: a process of its own, from another working folder, by what it writes,
// its two outputs and its exit code.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { PAGE_START } from "../../../src/preview/page.js";
import { fixtureBoards } from "../../gating/boards/support.js";
import { contractUrl } from "../../gating/contract/support.js";

const PROGRAM = fileURLToPath(new URL("../../../bin/dashboards.js", import.meta.url));
const folder = mkdtempSync(join(tmpdir(), "dashboards-program-"));
after(() => rmSync(folder, { recursive: true, force: true }));

const fixture = (/** @type {string} */ name) => fileURLToPath(contractUrl(`fixtures/board-elements/${name}`));

/**
 * Runs the program from the temporary folder.
 * @param {readonly string[]} args
 * @returns {{ readonly code: number | null; readonly out: string; readonly err: string }}
 */
function program(...args) {
  const { status, stdout, stderr, error } = spawnSync(process.execPath, [PROGRAM, ...args], {
    cwd: folder,
    encoding: "utf8",
    // Node ends a child that writes more than this on either output, by default more than 1 MiB. No case writes as much
    // as is set here.
    maxBuffer: 64 * 1024 * 1024,
  });
  assert.equal(error, undefined);
  return { code: status, out: stdout, err: stderr };
}

describe("bin/dashboards.js", () => {
  it("writes a page where it is run", () => {
    assert.deepEqual(program("preview", fixture("valid/containers.json"), "--out", "page.html"), {
      code: 0,
      out: "wrote page.html\n",
      err: "",
    });
    const page = readFileSync(join(folder, "page.html"), "utf8");
    assert.ok(page.startsWith(PAGE_START) && page.endsWith("</html>\n"));
  });

  it("makes a board's data into its document, and draws that document", () => {
    const [board] = fixtureBoards("work-board");
    assert.ok(board !== undefined);
    const data = fileURLToPath(contractUrl(`fixtures/boards/${board.key}`));
    assert.deepEqual(program("elements", data, "--out", "document.json"), {
      code: 0,
      out: "wrote document.json\n",
      err: "",
    });
    const text = readFileSync(join(folder, "document.json"), "utf8");
    assert.ok(text === `${JSON.stringify(JSON.parse(board.expectedText()))}\n`, "the expected document on one line");
    assert.deepEqual(program("preview", "document.json", "--out", "board.html"), {
      code: 0,
      out: "wrote board.html\n",
      err: "",
    });
    assert.ok(readFileSync(join(folder, "board.html"), "utf8").startsWith(PAGE_START));
  });

  it("ends with 1 for a document with problems", () => {
    const { code, out, err } = program("preview", fixture("invalid/no-title.json"), "--out", "none.html");
    assert.deepEqual([code, out], [1, ""]);
    assert.ok(err.includes("is no valid board-elements/1 document:\n  required at the document: "), err);
    assert.ok(!existsSync(join(folder, "none.html")));
  });

  it("writes every problem through a pipe before it ends", () => {
    // Some 700 kB of lines, more than a pipe holds at once.
    const count = 10_000;
    const document = {
      schema: "board-elements/1",
      kind: "work-board",
      title: "x",
      header: Array.from({ length: count }, (_, index) => ({ kind: "Chip", key: `c${index}` })),
    };
    writeFileSync(join(folder, "problems.json"), JSON.stringify(document));
    const { code, out, err } = program("preview", "problems.json", "--out", "none.html");
    assert.deepEqual([code, out], [1, ""]);
    assert.ok(err.endsWith("\n"));
    const lines = err.trimEnd().split("\n");
    assert.equal(lines.length, count + 1);
    assert.ok(lines.at(-1)?.startsWith(`  required at /header/${count - 1}: `), lines.at(-1));
  });

  it("ends with 2 for an unknown option and for no command, with nothing on standard output", () => {
    for (const [args, words] of /** @type {const} */ ([
      [["preview", "a", "--out", "b", "--look"], "Unknown option '--look'"],
      [[], "a command must be given\n"],
    ])) {
      const { code, out, err } = program(...args);
      assert.deepEqual([code, out], [2, ""]);
      assert.ok(err.startsWith(words), err);
    }
  });

  it("ends with 0 for help", () => {
    const { code, out, err } = program("--help");
    assert.deepEqual([code, err], [0, ""]);
    assert.ok(out.startsWith("usage: dashboards <command>\n"));
  });

  const skip =
    process.platform === "win32" &&
    "Windows reads no first line of a script: npm starts the program there by a command it writes";
  it("runs by its own first line, a file that may be executed", { skip }, () => {
    // The program's first line finds node through PATH. The folder of the Node that runs this test stands first in it,
    // so that the same Node runs the program.
    const path = `${dirname(process.execPath)}${delimiter}${process.env["PATH"] ?? ""}`;
    const { status, stdout, stderr, error } = spawnSync(PROGRAM, ["--help"], {
      cwd: folder,
      encoding: "utf8",
      env: { ...process.env, PATH: path },
    });
    assert.equal(error, undefined);
    assert.deepEqual([status, stderr], [0, ""]);
    assert.ok(stdout.startsWith("usage: dashboards <command>\n"));
  });
});
