// Holds src/preview/boxes.js: what a box says of its element, its classes, facts, marks and words, name by name, and
// the two shapes of a box and its children.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ACTION_KINDS, MARK_KINDS } from "../../../src/elements/names.js";
import {
  aboutElement,
  childOf,
  childrenOf,
  factHtml,
  holder,
  knownMarks,
  leaf,
  nameHtml,
  nameOr,
  said,
  toneOr,
} from "../../../src/preview/boxes.js";

/** @import { BoardElement } from "../../../src/elements/types.js" */

const numbering = Object.freeze({
  ids: new Map([["a", "e1"], ["b", "e2"], ["t", "e3"]]),
  names: new Map([["a", "A"], ["b", "B<"], ["t", "Tee"]]),
  entries: new Map([["seen", "i1"]]),
});
const place = Object.freeze({ numbering, level: 3, orbits: 1 });

/**
 * A Chip of key a with these fields besides.
 * @param {Record<string, unknown>} [fields]
 * @returns {BoardElement}
 */
function chip(fields = {}) {
  return /** @type {BoardElement} */ (/** @type {unknown} */ ({ kind: "Chip", key: "a", text: "x", ...fields }));
}

/**
 * What aboutElement says of a Chip with these fields.
 * @param {Record<string, unknown>} [fields]
 */
const about = (fields) => aboutElement(chip(fields), numbering);

/**
 * The notes of these facts and words.
 * @param {string} facts
 * @param {readonly string[]} words
 * @returns {string}
 */
function notes(facts, ...words) {
  const lines = words.map((word) => `<div class="word">${word}</div>`).join("");
  return `<div class="notes"><span class="fact">${facts}</span>${lines}</div>`;
}

const PLAIN = "Chip · key <bdi>a</bdi> · tone neutral · live";
const TO_B = '<a href="#e2"><bdi>B&lt;</bdi></a>';

// Each mark on an element of the tone good: with a tone of its own, what is drawn on the box, and its words.
/** @type {ReadonlyMap<string, readonly [Record<string, unknown>, string, readonly string[]]>} */
const MARKS = new Map([
  ["Ring", [{}, '<span class="mark ring t-accent" style="--n:0"></span>', []]],
  ["Pulse", [{}, '<span class="mark ring pulse t-accent" style="--n:0"></span>', []]],
  ["RingPulse", [{}, '<span class="mark ring pulse t-accent" style="--n:0"></span>', []]],
  ["FillPulse", [{}, '<span class="mark fill pulse t-accent"></span>', []]],
  [
    "FullPulse",
    [
      {},
      '<span class="mark ring pulse t-accent" style="--n:0"></span><span class="mark fill pulse t-accent"></span>',
      [],
    ],
  ],
  ["Arrow", [{ to: "b" }, "", [`Arrow to ${TO_B}`]]],
  ["Tracer", [{ to: "b", text: "3 & 4" }, "", [`<bdi>3 &amp; 4</bdi>, drawn from ${TO_B}`]]],
]);

// Each action, with its words.
/** @type {ReadonlyMap<string, readonly (readonly [Record<string, unknown>, string])[]>} */
const ACTIONS = new Map([
  [
    "select",
    [[{ keys: ["seen", "un<seen"] }, 'Selects <a href="#i1"><bdi>seen</bdi></a>, <bdi>un&lt;seen</bdi>']],
  ],
  ["showTab", [[{ target: "t" }, 'Shows the Tab <a href="#e3"><bdi>Tee</bdi></a>']]],
  ["toggle", [[{ target: "t" }, 'Shows or hides <a href="#e3"><bdi>Tee</bdi></a>']]],
  [
    "setSwitch",
    [
      [{ target: "t", on: true }, 'Sets <a href="#e3"><bdi>Tee</bdi></a> on'],
      [{ target: "t", on: false }, 'Sets <a href="#e3"><bdi>Tee</bdi></a> off'],
    ],
  ],
  ["openBoard", [[{ board: "o/r/a.json" }, "Opens the board <bdi>o/r/a.json</bdi>"]]],
  [
    "openLink",
    [
      [
        { href: 'https://example.com/?a=1&b="2"' },
        'Opens <a href="https://example.com/?a=1&amp;b=&quot;2&quot;" rel="noreferrer">' +
          "<bdi>https://example.com/?a=1&amp;b=&quot;2&quot;</bdi></a>",
      ],
      [
        { href: "https://example.com/\u202Egpj" },
        'Opens <bdi>https://example.com/<span class="ch">U+202E</span>gpj</bdi>',
      ],
      [{ href: "http://[" }, "Opens <bdi>http://[</bdi>"],
    ],
  ],
  ["openFile", [[{ path: "a/b c.md" }, "Opens the file <bdi>a/b c.md</bdi>"]]],
]);

