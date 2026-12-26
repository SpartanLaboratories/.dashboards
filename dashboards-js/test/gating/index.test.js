// Holds the package's entry point, src/index.js: it exports exactly the constructors, validate, the registry's five,
// the outcome's two builders and ruleProblem; the package's own name resolves to it and to no deeper path; and every
// valid document of board-elements/1, rebuilt through the constructors, is the document itself, in the writer's form.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as Entry from "@spartanlaboratories/dashboards";
import { ACTION_KINDS, ELEMENT_KINDS, MARK_KINDS, PLACEMENT_KINDS } from "../../src/elements/names.js";
import { listJsonBelow, readContractJson, readRecord } from "./contract/support.js";

/** @typedef {import("./contract/support.js").Json} Json */
/** @typedef {{ readonly [key: string]: Json }} JsonObject */
/** @typedef {(fields?: unknown) => JsonObject} Constructor */

const OTHERS = [
  "validate",
  "emptyBoardKinds",
  "boardKinds",
  "addBoardKind",
  "boardKindById",
  "boardKindOfDocument",
  "success",
  "failure",
  "ruleProblem",
];
const CONSTRUCTORS = [...ELEMENT_KINDS, ...MARK_KINDS, ...ACTION_KINDS, ...PLACEMENT_KINDS, "boardElements"];
const CHILD_LISTS = ["children", "offChildren", "onChildren"];
const TOP_LISTS = ["header", "tabs", "legends", "footer"];
// The kinds' expected documents, which the kinds of board add under this folder.
const EXPECTED = "fixtures/expected";

/**
 * The entry point's constructor of a kind.
 * @param {unknown} kind
 * @returns {Constructor}
 */
function constructorOf(kind) {
  const found = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (Entry))[String(kind)];
  assert.equal(typeof found, "function", `the entry point exports a constructor for ${String(kind)}`);
  return /** @type {Constructor} */ (found);
}

/**
 * An object without one of its fields.
 * @param {JsonObject} object
 * @param {string} name
 * @returns {Record<string, Json>}
 */
function without(object, name) {
  return Object.fromEntries(Object.entries(object).filter(([field]) => field !== name));
}

/**
 * An element rebuilt through the constructors: its own by its kind, those it holds, its marks, its action and its
 * place by theirs.
 * @param {Json} element
 * @returns {JsonObject}
 */
function rebuildElement(element) {
  const object = /** @type {JsonObject} */ (element);
  const fields = without(object, "kind");
  for (const list of CHILD_LISTS) {
    if (Array.isArray(fields[list])) {
      fields[list] = /** @type {readonly Json[]} */ (fields[list]).map(rebuildElement);
    }
  }
  if (Array.isArray(fields["marks"])) {
    fields["marks"] = /** @type {readonly JsonObject[]} */ (fields["marks"]).map((mark) =>
      constructorOf(mark["kind"])(without(mark, "kind")),
    );
  }
  for (const field of ["action", "place"]) {
    const value = /** @type {JsonObject | undefined} */ (fields[field]);
    if (value !== undefined) {
      fields[field] = constructorOf(value["kind"])(without(value, "kind"));
    }
  }
  return constructorOf(object["kind"])(fields);
}

/**
 * A document rebuilt through the constructors, from boardElements down.
 * @param {Json} document
 * @returns {JsonObject}
 */
function rebuild(document) {
  const fields = without(/** @type {JsonObject} */ (document), "schema");
  for (const list of TOP_LISTS) {
    if (Array.isArray(fields[list])) {
      fields[list] = /** @type {readonly Json[]} */ (fields[list]).map(rebuildElement);
    }
  }
  if (Array.isArray(fields["inspector"])) {
    fields["inspector"] = /** @type {readonly JsonObject[]} */ (fields["inspector"]).map((entry) =>
      Array.isArray(entry["children"])
        ? { ...entry, children: /** @type {readonly Json[]} */ (entry["children"]).map(rebuildElement) }
        : entry,
    );
  }
  return constructorOf("boardElements")(fields);
}

/**
 * The faults of a rebuilt value: an object or a list that is not frozen, and an element, a mark, an action or a
 * placement whose first field is not its kind.
 * @param {unknown} value
 * @param {string} at
 * @returns {readonly string[]}
 */
function faultsOf(value, at = "") {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  /** @type {string[]} */
  const faults = Object.isFrozen(value) ? [] : [`${at || "the document"} is not frozen`];
  if (!Array.isArray(value) && Object.hasOwn(value, "kind") && at !== "" && Object.keys(value)[0] !== "kind") {
    faults.push(`${at} does not write kind first`);
  }
  for (const [name, entry] of Object.entries(value)) {
    faults.push(...faultsOf(entry, `${at}/${name}`));
  }
  return faults;
}

/**
 * The valid documents of board-elements/1, and the kinds' expected documents.
 * @returns {readonly { readonly name: string; readonly document: Json }[]}
 */
function documents() {
  const valid = readRecord("board-elements", "valid").entries.map((entry) => ({
    name: `valid/${entry.file}`,
    document: readContractJson(`fixtures/board-elements/valid/${entry.file}`),
  }));
  const expected = listJsonBelow(EXPECTED).map((file) => ({
    name: `expected/${file}`,
    document: readContractJson(`${EXPECTED}/${file}`),
  }));
  return [...valid, ...expected];
}

describe("src/index.js", () => {
  it("exports exactly the 50 constructors, validate, the registry's five, success, failure and ruleProblem", () => {
    assert.deepEqual(Object.keys(Entry).toSorted(), [...CONSTRUCTORS, ...OTHERS].toSorted());
    for (const name of CONSTRUCTORS) {
      assert.equal(constructorOf(name).name, name, `the export ${name} is the function ${name}`);
    }
  });

  it("is what the package's own name resolves to, and no deeper path is", async () => {
    const entry = new URL("../../src/index.js", import.meta.url).href;
    assert.equal(import.meta.resolve("@spartanlaboratories/dashboards"), entry);
    /** @type {string} */
    const deep = "@spartanlaboratories/dashboards/src/elements/build.js";
    await assert.rejects(import(deep), {
      code: "ERR_PACKAGE_PATH_NOT_EXPORTED",
    });
  });

  it("finds the expected documents below their folders", () => {
    assert.ok(documents().some(({ name }) => name.startsWith("expected/")));
  });

  it("rebuilds every valid document as the document, frozen, kind first, valid, and again from its own text", () => {
    for (const { name, document } of documents()) {
      const rebuilt = rebuild(document);
      assert.deepStrictEqual(rebuilt, document, name);
      assert.deepEqual(faultsOf(rebuilt), [], name);
      assert.deepEqual(Entry.validate(rebuilt), [], name);
      const text = JSON.stringify(rebuilt);
      assert.deepStrictEqual(rebuild(JSON.parse(text)), rebuilt, `${name}, rebuilt again from its own JSON text`);
    }
  });
});
