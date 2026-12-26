// What the tests of the contract share: reading a file of the contract, one way to build the validator, the keywords
// of the schemas' core, the folders' records, the checks of the rules beyond the schemas, the defaults the schemas
// state, the check of a writer's form and the terms of a vocabulary file. It reads files only: it writes nothing and
// fetches nothing. Each function keeps no state between calls, and each list or map one returns is new and is not
// changed after it is returned; an element or a value given in one is the caller's own. Its name does not end in
// .test.js, so no test set runs it as a test.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { Ajv2020 } from "ajv/dist/2020.js";

//region Types
/** @typedef {import("ajv/dist/2020.js").SchemaObject} SchemaObject */
/** @typedef {import("ajv/dist/2020.js").ErrorObject} ErrorObject */
/** @typedef {import("ajv/dist/2020.js").ValidateFunction} ValidateFunction */
/** @typedef {"board-elements" | "board-index" | "board-tokens"} SchemaName */
/** @typedef {"valid" | "invalid" | "newer"} Group */
/** @typedef {null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json }} Json */
/**
 * One break of a rule beyond a schema.
 * @typedef {object} Problem
 * @property {string} rule  the rule's id, such as key-once
 * @property {string} at  the place, a JSON Pointer
 * @property {string} message  what was found there
 */
/**
 * An entry of a folder's record.
 * @typedef {object} FixtureRecord
 * @property {string} file  the document's file name in its folder
 * @property {string} about  what the document shows
 * @property {string} [keyword]  of an invalid document, the schema keyword that refuses it
 * @property {string} [rule]  of an invalid document, the id of the rule beyond the schema that it breaks
 * @property {string} [at]  of an invalid document, the place of the refusal or of the break, a JSON Pointer
 * @property {readonly string[]} [newer]  the places of what the document holds that the major does not, JSON
 *   Pointers: of a newer document, and of an invalid one that breaks a rule and holds such a thing
 */
/**
 * An element of a board-elements/1 document, with its place and its parent.
 * @typedef {object} Placed
 * @property {{ readonly [key: string]: Json }} element  the element, the document's own object
 * @property {string} at  its place, a JSON Pointer
 * @property {{ readonly [key: string]: Json } | undefined} parent  the element whose children, offChildren or
 *   onChildren hold it; undefined for an element of the top level's header, tabs, legends or footer, or of an
 *   inspector entry's children, which no element holds
 */
/**
 * What a reader of a major reads of a board-elements/1 document: for each kind of element of the major, the fields of
 * its definition that hold elements and those that hold parts, slots or steps; and the kinds of placement of the major.
 * @typedef {object} Major
 * @property {ReadonlyMap<string, { readonly lists: readonly string[]; readonly keyed: readonly string[] }>} kinds
 * @property {readonly string[]} placements
 */
//endregion

//region The lists the checks read
// The fields that hold elements, and those that hold what carries a key of its own, in the order of keys. Each is
// read on the kinds whose definition names it, and on no other.
const CHILD_LISTS = ["children", "offChildren", "onChildren"];
const KEYED_PARTS = ["parts", "slots", "steps"];
// The kind of element each action that names a target must name.
/** @type {ReadonlyMap<string, string>} */
const TARGET_KINDS = new Map([
  ["showTab", "Tab"],
  ["toggle", "Disclosure"],
  ["setSwitch", "Switch"],
]);

/**
 * The keywords of the core of JSON Schema 2020-12 the contract's schemas keep to that never refuse a document by
 * themselves: the identifiers, the annotations, and the applicators whose refusals come from what they apply. With
 * REFUSING_KEYWORDS, the whole core: a keyword in neither list is outside it. The list is fixed and shared by the
 * tests that import it: no caller changes it.
 * @type {readonly string[]}
 */
export const SCHEMA_KEYWORDS = [
  "$schema",
  "$id",
  "$defs",
  "$ref",
  "$comment",
  "title",
  "description",
  "default",
  "properties",
  "items",
  "oneOf",
];
/**
 * The keywords of the core of JSON Schema 2020-12 the contract's schemas keep to by which a schema refuses a
 * document. With SCHEMA_KEYWORDS, the whole core. The list is fixed and shared by the tests that import it: no caller
 * changes it.
 * @type {readonly string[]}
 */
export const REFUSING_KEYWORDS = [
  "type",
  "required",
  "additionalProperties",
  "unevaluatedProperties",
  "enum",
  "const",
  "discriminator",
  "pattern",
  "maxLength",
  "minimum",
  "minItems",
];
//endregion

//region Values and places
/**
 * @param {Json | undefined} value
 * @returns {value is { readonly [key: string]: Json }}
 */
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * The value as a list: an empty one for anything that is no array.
 * @param {Json | undefined} value
 * @returns {readonly Json[]}
 */
