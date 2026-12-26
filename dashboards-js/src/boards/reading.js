// The checked reading of a data document's fields: readers that take a value as JSON.parse gives it and return it in
// the form a model holds, or gather what is wrong with it. A reader never throws and never stops at the first fault:
// it gathers each fault with the path of its value, and problemsOf gives them as rule problems in the order of the
// document. null, undefined and a string of white space alone each stand for a value left out. What a reader returns
// is frozen and shares no object with the document. The one thing a reader changes is the list it gathers into.
import { inDocumentOrder } from "../elements/order.js";
import { pointerTo, ruleProblem } from "../elements/problem.js";
import { describeReceived } from "../elements/refusal.js";

/**
 * The place of a value in its document: the names and indexes that lead to it, unescaped.
 * @typedef {readonly (string | number)[]} Path
 */
/**
 * A fault a reader found: the id of the rule it breaks, its place and what was found there.
 * @typedef {{ readonly rule: string; readonly path: Path; readonly message: string }} Gathered
 */
/**
 * A reader of one value: it returns the value read, or undefined for one that is left out or at fault, whose fault it
 * gathers into found.
 * @template T
 * @typedef {(value: unknown, path: Path, found: Gathered[]) => T | undefined} Reader
 */
/**
 * What a reader reads.
 * @template R
 * @typedef {R extends Reader<infer T> ? T : never} Read
 */

//region Values
/**
 * Whether a value is given: false for undefined, for null and for a string that is empty or white space alone.
 * @param {unknown} value
 * @returns {boolean}
 */
export function present(value) {
  return value !== undefined && value !== null && (typeof value !== "string" || value.trim() !== "");
}

/**
 * Gathers a value of another type than its field takes.
 * @param {string} type  the type the field takes, with its article
 * @param {unknown} value
 * @param {Path} path
 * @param {Gathered[]} found
 * @returns {undefined}
 */
function wrongType(type, value, path, found) {
  found.push({ rule: "field-type", path, message: `must be ${type}. Received ${describeReceived(value)}` });
  return undefined;
}

/**
 * Gathers a value of the right type and the wrong form.
 * @param {string} form  what the value must be, such as "a day of the calendar"
 * @param {unknown} value
 * @param {Path} path
 * @param {Gathered[]} found
 * @returns {undefined}
 */
export function wrongForm(form, value, path, found) {
  found.push({ rule: "field-form", path, message: `must be ${form}. Received ${describeReceived(value)}` });
  return undefined;
}

/**
 * Reads a string, as it is written. A value of another type is a field-type.
 * @type {Reader<string>}
 */
export function readText(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  return typeof value === "string" ? value : wrongType("a string", value, path, found);
}

/**
 * Reads true or false. A value of another type is a field-type.
 * @type {Reader<boolean>}
 */
export function readFlag(value, path, found) {
  if (!present(value)) {
    return undefined;
  }
  return typeof value === "boolean" ? value : wrongType("true or false", value, path, found);
}

/**
 * The reader of a whole number of a least value or more that a JavaScript number holds exactly. A value that is no
 * number is a field-type; a number of another form is a field-form.
 * @param {number} least  the least number the field takes
 * @returns {Reader<number>}
 */
export function countFrom(least) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (typeof value !== "number") {
      return wrongType("a number", value, path, found);
    }
    if (!Number.isSafeInteger(value) || value < least) {
      return wrongForm(`a whole number of ${least} or more`, value, path, found);
    }
    // -0, which JSON can write, is read as 0.
    return value + 0;
  };
}
//endregion

//region Lists and objects
/**
 * The reader of a list, each entry read by one reader; an entry that reads as undefined is left out. A value that is
 * no list is a field-type.
 * @template T
 * @param {Reader<T>} entry
 * @returns {Reader<readonly T[]>}
 */
export function listOf(entry) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!Array.isArray(value)) {
      return wrongType("a list", value, path, found);
    }
    /** @type {T[]} */
    const entries = [];
    for (let index = 0; index < value.length; index += 1) {
      const read = entry(value[index], [...path, index], found);
      if (read !== undefined) {
        entries.push(read);
      }
    }
    return Object.freeze(entries);
  };
}

/**
 * Whether a value is a JSON object.
 * @param {unknown} value
 * @returns {value is Readonly<Record<string, unknown>>}
 */
export function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Whether an object holds a field of its own that is given.
 * @param {Readonly<Record<string, unknown>>} value
 * @param {string} name
 * @returns {boolean}
 */
export function holds(value, name) {
  return Object.hasOwn(value, name) && present(value[name]);
}

