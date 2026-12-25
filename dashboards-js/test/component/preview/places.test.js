// Holds src/preview/places.js: the body of a Group by each placement, with its bounds, and an Orbit's tracks and items,
// with the reasons one is listed. A child still to be drawn is written here as {key level orbits}.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PLACEMENT_KINDS } from "../../../src/elements/names.js";
import { group, orbit } from "../../../src/preview/places.js";

/** @import { GroupElement, OrbitElement } from "../../../src/elements/types.js" */
/** @import { Piece } from "../../../src/preview/boxes.js" */

const KEYS = ["own", "a", "b", "near", "far"];
const numbering = Object.freeze({
  ids: new Map(KEYS.map((key, index) => [key, `e${index + 1}`])),
  names: new Map(),
  entries: new Map(),
});
const place = Object.freeze({ numbering, level: 3, orbits: 0 });

/**
 * Pieces as one text.
 * @param {readonly Piece[]} pieces
 * @returns {string}
 */
function written(pieces) {
  return pieces
    .map((piece) => (typeof piece === "string" ? piece : `{${piece.element.key} ${piece.level} ${piece.orbits}}`))
    .join("");
}

/** @param {string} words @returns {string} */
const line = (words) => `<div><span class="said">${words}</span></div>`;

/**
 * The notes of an element that has nothing but its key and its tone to say.
 * @param {string} kind
 * @param {string} key
 * @param {string} [more]
 * @returns {string}
 */
function notes(kind, key, more = " · tone neutral · live") {
  return `<div class="notes"><span class="fact">${kind} · key <bdi>${key}</bdi>${more}</span></div>`;
}

/**
 * What stands in a Group's box after its notes, for a Group with these fields.
 * @param {Record<string, unknown>} fields
 * @param {string} [look]
 * @returns {string}
 */
function body(fields, look = "") {
  const element = /** @type {GroupElement} */ (/** @type {unknown} */ ({ kind: "Group", key: "own", ...fields }));
  const html = written(group(element, place));
  const start = `<div class="el box k-group${look} t-neutral" id="e1">${notes("Group", "own")}`;
  assert.ok(html.startsWith(start) && html.endsWith("</div>"), html);
  return html.slice(start.length, -"</div>".length);
}

/**
 * An Orbit with these fields, as text.
 * @param {Record<string, unknown>} fields
 * @param {number} [orbits]
 * @returns {string}
 */
function orbitHtml(fields, orbits = 0) {
  const element = /** @type {OrbitElement} */ (/** @type {unknown} */ ({ kind: "Orbit", key: "own", ...fields }));
  return written(orbit(element, { ...place, orbits }));
}

const chip = (/** @type {string} */ key, /** @type {Record<string, unknown>} */ fields = {}) => ({
  kind: "Chip",
  key,
  text: "x",
  ...fields,
});
const TWO = [chip("a", { at: { x: 1, y: 2 } }), chip("b", { at: { x: 3, y: 4 }, size: { width: 5, height: 6 } })];

// Each placement of the contract, with the body of a Group of the two Chips.
/** @type {ReadonlyMap<string, readonly [Record<string, unknown>, string]>} */
const PLACEMENTS = new Map([
  ["column", [{}, '<div class="body">{a 4 0}{b 4 0}</div>']],
  ["wrap", [{}, '<div class="body wrap">{a 4 0}{b 4 0}</div>']],
  ["grid", [{ columns: 100 }, '<div class="body grid" style="--n:100">{a 4 0}{b 4 0}</div>']],
  [
    "canvas",
    [
      { width: 100_000, height: 20 },
      '<div class="body canvas" style="width:100000px;height:20px">' +
        '<div class="at" style="left:1px;top:2px">{a 4 0}</div>' +
        '<div class="at sized" style="left:3px;top:4px;--w:5px;--h:6px">{b 4 0}</div></div>',
    ],
  ],
]);

