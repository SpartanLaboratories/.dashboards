// The entry point of @spartanlaboratories/dashboards, module 1 of the dashboards: the package's one exported path.
//
// It exports the Elements system: one constructor for each of the 31 kinds of element, the 7 marks, the 7 actions
// and the 4 placements, and boardElements for the top level of a board-elements/1 document, each returning a frozen
// plain value in the form a writer of the contract writes; and validate, which reads a board-elements/1 document as a
// reader of the contract reads it and returns its problems. It exports the Board kinds system: the registry of board
// kinds, an immutable value the package ships with three kinds, the repository work board, the org work board and the
// issue board, the functions that add a kind to a registry and find one in it, and the builders of the outcome a kind's
// code returns and of a rule problem it reports.
//
// Every export is pure: none reads a file, the clock or the network, and none keeps state between calls. The
// constructors, validate and the forms of a tree and of a problem are closed: plain immutable values in and out,
// Stable Core from this module's 1.0.0 and Experimental until then. The registry is open, since a kind of board is
// added to it, and the registry is Experimental, as the contract this module writes is. Before 1.0.0 a breaking change
// is a feature release. Nothing else of src/ is reachable from outside the package.

export {
  Badge,
  Bar,
  Box,
  Button,
  Card,
  Cell,
  Chip,
  CodeBlock,
  CodeLabel,
  Disclosure,
  DualStatePill,
  Group,
  Image,
  Label,
  Legend,
  Line,
  Orbit,
  Panel,
  Pill,
  Row,
  ShareBar,
  SlotBar,
  StatBar,
  StepBar,
  Switch,
  Tab,
  Tag,
  Text,
  TextBoard,
  Tile,
  Timeline,
} from "./elements/elements.js";
export { Arrow, FillPulse, FullPulse, Pulse, Ring, RingPulse, Tracer } from "./elements/marks.js";
export { openBoard, openFile, openLink, select, setSwitch, showTab, toggle } from "./elements/actions.js";
export { canvas, column, grid, wrap } from "./elements/placements.js";
export { boardElements } from "./elements/board.js";
export { validate } from "./elements/validate.js";
export { ruleProblem } from "./elements/problem.js";
export { addBoardKind, boardKindById, boardKindOfDocument, emptyBoardKinds } from "./kinds/registry.js";
export { boardKinds } from "./kinds/shipped.js";
export { failure, success } from "./kinds/outcome.js";

//region The tree and its unions
/**
 * A board-elements/1 document: one board as elements.
 * @typedef {import("./elements/types.js").Tree} Tree
 */
/**
 * An element of one of the 31 kinds.
 * @typedef {import("./elements/types.js").BoardElement} BoardElement
 */
/**
 * A mark of one of the 7 kinds, standing on an element.
 * @typedef {import("./elements/types.js").Mark} Mark
 */
/**
 * An action of one of the 7 kinds: what choosing an element does.
 * @typedef {import("./elements/types.js").Action} Action
 */
/**
 * A placement of one of the 4 kinds: how a Group places its children.
 * @typedef {import("./elements/types.js").Placement} Placement
 */
//endregion

//region Named values
/**
 * A tone name of the token sets.
 * @typedef {import("./elements/types.js").Tone} Tone
 */
/**
 * A text role name of the token sets, the role a Text is set in.
 * @typedef {import("./elements/types.js").TextRole} TextRole
 */
/**
 * A state name of the token sets: planned or live.
 * @typedef {import("./elements/types.js").State} State
 */
/**
 * The form of a Box's corners: square, rounded or round.
 * @typedef {import("./elements/types.js").Corners} Corners
 */
/**
 * The ends of a Line that carry a head: none, start, end or both.
 * @typedef {import("./elements/types.js").Heads} Heads
 */
/**
 * Where a step of a StepBar stands: done, current or todo.
 * @typedef {import("./elements/types.js").StepStatus} StepStatus
 */
//endregion

//region The forms that carry no kind
/**
 * A place on a canvas, or a point of a Line.
 * @typedef {import("./elements/types.js").Point} Point
 */
/**
 * A size on a canvas.
 * @typedef {import("./elements/types.js").Extent} Extent
 */
/**
 * A part of a Bar, a ShareBar or a Timeline.
 * @typedef {import("./elements/types.js").Part} Part
 */
