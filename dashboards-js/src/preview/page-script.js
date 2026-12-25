// The script of the preview's page, as one function that holds all it needs. The page carries the function's own
// source text, so nothing stands in this module beside it, it names nothing outside itself but the language's own
// globals, and its text begins no comment and no script tag of HTML. Its geometry, edges, connector and rings, is pure;
// draw reads and writes the page it is given, and reads the viewer's language and time zone, and nothing else.

//region What the script works with
/**
 * A box, in CSS pixels, from the top left corner of the overlay.
 * @typedef {{ readonly x: number; readonly y: number; readonly w: number; readonly h: number }} Box
 */

/**
 * The size of a box, in CSS pixels.
 * @typedef {{ readonly w: number; readonly h: number }} Size
 */

/**
 * A point, in CSS pixels, from the top left corner of what it stands in: the overlay for a connector, the stage for an
 * Orbit's centre and its tracks, the track's circle for an item.
 * @typedef {{ readonly x: number; readonly y: number }} Spot
 */

/**
 * What is drawn in an element's box where it does not fill the box, as the element's data-outline names it: round, an
 * ellipse; pill, a box whose corners are quarters of a circle, an em across or as large as the box lets them be; step,
 * a chevron; and line, with the places of its leftmost and of its rightmost point, x and y each, from the box's corner.
 * It is empty for what fills its box.
 * @typedef {"" | "round" | "pill" | "step" | `line ${number} ${number} ${number} ${number}`} Outline
 */

/**
 * The left or the right edge of what is drawn in a box, for the connectors that meet it: x, the side of the box, to
 * which their curves run; y, the middle of the edge, which a pair's first connector meets; spread, how far up or down
 * from there another may meet it; and inset, how far in from x the edge is, by the distance from its middle. A Line is
 * met at one point of it, which then is x and y.
 * @typedef {Spot & { readonly spread: number; readonly inset: (off: number) => number }} Edge
 */

/** @typedef {{ readonly left: Edge; readonly right: Edge }} Edges */

/**
 * A connector as it is drawn: the d of its line, the d of its head, empty for one that takes none, and the way it runs
 * into its end, 1 to the right, into the left edge there, and -1 to the left, into the right one.
 * @typedef {{ readonly line: string; readonly head: string; readonly towards: 1 | -1 }} Connector
 */

/**
 * A track as it is placed: the top left corner of its circle, from the stage's, the circle's width, and the top left
 * corner of each of its items, from the circle's.
 * @typedef {{ readonly x: number; readonly y: number; readonly across: number; readonly items: readonly Spot[] }} Track
 */

/**
 * An Orbit as it is placed: the size of its stage, the top left corner of its centre, and its tracks.
 * @typedef {{
 *   readonly width: number;
 *   readonly height: number;
 *   readonly centre: Spot;
 *   readonly tracks: readonly Track[];
 * }} Rings
 */

/**
 * What the script uses of an element of the page.
 * @typedef {object} PageElement
 * @property {Iterable<PageElement>} children
 * @property {{ setProperty(name: string, value: string): void }} style
 * @property {string | null} textContent
 * @property {(name: string) => string | null} getAttribute
 * @property {(name: string) => boolean} hasAttribute
 * @property {(name: string, value: string) => void} setAttribute
 * @property {() => {
 *   readonly left: number;
 *   readonly top: number;
 *   readonly width: number;
 *   readonly height: number;
 * }} getBoundingClientRect
 * @property {() => { readonly length: number }} getClientRects
 * @property {() => number} getComputedTextLength
 * @property {(type: string, listener: () => void) => void} addEventListener
 */

/**
 * What the script uses of a browser's window.
 * @typedef {object} PageWindow
 * @property {{
 *   getElementById(id: string): PageElement | null;
 *   querySelectorAll(selector: string): Iterable<PageElement>;
 * }} document
 * @property {(callback: () => void) => number} requestAnimationFrame
 * @property {new (callback: () => void) => {
 *   observe(target: PageElement, options: { readonly box: "border-box" }): void;
 * }} ResizeObserver
 * @property {(type: string, listener: () => void) => void} addEventListener
 */

/**
 * The script's four functions. edges takes an outline as the page's text has it, and one it does not know as none.
 * @typedef {{
 *   readonly edges: (box: Box, outline: string, em: number) => Edges;
 *   readonly connector: (from: Edges, to: Edges, lane: number, headed: boolean) => Connector;
 *   readonly rings: (centre: Size, tracks: readonly (readonly Size[])[]) => Rings;
 *   readonly draw: (page: PageWindow) => void;
 * }} PageScript
 */
//endregion

