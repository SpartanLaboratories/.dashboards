// The checked reading of any board's data document: readers that take a value as JSON.parse gives it and return it in
// the form a model holds, or gather what is wrong with it, and the reading of a whole document by the schema it names.
// A reader never throws and never stops at the first fault: it gathers each fault with the path of its value, and
// problemsOf gives them as rule problems in the order of the document. null, undefined and a string of white space
// alone each stand for a value left out. What a reader returns is frozen and shares no object with the document. The
// one thing a reader changes is the list it gathers into. Beside the readers of values, lists and objects stand those
// of what waits on what, of an object's names, those that enter a key as they are and those that are free text, and of
// plain values that each stand once, and the most levels a board's tree has.
import { inDocumentOrder } from "../elements/order.js";
import { pointerTo, ruleProblem } from "../elements/problem.js";
import { describeReceived } from "../elements/refusal.js";
import { failure, success } from "../kinds/outcome.js";
import { dayOfMoment, formatStamp, parseStamp } from "./calendar.js";
import { issueIdentity } from "./links.js";

/** @import { Blocked, Dependency } from "./types.js" */

/**
 * @template T
 * @typedef {import("../kinds/types.js").Outcome<T>} Outcome
 */
/**
 * The place of a value in its document: the names and indexes that lead to it, unescaped.
 * @typedef {readonly (string | number)[]} Path
 */
/**
 * A fault a reader found: the id of the rule it breaks, its place and what was found there.
 * @typedef {{ readonly rule: string; readonly path: Path; readonly message: string }} Gathered
 */
/**
 * A reader of one value: value, the value as JSON.parse gives it; path, its place in the document; and found, the list
 * the reader adds each fault to. It returns the value read, or undefined for one that is left out or at fault.
 * @template T
 * @typedef {(value: unknown, path: Path, found: Gathered[]) => T | undefined} Reader
 */
/**
 * What a reader reads.
 * @template R
 * @typedef {R extends Reader<infer T> ? T : never} Read
 */
/**
 * A moment as the data writes it: written, the string itself; for a stamp, stamp, its whole-second UTC form, and
 * seconds, its whole seconds from 1970; and day, the number of the day its first ten characters write, once the white
 * space at the string's ends is taken off, where they write one.
 * @typedef {{
 *   readonly written: string;
 *   readonly stamp?: string;
 *   readonly seconds?: number;
 *   readonly day?: number;
 * }} Moment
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
export function wrongType(type, value, path, found) {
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

//region Strings of a form
// A character no name in an element's key holds: white space, '/' or '#'.
//language=RegExp
const NO_NAME_CHARACTER = /[\s/#]/u;

/**
 * Whether a string may stand in an element's key as a name.
 * @param {string} text
 * @returns {boolean}
 */
export function isName(text) {
  return text !== "" && !NO_NAME_CHARACTER.test(text);
}

/**
 * Reads a repository: <owner>/<name>, neither part empty nor holding white space, '/' or '#'.
 * @type {Reader<string>}
 */
export function readRepository(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  const parts = text.split("/");
  return parts.length === 2 && parts.every(isName) ? text : wrongForm("<owner>/<name>", value, path, found);
}

/**
 * Reads a name that enters an element's key: it holds no white space, '/' or '#'.
 * @type {Reader<string>}
 */
export function readName(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  return isName(text) ? text : wrongForm("a name without white space, '/' or '#'", value, path, found);
}

/**
 * Reads a stamp as whole seconds from 1970.
 * @type {Reader<number>}
 */
export function readStamp(value, path, found) {
  const text = readText(value, path, found);
  if (text === undefined) {
    return undefined;
  }
  return parseStamp(text) ?? wrongForm("a stamp that names an instant, with its zone", value, path, found);
}

/**
 * Reads a moment: any string, with what it says where it is a stamp or begins with a day.
 * @type {Reader<Moment>}
 */