function listOf(value) {
  return Array.isArray(value) ? value : [];
}

/**
 * One segment of a JSON Pointer, escaped.
 * @param {string | number} segment
 * @returns {string}
 */
function escapeSegment(segment) {
  return String(segment).replaceAll("~", "~0").replaceAll("/", "~1");
}

/**
 * The place of every value of a document in the order the document holds them, so that problems found rule by rule
 * can be given in the order their places stand in the document's text.
 * @param {Json} document
 * @returns {ReadonlyMap<string, number>}
 */
function placesOf(document) {
  /** @type {Map<string, number>} */
  const places = new Map();
  /**
   * @param {Json} value
   * @param {string} at
   */
  const walk = (value, at) => {
    places.set(at, places.size);
    if (Array.isArray(value)) {
      value.forEach((entry, index) => walk(entry, `${at}/${index}`));
    } else if (isObject(value)) {
      for (const [name, entry] of Object.entries(value)) {
        walk(entry, `${at}/${escapeSegment(name)}`);
      }
    }
  };
  walk(document, "");
  return places;
}

/**
 * The problems in the order their places stand in the document's text.
 * @param {Json} document
 * @param {readonly Problem[]} problems
 * @returns {readonly Problem[]}
 */
function inDocumentOrder(document, problems) {
  const places = placesOf(document);
  /** @param {Problem} problem */
  const placeOf = (problem) => places.get(problem.at) ?? places.size;
  return problems.toSorted((first, second) => placeOf(first) - placeOf(second));
}
//endregion

//region Reading the contract, and the validator
/**
 * The address of a file of the contract.
 * @param {string} path  the file's path below contract/, with / between its segments
 * @returns {URL}
 */
export function contractUrl(path) {
  return new URL(`../../../../contract/${path}`, import.meta.url);
}

/**
 * A JSON file of the contract, read as UTF-8 and parsed. A byte order mark is not skipped: a file that opens with
 * one, which no document of the contract does, is not JSON to JSON.parse.
 * @param {string} path  the file's path below contract/
 * @returns {Json}
 * @throws Node's error for a file it cannot read, and JSON.parse's SyntaxError for one that is not JSON or that opens
 *   with a byte order mark: either is a defect of the tree.
 */
export function readContractJson(path) {
  return JSON.parse(readFileSync(contractUrl(path), "utf8"));
}

/**
 * The bytes of a file of the contract.
 * @param {string} path  the file's path below contract/
 * @returns {Buffer}
 * @throws Node's error for a file it cannot read.
 */
export function readContractBytes(path) {
  return readFileSync(contractUrl(path));
}

/**
 * The lowercase hexadecimal SHA-256 of some bytes.
 * @param {Uint8Array} bytes
 * @returns {string}
 */
export function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

/**
 * The names of the .json files directly in a folder of the contract, sorted.
 * @param {string} folder  the folder's path below contract/
 * @returns {readonly string[]}
 * @throws Node's error for a folder that is missing.
 */
export function listJson(folder) {
  return readdirSync(contractUrl(`${folder}/`), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => entry.name)
    .sort();
}

/**
 * The .json files below a folder of the contract, at any depth: the path of each from the folder, its names parted by
 * "/", sorted.
 * @param {string} folder  the folder's path below contract/
 * @returns {readonly string[]}
 * @throws Node's error for a folder that is missing.
 */
