// The forms of board-elements/1, as the package's own copy: for each kind of element, mark, action and placement, for
// the top level and for the seven forms that carry no kind, its fields in the schema's order, each with its type, its
// requirement and its default. An element's form is the fields every element takes, then its kind's own. The kind of a
// form that carries one, and the top level's schema, are no field here: the writer writes each itself, first. Every
// value is frozen and shared; the gating tests hold each form equal to the schema's definition.
import { BOARD_KIND_IDS } from "../kinds/ids.js";
import {
  ACTION_KINDS,
  CORNERS,
  ELEMENT_KINDS,
  HEADS,
  MARK_KINDS,
  PLACEMENT_KINDS,
  STATES,
  STEP_STATUSES,
  TEXT_ROLES,
  TONES,
} from "./names.js";
import { DOCUMENT_KEY_MAX_LENGTH } from "./patterns.js";

//region Types
/**
 * The name of one of the four unions of kinds.
 * @typedef {"element" | "mark" | "action" | "placement"} UnionName
 */
/**
 * The name of one of the schema's patterns, as patterns.js names it.
 * @typedef {"elementKey" | "selectionKey" | "documentKey" | "stamp" | "href" | "path"} PatternName
 */
/**
 * The type of a field, or of an entry of a list.
 * @typedef {{ readonly type: "string" }
 *   | { readonly type: "boolean" }
 *   | { readonly type: "integer"; readonly min: number }
 *   | { readonly type: "named"; readonly values: readonly string[] }
 *   | { readonly type: "pattern"; readonly pattern: PatternName; readonly maxLength?: number }
 *   | { readonly type: "object"; readonly form: string }
 *   | { readonly type: "union"; readonly of: UnionName; readonly only?: string }
 *   | { readonly type: "list"; readonly of: FieldType; readonly minItems?: number }} FieldType
 */
/**
 * A field of a form: its name, its type, whether it is required, the default it takes when it is left out, and, for
 * the tone of a mark, a part, a slot and a side of a DualStatePill, that its default is the tone of the element that
 * holds it.
 * @typedef {FieldType & {
 *   readonly name: string;
 *   readonly required?: true;
 *   readonly default?: import("./types.js").Json;
 *   readonly holderTone?: true;
 * }} Field
 */
/**
 * A form: its name, which is its kind's for a form that carries one, "boardElements" for the top level and the name of
 * its definition in the schema for a form that carries no kind; its group; and its fields.
 * @typedef {{
 *   readonly name: string;
 *   readonly group: UnionName | "document" | "part";
 *   readonly fields: readonly Field[];
 * }} Form
 */
//endregion

//region Fields
/**
 * @param {string} name
 * @param {FieldType} type
 * @param {{
 *   readonly required?: true;
 *   readonly default?: import("./types.js").Json;
 *   readonly holderTone?: true;
 * }} [more]
 * @returns {Field}
 */
function field(name, type, more = {}) {
  return Object.freeze({ name, ...type, ...more });
}

/** @type {FieldType} */
const STRING = Object.freeze({ type: "string" });
/** @type {FieldType} */
const BOOLEAN = Object.freeze({ type: "boolean" });
/** @type {FieldType} */
const TONE = Object.freeze({ type: "named", values: TONES });
/** @type {FieldType} */
const ELEMENT_KEY = Object.freeze({ type: "pattern", pattern: "elementKey" });
/** @type {FieldType} */
const ELEMENTS = Object.freeze({ type: "list", of: Object.freeze({ type: "union", of: "element" }) });
/** @type {FieldType} */
const PARTS = Object.freeze({ type: "list", of: Object.freeze({ type: "object", form: "part" }), minItems: 1 });
const REQUIRED = Object.freeze({ required: /** @type {const} */ (true) });

/**
 * @param {number} min
 * @returns {FieldType}
 */
function integer(min) {
  return Object.freeze({ type: "integer", min });
}

/**
 * @param {readonly string[]} values
 * @returns {FieldType}
 */
function named(values) {
  return Object.freeze({ type: "named", values });
}

/**
 * @param {string} form
 * @returns {FieldType}
 */
function object(form) {
  return Object.freeze({ type: "object", form });
}

