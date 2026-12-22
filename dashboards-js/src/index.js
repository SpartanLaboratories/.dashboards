// The entry point of @spartanlaboratories/dashboards, module 1 of the dashboards: the package's one exported path.
//
// It exports the Elements system: one constructor for each of the 31 kinds of element, the 7 marks, the 7 actions
// and the 4 placements, and boardElements for the top level of a board-elements/1 document, each returning a frozen
// plain value in the form a writer of the contract writes; and validate, which reads a board-elements/1 document as a
// reader of the contract reads it and returns its problems. It exports the Board kinds system: the registry of board
// kinds, an immutable value the package ships with no kind, the functions that add a kind to a registry and find one
// in it, and the builders of the outcome a kind's code returns and of a rule problem it reports.
//
// Every export is pure: none reads a file, the clock or the network, and none keeps state between calls. The
// constructors, validate and the forms of a tree and of a problem are closed: plain immutable values in and out. The
// registry is open: a kind of board is added to it. All of it is experimental until module 1's first release, as the
// contract it writes is. Nothing else of src/ is reachable from outside the package.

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

/** @typedef {import("./elements/types.js").Tree} Tree */
/** @typedef {import("./elements/types.js").BoardElement} BoardElement */
/** @typedef {import("./elements/types.js").Mark} Mark */
/** @typedef {import("./elements/types.js").Action} Action */
/** @typedef {import("./elements/types.js").Placement} Placement */
/** @typedef {import("./elements/types.js").Tone} Tone */
/** @typedef {import("./elements/types.js").TextRole} TextRole */
/** @typedef {import("./elements/types.js").State} State */
/** @typedef {import("./elements/types.js").Corners} Corners */
/** @typedef {import("./elements/types.js").Heads} Heads */
/** @typedef {import("./elements/types.js").StepStatus} StepStatus */
/** @typedef {import("./elements/types.js").Point} Point */
/** @typedef {import("./elements/types.js").Extent} Extent */
/** @typedef {import("./elements/types.js").Part} Part */
/** @typedef {import("./elements/types.js").Slot} Slot */
/** @typedef {import("./elements/types.js").Step} Step */
/** @typedef {import("./elements/types.js").PillSide} PillSide */
/** @typedef {import("./elements/types.js").InspectorEntry} InspectorEntry */
/** @typedef {import("./elements/types.js").RingMark} RingMark */
/** @typedef {import("./elements/types.js").PulseMark} PulseMark */
/** @typedef {import("./elements/types.js").RingPulseMark} RingPulseMark */
/** @typedef {import("./elements/types.js").FillPulseMark} FillPulseMark */
/** @typedef {import("./elements/types.js").FullPulseMark} FullPulseMark */
/** @typedef {import("./elements/types.js").ArrowMark} ArrowMark */
/** @typedef {import("./elements/types.js").TracerMark} TracerMark */
/** @typedef {import("./elements/types.js").SelectAction} SelectAction */
/** @typedef {import("./elements/types.js").ShowTabAction} ShowTabAction */
/** @typedef {import("./elements/types.js").ToggleAction} ToggleAction */
/** @typedef {import("./elements/types.js").SetSwitchAction} SetSwitchAction */
/** @typedef {import("./elements/types.js").OpenBoardAction} OpenBoardAction */
/** @typedef {import("./elements/types.js").OpenLinkAction} OpenLinkAction */
/** @typedef {import("./elements/types.js").OpenFileAction} OpenFileAction */
/** @typedef {import("./elements/types.js").ColumnPlacement} ColumnPlacement */
/** @typedef {import("./elements/types.js").WrapPlacement} WrapPlacement */
/** @typedef {import("./elements/types.js").GridPlacement} GridPlacement */
/** @typedef {import("./elements/types.js").CanvasPlacement} CanvasPlacement */
/** @typedef {import("./elements/types.js").BoxElement} BoxElement */
/** @typedef {import("./elements/types.js").TextElement} TextElement */
/** @typedef {import("./elements/types.js").ImageElement} ImageElement */
/** @typedef {import("./elements/types.js").LineElement} LineElement */
/** @typedef {import("./elements/types.js").GroupElement} GroupElement */
/** @typedef {import("./elements/types.js").PanelElement} PanelElement */
/** @typedef {import("./elements/types.js").CardElement} CardElement */
/** @typedef {import("./elements/types.js").TextBoardElement} TextBoardElement */
/** @typedef {import("./elements/types.js").CellElement} CellElement */
/** @typedef {import("./elements/types.js").RowElement} RowElement */
/** @typedef {import("./elements/types.js").OrbitElement} OrbitElement */
/** @typedef {import("./elements/types.js").TabElement} TabElement */
/** @typedef {import("./elements/types.js").DisclosureElement} DisclosureElement */
/** @typedef {import("./elements/types.js").TileElement} TileElement */
/** @typedef {import("./elements/types.js").CodeBlockElement} CodeBlockElement */
/** @typedef {import("./elements/types.js").LabelElement} LabelElement */
/** @typedef {import("./elements/types.js").PillElement} PillElement */
/** @typedef {import("./elements/types.js").ChipElement} ChipElement */
/** @typedef {import("./elements/types.js").BadgeElement} BadgeElement */
/** @typedef {import("./elements/types.js").TagElement} TagElement */
/** @typedef {import("./elements/types.js").CodeLabelElement} CodeLabelElement */
/** @typedef {import("./elements/types.js").DualStatePillElement} DualStatePillElement */
/** @typedef {import("./elements/types.js").BarElement} BarElement */
/** @typedef {import("./elements/types.js").ShareBarElement} ShareBarElement */
/** @typedef {import("./elements/types.js").SlotBarElement} SlotBarElement */
/** @typedef {import("./elements/types.js").StatBarElement} StatBarElement */
/** @typedef {import("./elements/types.js").StepBarElement} StepBarElement */
/** @typedef {import("./elements/types.js").TimelineElement} TimelineElement */
/** @typedef {import("./elements/types.js").LegendElement} LegendElement */
/** @typedef {import("./elements/types.js").SwitchElement} SwitchElement */
/** @typedef {import("./elements/types.js").ButtonElement} ButtonElement */
/** @typedef {import("./elements/types.js").Problem} Problem */
/** @typedef {import("./elements/types.js").SchemaProblem} SchemaProblem */
/** @typedef {import("./elements/types.js").RuleProblem} RuleProblem */
/** @typedef {import("./kinds/types.js").BoardKindId} BoardKindId */
/** @typedef {import("./kinds/types.js").BoardKind} BoardKind */
/** @typedef {import("./kinds/types.js").BoardKinds} BoardKinds */
/**
 * @template T
 * @typedef {import("./kinds/types.js").Outcome<T>} Outcome
 */
