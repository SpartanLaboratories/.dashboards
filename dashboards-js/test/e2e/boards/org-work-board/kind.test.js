// Holds the org work board from its data to a page, as a consumer of the package goes: the kind found through
// the package's own name, its tree written to a file, and that file drawn by the command in a process of its own.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";
import { PAGE_START } from "../../../../src/preview/page.js";
import { fixtureBoards } from "../../../gating/boards/support.js";

const PROGRAM = fileURLToPath(new URL("../../../../bin/dashboards.js", import.meta.url));
const folder = mkdtempSync(join(tmpdir(), "dashboards-org-work-board-"));
after(() => rmSync(folder, { recursive: true, force: true }));

describe("src/boards/org-work-board/kind.js, from a board's data to its page", () => {
  it("makes a fixture board's tree through the package's name, and the command draws it", () => {
    const board = fixtureBoards("org-work-board").at(-1);
    assert.ok(board !== undefined);
    const documents = board.documents();
    const made = boardKindOfDocument(boardKinds, documents[0])?.makeTree(documents);
    assert.ok(made?.success);
    writeFileSync(join(folder, "tree.json"), JSON.stringify(made.value));
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [PROGRAM, "preview", "tree.json", "--out", "page.html"],
      { cwd: folder, encoding: "utf8" },
    );
    assert.deepEqual([status, stdout, stderr], [0, "wrote page.html\n", ""]);
    const page = readFileSync(join(folder, "page.html"), "utf8");
    assert.ok(page.startsWith(PAGE_START) && page.endsWith("</html>\n"));
    for (const words of [made.value.title, "Repositories", "Run record", "Blocking", "example-games"]) {
      assert.ok(page.includes(words), words);
    }
  });
});
