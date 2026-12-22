// The builder of every value the constructors write: it reads a form of forms.js, checks the argument against it, and
// returns the value in the form a writer of board-elements/1 writes: kind first (the top level's schema first, then its
// kind), the fields in the schema's order, every field at its default left out, and a copy that shares nothing with
// the argument, frozen at every depth. An entry that carries a kind of its own (an element, a mark, an action or a
// placement) is taken as it is, checked for its kind alone, copied and frozen; its own constructor is not run again. A
// refusal throws a TypeError at the first break, naming the constructor and the field. Every function here is pure.
import { formOf, UNIONS } from "./forms.js";
import { matches } from "./patterns.js";
import { argumentRefusal, keyRefusal, notAFieldRefusal, ruleRefusal, typeRefusal, valueRefusal } from "./refusal.js";
import { inOneElement } from "./rules.js";

/** @typedef {import("./types.js").Json} Json */
/** @typedef {import("./forms.js").Form} Form */
/** @typedef {import("./forms.js").FieldType} FieldType */
/** @typedef {import("./forms.js").Field} Field */
/** @typedef {import("./forms.js").PatternName} PatternName */
/** @typedef {import("./rules.js").OneElementBreak} OneElementBreak */

//region Words
// What a value that breaks a pattern must be, by the pattern's name; a key that is no key has words of its own.
/** @type {Readonly<Record<Exclude<PatternName, "elementKey">, string>>} */
const PATTERN_WORDS = {
  selectionKey: "be a selection key (a character other than white space)",
  documentKey: "be the key of a data document (lower-case segments under an owner and a repository, ending in .json)",
  stamp: "be a whole-second UTC stamp that names an instant",
  href: "be an absolute https: or http: address",
  path: "be a file's path in its repository (no segment . or .., no / at either end and no backslash)",
};

// What an entry of a union must be, by the union's name.
/** @type {Readonly<Record<import("./forms.js").UnionName, string>>} */
const UNION_WORDS = { element: "an element", mark: "a mark", action: "an action", placement: "a placement" };

/**
 * A list of names, as a refusal words it: "a", "b" or "c".
 * @param {readonly string[]} names
 * @returns {string}
 */
function oneOf(names) {
  const quoted = names.map((name) => JSON.stringify(name));
  return quoted.length < 2 ? quoted.join("") : `${quoted.slice(0, -1).join(", ")} or ${quoted.at(-1)}`;
}

/**
 * What a constructor says of a break of a rule within one element.
 * @param {OneElementBreak} broken
 * @returns {string}
 */
function ruleWords(broken) {
  if (broken.rule === "text-or-time") {
    return 'the argument must hold exactly one of "text" and "time"';
  }
  return broken.field === "value"
    ? 'the "value" field must not be above "total"'
    : 'the "slots" field must hold no more entries than "max"';
}
//endregion

//region Values
/**
 * Whether a value is a plain object: an object whose prototype is Object's, or none, and no array.
 * @param {unknown} value
 * @returns {value is Readonly<Record<string, unknown>>}
 */
