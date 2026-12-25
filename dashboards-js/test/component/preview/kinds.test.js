// Holds src/preview/kinds.js: the exact markup of one element of each kind, and the one line for a kind it does not
// know. A child still to be drawn is written here as {key level orbits}. What each drawer of a bar, a Line, a Group and
// an Orbit does beyond that is held by their modules' own tests.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ELEMENT_KINDS } from "../../../src/elements/names.js";
import { drawElement } from "../../../src/preview/kinds.js";

/** @import { BoardElement } from "../../../src/elements/types.js" */

const numbering = Object.freeze({
  ids: new Map([["own", "e1"], ["a", "e2"], ["b", "e3"], ["__proto__", "e4"]]),
  names: new Map(),
  entries: new Map(),
});

/**
 * An element of a kind, of key own, drawn at level 1, as text.
 * @param {string} kind
 * @param {Record<string, unknown>} [fields]
 * @returns {string}
 */
function drawn(kind, fields = {}) {
  const element = /** @type {BoardElement} */ (/** @type {unknown} */ ({ kind, key: "own", ...fields }));
  return drawElement(element, { numbering, level: 1, orbits: 0 })
    .map((piece) => (typeof piece === "string" ? piece : `{${piece.element.key} ${piece.level} ${piece.orbits}}`))
    .join("");
}

/**
 * The notes of an element of a kind, of key own and no field that notes say.
 * @param {string} kind
 * @returns {string}
 */
const notes = (kind) =>
  `<div class="notes"><span class="fact">${kind} · key <bdi>own</bdi> · tone neutral · live</span></div>`;

/**
 * A leaf's markup.
 * @param {string} kind
 * @param {string} inner
 * @param {string} [look]
 * @param {string} [broad]
 * @returns {string}
 */
const leaf = (kind, inner, look = "", broad = "") =>
  `<div class="el leaf${broad}"><div class="box k-${kind.toLowerCase()}${look} t-neutral" id="e1">${inner}</div>` +
  `${notes(kind)}</div>`;

/**
 * The markup of a leaf whose drawing does not fill its box, with the outline that says so.
 * @param {string} kind
 * @param {string} inner
 * @param {string} outline
 * @param {string} [look]
 * @returns {string}
 */
const outlined = (kind, inner, outline, look) =>
  leaf(kind, inner, look).replace('id="e1"', `id="e1" data-outline="${outline}"`);

/**
 * A holder's markup.
 * @param {string} kind
 * @param {string | undefined} title
 * @param {string} inner
 * @returns {string}
 */
const holder = (kind, title, inner) =>
  `<div class="el box k-${kind.toLowerCase()} t-neutral" id="e1">` +
  `${title === undefined ? "" : `<div class="title">${title}</div>`}${notes(kind)}${inner}</div>`;

/** @param {string} words @returns {string} */
const said = (words) => `<span class="said">${words}</span>`;

const text = "x<y";
const T = "<bdi>x&lt;y</bdi>";
const children = [{ kind: "Label", key: "a", text: "a" }];
const BODY = '<div class="body">{a 2 0}</div>';
const parts = [{ key: "a", value: 1 }];
const PART = '<div class="strip"><div class="part t-neutral" id="e2" style="width:100%"></div></div>';
const entry = (/** @type {string} */ words) =>
  `<div class="entries"><div class="entry"><span class="swatch t-neutral"></span> ${words} ` +
  '<span class="fact">key <bdi>a</bdi> · tone neutral</span></div></div>';
const slide = (/** @type {string} */ on) => `<span class="slide${on}" aria-hidden="true"><span></span></span>`;

