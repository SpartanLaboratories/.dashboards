// The program's commands, and the choice of one by its name, the command line's first word. What follows the name is
// the command's own to read.
import { done, lineRefused } from "./command.js";
import { elementsCommand } from "./elements.js";
import { previewCommand } from "./preview.js";

/** @import { Command, CommandResult } from "./command.js" */

/**
 * Every command of the program, in the order its usage names them. Frozen.
 * @type {readonly Command[]}
 */
export const COMMANDS = Object.freeze([elementsCommand, previewCommand]);

/**
 * Runs a command line: the command its first word names, given the rest, or the program's usage for --help or -h in
 * the name's place. It reads and writes files as the command does, blocks until that is done, and prints nothing: its
 * caller writes the result out.
 * @param {readonly string[]} args  the command line after the program
 * @returns {CommandResult}
 * @throws {Error} for a defect of the program, and for a document or a page longer than the longest string.
 */
export function run(args) {
  const [name, ...rest] = args;
  const usage = [
    "usage: dashboards <command>",
    ...COMMANDS.map((command) => `  ${command.usage}  ${command.about[0]}`),
  ];
  if (name === "--help" || name === "-h") {
    return done(usage);
  }
  if (name === undefined) {
    return lineRefused("a command must be given", usage);
  }
  const command = COMMANDS.find((one) => one.name === name);
  return command === undefined ? lineRefused(`unknown command: ${name}`, usage) : command.run(rest);
}
