// Holds src/preview/page-script.js to the work of a pass over a page of many Arrows, counted and never timed: each box
// is measured as often as on a page of the same elements with few.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { previewPage } from "../../../src/preview/page.js";
import { standIn } from "../../gating/preview/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */

const CHIPS = 100;

/**
 * The page of 100 Chips, each with Arrows to the ones after it, the first ones after the last.
 * @param {number} each  how many Arrows each Chip has, at least one, so that every Chip is an end of one
 * @returns {string}
 */
function pageOf(each) {
  const header = Array.from({ length: CHIPS }, (_, index) => ({
    kind: "Chip",
    key: `c${index}`,
    text: "x",
    marks: Array.from({ length: each }, (_, step) => ({ kind: "Arrow", to: `c${(index + step + 1) % CHIPS}` })),
  }));
  return previewPage(
    /** @type {Tree} */ (
      /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "Arrows", header })
    ),
  );
}

/**
 * How often each pass over a page measures each element: the pass as the page opens, and one after a change of size.
 * @param {string} html
 * @returns {{ readonly arrows: number; readonly passes: readonly ReadonlyMap<string, number>[] }}  by the element's id
 */
function measured(html) {
  /** @type {Map<string, number>} */
  let reads = new Map();
  const { all, changed, frame } = standIn(html, ({ attributes }) => {
    const id = String(attributes.get("id"));
    reads.set(id, (reads.get(id) ?? 0) + 1);
    const number = Number(id.replace("e", "")) || 0;
    return { x: (number % 10) * 90, y: Math.floor(number / 10) * 40, w: 50, h: 20 };
  });
  const opening = reads;
  reads = new Map();
  changed();
  frame();
  return { arrows: all.filter(({ attributes }) => attributes.has("data-from")).length, passes: [opening, reads] };
}

describe("src/preview/page-script.js", () => {
  it("measures no box more often in a pass, whether each element has one Arrow or twenty", () => {
    const few = measured(pageOf(1));
    const many = measured(pageOf(20));
    assert.deepEqual([few.arrows, many.arrows], [CHIPS, 20 * CHIPS]);
    for (const reads of few.passes) {
      assert.ok(reads.size >= CHIPS, `${reads.size} elements are measured`);
    }
    assert.deepEqual(many.passes, few.passes);
  });
});
