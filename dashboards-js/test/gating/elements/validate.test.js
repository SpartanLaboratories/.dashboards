// Holds src/elements/validate.js to the contract: every valid and every newer document of board-elements/1 gives no
// problem, every invalid one gives its record's, the rules' problems are the helper's, every list is in document order
// and frozen, and a valid document changed in one place gives the keyword Ajv gives, at the place Ajv gives it.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formOf, UNIONS } from "../../../src/elements/forms.js";
import { PATTERNS } from "../../../src/elements/patterns.js";
import { validate } from "../../../src/elements/validate.js";
import {
  createAjv,
  elementProblems,
  listJsonBelow,
  majorOf,
  readContractJson,
  readRecord,
  readSchema,
} from "../contract/support.js";

/** @typedef {import("../../../src/elements/forms.js").Form} Form */
/** @typedef {import("../../../src/elements/forms.js").FieldType} FieldType */
/** @typedef {import("../../../src/elements/types.js").Problem} Problem */
/** @typedef {import("../contract/support.js").Json} Json */
/** @typedef {{ [key: string]: unknown }} Fields */

const schema = readSchema("board-elements");
const major = majorOf(schema);
const ajvValidate = createAjv().compile(schema);
// The kinds' expected documents, which the kinds of board add under this folder.
const EXPECTED = "fixtures/expected";

/**
 * The documents of a group, each with its record entry, or the kinds' expected documents with none.
 * @param {"valid" | "newer" | "invalid" | "expected"} group
 * @returns {readonly { readonly file: string; readonly document: Json; readonly keyword?: string;
 *   readonly rule?: string; readonly at?: string }[]}
 */
function documentsOf(group) {
  if (group === "expected") {
    return listJsonBelow(EXPECTED).map((file) => ({ file, document: readContractJson(`${EXPECTED}/${file}`) }));
  }
  const { entries, faults } = readRecord("board-elements", group);
  assert.deepEqual(faults, []);
  return entries.map((entry) => ({
    ...entry,
    document: readContractJson(`fixtures/board-elements/${group}/${entry.file}`),
  }));
}

/**
 * The problems as "keyword-or-rule at place" lines, for a message.
 * @param {readonly Problem[]} problems
 * @returns {string}
 */
function lines(problems) {
  return problems.map((problem) => `${problem.keyword ?? problem.rule} at "${problem.at}"`).join("; ") || "none";
}

/**
 * The places of a document's values in the order the document holds them, walked by recursion apart from the package.
 * @param {unknown} value
 * @param {string} at
 * @param {Map<string, number>} places
 * @returns {Map<string, number>}
 */
function placesIn(value, at = "", places = new Map()) {
  places.set(at, places.size);
  if (typeof value === "object" && value !== null) {
    for (const [name, entry] of Object.entries(value)) {
      placesIn(entry, `${at}/${name.replaceAll("~", "~0").replaceAll("/", "~1")}`, places);
    }
  }
  return places;
}

/**
 * Each object of a valid document that is a form's instance, with its form and its place, as segments.
 * @param {Json} document
 * @returns {readonly { readonly form: Form; readonly path: readonly (string | number)[] }[]}
 */
function instancesOf(document) {
  /** @type {{ form: Form; path: (string | number)[] }[]} */
  const found = [];
  /** @type {(readonly [unknown, FieldType, (string | number)[]])[]} */
  const work = [];
  /**
   * @param {unknown} object
   * @param {Form} form
   * @param {(string | number)[]} path
   */
  const visit = (object, form, path) => {
    found.push({ form, path });
    const fields = /** @type {Fields} */ (object);
    for (const field of form.fields) {
      if (Object.hasOwn(fields, field.name)) {
        work.push([fields[field.name], field, [...path, field.name]]);
      }
    }
  };
  visit(document, formOf("boardElements"), []);
  for (let next = work.pop(); next !== undefined; next = work.pop()) {
    const [value, type, path] = next;
    if (type.type === "object") {
      visit(value, formOf(type.form), path);
    } else if (type.type === "union") {
      const kind = /** @type {Fields} */ (value)["kind"];
      if (typeof kind === "string" && UNIONS[type.of].includes(kind)) {
        visit(value, formOf(kind), path);
      }
    } else if (type.type === "list") {
      /** @type {readonly unknown[]} */ (value).forEach((entry, index) => {
        work.push([entry, type.of, [...path, index]]);
      });
    }
  }
  return found;
}

/**
 * A copy of a document with one change at a place.
 * @param {Json} document
 * @param {readonly (string | number)[]} path  the place of the object changed
 * @param {(object: Fields) => void} change
 * @returns {Json}
 */
function changed(document, path, change) {
  const copy = structuredClone(document);
  /** @type {any} */
  let object = copy;
  for (const segment of path) {
    object = object[segment];
  }
  change(object);
  return copy;
}

/**
 * A value of the wrong type for a field's type, which the keyword type refuses; undefined for a named value, whose
 * value of the wrong type is refused by enum.
 * @param {FieldType} type
 * @returns {unknown}
 */
function wrongType(type) {
  switch (type.type) {
    case "string":
    case "pattern":
    case "boolean":
      return 5;
    case "integer":
    case "object":
    case "union":
      return "x";
    case "list":
      return {};
    default:
      return undefined;
  }
}

/**
 * A string a pattern refuses.
 * @param {keyof typeof PATTERNS} pattern
 * @returns {string}
 */