/**
 * Makes the script's functions: edges, which finds the two edges of what is drawn in a box; connector, which places a
 * line between two such; rings, which places an Orbit's items on circles round its centre; and draw, which the page
 * runs once, with its window, and which then keeps the page's connectors and Orbits in their places for as long as the
 * page is open. The four share nothing that changes.
 *
 * draw runs on the page's main thread. Once, it writes the text of each time and marks what a connector joins; in each
 * pass, it writes the places, the sizes and the paths of the Orbits, of the connectors and of their overlay. After the
 * first pass it asks for another, one at most for a frame, when the sheet, the text's size, an end of a connector, or
 * the centre or an item of an Orbit changes its size, when the window does, when the checkbox is used, when the page is
 * shown again and when printing ends. It never stops listening.
 *
 * ```mermaid
 * sequenceDiagram
 *     participant B as Browser
 *     participant D as draw
 *     B->>D: the page's script runs
 *     D->>B: write the times, mark what is joined
 *     D->>B: first pass: the Orbits, innermost first, then the connectors
 *     loop for as long as the page is open
 *         B->>D: something changes
 *         D->>B: ask for one frame, if none is asked for
 *         B->>D: the frame
 *         D->>B: a pass: measure, compute, write only what differs
 *     end
 * ```
 * @returns {PageScript}
 */
