// Holds scripts/build.js and the file it makes: made from a copy of the package with nothing installed, twice with the
// same bytes; and the file, alone in a folder, run as a person runs it and required as a script requires it, against
// what the source gives.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { run } from "../../../src/cli/run.js";
import * as entry from "../../../src/index.js";
import { boardKinds } from "../../../src/kinds/shipped.js";
import { previewPage } from "../../../src/preview/page.js";
import { fixtureBoards } from "../../gating/boards/support.js";
import { contractUrl } from "../../gating/contract/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { FixtureBoard } from "../../gating/boards/support.js" */

/** @typedef {{ readonly code: number | null; readonly out: string; readonly err: string }} Ended */

const folder = mkdtempSync(join(tmpdir(), "dashboards-build-"));
after(() => rmSync(folder, { recursive: true, force: true }));

const copy = join(folder, "copy");
const alone = join(folder, "alone");
const made = join(copy, "dist", "dashboards-js.cjs");

// No variable of Node's own reaches a child, so that a warning shows and no package outside is reachable.
//language=RegExp
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^NODE_/iu.test(name)));

/**
 * Runs Node in a process of its own, from the folder that holds the built file alone.
 * @param {readonly string[]} args
 * @returns {Ended}
 */
function node(...args) {
  const { status, stdout, stderr, error } = spawnSync(process.execPath, args, {
    cwd: alone,
    encoding: "utf8",
    env,
    // Node ends a child that writes more than this on either output. Its default, 1 MiB, is less than the documents of
    // every fixture board together, and no case writes as much as is set here.
    maxBuffer: 64 * 1024 * 1024,
  });
  assert.equal(error, undefined);
  return { code: status, out: stdout, err: stderr };
}

const build = () => node(join(copy, "scripts", "build.js"));
const dataOf = (/** @type {FixtureBoard} */ board) => fileURLToPath(contractUrl(`fixtures/boards/${board.key}`));

/**
 * What the build prints of the file it made, from the file itself.
 * @returns {string}
 */
function madeLine() {
  const bytes = readFileSync(made);
  const hash = createHash("sha256").update(bytes).digest("hex");
  return `wrote dist/dashboards-js.cjs: ${bytes.length} bytes, SHA-256 ${hash}\n`;
}

describe("scripts/build.js", () => {
  /** @type {Ended} */
  let first;
  before(() => {
    mkdirSync(copy);
    mkdirSync(alone);
    for (const part of ["package.json", "bin", "scripts", "src"]) {
      cpSync(fileURLToPath(new URL(`../../../${part}`, import.meta.url)), join(copy, part), { recursive: true });
    }
    first = build();
    copyFileSync(made, join(alone, "dashboards-js.cjs"));
  });

  it("makes the file from a copy with nothing installed, run from another folder", () => {
    assert.deepEqual(first, { code: 0, out: madeLine(), err: "" });
  });

  it("makes the same bytes again", () => {
    const former = readFileSync(made);
    assert.deepEqual(build(), first);
    assert.ok(readFileSync(made).equals(former));
  });

  it("makes a file that runs alone in a folder", () => {
    assert.deepEqual(node("dashboards-js.cjs", "--help"), run(["--help"]));
    const missing = node("dashboards-js.cjs", "elements", "missing.json", "--out", "none.json");
    assert.deepEqual([missing.code, missing.out], [1, ""]);
    assert.ok(missing.err.startsWith("missing.json could not be read: ENOENT"), missing.err);
    const unknown = node("dashboards-js.cjs", "nope");
    assert.deepEqual([unknown.code, unknown.out], [2, ""]);
    assert.ok(unknown.err.startsWith("unknown command: nope\n"), unknown.err);
  });

  it("writes the document and the page the source gives, for a board of each kind", () => {
    for (const { id } of boardKinds.kinds) {
      const [board] = fixtureBoards(id);
      assert.ok(board !== undefined, id);
      const written = node("dashboards-js.cjs", "elements", dataOf(board), "--out", `${id}.json`);
      assert.deepEqual(written, { code: 0, out: `wrote ${id}.json\n`, err: "" });
      const tree = /** @type {Tree} */ (JSON.parse(board.expectedText()));
      assert.ok(readFileSync(join(alone, `${id}.json`), "utf8") === `${JSON.stringify(tree)}\n`, id);
      const drawn = node("dashboards-js.cjs", "preview", `${id}.json`, "--out", `${id}.html`);
      assert.deepEqual(drawn, { code: 0, out: `wrote ${id}.html\n`, err: "" });
      assert.ok(readFileSync(join(alone, `${id}.html`), "utf8") === previewPage(tree), id);
    }
  });

  it("gives every fixture board's document to a program that requires it", () => {
    const boards = boardKinds.kinds.flatMap((kind) => fixtureBoards(kind.id));
    // As many as the contract's index names, of every kind.
    assert.equal(boards.length, 23);
    //language=JavaScript
    const script = `
      const { readFileSync } = require("node:fs");
      const { boardKindOfDocument, boardKinds } = require("./dashboards-js.cjs");
      for (const path of process.argv.slice(1)) {
        const data = JSON.parse(readFileSync(path, "utf8"));
        console.log(JSON.stringify(boardKindOfDocument(boardKinds, data).makeTree([data]).value));
      }`;
    const { code, out, err } = node("-e", script, ...boards.map(dataOf));
    assert.deepEqual([code, err], [0, ""]);
    const documents = out.trimEnd().split("\n");
    assert.equal(documents.length, boards.length);
    boards.forEach((board, index) => {
      assert.ok(documents[index] === JSON.stringify(JSON.parse(board.expectedText())), board.key);
    });
  });

  it("is required, and imported by name, as the entry point is, and runs nothing then", () => {
    const names = Object.keys(entry).toSorted();
    const required = node(
      "-e",
      //language=JavaScript
      `const given = require("./dashboards-js.cjs");
      console.log(JSON.stringify([Object.keys(given).sort(), Object.isFrozen(given)]));`,
    );
    assert.deepEqual(required, { code: 0, out: `${JSON.stringify([names, true])}\n`, err: "" });
    const imported = node(
      "--input-type=module",
      "-e",
      //language=JavaScript
      `import { ${names.join(", ")} } from "./dashboards-js.cjs";
      console.log([${names.join(", ")}].filter((one) => one !== undefined).length);`,
    );
    assert.deepEqual(imported, { code: 0, out: `${names.length}\n`, err: "" });
  });

  it("refuses a source it cannot make the file from, and leaves the former file", () => {
    const path = join(copy, "src", "cli", "errors.js");
    const text = readFileSync(path, "utf8");
    const line = text.split("\n").length;
    const former = readFileSync(made);
    for (const [added, words] of [
      ["export default 1;\n", `src/cli/errors.js, line ${line}: `],
      ["const here = import.meta.url;\n", "SyntaxError"],
    ]) {
      writeFileSync(path, `${text}${added}`);
      const { code, out, err } = build();
      assert.deepEqual([code, out], [1, ""], added);
      assert.ok(err.includes(String(words)), err);
      assert.ok(readFileSync(made).equals(former), added);
    }
    writeFileSync(path, text);
  });
});
