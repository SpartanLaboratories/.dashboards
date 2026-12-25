// Holds the one promise of src/cli/files.js that guards a person's own files: a file the command did not write is
// refused and keeps every byte.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { replaceFile } from "../../../src/cli/files.js";

const folder = mkdtempSync(join(tmpdir(), "dashboards-guard-"));
after(() => rmSync(folder, { recursive: true, force: true }));

describe("src/cli/files.js", () => {
  it("refuses a file that is not the command's own, and leaves its bytes", () => {
    const path = join(folder, "own.txt");
    const bytes = Buffer.from([0x00, 0xff, 0x0d, 0x0a, 0x41]);
    writeFileSync(path, bytes);
    assert.equal(typeof replaceFile(path, "start and more", "start"), "string");
    assert.deepEqual(readFileSync(path), bytes);
  });
});
