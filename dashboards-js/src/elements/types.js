// The types of a board's elements, as board-elements/1 states them, and of a problem the validation finds. Types alone:
// the module exports no value. A tree is plain data: every type here is a readonly object or list of JSON values, with
// no class, and a parsed board-elements/1 document that passes the validation is a tree. Each kind of element, mark,
// action and placement is an object type told apart from the others of its union by the literal of its kind. A type's
// name is never the name of a constructor: the constructor Text returns a TextElement.

/** @import { BoardKindId } from "../kinds/types.js" */

//region JSON and problems
/**
 * A JSON value, as JSON.parse makes it.
 * @typedef {null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json }} Json
 */

/**
 * A requirement of the schema that a document breaks, as a reader of the major refuses it.
 * @typedef {object} SchemaProblem
 * @property {string} keyword  the schema keyword that refuses the value: const, type, required, pattern, maxLength,
 *   minimum, minItems, discriminator or enum
 * @property {string} at  the place of the value, a JSON Pointer; "" for the document
 * @property {string} message  what was found there, for a person; a program matches on keyword and at alone
 * @property {never} [rule]
 */

/**
 * A break of a rule beyond the schema. The contract's rules are key-once, key-target, target-kind, tabs-together,
 * canvas-place, text-or-time, bar-bounds and subject-once; a kind's code may break its own rules, with ids of its
 * choosing, lower case with hyphens.
 * @typedef {object} RuleProblem
 * @property {string} rule  the rule's id
 * @property {string} at  the place of the break, a JSON Pointer; "" for the document
 * @property {string} message  what was found there, for a person; a program matches on rule and at alone
 * @property {never} [keyword]
 */

/**
 * A problem of a document: a requirement of the schema it breaks, or a rule beyond the schema. Every problem is a
 * frozen plain object.
 * @typedef {SchemaProblem | RuleProblem} Problem
 */
//endregion

//region Named values
/**
 * A tone name of the token sets.
 * @typedef {"system-1" | "system-2" | "system-3" | "system-4" | "system-5" | "system-6" | "system-7" | "system-8"
 *   | "system-9" | "system-10" | "system-11" | "system-12" | "plain" | "neutral" | "strong-neutral" | "good"
 *   | "warning" | "serious" | "critical" | "accent" | "work-planning-a" | "work-planning-b" | "work-build-a"
 *   | "work-build-b" | "work-checking-a" | "work-checking-b" | "work-landing-a" | "work-landing-b" | "work-other-a"
 *   | "work-other-b" | "locality-repository" | "locality-organization" | "locality-parent-organization"
 *   | "locality-external" | "test-set-gating" | "test-set-component" | "test-set-integration"
 *   | "test-set-deterministic" | "test-set-e2e" | "test-set-nonfunctional" | "test-set-uat" | "background"
 *   | "surface"} Tone
 */
/** @typedef {"title" | "heading" | "body" | "label" | "caption" | "figure" | "code"} TextRole */
/** @typedef {"planned" | "live"} State */
/** @typedef {"square" | "rounded" | "round"} Corners */
/** @typedef {"none" | "start" | "end" | "both"} Heads */
/** @typedef {"done" | "current" | "todo"} StepStatus */
//endregion

//region The forms that carry no kind
/** @typedef {{ readonly x: number; readonly y: number }} Point */
/** @typedef {{ readonly width: number; readonly height: number }} Extent */
/** @typedef {{ readonly key: string; readonly value: number; readonly text?: string; readonly tone?: Tone }} Part */
/** @typedef {{ readonly key: string; readonly text?: string; readonly tone?: Tone }} Slot */
/** @typedef {{ readonly key: string; readonly text?: string; readonly status?: StepStatus }} Step */
/** @typedef {{ readonly text: string; readonly glyph?: string; readonly tone?: Tone }} PillSide */
/**
 * @typedef {{
 *   readonly subject: string;
 *   readonly text?: string;
 *   readonly children?: readonly BoardElement[];
 * }} InspectorEntry
 */
//endregion

