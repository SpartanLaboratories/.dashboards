// Holds src/cli/elements.js on the contract's fixture boards and on files of a new temporary folder: the document
// written on one line, the faults its kind finds in a board's data printed together and nothing written, and no file
// replaced but one that begins as its own documents do.
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { DOCUMENT_START, elementsCommand, elementsCommandOf } from "../../../src/cli/elements.js";
import { previewCommand } from "../../../src/cli/preview.js";
import { success } from "../../../src/kinds/outcome.js";
import { addBoardKind, emptyBoardKinds } from "../../../src/kinds/registry.js";
import { boardKinds } from "../../../src/kinds/shipped.js";
import { fixtureBoards } from "../../gating/boards/support.js";
import { contractUrl } from "../../gating/contract/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { FixtureBoard } from "../../gating/boards/support.js" */

const folder = mkdtempSync(join(tmpdir(), "dashboards-elements-"));
after(() => rmSync(folder, { recursive: true, force: true }));

const BOARDS = boardKinds.kinds.flatMap((kind) => fixtureBoards(kind.id));
const USAGE_LINE = "usage: dashboards elements <data> --out <document>\n";

const dataOf = (/** @type {FixtureBoard} */ board) => fileURLToPath(contractUrl(`fixtures/boards/${board.key}`));
const oneLineOf = (/** @type {FixtureBoard} */ board) => `${JSON.stringify(JSON.parse(board.expectedText()))}\n`;
const wrote = (/** @type {string} */ out) => ({ code: 0, out: `wrote ${out}\n`, err: "" });

/**
 * A file of the folder with this content.
 * @param {string} name
 * @param {string} content
 * @returns {string}  its path
 */
function fileOf(name, content) {
  const path = join(folder, name);
  writeFileSync(path, content);
  return path;
}

/**
 * The first fixture repository work board.
 * @returns {FixtureBoard}
 */
function firstWorkBoard() {
  const [board] = fixtureBoards("work-board");
  assert.ok(board !== undefined);
  return board;
}

