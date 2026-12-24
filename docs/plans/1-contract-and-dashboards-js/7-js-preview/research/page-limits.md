# What one self-contained page can hold, and what it can rely on

## Question

Which limits do current browsers set on a static page made from a `board-elements/1` document of any size and depth,
with any text in it, and which features may the page rely on, so that every valid document is drawn whole?

An answer has to meet these:

- A valid document has no limit of depth, count or length (`validate` reads one nested 200,000 deep), and a key or a
  text may hold any character a JSON string may. What the page cannot show as written, it says.
- Each element takes from one to about four nested HTML elements.
- The page is one file opened from `file:` in current Chrome, Edge, Firefox and Safari. It fetches nothing, declares no
  font face and uses no library. Node 22.12 or newer writes it with no dependency.
- No text of the document can act as markup, attribute, style or script, or reorder the text around it.

Sources were read on 2026-12-23: Chrome 160.0.8195.45, Firefox 162.0.2 (tag `FIREFOX_162_0_2_RELEASE`), WebKit tags
`WebKit-7625.2.8.18.3` and `WebKit-7626.1.17.10.8` (Safari 27.x), the HTML Standard at `dfb63a4`, CSS drafts at
`c097e49`, Unicode 18.0.0.

## Bottom line

- **Keep every HTML element at DOM depth 511 or less** (`<html>` is depth 1). Safari does not render what lies past
  that: its parser flattens the overflow into siblings at depth 512, and its renderer skips every one but a first child.
  Chrome, Edge and Firefox keep and draw the flattened elements, out of place. Cut board nesting at **64 levels** and
  draw each deeper subtree later, from a work list, linked from where it was cut. The writer must not recurse.
- **Write text through one function**: escape `& < > " '`, replace what HTML or a font cannot carry (U+0000, CR, the
  other controls, U+FEFF, lone surrogates, noncharacters, the nine explicit bidirectional controls) with a visible mark,
  and put each string in `<bdi>` with `white-space: pre-wrap`. A literal U+0000 in body text otherwise vanishes without
  trace, and a stray U+2069 closes a CSS isolate early.
