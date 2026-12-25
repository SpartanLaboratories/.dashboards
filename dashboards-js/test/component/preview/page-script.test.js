// Holds the geometry of src/preview/page-script.js, called in Node: the edges of what is drawn in a box, by a table;
// the path of a connector between two boxes, by a table and by the promise that it starts and ends on what is drawn in
// them; and the places of an Orbit's tracks and items, by a table and by the promise that nothing on them overlaps.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LANES } from "../../../src/preview/bounds.js";
import { pageScript } from "../../../src/preview/page-script.js";
import { previewPage } from "../../../src/preview/page.js";
import { readHtml } from "../../gating/preview/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { Box, Edge, Outline, Size } from "../../../src/preview/page-script.js" */

const { edges, connector, rings } = pageScript();

// The width of an em, in pixels, unless a case gives another.
const EM = 16;

/** @param {readonly number[]} box @returns {Box} */
const boxOf = ([x = 0, y = 0, w = 0, h = 0]) => ({ x, y, w, h });

/** @param {number} value  @returns {number}  to two decimals */
const rounded = (value) => Math.round(value * 100) / 100;

/** @param {string} size  as 60x20 @returns {Size} */
const sizeOf = (size) => {
  const [w = 0, h = 0] = size.split("x").map(Number);
  return { w, h };
};

const WIDE = [0, 0, 100, 20];
const AWAY = [200, 100, 50, 20];
const BELOW = [0, 200, 60, 20];
const POINT = [50, 50, 0, 0];

// The outline, the box and the em; then the left edge and the right one, each as its x, its y, its spread, and how far
// in it is at its middle and at its spread.
/** @type {readonly (readonly [string, readonly number[], number, readonly number[], readonly number[]])[]} */
const EDGES = [
  ["", [10, 20, 100, 20], EM, [10, 30, 6, 0, 0], [110, 30, 6, 0, 0]],
  ["", [10, 20, 100, 8], EM, [10, 24, 0, 0, 0], [110, 24, 0, 0, 0]],
  ["one it does not know", [10, 20, 100, 20], EM, [10, 30, 6, 0, 0], [110, 30, 6, 0, 0]],
  ["round", [10, 20, 20, 20], EM, [10, 30, 6, 0, 2], [30, 30, 6, 0, 2]],
  ["round", [10, 20, 200, 20], EM, [10, 30, 1.96, 0, 1.94], [210, 30, 1.96, 0, 1.94]],
  ["round", [10, 20, 0, 0], EM, [10, 20, 0, 0, 0], [10, 20, 0, 0, 0]],
  ["pill", [10, 20, 100, 20], EM, [10, 30, 6, 0, 2], [110, 30, 6, 0, 2]],
  ["pill", [10, 20, 100, 60], EM, [10, 50, 26, 0, 5.42], [110, 50, 26, 0, 5.42]],
  ["pill", [10, 20, 100, 60], 2 * EM, [10, 50, 26, 0, 15.03], [110, 50, 26, 0, 15.03]],
  ["pill", [10, 20, 12, 60], EM, [10, 50, 26, 0, 0.34], [22, 50, 26, 0, 0.34]],
  ["step", [10, 20, 100, 20], EM, [10, 30, 6, 10, 4], [110, 30, 6, 0, 6]],
  ["step", [10, 20, 0, 0], EM, [10, 20, 0, 0, 0], [10, 20, 0, 0, 0]],
  ["line 0 40 100 60", [10, 20, 100, 60], EM, [10, 60, 0, 0, 0], [110, 80, 0, 0, 0]],
];

// What it is; from, to, lane and headed, and the outlines of from and to where they have one; then the line, the head
// and towards.
/** @type {readonly (readonly [string,
 *   readonly [readonly number[], readonly number[], number, boolean, Outline?, Outline?],
 *   readonly [string, string, 1 | -1]])[]} */