// Elements of each kind by their fields, each with its exact HTML.
/** @type {ReadonlyMap<string, readonly (readonly [Record<string, unknown>, string])[]>} */
const TABLE = new Map([
  [
    "Box",
    [
      [{}, leaf("Box", "", " c-square")],
      [{ corners: "rounded" }, leaf("Box", "", " c-rounded")],
      [{ corners: "round" }, outlined("Box", "", "round", " c-round")],
    ],
  ],
  [
    "Text",
    [
      [{ text }, leaf("Text", T, " r-body")],
      [{ text: "", role: "title" }, leaf("Text", "<bdi></bdi>", " r-title")],
      [
        { time: "2026-12-20T14:07:00Z" },
        leaf(
          "Text",
          '<time datetime="2026-12-20T14:07:00Z" title="2026-12-20T14:07:00Z">2026-12-20 14:07:00 UTC</time>',
          " r-body",
        ),
      ],
    ],
  ],
  [
    "Image",
    [
      [
        { text },
        '<div class="el leaf"><div class="box k-image t-neutral" id="e1"></div><div class="notes">' +
          '<span class="fact">Image · key <bdi>own</bdi> · tone neutral · live</span>' +
          `<div class="word">${said("Image")} ${T}</div></div></div>`,
      ],
    ],
  ],
  [
    "Line",
    [
      [
        {},
        outlined(
          "Line",
          '<svg width="40" height="4" aria-hidden="true"><path class="line" d="M0 4L40 4"/></svg>',
          "line 0 4 40 4",
        ),
      ],
    ],
  ],
  ["Group", [[{ children }, holder("Group", undefined, BODY)]]],
  ["Panel", [[{ children }, holder("Panel", undefined, BODY)], [{ text }, holder("Panel", T, "")]]],
  ["Card", [[{ text, children }, holder("Card", T, BODY)]]],
  ["TextBoard", [[{ text }, leaf("TextBoard", T, "", " broad")]]],
  ["Cell", [[{ children }, holder("Cell", undefined, BODY)], [{ text }, holder("Cell", T, "")]]],
  [
    "Row",
    [
      [
        { text, children },
        `<div class="el box k-row t-neutral" id="e1"><div class="lead"><div class="title">${T}</div>` +
          `${notes("Row")}</div>` +
          '<div class="body cells">{a 2 0}</div></div>',
      ],
      [
        { text, tone: "good", marks: [{ kind: "Ring" }] },
        '<div class="el box k-row t-good toned marked" id="e1"><span class="mark ring t-good" style="--n:0"></span>' +
          `<div class="lead"><div class="title">${T}</div><div class="notes"><span class="fact">` +
          "Row · key <bdi>own</bdi> · tone good · live · Ring good</span></div></div></div>",
      ],
    ],
  ],
  [
    "Orbit",
    [
      [
        { text, children },
        '<div class="el box k-orbit t-neutral" id="e1"><div class="stage" data-orbit="0">' +
          `<div class="centre">${T}</div>` +
          '<div class="track t-neutral" style="--i:0"><div class="at" data-item>{a 2 1}</div></div></div>' +
          `${notes("Orbit")}</div>`,
      ],
    ],
  ],
  ["Tab", [[{ text, children }, holder("Tab", T, BODY)]]],
  [
    "Disclosure",
    [
      [{ text, children }, holder("Disclosure", `${T} ${said("starts closed")}`, BODY)],
      [{ text, open: true }, holder("Disclosure", `${T} ${said("starts open")}`, "")],
    ],
  ],
  [
    "Tile",
    [[{ text, figure: "<7", children }, holder("Tile", T, `<div class="r-figure"><bdi>&lt;7</bdi></div>${BODY}`)]],
  ],
  ["CodeBlock", [[{ text }, leaf("CodeBlock", `<code>${T}</code>`, "", " broad")]]],
  ["Label", [[{ text }, leaf("Label", T)]]],
  [
    "Pill",
    [
      [{ text }, outlined("Pill", T, "pill")],
      [{ text, glyph: "&" }, outlined("Pill", `<bdi>&amp;</bdi> ${T}`, "pill")],
    ],
  ],
  ["Chip", [[{ text }, leaf("Chip", T)]]],
  ["Badge", [[{ text }, outlined("Badge", T, "pill")]]],
  ["Tag", [[{ text }, leaf("Tag", T)]]],
  ["CodeLabel", [[{ text }, leaf("CodeLabel", `<code>${T}</code>`)]]],
  [
    "DualStatePill",
    [
      [
        { first: { text, glyph: "o", tone: "good" }, second: { text, tone: "sunset" } },
        outlined(
          "DualStatePill",
          `<span class="half t-good"><bdi>o</bdi> ${T} <span class="fact">tone good</span></span>` +
            `<span class="half t-neutral">${T} <span class="fact">` +
            "tone <bdi>sunset</bdi>, a name this page does not know, drawn as neutral</span></span>",
          "pill",
        ),
      ],
      [
        { tone: "accent", first: { text }, second: { text, tone: "good" } },
        '<div class="el leaf"><div class="box k-dualstatepill t-accent toned" id="e1" data-outline="pill">' +
          `<span class="half t-accent">${T} <span class="fact">tone accent</span></span>` +
          `<span class="half t-good">${T} <span class="fact">tone good</span></span></div>` +
          '<div class="notes"><span class="fact">DualStatePill · key <bdi>own</bdi> · tone accent · live</span></div>' +
          "</div>",
      ],
    ],
  ],
  ["Bar", [[{ parts }, holder("Bar", undefined, `${PART}${entry("1")}`)]]],
  ["ShareBar", [[{ parts }, holder("ShareBar", undefined, `${PART}${entry("1 (100.0 %)")}`)]]],
  [
    "SlotBar",
    [
      [
        { max: 1, slots: [{ key: "a" }] },
        holder(
          "SlotBar",
          undefined,
          '<div class="strip slots"><div class="part t-neutral" id="e2"></div></div>' +
            `<div>${said("1 of 1")}</div>${entry("slot 1")}`,
        ),
      ],
    ],
  ],
  [
    "StatBar",
    [
      [
        { value: 1, total: 2 },
        holder(
          "StatBar",
          undefined,
          '<div class="strip"><div class="part t-neutral" style="width:50%"></div></div><div>1 of 2</div>',
        ),
      ],
    ],
  ],
  [
    "StepBar",
    [
      [
        { steps: [{ key: "a" }] },
        holder(
          "StepBar",
          undefined,
          '<div class="steps"><div class="step s-todo" id="e2" data-outline="step">' +
            '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
            `<path d="M0 0H90L100 50L90 100H0L10 50Z"/></svg>${said("to do")} ` +
            '<span class="fact">key <bdi>a</bdi></span></div></div>',
        ),
      ],
    ],
  ],
  ["Timeline", [[{ parts }, holder("Timeline", undefined, `${PART}${entry("1 s (100.0 %)")}`)]]],
  [
    "Legend",
    [
      [{ text, children }, holder("Legend", T, '<div class="body wrap">{a 2 0}</div>')],
      [{}, holder("Legend", undefined, "")],
    ],
  ],
  [
    "Switch",
    [
      [{ text }, holder("Switch", `${slide("")} ${T} ${said("starts off")}`, "")],
      [
        { text, on: true, offChildren: children, onChildren: [{ kind: "Label", key: "b", text: "b" }] },
        holder(
          "Switch",
          `${slide(" on")} ${T} ${said("starts on")}`,
          `<div class="side">${said("While off")}{a 2 0}</div><div class="side">${said("While on")}{b 2 0}</div>`,
        ),
      ],
      [
        { text, offChildren: [], onChildren: children },
        holder(
          "Switch",
          `${slide("")} ${T} ${said("starts off")}`,
          `<div class="side">${said("While on")}{a 2 0}</div>`,
        ),
      ],
    ],
  ],
  ["Button", [[{ text }, leaf("Button", T)]]],
]);

describe("src/preview/kinds.js", () => {
  it("has a case for each kind of element", () => {
    assert.deepEqual([...TABLE.keys()], ELEMENT_KINDS);
  });

  for (const [kind, cases] of TABLE) {
    it(`draws a ${kind}`, () => {
      for (const [fields, html] of cases) {
        assert.equal(drawn(kind, fields), html);
      }
    });
  }

  it("draws an element of a kind it does not know as one line, of its kind and its key alone", () => {
    for (const kind of ["Gauge", "constructor", "__proto__", "a<b"]) {
      const name = kind.replace("<", "&lt;");
      assert.equal(
        drawn(kind, { text: "not read", marks: [{ kind: "Ring" }], action: { kind: "openFile", path: "a" }, children }),
        '<div class="el leaf broad"><div class="box k-unknown t-neutral" id="e1">' +
          "This part could not be drawn from the board&#39;s data; the rest of the board is unaffected.</div>" +
          `<div class="notes"><span class="fact"><bdi>${name}</bdi> · key <bdi>own</bdi></span></div></div>`,
      );
    }
  });
});
