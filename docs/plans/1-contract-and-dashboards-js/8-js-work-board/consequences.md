# Issue #8 — The repository work board's JavaScript definition (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#8][i8], unit `js-work-board` of
  [`../architecture.md`](../architecture.md#11-decomposition), the fifth unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `ac64cde`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what is
  taken from and given to each unit, [What cannot be tested automatically](plan.md#what-cannot-be-tested-automatically)
  for what a person reads, [Documentation impact](plan.md#documentation-impact) for the edits to the design and to the
  three landed records, and [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order). The build as
  made, its measurements and where it departs from the plan stand in
  [`final-implementation.md`](final-implementation.md).

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag
or release is made. The package gains no exported name, no exported path and no script, and its dependencies stay as
they are. What a consumer sees change is a value: `boardKinds`, exported already, holds its first kind, so
`boardKindOfDocument(boardKinds, data)` finds the kind of a repository work board's data where it found none
([`plan.md`, Public surface](plan.md#public-surface)).

The contract's schemas, colours and vocabulary do not change. Its fixtures gain three boards with an expected document
each, which every later reader, in either language, is held to. They are Experimental, as the contract is.

## 2. Blast radius in this repository

- **New in `dashboards-js/src/`:** `boards/`, 22 modules: seven that the later kinds share (`reading.js`,
  `calendar.js`, `words.js`, `names.js`, `links.js`, `prose.js` and `parts.js`), and the work board's own fifteen under
  `work-board/` ([`plan.md`, Modules](plan.md#modules)).
- **New in `contract/fixtures/`:** under `boards/`, the three boards' data, each at its key; and `expected/`, a new
  folder, with the expected document of each at the same key.
- **New in `dashboards-js/test/`:** 32 test files: 21 in the component set, one for each module but `types.js`, which
  holds types alone; one in the gating set; eight in the deterministic set; one in the end-to-end set; and one in the
  nonfunctional set. Three files are run by no set: `support.js` in `test/gating/boards/`, which reads the fixture
  boards for all of them; `write-expected.js` beside it, which writes the expected documents; and
  `test/component/boards/work-board/models.js`, which the board's component tests share.
- **Changed in `dashboards-js/`:** `src/kinds/shipped.js`, which registers the kind, and the header comment of
  `src/index.js`; and six files of `test/`: `gating/src.test.js`, whose list of pure folders the new one joins;
  `gating/contract/support.js`, which gains a listing that goes below a folder; `gating/index.test.js` and
  `gating/elements/validate.test.js`, which list the expected documents with it; `gating/preview/support.js`, by which
  the preview's tests draw them too; and `component/kinds/shipped.test.js`, rewritten for a registry with one kind.
- **Changed elsewhere:** `contract/fixtures/boards/index.json` (its three repositories) and `contract/README.md`;
  `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`; and [`../architecture.md`](../architecture.md), with two dated
  notes, and the records of [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md) and
  [#7](../7-js-preview/consequences.md), with their closed marks and dated notes (section 5).
- **Not changed:** `package.json`, the lock file, `tsconfig.json`, `src/elements/`, `src/preview/`, `src/cli/`, `bin/`,
  the contract's schemas, colours and vocabulary, the documents of its three schemas, and the workflow.
- **Two landed tests now hold what they name.** `gating/index.test.js` and `gating/elements/validate.test.js` listed the
  files directly in `contract/fixtures/expected/`, where no expected document stands: each stands at its board's key,
  folders down. Both would have found none and passed.
- **What a later change must do.** An expected document is what the code makes of its board. A change to the kind's
  code, to a constructor or to the writer's form that alters one fails the deterministic set until
  `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes it anew; the difference is then read,
  in the diff and in the preview, before it is committed.
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`.
- **Time.** The nonfunctional set makes large boards, and the preview's tests draw three documents more, of a size no
  document of the contract had ([`plan.md`, Risks & edge cases](plan.md#risks--edge-cases)).
- **Continuous integration:** the workflow does not change; both runs keep their check names and run the new tests.
- **What goes stale:** the state boards under `docs/dashboards/`, the repository's and the Board kinds system's, say
  that no kind is shipped, and none draws the code under `src/boards/`, until they are refreshed at the landing
  (section 6). The boards' files under `docs/plans/1-contract-and-dashboards-js/` are generated, and committed with the
  documents.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js) and
  [§11](../architecture.md#11-decomposition)), the README, `CONTRIBUTING.md` and `contract/README.md`.

## 3. Adoption

Nothing in this repository makes a work board's display, so no code here moves to the new one. What the unit stands
beside:

- **The HTML board's own renderer**, `templates/work/board.html` of the dashboards skill, works straight from
  `board.json` and stays as it is, as do the generator that writes that file and every other template. The design moves
  the data's rules into this package with F2 and makes the HTML board from the kind's tree with F4
  ([§11](../architecture.md#11-decomposition)); until then two copies of the words stand (section 7).
- **The names of the steps, the reviews and the findings**, which the skill's script and its templates hold, have their
  copy for this package in `src/boards/names.js`. Every later kind takes them from there, and F2 leaves one source.
- **The listing of a folder's documents.** The two tests of section 2 take the new listing.
  `gating/contract/fixtures.test.js` keeps its own, which goes below a folder already and lists more than `.json`
  files. Every other use of `listJson` lists a folder that holds no folder, and stays.
- **The preview's own words for a duration and a share** stay in `src/preview/bars.js`: it draws a document of any kind
  and takes nothing from the kinds' code.

## 4. Sibling units

Four siblings have landed, [#4][i4] to [#7][i7], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. What passes at each seam is in
[`plan.md`](plan.md#interfaces-with-sibling-units); what binds each later unit:

- **Every later kind of board in JavaScript, [#9][i9] to [#11][i11]:**
  - Its code stands in `src/boards/<kind>/`, is pure as `test/gating/src.test.js` holds it, the words of its strings
    included, and joins `boardKinds` in `src/kinds/shipped.js`; `component/kinds/shipped.test.js` then lists it.
  - It checks every value of its data before a constructor sees it, through `src/boards/reading.js`; it returns every
    fault as a rule problem at its place, under this kind's rule ids where they fit, and throws for no JSON value.
  - A name of the data that enters a key holds no white space, no `#` and no `/`, so that no two keys can be alike.
  - What two kinds share stands in `src/boards/`: a part that this kind keeps to itself moves up when the second needs
    it.
  - Its fixture board joins the contract's index, and its expected document is written by `write-expected.js`, read
    through in the preview and committed.
  **Noted 2026-12-28 ([issue 11][i11]):** a run's record and what it says, the landed runs side by side, the runs on one
  clock, the figure of days, what waits on what and the inspector's entries of a run and of a day moved up to
  `src/boards/`, for a tracking board's units. A name of the data that may hold any character, such as a note's, enters
  a key through `keyPart`.
- **[#9][i9] `js-org-work-board`:** the Row of an issue is built for a place, `{ prefix, repo, boardOf }`, so each
  repository's Rows stand under keys of their own. A Cell with nothing to hold is left out, so a Cell is known by its
  `text`, never by its place in the Row. **Noted 2026-12-26 ([issue 9][i9]):** built so. What the two boards of runs
  share stands in `src/boards/runs/`; what any board uses stays in `src/boards/`.
- **[#10][i10] `js-plan-board-core` and [#11][i11] `js-plan-board-tabs`:** this board opens an issue's board by the key
  of its data, `<owner>/<name>/docs/plans/<folders>/plan.json`; their fixture boards stand at keys of that form. The
  names of steps, of a fix step by its route and of a Quality Review, the days and spans, and a sentence with code and
  references in it are the shared modules'. **Noted 2026-12-27 ([issue 10][i10]):** built so; the issue boards' fixture
  boards stand at keys of that form.
  **Noted 2026-12-28 ([issue 11][i11]):** the two further fixture boards stand at keys of that form too.
- **[#12][i12] `js-tooling`:** `elements` finds the kind with `boardKindOfDocument(boardKinds, data)` and has a first
  one to run. A failure carries every problem of the data at once, each with its rule and its place, for the command to
  print. `write-expected.js` is the tests' own and no command; once `elements` writes the same form, it can take that
  file's place.
  **Noted 2026-12-29 ([issue 12][i12]):** `elements` writes one line and the expected documents keep their indented
  form, so `write-expected.js` keeps its place.
- **[#13][i13] `js-first-release`:** the kind is the first the release ships. The registry and the contract are
  Experimental at that release ([§9](../architecture.md#9-extension-and-stability)), and with them this kind's keys, its
  words and its problems' rule ids; the README's section on it is part of module 1's account.
- **[#15][i15] `kotlin-elements`:** three more documents to read and to write back alike, the largest of the contract.
- **[#16][i16] `kotlin-view-state`:** a `select` for a day names the day first, then its issues; each key a `select` of
  this board names has one inspector entry, and one subject stands at several elements. An `openBoard` can name a board
  that no index lists, and what an application then does is that unit's to say (section 7).
- **[#18][i18] `kotlin-work-board`:** its tree equals the three expected documents, element for element. What they rest
  on is stated in the plan and binds it: whole numbers alone, rounded half up; strings in the order of their UTF-16
  code units; every sort stable; days in UTC ([`plan.md`, What makes the board](plan.md#what-makes-the-board-maketree));
  the words, glyphs, tones and order that the plan's tables give, save where
  [`final-implementation.md`](final-implementation.md#deviations) says that the build departs from them, three times
  where no expected document shows it (section 7). The data it refuses is the data this kind refuses
  ([`plan.md`, The reading](plan.md#the-reading)), which no document of the contract shows either (section 7).
- **[#22][i22] `kotlin-desktop-workspace`:** the path of an `openFile` is a file's name as it stands, and the Opener
  decodes nothing in it (section 6).
- **[#25][i25] and [#26][i26]**, the Compose renderer: what this board leaves to a renderer is listed in
  [`plan.md`](plan.md#what-is-left-to-a-renderer-and-what-is-left-out). Three of its shapes are new to the contract's
  documents: Disclosures one in another as deep as the sub-issue chain, at most 32; Tabs that stand in a Group inside
  a Tab; and a canvas whose Lines begin at its corner and give their own points.
- **[#29][i29] `compose-web-app`:** a fixture boards' index with three boards to show, two of them live copies; and the
  path of an `openFile`, which it names as it stands (section 6).
- **The design's follow-up F7** gains this board's Source Tab (section 6).

## 5. Neighbouring issues

- **[#5][i5]**, closed: the contract. This change closes its record's follow-up on the first fixture board, and dates
  its known gap on keys made from the data's identities, which now holds of this board's.
- **[#6][i6]**, closed: the elements and the registry. This change closes its record's follow-up on the first kind of
  board registered.
- **[#7][i7]**, closed: the preview. This change closes two follow-ups of its record: the first expected document read
  through in it, and both runs of continuous integration on its [pull request][pr46], which passed; its assumption A4
  held, as a dated note there says.
- **[#1][i1]**, the tracking issue: #8 is the fifth of its units, #4 to #13, which land in that order.
- **[#40][i40]**, open, a file's path that names a drive: this kind writes a path only from an address relative to the
  boards' folder or from the part of a `file:` URL below it, so none begins with a drive. The contract's pattern is that
  issue's. **Noted 2026-12-27 ([issue 10][i10]):** an address that climbs to the repository's root and goes on with a
  drive, such as `../../C:/x.html`, does give one.
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: the kind's code does not call `validate`; the trees it makes hold no inherited field and each key
  once.
- **[#43][i43]**, open, a question on the design, whether a repository keeps its boards' data without the drawn boards:
  the kind takes the parsed data, wherever its file is kept. It makes the key of an issue's board from the address of
  that board's HTML file (`rows[].board`), for which that issue asks a replacement; the change would be in
  `src/boards/links.js`.
- **Outside this repository**, two things follow from this unit, and neither holds it up:
  - The dashboards skill's guidance (`GUIDANCE.md` §11), which has every change to a board weighed for each type of
    dashboard, gains the kinds of this package as one more place such a change is made, from the first that lands
    ([§8.8](../architecture.md#88-the-organizations-rules)). It is an edit to the skill's repository.
  - The names that the design's section 6 introduces are not in `.github`'s `boards.md` yet. Every committed file of
    this unit words around them, as those of #5 to #7 do.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| A Row with no title of its own, whose group or roadmap gives one: its lines in the run record, the clock, `Blocking`, the Context's Card `Plans and documents` and a day's entry of the inspector show its number alone, where the tree, a StepBar and the issue's own entry show the title. No Row of the boards at hand is without one | **Noted 2026-12-26 ([issue 9][i9]):** the clock, `Blocking`, the Context's lines and a day's entry are now in `src/boards/runs/`; the run record stays in `src/boards/work-board/`. The next change to one of those displays, in `src/boards/work-board/` | One issue named alike everywhere on the board |
| A relative address of the data that writes the dots of a `..` percent-encoded, such as `%2e%2e/x`: `src/boards/links.js` decodes nothing in it, so its `openFile` carries `docs/plans/%2e%2e/x`, a file's name inside the repository as it is written ([`plan.md`, Shared parts, words and links](plan.md#shared-parts-words-and-links)). A renderer that decoded the path first would follow the dots, and with enough of them leave the repository | What opens or names a file: the Opener of [#22][i22] on a desktop and the web application, [#29][i29], each of which takes the path as the file's name and decodes nothing in it | No address of the data leads to a file outside the repository, however it is written |
| How a loop of waits is reckoned and drawn: on the third fixture board, [`plan.md`'s board 3](plan.md#board-3-what-the-two-never-show), four issues round #42 give "the longest chain 19 waits", and two of their Arrows point inward. The kind ports the template's reckoning exactly | Filed against the dashboards skill, whose template sets the rule; then this kind and its expected document, after it | A figure that says how many waits stand in a row where they form a loop |
| This board's Source Tab, its data file as text, once the Source Tab's form as elements is settled for every board | The design's follow-up F7 | The one display of the skill's board that the tree does not hold |
| The words and rules of this board from one source, for the skill's scripts and templates and for this kind | The design's follow-ups F2 to F4 | The two copies end (section 7) |
| The clause in the skill's guidance (section 5) | The skill's repository, when this unit lands | A change to the HTML board reaches the kind's code too |
| **Closed** ([pull request 48](https://github.com/SpartanLaboratories/.dashboards/pull/48), [run 51874077696](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51874077696)). Both runs of continuous integration on the change's pull request: every test set at Node 22.12.0, on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The kind shown on the package's floor, and its documents' bytes on both systems |
| **Closed**: they were refreshed when the first kind landed. The repository's state boards, which say that no kind is shipped | The landing, which refreshes them | The state boards show the registry's first kind and the code under `src/boards/` |
| The clock's axis in the reader's own zone: its hour marks, its midnights and the names of its days | The Compose renderer, [#25][i25] and [#26][i26], which holds each piece's start and end as a time | The hour of the day on the axis, as the HTML board shows it |
| **Closed** ([issue 11][i11]): the issue board's other Tabs, and two more fixture boards. **Noted 2026-12-27 ([issue 10][i10]):** the issue and tracking boards' sixteen are added. **Noted 2026-12-26 ([issue 9][i9]):** the org work board's is added. The other kinds of board, each with its fixture board | [#9][i9] to [#11][i11] | The registry complete, and every board held to an expected document |
| The processor of the machine these measurements were made on, which gives wrong values now and then, its first core above all; found beside this unit and no part of it ([`plan.md`, Risks & edge cases](plan.md#risks--edge-cases)) | The machine: a check and a repair of its processor; no code of this repository | A failing run there, and a document written there, that need no second look |
| **Noted 2026-12-29 ([issue 69][i69]):** the words of a visit that a window cuts, held in each Kotlin work board by a case of its own, since no expected document of a work board cuts one | [#18][i18] and [#19][i19] | A Kotlin clock that gives such a visit its whole length alone fails a case, where every expected document passes it |

## 7. Known gaps

What the plan accepts as the board's own limits, the slivers of a long record and one subject at several places among
them, is in its [Risks & edge cases](plan.md#risks--edge-cases) and holds as it has them.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| **Noted 2026-12-29 ([issue 69][i69]):** they now differ where a visit that a clock's window cuts reads `<part> of <whole> in this window` ([what was built](../../69-board-words/final-implementation.md)). The skill's template and this kind say the same words, and nothing ties the two: the words, glyphs and rules are ported from the template at one commit | The clause in the skill's guidance (section 5); the read-through beside the HTML board of the same data ([`plan.md`, The expected documents](plan.md#the-expected-documents)) | A state gains a word in the template, and the HTML board and the tree name one Row differently |
| The data's forms against the generator that writes them: no schema states the shape of `board.json`, and the kind refuses a whole board for one read field of another form | A problem names the field, its rule and its place; a field the kind does not read is ignored, whatever it holds; the forms were counted in the data at hand ([`plan.md`, Current state](plan.md#current-state)) | The generator writes a number as a string, and the board makes no tree, though its HTML still draws |
| A rule of the data that none of the three fixture boards exercises, which the two languages may read differently. Three are known, each a departure of the build from the plan: [an odd backtick](final-implementation.md#d2-an-odd-backtick), [the Legend's entry for a review not used](final-implementation.md#d7-the-legends-entry-for-a-review-not-used) and [the line of a run with no recorded times](final-implementation.md#d8-the-line-of-a-run-with-no-recorded-times) | The third board, made for the cases the skill's two never show; the case that asks for every known state in an expected document; each kind's own component tests | The two languages draw one real board differently while both equal every expected document |
| Faulty data: no document of the contract holds what a kind gives for it, its rule ids and places among it | The component tests of this kind and its case that damages the data at every place, in JavaScript alone | The Kotlin kind draws a board that this one refuses, and every test of both passes |
| An expected document is the code's own output, so a wrong word in it is held as right | Its read-through before it is committed, against the plan's tables; the component tests, whose values are written by hand | A wrong caption stands in the tree and in the expected document alike, and every test passes |
| The two copies of the skill's fixture boards against its own: held once, by a comparison whose result `final-implementation.md` gives, since the skill's repository is not beside a checkout in continuous integration | The comparison, run again when the skill's fixtures change | The skill's fixtures gain a case that the copies lack |
| An `openBoard` that names a board no renderer holds: its key is made from the Row's address, and only an index of real boards says whether that board is there | The key's form, held by a gating case; what an application does with a key its index lacks, which is [#16][i16]'s to say | A press on a title that opens nothing |
| **Noted 2026-12-26 ([issue 9][i9]):** the cumulative flow counts a landing on the day its date begins with, as the HTML board does; the days of the clock alone differ. A day is a day in UTC, where the HTML board takes the reader's: the day on which a landing with a time of day counts in the cumulative flow, and the day that `Most at once` names | The landing in its Row and each visit in the inspector stand as times, which a renderer shows in the reader's zone | A landing near midnight stands on the neighbouring day of the flow |
| The README's example and the command that `CONTRIBUTING.md` gives, which no test reads | Each run once as written before the change lands | A name is changed, the two still give the old one, and every test passes |
| A large board that never came to its end: the cases of `test/nonfunctional/boards/work-board/kind.test.js` measure a board's time once it is made, and a time limit given to a case ends no code that does not give way | The bounded rounds of the reckoning ([`plan.md`, Risks & edge cases](plan.md#risks--edge-cases)); the 15 minutes the workflow gives each job (`.github/workflows/ci.yml`) | On a machine the set hangs and names no case; in continuous integration the job is ended, and no case is named |

## 8. The plan's assumptions and follow-ups, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed.

- **A1, the template at commit `0edc08d` is the board this unit ports: held.** The template has not changed since.
- **A2, the data's fields have the forms the generator writes: held** for the 16 boards at hand, each of which makes a
  valid tree; the reading was widened for no field.
- **A3, the copies carry no name the organization's rule on internal names lists: held**, by the wording scan and by the
  comparison with the skill's files ([`final-implementation.md`](final-implementation.md#measurements)).
- **A4, each expected document can be drawn and read through in a browser: held** for the three, the largest a page of
  638 KB ([`final-implementation.md`](final-implementation.md#the-read-through)).
- **A5, the skill's HTML board of the same data can be made, for the read-through to compare: held** for the two copies.

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) stand in section 6, each still open. The build adds three
to them: the reckoning of a loop of waits, the lines that show an untitled Row by its number, and an address whose dots
are written percent-encoded.

[i1]: https://github.com/SpartanLaboratories/.dashboards/issues/1
[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i10]: https://github.com/SpartanLaboratories/.dashboards/issues/10
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i15]: https://github.com/SpartanLaboratories/.dashboards/issues/15
[i16]: https://github.com/SpartanLaboratories/.dashboards/issues/16
[i18]: https://github.com/SpartanLaboratories/.dashboards/issues/18
[i19]: https://github.com/SpartanLaboratories/.dashboards/issues/19
[i22]: https://github.com/SpartanLaboratories/.dashboards/issues/22
[i25]: https://github.com/SpartanLaboratories/.dashboards/issues/25
[i26]: https://github.com/SpartanLaboratories/.dashboards/issues/26
[i29]: https://github.com/SpartanLaboratories/.dashboards/issues/29
[i40]: https://github.com/SpartanLaboratories/.dashboards/issues/40
[i41]: https://github.com/SpartanLaboratories/.dashboards/issues/41
[i42]: https://github.com/SpartanLaboratories/.dashboards/issues/42
[i43]: https://github.com/SpartanLaboratories/.dashboards/issues/43
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[pr46]: https://github.com/SpartanLaboratories/.dashboards/pull/46