- **Carry a `<meta>` policy**: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; base-uri 'none';
  form-action 'none'`. All three engines apply a `<meta>` policy in `<head>` whatever the scheme. It is a cheap second
  line, not a replacement for escaping.
- **Bound every number that reaches layout**: canvas sizes, places and Line points at 100,000; grid columns and empty
  slots drawn at 100. Past a bound, say the document's number in words. Engines saturate, halve or drop huge values.
- **Features**: `light-dark()`, `color-scheme`, `prefers-reduced-motion`, a sibling combinator on the checkbox and
  `ResizeObserver` are safe in all four. Leave out `:has()`, `content-visibility`, anchor positioning and the
  `style-src-elem`/`style-src-attr` split. In forced colours `box-shadow` and gradients disappear.

## Findings

Tiers: **standard** (a specification says it), **engine source** (read in the engine at a release tag, not run),
**common practice**, **one source**, **inference** (worked out here from the sources named).

### 1. Depth

**The HTML Standard sets no limit and expects browsers to** (standard,
[parsing](https://html.spec.whatwg.org/multipage/parsing.html#tree-construction)). Infra lets a user agent impose
[implementation-defined limits](https://infra.spec.whatwg.org/#algorithm-limits). Nothing says what a parser does at
the limit, and the three differ.

| Engine | Parser (engine source) | What the reader sees past it |
|---|---|---|
| Blink (Chrome, Edge) | Past 513 open elements, attaches to the parent's parent; the stack is kept. Max DOM depth about 514. | Everything, flattened into siblings. |
| Gecko (Firefox) | Past stack index 511, appends to the node at index 511. Max DOM depth 513. Logs `errDeepTree`. | Everything, flattened into siblings. |
| WebKit (Safari) | At 512 open elements, pops the current node and attaches beside it. Max DOM depth 512. | Flattened overflow is in the DOM and **not rendered**. |

- Blink: `HTMLConstructionSite::Attach`,
  [`html_construction_site.cc`](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/core/html/parser/html_construction_site.cc).
- Gecko: `nsHtml5TreeBuilder::nodeFromStackWithBlinkCompat`,
  [`nsHtml5TreeBuilder.cpp`](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/parser/html/nsHtml5TreeBuilder.cpp).
- WebKit: `HTMLConstructionSite::attachLater`,
  [`HTMLConstructionSite.cpp`](https://github.com/WebKit/WebKit/blob/WebKit-7626.1.17.10.8/Source/WebCore/html/parser/HTMLConstructionSite.cpp).
  Because it pops the node, a later end tag of the same name closes an ancestor early, so markup after the deep part can
  land outside its container too (inference).

**Layout depth is a separate limit** (engine source):

- **WebKit**: render tree depth 512. Past it nothing gets a box; at exactly 512 only a parent's first child does
  (`TreeResolver::resolveComposedTree`,
  [`StyleTreeResolver.cpp`](https://github.com/WebKit/WebKit/blob/WebKit-7626.1.17.10.8/Source/WebCore/style/StyleTreeResolver.cpp)).
  This is what hides the parser's overflow, and it is why 511, not 512, is the safe depth. The cap dates from
  [bug 157230](https://bugs.webkit.org/show_bug.cgi?id=157230) (2016). A second cap on nested inline formatting
  contexts (2026-09,
  [commit `d0755e5`](https://github.com/WebKit/WebKit/commit/d0755e594a1868366743dd4331b301ceebb4a804)) is also 512 by
  default, so it does not bind in Safari; Apple Mail on iOS uses 100.
- **Gecko**: `MAX_REFLOW_DEPTH` is 1026 reflow frames on 64-bit desktop and 585 on 32-bit Windows and Android
  ([`nsIFrame.h`](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/layout/generic/nsIFrame.h)).
  `nsContainerFrame::IsFrameTreeTooDeep` gives a frame past it no size, so its content does not show. One element can
  make two or more frames (a scroll container, a table cell).
- **Blink**: no layout depth constant was found; its parser cap is what protects layout from stack exhaustion.

**A safe number.** 511 elements including `<html>` and `<body>`, for plain block, flex, grid and inline boxes. Within
it Safari renders everything, Chrome and Firefox do not flatten, and Gecko stays inside 1026 frames at up to two frames
an element (inference). At 64 board levels × 4 HTML levels plus about 16 for the page's wrappers and a leaf's insides,
the deepest element is near 272; about 120 board levels is the ceiling. A narrower cut also reads better, since each
level indents.

**Other parser traps at any depth** (standard): `<a>` inside `<a>` is taken apart by the adoption agency algorithm, and
`<p>`, headings, `<li>`, `<button>` and tables close or move what an author nested in them. A board's elements nest
freely and any of them may carry a link, so draw containers as `<div>` and `<span>`, and draw a link as its own `<a>`
beside an element's content, never around its box.

### 2. Strings

**What the browser does** (standard):

- The input stream normalizes CR LF and lone CR to LF before tokenizing
  ([preprocessing](https://html.spec.whatwg.org/multipage/parsing.html#preprocessing-the-input-stream)). Controls and
  noncharacters in the stream are parse errors that pass through.
- A literal U+0000 is **ignored** in body text, and replaced with U+FFFD in attribute values, `<title>`, `<style>` and
  `<script>`. `&#0;`, a surrogate reference and a reference past U+10FFFF give U+FFFD.
- A numeric reference 0x80–0x9F is remapped to a Windows-1252 character (`&#x85;` shows U+2026), five values apart.
  `&#13;` does put a CR in the DOM.