/**
 * The reader of an object: its known fields, each by its own reader, in the order the object holds them. A field the
 * table does not name is left unread, whatever it holds. A value that is no object is a field-type; a required field
 * that is not given is a field-required at the object, its message naming the field.
 * @template {Readonly<Record<string, Reader<unknown>>>} F
 * @param {F} fields  the reader of each known field, by its name
 * @param {readonly (keyof F & string)[]} [required]  the names of the fields the object must hold
 * @returns {Reader<{ readonly [K in keyof F]?: Read<F[K]> }>}  the fields read, one that reads as undefined left out
 */
export function objectOf(fields, required = []) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!isObject(value)) {
      return wrongType("an object", value, path, found);
    }
    for (const name of required) {
      if (!holds(value, name)) {
        found.push({ rule: "field-required", path, message: `must hold the field ${JSON.stringify(name)}` });
      }
    }
    /** @type {[string, unknown][]} */
    const entries = [];
    for (const name of Object.keys(value)) {
      const reader = Object.hasOwn(fields, name) ? fields[name] : undefined;
      const read = reader?.(value[name], [...path, name], found);
      if (read !== undefined) {
        entries.push([name, read]);
      }
    }
    return /** @type {{ readonly [K in keyof F]?: Read<F[K]> }} */ (Object.freeze(Object.fromEntries(entries)));
  };
}
//endregion

//region Open maps
/**
 * The order of two strings by their UTF-16 code units, the same wherever it is worked out.
 * @param {string} first
 * @param {string} second
 * @returns {number}  below 0, 0 or above 0
 */
export function byCodeUnits(first, second) {
  return first < second ? -1 : Number(first > second);
}

/**
 * The order of names where some are known: the known ones first, in the order they are given, then the others by their
 * UTF-16 code units.
 * @param {readonly string[]} known
 * @returns {(first: string, second: string) => number}
 */
export function knownFirst(known) {
  /** @param {string} name */
  const place = (name) => (known.includes(name) ? known.indexOf(name) : known.length);
  return (first, second) => place(first) - place(second) || byCodeUnits(first, second);
}

/**
 * The reader of a map of names to whole numbers from 0: the known names first, in their order, then the others in the
 * order of the names. A name whose value is null, an empty string or white space alone is left out. A value that is no
 * object is a field-type; a value of the map that is no such number is a problem at it.
 * @param {readonly string[]} known  the names the reader's caller knows
 * @returns {Reader<readonly (readonly [string, number])[]>}
 */
export function countsOf(known) {
  const readCount = countFrom(0);
  const order = knownFirst(known);
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!isObject(value)) {
      return wrongType("an object", value, path, found);
    }
    /** @type {(readonly [string, number])[]} */
    const counts = [];
    for (const name of Object.keys(value)) {
      const count = readCount(value[name], [...path, name], found);
      if (count !== undefined) {
        counts.push(Object.freeze(/** @type {const} */ ([name, count])));
      }
    }
    return Object.freeze(counts.toSorted(([first], [second]) => order(first, second)));
  };
}
//endregion

//region Problems
/**
 * Gathers each entry that repeats in a list, one with the identity of an earlier entry, as an entry-once.
 * @template T
 * @param {readonly T[]} entries
 * @param {(entry: T) => string | undefined} identity  an entry's identity; an entry with none is passed over
 * @param {(entry: T, index: number) => Path} identityPath  the place of an entry's identity
 * @param {Gathered[]} found
 */
export function checkOnce(entries, identity, identityPath, found) {
  /** @type {Set<string>} */
  const seen = new Set();
  entries.forEach((entry, index) => {
    const name = identity(entry);
    if (name === undefined) {
      return;
    }
    if (seen.has(name)) {
      found.push({
        rule: "entry-once",
        path: identityPath(entry, index),
        message: `must stand once in its list. ${describeReceived(name)} stands before it`,
      });
    }
    seen.add(name);
  });
}

/**
 * The faults gathered from a document as rule problems, in the order their places stand in the document's text: an
 * object before what it holds, and its fields in the order it holds them.
 * @param {unknown} document  the document that was read
 * @param {readonly Gathered[]} found
 * @returns {readonly import("../elements/types.js").RuleProblem[]}  frozen, each place a JSON Pointer
 */
export function problemsOf(document, found) {
  const problems = found.map(({ rule, path, message }) => ruleProblem(rule, pointerTo("", ...path), message));
  return /** @type {readonly import("../elements/types.js").RuleProblem[]} */ (inDocumentOrder(document, problems));
}
//endregion
