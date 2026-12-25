// The code of a system error or of one of Node's own errors, by which the command line tells a file's fault or a line's
// from a defect of the program.

/**
 * The code of an error: such as ENOENT for one of the system's and ERR_PARSE_ARGS_UNKNOWN_OPTION for one of Node's own.
 * Pure.
 * @param {unknown} error  anything thrown
 * @returns {string | undefined}  undefined for what carries no code that is a string
 */
export function codeOf(error) {
  if (!(error instanceof Error) || !("code" in error)) {
    return undefined;
  }
  return typeof error.code === "string" ? error.code : undefined;
}
