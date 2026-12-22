// The validation of a board-elements/1 document, as a reader of the major reads it: what the schema refuses that a
// reader refuses, and the breaks of the eight rules beyond the schema, in the order their places stand in the
// document's text. It is pure, keeps no state, and never throws for a JSON value.
import { inDocumentOrder } from "./order.js";
import { ruleProblem } from "./problem.js";
import { readDocument } from "./reading.js";
import { acrossElements, inOneElement } from "./rules.js";

/** @typedef {import("./types.js").Problem} Problem */

/** @type {readonly Problem[]} */
const NO_PROBLEMS = Object.freeze([]);

/**
 * The problems of a board-elements/1 document. A problem of the schema names the keyword that refuses the value, one
 * of const, type, required, pattern, maxLength, minimum, minItems, discriminator and enum; a problem of a rule names
 * the rule, one of key-once, key-target, target-kind, tabs-together, canvas-place, text-or-time, bar-bounds and
 * subject-once. What a newer document of the major holds that a reader of this one ignores or reads as a default
 * gives no problem. A document that names another schema or another major gives one problem, const at /schema, and no
 * other; a document that is no JSON object, such as null, an array or a number, gives one problem, type at "". The
 * schema is board-elements/1, and the rules and the rule for versions are those of contract/README.md. It is pure,
 * keeps no state between calls, and never throws for any JSON value.
 * @param {unknown} document  any JSON value, such as JSON.parse gives
 * @returns {readonly Problem[]}  frozen, each problem frozen, in the order their places stand in the document's text
 *   (of an object, the fields named as an array index first, in ascending order), the schema's before the rules' at
 *   one place; empty for a valid document
 */
export function validate(document) {
  const { problems, placed } = readDocument(document);
  const namesAnother = problems.some((problem) => problem.keyword === "const" && problem.at === "/schema");
  /** @type {Problem[]} */
  const all = [...problems];
  if (!namesAnother) {
    for (const problem of acrossElements(document, placed)) {
      all.push(problem);
    }
    for (const { element, at } of placed) {
      for (const broken of inOneElement(String(element["kind"]), element)) {
        all.push(ruleProblem(broken.rule, broken.field === "" ? at : `${at}/${broken.field}`, broken.message));
      }
    }
  }
  return all.length === 0 ? NO_PROBLEMS : inDocumentOrder(document, all);
}
