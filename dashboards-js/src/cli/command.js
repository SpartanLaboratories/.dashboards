// What a command of the package is, and the three ways one ends. A command prints nothing itself: it returns its exit
// code and its two outputs, so that every answer is tested without a process. Each text is written through plainText,
// so that no string of a file reaches a terminal as a control character.
import { plainText } from "../preview/text.js";

/**
 * How a command ended: its exit code, 0 done, 1 for a file and 2 for the command line, and what it writes on standard
 * output and on standard error.
 * @typedef {{ readonly code: 0 | 1 | 2; readonly out: string; readonly err: string }} CommandResult
 */

/**
 * A command: its name, its usage after the program's name, the lines its own help prints after that, and what runs it
 * from the command line after its name. run throws for a defect of the program, and for a text to write that is
 * longer than the longest string.
 * @typedef {{
 *   readonly name: string;
 *   readonly usage: string;
 *   readonly about: readonly string[];
 *   readonly run: (args: readonly string[]) => CommandResult;
 * }} Command
 */

/**
 * Texts as lines of an output, each one line whatever it holds.
 * @param {readonly string[]} texts
 * @returns {string}
 */
function lines(texts) {
  return texts.map((text) => `${plainText(text)}\n`).join("");
}

/**
 * The end of a command that did what it was asked: exit code 0, and the texts on standard output, a line each. Pure.
 * @param {readonly string[]} texts
 * @returns {CommandResult}
 */
export function done(texts) {
  return { code: 0, out: lines(texts), err: "" };
}

/**
 * The end of a command that a file stopped, one it could not read, take or write: exit code 1, and the texts on
 * standard error, a line each. Pure.
 * @param {readonly string[]} texts
 * @returns {CommandResult}
 */
export function fileRefused(texts) {
  return { code: 1, out: "", err: lines(texts) };
}

/**
 * The end of a command whose command line is not taken: exit code 2, and on standard error the message, the usage and
 * how to ask for it, a line each. Pure.
 * @param {string} message
 * @param {readonly string[]} usage
 * @returns {CommandResult}
 */
export function lineRefused(message, usage) {
  return { code: 2, out: "", err: lines([message, ...usage, "(--help prints this)"]) };
}