export function readMoment(value, path, found) {
  const written = readText(value, path, found);
  if (written === undefined) {
    return undefined;
  }
  const seconds = parseStamp(written);
  const day = dayOfMoment(written);
  return Object.freeze({
    written,
    ...(seconds === undefined ? {} : { stamp: formatStamp(seconds), seconds }),
    ...(day === undefined ? {} : { day }),
  });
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

//region Readers built from others
/**
 * A reader with what it reads made into another value, or into undefined, which leaves it out.
 * @template T, U
 * @param {Reader<T>} reader
 * @param {(read: T, path: Path, found: Gathered[]) => U | undefined} make
 * @returns {Reader<U>}
 */
export function made(reader, make) {
  return (value, path, found) => {
    const read = reader(value, path, found);
    return read === undefined ? undefined : make(read, path, found);
  };
}

/**
 * A reader of an object that must hold one of some fields, the ones an identity is read from.
 * @template T
 * @param {Reader<T>} reader
 * @param {readonly string[]} names
 * @returns {Reader<T>}
 */
export function withOneOf(reader, names) {
  return (value, path, found) => {
    if (isObject(value) && !names.some((name) => holds(value, name))) {
      const words = names.map((name) => JSON.stringify(name)).join(" or ");
      found.push({ rule: "field-required", path, message: `must hold the field ${words}` });
    }
    return reader(value, path, found);
  };
}

/**
 * The reader of a list whose entries each stand once, by their identity.
 * @template T
 * @param {Reader<T>} entry
 * @param {(entry: T) => readonly [string, string] | undefined} identity  an entry's identity and the name of the field
 *   it is read from; undefined for an entry whose identity could not be read
 * @returns {Reader<readonly T[]>}
 */
export function onceBy(entry, identity) {
  // Each entry is read with its path, since one that reads as undefined is left out and moves those after it.
  const readEntries = listOf(made(entry, (read, path) => ({ read, path })));
  return made(readEntries, (entries, _, found) => {
    checkOnce(
      entries,
      ({ read }) => identity(read)?.[0],
      ({ read, path }) => [...path, identity(read)?.[1] ?? ""],
      found,
    );
    return Object.freeze(entries.map(({ read }) => read));
  });
}

/**
 * The reader of a list of plain values that each stand once.
 * @template {string | number} T
 * @param {Reader<T>} entry
 * @returns {Reader<readonly T[]>}
 */
export function onceOf(entry) {
  // Each value is read with its path, since one that reads as undefined is left out and moves those after it.
  const readEntries = listOf(made(entry, (read, path) => ({ read, path })));
  return made(readEntries, (entries, _, found) => {
    checkOnce(
      entries,
      ({ read }) => String(read),
      ({ path }) => path,
      found,
    );
    return Object.freeze(entries.map(({ read }) => read));
  });
}

/**
 * A read object as the model has it. A field the model requires and the object lacks was gathered as a problem, and a
 * model with a problem is never handed out, so the object is typed as the model's.
 * @template T
 * @param {object} fields
 * @returns {T}
 */
export function modelled(fields) {
  return /** @type {T} */ (/** @type {unknown} */ (Object.freeze(fields)));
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

// An issue's number as an object's name writes it: a digit from 1 to 9, then any digits.
//language=RegExp
const ISSUE_NUMBER = /^[1-9][0-9]*$/u;

/**
 * The reader of an object whose names are issue numbers, as pairs in the order of the numbers. An entry that reads as
 * undefined is left out. A value that is no object is a field-type; a name that is no whole number of 1 or more that a
 * JavaScript number holds exactly is a field-form at it, and what stands under it is not read.
 * @template T
 * @param {Reader<T>} entry
 * @returns {Reader<readonly (readonly [number, T])[]>}
 */
export function numberedOf(entry) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!isObject(value)) {
      return wrongType("an object", value, path, found);
    }
    /** @type {(readonly [number, T])[]} */
    const pairs = [];
    for (const name of Object.keys(value)) {
      const number = ISSUE_NUMBER.test(name) ? Number(name) : NaN;
      if (!Number.isSafeInteger(number)) {
        wrongForm("under an issue's number, a whole number of 1 or more", name, [...path, name], found);
        continue;
      }
      const read = entry(value[name], [...path, name], found);
      if (read !== undefined) {
        pairs.push(Object.freeze(/** @type {const} */ ([number, read])));
      }
    }
    return Object.freeze(pairs.sort(([first], [second]) => first - second));
  };
}

/**
 * The reader of an object whose names enter elements' keys as they are, as pairs in the order of the names' UTF-16 code
 * units: the one to use where a name is an id, such as a Row's. An entry that reads as undefined is left out. A value
 * that is no object is a field-type; a name that holds white space, '/' or '#', and an empty one, is a field-form at
 * it, and what stands under it is not read. Where the names are free text, pairsOf reads them.
 * @template T
 * @param {Reader<T>} entry
 * @returns {Reader<readonly (readonly [string, T])[]>}
 */
export function namedOf(entry) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!isObject(value)) {
      return wrongType("an object", value, path, found);
    }
    /** @type {(readonly [string, T])[]} */
    const pairs = [];
    for (const name of Object.keys(value)) {
      if (!isName(name)) {
        wrongForm("under a name without white space, '/' or '#'", name, [...path, name], found);
        continue;
      }
      const read = entry(value[name], [...path, name], found);
      if (read !== undefined) {
        pairs.push(Object.freeze(/** @type {const} */ ([name, read])));
      }
    }
    return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));
  };
}

/**
 * The reader of an object whose names are free text, as pairs in the order of the names' UTF-16 code units: the one to
 * use where a name is what somebody wrote, such as a note's or a module's, and enters a key only through keyPart. No
 * name is refused; one that is empty or white space alone is left out, and what stands under it is not read. An entry
 * that reads as undefined is left out. A value that is no object is a field-type.
 * @template T
 * @param {Reader<T>} entry
 * @returns {Reader<readonly (readonly [string, T])[]>}
 */
