# Lines between elements that the browser has laid out

## Question

How should the one inline script of a self-contained preview page draw a connector (Arrow, Tracer) from one element of
the page to another, keep it in place whenever the browser lays the page out anew, and place an Orbit's items on
circles, so that the two come to rest?

An answer must meet these: one HTML file opened from a folder, no library, nothing fetched, no font face; layout
changes with window, zoom, text size and one checkbox that may move an element without changing its size or the page's;
no element scrolls inside the page or is transformed; connected elements may overlap, nest, coincide, be empty or be
thousands of pixels apart, with thousands of connectors on a page; the arithmetic is pure functions that Node tests
with no DOM; the page reads with its script off, on paper and by assistive technology.

## Bottom line

- One `aria-hidden` SVG, last child of a `position: relative` wrapper, at 100% of its width and height, overflow
  hidden, one user unit per CSS pixel. Coordinates are each element's rectangle minus the SVG's own rectangle. The
  script never sizes it, so it cannot make the page scroll further.
- Every trigger only asks for one pass in the next animation frame: a `ResizeObserver` (wrapper, connector ends, Orbit
  items, a 1em probe), window `resize`, the checkbox's `change`, `pageshow` and `afterprint`. The `change` listener is
  what covers "moved, not resized"; no observer reports a change of place.
- The observer callback writes nothing, so the loop error cannot occur. The layout comes to rest because Orbit items
  have a size that does not depend on where they are put (`width: max-content`), so a second pass computes the same
  values and writes nothing.
- Draw cubic curves, not straight lines: boxes side by side get an S curve between facing edges; all other pairs
  (stacked, overlapping, nested, the same, empty) get an arc out of the right-hand edges into a gutter.
- The ring rule `(d + g) / (2 sin(pi / n))` with `d` the largest diagonal is right, with the centre counted as ring 0
  and `n = 1` left to the ring-to-ring bound. Do not copy Cytoscape.js's `max(width, height)`: it lets boxes overlap.
- Print gets no lines (CSS hides the SVG) and an Orbit in flow (its placement rules sit inside `@media screen`). CSS
  anchor positioning cannot replace the script.

## Findings

Tiers: **consensus** (a specification, or several independent sources), **practice** (what mature libraries do),
**one source**.

### The platform