describe("src/cli/elements.js", () => {
  it("writes each fixture board's document on one line, with no byte order mark", () => {
    // As many as the contract's index names, of every kind.
    assert.equal(BOARDS.length, 23);
    for (const [index, board] of BOARDS.entries()) {
      const out = join(folder, `document-${index}.json`);
      assert.deepEqual(elementsCommand.run([dataOf(board), "--out", out]), wrote(out));
      const bytes = readFileSync(out);
      const text = bytes.toString("utf8");
      assert.ok(text === oneLineOf(board), board.key);
      assert.ok(text.startsWith(DOCUMENT_START), board.key);
      assert.equal(bytes[0], "{".charCodeAt(0), board.key);
    }
  });

  it("replaces a document of its own, longer or shorter", () => {
    const bySize = BOARDS.toSorted((one, other) => oneLineOf(one).length - oneLineOf(other).length);
    const [shortest, longest] = [bySize.at(0), bySize.at(-1)];
    assert.ok(shortest !== undefined && longest !== undefined);
    const out = join(folder, "again.json");
    for (const board of [longest, shortest, longest]) {
      assert.deepEqual(elementsCommand.run([dataOf(board), `--out=${out}`]), wrote(out));
      assert.ok(readFileSync(out, "utf8") === oneLineOf(board), board.key);
    }
  });

  it("leaves every other file as it is, given as the document", () => {
    const board = firstWorkBoard();
    const data = fileOf("own-data.json", readFileSync(dataOf(board), "utf8"));
    const expected = fileOf("expected.json", board.expectedText());
    const page = join(folder, "page.html");
    assert.deepEqual(previewCommand.run([expected, "--out", page]), wrote(page));
    const empty = fileOf("empty.json", "");
    // Each on one line, as the command's own documents are: the data, its schema first; a document of another major
    // version; and an object that holds its schema, board-elements/1, and nothing more.
    const { schema, ...rest } = /** @type {{ readonly [name: string]: unknown }} */ (board.documents()[0]);
    const dataLine = fileOf("data-line.json", JSON.stringify({ schema, ...rest }));
    const later = fileOf("later.json", oneLineOf(board).replace("board-elements/1", "board-elements/2"));
    //language=JSON
    const bare = fileOf("bare.json", '{"schema":"board-elements/1"}\n');
    for (const out of [data, expected, page, empty, dataLine, later, bare]) {
      const before = readFileSync(out);
      assert.deepEqual(elementsCommand.run([data, "--out", out]), {
        code: 1,
        out: "",
        err: `${out} is there already and is no file this command wrote: it is left as it is\n`,
      });
      assert.ok(readFileSync(out).equals(before), out);
    }
  });

  it("leaves a folder as it is, given as the document", () => {
    const path = join(folder, "a-folder");
    mkdirSync(path);
    const { code, out, err } = elementsCommand.run([dataOf(firstWorkBoard()), "--out", path]);
    assert.deepEqual([code, out], [1, ""]);
    // The words after the path are the system's on Linux and the command's on Windows.
    assert.ok(err.startsWith(path), err);
    assert.deepEqual(readdirSync(path), []);
  });

  it("prints together the faults the kind finds in the data, and writes nothing", () => {
    const board = firstWorkBoard();
    const { repo, ...rest } = /** @type {{ readonly [name: string]: unknown }} */ (board.documents()[0]);
    assert.ok(repo !== undefined);
    const data = fileOf("faults.json", JSON.stringify({ ...rest, rows: 5 }));
    const refused = {
      code: 1,
      out: "",
      err:
        `${data} is no valid work-board data:\n` +
        '  field-required at the document: must hold the field "repo"\n' +
        "  field-type at /rows: must be a list. Received type number (5)\n",
    };
    const out = join(folder, "faults-document.json");
    assert.deepEqual(elementsCommand.run([data, "--out", out]), refused);
    assert.ok(!existsSync(out));
    assert.deepEqual(elementsCommand.run([dataOf(board), "--out", out]), wrote(out));
    assert.deepEqual(elementsCommand.run([data, "--out", out]), refused);
    assert.ok(readFileSync(out, "utf8") === oneLineOf(board));
  });

  it("refuses what is no board's data, and says why", () => {
    const out = join(folder, "no-board.json");
    const none = "its schema is none of work-board/1, org-work-board/1, org-work-board/2, plan-board/1";
    //language=JSON
    const unknown = fileOf("nothing.json", '{"schema":"nothing/1"}');
    const document = fileOf("a-document.json", firstWorkBoard().expectedText());
    const broken = fileOf("broken.json", "{");
    const missing = join(folder, "missing.json");
    for (const path of [unknown, document]) {
      assert.deepEqual(elementsCommand.run([path, "--out", out]), {
        code: 1,
        out: "",
        err: `${path} is no board's data: ${none}\n`,
      });
    }
    for (const [path, words] of [
      [broken, `${broken} is not JSON: `],
      [missing, `${missing} could not be read: ENOENT`],
    ]) {
      const refused = elementsCommand.run([String(path), "--out", out]);
      assert.deepEqual([refused.code, refused.out], [1, ""]);
      assert.ok(refused.err.startsWith(String(words)), refused.err);
    }
    assert.ok(!existsSync(out));
  });

  it("says that a kind which makes no valid document is the program's fault, and writes nothing", () => {
    const untitled = { schema: "board-elements/1", kind: "work-board" };
    const makeTree = () => success(/** @type {Tree} */ (/** @type {unknown} */ (untitled)));
    const registry = addBoardKind(emptyBoardKinds, { id: "work-board", schemas: ["work-board/1"], makeTree });
    const data = dataOf(firstWorkBoard());
    const document = join(folder, "at-fault.json");
    const { code, out, err } = elementsCommandOf(registry).run([data, "--out", document]);
    assert.deepEqual([code, out], [1, ""]);
    const first = `${data} makes no valid board-elements/1 document, a fault of this program and not of the data:\n`;
    assert.ok(err.startsWith(`${first}  required at the document: `), err);
    assert.ok(!existsSync(document));
  });

  it("prints its help", () => {
    for (const help of ["--help", "-h"]) {
      assert.deepEqual(elementsCommand.run([help]), {
        code: 0,
        out:
          `${USAGE_LINE}makes a board's data into its board-elements/1 document\n` +
          "--out <document>  the file to write: a new one, or one that begins as the command's documents do, " +
          "which it replaces\n",
        err: "",
      });
    }
  });

  it("refuses a line it does not take, and prints its usage", () => {
    const missing = join(folder, "missing.json");
    const out = join(folder, "refused.json");
    /** @type {readonly (readonly [readonly string[], string])[]} */
    const table = [
      [[], "<data> must be given, and nothing more; received 0\n"],
      [[missing, missing, "--out", out], "<data> must be given, and nothing more; received 2\n"],
      [[missing], "--out must be given, with a value\n"],
      [[missing, "--out", ""], "--out must be given, with a value\n"],
      [[missing, "--out", out, "--out", out], "--out must be given once\n"],
      [[missing, "--out"], "Option '--out <value>' argument missing"],
      [[missing, "--out", out, "--look"], "Unknown option '--look'"],
    ];
    for (const [args, message] of table) {
      const refused = elementsCommand.run(args);
      assert.deepEqual([refused.code, refused.out], [2, ""], args.join(" "));
      assert.ok(refused.err.startsWith(message), refused.err);
      assert.ok(refused.err.endsWith(`\n${USAGE_LINE}(--help prints this)\n`), refused.err);
    }
    assert.ok(!existsSync(out));
  });
});
