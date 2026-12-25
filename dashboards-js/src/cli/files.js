// The files a command reads and writes: a JSON document read strictly, and a file written only where there is none or
// over one the command wrote itself. Everything here is synchronous, and what the system refuses comes back in words;
// a defect of the program is thrown. A message names the file as it was given and may hold any character of it, so a
// caller prints it through plainText.
import { closeSync, fstatSync, ftruncateSync, openSync, readFileSync, readSync, writeSync } from "node:fs";
import { parse } from "node:path";
import { codeOf } from "./errors.js";

/**
 * A JSON file read: its value, or why there is none.
 * @typedef {{ readonly success: true; readonly value: unknown }
 *   | { readonly success: false; readonly message: string }} JsonRead
 */

/**
 * The words of an error the system or Node gave.
 * @param {unknown} error
 * @returns {string | undefined}  undefined for an error with no code, which is a defect of the program
 */
function systemMessage(error) {
  return codeOf(error) === undefined ? undefined : /** @type {Error} */ (error).message;
}

/**
 * Reads a file as JSON in UTF-8, strictly: a byte that is no UTF-8 refuses the file and is never replaced. A byte order
 * mark at its start is passed over. It blocks until the file is read.
 * @param {string} path
 * @returns {JsonRead}  a failure for a file that cannot be read, is not UTF-8 or is not JSON, its message naming the
 *   file
 * @throws {Error} for a defect of the program alone.
 */
export function readJsonFile(path) {
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(path));
    return { success: true, value: JSON.parse(text) };
  } catch (error) {
    if (error instanceof SyntaxError) {
      return { success: false, message: `${path} is not JSON: ${error.message}` };
    }
    if (codeOf(error) === "ERR_ENCODING_INVALID_ENCODED_DATA") {
      return { success: false, message: `${path} is not UTF-8` };
    }
    const message = systemMessage(error);
    if (message === undefined) {
      throw error;
    }
    return { success: false, message: `${path} could not be read: ${message}` };
  }
}

/**
 * Whether a path names a stream inside a file, which Windows keeps out of sight: a colon after the drive does so there.
 * On any other system a colon is a character like any other.
 * @param {string} path
 * @returns {boolean}
 */
function namesStream(path) {
  return process.platform === "win32" && path.slice(parse(path).root.length).includes(":");
}

/**
 * Opens a file to be written: a new one, or the one that is there, which is not changed by being opened.
 * @param {string} path
 * @returns {{ readonly handle: number; readonly isNew: boolean }}
 * @throws {Error} the system's, for a file it does not open.
 */
function openForWriting(path) {
  try {
    // "wx" makes a new file, or fails where there is one; "r+" below opens that one and cuts nothing off, so that it
    // can be checked before a byte of it is written.
    return { handle: openSync(path, "wx"), isNew: true };
  } catch (error) {
    if (codeOf(error) !== "EEXIST") {
      throw error;
    }
    return { handle: openSync(path, "r+"), isNew: false };
  }
}

/**
 * Whether an open file begins with some bytes.
 * @param {number} handle
 * @param {Uint8Array} start
 * @returns {boolean}
 */
function beginsWith(handle, start) {
  const found = Buffer.alloc(start.length);
  let length = 0;
  // A read may give fewer bytes than it is asked for, and gives none at the end of the file.
  for (let read = -1; read !== 0 && length < start.length; length += read) {
    read = readSync(handle, found, length, start.length - length, length);
  }
  return length === start.length && found.equals(start);
}

/**
 * Writes a text to a file as UTF-8: to a new file, or over one that begins with a given start, which it replaces whole.
 * Any other file that is there, a device, a pipe and a folder among them, is left as it is, byte for byte. The file
 * that is checked is the one that is written, whatever its path comes to name meanwhile. On Windows a path with a colon
 * after its drive names a stream inside a file, and is refused. It blocks until the file is written.
 * A write that fails part-way, as on a full disk, leaves what it wrote so far, with the rest of the page that was there
 * after it where that one was longer.
 * @param {string} path
 * @param {string} text
 * @param {string} start  what every file of the command's own begins with
 * @returns {string | undefined}  undefined when it is written, else why it is not, naming the file
 * @throws {Error} for a defect of the program alone.
 */
export function replaceFile(path, text, start) {
  if (namesStream(path)) {
    return `${path} is not written: on Windows a colon names a stream hidden inside a file`;
  }
  const bytes = Buffer.from(text, "utf8");
  try {
    const { handle, isNew } = openForWriting(path);
    try {
      // Both are read through the handle that writes, and not by the path, which may name another file by then.
      if (!fstatSync(handle).isFile() || !(isNew || beginsWith(handle, Buffer.from(start, "utf8")))) {
        return `${path} is there already and is no file this command wrote: it is left as it is`;
      }
      // A write may take fewer bytes than it is given: the next goes on where it stopped.
      for (let written = 0; written < bytes.length; ) {
        written += writeSync(handle, bytes, written, bytes.length - written, written);
      }
      ftruncateSync(handle, bytes.length);
      return undefined;
    } finally {
      closeSync(handle);
    }
  } catch (error) {
    const message = systemMessage(error);
    if (message === undefined) {
      throw error;
    }
    return `${path} could not be written: ${message}`;
  }
}