describe("src/preview/boxes.js", () => {
  it("writes its own words, facts and names", () => {
    assert.equal(said("x"), '<span class="said">x</span>');
    assert.equal(factHtml(["a", "b"]), '<span class="fact">a · b</span>');
    assert.equal(nameOr("b", ["a", "b"], "a"), "b");
    assert.equal(nameOr("c", ["a", "b"], "a"), "a");
    assert.equal(nameOr(undefined, ["a", "b"], "a"), "a");
    assert.equal(toneOr("accent", "good"), "accent");
    assert.equal(toneOr("sunset", "good"), "good");
    assert.equal(toneOr(undefined, "good"), "good");
    assert.equal(nameHtml(undefined, "live"), "live");
    assert.equal(nameHtml("live", "live"), "live");
    assert.equal(nameHtml("a<b", "live"), "<bdi>a&lt;b</bdi>, a name this page does not know, drawn as live");
  });

  it("gives the classes of a tone, a state and the marks", () => {
    assert.deepEqual(about(), { id: "e1", tone: "neutral", classes: "t-neutral", marks: "", notes: notes(PLAIN) });
    assert.equal(about({ tone: "good" }).classes, "t-good toned");
    assert.equal(about({ tone: "sunset" }).classes, "t-neutral");
    assert.equal(about({ state: "planned" }).classes, "t-neutral planned");
    assert.equal(about({ state: "archived" }).classes, "t-neutral");
    assert.equal(about({ marks: [{ kind: "Ring" }] }).classes, "t-neutral marked");
    assert.equal(about({ marks: [{ kind: "Arrow", to: "b" }] }).classes, "t-neutral");
    const all = about({ tone: "good", state: "planned", marks: [{ kind: "Ring" }] });
    assert.equal(all.classes, "t-good toned planned marked");
    assert.equal(all.tone, "good");
  });

  it("says the facts in their order, and the words after them, the marks' before the action's", () => {
    const { notes: found } = about({
      tone: "good",
      state: "planned",
      subject: "seen",
      marks: [{ kind: "Tracer", to: "b", text: "2" }, { kind: "Ring", tone: "accent" }, { kind: "Arrow", to: "b" }],
      action: { kind: "toggle", target: "t" },
    });
    assert.equal(
      found,
      notes(
        'Chip · key <bdi>a</bdi> · tone good · planned · subject <a href="#i1"><bdi>seen</bdi></a> · Tracer good · ' +
          "Ring accent · Arrow good",
        `<bdi>2</bdi>, drawn from ${TO_B}`,
        `Arrow to ${TO_B}`,
        'Shows or hides <a href="#e3"><bdi>Tee</bdi></a>',
      ),
    );
    assert.equal(about({ subject: "none" }).notes, notes(`${PLAIN} · subject <bdi>none</bdi>`));
    assert.equal(
      about({ kind: "Image", marks: [{ kind: "Arrow", to: "b" }] }).notes,
      notes(
        "Image · key <bdi>a</bdi> · tone neutral · live · Arrow neutral",
        '<span class="said">Image</span> <bdi>x</bdi>',
        `Arrow to ${TO_B}`,
      ),
    );
  });

  it("says the corners, the role and the heads only where the page does not know the name", () => {
    for (const [kind, field, known, drawn] of [
      ["Box", "corners", "round", "square"],
      ["Text", "role", "title", "body"],
      ["Line", "heads", "both", "none"],
    ]) {
      const base = `${kind} · key <bdi>a</bdi> · tone neutral · live`;
      const unknown = `${field} <bdi>odd</bdi>, a name this page does not know, drawn as ${drawn}`;
      assert.equal(about({ kind }).notes, notes(base));
      assert.equal(about({ kind, [String(field)]: known }).notes, notes(base));
      assert.equal(about({ kind, [String(field)]: "odd" }).notes, notes(`${base} · ${unknown}`));
    }
    assert.equal(about({ corners: "odd" }).notes, notes(PLAIN), "a field a Chip does not take");
  });

  it("draws each mark of the contract in its own tone", () => {
    assert.deepEqual([...MARKS.keys()], MARK_KINDS);
    for (const [kind, [fields, html, words]] of MARKS) {
      const mark = { kind, tone: "accent", ...fields };
      const found = about({ tone: "good", marks: [mark] });
      assert.equal(found.marks, html, kind);
      assert.equal(found.notes, notes(`Chip · key <bdi>a</bdi> · tone good · live · ${kind} accent`, ...words));
    }
  });

  it("draws a mark with no tone, or one the page does not know, in its holder's, and no mark it does not know", () => {
    const ring = '<span class="mark ring t-good" style="--n:0"></span>';
    assert.equal(about({ tone: "good", marks: [{ kind: "Ring" }] }).marks, ring);
    const unknown = about({ tone: "good", marks: [{ kind: "Ring", tone: "sunset" }] });
    assert.equal(unknown.marks, ring);
    assert.ok(unknown.notes.includes("Ring <bdi>sunset</bdi>, a name this page does not know, drawn as good<"));
    const later = { marks: [{ kind: "Halo", to: "b" }, { kind: "Card" }, { kind: "constructor" }] };
    assert.deepEqual(knownMarks(chip(later)), []);
    assert.deepEqual(about(later), about());
  });

  it("stands rings one outside another, five steps out at most", () => {
    const kinds = ["Ring", "FillPulse", "Pulse", "RingPulse", "FullPulse", "Ring", "Ring", "Ring", "Ring"];
    const { marks } = about({ marks: kinds.map((kind) => ({ kind })) });
    //language=RegExp
    const steps = [...marks.matchAll(/--n:(\d+)/gu)].map((match) => Number(match[1]));
    assert.deepEqual(steps, [0, 1, 2, 3, 4, 5, 5, 5]);
  });

  it("says each action of the contract in words, and nothing for one it does not know", () => {
    assert.deepEqual([...ACTIONS.keys()], ACTION_KINDS);
    for (const [kind, cases] of ACTIONS) {
      for (const [fields, words] of cases) {
        assert.equal(about({ action: { kind, ...fields } }).notes, notes(PLAIN, words), kind);
      }
    }
    assert.equal(about({ action: { kind: "copyText", text: "x" } }).notes, notes(PLAIN));
  });

  it("draws a leaf, its notes under its box", () => {
    const ring = '<span class="mark ring t-neutral" style="--n:0"></span>';
    assert.deepEqual(leaf(chip(), place, "in"), [
      `<div class="el leaf"><div class="box k-chip t-neutral" id="e1">in</div>${notes(PLAIN)}</div>`,
    ]);
    assert.deepEqual(leaf(chip(), place, "in", { outline: "pill" }), [
      '<div class="el leaf"><div class="box k-chip t-neutral" id="e1" data-outline="pill">in</div>' +
        `${notes(PLAIN)}</div>`,
    ]);
    assert.deepEqual(leaf(chip({ marks: [{ kind: "Ring" }] }), place, "in", { look: " r-x", broad: true }), [
      `<div class="el leaf broad"><div class="box k-chip r-x t-neutral marked" id="e1">${ring}in</div>` +
        `${notes(`${PLAIN} · Ring neutral`)}</div>`,
    ]);
  });

  it("draws a holder, its notes between its title and its body", () => {
    const child = childOf(chip(), place);
    assert.deepEqual(holder(chip(), place, "T", ["in", child]), [
      `<div class="el box k-chip t-neutral" id="e1"><div class="title">T</div>${notes(PLAIN)}`,
      "in",
      child,
      "</div>",
    ]);
    assert.deepEqual(holder(chip(), place, undefined, [], " tinted"), [
      `<div class="el box k-chip tinted t-neutral" id="e1">${notes(PLAIN)}`,
      "</div>",
    ]);
  });

  it("puts children in one body, a level deeper, and nothing for none", () => {
    const child = { element: chip(), level: 4, orbits: 1 };
    assert.deepEqual(childOf(chip(), place), child);
    assert.deepEqual(childrenOf([chip(), chip()], place), ['<div class="body">', child, child, "</div>"]);
    assert.deepEqual(childrenOf([chip()], place, { look: " grid", style: "--n:3" }), [
      '<div class="body grid" style="--n:3">',
      child,
      "</div>",
    ]);
    assert.deepEqual(childrenOf([], place), []);
    assert.deepEqual(childrenOf(undefined, place), []);
  });
});
