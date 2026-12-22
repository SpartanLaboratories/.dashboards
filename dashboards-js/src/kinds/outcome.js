// The two forms of the outcome a kind's code returns, and their builders: { success: true, value } for a tree made, and
// { success: false, problems } for the problems that kept the code from one. Both are frozen plain objects, told apart
// by success alone. Every function here is pure.
import { isPointer } from "../elements/problem.js";
import { typeRefusal, valueRefusal } from "../elements/refusal.js";

/** @typedef {import("../elements/types.js").Problem} Problem */
/**
 * @template T
 * @typedef {import("./types.js").Outcome<T>} Outcome
 */

/**
 * Whether a value is a problem of either form: a plain object of exactly a keyword or a rule, an at and a message,
 * the keyword or rule a string that is not empty, the at a JSON Pointer and the message a string.
 * @param {unknown} value
 * @returns {value is Problem}
 */
function isProblem(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const fields = /** @type {Readonly<Record<string, unknown>>} */ (value);
  const names = Object.keys(fields).toSorted();
  const id = names.includes("keyword") ? "keyword" : "rule";
  // Exactly three fields, so that a problem with both a keyword and a rule, or with a field more, is refused.
  return (
    names.length === 3 &&
    names.join() === ["at", id, "message"].toSorted().join() &&
    typeof fields[id] === "string" &&
    fields[id] !== "" &&
    isPointer(fields["at"]) &&
    typeof fields["message"] === "string"
  );
}

/**
 * The outcome of a kind's code that made its value. It is pure: the value is neither copied nor frozen.
 * @template T
 * @param {T} value  the value made, a tree for a kind's code
 * @returns {Outcome<T>}  { success: true, value }, frozen; the value is the one given, as it is
 */
export function success(value) {
  return Object.freeze({ success: /** @type {const} */ (true), value });
}

/**
 * The outcome of a kind's code that could not make its value, for the problems that kept it from one. It is pure: it
 * changes neither the list nor its problems.
 * @param {readonly Problem[]} problems  one problem or more, each a schema problem or a rule problem, as
 *   schemaProblem and ruleProblem build them
 * @returns {Outcome<never>}  { success: false, problems }, frozen, with a frozen copy of the list
 * @throws {TypeError} for a problems argument that is no array, is empty, or holds an entry that is no problem: a
 *   defect of the caller.
 */
export function failure(problems) {
  if (!Array.isArray(problems)) {
    throw typeRefusal("failure", "problems", "array", problems);
  }
  if (problems.length === 0) {
    throw valueRefusal("failure", "problems", "hold 1 entry or more", problems);
  }
  // By index up to the length, so that a hole is read as the entry that is no problem it is.
  for (let index = 0; index < problems.length; index += 1) {
    const entry = problems[index];
    if (!isProblem(entry)) {
      throw valueRefusal("failure", `problems[${index}]`, "be a schema problem or a rule problem", entry);
    }
  }
  const copied = /** @type {readonly Problem[]} */ (
    Object.freeze(problems.map((entry) => Object.freeze({ ...entry })))
  );
  return Object.freeze({ success: /** @type {const} */ (false), problems: copied });
}
