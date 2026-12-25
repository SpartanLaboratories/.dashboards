// Holds src/cli/files.js against what a disk seldom does: a write or a read that takes fewer bytes than it is asked
// for, and a write that fails part-way; and against a defect of the program, which is thrown on and never put in words.
// Node's file functions are stood in for by ones that keep one file in memory, so no disk is touched.
import assert from "node:assert/strict";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { describe, it, mock } from "node:test";
import { readJsonFile, replaceFile } from "../../../src/cli/files.js";

const PATH = "page.html";
const START = "start é\n";
const HANDLE = 1_000;

/** @param {string} code @returns {Error} */
const systemError = (code) => Object.assign(new Error(`${code}: made by the test`), { code });

/** A function of Node's, or a stand-in for one. @typedef {(...args: any[]) => unknown} Stand */

/**
 * Runs an action with some of Node's file functions stood in for, and puts them back.
 * @template T
 * @param {Readonly<Record<string, Stand>>} stands  by the name of the function each stands in for
 * @param {() => T} action
 * @returns {T}
 */
function withStands(stands, action) {
  for (const [name, stand] of Object.entries(stands)) {
    mock.method(/** @type {any} */ (fs), name, stand);
  }
  // The module under test imports these functions by name, and sees the stand-ins once the exports are brought in line.
  syncBuiltinESMExports();
  try {
    return action();
  } finally {
    mock.restoreAll();
    syncBuiltinESMExports();
  }
}

/**
 * Writes a text over a file kept in memory, which takes and gives a few bytes at a time.
 * @param {string | undefined} content  the file's, or undefined for none
 * @param {string} text
 * @param {number} [room]  how many bytes can be written before the disk is full
 * @param {Readonly<Record<string, Stand>>} [others]  stand-ins to take in place of the file's own
 * @returns {{ readonly refusal: string | undefined; readonly content: string; readonly opened: number;
 *   readonly closed: number; readonly calls: number }}  calls, the reads and writes made
 */
function replaced(content, text, room = Infinity, others = {}) {
  let bytes = content === undefined ? undefined : Buffer.from(content);
  let [opened, closed, calls, taken] = [0, 0, 0, 0];
  const held = () => /** @type {Buffer} */ (bytes);
  /** @type {Record<string, Stand>} */
  const disk = {
    openSync(_path, flags) {
      if (flags === "wx" && bytes !== undefined) {
        throw systemError("EEXIST");
      }
      bytes ??= Buffer.alloc(0);
      opened += 1;
      return HANDLE;
    },
    closeSync(handle) {
      assert.equal(handle, HANDLE);
      closed += 1;
    },
    fstatSync: () => ({ isFile: () => true }),
    readSync(_handle, into, offset, length, position) {
      calls += 1;
      return held().copy(into, offset, position, Math.min(position + Math.min(length, 3), held().length));
    },
    writeSync(_handle, from, offset, length, position) {
      calls += 1;
      const size = Math.min(length, 3, room - taken);
      if (size <= 0) {
        throw systemError("ENOSPC");
      }
      taken += size;
      const grown = Buffer.alloc(Math.max(held().length, position + size));
      held().copy(grown);
      from.copy(grown, position, offset, offset + size);
      bytes = grown;
      return size;
    },
    ftruncateSync(_handle, length) {
      bytes = Buffer.from(held().subarray(0, length));
    },
  };
  const refusal = withStands({ ...disk, ...others }, () => replaceFile(PATH, text, START));
  return { refusal, content: held().toString("utf8"), opened, closed, calls };
}

describe("src/cli/files.js", () => {
  it("writes all of a text to a file that takes a few bytes at a time", () => {
    const text = `${START}and é more`;
    const { refusal, content, opened, closed, calls } = replaced(undefined, text);
    assert.deepEqual([refusal, content, opened, closed], [undefined, text, 1, 1]);
    assert.ok(calls > 1);
  });

  it("knows a file of its own by a start that is read a few bytes at a time, and no other", () => {
    const text = `${START}new`;
    const own = replaced(`${START}old, and longer than the new one`, text);
    assert.deepEqual([own.refusal, own.content, own.opened, own.closed], [undefined, text, 1, 1]);
    const foreign = `${START.slice(0, -1)}x and more`;
    const left = replaced(foreign, text);
    assert.ok(left.refusal?.endsWith("it is left as it is"), left.refusal);
    assert.deepEqual([left.content, left.opened, left.closed], [foreign, 1, 1]);
  });

  it("says why a write failed part-way, closes the file and leaves what it wrote over the old page's start", () => {
    for (const [before, after] of [
      [undefined, `${START}and`],
      [`${START}old, and longer than the new one`, `${START}and, and longer than the new one`],
    ]) {
      const room = Buffer.byteLength(`${START}and`);
      const { refusal, content, opened, closed, calls } = replaced(before, `${START}and more`, room);
      assert.equal(refusal, `${PATH} could not be written: ENOSPC: made by the test`);
      assert.deepEqual([content, opened, closed], [after, 1, 1]);
      assert.ok(calls > 1);
    }
  });

  it("throws a defect of the program on, out of a read, an opening and a write", () => {
    const defect = new TypeError("a defect made by the test");
    const fail = () => {
      throw defect;
    };
    const thrown = (/** @type {unknown} */ error) => error === defect;
    assert.throws(() => withStands({ readFileSync: fail }, () => readJsonFile(PATH)), thrown);
    for (const name of ["openSync", "writeSync"]) {
      assert.throws(() => replaced(undefined, `${START}x`, Infinity, { [name]: fail }), thrown, name);
    }
  });
});