//region Marks
/** @typedef {{ readonly kind: "Ring"; readonly tone?: Tone }} RingMark */
/** @typedef {{ readonly kind: "Pulse"; readonly tone?: Tone }} PulseMark */
/** @typedef {{ readonly kind: "RingPulse"; readonly tone?: Tone }} RingPulseMark */
/** @typedef {{ readonly kind: "FillPulse"; readonly tone?: Tone }} FillPulseMark */
/** @typedef {{ readonly kind: "FullPulse"; readonly tone?: Tone }} FullPulseMark */
/** @typedef {{ readonly kind: "Arrow"; readonly to: string; readonly tone?: Tone }} ArrowMark */
/**
 * @typedef {{ readonly kind: "Tracer"; readonly to: string; readonly text: string; readonly tone?: Tone }} TracerMark
 */
/** @typedef {RingMark | PulseMark | RingPulseMark | FillPulseMark | FullPulseMark | ArrowMark | TracerMark} Mark */
//endregion

//region Actions
/** @typedef {{ readonly kind: "select"; readonly keys: readonly string[] }} SelectAction */
/** @typedef {{ readonly kind: "showTab"; readonly target: string }} ShowTabAction */
/** @typedef {{ readonly kind: "toggle"; readonly target: string }} ToggleAction */
/** @typedef {{ readonly kind: "setSwitch"; readonly target: string; readonly on: boolean }} SetSwitchAction */
/** @typedef {{ readonly kind: "openBoard"; readonly board: string }} OpenBoardAction */
/** @typedef {{ readonly kind: "openLink"; readonly href: string }} OpenLinkAction */
/** @typedef {{ readonly kind: "openFile"; readonly path: string }} OpenFileAction */
/**
 * @typedef {SelectAction | ShowTabAction | ToggleAction | SetSwitchAction | OpenBoardAction | OpenLinkAction
 *   | OpenFileAction} Action
 */
//endregion

//region Placements
/** @typedef {{ readonly kind: "column" }} ColumnPlacement */
/** @typedef {{ readonly kind: "wrap" }} WrapPlacement */
/** @typedef {{ readonly kind: "grid"; readonly columns: number }} GridPlacement */
/** @typedef {{ readonly kind: "canvas"; readonly width: number; readonly height: number }} CanvasPlacement */
/** @typedef {ColumnPlacement | WrapPlacement | GridPlacement | CanvasPlacement} Placement */
//endregion

//region Elements
/**
 * The fields every element takes.
 * @typedef {{
 *   readonly key: string;
 *   readonly tone?: Tone;
 *   readonly state?: State;
 *   readonly subject?: string;
 *   readonly at?: Point;
 *   readonly size?: Extent;
 *   readonly marks?: readonly Mark[];
 *   readonly action?: Action;
 * }} CommonFields
 */
/** @typedef {{ readonly children?: readonly BoardElement[] }} ChildrenField */

/** @typedef {{ readonly kind: "Box" } & CommonFields & { readonly corners?: Corners }} BoxElement */
/**
 * @typedef {{ readonly kind: "Text" } & CommonFields & {
 *   readonly text?: string;
 *   readonly time?: string;
 *   readonly role?: TextRole;
 * }} TextElement
 */
/** @typedef {{ readonly kind: "Image" } & CommonFields & { readonly text: string }} ImageElement */
/**
 * @typedef {{ readonly kind: "Line" } & CommonFields & {
 *   readonly points?: readonly Point[];
 *   readonly heads?: Heads;
 *   readonly curved?: boolean;
 * }} LineElement
 */
/**
 * @typedef {{ readonly kind: "Group" } & CommonFields & {
 *   readonly place?: Placement;
 *   readonly children?: readonly BoardElement[];
 *   readonly background?: boolean;
 *   readonly scroll?: boolean;
 * }} GroupElement
 */
/** @typedef {{ readonly kind: "Panel" } & CommonFields & { readonly text?: string } & ChildrenField} PanelElement */
/** @typedef {{ readonly kind: "Card" } & CommonFields & { readonly text: string } & ChildrenField} CardElement */
/** @typedef {{ readonly kind: "TextBoard" } & CommonFields & { readonly text: string }} TextBoardElement */
/** @typedef {{ readonly kind: "Cell" } & CommonFields & { readonly text?: string } & ChildrenField} CellElement */
/** @typedef {{ readonly kind: "Row" } & CommonFields & { readonly text: string } & ChildrenField} RowElement */
/** @typedef {{ readonly kind: "Orbit" } & CommonFields & { readonly text?: string } & ChildrenField} OrbitElement */
/** @typedef {{ readonly kind: "Tab" } & CommonFields & { readonly text: string } & ChildrenField} TabElement */
/**
 * @typedef {{ readonly kind: "Disclosure" } & CommonFields & {
 *   readonly text: string;
 *   readonly open?: boolean;
 * } & ChildrenField} DisclosureElement
 */
