# Implementation plan: the plain HTML preview

Covers: `SpartanLaboratories/.dashboards#7`, "The plain HTML preview", unit `js-preview` of
[`../architecture.md`](../architecture.md#11-decomposition), the fourth unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md), unit `js-preview`; it is binding:
sections [1](../architecture.md#1-requirements), [5](../architecture.md#5-the-repositorys-layout),
[6.2](../architecture.md#62-module-1-dashboards-js), [7](../architecture.md#7-interactions),
[8.1](../architecture.md#81-the-dashboards-skill-claude-globalskillsdashboards),
[9](../architecture.md#9-extension-and-stability), [11](../architecture.md#11-decomposition) and
[12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-7-js-preview`.

Research: [`research/README.md`](research/README.md#summary).

This plans the first drawing of a board's elements: any valid `board-elements/1` document as one self-contained HTML
file, and the command that writes it.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

## Requirements

1. Any document `validate` gives no problem for is drawn as one HTML file, everything it holds on the page at once:
   every Tab, both sides of a Switch, a closed Disclosure's children, every inspector entry. No control of the board
   works; each says in words what it starts as and what its action does. Only the page's links and its one checkbox
   work.
2. Each kind of element is drawn by its kind alone, the same whatever board it stands on: the tones in their light and
   dark colours, by the viewer's theme; the placements, and a canvas's places and sizes, to measure, one CSS pixel for
   each unit, a box being larger than stated only where its border, its padding or its words need more; an Arrow and a
   Tracer as a line between two elements, each end on the edge of what is drawn there, be that a box, an ellipse, a
   pill, a step's chevron or a Line, or the faint edge that a Group, a Text or a Tag with none of its own is given where
   a line joins it, the line whole wherever a canvas puts the two, and between them still when the window, the fonts,
   the zoom or the checkbox move them; an Orbit's items on circles round its centre; a Pulse that moves, and stands
   still at its middle strength where the viewer asks for reduced motion.
3. The page first shows what a reader of the document reads. A checkbox at its head shows the kind, the key, the tone,
   the state and the subject of every element beside it, and hides them again, by CSS alone.
4. A newer document of the major is drawn by the contract's
   [rule for versions](../../../../contract/README.md#the-rule-for-versions): the one line for an element of a kind the
   page does not know; a field, a mark, an action and a placement it does not know left out; the default for a named
   value it does not know, which the facts then say.
5. The page is one file that needs nothing else and fetches nothing: no address but the document's own links. No string
   of a document can become a tag, a style or a script of it. The same document gives the same bytes. It says that it
   is a preview and no board.
6. Everything the page says can be read with its script off: each Arrow and Tracer in words with a link to its end, an
   Orbit as a list, a time as its stamp in UTC. On paper the connectors are in words and an Orbit is a list too, in the
   light theme's colours whatever the viewer's theme.
7. No size and no depth of a valid document stops it from being drawn, or nests its page deeper than a browser draws;
   what is not drawn to measure says so.
8. `node dashboards-js/bin/dashboards.js preview <document> --out <page>` writes it. `--out` must be given. A file that
   is there is replaced only when it is one this command wrote; any other, the document itself among them, is refused
   and left as it is, and so is, on Windows, a name that stands for a stream hidden inside a file. A document with
   problems gives its problems and writes nothing. An option it does not know is refused. Exit codes: 0 written, 1 a
   file, 2 the command line.
9. The package gains no dependency, no exported path and no `bin` field; `src/index.js` does not change.
   `src/preview/` is pure but for two named allowances, and no file of `src/` or `bin/` imports a package; a test holds
   both.
10. The README, the CHANGELOG and `CONTRIBUTING.md` say what the unit adds.

**Acceptance.**

1. Every valid and every newer document of the contract, and the browser checks' document, is drawn as the gating
   cases of the [Test plan](#test-plan) ask.
2. The command answers as [The command](#the-command) has it, with its exit codes, on Linux and on Windows.
3. The page of 100,000 elements, of 100,000 one in another, and of each list of 200,000, is written without a throw,
   its tags at most 512 deep.
4. The browser checks are done in each browser at hand, their outcome recorded in `final-implementation.md` with each
   browser's name and version; a browser not at hand is named as not run.
5. From a clean copy, after `npm ci`, the [Runs](#runs) pass, the type check among them; both runs of continuous
   integration on the change's pull request pass, each running every test set at Node 22.12.0.
6. `git diff --stat` shows no change to `package.json`, `package-lock.json`, `tsconfig.json`, `src/index.js`,
   `src/elements/`, `src/kinds/`, `contract/` or `.github/`.
7. The documents say what the unit adds; the wording scan and the word search find nothing; every link and anchor
   resolves.

## Current state

**Baseline.** `main` at `58e74a6`, the merge of pull request 39, which landed #6; the topic branch adds this issue's
[research](research/README.md) above it.

- **What draws a board today** stands inside each HTML template and works straight from the board's data
  ([architecture, 2.1](../architecture.md#21-the-dashboards-today)). Nothing draws `board-elements/1`.
- **The validation.** `validate(document)` (`dashboards-js/src/elements/validate.js:28`) takes any value and returns
  `readonly Problem[]`, frozen, empty for a valid document. A `Problem` is `{ keyword, at, message }` or
  `{ rule, at, message }` (`src/elements/types.js`).
- **The reading.** `readDocument(document)` (`src/elements/reading.js:104`) returns `{ problems, placed }`, where
  `placed` is `readonly Placed[]`, `Placed` being `{ element, at, parent }`: every element a reader reads, in document
  order (the header, the tabs, each inspector entry's children, the legends, the footer, each element before what it
  holds), by an iterative walk. What stands inside an element of an unknown kind is not among them.
- **The forms and the names.** `FORMS` (`src/elements/forms.js:278`) is a map from a form's name to
  `{ name, group, fields }`. A kind of element the package knows is a form whose `group` is `element`; the reader takes
  any other `kind` as unknown (`reading.js:286-287`). The closed lists are `src/elements/names.js`'s, and `Tree`,
  `BoardElement` and one type for each kind are `src/elements/types.js`'s.
- **A valid document always draws**, and what a drawing may rely on is stated in
  [the elements' record](../6-js-elements/consequences.md#4-sibling-units) and
  [the contract's](../5-contract/consequences.md#4-sibling-units), in each under this unit.
- **The tones.** `src/elements/names.js:73` holds the 43 names; the colours stand only in
  `contract/tokens/tokens.json`.
- **The tests.** `test/gating/src.test.js:11` holds the pure folders, `elements` and `kinds`;
  `test/gating/package.test.js` holds the six set folders and `exports`; `test/e2e/` holds `.gitkeep` alone.
- **The manifest.** `package.json` has `"exports": { ".": "./src/index.js" }`, no `bin` field and no run-time
  dependency; `tsconfig.json` includes `bin/**/*.js` already, and has no DOM library.
- **The two runs of #6's change passed:** pull request 39, runs
  [51147300987](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147300987) (its head) and
  [51147463161](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147463161) (`main`, `58e74a6`),
  Linux and Windows at Node 22.12.0: nine packages installed, 238 tests, 237 passing and one skipped, the type check
  passing on Windows. The landed record does not say so yet
  ([Documentation impact](#documentation-impact)).

**Outside facts the unit rests on.**

| Fact | Source |
|---|---|
| A `ResizeObserver` reports a change of size and never of place, so every end of a connector, every item of an Orbit and the sheet are watched | [connectors, triggers and the pass](research/connectors-in-place.md#2-triggers-and-the-pass) |
| An SVG laid over the sheet, measured against its own box, needs no correction for scrolling or zoom | [connectors, the overlay](research/connectors-in-place.md#1-the-overlay) |
| CSS anchor positioning cannot draw a slanted or curved line between two elements | [connectors, CSS anchor positioning](research/connectors-in-place.md#css-anchor-positioning) |
| Past 512 HTML elements nested one in another the browsers differ: Chrome, Edge and Firefox draw the rest out of place, and Safari does not draw it | [page limits, depth](research/page-limits.md#1-depth) |
| A browser drops or changes U+0000 and a carriage return in text, and a lone surrogate cannot be written as UTF-8 | [page limits, strings](research/page-limits.md#2-strings) |
| A policy in a `<meta>` element that names a script by its hash applies to a page opened from `file:` and lets that one script run | [page limits, the policy](research/page-limits.md#3-the-policy) |
| `light-dark()` takes colours from Chrome and Edge 123, Firefox 120 and Safari 17.5 | [page limits, features](research/page-limits.md#5-features) |
| `color-mix()` is in Chrome and Edge 111, Firefox 113 and Safari 16.2 | [compat data 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/types/color.json) |
| `:has()` is in Chrome and Edge 105, Firefox 121 and Safari 15.4 | [page limits, features](research/page-limits.md#5-features) |
| `:is()` and `:where()` are in Chrome and Edge 88, Firefox 78 and Safari 14 | compat data 8.1.14: [`:is()`](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/selectors/is.json), [`:where()`](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/selectors/where.json) |
| `Function.prototype.toString` gives a function's source text as written, its line ends those of the file | [the script, what `toString` guarantees](research/script-from-modules.md#what-functionprototypetostring-guarantees) |
| A page of the preview's kind was drawn and read in Edge 159 and Chrome 159 on Windows, on 2026-12-23 and 24; Firefox and Safari were not run | [research, what was run in a browser](research/README.md#what-was-run-in-a-browser) |
| On Windows `<file>:<name>` names a stream inside the file; a colon can stand in no file's own name, and after a single letter it names a drive | Microsoft: [file streams](https://learn.microsoft.com/en-us/windows/win32/fileio/file-streams), [naming files](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file) |

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| A1 | Firefox and Safari lay the page out as Chrome and Edge do; neither was run | A rule of the stylesheet or a measure of the script changes; what a page says stays readable, since each connector and Orbit is in words and lists as well. The browser checks show it where one is at hand |
| A2 | The reader's browser is of 2024 or later (`light-dark()`, `color-mix()`, `:has()`) | Without `light-dark()` no tone and no theme colour is set: the page is in the browser's own colours and everything on it is still read. Without `:has()` a Group is as wide as the page also where it holds a canvas or a line joins it. Where a line joins it, it has its faint edge all the same, and the line ends on that, at the right side of the page |
| A3 | `Function.prototype.toString` gives `pageScript`'s source text, in Node and after any later step that builds one file | In Node, ECMA-262 has it so, and a gating test compares the text with the module's. A later build that rewrites the function (minifies, renames, adds helpers) breaks the page's script: #12 holds the script of its built file equal to this one's |
| A4 | Node 22.12.0 runs everything used: `parseArgs` with `strict` and `multiple`, `Array.prototype.toReversed`, `URL.canParse`, `Object.hasOwn`, a fatal `TextDecoder`, the property escapes of the `u` flag | Shown by continuous integration, which runs at 22.12.0; what is missing is written out by hand |
| A5 | A document reaches the preview as `JSON.parse` makes it, or as the constructors do | A value with inherited or computed fields may be drawn otherwise than `validate` read it (#41); the command only ever parses |
| A6 | The page is opened from disk, or from a server that adds no stricter policy of its own | Under a server that forbids inline scripts or styles: with no script the page reads as with it off; with no styles it is plain text with links |
| A7 | The first bytes of a file of the command's own, `PAGE_START`, never begin another program's file | Another program's page that begins with the same five lines, the generator's name among them, would be replaced |

## Non-goals

- **The boards' look** (Row `boards-look`). The preview is not a board and replaces no template; an HTML renderer of a
  board's own is the design's follow-up F4, after F3.
- **The rest of the tooling** (Row `rest-of-tooling`). The `elements` command, the one built file and a `bin` field are
  #12's.
- **Working controls.** No Tab opens, no Disclosure or Switch turns, nothing is selected.
- **An export.** `previewPage` is internal; no path is added to `exports`.
- **A page in the repository.** No preview's file is committed, and none is an expected document of a test: the tests
  hold what a page must show, not its bytes.
- **Reading a board's data document.** The command reads `board-elements/1` alone.
- **Routing a connector** round what stands in its way.
- **What #40 to #43 name.** None changes the preview: #40, a file's path is shown as text and never opened; #41 and
  #42 are `validate`'s, whose time the command shares; #43 is a design question on where boards' data stands.

## Design

The unit is two things. The Preview system, `dashboards-js/src/preview/`, draws any valid document. The first command
of the Tooling system, `src/cli/` and `bin/`, is `preview`, as thin as it can be, on parts the next command builds on.

One pure function is the Preview system's seam, `previewPage(document: Tree): string`. The same document gives the same
text. Its precondition is that `validate(document)` gives no problem. It is internal: no exported path, and not in
`src/index.js`.

Each module has one responsibility, and the dependencies run one way. `bounds`, `text`, `numbering`, `boxes` and the
package's `forms` and `names` are imported by whatever needs them; the chart shows only the main arrows to them.

```mermaid
flowchart TD
    bin["bin/dashboards.js"] --> run["cli/run"]
    run --> command["cli/command"]
    run --> cliPreview["cli/preview"]
    cliPreview --> validate["elements/validate"]
    cliPreview --> page["preview/page"]
    cliPreview --> args["cli/arguments"]
    cliPreview --> command
    cliPreview --> files["cli/files"]
    args --> errors["cli/errors"]
    files --> errors
    command --> text["preview/text"]
    page --> reading["elements/reading"]
    page --> numbering["preview/numbering"]
    page --> draw["preview/draw"]
    page --> connectors["preview/connectors"]
    page --> script["preview/script"]
    page --> stylesheet["preview/style"]
    page --> text
    script --> pageScript["preview/page-script"]
    stylesheet --> palette["preview/palette"]
    draw --> kinds["preview/kinds"]
    kinds --> boxes["preview/boxes"]
    kinds --> bars["preview/bars"]
    kinds --> line["preview/line"]
    kinds --> places["preview/places"]
    bars --> boxes
    line --> boxes
    places --> boxes
    boxes --> numbering
    boxes --> bounds["preview/bounds"]
    numbering --> text
    numbering --> forms["elements/forms"]
    boxes --> forms
    boxes --> names["elements/names"]
    boxes --> text
    connectors --> boxes
    connectors --> numbering
```

In the page, the script runs once and then keeps the connectors and the Orbits in place.

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Page's script
    B->>S: load, the script at the end of the body runs
    S->>B: write each time in the viewer's zone
    S->>B: first pass: the Orbits, innermost first, then the connectors
    B->>S: something changes: a size, the window, the checkbox, the page shown again, the end of printing
    S->>B: ask for one frame, if none is asked for
    B->>S: the frame
    S->>B: measure all, compute, write only what differs
```

### The page

(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is
what `page.js` fills in.

```text
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="generator" content="dashboards preview">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${scriptPolicy(script)}; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta http-equiv="x-dns-prefetch-control" content="off">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>\u2068${attributeText(document.title)}\u2069: preview</title>
<style>
${STYLE}</style>
</head>
<body>
<header><p class="said">A preview of a board&#39;s data: each element drawn by its kind alone, and all of it at once. It is no board and not how the boards look; only its links and the checkbox below work.</p><h1>${textHtml(document.title)}</h1><p class="said">Kind of board: ${textHtml(document.kind)}</p></header>
<input type="checkbox" id="facts"><label for="facts">Show the kind, key, tone, state and subject of every element</label>
<main id="sheet"><span id="probe" aria-hidden="true"></span>${drawBody(document, numbering)}${connectorsHtml(placed, numbering)}</main>
<script>${script}</script>
</body>
</html>
```

`\u2068` and `\u2069` stand here for the two characters themselves, which keep a title's direction inside it.

- **`PAGE_START`** is the first five lines, line feeds included, up to and with the generator line. The command knows a
  page it wrote by it, so it stays as it is from here on: a later version of the command must still know an earlier
  page.
- **The policy** stands before the first style and script. `script-src` holds the hash of the one script's text.
  `style-src` is `'unsafe-inline'` because the measures of a document (a share, a canvas's size, a place) stand in
  `style` attributes; those attributes hold numbers alone, never a string of the document.
- **The facts** are shown and hidden by CSS alone (`#facts:checked ~ #sheet .fact`). The script only listens to the
  checkbox's change, to put the connectors back in place.
- **The sections of the sheet** stand in this order, each absent when its list is absent or empty, each
  `<section><h2>…</h2>…</section>`: Header, Tabs, Inspector, Legends, Footer. The inspector's section holds for its
  n-th entry, counted from 1,
  `<section id="i<n>"><h3>T(subject)</h3>[<div class="title">T(text)</div>]…children…</section>`, `T` as
  [How each kind is drawn](#how-each-kind-is-drawn) has it. A document that holds nothing in the five gives
  `<p><span class="said">The document holds no element.</span></p>`. Then, where any element stands deeper than 64
  levels, comes the section [Drawn apart](#what-bounds-the-page).
- **What the reader is told:** it is a preview, it is no board, and what on it works. No control of a board works: no
  Tab opens, no Disclosure closes, no Switch turns; everything is on the page at once, and each says in words what it
  starts as and what its action does.
- **Safe.** Every string of the document goes through `text.js`. No string of it becomes a tag, an attribute's name, a
  class, a style or a script. An address is linked only when it holds no unshown character and `URL.canParse` takes it
  (the contract's pattern already keeps it to `http` and `https`), with `rel="noreferrer"`.
- **Written once.** The page's text holds no time of writing, no path and no version, so it is the same on every
  machine.

### How each kind is drawn

(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies.
`said(x)` is `<span class="said">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and
marked. `<link>` is `<a href="#e<n>">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in
document order.

**The shapes.**

| Shape | Markup |
|---|---|
| A leaf, an element that holds no other; its words stand under its box, so that a small box never breaks them | `<div class="el leaf[ broad]"><div class="box k-<kind in lower case>[ <look>] t-<tone>[ toned][ planned][ marked]" id="e<n>"[ data-outline="<outline>"]><marks><inner></div><notes></div>` |
| A holder | `<div class="el box k-<kind>[ <look>] t-<tone>[ toned][ planned][ marked]" id="e<n>"><marks>[<div class="title"><title></div>]<notes><body></div>` |
| Children, absent when there are none | `<div class="body[ <look>]"[ style="<style>"]>…</div>` |
| The notes | `<div class="notes"><span class="fact"><the facts, joined by " · "></span>[<div class="word"><words></div>…]</div>` |

`toned` stands when the drawn tone is not `neutral`, `planned` when the state is `planned`, and `marked` when one of
the five marks that decorate a box is there. `data-outline` stands where what is drawn in the box does not fill it, for
[the connectors that end there](#the-connectors-and-the-pages-script).

**The five marks that decorate a box**, before anything else in it, in the order of the element's marks. Arrow and
Tracer are [connectors](#the-connectors-and-the-pages-script). `<own>` is the mark's tone.

| Mark | Markup |
|---|---|
| `Ring` | `<span class="mark ring t-<own>" style="--n:<i>"></span>` |
| `Pulse`, `RingPulse` | `<span class="mark ring pulse t-<own>" style="--n:<i>"></span>` (the vocabulary lets a Pulse be a tint or an outline) |
| `FillPulse` | `<span class="mark fill pulse t-<own>"></span>` |
| `FullPulse` | the `RingPulse`'s span, then the `FillPulse`'s |

`<i>` counts an element's rings from 0 and stops growing at 5, so that rings stand one outside another.

**The kinds.** A leaf is named with its inner markup, a holder with its title and its body. Where the shape says
nothing of `<look>`, `broad`, an outline or a title, there is none.

| Kind | Shape | What it holds |
|---|---|---|
| Box | leaf, look `c-<corners>` (`square`), outline `round` where the corners drawn are `round` | nothing |
| Text | leaf, look `r-<role>` (`body`) | `T(text)`; or, for a time, `<time datetime="<stamp>" title="<stamp>">2026-12-20 14:07:00 UTC</time>`, the words the stamp with `T` as a space and `Z` as ` UTC`, the two attributes written through `attributeText`; the page's script puts the viewer's own time there |
| Image | leaf | nothing: an empty box, a stand-in, since the document names no file, and as large as the picture where a canvas states its size; its text is the first of its [words](#how-each-kind-is-drawn), under it |
| Line | leaf, outline `line` with two of its points | an SVG, [below](#how-each-kind-is-drawn) |
| Group | holder, no title, look `tinted` when `background` is true | body by its placement; before the body, when `scroll` is true, `<div>said("scrolls: all of it is drawn here")</div>` |
| Panel, Card, Cell, Tab | holder, title `T(text)` where there is a text | its children |
| Row | `<div class="el box k-row …" id="e<n>"><marks><div class="lead"><div class="title">T(text)</div><notes></div><children, look "cells"></div>` | its children |
| TextBoard | leaf, `broad` | `T(text)` |
| Orbit | [below](#how-each-kind-is-drawn) | tracks and items |
| Disclosure | holder, title `T(text) said(…)`, the words `starts open` or `starts closed` | its children, always drawn |
| Tile | holder, title `T(text)` | `<div class="r-figure">T(figure)</div>`, after the notes, then its children |
| CodeBlock | leaf, `broad` | `<code>T(text)</code>` |
| Label, Chip, Tag, Button | leaf | `T(text)` |
| Badge | leaf, outline `pill` | `T(text)` |
| Pill | leaf, outline `pill` | `T(text)`, after `T(glyph)` and a space where there is a glyph |
| CodeLabel | leaf | `<code>T(text)</code>` |
| DualStatePill | leaf, outline `pill` | two halves, each `<span class="half t-<the side's tone>">[T(glyph) ]T(text) <span class="fact">tone <name></span></span>` |
| Bar, ShareBar, Timeline | holder, no title | `<div class="strip">` with per part `<div class="part t-<tone>" id="e<n>" style="width:<share>%"></div>`, `</div>`, then `<div class="entries">` with per part an entry, `</div>` |
| SlotBar | holder, no title | `<div class="strip slots">` with one `<div class="part t-<tone>" id="e<n>"></div>` per slot, then `<div class="part none"></div>` per empty slot, at most 100 of them, `</div>`; then `<div>said("<slots> of <max>[, 100 of the <m> empty slots drawn]")</div>` and `<div class="entries">…</div>` |
| StatBar | holder, no title | `<div class="strip"><div class="part t-<tone>" style="width:<value / total>%"></div></div><div><value> of <total></div>` |
| StepBar | holder, no title | `<div class="steps">` with per step `<div class="step s-<status>" id="e<n>" data-outline="step"><chevron>[T(text) ]said(…) <span class="fact">…</span></div>`, `</div>` |
| Legend | holder, title `T(text)` where there is a text | its children, look `wrap` |
| Switch | holder, title `<span class="slide[ on]" aria-hidden="true"><span></span></span> T(text) said(…)`, the words `starts on` or `starts off` | for `offChildren` and then `onChildren`, where the list holds something, `<div class="side">said(…)…children…</div>`, the words `While off` and `While on`: both sides are drawn |
| A kind the page does not know | `<div class="el leaf broad"><div class="box k-unknown t-neutral" id="e<n>">This part could not be drawn from the board&#39;s data; the rest of the board is unaffected.</div><div class="notes"><span class="fact">T(kind) · key T(key)</span></div></div>` | its kind and its key are read and nothing else of it: no mark, no action, no child |

What the bars add to that table:

- **An entry** is `<div class="entry"><span class="swatch t-<tone>"></span> <words> <span class="fact">key T(key) · tone <name></span></div>`.
  Its words are `[T(text) ]<value>`, and for a ShareBar and a Timeline then ` (<share to one decimal> %)`. A
  Timeline's value is a duration. A SlotBar's words are the slot's text, or `slot <its number from 1>` where it has
  none. A SlotBar's `entries` stands even when it holds no entry.
- **A share** in a `style` is written with at most four decimals.
- **A step's words** are `said("✓ done")`, `said("▸ current")` or `said("to do")`. Its facts are `key T(key)`, and,
  for a status the page does not know, `T(status), a name this page does not know, drawn as todo`, joined by ` · `.
- **The chevron** is
  `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H90L100 50L90 100H0L10 50Z"/></svg>`.

**A Group's placements.** A width, a place or a size is in CSS pixels, one for one with the document's number. `at` and
`size` are read on a canvas's children alone.

| Placement | What is drawn |
|---|---|
| `column`, the default, and what a placement the page does not know is drawn as | the children, no look |
| `wrap` | the children, look `wrap` |
| `grid` | the children, look `grid`, style `--n:<columns>`; for more than 100 columns, 100 drawn, and `<div>said("<n> columns, 100 of them drawn")</div>` before the body |
| `canvas` | `<div class="body canvas" style="width:<w>px;height:<h>px">`, per child `<div class="at[ sized]" style="left:<x>px;top:<y>px[;--w:<w>px;--h:<h>px]">child</div>`, `</div>`; the body stands even with no child. The Group's box has a dotted edge, and is as wide as the canvas or, where they are wider, the words over it; one with a ground, or a planned one, has the edge it has with any placement, and is as wide as any other Group |
| `canvas`, where its width or height, or a child's place or size, is over 100,000 | `<div>said("a canvas of <w> by <h>, too large to draw: its elements stand one under another")</div>`, then `<div class="body">` with, before each child, `<div>said("at <x>, <y>[, <w> by <h>]")</div>`, `</div>` |

A Group in any other placement, or on a canvas too large to draw, has no edge round its box unless it is planned or has
a ground. One with none that a connector joins is given one, close round what it holds
([below](#the-connectors-and-the-pages-script)).

**A stated size** (`size`) is that of the element's box, its border and its padding within it; the words of a leaf stand
under the box, outside the size. The box is as wide as stated, though never narrower than its own border and padding
(2 px for a Box, 6 for an Image, 12 to 30 for a kind that holds words), and as high as stated, or higher where what it
holds needs it, so that no word is cut off. A kind's own least width does not hold there.

**A Line** is
`<svg width="<greatest x, 1 at least>" height="<greatest y, 1 at least>" aria-hidden="true"><path class="line" d="…"/>[<path class="head" d="…"/>…]</svg>`.

| Of a Line | What is drawn |
|---|---|
| No `points` | a short horizontal Line, from 0,4 to 40,4 |
| Straight | `M x y`, then `L x y` per point |
| `curved` | through every point, a Catmull-Rom curve as cubic Béziers: from p1 to p2, with p0 the point before and p3 the point after (an end repeats itself), `C` p1+(p2-p0)/6, p2-(p3-p1)/6, p2, the two controls rounded to two decimals |
| A head | a triangle 8 long and 8 wide with its tip at the end, pointing along the last (or first) two points; none where the two are one point. With `heads` `both`, the end's path stands before the start's |
| A point with an `x` or a `y` over 100,000 | the short Line, its heads by `heads`, followed by `said("too far to draw: its points are x, y; x, y")` |
| Its outline | `line <x> <y> <x> <y>`: of the points drawn the leftmost and then the rightmost, the first of them where others are as far; for the short Line `line 0 4 40 4` |

**An Orbit** is
`<div class="el box k-orbit …" id="e<n>"><marks><div class="stage"[ data-orbit="<how many Orbits it stands in>"]><div class="centre">[T(text)]</div>`,
then per track `<div class="track …"[ id="e<n>"] style="--i:<number from 0>"><marks>`, per item
`<div class="at" data-item>item</div>`, `</div>`; then `</div>[<div>said(<why it is listed>)</div>]<each track's notes><its own notes></div>`.

| Of an Orbit | What is drawn |
|---|---|
| A child that is a Group | a track, its children the items: class `track t-<tone>[ toned][ planned][ marked][ tinted]`, the Group's id, its marks, and its notes after the stage |
| Any other child | a track of its own, holding it alone: class `track t-neutral`, no id and no notes of its own |
| Of a track's Group | its tone, state, marks, background and notes are drawn; its placement and scroll are not, nor the `at` and `size` of its children |
| Levels | the item of a track's Group stands two levels below the Orbit, and any other child one level below; each item stands in one Orbit more |
| Circles | drawn round the centre by the page's script once it has measured the items, each track then given the outline `round`; until then, with the script off and on paper, a list |
| A track in a list | a box with a dotted edge, its left side a line of the track's tone; dashed in that tone all round where its Group is planned |
| More than 100 items or more than 100 tracks | listed for good, with `said("<items> items on <tracks> tracks, too many to stand round a centre: they are listed")`, and no `data-orbit` |
| An Orbit that stands in 3 others or more, and has an item | listed for good, with `said("within <n> other Orbits: its items are listed")`, and no `data-orbit` |
| No item | no `data-orbit` and no words |

An Orbit in an Orbit is bounded because the outer one's circles go round the whole of the inner, so each multiplies the
page. By the script's own arithmetic, Orbits of one item each, every centre 60 by 20 px and the innermost item 60 by 24,
are 1,069 by 1,462 px where 4 are nested, 10,077 by 14,142 where 8 are, and 801,830 by 1,128,621 where 16 are.

**Words and facts.** The facts, in this order, joined by ` · `:

1. the kind;
2. `key T(key)`;
3. `tone <name>`;
4. the state, `live` or `planned`;
5. for a Box, a Text and a Line, only when the name given is not known, `corners <name>`, `role <name>` or
   `heads <name>`;
6. `subject T(subject)`, a link to the inspector's entry where there is one;
7. per mark the page knows, in order, `<Mark> <its tone>`.

A name the page does not know is said with what is drawn: `T(given), a name this page does not know, drawn as <drawn>`.

The words follow the facts, each in its own `<div class="word">`, in this order: an Image's text; per Arrow and Tracer,
in the order of the marks; then the action's.

| Kind, mark or action | Words |
|---|---|
| `Image` | `said("Image") T(text)` |
| `Arrow` | `Arrow to <link>` |
| `Tracer` | `T(text), drawn from <link>` |
| `select` | `Selects <subject>, <subject>`, each a link where the inspector has an entry for it, and `T(key)` where it has none |
| `showTab` | `Shows the Tab <link>` |
| `toggle` | `Shows or hides <link>` |
| `setSwitch` | `Sets <link> on` or `Sets <link> off` |
| `openBoard` | `Opens the board T(board)` |
| `openLink` | `Opens <a href="<address>" rel="noreferrer">T(address)</a>`; `Opens T(address)` for one that is not linked |
| `openFile` | `Opens the file T(path)` |

A mark or an action the page does not know adds nothing. A field the kind does not take is not read. **A name in a
link** is the element's, part's, slot's or step's text, shortened, or, where it has none, its kind (`part`, `slot`,
`step` for those) and its key.

**Tones.** A tone the page does not know, or none, is `neutral` for an element; for a mark, a part, a slot or a side of
a DualStatePill it is the tone of the element that holds it
([contract, the defaults that depend on the element](../../../../contract/README.md#a-board-elements1-document)). Every
tone is one class, `t-<name>`, which sets one custom property to `light-dark(<light>, <dark>)`: the browser picks by
the viewer's theme. The words are always in the theme's ink, never in a tone. What stands under them keeps them
readable, over all 43 tones in both themes, 4.5:1 being the floor (WCAG 2.2 AA):

| The ink over | Contrast at the least |
|---|---|
| the surface or the background | 15.09:1 |
| a tint of 15 % of a tone over the surface, and a FillPulse of 25 % at its strongest, one on the other | 4.86:1 |
| a done step's tint of 35 % | 5.05:1 |

### What bounds the page

(Row `one-file`.) `bounds.js` keeps any valid document drawable.

| Constant | Value | What it bounds |
|---|---|---|
| `LEVELS` | 64 | levels of elements drawn one in another. A level is at most four HTML elements, so no HTML is nested deeper than 266; what is nested deeper than 512 a browser draws out of place, or not at all |
| `FAR` | 100,000 | the farthest place, size or point drawn to measure, in CSS pixels |
| `MANY` | 100 | the most columns of a grid and empty slots of a SlotBar drawn, and the most items, and tracks, of an Orbit drawn as circles |
| `NEST` | 3 | an Orbit that stands in this many others, or more, is listed |
| `NAME` | 60 | the most characters (code points) of a name in a link, and of a Tracer's text beside its end |
| `LANES` | 4 | the highest number of a lane between one pair of ends, the first being 0 |
| `RINGS` | 5 | the most steps a ring stands out |

All are the preview's own choice, not the contract's. Each document past one is still drawn, and says so in words where
something is not to measure.

**Drawn apart.** A child at a level over `LEVELS` is written where it would stand as
`<div class="el leaf" id="c<n>"><div class="word"><link> said("is drawn apart, below")</div></div>`, `c<n>` carrying
the number of its `e<n>`. It is drawn after the rest of the page, at level 1 and in no Orbit, in
`<section><h2>Drawn apart</h2>…</section>`, each in
`<section><div><a href="#c<n>">said("Where it stands")</a></div>…</section>`. One cut inside those is added to the same
list.

Two rules of code go with the bounds, for every module of `src/preview/` and `src/cli/`:

- **Walks over elements are iterative**; nothing recurses over the document.
- **No list of a document is spread into a call** (`Math.max(...list)`, `push(...list)`): a list of 200,000 overflows
  the call stack ([research](research/README.md#what-was-run-in-a-browser)). Such a list is folded or walked; a spread
  into an array literal is fine.

### The connectors and the page's script

(Rows `each-kind`, `one-file`.) Where the browser lays an element out is known only in the page, so a line between two
elements, and circles round a centre, are placed there ([research](research/connectors-in-place.md)).

**The overlay** is written by `connectors.js` from the document, so that what each line joins is in the page's text:
`<svg id="wires" aria-hidden="true">`, then in document order, for the marks of the elements of a kind the page knows:

| Mark | Markup |
|---|---|
| `Arrow` | `<g class="wire t-<tone>" data-from="e<n>" data-to="e<m>" data-lane="<k>"><path class="line"/><path class="head"/></g>` |
| `Tracer` | `<g class="wire t-<tone>" data-from="e<n>" data-to="e<m>" data-lane="<k>" data-text data-row="<r>"><path class="line"/><text>\u2068<attributeText(shorten(text))>\u2069</text></g>` |

and `</svg>`. `<k>` counts the connectors between one pair of ends, either way round, from 0, and stops at 4; `<r>`
counts the Tracers that end at one element, from 0. The overlay is always there, empty when there is no connector. It
is hidden from a reader's software, since each connector is said in words at its element. It is as large as the sheet,
and larger where an end stands outside the sheet: a canvas may place a child past its own width or height, and does not
grow with it. No line is cut off there, and the page scrolls to it as it does to the child.

**What a connector meets** is the edge of what is drawn at its end, at the left or at the right; a line that stopped at
the side of a box with nothing drawn there would join nothing. Most elements, parts and slots fill their box. Any other
says what is drawn in it by one attribute, `data-outline`, made of closed names and whole numbers alone, so that no
string of a document reaches it:

| `data-outline` | Of | What is met |
|---|---|---|
| none, or a name the script does not know | everything else | the two sides of the box |
| `round` | a Box with `corners` `round`; a track, once the script has made it a circle | the ellipse that fills the box |
| `pill` | Pill, Badge, DualStatePill | the box with its corners, each a quarter of a circle of 1 rem, or of half the box's width or height where that is less |
| `step` | a StepBar's step | the chevron: a notch at its left and a point at its right, each a tenth of its width deep |
| `line <x> <y> <x> <y>` | a Line | two points of it, given from the corner of its box: the leftmost at the left, the rightmost at the right |

What draws the shape writes it: the kind's drawer, and for a track the script; a gating test holds the stylesheet to
the shapes the script takes them to be. One attribute serves them all: a class could not hold a Line's points, and a
style read back from the browser would tell neither a chevron nor a Line. Of what is met so:

- A Group on a canvas and a track in a list have the edge of their box from the stylesheet
  ([above](#how-each-kind-is-drawn)). What is drawn is then the box, so they name no outline.
- A Text, a Tag, and a Group in any other placement or on a canvas too large to draw, have no edge of their own, unless
  they are planned or the Group has a ground. Where a connector joins one, the script marks it, by the attribute
  `data-joined`, and the stylesheet gives it an edge, faint and dotted as that of a Group on a canvas. Such a Group is
  then no wider than what it holds, with .3 rem of room round that, since the side of a box as wide as the page can be
  far from all that is seen in it. So its edge stands by what it holds and apart from the edges in it, and a line to a
  Group and one to a Group in that one end on two edges that can be told apart. A Text and a Tag keep their place and
  their width: the edge stands where an unseen one stood.
- The script marks both ends of every connector, whatever they are, and the mark changes nothing besides: what is
  planned, and a Group with a ground, keep the edge and the width they have. What no connector joins looks as it does on
  a page with none. Edge and width are given on a screen alone, as the connectors are: on paper, and with the script
  off, there is neither.
- Of a part with a share of 0 nothing is drawn: a line ends on the strip of its bar, where the part would stand.
- Small corners, of .3 rem on a Chip, a Card and most others and of .2 rem on a CodeLabel, are met as if they were
  square. That is 0.07 px off their curve at the most while the text is 16 px large. In a larger text it is more on a
  low box: 0.34 px at the most where the text is 20 px large, 0.75 at 24 and 1.8 at 32. A Chip of one line is such a
  box while the text is up to some 21 px large, where it is off by 0.48 px, its most; in a larger one only a small
  Box, a box that holds nothing, or a stated size makes a box so low.
- What stands round an element, outside its box, is no edge of it: a line goes through a Ring, a Pulse, the outline of
  a link's target and the one a Group has while the facts are shown, to the element's own edge.
- What an element holds past its own edge, a child past its canvas or more than a stated size has room for, covers the
  edge there: the line ends on the edge all the same.
- A step's edge is a stroke along the chevron, 1 px thick, 3 at the current step: a line ends in the middle of it.

**The script** is one function that holds all it needs. Why written this way: it is an ordinary, type-checked function
of the package, its geometry tested in Node by calling it, and the page carries its own source text through
`Function.prototype.toString`, which gives the text as written ([research](research/script-from-modules.md)), so
nothing is built and nothing is written twice. What that asks of the module, each held by a test: the module holds the
function and its typedefs alone (no import, no constant outside the function); the function names nothing outside
itself but the language's globals and the page it is given; and its text holds no `<!--`, no `<script` and no
`</script`. TypeScript has no DOM library here, so the module states, as typedefs, the few members of a page it uses.

`dashboards-js/src/preview/page-script.js` has exactly this content:

```js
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
```

- **`edges(box, outline, em)`.** The left and the right edge of what is drawn in a box, each as the side of the box, the
  middle of the edge, how far up or down from there a connector may meet it, and how far in from the side it is at any
  height between. `em` is the size of the page's text, in pixels, which a pill's corners go by. An edge is met only
  where the whole of a head is clear of the drawing but for its tip: 4 px or more from the top and the foot of the box,
  half a head's height, and where a curve is no flatter than a head's own side, two pixels across for each one down. So
  a round Box of 20 by 20 px is met up to 6 px off its middle, one of 60 by 20 px up to 5.5, and one of 200 by 20 px up
  to 2. A box no higher than a head, which is 8 px, is met at its middle alone, and a Line at its two points alone.
- **`connector(from, to, lane, headed)`.** A line between two such. With room of 24 px or more beside, it runs from the
  edge of one to the facing edge of the other, an S curve whose reach is half the distance, 16 px at least. Otherwise
  (less room, one above the other, one in the other, one and the same) it is an arc out from the right edges of both,
  its upper end on the one whose middle is higher. Where the two middles are less than 12 px apart in height, the
  curve's two control points are 12 px apart, as far off the one middle as off the other, so that the arc stays open,
  and each end follows its own only as far as its edge may be met. Several between the same two stand in lanes. From
  side to side the first is at the middle of each edge, the next two are under it and the last two over it, 6 px apart,
  or less where an edge is met less far off its middle; each arc goes some 4.5 px further out than the one before it.
  The curve runs between the sides of the two boxes, and where a drawing does not reach the side a level piece leads on
  to its edge. So both ends of every connector are on what is drawn. With a head the line stops 8 px short of the edge
  and the head's tip touches it.
- **How far out an arc goes**, measured on its curve from the farther of the two right sides, goes by how far apart
  the two middles are in height. A pair's first arc without a head goes 13.7 px out where they are 12 px apart or
  less, 22 at 100 px, 32 at 400 and never more than 42; less where one of the two sides is further left. Each lane adds
  4.5 px, so that the last goes 60 px out at most, and a head a little over 1 px: no arc goes 61.1 px out.
- **`rings(centre, tracks)`.** Each track's radius is the one inside it, plus half the two widest diagonals, plus
  12 px, and wide enough that its own items stand 12 px apart. The first item is at the top, the others follow,
  turning right. No two items, and no item and the centre, overlap at any angle.
- **`draw(page)`.** Once: each `<time>` in the viewer's own zone and language (its `title` keeps the stamp), and
  `data-joined` on the two ends of every connector, before anything is measured, since an edge that comes with it may
  move what stands near. Then one pass: the Orbits first, the innermost first, then the connectors, whose ends the
  Orbits move; each measures all, computes, and writes, never in turns. A track is given its outline as it is placed, so
  a connector ends on the circle from the first pass on. A value is written only when it differs from the last one
  written, so a pass that moves nothing writes nothing and asks for no other: it comes to rest. A pass is asked for, one
  per frame at most, by a change of size (`ResizeObserver`, border box) of the sheet, of the probe (one `em` wide: the
  text's size), of a connector's end, of an Orbit's centre or item; by the window's `resize`; the checkbox's change; the
  page shown again (`pageshow`: a browser may restore the checkbox); and the end of printing. An end with no box on the
  page hides its connector. Everything is measured against the overlay's own box, so scrolling and zooming move nothing.
  The page loads no font, so no text changes its size when one arrives late; a change of the viewer's own font or text
  size changes the probe or a box.
- **A Tracer's text** stands beside its end, 4 px from the side of the box there, or from a Line's point, and inside the
  sheet where that end, with the 64 px beside it, is inside it, a pixel aside for rounding. A text longer than the sheet
  begins at the sheet's left side and is shown whole, the page wider by the rest. Of several at one end three stand over
  the middle of the edge there, one above another, and the others under it, 14 px a row.
- **The overlay's measures**, `--w` and `--h`, are what the ends and the texts ask: 64 px at the right of each end, for
  an arc, and 8 px under the lowest place where it may be met, for the curve and the head beside a low box or a Line's
  point. They are taken from the edges of the ends and not from the page's scroll size, of which the overlay is a part,
  so that it grows smaller again ([research](research/connectors-in-place.md#pitfalls-and-regrets)). The stylesheet
  takes them as the least the overlay may measure. The sheet keeps the same 64 px at its right side, so an end inside it
  widens nothing.
- **With the script off**, or in a browser that refuses it, the overlay stays absent (`display: none` until
  `data-drawn`), nothing is marked as joined, each Arrow and Tracer stands in words with a link to its end, an Orbit is
  a list and a time is the stamp in UTC. On paper too the overlay is absent, an Orbit a list and nothing drawn for a
  connector's sake, by `@media screen`.

`scriptText()` is `` `"use strict";\n(${pageScript})().draw(globalThis);\n` `` with every carriage return taken out, in
a classic script at the end of the body. `scriptPolicy(text)` is `'sha256-<base64>'`, in its quotes, the SHA-256 by
`node:crypto` of the text's UTF-8 bytes.

### The stylesheet

(Rows `each-kind`, `one-file`.) The stylesheet is one frozen string that holds: every tone as one class, whose colour
the browser picks for a light or a dark theme; the rules that draw each kind's box, the bars, the placements, the
Orbits, the marks and the connectors. It names no address and declares no font face, so the page needs nothing else.
Pulses move by CSS animation inside `@media (prefers-reduced-motion: no-preference)` and otherwise stand at their
middle strength. The overlay, the circles of an Orbit and what is drawn for `data-joined` are under `@media screen`;
under `@media print` the page takes the light theme's colours, since a printer leaves a dark ground out ([page limits,
features](research/page-limits.md#5-features)). In forced colours the lines, heads, chevrons and rings take the system's
own colours. The rules of a stated size override the least measures a kind has of its own.

Two rules ask for a child with `:has(> .canvas)`: one gives a Group on a canvas its edge, and none to one whose canvas
is too large to draw; the other, for a Group that a connector joins, passes over one on a canvas, which has its width
already. A `:has()` that looks among siblings is slow in Firefox
([page limits, a large page](research/page-limits.md#6-a-large-page)); none stands here. The two rules of `data-joined`
weigh as little as a rule of one class, what they ask for besides standing in `:where()`: so the underline of a Text or
a Tag in a tone stays, and a stated size holds.

`dashboards-js/src/preview/style.js` has exactly this content:

```js
// The stylesheet of the preview's page: every tone as one class, whose colour the browser picks for a light or a dark
// theme, and the rules that draw each kind's box, bars, placements, Orbits, marks and connectors. It names no address,
// so the page needs nothing else, and a rule that moves anything stands under the reduced-motion query. It is one
// frozen string.
import { TONE_COLOURS } from "./palette.js";

/** @import { Tone } from "../elements/types.js" */

// The value of each tone, by its name: its colour in the light theme and in the dark one.
const COLOURS = new Map(TONE_COLOURS.map(({ name, light, dark }) => [name, `light-dark(${light}, ${dark})`]));

/**
 * A tone's colour in both themes, as a value of CSS.
 * @param {Tone} name
 * @returns {string}
 */
const colour = (name) => /** @type {string} */ (COLOURS.get(name));

// The colours: those the page's own parts take, by what they are for, and a class for each tone.
const PALETTE = `:root {
  color-scheme: light dark;
  --ink: ${colour("plain")};
  --ground: ${colour("background")};
  --surface: ${colour("surface")};
  --faint: ${colour("neutral")};
  --accent: ${colour("accent")};
}
${TONE_COLOURS.map(({ name }) => `.t-${name} { --tone: ${colour(name)}; }`).join("\n")}
`;

// The rules that draw the page, whose colours are the palette's.
const RULES = `
/* On paper the light theme's colours, whatever the viewer's: a printer leaves the page's dark ground out. */
@media print { :root { color-scheme: light; } }

* { box-sizing: border-box; }
body { margin: 0; padding: 1rem; color: var(--ink); background: var(--ground); font: 1rem/1.4 system-ui, sans-serif; }
h1, h2, h3 { margin: 1rem 0 .5rem; line-height: 1.2; }
h1 { font-size: 1.6rem; }
h2 { font-size: 1.1rem; }
h3 { font-size: 1rem; }
section > section { margin: .5rem 0; padding-left: .75rem; border-left: 2px solid var(--faint); }
label { margin-left: .4rem; }
a { color: inherit; }
:target { outline: 3px solid var(--accent); outline-offset: 3px; }
bdi { white-space: pre-wrap; overflow-wrap: anywhere; }
/* An empty text still takes a line, as high as any other. */
bdi:empty::before { content: "\\200B"; }
code { font-family: ui-monospace, monospace; font-size: .9em; }
.ch { padding: 0 .2em; border: 1px solid; font: .75em ui-monospace, monospace; }
.said { font-size: .8rem; font-style: italic; }

/*
 * The sheet, with room at its right for an arc; the probe, one em wide; and the overlay of the connectors, as large as
 * the sheet and, by the measures the page's script gives it, as the ends that a canvas puts outside the sheet ask.
 */
#sheet { position: relative; display: flow-root; min-width: min-content; padding-right: 64px; }
#probe { position: absolute; visibility: hidden; width: 1em; height: 1em; }
#wires {
  display: none; position: absolute; z-index: 1; top: 0; left: 0;
  width: 100%; min-width: var(--w); height: 100%; min-height: var(--h);
  overflow: visible; pointer-events: none; user-select: none; -webkit-user-select: none;
}
.wire { color: var(--tone); }
.line { fill: none; stroke: currentcolor; stroke-width: 1.5; }
.head { fill: currentcolor; }
.wire text {
  fill: var(--ink); font: .75rem system-ui, sans-serif;
  paint-order: stroke; stroke: var(--ground); stroke-width: 4px; stroke-linejoin: round;
}

/* An element: its box, and what is said of it, under the box of one that holds no others. */
.el { margin: .4rem 0; }
.leaf { width: fit-content; max-width: 100%; }
.broad { width: auto; }
.leaf > .box { width: fit-content; max-width: 100%; }
.broad > .box { width: auto; }
.box { position: relative; border: 1px solid transparent; }
.planned { border: 1px dashed var(--tone); }
.title { font-weight: 600; }
.notes { font-size: .8rem; }
.leaf > .notes { width: max-content; max-width: 16rem; }
.fact { display: none; font-size: .75rem; }
#facts:checked ~ #sheet .fact { display: inline; }
#facts:checked ~ #sheet .k-group { outline: 1px dotted var(--faint); }
.body > .el:last-child:not(.marked) { margin-bottom: 0; }

/* The kinds. */
.k-panel, .k-card, .k-textboard, .k-cell, .k-row, .k-orbit, .k-tab, .k-disclosure, .k-tile, .k-codeblock, .k-label,
.k-pill, .k-chip, .k-badge, .k-codelabel, .k-dualstatepill, .k-bar, .k-sharebar, .k-slotbar, .k-statbar, .k-stepbar,
.k-timeline, .k-legend, .k-switch, .k-button, .k-image, .k-unknown {
  padding: .3rem .6rem; border-color: var(--tone); border-radius: .3rem; background: var(--surface);
}
.tinted {
  padding: .5rem; border-color: var(--tone); border-radius: .3rem;
  background: color-mix(in srgb, var(--tone) 15%, var(--surface));
}
.leaf > .k-box { width: 1.25rem; height: 1.25rem; border-color: var(--ink); background: var(--tone); }
.c-rounded { border-radius: .3rem; }
.c-round { border-radius: 50%; }
.k-image { min-width: 8rem; min-height: 4rem; padding: 0; border-style: double; border-width: 3px; }
.k-image.planned { border-style: dashed; }
.k-text.toned, .k-tag.toned { border-bottom: 2px solid var(--tone); }
.k-line { border: 0; }
.k-line svg { display: block; overflow: visible; color: var(--tone); }
.k-line.planned .line { stroke-dasharray: 4 3; }
.k-tab { border-top-width: 4px; }
.k-codeblock code { display: block; }
.k-label { padding: 0 .3rem; }
.k-pill, .k-dualstatepill { padding: 0 .6rem; border-radius: 1rem; }
.k-pill, .k-badge { background: color-mix(in srgb, var(--tone) 15%, var(--surface)); }
.k-chip { padding: 0 .4rem; }
.k-badge { min-width: 1.5rem; padding: 0 .3rem; border-radius: 1rem; font-size: .8rem; text-align: center; }
.k-tag { font-size: .8rem; }
.k-codelabel { padding: 0 .3rem; border-radius: .2rem; background: var(--ground); }
.k-dualstatepill { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding: 0; }
.half { padding: 0 .6rem; border-radius: 1rem 0 0 1rem; background: color-mix(in srgb, var(--tone) 15%, transparent); }
.half + .half { border-left: 1px solid var(--tone); border-radius: 0 1rem 1rem 0; }
.k-button { padding: .2rem .8rem; border-width: 2px; font-weight: 600; }
.k-unknown { border-style: dotted; }
.r-title { font-size: 1.5rem; font-weight: 700; }
.r-heading { font-size: 1.2rem; font-weight: 600; }
.r-label { font-size: .9rem; font-weight: 600; }
.r-caption { font-size: .8rem; }
.r-figure { font-size: 1.75rem; font-weight: 700; }
.r-code { font-family: ui-monospace, monospace; font-size: .9rem; }
.slide {
  display: inline-block; vertical-align: middle; width: 2rem; height: 1rem; padding: 1px;
  border: 1px solid var(--ink); border-radius: 1rem;
}
.slide > span { display: block; width: .8rem; height: 100%; border-radius: 1rem; background: var(--ink); }
.slide.on > span { margin-left: auto; }
.side { margin: .4rem 0; padding-left: .6rem; border-left: 2px solid var(--faint); }

/* Bars. */
.strip { display: flex; max-width: 40rem; height: 1rem; border: 1px solid var(--faint); }
.part { min-width: 0; background: var(--tone); }
.part + .part { border-left: 1px solid var(--surface); }
.slots { flex-wrap: wrap; gap: 2px; height: auto; border: 0; }
.slots > .part { width: 1rem; height: 1rem; border: 1px solid var(--ink); }
.slots > .none { border: 1px dashed var(--faint); background: none; }
.entries { display: flex; flex-wrap: wrap; gap: 0 1rem; font-size: .85rem; }
.swatch { display: inline-block; width: .7rem; height: .7rem; border: 1px solid var(--ink); background: var(--tone); }
.steps { display: flex; flex-wrap: wrap; gap: .2rem; }
.step { position: relative; isolation: isolate; min-width: 6rem; padding: .2rem 1.4rem; }
.step > svg { position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; }
.step path { fill: var(--surface); stroke: var(--tone); vector-effect: non-scaling-stroke; }
.s-done path { fill: color-mix(in srgb, var(--tone) 35%, var(--surface)); }
.s-current { font-weight: 700; }
.s-current path { stroke-width: 3; }
.s-todo path { stroke-dasharray: 4 3; }

/* Placements. */
.wrap { display: flex; flex-wrap: wrap; gap: .4rem; align-items: baseline; }
.cells { display: flex; flex-wrap: wrap; gap: .4rem; }
.wrap > .el, .cells > .el, .grid > .el, .at > .el { margin: 0; }
.k-row { display: flex; flex-wrap: wrap; gap: .3rem 1rem; }
.grid {
  display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: .4rem; min-width: calc(var(--n) * 6rem);
}
.canvas { position: relative; outline: 1px dotted var(--faint); }
.k-group:not(.planned, .tinted):has(> .canvas) { width: fit-content; border: 1px dotted var(--faint); }
.at { width: max-content; min-width: min-content; max-width: 20rem; }
.canvas > .at { position: absolute; }
.sized { width: var(--w); min-width: 0; max-width: none; }
.sized > .leaf, .sized > .el.box { width: 100%; }
.sized > .leaf > .box { width: 100%; min-width: 0; height: auto; }
.sized > .leaf > .box, .sized > .el.box { min-height: var(--h); padding-block: 0; }

/* An Orbit: a list, and on a screen, once the script has measured it, circles round its centre. */
.centre { width: max-content; max-width: 16rem; font-weight: 600; }
.track {
  position: relative; margin: .4rem 0; padding-left: .6rem;
  border: 1px dotted var(--faint); border-left: 2px solid var(--tone);
}
.track.planned { border-style: dashed; border-color: var(--tone); }
.track > .at { max-width: 16rem; margin: .4rem 0; background: var(--surface); }
@media screen {
  #wires[data-drawn] { display: block; }
  [data-placed] { position: relative; isolation: isolate; width: var(--w); height: var(--h); }
  [data-placed] > .centre { position: absolute; left: var(--x); top: var(--y); }
  [data-placed] > .track {
    position: absolute; z-index: calc(-1 * var(--i)); left: var(--x); top: var(--y); width: var(--d); height: var(--d);
    margin: 0; padding: 0; border: 1px solid var(--tone); border-radius: 50%; pointer-events: none;
  }
  [data-placed] > .track.planned { border-style: dashed; }
  [data-placed] > .track > .at {
    position: absolute; left: calc(var(--x) - 1px); top: calc(var(--y) - 1px); margin: 0; pointer-events: auto;
  }
}

/*
 * What a connector joins, on a screen, where the script has marked it. A Group, a Text and a Tag have no edge of their
 * own unless they are planned, or a Group has a ground: each is given a faint one, and a Group is made no wider than
 * what it holds, with room round that, so that its edge is told from those in it.
 */
@media screen {
  [data-joined]:where(:is(.k-group, .k-text, .k-tag):not(.planned, .tinted)) { border: 1px dotted var(--faint); }
  [data-joined]:where(.k-group:not(.planned, .tinted, :has(> .canvas))) { width: fit-content; padding: .3rem; }
}

/* Marks: rings one outside another, and a fill behind the words. On a canvas a box stands where its place says. */
.marked { isolation: isolate; }
.el.marked, .leaf > .marked { margin: .8rem .4rem; }
.canvas > .at > .marked, .canvas > .at > .leaf > .marked { margin: 0; }
.mark { position: absolute; border-radius: inherit; pointer-events: none; }
.ring { inset: calc(-5px - 4px * var(--n)); border: 2px solid var(--tone); }
.fill { z-index: -1; inset: 0; background: var(--tone); }
.ring.pulse { opacity: .5; }
.fill.pulse { opacity: .15; }
@media (prefers-reduced-motion: no-preference) {
  .ring.pulse { animation: breathe 3s ease-in-out infinite; }
  .fill.pulse { animation: tint 3s ease-in-out infinite; }
}
@keyframes breathe { 0%, 100% { opacity: .15; } 50% { opacity: .85; } }
@keyframes tint { 0%, 100% { opacity: .05; } 50% { opacity: .25; } }

/* Where the system puts its own colours in place of the page's, an SVG keeps the page's: its parts are given the
   system's here. */
@media (forced-colors: active) {
  #wires .wire, .k-line svg { color: CanvasText; }
  #wires text { fill: CanvasText; stroke: Canvas; }
  .steps .step path { fill: Canvas; stroke: CanvasText; }
}
`;

/** The stylesheet, from the first rule to the last line feed. */
export const STYLE = PALETTE + RULES;
```

### The command

(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs
Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change:
no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).

A command prints nothing itself: it returns its exit code, its standard output and its standard error, so every answer
is tested without a process. Each text it prints goes through `plainText`, one line each, so that no string of a file
reaches the terminal as a control character.

**A command line that is not taken** ends on standard error with exit code 2: the message, then the usage, then
`(--help prints this)`.

| The command line, after `dashboards` | Message |
|---|---|
| (nothing) | `a command must be given` |
| `nope` | `unknown command: nope` |
| `preview` | `<document> must be given, and nothing more; received 0` |
| `preview a b --out c` | `<document> must be given, and nothing more; received 2` |
| `preview a`, or `preview a --out ""` | `--out must be given, with a value` |
| `preview a --out` | `Option '--out <value>' argument missing` (Node's own first line) |
| `preview a --out b --out c` | `--out must be given once` |
| `preview a --out b --look` | `Unknown option '--look'. …` (Node's own first line; a test holds only its beginning, the rest being Node's to word) |
| `preview a --out --help` | `Option '--out' argument is ambiguous.` (Node's own first line) |

For the first two, the usage is the two lines

```text
usage: dashboards <command>
  preview <document> --out <page>  draws a board-elements/1 document as one HTML file to look at
```

and for the others the one line `usage: dashboards preview <document> --out <page>`.

**Exit code 0**, on standard output:

| The command line | It prints |
|---|---|
| `--help` or `-h` | the two usage lines above |
| `preview --help` or `preview -h` | `usage: dashboards preview <document> --out <page>`, then `draws a board-elements/1 document as one HTML file to look at`, then `--out <page>  the file to write: a new one, or a page this command wrote before, which it replaces` |
| `preview <valid> --out <page>`, also over an earlier, longer page of its own, and with `--out=<page>` | `wrote <page>` |

**Exit code 1**, on standard error; nothing is written, and any file that is there is left as it is:

| When | It prints |
|---|---|
| The page is there and is not the command's: the document itself, an empty file, a device or a pipe (what is no plain file is refused before a byte of it is read or written), and, on Windows, a folder | `<page> is there already and is no file this command wrote: it is left as it is` |
| On Windows, a colon stands in the page's name after its drive, as in `notes.txt:page.html`, which names a stream inside `notes.txt` | `<page> is not written: on Windows a colon names a stream hidden inside a file` |
| The page cannot be written | `<page> could not be written: <the system's message>`: `ENOENT` for a folder that is missing, `EISDIR` for a page that is a folder, on Linux. A test holds the words before the colon, and for a folder only that it is refused with exit code 1 and stays as it was |
| The document cannot be read | `<document> could not be read: <the system's message>` |
| The document is not UTF-8 | `<document> is not UTF-8` |
| The document is not JSON | `<document> is not JSON: <JSON.parse's message, an unshown character as [U+0007]>` |
| The document has problems | `<document> is no valid board-elements/1 document:`, then one line per problem, two spaces before each: `<keyword or rule> at <place, or "the document" for "">: <message>` |

For example, for `invalid/wrong-schema.json` the problem's line is
`  const at /schema: the document names "board-elements/2", not board-elements/1: it is read no further`.

A defect of the program itself ends in Node's own report of the error, with exit code 1. A newer document of the major
is drawn, as a reader takes it. A document longer than the longest string (536,870,888 characters) cannot be read:
exit code 1. A page that would be longer (some two million elements) is a `RangeError` once the document is read, before
the page's file is opened: a [risk](#risks--edge-cases), not a case the command handles.

### Error handling and logging

(Rows `preview-command`, `one-file`.)

| Signature | On failure | Kind | Where it is read |
|---|---|---|---|
| `previewPage(document): string` | Its precondition is a document `validate` takes; for any other value it may throw, and what it returns means nothing | programmer error | nowhere |
| `readArguments`, `readJsonFile` | a value that says so | expected | `previewCommand.run` |
| `replaceFile` | the reason as a string | expected | `previewCommand.run` |
| `Command.run`, `run` | a `CommandResult` with code 1 or 2; they throw for a defect only | expected | `bin/dashboards.js`, which writes it and sets the exit code |
| `pageScript().draw(page)` | throws where the page lacks its own parts, which only a changed page can; the browser's console shows it, and the page reads as with the script off | programmer error | nowhere |
| every other function of `src/preview/` | total over a valid document | none | nowhere |

**Logging:** nothing is logged. The command's result is its output, so
[R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md) has no event here; the page
writes nothing to a browser's console.

**Mutability:** every value handed over is readonly; a `Map` or a list grows only inside the function that makes it.
**Concurrency:** none, everything is synchronous. Two runs that write one page at the same moment may leave a mix of
both; running again mends it.

### The tests

(Row `tests`.) Tests use `node:test` and `node:assert/strict`, with no new dependency. The package's code is run in
Node; what only a browser shows is named under [What cannot be automated](#what-cannot-be-automated). A test's path is
its module's below `src/`; the program's is `test/e2e/bin/dashboards.test.js`, as `CONTRIBUTING.md` places a test of the
package's own files. The sets and the cases are in the [Test plan](#test-plan).

### The README, the CHANGELOG and CONTRIBUTING.md

(Row `documents`.) The words are these.

**`README.md`.**

- [Status](../../../../README.md#status), the first two sentences become: "Nothing is released. `dashboards-js` is at
  `0.1.0-SNAPSHOT` and holds the Elements, Board kinds and Preview systems, the `preview` command and no kind of board:
  its test sets, its type check and its continuous integration exist."
- The table of [the modules](../../../../README.md#the-modules), module 1's State becomes:
  "Elements, Board kinds and Preview built; no kind of board registered".
- [What `dashboards-js` holds](../../../../README.md#what-dashboards-js-holds), the first sentence becomes:
  "`dashboards-js` holds the Elements, Board kinds and Preview systems. Elements and Board kinds stand under one entry
  point, `@spartanlaboratories/dashboards` (`src/index.js`); no other path of the package can be imported, and the
  preview is reached by its command alone." The next sentence begins "The entry point exports" in place of "It
  exports", and the rest of the section stands.
- A new section after that one, before "Building and testing `dashboards-js`":

````markdown
## Looking at a document

The preview draws any valid `board-elements/1` document as one HTML file to look at. From `dashboards-js/`, with Node
alone:

```sh
node bin/dashboards.js preview ../contract/fixtures/board-elements/valid/containers.json --out <page>
```

The file holds everything the document holds at once, each element drawn by its kind alone, in its tone's colour, light
or dark. It is not how the boards look, and no control of a board works in it: only its links do, and the checkbox at
its head, which shows the kind, key, tone, state and subject of every element. It needs nothing else and fetches
nothing.

`--out` names a new file, or one this command wrote before, which it replaces; any other file is left as it is. The
command exits with 0 when the file is written, 1 for a file (a document that cannot be read or has problems, or a file
that cannot be written) and 2 for a command line it does not take. The command line is Experimental.
````

**`CHANGELOG.md`**, under `## [Unreleased]`, `### Added`, one bullet after the one that begins "Elements and Board
kinds in `dashboards-js`":

```markdown
- The preview in `dashboards-js`: any valid `board-elements/1` document drawn as one self-contained HTML file to look
  at, each kind of element by its kind alone, in the boards' tones for a light and a dark theme, an Arrow and a Tracer
  as a line between two elements, an Orbit's items on circles and a Pulse that stands still where reduced motion is
  asked for; a newer document drawn by the contract's rule for versions; the kind, key, tone, state and subject of
  every element shown on request; and its command, `node bin/dashboards.js preview <document> --out <page>`, the
  package's first, which replaces a file only when it wrote it itself, prints a document's problems and refuses an
  option it does not know. The test of the package's pure folders holds the preview too, and holds that no file of
  `src/` or `bin/` imports a package.
```

**`CONTRIBUTING.md`**, under its coding rules and after its commands.

- The rule that ends "Code under `src/` and `bin/` imports no package." ends instead: "Code under `src/` and `bin/`
  imports no package; `test/gating/src.test.js` holds that."
- The rule on pure code becomes: "Code under `src/elements/`, `src/kinds/` and `src/preview/`, and the kinds' code that
  follows them, is pure: it imports no package and no Node module, only files of `src/`, reads no file and no clock,
  and reaches nothing under `contract/`; `test/gating/src.test.js` holds it, with two allowances:
  `src/preview/script.js` imports `node:crypto`, for the hash in the page's policy, and `src/preview/page-script.js`
  names `Date`, which runs in the page. Only `src/cli/` and `bin/` read and write files. What the package needs from
  the contract it holds as its own copies, which gating tests hold to the contract's files. `package.json`'s `exports`
  names `./src/index.js` alone."
- A new rule after it: "`src/preview/page-script.js` holds one function, which the preview's file carries as its own
  source text. The module imports nothing and holds nothing beside the function and its types; the function names
  nothing outside itself but the language's globals and the page it is given; and its text holds no `<!--`, `<script`
  or `</script`. `test/gating/preview/page-script.test.js` holds the module, and
  `test/component/preview/script.test.js` runs the text."
- In the rule on a test file's place, after the sentences on the contract's shared helper: "What the preview's tests
  share sits beside its gating tests in the same way, in `test/gating/preview/support.js`, with `browser-check.json`,
  a document that shows what only a browser can check."
- A new section after "Build and test commands", before "The lock file":

````markdown
## Checking the preview in a browser

No browser runs in the test sets. Make this check for every change to the styles, the script or the markup of
`dashboards-js/src/preview/`, in each browser at hand among Chrome, Edge, Firefox and Safari, noting its name and
version with the outcome. The paths are from `dashboards-js/`.

1. Write the page of each of `../contract/fixtures/board-elements/valid/containers.json`, `bars-and-marks.json`,
   `labels-and-controls.json` and `actions-and-selection.json` of the same folder, and
   `test/gating/preview/browser-check.json`, into a folder outside the repository, and open each from disk with the
   browser's console open.
2. The console stays empty. Each time is in the viewer's own zone, and its tooltip holds the stamp.
3. Every Arrow and Tracer runs whole from its element to what its words link to, also where that stands past its
   canvas's edge. Each of its ends is on what is drawn there, however many join the two: on the curve of a round Box or
   a Pill, in the notch of a step or at its point, on a Line, on the side of any other box. A Group, a Text or a Tag
   with no edge of its own has a faint one where a line joins it, that of a Group close round what it holds. An Arrow's
   head touches its end with its tip alone; a Tracer's text is beside that end. An Orbit's items stand on circles round
   its centre; none lies on another. An Image and a Box of the same stated size are equally large.
4. The same holds after each of: the window narrowed to about 400 px and widened again; the checkbox ticked, which
   shows every element's facts, and unticked; the page zoomed to 200 % and back; the browser's text size made larger;
   the page reloaded with the checkbox left ticked.
5. In the print preview, from a dark theme too: dark words on a light ground, no connector, every Orbit a list, each
   Arrow and Tracer in words, and what a line joins with neither its faint edge nor its narrower width.
6. With reduced motion asked for, no Pulse moves, and each still shows. In a light and in a dark theme the words are
   easy to read; in forced colours every line, head, ring and chevron shows.
7. With JavaScript off: no connector, every Orbit a list, each Arrow and Tracer in words, each time its stamp in UTC,
   and what a line joins with neither its faint edge nor its narrower width.
8. The link in the words of an Arrow or a Tracer goes to its other end, which is then outlined; the browser's Back
   returns, and no connector moves. Then make a document nested deeper than a page draws in place, by this command,
   `<folder>` being the one of step 1, and write and open its page:

   ```sh
   node -e "
     let nested = { kind: 'Chip', key: 'deep', text: 'deep' };
     for (let level = 64; level > 0; level -= 1) nested = { kind: 'Group', key: 'g' + level, children: [nested] };
     const top = { kind: 'Chip', key: 'top', text: 'top', marks: [{ kind: 'Arrow', to: 'deep' }] };
     const document = { schema: 'board-elements/1', kind: 'plan-board', title: 'Deep', header: [top, nested] };
     require('node:fs').writeFileSync(process.argv[1], JSON.stringify(document));
   " <folder>/deep.json
   ```

   Where its Chip `deep` would stand a line says that it is drawn apart, below. The line's link goes to the Chip, in
   the section "Drawn apart", where the Arrow of the Chip `top` ends; "Where it stands", over the Chip, goes back.
````

### Public surface

(Row `preview-command`.)

| Surface | Open or closed | Tier |
|---|---|---|
| The command line: the command's name, its arguments, `--out`, `--help`, the exit codes 0, 1 and 2 | Closed; a later command or option is added beside them | Experimental, as [the design's section 9](../architecture.md#9-extension-and-stability) has it, until something outside the repository runs it |
| The words the command prints | Closed | Not promised: a program reads the exit code |
| The preview's file: that it is one self-contained file | Closed | Experimental; its look, its words, its tags and its ids are not promised, and nothing reads them but a person |
| `PAGE_START` | Closed | Kept as it is, so that a later command still knows an earlier one's file |
| `src/preview/` and `src/cli/` | Internal | Not reachable through the package's name |

### Stages

(Rows `one-file`, `each-kind`, `newer-documents`, `preview-command`, `tests`, `documents`.) Each work stage carries its
modules with their tests and leaves the package's tests passing. S1 to S5 build on each other in order, and all of them
land in one change.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Text, numbers and colours | Every string of a document made safe to write, every element numbered, every tone in its two colours | work | bounds: Bounds and text; numbering: Ids and names; palette: The palette |
| S2 | A drawing for each kind | Every kind of element, mark, action and placement drawn, and one line for a kind the page does not know | work | boxes: Boxes, marks and words; bars: Bars and Lines; places: Groups and Orbits; kinds: One drawer per kind; draw: The document's sections |
| S3 | Lines between elements | The connectors, and the page's script, which places them and the Orbits | work | connectors: The overlay; geometry: The script's geometry; page: The script on a page |
| S4 | The page | One self-contained file from a document, held to every document of the contract | work | style: The stylesheet; page: The page; guard: The pure folder; documents: Every document drawn |
| S5 | The command | The page written from the command line, and only over a page of its own | work | arguments: The command line read; files: Files read and written; preview: The command; program: The program |
| S6 | The documents | What the unit adds, said where a reader looks for it | work | readme: The README; changelog: The CHANGELOG; contributing: CONTRIBUTING.md; landed: Notes in the earlier documents |
| S7 | The checks | The whole change shown to hold | check | clean: A clean copy; planted: Each case seen failing once; browsers: The browser checks; wording: Scans and links |

#### S1 — Text, numbers and colours

Rows: `each-kind`, `newer-documents`.

`bounds`: `bounds.js`, `text.js`, `component/preview/text.test.js`. `numbering`: `numbering.js`,
`component/preview/numbering.test.js`. `palette`: `palette.js`, `gating/preview/palette.test.js`.

#### S2 — A drawing for each kind

Rows: `each-kind`, `newer-documents`.

`boxes`: `boxes.js`, `component/preview/boxes.test.js`. `bars`: `bars.js`, `line.js`, `bars.test.js`, `line.test.js`.
`places`: `places.js`, `places.test.js`. `kinds`: `kinds.js`, `component/preview/kinds.test.js`, and
`gating/preview/kinds.test.js` with its case on `DRAWERS`; its case on the valid documents' pages joins it in S4.
`draw`: `draw.js`, `draw.test.js`.

#### S3 — Lines between elements

Rows: `each-kind`, `one-file`.

`connectors`: `connectors.js`, `component/preview/connectors.test.js`. `geometry`: `page-script.js` with `edges`,
`connector` and `rings`, and `page-script.test.js` in `component/preview/`, `gating/preview/` and
`deterministic/preview/`. `page`: `draw` of `page-script.js`, `script.js`, `component/preview/script.test.js` with its
case on the text. What reads a written page joins in S4, when `previewPage` exists: the cases of `script.test.js` that
run the script on one, the last case of `gating/preview/page-script.test.js`, and the steps' case of
`component/preview/page-script.test.js`, which takes the chevron from one.

#### S4 — The page

Rows: `one-file`, `newer-documents`, `tests`.

`style`: `style.js`, `gating/preview/style.test.js`. `page`: `page.js`. `guard`: the change to
`test/gating/src.test.js`. `documents`: `gating/preview/support.js`, `browser-check.json`,
`gating/preview/page.test.js`, `deterministic/preview/page.test.js`, `page.test.js` and `page-script.test.js` in
`nonfunctional/preview/`, and the cases S2 and S3 left for here.

#### S5 — The command

Rows: `preview-command`, `tests`.

`arguments`: `errors.js`, `arguments.js`, `command.js`, their component tests, and the `arguments.test.js` and
`command.test.js` of `deterministic/cli/`. `files`: `files.js`, and `files.test.js` in `gating/cli/`, `component/cli/`
and `integration/cli/`. `preview`: `cli/preview.js`, `integration/cli/preview.test.js`. `program`: `run.js`,
`bin/dashboards.js`, `run.test.js` in `gating/cli/` and `component/cli/`, `e2e/bin/dashboards.test.js`, the case of
`gating/src.test.js` on the program, `test/e2e/.gitkeep` taken out.

#### S6 — The documents

Rows: `documents`.

`readme`, `changelog` and `contributing`: the words of
[The README, the CHANGELOG and CONTRIBUTING.md](#the-readme-the-changelog-and-contributingmd). `landed`: the edits of
[Documentation impact](#documentation-impact), made when the build is recorded, with `final-implementation.md` and
`consequences.md`.

#### S7 — The checks

Rows: none; it checks all.

`clean`: from a clean copy, `npm ci`, then the [Runs](#runs). `planted`: [each case seen
failing](#each-case-seen-failing-once). `browsers`: the eight steps of the check by hand. `wording`: the wording scan,
the word search, every link and anchor, and `git diff --stat` for the files that must not change. Continuous integration
runs on the change's pull request and is read there; it is no step of a stage.

## File-by-file changes

Every source file opens with a comment that says what the module is and what it guarantees (level 1 of
[R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)); longer files are
grouped with `//region`; each regular expression carries `//language=RegExp` and, above it, the reading of its parts;
every exported function and typedef has JSDoc with `@param`, `@returns` and `@throws` where they apply, stating purity,
immutability and what it guarantees, never how. A relative import carries its `.js` extension. A field of a typedef is
`readonly`, a list `readonly T[]`, an optional field `?:` and never `| undefined`. Every returned or exported object and
list is readonly in its type, and every exported constant is frozen. No function of `src/preview/` takes or gives a
`Result`: each is total over a valid document. All paths below are under `dashboards-js/` unless they begin otherwise.

### `src/preview/bounds.js`

The seven constants of [What bounds the page](#what-bounds-the-page), each exported with a line on what it bounds:
`LEVELS`, `FAR`, `MANY`, `NEST`, `NAME`, `LANES`, `RINGS`.

### `src/preview/text.js`

| Signature | What it returns |
|---|---|
| `isShown(text: string): boolean` | whether every character of it can be seen |
| `textHtml(text: string): string` | `<bdi>…</bdi>`, with `& < > " '` as `&amp;`, `&lt;`, `&gt;`, `&quot;`, `&#39;`, and each unshown character as `<span class="ch">U+XXXX</span>`; tabs and line feeds kept |
| `plainText(text: string): string` | one line with no markup: each unshown character and each line feed as `[U+XXXX]`. The command prints with it |
| `attributeText(text: string): string` | `plainText`, escaped as above, for an attribute, the title and an SVG text |
| `shorten(text: string): string` | white-space runs as one space, trimmed, cut at `NAME` code points, the last one then `…` |

A text is walked by code point, so that a pair stays whole and a lone surrogate comes out alone. `U+XXXX` is the code
point in capitals, four digits at least. The unshown characters are those of

```js
/[\u0000-\u0008\u000B-\u001F\u007F-\u009F\uFEFF\u202A-\u202E\u2066-\u2069\p{Surrogate}\p{Noncharacter_Code_Point}]/u
```

that is, the controls but tab and line feed, the byte order mark, the characters that turn text's direction, lone
surrogates and noncharacters; the module states it with its `//language=RegExp` comment and that reading. `<bdi>` keeps
a string's own direction from moving what stands beside it.

### `src/preview/numbering.js`

`Numbering` is `{ ids, names, entries }`, each a `ReadonlyMap<string, string>`: `ids` from a key to `e1`, `e2` … for
each element, part, slot and step in document order; `names` from a key to its name in a link; `entries` from an
inspector entry's subject to `i1`, `i2` ….

| Signature | What it does |
|---|---|
| `isKnownKind(kind: string): boolean` | `FORMS.get(kind)?.group === "element"` |
| `numberDocument(document: Tree, placed: readonly Placed[]): Numbering` | numbers each element of `placed`, and after it its parts, slots or steps; an element of an unknown kind is numbered, and nothing inside it |
| `idOf(numbering: Numbering, key: string): string` | the key's `e<n>` |
| `linkTo(numbering: Numbering, key: string): string` | `<a href="#e<n>">…</a>` round the name's `textHtml` |
| `subjectHtml(numbering: Numbering, subject: string): string` | a link to the inspector's entry, or the subject alone, each as `textHtml` |

Every end of a connector and every target of an action names a key of the document: the rule `key-target` holds for a
valid one (`src/elements/rules.js`,
[contract](../../../../contract/README.md#the-rules-beyond-the-schemas)), so `idOf` never misses. Ids are numbers, not
keys: a key may hold any character but white space.

### `src/preview/palette.js`

`ToneColours` is `{ name: Tone, light: string, dark: string }`. `TONE_COLOURS: readonly ToneColours[]` holds the 43
tones of `contract/tokens/tokens.json` in its order, the package's own copy, since the package reaches nothing under
`contract/` when it runs; a gating test holds it equal. The list and each entry are frozen.

### `src/preview/boxes.js`

```js
/** @typedef {{ readonly element: BoardElement; readonly level: number; readonly orbits: number }} Child */
/** @typedef {string | Child} Piece */
/** @typedef {{ readonly numbering: Numbering; readonly level: number; readonly orbits: number }} Place */
/** @typedef {{ readonly id: string; readonly tone: Tone; readonly classes: string; readonly marks: string;
    readonly notes: string }} About */
```

A `Child` is an element still to be drawn, with the level it stands at and the Orbits it stands in. A `Piece` is what a
drawer returns: written HTML, or a child to draw in its place.

| Signature | What it does |
|---|---|
| `said(html: string): string` | the `said` span |
| `factHtml(facts: readonly string[]): string` | the `fact` span, joined by ` · ` |
| `nameOr<T extends string>(value: string \| undefined, names: readonly string[], fallback: T): T` | the value where the list holds it, else the fallback |
| `toneOr(value: string \| undefined, fallback: Tone): Tone` | `nameOr` over `TONES` |
| `nameHtml(value: string \| undefined, drawn: string): string` | `drawn` where the value is absent or is `drawn`; else the words for a name the page does not know |
| `knownMarks(element: BoardElement): readonly Mark[]` | the marks whose form's `group` is `mark` |
| `aboutElement(element: BoardElement, numbering: Numbering): About` | the id, the drawn tone, the classes `t-<tone>[ toned][ planned][ marked]`, the decorating marks and the notes, facts and words |
| `leaf(element, place: Place, inner: string, form?: { look?: string; broad?: boolean; outline?: Outline }): readonly Piece[]` | a leaf's markup; `look` begins with a space; `outline`, a type of `page-script.js`, stands as `data-outline` where it is not empty |
| `holder(element, place: Place, title: string \| undefined, body: readonly Piece[], look?: string): readonly Piece[]` | a holder's markup round its body |
| `childOf(element: BoardElement, place: Place): Child` | the element one level deeper, in as many Orbits |
| `childrenOf(list: readonly BoardElement[] \| undefined, place: Place, form?: { look?: string; style?: string }): readonly Piece[]` | the `body` div round the children; nothing for none |

### `src/preview/bars.js`

| Signature | What it does |
|---|---|
| `sharesOf(values: readonly number[]): readonly number[]` | percentages; each value is divided by the greatest first, so that the sum of two numbers near the largest a number holds stays finite; all 0 when all are 0 |
| `durationText(seconds: number): string` | the hours, minutes and seconds that are over 0, as `1 h 30 min`; `0 s` for none |
| `partsBar(element: BarElement \| ShareBarElement \| TimelineElement, place: Place): readonly Piece[]` | the three bars of parts |
| `slotBar(element: SlotBarElement, place: Place)`, `statBar(element: StatBarElement, place: Place)`, `stepBar(element: StepBarElement, place: Place)`, each `: readonly Piece[]` | each its kind |

### `src/preview/line.js`

`linePath(points: readonly Point[], curved: boolean): string`; `headPath(tip: Point, before: Point): string |
undefined`, `M` the tip, `L` the two base corners 8 behind it and 4 to each side, `Z`, each rounded to two decimals, and
`undefined` for one point twice; `line(element: LineElement, place: Place): readonly Piece[]`, which takes the Line's
outline from the points it draws.

### `src/preview/places.js`

`group(element: GroupElement, place: Place): readonly Piece[]` and
`orbit(element: OrbitElement, place: Place): readonly Piece[]`, as
[How each kind is drawn](#how-each-kind-is-drawn) has them.

### `src/preview/kinds.js`

```js
/** @typedef {BoardElement["kind"]} ElementKind */
/** @template {ElementKind} K
    @typedef {(element: Extract<BoardElement, { readonly kind: K }>, place: Place) => readonly Piece[]} Drawer */
```

`DRAWERS: { readonly [K in ElementKind]: Drawer<K> }` is frozen, one per kind, so the type check fails while a kind has
none. `drawElement(element: BoardElement, place: Place): readonly Piece[]` calls the kind's drawer; a kind `DRAWERS`
does not hold of its own, asked with `Object.hasOwn` since a kind may be named `constructor` or `__proto__`, is the one
line.

### `src/preview/draw.js`

`drawBody(document: Tree, numbering: Numbering): string`: the sections, the inspector's entries (their children at
level 1), the empty document's paragraph and "Drawn apart". One list of work, last in first out: a string is written; a
`Child` is drawn and its pieces take its place.

### `src/preview/connectors.js`

`connectorsHtml(placed: readonly Placed[], numbering: Numbering): string`: the overlay of
[The connectors and the page's script](#the-connectors-and-the-pages-script). A mark's tone is its own, else the drawn
tone of the element that holds it.

### `src/preview/page-script.js`, `script.js`, `style.js`

`pageScript(): PageScript`, the four functions `edges`, `connector`, `rings` and `draw`; the file is given word for word
above. Its typedef `Outline` is the closed form of `data-outline`, which the drawers are checked against.
`script.js` exports `scriptText(): string` and `scriptPolicy(text: string): string`. `style.js` exports
`STYLE: string`, given word for word above.

### `src/preview/page.js`

`PAGE_START: string`, the five lines, and `previewPage(document: Tree): string`: `readDocument(document).placed`, then
`numberDocument`, `scriptText`, and the text of [The page](#the-page).

### `src/cli/`

Node's own modules are allowed, no package. Everything is synchronous and nothing is kept between calls.

| Module | Signatures and what they do |
|---|---|
| `errors.js` | `codeOf(error: unknown): string \| undefined`: the `code` of a system error or of one of Node's own errors, when it is a string |
| `arguments.js` | `ArgumentForm` `{ positionals: readonly string[]; options: readonly string[] }`, the names of what a command takes, all required; `Arguments` `{ kind: "help" } \| { kind: "refused"; message: string } \| { kind: "given"; positionals: readonly string[]; options: ReadonlyMap<string, string> }`; `readArguments(args: readonly string[], form: ArgumentForm): Arguments` |
| `command.js` | `CommandResult` `{ code: 0 \| 1 \| 2; out: string; err: string }`; `Command` `{ name: string; usage: string; about: readonly string[]; run: (args: readonly string[]) => CommandResult }`; `done(texts: readonly string[])`, code 0 on standard output; `fileRefused(texts: readonly string[])`, code 1 on standard error; `lineRefused(message: string, usage: readonly string[])`, code 2 on standard error: the message, the usage, `(--help prints this)`. Each text goes through `plainText` and ends in a line feed |
| `files.js` | `JsonRead` `{ success: true; value: unknown } \| { success: false; message: string }`; `readJsonFile(path: string): JsonRead`; `replaceFile(path: string, text: string, start: string): string \| undefined`, `undefined` when written, else why it was not |
| `preview.js` | `previewCommand: Command`, `name` `preview`, `usage` `preview <document> --out <page>`, `about` the two lines `preview --help` prints after the usage |
| `run.js` | `COMMANDS: readonly Command[]`, frozen, `[previewCommand]`; `run(args: readonly string[]): CommandResult` finds the command by its name and gives it the rest; `--help` and `-h` in the name's place print the usage |

- **`readArguments`** is over `node:util`'s `parseArgs`, `strict`, with positionals allowed, every option a string and
  `multiple`, so that one given twice is seen and refused where `parseArgs` alone would take the last, and `help` a
  boolean with the short form `h`. An error of `parseArgs` (a `code` that begins `ERR_PARSE_ARGS_`) is refused with the
  first line of its message; any other error is thrown on, a defect. Then, in this order: `help`; the count of
  positionals; and for each option of the form, no value or an empty one, then more than one.
- **`readJsonFile`** reads UTF-8 strictly (`TextDecoder`, `fatal`), a byte order mark passed over. A `SyntaxError` is
  "not JSON"; the code `ERR_ENCODING_INVALID_ENCODED_DATA` is "not UTF-8"; any other error with a code is "could not be
  read"; an error with none is thrown on.
- **`replaceFile`** first refuses, on Windows, a path with a colon after its root (`parse(path).root` of `node:path`:
  `C:\`, `C:`, a share, `\\?\C:\`). Such a path names a stream, which Windows makes in any file there is without a word,
  so `wx` would succeed and the page would stand hidden in another's file. On any other system a colon is a character of
  a name like any other. Then it opens with `wx`, which makes the file and never opens one that is there; one that is
  there it opens with `r+`. What it has opened must be a plain file (`fstatSync`), and one that was there must begin,
  read through the same handle, with `start`, the text every file of the command's own begins with; any other is left as
  it is, byte for byte. The text is written from the start, the rest cut off, and the handle closed whatever happens.
  The colon is read in the path alone, and nothing is asked of a file before it is open, so nothing can change between
  a check and the write. An error with a code becomes "could not be written"; any other is thrown on.
- **`previewCommand.run`** reads the arguments, then the document (`readJsonFile`), then `validate`, then
  `replaceFile(page, previewPage(document), PAGE_START)`. Nothing is written for a document with problems.

### `bin/dashboards.js`

New. No shebang. It sets `process.exitCode` and does not call `process.exit()`, so that what is written reaches a pipe
whole. It is tested by running it; that it never ends the process is read in its code by `test/gating/src.test.js`,
since on Windows a pipe takes all that is written even where the process is ended at once.

```js
import { run } from "../src/cli/run.js";

const outcome = run(process.argv.slice(2));
process.stdout.write(outcome.out);
process.stderr.write(outcome.err);
process.exitCode = outcome.code;
```

### `test/gating/src.test.js`

- `PURE_FOLDERS` becomes `["elements", "kinds", "preview"]`, and the module's opening comment says what follows.
- Two allowances, each for one file and one thing, held in one frozen list: `preview/script.js` imports `node:crypto`;
  `preview/page-script.js` names `Date`. The cases on imports and on names pass them over, and a case holds that each
  allowance is used: an allowance no file uses is a fault.
- A new case: every import, static or dynamic, of every `.js` file of `src/` and of `bin/` is relative or begins
  `node:`, so no package is imported.
- A new case: the code of `bin/dashboards.js`, its comments taken out, sets `process.exitCode` to the outcome's code,
  and the word `exit` does not stand in it, by whatever way it would be reached.

### The other new and removed files

The test files are those of the [Test plan](#test-plan), with `test/gating/preview/support.js` and
`browser-check.json`. `test/e2e/.gitkeep` is removed.

### `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`

At the repository's root, with the words of
[The README, the CHANGELOG and CONTRIBUTING.md](#the-readme-the-changelog-and-contributingmd).

### `architecture.md`, `5-contract/consequences.md` and `6-js-elements/consequences.md`

Under `docs/plans/1-contract-and-dashboards-js/`: the edits of [Documentation impact](#documentation-impact), made when
the build is recorded.

**Not changed, and why:** `package.json`, `package-lock.json` (no dependency, no `bin`, no export); `tsconfig.json`
(it includes `bin/` already); `src/index.js`, `src/elements/`, `src/kinds/`, `contract/`;
`.github/workflows/ci.yml` (`npm test` runs the new files by its globs).

## Documentation impact

**Levels.** Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md` and the CHANGELOG.
Level 4: this plan, `consequences.md` and `final-implementation.md`. The architecture's section 11 has the unit as it is
built; its section 6.2 and one row of its section 8.1 each take a dated note, below.

**Level 1 parts.** Each new module's opening comment; the JSDoc of every export and helper (what it does, its
parameters and what it returns, what it throws or that it does not, and why where a reader could not see it); each
regular expression's `//language=RegExp` comment and explanation; the test files' opening comments.

**Edits to the design and to the landed `consequences.md` files**, made when the build is recorded; `<date>` is the day
they are made.

| Where | Edit |
|---|---|
| [`../architecture.md`, section 6.2](../architecture.md#62-module-1-dashboards-js), after its last paragraph | A quoted note: "**Noted `<date>` ([issue 7][i7]):** as built, the Preview reads no file and no clock either, and returns its page as text. It takes one thing from Node, the hash of the page's script, so it runs in Node alone. The Tooling reads and writes the files, and calls the validation of Elements itself, an arrow the chart of [section 7](../architecture.md#7-interactions) does not show.", its links written out as that file needs them |
| [`../architecture.md`, section 8.1](../architecture.md#81-the-dashboards-skill-claude-globalskillsdashboards), the row `system/scripts/cliargs.js` | "**Noted `<date>` ([issue 7][i7]):** no port is made. From unit 4 on the tooling refuses an unknown option through `readArguments` (`dashboards-js/src/cli/arguments.js`), which reads the line with Node's own `parseArgs`." at the head of its last cell, the link written out, since that file has no list of links |
| [`../6-js-elements/consequences.md`, section 6](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves), the row "Both runs of continuous integration on the change's pull request: …" | "**Closed** ([pull request 39][pr39]; section 8)." at the head of its first cell |
| the same table, the row "The plain HTML preview, which draws any tree" | "**Closed** ([issue 7][i7])." at the head of its first cell |
| [the same file, section 7](../6-js-elements/consequences.md#7-known-gaps), the row "What `src/index.js` imports: …" | "**Noted `<date>` ([issue 7][i7]):** `test/gating/src.test.js` now holds every import of `src/` and `bin/` to a relative one or one of Node's own modules, so a package imported by the entry point fails; that it imports no Node module is still as read." at the head of its first cell |
| [the same file, section 8](../6-js-elements/consequences.md#8-the-plans-assumptions-and-follow-ups-as-built), after its first paragraph | A quoted note: "**Settled `<date>` ([pull request 39][pr39]):** A7 held. On the pull request ([run 51147300987](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147300987)) and again on `main` after it merged as `58e74a6` ([run 51147463161](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147463161)), `dashboards-js (Linux)` and `dashboards-js (Windows)` both passed at Node 22.12.0: each installed nine packages from the lock file and ran 238 tests, 237 passing and the integration set's one case skipped, and the Windows run's type check passed. What this section says of A7, in the paragraph above and in its bullet below, and that the follow-ups are all open, is no longer current: section 6 marks what is closed." |
| the same section, the bullet A7 | "**Closed** ([pull request 39][pr39]; the note above)." at its head |
| the same file's links | the line `[pr39]: https://github.com/SpartanLaboratories/.dashboards/pull/39` |
| [`../5-contract/consequences.md`, section 7](../5-contract/consequences.md#7-known-gaps), the row "What a renderer draws: the meaning of each kind, field, mark, action and placement" | "**Noted `<date>` ([issue 7][i7]):** the first drawing of the documents is the preview of `dashboards-js`; `test/gating/preview/page.test.js` holds what it shows of every valid and every newer document. The renderers of the boards are still to come." at the head of its first cell |
| the same table, the row that begins "**Noted 2026-12-22 ([issue 6][i6]):** `test/gating/src.test.js` now holds every file of …" | "**Noted `<date>` ([issue 7][i7]):** the same test now holds every file of `src/` and `bin/` to import no package; a test's imports are still checked by hand." at the head of its first cell, before the earlier note |

`../4-repository-foundation/consequences.md` needs no edit.

**README currency.** The change adds a system and a command, so the README changes with it, as
[R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has it.

## Test plan

No browser runs in a test set, and the repository installs no browser tool. No new dependency.

### The tests' shared files

`test/gating/preview/support.js`, whose name does not end in `.test.js`, so no set runs it; other sets import it from
there, as they do the contract's.

| Export | What it is |
|---|---|
| `drawnDocuments: readonly { readonly name: string; readonly document: Tree }[]` | the contract's valid and newer documents (`listJson` and `readContractJson` of `../contract/support.js`; a test reads "newer" by its name) and `browser-check.json` |
| `readHtml(html: string): { root, all, depth }` | reads the page's own HTML strictly, by a loop: the doctype; lower-case tags; attributes in double quotes; `meta` and `input` with no end tag; `/>` in an SVG; the text of `script` and `style` whole. It throws for a tag left open, one closed out of turn or anything else: "it reads whole" is what a page's being well formed means here. `all` is every element in document order, `{ name, attributes: Map<string, string>, children, text }`; `depth` is the deepest nesting of tags |
| `standIn(html: string, boxOf): StandIn` | runs the page's own script text (the text of its `<script>`) with `node:vm` in a context that holds only what the script uses of a page, made from the page's own tags. `boxOf(element)` gives each element its box, or `undefined` for one that is not laid out; a text is 7 px a character long. It keeps what was written (`[id or tag, name, value]`), its measures and its writes in one order (`work`, each `read` or `write`), the elements watched, the listeners by name (the checkbox's as `facts change`) and the frames asked for; `changed()` tells the `ResizeObserver`'s callback and `frame()` runs the frames waiting |

`test/gating/preview/browser-check.json` is the document the browser checks are made on, beside the contract's. It
holds: two Chips with Arrows each way and one to itself, a DualStatePill with a Ring and a FillPulse; an Orbit whose
item is an Orbit of two tracks, one planned; a Card with a RingPulse on a circle; a Card of stated place and size on a
canvas under a Ring and a FullPulse, and a Chip with a FillPulse whose Arrow ends at it; two Tracers from a Tile to one
part of a Bar; two Chips side by side with five Arrows from one to the other; an Image and a Box of one stated size; on
a canvas of its own what does not fill its box: a Pill with three Arrows to a round Box of 200 by 20 px and one to a
bent Line, two round Boxes 10 px apart with an Arrow between them, and a Tracer into the notch of a step; four Groups on
canvases of their own, each with an Arrow to it: a plain one, a planned one and one with a ground, from the Chip over
them, and one of a stated size, from the Chip beside it, which has one to a Text and one to a column of a stated size
too; four Groups with no edge of their own, a column that holds a second one, a wrap and a grid, each with an Arrow to
it from the Chip over them; five columns, a planned one, one with a ground, one that holds nothing but the next and one
that holds a ShareBar, each with an Arrow to it from the Chip over them; a Text of two lines in a tone, and a Tag, each
with an Arrow to it from the Chip over them; three circles listed, four Orbits deep, a plain one, a planned one and one
with a ground, each with an Arrow to it from an item of its own; a time; an Arrow from the inspector to the head of the
page; and at the foot a canvas from which an Arrow runs to a Chip past its side, and a Tracer to one past its foot. The
file has exactly this content:

```json
{
  "schema": "board-elements/1",
  "kind": "work-board",
  "title": "Lines, circles and marks to look at in a browser",
  "header": [
    {
      "kind": "Group",
      "key": "pair",
      "place": { "kind": "wrap" },
      "children": [
        {
          "kind": "Chip",
          "key": "one",
          "text": "one",
          "marks": [
            { "kind": "Arrow", "tone": "system-1", "to": "two" },
            { "kind": "Arrow", "tone": "system-3", "to": "one" }
          ]
        },
        {
          "kind": "Chip",
          "key": "two",
          "text": "two",
          "marks": [{ "kind": "Arrow", "tone": "system-2", "to": "one" }]
        },
        {
          "kind": "DualStatePill",
          "key": "both",
          "first": { "text": "passed", "glyph": "✓", "tone": "good" },
          "second": { "text": "refused", "glyph": "✗", "tone": "critical" },
          "marks": [{ "kind": "Ring", "tone": "accent" }, { "kind": "FillPulse", "tone": "system-6" }]
        }
      ]
    }
  ],
  "tabs": [
    {
      "kind": "Tab",
      "key": "tab-circles",
      "text": "Circles",
      "children": [
        {
          "kind": "Orbit",
          "key": "outer",
          "text": "Centre",
          "children": [
            {
              "kind": "Group",
              "key": "near",
              "tone": "system-1",
              "children": [
                { "kind": "Chip", "key": "near-1", "text": "first" },
                {
                  "kind": "Orbit",
                  "key": "inner",
                  "text": "An Orbit in an Orbit",
                  "children": [
                    { "kind": "Chip", "key": "inner-1", "text": "alone on its circle" },
                    {
                      "kind": "Group",
                      "key": "inner-far",
                      "state": "planned",
                      "children": [
                        { "kind": "Chip", "key": "inner-2", "text": "planned" },
                        {
                          "kind": "Chip",
                          "key": "inner-3",
                          "text": "too",
                          "marks": [{ "kind": "Arrow", "to": "near-1" }]
                        }
                      ]
                    }
                  ]
                },
                {
                  "kind": "Card",
                  "key": "near-3",
                  "text": "A Card",
                  "marks": [{ "kind": "RingPulse", "tone": "accent" }]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "kind": "Tab",
      "key": "tab-marks",
      "text": "Marks",
      "children": [
        {
          "kind": "Group",
          "key": "sheet",
          "place": { "kind": "canvas", "width": 700, "height": 200 },
          "children": [
            {
              "kind": "Card",
              "key": "at-40",
              "text": "40, 40",
              "at": { "x": 40, "y": 40 },
              "size": { "width": 160, "height": 80 },
              "marks": [{ "kind": "Ring", "tone": "system-2" }, { "kind": "FullPulse", "tone": "system-1" }]
            },
            {
              "kind": "Chip",
              "key": "at-400",
              "text": "400, 60",
              "at": { "x": 400, "y": 60 },
              "marks": [{ "kind": "FillPulse", "tone": "system-6" }, { "kind": "Arrow", "to": "at-40" }]
            }
          ]
        },
        {
          "kind": "Bar",
          "key": "bar",
          "parts": [
            { "key": "part-1", "text": "left", "tone": "system-1", "value": 1 },
            { "key": "part-2", "text": "right", "tone": "system-3", "value": 2 }
          ]
        },
        {
          "kind": "Tile",
          "key": "tile",
          "text": "A Tile",
          "figure": "2",
          "marks": [
            { "kind": "Tracer", "tone": "system-3", "to": "part-2", "text": "the right part" },
            { "kind": "Tracer", "tone": "system-1", "to": "part-2", "text": "and once more" }
          ]
        }
      ]
    },
    {
      "kind": "Tab",
      "key": "tab-places",
      "text": "Places and sizes",
      "children": [
        {
          "kind": "Group",
          "key": "side-by-side",
          "place": { "kind": "canvas", "width": 700, "height": 180 },
          "children": [
            {
              "kind": "Chip",
              "key": "left",
              "text": "left",
              "at": { "x": 40, "y": 40 },
              "marks": [
                { "kind": "Arrow", "tone": "system-1", "to": "right" },
                { "kind": "Arrow", "tone": "system-2", "to": "right" },
                { "kind": "Arrow", "tone": "system-3", "to": "right" },
                { "kind": "Arrow", "tone": "system-4", "to": "right" },
                { "kind": "Arrow", "tone": "system-5", "to": "right" }
              ]
            },
            { "kind": "Chip", "key": "right", "text": "right", "at": { "x": 400, "y": 40 } },
            {
              "kind": "Image",
              "key": "small-image",
              "text": "of 60 by 30",
              "at": { "x": 560, "y": 20 },
              "size": { "width": 60, "height": 30 }
            },
            {
              "kind": "Box",
              "key": "small-box",
              "at": { "x": 560, "y": 100 },
              "size": { "width": 60, "height": 30 }
            }
          ]
        }
      ]
    },
    {
      "kind": "Tab",
      "key": "tab-edges",
      "text": "Edges that are no box's",
      "children": [
        {
          "kind": "Group",
          "key": "edges",
          "place": { "kind": "canvas", "width": 700, "height": 300 },
          "children": [
            {
              "kind": "Pill",
              "key": "a-pill",
              "text": "a Pill",
              "at": { "x": 40, "y": 30 },
              "marks": [
                { "kind": "Arrow", "tone": "system-1", "to": "wide" },
                { "kind": "Arrow", "tone": "system-2", "to": "wide" },
                { "kind": "Arrow", "tone": "system-3", "to": "wide" },
                { "kind": "Arrow", "tone": "system-4", "to": "bent" }
              ]
            },
            {
              "kind": "Box",
              "key": "wide",
              "corners": "round",
              "tone": "system-5",
              "at": { "x": 300, "y": 32 },
              "size": { "width": 200, "height": 20 }
            },
            {
              "kind": "Line",
              "key": "bent",
              "points": [{ "x": 0, "y": 40 }, { "x": 60, "y": 0 }, { "x": 120, "y": 30 }],
              "at": { "x": 300, "y": 90 }
            },
            {
              "kind": "Box",
              "key": "round-1",
              "corners": "round",
              "tone": "system-6",
              "at": { "x": 520, "y": 100 },
              "size": { "width": 40, "height": 40 },
              "marks": [{ "kind": "Arrow", "to": "round-2" }]
            },
            {
              "kind": "Box",
              "key": "round-2",
              "corners": "round",
              "tone": "system-6",
              "at": { "x": 570, "y": 100 },
              "size": { "width": 40, "height": 40 }
            },
            {
              "kind": "Tile",
              "key": "steps-done",
              "text": "Steps done",
              "figure": "1",
              "at": { "x": 40, "y": 190 },
              "marks": [{ "kind": "Tracer", "tone": "system-3", "to": "step-1", "text": "this one" }]
            },
            {
              "kind": "StepBar",
              "key": "steps",
              "steps": [
                { "key": "step-1", "text": "Plan", "status": "done" },
                { "key": "step-2", "text": "Build", "status": "current" }
              ],
              "at": { "x": 300, "y": 200 }
            }
          ]
        }
      ]
    },
    {
      "kind": "Tab",
      "key": "tab-frames",
      "text": "Edges round Groups, a Text, a Tag and a listed circle",
      "children": [
        {
          "kind": "Chip",
          "key": "to-canvas",
          "text": "to the canvas",
          "marks": [
            { "kind": "Arrow", "tone": "system-1", "to": "small-canvas" },
            { "kind": "Arrow", "tone": "system-3", "to": "planned-canvas" },
            { "kind": "Arrow", "tone": "system-4", "to": "tinted-canvas" }
          ]
        },
        {
          "kind": "Group",
          "key": "small-canvas",
          "place": { "kind": "canvas", "width": 300, "height": 100 },
          "children": [{ "kind": "Chip", "key": "on-it", "text": "on a canvas", "at": { "x": 20, "y": 20 } }]
        },
        {
          "kind": "Group",
          "key": "planned-canvas",
          "state": "planned",
          "place": { "kind": "canvas", "width": 300, "height": 60 },
          "children": [{ "kind": "Chip", "key": "on-planned", "text": "on a planned one", "at": { "x": 20, "y": 20 } }]
        },
        {
          "kind": "Group",
          "key": "tinted-canvas",
          "background": true,
          "place": { "kind": "canvas", "width": 300, "height": 60 },
          "children": [{ "kind": "Chip", "key": "on-tinted", "text": "on a ground", "at": { "x": 20, "y": 20 } }]
        },
        {
          "kind": "Group",
          "key": "holds-sized",
          "place": { "kind": "canvas", "width": 700, "height": 260 },
          "children": [
            {
              "kind": "Group",
              "key": "sized-canvas",
              "at": { "x": 20, "y": 20 },
              "size": { "width": 320, "height": 80 },
              "place": { "kind": "canvas", "width": 200, "height": 60 },
              "children": [{ "kind": "Chip", "key": "on-sized", "text": "on a sized one", "at": { "x": 20, "y": 15 } }]
            },
            {
              "kind": "Chip",
              "key": "to-sized",
              "text": "to the sized ones",
              "at": { "x": 480, "y": 40 },
              "marks": [
                { "kind": "Arrow", "tone": "system-5", "to": "sized-canvas" },
                { "kind": "Arrow", "tone": "system-2", "to": "sized-text" },
                { "kind": "Arrow", "tone": "system-3", "to": "sized-column" }
              ]
            },
            {
              "kind": "Text",
              "key": "sized-text",
              "text": "a sized Text",
              "at": { "x": 20, "y": 120 },
              "size": { "width": 320, "height": 40 }
            },
            {
              "kind": "Group",
              "key": "sized-column",
              "at": { "x": 20, "y": 180 },
              "size": { "width": 320, "height": 60 },
              "children": [{ "kind": "Chip", "key": "in-sized", "text": "in a sized column" }]
            }
          ]
        },
        {
          "kind": "Chip",
          "key": "to-plain",
          "text": "to Groups with no edge of their own",
          "marks": [
            { "kind": "Arrow", "tone": "system-1", "to": "plain-column" },
            { "kind": "Arrow", "tone": "system-2", "to": "plain-inner" },
            { "kind": "Arrow", "tone": "system-3", "to": "plain-wrap" },
            { "kind": "Arrow", "tone": "system-4", "to": "plain-grid" }
          ]
        },
        {
          "kind": "Group",
          "key": "plain-column",
          "children": [
            { "kind": "Card", "key": "in-column", "text": "a Card in a column of two" },
            {
              "kind": "Group",
              "key": "plain-inner",
              "children": [{ "kind": "Chip", "key": "in-inner", "text": "in a column in it" }]
            }
          ]
        },
        {
          "kind": "Group",
          "key": "plain-wrap",
          "place": { "kind": "wrap" },
          "children": [
            { "kind": "Chip", "key": "in-wrap", "text": "in a wrap" },
            { "kind": "Chip", "key": "beside-in-wrap", "text": "beside it" }
          ]
        },
        {
          "kind": "Group",
          "key": "plain-grid",
          "place": { "kind": "grid", "columns": 2 },
          "children": [
            { "kind": "Chip", "key": "in-grid", "text": "in a grid" },
            { "kind": "Chip", "key": "beside-in-grid", "text": "beside it" }
          ]
        },
        {
          "kind": "Chip",
          "key": "to-others",
          "text": "to a planned Group, one with a ground, one in a Group and one with a bar",
          "marks": [
            { "kind": "Arrow", "tone": "system-1", "to": "planned-column" },
            { "kind": "Arrow", "tone": "system-2", "to": "ground-column" },
            { "kind": "Arrow", "tone": "system-3", "to": "around-one" },
            { "kind": "Arrow", "tone": "system-4", "to": "only-one" },
            { "kind": "Arrow", "tone": "system-5", "to": "bar-column" }
          ]
        },
        {
          "kind": "Group",
          "key": "planned-column",
          "state": "planned",
          "children": [{ "kind": "Chip", "key": "in-planned", "text": "in a planned column" }]
        },
        {
          "kind": "Group",
          "key": "ground-column",
          "background": true,
          "children": [{ "kind": "Chip", "key": "in-ground", "text": "in a column with a ground" }]
        },
        {
          "kind": "Group",
          "key": "around-one",
          "children": [
            {
              "kind": "Group",
              "key": "only-one",
              "children": [{ "kind": "Chip", "key": "in-only", "text": "in the one Group of a Group" }]
            }
          ]
        },
        {
          "kind": "Group",
          "key": "bar-column",
          "children": [
            {
              "kind": "ShareBar",
              "key": "a-bar",
              "parts": [
                { "key": "bar-done", "text": "done", "value": 5, "tone": "good" },
                { "key": "bar-left", "text": "left", "value": 3 }
              ]
            }
          ]
        },
        {
          "kind": "Chip",
          "key": "to-words",
          "text": "to a Text and a Tag",
          "marks": [
            { "kind": "Arrow", "tone": "system-5", "to": "a-text" },
            { "kind": "Arrow", "tone": "system-1", "to": "a-tag" }
          ]
        },
        { "kind": "Text", "key": "a-text", "tone": "system-5", "text": "a Text of two lines,\none short" },
        { "kind": "Tag", "key": "a-tag", "text": "a Tag" },
        {
          "kind": "Orbit",
          "key": "orbit-1",
          "children": [
            {
              "kind": "Orbit",
              "key": "orbit-2",
              "children": [
                {
                  "kind": "Orbit",
                  "key": "orbit-3",
                  "children": [
                    {
                      "kind": "Orbit",
                      "key": "orbit-4",
                      "children": [
                        {
                          "kind": "Group",
                          "key": "listed",
                          "children": [
                            {
                              "kind": "Chip",
                              "key": "listed-1",
                              "text": "first",
                              "marks": [{ "kind": "Arrow", "tone": "system-2", "to": "listed" }]
                            },
                            { "kind": "Chip", "key": "listed-2", "text": "second" }
                          ]
                        },
                        {
                          "kind": "Group",
                          "key": "listed-planned",
                          "state": "planned",
                          "children": [
                            {
                              "kind": "Chip",
                              "key": "listed-planned-1",
                              "text": "on a planned one",
                              "marks": [{ "kind": "Arrow", "tone": "system-3", "to": "listed-planned" }]
                            }
                          ]
                        },
                        {
                          "kind": "Group",
                          "key": "listed-tinted",
                          "background": true,
                          "children": [
                            {
                              "kind": "Chip",
                              "key": "listed-tinted-1",
                              "text": "on a ground",
                              "marks": [{ "kind": "Arrow", "tone": "system-4", "to": "listed-tinted" }]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "inspector": [
    {
      "subject": "a subject",
      "children": [
        { "kind": "Text", "key": "stamp", "time": "2026-12-20T14:07:00Z" },
        {
          "kind": "Chip",
          "key": "far",
          "text": "far from the head",
          "marks": [{ "kind": "Arrow", "tone": "critical", "to": "two" }]
        }
      ]
    }
  ],
  "footer": [
    {
      "kind": "Group",
      "key": "past-its-edges",
      "place": { "kind": "canvas", "width": 300, "height": 100 },
      "children": [
        {
          "kind": "Chip",
          "key": "inside",
          "text": "on the canvas",
          "at": { "x": 20, "y": 20 },
          "marks": [
            { "kind": "Arrow", "tone": "system-1", "to": "past-side" },
            { "kind": "Tracer", "tone": "system-3", "to": "past-foot", "text": "a text beside its end" }
          ]
        },
        { "kind": "Chip", "key": "past-side", "text": "past its side", "at": { "x": 1400, "y": 40 } },
        { "kind": "Chip", "key": "past-foot", "text": "past its foot", "at": { "x": 200, "y": 240 } }
      ]
    }
  ]
}
```

### Cases

**Gating** (the package held to the contract, the page to its promises, and the command to a person's own files)

| Path | Cases |
|---|---|
| `test/gating/preview/palette.test.js` | `TONE_COLOURS` equals `tokens.json`'s tones, name, light and dark, in order, 43 of them; it is frozen, and each entry |
| `test/gating/preview/kinds.test.js` | `DRAWERS` holds its own drawer for exactly `ELEMENT_KINDS`; no valid document's page has the fallback line |
| `test/gating/preview/page.test.js` | one case for each of the eleven below, over every document of `drawnDocuments` |
| | (1) `PAGE_START` is its five lines, written out in the test; the page begins with it, ends with `</html>` and a line feed, holds no carriage return and reads whole |
| | (2) every id stands once; every `#` address and every `data-from` and `data-to` names an id of the page |
| | (3) of a valid document, every string is on the page: each string value but those under `schema`, `kind`, `tone`, `state`, `role`, `corners`, `heads`, `status`, `to` and `target`, as `textHtml(value)`, a time as `<time datetime="<stamp>"` |
| | (4) each newer document, as the next table has it |
| | (5) one script, whose text is `scriptText()`; the policy's hash is that text's SHA-256, taken by the test itself; no other `src`, `link`, `img`, `iframe`, `object` or `on…` attribute; every address that leaves the page is the document's own, on an `a` with `rel="noreferrer"` |
| | (6) the policy stands in the head once, before the first style and script, and the line that turns DNS prefetch off stands there once, so that no address of a link is asked for ahead |
| | (7) the checkbox stands before the sheet, both in the body itself, as the rules that show the facts ask |
| | (8) every `style` attribute holds only `--` names, `width`, `height`, `left` and `top` with numbers, `px` or `%`: `^(?:(?:--[a-z]+\|width\|height\|left\|top):-?[\d.]+(?:px\|%)?;?)+$` |
| | (9) every `data-outline` stands beside an id and is `round`, `pill`, `step`, or `line` and four whole numbers: `^(?:round\|pill\|step\|line(?: \d+){4})$`; each of the four is on a page |
| | (10) the stylesheet stands on the page once and whole, in the head: one `style`, its text a line feed and `STYLE`; and the script is the last element of the body, after everything it reads |
| | (11) the header's notice, which says that the page is no board, and the checkbox's label, both word for word as the test has them; and the line of the head that lays the page out at the width of the screen it is on, `width=device-width, initial-scale=1` |
| `test/gating/preview/page-script.test.js` | the module's text, its opening comments and typedefs taken off, is `export `, the function's own source text and a line feed; that text holds no `<!--`, `<script` or `</script`, in any case of letters; run from that text alone by `node:vm`, in a context that holds nothing but the language, the function gives the row of the table for `connector` that ends in a wide round box, its edges found by `edges`, and the first row of the table for `rings`, below; and the script of a written page, run by `standIn` with the overlay off the window's corner, draws an Arrow as `connector` gives it, from the box of its element to the leftmost point of the Line at its end |
| `test/gating/preview/style.test.js` | `STYLE` holds no `url(`, `@import`, `@font-face` or `<`; a rule `.t-<name>` for each of the 43 tones; `animation` only inside `@media (prefers-reduced-motion: no-preference)`; `color-scheme: light` for the whole page inside `@media print`; inside `@media (forced-colors: active)` the three rules that give lines, heads, their texts and chevrons the system's colours, and no other; and, in the next rows, the declarations the page's script relies on, for its places and measures, for the links, for what is shown and for the shapes the outlines name, where a rule named by its selector alone stands once, and in no at-rule. How a kind, a placement or a mark looks besides, its ground and the room round it among them, no case holds: that is for the [check in a browser](#what-cannot-be-automated) |
| | shown when it should be: the rules of `#wires[data-drawn]`, `[data-placed]` and `[data-joined]` only inside `@media screen`, where `#wires[data-drawn]` has `display: block`, and `#wires` itself `display: none`; the facts, and a Group's outline, by the ticked checkbox alone: `.fact` has `display: none`, `#facts:checked ~ #sheet .fact` `display: inline`, and `#facts:checked ~ #sheet .k-group` the outline; `:target`, where a link has gone, `outline: 3px solid var(--accent)` |
| | no connector cut off, and each a line of its tone: `#sheet` has `position: relative` and `padding-right: 64px`; `#wires` `position: absolute`, `top: 0`, `left: 0`, `z-index: 1`, which has it lie over the sheet, `min-width: var(--w)`, `min-height: var(--h)` and `overflow: visible`; `.wire` `color: var(--tone)`, `.line` `fill: none` and `stroke: currentcolor`, `.head` `fill: currentcolor`, and `.wire text` `fill: var(--ink)` |
| | what a canvas or the script gives a place, at that place: `.canvas` has `position: relative` and `.canvas > .at` `position: absolute`; an element has `margin: 0` at a place, in a wrap, a Row and a grid, and one with marks has it on a canvas; inside `@media screen` `[data-placed]` has `position: relative`, `[data-placed] > .centre` and `[data-placed] > .track` `position: absolute`, `left: var(--x)` and `top: var(--y)`, the circle `margin: 0` and `border: 1px solid var(--tone)` too, and `[data-placed] > .track > .at` `position: absolute`, `margin: 0`, `left: calc(var(--x) - 1px)` and `top: calc(var(--y) - 1px)`, since its place is given from the corner of the circle's box and reckoned from inside the border; and a mark is placed from the sides of the box, or of the listed circle, it is of: `.mark` has `position: absolute`, `.box` and `.track` `position: relative` |
| | an Orbit and its circles as large as the script has them, and what stands on them as large as it holds: `*` has `box-sizing: border-box`; inside `@media screen` `[data-placed]` has `width: var(--w)` and `height: var(--h)`, and `[data-placed] > .track` `width: var(--d)` and `height: var(--d)`; `.centre` and `.at` have `width: max-content`, and `.at` `min-width: min-content` |
| | no link kept from the pointer: `#wires`, `.mark`, and inside `@media screen` `[data-placed] > .track`, have `pointer-events: none`, the circle `z-index: calc(-1 * var(--i))` too, so that an outer one lies under those inside it, and `[data-placed]` `isolation: isolate`, so that none lies under the ground of the Orbit itself; `[data-placed] > .track > .at` has `pointer-events: auto`, which gives an Orbit's items their links back |
| | what does not fill its box drawn as the script takes it to be: `.c-round`, and inside `@media screen` `[data-placed] > .track`, have `border-radius: 50%`; `.k-pill, .k-dualstatepill` and `.k-badge` `border-radius: 1rem`, in a `body` of `font: 1rem/1.4 system-ui, sans-serif`, whose `em` `#probe` measures, `position: absolute` and `width: 1em`; `.step` `position: relative` and `isolation: isolate`, and `.step > svg` `position: absolute`, `inset: 0`, `width: 100%`, `height: 100%` and `z-index: -1`, which has it lie behind the step's words; `.k-line` `border: 0`, and `.k-line svg` `display: block` and `overflow: visible` |
| | an edge round the box of a Group on a canvas, no wider than what it holds, and of a track in a list: `.k-group:not(.planned, .tinted):has(> .canvas)` has `width: fit-content` and `border: 1px dotted var(--faint)`; `.track` `border: 1px dotted var(--faint)` and `border-left: 2px solid var(--tone)`, and `.track.planned` `border-style: dashed` and `border-color: var(--tone)` |
| | an edge round a Group, a Text or a Tag with none of its own that a connector joins, close round such a Group: inside `@media screen` `[data-joined]:where(:is(.k-group, .k-text, .k-tag):not(.planned, .tinted))` has `border: 1px dotted var(--faint)`, and `[data-joined]:where(.k-group:not(.planned, .tinted, :has(> .canvas)))` `width: fit-content` and `padding: .3rem` |
| | and one for every other kind, and for what is planned or has a ground: `.box` has `border: 1px solid transparent`, the one rule whose selector begins with `.k-panel` `border-color: var(--tone)`, `.leaf > .k-box` `border-color: var(--ink)`, `.planned` `border: 1px dashed var(--tone)` and `.tinted` `border-color: var(--tone)`; the rule of `.box` stands before those that weigh as much, that of `[data-joined]` among them; and the classes of the one rule, with those of a Box, of a Line, which is met at its points, and of a Group, a Text and a Tag, are those of `ELEMENT_KINDS` and of a kind the page does not know, each once; and no rule whose selector names a class of a kind, but `.k-line`, sets a border, or its width, style or colour, to 0, `none`, `hidden` or `transparent` |
| | a stated size over a kind's least width: `.sized` has `width: var(--w)`, `min-width: 0` and `max-width: none`; `.sized > .leaf, .sized > .el.box` `width: 100%`, after the rule of a Group on a canvas, which weighs as much; and `.sized > .leaf > .box` `width: 100%`, `min-width: 0` and `height: auto`; and a stated height the least a box takes, nothing added above and below: `.sized > .leaf > .box, .sized > .el.box` has `min-height: var(--h)` and `padding-block: 0`, and `.k-image` `padding: 0` |
| `test/gating/cli/run.test.js` | `run`: `--help` prints the usage, which names `preview`, with exit code 0; `preview` of a valid document writes its page, says so and ends with exit code 0; an unknown command, and `preview` with no `--out`, end with their message and exit code 2, nothing on standard output |
| `test/gating/cli/files.test.js` | `replaceFile` over a file that is not the command's own: refused, every byte as it was |
| `test/gating/src.test.js` (changed) | `preview` among the pure folders; the two allowances, each used; every import of `src/` and `bin/` relative or `node:`; the program sets its exit code and never ends the process |

The newer documents, under `contract/fixtures/board-elements/newer/`. "None of" and "no" are read within the page's
`<main>`, since the stylesheet holds words such as `strong-neutral`.

| Document | Its page |
|---|---|
| `unknown-kind.json` | the one line, with `<bdi>Gauge</bdi> · key <bdi>header-gauge</bdi>`; the Chip's Arrow links to it as `Gauge header-gauge`; none of `gauge-needle`, `gauge-details`, `Details` |
| `unknown-element-field.json` | the Card; no `strong` |
| `unknown-top-field.json` | "The document holds no element."; the whole page equals the one drawn with `theme` taken out |
| `unknown-mark.json` | equals the page drawn with the mark taken out |
| `unknown-action.json` | equals the page drawn with the action taken out |
| `unknown-placement.json` | equals the page drawn with `place` taken out of the Group and `at` and `size` out of its child |
| `unknown-tone.json` | the Chip `t-neutral`; `tone <bdi>sunset</bdi>, a name this page does not know, drawn as neutral` |
| `unknown-text-role.json` | the Text `r-body`; `role <bdi>display</bdi>, a name this page does not know, drawn as body` |
| `unknown-state.json` | the Chip not `planned`; `<bdi>archived</bdi>, a name this page does not know, drawn as live` |
| `unknown-named-value.json` | the Box `c-square`; `corners <bdi>bevelled</bdi>, a name this page does not know, drawn as square` |
| `unknown-board-kind.json` | `Kind of board: <bdi>system-board</bdi>` |

**Component** (each module by itself; one table per module, exact texts)

| Path | Cases |
|---|---|
| `test/component/preview/text.test.js` | `a<b>&"'`; U+0000; CR LF (the line feed kept by `textHtml`, `[U+000A]` in `plainText`); a line feed and a tab kept; a lone surrogate; an emoji kept whole; U+007F, U+0085, U+202A, U+202E, U+2066, U+2069, U+FDD0, U+10FFFF and U+FEFF, each marked; every code point of each range that is marked, and the one before and the one after it, which are not; no text; `shorten`: 60 characters kept, 61 cut to 59 and `…`, white-space runs, an emoji at the cut not halved |
| `test/component/preview/numbering.test.js` | ids in document order over elements, parts, slots and steps; names (a text; none, or white space alone: `<Kind> <key>`, `part p`, `slot s`, `step t`); an element of an unknown kind numbered and nothing inside it; keys named `__proto__` and `constructor`; entries; `linkTo`; `subjectHtml` with an entry and without |
| `test/component/preview/boxes.test.js` | `aboutElement`: the classes (`toned`, `planned`, `marked`), the facts' order, each of the seven marks, the table's kinds held equal to `MARK_KINDS`, and an unknown one, a mark's tone its own, its holder's, an unknown one; rings' `--n` from 0 to 5 and no further; each of the seven actions and an unknown one, the table's kinds held equal to `ACTION_KINDS`; an `openLink` address that holds `&` and `"`, one with an unshown character (U+202E) and one `URL.canParse` refuses (`http://[`), the last two as text; an Image's text before the words of its marks; `leaf`, with an outline and without, `holder`, `childrenOf` (nothing for no children) |
| `test/component/preview/bars.test.js` | `sharesOf` [1, 3] gives [25, 75]; [0, 0] gives [0, 0]; [1.7e308, 1.7e308] gives [50, 50]; [0, 5] gives [0, 100]. `durationText` of 0 is `0 s`, of 59 `59 s`, of 60 `1 min`, of 3600 `1 h`, of 5400 `1 h 30 min`, of 3661 `1 h 1 min 1 s`, of 90000 `25 h`. Each bar's markup, each step's outline in it; a part's tone, and a slot's, its own, the bar's; a SlotBar of 1,000 and no slot: 100 drawn and the words; a step of an unknown status |
| `test/component/preview/line.test.js` | `linePath` of (0,0) (40,0) (40,40): straight `M0 0L40 0L40 40`; curved `M0 0C6.67 0 33.33 -6.67 40 0C46.67 6.67 40 33.33 40 40`. `headPath((40,0), (0,0))` is `M40 0L32 4L32 -4Z`; one point twice gives `undefined`. `line`: no points; each of `heads`; a point at 100,000 drawn and one at 100,001 not, with its words; its outline: of (50,0) (0,40) (100,60) (0,9) (100,7) `line 0 40 100 60`, of (7,1) (7,9) `line 7 1 7 1`, of the short Line `line 0 4 40 4` |
| `test/component/preview/places.test.js` | the four placements, the table's kinds held equal to `PLACEMENT_KINDS`, and an unknown one; a grid of 101; a canvas at and past 100,000 by its size, by a place and by a size; `scroll`; `background`; an Orbit of a Group and of another child; one in a tone of its own under a Ring; 101 items; 101 tracks; one inside three others; an empty one |
| `test/component/preview/kinds.test.js` | one element of each kind, the table's kinds held equal to `ELEMENT_KINDS`, and its exact HTML, its outline in it; a Box of each of the three `corners`; a Row in a tone of its own under a Ring; a DualStatePill in a tone, with a side that names none; kinds named `Gauge`, `constructor` and `__proto__`: the one line |
| `test/component/preview/draw.test.js` | the sections in their order, an empty list's absent; the inspector's entries; the empty document; a chain of Groups with a Label at level 64 (in place) and at 65 (drawn apart, its two links meeting); an Orbit at level 64 that holds another: the inner one, drawn apart, stands in no other (`data-orbit="0"`); one cut a second time |
| `test/component/preview/connectors.test.js` | an Arrow, a Tracer (its text shortened, in isolates); lanes: two one way and one back are 0, 1, 2, and a sixth stays 4; rows; an unknown mark, and the marks of an element of an unknown kind, give none; no connector: the empty overlay |
| `test/component/preview/page-script.test.js` | `edges`, `connector` and `rings` over the three tables below; for each outline, none among them, every connector starts and ends on what is drawn, in every lane from 0 to `LANES`, between two boxes 40 px wide, an ellipse and a step 200 px wide too, 4 to 60 px high (0 too with no outline), with a room between them of -40 to 100 px and their middles up to 100 px apart in height, either way round: each end within 0.02 px of the drawn edge, by the equation of the form itself and not by `edges`, a step's edge by the chevron of a written page; no further off the middle than a whole head beside the box asks; the head clear of the drawing beside its tip and at its base; and the two control points of an arc 12 px apart in height at least, the higher box having the upper one; from side to side, to a box, an ellipse 200 px wide and a pill, each 8, 12, 20, 24.5 and 60 px high, each lane ends at a height of its own where the box is higher than a head; and for 1 to 12 items of mixed sizes, on one track and on three, no two items and no item and the centre overlap |
| `test/component/preview/script.test.js` | `scriptText` begins `"use strict";` and ends in a line feed. The script run by `standIn` on the pages of the contract's `bars-and-marks.json` and of `browser-check.json`: each time rewritten in the viewer's own zone, which the test sets half an hour off UTC's hours, its `title` kept; every connector's line and head as `connector` gives them for the edges of what is drawn at its two ends, and every Tracer's text by the rule above; every Orbit's measures as `rings` gives them, where `boxOf` gives an item that holds an Orbit the size last written to that Orbit's stage (`--w`, `--h`), as a layout would, and each track with the outline `round`; an Arrow that ends on a Pill's corner, 2.5 px in from the side of its box once the text is 30 px large and not while it is 16; an Arrow that ends on the circle of a track from the first pass on; the span of a Ring on a circle no item of it; an Arrow at a Group on a canvas, and one at a circle that is listed, each at the side of the box, neither naming an outline; so too one at a Group in a column, a wrap, a grid, a placement the page does not know and on a canvas too large to draw, one at a Text and one at a Tag, each marked as joined and of the classes that the rules for its edge go by; the two ends of every connector marked so, and nothing else, before anything is measured; the overlay marked as drawn before it is asked for its box, which it has from then on alone, and marked where it never has one, as on paper; the overlay smaller again once an end that was far off is back; the connectors measured once the Orbits have placed their ends, so that a second pass moves nothing; every measure of the connectors taken before any of them is written, in the first pass and in a later one, and so with those of two Orbits that stand side by side; a time's text the first thing written; two changes ask for one frame; a pass with nothing moved writes nothing; a moved end writes again; an end with no box hides its connector and shows it once it has one; with the overlay not laid out (printing) nothing is placed; the listeners are `resize`, `pageshow`, `afterprint` and the checkbox's change; the sheet, the probe, every end, centre and item is watched. And run on written pages of Tracers from a Chip to another, and to a Line: the table for a Tracer's text, below, and what follows it |
| `test/component/cli/errors.test.js` | `codeOf` over an error with a code, one without, one whose code is a number, and no error |
| `test/component/cli/arguments.test.js` | the command lines of [The command](#the-command) that never reach a file, and an error `parseArgs` does not own (`args` that is no list of strings): thrown on |
| `test/component/cli/command.test.js` | the three builders; a control character in a text |
| `test/component/cli/files.test.js` | `replaceFile` on a file kept in memory, by stand-ins for `openSync`, `closeSync`, `fstatSync`, `readSync`, `writeSync` and `ftruncateSync`: a text written whole where each write takes a few bytes; a file of its own known, and another refused, where each read gives a few; a write that fails part-way, said in the system's words, the file closed, and what it leaves: in a new file what was written, over a longer page that and the rest of the page. A defect of the program, thrown on by `readJsonFile` out of its read, a stand-in for `readFileSync`, and by `replaceFile` out of an opening and out of a write |
| `test/component/cli/run.test.js` | `COMMANDS`' names, each once; no command, an unknown one, `--help` and `-h`; the rest of the line handed to the command |

The table for `edges`: a box as x, y, w, h; `left` and `right` each as its x, its y, its spread, and how far in from the
side it is at the middle and at the spread:

| Outline | Box | `em` | left | right |
|---|---|---|---|---|
| none | (10,20,100,20) | 16 | 10, 30, 6, 0, 0 | 110, 30, 6, 0, 0 |
| none | (10,20,100,8) | 16 | 10, 24, 0, 0, 0 | 110, 24, 0, 0, 0 |
| one it does not know | (10,20,100,20) | 16 | 10, 30, 6, 0, 0 | 110, 30, 6, 0, 0 |
| `round` | (10,20,20,20) | 16 | 10, 30, 6, 0, 2 | 30, 30, 6, 0, 2 |
| `round` | (10,20,200,20) | 16 | 10, 30, 1.96, 0, 1.94 | 210, 30, 1.96, 0, 1.94 |
| `round` | (10,20,0,0) | 16 | 10, 20, 0, 0, 0 | 10, 20, 0, 0, 0 |
| `pill` | (10,20,100,20) | 16 | 10, 30, 6, 0, 2 | 110, 30, 6, 0, 2 |
| `pill` | (10,20,100,60) | 16 | 10, 50, 26, 0, 5.42 | 110, 50, 26, 0, 5.42 |
| `pill` | (10,20,100,60) | 32 | 10, 50, 26, 0, 15.03 | 110, 50, 26, 0, 15.03 |
| `pill` | (10,20,12,60) | 16 | 10, 50, 26, 0, 0.34 | 22, 50, 26, 0, 0.34 |
| `step` | (10,20,100,20) | 16 | 10, 30, 6, 10, 4 | 110, 30, 6, 0, 6 |
| `step` | (10,20,0,0) | 16 | 10, 20, 0, 0, 0 | 10, 20, 0, 0, 0 |
| `line 0 40 100 60` | (10,20,100,60) | 16 | 10, 60, 0, 0, 0 | 110, 80, 0, 0, 0 |

The table for `connector`, `from` and `to` each as x, y, w, h and the outline of what is drawn there, an `em` being 16:

| from | to | lane | headed | line | head | towards | What it is |
|---|---|---|---|---|---|---|---|
| (0,0,100,20) | (200,100,50,20) | 0 | yes | `M100 10C150 10 150 110 192 110` | `M200 110L192 114L192 106Z` | 1 | to the right |
| (200,100,50,20) | (0,0,100,20) | 0 | yes | `M200 110C150 110 150 10 108 10` | `M100 10L108 14L108 6Z` | -1 | to the left |
| (0,0,100,20) | (200,100,50,20) | 1 | yes | `M100 13C150 13 150 113 192 113` | `M200 113L192 117L192 109Z` | 1 | the pair's second from side to side, under the middle of both boxes |
| (0,0,100,20) | (200,100,50,20) | 4 | yes | `M100 4C150 4 150 104 192 104` | `M200 104L192 108L192 100Z` | 1 | a pair's last lane from side to side, over the middle of both boxes |
| (0,0,100,60) | (200,100,50,4) | 2 | yes | `M100 42C150 42 150 102 192 102` | `M200 102L192 106L192 98Z` | 1 | from a high box, in steps of 6 px, to one lower than a head, at its middle |
| (0,0,100,20) | (124,0,50,20) | 0 | yes | `M100 10C116 10 108 10 116 10` | `M124 10L116 14L116 6Z` | 1 | 24 px apart: still from side to side |
| (0,0,100,20) | (123,0,50,20) | 0 | yes | `M100 4C191.26 4 191.26 16 181 16` | `M173 16L181 20L181 12Z` | -1 | 23 px apart: an arc |
| (0,0,40,20) | (50,6,40,20) | 0 | yes | `M40 7C108.26 7 108.26 19 98 19` | `M90 19L98 23L98 15Z` | -1 | to a near box a little lower |
| (0,11,40,20) | (50,0,40,20) | 0 | yes | `M40 21.5C108.26 21.5 108.26 9.5 98 9.5` | `M90 9.5L98 13.5L98 5.5Z` | -1 | to a near box a little higher, which takes the upper end |
| (0,0,40,10) | (50,0,40,10) | 0 | yes | `M40 4C108.26 -1 108.26 11 98 6` | `M90 6L98 10L98 2Z` | -1 | between near boxes 10 px high: 1 px off the middle of each, the control points 6 |
| (0,0,40,4) | (50,0,40,4) | 0 | yes | `M40 2C108.26 -4 108.26 8 98 2` | `M90 2L98 6L98 -2Z` | -1 | between near boxes lower than a head: at the middle of each |
| (0,0,40,60) | (50,22,40,10) | 0 | yes | `M40 34.5C108.26 34.5 108.26 22.5 98 26` | `M90 26L98 30L98 22Z` | -1 | from a high box to a near low one |
| (0,0,100,20) | (0,200,60,20) | 0 | yes | `M100 10C136 10 136 210 68 210` | `M60 210L68 214L68 206Z` | -1 | one above the other |
| (0,0,100,20) | (0,200,60,20) | 1 | yes | `M100 10C142 10 142 210 68 210` | `M60 210L68 214L68 206Z` | -1 | the pair's second |
| (0,0,100,20) | (0,0,100,20) | 0 | yes | `M100 4C118.26 4 118.26 16 108 16` | `M100 16L108 20L108 12Z` | -1 | to itself |
| (20,40,50,20) | (0,0,200,100) | 0 | yes | `M70 44C218.26 44 218.26 56 208 56` | `M200 56L208 60L208 52Z` | -1 | to what holds it |
| (50,50,0,0) | (50,50,0,0) | 0 | no | `M50 50C68.26 44 68.26 56 50 50` | (empty) | -1 | ends of no size |
| (0,0,100,20) | (200,100,50,20) | 0 | no | `M100 10C150 10 150 110 200 110` | (empty) | 1 | a Tracer |
| (0,0,100,20) | (200,100,200,20) round | 1 | yes | `M100 13C150 13 150 110.98 192 110.98H192.48` | `M200.48 110.98L192.48 114.98L192.48 106.98Z` | 1 | the pair's second into a wide round box, a level line leading in to its edge |
| (0,0,20,20) round | (28,0,20,20) round | 0 | yes | `M18 4H20C66.26 4 66.26 16 56 16H54` | `M46 16L54 20L54 12Z` | -1 | between two near round boxes, from the edge of one to the edge of the other |
| (0,0,60,24) pill | (200,100,50,20) | 2 | yes | `M56.94 20H60C130 20 130 116 192 116` | `M200 116L192 120L192 112Z` | 1 | the pair's third out of a pill |
| (0,0,100,20) | (200,100,100,20) step | 0 | no | `M100 10C150 10 150 110 200 110H210` | (empty) | 1 | a Tracer into the notch of a step |
| (400,0,50,20) | (200,100,100,20) step | 1 | no | `M400 13C350 13 350 113 300 113H297` | (empty) | -1 | the pair's second Tracer, to the point of a step, under its tip |
| (0,0,100,60) line 0 40 100 60 | (200,100,50,20) line 5 20 50 0 | 4 | yes | `M100 60C152.5 60 152.5 120 197 120` | `M205 120L197 124L197 116Z` | 1 | from the rightmost point of a Line to the leftmost of another, whatever the lane |

The table for a Tracer's text, on a sheet of 400 by 300 with its corner at 0,0; the text is ten characters and its two
isolates, 84 px long:

| from | to | the text's x and y | `--w` | `--h` | What it is |
|---|---|---|---|---|---|
| (10,10,40,20) | (200,100,50,20) | 112,106 | 314 | 124 | rightwards |
| (0,10,4,20) | (60,100,50,20) | 2,106 | 174 | 124 | rightwards by the left edge |
| (280,10,40,20) | (100,100,50,20) | 154,106 | 384 | 124 | leftwards |
| (286,0,50,20) | (286,100,50,20) | 314,106 | 400 | 124 | by the right edge: pulled back, and the sheet no wider |
| (287,0,50,20) | (287,100,50,20) | 314,106 | 401 | 124 | with its 64 px a pixel past the right edge: still pulled back |
| (287.5,0,50,20) | (287.5,100,50,20) | 341.5,106 | 428 | 124 | half a pixel further: no longer |
| (340,0,50,20) | (340,100,50,20) | 394,106 | 480 | 124 | the box inside the sheet and its 64 px not |
| (450,0,50,20) | (450,100,50,20) | 504,106 | 590 | 124 | past the right edge |
| (10,10,40,20) | (200,500,50,20) | 112,506 | 314 | 524 | past the foot |
| (10.25,10.5,40.5,19.9) | (200.1,100.3,50.2,19.9) | 112.1,106.25 | 315 | 125 | between boxes of broken measures: the overlay's are the next whole ones |

Five Tracers between the boxes of its first row have their texts at y 106, 92, 78, 126 and 140, and `--h` is 144. One
from (10,10,40,20) to a Line of the points (50,0) and (10,50) in the box (200,100,50,50), which it meets at the second,
has its text at 122,146, with `--w` 314 and `--h` 158. The row by the right edge gives the same where the overlay is
1,500 px wide by then, as another end far off makes it: a text is kept inside the sheet, and not inside the overlay.

The table for `rings`, a size as w by h; each track is given as x, y, across, then its items' corners:

| Centre | Tracks of items | width by height | centre | each track |
|---|---|---|---|---|
| 60x20 | [40x20] | 132 by 142 | 36,66 | (0,10,132: 46,-10) |
| 60x20 | [40x20, 40x20] | 132 by 152 | 36,66 | (0,10,132: 46,-10 46,122) |
| 60x20 | [40x20], [80x30, 20x20, 20x20] | 287 by 302 | 113,148 | (77,92,132: 46,-10) (0,15,286: 103,-15 257,205 9,205) |
| 60x20 | [], [40x20] | 156 by 166 | 48,78 | (34,44,88: none) (0,10,156: 58,-10) |
| 0x0 | [40x20] | 69 by 79 | 34,44 | (0,10,68: 14,-10) |

**Deterministic**

| Path | Cases |
|---|---|
| `test/deterministic/preview/page.test.js` | each document drawn twice, another between, gives one text; a document frozen at every depth is drawn the same; none is changed |
| `test/deterministic/preview/page-script.test.js` | `edges` with `connector`, and `rings`: the same boxes and sizes give the same places, others placed between, from a second run of `pageScript` too, and frozen ones; none is changed |
| `test/deterministic/cli/arguments.test.js` | `readArguments`: one line gives one reading, others read between, and a frozen one; neither the line nor the form is changed |
| `test/deterministic/cli/command.test.js` | the three builders: the same texts give the same end, others ended between, and frozen ones; none is changed |

**Integration** (files on the machine, in a new temporary folder, taken away after)

| Path | Cases |
|---|---|
| `test/integration/cli/files.test.js` | `readJsonFile`: a value, with and without a byte order mark; not UTF-8; not JSON; a missing file; a folder. `replaceFile`: a new file; its own, longer one, whole after; a file of another start, an empty one and one shorter than the start: refused, byte for byte as they were; a page of its own that may not be written: refused in the system's words and as it was (an administrator of Linux may write it all the same: it is then replaced); on Windows `<a file that is there>:page.html`: refused with its words, no stream made and the file byte for byte as it was, and elsewhere written as any other name; on Windows alone a path in the long form, `\\?\C:\…`: written; the null device (`os.devNull`): refused with the words for another's file; a folder: refused, and still there; a missing folder |
| `test/integration/cli/preview.test.js` | a valid and a newer document written, the file's text `previewPage`'s; every invalid document of the contract: exit code 1, a line per problem of `validate`, no file made; the document itself as `--out`: refused and as it was; so too a person's own HTML that begins with a page's first four lines; its own page replaced; `--help` |

**e2e** (the program as a person runs it: a child process of `process.execPath`, from another working folder)

| Path | Cases |
|---|---|
| `test/e2e/bin/dashboards.test.js` | a page written, `wrote …` on standard output, nothing on standard error, exit 0; a document with problems: exit 1; 10,000 problems, some 700 kB, through a pipe: a line for each; an unknown option and no command: exit 2, nothing on standard output; `--help`: exit 0 |

**Nonfunctional**

| Path | Cases |
|---|---|
| `test/nonfunctional/preview/page.test.js` | Size and depth: 100,000 Groups and 100,000 Orbits one in another, each page's tags at most 512 deep; 100,000 Cards with 5,000 Arrows; 200,000 of each: parts, points, slots, steps, tracks, children of a canvas, marks, selection keys; each written without a throw, seconds together |
| the same | Safety: a document of every kind, mark and action with each string replaced by one of a tag, a quote and an attribute, a closing `</script>`, a closing `</style>`, an entity, a control character, a right-to-left override and the end of an isolate, a tone the page does not know among them on a Chip, on a Ring and an Arrow, on each bar and pill that hands its own on, and on a part, a slot and a side: the page's tags and attribute names are those of the plain document's page, and it holds none of the three characters but the ends of its own isolates |
| the same | Accessibility: `html` has `lang`; the title and the one `h1` say the document's title; the checkbox has its label; an `h2` follows the `h1` and an `h3` follows an `h2`; every `svg` is hidden from a reader's software, and every connector is in words at its element; the contrast of the ink over each thing it stands on ([Tones](#how-each-kind-is-drawn)) is at least 4.5:1, for every tone in both themes. The colours are `TONE_COLOURS`'; the shares are read out of `STYLE` (the percentage of each tint and the highest opacity of the fill), so that a changed rule is measured |
| `test/nonfunctional/preview/page-script.test.js` | The work of a pass, counted and never timed, by `standIn`: on a page of 100 Chips with twenty Arrows each no element is measured more often than on the page of the same Chips with one each, in the pass as the page opens and in one after a change of size |

### Runs

Only what exercises the change runs, from `dashboards-js/`, after `npm ci`
([R-1025](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md)):

1. `node --test "test/gating/preview/*.test.js" "test/gating/cli/*.test.js" test/gating/src.test.js
   test/gating/package.test.js`, in one line (`package.test.js` reads `test/`'s folders, which this unit adds to).
2. `node --test "test/component/preview/*.test.js" "test/component/cli/*.test.js" "test/deterministic/preview/*.test.js"
   "test/deterministic/cli/*.test.js" "test/integration/cli/*.test.js" "test/e2e/**/*.test.js"
   "test/nonfunctional/preview/*.test.js"`, in one line.
3. `npm run typecheck`.

The tests of `src/elements/`, `src/kinds/`, `src/index.js`, the contract, the lock file and `tsconfig.json` are not run:
none of those changes, which `git diff --stat` shows. No baseline is taken. The two runs of continuous integration run
`npm test` whole, as the workflow fixes.

### Each case seen failing once

Each change is planted, seen to fail, and undone; none is committed. A path is under `test/`.

| Planted change | Fails |
|---|---|
| a colour of `TONE_COLOURS` changed | `gating/preview/palette.test.js` |
| a drawer taken out of `DRAWERS` | `gating/preview/kinds.test.js` |
| `textHtml` not escaping one of its five characters | `component/preview/text.test.js` |
| a range of the characters that cannot be seen one shorter, or one longer, at either end | `component/preview/text.test.js` |
| `numberDocument` passing over the parts, slots and steps | `component/preview/numbering.test.js` and `gating/preview/page.test.js`, case 2 |
| an address written into its `href` without `attributeText` | `component/preview/boxes.test.js` |
| `drawElement` asking `kind in DRAWERS` in place of `Object.hasOwn` | `component/preview/kinds.test.js` |
| the unknown tone of a mark drawn `neutral` | `component/preview/boxes.test.js` |
| `LEVELS` raised to 200 | `component/preview/draw.test.js`, `nonfunctional/preview/page.test.js` |
| an Orbit drawn apart taken to stand in the one it was cut out of | `component/preview/draw.test.js` |
| `Math.max(...values)` in `sharesOf` | `nonfunctional/preview/page.test.js` |
| a constant of `pageScript` moved out of it | `gating/preview/page-script.test.js` |
| the word `</script>` in a comment inside `pageScript` | `gating/preview/page-script.test.js` |
| the pass writing every value each time | `component/preview/script.test.js` |
| the Orbits placed outermost first | `component/preview/script.test.js` |
| a carriage return kept in `scriptText`: `page-script.js` saved with CR LF line ends and the removal taken out | `gating/preview/page.test.js`, case 1 |
| a line of `PAGE_START` changed | `gating/preview/page.test.js`, case 1 |
| the hash of another text in the policy | `gating/preview/page.test.js`, case 5 |
| the policy after the first style, or the line on DNS prefetch taken out | `gating/preview/page.test.js`, case 6 |
| the checkbox after the sheet, or in an element of its own | `gating/preview/page.test.js`, case 7 |
| the stylesheet cut short, twice on the page or in its body; the script before the sheet | `gating/preview/page.test.js`, case 10 |
| the notice without its last sentence, the checkbox's label cut short, or the line for the width of the screen taken out | `gating/preview/page.test.js`, case 11 |
| `replaceFile` without the comparison of the start | `gating/cli/files.test.js`, `component/cli/files.test.js`, `integration/cli/files.test.js` |
| the first four lines of a page alone compared | `integration/cli/preview.test.js` |
| `replaceFile` without the check for a plain file | `integration/cli/files.test.js`, by the null device, on Windows |
| `replaceFile` without the cut | `integration/cli/files.test.js` |
| `replaceFile` without the refusal of a stream | `integration/cli/files.test.js`, on Windows |
| a path in Windows' long form taken for a stream | `integration/cli/files.test.js`, on Windows |
| one write, or one read of the start, taken for the whole | `component/cli/files.test.js` |
| the file not closed after a write that fails | `component/cli/files.test.js` |
| the old page cut off before the new one is written | `component/cli/files.test.js` |
| the system's refusal of a page thrown on | `component/cli/files.test.js`, `integration/cli/files.test.js` |
| a defect of the program given in words, as the system's refusals are | `component/cli/files.test.js` |
| `readArguments` turning round the line it is given | `deterministic/cli/arguments.test.js` |
| `done` keeping the texts of the end before | `deterministic/cli/command.test.js` |
| exit code 1 for a refused command line | `gating/cli/run.test.js`, `component/cli/command.test.js` |
| `preview` saying that it wrote, and writing nothing | `gating/cli/run.test.js`, `integration/cli/preview.test.js`, `e2e/bin/dashboards.test.js` |
| the program ending the process by `process.exit`, or setting no exit code | `gating/src.test.js` |
| an import of a package in `src/cli/` | `gating/src.test.js` |
| `Date` named in another file of `src/preview/` | `gating/src.test.js` |
| the 15 % tint raised to 35 % in `STYLE`, under a FillPulse | `nonfunctional/preview/page.test.js` |
| the rule of `[data-placed]`, or those of `[data-joined]`, outside `@media screen` | `gating/preview/style.test.js` |
| the rule for paper taken out of `STYLE` | `gating/preview/style.test.js` |
| the facts shown whatever the checkbox; they, or a Group's outline, never shown | `gating/preview/style.test.js` |
| the overlay shown before the script has drawn it, or hidden once it has | `gating/preview/style.test.js` |
| a connector's line not painted, or its head or its text in black | `gating/preview/style.test.js` |
| a rule for forced colours taken out | `gating/preview/style.test.js` |
| `HEAD` or `GAP` of `pageScript` changed | `gating/preview/page-script.test.js`, `component/preview/page-script.test.js` |
| every lane from side to side 6 px under the one before it | `component/preview/page-script.test.js` |
| an arc's start, or its end, as far off the middle of a low box as of a high one | `component/preview/page-script.test.js` |
| the upper end of an arc always on the box it starts at | `component/preview/page-script.test.js` |
| the control points of an arc held as near the middles of low boxes as its ends | `component/preview/page-script.test.js` |
| an ellipse, a pill, a step or a Line met at the side of its box; the two points of a Line changed round | `component/preview/page-script.test.js` |
| a step's notch half as deep as the page draws it | `component/preview/page-script.test.js` |
| a pill's corners larger than its box lets them be, or of one size whatever the text | `component/preview/page-script.test.js` |
| an end wherever a head is beside the box, however flat the edge there, or `FLAT` changed | `component/preview/page-script.test.js` |
| a line, or a head, left at the side of the box where the edge is further in | `component/preview/page-script.test.js` |
| the script passing over `data-outline`, or over the size of the text | `component/preview/script.test.js` |
| a track not given its outline | `component/preview/script.test.js` |
| a track given the outline of a circle while it is in a list; a canvas that is no child of its Group's box | `component/preview/places.test.js`, `component/preview/script.test.js` |
| a mark of a circle taken for an item on it | `component/preview/script.test.js` |
| a round Box, a Pill, a Badge, a DualStatePill, a step or a Line that names no outline, or a `rounded` Box that names `round` | `component/preview/kinds.test.js` |
| an outline the script does not know | `gating/preview/page.test.js`, case 9 |
| a Line met at its first and last points, or at the last of equal ones | `component/preview/line.test.js` |
| in `STYLE`, the corners of a round Box, a Pill, a Badge or a circle changed, a chevron smaller than its step or as large as its StepBar, the probe part of a line of text, where it has no width, or a border round a Line | `gating/preview/style.test.js` |
| a circle under the ground of its Orbit, or a chevron under that of its StepBar | `gating/preview/style.test.js` |
| a canvas or an Orbit that does not place what stands on it, an item placed from outside its circle's border, or a margin left at a place on a canvas or a circle | `gating/preview/style.test.js` |
| an Orbit or a circle of another size than the script gives it, a centre or an item that takes its width from what it stands on, or a border and a padding added to a size | `gating/preview/style.test.js` |
| a Group on a canvas as wide as the page, or with no edge round its box, or a planned one drawn like it; a track in a list, planned or not, with an edge at its left alone | `gating/preview/style.test.js` |
| a Group, a Text or a Tag that a connector joins with no edge, by its rule or by the order of the two; such a Group as wide as the page, or with no room round what it holds; one that is planned, has a ground or holds a canvas drawn like it | `gating/preview/style.test.js` |
| a kind, or what is planned or has a ground, with no edge: a class taken out of the rule that colours the kinds' edges, a colour or a border taken out, or the rule of every box after that of one of them | `gating/preview/style.test.js` |
| the edge of a kind taken away by another rule that names its class: a border of 0, of `none` or of `transparent`, in a rule that is there or in a new one | `gating/preview/style.test.js` |
| one end of a connector not marked as joined, or neither; an element that no connector joins marked too | `component/preview/script.test.js` |
| the ends of the connectors marked once something has been measured | `component/preview/script.test.js` |
| `LANES` raised to 5 | `component/preview/connectors.test.js`, `component/preview/page-script.test.js` |
| `connector` drawing each arc further out than the last it was asked for | `component/preview/page-script.test.js`, `deterministic/preview/page-script.test.js` |
| `--w` or `--h` of the overlay not written, or `ROOM` of `pageScript` changed | `component/preview/script.test.js` |
| no room in the overlay for the head beside a box lower than a head | `component/preview/script.test.js` |
| the overlay's measures rounded to the nearest pixel, or never smaller again | `component/preview/script.test.js` |
| the overlay marked as drawn once it has been asked for its box, or at the end of a pass | `component/preview/script.test.js` |
| the connectors measured before the Orbits are placed | `component/preview/script.test.js` |
| the Orbits of one depth placed one after another, or the times written after the first pass | `component/preview/script.test.js` |
| a Tracer's text measured once a connector is written | `component/preview/script.test.js` |
| an Arrow drawn from the box of its end to the box of its element | `gating/preview/page-script.test.js`, `component/preview/script.test.js` |
| every connector measuring its two ends anew | `nonfunctional/preview/page-script.test.js` |
| the text of an end past the sheet pulled back inside it | `component/preview/script.test.js` |
| no text pulled back inside the sheet, or one kept inside the overlay in its place | `component/preview/script.test.js` |
| an end taken to be inside the sheet without the 64 px beside it, or with no pixel aside for rounding, or with two | `component/preview/script.test.js` |
| a text beside the middle of its end's box, and not of the edge its line meets | `component/preview/script.test.js` |
| every row of texts over the one before it | `component/preview/script.test.js` |
| each time written in UTC | `component/preview/script.test.js` |
| `overflow: hidden` on the overlay, its least measures taken out, or the sheet's room at its right written in `rem` | `gating/preview/style.test.js` |
| the overlay away from the sheet's corner | `gating/preview/style.test.js` |
| the overlay, a mark or a circle taking the pointer, or an Orbit's items taking none | `gating/preview/style.test.js` |
| the outline of a link's target taken out | `gating/preview/style.test.js` |
| `min-width: 0` taken out of a rule of a stated size | `gating/preview/style.test.js` |
| a Group on a canvas that keeps the canvas's width whatever size is stated, by its rule or by the order of the two; a Box that keeps its kind's height | `gating/preview/style.test.js` |
| the least height of a stated size taken out, or a stated size, or an Image, given padding above and below | `gating/preview/style.test.js` |
| an Image's text in its box | `component/preview/kinds.test.js` |
| an Image's text after the words of its marks | `component/preview/boxes.test.js` |
| the characters of the isolates taken for ones that can be seen | `component/preview/text.test.js`, `nonfunctional/preview/page.test.js` |
| a slot, or a side of a DualStatePill, that names no tone drawn `neutral` | `component/preview/bars.test.js`, `component/preview/kinds.test.js` |
| a tone the page does not know, of a bar, a part, a slot, a StatBar, a DualStatePill or a side of one, written into a class as it is | `nonfunctional/preview/page.test.js` |
| a tone the page does not know, of a Ring or of an Arrow, written into a class as it is | `nonfunctional/preview/page.test.js` |

### What cannot be automated

- **A browser.** Only a browser shows that it lays the page out as meant, that the policy lets the page's script and
  styles run, that the connectors and Orbits are where they belong after each change, and the animation, print and the
  themes. The stand-in proves the script's arithmetic and its order of work, not a browser's layout; it takes what a
  browser might refuse.
- **The check by hand** is the eight steps of `CONTRIBUTING.md`'s new section, given word for word in
  [The README, the CHANGELOG and CONTRIBUTING.md](#the-readme-the-changelog-and-contributingmd), in each browser at
  hand, its name and version noted with the outcome. `browser-check.json` shows what a layout alone decides: a line
  that runs whole to an element past its canvas's edge, five heads on one low box, ends on what does not fill its box
  (a wide ellipse, two circles close together, a Pill, a bent Line, a step), on the edge of a Group on a canvas and of a
  circle that is listed, and on the one given to a Group, a Text and a Tag that have none; and an Image and a Box of one
  stated size.
- **Left to the runs and the reader:** Node 22.12.0 and Linux (continuous integration); the wording and the JSDoc (a
  person's reading).

## Risks & edge cases

- **A connector can run over a box and its words:** over one that stands between its ends, and over one of its own two
  ends, be it its own element. Where the two have less than 24 px between them from side to side, the line is an arc
  out from the right edges of both, and it can run over the one that reaches further to the right: where that one
  stands beside the other, over or under it with little room between, or round it. So an Arrow from the second to the
  first of two Chips in a `wrap`, which stand 6.4 px apart, crosses the second one's words; one from a Chip to a Card
  as wide as the page right under it crosses the Card's top right corner; and one from an element to what holds it
  crosses that from the element to its right side. The more room there is between two that stand one over the other,
  the less of it is crossed. A Tracer's text can lie over another text at a crowded end. Each connector stands in words
  as well.
- **A pair's connectors stand close together, or on one another, where an edge leaves them no room:** 1 px apart on a
  round Box of 200 by 20 px, and on one spot at a Line's point and on a box no higher than a head. Each is on what it
  joins. From side to side between two such ends they are one line; each stands in words.
- **On a canvas** an element's words, under its box, may cover a close neighbour, and so may a box that its words make
  higher than stated; its corner is where the document says. A child placed past the canvas's own width or height lies
  over whatever stands there; on paper, what stands past the paper's edge is cut off.
- **What a Group holds is narrower where a connector joins the Group:** a Card, a bar or a grid in a Group with no edge
  of its own is then only as wide as its words ask, and beside the same thing elsewhere on the page it looks small. All
  its words are there. On paper, and with the script off, it has the page's width.
- **An Orbit grows wide** when the facts are shown, since its items carry them; the page scrolls.
- **A grid of many columns** makes a page wider than the window; it scrolls.
- **Firefox and Safari** were not run on the machine this was designed on (A1).
- **The stand-in of the tests** accepts what a browser might refuse; hence the browser checks.
- **Contrast:** under a FillPulse inside another element's FillPulse the words' contrast can fall under 4.5:1; one
  alone, over the element's own tint, keeps it.
- **In forced colours** the value of a StatBar is not told from the rest of its total in the strip; its words, such as
  "27 of 29", say it.
- **At a large text size** (the browser's text size, not its zoom) the texts of several Tracers at one end, whose rows
  stand 14 px apart whatever the size, touch at one and a half times the usual size and lie over one another at twice;
  each stands in words at its element as well.
- **A write that fails part-way** (a full disk) leaves what was written so far, followed by the rest of the page that
  was there where that one was longer. The command still replaces such a file. Only a new one whose first five lines
  were not all written it does not, and that one is to be deleted by hand.
- **A page longer than the longest string** (some two million elements) is a `RangeError`, once the document is read and
  before the page's file is opened, so what stood there stands.
- **Time:** a page of 100,000 elements with 5,000 Arrows takes a browser 7 to 8 seconds to open and 3 to 5 to show its
  facts, measured three times each in Edge and Chrome; the
  [research](research/README.md#what-was-run-in-a-browser) has an earlier run.
- **Concurrency:** two runs that write one file at the same moment may leave a mix of both.
- **Security:** a document is another program's output and may hold anything. Against it: escaping, the policy, no
  string in a style, a class or an address other than `http` and `https`, no referrer, and the command's output without
  control characters.
- **A symbolic link given as `--out`** is followed where the file it names is there, and that file is held to the same
  rule. A link that leads to no file makes none: on Linux the first opening, which makes a new file, takes the link
  itself for one that is there, and the second finds nothing to open, so the command says that the page could not be
  written, `ENOENT`, with exit code 1. On Windows, where making a link asks for a right of its own, this was not tried.
- **Compatibility:** no breaking change. Nothing exported changes, the contract does not change, and no other
  repository is touched.

## Version control

- **The branch** is `feat/issue-7-js-preview`, which exists. The change is split into commits by the repository's
  process, this plan and the issue's documents riding with the work; what the plan fixes is what lands together, and
  in which order.
- **What must land together, in this order**, each leaving the package's tests passing:
  1. the Preview system, its tests, their shared files and the changed guard (`feat(dashboards-js)`);
  2. the command, its tests, and `test/e2e/.gitkeep` taken out (`feat(dashboards-js)`);
  3. the documents (`docs`): `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, the notes in the design and in the two
     landed records, and this folder's `plan.md`, `consequences.md` and `final-implementation.md`.
- **No version moves.** `dashboards-js` stays private at `0.1.0-SNAPSHOT`.
- **The boards' files** under `docs/plans/` and `docs/dashboards/` are committed with the documents, as they are made,
  never with the code.
- **Trailers:** the organization's rule for commit trailers applies to every commit; this plan names none.

## Interfaces with sibling units

Unit `k` of [§11](../architecture.md#11-decomposition) is issue `#(k+3)`.

- **From [#5][i5] `contract`, as built:** the form of `board-elements/1`, the rule for versions, the documents under
  `contract/fixtures/board-elements/` with `valid.json` and `newer.json` their records, and `tokens.json`. The preview
  reads none of them when it runs; its tests do.
- **From [#6][i6] `js-elements`, as built:** `readDocument(document: unknown)` and the typedef `Placed`
  (`reading.js`); `validate(document: unknown): readonly Problem[]` (`validate.js`, `types.js`); `FORMS` (`forms.js`);
  the named lists of `names.js`: `ELEMENT_KINDS`, `MARK_KINDS`, `ACTION_KINDS`, `PLACEMENT_KINDS`, `TONES`,
  `TEXT_ROLES`, `STATES`, `CORNERS`, `HEADS`, `STEP_STATUSES`; the types of `types.js`: `Tree`, `BoardElement`,
  `<Kind>Element`, `Mark`, `Action`, `Placement`, `Part`, `Slot`, `Step`, `PillSide`, `InspectorEntry`, `Tone`,
  `StepStatus`. What a valid document may hold is its
  [`consequences.md`, section 4](../6-js-elements/consequences.md#4-sibling-units). Every key an action, an Arrow or a
  Tracer names is one of the document's (the rule `key-target`).
- **From [#4][i4] `repository-foundation`:** the six sets, the guard of the manifest, `bin/**/*.js` already in
  `tsconfig.json`'s `include`, and the workflow, which changes nothing.
- **Provides to [#8][i8] `js-work-board`** (and [#9][i9] to [#11][i11]): its expected document is drawn and read through
  in the preview before it is committed, `preview <document> --out <page>`; nothing of its code is needed for that,
  only the document. A kind of element it does not need is none of its concern. Its folder `src/boards/` joins the
  guard's list as this unit's joins it.
- **Provides to [#12][i12] `js-tooling`:** `src/cli/` as built, on which it adds `elements`: one more `Command` in
  `COMMANDS` (`run.js`); `readArguments` with its own form; `readJsonFile`; `replaceFile`, whose `start` is the text
  every file of a command's own begins with (what `elements` may replace is #12's to settle: a JSON document has no
  such start), and which on Windows refuses a stream inside a file; and `CommandResult` with its three builders, so that
  exit codes and output keep one form: 0, 1 and 2. The refusal of an unknown option that the design asks of the tooling
  is `readArguments`': it refuses what the dashboards skill's strict parser refuses (an unknown option, an option with
  no value, too few or too many arguments; `--help` and `-h` print the usage, exit 0), by Node's own `parseArgs` in
  place of a port of it, with three differences: it also takes `--name=value`; it refuses an option given twice and an
  empty value; and a line that asks for help and holds a refused option is refused, where that parser prints the usage.
  Neither runs anything for such a line. The one built file must carry `pageScript`'s text unchanged: shown by drawing
  one document with the built file and with the source, and comparing the two pages. The `bin` field and the built
  file's place are #12's.
- **Provides to [#13][i13] `js-first-release`:** nothing exported; the README's section on the command; the command line
  Experimental.
- **To [#25][i25] and [#26][i26]** (the Compose renderer) **and [#34][i34]:** nothing in code; the preview is no
  reference for their look.

## Sequencing & follow-ups

**Order.** S1 to S5, then S6 and S7.

**Follow-ups this unit leaves**, each its own work:

| Follow-up | Where it lands | What it brings |
|---|---|---|
| Both runs of continuous integration on the change's pull request | The change's pull request, before it merges | A4 and the command on Windows shown |
| The state boards show the Preview system and the command | The landing, which refreshes them | The state boards as the code is |
| The first expected document read through in the preview | [#8][i8] | A document seen before it is committed |
| The `elements` command beside `preview`, and the built file with the page's script unchanged | [#12][i12] | A data file's document written |
| The preview in Firefox and Safari (A1), where neither is at hand when this lands | The first change to the preview on a machine that has them; the first release, [#13][i13], at the latest | The two browsers shown |

## Considerations

None: every call this unit needs is made above.

[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i25]: https://github.com/SpartanLaboratories/.dashboards/issues/25
[i26]: https://github.com/SpartanLaboratories/.dashboards/issues/26
[i34]: https://github.com/SpartanLaboratories/.dashboards/issues/34
[pr39]: https://github.com/SpartanLaboratories/.dashboards/pull/39
