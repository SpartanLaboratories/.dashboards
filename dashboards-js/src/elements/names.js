// The names board-elements/1 holds, as the package's own copies: the kinds of its four unions and the values of its
// named fields, each in the schema's order. Every list is frozen and shared; the gating tests hold each equal to the
// schema's.

/**
 * The 31 kinds of element, in the order of the schema's union of elements.
 * @type {readonly string[]}
 */
export const ELEMENT_KINDS = Object.freeze([
  "Box",
  "Text",
  "Image",
  "Line",
  "Group",
  "Panel",
  "Card",
  "TextBoard",
  "Cell",
  "Row",
  "Orbit",
  "Tab",
  "Disclosure",
  "Tile",
  "CodeBlock",
  "Label",
  "Pill",
  "Chip",
  "Badge",
  "Tag",
  "CodeLabel",
  "DualStatePill",
  "Bar",
  "ShareBar",
  "SlotBar",
  "StatBar",
  "StepBar",
  "Timeline",
  "Legend",
  "Switch",
  "Button",
]);

/**
 * The 7 kinds of mark, in the order of the schema's union of marks.
 * @type {readonly string[]}
 */
export const MARK_KINDS = Object.freeze(["Ring", "Pulse", "RingPulse", "FillPulse", "FullPulse", "Arrow", "Tracer"]);

/**
 * The 7 kinds of action, in the order of the schema's union of actions.
 * @type {readonly string[]}
 */
export const ACTION_KINDS = Object.freeze([
  "select",
  "showTab",
  "toggle",
  "setSwitch",
  "openBoard",
  "openLink",
  "openFile",
]);

/**
 * The 4 kinds of placement, in the order of the schema's union of placements.
 * @type {readonly string[]}
 */
export const PLACEMENT_KINDS = Object.freeze(["column", "wrap", "grid", "canvas"]);

/**
 * The 43 tone names of the token sets.
 * @type {readonly string[]}
 */
export const TONES = Object.freeze([
  "system-1",
  "system-2",
  "system-3",
  "system-4",
  "system-5",
  "system-6",
  "system-7",
  "system-8",
  "system-9",
  "system-10",
  "system-11",
  "system-12",
  "plain",
  "neutral",
  "strong-neutral",
  "good",
  "warning",
  "serious",
  "critical",
  "accent",
  "work-planning-a",
  "work-planning-b",
  "work-build-a",
  "work-build-b",
  "work-checking-a",
  "work-checking-b",
  "work-landing-a",
  "work-landing-b",
  "work-other-a",
  "work-other-b",
  "locality-repository",
  "locality-organization",
  "locality-parent-organization",
  "locality-external",
  "test-set-gating",
  "test-set-component",
  "test-set-integration",
  "test-set-deterministic",
  "test-set-e2e",
  "test-set-nonfunctional",
  "test-set-uat",
  "background",
  "surface",
]);

/**
 * The 7 text role names of the token sets.
 * @type {readonly string[]}
 */
export const TEXT_ROLES = Object.freeze(["title", "heading", "body", "label", "caption", "figure", "code"]);

/**
 * The 2 state names of the token sets.
 * @type {readonly string[]}
 */
export const STATES = Object.freeze(["planned", "live"]);

/**
 * The forms of a Box's corners.
 * @type {readonly string[]}
 */
export const CORNERS = Object.freeze(["square", "rounded", "round"]);

/**
 * Which ends of a Line carry a head: none, the start, the end or both.
 * @type {readonly string[]}
 */
export const HEADS = Object.freeze(["none", "start", "end", "both"]);

/**
 * Where a step of a StepBar stands.
 * @type {readonly string[]}
 */
export const STEP_STATUSES = Object.freeze(["done", "current", "todo"]);