1. **A Resize Observer reports size, never place.** It compares the current size with the last reported one, and CSS
   transforms do not trigger it. Non-replaced inline elements have an empty content rectangle. Consensus;
   [Resize Observer, Editor's Draft](https://drafts.csswg.org/resize-observer/), 26 October 2026.
2. **Its loop limit prevents a lock-up, not a cycle.** Within one frame the browser delivers, lays out again, and then
   only accepts observations of nodes deeper than the shallowest one just delivered. What is left over is delivered in
   the next frame, and an `error` event with "ResizeObserver loop completed with undelivered notifications." is fired
   at the window. Nothing is thrown into the callback and nothing is lost. Consensus;
   [specification](https://www.w3.org/TR/resize-observer/),
   [MDN](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver).
3. **Order within a frame:** `resize` events, then animation frame callbacks, then style and layout, then Resize
   Observer delivery, then paint. So a frame requested from a `resize` or `change` handler draws in the same frame as
   the change, and a frame requested from an observer callback draws one frame later. Consensus;
   [HTML, event loop](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model),
   21 December 2026.
4. **`resize` covers zoom.** It fires when the viewport's width or height changes, "e.g. as a result of the user
   resizing the browser window, or changing page zoom". Consensus;
   [CSSOM View, resizing viewports](https://drafts.csswg.org/cssom-view/#resizing-viewports), 15 December 2026.
5. **`getBoundingClientRect` on an element with no box returns all zeros**; an element of no width or height with a box
   returns its real position. `getClientRects().length === 0` tells the two apart. Consensus;
   [CSSOM View](https://drafts.csswg.org/cssom-view/#dom-element-getboundingclientrect).
6. **A restored checkbox fires no `change`.** A browser may restore form values on reload or history navigation
   without `input` or `change` events. Consensus;
   [HTML, restore persisted state](https://html.spec.whatwg.org/multipage/browsing-the-web.html#restore-persisted-state).
7. **With no `@font-face` and no script-added font there is nothing to wait for.** The document's `FontFaceSet` holds
   only those two sorts; system fonts are not loaded through it. Do not use `document.fonts`. Consensus;
   [CSS Font Loading 3](https://drafts.csswg.org/css-font-loading/), 22 October 2026.
8. **`pointer-events: none` does not stop text selection by dragging**, so the SVG also needs `user-select: none`
   (with `-webkit-` for Safari before 27.3). Consensus;
   [CSS UI 4](https://drafts.csswg.org/css-ui-4/#pointer-events-control),
   [MDN compat data 8.1.14](https://unpkg.com/@mdn/browser-compat-data@8.1.14/data.json).
9. **An absolutely positioned box with automatic width is fitted into what its insets leave**, so its text wraps
   differently according to `left`. `width: max-content` is the content's size whatever the position. Consensus;
   [CSS Position 3](https://drafts.csswg.org/css-position-3/) (14 May 2026),
   [CSS Sizing 3](https://drafts.csswg.org/css-sizing-3/) (8 October 2026).

### CSS anchor positioning

10. Anchor positioning is in Chrome and Edge 125, Firefox 147 and Safari 26. Consensus;
    [compat data 8.1.14](https://unpkg.com/@mdn/browser-compat-data@8.1.14/data.json), 17 December 2026.
11. `anchor()` is valid only in inset properties. It can stretch a box between two anchors, but CSS cannot read which
    anchor is left of or above the other, nor an angle from them. The known work-round is one element per relative
    position, the wrong ones collapsing to nothing. Consensus for the rule
    ([CSS Anchor Positioning 1](https://drafts.csswg.org/css-anchor-position-1/), 14 November 2026); one source for the
    work-round ([T. Afif](https://blog.master.dev/two-circles-one-arrow-and-anchor-positioning/), whose demos also
    rest on features only Chromium then had).

So the verdict is **no**. A fixed arrangement can be drawn with several boxes per connector and borders for the line,
but not a general one: each connector would need up to four boxes and a generated anchor name per end, the curve and
head could not follow the geometry, there would be no arithmetic to test, and an Orbit needs its items' measured sizes,
which CSS cannot read, so the script is there anyway. Border-made lines without anchors need the two boxes to be at
known places in one layout, which elements in flow and grids are not.

## How comparable projects do it

| Project (version read) | Draws again on | What it misses or does about it |
|---|---|---|
| [LeaderLine 1.0.8](https://github.com/anseki/leader-line/blob/1.0.8/README.md#position) | window `resize`, once a frame | the caller must call `position()` for every other move |
| [react-xarrows 2.2.1](https://github.com/Eliav2/react-xarrows/blob/3508258419aad0e83ebf52e4c3bb49398273a727/src/Xarrow/useXarrowProps.ts) | React commits, window `resize` | re-reads both boxes and compares; moves outside React need a hook |
| [jsPlumb browser-ui 6.2.10](https://unpkg.com/@jsplumb/browser-ui@6.2.10/js/jsplumb.browser-ui.es.js) | `ResizeObserver` on managed elements, only if the size changed | moves need an explicit `revalidate` |
| [React Flow](https://github.com/xyflow/xyflow/blob/69efc8ec49fd8521326898377a568ece0870da7b/packages/react/src/hooks/useUpdateNodeInternals.ts) (`@xyflow/react` 13.1) | one shared `ResizeObserver` on nodes | `useUpdateNodeInternals` for a handle that moved in a node of unchanged size |
| [Floating UI `autoUpdate`, dom 1.8.1](https://github.com/floating-ui/floating-ui/blob/799dfa3c01a50f6e777ea5bf543e5d9865f4cc9c/packages/dom/src/autoUpdate.ts) | scroll, resize, `ResizeObserver`, and an `IntersectionObserver` per reference to see moves; optional frame loop | built for one floating box; the move detector is one observer per element |

This is **practice**: none of them gets moves from the platform; each takes them from an event it knows or from its
caller. This page knows its one cause (the checkbox), so it can listen for it.

Geometry:

- **LeaderLine** picks, of the four edge midpoints of each box, the pair with the shortest distance when the side is
  `auto`, and draws a cubic with a minimum control length (80, `MIN_GRAVITY`).
- **React Flow** `getBezierPath({sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, curvature = 0.25})`
  puts each control point straight out from its side, at half the distance, or at
  `curvature * 25 * sqrt(-distance)` when the other end lies behind
  ([source](https://github.com/xyflow/xyflow/blob/69efc8ec49fd8521326898377a568ece0870da7b/packages/system/src/utils/edges/bezier-edge.ts)).
- **perfect-arrows 0.3.7** `getBoxToBoxArrow(x0, y0, w0, h0, x1, y1, w1, h1, options)` returns start, one control
  point, end and angles. Equal centres give a line from the top of one to the top of the other; overlap is detected and
  bends the arc more; the angles come from many tuned constants aimed at a hand-drawn look
  ([source](https://github.com/steveruizok/perfect-arrows/blob/a7708cec769e03402410695f4be44037e38b3100/src/lib/getBoxToBoxArrow.ts),
  2022). Its interface (rectangles in, numbers out, no DOM) is the right one; its heuristics are not worth porting.
- **Arc diagrams**, vertices on a line with edges as curves to one side, are the established drawing for links among
  items in a row or column ([Wikipedia](https://en.wikipedia.org/wiki/Arc_diagram)).

Rings: Cytoscape.js 3.35.1
[`concentric`](https://github.com/cytoscape/cytoscape.js/blob/v3.35.1/src/extensions/layout/concentric.mjs) takes one
`minDist` for the whole graph, the largest width **or** height of any node plus `minNodeSpacing` (10). A ring of two or
more gets `r >= minDist / |p(dTheta) - p(0)|` (that is, `minDist / (2 sin(pi / n))` for a full circle), the first ring
with one node sits at radius 0, each next ring is at least `minDist` further out, starting at the top and going
clockwise. Four 100 px squares get radius 77.8: neighbours are offset 77.8 px on both axes and overlap.

## Pitfalls and regrets

- **A line to the page's corner.** A hidden or detached end measures as zeros
  ([react-xarrows' own comment](https://github.com/Eliav2/react-xarrows/blob/3508258419aad0e83ebf52e4c3bb49398273a727/src/Xarrow/useXarrowProps.ts)).
  Hide a connector whose end has no box; an end of zero width is valid and is drawn.
- **Items that rewrap when placed.** Without a size independent of position, placing changes the sizes that placing
  was computed from, and the passes can chase each other.
- **Sizing the overlay from `scrollWidth`/`scrollHeight`.** The overlay is itself part of the scrollable overflow, so
  once large it cannot shrink without being reset first. Let CSS size it from the wrapper.
- **Writing sizes inside the observer callback** gives the loop error; Floating UI had to stop observing its floating
  box for a frame to avoid it ([issue 1740](https://github.com/floating-ui/floating-ui/issues/1740)).
- **Only listening to `resize`** misses every other move (LeaderLine's documented limit).
- **Printing screen coordinates.** A LeaderLine user reported lines that no longer met their boxes on paper
  ([issue 221](https://github.com/anseki/leader-line/issues/221), 2021, closed without a change to the library).
- **A frame loop** forces layout sixty times a second for ever. Floating UI offers it for transform animation only.
- **A Pulse animated with `transform`, width, margin or border width** moves or resizes what is measured. Animate
  opacity, colour, `box-shadow` or `outline`.
- **Selectors built from keys.** A key may hold any character. Give each drawn element a generated `id`, point the
  words' links at it, and build one `id` lookup; never a selector from a key, never a search per connector.
- **Connectors that coincide.** A to B and B to A, or two tones between one pair, give the same curve. Offset the bow
  by the connector's index among those of the same pair.
- **Rings grow linearly with the number of items.** A thousand items of diagonal 150 px need a radius of about 25,000
  px. Nothing overlaps, but the page becomes enormous; capping item width keeps `d` small.

## Recommendation for this repo

Measure in the browser, compute in pure functions (rectangles and sizes in, numbers out) in `src/preview/`, write only
what changed. The page's words are the data: the script finds the links written beside each element ("to X", with
`href="#id"`), takes the start from the element the words belong to and the end from the link, so what is drawn and
what is said cannot differ. A frame-batched pass with several plain triggers is preferred to an observer alone (which
misses moves) and to a frame loop (which never rests).

### 1. The overlay

```html
<main class="sheet">
  <!-- the elements -->
  <svg class="wires" aria-hidden="true"></svg>
</main>
```

```css
.sheet { position: relative; display: flow-root; min-width: min-content; padding-inline-end: 4rem; }
.wires { position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; z-index: 1;
  pointer-events: none; -webkit-user-select: none; user-select: none; }
@media print { .wires { display: none; } }
```

- **Where:** inside the wrapper that holds all elements, after them, so it paints over them.
- **Coordinates:** no `viewBox`. `o = svg.getBoundingClientRect()`; a box is `{x: r.left - o.left, y: r.top - o.top,
  w: r.width, h: r.height}`. Both are read in the same pass, so scroll position does not enter.
- **Size:** CSS only. `min-width: min-content` makes the wrapper enclose a canvas or Orbit wider than the window;
  `overflow: hidden` keeps anything drawn from adding scroll.
- **Gutter:** `padding-inline-end` of at least 0.75 of the largest bow plus the stroke. A cubic whose two controls
  stand `bow` beyond the rightmost end reaches at most `0.75 * bow` past it.
- **Out of the way:** `aria-hidden="true"`, nothing focusable inside, `pointer-events: none`, `user-select: none`.
- **Paint:** one `<g>` per connector with `color` set by its tone's class; `stroke: currentColor; fill: none` on the
  line and `fill: currentColor` on the head (a path, not a `<marker>`, so the colour needs no marker support). A
  Tracer's text gets `paint-order: stroke` with a stroke in the page's background colour, so it reads over boxes.

### 2. Triggers and the pass

```js
let queued = false;
const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(pass); } };
function pass() {
  queued = false;
  if (svg.getClientRects().length === 0) return; // not rendered, as in print
  placeOrbits();    // deepest first; for each depth: read all, compute, write what changed
  drawConnectors(); // read all, compute all, write what changed
}
const observer = new ResizeObserver(schedule);
for (const e of new Set([sheet, probe, ...ends, ...orbitItems])) observer.observe(e, { box: "border-box" });
addEventListener("resize", schedule);
checkbox.addEventListener("change", schedule);
addEventListener("pageshow", schedule);   // restored checkbox; also fires after load
addEventListener("afterprint", schedule);
pass();                                   // first drawing, at the end of the body, without waiting for a frame
```

| Change | What catches it |
|---|---|
| Window size, zoom | `resize` (and the observer) |
| Text size setting, text-only zoom | observer: the probe (absolute, hidden, `width: 1em; height: 1em`), the ends, the wrapper |
| Checkbox shows or hides facts, including a move with no size change | `change`; the frame runs before paint and reads the new layout |
| Restored checkbox state | `pageshow` |
| Orbit placement | same pass; the connectors are read after it |
| Anything else that resizes an observed box (late image decode, translated text) | observer |

Needless here: `document.fonts` (no font face), `scroll` (nothing scrolls inside the page and the SVG scrolls with
it), `MutationObserver` (nothing else edits the page), colour-scheme and reduced-motion queries (no geometry),
`IntersectionObserver` move detection, a frame loop, pinch zoom (no new layout). Block or inline-block boxes must be
the ends, so that the observer and the rectangle mean the same box.

In one pass: read the SVG's rectangle and each distinct end once, and each Tracer text's `getComputedTextLength()`;
then compute; then write. Keep the last string written per attribute and property, and write only a different one.
One forced layout serves thousands of connectors.

### 3. Coming to rest

- **The observer callback only calls `schedule`.** Placing an Orbit inside it would resize the wrapper, which is
  shallower than the items just reported, and raise the loop error. Deferred to a frame, it cannot. The cost is one
  frame of lag for changes only the observer sees.
- **Inputs do not depend on outputs.** Give every Orbit item `width: max-content`, in flow and when placed, with a
  `max-width` in `rem` for text items (an item holding a canvas or another Orbit takes no cap). No percentages.
- **Writes are confined.** Paths go into an absolute SVG whose size is the wrapper's, so they resize nothing.
- Therefore: the first pass may change the page's size; the observer asks for a second; it computes the same values,
  writes nothing, and nothing further is reported. Write whole pixels, so that sub-pixel position cannot make a
  measured size differ between passes.
- Nested Orbits are placed innermost first, since an outer item's size includes the inner stage.

Placed layout, so that print and script-off keep flow (child combinators keep a nested, unplaced Orbit out):

```css
@media screen {
  .orbit[data-placed] > .stage { position: relative; width: var(--w); height: var(--h); }
  .orbit[data-placed] > .stage > .item { position: absolute; left: var(--x); top: var(--y); }
}
```

Set the variables with `element.style.setProperty`.

### 4. One connector

Rectangles `a` (start) and `b` (end) as `{x, y, w, h}`; `lane` is the index among connectors of the same pair.
Constants, chosen here and to be tuned by eye: `SIDE = 24`, `ARM = 16`, `BOW_MIN = 16`, `BOW_MAX = 56`,
`BOW_HALF = 200`, `SEP = 6`, `LANE = 6`, `HEAD = 8`.

```js
const right = b.x - (a.x + a.w), left = a.x - (b.x + b.w);
if (Math.max(right, left) >= SIDE) {          // side by side: they cannot overlap
  const d = right >= left ? 1 : -1;
  s = { x: d > 0 ? a.x + a.w : a.x, y: a.y + a.h / 2 + lane * LANE };
  e = { x: d > 0 ? b.x : b.x + b.w, y: b.y + b.h / 2 + lane * LANE };
  const arm = Math.max(Math.abs(e.x - s.x) / 2, ARM);
  c1 = { x: s.x + d * arm, y: s.y };
  c2 = { x: e.x - d * arm, y: e.y };
} else {                                      // stacked, overlapping, nested, same, empty
  let ya = a.y + a.h / 2, yb = b.y + b.h / 2;
  if (Math.abs(yb - ya) < 2 * SEP) { const m = (ya + yb) / 2; ya = m - SEP; yb = m + SEP; }
  const n = Math.abs(yb - ya);
  const bow = BOW_MIN + (BOW_MAX - BOW_MIN) * n / (n + BOW_HALF) + lane * LANE;
  const x = Math.max(a.x + a.w, b.x + b.w) + bow;
  s = { x: a.x + a.w, y: ya };  c1 = { x, y: ya };
  e = { x: b.x + b.w, y: yb };  c2 = { x, y: yb };
}
```

- The line leaves `s` on the edge of `a` and meets `e` on the edge of `b`. No case is special: the same element gives a
  small loop on its right edge, a holder and its child an arc from one right edge to the other, an empty box a loop or
  arc at its place. A box lower than `2 * SEP` has its attach points a few pixels beyond it.
- `bow` grows with the distance and never passes `BOW_MAX` (plus lanes), so longer arcs pass outside shorter ones and
  one 5,000 px long stays in the gutter. Lanes widen the gutter needed: cap `lane` (for example at 4).
- **Head** (Arrow only; a Tracer is a line with a text): `u = unit(e - c2)`, here `(1, 0)` or `(-1, 0)`;
  `tip = e`; `base = e - HEAD * u`; `p1 = base + (HEAD / 2) * (-u.y, u.x)`; `p2 = base - (HEAD / 2) * (-u.y, u.x)`.
  An Arrow's line is `M s C c1 c2 base`, its head `M tip L p1 L p2 Z`. `c2` stays: `ARM` and `BOW_MIN` exceed `HEAD`.
- **Tracer text**, at the end that touches what the figure was drawn from, `t` its measured length and `W` the SVG's
  width: `x = clamp(u.x > 0 ? e.x - 4 - t : e.x + 4, 2, max(2, W - t - 2))`, `y = e.y - 4 - k * lineHeight`, where `k`
  counts the Tracers already ending there.

**Why a curve.** In a long column the centres are on one vertical line, so straight connectors run through every box
between, lie on top of one another and put their heads on edges that text crowds. An elbow out to the right avoids the
boxes, but all vertical legs share one x unless a routing step assigns lanes. An arc whose bow follows the distance
separates nested links by itself, needs four points, and has a horizontal tangent at both ends, which makes the head
trivial. It still crosses boxes that stand to the right in a grid or canvas; routing round obstacles is not worth it
on a page made to be looked at.

### 5. An Orbit

Ring 0 is the centre: `r0 = 0`, `d0` its box's diagonal (0 with no text). For each track `i` outwards, with `n` items
and `d_i` the largest `hypot(w, h)` among them (0 for an empty track):

```
r_i = max( r_(i-1) + (d_(i-1) + d_i) / 2 + g,
           n >= 2 ? (d_i + g) / (2 * sin(pi / n)) : 0 )
item k centre: angle = -pi/2 + 2*pi*k/n          (from the top, clockwise)
               (r_i * cos(angle), r_i * sin(angle))
```

The rule as `(d + g) / (2 sin(pi / n))` is correct. Two qualifications: with `n = 1` the chord bound does not exist and
only the ring-to-ring bound applies, and the first track's inner "ring" is the centre with its own diagonal. It gives
no overlap because any two centres are then at least half the sum of their rings' diagonals apart, which the circles
round the two boxes cannot bridge: neighbours by the chord `2 r sin(pi / n) >= d + g`, different rings by the
difference of radii. A numeric check of 20,000 random orbits (boxes up to 200 px, up to four tracks of eight) found no
overlap with diagonals and overlaps in 1,602 with `max(w, h)`.

The stage is the bounding box of all item boxes, the centre box and the outermost track circle: with `minX`, `minY` its
least corner, `width = ceil(maxX - minX)`, `left = round(cx - w/2 - minX)`, likewise for height and top. Take `g` of
at least 8 px, which also absorbs the rounding. Draw the track circles from the same radii.

The diagonal is generous for wide, low boxes. A tighter bound, if rings come out too large, needs for each pair on a
ring `r >= min( ((w1+w2)/2 + g) / |cos a1 - cos a2|, ((h1+h2)/2 + g) / |sin a1 - sin a2| )`; start without it.

### 6. Print

Hide the SVG in `@media print` and keep the Orbit's placement rules inside `@media screen`. No script is involved, so
it holds however printing is started. Do not redraw on `beforeprint`: page width and page breaks are applied to the
printed layout, which the script has no dependable way to measure. The words beside each element carry every
connector. An Orbit prints as a list of its tracks; printing it round is possible, since its geometry does not depend
on the page width, but a stage wider than the paper is then cut or scaled.

### 7. CSS anchor positioning

Not for this page; findings 10 and 11.

## Load-bearing claims

1. "This specification describes an API for observing changes to Element's size."
   [Resize Observer ED](https://drafts.csswg.org/resize-observer/), 26 October 2026.
2. "Return true if currentSize is not equal to the first entry in this.lastReportedSizes." Same, `isActive()`.
3. "Infinite loop is prevented by shrinking the set of nodes that can notify at every iteration. In each iteration,
   only nodes deeper than the shallowest node in previous iteration can notify."
   [Resize Observer WD](https://www.w3.org/TR/resize-observer/), 11 February 2020.
4. "An error is generated if notification loop completes, and there are undelivered notifications. Elements with
   undelivered notifications will be considered for delivery in the next loop." Same.
5. "For each doc of docs, run the animation frame callbacks for doc", which the same algorithm places before "Gather
   active resize observations at depth resizeObserverDepth for doc."
   [HTML](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model), 21 December 2026.
6. "If doc's viewport has had its width or height changed (e.g. as a result of the user resizing the browser window,
   or changing page zoom, or an iframe element's dimensions are changed)" it fires `resize`.
   [CSSOM View](https://drafts.csswg.org/cssom-view/#resizing-viewports), 15 December 2026.
7. "If the list is empty return a DOMRect object whose x, y, width and height members are zero. If all rectangles in
   list have zero width or height, return the first rectangle in list."
   [CSSOM View](https://drafts.csswg.org/cssom-view/#dom-element-getboundingclientrect), same date.
8. "Restoring the value of form controls as part of this process does not fire any input or change events"
   [HTML](https://html.spec.whatwg.org/multipage/browsing-the-web.html#restore-persisted-state), December 2026.
9. "If a FontFaceSet is a font source, its set entries are initialized as specified in § 4.2 Interaction with CSS's
   @font-face Rule. Otherwise, its set entries are initially empty."
   [CSS Font Loading 3](https://drafts.csswg.org/css-font-loading/), 22 October 2026.
10. With `pointer-events: none`, "clicking and dragging to start a text selection will continue to work as usual."
    [CSS UI 4](https://drafts.csswg.org/css-ui-4/#pointer-events-control), current draft, December 2026.
11. `css.properties.user-select`, Safari: `-webkit-` from 3, unprefixed `"version_added": "27.3"`.
    [compat data 8.1.14](https://unpkg.com/@mdn/browser-compat-data@8.1.14/data.json), 17 December 2026.
12. "Adding `aria-hidden="true"` to an element removes that element and all of its children from the accessibility
    tree." [MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden),
    December 2026.
13. An absolutely positioned box with auto width that is not stretched: "Its automatic size is its fit-content size.",
    within "the inset-modified containing block". [CSS Position 3](https://drafts.csswg.org/css-position-3/), 14 May
    2026.
14. max-content inline size: "Usually the narrowest inline size it could take while fitting around its contents if none
    of the soft wrap opportunities within the box were taken."
    [CSS Sizing 3](https://drafts.csswg.org/css-sizing-3/), 8 October 2026.
15. A box's scrollable overflow includes "The border boxes of all boxes for which it is the containing block and whose
    border boxes are positioned not wholly within its unreachable scrollable overflow region".
    [CSS Overflow 3](https://drafts.csswg.org/css-overflow-3/), 14 December 2026.
16. `anchor()`: "It is only allowed in the inset properties (and is otherwise invalid)."
    [CSS Anchor Positioning 1](https://drafts.csswg.org/css-anchor-position-1/), 14 November 2026.
17. `css.types.anchor`: Chrome `"125"`, Firefox `"147"`, Safari `"26"`.
    [compat data 8.1.14](https://unpkg.com/@mdn/browser-compat-data@8.1.14/data.json).
18. Cytoscape.js sizes a node for ring spacing as `maxNodeSize = Math.max( maxNodeSize, nbb.w, nbb.h );`.
    [concentric.mjs, v3.35.1](https://github.com/cytoscape/cytoscape.js/blob/v3.35.1/src/extensions/layout/concentric.mjs),
    9 December 2026.

## Gaps

- **Nothing was run in a browser.** The behaviour above is from specifications and source. A browser check in Chrome,
  Firefox and Safari should cover: the checkbox with a fixed-size canvas, text-size changes, a wide canvas with the
  100% overlay, the absence of the loop error with nested Orbits, and print preview.
- **No performance measurement** for thousands of observed elements and paths, in layout or paint. If the observer is
  the cost, observe the wrapper and probe only; the events still cover every listed cause.
- **Not covered by any trigger:** a change that moves an end, resizes no observed box and is neither a viewport change
  nor the checkbox (for example a user stylesheet or extension changing margins later). No listed cause does this.
- **`beforeprint` layout:** no source states what a script measures during it. The recommendation does not use it.
- **Forced colours** (Windows high contrast) on the SVG's strokes and text halo was not looked into.
- The constants of the curve, gutter and gap are proposals without a source.
- Lines cross element text where a box lies between two side-by-side ends, or right of a stacked pair. Whether that
  needs a lighter stroke is a matter of looks, to be judged on a drawn page.
