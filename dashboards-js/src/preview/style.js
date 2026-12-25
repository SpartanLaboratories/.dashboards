// The stylesheet of the preview's page: every tone as one class, whose colour the browser picks for a light or a dark
// theme, and the rules that draw each kind's box, bars, placements, Orbits, marks and connectors. It names no address,
// so the page needs nothing else, and a rule that moves anything stands under the reduced-motion query. It is one
// frozen string.
import { TONE_COLOURS } from "./palette.js";

/** @import { Tone } from "../elements/types.js" */

// The value of each tone, by its name: its colour in the light theme and in the dark one.
const COLOURS = new Map(TONE_COLOURS.map(({ name, light, dark }) => [name, `light-dark(${light}, ${dark})`]));

/**
 * A tone's colour in both themes, as a value of CSS.
 * @param {Tone} name
 * @returns {string}
 */
const colour = (name) => /** @type {string} */ (COLOURS.get(name));

// The colours: those the page's own parts take, by what they are for, and a class for each tone.
const PALETTE = `:root {
  color-scheme: light dark;
  --ink: ${colour("plain")};
  --ground: ${colour("background")};
  --surface: ${colour("surface")};
  --faint: ${colour("neutral")};
  --accent: ${colour("accent")};
}
${TONE_COLOURS.map(({ name }) => `.t-${name} { --tone: ${colour(name)}; }`).join("\n")}
`;

