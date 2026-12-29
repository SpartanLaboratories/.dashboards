# Issue #7 — The plain HTML preview (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#7][i7], unit `js-preview` of
  [`../architecture.md`](../architecture.md#11-decomposition), the fourth unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `58e74a6`; `main` at `d0a3bd7`, which changes files under `docs/dashboards/` alone, is merged
  in.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for the
  values fixed at each seam, [What cannot be automated](plan.md#what-cannot-be-automated) for what a person checks in a
  browser, [Documentation impact](plan.md#documentation-impact) for the edits to the design and to the two landed
  records, and [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order);
  [`research/README.md`](research/README.md); [`final-implementation.md`](final-implementation.md), the build as made,
  its measurements and where it departs from the plan.

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag
or release is made. The package gains no exported path and no `bin` field, and its dependencies stay as they are: the
preview is reached by its command alone, `node dashboards-js/bin/dashboards.js preview <document> --out <page>`, whose
command line is Experimental ([`plan.md`, Public surface](plan.md#public-surface)). The contract does not change.

A file the command writes is no published artifact: none is committed, and its look, its words, its tags and its ids
are promised to nobody. One thing in it is kept as it is from here on, its first five lines, by which the command knows
a file of its own, so that a later command still knows an earlier one's.

## 2. Blast radius in this repository

- **New in `dashboards-js/src/`:** `preview/`, fifteen modules (`bounds.js`, `text.js`, `numbering.js`, `palette.js`,
  `boxes.js`, `bars.js`, `line.js`, `places.js`, `kinds.js`, `draw.js`, `connectors.js`, `page-script.js`, `script.js`,
  `style.js` and `page.js`); and `cli/`, six (`errors.js`, `arguments.js`, `command.js`, `files.js`, `preview.js` and
  `run.js`).
- **New: `dashboards-js/bin/dashboards.js`**, the package's first program.
- **New in `dashboards-js/test/`:** 32 test files: seven in the gating set, five under `preview/` and two under `cli/`;
  sixteen in the component set, eleven under `preview/` and five under `cli/`; four in the deterministic set, two under
  each; two in the nonfunctional set under `preview/`; two in the integration set under `cli/`; and the e2e set's
  first, `bin/dashboards.test.js`. Beside the gating tests of the preview stand `support.js`, which the other sets
  share, and `browser-check.json`, a document that shows what only a browser can check. `test/e2e/.gitkeep` is taken
  out.
- **Changed in `dashboards-js/`:** `test/gating/src.test.js` alone. The preview's folder joins the pure ones, with two
  allowances, each for one file and one thing and each held to be used; and two new cases hold that no file of `src/`
  or `bin/` imports a package, and that the program sets its exit code and never ends the process itself.
- **Changed elsewhere:** `README.md` (its status, module 1's row, the opening of its section on what `dashboards-js`
  holds, and a section on looking at a document); `CHANGELOG.md` (an Added bullet under `## [Unreleased]`);
  `CONTRIBUTING.md` (three coding rules reworded, one added on the page's script, and a section on checking the preview
  in a browser); `.gitignore` and [`../architecture.md`](../architecture.md), the second by two dated notes, in its
  section 6.2 and on a row of its section 8.1 ([`final-implementation.md`](final-implementation.md) says what each
  records); and the records of [#5](../5-contract/consequences.md) and [#6](../6-js-elements/consequences.md), their
  closed marks and dated notes (section 5).
- **Not changed:** `package.json`, the lock file, `tsconfig.json`, `src/index.js`, `src/elements/`, `src/kinds/`,
  `contract/` and the workflow.
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`, which now
  has a file of `bin/` to check. The e2e set runs a test for the first time, and starts Node as a process of its own.
  The integration set gains its first tests that need nothing outside the repository; they write into a temporary
  folder and take it away.
- **Continuous integration:** the workflow does not change; both runs keep their check names and run the new tests.
- **A check by hand:** no browser runs in a test set, so a change to the styles, the script or the markup of the
  preview asks for the eight steps `CONTRIBUTING.md` gives, in each browser at hand.
- **What goes stale:** the state boards under `docs/dashboards/` show `dashboards-js` with two systems and no command
  until they are refreshed at the landing (section 6). The boards' files under
  `docs/plans/1-contract-and-dashboards-js/` are generated, and committed with the documents.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js)), the README and
  `CONTRIBUTING.md`.

## 3. Adoption

Nothing to adopt. No code in the repository draws a `board-elements/1` document, and no file in it uses a mechanism
this unit replaces. What the unit stands beside stays as it is:

- **The HTML boards** keep drawing from their templates, which are the dashboards skill's and whose verdicts are the
  architecture's, unit by unit ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)). The
  preview is no board and replaces none.
- **The skill's strict option parser**, `system/scripts/cliargs.js`, stays in the skill. The design has it ported into
  the tooling; no port is made, since `readArguments` (`src/cli/arguments.js`) refuses an unknown option, an option with
  no value and a wrong number of arguments through Node's own `parseArgs`. The design's row on it takes a dated note
  that says so, and [`plan.md`](plan.md#interfaces-with-sibling-units) gives the three differences, under #12.
- **The contract's colours**, `contract/tokens/tokens.json`, have their first copy in the package,
  `src/preview/palette.js`, since the package reaches nothing under `contract/` when it runs. A gating test holds the
  two equal.

## 4. Sibling units

Three siblings have landed, [#4][i4], [#5][i5] and [#6][i6], and this unit is pinned to their files as built; every
later unit is pinned to the architecture's slice. The values fixed at each seam are given in full in
[`plan.md`](plan.md#interfaces-with-sibling-units); what binds each later unit:

- **Every unit that adds to `dashboards-js`, [#8][i8] to [#13][i13]:** no file of `src/` or `bin/` imports a package,
  which `test/gating/src.test.js` holds for every one of them. A folder of pure code joins that test's list; what one
  of its files must use beyond the rule is an allowance stated there, for one file and one thing, and an allowance no
  file uses is a fault. Only `src/cli/` and `bin/` read and write files. What a command prints goes through
  `plainText` of `src/preview/text.js`, so that no string of a file reaches a terminal as a control character.
- **Every unit that changes `board-elements/1`:** the preview changes in the same change. A kind of element added comes
  with its drawer in `src/preview/kinds.js`, without which the type check and `test/gating/preview/kinds.test.js` fail,
  and with an edge that a connector can end on ([`plan.md`, The connectors and the page's
  script](plan.md#the-connectors-and-the-pages-script)), without which `test/gating/preview/style.test.js` fails: in
  `src/preview/style.js` it joins the rule that gives the kinds the edge of their box, or, where it is to have none
  until a connector joins it, the rule of `[data-joined]`, beside a Group, a Text and a Tag. Where its drawing does not
  fill its box, its drawer names the outline, a shape the page's script does not know joining `edges` of
  `src/preview/page-script.js`; a mark, an action or a placement added comes with its drawing or its words, which the
  tables of `test/component/preview/boxes.test.js` and `places.test.js` are held to; a tone added comes with its two
  colours in `src/preview/palette.js`; and a field added that holds a string comes with its place on the page, which
  `test/gating/preview/page.test.js` asks for as soon as a valid document of the contract holds one.
- **[#8][i8] `js-work-board`:** its expected document is drawn and read through in the preview before it is committed,
  by the command and from the document alone; it needs nothing of the preview's code. Its folder `src/boards/` joins the
  list of `src.test.js` beside this unit's.
- **[#9][i9] to [#11][i11]**, the other kinds of board: the same.
- **[#12][i12] `js-tooling`:** it builds on `src/cli/` as it stands.
  - `elements` is one more `Command` in `COMMANDS` of `run.js`, on `readArguments`, `readJsonFile` and
    `CommandResult`'s three builders, so that the exit codes keep one meaning: 0 written, 1 a file, 2 the command line.
  - The refusal of an unknown option is there already, and holds for every command that reads its line with
    `readArguments`.
  - **Noted 2026-12-29 ([issue 12][i12]):** a document of the command's own is known by its start,
    `{"schema":"board-elements/1",`, since the command writes it on one line with `schema` first.
    `replaceFile` replaces a file that begins with a given text; a JSON document has no such start, so what `elements`
    may replace is that unit's to settle. On Windows it refuses, for every command, a name that stands for a stream
    inside a file.
  - The one built file carries the text of `pageScript` unchanged. A build that shortens, renames or adds helpers to
    that function breaks the page's script; one document drawn with the built file and with the source, and the two
    pages compared, shows it.
  - The `bin` field and the built file's place are that unit's.
- **[#13][i13] `js-first-release`:** nothing of the preview is among the exports; the README's section on the command
  is part of its account of the tooling; the command line is Experimental.
- **[#25][i25] and [#26][i26]**, the Compose renderer, **and [#34][i34]**, the SpartanUI application's window: nothing
  in code. The preview draws a kind by its kind alone and is no reference for how the boards look.

## 5. Neighbouring issues

- **[#6][i6]**, closed: the elements this unit draws. This change closes two follow-ups of its record, the two runs of
  continuous integration on [pull request 39][pr39], which passed, and this unit; notes there that its assumption A7
  held; and adds a dated note to the known gap on what `src/index.js` imports, which a test now holds in part.
- **[#5][i5]**, closed: the contract. Two known gaps of its record take a dated note: what a renderer draws, of which
  the preview is the first, and the imports of a package in `src/` and `bin/`, which a test now holds.
- **[#1][i1]**, the tracking issue: #7 is the fourth of its units, #4 to #13, which land in that order.
- **[#8][i8]**, open: it waits on #6 alone, but reads its expected document through in the preview, so it follows #7.
- **[#40][i40]**, open, a file's path that names a drive: the preview shows such a path as text and never opens it.
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: the command runs `validate` first and shares its time; a document it has parsed holds no inherited
  field.
- **[#43][i43]**, open, a question on the design, where repositories keep their boards' data: the preview reads one
  document by its path, wherever that is.
- **Outside this repository:** nothing changes, and no file there refers to this unit's.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **Closed** ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46); section 8). Both runs of continuous integration on the change's pull request: every test set at Node 22.12.0, the command on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The package shown on its floor and the command on both systems ([`plan.md`, Assumptions](plan.md#assumptions), A4) |
| The repository's state boards, which show `dashboards-js` with two systems and no command | The landing, which refreshes them | The state boards show the Preview system and the first command of the Tooling system |
| **Closed** ([issue 8][i8]): the three expected documents, read through in the preview. The first expected document read through in the preview | [#8][i8] | A document seen before it is committed |
| **Closed** ([issue 12][i12]). The `elements` command beside `preview`, and the one built file with the page's script unchanged | [#12][i12] | A data file's document written, and the tool as one file |
| **Noted 2026-12-29 ([issue 13][i13]):** the eight steps, driven by a script, pass in Firefox 155 and in WebKit 26.6, the engine of Safari, but for WebKit's reload, which cleared the checkbox's tick; the browsers' own page zoom and text size setting and the print preview's window were not seen ([the readings](../13-js-first-release/final-implementation.md#the-preview-in-firefox-and-webkit)). Safari itself stays open. The preview checked in Firefox and in Safari, where neither is at hand when this lands | The first change to the preview on a machine that has them; the first release, [#13][i13], at the latest | The page shown in the two browsers it was not run in ([`plan.md`, Assumptions](plan.md#assumptions), A1) |
| **Noted 2026-12-29 ([issue 13][i13]):** the reload that keeps the checkbox ticked is seen in Firefox; WebKit's reload, made by a script, cleared it. The print preview's window and a contrast theme of the system stay open. Three parts of the check by hand, not seen in Edge or Chrome: a reload that keeps the checkbox ticked, the print preview's own window, the page having been printed to PDF, and a contrast theme of the system itself, forced colours having been seen by the browsers' own switch ([`final-implementation.md`, The browser checks](final-implementation.md#the-browser-checks)) | The next check of the preview by hand | Steps 4, 5 and 6 of the check seen whole |

## 7. Known gaps

The first three rows are held by no test; the others are how the page stands as built, measured in Edge and Chrome. The
limits the plan accepts, among them a connector that runs over a box and a write that fails part-way, are in its
[Risks & edge cases](plan.md#risks--edge-cases) and hold as it has them.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| **Noted 2026-12-29 ([issue 13][i13]):** run in Firefox and in WebKit, where every line ends on its box and every Orbit's items stand on their circles; Safari itself has not been run. The page in Firefox and in Safari, neither of which was run: that they lay it out as Edge and Chrome do rests on the specifications and on the engines' source | The follow-up of section 6; each connector stands in words and each Orbit in a list, whatever the browser draws | In one of the two a line ends beside its box, or an Orbit's items leave their circles, while every test passes |
| How any browser lays the page out, moves it and prints it, since none runs in a test set ([`plan.md`, What cannot be automated](plan.md#what-cannot-be-automated)) | The tests that read the stylesheet's rules and those that run the page's script on a stand-in for a browser; the eight steps of `CONTRIBUTING.md`, by hand, after each change to the styles, the script or the markup | A change passes every test, and a line ends off its box or a box has lost its edge |
| The README's section on the command and the steps of `CONTRIBUTING.md`, which no test reads | The README's command, run once as written ([`final-implementation.md`, Measurements](final-implementation.md#measurements)); the steps, done as written | An option or a file is renamed, the two still name the old one, and every test passes |
| A part of a bar with a share of 0, of which nothing is drawn: a Tracer's line ends on the bar's strip where the part would stand, 16 to 198 px from the words that name the part in the bars measured | The part's words under the strip, with its value and its share; the Tracer's words at its own element, which name the part | A line that seems to come from the part beside it |
| A Group whose only child is a Group, with a line to each: at the right their edges stand 5.8 px apart and a line's head is 8 px long, so the two heads lie partly over one another | Each line ends on its own Group's edge, and stands in words | Two Arrows that look like one where they end |
| A grid in a Group that a line joins: each of its columns is at least 6 rem wide, an empty one too, and the Group's edge goes round them all. With one Chip in a grid of six columns the edge is 588 px wide, and the line ends 540 px to the right of the Chip | The edge itself, on which the line ends | An Arrow that ends beside an almost empty place |
| A browser's text size far above the usual 16 px: the rows of several Tracers' texts at one end stand 14 px apart whatever the size, so that at 24 px they touch and can still be read, and at 32 px they lie over one another; and a child of a canvas keeps its place, so that at 32 px one can lie over another | Each Tracer's text stands in words at its element; the browser's zoom, which enlarges the places too | Words that cannot be read at a crowded end or on a canvas |
| Forced colours, where the system's colours take the place of the page's: no tone is seen, nor what a ground alone shows, so a StatBar's value is not told from the rest of its total, and a FillPulse and a Switch's knob are not seen; and every Group, Text and Tag has an edge, whether a line joins it or not | The words: "27 of 29", "starts on" and, with the checkbox ticked, the name of each tone and mark | A StatBar whose strip says nothing, or a Pulse that is there and not seen |

## 8. The plan's assumptions and follow-ups, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed. A1 and A4 are still to be shown (section 6), and A3's
built file is [#12][i12]'s.

> **Settled 2026-12-25 ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46)):** A4 held. On
> the pull request ([run 51820853505](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51820853505)) and
> again on `main` after it merged as `796226e` ([run
> 51821007540](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51821007540)), `dashboards-js (Linux)`
> and `dashboards-js (Windows)` both passed at Node 22.12.0: each installed nine packages from the lock file and ran 520
> tests, 518 passing and two skipped on Linux, 519 passing and one skipped on Windows, and the Windows run's type check
> passed. What this section says of A4, in the paragraph above and in its bullet below, and that the follow-ups are all
> open, is no longer current: section 6 marks what is closed.

- **A1, Firefox and Safari lay the page out as Chrome and Edge do: to be shown.** Neither was run (section 7). Edge 159
  and Chrome 159 gave the same outcome at every step of the check
  ([`final-implementation.md`, The browser checks](final-implementation.md#the-browser-checks)). **Noted
  2026-12-29 ([issue 13][i13]):** Firefox and WebKit, the engine of Safari, gave it too; Safari itself stays open.
- **A2, a browser of 2024 or later: held** in Edge 159 and Chrome 159. No older one was run. With the rules that need
  `:has()` made void in the two, a Group that a line joins is as wide as the page and has its faint edge there, on which
  the line ends, as the plan says.
- **Noted 2026-12-29 ([issue 12][i12]):** the built file keeps the text: `test/gating/scripts/built-file.test.js` finds
  it whole in the file, and `test/e2e/scripts/build.test.js` compares a page the file writes with the source's.
  **A3, `Function.prototype.toString` gives the script's source text: held** in Node 24.19.0, by
  `test/gating/preview/page-script.test.js`, which compares it with the module's. That the one built file keeps the
  text is [#12][i12]'s to show (section 4).
- **Closed** ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46); the note above). **A4, Node
  22.12.0 runs everything used: to be shown** by both runs of continuous integration on the change's pull request
  (section 6). The runs so far are on Node 24.19.0.
- **A5, a document reaches the preview as `JSON.parse` or the constructors make it: held** by the command, the one
  caller of `previewPage`, which only parses. Another caller has [#41][i41] to mind.
- **A6, the page is opened from disk or from a server with no stricter policy of its own: held** from disk, in both
  browsers. No server was tried. **Noted 2026-12-29 ([issue 13][i13]):** in Firefox and WebKit the pages were served
  by a local server that sends no policy, and every step passed but WebKit's reload, which cleared the checkbox's tick.
- **A7, no other program's file begins with `PAGE_START`: as assumed.** No such file is known, and no test looks for
  one.

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) are all open, in section 6, with one more, the three
parts of the check not seen.

[i1]: https://github.com/SpartanLaboratories/.dashboards/issues/1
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
[i40]: https://github.com/SpartanLaboratories/.dashboards/issues/40
[i41]: https://github.com/SpartanLaboratories/.dashboards/issues/41
[i42]: https://github.com/SpartanLaboratories/.dashboards/issues/42
[i43]: https://github.com/SpartanLaboratories/.dashboards/issues/43
[pr39]: https://github.com/SpartanLaboratories/.dashboards/pull/39
