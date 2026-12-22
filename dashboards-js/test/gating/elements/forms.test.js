// Holds the package's copy of the forms of board-elements/1, src/elements/forms.js, to the schema: for each kind of
// element, mark, action and placement, the top level and the seven forms that carry no kind, its fields in the order
// of the definition's properties, its required fields, each field's type, each default and where the tone of the
// element that holds a value is its default.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { FORMS, UNIONS } from "../../../src/elements/forms.js";
import { PATTERN_SOURCES } from "../../../src/elements/patterns.js";
import { defaultsOf, enumOf, kindsOf, readSchema } from "../contract/support.js";

/** @typedef {import("../../../src/elements/forms.js").Form} Form */
/** @typedef {import("../contract/support.js").SchemaObject} SchemaObject */

const schema = readSchema("board-elements");
const PARTS = ["point", "extent", "part", "slot", "step", "pillSide", "inspectorEntry"];
const NAMED_DEFS = ["tone", "textRole", "state"];
const PATTERN_DEFS = ["elementKey", "selectionKey", "documentKey", "stamp"];

/**
 * The definition of a form in the schema, and the name of that definition: "" for the top level.
 * @param {Form} form
 * @returns {{ readonly def: SchemaObject; readonly name: string }}
 */
function definitionOf(form) {
  const name =
    form.group === "action"
      ? `action-${form.name}`
      : form.group === "placement"
        ? `placement-${form.name}`
        : form.group === "document"
          ? ""
          : form.name;
  const def = name === "" ? schema : schema.$defs?.[name];
  assert.ok(def !== undefined, `the schema has no definition for the form ${form.name}`);
  return { def, name };
}

/**
 * The property the writer writes first and forms.js holds as no field: the top level's schema, and the kind of every
 * other form that carries one.
 * @param {Form} form
 * @returns {string}
 */
function writtenFirst(form) {
  return form.group === "document" ? "schema" : "kind";
}

/**
 * A field's type, as the schema states it, in the form forms.js writes it.
 * @param {SchemaObject} property
 * @returns {unknown}
 */
function typeOf(property) {
  const ref = typeof property.$ref === "string" ? property.$ref.slice("#/$defs/".length) : undefined;
  if (ref !== undefined) {
    if (ref === "children") {
      return { type: "list", of: { type: "union", of: "element" } };
    }
    if (NAMED_DEFS.includes(ref)) {
      return { type: "named", values: enumOf(schema, ref) };
    }
    if (PATTERN_DEFS.includes(ref)) {
      const maxLength = schema.$defs?.[ref]?.maxLength;
      return { type: "pattern", pattern: ref, ...(maxLength === undefined ? {} : { maxLength }) };
    }
    if (ref in UNIONS) {
      return { type: "union", of: ref };
    }
    if (ref === "Tab" || ref === "Legend") {
      return { type: "union", of: "element", only: ref };
    }
    return { type: "object", form: ref };
  }
  if (property.type === "array") {
    return {
      type: "list",
      of: typeOf(property.items),
      ...(property.minItems === undefined ? {} : { minItems: property.minItems }),
    };
  }
  if (Array.isArray(property.enum)) {
    return { type: "named", values: property.enum };
  }
  if (property.type === "string" && typeof property.pattern === "string") {
    const name = Object.entries(PATTERN_SOURCES).find(([, source]) => source === property.pattern)?.[0];
    return { type: "pattern", pattern: name ?? `no pattern of patterns.js: ${property.pattern}` };
  }
  if (property.type === "integer") {
    return { type: "integer", min: property.minimum };
  }
  return { type: property.type };
}

/**
 * A field's type as forms.js writes it, without its name, requirement, default and holder's tone.
 * @param {import("../../../src/elements/forms.js").Field} field
 * @returns {unknown}
 */
function fieldType(field) {
  const { name, required, default: fallback, holderTone, ...type } = field;
  return JSON.parse(JSON.stringify(type));
}

describe("src/elements/forms.js", () => {
  it("holds a form for each kind of the four unions, for the top level and the seven forms that carry no kind", () => {
    const expected = [
      ...kindsOf(schema, "element"),
      ...kindsOf(schema, "mark"),
      ...kindsOf(schema, "action"),
      ...kindsOf(schema, "placement"),
      "boardElements",
      ...PARTS,
    ];
    assert.deepEqual([...FORMS.keys()], expected);
    assert.equal(FORMS.size, 57, "49 forms of a kind, the top level and seven forms that carry no kind");
  });

  it("holds each form's fields in the order of its definition's properties, an element's after common's", () => {
    const common = Object.keys(schema.$defs?.common?.properties ?? {});
    for (const form of FORMS.values()) {
      const { def } = definitionOf(form);
      const own = Object.keys(def.properties ?? {}).filter((name) => name !== writtenFirst(form));
      const expected = form.group === "element" ? [...common, ...own] : own;
      assert.deepEqual(
        form.fields.map((field) => field.name),
        expected,
        `the fields of ${form.name}, its kind or schema aside, are the schema's, in its order`,
      );
    }
  });

  it("requires each form's fields as its definition does", () => {
    /** @type {readonly string[]} */
    const commonRequired = schema.$defs?.common?.required ?? [];
    for (const form of FORMS.values()) {
      const { def } = definitionOf(form);
      /** @type {readonly string[]} */
      const required = def.required ?? [];
      const expected = [...(form.group === "element" ? commonRequired : []), ...required]
        .filter((name) => name !== writtenFirst(form))
        .toSorted();
      assert.deepEqual(
        form.fields
          .filter((field) => field.required === true)
          .map((field) => field.name)
          .toSorted(),
        expected,
        `the required fields of ${form.name} are the schema's`,
      );
    }
  });

  it("gives each field the type its definition states", () => {
    const common = schema.$defs?.common?.properties ?? {};
    for (const form of FORMS.values()) {
      const { def } = definitionOf(form);
      for (const field of form.fields) {
        const property = def.properties?.[field.name] ?? common[field.name];
        assert.ok(property !== undefined, `${form.name}'s field ${field.name} is in no definition`);
        assert.deepEqual(
          fieldType(field),
          JSON.parse(JSON.stringify(typeOf(property))),
          `the type of ${form.name}'s field ${field.name} is the schema's`,
        );
      }
    }
  });

  it("gives each field the default its definition states", () => {
    const common = defaultsOf(schema, "common");
    for (const form of FORMS.values()) {
      const { name } = definitionOf(form);
      const defaults = new Map([...(form.group === "element" ? common : []), ...defaultsOf(schema, name)]);
      assert.deepEqual(
        new Map(
          form.fields.filter((field) => field.default !== undefined).map((field) => [field.name, field.default]),
        ),
        defaults,
        `the defaults of ${form.name} are the schema's`,
      );
    }
  });

  it("takes the holding element's tone as the default of the tone of a mark, a part, a slot and a side", () => {
    const holders = [];
    for (const form of FORMS.values()) {
      for (const field of form.fields) {
        if (field.holderTone === true) {
          holders.push(`${form.name}.${field.name}`);
        }
      }
    }
    assert.deepEqual(holders, [
      ...kindsOf(schema, "mark").map((kind) => `${kind}.tone`),
      "part.tone",
      "slot.tone",
      "pillSide.tone",
    ]);
  });
});