function isPlainObject(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/**
 * Whether two JSON values are equal: the same primitive, or lists or objects whose entries are equal, an object's
 * compared by name.
 * @param {Json} first
 * @param {Json} second
 * @returns {boolean}
 */
function jsonEqual(first, second) {
  if (first === second) {
    return true;
  }
  if (typeof first !== "object" || typeof second !== "object" || first === null || second === null) {
    return false;
  }
  if (Array.isArray(first) || Array.isArray(second)) {
    return (
      Array.isArray(first) &&
      Array.isArray(second) &&
      first.length === second.length &&
      first.every((entry, index) => jsonEqual(entry, /** @type {Json} */ (second[index])))
    );
  }
  const firstObject = /** @type {{ readonly [key: string]: Json }} */ (first);
  const secondObject = /** @type {{ readonly [key: string]: Json }} */ (second);
  const names = Object.keys(firstObject);
  return (
    names.length === Object.keys(secondObject).length &&
    names.every(
      (name) =>
        Object.hasOwn(secondObject, name) &&
        jsonEqual(/** @type {Json} */ (firstObject[name]), /** @type {Json} */ (secondObject[name])),
    )
  );
}

/**
 * The path of a field below another, as a JavaScript path: text, at.x.
 * @param {string} path  "" for the argument itself
 * @param {string} name
 * @returns {string}
 */
function fieldPath(path, name) {
  return path === "" ? name : `${path}.${name}`;
}

/**
 * A deep copy of plain JSON, frozen at every depth. A field whose value is undefined is left out; a field named
 * __proto__ stays an own field of the copy. Pure: it changes nothing of the value it copies.
 * @param {unknown} value
 * @param {string} path  the value's place, as a JavaScript path, for the refusal
 * @param {string} name  the constructor that copies it, for the refusal
 * @returns {Json}
 * @throws {TypeError} naming the path, for undefined as the value itself, a function, a symbol, a bigint, a NaN or an
 *   infinity, an instance of a class other than Object and Array, an entry of a list that is undefined, or a value that
 *   holds itself.
 */
export function copyFrozen(value, path, name) {
  // The objects on the path from the value down to the one being copied: one met again holds itself.
  /** @type {Set<object>} */
  const holding = new Set();
  /**
   * @param {unknown} current
   * @param {string} at
   * @returns {Json}
   */
  const copy = (current, at) => {
    if (current === null || typeof current === "string" || typeof current === "boolean") {
      return current;
    }
    if (typeof current === "number") {
      if (!Number.isFinite(current)) {
        throw valueRefusal(name, at, "be plain JSON", current);
      }
      return current;
    }
    if (typeof current !== "object" || !(Array.isArray(current) || isPlainObject(current))) {
      throw valueRefusal(name, at, "be plain JSON", current);
    }
    if (holding.has(current)) {
      throw valueRefusal(name, at, "be plain JSON, which never holds itself", current);
    }
    holding.add(current);
    /** @type {Json} */
    let copied;
    if (Array.isArray(current)) {
      // By index up to the length, so that a hole is read as the entry that is undefined it is.
      /** @type {Json[]} */
      const entries = [];
      for (let index = 0; index < current.length; index += 1) {
        const entry = current[index];
        if (entry === undefined) {
          throw valueRefusal(name, `${at}[${index}]`, "be plain JSON", entry);
        }
        entries.push(copy(entry, `${at}[${index}]`));
      }
      copied = Object.freeze(entries);
    } else {
      /** @type {[string, Json][]} */
      const entries = [];
      for (const [member, entry] of Object.entries(current)) {
        if (entry !== undefined) {
          entries.push([member, copy(entry, fieldPath(at, member))]);
        }
      }
      // Object.fromEntries defines each field, so a field named __proto__ stays an own field and sets no prototype.
      copied = Object.freeze(Object.fromEntries(entries));
    }
    holding.delete(current);
    return copied;
  };
  return copy(value, path);
}
//endregion

//region Fields
/**
 * The type a refusal names for a field that is missing or of the wrong type.
 * @param {FieldType} type
 * @returns {string}
 */
function typeName(type) {
  switch (type.type) {
    case "string":
    case "named":
    case "pattern":
      return "string";
    case "boolean":
      return "boolean";
    case "integer":
      return "number";
    case "list":
      return "array";
    default:
      return "object";
  }
}

/**
 * One value of a field, or of an entry of a list, checked against its type and copied.
 * @param {string} name  the constructor
 * @param {FieldType} type
 * @param {unknown} value  not undefined
 * @param {string} path  its place, as a JavaScript path
 * @param {string | undefined} holderTone  the tone of the element that holds it, for a mark, a part, a slot and a side
 * @returns {Json}
 * @throws {TypeError} at the first break of its type.
 */
function valueOf(name, type, value, path, holderTone) {
  switch (type.type) {
    case "string":
    case "boolean":
      if (typeof value !== type.type) {
        throw typeRefusal(name, path, type.type, value);
      }
      return /** @type {string | boolean} */ (value);
    case "integer":
      if (typeof value !== "number") {
        throw typeRefusal(name, path, "number", value);
      }
      if (!Number.isInteger(value) || value < type.min) {
        throw valueRefusal(name, path, `be a whole number of ${type.min} or more`, value);
      }
      return value;
    case "named":
      if (typeof value !== "string") {
        throw typeRefusal(name, path, "string", value);
      }
      if (!type.values.includes(value)) {
        throw valueRefusal(name, path, `be one of ${oneOf(type.values)}`, value);
      }
      return value;
    case "pattern":
      if (typeof value !== "string") {
        throw typeRefusal(name, path, "string", value);
      }
      if (!matches(type.pattern, value)) {
        throw type.pattern === "elementKey"
          ? keyRefusal(name, path, value)
          : valueRefusal(name, path, PATTERN_WORDS[type.pattern], value);
      }
      // The length is counted by code point, as the schema counts it. A code point is one or two UTF-16 units, so a
      // value of more than twice the most units is too long by that alone and is never walked, as a walk of a very
      // long value exhausts the memory.
      const max = type.maxLength;
      if (max !== undefined && value.length > max && (value.length > 2 * max || [...value].length > max)) {
        throw valueRefusal(name, path, `be ${type.maxLength} characters long or less`, value);
      }
      return value;
    case "object":
      if (!isPlainObject(value)) {
        throw typeRefusal(name, path, "object", value);
      }
      // Object.fromEntries defines each field, so a field named __proto__ stays an own field and sets no prototype.
      return Object.freeze(Object.fromEntries(fieldsOf(name, formOf(type.form), value, path, holderTone)));
    case "union": {
      if (!isPlainObject(value)) {
        throw typeRefusal(name, path, "object", value);
      }
      const kind = value["kind"];
      const kinds = type.only === undefined ? UNIONS[type.of] : [type.only];
      if (typeof kind !== "string" || !kinds.includes(kind)) {
        const requirement = type.only === undefined ? UNION_WORDS[type.of] : `a ${type.only}`;
        throw valueRefusal(name, path, `be ${requirement}`, value);
      }
      const copied = /** @type {{ readonly [key: string]: Json }} */ (copyFrozen(value, path, name));
      // A mark's tone equal to its holder's is its default, so it is left out; Object.fromEntries keeps a field named
      // __proto__ an own field.
      if (type.of === "mark" && holderTone !== undefined && copied["tone"] === holderTone) {
        return Object.freeze(Object.fromEntries(Object.entries(copied).filter(([member]) => member !== "tone")));
      }
      return copied;
    }
    case "list": {
      if (!Array.isArray(value)) {
        throw typeRefusal(name, path, "array", value);
      }
      if (type.minItems !== undefined && value.length < type.minItems) {
        const entries = type.minItems === 1 ? "entry" : "entries";
        throw valueRefusal(name, path, `hold ${type.minItems} ${entries} or more`, value);
      }
      // By index up to the length, so that a hole is read as the entry that is undefined it is.
      /** @type {Json[]} */
      const entries = [];
      for (let index = 0; index < value.length; index += 1) {
        const entry = value[index];
        const at = `${path}[${index}]`;
        if (entry === undefined) {
          throw typeRefusal(name, at, typeName(type.of), entry);
        }
        entries.push(valueOf(name, type.of, entry, at, holderTone));
      }
      return Object.freeze(entries);
    }
  }
}

/**
 * The fields of a value of a form, checked and copied, in the form's order, each at its default left out, and the
 * tone of a mark, a part, a slot and a side at the tone of the element that holds it left out.
 * @param {string} name  the constructor
 * @param {Form} form
 * @param {Readonly<Record<string, unknown>>} value
 * @param {string} path  the value's place, as a JavaScript path: "" for the argument itself
 * @param {string | undefined} holderTone  the tone of the element that holds the value
 * @returns {readonly [string, Json][]}
 * @throws {TypeError} at the first break: a field the form does not take, then each field in the form's order.
 */
function fieldsOf(name, form, value, path, holderTone) {
  const known = new Set(form.fields.map((field) => field.name));
  for (const member of Object.keys(value)) {
    if (!known.has(member)) {
      throw notAFieldRefusal(name, fieldPath(path, member), path === "" ? name : form.name);
    }
  }
  // An element's own tone, or the default where it writes none, is the default of the tone of what it holds.
  let ownTone = form.group === "element" ? "neutral" : holderTone;
  /** @type {[string, Json][]} */
  const fields = [];
  for (const field of form.fields) {
    const raw = Object.hasOwn(value, field.name) ? value[field.name] : undefined;
    const at = fieldPath(path, field.name);
    if (raw === undefined) {
      if (field.required === true) {
        throw typeRefusal(name, at, typeName(field), raw);
      }
      continue;
    }
    const copied = valueOf(name, field, raw, at, ownTone);
    if (form.group === "element" && field.name === "tone" && typeof copied === "string") {
      ownTone = copied;
    }
    if (field.default !== undefined && jsonEqual(copied, field.default)) {
      continue;
    }
    if (field.holderTone === true && holderTone !== undefined && copied === holderTone) {
      continue;
    }
    fields.push([field.name, copied]);
  }
  return fields;
}
//endregion

/**
 * The value a constructor writes: the form name's value in the writer's form, frozen at every depth. Pure: it changes
 * nothing of its argument, and the value it returns shares nothing with it.
 * @param {string} name  the form's name: a kind, or "boardElements" for the top level
 * @param {unknown} fields  the argument, as the document writes the form's fields, its kind (or schema) aside; a form
 *   with no required field takes undefined as no field
 * @returns {Readonly<Record<string, Json>>}  kind first (the top level's schema first), then the fields in the
 *   schema's order, none at its default; it shares nothing with the argument
 * @throws {TypeError} for an argument that is no plain object, a field the form does not take, a field missing or of
 *   the wrong type, a key that is no key, a named value outside its set, a value that breaks its pattern, its bound or
 *   its list's length, an entry of a union of another kind, a value that is no plain JSON, and a break of text-or-time
 *   or bar-bounds; and from formOf, for a name no form has, a defect of the package.
 */
export function build(name, fields) {
  const form = formOf(name);
  // A form with no required field, such as a column or a Ring, reads an undefined argument as one with no field.
  const argument = fields === undefined && form.fields.every((field) => field.required !== true) ? {} : fields;
  if (!isPlainObject(argument)) {
    throw argumentRefusal(name, argument);
  }
  const first = form.group === "document" ? { schema: "board-elements/1" } : { kind: name };
  // Object.fromEntries defines each field, so a field named __proto__ stays an own field and sets no prototype.
  const value = Object.fromEntries([...Object.entries(first), ...fieldsOf(name, form, argument, "", undefined)]);
  if (form.group === "element") {
    const broken = inOneElement(name, value)[0];
    if (broken !== undefined) {
      throw ruleRefusal(name, ruleWords(broken));
    }
  }
  return Object.freeze(value);
}
