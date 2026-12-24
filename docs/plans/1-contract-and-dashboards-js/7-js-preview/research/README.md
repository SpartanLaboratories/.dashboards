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