function refusedBy(pattern) {
  const refused = [" ", "", "\\"].find((value) => !PATTERNS[pattern].test(value));
  assert.ok(refused !== undefined, `a candidate refused by ${pattern}`);
  return refused;
}

/**
 * The place of a path, as a JSON Pointer.
 * @param {readonly (string | number)[]} path
 * @returns {string}
 */
function pointer(path) {
  return path.map((segment) => `/${segment}`).join("");
}

describe("src/elements/validate.js", () => {
  it("gives no problem for every valid document and every kind's expected document", () => {
    for (const group of /** @type {const} */ (["valid", "expected"])) {
      for (const { file, document } of documentsOf(group)) {
        assert.deepEqual(lines(validate(document)), "none", `${group}/${file}`);
      }
    }
  });

  it("finds the expected documents below their folders", () => {
    assert.ok(documentsOf("expected").length > 0);
  });

  it("gives no problem for every newer document", () => {
    for (const { file, document } of documentsOf("newer")) {
      assert.deepEqual(lines(validate(document)), "none", `newer/${file}`);
    }
  });

  it("gives each invalid document's record: the keyword at its place and nothing outside it, or the rule alone", () => {
    for (const { file, document, keyword, rule, at } of documentsOf("invalid")) {
      const problems = validate(document);
      if (keyword !== undefined) {
        assert.ok(
          problems.some((problem) => problem.keyword === keyword && problem.at === at),
          `invalid/${file}: ${keyword} at "${at}" among ${lines(problems)}`,
        );
        assert.ok(
          problems.every((problem) => problem.at === at || problem.at.startsWith(`${at}/`)),
          `invalid/${file}: every problem at "${at}" or below, and they are ${lines(problems)}`,
        );
      } else {
        assert.equal(lines(problems), `${rule} at "${at}"`, `invalid/${file}`);
      }
    }
  });

  it("gives the rules' problems the helper gives, for every document", () => {
    for (const group of /** @type {const} */ (["valid", "newer", "invalid"])) {
      for (const { file, document } of documentsOf(group)) {
        if (file === "wrong-schema.json") {
          continue;
        }
        const ours = validate(document)
          .filter((problem) => problem.rule !== undefined)
          .map((problem) => `${problem.rule} at "${problem.at}"`);
        const helpers = elementProblems(document, major).map((problem) => `${problem.rule} at "${problem.at}"`);
        assert.deepEqual(ours, helpers, `${group}/${file}`);
      }
    }
  });

  it("gives every list in document order, frozen, each problem frozen", () => {
    for (const group of /** @type {const} */ (["valid", "newer", "invalid"])) {
      for (const { file, document } of documentsOf(group)) {
        const problems = validate(document);
        const places = placesIn(document);
        const numbers = problems.map((problem) => places.get(problem.at) ?? places.size);
        assert.deepEqual(numbers, numbers.toSorted((first, second) => first - second), `${group}/${file}`);
        assert.ok(Object.isFrozen(problems) && problems.every(Object.isFrozen), `${group}/${file}`);
      }
    }
  });

  it("gives Ajv's keyword at Ajv's place for a valid document changed in one place", () => {
    let count = 0;
    /**
     * @param {string} file
     * @param {Json} document
     * @param {string} keyword
     * @param {string} at
     * @param {string} what
     */
    const holds = (file, document, keyword, at, what) => {
      count += 1;
      const problems = validate(document);
      const where = `valid/${file}, ${what}`;
      assert.ok(
        problems.some((problem) => problem.keyword === keyword && problem.at === at),
        `${where}: ${keyword} at "${at}" among ${lines(problems)}`,
      );
      assert.equal(ajvValidate(document), false, `${where}: Ajv refuses it`);
      const errors = ajvValidate.errors ?? [];
      assert.ok(
        errors.some((error) => error.keyword === keyword && error.instancePath === at),
        `${where}: Ajv gives ${keyword} at "${at}" among ${errors.map((e) => `${e.keyword} at "${e.instancePath}"`)}`,
      );
    };
    for (const { file, document } of documentsOf("valid")) {
      holds(file, changed(document, [], (top) => delete top["schema"]), "required", "", "schema taken out");
      for (const { form, path } of instancesOf(document)) {
        const at = pointer(path);
        /** @type {any} */
        let object = document;
        for (const segment of path) {
          object = object[segment];
        }
        for (const field of form.fields) {
          const where = `${at}/${field.name}`;
          if (field.required === true) {
            holds(file, changed(document, path, (o) => delete o[field.name]), "required", at, `${where} taken out`);
          }
          if (!Object.hasOwn(object, field.name)) {
            continue;
          }
          const wrong = wrongType(field);
          if (wrong !== undefined) {
            const mutated = changed(document, path, (o) => (o[field.name] = wrong));
            holds(file, mutated, "type", where, `${where} of a wrong type`);
          }
          if (field.type === "pattern") {
            const refused = refusedBy(field.pattern);
            const mutated = changed(document, path, (o) => (o[field.name] = refused));
            holds(file, mutated, "pattern", where, `${where} refused`);
          }
          if (field.type === "integer") {
            const below = field.min - 1;
            holds(file, changed(document, path, (o) => (o[field.name] = below)), "minimum", where, `${where} below`);
          }
          if (field.type === "list" && field.minItems !== undefined) {
            holds(file, changed(document, path, (o) => (o[field.name] = [])), "minItems", where, `${where} emptied`);
          }
        }
      }
    }
    assert.ok(count > 100, `the changes are many, and they are ${count}`);
  });
});