/**
 * @typedef {{ readonly kind: "Tile" } & CommonFields & {
 *   readonly text: string;
 *   readonly figure: string;
 * } & ChildrenField} TileElement
 */
/** @typedef {{ readonly kind: "CodeBlock" } & CommonFields & { readonly text: string }} CodeBlockElement */
/** @typedef {{ readonly kind: "Label" } & CommonFields & { readonly text: string }} LabelElement */
/**
 * @typedef {{ readonly kind: "Pill" } & CommonFields & { readonly text: string; readonly glyph?: string }} PillElement
 */
/** @typedef {{ readonly kind: "Chip" } & CommonFields & { readonly text: string }} ChipElement */
/** @typedef {{ readonly kind: "Badge" } & CommonFields & { readonly text: string }} BadgeElement */
/** @typedef {{ readonly kind: "Tag" } & CommonFields & { readonly text: string }} TagElement */
/** @typedef {{ readonly kind: "CodeLabel" } & CommonFields & { readonly text: string }} CodeLabelElement */
/**
 * @typedef {{ readonly kind: "DualStatePill" } & CommonFields & {
 *   readonly first: PillSide;
 *   readonly second: PillSide;
 * }} DualStatePillElement
 */
/** @typedef {{ readonly kind: "Bar" } & CommonFields & { readonly parts: readonly Part[] }} BarElement */
/** @typedef {{ readonly kind: "ShareBar" } & CommonFields & { readonly parts: readonly Part[] }} ShareBarElement */
/**
 * @typedef {{ readonly kind: "SlotBar" } & CommonFields & {
 *   readonly max: number;
 *   readonly slots?: readonly Slot[];
 * }} SlotBarElement
 */
/**
 * @typedef {{ readonly kind: "StatBar" } & CommonFields & {
 *   readonly value: number;
 *   readonly total: number;
 * }} StatBarElement
 */
/** @typedef {{ readonly kind: "StepBar" } & CommonFields & { readonly steps: readonly Step[] }} StepBarElement */
/** @typedef {{ readonly kind: "Timeline" } & CommonFields & { readonly parts: readonly Part[] }} TimelineElement */
/** @typedef {{ readonly kind: "Legend" } & CommonFields & { readonly text?: string } & ChildrenField} LegendElement */
/**
 * @typedef {{ readonly kind: "Switch" } & CommonFields & {
 *   readonly text: string;
 *   readonly on?: boolean;
 *   readonly offChildren?: readonly BoardElement[];
 *   readonly onChildren?: readonly BoardElement[];
 * }} SwitchElement
 */
/** @typedef {{ readonly kind: "Button" } & CommonFields & { readonly text: string }} ButtonElement */

/**
 * An element of one of the 31 kinds.
 * @typedef {BoxElement | TextElement | ImageElement | LineElement | GroupElement | PanelElement | CardElement
 *   | TextBoardElement | CellElement | RowElement | OrbitElement | TabElement | DisclosureElement | TileElement
 *   | CodeBlockElement | LabelElement | PillElement | ChipElement | BadgeElement | TagElement | CodeLabelElement
 *   | DualStatePillElement | BarElement | ShareBarElement | SlotBarElement | StatBarElement | StepBarElement
 *   | TimelineElement | LegendElement | SwitchElement | ButtonElement} BoardElement
 */
//endregion

//region The top level
/**
 * A board-elements/1 document: one board as elements, in the form a writer of the major writes it.
 * @typedef {{
 *   readonly schema: "board-elements/1";
 *   readonly kind: BoardKindId;
 *   readonly title: string;
 *   readonly header?: readonly BoardElement[];
 *   readonly tabs?: readonly TabElement[];
 *   readonly inspector?: readonly InspectorEntry[];
 *   readonly legends?: readonly LegendElement[];
 *   readonly footer?: readonly BoardElement[];
 * }} Tree
 */
//endregion

export {};
