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
 * A tone name of the token sets, contract/tokens/tokens.json: one of the 43 below, neutral on an element that leaves
 * it out.
 * @typedef {"system-1" | "system-2" | "system-3" | "system-4" | "system-5" | "system-6" | "system-7" | "system-8"
 *   | "system-9" | "system-10" | "system-11" | "system-12" | "plain" | "neutral" | "strong-neutral" | "good"
 *   | "warning" | "serious" | "critical" | "accent" | "work-planning-a" | "work-planning-b" | "work-build-a"
 *   | "work-build-b" | "work-checking-a" | "work-checking-b" | "work-landing-a" | "work-landing-b" | "work-other-a"
 *   | "work-other-b" | "locality-repository" | "locality-organization" | "locality-parent-organization"
 *   | "locality-external" | "test-set-gating" | "test-set-component" | "test-set-integration"
 *   | "test-set-deterministic" | "test-set-e2e" | "test-set-nonfunctional" | "test-set-uat" | "background"
 *   | "surface"} Tone
 */
/**
 * A text role name of the token sets, the role a Text is set in: title, heading, body (the default), label, caption,
 * figure or code.
 * @typedef {"title" | "heading" | "body" | "label" | "caption" | "figure" | "code"} TextRole
 */
/**
 * A state name of the token sets, whether an element is there yet: planned, not there yet and drawn dashed, or live,
 * the default.
 * @typedef {"planned" | "live"} State
 */
/**
 * The form of a Box's corners: square (the default), rounded or round.
 * @typedef {"square" | "rounded" | "round"} Corners
 */
/**
 * The ends of a Line that carry a head: none (the default), start, end or both.
 * @typedef {"none" | "start" | "end" | "both"} Heads
 */
/**
 * Where a step of a StepBar stands: done, current or todo (the default).
 * @typedef {"done" | "current" | "todo"} StepStatus
 */
//endregion

//region The forms that carry no kind
/**
 * A place on a canvas, or a point of a Line: x and y, whole numbers from 0, counted from the top left; a Line's points
 * are relative to the Line's own place.
 * @typedef {{ readonly x: number; readonly y: number }} Point
 */
/**
 * A size on a canvas: width and height, whole numbers from 1.
 * @typedef {{ readonly width: number; readonly height: number }} Extent
 */
/**
 * A part of a Bar, a ShareBar or a Timeline: its key, of an element key's form and counted with the elements' keys; its
 * value, a whole number from 0 (in whole seconds on a Timeline); its name as text; and its tone, the bar's when left
 * out.
 * @typedef {{ readonly key: string; readonly value: number; readonly text?: string; readonly tone?: Tone }} Part
 */
/**
 * One outcome of a SlotBar: its key, of an element key's form and counted with the elements' keys; its name as text;
 * and its tone, the SlotBar's when left out.
 * @typedef {{ readonly key: string; readonly text?: string; readonly tone?: Tone }} Slot
 */
/**
 * A step of a StepBar: its key, of an element key's form and counted with the elements' keys; its name as text; and
 * its status, todo when left out.
 * @typedef {{ readonly key: string; readonly text?: string; readonly status?: StepStatus }} Step
 */
/**
 * A side of a DualStatePill: its state word as text, its glyph, and its tone, the DualStatePill's when left out.
 * @typedef {{ readonly text: string; readonly glyph?: string; readonly tone?: Tone }} PillSide
 */
/**
 * What the inspector shows for one selection key: subject, the selection key it is shown for, at most one entry per
 * key (rule subject-once); text, its heading; and children, its body.
 * @typedef {{
 *   readonly subject: string;
 *   readonly text?: string;
 *   readonly children?: readonly BoardElement[];
 * }} InspectorEntry
 */
//endregion

//region Marks
/**
 * A ring around the element it stands on; its tone is the element's when left out.
 * @typedef {{ readonly kind: "Ring"; readonly tone?: Tone }} RingMark
 */
/**
 * A pulse on the element it stands on; its tone is the element's when left out.
 * @typedef {{ readonly kind: "Pulse"; readonly tone?: Tone }} PulseMark
 */
