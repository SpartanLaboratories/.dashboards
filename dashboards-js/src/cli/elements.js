// The elements command: a board's data read from a file, made into its board-elements/1 document by the kind of board
// that reads it, and written. It writes nothing for data with problems, and over a file that is there only where that
// begins as its own documents do.
import { validate } from "../elements/validate.js";
import { boardKindOfDocument } from "../kinds/registry.js";
import { boardKinds } from "../kinds/shipped.js";
import { readArguments } from "./arguments.js";
import { done, fileRefused, lineRefused } from "./command.js";
import { readJsonFile, replaceFile } from "./files.js";
import { problemLine } from "./problems.js";

/** @import { BoardKinds } from "../kinds/types.js" */
/** @import { Command, CommandResult } from "./command.js" */

/**
 * What every document this command writes begins with, and by which it knows one of its own: a document on one line,
 * its schema first. A document written over several lines, as a person or another program writes one, begins otherwise.
 */
export const DOCUMENT_START = '{"schema":"board-elements/1",';

// The usage after the program's name, the line that states it, and what the help says after that line.
const USAGE = "elements <data> --out <document>";
const USAGE_LINE = `usage: dashboards ${USAGE}`;
const ABOUT = Object.freeze([
  "makes a board's data into its board-elements/1 document",
  "--out <document>  the file to write: a new one, or one that begins as the command's documents do, which it replaces",
]);

/**
 * Reads the data, makes its document, validates it and writes it.
 * @param {BoardKinds} registry
 * @param {readonly string[]} args  the command line after the command's name
 * @returns {CommandResult}
 */
function run(registry, args) {
  const asked = readArguments(args, { positionals: ["data"], options: ["out"] });
  if (asked.kind === "help") {
    return done([USAGE_LINE, ...ABOUT]);
  }
  if (asked.kind === "refused") {
    return lineRefused(asked.message, [USAGE_LINE]);
  }
  const path = /** @type {string} */ (asked.positionals[0]);
  const out = /** @type {string} */ (asked.options.get("out"));
  const read = readJsonFile(path);
  if (!read.success) {
    return fileRefused([read.message]);
  }
  const kind = boardKindOfDocument(registry, read.value);
  if (kind === undefined) {
    const schemas = registry.kinds.flatMap((one) => one.schemas).join(", ");
    return fileRefused([`${path} is no board's data: its schema is none of ${schemas}`]);
  }
  const made = kind.makeTree([read.value]);
  if (!made.success) {
    return fileRefused([`${path} is no valid ${kind.id} data:`, ...made.problems.map(problemLine)]);
  }
  const problems = validate(made.value);
  if (problems.length > 0) {
    return fileRefused([
      `${path} makes no valid board-elements/1 document, a fault of this program and not of the data:`,
      ...problems.map(problemLine),
    ]);
  }
  const refusal = replaceFile(out, `${JSON.stringify(made.value)}\n`, DOCUMENT_START);
  return refusal === undefined ? done([`wrote ${out}`]) : fileRefused([refusal]);
}

/**
 * The elements command over a registry of board kinds: its exit codes are 0 when the document is written, or for help;
 * 1 for data that cannot be read, names no schema of the registry or has problems, for a document made that breaks the
 * contract, or for a file that cannot be written or is another's; 2 for a command line it does not take. It blocks
 * until the files are read and written. It throws for a defect of the program, and for a document longer than the
 * longest string.
 * @param {BoardKinds} registry
 * @returns {Command}
 */
export function elementsCommandOf(registry) {
  return Object.freeze({
    name: "elements",
    usage: USAGE,
    about: ABOUT,
    run: (/** @type {readonly string[]} */ args) => run(registry, args),
  });
}

/**
 * The elements command over the kinds of board the package ships.
 * @type {Command}
 */
export const elementsCommand = elementsCommandOf(boardKinds);
