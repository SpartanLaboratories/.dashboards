// The constructors of the 31 kinds of element, one for each, named as the kind it writes. Each takes one object of the
// kind's fields as the document writes them, kind aside, and returns a frozen plain value in the form a writer of
// board-elements/1 writes: kind first, then the fields in the schema's order, every field at its default left out, and
// the tone of a mark, a part, a slot and a side that is the element's own left out. The value shares nothing with the
// argument. An entry of children, offChildren, onChildren or marks, and the action and the place, are taken as they
// are: checked for their kind, copied and frozen. A constructor checks the rules that stand within one element,
// text-or-time and bar-bounds; the rules that stand across elements are the validation's. Every constructor is pure.
// Text and Image are also the names of globals of a browser's page; the import's name is the module's own.
import { build } from "./build.js";

/** @import * as Types from "./types.js" */

//region Shapes and text
/**
 * A Box: a rectangle in its tone. The constructor is pure.
 * @param {Omit<Types.BoxElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BoxElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Box, naming the field.
 */
export function Box(fields) {
  return /** @type {Types.BoxElement} */ (build("Box", fields));
}

/**
 * A Text: a run of text, or a time; it holds exactly one of text and time. Its key is one character or more, none of
 * them white space; its time is a whole-second UTC stamp that names an instant, such as 2026-12-20T14:07:00Z. The
 * constructor is pure.
 * @param {Omit<Types.TextElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TextElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Text, naming the field; and for one that holds both
 *   text and time, or neither, naming the argument (rule text-or-time).
 */
export function Text(fields) {
  return /** @type {Types.TextElement} */ (build("Text", fields));
}

/**
 * An Image: a picture, with the words that say what it shows. The constructor is pure.
 * @param {Omit<Types.ImageElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ImageElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an Image, naming the field.
 */
export function Image(fields) {
  return /** @type {Types.ImageElement} */ (build("Image", fields));
}

/**
 * A Line: a line through its points. Its points, two or more, are whole numbers from 0, counted from the top left and
 * relative to the Line's own place; left out, it is a short horizontal Line. The constructor is pure.
 * @param {Omit<Types.LineElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LineElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Line, naming the field.
 */
export function Line(fields) {
  return /** @type {Types.LineElement} */ (build("Line", fields));
}
//endregion

//region Elements that hold elements
/**
 * A Group: elements placed together. An entry of children, and the place, are checked for their kind alone, then copied
 * and frozen as they are. The constructor is pure.
 * @param {Omit<Types.GroupElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.GroupElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Group, naming the field.
 */
export function Group(fields) {
  return /** @type {Types.GroupElement} */ (build("Group", fields));
}

/**
 * A Panel: a titled part of a board. An entry of children is checked for its kind alone, then copied and frozen as it
 * is. The constructor is pure.
 * @param {Omit<Types.PanelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.PanelElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Panel, naming the field.
 */
export function Panel(fields) {
  return /** @type {Types.PanelElement} */ (build("Panel", fields));
}

/**
 * A Card: a titled surface. An entry of children is checked for its kind alone, then copied and frozen as it is. The
 * constructor is pure.
 * @param {Omit<Types.CardElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CardElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Card, naming the field.
 */
export function Card(fields) {
  return /** @type {Types.CardElement} */ (build("Card", fields));
}

/**
 * A TextBoard: a surface of running text. The constructor is pure.
 * @param {Omit<Types.TextBoardElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TextBoardElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a TextBoard, naming the field.
 */
export function TextBoard(fields) {
  return /** @type {Types.TextBoardElement} */ (build("TextBoard", fields));
}

/**
 * A Cell: one cell of a Row. An entry of children is checked for its kind alone, then copied and frozen as it is. The
 * constructor is pure.
 * @param {Omit<Types.CellElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CellElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Cell, naming the field.
 */
export function Cell(fields) {
  return /** @type {Types.CellElement} */ (build("Cell", fields));
}

/**
 * A Row: one subject with its Cells. An entry of children is checked for its kind alone, then copied and frozen as it
 * is. The constructor is pure.
 * @param {Omit<Types.RowElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.RowElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Row, naming the field.
 */
export function Row(fields) {
  return /** @type {Types.RowElement} */ (build("Row", fields));
}

/**
 * An Orbit: items on tracks around a centre. An entry of children is checked for its kind alone, then copied and frozen
 * as it is. The constructor is pure.
 * @param {Omit<Types.OrbitElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.OrbitElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of an Orbit, naming the field.
 */
export function Orbit(fields) {
  return /** @type {Types.OrbitElement} */ (build("Orbit", fields));
}

/**
 * A Tab: one of the bodies a tablist shows one at a time. An entry of children is checked for its kind alone, then
 * copied and frozen as it is. The constructor is pure.
 * @param {Omit<Types.TabElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TabElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Tab, naming the field.
 */
export function Tab(fields) {
  return /** @type {Types.TabElement} */ (build("Tab", fields));
}

/**
 * A Disclosure: a heading that shows or hides its body. An entry of children is checked for its kind alone, then copied
 * and frozen as it is. The constructor is pure.
 * @param {Omit<Types.DisclosureElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.DisclosureElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Disclosure, naming the field.
 */
export function Disclosure(fields) {
  return /** @type {Types.DisclosureElement} */ (build("Disclosure", fields));
}

/**
 * A Tile: a figure with its title. An entry of children is checked for its kind alone, then copied and frozen as it is.
 * The constructor is pure.
 * @param {Omit<Types.TileElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TileElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Tile, naming the field.
 */
export function Tile(fields) {
  return /** @type {Types.TileElement} */ (build("Tile", fields));
}
//endregion