export function listJsonBelow(folder) {
  return readdirSync(contractUrl(`${folder}/`), { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? listJsonBelow(`${folder}/${entry.name}`).map((path) => `${entry.name}/${path}`)
        : entry.isFile() && entry.name.endsWith(".json")
          ? [entry.name]
          : [],
    )
    .sort();
}

/**
 * A new validator, built the one way the contract's tests build it: strict, so that it refuses what the meta-schema
 * lets through; with every error of a document, so that a record's place can be checked against all of them; and
 * with the discriminator, which checks an element, a mark, an action or a placement against the one definition its
 * kind names, not against every branch of its union. So a kind outside the union, or no kind, gives one discriminator
 * error at the object's place, and a fault of a known kind gives that kind's own errors alone: one at the object's
 * place for each required field that is missing and for each field its kind does not take, and, for a field of the
 * wrong form, errors at that field alone, one for each keyword it breaks (a value of -1.5 where a whole number from 0
 * stands gives a type error and a minimum error). Nothing is fetched.
 * @returns {Ajv2020}
 */
export function createAjv() {
  return new Ajv2020({ strict: true, allErrors: true, discriminator: true });
}

/**
 * A schema of the contract, parsed.
 * @param {SchemaName} name
 * @returns {SchemaObject}
 * @throws as readContractJson, and a TypeError for a file that holds no JSON object.
 */
export function readSchema(name) {
  const path = `schema/${name}/1.schema.json`;
  const schema = readContractJson(path);
  if (!isObject(schema)) {
    throw new TypeError(`contract/${path} holds no JSON object`);
  }
  return schema;
}
//endregion

//region The folders' records, and the schemas' refusals
/**
 * A folder's record: its entries in their shape, and at least one fault for each entry out of it, which is not among
 * the entries. An entry is out of its shape when it is no object, has no file or no about (each a string that is not
 * empty), has a keyword, a rule or an at that is no string, or carries a newer that is no array of strings or that
 * holds no place; an invalid one also with neither or both of keyword and rule, with no at, or with newer places
 * beside a keyword; a newer one also with no newer. A record that is no array gives one fault and no entry.
 * @param {SchemaName} name
 * @param {Group} group
 * @returns {{ readonly entries: readonly FixtureRecord[]; readonly faults: readonly string[] }}
 * @throws as readContractJson, for a record it cannot read or parse.
 */
export function readRecord(name, group) {
  const path = `fixtures/${name}/${group}.json`;
  const record = readContractJson(path);
  /** @type {FixtureRecord[]} */
  const entries = [];
  /** @type {string[]} */
  const faults = [];
  if (!Array.isArray(record)) {
    return { entries, faults: [`contract/${path} is not an array of entries`] };
  }
  record.forEach((entry, index) => {
    const where = `contract/${path}, entry ${index}`;
    if (!isObject(entry)) {
      faults.push(`${where} is not an object`);
      return;
    }
    const { file, about, keyword, rule, at, newer } = entry;
    /** @type {string[]} */
    const found = [];
    if (typeof file !== "string" || file === "") {
      found.push("has no file");
    }
    if (typeof about !== "string" || about === "") {
      found.push("has no about");
    }
    if (keyword !== undefined && typeof keyword !== "string") {
      found.push("has a keyword that is no string");
    }
    if (rule !== undefined && typeof rule !== "string") {
      found.push("has a rule that is no string");
    }
    if (at !== undefined && typeof at !== "string") {
      found.push("has an at that is no string");
    }
    /** @type {string[] | undefined} */
    let places;
    if (newer !== undefined) {
      if (Array.isArray(newer) && newer.every((place) => typeof place === "string")) {
        // every() has found each place a string, so the filter keeps them all: what it does is give the entry a list
        // of its own, apart from the parsed record's.
        places = newer.filter((place) => typeof place === "string");
      } else {
        found.push("has a newer that is no array of strings");
      }
    }
    if (group === "invalid") {
      if ((keyword === undefined) === (rule === undefined)) {
        found.push("names neither or both of keyword and rule");
      }
      if (at === undefined) {
        found.push("has no at");
      }
      // An invalid document may hold what is newer only where it breaks a rule beyond the schema.
      if (keyword !== undefined && newer !== undefined) {
        found.push("names newer places beside a keyword");
      }
    }
    if ((group === "newer" || newer !== undefined) && (places === undefined || places.length === 0)) {
      found.push("has no newer");
    }
    // found already holds a fault for a file or an about that is no string, so the two typeof tests never decide
    // alone: they are there for the type check, which reads file and about as strings below only after them.
    if (found.length > 0 || typeof file !== "string" || typeof about !== "string") {
      faults.push(...found.map((fault) => `${where} ${fault}`));
      return;
    }
    entries.push({
      file,
      about,
      ...(typeof keyword === "string" ? { keyword } : {}),
      ...(typeof rule === "string" ? { rule } : {}),
      ...(typeof at === "string" ? { at } : {}),
      ...(places === undefined ? {} : { newer: places }),
    });
  });
  return { entries, faults };
}

/**
 * Whether a place lies at another or below it.
 * @param {string} place
 * @param {string} at
 * @returns {boolean}
 */
function liesAt(place, at) {
  return place === at || place.startsWith(`${at}/`);
}

/**
 * One error of the validator, as a fault's words.
 * @param {ErrorObject} error
 * @returns {string}
 */
function errorWords(error) {
  return `${error.keyword} at "${error.instancePath}" (${error.message ?? "no message"})`;
}

/**
 * Holds a schema's refusal of an invalid document to its record. Empty when an error carries the keyword at the
 * place and every error lies at that place or below it; otherwise one fault per error out of place, and one that
 * names the missing refusal where no error carries the keyword at the place.
 * @param {readonly ErrorObject[]} errors  the validator's errors for the document
 * @param {string} keyword  the keyword the record names
 * @param {string} at  the place the record names, a JSON Pointer
 * @returns {readonly string[]}
 */
export function refusalFaults(errors, keyword, at) {
  const faults = errors
    .filter((error) => !liesAt(error.instancePath, at))
    .map((error) => `an error outside "${at}": ${errorWords(error)}`);
  if (!errors.some((error) => error.keyword === keyword && error.instancePath === at)) {
    const found = errors.length === 0 ? "the schema accepts the document" : errors.map(errorWords).join("; ");
    faults.push(`no ${keyword} error at "${at}": ${found}`);
  }
  return faults;
}

/**
 * Holds a schema's refusal of a newer document to its record. Empty when there is at least one error and every error
 * lies at or below one of the places; otherwise one fault per error out of place, or one that says the schema
 * accepts the document.
 * @param {readonly ErrorObject[]} errors  the validator's errors for the document
 * @param {readonly string[]} places  the places of what is newer, JSON Pointers
 * @returns {readonly string[]}
 */
export function newerFaults(errors, places) {
  if (errors.length === 0) {
    return ["the schema accepts the document, so nothing in it is newer"];
  }
  return errors
    .filter((error) => !places.some((place) => liesAt(error.instancePath, place)))
    .map((error) => `an error outside what is newer (${places.join(", ")}): ${errorWords(error)}`);
}
//endregion

//region What a schema, a document and a vocabulary file hold
/**
 * The enum of a definition of a schema.
 * @param {SchemaObject} schema
 * @param {string} def  the definition's name under $defs
 * @returns {readonly string[]}
 * @throws a TypeError when the schema has no such enum of strings: a defect of the schema.
 */
export function enumOf(schema, def) {
  /** @type {unknown} */
  const names = schema.$defs?.[def]?.enum;
  if (!Array.isArray(names) || !names.every((name) => typeof name === "string")) {
    throw new TypeError(`${schema.title}: $defs/${def} has no enum of strings`);
  }
  return [...names];
}

/**
 * The kinds of a union of board-elements/1: the const of properties.kind of each definition the union's oneOf
 * refers to, in order.
 * @param {SchemaObject} schema
 * @param {"element" | "mark" | "action" | "placement"} union
 * @returns {readonly string[]}
 * @throws a TypeError when the union has no oneOf, or when a branch is not a $ref to a definition with that const:
 *   a defect of the schema.
 */
export function kindsOf(schema, union) {
  /** @type {unknown} */
  const branches = schema.$defs?.[union]?.oneOf;
  if (!Array.isArray(branches)) {
    throw new TypeError(`${schema.title}: $defs/${union} has no oneOf`);
  }
  return branches.map((branch, index) => {
    const ref = branch?.$ref;
    const name = typeof ref === "string" && ref.startsWith("#/$defs/") ? ref.slice("#/$defs/".length) : undefined;
    const kind = name === undefined ? undefined : schema.$defs?.[name]?.properties?.kind?.const;
    if (typeof kind !== "string") {
      throw new TypeError(
        `${schema.title}: $defs/${union}/oneOf/${index} is not a $ref to a definition whose kind is a const`,
      );
    }
    return kind;
  });
}

/**
 * What a reader of board-elements/1 reads of a document: each kind of element of the schema, with the fields of its
 * definition that hold elements (children, or offChildren and onChildren) and those that hold parts, slots or steps;
 * and the kinds of placement of the schema. A kind's definition is named by its term.
 * @param {SchemaObject} schema  board-elements/1
 * @returns {Major}
 * @throws as kindsOf: a TypeError when a union is not a oneOf of $refs to definitions with a kind const.
 */
export function majorOf(schema) {
  /** @type {Map<string, { readonly lists: readonly string[]; readonly keyed: readonly string[] }>} */
  const kinds = new Map();
  for (const kind of kindsOf(schema, "element")) {
    /** @type {unknown} */
    const properties = schema.$defs?.[kind]?.properties;
    const names = typeof properties === "object" && properties !== null ? Object.keys(properties) : [];
    kinds.set(kind, {
      lists: CHILD_LISTS.filter((field) => names.includes(field)),
      keyed: KEYED_PARTS.filter((field) => names.includes(field)),
    });
  }
  return { kinds, placements: kindsOf(schema, "placement") };
}

/**
 * Every element of a board-elements/1 document that a reader of the major reads, with its place and the element that
 * holds it, in the order the contract counts keys in, whatever order the document writes an object's fields in: the
 * lists header, tabs, the inspector's entries' children, legends and footer, in that order; each list from its first
 * entry; each element before what it holds, which is the elements of the lists its kind takes, its children, or its
 * offChildren and then its onChildren. A field that an element's kind does not take is not read. An element of a kind
 * the major does not hold is given, for its kind and its key, and nothing it holds is read. An entry whose kind is a
 * string is an element of that kind, whether or not it carries a key, and its key is read only where it is a string;
 * an entry that is no object with a string kind is skipped.
 * @param {Json} document
 * @param {Major} major  what a reader of the major reads, as majorOf gives it
 * @returns {readonly Placed[]}
 */
export function elementsOf(document, major) {
  /** @type {Placed[]} */
  const found = [];
  if (!isObject(document)) {
    return found;
  }
  /**
   * @param {Json | undefined} list
   * @param {string} at
   * @param {{ readonly [key: string]: Json } | undefined} parent
   */
  const walk = (list, at, parent) => {
    listOf(list).forEach((entry, index) => {
      if (!isObject(entry) || typeof entry.kind !== "string") {
        return;
      }
      const place = `${at}/${index}`;
      found.push({ element: entry, at: place, parent });
      for (const field of major.kinds.get(entry.kind)?.lists ?? []) {
        walk(entry[field], `${place}/${field}`, entry);
      }
    });
  };
  walk(document.header, "/header", undefined);
  walk(document.tabs, "/tabs", undefined);
  listOf(document.inspector).forEach((entry, index) => {
    if (isObject(entry)) {
      walk(entry.children, `/inspector/${index}/children`, undefined);
    }
  });
  walk(document.legends, "/legends", undefined);
  walk(document.footer, "/footer", undefined);
  return found;
}

/**
 * The terms of a vocabulary file: the bold first cells of its table rows, in order. A table row, indented under a
 * list item or not, whose first cell is one bold word gives its term: "| **Box** | ...". A row whose first cell is not
 * bold, a bold phrase of several words and bold text outside a table give none. The lines are split at LF or CRLF,
 * so that a checkout with CRLF endings reads the same.
 * @param {string} text  the file's text
 * @returns {readonly string[]}
 */
export function termsOf(text) {
  // A table row: white space, a bar, one bold word of ASCII letters, and the next bar.
  //language=RegExp
  const row = /^\s*\|\s*\*\*([A-Za-z]+)\*\*\s*\|/;
  /** @type {string[]} */
  const terms = [];
  //language=RegExp
  for (const line of text.split(/\r?\n/)) {
    const term = row.exec(line)?.[1];
    if (term !== undefined) {
      terms.push(term);
    }
  }
  return terms;
}
//endregion

//region The rules beyond the schemas
/**
 * The breaks of tabs-together in one list of elements.
 * @param {Json | undefined} list
 * @param {string} at
 * @returns {readonly Problem[]}
 */
function tabProblems(list, at) {
  const kinds = listOf(list).map((entry) => (isObject(entry) && typeof entry.kind === "string" ? entry.kind : null));
  const other = kinds.findIndex((kind) => kind !== null && kind !== "Tab");
  if (!kinds.includes("Tab") || other === -1) {
    return [];
  }
  return [
    {
      rule: "tabs-together",
      at: `${at}/${other}`,
      message: `a ${kinds[other]} stands in a list that holds a Tab: a list that holds a Tab holds Tabs alone`,
    },
  ];
}

/**
 * The breaks of the rules beyond board-elements/1 in a document, as a reader of the major finds them: key-once,
 * key-target, target-kind, tabs-together, canvas-place, text-or-time, bar-bounds and subject-once, in the order their
 * places stand in the document's text. Keys are counted in the order elementsOf gives the elements, each element's own
 * key before the keys of the parts, slots or steps its kind takes. An element of a kind the major does not hold is
 * reached by its kind and its key alone: its key is counted and found, and it is no Tab, Disclosure or Switch; nothing
 * else of it is read. A child of a Group whose placement the major does not hold may carry at and size. What it cannot
 * read as a document gives no problem: the schema refuses that.
 * @param {Json} document
 * @param {Major} major  what a reader of the major reads, as majorOf gives it
 * @returns {readonly Problem[]}
 */
export function elementProblems(document, major) {
  /** @type {Problem[]} */
  const problems = [];
  if (!isObject(document)) {
    return problems;
  }
  const placed = elementsOf(document, major);

  // key-once: the keys of the elements and of the bars' parts, slots and steps are counted together.
  /** @type {Map<string, { readonly [key: string]: Json }>} */
  const elementByKey = new Map();
  /** @type {Set<string>} */
  const keys = new Set();
  /**
   * @param {string} key
   * @param {string} at
   */
  const count = (key, at) => {
    if (keys.has(key)) {
      problems.push({ rule: "key-once", at, message: `the key ${key} stands a second time` });
    }
    keys.add(key);
  };
  for (const { element, at } of placed) {
    if (typeof element.key === "string") {
      count(element.key, `${at}/key`);
      if (!elementByKey.has(element.key)) {
        elementByKey.set(element.key, element);
      }
    }
    for (const field of major.kinds.get(String(element.kind))?.keyed ?? []) {
      listOf(element[field]).forEach((part, index) => {
        if (isObject(part) && typeof part.key === "string") {
          count(part.key, `${at}/${field}/${index}/key`);
        }
      });
    }
  }

  problems.push(...tabProblems(document.header, "/header"), ...tabProblems(document.footer, "/footer"));
  /** @type {Set<string>} */
  const subjects = new Set();
  listOf(document.inspector).forEach((entry, index) => {
    if (!isObject(entry)) {
      return;
    }
    problems.push(...tabProblems(entry.children, `/inspector/${index}/children`));
    if (typeof entry.subject === "string") {
      if (subjects.has(entry.subject)) {
        problems.push({
          rule: "subject-once",
          at: `/inspector/${index}/subject`,
          message: `the inspector holds a second entry for ${entry.subject}`,
        });
      }
      subjects.add(entry.subject);
    }
  });

  for (const { element, at, parent } of placed) {
    // An element of a kind the major does not hold is read for its kind and its key alone, counted above.
    const reading = major.kinds.get(String(element.kind));
    if (reading === undefined) {
      continue;
    }
    for (const field of reading.lists) {
      problems.push(...tabProblems(element[field], `${at}/${field}`));
    }

    // canvas-place: at is for a child of a Group placed as a canvas, and for no other element; so is size. A child of a
    // Group whose placement the major does not hold may carry both: a reader ignores them with the placement.
    const placement =
      parent !== undefined && parent.kind === "Group" && isObject(parent.place) ? parent.place.kind : undefined;
    const onCanvas = placement === "canvas";
    const placedUnknown = typeof placement === "string" && !major.placements.includes(placement);
    if (onCanvas && element.at === undefined) {
      problems.push({ rule: "canvas-place", at, message: "a child of a Group placed as a canvas carries no at" });
    }
    if (!onCanvas && !placedUnknown) {
      for (const field of ["at", "size"]) {
        if (element[field] !== undefined) {
          problems.push({
            rule: "canvas-place",
            at: `${at}/${field}`,
            message: `an element that is no child of a Group placed as a canvas carries ${field}`,
          });
        }
      }
    }

    if (element.kind === "Text" && (element.text === undefined) === (element.time === undefined)) {
      problems.push({
        rule: "text-or-time",
        at,
        message: element.text === undefined ? "a Text holds neither text nor time" : "a Text holds both text and time",
      });
    }

    if (
      element.kind === "StatBar" &&
      typeof element.value === "number" &&
      typeof element.total === "number" &&
      element.value > element.total
    ) {
      problems.push({
        rule: "bar-bounds",
        at: `${at}/value`,
        message: `a StatBar's value, ${element.value}, is above its total, ${element.total}`,
      });
    }
    if (
      element.kind === "SlotBar" &&
      Array.isArray(element.slots) &&
      typeof element.max === "number" &&
      element.slots.length > element.max
    ) {
      problems.push({
        rule: "bar-bounds",
        at: `${at}/slots`,
        message: `a SlotBar holds ${element.slots.length} slots, more than its max, ${element.max}`,
      });
    }

    // key-target and target-kind: an action's target is an element of the document, of the kind the action acts on.
    const action = element.action;
    if (isObject(action) && typeof action.kind === "string" && typeof action.target === "string") {
      const wanted = TARGET_KINDS.get(action.kind);
      const target = elementByKey.get(action.target);
      if (wanted !== undefined && target === undefined) {
        problems.push({
          rule: "key-target",
          at: `${at}/action/target`,
          message: `a ${action.kind} action names ${action.target}, a key no element of the document carries`,
        });
      } else if (wanted !== undefined && target !== undefined && target.kind !== wanted) {
        problems.push({
          rule: "target-kind",
          at: `${at}/action/target`,
          message: `a ${action.kind} action names ${action.target}, a ${String(target.kind)} and no ${wanted}`,
        });
      }
    }

    // key-target: an Arrow ends at an element; a Tracer at an element or at a bar's part, slot or step.
    listOf(element.marks).forEach((mark, index) => {
      if (!isObject(mark) || typeof mark.to !== "string") {
        return;
      }
      if (mark.kind === "Arrow" && !elementByKey.has(mark.to)) {
        problems.push({
          rule: "key-target",
          at: `${at}/marks/${index}/to`,
          message: `an Arrow names ${mark.to}, a key no element of the document carries`,
        });
      }
      if (mark.kind === "Tracer" && !keys.has(mark.to)) {
        problems.push({
          rule: "key-target",
          at: `${at}/marks/${index}/to`,
          message: `a Tracer names ${mark.to}, a key no element, part, slot or step of the document carries`,
        });
      }
    });
  }
  return inDocumentOrder(document, problems);
}

/**
 * The breaks of the rules beyond board-index/1 in a document: document-key-once and repository-once, in the order
 * their places stand in the document's text. What it cannot read as a document gives no problem: the schema refuses
 * that.
 * @param {Json} document
 * @returns {readonly Problem[]}
 */
export function indexProblems(document) {
  /** @type {Problem[]} */
  const problems = [];
  if (!isObject(document)) {
    return problems;
  }
  /** @type {Set<string>} */
  const repositories = new Set();
  /** @type {Set<string>} */
  const keys = new Set();
  listOf(document.repositories).forEach((repository, r) => {
    if (!isObject(repository)) {
      return;
    }
    if (typeof repository.owner === "string" && typeof repository.name === "string") {
      // GitHub reads an owner and a name whatever their case, so two that differ only in case are one repository.
      const id = `${repository.owner}/${repository.name}`.toLowerCase();
      if (repositories.has(id)) {
        problems.push({
          rule: "repository-once",
          at: `/repositories/${r}`,
          message: `the repository ${repository.owner}/${repository.name} stands a second time`,
        });
      }
      repositories.add(id);
    }
    listOf(repository.boards).forEach((board, b) => {
      if (!isObject(board)) {
        return;
      }
      listOf(board.documents).forEach((entry, d) => {
        if (!isObject(entry) || typeof entry.key !== "string") {
          return;
        }
        if (keys.has(entry.key)) {
          problems.push({
            rule: "document-key-once",
            at: `/repositories/${r}/boards/${b}/documents/${d}/key`,
            message: `the key ${entry.key} stands a second time`,
          });
        }
        keys.add(entry.key);
      });
    });
  });
  return inDocumentOrder(document, problems);
}

/**
 * The breaks of the rule beyond board-tokens/1 in a document, names-once: a tone, text role or state name of the
 * major that stands twice, or not at all, in the order their places stand in the document's text. A name the major
 * does not hold is no problem: it is newer. What it cannot read as a document gives no problem: the schema refuses
 * that.
 * @param {Json} document
 * @param {{
 *   readonly tones: readonly string[];
 *   readonly textRoles: readonly string[];
 *   readonly states: readonly string[];
 * }} names  the names of the major, per set
 * @returns {readonly Problem[]}
 */
export function tokenProblems(document, names) {
  /** @type {Problem[]} */
  const problems = [];
  if (!isObject(document)) {
    return problems;
  }
  /** @type {readonly (readonly [string, readonly string[]])[]} */
  const sets = [
    ["tones", names.tones],
    ["textRoles", names.textRoles],
    ["states", names.states],
  ];
  for (const [set, major] of sets) {
    const entries = document[set];
    if (!Array.isArray(entries)) {
      continue;
    }
    /** @type {Set<string>} */
    const held = new Set();
    entries.forEach((entry, index) => {
      if (!isObject(entry) || typeof entry.name !== "string" || !major.includes(entry.name)) {
        return;
      }
      if (held.has(entry.name)) {
        problems.push({
          rule: "names-once",
          at: `/${set}/${index}/name`,
          message: `the name ${entry.name} stands a second time in ${set}`,
        });
      }
      held.add(entry.name);
    });
    for (const name of major) {
      if (!held.has(name)) {
        problems.push({ rule: "names-once", at: `/${set}`, message: `${set} lacks the name ${name}` });
      }
    }
  }
  return inDocumentOrder(document, problems);
}
//endregion

//region Defaults, and a writer's form
/**
 * Every place in a schema that states a default, as a JSON Pointer into the schema, with the default, in document
 * order. It does not look inside a default, an enum or a const, which hold values and no schema.
 * @param {SchemaObject} schema
 * @returns {readonly { readonly at: string; readonly value: Json }[]}
 */
export function defaultsIn(schema) {
  /** @type {{ readonly at: string; readonly value: Json }[]} */
  const found = [];
  /**
   * @param {Json} value
   * @param {string} at
   */
  const walk = (value, at) => {
    if (Array.isArray(value)) {
      value.forEach((entry, index) => walk(entry, `${at}/${index}`));
      return;
    }
    if (!isObject(value)) {
      return;
    }
    if (value.default !== undefined) {
      found.push({ at, value: value.default });
    }
    for (const [name, entry] of Object.entries(value)) {
      if (name !== "default" && name !== "enum" && name !== "const") {
        walk(entry, `${at}/${escapeSegment(name)}`);
      }
    }
  };
  walk(schema, "");
  return found;
}

/**
 * The fields of a definition's properties that state a default, each with it. A definition that states none, or
 * that the schema lacks, gives an empty map.
 * @param {SchemaObject} schema
 * @param {string} def  the definition's name under $defs
 * @returns {ReadonlyMap<string, Json>}
 */
export function defaultsOf(schema, def) {
  /** @type {Map<string, Json>} */
  const defaults = new Map();
  /** @type {Json | undefined} */
  const properties = schema.$defs?.[def]?.properties;
  if (isObject(properties)) {
    for (const [field, form] of Object.entries(properties)) {
      if (isObject(form) && form.default !== undefined) {
        defaults.set(field, form.default);
      }
    }
  }
  return defaults;
}

/**
 * The faults of one object against a set of defaults: one for each field written at its default.
 * @param {{ readonly [key: string]: Json }} object
 * @param {ReadonlyMap<string, Json>} defaults
 * @param {string} at
 * @returns {readonly string[]}
 */
function defaultFaults(object, defaults, at) {
  /** @type {string[]} */
  const faults = [];
  for (const [field, value] of defaults) {
    if (object[field] !== undefined && isDeepStrictEqual(object[field], value)) {
      faults.push(`"${at}" writes ${field} at its default, ${JSON.stringify(value)}`);
    }
  }
  return faults;
}

/**
 * The faults of a valid document against the form a writer of its major writes. For a board-elements/1 document:
 * one for each element, mark, action and placement whose first key is not kind, for each field of an element
 * written at the default that common or its kind's definition states, or of a step at the default that step states,
 * and for each mark, part, slot and side of a DualStatePill whose tone is the tone of the element that holds it,
 * which is that tone's default: the element's own tone, or, where it writes none, the default that common states,
 * read from the same map of common's defaults. For a board-index/1 document: one for each field of a board written
 * at the default that board states. A field is at its default when it compares equal to it by isDeepStrictEqual. Each
 * fault names the place and the field. What it cannot read as a document gives no fault. A schema that is not
 * board-index/1 is read as board-elements/1.
 * @param {Json} document
 * @param {SchemaObject} schema  the document's schema, board-elements/1 or board-index/1
 * @returns {readonly string[]}
 * @throws as majorOf, a TypeError, for a document that is an object beside a schema that is neither of the two, such
 *   as board-tokens/1, which holds no union of elements.
 */
export function writerFaults(document, schema) {
  /** @type {string[]} */
  const faults = [];
  if (!isObject(document)) {
    return faults;
  }
  if (schema.properties?.schema?.const === "board-index/1") {
    const defaults = defaultsOf(schema, "board");
    listOf(document.repositories).forEach((repository, r) => {
      if (!isObject(repository)) {
        return;
      }
      listOf(repository.boards).forEach((board, b) => {
        if (isObject(board)) {
          faults.push(...defaultFaults(board, defaults, `/repositories/${r}/boards/${b}`));
        }
      });
    });
    return faults;
  }
  /**
   * @param {Json | undefined} object
   * @param {string} at
   */
  const kindFirst = (object, at) => {
    // JSON.parse keeps the names in the order the text writes them, save a name that reads as an array index, which
    // comes first; no field of the contract is such a name, and the schema refuses one in a valid document.
    if (isObject(object) && Object.keys(object)[0] !== "kind") {
      faults.push(`"${at}" does not write kind first: its first field is ${Object.keys(object)[0] ?? "missing"}`);
    }
  };
  const common = defaultsOf(schema, "common");
  const step = defaultsOf(schema, "step");
  for (const { element, at } of elementsOf(document, majorOf(schema))) {
    // A mark, a part, a slot and a side of a DualStatePill take the tone of the element that holds them by default.
    const tone = element.tone ?? common.get("tone");
    /**
     * @param {Json | undefined} held
     * @param {string} place
     */
    const holderTone = (held, place) => {
      if (isObject(held) && held.tone !== undefined && held.tone === tone) {
        faults.push(
          `"${place}" writes tone at its default, the tone of the element that holds it, ${JSON.stringify(tone)}`,
        );
      }
    };
    listOf(element.marks).forEach((mark, index) => holderTone(mark, `${at}/marks/${index}`));
    for (const field of ["parts", "slots"]) {
      listOf(element[field]).forEach((part, index) => holderTone(part, `${at}/${field}/${index}`));
    }
    holderTone(element.first, `${at}/first`);
    holderTone(element.second, `${at}/second`);
    kindFirst(element, at);
    listOf(element.marks).forEach((mark, index) => kindFirst(mark, `${at}/marks/${index}`));
    kindFirst(element.action, `${at}/action`);
    kindFirst(element.place, `${at}/place`);
    faults.push(...defaultFaults(element, common, at));
    if (typeof element.kind === "string") {
      faults.push(...defaultFaults(element, defaultsOf(schema, element.kind), at));
    }
    listOf(element.steps).forEach((entry, index) => {
      if (isObject(entry)) {
        faults.push(...defaultFaults(entry, step, `${at}/steps/${index}`));
      }
    });
  }
  return faults;
}
//endregion
