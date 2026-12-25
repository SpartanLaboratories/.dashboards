// Holds src/preview/script.js: the text of the page's script and its policy; and that text at work, run against a
// stand-in of a browser on two written pages: what it writes, when it writes it, and what it asks to be told of.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pageScript } from "../../../src/preview/page-script.js";
import { previewPage } from "../../../src/preview/page.js";
import { scriptPolicy, scriptText } from "../../../src/preview/script.js";
import { drawnDocuments, standIn } from "../../gating/preview/support.js";

/** @import { Tree } from "../../../src/elements/types.js" */
/** @import { Box, Size } from "../../../src/preview/page-script.js" */
/** @import { PageNode, StandIn } from "../../gating/preview/support.js" */

const { edges, connector, rings } = pageScript();
const NAMES = ["valid/bars-and-marks.json", "browser-check.json"];

/** @param {string} name @returns {string} */
function pageOf(name) {
  const drawn = drawnDocuments.find((one) => one.name === name);
  assert.ok(drawn, name);
  return previewPage(drawn.document);
}

/** @param {PageNode} node @returns {string} */
const idOf = (node) => node.attributes.get("id") ?? "";

/**
 * Every element an element holds, at any depth.
 * @param {PageNode} node
 * @returns {readonly PageNode[]}
 */
const within = (node) => node.children.flatMap((child) => [child, ...within(child)]);

/** @param {PageNode} node @param {string} name @returns {number} */
//language=RegExp
const pixels = (node, name) => Number(/^(-?[\d.]+)px$/u.exec(node.attributes.get(name) ?? "")?.[1]);

// Where the sheet and the overlay stand in the window: every place is measured from here.
const GROUND = Object.freeze({ x: 11, y: 7, w: 900, h: 2_000 });

/**
 * A layout to run a page in: a box for each element, made from its number; the elements a test takes away or moves;
 * and an item that holds an Orbit as large as the script last made that Orbit's stage, as a browser would lay it out.
 */
function layout() {
  /** @type {Set<string>} */
  const gone = new Set();
  /** @type {Map<string, number>} */
  const moved = new Map();
  /** @param {PageNode} node @returns {Box | undefined} */
  const boxOf = (node) => {
    const id = idOf(node);
    if (gone.has(id)) {
      return undefined;
    }
    if (id === "sheet" || id === "wires") {
      return GROUND;
    }
    //language=RegExp
    const number = Number(/^e(\d+)$/u.exec(id)?.[1] ?? 0);
    const box = {
      x: GROUND.x + ((number * 137) % 700) + (moved.get(id) ?? 0),
      y: GROUND.y + number * 31,
      w: 40 + ((number * 13) % 60),
      h: 20,
    };
    const stage = within(node).find(({ attributes }) => attributes.has("data-orbit"));
    if (stage !== undefined && node.attributes.has("data-item") && stage.attributes.has("--w")) {
      return { ...box, w: pixels(stage, "--w"), h: pixels(stage, "--h") };
    }
    return box;
  };
  return { gone, moved, boxOf };
}

/**
 * The page of a document whose header holds these elements.
 * @param {readonly Record<string, unknown>[]} header
 * @returns {string}
 */
const pageWith = (header) =>
  previewPage(
    /** @type {Tree} */ (
      /** @type {unknown} */ ({ schema: "board-elements/1", kind: "work-board", title: "A header", header })
    ),
  );

/**
 * The page of a document run in a layout of its own.
 * @param {string} name
 */
const run = (name) => runPage(pageOf(name));

/**
 * A page run in a layout of its own.
 * @param {string} html
 */
function runPage(html) {
  const { gone, moved, boxOf } = layout();
  const page = standIn(html, boxOf);
  /** @param {string} id @returns {PageNode} */
  const byId = (id) => /** @type {PageNode} */ (page.all.find((node) => idOf(node) === id));
  const wires = page.all.filter(({ attributes }) => attributes.has("data-from"));
  return { ...page, page, gone, moved, boxOf, byId, wires };
}

/**
 * Runs one pass, asked for by a change of size, and gives what it wrote.
 * @param {StandIn} page
 * @returns {readonly (readonly [string, string, string])[]}
 */