// The fields every element takes, in the order of $defs/common.
const COMMON = [
  field("key", ELEMENT_KEY, REQUIRED),
  field("tone", TONE, { default: "neutral" }),
  field("state", named(STATES), { default: "live" }),
  field("subject", { type: "pattern", pattern: "selectionKey" }),
  field("at", object("point")),
  field("size", object("extent")),
  field("marks", { type: "list", of: Object.freeze({ type: "union", of: "mark" }) }),
  field("action", { type: "union", of: "action" }),
];
const TEXT = field("text", STRING);
const TEXT_REQUIRED = field("text", STRING, REQUIRED);
const CHILDREN = field("children", ELEMENTS);
const MARK_TONE = field("tone", TONE, { holderTone: true });
//endregion

//region The forms
// Each kind of element's own fields, in the order of its definition.
/** @type {readonly (readonly [string, readonly Field[]])[]} */
const ELEMENT_FIELDS = [
  ["Box", [field("corners", named(CORNERS), { default: "square" })]],
  [
    "Text",
    [
      TEXT,
      field("time", { type: "pattern", pattern: "stamp" }),
      field("role", named(TEXT_ROLES), { default: "body" }),
    ],
  ],
  ["Image", [TEXT_REQUIRED]],
  [
    "Line",
    [
      field("points", { type: "list", of: object("point"), minItems: 2 }),
      field("heads", named(HEADS), { default: "none" }),
      field("curved", BOOLEAN, { default: false }),
    ],
  ],
  [
    "Group",
    [
      field("place", { type: "union", of: "placement" }, { default: Object.freeze({ kind: "column" }) }),
      CHILDREN,
      field("background", BOOLEAN, { default: false }),
      field("scroll", BOOLEAN, { default: false }),
    ],
  ],
  ["Panel", [TEXT, CHILDREN]],
  ["Card", [TEXT_REQUIRED, CHILDREN]],
  ["TextBoard", [TEXT_REQUIRED]],
  ["Cell", [TEXT, CHILDREN]],
  ["Row", [TEXT_REQUIRED, CHILDREN]],
  ["Orbit", [TEXT, CHILDREN]],
  ["Tab", [TEXT_REQUIRED, CHILDREN]],
  ["Disclosure", [TEXT_REQUIRED, field("open", BOOLEAN, { default: false }), CHILDREN]],
  ["Tile", [TEXT_REQUIRED, field("figure", STRING, REQUIRED), CHILDREN]],
  ["CodeBlock", [TEXT_REQUIRED]],
  ["Label", [TEXT_REQUIRED]],
  ["Pill", [TEXT_REQUIRED, field("glyph", STRING)]],
  ["Chip", [TEXT_REQUIRED]],
  ["Badge", [TEXT_REQUIRED]],
  ["Tag", [TEXT_REQUIRED]],
  ["CodeLabel", [TEXT_REQUIRED]],
  ["DualStatePill", [field("first", object("pillSide"), REQUIRED), field("second", object("pillSide"), REQUIRED)]],
  ["Bar", [field("parts", PARTS, REQUIRED)]],
  ["ShareBar", [field("parts", PARTS, REQUIRED)]],
  ["SlotBar", [field("max", integer(1), REQUIRED), field("slots", { type: "list", of: object("slot") })]],
  ["StatBar", [field("value", integer(0), REQUIRED), field("total", integer(1), REQUIRED)]],
  ["StepBar", [field("steps", { type: "list", of: object("step"), minItems: 1 }, REQUIRED)]],
  ["Timeline", [field("parts", PARTS, REQUIRED)]],
  ["Legend", [TEXT, CHILDREN]],
  [
    "Switch",
    [
      TEXT_REQUIRED,
      field("on", BOOLEAN, { default: false }),
      field("offChildren", ELEMENTS),
      field("onChildren", ELEMENTS),
    ],
  ],
  ["Button", [TEXT_REQUIRED]],
];

/** @type {readonly (readonly [string, readonly Field[]])[]} */
const MARK_FIELDS = [
  ["Ring", [MARK_TONE]],
  ["Pulse", [MARK_TONE]],
  ["RingPulse", [MARK_TONE]],
  ["FillPulse", [MARK_TONE]],
  ["FullPulse", [MARK_TONE]],
  ["Arrow", [field("to", ELEMENT_KEY, REQUIRED), MARK_TONE]],
  ["Tracer", [field("to", ELEMENT_KEY, REQUIRED), TEXT_REQUIRED, MARK_TONE]],
];