/**
 * A Pulse drawn as a ring around the element it stands on; its tone is the element's when left out.
 * @typedef {{ readonly kind: "RingPulse"; readonly tone?: Tone }} RingPulseMark
 */
/**
 * A Pulse drawn as the fill of the element it stands on; its tone is the element's when left out.
 * @typedef {{ readonly kind: "FillPulse"; readonly tone?: Tone }} FillPulseMark
 */
/**
 * A Pulse drawn as both the ring and the fill of the element it stands on; its tone is the element's when left out.
 * @typedef {{ readonly kind: "FullPulse"; readonly tone?: Tone }} FullPulseMark
 */
/**
 * An arrow from the element it stands on to another: to, the key of the element it ends at (rule key-target); its tone
 * is the element's when left out.
 * @typedef {{ readonly kind: "Arrow"; readonly to: string; readonly tone?: Tone }} ArrowMark
 */
/**
 * A line from a summary figure, the element it stands on, to what the figure was drawn from: to, the key of that
 * element, part, slot or step (rule key-target); text, the value it carries; its tone is the element's when left out.
 * @typedef {{ readonly kind: "Tracer"; readonly to: string; readonly text: string; readonly tone?: Tone }} TracerMark
 */
/**
 * A mark of one of the 7 kinds, told apart by its kind. A mark stands in an element's marks and is never a child.
 * @typedef {RingMark | PulseMark | RingPulseMark | FillPulseMark | FullPulseMark | ArrowMark | TracerMark} Mark
 */
//endregion

//region Actions
/**
 * Replaces the selection with keys, one selection key or more.
 * @typedef {{ readonly kind: "select"; readonly keys: readonly string[] }} SelectAction
 */
/**
 * Shows the Tab whose key is target in its place, in place of the one shown (rules key-target and target-kind).
 * @typedef {{ readonly kind: "showTab"; readonly target: string }} ShowTabAction
 */
/**
 * Shows or hides the body of the Disclosure whose key is target (rules key-target and target-kind).
 * @typedef {{ readonly kind: "toggle"; readonly target: string }} ToggleAction
 */
/**
 * Sets the Switch whose key is target (rules key-target and target-kind) to the position on: true for on, false for
 * off.
 * @typedef {{ readonly kind: "setSwitch"; readonly target: string; readonly on: boolean }} SetSwitchAction
 */
/**
 * Opens the board whose first data document has the key board in the index.
 * @typedef {{ readonly kind: "openBoard"; readonly board: string }} OpenBoardAction
 */
/**
 * Opens href, an absolute https: or http: address.
 * @typedef {{ readonly kind: "openLink"; readonly href: string }} OpenLinkAction
 */
/**
 * Opens or names the file of the board's own repository at path, its path there with '/' between its segments.
 * @typedef {{ readonly kind: "openFile"; readonly path: string }} OpenFileAction
 */
/**
 * An action of one of the 7 kinds, told apart by its kind: what choosing an element does.
 * @typedef {SelectAction | ShowTabAction | ToggleAction | SetSwitchAction | OpenBoardAction | OpenLinkAction
 *   | OpenFileAction} Action
 */
//endregion

//region Placements
/**
 * One child under another: a Group's default, which a writer leaves out.
 * @typedef {{ readonly kind: "column" }} ColumnPlacement
 */
/**
 * A wrapping line.
 * @typedef {{ readonly kind: "wrap" }} WrapPlacement
 */
/**
 * A grid of columns: columns, the number of columns, a whole number from 1.
 * @typedef {{ readonly kind: "grid"; readonly columns: number }} GridPlacement
 */
/**
 * A canvas of width by height, whole numbers from 1; each child of the Group carries at and may carry size (rule
 * canvas-place).
 * @typedef {{ readonly kind: "canvas"; readonly width: number; readonly height: number }} CanvasPlacement
 */
/**
 * How a Group places its children: a placement of one of the 4 kinds, told apart by its kind.
 * @typedef {ColumnPlacement | WrapPlacement | GridPlacement | CanvasPlacement} Placement
 */
//endregion

