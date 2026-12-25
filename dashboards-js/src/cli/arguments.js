// The reading of a command's own part of the command line, by Node's own parseArgs, strictly: an option the command
// does not name, one with no value, one given twice, an argument too few or too many are each refused, in words, before
// the command does anything. It reads the line it is given alone, and keeps nothing between calls.
import { parseArgs } from "node:util";
import { codeOf } from "./errors.js";

/**
 * What a command takes, all of it required: the names of its positional arguments, in order, and of its options, each
 * with a value.
 * @typedef {{ readonly positionals: readonly string[]; readonly options: readonly string[] }} ArgumentForm
 */

/**
 * What a command line asks: help; or nothing the command takes, and why; or its arguments, the positional ones in
 * order and the options by name, each present.
 * @typedef {{ readonly kind: "help" }
 *   | { readonly kind: "refused"; readonly message: string }
 *   | {
 *     readonly kind: "given";
 *     readonly positionals: readonly string[];
 *     readonly options: ReadonlyMap<string, string>;
 *   }} Arguments
 */

/**
 * Reads a command's arguments. --help and -h ask for help, wherever they stand on a line that is otherwise taken. An
 * option is written --name value or --name=value. Pure.
 * @param {readonly string[]} args  the command line after the command's name
 * @param {ArgumentForm} form
 * @returns {Arguments}
 * @throws whatever parseArgs throws for a defect of the program, such as args that are no list.
 */
export function readArguments(args, form) {
  /** @type {{ readonly values: { readonly [name: string]: unknown }; readonly positionals: readonly string[] }} */
  let read;
  try {
    // Each option may stand more than once for parseArgs, so that one given twice is seen here and refused: alone, it
    // would take the last.
    read = parseArgs({
      args: /** @type {string[]} */ (args),
      strict: true,
      allowPositionals: true,
      options: {
        ...Object.fromEntries(form.options.map((name) => [name, { type: "string", multiple: true }])),
        help: { type: "boolean", short: "h" },
      },
    });
  } catch (error) {
    // The codes of parseArgs' refusals of a line all begin so; any other error is a defect of the program.
    if (error instanceof Error && codeOf(error)?.startsWith("ERR_PARSE_ARGS_") === true) {
      return { kind: "refused", message: String(error.message.split("\n")[0]) };
    }
    throw error;
  }
  const { values, positionals } = read;
  if (values["help"] === true) {
    return { kind: "help" };
  }
  if (positionals.length !== form.positionals.length) {
    const names = form.positionals.map((name) => `<${name}>`).join(" ");
    return {
      kind: "refused",
      message: `${names} must be given, and nothing more; received ${positionals.length}`,
    };
  }
  /** @type {Map<string, string>} */
  const options = new Map();
  for (const name of form.options) {
    const [value, ...more] = /** @type {readonly string[]} */ (values[name] ?? []);
    if (value === undefined || value === "") {
      return { kind: "refused", message: `--${name} must be given, with a value` };
    }
    if (more.length > 0) {
      return { kind: "refused", message: `--${name} must be given once` };
    }
    options.set(name, value);
  }
  return { kind: "given", positionals, options };
}