describe("src/preview/places.js", () => {
  it("places a Group's children by each placement of the contract", () => {
    assert.deepEqual([...PLACEMENTS.keys()], PLACEMENT_KINDS);
    for (const [kind, [fields, html]] of PLACEMENTS) {
      assert.equal(body({ place: { kind, ...fields }, children: TWO }), html, kind);
    }
    const column = '<div class="body">{a 4 0}{b 4 0}</div>';
    assert.equal(body({ children: TWO }), column);
    assert.equal(body({ place: { kind: "stack", columns: 2 }, children: TWO }), column);
  });

  it("draws no body for no children, but for a canvas", () => {
    for (const kind of ["column", "wrap"]) {
      assert.equal(body({ place: { kind }, children: [] }), "");
    }
    assert.equal(
      body({ place: { kind: "canvas", width: 1, height: 2 } }),
      '<div class="body canvas" style="width:1px;height:2px"></div>',
    );
  });

  it("draws 100 of a grid's columns, and says so past them", () => {
    assert.equal(
      body({ place: { kind: "grid", columns: 101 }, children: [chip("a")] }),
      `${line("101 columns, 100 of them drawn")}<div class="body grid" style="--n:100">{a 4 0}</div>`,
    );
  });

  it("stands a canvas's children one under another where a measure is past 100,000", () => {
    const at = { x: 1, y: 2 };
    /** @type {readonly (readonly [number, number, Record<string, unknown>, string])[]} */
    const far = [
      [100_001, 20, { at }, "at 1, 2"],
      [10, 100_001, { at }, "at 1, 2"],
      [10, 20, { at: { x: 100_001, y: 0 } }, "at 100001, 0"],
      [10, 20, { at: { x: 0, y: 100_001 } }, "at 0, 100001"],
      [10, 20, { at, size: { width: 100_001, height: 1 } }, "at 1, 2, 100001 by 1"],
      [10, 20, { at, size: { width: 1, height: 100_001 } }, "at 1, 2, 1 by 100001"],
    ];
    for (const [width, height, fields, words] of far) {
      assert.equal(
        body({ place: { kind: "canvas", width, height }, children: [chip("a", fields)] }),
        `${line(`a canvas of ${width} by ${height}, too large to draw: its elements stand one under another`)}` +
          `<div class="body">${line(words)}{a 4 0}</div>`,
      );
    }
    const edge = { at: { x: 100_000, y: 100_000 }, size: { width: 100_000, height: 100_000 } };
    assert.ok(body({ place: { kind: "canvas", width: 1, height: 1 }, children: [chip("a", edge)] }).includes("canvas"));
  });

  it("reads no place and no size of a child of a canvas whose kind it does not know", () => {
    const later = { kind: "Gauge", key: "a", at: { x: "1px}</style>", y: 200_000 }, size: "wide" };
    assert.equal(
      body({ place: { kind: "canvas", width: 10, height: 20 }, children: [later] }),
      '<div class="body canvas" style="width:10px;height:20px">{a 4 0}</div>',
    );
    const far = body({ place: { kind: "canvas", width: 100_001, height: 20 }, children: [later] });
    assert.ok(far.endsWith('<div class="body">{a 4 0}</div>'), far);
  });

  it("says that a Group scrolls, and stands one with a background on its tone", () => {
    const children = [chip("a")];
    const column = '<div class="body">{a 4 0}</div>';
    assert.equal(body({ scroll: true, children }), `${line("scrolls: all of it is drawn here")}${column}`);
    assert.equal(body({ scroll: false, background: false, children }), column);
    assert.equal(body({ background: true, children }, " tinted"), column);
  });

  it("writes an Orbit's tracks, a Group's children on one, any other child on its own", () => {
    const near = { kind: "Group", key: "near", children: [chip("a"), chip("b")] };
    const marked = {
      kind: "Group",
      key: "far",
      tone: "good",
      state: "planned",
      background: true,
      scroll: true,
      place: { kind: "wrap" },
      marks: [{ kind: "Ring" }],
    };
    assert.equal(
      orbitHtml({ text: "C<", children: [near, chip("a"), marked] }, 2),
      '<div class="el box k-orbit t-neutral" id="e1"><div class="stage" data-orbit="2">' +
        '<div class="centre"><bdi>C&lt;</bdi></div>' +
        '<div class="track t-neutral" id="e4" style="--i:0"><div class="at" data-item>{a 5 3}</div>' +
        '<div class="at" data-item>{b 5 3}</div></div>' +
        '<div class="track t-neutral" style="--i:1"><div class="at" data-item>{a 4 3}</div></div>' +
        '<div class="track t-good toned planned marked tinted" id="e5" style="--i:2">' +
        '<span class="mark ring t-good" style="--n:0"></span></div></div>' +
        `${notes("Group", "near")}${notes("Group", "far", " · tone good · planned · Ring good")}` +
        `${notes("Orbit", "own")}</div>`,
    );
  });

  it("lists an Orbit of more than 100 items or tracks, and one in three others or more", () => {
    const items = (/** @type {number} */ count) => Array.from({ length: count }, () => chip("a"));
    const held = (/** @type {number} */ count) => ({
      children: [{ kind: "Group", key: "near", children: items(count) }],
    });
    const why = (/** @type {string} */ html) =>
      //language=RegExp
      /<\/div><div><span class="said">([^<]*)<\/span><\/div>/u.exec(html)?.[1];
    const many = "too many to stand round a centre: they are listed";
    /** @type {readonly (readonly [Record<string, unknown>, number, string | undefined])[]} */
    const table = [
      [held(100), 0, undefined],
      [held(101), 0, `101 items on 1 tracks, ${many}`],
      [{ children: items(100) }, 0, undefined],
      [{ children: items(101) }, 0, `101 items on 101 tracks, ${many}`],
      [held(1), 2, undefined],
      [held(1), 3, "within 3 other Orbits: its items are listed"],
      [held(1), 4, "within 4 other Orbits: its items are listed"],
    ];
    for (const [fields, orbits, words] of table) {
      const html = orbitHtml(fields, orbits);
      assert.equal(why(html), words);
      assert.equal(html.includes(`<div class="stage" data-orbit="${orbits}">`), words === undefined);
      assert.equal(html.includes("data-orbit"), words === undefined);
    }
  });

  it("draws an Orbit in its own tone, with its marks round it", () => {
    assert.equal(
      orbitHtml({ tone: "good", marks: [{ kind: "Ring" }] }),
      '<div class="el box k-orbit t-good toned marked" id="e1"><span class="mark ring t-good" style="--n:0"></span>' +
        '<div class="stage"><div class="centre"></div></div>' +
        `${notes("Orbit", "own", " · tone good · live · Ring good")}</div>`,
    );
  });

  it("neither places nor explains an Orbit with no item", () => {
    const empty = '<div class="el box k-orbit t-neutral" id="e1"><div class="stage"><div class="centre"></div>';
    assert.equal(orbitHtml({}, 5), `${empty}</div>${notes("Orbit", "own")}</div>`);
    assert.equal(
      orbitHtml({ children: [{ kind: "Group", key: "near" }] }, 5),
      `${empty}<div class="track t-neutral" id="e4" style="--i:0"></div></div>${notes("Group", "near")}` +
        `${notes("Orbit", "own")}</div>`,
    );
    const many = orbitHtml({ children: Array.from({ length: 101 }, () => ({ kind: "Group", key: "near" })) });
    assert.equal(many.split('<div class="track ').length - 1, 101);
    assert.ok(!many.includes("data-orbit") && !many.includes('class="said"'), many.slice(-300));
  });
});