const CONNECTORS = [
  [
    "to the right",
    [WIDE, AWAY, 0, true],
    ["M100 10C150 10 150 110 192 110", "M200 110L192 114L192 106Z", 1],
  ],
  [
    "to the left",
    [AWAY, WIDE, 0, true],
    ["M200 110C150 110 150 10 108 10", "M100 10L108 14L108 6Z", -1],
  ],
  [
    "the pair's second from side to side, under the middle of both boxes",
    [WIDE, AWAY, 1, true],
    ["M100 13C150 13 150 113 192 113", "M200 113L192 117L192 109Z", 1],
  ],
  [
    "a pair's last lane from side to side, over the middle of both boxes",
    [WIDE, AWAY, 4, true],
    ["M100 4C150 4 150 104 192 104", "M200 104L192 108L192 100Z", 1],
  ],
  [
    "from a high box, in steps of 6 px, to one lower than a head, at its middle",
    [[0, 0, 100, 60], [200, 100, 50, 4], 2, true],
    ["M100 42C150 42 150 102 192 102", "M200 102L192 106L192 98Z", 1],
  ],
  [
    "24 px apart, still from side to side",
    [WIDE, [124, 0, 50, 20], 0, true],
    ["M100 10C116 10 108 10 116 10", "M124 10L116 14L116 6Z", 1],
  ],
  [
    "23 px apart, an arc",
    [WIDE, [123, 0, 50, 20], 0, true],
    ["M100 4C191.26 4 191.26 16 181 16", "M173 16L181 20L181 12Z", -1],
  ],
  [
    "to a near box a little lower",
    [[0, 0, 40, 20], [50, 6, 40, 20], 0, true],
    ["M40 7C108.26 7 108.26 19 98 19", "M90 19L98 23L98 15Z", -1],
  ],
  [
    "to a near box a little higher, which takes the upper end",
    [[0, 11, 40, 20], [50, 0, 40, 20], 0, true],
    ["M40 21.5C108.26 21.5 108.26 9.5 98 9.5", "M90 9.5L98 13.5L98 5.5Z", -1],
  ],
  [
    "between near boxes 10 px high, 1 px off the middle of each, its control points 6",
    [[0, 0, 40, 10], [50, 0, 40, 10], 0, true],
    ["M40 4C108.26 -1 108.26 11 98 6", "M90 6L98 10L98 2Z", -1],
  ],
  [
    "between near boxes lower than a head, at the middle of each",
    [[0, 0, 40, 4], [50, 0, 40, 4], 0, true],
    ["M40 2C108.26 -4 108.26 8 98 2", "M90 2L98 6L98 -2Z", -1],
  ],
  [
    "from a high box to a near low one",
    [[0, 0, 40, 60], [50, 22, 40, 10], 0, true],
    ["M40 34.5C108.26 34.5 108.26 22.5 98 26", "M90 26L98 30L98 22Z", -1],
  ],
  [
    "one above the other",
    [WIDE, BELOW, 0, true],
    ["M100 10C136 10 136 210 68 210", "M60 210L68 214L68 206Z", -1],
  ],
  [
    "the pair's second",
    [WIDE, BELOW, 1, true],
    ["M100 10C142 10 142 210 68 210", "M60 210L68 214L68 206Z", -1],
  ],
  ["to itself", [WIDE, WIDE, 0, true], ["M100 4C118.26 4 118.26 16 108 16", "M100 16L108 20L108 12Z", -1]],
  [
    "to what holds it",
    [[20, 40, 50, 20], [0, 0, 200, 100], 0, true],
    ["M70 44C218.26 44 218.26 56 208 56", "M200 56L208 60L208 52Z", -1],
  ],
  ["ends of no size", [POINT, POINT, 0, false], ["M50 50C68.26 44 68.26 56 50 50", "", -1]],
  ["a Tracer", [WIDE, AWAY, 0, false], ["M100 10C150 10 150 110 200 110", "", 1]],
  [
    "the pair's second into a wide round box, a level line leading in to its edge",
    [WIDE, [200, 100, 200, 20], 1, true, "", "round"],
    ["M100 13C150 13 150 110.98 192 110.98H192.48", "M200.48 110.98L192.48 114.98L192.48 106.98Z", 1],
  ],
  [
    "between two near round boxes, from the edge of one to the edge of the other",
    [[0, 0, 20, 20], [28, 0, 20, 20], 0, true, "round", "round"],
    ["M18 4H20C66.26 4 66.26 16 56 16H54", "M46 16L54 20L54 12Z", -1],
  ],
  [
    "the pair's third out of a pill",
    [[0, 0, 60, 24], AWAY, 2, true, "pill"],
    ["M56.94 20H60C130 20 130 116 192 116", "M200 116L192 120L192 112Z", 1],
  ],
  [
    "a Tracer into the notch of a step",
    [WIDE, [200, 100, 100, 20], 0, false, "", "step"],
    ["M100 10C150 10 150 110 200 110H210", "", 1],
  ],
  [
    "the pair's second Tracer, to the point of a step, under its tip",
    [[400, 0, 50, 20], [200, 100, 100, 20], 1, false, "", "step"],
    ["M400 13C350 13 350 113 300 113H297", "", -1],
  ],
  [
    "from the rightmost point of a Line to the leftmost of another, whatever the lane",
    [[0, 0, 100, 60], [200, 100, 50, 20], 4, true, "line 0 40 100 60", "line 5 20 50 0"],
    ["M100 60C152.5 60 152.5 120 197 120", "M205 120L197 124L197 116Z", 1],
  ],
];