function pass(page) {
  page.writes.length = 0;
  page.changed();
  page.frame();
  return [...page.writes];
}

/**
 * Holds every connector of a page to the functions that place one, for the boxes of its ends and what is drawn in them.
 * @param {ReturnType<typeof run>} run
 */
function holdWires({ wires, byId, boxOf }) {
  const { w: em } = /** @type {Box} */ (boxOf(byId("probe")));
  /** @param {PageNode} node */
  const placed = (node) => {
    const box = /** @type {Box} */ (boxOf(node));
    const outline = node.attributes.get("data-outline") ?? "";
    return edges({ ...box, x: box.x - GROUND.x, y: box.y - GROUND.y }, outline, em);
  };
  for (const { attributes, children } of wires) {
    const [line, mark] = children;
    const headed = !attributes.has("data-text");
    const [from, to] = ["data-from", "data-to"].map((end) => placed(byId(String(attributes.get(end)))));
    assert.ok(line && mark && from && to);
    const path = connector(from, to, Number(attributes.get("data-lane")), headed);
    assert.equal(line.attributes.get("d"), path.line);
    assert.equal(attributes.get("visibility"), "visible");
    if (headed) {
      assert.equal(mark.attributes.get("d"), path.head);
    } else {
      // The text ends 4 px before the end's box, or begins 4 px after it, and stays inside the sheet where that box
      // and the 64 px beside it do, a pixel aside. Rows stand 14 px apart: three over the middle of the edge the line
      // meets, the others under it.
      const long = 7 * mark.text.length;
      const { x, y } = path.towards > 0 ? to.left : to.right;
      const beside = path.towards > 0 ? x - 4 - long : x + 4;
      const inside = to.right.x + 64 <= GROUND.w + 1 ? Math.min(beside, GROUND.w - long - 2) : beside;
      assert.equal(Number(mark.attributes.get("x")), Math.max(2, inside));
      const row = Number(attributes.get("data-row"));
      assert.equal(Number(mark.attributes.get("y")), row < 3 ? y - 4 - 14 * row : y + 2 + 14 * (row - 2));
    }
  }
}

/**
 * Holds every placed Orbit of a page to the function that places one, for the sizes of its centre and its items.
 * @param {ReturnType<typeof run>} run
 */
function holdOrbits({ all, boxOf }) {
  /** @param {PageNode} node @returns {Size} */
  const sizeOf = (node) => {
    const { w, h } = /** @type {Box} */ (boxOf(node));
    return { w, h };
  };
  /** @param {PageNode} node */
  const spot = (node) => ({ x: pixels(node, "--x"), y: pixels(node, "--y") });
  for (const stage of all.filter(({ attributes }) => attributes.has("data-orbit"))) {
    const [centre, ...tracks] = stage.children;
    assert.ok(centre);
    const items = tracks.map(({ children }) => children.filter(({ attributes }) => attributes.has("data-item")));
    assert.deepEqual(
      {
        width: pixels(stage, "--w"),
        height: pixels(stage, "--h"),
        centre: spot(centre),
        tracks: tracks.map((track, ring) => ({
          ...spot(track),
          across: pixels(track, "--d"),
          items: items[ring]?.map(spot),
        })),
      },
      rings(
        sizeOf(centre),
        items.map((list) => list.map(sizeOf)),
      ),
    );
    assert.ok(stage.attributes.has("data-placed"));
    // Each placed track is drawn as a circle, so that what ends at one ends on that circle.
    assert.ok(tracks.every(({ attributes }) => attributes.get("data-outline") === "round"));
  }
}

// Two Orbits, neither in the other: a circle of two items with a Ring on it, an Arrow to that circle, and a circle of
// one item.
const SIDE_BY_SIDE = pageWith([
  { kind: "Chip", key: "a", text: "a", marks: [{ kind: "Arrow", to: "ringed" }] },
  {
    kind: "Orbit",
    key: "one",
    children: [
      {
        kind: "Group",
        key: "ringed",
        marks: [{ kind: "Ring" }],
        children: [{ kind: "Chip", key: "b", text: "b" }, { kind: "Chip", key: "c", text: "c" }],
      },
    ],
  },
  { kind: "Orbit", key: "two", children: [{ kind: "Chip", key: "d", text: "d" }] },
]);

