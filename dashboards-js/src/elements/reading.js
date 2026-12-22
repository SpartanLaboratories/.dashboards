// The reading of a board-elements/1 document as a reader of the major reads it, as contract/README.md's rule for
// versions states it: the requirements of the schema a reader keeps, each reported by the schema's keyword at the
// schema's place, and the elements it reads, each with its place and the element that holds it, in the order the rules
// count keys in. What the reader accepts and the schema refuses, a newer document, gives no problem: a field, a mark,
// an action or a placement it does not know; the at and size of a child of a Group whose placement it does not know; a
// named value that is a string outside its set; and all but the kind and the key of an element of a kind it does not
// know. The walk is iterative, with a work list, so that a document's depth costs heap and not stack. It reads own
// properties alone. It is pure and never throws for a JSON value.
import { FORMS, formOf, UNIONS } from "./forms.js";
import { PLACEMENT_KINDS } from "./names.js";
import { matches } from "./patterns.js";
import { schemaProblem } from "./problem.js";

/** @typedef {import("./types.js").Json} Json */
/** @typedef {import("./types.js").SchemaProblem} SchemaProblem */
/** @typedef {import("./forms.js").Form} Form */
/** @typedef {import("./forms.js").FieldType} FieldType */
/** @typedef {{ readonly [key: string]: unknown }} Fields */

//region Types
/**
 * An element a reader of the major reads: the document's own object, its place, and the element whose children,
 * offChildren or onChildren hold it; undefined for an element of the top level's header, tabs, legends or footer, or of
 * an inspector entry's children, which no element holds.
 * @typedef {{
 *   readonly element: Fields;
 *   readonly at: string;
 *   readonly parent: Fields | undefined;
 * }} Placed
 */

/**
 * An entry of a list of elements, waiting to be read: the entry, its place, the element that holds it, and the one kind
 * its list takes, Tab for the top level's tabs and Legend for its legends.
 * @typedef {{
 *   readonly entry: unknown;
 *   readonly at: string;
 *   readonly parent: Fields | undefined;
 *   readonly only: string | undefined;
 * }} Waiting
 */
//endregion

//region Values
const SCHEMA = "board-elements/1";
const NONE = new Set();
const AT_AND_SIZE = new Set(["at", "size"]);

/**
 * Whether a value is an object that is no list.
 * @param {unknown} value
 * @returns {value is Fields}
 */
function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * A field of an object, read as an own property: undefined where the object has none.
 * @param {Fields} object
 * @param {string} name
 * @returns {unknown}
 */
function fieldOf(object, name) {
  return Object.hasOwn(object, name) ? object[name] : undefined;
}

/**
 * The type a schema states for a field's type.
 * @param {FieldType} type
 * @returns {string}
 */
function schemaType(type) {
  switch (type.type) {
    case "string":
    case "pattern":
      return "string";
    case "boolean":
      return "boolean";
    case "integer":
      return "integer";
    case "list":
      return "array";
    default:
      return "object";
  }
}
//endregion

/**
 * What a reader of board-elements/1 reads of a document: the requirements of the schema it breaks that a reader
 * refuses, and the elements a reader reads. A document that names another schema or another major is refused whole, at
 * /schema, and nothing below it is read. It follows the rule for versions of contract/README.md. What a newer document
 * of the major may hold gives no problem: a field, a mark, an action or a placement the reader does not know is
 * ignored; a named value that is a string outside its set is accepted, as a reader takes its default for it; and of an
 * element of a kind the reader does not know, only the kind and the key are read, the key refused where it is missing,
 * is no string or holds white space. A child of a Group whose placement the reader does not know is placed in a column,
 * so its at and size are not read. It is pure, reads only own properties, and never throws for any JSON value.
 * @param {unknown} document  any JSON value
 * @returns {{ readonly problems: readonly SchemaProblem[]; readonly placed: readonly Placed[] }}  both frozen; the
 *   problems in the order they were found, the elements in the order the rules count keys in: the header, the tabs,
 *   each inspector entry's children, the legends and the footer, each element before what it holds
 */