// The centre, the items of each track, the stage's size, the centre's corner, and each track as x, y and across, then
// its items' corners.
/** @typedef {readonly [readonly [number, number, number], readonly (readonly [number, number])[]]} PlacedTrack */
/** @type {readonly (readonly [string, readonly (readonly string[])[], readonly [number, number],
 *   readonly [number, number], readonly PlacedTrack[]])[]} */
const RINGS = [
  ["60x20", [["40x20"]], [132, 142], [36, 66], [[[0, 10, 132], [[46, -10]]]]],
  ["60x20", [["40x20", "40x20"]], [132, 152], [36, 66], [[[0, 10, 132], [[46, -10], [46, 122]]]]],
  [
    "60x20",
    [["40x20"], ["80x30", "20x20", "20x20"]],
    [287, 302],
    [113, 148],
    [
      [[77, 92, 132], [[46, -10]]],
      [[0, 15, 286], [[103, -15], [257, 205], [9, 205]]],
    ],
  ],
  ["60x20", [[], ["40x20"]], [156, 166], [48, 78], [[[34, 44, 88], []], [[0, 10, 156], [[58, -10]]]]],
  ["0x0", [["40x20"]], [69, 79], [34, 44], [[[0, 10, 68], [[14, -10]]]]],
];

/**
 * The corners of the chevron a step is drawn as, from the page's own text, in hundredths of its width and its height.
 * @returns {readonly (readonly [number, number])[]}
 */
function chevron() {
  const header = [{ kind: "StepBar", key: "bar", steps: [{ key: "step" }] }];
  const { all } = readHtml(
    previewPage(
      /** @type {Tree} */ (
        /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "One step", header })
      ),
    ),
  );
  const path = all.find(({ attributes }) => attributes.get("data-outline") === "step")?.children[0]?.children[0];
  let y = 0;
  //language=RegExp
  return [...String(path?.attributes.get("d")).matchAll(/[MHL]([\d.]+)(?: ([\d.]+))?/gu)].map(([, across, down]) => {
    y = down === undefined ? y : Number(down);
    return [Number(across), y];
  });
}
const CHEVRON = chevron();

/**
 * How far outside what is drawn in a box a point is, in pixels, less than 0 inside it and 0 on its edge: from the form
 * itself, by other arithmetic than the script's.
 * @param {string} outline
 * @param {Box} box
 * @param {number} x
 * @param {number} y
 * @returns {number}
 */