// The rules that draw the page, whose colours are the palette's.
const RULES = `
/* On paper the light theme's colours, whatever the viewer's: a printer leaves the page's dark ground out. */
@media print { :root { color-scheme: light; } }

* { box-sizing: border-box; }
body { margin: 0; padding: 1rem; color: var(--ink); background: var(--ground); font: 1rem/1.4 system-ui, sans-serif; }
h1, h2, h3 { margin: 1rem 0 .5rem; line-height: 1.2; }
h1 { font-size: 1.6rem; }
h2 { font-size: 1.1rem; }
h3 { font-size: 1rem; }
section > section { margin: .5rem 0; padding-left: .75rem; border-left: 2px solid var(--faint); }
label { margin-left: .4rem; }
a { color: inherit; }
:target { outline: 3px solid var(--accent); outline-offset: 3px; }
bdi { white-space: pre-wrap; overflow-wrap: anywhere; }
/* An empty text still takes a line, as high as any other. */
bdi:empty::before { content: "\\200B"; }
code { font-family: ui-monospace, monospace; font-size: .9em; }
.ch { padding: 0 .2em; border: 1px solid; font: .75em ui-monospace, monospace; }
.said { font-size: .8rem; font-style: italic; }

/*
 * The sheet, with room at its right for an arc; the probe, one em wide; and the overlay of the connectors, as large as
 * the sheet and, by the measures the page's script gives it, as the ends that a canvas puts outside the sheet ask.
 */
#sheet { position: relative; display: flow-root; min-width: min-content; padding-right: 64px; }
#probe { position: absolute; visibility: hidden; width: 1em; height: 1em; }
#wires {
  display: none; position: absolute; z-index: 1; top: 0; left: 0;
  width: 100%; min-width: var(--w); height: 100%; min-height: var(--h);
  overflow: visible; pointer-events: none; user-select: none; -webkit-user-select: none;
}
.wire { color: var(--tone); }
.line { fill: none; stroke: currentcolor; stroke-width: 1.5; }
.head { fill: currentcolor; }
.wire text {
  fill: var(--ink); font: .75rem system-ui, sans-serif;
  paint-order: stroke; stroke: var(--ground); stroke-width: 4px; stroke-linejoin: round;
}

/* An element: its box, and what is said of it, under the box of one that holds no others. */
.el { margin: .4rem 0; }
.leaf { width: fit-content; max-width: 100%; }
.broad { width: auto; }
.leaf > .box { width: fit-content; max-width: 100%; }
.broad > .box { width: auto; }
.box { position: relative; border: 1px solid transparent; }
.planned { border: 1px dashed var(--tone); }
.title { font-weight: 600; }
.notes { font-size: .8rem; }
.leaf > .notes { width: max-content; max-width: 16rem; }
.fact { display: none; font-size: .75rem; }
#facts:checked ~ #sheet .fact { display: inline; }
#facts:checked ~ #sheet .k-group { outline: 1px dotted var(--faint); }
.body > .el:last-child:not(.marked) { margin-bottom: 0; }

/* The kinds. */
.k-panel, .k-card, .k-textboard, .k-cell, .k-row, .k-orbit, .k-tab, .k-disclosure, .k-tile, .k-codeblock, .k-label,
.k-pill, .k-chip, .k-badge, .k-codelabel, .k-dualstatepill, .k-bar, .k-sharebar, .k-slotbar, .k-statbar, .k-stepbar,
.k-timeline, .k-legend, .k-switch, .k-button, .k-image, .k-unknown {
  padding: .3rem .6rem; border-color: var(--tone); border-radius: .3rem; background: var(--surface);
}
.tinted {
  padding: .5rem; border-color: var(--tone); border-radius: .3rem;
  background: color-mix(in srgb, var(--tone) 15%, var(--surface));
}
.leaf > .k-box { width: 1.25rem; height: 1.25rem; border-color: var(--ink); background: var(--tone); }
.c-rounded { border-radius: .3rem; }
.c-round { border-radius: 50%; }
.k-image { min-width: 8rem; min-height: 4rem; padding: 0; border-style: double; border-width: 3px; }
.k-image.planned { border-style: dashed; }
.k-text.toned, .k-tag.toned { border-bottom: 2px solid var(--tone); }
.k-line { border: 0; }
.k-line svg { display: block; overflow: visible; color: var(--tone); }
.k-line.planned .line { stroke-dasharray: 4 3; }
.k-tab { border-top-width: 4px; }
.k-codeblock code { display: block; }
.k-label { padding: 0 .3rem; }
.k-pill, .k-dualstatepill { padding: 0 .6rem; border-radius: 1rem; }
.k-pill, .k-badge { background: color-mix(in srgb, var(--tone) 15%, var(--surface)); }
.k-chip { padding: 0 .4rem; }
.k-badge { min-width: 1.5rem; padding: 0 .3rem; border-radius: 1rem; font-size: .8rem; text-align: center; }
.k-tag { font-size: .8rem; }
.k-codelabel { padding: 0 .3rem; border-radius: .2rem; background: var(--ground); }
.k-dualstatepill { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding: 0; }
.half { padding: 0 .6rem; border-radius: 1rem 0 0 1rem; background: color-mix(in srgb, var(--tone) 15%, transparent); }
.half + .half { border-left: 1px solid var(--tone); border-radius: 0 1rem 1rem 0; }
.k-button { padding: .2rem .8rem; border-width: 2px; font-weight: 600; }
.k-unknown { border-style: dotted; }
.r-title { font-size: 1.5rem; font-weight: 700; }
.r-heading { font-size: 1.2rem; font-weight: 600; }
.r-label { font-size: .9rem; font-weight: 600; }
.r-caption { font-size: .8rem; }
.r-figure { font-size: 1.75rem; font-weight: 700; }
.r-code { font-family: ui-monospace, monospace; font-size: .9rem; }
.slide {
  display: inline-block; vertical-align: middle; width: 2rem; height: 1rem; padding: 1px;
  border: 1px solid var(--ink); border-radius: 1rem;
}
.slide > span { display: block; width: .8rem; height: 100%; border-radius: 1rem; background: var(--ink); }
.slide.on > span { margin-left: auto; }
.side { margin: .4rem 0; padding-left: .6rem; border-left: 2px solid var(--faint); }

/* Bars. */
.strip { display: flex; max-width: 40rem; height: 1rem; border: 1px solid var(--faint); }
.part { min-width: 0; background: var(--tone); }
.part + .part { border-left: 1px solid var(--surface); }
.slots { flex-wrap: wrap; gap: 2px; height: auto; border: 0; }
.slots > .part { width: 1rem; height: 1rem; border: 1px solid var(--ink); }
.slots > .none { border: 1px dashed var(--faint); background: none; }
.entries { display: flex; flex-wrap: wrap; gap: 0 1rem; font-size: .85rem; }
.swatch { display: inline-block; width: .7rem; height: .7rem; border: 1px solid var(--ink); background: var(--tone); }
.steps { display: flex; flex-wrap: wrap; gap: .2rem; }
.step { position: relative; isolation: isolate; min-width: 6rem; padding: .2rem 1.4rem; }
.step > svg { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; }
.step path { fill: var(--surface); stroke: var(--tone); vector-effect: non-scaling-stroke; }
.s-done path { fill: color-mix(in srgb, var(--tone) 35%, var(--surface)); }
.s-current { font-weight: 700; }
.s-current path { stroke-width: 3; }
.s-todo path { stroke-dasharray: 4 3; }

/* Placements. */
.wrap { display: flex; flex-wrap: wrap; gap: .4rem; align-items: baseline; }
.cells { display: flex; flex-wrap: wrap; gap: .4rem; }
.wrap > .el, .cells > .el, .grid > .el, .at > .el { margin: 0; }
.k-row { display: flex; flex-wrap: wrap; gap: .3rem 1rem; }
.grid {
  display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: .4rem; min-width: calc(var(--n) * 6rem);
}
.canvas { position: relative; outline: 1px dotted var(--faint); }
.k-group:not(.planned, .tinted):has(> .canvas) { width: fit-content; border: 1px dotted var(--faint); }
.at { width: max-content; min-width: min-content; max-width: 20rem; }
.canvas > .at { position: absolute; }
.sized { width: var(--w); min-width: 0; max-width: none; }
.sized > .leaf, .sized > .el.box { width: 100%; }
.sized > .leaf > .box { width: 100%; min-width: 0; height: auto; }
.sized > .leaf > .box, .sized > .el.box { min-height: var(--h); padding-block: 0; }

/* An Orbit: a list, and on a screen, once the script has measured it, circles round its centre. */
.centre { width: max-content; max-width: 16rem; font-weight: 600; }
.track {
  position: relative; margin: .4rem 0; padding-left: .6rem;
  border: 1px dotted var(--faint); border-left: 2px solid var(--tone);
}
.track.planned { border-style: dashed; border-color: var(--tone); }
.track > .at { max-width: 16rem; margin: .4rem 0; background: var(--surface); }
@media screen {
  #wires[data-drawn] { display: block; }
  [data-placed] { position: relative; isolation: isolate; width: var(--w); height: var(--h); }
  [data-placed] > .centre { position: absolute; left: var(--x); top: var(--y); }
  [data-placed] > .track {
    position: absolute; z-index: calc(-1 * var(--i)); left: var(--x); top: var(--y); width: var(--d); height: var(--d);
    margin: 0; padding: 0; border: 1px solid var(--tone); border-radius: 50%; pointer-events: none;
  }
  [data-placed] > .track.planned { border-style: dashed; }
  [data-placed] > .track > .at {
    position: absolute; left: calc(var(--x) - 1px); top: calc(var(--y) - 1px); margin: 0; pointer-events: auto;
  }
}

/*
 * What a connector joins, on a screen, where the script has marked it. A Group, a Text and a Tag have no edge of their
 * own unless they are planned, or a Group has a ground: each is given a faint one, and a Group is made no wider than
 * what it holds, with room round that, so that its edge is told from those in it.
 */
@media screen {
  [data-joined]:where(:is(.k-group, .k-text, .k-tag):not(.planned, .tinted)) { border: 1px dotted var(--faint); }
  [data-joined]:where(.k-group:not(.planned, .tinted, :has(> .canvas))) { width: fit-content; padding: .3rem; }
}

/* Marks: rings one outside another, and a fill behind the words. On a canvas a box stands where its place says. */
.marked { isolation: isolate; }
.el.marked, .leaf > .marked { margin: .8rem .4rem; }
.canvas > .at > .marked, .canvas > .at > .leaf > .marked { margin: 0; }
.mark { position: absolute; border-radius: inherit; pointer-events: none; }
.ring { inset: calc(-5px - 4px * var(--n)); border: 2px solid var(--tone); }
.fill { z-index: -1; inset: 0; background: var(--tone); }
.ring.pulse { opacity: .5; }
.fill.pulse { opacity: .15; }
@media (prefers-reduced-motion: no-preference) {
  .ring.pulse { animation: breathe 3s ease-in-out infinite; }
  .fill.pulse { animation: tint 3s ease-in-out infinite; }
}
@keyframes breathe { 0%, 100% { opacity: .15; } 50% { opacity: .85; } }
@keyframes tint { 0%, 100% { opacity: .05; } 50% { opacity: .25; } }

/* Where the system puts its own colours in place of the page's, an SVG keeps the page's: its parts are given the
   system's here. */
@media (forced-colors: active) {
  #wires .wire, .k-line svg { color: CanvasText; }
  #wires text { fill: CanvasText; stroke: Canvas; }
  .steps .step path { fill: Canvas; stroke: CanvasText; }
}
`;

/** The stylesheet, from the first rule to the last line feed. */
export const STYLE = PALETTE + RULES;
