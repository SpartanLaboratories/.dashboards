// Holds the refusals of src/elements/build.js to board-elements/1: for each form a constructor builds, an argument that
// is no object, the property the writer writes first given as a field, and the first field the schema requires
// missing are each refused, naming the constructor and the field; and a value of each kind the schema or a rule beyond
// it refuses is refused.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { build } from "../../../src/elements/build.js";
import { FORMS } from "../../../src/elements/forms.js";
import { readSchema } from "../contract/support.js";

/** @typedef {import("../../../src/elements/forms.js").Form} Form */

const schema = readSchema("board-elements");
// The forms that carry no kind, which no constructor builds alone.
const PARTS = ["point", "extent", "part", "slot", "step", "pillSide", "inspectorEntry"];

/**
 * The fields the schema requires of a form, the kind or the top level's schema aside.
 * @param {Form} form
 * @returns {ReadonlySet<string>}
 */
function requiredOf(form) {
  const name = form.group === "action" || form.group === "placement" ? `${form.group}-${form.name}` : form.name;
  const def = form.group === "document" ? schema : schema.$defs?.[name];
  assert.ok(def !== undefined, `the schema has a definition for ${form.name}`);
  /** @type {readonly string[]} */
  const common = form.group === "element" ? (schema.$defs?.common?.required ?? []) : [];
  return new Set([...common, ...(def.required ?? [])]);
}

describe("src/elements/build.js", () => {
  it("refuses, for each constructor, no object, the kind or schema as a field, and its first required field", () => {
    const forms = [...FORMS.values()].filter((form) => !PARTS.includes(form.name));
    assert.equal(forms.length, 50);
    for (const form of forms) {
      const name = form.name;
      const first = form.group === "document" ? "schema" : "kind";
      assert.throws(() => build(name, 5), {
        name: "TypeError",
        message: `${name}: the argument must be of type object. Received type number (5)`,
      });
      assert.throws(() => build(name, { [first]: "x" }), {
        name: "TypeError",
        message: `${name}: the "${first}" field is not a field of ${name}`,
      });
      const required = form.fields.find((field) => requiredOf(form).has(field.name));
      if (required !== undefined) {
        assert.throws(() => build(name, {}), {
          name: "TypeError",
          message: new RegExp(`^${name}: the "${required.name}" field must be of type \\w+\\. Received undefined$`),
        });
      } else {
        assert.doesNotThrow(() => build(name, {}), name);
      }
    }
  });

  it("refuses a stamp that names no instant, a name outside its set, a number below its minimum, too few parts", () => {
    /** @type {readonly string[]} */
    const tones = schema.$defs?.tone?.enum ?? [];
    assert.ok(!tones.includes("sunset"));
    /** @type {number} */
    const total = schema.$defs?.StatBar?.properties?.total?.minimum ?? Number.NaN;
    /** @type {number} */
    const parts = schema.$defs?.Bar?.properties?.parts?.minItems ?? Number.NaN;
    /** @type {readonly (readonly [string, Record<string, unknown>, RegExp])[]} */
    const refused = [
      ["Text", { key: "t", time: "2026-02-29T14:07:00Z" }, /^Text: the "time" field must be a whole-second UTC stamp /],
      ["Box", { key: "b", tone: "sunset" }, /^Box: the "tone" field must be one of /],
      ["StatBar", { key: "s", value: 0, total: total - 1 }, /^StatBar: the "total" field must be a whole number of /],
      [
        "Bar",
        { key: "b", parts: new Array(parts - 1).fill({ key: "p", value: 1 }) },
        /^Bar: the "parts" field must hold /,
      ],
    ];
    for (const [name, fields, message] of refused) {
      assert.throws(() => build(name, fields), { name: "TypeError", message }, name);
    }
  });

  it("refuses a Text that holds both text and time, and a StatBar whose value is above its total", () => {
    assert.throws(() => build("Text", { key: "t", text: "x", time: "2026-12-20T14:07:00Z" }), {
      name: "TypeError",
      message: 'Text: the argument must hold exactly one of "text" and "time"',
    });
    assert.throws(() => build("StatBar", { key: "s", value: 3, total: 2 }), {
      name: "TypeError",
      message: 'StatBar: the "value" field must not be above "total"',
    });
  });

  it("refuses a key the schema's pattern refuses, and an object for a list the schema types as an array", () => {
    const pattern = new RegExp(String(schema.$defs?.elementKey?.pattern), "u");
    assert.equal(pattern.test("a b"), false);
    assert.throws(() => build("Box", { key: "a b" }), {
      name: "TypeError",
      message: 'Box: the "key" field must be a key (one character or more, none of them white space). Received "a b"',
    });
    assert.equal(schema.$defs?.Bar?.properties?.parts?.type, "array");
    assert.throws(() => build("Bar", { key: "b", parts: {} }), {
      name: "TypeError",
      message: 'Bar: the "parts" field must be of type array. Received an instance of Object',
    });
  });
});