function outside(outline, box, x, y) {
  const [halfWidth, halfHeight] = [box.w / 2, box.h / 2];
  const [across, down] = [Math.abs(x - box.x - halfWidth), Math.abs(y - box.y - halfHeight)];
  switch (outline) {
    case "": {
      return Math.max(across - halfWidth, down - halfHeight);
    }
    case "round": {
      // An ellipse's own equation, over how fast it grows there.
      const [run, rise] = [across / halfWidth, down / halfHeight];
      return (run ** 2 + rise ** 2 - 1) / (2 * Math.hypot(run / halfWidth, rise / halfHeight));
    }
    case "pill": {
      // As far from the box inside the four corners' centres as a corner's radius.
      const radius = Math.min(EM, halfWidth, halfHeight);
      return Math.hypot(Math.max(0, across - halfWidth + radius), Math.max(0, down - halfHeight + radius)) - radius;
    }
    case "step": {
      const level = ((y - box.y) / box.h) * 100;
      const crossings = CHEVRON.flatMap(([oneX, oneY], index) => {
        const [otherX, otherY] = /** @type {readonly [number, number]} */ (CHEVRON[(index + 1) % CHEVRON.length]);
        return oneY !== otherY && (level - oneY) * (level - otherY) <= 0
          ? [box.x + ((oneX + ((otherX - oneX) * (level - oneY)) / (otherY - oneY)) / 100) * box.w]
          : [];
      });
      return Math.max(Math.min(...crossings) - x, x - Math.max(...crossings));
    }
    default: {
      // A Line, met at one of its two points alone.
      const [leftX = NaN, leftY = NaN, rightX = NaN, rightY = NaN] = outline.split(" ").slice(1).map(Number);
      return Math.min(
        Math.hypot(x - box.x - leftX, y - box.y - leftY),
        Math.hypot(x - box.x - rightX, y - box.y - rightY),
      );
    }
  }
}

