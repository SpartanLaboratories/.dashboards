// Holds src/cli/run.js at the least a person relies on: the usage, the document made of a board's data, the page a
// preview writes, and the exit code of a line it does not take.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { DOCUMENT_START } from "../../../src/cli/elements.js";
import { run } from "../../../src/cli/run.js";
import { validate } from "../../../src/elements/validate.js";
import { fixtureBoards } from "../boards/support.js";
import { contractUrl } from "../contract/support.js";

const folder = mkdtempSync(join(tmpdir(), "dashboards-run-"));
after(() => rmSync(folder, { recursive: true, force: true }));

describe("src/cli/run.js", () => {
  it("prints its usage, which names both commands, and ends with 0", () => {
    const { code, out, err } = run(["--help"]);
    assert.deepEqual([code, err], [0, ""]);
    assert.ok(out.startsWith("usage: dashboards <command>\n"));
    assert.ok(out.includes("  elements <data> --out <document>  "));
    assert.ok(out.includes("  preview <document> --out <page>  "));
  });

  it("writes the document of a board's data, says so and ends with 0", () => {
    const [board] = fixtureBoards("work-board");
    assert.ok(board !== undefined);
    const data = fileURLToPath(contractUrl(`fixtures/boards/${board.key}`));
    const out = join(folder, "document.json");
    assert.deepEqual(run(["elements", data, "--out", out]), { code: 0, out: `wrote ${out}\n`, err: "" });
    const text = readFileSync(out, "utf8");
    assert.ok(text.startsWith(DOCUMENT_START));
    assert.deepEqual(validate(JSON.parse(text)), []);
  });

  it("writes the page of a document, says so and ends with 0", () => {
    const document = fileURLToPath(contractUrl("fixtures/board-elements/valid/minimal.json"));
    const page = join(folder, "page.html");
    assert.deepEqual(run(["preview", document, "--out", page]), { code: 0, out: `wrote ${page}\n`, err: "" });
    const html = readFileSync(page, "utf8");
    assert.ok(html.startsWith("<!doctype html>\n") && html.endsWith("</html>\n"));
    assert.ok(html.includes("<bdi>An empty repository work board</bdi>"));
  });

  it("ends with 2 for an unknown command and for a line its command refuses, with nothing on standard output", () => {
    for (const [args, message] of /** @type {const} */ ([
      [["nope"], "unknown command: nope\nusage: dashboards <command>\n"],
      [["elements", "a"], "--out must be given, with a value\nusage: dashboards elements <data> --out <document>\n"],
      [["preview", "a"], "--out must be given, with a value\nusage: dashboards preview <document> --out <page>\n"],
    ])) {
      const { code, out, err } = run(args);
      assert.deepEqual([code, out], [2, ""]);
      assert.ok(err.startsWith(message), err);
    }
  });
});