export function pageScript() {
  // Pixels: the room between two edges from which a connector runs from side to side; how far in front of them its
  // control points stand, at least; how far out an arc's two control points stand, at least, at most, and the height at
  // which they are half-way between; how far each stands off the middle of its edge where the two are on one height;
  // between two connectors of a pair, at most, and between the control points of two arcs; a head's length; from one
  // circle to the next; from one Tracer's text to the next at one end; and the room to the right of every end, which an
  // arc needs and the sheet keeps at its right side: an arc's curve goes three quarters as far out as its control
  // points, and a pixel more with a head, so under 62 in the last lane.
  const SIDE = 24;
  const ARM = 16;
  const BOW_MIN = 16;
  const BOW_MAX = 56;
  const BOW_HALF = 200;
  const APART = 6;
  const LANE = 6;
  const HEAD = 8;
  const GAP = 12;
  const ROW = 14;
  const ROOM = 64;
  // Of the connectors from side to side after a pair's first, how many stand under it, the others over it; and of the
  // Tracers' texts at one end, how many stand over it, the others under it.
  const UNDER = 2;
  const OVER = 3;
  // How far across an edge may run for each pixel down it where a head meets it: as far as a head's own side does, so
  // that the whole head is clear of what it points at.
  const FLAT = 2;

  /** @param {number} value @returns {string} */
  const written = (value) => String(Math.round(value * 100) / 100);

  /** @param {number} x @param {number} y @returns {string} */
  const point = (x, y) => `${written(x)} ${written(y)}`;

  /** @type {PageScript["edges"]} */
  function edges({ x, y, w, h }, outline, em) {
    const [name, ...places] = outline.split(" ");
    if (name === "line") {
      const [leftX = 0, leftY = 0, rightX = 0, rightY = 0] = places.map(Number);
      /** @param {number} across @param {number} down @returns {Edge} */
      const met = (across, down) => ({ x: x + across, y: y + down, spread: 0, inset: () => 0 });
      return { left: met(leftX, leftY), right: met(rightX, rightY) };
    }
    const half = h / 2;
    // As far from the middle as a whole head is still beside the box: not at all on a box no higher than a head.
    const beside = Math.max(0, half - HEAD / 2);
    /** @param {number} spread @param {Edge["inset"]} left @param {Edge["inset"]} right @returns {Edges} */
    const sides = (spread, left, right) => ({
      left: { x, y: y + half, spread, inset: left },
      right: { x: x + w, y: y + half, spread, inset: right },
    });
    if (name === "step") {
      // A notch in the left side and a point at the right one, each a tenth of the width deep. No head comes here: of
      // the marks, a Tracer alone ends at a step.
      const run = h > 0 ? w / 10 / half : 0;
      return sides(beside, (off) => run * (half - off), (off) => run * off);
    }
    // Four corners, each a quarter of an ellipse: of one as large as the box, of a pill's, or of none.
    const pill = name === "pill" ? Math.min(em, w / 2, half) : 0;
    const [across, down] = name === "round" ? [w / 2, half] : [pill, pill];
    const straight = half - down;
    // How far up or down its quarter an edge is no flatter than a head's own side.
    const clear = down > 0 ? (FLAT * down * down) / Math.hypot(across, FLAT * down) : 0;
    /** @param {number} off @returns {number} */
    const inset = (off) => (off > straight ? across * (1 - Math.sqrt(1 - ((off - straight) / down) ** 2)) : 0);
    return sides(Math.min(beside, straight + clear), inset, inset);
  }

  /** @type {PageScript["connector"]} */
  function connector(from, to, lane, headed) {
    const right = to.left.x - from.right.x;
    const left = from.left.x - to.right.x;
    const apart = Math.max(right, left) >= SIDE;
    const towards = apart && right >= left ? 1 : -1;
    const start = apart && towards < 0 ? from.left : from.right;
    const end = towards > 0 ? to.left : to.right;
    // The way it leaves its start, 1 to the right.
    const away = apart ? towards : 1;
    /** @type {number} */
    let startY;
    /** @type {number} */
    let endY;
    /** @type {Spot} */
    let first;
    /** @type {Spot} */
    let second;
    if (apart) {
      // Room between the two: from the edge of one to the facing edge of the other. A pair's first connector stands at
      // the middle of each and the others step from it, by less on a low one, so that every head is on its edge.
      const steps = lane > UNDER ? UNDER - lane : lane;
      /** @param {Edge} edge @returns {number} */
      const along = (edge) => edge.y + steps * Math.min(LANE, edge.spread / UNDER);
      startY = along(start);
      endY = along(end);
      const arm = Math.max(Math.abs(end.x - start.x) / 2, ARM);
      first = { x: start.x + away * arm, y: startY };
      second = { x: end.x - towards * arm, y: endY };
    } else {
      // Less room, one above the other, one in the other, or one and the same: an arc out from their right edges, its
      // upper end on the one whose middle is higher. Where the two middles are nearly on one height its control points
      // stand off both, which keeps it open, and each end follows its own as far as its edge may be met.
      const down = end.y < start.y ? -1 : 1;
      const span = Math.max(Math.abs(end.y - start.y), 2 * APART);
      const off = (span - Math.abs(end.y - start.y)) / 2;
      const bow = BOW_MIN + ((BOW_MAX - BOW_MIN) * span) / (span + BOW_HALF);
      const x = Math.max(start.x, end.x) + bow + lane * LANE;
      startY = start.y - down * Math.min(off, start.spread);
      endY = end.y + down * Math.min(off, end.spread);
      first = { x, y: start.y - down * off };
      second = { x, y: end.y + down * off };
    }
    // The curve runs between the sides of the two boxes, and from each a level line goes on in to the drawn edge, clear
    // of what is drawn over and under it. The line stops where the head begins, so that the head's tip alone touches.
    const startIn = away * start.inset(Math.abs(startY - start.y));
    const endIn = towards * end.inset(Math.abs(endY - end.y));
    const stop = headed ? end.x - HEAD * towards : end.x;
    const line =
      `M${point(start.x - startIn, startY)}${startIn === 0 ? "" : `H${written(start.x)}`}` +
      `C${point(first.x, first.y)} ${point(second.x, second.y)} ${point(stop, endY)}` +
      (endIn === 0 ? "" : `H${written(stop + endIn)}`);
    const base = `L${point(stop + endIn, endY + HEAD / 2)}L${point(stop + endIn, endY - HEAD / 2)}`;
    return { line, head: headed ? `M${point(end.x + endIn, endY)}${base}Z` : "", towards };
  }

  /** @type {PageScript["rings"]} */
  function rings(centre, tracks) {
    /** @param {Size} size @returns {number} */
    const diagonal = (size) => Math.hypot(size.w, size.h);
    let radius = 0;
    let before = diagonal(centre);
    // What the circles and the items reach, from the middle of the centre.
    let left = -centre.w / 2;
    let top = -centre.h / 2;
    let right = centre.w / 2;
    let bottom = centre.h / 2;
    /** @param {Box} box */
    const hold = (box) => {
      left = Math.min(left, box.x);
      top = Math.min(top, box.y);
      right = Math.max(right, box.x + box.w);
      bottom = Math.max(bottom, box.y + box.h);
    };
    const placed = tracks.map((items) => {
      const widest = items.reduce((most, item) => Math.max(most, diagonal(item)), 0);
      // Far enough from the circle inside it, and wide enough for its own items to stand beside each other.
      const around = items.length >= 2 ? (widest + GAP) / (2 * Math.sin(Math.PI / items.length)) : 0;
      radius = Math.max(radius + (before + widest) / 2 + GAP, around);
      before = widest;
      const own = radius;
      // The first item stands at the top of its circle, the others clockwise from there at equal angles.
      const boxes = items.map((item, index) => {
        const angle = (2 * Math.PI * index) / items.length - Math.PI / 2;
        return { x: own * Math.cos(angle) - item.w / 2, y: own * Math.sin(angle) - item.h / 2, w: item.w, h: item.h };
      });
      hold({ x: -own, y: -own, w: 2 * own, h: 2 * own });
      for (const box of boxes) {
        hold(box);
      }
      return { own, boxes };
    });
    return {
      width: Math.ceil(right - left),
      height: Math.ceil(bottom - top),
      centre: { x: Math.round(-centre.w / 2 - left), y: Math.round(-centre.h / 2 - top) },
      tracks: placed.map(({ own, boxes }) => {
        const x = Math.round(-own - left);
        const y = Math.round(-own - top);
        const items = boxes.map((box) => ({ x: Math.round(box.x - left) - x, y: Math.round(box.y - top) - y }));
        return { x, y, across: 2 * Math.round(own), items };
      }),
    };
  }

  /** @type {PageScript["draw"]} */
  function draw(page) {
    const { document } = page;

    // Each time, in the viewer's own zone; its title keeps the stamp as the document has it.
    const local = new Intl.DateTimeFormat(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    });
    for (const time of document.querySelectorAll("time")) {
      time.textContent = local.format(new Date(String(time.getAttribute("datetime"))));
    }

    // The page's own text gives every id the script asks for.
    /** @param {string | null} id @returns {PageElement} */
    const byId = (id) => /** @type {PageElement} */ (document.getElementById(String(id)));
    const sheet = byId("sheet");
    const overlay = byId("wires");
    const probe = byId("probe");
    const orbits = [...document.querySelectorAll("[data-orbit]")].map((stage) => {
      // The page writes a stage's centre first, then its tracks.
      const [centre, ...circles] = /** @type {[PageElement, ...PageElement[]]} */ ([...stage.children]);
      const tracks = circles.map((track) => ({
        track,
        items: [...track.children].filter((child) => child.hasAttribute("data-item")),
      }));
      return { stage, within: Number(stage.getAttribute("data-orbit")), centre, tracks };
    });
    // The innermost Orbits first: an Orbit's size is known once those in it are placed.
    const depths = [...new Set(orbits.map((orbit) => orbit.within))].sort((one, other) => other - one);
    const wires = [...document.querySelectorAll("[data-from]")].map((wire) => {
      // The page writes a connector's line first, then its head or its text.
      const [line, mark] = /** @type {[PageElement, PageElement]} */ ([...wire.children]);
      return {
        wire,
        line,
        mark,
        from: byId(wire.getAttribute("data-from")),
        to: byId(wire.getAttribute("data-to")),
        lane: Number(wire.getAttribute("data-lane")),
        row: Number(wire.getAttribute("data-row")),
        headed: !wire.hasAttribute("data-text"),
      };
    });
    // What a connector joins is marked before anything is measured, since the stylesheet draws an edge there round what
    // has none of its own, and so may move what stands near it.
    for (const { from, to } of wires) {
      from.setAttribute("data-joined", "");
      to.setAttribute("data-joined", "");
    }

    // A value is written only when it differs from the last one written, so that a pass that moves nothing changes
    // nothing and asks for no further pass.
    /** @type {Map<PageElement, Map<string, string>>} */
    const last = new Map();
    /** @param {PageElement} element @param {string} name @param {string} value */
    const write = (element, name, value) => {
      const known = last.get(element) ?? new Map();
      if (known.get(name) === value) {
        return;
      }
      last.set(element, known.set(name, value));
      if (name.startsWith("--")) {
        element.style.setProperty(name, value);
      } else {
        element.setAttribute(name, value);
      }
    };
    /** @param {PageElement} element @param {Spot} spot */
    const writeSpot = (element, spot) => {
      write(element, "--x", `${spot.x}px`);
      write(element, "--y", `${spot.y}px`);
    };
    /** @param {PageElement} element @returns {Size} */
    const sizeOf = (element) => {
      const { width, height } = element.getBoundingClientRect();
      return { w: width, h: height };
    };

    // Each pass measures all it needs, computes, and then writes: once for each depth of Orbits, and once for the
    // connectors, whose ends the Orbits move.
    const placeOrbits = () => {
      for (const depth of depths) {
        const here = orbits.filter((orbit) => orbit.within === depth);
        for (const { stage } of here) {
          write(stage, "data-placed", "");
        }
        const plans = here.map((orbit) => ({
          ...orbit,
          plan: rings(
            sizeOf(orbit.centre),
            orbit.tracks.map(({ items }) => items.map(sizeOf)),
          ),
        }));
        for (const { stage, centre, tracks, plan } of plans) {
          write(stage, "--w", `${plan.width}px`);
          write(stage, "--h", `${plan.height}px`);
          writeSpot(centre, plan.centre);
          tracks.forEach(({ track, items }, ring) => {
            const { x, y, across, items: spots } = /** @type {Track} */ (plan.tracks[ring]);
            writeSpot(track, { x, y });
            write(track, "--d", `${across}px`);
            write(track, "data-outline", "round");
            items.forEach((item, turn) => writeSpot(item, /** @type {Spot} */ (spots[turn])));
          });
        }
      }
    };
    const placeWires = () => {
      const ground = overlay.getBoundingClientRect();
      const { w: wide } = sizeOf(sheet);
      const { w: em } = sizeOf(probe);
      /** @type {Map<PageElement, Edges | undefined>} */
      const ends = new Map();
      /** @param {PageElement} element @returns {Edges | undefined} */
      const endOf = (element) => {
        if (!ends.has(element)) {
          const { left, top, width, height } = element.getBoundingClientRect();
          const box = { x: left - ground.left, y: top - ground.top, w: width, h: height };
          const own = edges(box, element.getAttribute("data-outline") ?? "", em);
          ends.set(element, element.getClientRects().length === 0 ? undefined : own);
        }
        return ends.get(element);
      };
      const drawn = wires.map((own) => {
        const start = endOf(own.from);
        const end = endOf(own.to);
        const path = start && end && connector(start, end, own.lane, own.headed);
        return { ...own, end, path, long: path && !own.headed ? own.mark.getComputedTextLength() : 0 };
      });
      // The overlay holds every end, wherever a canvas puts it, with the arcs and the heads beside it, and every text.
      let right = 0;
      let bottom = 0;
      for (const end of ends.values()) {
        for (const { x, y, spread } of end === undefined ? [] : [end.left, end.right]) {
          right = Math.max(right, x + ROOM);
          bottom = Math.max(bottom, y + spread + HEAD);
        }
      }
      for (const { wire, line, mark, row, headed, end, path, long } of drawn) {
        // An end that is not laid out has no box, and its connector is not shown.
        write(wire, "visibility", path ? "visible" : "hidden");
        if (path === undefined || end === undefined) {
          continue;
        }
        write(line, "d", path.line);
        if (headed) {
          write(mark, "d", path.head);
          continue;
        }
        // A Tracer's text stands beside its end and, where that end is inside the sheet (a pixel aside, for rounding),
        // inside it too; one longer than the sheet begins at its left side, and the page is wider by the rest. Each has
        // a row of its own: the first ones over the middle of the edge there, one above another, the others under it.
        // It keeps 4 px from its end and 2 from the sheet's sides, and the overlay reaches 4 px below its baseline.
        const edge = path.towards > 0 ? end.left : end.right;
        const beside = path.towards > 0 ? edge.x - 4 - long : edge.x + 4;
        const past = end.right.x + ROOM > wide + 1;
        const x = Math.max(2, past ? beside : Math.min(beside, wide - long - 2));
        const y = row < OVER ? edge.y - 4 - row * ROW : edge.y + 2 + (row - OVER + 1) * ROW;
        write(mark, "x", written(x));
        write(mark, "y", written(y));
        right = Math.max(right, x + long + 2);
        bottom = Math.max(bottom, y + 4);
      }
      write(overlay, "--w", `${Math.ceil(right)}px`);
      write(overlay, "--h", `${Math.ceil(bottom)}px`);
    };

    // One pass now, and one before the next frame after anything that can move an end: a size that changes, of the
    // sheet, of the text (the probe is one em wide), of an end or of an Orbit's item; the window; the checkbox; the
    // page shown again; and the end of printing, for which the overlay is absent.
    let waiting = false;
    const pass = () => {
      waiting = false;
      write(overlay, "data-drawn", "");
      if (overlay.getClientRects().length > 0) {
        placeOrbits();
        placeWires();
      }
    };
    const soon = () => {
      if (!waiting) {
        waiting = true;
        page.requestAnimationFrame(pass);
      }
    };
    const watch = new page.ResizeObserver(soon);
    const watched = [
      sheet,
      probe,
      ...wires.flatMap(({ from, to }) => [from, to]),
      ...orbits.flatMap(({ centre, tracks }) => [centre, ...tracks.flatMap(({ items }) => items)]),
    ];
    for (const element of new Set(watched)) {
      watch.observe(element, { box: "border-box" });
    }
    for (const name of ["resize", "pageshow", "afterprint"]) {
      page.addEventListener(name, soon);
    }
    byId("facts").addEventListener("change", soon);
    pass();
  }

  return { edges, connector, rings, draw };
}