describe("src/preview/page-script.js", () => {
  for (const [outline, box, em, left, right] of EDGES) {
    it(`finds the edges of the outline "${outline}" in a box ${box.slice(2).join(" by ")}, an em being ${em}`, () => {
      const found = edges(boxOf(box), outline, em);
      /** @param {Edge} edge */
      const numbers = ({ x, y, spread, inset }) => [x, y, spread, inset(0), inset(spread)].map(rounded);
      assert.deepEqual([numbers(found.left), numbers(found.right)], [left, right]);
    });
  }

  for (const [what, [from, to, lane, headed, out = "", into = ""], [line, head, towards]] of CONNECTORS) {
    it(`draws a connector: ${what}`, () => {
      const path = connector(edges(boxOf(from), out, EM), edges(boxOf(to), into, EM), lane, headed);
      assert.deepEqual(path, { line, head, towards });
    });
  }

  // Each outline with the widths of its boxes.
  /** @type {readonly (readonly [Outline, ...number[]])[]} */
  const drawn = [["", 40], ["round", 40, 200], ["pill", 40], ["step", 40, 200], ["line 0 3 40 1", 40]];
  for (const [outline, ...widths] of drawn) {
    it(`starts and ends every connector on the edge of the outline "${outline}", wherever its boxes stand`, () => {
      // Of a box of no height, what stands in it has no edge but the box's.
      const heights = [...(outline === "" ? [0] : []), 4, 8, 10, 14, 20, 24.5, 60];
      // The room between the two boxes, less than none where one is in the other; and how much lower than the middle of
      // the first the middle of the second is.
      const rooms = [-40, -10, 0, 10, 23, 24, 100];
      const offsets = [-100, -12, -11, -6, -0.5, 0, 0.5, 6, 11, 12, 100];
      const isLine = outline.startsWith("line");
      // No head comes to a step, at which a Tracer alone ends.
      const headed = outline !== "step";
      // The start and the way in to the box's side, the curve, and the way in to the end.
      //language=RegExp
      const form = /^M(\S+) (\S+?)(?:H(\S+?))?C\S+ (\S+) \S+ (\S+) (\S+) ([^\sH]+)(?:H(\S+))?$/u;
      /**
       * @param {Box} from
       * @param {Box} to
       * @param {number} lower  how much lower the middle of to is
       * @param {boolean} arc  whether the two are too near for a line from side to side
       */
      const hold = (from, to, lower, arc) => {
        const [out, into] = [from, to].map((box) => edges(box, outline, EM));
        assert.ok(out && into);
        for (let lane = 0; lane <= LANES; lane += 1) {
          const { line, head, towards } = connector(out, into, lane, headed);
          const what = () => `lane ${lane} from ${JSON.stringify(from)} to ${JSON.stringify(to)}: ${line} ${head}`;
          const found = form.exec(line)?.slice(1).map(Number);
          assert.ok(found, what());
          const [startX = NaN, startY = NaN, , firstY = NaN, secondY = NaN, curveX = NaN, endY = NaN, lead] = found;
          const lineX = Number.isNaN(lead) ? curveX : Number(lead);
          // The line ends at the tip, or where the head begins, 8 px before it.
          const tipX = headed ? lineX + 8 * towards : lineX;
          for (const [x, y, box] of /** @type {const} */ ([[startX, startY, from], [tipX, endY, to]])) {
            assert.ok(Math.abs(outside(outline, box, x, y)) < 0.02, what());
            // As near the middle as a whole head beside the box asks, 8 px high.
            assert.ok(isLine || Math.abs(y - box.y - box.h / 2) < Math.max(0, box.h - 8) / 2 + 0.01, what());
          }
          if (headed) {
            const [base, high, low] = [lineX, endY - 4, endY + 4].map(rounded);
            assert.equal(head, `M${rounded(tipX)} ${rounded(endY)}L${base} ${low}L${base} ${high}Z`, what());
            // The head is clear of what it points at, near its tip and at its base.
            for (const part of [0.25, 1]) {
              for (const side of [-4, 4]) {
                const [x, y] = [tipX - 8 * towards * part, endY + side * part];
                assert.ok(outside(outline, to, x, y) > -0.02, what());
              }
            }
          }
          // An arc stays open: its control points are 12 px apart in height at least, the higher box having the upper.
          const down = secondY - firstY;
          assert.ok(!arc || isLine || (Math.abs(down) > 11.98 && down * lower >= 0), what());
        }
      };
      for (const w of widths) {
        for (const high of heights) {
          for (const h of heights) {
            for (const room of rooms) {
              for (const offset of offsets) {
                const one = { x: 0, y: 0, w, h: high };
                const other = { x: w + room, y: high / 2 + offset - h / 2, w, h };
                hold(one, other, offset, room < 24);
                hold(other, one, -offset, room < 24);
              }
            }
          }
        }
      }
    });
  }

  it("ends every lane from side to side at a height of its own, however low the box is, or flat what is in it", () => {
    for (const outline of ["", "round", "pill"]) {
      for (const h of [8, 12, 20, 24.5, 60]) {
        const [from, to] = [edges(boxOf(WIDE), "", EM), edges({ x: 200, y: 100, w: 200, h }, outline, EM)];
        const tips = Array.from({ length: LANES + 1 }, (_, lane) => connector(from, to, lane, true).head.split("L")[0]);
        assert.equal(new Set(tips).size, h > 8 ? tips.length : 1, `${outline} ${h} px high: ${tips.join(" ")}`);
      }
    }
  });

  for (const [centre, tracks, [width, height], [x, y], placed] of RINGS) {
    it(`places ${tracks.map((items) => `[${items.join(", ")}]`).join(", ")} round ${centre}`, () => {
      const plan = rings(
        sizeOf(centre),
        tracks.map((items) => items.map(sizeOf)),
      );
      assert.deepEqual(plan, {
        width,
        height,
        centre: { x, y },
        tracks: placed.map(([[left, top, across], items]) => ({
          x: left,
          y: top,
          across,
          items: items.map(([itemX, itemY]) => ({ x: itemX, y: itemY })),
        })),
      });
    });
  }

  it("lets no two items, and no item and the centre, overlap, whatever their sizes", () => {
    const sizes = ["40x20", "200x24", "12x90", "1x1", "160x160"].map(sizeOf);
    const centre = sizeOf("120x30");
    for (let count = 1; count <= 12; count += 1) {
      for (const tracks of [1, 3]) {
        const items = Array.from({ length: tracks }, (_, track) =>
          Array.from({ length: count }, (__, index) => /** @type {Size} */ (sizes[(index + track) % sizes.length])),
        );
        const plan = rings(centre, items);
        const boxes = [
          { ...plan.centre, ...centre },
          ...plan.tracks.flatMap((track, ring) =>
            track.items.map((spot, index) => ({
              x: track.x + spot.x,
              y: track.y + spot.y,
              .../** @type {Size} */ (items[ring]?.[index]),
            })),
          ),
        ];
        assert.equal(boxes.length, 1 + tracks * count);
        boxes.forEach((one, index) => {
          for (const other of boxes.slice(index + 1)) {
            const apart =
              one.x + one.w <= other.x ||
              other.x + other.w <= one.x ||
              one.y + one.h <= other.y ||
              other.y + other.h <= one.y;
            assert.ok(apart, `${count} items on ${tracks}: ${JSON.stringify(one)} and ${JSON.stringify(other)}`);
          }
        });
      }
    }
  });
});
