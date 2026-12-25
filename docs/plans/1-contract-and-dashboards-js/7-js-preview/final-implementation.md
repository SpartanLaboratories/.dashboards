# Final implementation: the plain HTML preview

The as-built record of
[`SpartanLaboratories/.dashboards#7`](https://github.com/SpartanLaboratories/.dashboards/issues/7), unit 4
(`js-preview`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md). It
states what was built, how it meets the plan's [acceptance](plan.md#requirements), what was measured, and where the
build departs from the plan and why. What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-7-js-preview`, from `main` at `58e74a6`, with `main` at `d0a3bd7` merged in.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **The design:** the unit is the Preview system and the first command of the Tooling system of
  [§6.2](../architecture.md#62-module-1-dashboards-js), which takes a dated note: the Preview reads no file and no clock
  either, and the Tooling calls the validation of Elements itself. One row of
  [§8.1](../architecture.md#81-the-dashboards-skill-claude-globalskillsdashboards) takes another: the skill's option
  parser is not ported.
- **Host of the measurements:** Windows 11, Node 24.19.0. Nothing was run on Node 22.12.0 or on Linux: those runs are
  continuous integration's.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, words, markup and cases the plan
gives, save what [Deviations](#deviations) names.

- **`dashboards-js/src/preview/`**, fifteen modules: the bounds; the text, numbers and names of a page; the colours; the
  drawing of a box, a bar, a line, a placement and each of the 31 kinds; the document's sections; the connectors; and
  the page itself. `page-script.js` and `style.js` hold the plan's script and stylesheet word for word.
- **`dashboards-js/src/cli/`**, six modules, and **`dashboards-js/bin/dashboards.js`**: the `preview` command, on
  `readArguments`, `readJsonFile`, `replaceFile` and the three ways a command ends.
- **Tests:** 32 new test files. `test/gating/src.test.js` holds `src/preview/` among the pure folders, with two
  allowances each held to be used, that no file of `src/` or `bin/` imports a package, and that the program in `bin/`
  sets its exit code and never ends the process. `test/e2e/.gitkeep` is taken out.
- **Documents:** the README, the CHANGELOG and `CONTRIBUTING.md` hold the plan's words; the design and the records of
  [#5](../5-contract/consequences.md) and [#6](../6-js-elements/consequences.md) hold the edits of
  [Documentation impact](plan.md#documentation-impact).
- **Beside the plan:** `.gitignore` lists six more patterns of IDE project files, which no part of this unit needs.

## Acceptance

The seven items of [Requirements](plan.md#requirements), "Acceptance":

1. **The documents drawn as the gating cases ask.** Met, for every valid and every newer document of the contract and
   for the browser checks' document.
2. **The command's answers and exit codes, on Linux and on Windows.** Met on Windows; Linux is left to continuous
   integration on the change's pull request.
3. **The large documents, their tags at most 512 deep.** Met, by the nonfunctional set.
4. **The browser checks.** Done in Edge and Chrome, driven by their DevTools protocol, with the limits the
   [section below](#the-browser-checks) states. Not done in Firefox and Safari
   ([known gaps](consequences.md#7-known-gaps)).
5. **From a clean copy, after `npm ci`, the runs pass.** Met on Windows at Node 24.19.0. The runs of continuous
   integration are left to the change's pull request ([follow-ups](consequences.md#6-follow-ups-this-unit-leaves)).
6. **What must not change.** Met: `git diff --stat` is empty for `package.json`, `package-lock.json`, `tsconfig.json`,
   `src/index.js`, `src/elements/`, `src/kinds/`, `contract/` and `.github/`, and no file is added there.
7. **The documents, the scans and the links.** Met ([Measurements](#measurements)).

## Measurements

| Check | Result |
|---|---|
| `npm ci --offline`, in a copy of the working tree with no `node_modules` | exit 0, nine packages |
| The first of the plan's [runs](plan.md#runs), in the same copy: the gating files | 62 tests, all passing |
| The second, in the same copy: the component, deterministic, integration, e2e and nonfunctional files | 235 tests, all passing |
| `npm test`, every set whole, in the same copy | 520 tests: 519 passing, and one skipped, the integration set's comparison with a SpartanUI checkout, since none stands beside the copy. In the checkout itself, which has one beside it, all 520 pass |
| `npm run typecheck`, in the same copy | exit 0 |
| New cases by set | gating 44, component 191, deterministic 6, nonfunctional 17, integration 16, e2e 5: 279. Beside them the first run holds the 8 of `test/gating/src.test.js` and the 10 of `test/gating/package.test.js` |
| [Each case seen failing once](plan.md#each-case-seen-failing-once) | each of the 104 rows, planted in the copy, fails in every test file it names, and was undone: 366 changes, 97 of them to the ends of the ranges of characters that cannot be seen; 382 failing runs of a test file; the copy's `src/` and `bin/` are in the end as they were at the start. A row that names several changes had each planted by itself. With the parts, slots and steps passed over, `gating/preview/page.test.js` fails as it loads, before its case 2 |
| The script, the stylesheet, the browser checks' document and the section of `CONTRIBUTING.md` on the check | each stands in the plan word for word |
| The README's command | writes the page and exits 0 |
| The wording scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over the 76 files the change adds or changes, the boards' generated ones left out | no find: 75 files read, and one JSON file skipped, of which the scan reads no comments |
| A word search of the same files, JSON included, for the names the scan's first list bars | no find |
| Relative links and anchors of the 18 Markdown files among them | 617, each to a file that is there and a heading it holds |

## The browser checks

The eight steps of `CONTRIBUTING.md`, on 2026-12-25, with the pages of its five documents, of the one step 8 makes, and
of one more made for these checks, opened from disk: **Edge 159.0.4402.78** and **Chrome 159.0.8154.113**, on Windows
11, each without a window and with a new profile. That one more has what the five do not: Arrows to a DualStatePill, a
Badge, a CodeLabel, a large round Box, an Orbit's tracks and the right end of a curved Line, and Tracers into a step's
notch and to its point, several to one end; and Arrows to a planned Text and a Tag in a tone, and to a wrap of a stated
size. A script drove both. It compared each connector's two ends with the edge the browser drew there, taken from the
path of a Line or a chevron and from the computed corners of any other box, asked that this edge be drawn there and not
only be the box's side, and compared each Orbit's items with their circles; pictures of the pages, some of them
enlarged, were looked at too. Both browsers gave the same outcome.

| Step | Seen | Not seen |
|---|---|---|
| 1, 2 | The pages open, the console stays empty, each time is in the machine's zone with the stamp in its tooltip | |
| 3 | Every connector runs whole from what is drawn at its element to what is drawn at its end, the two to the Chips past their canvas's side and foot among them, and the page scrolls to all of it. No end is more than 0.07 px off the drawn edge: on the curve of a Pill, a Badge, a DualStatePill, a round Box and a track, in a step's notch and at its point, at a Line's leftmost or rightmost point, on the edge of a Group on a canvas and of a circle that is listed, plain, planned or with a ground, and of a Group on a canvas of a stated size, on the side of any other box. A Text, a Tag and a Group in a column, a wrap or a grid have a faint dotted edge where a line joins them, and the line ends on it; that of such a Group stands 5.8 px from what it holds, and those of a Group and of one in it are told apart, also where the one in it is all it holds, though the heads of their two lines then lie partly over one another ([known gaps](consequences.md#7-known-gaps)). A ShareBar in such a Group is as wide as its words. A Text and a Group of a stated size, on a canvas or in a column, keep that size, and a planned Group and one with a ground keep their own edge and the page's width. What no line joins has no such edge: the pages of `containers.json`, `labels-and-controls.json` and `actions-and-selection.json`, which hold no connector, look the same to the pixel as without the rules for it, and so does that of `bars-and-marks.json`, whose lines join a Tile, a part and two Boxes, compared in Chrome alone, with its Pulses still. Every Arrow's head touches its end with its tip alone; a Tracer's text is beside its end. Every Orbit item is on its circle, and none lies on another. The Image and the Box of one stated size each measure 60 by 30 px | |
| 4 | The same at 400 px and back; with the checkbox ticked and unticked, all facts shown and hidden, the overlay growing with them and going back to its size; at the browser's own zoom of 200 % and back; at its text size of 24 px, then 32, in place of 16, no end more than 0.14 px off its edge, and back; and on coming back to the page through the history with the checkbox still ticked | A reload that keeps the checkbox ticked: the reload the script made cleared it |
| 5 | Printed to PDF from a dark theme: dark words on a light ground, no connector, each Orbit a list, its circles and each Group on a canvas with their edges, a Text, a Tag and any other Group with none and as wide as if no line joined them, a ShareBar in one as wide as the page, each Arrow and Tracer in words, and the Chip past its canvas's side cut off, as the plan's [Risks & edge cases](plan.md#risks--edge-cases) says; the connectors are back in place after | The print preview's own window |
| 6 | With reduced motion no Pulse moves and each shows; without it each moves. The words read well in the light and the dark theme. In forced colours, which the browsers' own switch for high contrast turns on, every line, head, ring, circle and chevron shows, on the pages of `bars-and-marks.json` and `browser-check.json` | A contrast theme of the system itself |
| 7 | With JavaScript off: no connector, each Orbit a list, each Arrow and Tracer in words, each time its stamp in UTC; nothing is marked as joined, no edge is drawn for a line's sake, and no Group is narrower for it | |
| 8 | Each of the 78 links in the words of an Arrow or a Tracer, 43 of them on the five pages, pressed with the mouse, goes to the other end, which is outlined and in view; Back returns to the place before, and no connector moves. On the page of the deep document the line says "deep is drawn apart, below"; its link goes to the Chip under "Drawn apart", where the Arrow of `top` ends; "Where it stands" goes back to the line | |

The limits seen in the browsers, at a large text size, in forced colours, at a part with a share of 0 and round a Group
that a line joins, are among the [known gaps](consequences.md#7-known-gaps).

## Deviations

### D1. A child of a canvas of a kind the page does not know

- **Plan:** [How each kind is drawn](plan.md#how-each-kind-is-drawn), a Group's placements: each child of a canvas
  stands in a `<div class="at" style="left:…;top:…">`; and, of an element of an unknown kind, nothing but its kind and
  its key is read.
- **Built:** `canvasBody` and `spotOf` of `src/preview/places.js` read no `at` and no `size` of such a child. Its one
  line stands in the canvas's body with no place of its own, at the top left, and on a canvas too large to draw it has
  no words on its place. A case of `test/component/preview/places.test.js` holds both.
- **Why:** the two statements of the plan meet there, and the contract decides between them: "Nothing else of it is
  read". `validate` asks that such a child carry an `at` and reads nothing in it, so its `x` may be any string, which
  would stand in a `style` attribute, where the page promises numbers alone.
- **The plan's basis:** the design's rule for versions, by which an element of an unknown kind is one line
  ([§6.1](../architecture.md#61-the-contract-contract)), and the page's policy, which allows inline styles, so that the
  page itself has to keep a document's string out of them ([the policy](research/page-limits.md#3-the-policy)).

### D2. An Orbit of more than 100 tracks and no item

- **Plan:** the same section, the table of an Orbit: more than 100 tracks are listed with words that say why, and an
  Orbit with no item has no words.
- **Built:** `orbit` of `src/preview/places.js` gives an Orbit with no item no words, whatever its number of
  tracks. A case of `test/component/preview/places.test.js` holds it, with 101 empty Groups.
- **Why:** the two rows meet there, and the words would say that items are listed where there is none.
- **The plan's basis:** the bound of 100 on the items and on the tracks of an Orbit, past which it stays a list
  ([what one page can hold](research/README.md#what-one-self-contained-page-can-hold-and-what-it-can-rely-on),
  "Bounds").