const TARGET = field("target", ELEMENT_KEY, REQUIRED);
/** @type {readonly (readonly [string, readonly Field[]])[]} */
const ACTION_FIELDS = [
  [
    "select",
    [field("keys", { type: "list", of: { type: "pattern", pattern: "selectionKey" }, minItems: 1 }, REQUIRED)],
  ],
  ["showTab", [TARGET]],
  ["toggle", [TARGET]],
  ["setSwitch", [TARGET, field("on", BOOLEAN, REQUIRED)]],
  [
    "openBoard",
    [field("board", { type: "pattern", pattern: "documentKey", maxLength: DOCUMENT_KEY_MAX_LENGTH }, REQUIRED)],
  ],
  ["openLink", [field("href", { type: "pattern", pattern: "href" }, REQUIRED)]],
  ["openFile", [field("path", { type: "pattern", pattern: "path" }, REQUIRED)]],
];

/** @type {readonly (readonly [string, readonly Field[]])[]} */
const PLACEMENT_FIELDS = [
  ["column", []],
  ["wrap", []],
  ["grid", [field("columns", integer(1), REQUIRED)]],
  ["canvas", [field("width", integer(1), REQUIRED), field("height", integer(1), REQUIRED)]],
];

// The forms that carry no kind, by the name of their definition.
/** @type {readonly (readonly [string, readonly Field[]])[]} */
const PART_FIELDS = [
  ["point", [field("x", integer(0), REQUIRED), field("y", integer(0), REQUIRED)]],
  ["extent", [field("width", integer(1), REQUIRED), field("height", integer(1), REQUIRED)]],
  ["part", [field("key", ELEMENT_KEY, REQUIRED), field("value", integer(0), REQUIRED), TEXT, MARK_TONE]],
  ["slot", [field("key", ELEMENT_KEY, REQUIRED), TEXT, MARK_TONE]],
  ["step", [field("key", ELEMENT_KEY, REQUIRED), TEXT, field("status", named(STEP_STATUSES), { default: "todo" })]],
  ["pillSide", [TEXT_REQUIRED, field("glyph", STRING), MARK_TONE]],
  ["inspectorEntry", [field("subject", { type: "pattern", pattern: "selectionKey" }, REQUIRED), TEXT, CHILDREN]],
];

// The top level's fields after its schema, in the order of the schema's properties.
/** @type {readonly Field[]} */
const DOCUMENT_FIELDS = [
  field("kind", named(BOARD_KIND_IDS), REQUIRED),
  field("title", STRING, REQUIRED),
  field("header", ELEMENTS),
  field("tabs", { type: "list", of: Object.freeze({ type: "union", of: "element", only: "Tab" }) }),
  field("inspector", { type: "list", of: object("inspectorEntry") }),
  field("legends", { type: "list", of: Object.freeze({ type: "union", of: "element", only: "Legend" }) }),
  field("footer", ELEMENTS),
];

/**
 * @param {string} name
 * @param {Form["group"]} group
 * @param {readonly Field[]} fields
 * @returns {readonly [string, Form]}
 */
function form(name, group, fields) {
  return [name, Object.freeze({ name, group, fields: Object.freeze([...fields]) })];
}
//endregion

/**
 * Every form, by its name: the 31 kinds of element, the 7 marks, the 7 actions, the 4 placements and the top level,
 * "boardElements", which write a value, and the seven forms that carry no kind: point, extent, part, slot, step,
 * pillSide and inspectorEntry.
 * @type {ReadonlyMap<string, Form>}
 */
export const FORMS = new Map([
  ...ELEMENT_FIELDS.map(([name, fields]) => form(name, "element", [...COMMON, ...fields])),
  ...MARK_FIELDS.map(([name, fields]) => form(name, "mark", fields)),
  ...ACTION_FIELDS.map(([name, fields]) => form(name, "action", fields)),
  ...PLACEMENT_FIELDS.map(([name, fields]) => form(name, "placement", fields)),
  form("boardElements", "document", DOCUMENT_FIELDS),
  ...PART_FIELDS.map(([name, fields]) => form(name, "part", fields)),
]);

/**
 * The kinds of each union, in the schema's order.
 * @type {Readonly<Record<UnionName, readonly string[]>>}
 */
export const UNIONS = Object.freeze({
  element: ELEMENT_KINDS,
  mark: MARK_KINDS,
  action: ACTION_KINDS,
  placement: PLACEMENT_KINDS,
});

/**
 * The form of a name.
 * @param {string} name  a kind, "boardElements", or the name of a form that carries no kind
 * @returns {Form}
 * @throws {TypeError} for a name no form has: a defect of the package, never a caller's data.
 */
export function formOf(name) {
  const found = FORMS.get(name);
  if (found === undefined) {
    throw new TypeError(`no form of board-elements/1 is named ${JSON.stringify(name)}`);
  }
  return found;
}
