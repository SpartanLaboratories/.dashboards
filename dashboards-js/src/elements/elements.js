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

/**
 * A Box: a rectangle in its tone.
 * @param {Omit<Types.BoxElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BoxElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Box, naming the field.
 */
export function Box(fields) {
  return /** @type {Types.BoxElement} */ (build("Box", fields));
}

/**
 * A Text: a run of text, or a time; it holds exactly one of text and time.
 * @param {Omit<Types.TextElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TextElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Text, naming the field.
 */
export function Text(fields) {
  return /** @type {Types.TextElement} */ (build("Text", fields));
}

/**
 * A Image: a picture, with the words that say what it shows.
 * @param {Omit<Types.ImageElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ImageElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Image, naming the field.
 */
export function Image(fields) {
  return /** @type {Types.ImageElement} */ (build("Image", fields));
}

/**
 * A Line: a line through its points.
 * @param {Omit<Types.LineElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LineElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Line, naming the field.
 */
export function Line(fields) {
  return /** @type {Types.LineElement} */ (build("Line", fields));
}

/**
 * A Group: elements placed together.
 * @param {Omit<Types.GroupElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.GroupElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Group, naming the field.
 */
export function Group(fields) {
  return /** @type {Types.GroupElement} */ (build("Group", fields));
}

/**
 * A Panel: a titled part of a board.
 * @param {Omit<Types.PanelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.PanelElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Panel, naming the field.
 */
export function Panel(fields) {
  return /** @type {Types.PanelElement} */ (build("Panel", fields));
}

/**
 * A Card: a titled surface.
 * @param {Omit<Types.CardElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CardElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Card, naming the field.
 */
export function Card(fields) {
  return /** @type {Types.CardElement} */ (build("Card", fields));
}

/**
 * A TextBoard: a surface of running text.
 * @param {Omit<Types.TextBoardElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TextBoardElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a TextBoard, naming the field.
 */
export function TextBoard(fields) {
  return /** @type {Types.TextBoardElement} */ (build("TextBoard", fields));
}

/**
 * A Cell: one cell of a Row.
 * @param {Omit<Types.CellElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CellElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Cell, naming the field.
 */
export function Cell(fields) {
  return /** @type {Types.CellElement} */ (build("Cell", fields));
}

/**
 * A Row: one subject with its Cells.
 * @param {Omit<Types.RowElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.RowElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Row, naming the field.
 */
export function Row(fields) {
  return /** @type {Types.RowElement} */ (build("Row", fields));
}

/**
 * A Orbit: items on tracks around a centre.
 * @param {Omit<Types.OrbitElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.OrbitElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Orbit, naming the field.
 */
export function Orbit(fields) {
  return /** @type {Types.OrbitElement} */ (build("Orbit", fields));
}

/**
 * A Tab: one of the bodies a tablist shows one at a time.
 * @param {Omit<Types.TabElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TabElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Tab, naming the field.
 */
export function Tab(fields) {
  return /** @type {Types.TabElement} */ (build("Tab", fields));
}

/**
 * A Disclosure: a heading that shows or hides its body.
 * @param {Omit<Types.DisclosureElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.DisclosureElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Disclosure, naming the field.
 */
export function Disclosure(fields) {
  return /** @type {Types.DisclosureElement} */ (build("Disclosure", fields));
}

/**
 * A Tile: a figure with its title.
 * @param {Omit<Types.TileElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TileElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Tile, naming the field.
 */
export function Tile(fields) {
  return /** @type {Types.TileElement} */ (build("Tile", fields));
}

/**
 * A CodeBlock: a block of code.
 * @param {Omit<Types.CodeBlockElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CodeBlockElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a CodeBlock, naming the field.
 */
export function CodeBlock(fields) {
  return /** @type {Types.CodeBlockElement} */ (build("CodeBlock", fields));
}

/**
 * A Label: a short text that names or states one thing.
 * @param {Omit<Types.LabelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LabelElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Label, naming the field.
 */
export function Label(fields) {
  return /** @type {Types.LabelElement} */ (build("Label", fields));
}

/**
 * A Pill: a state word, with a glyph.
 * @param {Omit<Types.PillElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.PillElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Pill, naming the field.
 */
