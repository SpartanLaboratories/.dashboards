// Holds src/cli/preview.js on the contract's own documents and on files of a new temporary folder: the page written,
// the problems of a document printed and nothing written, and no file but a page of its own replaced.
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { previewCommand } from "../../../src/cli/preview.js";
import { validate } from "../../../src/elements/validate.js";
import { previewPage } from "../../../src/preview/page.js";
import { contractUrl, listJson, readContractJson } from "../../gating/contract/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */

const folder = mkdtempSync(join(tmpdir(), "dashboards-preview-"));
after(() => rmSync(folder, { recursive: true, force: true }));

const FIXTURES = "fixtures/board-elements";
const pathOf = (/** @type {string} */ name) => fileURLToPath(contractUrl(`${FIXTURES}/${name}`));
const pageOf = (/** @type {string} */ name) =>
  previewPage(/** @type {Tree} */ (/** @type {unknown} */ (readContractJson(`${FIXTURES}/${name}`))));
const wrote = (/** @type {string} */ page) => ({ code: 0, out: `wrote ${page}\n`, err: "" });

describe("src/cli/preview.js", () => {
  it("writes the page of a valid and of a newer document", () => {
    for (const [index, name] of ["valid/containers.json", "newer/unknown-kind.json"].entries()) {
      const page = join(folder, `page-${index}.html`);
      assert.deepEqual(previewCommand.run([pathOf(name), "--out", page]), wrote(page));
      assert.equal(readFileSync(page, "utf8"), pageOf(name));
    }
  });

  it("replaces a page of its own, longer or shorter", () => {
    const page = join(folder, "again.html");
    for (const name of ["valid/containers.json", "valid/minimal.json", "valid/containers.json"]) {
      assert.deepEqual(previewCommand.run([pathOf(name), `--out=${page}`]), wrote(page));
      assert.equal(readFileSync(page, "utf8"), pageOf(name));
    }
  });

  it("prints a line for each problem of every invalid document, and writes nothing", () => {
    const page = join(folder, "never.html");
    const files = listJson(`${FIXTURES}/invalid`);
    assert.ok(files.length > 0);
    for (const file of files) {
      const path = pathOf(`invalid/${file}`);
      const { code, out, err } = previewCommand.run([path, "--out", page]);
      const [first, ...lines] = err.trimEnd().split("\n");
      const problems = validate(readContractJson(`${FIXTURES}/invalid/${file}`));
      assert.deepEqual([code, out, first], [1, "", `${path} is no valid board-elements/1 document:`], file);
      assert.equal(lines.length, problems.length, file);
      problems.forEach(({ keyword, rule, at }, index) => {
        const place = at === "" ? "the document" : at;
        assert.ok(lines[index]?.startsWith(`  ${keyword ?? rule} at ${place}: `), `${file}: ${lines[index]}`);
      });
      assert.ok(!existsSync(page), file);
    }
    const schema = previewCommand.run([pathOf("invalid/wrong-schema.json"), "--out", page]).err;
    const words = 'the document names "board-elements/2", not board-elements/1: it is read no further';
    assert.ok(schema.endsWith(`\n  const at /schema: ${words}\n`), schema);
  });

  it("leaves the document itself as it is, given as the page", () => {
    const text = JSON.stringify(readContractJson(`${FIXTURES}/valid/minimal.json`));
    const path = join(folder, "document.json");
    writeFileSync(path, text);
    assert.deepEqual(previewCommand.run([path, "--out", path]), {
      code: 1,
      out: "",
      err: `${path} is there already and is no file this command wrote: it is left as it is\n`,
    });
    assert.equal(readFileSync(path, "utf8"), text);
  });

  it("leaves a person's own HTML as it is, though it begins with a page's first four lines", () => {
    const html = '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>My own</title>\n';
    const path = join(folder, "own.html");
    writeFileSync(path, html);
    assert.deepEqual(previewCommand.run([pathOf("valid/minimal.json"), "--out", path]), {
      code: 1,
      out: "",
      err: `${path} is there already and is no file this command wrote: it is left as it is\n`,
    });
    assert.equal(readFileSync(path, "utf8"), html);
  });

  it("says why a document cannot be read, with no control character", () => {
    const missing = join(folder, "missing.json");
    const read = previewCommand.run([missing, "--out", join(folder, "none.html")]);
    assert.equal(read.code, 1);
    assert.ok(read.err.startsWith(`${missing} could not be read: ENOENT`));
    const broken = join(folder, "broken.json");
    writeFileSync(broken, '{"a": \u0007}');
    const { code, err } = previewCommand.run([broken, "--out", join(folder, "none.html")]);
    assert.equal(code, 1);
    assert.ok(err.startsWith(`${broken} is not JSON: `) && err.includes("[U+0007]") && !err.includes("\u0007"), err);
  });

  it("prints its help, and its usage for a line it does not take", () => {
    const usage = "usage: dashboards preview <document> --out <page>\n";
    for (const help of ["--help", "-h"]) {
      assert.deepEqual(previewCommand.run([help]), {
        code: 0,
        out:
          `${usage}draws a board-elements/1 document as one HTML file to look at\n` +
          "--out <page>  the file to write: a new one, or a page this command wrote before, which it replaces\n",
        err: "",
      });
    }
    assert.deepEqual(previewCommand.run([]), {
      code: 2,
      out: "",
      err: `<document> must be given, and nothing more; received 0\n${usage}(--help prints this)\n`,
    });
  });
});
