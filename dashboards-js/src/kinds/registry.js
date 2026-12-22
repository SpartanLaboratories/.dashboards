// The registry of board kinds: a frozen plain value { kinds }, and the functions that add a kind to one and find a
// kind in one. A registry is never changed in place: adding a kind gives a new registry and leaves the first as it
// was. A schema name belongs to one kind, and an id to one kind. Every function here is pure.
import { argumentRefusal, notAFieldRefusal, typeRefusal, valueRefusal } from "../elements/refusal.js";
import { BOARD_KIND_IDS } from "./ids.js";

/** @typedef {import("./types.js").BoardKind} BoardKind */
/** @typedef {import("./types.js").BoardKinds} BoardKinds */

const NAME = "addBoardKind";
const KIND_FIELDS = ["id", "schemas", "makeTree"];
// A schema name: <name>/<major>, the name lower-case letters and digits in words joined by hyphens, beginning with a
// letter, and the major a whole number from 1, as board-elements/1 and org-work-board/2 are.
//language=RegExp
const SCHEMA_NAME = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\/[1-9][0-9]*$/u;

/**
 * Whether a string is a schema name. A string the regular expression engine cannot test, one so long that the engine
 * runs out of stack and throws a RangeError, is read as none, so that addBoardKind refuses it as any other.
 * @param {string} name
 * @returns {boolean}
 * @throws {Error} rethrows any error the engine throws other than a RangeError.
 */
function isSchemaName(name) {
  try {
    return SCHEMA_NAME.test(name);
  } catch (error) {
    if (error instanceof RangeError) {
      return false;
    }
    throw error;
  }
}

/**
 * Whether a value is a plain object: an object whose prototype is Object.prototype or none.
 * @param {unknown} value
 * @returns {value is Readonly<Record<string, unknown>>}
 */
function isPlainObject(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

/**
 * The registry with no kind: frozen, its kinds a frozen empty list. Adding a kind to it returns a new registry and
 * leaves this one as it was.
 * @type {BoardKinds}
 */
export const emptyBoardKinds = Object.freeze({ kinds: Object.freeze([]) });

/**
 * A registry that holds the kinds of a registry and one kind more, after them. It is pure: it changes neither argument.
 * @param {BoardKinds} registry  the registry the kind is added to, which is left as it was
 * @param {BoardKind} kind  the kind: its id, one of the board kind ids; its schemas, one schema name or more, each
 *   <name>/<major> and each once; and its makeTree function
 * @returns {BoardKinds}  a new registry, frozen, whose kinds are the first's and a frozen copy of the kind: its id, a
 *   frozen copy of its schemas and the same makeTree, which the registry never calls
 * @throws {TypeError} naming the field, for a registry that is no registry, a kind that is no plain object or holds a
 *   field a kind does not have, an id outside the board kind ids or already in the registry, a schemas that is no
 *   array, is empty, or holds a string that is no schema name, one twice or one another kind of the registry names,
 *   and a makeTree that is no function: a defect of the wiring.
 */
export function addBoardKind(registry, kind) {
  if (!isPlainObject(registry) || !Array.isArray(registry["kinds"])) {
    throw typeRefusal(NAME, "registry.kinds", "array", isPlainObject(registry) ? registry["kinds"] : registry);
  }
  /** @type {readonly BoardKind[]} */
  const kinds = registry["kinds"];
  if (!isPlainObject(kind)) {
    throw argumentRefusal(NAME, kind);
  }
  const extra = Object.keys(kind).find((field) => !KIND_FIELDS.includes(field));
  if (extra !== undefined) {
    throw notAFieldRefusal(NAME, extra, "a board kind");
  }
  const { id, schemas, makeTree } = kind;
  if (typeof id !== "string" || !(/** @type {readonly string[]} */ (BOARD_KIND_IDS).includes(id))) {
    const names = BOARD_KIND_IDS.map((name) => JSON.stringify(name));
    throw valueRefusal(NAME, "id", `be one of ${names.slice(0, -1).join(", ")} or ${names.at(-1)}`, id);
  }
  if (kinds.some((other) => other.id === id)) {
    throw valueRefusal(NAME, "id", "be an id no kind of the registry has", id);
  }
  if (!Array.isArray(schemas)) {
    throw typeRefusal(NAME, "schemas", "array", schemas);
  }
  if (schemas.length === 0) {
    throw valueRefusal(NAME, "schemas", "hold 1 entry or more", schemas);
  }
  /** @type {Set<string>} */
  const seen = new Set();
  // By index up to the length, so that a hole is read as the entry that is no string it is.
  for (let index = 0; index < schemas.length; index += 1) {
    const schema = schemas[index];
    const path = `schemas[${index}]`;
    if (typeof schema !== "string") {
      throw typeRefusal(NAME, path, "string", schema);
    }
    if (!isSchemaName(schema)) {
      throw valueRefusal(NAME, path, "be a schema name, <name>/<major>", schema);
    }
    if (seen.has(schema)) {
      throw valueRefusal(NAME, path, "be a schema name the kind does not name already", schema);
    }
    if (kinds.some((other) => other.schemas.includes(schema))) {
      throw valueRefusal(NAME, path, "be a schema name no other kind of the registry names", schema);
    }
    seen.add(schema);
  }
  if (typeof makeTree !== "function") {
    throw typeRefusal(NAME, "makeTree", "function", makeTree);
  }
  const added = /** @type {BoardKind} */ (
    Object.freeze({ id, schemas: Object.freeze([.../** @type {string[]} */ (schemas)]), makeTree })
  );
  return Object.freeze({ kinds: Object.freeze([...kinds, added]) });
}

/**
 * The kind of a registry with an id. It is pure.
 * @param {BoardKinds} registry
 * @param {string} id  a board kind id
 * @returns {BoardKind | undefined}  the kind, or undefined where the registry holds none with the id
 */
export function boardKindById(registry, id) {
  return registry.kinds.find((kind) => kind.id === id);
}

/**
 * The kind of a registry that reads a data document: the one whose schemas hold the schema the document names at
 * its top level. It is pure.
 * @param {BoardKinds} registry
 * @param {unknown} document  a data document, parsed, or any value
 * @returns {BoardKind | undefined}  the kind, or undefined for a document that is no object, names no schema or one
 *   that is no string, or names a schema no kind of the registry reads
 */
export function boardKindOfDocument(registry, document) {
  if (typeof document !== "object" || document === null || Array.isArray(document)) {
    return undefined;
  }
  const fields = /** @type {Readonly<Record<string, unknown>>} */ (document);
  const schema = Object.hasOwn(fields, "schema") ? fields["schema"] : undefined;
  if (typeof schema !== "string") {
    return undefined;
  }
  return registry.kinds.find((kind) => kind.schemas.includes(schema));
}