/**
 * One outcome of a SlotBar.
 * @typedef {import("./elements/types.js").Slot} Slot
 */
/**
 * A step of a StepBar.
 * @typedef {import("./elements/types.js").Step} Step
 */
/**
 * A side of a DualStatePill.
 * @typedef {import("./elements/types.js").PillSide} PillSide
 */
/**
 * What the inspector shows for one selection key.
 * @typedef {import("./elements/types.js").InspectorEntry} InspectorEntry
 */
//endregion

//region Marks
/**
 * A Ring mark: a ring around the element it stands on.
 * @typedef {import("./elements/types.js").RingMark} RingMark
 */
/**
 * A Pulse mark: a pulse on the element it stands on.
 * @typedef {import("./elements/types.js").PulseMark} PulseMark
 */
/**
 * A RingPulse mark: a Pulse drawn as a ring.
 * @typedef {import("./elements/types.js").RingPulseMark} RingPulseMark
 */
/**
 * A FillPulse mark: a Pulse drawn as the fill.
 * @typedef {import("./elements/types.js").FillPulseMark} FillPulseMark
 */
/**
 * A FullPulse mark: a Pulse drawn as both the ring and the fill.
 * @typedef {import("./elements/types.js").FullPulseMark} FullPulseMark
 */
/**
 * An Arrow mark: an arrow to the element whose key is to.
 * @typedef {import("./elements/types.js").ArrowMark} ArrowMark
 */
/**
 * A Tracer mark: a line from a summary figure to what it was drawn from.
 * @typedef {import("./elements/types.js").TracerMark} TracerMark
 */
//endregion

//region Actions
/**
 * A select action: replaces the selection with its keys.
 * @typedef {import("./elements/types.js").SelectAction} SelectAction
 */
/**
 * A showTab action: shows a Tab.
 * @typedef {import("./elements/types.js").ShowTabAction} ShowTabAction
 */
/**
 * A toggle action: shows or hides a Disclosure's body.
 * @typedef {import("./elements/types.js").ToggleAction} ToggleAction
 */
/**
 * A setSwitch action: sets a Switch to a position.
 * @typedef {import("./elements/types.js").SetSwitchAction} SetSwitchAction
 */
/**
 * An openBoard action: opens a board.
 * @typedef {import("./elements/types.js").OpenBoardAction} OpenBoardAction
 */
/**
 * An openLink action: opens an https: or http: address.
 * @typedef {import("./elements/types.js").OpenLinkAction} OpenLinkAction
 */
/**
 * An openFile action: opens or names a file of the board's own repository.
 * @typedef {import("./elements/types.js").OpenFileAction} OpenFileAction
 */
//endregion

//region Placements
/**
 * A column placement: one child under another, a Group's default.
 * @typedef {import("./elements/types.js").ColumnPlacement} ColumnPlacement
 */
/**
 * A wrap placement: a wrapping line.
 * @typedef {import("./elements/types.js").WrapPlacement} WrapPlacement
 */
/**
 * A grid placement: a grid of columns.
 * @typedef {import("./elements/types.js").GridPlacement} GridPlacement
 */
/**
 * A canvas placement: a canvas of a set size.
 * @typedef {import("./elements/types.js").CanvasPlacement} CanvasPlacement
 */
//endregion

//region Elements
/**
 * A Box: a rectangle in its tone.
 * @typedef {import("./elements/types.js").BoxElement} BoxElement
 */
/**
 * A Text: a run of text, or a time.
 * @typedef {import("./elements/types.js").TextElement} TextElement
 */
/**
 * An Image: a picture.
 * @typedef {import("./elements/types.js").ImageElement} ImageElement
 */
/**
 * A Line: a line through its points.
 * @typedef {import("./elements/types.js").LineElement} LineElement
 */
/**
 * A Group: elements placed together.
 * @typedef {import("./elements/types.js").GroupElement} GroupElement
 */
/**
 * A Panel: a titled part of a board.
 * @typedef {import("./elements/types.js").PanelElement} PanelElement
 */
/**
 * A Card: a titled surface.
 * @typedef {import("./elements/types.js").CardElement} CardElement
 */
/**
 * A TextBoard: a surface of running text.
 * @typedef {import("./elements/types.js").TextBoardElement} TextBoardElement
 */
