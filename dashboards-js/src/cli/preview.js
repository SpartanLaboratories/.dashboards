// The preview command: a board-elements/1 document read from a file, held to the validation, and written as one HTML
// file to look at. It writes nothing for a document with problems, and only over a page of its own.
import { validate } from "../elements/validate.js";
import { PAGE_START, previewPage } from "../preview/page.js";
import { readArguments } from "./arguments.js";
import { done, fileRefused, lineRefused } from "./command.js";
import { readJsonFile, replaceFile } from "./files.js";

/** @import { Problem, Tree } from "../elements/types.js" */
/** @import { Command, CommandResult } from "./command.js" */

// The usage after the program's name, the line that states it, and what the help says after that line.
const USAGE = "preview <document> --out <page>";
const USAGE_LINE = `usage: dashboards ${USAGE}`;
const ABOUT = Object.freeze([
  "draws a board-elements/1 document as one HTML file to look at",
  "--out <page>  the file to write: a new one, or a page this command wrote before, which it replaces",
]);

/**
 * A problem of a document, as one line.
 * @param {Problem} problem
 * @returns {string}
 */
function problemLine({ keyword, rule, at, message }) {
  return `  ${keyword ?? rule} at ${at === "" ? "the document" : at}: ${message}`;
}

/**
 * Reads the document, validates it and writes its page.
 * @param {readonly string[]} args  the command line after the command's name
 * @returns {CommandResult}
 */
function run(args) {
  const asked = readArguments(args, { positionals: ["document"], options: ["out"] });
  if (asked.kind === "help") {
    return done([USAGE_LINE, ...ABOUT]);
  }
  if (asked.kind === "refused") {
    return lineRefused(asked.message, [USAGE_LINE]);
  }
  const path = /** @type {string} */ (asked.positionals[0]);
  const page = /** @type {string} */ (asked.options.get("out"));
  const read = readJsonFile(path);
  if (!read.success) {
    return fileRefused([read.message]);
  }
  const problems = validate(read.value);
  if (problems.length > 0) {
    return fileRefused([`${path} is no valid board-elements/1 document:`, ...problems.map(problemLine)]);
  }
  const refusal = replaceFile(page, previewPage(/** @type {Tree} */ (read.value)), PAGE_START);
  return refusal === undefined ? done([`wrote ${page}`]) : fileRefused([refusal]);
}

/**
 * The preview command. Its exit codes: 0 when the page is written, or for help; 1 for a document that cannot be read or
 * has problems, or a page that cannot be written or is another's file; 2 for a command line it does not take. It
 * throws for a defect of the program, and for a page longer than the longest string.
 * @type {Command}
 */
export const previewCommand = Object.freeze({ name: "preview", usage: USAGE, about: ABOUT, run });
