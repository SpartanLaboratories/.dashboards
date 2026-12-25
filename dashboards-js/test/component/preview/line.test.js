// Holds src/preview/line.js: the paths of a Line and of a head by their points, and the markup of a Line, its heads,
// its bound and the two points where a connector meets it.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { headPath, line, linePath } from "../../../src/preview/line.js";

/** @import { LineElement } from "../../../src/elements/types.js" */

const numbering = Object.freeze({ ids: new Map([["line", "e1"]]), names: new Map(), entries: new Map() });
const place = Object.freeze({ numbering, level: 1, orbits: 0 });

/**
 * A Line with these fields: the outline of its box, and what stands in the box.
 * @param {Record<string, unknown>} [fields]
 * @returns {{ readonly outline: string; readonly inside: string }}
 */
function drawn(fields = {}) {
  const element = /** @type {LineElement} */ (/** @type {unknown} */ ({ kind: "Line", key: "line", ...fields }));
  const html = line(element, place).join("");
  //language=RegExp
  const form = /^<div class="el leaf"><div class="box k-line t-neutral" id="e1" data-outline="([^"]*)">/u;
  const [start, outline] = form.exec(html) ?? [];
  assert.ok(start !== undefined && outline !== undefined, html);
  return { outline, inside: html.slice(start.length, html.indexOf('</div><div class="notes">')) };
}

/**
 * What stands in the box of a Line with these fields.
 * @param {Record<string, unknown>} [fields]
 * @returns {string}
 */
const inner = (fields) => drawn(fields).inside;

/**
 * The SVG of a Line.
 * @param {number} width
 * @param {number} height
 * @param {string} path
 * @param {readonly string[]} heads
 * @returns {string}
 */
function svg(width, height, path, ...heads) {
  const drawn = heads.map((head) => `<path class="head" d="${head}"/>`).join("");
  return `<svg width="${width}" height="${height}" aria-hidden="true"><path class="line" d="${path}"/>${drawn}</svg>`;
}

const END = "M40 4L32 8L32 0Z";
const START = "M0 4L8 0L8 8Z";

describe("src/preview/line.js", () => {
  it("runs straight or curved through its points", () => {
    const points = [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 40, y: 40 }];
    assert.equal(linePath(points, false), "M0 0L40 0L40 40");
    assert.equal(linePath(points, true), "M0 0C6.67 0 33.33 -6.67 40 0C46.67 6.67 40 33.33 40 40");
  });

  it("points a head along the line, and gives none where there is no direction", () => {
    assert.equal(headPath({ x: 40, y: 0 }, { x: 0, y: 0 }), "M40 0L32 4L32 -4Z");
    assert.equal(headPath({ x: 0, y: 40 }, { x: 0, y: 0 }), "M0 40L-4 32L4 32Z");
    assert.equal(headPath({ x: 5, y: 5 }, { x: 5, y: 5 }), undefined);
  });

  it("draws a short horizontal Line where there are no points, with each of the heads", () => {
    assert.equal(inner(), svg(40, 4, "M0 4L40 4"));
    assert.equal(inner({ heads: "none" }), svg(40, 4, "M0 4L40 4"));
    assert.equal(inner({ heads: "end" }), svg(40, 4, "M0 4L40 4", END));
    assert.equal(inner({ heads: "start" }), svg(40, 4, "M0 4L40 4", START));
    assert.equal(inner({ heads: "both" }), svg(40, 4, "M0 4L40 4", END, START));
    assert.equal(inner({ heads: "odd" }), svg(40, 4, "M0 4L40 4"));
  });

  it("is as large as its points reach, 1 at least, and takes no head at an end of one point twice", () => {
    const flat = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 30, y: 0 }];
    assert.equal(inner({ points: flat, heads: "both" }), svg(30, 1, "M0 0L0 0L30 0", "M30 0L22 4L22 -4Z"));
    assert.equal(inner({ points: flat.slice(0, 2) }), svg(1, 1, "M0 0L0 0"));
    assert.equal(
      inner({ points: [{ x: 0, y: 0 }, { x: 40, y: 0 }, { x: 40, y: 40 }], curved: true }),
      svg(40, 40, "M0 0C6.67 0 33.33 -6.67 40 0C46.67 6.67 40 33.33 40 40"),
    );
  });

  it("is met at its leftmost point and at its rightmost, the first of them where others are as far", () => {
    const points = [{ x: 50, y: 0 }, { x: 0, y: 40 }, { x: 100, y: 60 }, { x: 0, y: 9 }, { x: 100, y: 7 }];
    assert.equal(drawn({ points }).outline, "line 0 40 100 60");
    assert.equal(drawn({ points: [{ x: 7, y: 1 }, { x: 7, y: 9 }] }).outline, "line 7 1 7 1");
    // The short Line, drawn where there are no points, and where one is too far.
    for (const fields of [{}, { points: [{ x: 1, y: 1 }, { x: 100_001, y: 2 }] }]) {
      assert.equal(drawn(fields).outline, "line 0 4 40 4");
    }
  });

  it("draws a point at 100,000 and says where one past it is", () => {
    assert.equal(
      inner({ points: [{ x: 0, y: 100_000 }, { x: 100_000, y: 0 }] }),
      svg(100_000, 100_000, "M0 100000L100000 0"),
    );
    for (const far of [{ x: 100_001, y: 2 }, { x: 2, y: 100_001 }]) {
      const words = `too far to draw: its points are 1, 1; ${far.x}, ${far.y}`;
      assert.equal(
        inner({ points: [{ x: 1, y: 1 }, far], heads: "end" }),
        `${svg(40, 4, "M0 4L40 4", END)}<span class="said">${words}</span>`,
      );
    }
  });
});