export function Pill(fields) {
  return /** @type {Types.PillElement} */ (build("Pill", fields));
}

/**
 * A Chip: a short fact.
 * @param {Omit<Types.ChipElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ChipElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Chip, naming the field.
 */
export function Chip(fields) {
  return /** @type {Types.ChipElement} */ (build("Chip", fields));
}

/**
 * A Badge: a short mark of text on what carries it.
 * @param {Omit<Types.BadgeElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BadgeElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Badge, naming the field.
 */
export function Badge(fields) {
  return /** @type {Types.BadgeElement} */ (build("Badge", fields));
}

/**
 * A Tag: a short text that classes what carries it.
 * @param {Omit<Types.TagElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TagElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Tag, naming the field.
 */
export function Tag(fields) {
  return /** @type {Types.TagElement} */ (build("Tag", fields));
}

/**
 * A CodeLabel: a short piece of code in a line of text.
 * @param {Omit<Types.CodeLabelElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.CodeLabelElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a CodeLabel, naming the field.
 */
export function CodeLabel(fields) {
  return /** @type {Types.CodeLabelElement} */ (build("CodeLabel", fields));
}

/**
 * A DualStatePill: a pill of two sides, each with its own state word.
 * @param {Omit<Types.DualStatePillElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.DualStatePillElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a DualStatePill, naming the field.
 */
export function DualStatePill(fields) {
  return /** @type {Types.DualStatePillElement} */ (build("DualStatePill", fields));
}

/**
 * A Bar: a bar of parts, each drawn at its value.
 * @param {Omit<Types.BarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.BarElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Bar, naming the field.
 */
export function Bar(fields) {
  return /** @type {Types.BarElement} */ (build("Bar", fields));
}

/**
 * A ShareBar: a bar of parts, each drawn at its share of the total.
 * @param {Omit<Types.ShareBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ShareBarElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a ShareBar, naming the field.
 */
export function ShareBar(fields) {
  return /** @type {Types.ShareBarElement} */ (build("ShareBar", fields));
}

/**
 * A SlotBar: a bar of a fixed number of slots; it holds no more slots than its max.
 * @param {Omit<Types.SlotBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.SlotBarElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a SlotBar, naming the field.
 */
export function SlotBar(fields) {
  return /** @type {Types.SlotBarElement} */ (build("SlotBar", fields));
}

/**
 * A StatBar: a value out of a total; the value is not above the total.
 * @param {Omit<Types.StatBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.StatBarElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a StatBar, naming the field.
 */
export function StatBar(fields) {
  return /** @type {Types.StatBarElement} */ (build("StatBar", fields));
}

/**
 * A StepBar: the steps of one thing, in order.
 * @param {Omit<Types.StepBarElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.StepBarElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a StepBar, naming the field.
 */
export function StepBar(fields) {
  return /** @type {Types.StepBarElement} */ (build("StepBar", fields));
}

/**
 * A Timeline: spans of time, in order.
 * @param {Omit<Types.TimelineElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.TimelineElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Timeline, naming the field.
 */
export function Timeline(fields) {
  return /** @type {Types.TimelineElement} */ (build("Timeline", fields));
}

/**
 * A Legend: the meaning of the tones and Lines beside it.
 * @param {Omit<Types.LegendElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.LegendElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Legend, naming the field.
 */
export function Legend(fields) {
  return /** @type {Types.LegendElement} */ (build("Legend", fields));
}

/**
 * A Switch: a control of two positions, with what it shows in each.
 * @param {Omit<Types.SwitchElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.SwitchElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Switch, naming the field.
 */
export function Switch(fields) {
  return /** @type {Types.SwitchElement} */ (build("Switch", fields));
}

/**
 * A Button: a control that carries an action.
 * @param {Omit<Types.ButtonElement, "kind">} fields  its fields, as the document writes them
 * @returns {Types.ButtonElement}  a frozen plain value in the writer's form
 * @throws {TypeError} for an argument that breaks the form of a Button, naming the field.
 */
export function Button(fields) {
  return /** @type {Types.ButtonElement} */ (build("Button", fields));
}
