// Holds src/preview/style.js to what the page promises of its styles: nothing fetched, a colour for every tone, no
// motion where the viewer asks for less, the overlay, the circles of an Orbit and the edge of what a connector joins on
// a screen alone, no connector cut off, each part that the page's script places standing where its measures say, each
// edge that the script finds drawn where it takes it to be, one for every kind that a connector joins, no link kept
// from the pointer by a line or a circle over it, the facts shown by the checkbox alone, a stated size that no rule of
// a kind overrides, and the system's own colours where it forces them.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ELEMENT_KINDS, TONES } from "../../../src/elements/names.js";
import { STYLE } from "../../../src/preview/style.js";

/**
 * A rule of a stylesheet: its selector, its declarations, and the at-rules it stands in, outermost first.
 * @typedef {{ readonly selector: string; readonly body: string; readonly within: readonly string[] }} Rule
 */

/**
 * The rules of a stylesheet, its comments taken out.
 * @param {string} css
 * @returns {readonly Rule[]}
 */
function rulesOf(css) {
  /** @type {Rule[]} */
  const rules = [];
  /** @type {string[]} */
  const open = [];
  //language=RegExp
  let rest = css.replaceAll(/\/\*[\s\S]*?\*\//gu, "");
  //language=RegExp
  for (let next = /[{}]/u.exec(rest); next !== null; next = /[{}]/u.exec(rest)) {
    const before = rest.slice(0, next.index).trim();
    rest = rest.slice(next.index + 1);
    if (next[0] === "}") {
      assert.equal(before, "", "only rules stand in an at-rule");
      assert.notEqual(open.pop(), undefined, "a brace closes one that is open");
    } else if (before.startsWith("@")) {
      open.push(before);
    } else {
      const end = rest.indexOf("}");
      rules.push({ selector: before, body: rest.slice(0, end).trim(), within: [...open] });
      rest = rest.slice(end + 1);
    }
  }
  assert.deepEqual([open, rest.trim()], [[], ""], "every brace is closed");
  return rules;
}

const RULES = rulesOf(STYLE);

/**
 * Holds the one rule of a selector, which stands in these at-rules alone, to these declarations, whatever others it
 * has.
 * @param {readonly string[]} within
 * @param {string} selector
 * @param {readonly string[]} declarations
 */
function holdRuleIn(within, selector, ...declarations) {
  const [rule, ...others] = RULES.filter((one) => one.selector === selector);
  assert.ok(rule !== undefined && others.length === 0, selector);
  assert.deepEqual(rule.within, within, selector);
  const own = rule.body.split(";").map((declaration) => declaration.trim());
  assert.deepEqual(declarations.filter((declaration) => !own.includes(declaration)), [], selector);
}

/**
 * Holds the one rule of a selector, which stands in no at-rule, to these declarations, whatever others it has.
 * @param {string} selector
 * @param {readonly string[]} declarations
 */
function holdRule(selector, ...declarations) {
  holdRuleIn([], selector, ...declarations);
}

describe("src/preview/style.js", () => {
  it("names no address, no import and no font, and holds nothing that ends a style element", () => {
    //language=RegExp
    assert.doesNotMatch(STYLE, /url\(|@import|@font-face|</iu);
  });

  it("gives every tone its class, with a colour for each theme", () => {
    for (const name of TONES) {
      const rule = RULES.find(({ selector }) => selector === `.t-${name}`);
      //language=RegExp
      assert.match(String(rule?.body), /^--tone: light-dark\(#[0-9a-f]{6}, #[0-9a-f]{6}\);$/u, name);
      assert.deepEqual(rule?.within, []);
    }
  });

  it("moves nothing where the viewer asks for reduced motion", () => {
    //language=RegExp
    const moving = RULES.filter(({ body }) => /\b(?:animation|transition)\b/u.test(body));
    assert.ok(moving.length > 0);
    for (const { selector, within } of moving) {
      assert.deepEqual(within, ["@media (prefers-reduced-motion: no-preference)"], selector);
    }
  });

  it("shows the overlay, places an Orbit's items, and draws for what a connector joins, on a screen alone", () => {
    for (const part of ["#wires[data-drawn]", "[data-placed]", "[data-joined]"]) {
      const rules = RULES.filter(({ selector }) => selector.includes(part));
      assert.ok(rules.length > 0, part);
      for (const { selector, within } of rules) {
        assert.deepEqual(within, ["@media screen"], selector);
      }
    }
    holdRule("#wires", "display: none");
    holdRuleIn(["@media screen"], "#wires[data-drawn]", "display: block");
  });

  it("shows the facts, and the outline of a Group, while the checkbox is ticked and not before", () => {
    holdRule(".fact", "display: none");
    holdRule("#facts:checked ~ #sheet .fact", "display: inline");
    holdRule("#facts:checked ~ #sheet .k-group", "outline: 1px dotted var(--faint)");
  });

  it("cuts no connector off, wherever its ends stand, and keeps room for an arc at the sheet's side", () => {
    holdRule("#wires", "min-width: var(--w)", "min-height: var(--h)", "overflow: visible");
    // The room the page's script counts at the right of an end.
    holdRule("#sheet", "padding-right: 64px");
  });

  it("stands the overlay over the sheet from its corner, and measures an em of the page's text", () => {
    holdRule("#sheet", "position: relative");
    holdRule("#wires", "position: absolute", "z-index: 1", "top: 0", "left: 0");
    // An element of a line of text has no width of its own.
    holdRule("#probe", "position: absolute", "width: 1em");
  });

  it("draws a connector as a line and a head of its tone, with nothing else filled, its text in the page's ink", () => {
    holdRule(".wire", "color: var(--tone)");
    holdRule(".line", "fill: none", "stroke: currentcolor");
    holdRule(".head", "fill: currentcolor");
    holdRule(".wire text", "fill: var(--ink)");
  });

  it("stands a child of a canvas, and an Orbit's centre, its circles and its items, where their places say", () => {
    holdRule(".canvas", "position: relative");
    holdRule(".canvas > .at", "position: absolute");
    holdRule(".wrap > .el, .cells > .el, .grid > .el, .at > .el", "margin: 0");
    holdRule(".canvas > .at > .marked, .canvas > .at > .leaf > .marked", "margin: 0");
    const place = ["position: absolute", "left: var(--x)", "top: var(--y)"];
    holdRuleIn(["@media screen"], "[data-placed]", "position: relative");
    holdRuleIn(["@media screen"], "[data-placed] > .centre", ...place);
    // An item is placed from the corner of its circle's box, and what it is laid out in begins inside the border.
    holdRuleIn(["@media screen"], "[data-placed] > .track", ...place, "margin: 0", "border: 1px solid var(--tone)");
    const inside = ["position: absolute", "left: calc(var(--x) - 1px)", "top: calc(var(--y) - 1px)", "margin: 0"];
    holdRuleIn(["@media screen"], "[data-placed] > .track > .at", ...inside);
    // A mark is placed from the sides of the box, or of the listed circle, it is of.
    holdRule(".box", "position: relative");
    holdRule(".track", "position: relative");
    holdRule(".mark", "position: absolute");
  });

  it("makes an Orbit and its circles as large as the script has them, and what is on them as large as it holds", () => {
    holdRule("*", "box-sizing: border-box");
    holdRuleIn(["@media screen"], "[data-placed]", "width: var(--w)", "height: var(--h)");
    holdRuleIn(["@media screen"], "[data-placed] > .track", "width: var(--d)", "height: var(--d)");
    // By the words and the elements in it, and never by the circle, whose size the script takes from it.
    holdRule(".centre", "width: max-content");
    holdRule(".at", "width: max-content", "min-width: min-content");
  });

  it("keeps no link from the pointer by a line, a mark or a circle, an outer circle under those inside it", () => {
    holdRule("#wires", "pointer-events: none");
    holdRule(".mark", "pointer-events: none");
    holdRuleIn(["@media screen"], "[data-placed] > .track", "pointer-events: none", "z-index: calc(-1 * var(--i))");
    // None is under the ground of the Orbit itself.
    holdRuleIn(["@media screen"], "[data-placed]", "isolation: isolate");
  });

  it("gives an Orbit's items their links back, over the circles that take none", () => {
    holdRuleIn(["@media screen"], "[data-placed] > .track > .at", "pointer-events: auto");
  });

  it("draws an ellipse, a pill, a circle, a chevron and a Line where the page's script takes them to be", () => {
    holdRule(".c-round", "border-radius: 50%");
    holdRuleIn(["@media screen"], "[data-placed] > .track", "border-radius: 50%");
    // A pill's corners go by the size of the page's text, which the probe measures.
    holdRule("body", "font: 1rem/1.4 system-ui, sans-serif");
    holdRule(".k-pill, .k-dualstatepill", "border-radius: 1rem");
    holdRule(".k-badge", "border-radius: 1rem");
    holdRule(".step", "position: relative", "isolation: isolate");
    holdRule(".step > svg", "position: absolute", "z-index: -1", "inset: 0", "width: 100%", "height: 100%");
    holdRule(".k-line", "border: 0");
    holdRule(".k-line svg", "display: block", "overflow: visible");
  });

  it("draws an edge round the box of a Group on a canvas, no wider than what it holds, and of a listed track", () => {
    holdRule(".k-group:not(.planned, .tinted):has(> .canvas)", "width: fit-content", "border: 1px dotted var(--faint)");
    holdRule(".track", "border: 1px dotted var(--faint)", "border-left: 2px solid var(--tone)");
    holdRule(".track.planned", "border-style: dashed", "border-color: var(--tone)");
  });

  it("draws an edge round a Group, a Text or a Tag with none that a connector joins, close round such a Group", () => {
    const edge = "[data-joined]:where(:is(.k-group, .k-text, .k-tag):not(.planned, .tinted))";
    holdRuleIn(["@media screen"], edge, "border: 1px dotted var(--faint)");
    // As wide as what it holds, with room between its edge and theirs.
    const close = "[data-joined]:where(.k-group:not(.planned, .tinted, :has(> .canvas)))";
    holdRuleIn(["@media screen"], close, "width: fit-content", "padding: .3rem");
  });

  it("draws an edge for every kind that a connector may join, and for what is planned or has a ground", () => {
    const [edged, ...others] = RULES.filter(({ selector }) => selector.startsWith(".k-panel,"));
    assert.ok(edged !== undefined && others.length === 0);
    holdRule(".box", "border: 1px solid transparent");
    holdRule(edged.selector, "border-color: var(--tone)");
    holdRule(".leaf > .k-box", "border-color: var(--ink)");
    holdRule(".planned", "border: 1px dashed var(--tone)");
    holdRule(".tinted", "border-color: var(--tone)");
    // Of rules that weigh the same the last is taken: that of every box, whose edge is not seen, is before the others.
    const starts = [".box", ".planned", ".tinted", ".k-panel,", "[data-joined]"];
    const places = starts.map((start) => RULES.findIndex(({ selector }) => selector.startsWith(start)));
    assert.equal(Math.min(...places), places[0]);
    // A Line is met at a point of its own path; a Group, a Text and a Tag have the edge of what is joined.
    //language=RegExp
    const drawn = [...edged.selector.split(/,\s+/u), ".k-box", ".k-line", ".k-group", ".k-text", ".k-tag"];
    const kinds = [...ELEMENT_KINDS, "Unknown"].map((kind) => `.k-${kind.toLowerCase()}`);
    assert.deepEqual(drawn.toSorted(), kinds.toSorted());
    // No other rule of a kind takes the edge away but that of a Line, which has no box to draw one round.
    //language=RegExp
    const none = /(?<![\w.#-])(?:0(?:[a-z]+)?|none|hidden|transparent)(?![\w.%-])/u;
    const away = (/** @type {string} */ body) =>
      //language=RegExp
      body.split(";").some((one) => /^\s*border(?!-radius)/u.test(one) && none.test(one.slice(one.indexOf(":"))));
    const bare = RULES.filter(({ selector, body }) => selector.includes(".k-") && away(body));
    assert.deepEqual(bare.map(({ selector }) => selector), [".k-line"]);
  });

  it("outlines the element a link has gone to", () => {
    holdRule(":target", "outline: 3px solid var(--accent)");
  });

  it("draws a box as wide as it is stated, whatever the least width of its kind", () => {
    holdRule(".sized", "width: var(--w)", "min-width: 0", "max-width: none");
    holdRule(".sized > .leaf, .sized > .el.box", "width: 100%");
    holdRule(".sized > .leaf > .box", "width: 100%", "min-width: 0");
    // Of two rules of one weight the later is taken: a Group on a canvas that has a stated size is as wide as that.
    const [canvas = -1, stated = -1] = [
      ".k-group:not(.planned, .tinted):has(> .canvas)",
      ".sized > .leaf, .sized > .el.box",
    ].map((selector) => RULES.findIndex((rule) => rule.selector === selector));
    assert.ok(canvas < stated);
  });

  it("draws a box at least as high as it is stated, with no room of its own above and below, nor in an Image", () => {
    holdRule(".sized > .leaf > .box, .sized > .el.box", "min-height: var(--h)", "padding-block: 0");
    holdRule(".sized > .leaf > .box", "height: auto");
    holdRule(".k-image", "padding: 0");
  });

  it("gives lines, heads, their texts and chevrons the system's own colours where it forces them", () => {
    const within = ["@media (forced-colors: active)"];
    assert.deepEqual(RULES.filter((rule) => rule.within.some((at) => at.includes("forced-colors"))), [
      { selector: "#wires .wire, .k-line svg", body: "color: CanvasText;", within },
      { selector: "#wires text", body: "fill: CanvasText; stroke: Canvas;", within },
      { selector: ".steps .step path", body: "fill: Canvas; stroke: CanvasText;", within },
    ]);
  });

  it("prints in the light theme's colours", () => {
    const paper = RULES.filter(({ within }) => within.includes("@media print"));
    assert.deepEqual(paper, [{ selector: ":root", body: "color-scheme: light;", within: ["@media print"] }]);
  });
});