/** @typedef {readonly [number, number, number, number]} Corners  a box's x, y, width and height */

/**
 * What the script writes for Tracers from a Chip to another element on a sheet of 400 by 300, its corner at 0, 0. Each
 * text is 84 px long, ten characters and the two isolates round them.
 * @param {number} count
 * @param {Corners} from  the Chip's box
 * @param {Corners} to  the other element's
 * @param {{ readonly end?: Record<string, unknown>; readonly wide?: number }} [other]  end, the other element, but for
 *   its key, another Chip unless it is given; wide, the width the overlay has by then, the sheet's unless it is given
 * @returns {{ readonly texts: readonly (readonly unknown[])[]; readonly overlay: readonly unknown[] }}  the x and y of
 *   each text, and the measures the overlay is given
 */
function tracers(count, from, to, { end = { kind: "Chip", text: "b" }, wide = 400 } = {}) {
  const marks = Array.from({ length: count }, () => ({ kind: "Tracer", to: "b", text: "over there" }));
  const html = pageWith([
    { kind: "Chip", key: "a", text: "a", marks },
    { ...end, key: "b" },
  ]);
  /** @type {ReadonlyMap<string, Corners>} */
  const boxes = new Map([["e1", from], ["e2", to]]);
  const { all } = standIn(html, (node) => {
    const [x, y, w, h] = boxes.get(idOf(node)) ?? [0, 0, idOf(node) === "wires" ? wide : 400, 300];
    return { x, y, w, h };
  });
  const valuesOf = (/** @type {PageNode} */ { attributes }, /** @type {readonly string[]} */ ...names) =>
    names.map((name) => attributes.get(name));
  const overlay = /** @type {PageNode} */ (all.find((node) => idOf(node) === "wires"));
  return {
    texts: all.filter(({ name }) => name === "text").map((node) => valuesOf(node, "x", "y")),
    overlay: valuesOf(overlay, "--w", "--h"),
  };
}