/**
 * A Cell: one cell of a Row.
 * @typedef {import("./elements/types.js").CellElement} CellElement
 */
/**
 * A Row: one subject with its Cells.
 * @typedef {import("./elements/types.js").RowElement} RowElement
 */
/**
 * An Orbit: items on tracks around a centre.
 * @typedef {import("./elements/types.js").OrbitElement} OrbitElement
 */
/**
 * A Tab: one of the bodies a tablist shows one at a time.
 * @typedef {import("./elements/types.js").TabElement} TabElement
 */
/**
 * A Disclosure: a heading that shows or hides its body.
 * @typedef {import("./elements/types.js").DisclosureElement} DisclosureElement
 */
/**
 * A Tile: a figure with its title.
 * @typedef {import("./elements/types.js").TileElement} TileElement
 */
/**
 * A CodeBlock: a block of code.
 * @typedef {import("./elements/types.js").CodeBlockElement} CodeBlockElement
 */
/**
 * A Label: a short text that names or states one thing.
 * @typedef {import("./elements/types.js").LabelElement} LabelElement
 */
/**
 * A Pill: a state word, with a glyph.
 * @typedef {import("./elements/types.js").PillElement} PillElement
 */
/**
 * A Chip: a short fact.
 * @typedef {import("./elements/types.js").ChipElement} ChipElement
 */
/**
 * A Badge: a short mark of text on what carries it.
 * @typedef {import("./elements/types.js").BadgeElement} BadgeElement
 */
/**
 * A Tag: a short text that classes what carries it.
 * @typedef {import("./elements/types.js").TagElement} TagElement
 */
/**
 * A CodeLabel: a short piece of code in a line of text.
 * @typedef {import("./elements/types.js").CodeLabelElement} CodeLabelElement
 */
/**
 * A DualStatePill: a pill of two sides, each with its own state word.
 * @typedef {import("./elements/types.js").DualStatePillElement} DualStatePillElement
 */
/**
 * A Bar: a bar of parts, each drawn at its value.
 * @typedef {import("./elements/types.js").BarElement} BarElement
 */
/**
 * A ShareBar: a bar of parts, each drawn at its share of the total.
 * @typedef {import("./elements/types.js").ShareBarElement} ShareBarElement
 */
/**
 * A SlotBar: a bar of a fixed number of slots.
 * @typedef {import("./elements/types.js").SlotBarElement} SlotBarElement
 */
/**
 * A StatBar: a value out of a total.
 * @typedef {import("./elements/types.js").StatBarElement} StatBarElement
 */
/**
 * A StepBar: the steps of one thing, in order.
 * @typedef {import("./elements/types.js").StepBarElement} StepBarElement
 */
/**
 * A Timeline: spans of time, in order.
 * @typedef {import("./elements/types.js").TimelineElement} TimelineElement
 */
/**
 * A Legend: the meaning of the tones and Lines beside it.
 * @typedef {import("./elements/types.js").LegendElement} LegendElement
 */
/**
 * A Switch: a control of two positions, with what it shows in each.
 * @typedef {import("./elements/types.js").SwitchElement} SwitchElement
 */
/**
 * A Button: a control that carries an action.
 * @typedef {import("./elements/types.js").ButtonElement} ButtonElement
 */
//endregion

//region Problems
/**
 * A problem of a document: a schema problem or a rule problem.
 * @typedef {import("./elements/types.js").Problem} Problem
 */
/**
 * A requirement of the schema that a document breaks.
 * @typedef {import("./elements/types.js").SchemaProblem} SchemaProblem
 */
/**
 * A break of a rule beyond the schema.
 * @typedef {import("./elements/types.js").RuleProblem} RuleProblem
 */
//endregion

//region Board kinds
/**
 * The id of a kind of board: plan-board, work-board or org-work-board.
 * @typedef {import("./kinds/types.js").BoardKindId} BoardKindId
 */
/**
 * A kind of board: its id, the schemas it reads and its code.
 * @typedef {import("./kinds/types.js").BoardKind} BoardKind
 */
/**
 * A registry of board kinds, never changed in place.
 * @typedef {import("./kinds/types.js").BoardKinds} BoardKinds
 */
/**
 * What a kind's code returns: its value, or the problems that kept it from one.
 * @template T
 * @typedef {import("./kinds/types.js").Outcome<T>} Outcome
 */
//endregion