//region Elements
/**
 * The fields every element takes: key, used once in its document (rule key-once); tone, neutral when left out; state,
 * live when left out; subject, the selection key it shows, marked while the selection holds that key; at and size, its
 * place and size on a canvas, on a child of a Group placed as a canvas alone (rule canvas-place); marks, the marks that
 * stand on it; and action, what choosing it does.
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
/**
 * The children field of the kinds that hold elements; a list that holds a Tab holds Tabs alone (rule tabs-together).
 * @typedef {{ readonly children?: readonly BoardElement[] }} ChildrenField
 */

/**
 * A rectangle in its tone, with corners square when left out.
 * @typedef {{ readonly kind: "Box" } & CommonFields & { readonly corners?: Corners }} BoxElement
 */
/**
 * A run of text, or a time: it holds exactly one of text and time (rule text-or-time); time is a whole-second UTC
 * stamp, such as 2026-12-20T14:07:00Z; role is body when left out.
 * @typedef {{ readonly kind: "Text" } & CommonFields & {
 *   readonly text?: string;
 *   readonly time?: string;
 *   readonly role?: TextRole;
 * }} TextElement
 */
/**
 * A picture: text says what it shows, to assistive technology and where the picture cannot be drawn.
 * @typedef {{ readonly kind: "Image" } & CommonFields & { readonly text: string }} ImageElement
 */
/**
 * A line through its points, two or more, relative to the Line's own place, a short horizontal Line when left out;
 * heads, the ends that carry a head, none when left out; curved, whether it is drawn as a curve through its points.
 * @typedef {{ readonly kind: "Line" } & CommonFields & {
 *   readonly points?: readonly Point[];
 *   readonly heads?: Heads;
 *   readonly curved?: boolean;
 * }} LineElement
 */
/**
 * Elements placed together: place, how its children are placed, a column when left out; background, whether a Box in
 * the Group's tone stands behind its children; scroll, whether its children scroll inside it.
 * @typedef {{ readonly kind: "Group" } & CommonFields & {
 *   readonly place?: Placement;
 *   readonly children?: readonly BoardElement[];
 *   readonly background?: boolean;
 *   readonly scroll?: boolean;
 * }} GroupElement
 */
/**
 * A titled part of a board: text, its heading's title, left out where its first child is its heading; children, its
 * body.
 * @typedef {{ readonly kind: "Panel" } & CommonFields & { readonly text?: string } & ChildrenField} PanelElement
 */
/**
 * A titled surface: text, its title; children, its body and the Labels it carries.
 * @typedef {{ readonly kind: "Card" } & CommonFields & { readonly text: string } & ChildrenField} CardElement
 */
/**
 * A surface of running text.
 * @typedef {{ readonly kind: "TextBoard" } & CommonFields & { readonly text: string }} TextBoardElement
 */
/**
 * One cell of a Row: its text, and children, what it holds.
 * @typedef {{ readonly kind: "Cell" } & CommonFields & { readonly text?: string } & ChildrenField} CellElement
 */
/**
 * One subject with its Cells: text, its subject's name; children, its Cells.
 * @typedef {{ readonly kind: "Row" } & CommonFields & { readonly text: string } & ChildrenField} RowElement
 */
/**
 * Items on tracks around a centre: text, its centre's text; children, one Group per track, the innermost first, each
 * Group's children the items on that track.
 * @typedef {{ readonly kind: "Orbit" } & CommonFields & { readonly text?: string } & ChildrenField} OrbitElement
 */
/**
 * One of the bodies a tablist shows one at a time: text, its heading; children, its body.
 * @typedef {{ readonly kind: "Tab" } & CommonFields & { readonly text: string } & ChildrenField} TabElement
 */
/**
 * A heading that shows or hides its body: text, its heading; open, whether it starts open; children, its body.
 * @typedef {{ readonly kind: "Disclosure" } & CommonFields & {
 *   readonly text: string;
 *   readonly open?: boolean;
 * } & ChildrenField} DisclosureElement
 */
