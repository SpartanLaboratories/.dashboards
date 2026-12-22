// Holds each schema of contract/schema/ to JSON Schema 2020-12, to the validator's strict compilation and to the
// contract's own rules for a schema: how a schema names itself, the core of 2020-12 it keeps to, each form stated
// whole, the requirements, bounds, named values and references the contract lists, what each pattern accepts and
// refuses, the form of the unions of board-elements/1, what board-elements/1 and board-index/1 hold alike, the one
// rule for a data document's key, and each default the contract lists.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { createAjv, defaultsIn, readSchema, REFUSING_KEYWORDS, SCHEMA_KEYWORDS } from "./support.js";

/** @typedef {import("./support.js").SchemaObject} SchemaObject */
/** @typedef {import("./support.js").SchemaName} SchemaName */
/** @typedef {import("./support.js").Json} Json */

//region What the cases share
/** @type {readonly SchemaName[]} */
const NAMES = ["board-elements", "board-index", "board-tokens"];
const DIALECT = "https://json-schema.org/draft/2020-12/schema";
const SITE = "https://spartanlaboratories.github.io/.dashboards/contract/schema/";

/**
 * What compiling a schema throws, as its message; an empty string when it compiles.
 * @param {() => unknown} compile
 * @returns {string}
 */
function compileFault(compile) {
  try {
    compile();
    return "";
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

/**
 * A definition of a schema, by the $ref that names it: its name, and the definition, undefined where $defs holds none
 * of that name. Undefined for a value that is no string beginning #/$defs/.
 * @param {SchemaObject} schema
 * @param {unknown} ref
 * @returns {{ readonly name: string; readonly def: SchemaObject | undefined } | undefined}
 */
function definitionOf(schema, ref) {
  if (typeof ref !== "string" || !ref.startsWith("#/$defs/")) {
    return undefined;
  }
  const name = ref.slice("#/$defs/".length);
  return { name, def: schema.$defs?.[name] };
}

/**
 * Every form of a schema with its place, a JSON Pointer into the schema, the root first. The members of properties
 * and $defs are forms; a default, an enum, a const, a discriminator and a required hold values and no form, so the
 * walk does not enter them.
 * @param {SchemaObject} schema
 * @returns {readonly { readonly at: string; readonly form: Readonly<Record<string, unknown>> }[]}
 */
function formsOf(schema) {
  /** @type {{ readonly at: string; readonly form: Readonly<Record<string, unknown>> }[]} */
  const found = [];
  /**
   * @param {unknown} node
   * @param {string} at
   */
  const walk = (node, at) => {
    if (Array.isArray(node)) {
      node.forEach((entry, index) => walk(entry, `${at}/${index}`));
      return;
    }
    if (typeof node !== "object" || node === null) {
      return;
    }
    found.push({ at, form: { ...node } });
    for (const [keyword, value] of Object.entries(node)) {
      if (keyword === "properties" || keyword === "$defs") {
        for (const [member, form] of Object.entries(value ?? {})) {
          walk(form, `${at}/${keyword}/${member}`);
        }
      } else if (!["default", "enum", "const", "discriminator", "required"].includes(keyword)) {
        walk(value, `${at}/${keyword}`);
      }
    }
  };
  walk(schema, "");
  return found;
}

/**
 * A place of a schema, as a fault's words.
 * @param {string} at
 * @returns {string}
 */
function placeWords(at) {
  return at === "" ? "the root" : at;
}

/**
 * The entries of a list as words: an empty list for anything that is no array.
 * @param {unknown} value
 * @returns {readonly string[]}
 */
function wordsOf(value) {
  return Array.isArray(value) ? value.map((entry) => (typeof entry === "string" ? entry : JSON.stringify(entry))) : [];
}

/** @typedef {{ readonly accepted: readonly string[]; readonly refused: readonly string[] }} Lists */
/**
 * What the contract lists of one schema: the fields each place requires, its bounds, the values each place names, the
 * places whose names the token sets hold, the definition each place refers to, and what each pattern accepts and
 * refuses. Each place is a JSON Pointer into the schema, "" the root.
 * @typedef {object} Held
 * @property {Readonly<Record<string, readonly string[]>>} required
 * @property {readonly string[]} bounds
 * @property {Readonly<Record<string, readonly string[]>>} named
 * @property {readonly string[]} namesElsewhere
 * @property {Readonly<Record<string, string>>} refs
 * @property {Readonly<Record<string, Lists>>} patterns
 */
//endregion

//region What the contract lists of each schema
// A revision as the index writes it, the SHA-256 of a data document's bytes.
const DIGEST = "66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c";

/**
 * The requirements, bounds, named values, references and patterns of each schema, as the contract lists them. A
 * change to a schema's requirements, bounds, named values, references or patterns changes these lists in the same
 * change.
 * @type {ReadonlyMap<SchemaName, Held>}
 */
const HELD = new Map([
  [
    "board-elements",
    {
      required: {
        "": ["schema", "kind", "title"],
        "/$defs/common": ["key"],
        "/$defs/point": ["x", "y"],
        "/$defs/extent": ["width", "height"],
        "/$defs/part": ["key", "value"],
        "/$defs/slot": ["key"],
        "/$defs/step": ["key"],
        "/$defs/pillSide": ["text"],
        "/$defs/inspectorEntry": ["subject"],
        "/$defs/Box": ["kind"],
        "/$defs/Text": ["kind"],
        "/$defs/Line": ["kind"],
        "/$defs/Group": ["kind"],
        "/$defs/Panel": ["kind"],
        "/$defs/Cell": ["kind"],
        "/$defs/Orbit": ["kind"],
        "/$defs/Legend": ["kind"],
        "/$defs/Ring": ["kind"],
        "/$defs/Pulse": ["kind"],
        "/$defs/RingPulse": ["kind"],
        "/$defs/FillPulse": ["kind"],
        "/$defs/FullPulse": ["kind"],
        "/$defs/placement-column": ["kind"],
        "/$defs/placement-wrap": ["kind"],
        "/$defs/Image": ["kind", "text"],
        "/$defs/Card": ["kind", "text"],
        "/$defs/TextBoard": ["kind", "text"],
        "/$defs/Row": ["kind", "text"],
        "/$defs/Tab": ["kind", "text"],
        "/$defs/Disclosure": ["kind", "text"],
        "/$defs/CodeBlock": ["kind", "text"],
        "/$defs/Label": ["kind", "text"],
        "/$defs/Pill": ["kind", "text"],
        "/$defs/Chip": ["kind", "text"],
        "/$defs/Badge": ["kind", "text"],
        "/$defs/Tag": ["kind", "text"],
        "/$defs/CodeLabel": ["kind", "text"],
        "/$defs/Switch": ["kind", "text"],
        "/$defs/Button": ["kind", "text"],
        "/$defs/Bar": ["kind", "parts"],
        "/$defs/ShareBar": ["kind", "parts"],
        "/$defs/Timeline": ["kind", "parts"],
        "/$defs/Tile": ["kind", "text", "figure"],
        "/$defs/DualStatePill": ["kind", "first", "second"],
        "/$defs/SlotBar": ["kind", "max"],
        "/$defs/StatBar": ["kind", "value", "total"],
        "/$defs/StepBar": ["kind", "steps"],
        "/$defs/Arrow": ["kind", "to"],
        "/$defs/Tracer": ["kind", "to", "text"],
        "/$defs/action-select": ["kind", "keys"],
        "/$defs/action-showTab": ["kind", "target"],
        "/$defs/action-toggle": ["kind", "target"],
        "/$defs/action-setSwitch": ["kind", "target", "on"],
        "/$defs/action-openBoard": ["kind", "board"],
        "/$defs/action-openLink": ["kind", "href"],
        "/$defs/action-openFile": ["kind", "path"],
        "/$defs/placement-grid": ["kind", "columns"],
        "/$defs/placement-canvas": ["kind", "width", "height"],
      },
      bounds: [
        "/$defs/documentKey maxLength 160",
        "/$defs/point/properties/x minimum 0",
        "/$defs/point/properties/y minimum 0",
        "/$defs/part/properties/value minimum 0",
        "/$defs/StatBar/properties/value minimum 0",
        "/$defs/extent/properties/width minimum 1",
        "/$defs/extent/properties/height minimum 1",
        "/$defs/SlotBar/properties/max minimum 1",
        "/$defs/StatBar/properties/total minimum 1",
        "/$defs/placement-grid/properties/columns minimum 1",
        "/$defs/placement-canvas/properties/width minimum 1",
        "/$defs/placement-canvas/properties/height minimum 1",
        "/$defs/Line/properties/points minItems 2",
        "/$defs/Bar/properties/parts minItems 1",
        "/$defs/ShareBar/properties/parts minItems 1",
        "/$defs/Timeline/properties/parts minItems 1",
        "/$defs/StepBar/properties/steps minItems 1",
        "/$defs/action-select/properties/keys minItems 1",
      ],
      named: {
        "/properties/kind": ["plan-board", "work-board", "org-work-board"],
        "/$defs/step/properties/status": ["done", "current", "todo"],
        "/$defs/Box/properties/corners": ["square", "rounded", "round"],
        "/$defs/Line/properties/heads": ["none", "start", "end", "both"],
      },
      namesElsewhere: ["/$defs/tone", "/$defs/textRole", "/$defs/state"],
      // Each place that takes its form from a definition, and the definition, save the branches of the unions and
      // each kind's reference to common, which the unions' case holds.
      refs: {
        "/properties/header": "children",
        "/properties/tabs/items": "Tab",
        "/properties/inspector/items": "inspectorEntry",
        "/properties/legends/items": "Legend",
        "/properties/footer": "children",
        "/$defs/part/properties/key": "elementKey",
        "/$defs/part/properties/tone": "tone",
        "/$defs/slot/properties/key": "elementKey",
        "/$defs/slot/properties/tone": "tone",
        "/$defs/step/properties/key": "elementKey",
        "/$defs/pillSide/properties/tone": "tone",
        "/$defs/inspectorEntry/properties/subject": "selectionKey",
        "/$defs/inspectorEntry/properties/children": "children",
        "/$defs/children/items": "element",
        "/$defs/common/properties/key": "elementKey",
        "/$defs/common/properties/tone": "tone",
        "/$defs/common/properties/state": "state",
        "/$defs/common/properties/subject": "selectionKey",
        "/$defs/common/properties/at": "point",
        "/$defs/common/properties/size": "extent",
        "/$defs/common/properties/marks/items": "mark",
        "/$defs/common/properties/action": "action",
        "/$defs/Text/properties/time": "stamp",
        "/$defs/Text/properties/role": "textRole",
        "/$defs/Line/properties/points/items": "point",
        "/$defs/Group/properties/place": "placement",
        "/$defs/Group/properties/children": "children",
        "/$defs/Panel/properties/children": "children",
        "/$defs/Card/properties/children": "children",
        "/$defs/Cell/properties/children": "children",
        "/$defs/Row/properties/children": "children",
        "/$defs/Orbit/properties/children": "children",
        "/$defs/Tab/properties/children": "children",
        "/$defs/Disclosure/properties/children": "children",
        "/$defs/Tile/properties/children": "children",
        "/$defs/DualStatePill/properties/first": "pillSide",
        "/$defs/DualStatePill/properties/second": "pillSide",
        "/$defs/Bar/properties/parts/items": "part",
        "/$defs/ShareBar/properties/parts/items": "part",
        "/$defs/SlotBar/properties/slots/items": "slot",
        "/$defs/StepBar/properties/steps/items": "step",
        "/$defs/Timeline/properties/parts/items": "part",
        "/$defs/Legend/properties/children": "children",
        "/$defs/Switch/properties/offChildren": "children",
        "/$defs/Switch/properties/onChildren": "children",
        "/$defs/Ring/properties/tone": "tone",
        "/$defs/Pulse/properties/tone": "tone",
        "/$defs/RingPulse/properties/tone": "tone",
        "/$defs/FillPulse/properties/tone": "tone",
        "/$defs/FullPulse/properties/tone": "tone",
        "/$defs/Arrow/properties/to": "elementKey",
        "/$defs/Arrow/properties/tone": "tone",
        "/$defs/Tracer/properties/to": "elementKey",
        "/$defs/Tracer/properties/tone": "tone",
        "/$defs/action-select/properties/keys/items": "selectionKey",
        "/$defs/action-showTab/properties/target": "elementKey",
        "/$defs/action-toggle/properties/target": "elementKey",
        "/$defs/action-setSwitch/properties/target": "elementKey",
        "/$defs/action-openBoard/properties/board": "documentKey",
      },
      patterns: {
        // U+0085 and U+200B are neither white space nor a line terminator of ECMA-262, so \S matches them; U+00A0,
        // U+3000 and U+FEFF are white space and U+2028 is a line terminator, and \s matches both.
        "/$defs/elementKey": {
          accepted: [
            "a",
            "tab-plan",
            "row:element-schema",
            "day:2026-12-20",
            "example-owner/example-repo#12",
            "überblick",
            "a\u0085b",
            "a\u200bb",
          ],
          refused: ["", "a b", " a", "a ", "a\tb", "a\nb", "a\u00a0b", "a\u3000b", "a\ufeffb", "a\u2028b"],
        },
        "/$defs/selectionKey": {
          accepted: ["row:gating", "day:2026-12-20", "example-owner/example-repo#12", " a ", "a b"],
          refused: ["", " ", "\t\n", "\u00a0", "\u3000\ufeff"],
        },
        // A stamp names an instant: a day its month has, 29 February only in a leap year (0000, 2000, 2400 and 2096
        // are, 1900, 2100 and 9900 are not), an hour to 23 and a minute and a second to 59; and nothing after the Z.
        "/$defs/stamp": {
          accepted: [
            "2026-12-20T14:07:00Z",
            "1970-01-01T00:00:00Z",
            "0000-01-01T00:00:00Z",
            "0000-02-29T00:00:00Z",
            "2000-02-29T00:00:00Z",
            "2400-02-29T00:00:00Z",
            "2024-02-29T23:59:59Z",
            "2096-02-29T00:00:00Z",
            "2026-02-28T00:00:00Z",
            "2026-04-30T00:00:00Z",
            "2026-12-31T23:59:59Z",
            "9996-02-29T00:00:00Z",
            "9999-12-31T23:59:59Z",
          ],
          refused: [
            "2026-12-20T14:07:00.000Z",
            "2026-12-20T14:07:00",
            "2026-12-20T14:07:00+00:00",
            "2026-12-20 14:07:00Z",
            "2026-12-20T14:07Z",
            "2026-12-20t14:07:00z",
            "26-12-20T14:07:00Z",
            " 2026-12-20T14:07:00Z",
            "2026-02-30T14:07:00Z",
            "2026-02-29T00:00:00Z",
            "2002-02-29T00:00:00Z",
            "2010-02-29T00:00:00Z",
            "1900-02-29T00:00:00Z",
            "2100-02-29T00:00:00Z",
            "9900-02-29T00:00:00Z",
            "2026-04-31T00:00:00Z",
            "2026-12-32T00:00:00Z",
            "2026-12-00T00:00:00Z",
            "2026-00-10T00:00:00Z",
            "2026-13-10T00:00:00Z",
            "2026-12-20T24:00:00Z",
            "2026-12-20T23:60:00Z",
            "2026-12-31T23:59:60Z",
            "2026-12-20T14:07:00Zjunk",
            "2026-12-20T14:07:00Z\n",
          ],
        },
        "/$defs/action-openLink/properties/href": {
          accepted: [
            "https://example.com/",
            "http://example.com/a?b=c#d",
            "https://github.com/SpartanLaboratories/.dashboards/pull/37",
          ],
          refused: [
            "javascript:void(0)",
            "https://",
            "https:// x",
            "https://exa mple.com/",
            "ftp://example.com/",
            "HTTPS://example.com/",
            "mailto:someone@example.com",
            "//example.com/",
            "file:///home/example/plan.json",
          ],
        },
        "/$defs/action-openFile/properties/path": {
          accepted: [
            "README.md",
            "docs/plans/board.json",
            ".github/workflows/ci.yml",
            "a/..b/c.md",
            "docs/plans/1-contract-and-dashboards-js/5-contract/plan.md",
          ],
          refused: [
            "",
            ".",
            "..",
            "./a",
            "../notes.md",
            "a/../b",
            "a/./b",
            "a/..",
            "docs/../../notes.md",
            "/etc/passwd",
            "a//b",
            "a/",
            "a\\b",
            "\\a",
          ],
        },
      },
    },
  ],
  [
    "board-index",
    {
      required: {
        "": ["schema", "repositories"],
        "/$defs/repository": ["owner", "name", "boards"],
        "/$defs/board": ["kind", "title", "documents", "html"],
        "/$defs/document": ["key", "revision", "file"],
      },
      bounds: [
        "/$defs/owner maxLength 39",
        "/$defs/name maxLength 100",
        "/$defs/documentKey maxLength 160",
        "/$defs/repository/properties/boards minItems 1",
        "/$defs/board/properties/documents minItems 1",
      ],
      named: {
        "/$defs/board/properties/kind": ["plan-board", "work-board", "org-work-board"],
      },
      namesElsewhere: [],
      refs: {
        "/properties/repositories/items": "repository",
        "/$defs/repository/properties/owner": "owner",
        "/$defs/repository/properties/name": "name",
        "/$defs/repository/properties/boards/items": "board",
        "/$defs/board/properties/documents/items": "document",
        "/$defs/board/properties/html": "fileUrl",
        "/$defs/document/properties/key": "documentKey",
        "/$defs/document/properties/revision": "revision",
        "/$defs/document/properties/file": "fileUrl",
      },
      patterns: {
        // The longest owner has 39 characters and the longest name 100.
        "/$defs/owner": {
          accepted: ["a", "0", "example-owner", "SpartanLaboratories", "a1-b2-c3", `a${"b".repeat(38)}`],
          refused: ["", "-a", "a-", "a--b", "a_b", "a.b", "a b", "ä", `a${"b".repeat(39)}`],
        },
        "/$defs/name": {
          accepted: [".dashboards", ".github", "SpartanUI", "example_repo-2.0", "-x", "a", "n".repeat(100)],
          refused: ["", "a b", "a/b", "a:b", "ä", "n".repeat(101)],
        },
        // Refused: the digest without its first digit, with a 0 after its last, in capitals, and with its first
        // digit written g.
        "/$defs/revision": {
          accepted: [DIGEST, "0".repeat(64)],
          refused: [DIGEST.slice(1), `${DIGEST}0`, DIGEST.toUpperCase(), `g${DIGEST.slice(1)}`, ""],
        },
        "/$defs/fileUrl": {
          accepted: [
            "file:///home/example/example-repo/docs/plans/board.json",
            "file:///C:/Users/example/plan.json",
            "file://server/share/plan.json",
          ],
          refused: [
            "docs/plans/board.json",
            "file:/home/example/plan.json",
            "FILE:///home/example/plan.json",
            "https://example.com/plan.json",
            "",
            " file:///x",
          ],
        },
      },
    },
  ],
  [
    "board-tokens",
    {
      required: {
        "": ["schema", "tones", "textRoles", "states"],
        "/$defs/tone": ["name", "title", "light", "dark"],
        "/$defs/textRole": ["name", "title"],
        "/$defs/state": ["name", "title"],
      },
      bounds: [],
      named: {},
      namesElsewhere: ["/$defs/toneName", "/$defs/textRoleName", "/$defs/stateName"],
      refs: {
        "/properties/tones/items": "tone",
        "/properties/textRoles/items": "textRole",
        "/properties/states/items": "state",
        "/$defs/tone/properties/name": "toneName",
        "/$defs/tone/properties/title": "title",
        "/$defs/tone/properties/light": "colour",
        "/$defs/tone/properties/dark": "colour",
        "/$defs/textRole/properties/name": "textRoleName",
        "/$defs/textRole/properties/title": "title",
        "/$defs/state/properties/name": "stateName",
        "/$defs/state/properties/title": "title",
      },
      patterns: {
        "/$defs/colour": {
          accepted: ["#2a78d6", "#000000", "#ffffff"],
          refused: ["#2A78D6", "#fff", "#2a78d6ff", "2a78d6", "#2a78dg", ""],
        },
        "/$defs/title": {
          accepted: ["blue", "a", " a "],
          refused: ["", " ", "\t"],
        },
      },
    },
  ],
]);
//endregion

//region The cases of each schema
for (const name of NAMES) {
  describe(`contract/schema/${name}/1.schema.json`, () => {
    const schema = readSchema(name);

    it(`${name}/1 is valid JSON Schema 2020-12 and compiles strictly`, () => {
      const ajv = createAjv();
      assert.equal(
        ajv.validateSchema(schema),
        true,
        `${name}/1 is valid against the 2020-12 meta-schema, and the validator finds: ` +
          ajv.errorsText(ajv.errors ?? []),
      );
      const fault = compileFault(() => ajv.compile(schema));
      assert.equal(fault, "", `${name}/1 compiles under the validator's strict mode, and the compiler says: ${fault}`);
    });

    it(`${name}/1 names itself`, () => {
      assert.equal(schema.$schema, DIALECT, `${name}/1 names its dialect, JSON Schema 2020-12, as its $schema`);
      assert.equal(
        schema.$id,
        `${SITE}${name}/1.schema.json`,
        `${name}/1's $id is the project site's address followed by the file's path in the repository`,
      );
      assert.equal(
        schema.properties?.schema?.const,
        `${name}/1`,
        `a ${name}/1 document names its schema: properties.schema is the const ${name}/1`,
      );
      assert.ok(
        Array.isArray(schema.required) && schema.required.includes("schema"),
        `a ${name}/1 document names its schema: required holds schema`,
      );
    });

    it(`${name}/1 keeps to the contract's core of 2020-12 and refers to nothing outside itself`, () => {
      /** @type {string[]} */
      const faults = [];
      /**
       * Walks one schema object. The names under properties and $defs are a document's and the schema's own, not
       * keywords, so they are not read as keywords; a default, an enum, a const and a discriminator hold values and no
       * schema.
       * @param {unknown} node
       * @param {string} at
       */
      const walk = (node, at) => {
        if (Array.isArray(node)) {
          node.forEach((entry, index) => walk(entry, `${at}/${index}`));
          return;
        }
        if (typeof node !== "object" || node === null) {
          return;
        }
        if ("oneOf" in node && !("discriminator" in node)) {
          faults.push(`a oneOf beside no discriminator, at ${placeWords(at)}`);
        }
        for (const [keyword, value] of Object.entries(node)) {
          const place = `${at}/${keyword}`;
          if (!SCHEMA_KEYWORDS.includes(keyword) && !REFUSING_KEYWORDS.includes(keyword)) {
            faults.push(`${keyword}, a keyword outside the core, at ${placeWords(at)}`);
          }
          if ((keyword === "$id" || keyword === "$schema") && at !== "") {
            faults.push(`${keyword} below the root, at ${at}`);
          }
          if (keyword === "$ref" && !(typeof value === "string" && value.startsWith("#/$defs/"))) {
            faults.push(`a $ref to ${JSON.stringify(value)}, which is no definition of this schema, at ${at}`);
          }
          if (keyword === "properties" || keyword === "$defs") {
            if (typeof value === "object" && value !== null) {
              for (const [member, form] of Object.entries(value)) {
                walk(form, `${place}/${member}`);
              }
            }
          } else if (!["default", "enum", "const", "discriminator"].includes(keyword)) {
            walk(value, place);
          }
        }
      };
      walk(schema, "");
      assert.deepEqual(
        faults,
        [],
        `${name}/1 uses the core of 2020-12 alone, $schema and $id at its root alone, a oneOf only beside a ` +
          `discriminator and no $ref but to its own $defs, and it has: ${faults.join("; ")}`,
      );
    });

    it(`${name}/1 states each form whole: each object closed, each field's form stated, each number whole`, () => {
      /** @type {string[]} */
      const faults = [];
      for (const { at, form } of formsOf(schema)) {
        const properties = form["properties"];
        if (typeof properties === "object" && properties !== null) {
          // Each kind of element closes over common, so common itself stays open.
          const open = form["additionalProperties"] !== false && form["unevaluatedProperties"] !== false;
          if (open && !(name === "board-elements" && at === "/$defs/common")) {
            faults.push(`${placeWords(at)} holds properties and does not close itself`);
          }
          for (const [member, field] of Object.entries(properties)) {
            const stated =
              typeof field === "object" &&
              field !== null &&
              ["type", "$ref", "const", "enum"].some((keyword) => keyword in field);
            if (!stated) {
              faults.push(`${at}/properties/${member} states no type, $ref, const or enum`);
            }
          }
        }
        if (form["type"] !== undefined && typeof form["type"] !== "string") {
          faults.push(`${placeWords(at)} states its type as ${JSON.stringify(form["type"])}, not as one type`);
        }
        if (form["type"] === "number") {
          faults.push(`${placeWords(at)} is of the type number, which takes a number that is not whole`);
        }
        if (form["type"] === "array" && form["items"] === undefined) {
          faults.push(`${placeWords(at)} is of the type array and states no items`);
        }
      }
      assert.deepEqual(
        faults,
        [],
        `${name}/1 closes each form that holds properties with additionalProperties: false or ` +
          "unevaluatedProperties: false, states the form of each field by type, $ref, const or enum, states each " +
          "type as one type, holds each number whole and states the items of each array, and it has: " +
          faults.join("; "),
      );
    });

    it(`${name}/1 states exactly the requirements and the references the contract lists`, () => {
      const held = HELD.get(name);
      assert.ok(held !== undefined, `the test lists nothing for ${name}/1`);
      /** @type {Map<string, readonly string[]>} */
      const required = new Map();
      /** @type {string[]} */
      const bounds = [];
      /** @type {Map<string, readonly string[]>} */
      const named = new Map();
      /** @type {Map<string, readonly string[]>} */
      const refs = new Map();
      for (const { at, form } of formsOf(schema)) {
        // A union's branches and each kind's reference to common are the unions' case's.
        const ref = form["$ref"];
        if (typeof ref === "string" && ref !== "#/$defs/common" && !/\/oneOf\/\d+$/.test(at)) {
          refs.set(at, [ref.startsWith("#/$defs/") ? ref.slice("#/$defs/".length) : ref]);
        }
        if (form["required"] !== undefined) {
          required.set(at, wordsOf(form["required"]));
        }
        for (const keyword of ["minimum", "minItems", "maxLength"]) {
          if (form[keyword] !== undefined) {
            bounds.push(`${at} ${keyword} ${JSON.stringify(form[keyword])}`);
          }
        }
        if (form["enum"] !== undefined && !held.namesElsewhere.includes(at)) {
          named.set(at, wordsOf(form["enum"]));
        }
      }
      /** @type {string[]} */
      const faults = [];
      /**
       * Holds what the schema states at each place to the list, a place on either side that the other lacks included.
       * @param {string} what  what a place does, as a fault's words: "requires", "names" or "refers to"
       * @param {ReadonlyMap<string, readonly string[]>} stated  what the schema states, by place
       * @param {Readonly<Record<string, readonly string[]>>} listed  what the list gives, by place
       * @param {boolean} ordered  whether the order of the names counts
       */
      const compare = (what, stated, listed, ordered) => {
        for (const place of new Set([...stated.keys(), ...Object.keys(listed)])) {
          const here = stated.get(place);
          const there = listed[place];
          // A required list is compared as a set, a list of named values in its order.
          const [first, second] = ordered ? [here, there] : [here?.toSorted(), there?.toSorted()];
          const same = first !== undefined && second !== undefined && first.join("\n") === second.join("\n");
          if (!same) {
            faults.push(
              `${placeWords(place)} ${what} ${here === undefined ? "nothing" : here.join(", ")}, and the list ` +
                `gives it ${there === undefined ? "nothing" : there.join(", ")}`,
            );
          }
        }
      };
      compare("requires", required, held.required, false);
      for (const bound of bounds) {
        if (!held.bounds.includes(bound)) {
          faults.push(`the schema states the bound ${bound}, which the list lacks`);
        }
      }
      for (const bound of held.bounds) {
        if (!bounds.includes(bound)) {
          faults.push(`the list gives the bound ${bound}, which the schema does not state`);
        }
      }
      compare("names", named, held.named, true);
      compare(
        "refers to",
        refs,
        Object.fromEntries(Object.entries(held.refs).map(([place, def]) => [place, [def]])),
        true,
      );
      assert.deepEqual(
        faults,
        [],
        `${name}/1 requires at each place the fields the contract lists there, states the bounds it lists, names ` +
          "the values it lists, in their order, and refers at each place to the definition it lists, and no others, " +
          `and it has: ${faults.join("; ")}`,
      );
    });

    it(`each pattern of ${name}/1 accepts and refuses as the contract says`, () => {
      const held = HELD.get(name);
      assert.ok(held !== undefined, `the test lists nothing for ${name}/1`);
      /** @type {string[]} */
      const faults = [];
      // The pattern of a data document's key is held by its own cases, against its own lists.
      const places = formsOf(schema)
        .filter(({ at, form }) => form["pattern"] !== undefined && at !== "/$defs/documentKey")
        .map(({ at }) => at);
      for (const place of places) {
        if (held.patterns[place] === undefined) {
          faults.push(`${place} holds a pattern for which the list gives no values`);
        }
      }
      // Compiling the schema also adds it to the instance, so that a $ref can name a place in it.
      const ajv = createAjv();
      const fault = compileFault(() => ajv.compile(schema));
      assert.equal(fault, "", `${name}/1 compiles under the validator's strict mode, and the compiler says: ${fault}`);
      for (const [place, lists] of Object.entries(held.patterns)) {
        if (!places.includes(place)) {
          faults.push(`the list gives values for ${place}, which holds no pattern`);
          continue;
        }
        const validate = ajv.compile({ $ref: `${schema.$id}#${place}` });
        for (const value of lists.accepted) {
          if (validate(value) !== true) {
            faults.push(`${place} refuses ${JSON.stringify(value)}, which it should accept`);
          }
        }
        for (const value of lists.refused) {
          if (validate(value) !== false) {
            faults.push(`${place} accepts ${JSON.stringify(value)}, which it should refuse`);
          }
        }
      }
      assert.deepEqual(
        faults,
        [],
        `each pattern of ${name}/1 accepts the values the contract lists as accepted and refuses those it lists as ` +
          `refused, and no other place holds a pattern, and it has: ${faults.join("; ")}`,
      );
    });
  });
}
//endregion

//region The unions of board-elements/1, what it holds alike with board-index/1, and the key of a data document
describe("contract/schema/board-elements/1.schema.json, its unions and what it holds alike with board-index/1", () => {
  const elements = readSchema("board-elements");
  const index = readSchema("board-index");

  it("board-elements/1's unions are open beside the discriminator, and each kind closes itself", () => {
    /** @type {string[]} */
    const faults = [];
    for (const union of ["element", "mark", "action", "placement"]) {
      const form = elements.$defs?.[union];
      const at = `$defs/${union}`;
      if (form?.discriminator?.propertyName !== "kind" || Object.keys(form?.discriminator ?? {}).length !== 1) {
        faults.push(`${at} has no discriminator on kind alone`);
      }
      if (form?.type !== "object") {
        faults.push(`${at} does not state the type object`);
      }
      // An unevaluatedProperties in the schema object that holds the discriminator refuses every valid member.
      if (form !== undefined && Object.hasOwn(form, "unevaluatedProperties")) {
        faults.push(`${at} holds unevaluatedProperties beside its discriminator`);
      }
      /** @type {readonly unknown[]} */
      const branches = Array.isArray(form?.oneOf) ? form.oneOf : [];
      if (branches.length === 0) {
        faults.push(`${at} has no oneOf`);
      }
      branches.forEach((branch, position) => {
        const where = `${at}/oneOf/${position}`;
        if (typeof branch !== "object" || branch === null || Object.keys(branch).join() !== "$ref") {
          faults.push(`${where} is not a $ref alone`);
          return;
        }
        const found = definitionOf(elements, "$ref" in branch ? branch.$ref : undefined);
        if (found === undefined || found.def === undefined) {
          faults.push(`${where} refers to no definition`);
          return;
        }
        const { name, def } = found;
        if (def.type !== "object") {
          faults.push(`$defs/${name} does not state the type object`);
        }
        if (typeof def.properties?.kind?.const !== "string") {
          faults.push(`$defs/${name} does not hold its kind as a const in its own properties`);
        }
        if (!(Array.isArray(def.required) && def.required.includes("kind"))) {
          faults.push(`$defs/${name} does not require kind itself`);
        }
        if (union === "element") {
          if (def.$ref !== "#/$defs/common") {
            faults.push(`$defs/${name} does not refer to common`);
          }
          if (def.unevaluatedProperties !== false) {
            faults.push(`$defs/${name} does not close itself with unevaluatedProperties: false`);
          }
        } else if (def.additionalProperties !== false) {
          faults.push(`$defs/${name} does not close itself with additionalProperties: false`);
        }
      });
    }
    assert.deepEqual(
      faults,
      [],
      "each union of board-elements/1 tells its kinds apart by a discriminator on kind, over $refs alone, and each " +
        `kind's own definition names its kind and closes itself, and the schema has: ${faults.join("; ")}`,
    );
  });

  it("board-elements/1 and board-index/1 hold one key of a board and one list of board kinds", () => {
    assert.deepEqual(
      elements.$defs?.documentKey,
      index.$defs?.documentKey,
      "the two schemas hold one rule for a data document's key: $defs/documentKey is the same in both",
    );
    assert.deepEqual(
      elements.properties?.kind?.enum,
      index.$defs?.board?.properties?.kind?.enum,
      "the two schemas name the same board kinds",
    );
  });
});

describe("contract/schema/board-index/1.schema.json, its key of a data document", () => {
  const index = readSchema("board-index");

  it("board-index/1's key accepts the keys of the layout and refuses the others", () => {
    const prefix = "example-owner/repo/";
    const suffix = "/plan.json";
    // A key of exactly 160 characters, the longest the rule takes, and one of 161 that meets the pattern.
    const longest = `${prefix}${"a".repeat(160 - prefix.length - suffix.length)}${suffix}`;
    const tooLong = `${prefix}${"a".repeat(161 - prefix.length - suffix.length)}${suffix}`;
    assert.equal(longest.length, 160);
    assert.equal(tooLong.length, 161);
    // Accepted: this repository's own keys and those of two other repositories of the organization, with the !
    // before a name that begins with a dot; a ! before a name Windows reserves, alone or before a dot, and before a
    // name that begins with _ or -; names that only begin like a reserved one (com10, auxiliary, aux_notes, con1);
    // the shortest key; a dot inside a segment.
    const accepted = [
      "spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json",
      "spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json",
      "spartanlaboratories/!.github/docs/plans/board.json",
      "spartanlaboratories/spartanui/docs/plans/board.json",
      "example-owner/!aux/plan.json",
      "example-owner/!aux.boards/plan.json",
      "example-owner/!_private/plan.json",
      "example-owner/!-dash/plan.json",
      "example-owner/com10/plan.json",
      "example-owner/auxiliary/docs/aux_notes/plan.json",
      "a/b/c.json",
      "example-owner/repo/docs/plans/board.json",
      "example-owner/repo/con1/plan.json",
      "example-owner/repo/v1.2/plan.json",
      longest,
    ];
    // Refused: a dot-led repository with no !; upper case in any segment; a reserved name with no !, alone, before
    // a dot or as a file's name; a segment that ends with a dot or begins with ., _ or -; a / at either end and an
    // empty segment; a file that is no .json; fewer than three segments; a ! where no name needs it, twice, before a
    // name that is only a dot, or inside a segment; white space, a percent-encoding, a .. segment and a letter
    // outside ASCII; and a key that is too long.
    const refused = [
      "spartanlaboratories/.dashboards/docs/plans/board.json",
      "SpartanLaboratories/repo/plan.json",
      "example-owner/repo/Plan.json",
      "example-owner/aux/plan.json",
      "example-owner/aux.boards/plan.json",
      "example-owner/repo/aux.json",
      "example-owner/repo/nul/plan.json",
      "example-owner/repo/docs./plan.json",
      "example-owner/repo/.live/plan.json",
      "example-owner/repo/_drafts/plan.json",
      "example-owner/repo/-x/plan.json",
      "example-owner/repo/plan.json/",
      "/example-owner/repo/plan.json",
      "example-owner//repo/plan.json",
      "example-owner/repo/plan.yaml",
      "example-owner/plan.json",
      "example-owner/!github/plan.json",
      "example-owner/!!.x/plan.json",
      "example-owner/!./plan.json",
      "example-owner/repo/docs/pl an.json",
      "example-owner/repo/docs/%2e/plan.json",
      "example-owner/repo/a/../plan.json",
      "example-owner/repo/con.json",
      "example-owner/repo/lpt9.txt.json",
      "example-owner/repo/docs/com1/plan.json",
      "exa!mple/repo/plan.json",
      "example-owner/re!po/plan.json",
      "example-owner/repo/docs/plän.json",
      "example-owner/repo./plan.json",
      "example-owner/!.repo./plan.json",
      tooLong,
    ];
    const validate = createAjv().compile(index.$defs?.documentKey);
    for (const key of accepted) {
      assert.equal(validate(key), true, `the rule for a data document's key accepts ${key}`);
    }
    for (const key of refused) {
      assert.equal(validate(key), false, `the rule for a data document's key refuses ${key}`);
    }
  });
});
//endregion

//region The defaults each schema states
/**
 * The defaults each schema states: each place, a JSON Pointer into the schema, with its value. board-tokens/1 states
 * none, so a default it gains fails its case.
 * @type {ReadonlyMap<SchemaName, readonly (readonly [string, Json])[]>}
 */
const DEFAULTS = new Map([
  [
    "board-elements",
    [
      ["/$defs/step/properties/status", "todo"],
      ["/$defs/common/properties/tone", "neutral"],
      ["/$defs/common/properties/state", "live"],
      ["/$defs/Box/properties/corners", "square"],
      ["/$defs/Text/properties/role", "body"],
      ["/$defs/Line/properties/heads", "none"],
      ["/$defs/Line/properties/curved", false],
      ["/$defs/Group/properties/place", { kind: "column" }],
      ["/$defs/Group/properties/background", false],
      ["/$defs/Group/properties/scroll", false],
      ["/$defs/Disclosure/properties/open", false],
      ["/$defs/Switch/properties/on", false],
    ],
  ],
  ["board-index", [["/$defs/board/properties/live", false]]],
  ["board-tokens", []],
]);

for (const [name, listed] of DEFAULTS) {
  describe(`contract/schema/${name}/1.schema.json, its defaults`, () => {
    const schema = readSchema(name);

    it(`${name}/1 states each default the contract lists, as a value its field accepts`, () => {
      const stated = defaultsIn(schema);
      /** @type {string[]} */
      const faults = [];
      for (const place of new Set([...stated.map((entry) => entry.at), ...listed.map(([at]) => at)])) {
        const here = stated.find((entry) => entry.at === place);
        const there = listed.find(([at]) => at === place);
        if (here === undefined || there === undefined || !isDeepStrictEqual(here.value, there[1])) {
          faults.push(
            `${place} states ${here === undefined ? "no default" : JSON.stringify(here.value)}, and the list gives ` +
              `it ${there === undefined ? "none" : JSON.stringify(there[1])}`,
          );
        }
      }
      assert.deepEqual(
        faults,
        [],
        `${name}/1 states at exactly the places the contract lists the defaults it lists, and it has: ` +
          faults.join("; "),
      );
      // The validator checks no default against its field when it compiles, so each is checked here, against a $ref
      // to its place in the schema. Compiling the schema also adds it to the instance, so that a $ref can name it.
      const ajv = createAjv();
      const fault = compileFault(() => ajv.compile(schema));
      assert.equal(fault, "", `${name}/1 compiles under the validator's strict mode, and the compiler says: ${fault}`);
      for (const { at, value } of stated) {
        const validate = ajv.compile({ $ref: `${schema.$id}#${at}` });
        assert.equal(
          validate(value),
          true,
          `${name}/1 states the default ${JSON.stringify(value)} at ${at}, which its field does not accept: ` +
            ajv.errorsText(validate.errors ?? []),
        );
      }
    });
  });
}
//endregion