export function readDocument(document) {
  /** @type {SchemaProblem[]} */
  const problems = [];
  /** @type {Placed[]} */
  const placed = [];
  const done = () => Object.freeze({ problems: Object.freeze(problems), placed: Object.freeze(placed) });
  /**
   * @param {string} keyword
   * @param {string} at
   * @param {string} message
   */
  const refuse = (keyword, at, message) => {
    problems.push(schemaProblem(keyword, at, message));
  };

  if (!isObject(document)) {
    refuse("type", "", "the document is no JSON object");
    return done();
  }
  const schema = fieldOf(document, "schema");
  if (schema === undefined) {
    refuse("required", "", "the document names no schema");
  } else if (schema !== SCHEMA) {
    const named = typeof schema === "string" ? JSON.stringify(schema) : "a schema that is no string";
    refuse("const", "/schema", `the document names ${named}, not ${SCHEMA}: it is read no further`);
    return done();
  }

  // The entries of the lists of elements still to read, the next on top.
  /** @type {Waiting[]} */
  const work = [];

  /**
   * Reads the fields of an object of a form, each by its type. The entries of the lists of elements it holds are added
   * to found, in the order of keys, to be read after it.
   * @param {Fields} object
   * @param {Form} form
   * @param {string} at
   * @param {ReadonlySet<string>} ignored  the fields a reader ignores here
   * @param {Fields | undefined} holder  the element whose fields these are, if it is one
   * @param {Waiting[]} found
   */
  const readFields = (object, form, at, ignored, holder, found) => {
    for (const field of form.fields) {
      const value = fieldOf(object, field.name);
      if (value === undefined) {
        if (field.required === true) {
          refuse("required", at, `the field ${field.name} is missing`);
        }
      } else if (!ignored.has(field.name)) {
        readValue(field, value, `${at}/${field.name}`, holder, found);
      }
    }
  };

  /**
   * Reads one value by its type.
   * @param {FieldType} type
   * @param {unknown} value  not undefined
   * @param {string} at
   * @param {Fields | undefined} holder  the element that holds the value, if one does
   * @param {Waiting[]} found
   */
  const readValue = (type, value, at, holder, found) => {
    switch (type.type) {
      case "string":
      case "boolean":
        if (typeof value !== type.type) {
          refuse("type", at, `the value is no ${type.type}`);
        }
        return;
      case "integer":
        if (typeof value !== "number") {
          refuse("type", at, "the value is no number");
          return;
        }
        if (!Number.isInteger(value)) {
          refuse("type", at, `the value, ${value}, is no whole number`);
        }
        if (value < type.min) {
          refuse("minimum", at, `the value, ${value}, is below ${type.min}`);
        }
        return;
      case "named":
        // A name a reader does not know takes the default; a value that is no string is no name.
        if (typeof value !== "string") {
          refuse("enum", at, "the value is no string, so it is no name");
        }
        return;
      case "pattern":
        if (typeof value !== "string") {
          refuse("type", at, "the value is no string");
          return;
        }
        if (!matches(type.pattern, value)) {
          refuse("pattern", at, `${JSON.stringify(value)} is not of the form of ${type.pattern}`);
        }
        // The length is counted by code point, as the schema counts it. A code point is one or two UTF-16 units, so a
        // value of more than twice the most units is too long by that alone and is never walked, as a walk of a very
        // long value exhausts the memory.
        const max = type.maxLength;
        if (max !== undefined && value.length > max && (value.length > 2 * max || [...value].length > max)) {
          refuse("maxLength", at, `the value is longer than ${type.maxLength} characters`);
        }
        return;
      case "object":
        if (!isObject(value)) {
          refuse("type", at, "the value is no object");
          return;
        }
        readFields(value, formOf(type.form), at, NONE, undefined, found);
        return;
      case "union": {
        // A union of elements stands only as the entries of a list, which list reads; here, a mark, an action or a
        // placement.
        if (!isObject(value)) {
          refuse("type", at, "the value is no object");
          return;
        }
        const kind = fieldOf(value, "kind");
        if (typeof kind !== "string") {
          refuse("discriminator", at, "the value has no kind that is a string");
          return;
        }
        // A mark, an action or a placement of a kind the reader does not know is ignored, or read as a column.
        if (UNIONS[type.of].includes(kind)) {
          readFields(value, formOf(kind), at, NONE, undefined, found);
        }
        return;
      }
      case "list": {
        if (!Array.isArray(value)) {
          refuse("type", at, "the value is no array");
          return;
        }
        if (type.minItems !== undefined && value.length < type.minItems) {
          refuse("minItems", at, `the list holds fewer than ${type.minItems} entries`);
        }
        const entry = type.of;
        value.forEach((item, index) => {
          if (entry.type === "union" && entry.of === "element") {
            found.push({ entry: item, at: `${at}/${index}`, parent: holder, only: entry.only });
          } else if (item === undefined) {
            refuse("type", `${at}/${index}`, `the entry is no ${schemaType(entry)}`);
          } else {
            readValue(entry, item, `${at}/${index}`, holder, found);
          }
        });
        return;
      }
    }
  };

  /**
   * Reads one entry of a list of elements.
   * @param {Waiting} waiting
   * @param {Waiting[]} found
   */
  const readElement = ({ entry, at, parent, only }, found) => {
    if (!isObject(entry)) {
      refuse("type", at, "the entry is no object");
      return;
    }
    const kind = fieldOf(entry, "kind");
    if (only !== undefined) {
      // The top level's tabs and legends hold one kind: another is refused at its kind, then read as the kind it names.
      if (kind === undefined) {
        refuse("required", at, "the entry has no kind");
        return;
      }
      if (kind !== only) {
        const named = typeof kind === "string" ? `a ${kind}` : "of a kind that is no string";
        refuse("const", `${at}/kind`, `the entry is ${named}, and the list holds ${only}s alone`);
      }
    }
    if (typeof kind !== "string") {
      if (only === undefined) {
        refuse("discriminator", at, "the element has no kind that is a string");
      }
      return;
    }
    placed.push({ element: entry, at, parent });
    const form = FORMS.get(kind);
    if (form === undefined || form.group !== "element") {
      // An element of a kind the reader does not know: its kind and its key alone are read.
      const key = fieldOf(entry, "key");
      if (typeof key !== "string" || !matches("elementKey", key)) {
        refuse("discriminator", at, `an element of ${kind}, a kind the reader does not know, has no usable key`);
      }
      return;
    }
    // A child of a Group whose placement the reader does not know is placed in a column: its at and size are ignored.
    const place = parent !== undefined && parent["kind"] === "Group" ? fieldOf(parent, "place") : undefined;
    const placement = isObject(place) ? fieldOf(place, "kind") : undefined;
    const unknownPlacement = typeof placement === "string" && !PLACEMENT_KINDS.includes(placement);
    readFields(entry, form, at, unknownPlacement ? AT_AND_SIZE : NONE, entry, found);
  };

  /** @type {Waiting[]} */
  const top = [];
  readFields(document, formOf("boardElements"), "", NONE, undefined, top);
  // Pushed last to first, so that the work list pops them in the order of keys.
  for (let index = top.length - 1; index >= 0; index -= 1) {
    work.push(/** @type {Waiting} */ (top[index]));
  }
  for (let next = work.pop(); next !== undefined; next = work.pop()) {
    /** @type {Waiting[]} */
    const found = [];
    readElement(next, found);
    // Pushed last to first, so that what an element holds is read next, in the order of keys, before its siblings.
    for (let index = found.length - 1; index >= 0; index -= 1) {
      work.push(/** @type {Waiting} */ (found[index]));
    }
  }
  return done();
}