/**
 * A figure with its title: text, its title; figure, the figure as written; children, its Legend's entries or the Bar
 * that draws the figure's parts.
 * @typedef {{ readonly kind: "Tile" } & CommonFields & {
 *   readonly text: string;
 *   readonly figure: string;
 * } & ChildrenField} TileElement
 */
/**
 * A block of code: text, the code, verbatim.
 * @typedef {{ readonly kind: "CodeBlock" } & CommonFields & { readonly text: string }} CodeBlockElement
 */
/**
 * A short text that names or states one thing.
 * @typedef {{ readonly kind: "Label" } & CommonFields & { readonly text: string }} LabelElement
 */
/**
 * A state word as text, with a glyph.
 * @typedef {{ readonly kind: "Pill" } & CommonFields & { readonly text: string; readonly glyph?: string }} PillElement
 */
/**
 * A short fact.
 * @typedef {{ readonly kind: "Chip" } & CommonFields & { readonly text: string }} ChipElement
 */
/**
 * A short mark of text on what carries it.
 * @typedef {{ readonly kind: "Badge" } & CommonFields & { readonly text: string }} BadgeElement
 */
/**
 * A short text that classes what carries it.
 * @typedef {{ readonly kind: "Tag" } & CommonFields & { readonly text: string }} TagElement
 */
/**
 * A short piece of code in a line of text: text, the code.
 * @typedef {{ readonly kind: "CodeLabel" } & CommonFields & { readonly text: string }} CodeLabelElement
 */
/**
 * A pill of two sides, first and second, each with its own state word.
 * @typedef {{ readonly kind: "DualStatePill" } & CommonFields & {
 *   readonly first: PillSide;
 *   readonly second: PillSide;
 * }} DualStatePillElement
 */
/**
 * A bar of parts, one or more, each drawn at its value.
 * @typedef {{ readonly kind: "Bar" } & CommonFields & { readonly parts: readonly Part[] }} BarElement
 */
/**
 * A bar of parts, one or more, each drawn at its share of the total of their values, which a renderer works out.
 * @typedef {{ readonly kind: "ShareBar" } & CommonFields & { readonly parts: readonly Part[] }} ShareBarElement
 */
/**
 * A bar of a fixed number of slots: max, the number of slots, a whole number from 1; slots, the outcomes in order, no
 * more than max (rule bar-bounds), the slots past them up to max empty.
 * @typedef {{ readonly kind: "SlotBar" } & CommonFields & {
 *   readonly max: number;
 *   readonly slots?: readonly Slot[];
 * }} SlotBarElement
 */
/**
 * A value out of a total: value, a whole number from 0; total, a whole number from 1; the value is not above the total
 * (rule bar-bounds).
 * @typedef {{ readonly kind: "StatBar" } & CommonFields & {
 *   readonly value: number;
 *   readonly total: number;
 * }} StatBarElement
 */
/**
 * The steps of one thing, one or more, in order.
 * @typedef {{ readonly kind: "StepBar" } & CommonFields & { readonly steps: readonly Step[] }} StepBarElement
 */
/**
 * Spans of time, in order: parts, one or more, each part's value in whole seconds.
 * @typedef {{ readonly kind: "Timeline" } & CommonFields & { readonly parts: readonly Part[] }} TimelineElement
 */
/**
 * The meaning of the tones and Lines beside it: text, its heading; children, its entries, each a Group of a swatch
 * Box, or a short Line, and a Text.
 * @typedef {{ readonly kind: "Legend" } & CommonFields & { readonly text?: string } & ChildrenField} LegendElement
 */
/**
 * A control of two positions, with what it shows in each: text, its label; on, its starting position, true for on and
 * false, the default, for off; offChildren, what it shows while it is off; onChildren, what it shows while it is on.
 * @typedef {{ readonly kind: "Switch" } & CommonFields & {
 *   readonly text: string;
 *   readonly on?: boolean;
 *   readonly offChildren?: readonly BoardElement[];
 *   readonly onChildren?: readonly BoardElement[];
 * }} SwitchElement
 */
/**
 * A control that carries an action: text, its text.
 * @typedef {{ readonly kind: "Button" } & CommonFields & { readonly text: string }} ButtonElement
 */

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
