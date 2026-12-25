# Research: the plain HTML preview

Research for [`SpartanLaboratories/.dashboards#7`](https://github.com/SpartanLaboratories/.dashboards/issues/7),
"The plain HTML preview": unit 4, `js-preview`, of the repository's
[systems design](../../architecture.md#11-decomposition). Each question below bears on one decision of the unit's
implementation plan, and its findings file holds the answer with its sources. What the unit owns is the design's
[§6.2](../../architecture.md#62-module-1-dashboards-js): the Preview system, and the `preview` command of the Tooling
system.

The page the questions are about is one HTML file, opened from a folder. It lays out everything a `board-elements/1`
document holds at once, each element drawn by its kind in its tone's colour, light or dark; an Arrow and a Tracer are
connectors from one element of the page to another, a Pulse moves, and an Orbit is round. A checkbox at the head of the
page shows a line of facts in every element (its kind, key, tone, state and subject) and hides it again, by a rule of
the stylesheet alone.

## Questions

### 1. Lines between elements that the browser has laid out

How should a page's own script draw a connector from one element of the page to another, and keep it in place whenever
the browser lays the page out anew?

**Options worth comparing.**

- An SVG layer over the page, each path computed from the measured boxes of the two elements
  (`getBoundingClientRect`), drawn at load and again when a `ResizeObserver` reports that the page's content, or an
  element a connector joins, has changed its size.
- The same layer, drawn again on the window's `resize` event and on the events of the page's own controls.
- The same layer, drawn again on every animation frame.
- No script: CSS anchor positioning, or boxes whose borders make the line.

**What an answer must meet.**

- The page is one file opened from a folder, with no library and nothing fetched. It declares no font face: its text
  is set in the system's fonts.
- The layout changes when the window, the zoom or the text size changes, and when the checkbox shows or hides the facts,
  which may move an element and leave its own size, or the page's, as it was.
- The elements are HTML boxes in flow, in grids and at stated places on a canvas. None scrolls inside the page and none
  is transformed. The two elements a connector joins may overlap, stand one inside the other, be the same element, be
  empty or have no width, or stand thousands of pixels apart, and a page may hold thousands of connectors.
- A connector leaves the edge of one box and meets the edge of the other, in a tone's colour. An Arrow has a head at the
  end it points to; a Tracer carries a text at one end.
- Where it ends is also said in words beside the element it starts from, with a link, so that the page is read with its
  script off, on paper and by assistive technology.
- The arithmetic from two boxes to a path is a pure function, run in a test without a browser.
- An Orbit's items are placed on circles round its centre by the same script, from their measured sizes, so that no item
  covers another. Placing them changes the size of the page, and so where the connectors end: the two come to rest and
  never call each other without end.

**Evidence that would settle it.** CSSOM View on `getBoundingClientRect`; the Resize Observer specification: when it
reports, that a change of place alone is no report, and what its loop limit does; CSS Font Loading, and whether a page
with no font face has anything to wait for; what a page can measure for print; the state of CSS anchor positioning in
current browsers; the source of libraries that join laid-out elements by lines or keep one element beside another
(LeaderLine, jsPlumb, React Flow, react-xarrows, Floating UI's `autoUpdate`) and the defects their users reported; the
geometry of `perfect-arrows` for two boxes, overlapping ones included; how Cytoscape.js's `concentric` layout chooses a
ring's radius so that its nodes do not overlap.

**Findings:** [`connectors-in-place.md`](connectors-in-place.md).

### 2. What one self-contained page can hold, and what it can rely on

Which limits do current browsers set on a static page made from a document of any size and depth, with any text in it,
and which features may the page rely on, so that every valid document is drawn whole?

**Options worth comparing.**

- For a deep document: HTML nested as deep as the document; or nesting cut at a stated depth, what is deeper drawn after
  the element it stands in, not inside it, and named by where it belongs.
- For text that HTML cannot carry as it is (U+0000, a lone surrogate, a control character, a carriage return): the
  replacement character; a visible name of the character; or what the browser makes of it.
- Against a document whose text holds markup, a style or a script: escaping alone; or escaping, and a Content Security
  Policy in a `<meta>` element that lets the page's own script run by its hash and lets nothing be fetched.
- For the light and the dark colours: custom properties set in a `prefers-color-scheme` media query; or `light-dark()`.

**What an answer must meet.**

- A valid document has no limit of depth, of elements or of length: `validate` reads one nested 200,000 deep. A key and
  a text may hold any character a JSON string may. What the page cannot show as asked it says; nothing is lost in
  silence.
- Each element of the document takes from one to about four nested HTML elements.
- The page opens from a folder (`file:`) in the current releases of Chrome, Edge, Firefox and Safari.
- No text of the document can act as markup, as an attribute, as a style or as a script, nor change the order in which
  the text around it is read (the bidirectional controls).
- The page asks for nothing over the network, whatever the document holds.

**Evidence that would settle it.** The HTML Standard: its tokeniser on U+0000, on a character reference to a control
character and on a carriage return, the line feed after `<pre>`, and what it allows a parser that meets a limit; the
parsers' depth limits in the source of Blink, WebKit and Gecko, and Gecko's limit on the depth of a layout; Content
Security Policy Level 3 on a policy in a `<meta>` element, on hashes and on `style` attributes, and how it applies to a
page opened from `file:`; since when each engine has the features named; how generators of self-contained HTML treat the
same points (React's server rendering, Playwright's HTML report, pandoc's embedded output, webpack-bundle-analyzer).

**Findings:** [`page-limits.md`](page-limits.md).

### 3. The page's script, written once and tested without a browser

How should the code that runs in the page be kept in the package, so that the functions the page runs are the ones the
type check reads and Node's tests run, and so that the code still reaches the page once the whole package is one built
file?

**Options worth comparing.**

- Functions of an ordinary module, put into the page by their own source text (`Function.prototype.toString`).
- The module's source file, read when a page is drawn and put into the page as a module script.
- The script held as a string in a module, which the tests evaluate in a context of its own (`node:vm`).
- The script made by a build step and committed.

**What an answer must meet.**

- The package is plain JavaScript in ES modules, on Node 22.12 or newer, with no dependency at run time and no build
  step. A later unit makes one built file that carries the whole package, which a consumer runs or `require`s, with no
  other file beside it.
- The type check is TypeScript 7.1.2 over JSDoc types, with the language's own library, Node's types and no DOM; its
  settings stay as they are.
- The arithmetic (a path between two boxes, items round a centre) is tested as pure functions. The rest of the script,
  which measures boxes, writes paths and writes each time in the reader's zone, is tested in Node against a stand-in for
  the page, on the very text that stands in the page.
- A test imports Node's own modules, the package's own files and the JSON Schema validator, and nothing else.
- The script's text is the same on every machine for the same version of the package, so that one document always gives
  one page.

**Evidence that would settle it.** ECMA-262 on what `Function.prototype.toString` returns; what breaks a function sent
as its source (a name it takes from its module, esbuild's `keepNames` and its `__name` helper, minifying, coverage
instrumentation), from the issue trackers of the projects that met it; how projects ship a script into a page
(Playwright's and Puppeteer's `evaluate`, Playwright's injected script, `next-themes`' inline script); Node's
documentation of `node:vm`: its stability, what a new context holds, and running a script in it against given objects;
how a type that names only the members of the page a script uses is written in JSDoc without the DOM library.

**Findings:** [`script-from-modules.md`](script-from-modules.md).

## Verification

Each load-bearing claim at the end of the three findings files was read again at its source on 2026-12-23, and so were
the claims the summary adds to them, the last two rows below.

| Claims | Standing |
|---|---|
| [`connectors-in-place.md`](connectors-in-place.md#load-bearing-claims), 1 to 9 and 11 to 18 | hold |
| [`connectors-in-place.md`](connectors-in-place.md#load-bearing-claims), 10 | holds in part: the words stand in an open note of the draft, not in a rule |
| [`page-limits.md`](page-limits.md#load-bearing-claims), 1 to 20 | hold |
| [`script-from-modules.md`](script-from-modules.md#load-bearing-claims), 1 to 12 | hold |
| Since when each browser has `light-dark()` and `color-scheme`; what falls back to `default-src`; that an outline takes no room; what an `id` may hold; how a page's stylesheet and `currentcolor` reach an inline SVG; the errors of `util.parseArgs` | hold |
| What the policy says of a style that a script sets; how a file is created with `wx`, and replaced by a rename | hold in part |

- **The Resize Observer's loop** (`connectors-in-place.md`, 3 and 4). The two sentences stand in the working draft of
  2020-02-11. The editor's draft of today has neither, admits only deeper nodes as before, and the HTML Standard still
  delivers the error for a report it skipped.
- **Gecko's limit on frames** (`page-limits.md`, 6) is applied four frames past the number quoted, and is 585 on 32-bit
  Windows and on every Android build.
- **What rests on reading an engine's source, not on running it**: claims 2 to 6, 14 and 17 of `page-limits.md`.
- **The counters of a coverage tool** (`script-from-modules.md`, 4) are known from one user's report, closed as
  completed on the day it was made.
- **The claims the summary adds.**
  - `light-dark()` takes colours from Chrome and Edge 123, Firefox 120 and Safari 17.5, and `color-scheme` is read from
    81, 96 and 13 ([compat data 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/types/color.json)).
  - Neither `base-uri` nor `form-action` is among the directives that fall back to `default-src`
    ([CSP 3](https://w3c.github.io/webappsec-csp/#directive-fallback-list)).
  - An outline takes no room in the layout ([CSS UI 4](https://drafts.csswg.org/css-ui-4/#outline-props)).
  - An `id` is one character or more, none of them ASCII white space, and a fragment goes to the first element of the
    page that carries it ([HTML](https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute)).
  - The page's stylesheets apply to an inline SVG ([SVG 2](https://svgwg.org/svg2-draft/styling.html)), and
    `currentcolor` is the element's own `color` there
    ([CSS Color 4](https://drafts.csswg.org/css-color-4/#currentcolor-color)).
  - `util.parseArgs`, stable in Node 22.12, throws `ERR_PARSE_ARGS_UNKNOWN_OPTION` for an option it was not told of and
    `ERR_PARSE_ARGS_INVALID_OPTION_VALUE` for a missing value. The second is read in its
    [source](https://github.com/nodejs/node/blob/v22.12.0/lib/internal/util/parse_args/parse_args.js), since the
    [list of errors](https://nodejs.org/docs/v22.12.0/api/errors.html) describes it for a value of the wrong type alone.
  - In part: a policy without `'unsafe-inline'` for styles lets a script set a property of `element.style`
    ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src)); no
    source names `setProperty`. Nothing rests on it: the page's policy allows inline styles.
  - In part: opening a file with `wx` fails with `EEXIST` where the path exists; that a rename replaces its target is
    said of `fs.rename` and not of its promise form ([Node 22.12 `fs`](https://nodejs.org/docs/v22.12.0/api/fs.html)).
    Nothing rests on the second: no file is renamed.

The findings' statements about this repository hold against it: `* text=auto eol=lf` in `.gitattributes`, the words the
rule for the pure folders refuses in `test/gating/src.test.js`, the libraries `tsconfig.json` names, and the places
`CONTRIBUTING.md` gives a test.

### What did not hold in the build

Four statements of the findings and of the summary, held against the page as built in Edge 159 and Chrome 159. None
caused a deviation from the plan, which has each point as it is built ([the connectors and the page's
script](../plan.md#the-connectors-and-the-pages-script), [the stylesheet](../plan.md#the-stylesheet)).

- **The overlay clips what it draws, and the stylesheet alone sizes it** ([the
  overlay](connectors-in-place.md#1-the-overlay), [coming to rest](connectors-in-place.md#3-coming-to-rest), and "The
  overlay" below). A canvas may place a child past its own width or height, outside the wrapper, and an overlay that
  clips at the wrapper's size cuts off the line to it. As built the overlay clips nothing, and the script gives it the
  least width and height that hold every end and every Tracer's text, so that the page scrolls to a line as it does to
  the child. It comes to rest all the same: the overlay is out of the flow, so its size moves no element.
- **`:has()` is left out, as not needed** ([features](page-limits.md#5-features)). Two rules of the stylesheet ask
  whether a Group holds a canvas, `:has(> .canvas)`, since the Group's edge and width depend on it. Neither looks among
  siblings, the form that is slow in Firefox ([a large page](page-limits.md#6-a-large-page)), and a page of 20,000
  canvases opened in about 0.9 s with them and without.
- **A connector joins the sides of two rectangles, and no case is special** ([one
  connector](connectors-in-place.md#4-one-connector), and "The curve" below). A round Box, a Pill, a Badge, a
  DualStatePill, a step, a Line and a circle of an Orbit do not reach their rectangle's sides at every height, so that a
  line to the side ends beside what is drawn. As built such an element names its shape, and the script finds the drawn
  edge at the height of each end; on a low box the ends stand closer together, and none beyond it. A Group, a Text and a
  Tag have no edge of their own to end on: the script marks what a connector joins, and the stylesheet draws one there.
  So the script writes more than numbers.
- **In forced colours a bar's part is a box with a border** ([features](page-limits.md#5-features), and "Features"
  below). As built a part has a border towards the part before it alone, inside the one round the whole strip, so that
  the value of a StatBar is not told from the rest of its total there; its words say it ([known
  gaps](../consequences.md#7-known-gaps)).

## Summary

Three points below did not hold in the build, on the overlay, on the curve and on forced colours: [what did not hold in
the build](#what-did-not-hold-in-the-build).

### Lines between elements that the browser has laid out

**One SVG laid over the page's elements holds every connector. The few events that can change the layout each ask for
one pass, in the next animation frame, that measures the boxes and writes what changed**
([recommendation](connectors-in-place.md#recommendation-for-this-repo)).

- **Nothing in the platform reports that an element moved.** A `ResizeObserver` reports a change of size alone. The five
  libraries read take a move from an event they know or from their caller, and one of them spends an observer on each
  element to see it ([comparison](connectors-in-place.md#how-comparable-projects-do-it)). This page knows every cause:
  the window and its zoom (`resize`), the text size (an observed probe one `em` wide), the checkbox (`change`), a
  checkbox whose state the browser restored without a `change` (`pageshow`), and the return from print (`afterprint`).
  The observer watches the page's wrapper, the probe and every box a pass measures, which also covers a cause from
  outside the page, such as a translation. The page declares no font face, so no font loads after it is drawn and there
  is none to wait for.
- **It comes to rest.** A trigger only asks for a pass, so the observer's callback writes nothing and its loop error
  cannot arise. An Orbit's item is as wide as its content up to a cap in `rem`, wherever it is put, and is put at whole
  pixels; so the pass that follows a change of the page's size computes the same values and writes nothing
  ([coming to rest](connectors-in-place.md#3-coming-to-rest)).
- **The overlay** is the last child of a positioned wrapper that is at least as wide as its widest content, with a
  gutter on the right; it takes the wrapper's whole size by the stylesheet, clips what it draws, takes no clicks and is
  hidden from assistive technology ([overlay](connectors-in-place.md#1-the-overlay)). Its paths are drawn in
  `currentcolor`, which the tone's class sets.
- **The curve.** Two boxes side by side, 24 px apart or more, are joined by an S curve between their facing edges. Every
  other pair, one box above the other, over it, inside it, the same or empty, is joined by an arc out of the two
  right-hand edges, whose bow grows with the distance up to a cap. No pair is special, and the arithmetic takes
  rectangles and gives numbers ([one connector](connectors-in-place.md#4-one-connector)). A straight line would run
  through every box that stands between two boxes of a column.
- **An Orbit's rings.** With `d` the longest diagonal of a ring's items and `g` a gap, a ring of `n` items has the
  larger of two radii: the last ring's plus half of both rings' `d` plus `g`, and, for two items or more,
  `(d + g) / (2 sin(pi / n))`. The centre is ring 0. No two items can then overlap
  ([an Orbit](connectors-in-place.md#5-an-orbit)). Cytoscape.js spaces a ring by the larger of a box's width and height
  instead, which lets neighbours overlap at their corners.
- **What a connector joins is written in the page.** The findings have the script read the ends from the words' links.
  The ends, the tone, the offset between connectors of one pair and a Tracer's text are facts of the document, not of
  the layout; written into the overlay by the code that writes the words, from the same mark, they are checked without
  running a script, and the words and the line still cannot differ. The script measures and writes numbers.
- **With the script off and on paper** the page holds the same words: under the element a connector starts from, the
  element it ends at, as a link. The stylesheet shows the overlay, and places an Orbit's items round it, on a screen and
  after a first pass alone; otherwise the overlay is absent and an Orbit is a list of its tracks
  ([print](connectors-in-place.md#6-print)).
- **What does not fit.** `resize` alone misses the checkbox; a pass on every frame never rests and forces a layout each
  time; CSS anchor positioning cannot tell which of two boxes is on the left, nor read the sizes an Orbit needs
  ([anchor positioning](connectors-in-place.md#css-anchor-positioning)).

### What one self-contained page can hold, and what it can rely on

**The page is written without recursion, nests 64 levels of a board's elements at most, marks every character it cannot
show, bounds every number that reaches the layout, and carries a policy that lets nothing be fetched**
([recommendation](page-limits.md#recommendation-for-this-repo)).

- **Depth.** The engines differ past 512 nested HTML elements: Chrome, Edge and Firefox draw the rest out of place, and
  Safari does not draw it ([depth](page-limits.md#1-depth)). An element stands at depth 511 or less. A board's elements
  are nested 64 levels deep, about 270 nested HTML elements at up to four apiece, which also stays under Gecko's limit
  on frames where that is lowest; what stands deeper is drawn after the rest of the page, in a part of its own, with a
  link each way.
- **Text.** One function writes a text and one an attribute's value. Both escape `&`, `<`, `>`, `"` and `'`, and put a
  visible name, `U+XXXX`, in place of what a page cannot carry or a reader cannot see: U+0000, a carriage return, every
  other control but the tab and the line feed, U+FEFF, a lone surrogate, a noncharacter and the nine explicit
  bidirectional controls ([table](page-limits.md#2-strings)). A text stands in a `<bdi>`, so that its direction stays
  its own. A carriage return before a line feed is marked like any other: it says what the text holds, where a quieter
  form would need a sentence beside the text.
- **A key is never an `id`, a class or a selector.** Two keys may become the same bytes in UTF-8, and a key may hold any
  character but white space. An element is numbered, and a tone, a state or a kind is looked up among the names the
  package knows before anything is written from it.
- **The policy** is `default-src 'none'`, the page's script by its SHA-256, inline styles, and no `base` and no form's
  target. The three engines apply it from a `<meta>` element in the head to a page opened from a folder
  ([the policy](page-limits.md#3-the-policy)). Escaping is what keeps a document's text from acting; the policy stands
  behind it.
- **Bounds.** A canvas, a place on it, a size and a Line's point are drawn up to 100,000 px, where the engines' own
  limits begin at about 16.7 million; at most 100 columns of a grid and 100 empty slots are drawn. Past a bound the page
  says the document's number in words, and a canvas becomes a column ([sizes](page-limits.md#4-sizes)). An Orbit takes
  the same bound for its items and for its tracks: a ring's radius grows with their number, so past 100 of either it
  stays a list. An Orbit that stands in three others is a list too. Each circle is close to twice as wide as the widest
  thing on it, so by the page's own arithmetic Orbits of one small item nested 8 deep are 10,000 px wide and nested 16
  deep 800,000.
- **Features.** `light-dark()` states each tone's two colours once; `prefers-reduced-motion`, a sibling rule on the
  checkbox and `ResizeObserver` are in every current browser ([features](page-limits.md#5-features)). In forced colours
  a shadow and a gradient vanish and an SVG keeps its own colours, so a mark is an outline or a border, a bar's part is
  a box with a border, and a connector takes the system's text colour.
- **A tone never carries text.** Nine tones of the light theme and five of the dark one, the two surfaces among them,
  are under 3:1 on `surface`, so no text is set in a tone or on a tone at full strength. The theme's ink on a tint of 35
  % of any tone over `surface` keeps 5:1 or more in both themes.
- **What does not fit.** HTML nested as deep as the document loses content in Safari. Leaving odd characters to the
  browser drops U+0000 without a trace and shows the others differently from one engine to the next.
  `content-visibility` stands an element off the screen at an assumed size, so a connector would be measured wrong.

### The page's script, written once and tested without a browser

**The whole script is one exported function, `pageScript`, in a module that holds nothing else, and its own source text
is what stands in the page**, as `"use strict";\n(${pageScript})().draw(globalThis);\n` with every line end a line feed,
in a classic script at the end of the body ([recommendation](script-from-modules.md#recommendation-for-this-repo)).

- **One copy.** Called in Node, the function returns its pure functions and `draw`, so the type check, the tests of the
  arithmetic and the page read the same code. A test takes the script out of a written page and runs it with `node:vm`
  against a stand-in of plain objects, with no added package ([worked example](script-from-modules.md#worked-example)).
- **What the browser gives it** is typed by the script's own `@typedef`, which names only the members it uses and
  reaches them through a parameter. A reference to the DOM library in one file would give its names to the whole
  program.
- **What the type check does not see** is a name from the module used inside the function: it passes the check and fails
  in the page. A test holds the module, its comments aside, to `export` and the function's own text
  ([pitfalls](script-from-modules.md#pitfalls-and-regrets)).
- **Where the sources differ.** esbuild's documentation calls sending a function by its text unsupported, because its
  helpers stand outside the function; next-themes, React Router, Puppeteer and Playwright all do it. It holds here
  because nothing rewrites the package's text. The one built file of a later unit keeps it only if its build does not
  rewrite the function either, which a test shows by running the script of a page that file writes and comparing it with
  the package's.
- **What does not fit.** A module's file read when a page is drawn is not there beside one built file, and can only be a
  module script, which Node runs behind an experimental flag alone; a script held as a string is checked by nothing; one
  that a build step writes is a second copy.

### What was run in a browser

A throwaway script wrote the preview's file, with the overlay, the pass, the curve, the rings and every one of the 31
kinds as the design draws them, and each file was opened from `file:` in Edge 159 and Chrome 159 on Windows on
2026-12-23 and 2026-12-24. The files were drawn from the contract's five valid and eleven newer documents; from one made
for the connectors, with an Orbit in an item of an Orbit, a child of an Orbit that is no Group, a part with no share, an
Arrow to its own element, an Arrow to a holder, and two ends 1,100 px apart; from one of odd values, with unshown
characters, kinds named `constructor` and `__proto__`, a canvas and a grid past every bound, and elements nested 200
deep; and from one for each placement and for the kinds that hold others, 64 levels deep.

- **Every connector met both its boxes** after the page loaded, with the facts shown and hidden, in a window 420 px wide
  and back at its width, and with the text at one and a half times its size and back. Each change took one pass that
  wrote and at most one more, which wrote nothing; the browser logged no loop error and no break of the policy, and no
  two items of an Orbit overlapped.
- **Print, script off, reduced motion, forced colours, the dark theme.** On paper and with the script off the overlay
  was absent and the Orbits were lists; a Pulse stood still at its middle strength where reduced motion was asked for.
  Two rules of the stylesheet showed themselves needed: the one that shows the overlay belongs inside `@media screen`,
  and the one that sets a connector's colour in forced colours has to outweigh the tone's own.
- **Size.** A document of 10,000 elements with 1,000 Arrows is a page of 2.4 MB, written in 0.1 s and opened in 0.6 s.
  One of 100,000 elements with 5,000 Arrows is 23 MB, written in 0.8 s and opened in 7.0 s in Edge and 6.1 s in Chrome;
  its facts, every connector drawn again, showed in 3.0 s and 4.0 s.
- **Depth of layout.** Sixty-three Groups in a column, by `wrap`, by a grid or as a canvas, or as many Rows, Cards,
  Legends, Tiles, Switches or Orbits, each in the last and a Label in the innermost, opened in 0.12 s or less: no
  placement's layout grew by a power of its depth.
- **Long lists.** In Node, a list of 200,000 parts, points or tracks spread into one call, as in `Math.max(...values)`,
  threw `RangeError: Maximum call stack size exceeded`. A list of the document's length is folded or walked, never
  spread into a call; a part, a point, a slot, a step, a track, an item, a child, a mark and a selection key were then
  each written 200,000 times over.
- **A small element cannot hold its own words.** The link under a Box 20 px wide broke into a letter to a line. The
  words and the facts of an element that holds no others stand under its box, not in it.

**What neither a source nor a run settles.** Firefox and Safari were not run: for them the page rests on the
specifications and on the engines' source. The curve's constants, the gap, the gutter and the bounds are chosen, with
wide margins, and not measured. A connector is not led round what stands in its way: its line can cross a box between
its two ends, or a text to the right of a pair.
