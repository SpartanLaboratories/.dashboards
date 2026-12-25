// Holds src/cli/files.js on the machine's own files, in a new temporary folder: a JSON file read strictly, and a file
// written only where there is none or over one of the command's own, and never into a stream of another.
import assert from "node:assert/strict";
import {
  chmodSync,
  closeSync,
  mkdirSync,
  mkdtempSync,
  openSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { devNull, tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { readJsonFile, replaceFile } from "../../../src/cli/files.js";

const folder = mkdtempSync(join(tmpdir(), "dashboards-files-"));
after(() => rmSync(folder, { recursive: true, force: true }));

/**
 * A file of the folder with this content.
 * @param {string} name
 * @param {string | Uint8Array} content
 * @returns {string}  its path
 */
function fileOf(name, content) {
  const path = join(folder, name);
  writeFileSync(path, content);
  return path;
}

const START = "start of é\n";
const left = (/** @type {string} */ path) =>
  `${path} is there already and is no file this command wrote: it is left as it is`;

describe("src/cli/files.js", () => {
  it("reads a JSON file, with and without a byte order mark", () => {
    const value = { a: ["é", 1] };
    assert.deepEqual(readJsonFile(fileOf("plain.json", JSON.stringify(value))), { success: true, value });
    assert.deepEqual(readJsonFile(fileOf("mark.json", `\uFEFF${JSON.stringify(value)}`)), { success: true, value });
  });

  it("refuses a file that is not UTF-8, is not JSON, is missing or is a folder", () => {
    const latin = fileOf("latin.json", Uint8Array.of(0x22, 0xe9, 0x22));
    assert.deepEqual(readJsonFile(latin), { success: false, message: `${latin} is not UTF-8` });
    const broken = fileOf("broken.json", "{");
    const missing = join(folder, "missing.json");
    for (const [path, words] of [
      [broken, `${broken} is not JSON: `],
      [missing, `${missing} could not be read: ENOENT`],
      [folder, `${folder} could not be read: EISDIR`],
    ]) {
      const read = readJsonFile(String(path));
      assert.ok(!read.success && read.message.startsWith(String(words)), JSON.stringify(read));
    }
  });

  it("writes a new file, and one of its own whole, over a longer one", () => {
    const path = join(folder, "page.html");
    assert.equal(replaceFile(path, `${START}first é, and longer`, START), undefined);
    assert.equal(readFileSync(path, "utf8"), `${START}first é, and longer`);
    assert.equal(replaceFile(path, `${START}short`, START), undefined);
    assert.equal(readFileSync(path, "utf8"), `${START}short`);
  });

  it("leaves any other file as it is, byte for byte", () => {
    for (const [name, content] of [
      ["other.txt", "another file, longer than the start is"],
      ["empty.txt", ""],
      ["shorter.txt", START.slice(0, -1)],
    ]) {
      const path = fileOf(String(name), String(content));
      assert.equal(replaceFile(path, `${START}x`, START), left(path));
      assert.equal(readFileSync(path, "utf8"), content);
    }
  });

  it("leaves a page it may not write as it is, and says so", () => {
    const old = `${START}old`;
    const path = fileOf("read-only.html", old);
    chmodSync(path, 0o444);
    try {
      // An administrator of Linux may write a read-only file all the same, and the page is then replaced.
      let may = true;
      try {
        closeSync(openSync(path, "r+"));
      } catch {
        may = false;
      }
      const refusal = replaceFile(path, `${START}new`, START);
      if (may) {
        assert.equal(refusal, undefined);
      } else {
        assert.ok(refusal?.startsWith(`${path} could not be written: `), refusal);
      }
      assert.equal(readFileSync(path, "utf8"), may ? `${START}new` : old);
    } finally {
      chmodSync(path, 0o666);
    }
  });

  it("refuses a stream inside a file on Windows, where a colon names one, and writes such a name elsewhere", () => {
    const notes = fileOf("notes.txt", "notes of a person's own");
    const path = `${notes}:page.html`;
    const refusal = replaceFile(path, `${START}x`, START);
    if (process.platform === "win32") {
      assert.equal(refusal, `${path} is not written: on Windows a colon names a stream hidden inside a file`);
      assert.throws(() => readFileSync(path), { code: "ENOENT" });
    } else {
      assert.equal(refusal, undefined);
      assert.equal(readFileSync(path, "utf8"), `${START}x`);
    }
    assert.equal(readFileSync(notes, "utf8"), "notes of a person's own");
  });

  const elsewhere = process.platform === "win32" ? false : "only Windows has this form of a path";
  it("writes to a path in Windows' long form, whose drive has a colon", { skip: elsewhere }, () => {
    const path = join(folder, "long.html");
    assert.equal(replaceFile(`\\\\?\\${path}`, `${START}x`, START), undefined);
    assert.equal(readFileSync(path, "utf8"), `${START}x`);
  });

  it("refuses a device", () => {
    assert.equal(replaceFile(devNull, `${START}x`, START), left(devNull));
  });

  it("refuses a folder, which is still there, and a file in a folder that is not", () => {
    const inner = join(folder, "inner");
    mkdirSync(inner);
    assert.equal(typeof replaceFile(inner, `${START}x`, START), "string");
    assert.ok(statSync(inner).isDirectory());
    const lost = join(folder, "none", "page.html");
    assert.ok(replaceFile(lost, `${START}x`, START)?.startsWith(`${lost} could not be written: ENOENT`));
  });
});