//region Words and figures
/**
 * A CodeBlock: a block of code. The constructor is pure.
 * @param {Omit<Types.CodeBlockElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CodeBlockElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a CodeBlock, naming the field.
 */
export function CodeBlock(fields) {
  return /** @type {Types.CodeBlockElement} */ (build("CodeBlock", fields));
}

/**
 * A Label: a short text that names or states one thing. The constructor is pure.
 * @param {Omit<Types.LabelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LabelElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Label, naming the field.
 */
export function Label(fields) {
  return /** @type {Types.LabelElement} */ (build("Label", fields));
}

/**
 * A Pill: a state word, with a glyph. The constructor is pure.
 * @param {Omit<Types.PillElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.PillElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Pill, naming the field.
 */
export function Pill(fields) {
  return /** @type {Types.PillElement} */ (build("Pill", fields));
}

/**
 * A Chip: a short fact. The constructor is pure.
 * @param {Omit<Types.ChipElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ChipElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Chip, naming the field.
 */
export function Chip(fields) {
  return /** @type {Types.ChipElement} */ (build("Chip", fields));
}

/**
 * A Badge: a short mark of text on what carries it. The constructor is pure.
 * @param {Omit<Types.BadgeElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BadgeElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Badge, naming the field.
 */
export function Badge(fields) {
  return /** @type {Types.BadgeElement} */ (build("Badge", fields));
}

/**
 * A Tag: a short text that classes what carries it. The constructor is pure.
 * @param {Omit<Types.TagElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TagElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Tag, naming the field.
 */
export function Tag(fields) {
  return /** @type {Types.TagElement} */ (build("Tag", fields));
}

/**
 * A CodeLabel: a short piece of code in a line of text. The constructor is pure.
 * @param {Omit<Types.CodeLabelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CodeLabelElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a CodeLabel, naming the field.
 */
export function CodeLabel(fields) {
  return /** @type {Types.CodeLabelElement} */ (build("CodeLabel", fields));
}

/**
 * A DualStatePill: a pill of two sides, each with its own state word. The constructor is pure.
 * @param {Omit<Types.DualStatePillElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.DualStatePillElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a DualStatePill, naming the field.
 */
export function DualStatePill(fields) {
  return /** @type {Types.DualStatePillElement} */ (build("DualStatePill", fields));
}
//endregion

//region Bars
/**
 * A Bar: a bar of parts, each drawn at its value. Its parts are one or more, each value a whole number from 0. The
 * constructor is pure.
 * @param {Omit<Types.BarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BarElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Bar, naming the field.
 */
export function Bar(fields) {
  return /** @type {Types.BarElement} */ (build("Bar", fields));
}

/**
 * A ShareBar: a bar of parts, each drawn at its share of the total. Its parts are one or more, each value a whole
 * number from 0. The constructor is pure.
 * @param {Omit<Types.ShareBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ShareBarElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a ShareBar, naming the field.
 */
export function ShareBar(fields) {
  return /** @type {Types.ShareBarElement} */ (build("ShareBar", fields));
}

/**
 * A SlotBar: a bar of a fixed number of slots; it holds no more slots than its max. Its max is a whole number from 1,
 * and its slots number no more than max. The constructor is pure.
 * @param {Omit<Types.SlotBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.SlotBarElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a SlotBar, naming the field, among them slots that hold
 *   more entries than max (rule bar-bounds).
 */
export function SlotBar(fields) {
  return /** @type {Types.SlotBarElement} */ (build("SlotBar", fields));
}

/**
 * A StatBar: a value out of a total; the value is not above the total. Its value is a whole number from 0 and its total
 * one from 1. The constructor is pure.
 * @param {Omit<Types.StatBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.StatBarElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a StatBar, naming the field, among them a value above
 *   the total (rule bar-bounds).
 */
export function StatBar(fields) {
  return /** @type {Types.StatBarElement} */ (build("StatBar", fields));
}

/**
 * A StepBar: the steps of one thing, in order. Its steps are one or more. The constructor is pure.
 * @param {Omit<Types.StepBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.StepBarElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a StepBar, naming the field.
 */
export function StepBar(fields) {
  return /** @type {Types.StepBarElement} */ (build("StepBar", fields));
}

/**
 * A Timeline: spans of time, in order. Its parts are one or more, each value a whole number of seconds from 0. The
 * constructor is pure.
 * @param {Omit<Types.TimelineElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TimelineElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Timeline, naming the field.
 */
export function Timeline(fields) {
  return /** @type {Types.TimelineElement} */ (build("Timeline", fields));
}
//endregion

//region Legends and controls
/**
 * A Legend: the meaning of the tones and Lines beside it. An entry of children is checked for its kind alone, then
 * copied and frozen as it is. The constructor is pure.
 * @param {Omit<Types.LegendElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LegendElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Legend, naming the field.
 */
export function Legend(fields) {
  return /** @type {Types.LegendElement} */ (build("Legend", fields));
}

/**
 * A Switch: a control of two positions, with what it shows in each. An entry of offChildren or onChildren is checked
 * for its kind alone, then copied and frozen as it is. The constructor is pure.
 * @param {Omit<Types.SwitchElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.SwitchElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Switch, naming the field.
 */
export function Switch(fields) {
  return /** @type {Types.SwitchElement} */ (build("Switch", fields));
}

/**
 * A Button: a control that carries an action. The constructor is pure.
 * @param {Omit<Types.ButtonElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ButtonElement}  a frozen plain object in the contract's JSON shape, as a writer writes it
 * @throws {TypeError} for an argument that breaks the form of a Button, naming the field.
 */
export function Button(fields) {
  return /** @type {Types.ButtonElement} */ (build("Button", fields));
}
//endregion