export function pairsOf(entry) {
  return (value, path, found) => {
    if (!present(value)) {
      return undefined;
    }
    if (!isObject(value)) {
      return wrongType("an object", value, path, found);
    }
    /** @type {(readonly [string, T])[]} */
    const pairs = [];
    for (const name of Object.keys(value)) {
      const read = present(name) ? entry(value[name], [...path, name], found) : undefined;
      if (read !== undefined) {
        pairs.push(Object.freeze(/** @type {const} */ ([name, read])));
      }
    }
    return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));
  };
}
//endregion

//region Issues
/** The most levels a tree of a board has, of issues or of the steps of a stage, an entry under none being the first. */
export const MAX_LEVELS = 32;

/**
 * The reader of a repository that leaves out the board's own, so that an issue has one identity.
 * @param {string} own  the board's own repository
 * @returns {Reader<string>}
 */
export function otherThan(own) {
  return (value, path, found) => {
    const repo = readRepository(value, path, found);
    return repo === own ? undefined : repo;
  };
}

/**
 * What gives an entry its identity by its issue: the issue's number, and its repository where it is another than the
 * board's.
 * @param {string} own  the board's own repository
 * @returns {(entry: { readonly issue?: number; readonly repo?: string }) => readonly [string, string] | undefined}
 */
export function byIssue(own) {
  return ({ issue, repo }) => (issue === undefined ? undefined : [issueIdentity(issue, repo, own), "issue"]);
}

/**
 * Reads a dependency's locality: null as null, which says that none fits, and any string as it is written, such as
 * local-repository, or external-<name> as in external-example.
 * @type {Reader<string | null>}
 */
function readLocality(value, path, found) {
  return value === null ? null : readText(value, path, found);
}

/**
 * The reader of what an issue waits on: a list of issues, each once.
 * @param {string} own  the board's own repository
 * @returns {Reader<readonly Dependency[]>}
 */
export function waitsOnReader(own) {
  const fields = {
    issue: countFrom(1),
    repo: otherThan(own),
    state: readText,
    stateReason: readText,
    build: readText,
    locality: readLocality,
    via: readText,
    why: readText,
  };
  return onceBy(objectOf(fields, ["issue"]), byIssue(own));
}

/**
 * The reader of what an issue holds up: a list of issues, each once.
 * @param {string} own  the board's own repository
 * @returns {Reader<readonly Blocked[]>}
 */
export function blocksReader(own) {
  const fields = {
    issue: countFrom(1),
    repo: otherThan(own),
    state: readText,
    stateReason: readText,
    hold: readText,
  };
  return onceBy(objectOf(fields, ["issue"]), byIssue(own));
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
 * @param {string} [where]  the list the entry stands in, as the message names it
 */
export function checkOnce(entries, identity, identityPath, found, where = "in its list") {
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
        message: `must stand once ${where}. ${describeReceived(name)} stands before it`,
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

//region Documents
/**
 * What a reading makes of the first of a board's documents, the one that names the board; the others are not read.
 * @template T
 * @param {readonly unknown[]} documents  the board's documents, parsed
 * @param {(document: unknown) => Outcome<T>} read
 * @returns {Outcome<T>}  the reading's own, or a failure with a data-document at the root for a value that is no list
 *   and for an empty one
 */
export function readFirst(documents, read) {
  if (!Array.isArray(documents) || documents.length === 0) {
    const message = `must be a list that holds the board's data. Received ${describeReceived(documents)}`;
    return failure([ruleProblem("data-document", "", message)]);
  }
  return read(documents[0]);
}

/**
 * The model of a data document of a known schema, or every problem of it.
 * @template T
 * @param {unknown} document  the data, parsed
 * @param {readonly string[]} schemas  the schema names it may carry, in the order the messages name them
 * @param {(document: Readonly<Record<string, unknown>>) => Reader<T>} readerOf  the reader of a document that carries
 *   one of them
 * @returns {Outcome<T>}  a success with what the reader reads, or a failure with the problems in the order of the
 *   document: data-document alone for a value that is no object, names no schema or names another
 */
export function readDocument(document, schemas, readerOf) {
  if (!isObject(document) || !holds(document, "schema")) {
    const form = `an object that names its schema, ${schemas.join(" or ")}`;
    return failure([ruleProblem("data-document", "", `must be ${form}. Received ${describeReceived(document)}`)]);
  }
  const { schema } = document;
  if (!schemas.some((name) => name === schema)) {
    const names = schemas.map((name) => JSON.stringify(name)).join(" or ");
    return failure([ruleProblem("data-document", "/schema", `must be ${names}. Received ${describeReceived(schema)}`)]);
  }
  /** @type {Gathered[]} */
  const found = [];
  const read = readerOf(document)(document, [], found);
  return read === undefined || found.length > 0 ? failure(problemsOf(document, found)) : success(read);
}
//endregion