- UTF-8 carries no surrogate. Node writes a lone one as U+FFFD (checked: `Buffer.from("\ud800")` gives `EF BF BD`), so
  two different keys can become the same bytes. A byte order mark is stripped only from the file's first three bytes
  ([Encoding Standard](https://encoding.spec.whatwg.org/#utf-8-decode)).
- CSS treats a CR in the DOM as a space, and says other Cc controls must show a visible glyph
  ([CSS Text 3](https://drafts.csswg.org/css-text-3/#white-space-processing)).

**Engines do not reliably show controls** (engine test results). Of the 63
[`control-chars-*`](https://wpt.fyi/results/css/css-text/white-space?label=stable) tests in the stable runs of
2026-12-18 to 23: Safari 27.3 passed 62, Edge 159 on Windows 52, Chrome 159 on Linux 29, Firefox 162 on Linux 1. The
results depend partly on platform fonts. Do not rely on the browser: replace.

**The table.** A *mark* is `<span class="ch">U+XXXX</span>` in text (a bordered style tells it from the same letters
typed in a document) and `[U+XXXX]` in an attribute or `<title>`, which cannot hold markup.

| Character | Left as it is | In text | In a double-quoted attribute |
|---|---|---|---|
| `&` | starts a reference | `&amp;` | `&amp;` |
| `<` | opens a tag in text | `&lt;` | `&lt;` |
| `>` | harmless | `&gt;` | `&gt;` |
| `"` | ends a double-quoted value | `&quot;` | `&quot;` |
| `'` | harmless here | `&#39;` | `&#39;` |
| TAB, LF | kept; collapsed unless `pre-wrap` | as is | as is |
| CR | becomes LF; as `&#13;` shows as a space | mark | mark |
| U+0000 | dropped in text, U+FFFD in an attribute | mark | mark |
| U+0001–U+0008, U+000B, U+000C, U+000E–U+001F, U+007F | kept; often invisible | mark | mark |
| U+0080–U+009F | kept literally; remapped as a reference | mark | mark |
| U+FEFF | kept and invisible | mark | mark |
| lone surrogate | written by Node as U+FFFD | mark | mark |
| noncharacter (U+FDD0–U+FDEF, U+xxFFFE, U+xxFFFF) | kept; no glyph | mark | mark |
| U+202A–U+202E, U+2066–U+2069 | reorder text | mark | mark |
| U+061C, U+200E, U+200F | act as strong characters | as is, inside an isolate | as is |
| U+2028, U+2029 | line breaks | as is | as is |
| everything else, U+200C and U+200D included | itself | as is | as is |

- **Iterate by code point** (`for…of`), so that a pair stays whole and a lone surrogate comes out alone;
  `/\p{Surrogate}/u` then finds it.
- **CR.** A mark for every CR is exact but noisy in code with CR LF endings. The quieter form writes CR LF as a line
  break and states once on that element that its lines end CR LF; dropping the CR without a word loses it.
- **`<pre>`** eats one LF straight after its start tag (also when written `&#10;`)
  ([in body](https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inbody)). Always write one LF after
  `<pre>`; the parser takes it and the text stays whole.
- **Direction.** `<bdi>` (or `unicode-bidi: isolate`) keeps right-to-left letters from reordering what stands around
  them. It does **not** contain explicit controls: CSS isolation works by injecting LRI/RLI…PDI and still honours
  controls in the source ([Writing Modes 4](https://drafts.csswg.org/css-writing-modes-4/#bidi-control-codes)), and
  Unicode pairs an isolate with the first unmatched PDI
  ([BD9](https://www.unicode.org/reports/tr9/#BD9)). So a text's own U+2069 closes the page's isolate, and an unclosed
  U+2067 takes the page's PDI for itself (inference from the two). Marking all nine removes the case. In attributes
  and `<title>`, where no element can isolate, wrap the marked string in U+2068 … U+2069.
- **Attributes.** A link's address is the one place a document's string must go into an attribute to work. Make an
  `href` only when the address holds none of the marked characters and `URL.canParse` accepts it; otherwise show it as
  text and say it is not linked. The browser would percent-encode a control or replace U+0000, which changes the
  address.
- **Never use a key as an `id`.** Distinct keys collapse to the same U+FFFD. Number the elements (`e1`, `e2`, …) and
  show the key as text.

### 3. The policy

- **It applies to a file.** Blink, Gecko and WebKit each apply a `<meta>` policy when the element is in `<head>`,
  with no condition on the document's scheme (engine source:
  [Blink `http_equiv.cc`](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/core/loader/http_equiv.cc),
  [Gecko `HTMLMetaElement.cpp`](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/dom/html/HTMLMetaElement.cpp),
  [WebKit `Document.cpp`](https://github.com/WebKit/WebKit/blob/WebKit-7626.1.17.10.8/Source/WebCore/dom/Document.cpp)). Hashes and the
  directives below are far older than current releases.
- **It governs only what follows it** and ignores `frame-ancestors`, `sandbox` and `report-uri`
  ([CSP 3](https://w3c.github.io/webappsec-csp/#meta-element), standard).
- **The hash** is SHA-256, in base64, of the UTF-8 bytes of the `<script>` element's text as parsed: everything between
  the tags, leading and trailing newlines included, with CR LF and CR already turned to LF. So turn the script into LF
  **before** both embedding and hashing (a Windows checkout may hold CR LF), and keep it free of U+0000, `</script` and
  `<!--`. In Node: `createHash('sha256').update(script, 'utf8').digest('base64')`.
- **Styles.** A `<style>` element needs `'unsafe-inline'`, a nonce or its hash in `style-src`; a `style` attribute
  needs `'unsafe-inline'` (or `'unsafe-hashes'` with a hash for each value). A script setting `element.style.left` is
  not blocked; `setAttribute('style', …)` and `style.cssText` are
  ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src)).
- **Why not split `style-src-elem` and `style-src-attr`:** Safari before 26.2 parsed `style-src-elem` and did nothing
  with it, which under `default-src 'none'` blocks the stylesheet. With nothing fetchable, hashing the stylesheet buys
  little.

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'sha256-BASE64'; style-src 'unsafe-inline';
               base-uri 'none'; form-action 'none'">
```

`base-uri` and `form-action` do not fall back to `default-src`, hence they are named. **Not covered:** following a
link, a `<meta http-equiv="refresh">`, and a browser's own look-up of a link's host before it is followed. For the last,
add `<meta http-equiv="x-dns-prefetch-control" content="off">` (non-standard, costless); give links
`rel="noreferrer"`.

**Does it earn its place?** Yes. With correct escaping it never acts. If escaping has a fault, an injected script or
event handler does not run and an injected image or style fetches nothing. It costs one line and one hash. Its one risk
is silent: a wrong hash stops the connectors with only a console message, so a test must recompute the hash from the
written page's own `<script>` text.

### 4. Sizes

| Limit | Value | Tier and source |
|---|---|---|
| Blink, WebKit layout unit | 1/64 px in 32 bits: at most about 33,554,431 px | engine source: [`layout_unit.h`](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/platform/geometry/layout_unit.h), [`LayoutUnit.h`](https://github.com/WebKit/WebKit/blob/WebKit-7626.1.17.10.8/Source/WebCore/platform/LayoutUnit.h) |
| Gecko coordinate | 2^30 − 1 units of 1/60 px: about 17,895,697 px | engine source: [`nsCoord.h`](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/gfx/src/nsCoord.h) |
| A huge authored length | Chrome and Safari clamp near 2^25; Firefox halved a width and ignored a height | one source, 2025-08: [Infinite Pixels](https://meyerweb.com/eric/thoughts/2025/08/07/infinite-pixels/) |
| Grid lines | Blink 10,000,000; WebKit 1,000,000; Gecko 10,000; clamping is allowed | engine source; [CSS Grid](https://drafts.csswg.org/css-grid-2/#overlarge-grids) |
| SVG numbers | at least single precision: integers exact only to 16,777,216 | standard: [SVG 2](https://svgwg.org/svg2-draft/types.html#Precision) |
| CSS numbers | precision and range implementation-defined, converted to the nearest supported | standard: [CSS Values 4](https://drafts.csswg.org/css-values-4/#numeric-ranges) |

Numbers well inside every one of these: **100,000** for a canvas's width and height, a place, a size and a Line's point;
several such canvases one under another still fit Gecko's page. Above it (inference, a design proposal):

- **A canvas** with any number past the bound: draw its children in a column, as for an unknown placement, and state the
  canvas's and each child's numbers. Clamping would stack children on one another and say nothing.
- **A Line** with a point past the bound: draw the short default Line and state its points.
- **A grid**: draw `min(columns, 100)` columns and state the count when it is cut. A billion `1fr` tracks has no
  drawable width, and with gaps even 10,000 columns overflow.
- **A SlotBar**: draw every slot the document lists and at most 100 empty ones; state `max`.
- **Bars**: write each part's share as a percentage computed in the writer, not the raw value as a `flex-grow`.

A JSON integer above 2^53 has already lost digits when `JSON.parse` returns it, and prints as `1e+21` from 10^21.

### 5. Features

Versions from [`@mdn/browser-compat-data`](https://github.com/mdn/browser-compat-data) 8.1.14 (2026-12-17). Current
releases are Chrome and Edge 159–160, Firefox 162, Safari 27.3.

| Feature | Chrome | Edge | Firefox | Safari | Verdict |
|---|---|---|---|---|---|
| Custom properties | 49 (2016) | 15 | 31 | 9.1 | use |
| `prefers-color-scheme` | 76 (2019) | 79 | 67 | 12.1 | use (through `color-scheme`) |
| `color-scheme` | 81 (2020) | 81 | 96 | 13 | use |
| `light-dark()` | 123 (2024-03) | 123 | 120 | 17.5 (2024-05) | use |
| `prefers-reduced-motion` | 74 (2019) | 79 | 63 | 10.1 | use |
| `~` on `:checked` | 1 | 12 | 1 | 3.1 | use |
| `:has()` | 105 (2022) | 105 | 121 (2023-12) | 15.4 | supported, not needed |
| `ResizeObserver` | 64 (2018) | 79 | 69 | 13.1 | use |
| CSS nesting | 120 (2023) | 120 | 117 | 17.2 | supported, a generated sheet does not need it |
| `clip-path` | 55 | 79 | 3.5 | 9.1 | use; it also clips rings and outlines outside the shape |
| `inset` | 87 (2020) | 87 | 66 | 14.1 | use |
| `forced-colors` | 89 (2021) | 79 | 89 | 16, never true | use |
| `forced-color-adjust` | 89 | 79 | 113 | none | avoid relying on it |
| `content-visibility` | 85 | 85 | 125 (2024) | 18 | avoid (section 6) |
| anchor positioning (`anchor-name`) | 125 | 125 | 147 (2026-01) | 26 | newest here; not needed by this question |
| `<meta>` policy, `style-src-elem` | 75 | 79 | 108 | 26.2 (parsed, inert before) | do not split `style-src` |

- **Colours.** `:root { color-scheme: light dark }` with `--system-1: light-dark(#2a78d6, #3987e5)` states each tone
  once; a media query states it twice and leaves native controls and scrollbars to a second declaration. Add
  `<meta name="color-scheme" content="light dark">`, and `@media print { :root { color-scheme: light } }`.
- **Forced colours** (standard, [CSS Color Adjust](https://drafts.csswg.org/css-color-adjust-1/#forced-colors-properties)):
  `box-shadow` and `text-shadow` become none, gradients are removed, and the page's background and border colours are
  replaced. So draw a Ring with `outline` or `border`, draw bar parts and slots as real boxes with borders, not as a
  gradient, and keep every tone also in words. SVG content keeps its own colours (the specification's user-agent rule),
  so a dark connector can vanish on a forced dark page: under `@media (forced-colors: active)` set the paths'
  `stroke` to `CanvasText`.

### 6. A large page

- **Cost** (common practice): every element is parsed, styled and laid out. Lighthouse calls a body of about
  1,400 nodes excessive ([web.dev](https://web.dev/articles/dom-size-and-interactivity)); 100,000 is some seventy times
  that. No timing was measured here.
- **Nested flex and grid** are not exponential in current Blink, which caches its two layout passes
  ([LayoutNG](https://developer.chrome.com/docs/chromium/layoutng), one source); flat columns are still cheaper as
  plain blocks.
- **The checkbox** restyles and relays out every element that shows a fact. Use
  `#facts:checked ~ main .fact { display: … }`. A `:has()` with a sibling combinator is measurably quadratic in Firefox
  ([bug 2083741](https://bugzilla.mozilla.org/show_bug.cgi?id=2083741), open, 2026-10, one report).
- **Animations**: animate `opacity` and `transform` only
  ([web.dev](https://web.dev/articles/animations-guide)); an animated `box-shadow` or colour repaints each frame, and
  thousands of endless animations cost for as long as the page is open (inference). A Pulse can be a pseudo-element
  whose opacity changes.
- **Connectors**: read every box first, then write every path, so that one layout serves all of them.
- **`content-visibility: auto` would break the measuring** (standard,
  [CSS Containment 2](https://drafts.csswg.org/css-contain-2/#content-visibility)). An element off screen takes size
  containment, so it stands at a placeholder size until scrolled near: boxes below it are estimates and move as the
  reader scrolls. It also always applies paint containment, which clips a ring or pulse drawn outside the box. Leave it
  out.

## How comparable projects do it

- **React 19.3.1**, server rendering:
  [`escapeTextForBrowser`](https://github.com/facebook/react/blob/v19.3.1/packages/react-dom-bindings/src/server/escapeTextForBrowser.js)
  replaces `" & ' < >` and nothing else, so U+0000, CR and bidirectional controls go through. It writes an extra LF
  before a `<pre>` or `<textarea>` string that starts with one (`pushStartPreformattedElement` in
  [`ReactFizzConfigDOM.js`](https://github.com/facebook/react/blob/v19.3.1/packages/react-dom-bindings/src/server/ReactFizzConfigDOM.js)).
  It protects against injection, not against text being shown differently from how it was given.
- **webpack-bundle-analyzer 5.4.3**, static report:
  [`renderViewer`](https://github.com/webpack/webpack-bundle-analyzer/blob/v5.4.3/src/template.js) puts data into inline
  scripts with `JSON.stringify(json).replaceAll("<", "\\u003c")`, escapes the title, and writes no policy.
- **Playwright 1.66.1**, HTML report:
  [`_writeReportData`](https://github.com/microsoft/playwright/blob/v1.66.1/packages/playwright/src/reporters/html.ts)
  appends the data as a base64 zip inside a `<template>`, so no document string is ever markup; the page is then built
  by script. No policy is written there. That shape needs the script to show anything.
- **pandoc 3.15**, `--embed-resources`:
  [`makeSelfContained`](https://github.com/jgm/pandoc/blob/3.15/src/Text/Pandoc/SelfContained.hs) turns resources into
  `data:` URIs.

This page is unlike them in that its content is real markup, readable with the script off, and built from strings the
writer does not choose. None of the four marks unshowable characters or bounds depth; those are this page's own work.

## Pitfalls & regrets

- **A recursive writer** overflows the JavaScript stack on a deep document. Use a work list, as the reader does.
- **Output that grows with the square of depth**: indenting by depth, or naming a deferred subtree by its whole path.
  Name it by its own and its parent's key, and write no indentation (which `pre-wrap` would also show).
- **Raw document values in class names or styles.** A reader takes the default for a tone, state or other named value it
  does not know, so a valid document can hold any string there. Look each up in a table (`Object.hasOwn` or a `Map`) and
  write the table's value. An unknown element's `kind` is free text too.
- **A container that is an `<a>`, `<button>`, `<p>` or table**: the parser rearranges the nesting.
- **Depth counted in board levels alone.** Wrappers, `<bdi>`, marks and SVG children count. A Node test can walk the
  written tags and assert the maximum depth, for a 200,000-deep document and for each element kind at the cut.
- **Testing only in Chrome**: it shows the flattened overflow, so a depth fault looks like a layout oddity, while Safari
  drops the content.
- **A hash taken over other bytes than the page holds** (CR LF, a trailing newline added by the template).

## Recommendation for this repo

1. **One iterative writer** with a depth cut of 64 board levels. At the cut, write a line naming the kind and key with a
   link to the block that holds the subtree; write those blocks in a queue after the main content, each headed by the
   key and a link back to where it belongs, each starting again at level 1. State for a child of a canvas or grid that
   it is drawn outside its place.
2. **Containers are `<div>`/`<span>`**; links are their own `<a href rel="noreferrer">`; ids are sequence numbers.
3. **One function for text and one for attribute values**, following the table, used for every string of the document,
   the title, keys, subjects and unknown kinds included. `white-space: pre-wrap; overflow-wrap: anywhere` on what holds
   them.
4. **The `<head>` in this order**: `charset` (within the first 1024 bytes), the policy, the other `<meta>` elements,
   `<title>`, `<style>`. The script goes at the end of `<body>`.
5. **Bounds as in section 4**, each with words; named constants in one place.
6. **`light-dark()`** for the palette, borders and outlines for every mark a tone colours, `opacity`/`transform`
   animations inside `@media (prefers-reduced-motion: no-preference)`, the checkbox by `~`.
7. **No `content-visibility`**, no `:has()`, no split style directives.

The obvious option for depth, nesting the HTML as deep as the document, is rejected: it loses content in Safari and
misplaces it elsewhere. The obvious option for odd characters, leaving them to the browser, is rejected: it drops
U+0000 silently, turns CR into something else and shows controls differently per browser and font.

## Load-bearing claims

1. HTML Standard (`dfb63a4`): "it is recognized that practical concerns will likely force user agents to impose nesting
   depth constraints." [parsing](https://html.spec.whatwg.org/multipage/parsing.html#tree-construction)
2. Blink 160.0.8195.45: `static constexpr unsigned kMaximumHTMLParserDOMTreeDepth = 512;` and
   `if (open_elements_.StackDepth() > kMaximumHTMLParserDOMTreeDepth + 1 && location.parent->parentNode()) {`.
   [header](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/core/html/parser/html_construction_site.h),
   [source](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/core/html/parser/html_construction_site.cc)
3. Gecko 162.0.2: `if (stackPos > 511) { errDeepTree(); return stack[511]->node; }`.
   [source](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/parser/html/nsHtml5TreeBuilder.cpp)
4. WebKit 7626.1.17.10.8: `if (m_openElements.stackDepth() >= m_maximumDOMTreeDepth && task.parent->parentNode()) {
   m_openElements.pop();`, the maximum being `defaultMaximumHTMLParserDOMTreeDepth = 512`.
   [source](https://github.com/WebKit/WebKit/blob/WebKit-7626.1.17.10.8/Source/WebCore/html/parser/HTMLConstructionSite.cpp)
5. WebKit 7625.2.8.18.3, the same rule in 7626: "At the maximum render tree depth, only the first child per parent gets
   a renderer. The HTML parser caps DOM depth by attaching overflow elements as siblings at this boundary".
   [source](https://github.com/WebKit/WebKit/blob/WebKit-7625.2.8.18.3/Source/WebCore/style/StyleTreeResolver.cpp)
6. Gecko 162.0.2: `#  define MAX_REFLOW_DEPTH 1026` (585 on 32-bit Windows and Android), and "frame tree too deep;
   setting zero size and returning".
   [nsIFrame.h](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/layout/generic/nsIFrame.h),
   [nsContainerFrame.cpp](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/layout/generic/nsContainerFrame.cpp)
7. HTML Standard, "in body": "A character token that is U+0000 NULL — Parse error. Ignore the token."
   [link](https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inbody)
8. HTML Standard: "newlines in HTML DOMs are represented by U+000A LF characters, and there are never any U+000D CR
   characters in the input to the tokenization stage."
   [link](https://html.spec.whatwg.org/multipage/parsing.html#preprocessing-the-input-stream)
9. HTML Standard, `pre`: "If the next token is a U+000A LINE FEED (LF) character token, then ignore that token and move
   on to the next one." [link](https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inbody)
10. CSS Writing Modes 4 (`c097e49`): "Note that bidi control codes in the source text are still honored, and might not
    correspond to the document tree structure." [link](https://drafts.csswg.org/css-writing-modes-4/#bidi-control-codes)
11. UAX #9, Unicode 18.0.0, BD9: "Initialize a counter to one. Scan the text following the isolate initiator to the end
    of the paragraph while incrementing the counter at every isolate initiator, and decrementing it at every PDI."
    [link](https://www.unicode.org/reports/tr9/#BD9)
12. CSS Text 3: "Carriage returns (U+000D) are treated identically to spaces (U+0020) in all respects."
    [link](https://drafts.csswg.org/css-text-3/#white-space-processing)
13. CSP 3 (`a204fd8`, webappsec-csp): "Authors are strongly encouraged to place `<meta>` elements as early in the
    document as possible, because policies in `<meta>` elements are not applied to content which precedes them."
    [link](https://w3c.github.io/webappsec-csp/#meta-element)
14. Gecko 162.0.2: `only accept <meta http-equiv="Content-Security-Policy" content=""> if it appears in the <head>
    element.` No scheme test stands there.
    [source](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/dom/html/HTMLMetaElement.cpp)
15. MDN: "styles properties that are set directly on the element's `style` property will not be blocked".
    [link](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src)
16. BCD 8.1.14, `style-src-elem`, Safari before 26.2: "The `style-src-elem` directive was parsed, but had no effect."
    [link](https://webkit.org/b/276931)
17. Blink 160: `using LayoutUnit = FixedPoint<6, int32_t>;`. Gecko 162: `nscoord_MAX = (1 << 30) - 1` at 60 units a px.
    [layout_unit.h](https://github.com/chromium/chromium/blob/160.0.8195.45/third_party/blink/renderer/platform/geometry/layout_unit.h),
    [nsCoord.h](https://github.com/mozilla-firefox/firefox/blob/FIREFOX_162_0_2_RELEASE/gfx/src/nsCoord.h)
18. CSS Color Adjust 1: "'box-shadow' and 'text-shadow' compute to 'none'" in forced colours mode.
    [link](https://drafts.csswg.org/css-color-adjust-1/#forced-colors-properties)
19. CSS Containment 2: a skipped element's used `contain` turns on "layout containment, style containment, paint
    containment, and size containment". [link](https://drafts.csswg.org/css-contain-2/#content-visibility)
20. HTML Standard: the character encoding declaration "must be serialized completely within the first 1024 bytes of the
    document." [link](https://html.spec.whatwg.org/multipage/semantics.html#charset)

## Gaps

- **Nothing was run in a browser.** Depth behaviour, the policy on `file:`, forced colours and the grid and canvas
  bounds rest on specifications and source. Worth opening in all four: a page at depth 511 and 513,
  a page with the policy and its hashed script from `file:`, and a page holding every row of the character table.
- **No timing** for a page of 100,000 elements or for thousands of Pulses or connectors.
- **Shipped Safari** was not compared with the WebKit tags read; Apple's binaries may differ.
- **Blink's layout depth**: no constant found, which is not proof there is none.
- **Zoom and device scale** probably lower the reachable CSS-pixel limit in Blink; not sourced. The bound of 100,000
  leaves a wide margin either way.
- **Host look-ups for links on a `file:` page**: whether any browser does them was not established.
- **U+2028 and U+2029** as line breaks in each engine were not checked.
- **Glyphs** for private-use or very new characters depend on the reader's system fonts; the page declares none, so a
  missing glyph cannot be detected or stated.
- **The bounds, the depth cut of 64 and the CR LF form** are proposals chosen with wide margins, not measured optima.