describe("src/preview/script.js", () => {
  it("gives the function's own text, run with the page's window, and the policy of a text", () => {
    const text = scriptText();
    assert.ok(text.startsWith('"use strict";\n(function pageScript() {'));
    assert.ok(text.endsWith("})().draw(globalThis);\n"));
    assert.ok(text.includes(String(pageScript).replaceAll("\r", "")));
    assert.ok(!text.includes("\r"));
    // The SHA-256 of no bytes at all, in base 64.
    assert.equal(scriptPolicy(""), "'sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU='");
  });

  it("writes each time in the viewer's own zone, and keeps the stamp in its title", () => {
    // A zone whose hour and minute both differ from UTC's: 14:07 there is 19:37.
    const zone = "Asia/Kolkata";
    const before = process.env["TZ"];
    /** @type {readonly PageNode[]} */
    let times;
    process.env["TZ"] = zone;
    try {
      times = NAMES.flatMap((name) => run(name).all.filter((node) => node.name === "time"));
    } finally {
      if (before === undefined) {
        delete process.env["TZ"];
      } else {
        process.env["TZ"] = before;
      }
    }
    assert.equal(times.length, 1);
    const local = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "long",
      timeZone: zone,
    }).formatToParts(new Date("2026-12-20T14:07:00Z"));
    assert.equal(Number(local.find(({ type }) => type === "hour")?.value) % 12, 7);
    assert.equal(Number(local.find(({ type }) => type === "minute")?.value), 37);
    for (const { text, attributes } of times) {
      assert.equal(attributes.get("title"), "2026-12-20T14:07:00Z");
      assert.ok(!text.includes("2026-12-20 14:07:00 UTC"), text);
      for (const part of local.filter(({ type }) => ["year", "hour", "minute", "second"].includes(type))) {
        assert.ok(text.includes(part.value), `${text} holds ${part.value}`);
      }
    }
  });

  it("draws every connector between what is drawn at its two ends", () => {
    for (const name of NAMES) {
      const drawn = run(name);
      assert.ok(drawn.wires.length > 1, name);
      holdWires(drawn);
    }
  });

  it("stands a Tracer's text beside its end, inside the sheet where that end is, and measures the overlay", () => {
    // How the line arrives, its two boxes, the text's x and y, and the overlay's measures.
    /** @type {readonly (readonly [string, Corners, Corners, readonly string[], readonly string[]])[]} */
    const table = [
      ["rightwards", [10, 10, 40, 20], [200, 100, 50, 20], ["112", "106"], ["314px", "124px"]],
      ["rightwards by the left edge", [0, 10, 4, 20], [60, 100, 50, 20], ["2", "106"], ["174px", "124px"]],
      ["leftwards", [280, 10, 40, 20], [100, 100, 50, 20], ["154", "106"], ["384px", "124px"]],
      ["by the right edge", [286, 0, 50, 20], [286, 100, 50, 20], ["314", "106"], ["400px", "124px"]],
      ["a pixel nearer the right edge", [287, 0, 50, 20], [287, 100, 50, 20], ["314", "106"], ["401px", "124px"]],
      ["nearer than that", [287.5, 0, 50, 20], [287.5, 100, 50, 20], ["341.5", "106"], ["428px", "124px"]],
      ["to a box at the right edge", [340, 0, 50, 20], [340, 100, 50, 20], ["394", "106"], ["480px", "124px"]],
      ["past the right edge", [450, 0, 50, 20], [450, 100, 50, 20], ["504", "106"], ["590px", "124px"]],
      ["past the foot", [10, 10, 40, 20], [200, 500, 50, 20], ["112", "506"], ["314px", "524px"]],
      [
        "to a box of broken measures",
        [10.25, 10.5, 40.5, 19.9],
        [200.1, 100.3, 50.2, 19.9],
        ["112.1", "106.25"],
        ["315px", "125px"],
      ],
    ];
    for (const [what, from, to, spot, overlay] of table) {
      assert.deepEqual(tracers(1, from, to), { texts: [spot], overlay }, what);
    }
    // At a Line, beside the point its line meets, which is the lowest of it here.
    const bent = { kind: "Line", points: [{ x: 50, y: 0 }, { x: 10, y: 50 }] };
    assert.deepEqual(tracers(1, [10, 10, 40, 20], [200, 100, 50, 50], { end: bent }), {
      texts: [["122", "146"]],
      overlay: ["314px", "158px"],
    });
    // Inside the sheet still where the overlay is wider, as another end far off makes it.
    assert.deepEqual(tracers(1, [286, 0, 50, 20], [286, 100, 50, 20], { wide: 1_500 }), {
      texts: [["314", "106"]],
      overlay: ["400px", "124px"],
    });
  });

  it("stands the texts at one end in rows, three over the middle of its box and the others under it", () => {
    const { texts, overlay } = tracers(5, [10, 10, 40, 20], [200, 100, 50, 20]);
    assert.deepEqual(texts.map(([, y]) => y), ["106", "92", "78", "126", "140"]);
    assert.deepEqual(overlay, ["314px", "144px"]);
  });

  it("stands every Orbit's items round its centre, an inner Orbit placed before the one that holds it", () => {
    const drawn = run("browser-check.json");
    const depths = drawn.all.flatMap(({ attributes }) => attributes.get("data-orbit") ?? []);
    assert.deepEqual(depths, ["0", "1", "0", "1", "2"]);
    holdOrbits(drawn);
  });

  it("takes no mark of a circle for one of the items on it", () => {
    const drawn = runPage(SIDE_BY_SIDE);
    const ringed = drawn.byId("e3").children.map(({ attributes }) => attributes.has("data-item"));
    assert.deepEqual(ringed, [false, true, true]);
    holdOrbits(drawn);
  });

  it("ends an Arrow on the corner of a Pill, as large as the page's text makes it", () => {
    const marks = Array.from({ length: 3 }, () => ({ kind: "Arrow", to: "b" }));
    /** @type {ReadonlyMap<string, Box>} */
    const boxes = new Map([["e1", { x: 0, y: 0, w: 40, h: 20 }], ["e2", { x: 200, y: 100, w: 100, h: 60 }]]);
    let em = 16;
    const page = standIn(
      pageWith([{ kind: "Chip", key: "a", text: "a", marks }, { kind: "Pill", key: "b", text: "b" }]),
      (node) => boxes.get(idOf(node)) ?? { x: 0, y: 0, w: idOf(node) === "probe" ? em : 900, h: 400 },
    );
    const tip = () => page.all.filter(({ attributes }) => attributes.get("class") === "head").at(-1);
    // The third Arrow meets the Pill 12 px under its middle: between its corners where each is 16 px large, as the text
    // is, and 2.5 px in on one of 30 px.
    assert.equal(tip()?.attributes.get("d"), "M200 142L192 146L192 138Z");
    em = 30;
    pass(page);
    assert.equal(tip()?.attributes.get("d"), "M202.5 142L194.5 146L194.5 138Z");
  });

  it("ends an Arrow on the circle of an Orbit's track, from the first pass on", () => {
    const marks = Array.from({ length: 2 }, () => ({ kind: "Arrow", to: "track" }));
    const items = [{ kind: "Chip", key: "item", text: "item" }];
    const drawn = runPage(
      pageWith([
        { kind: "Chip", key: "a", text: "a", marks },
        { kind: "Orbit", key: "orbit", children: [{ kind: "Group", key: "track", children: items }] },
      ]),
    );
    assert.deepEqual(drawn.wires.map(({ attributes }) => attributes.get("data-to")), ["e3", "e3"]);
    assert.equal(drawn.byId("e3").attributes.get("data-outline"), "round");
    holdWires(drawn);
  });

  it("ends an Arrow at the side of a Group on a canvas, and of an Orbit's circle that is listed", () => {
    /** @param {string} key @param {Record<string, unknown>} child */
    const orbit = (key, child) => ({ kind: "Orbit", key, children: [child] });
    const item = { kind: "Chip", key: "item", text: "item" };
    const canvas = { kind: "canvas", width: 300, height: 100 };
    const marks = [{ kind: "Arrow", to: "canvas" }, { kind: "Arrow", to: "circle" }];
    const drawn = runPage(
      pageWith([
        { kind: "Chip", key: "a", text: "a", marks },
        { kind: "Group", key: "canvas", place: canvas, children: [{ ...item, key: "on", at: { x: 10, y: 10 } }] },
        orbit("1", orbit("2", orbit("3", orbit("4", { kind: "Group", key: "circle", children: [item] })))),
      ]),
    );
    const [group, circle] = drawn.wires.map(({ attributes }) => drawn.byId(String(attributes.get("data-to"))));
    assert.ok(group && circle);
    // The stylesheet draws an edge round the box of both, by their classes and by the canvas the first one holds.
    assert.equal(group.attributes.get("class"), "el box k-group t-neutral");
    assert.ok(group.children.some(({ attributes }) => attributes.get("class") === "body canvas"));
    assert.equal(circle.attributes.get("class"), "track t-neutral");
    assert.deepEqual([group, circle].map(({ attributes }) => attributes.has("data-outline")), [false, false]);
    holdWires(drawn);
  });

  it("ends an Arrow at the side of a Group in any other placement, of a Text and of a Tag", () => {
    const places = [
      { kind: "column" },
      { kind: "wrap" },
      { kind: "grid", columns: 2 },
      { kind: "spiral" },
      { kind: "canvas", width: 100_001, height: 100 },
    ];
    const ends = [
      ...places.map((place, index) => ({ kind: "Group", key: `group-${index}`, place })),
      { kind: "Text", key: "text", text: "a Text" },
      { kind: "Tag", key: "tag", text: "a Tag" },
    ];
    const marks = ends.map(({ key }) => ({ kind: "Arrow", to: key }));
    const drawn = runPage(pageWith([{ kind: "Chip", key: "a", text: "a", marks }, ...ends]));
    const joined = drawn.wires.map(({ attributes }) => drawn.byId(String(attributes.get("data-to"))));
    // The stylesheet draws an edge round the box of each, by its class and the mark, and none of the Groups holds a
    // canvas, which would have it another width.
    assert.deepEqual(joined.map(({ attributes }) => attributes.get("class")), [
      ...places.map(() => "el box k-group t-neutral"),
      "box k-text r-body t-neutral",
      "box k-tag t-neutral",
    ]);
    assert.ok(joined.every(({ attributes }) => attributes.has("data-joined") && !attributes.has("data-outline")));
    assert.ok(!drawn.all.some(({ attributes }) => attributes.get("class")?.split(" ").includes("canvas")));
    holdWires(drawn);
  });

  it("marks the two ends of every connector, and nothing else, before it takes a measure", () => {
    for (const name of NAMES) {
      const { all, page, wires } = run(name);
      const ends = wires.flatMap(({ attributes }) => ["data-from", "data-to"].map((end) => attributes.get(end)));
      const joined = all.filter(({ attributes }) => attributes.has("data-joined"));
      assert.deepEqual(new Set(joined.map(idOf)), new Set(ends), name);
      // The edge that a marked one has from then on may move what stands near it.
      const last = page.writes.findLastIndex(([, what]) => what === "data-joined");
      assert.ok(last !== -1 && last < page.work.indexOf("read"), name);
    }
  });

  it("asks for one frame for any number of changes, and writes nothing in a pass that moves nothing", () => {
    for (const name of NAMES) {
      const { page } = run(name);
      assert.equal(page.frames.length, 0, "the first pass runs at once");
      page.changed();
      page.changed();
      page.listeners.get("resize")?.();
      assert.equal(page.frames.length, 1);
      page.writes.length = 0;
      page.frame();
      assert.deepEqual([page.writes, page.frames.length], [[], 0]);
      page.changed();
      assert.equal(page.frames.length, 1, "a later change asks again");
    }
  });

  it("writes again what a moved end moves, and nothing else", () => {
    const drawn = run("valid/bars-and-marks.json");
    const wire = drawn.wires[0];
    assert.ok(wire);
    drawn.moved.set(String(wire.attributes.get("data-to")), 25);
    const written = pass(drawn.page);
    assert.ok(written.length > 0);
    assert.ok(written.every(([, name]) => ["d", "x", "y"].includes(name)), JSON.stringify(written));
    holdWires(drawn);
  });

  it("hides a connector whose end has no box, and shows it once it has one", () => {
    const drawn = run("valid/bars-and-marks.json");
    const wire = drawn.wires[0];
    assert.ok(wire);
    const end = String(wire.attributes.get("data-to"));
    drawn.gone.add(end);
    assert.deepEqual(pass(drawn.page), [["g", "visibility", "hidden"]]);
    drawn.gone.delete(end);
    assert.deepEqual(pass(drawn.page), [["g", "visibility", "visible"]]);
    holdWires(drawn);
  });

  it("places nothing while the overlay is not laid out, as on paper", () => {
    const drawn = run("browser-check.json");
    drawn.gone.add("wires");
    drawn.moved.set("e1", 50).set("e2", 50).set("e3", 50);
    assert.deepEqual(pass(drawn.page), []);
    drawn.gone.delete("wires");
    assert.ok(pass(drawn.page).length > 0);
    holdWires(drawn);
  });

  it("marks the overlay as drawn before it asks for its box, which it has from then on alone", () => {
    const name = "browser-check.json";
    const { boxOf } = layout();
    /** @param {PageNode} node */
    const isOverlay = (node) => idOf(node) === "wires";
    /** @param {StandIn} page */
    const overlayOf = (page) => /** @type {PageNode} */ (page.all.find(isOverlay)).attributes;
    // As the stylesheet has it: the overlay is laid out once it is marked. On paper it never is.
    const page = standIn(pageOf(name), (node) =>
      isOverlay(node) && !node.attributes.has("data-drawn") ? undefined : boxOf(node),
    );
    assert.ok(overlayOf(page).has("data-drawn") && overlayOf(page).has("--w"));
    const paper = standIn(pageOf(name), (node) => (isOverlay(node) ? undefined : boxOf(node)));
    assert.ok(overlayOf(paper).has("data-drawn") && !overlayOf(paper).has("--w"));
  });

  it("makes the overlay smaller again once an end that was far off is back", () => {
    const { boxOf } = layout();
    let far = 0;
    let end = "";
    const page = standIn(pageOf("valid/bars-and-marks.json"), (node) => {
      const box = /** @type {Box} */ (boxOf(node));
      if (idOf(node) === "wires") {
        // The overlay is as large as its measures ask, so that one taken from its own box would never shrink.
        const [w, h] = ["--w", "--h"].map((name) => pixels(node, name) || 0);
        return { ...box, w: Math.max(box.w, Number(w)), h: Math.max(box.h, Number(h)) };
      }
      return idOf(node) === end ? { ...box, x: box.x + far, y: box.y + far } : box;
    });
    const overlay = /** @type {PageNode} */ (page.all.find((node) => idOf(node) === "wires"));
    const measures = () => ["--w", "--h"].map((name) => pixels(overlay, name));
    const first = measures();
    end = String(page.all.find(({ attributes }) => attributes.has("data-to"))?.attributes.get("data-to"));
    far = 5_000;
    pass(page);
    assert.ok(measures().every((measure, index) => measure > Number(first[index]) + 1_000), String(measures()));
    far = 0;
    pass(page);
    assert.deepEqual(measures(), first);
  });

  it("measures the connectors' ends once the Orbits have placed them", () => {
    const { boxOf } = layout();
    // What stands in an item of an Orbit, by the item, known once the script has measured the item: it stands where the
    // script has written that the item does.
    /** @type {Map<PageNode, PageNode>} */
    const holders = new Map();
    const page = standIn(pageOf("browser-check.json"), (node) => {
      if (node.attributes.has("data-item")) {
        within(node).forEach((inner) => holders.set(inner, holders.get(inner) ?? node));
      }
      const box = boxOf(node);
      const item = holders.get(node);
      return box !== undefined && item?.attributes.has("--x")
        ? { ...box, x: GROUND.x + pixels(item, "--x"), y: GROUND.y + pixels(item, "--y") }
        : box;
    });
    const ends = page.all.flatMap(({ attributes }) => attributes.get("data-to") ?? []);
    assert.ok([...holders.keys()].some((node) => ends.includes(idOf(node))), "a connector ends in an Orbit");
    // The first pass has drawn every connector where its ends stand, so a second finds nothing to move.
    assert.deepEqual(pass(page), []);
  });

  it("takes every measure of the Orbits of one depth, and of the connectors, before it writes any of them", () => {
    /** @param {StandIn} page */
    const workOf = (page) => page.work.map((step) => step.charAt(0)).join("");
    const { wires, page, moved } = run("valid/bars-and-marks.json");
    assert.ok(wires.length > 1);
    // The page has no Orbit. The script writes each time and marks the connectors' ends and the overlay before it
    // measures.
    //language=RegExp
    assert.match(workOf(page), /^w+r+w+$/u);
    for (const { attributes } of wires) {
      moved.set(String(attributes.get("data-to")), 25);
    }
    page.work.length = 0;
    pass(page);
    //language=RegExp
    assert.match(workOf(page), /^r+w+$/u);
    // With two Orbits side by side: the Arrow's two ends marked, and the overlay; its box asked for; both Orbits
    // marked, measured and placed; and then the connectors.
    //language=RegExp
    assert.match(workOf(runPage(SIDE_BY_SIDE).page), /^wwwrwwr+w+r+w+$/u);
    // A time's text comes before all of it, since it moves what stands beside it.
    assert.deepEqual(run("browser-check.json").page.writes[0]?.slice(0, 2), ["time", "textContent"]);
  });

  it("is told of the window, the page shown again, the end of printing and the checkbox, and of every size", () => {
    for (const name of NAMES) {
      const { all, page, wires, byId } = run(name);
      assert.deepEqual([...page.listeners.keys()], ["resize", "pageshow", "afterprint", "facts change"]);
      for (const listener of page.listeners.values()) {
        listener();
        assert.equal(page.frames.length, 1);
        page.frame();
      }
      const orbits = all.filter(({ attributes }) => attributes.has("data-orbit"));
      const expected = new Set([
        byId("sheet"),
        byId("probe"),
        ...wires.flatMap(({ attributes }) =>
          ["data-from", "data-to"].map((end) => byId(String(attributes.get(end)))),
        ),
        ...orbits.flatMap(({ children }) =>
          children.flatMap((child, index) =>
            index === 0 ? [child] : child.children.filter(({ attributes }) => attributes.has("data-item")),
          ),
        ),
      ]);
      assert.equal(page.watched.length, expected.size, name);
      assert.deepEqual(new Set(page.watched), expected, name);
    }
  });
});
