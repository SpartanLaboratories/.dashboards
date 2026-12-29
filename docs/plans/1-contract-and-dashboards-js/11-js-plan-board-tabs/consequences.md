# Issue #11 — The issue and tracking boards in JavaScript: the remaining Tabs (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#11][i11], unit `js-plan-board-tabs` of
  [`../architecture.md`](../architecture.md#11-decomposition), the eighth unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `2b0dec3`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what is
  taken from and given to each unit, [What cannot be tested automatically](plan.md#what-cannot-be-tested-automatically)
  for what a person reads, [Documentation impact](plan.md#documentation-impact) for the edits to the landed records, and
  [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order); and
  [`final-implementation.md`](final-implementation.md) for what was built and measured, and where it departs from the
  plan.

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag or
release is made. The package gains no exported name, no exported path, no script and no dependency. What a consumer sees
change is a value: the third kind of `boardKinds` makes a larger document of the same data, and checks fields that it
read past, so a file that holds one of them in another form is refused where it was drawn. None of the 112 files at hand
that was drawn is refused now ([`final-implementation.md`, The kind over real
data](final-implementation.md#the-kind-over-real-data); [`plan.md`, Public surface](plan.md#public-surface)).

The contract's schemas, colours and vocabulary do not change. Its fixtures gain two boards with an expected document
each, and its sixteen other documents of this kind grow by the new Tabs, no key they held changed. Its README names nine
more forms of selection key, which the schema takes as it stands. They are Experimental, as the contract is.

## 2. Blast radius in this repository

- **Moved up in `dashboards-js/src/`:** what a tracking board's runs draw alike with the two work boards leaves
  `boards/runs/` and `boards/work-board/` for `boards/`. `run.js`, `clock.js` and `flow.js` move whole; `run-record.js`,
  `landed-runs.js`, `waits.js` and `run-entries.js` are made of parts of `runs/read.js`, `work-board/record.js`,
  `runs/waits.js` and `runs/inspector.js` ([`plan.md`, What moves up](plan.md#what-moves-up)).
- **New in `dashboards-js/src/`:** twenty modules of the kind, in `boards/plan-board/`, beside the twenty-three that
  stand ([`plan.md`, Modules](plan.md#modules)); and `boards/runs/items.js`, the small records the work boards hand to
  what moved.
- **Changed in `dashboards-js/src/`:** `boards/types.js` and `boards/reading.js`, each with new names and none taken
  away; the modules that `boards/runs/` keeps, `context.js`, `forest.js`, `row.js`, `tiles.js` and `tree.js` aside;
  `kind.js`, `record.js` and `runs.js` of `boards/work-board/`; `kind.js`, `record.js`, `places.js` and
  `repositories.js` of `boards/org-work-board/`; and, of the kind, `types.js`, `read.js`, `read-run.js`, `states.js`,
  `references.js`, `standing.js`, `tiles.js`, `design.js`, `row-parts.js`, `legends.js`, `inspector.js` and `kind.js`.
- **In `contract/fixtures/`:** two boards are new, `2-page-reader` and `3-parts-form`, with their expected documents;
  nine of the sixteen gain values, for which their revisions in the index change; and the sixteen expected documents are
  written anew ([`plan.md`, The fixture boards](plan.md#the-fixture-boards)).
- **In `dashboards-js/test/`:** thirty-three test files are new, twenty-five in the component set, seven in the
  deterministic and one in the gating set, `folders.test.js`, which holds which folder may import from which. Three move
  with their modules. The cases that read a shared part through a work board stay with that board ([`plan.md`, Test
  files](plan.md#test-files)).
- **Changed elsewhere:** `README.md`, `CHANGELOG.md`, `contract/README.md`, and `CONTRIBUTING.md`, by two sentences:
  which test holds which folder of `src/boards/` may import from which; and when the reading of an expected document in
  a browser may wait, and until when, with what is done in its place. The records of
  [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md), [#8](../8-js-work-board/consequences.md),
  [#9](../9-js-org-work-board/consequences.md) and [#10](../10-js-plan-board-core/consequences.md) take dated notes and
  closed marks (sections 5 and 6).
- **Not changed:** the five fixture work boards and their expected documents, byte for byte, by which the move is held;
  `package.json`, the lock file, `tsconfig.json`, `src/index.js`, `src/elements/`, `src/kinds/`, `src/preview/`,
  `src/cli/`, `bin/`, the contract's schemas, colours and vocabulary, and the workflows; and
  [`../architecture.md`](../architecture.md), whose words on the kinds stay true ([`plan.md`, Not changed, and
  why](plan.md#not-changed-and-why)).
- **What takes the new documents with no edit:** the contract's test of its fixtures, which goes by the fixture boards'
  index; the entry point's, the validation's and the preview's tests, which walk the folder of expected documents; and
  `write-expected.js`, which writes the documents of every kind the registry ships.
- **What a later change must do.** A module of `src/boards/` makes part of as many as twenty-three expected documents,
  of three kinds, and seven more of them than before are such modules. A change to one that alters what it gives fails
  the deterministic set until `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them anew;
  the difference is then read on every kind of board it reaches, in the diff and in the preview, before it is committed.
  A display that is added says so in three places beside its module: its Tab in `kind.js` or `as-built-tab.js`, its
  entries in `inspector.js`, and its Legends in `legends.js`; and in two gating cases, on the Tabs and on the Legends,
  which name the displays they go over. The case on the inspector fails by itself where an entry is forgotten; that on
  Legends goes over a new display only once it is named there.
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`.
- **Time and size.** The eighteen documents come to 17.07 MB, the sixteen that stood to nearly twice what they were, the
  largest 3.2 MB, and four tests go over every one. The suite takes 148 s on the machine of the build, where the
  baseline's takes 75 s; most of what is more is the case that damages the data at every place, by itself 98 s where it
  took 41 s ([`final-implementation.md`, Measurements](final-implementation.md#measurements)). Under continuous
  integration that is some 2.5 minutes on Linux and 4.5 on Windows, reckoned from the baseline's runs there, of the 15 a
  job is given ([`plan.md`, The expected documents](plan.md#the-expected-documents)).
- **Continuous integration:** the workflows do not change; both runs keep their check names and run the new tests.
- **What goes stale:** the state boards under `docs/dashboards/`, which draw the issue board's other Tabs as planned,
  and name `runs/run.js`, `runs/clock.js`, `runs/flow.js` and the parts that leave the other modules at their old
  places, until they are refreshed at the landing (section 6). The boards' files under
  `docs/plans/1-contract-and-dashboards-js/` are generated, and committed apart from the change.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js) and
  [§11](../architecture.md#11-decomposition)), the README, `contract/README.md`, and `CONTRIBUTING.md` for where a
  kind's code and what two kinds share stand.

## 3. Adoption

- **The repository work board and the org work board** take the landed runs side by side, the runs on one clock, the
  figure of issues filed and landed, what waits on what, and the inspector's entries of a run and of a day from
  `src/boards/` in this change. No copy of a moved part stays in `src/boards/runs/` or `src/boards/work-board/`, and no
  module there gives one on from its old place. What differs between a work board and a tracking board, the words, how a
  review reads, what is closed, each hands over as a setting or in a small record.
- **The two Tabs that stand** keep every key, word and tone. They share with the new displays the states' tables, the
  Legends by name, the marks of a Row's Cell and the parts of the inspector's entries, each of which stays one function.
- **The HTML board's own renderer**, `templates/work/dashboard.html` of the dashboards skill, works straight from the
  same `plan.json` and stays as it is, as do the scripts that write that file and their check. The design moves the
  data's rules into this package with F2 and makes the HTML board from the kind's document with F4
  ([§11](../architecture.md#11-decomposition)); until then two copies of the words stand (section 7).
- **`src/preview/`** draws the eighteen documents as it stands. No kind gave it a Badge or a Panel in the footer before,
  nor an issue's board an Orbit or a Switch.

## 4. Sibling units

Seven siblings have landed, [#4][i4] to [#10][i10], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. What passes at each seam is in [`plan.md`](plan.md#interfaces-with-sibling-units);
what binds each later unit:

- **[#12][i12] `js-tooling`:** `elements` runs the kind with no edit and makes a larger document of the same file. The
  kind now checks nearly every block of an issue board's data, so the boards of the organization's other repositories
  that this command meets are the first test of the forms that no file at hand shows (section 7).
- **[#13][i13] `js-first-release`:** the release ships the issue board complete but for its Tab Source, and the README
  and the CHANGELOG as this unit leaves them. The nine forms of selection key and the two fixture boards are part of the
  first contract that is published. **It waits for one thing of this unit:** the reading of the eighteen expected
  documents in a browser, which is owed until then and no longer (section 6). **Noted 2026-12-29 ([issue 13][i13]):**
  the reading is done, but for what section 6 names.
- **[#15][i15] `kotlin-elements`:** eighteen documents of this kind to read and to write back alike, with shapes that no
  expected document held before: a Badge; Tabs inside a Tab; an Orbit with an empty track; ShareBars inside Disclosures
  inside a Switch; Cards in a grid of columns joined by Arrows of two tones; and a Panel in the footer.
- **[#16][i16] `kotlin-view-state`:** nine more forms of selection key; a choice of several keys at once, a Cell's with
  its Row and its stage, a folder's and a file's with their Rows; Tabs in Tabs, each list with a choice of its own; and
  a Switch in one Tab of an issue's board. An entry stands in several Tabs of a filter under keys of its own, all of one
  subject, so a choice marks it in each.
- **[#17][i17] `kotlin-board-source`:** nothing it must honour changes: the kind reads its first document alone, and a
  tracking board's data holds what its units' boards mirror of their runs.
- **[#18][i18] `kotlin-work-board` and [#19][i19] `kotlin-org-work-board`:** the five expected documents stay the same
  to the byte. The JavaScript they are written to stands in part in `src/boards/` now, and what those modules take is a
  small record of a run and no Row of a work board: the Kotlin code that both boards and [#21][i21] share has its cut
  there.
- **[#20][i20] `kotlin-plan-board-core`:** the sixteen documents it is held to have grown by Tabs that are [#21][i21]'s,
  and two more join them. Until #21 lands it can equal them in the header, Design, Timeline, their entries of the
  inspector and the last two parts of the footer alone, so its comparison names what is still to come.
- **[#21][i21] `kotlin-plan-board-tabs`:** its document equals the eighteen expected documents, element for element.
  What those rest on is stated in the plan and binds it: the data read, and what is refused where ([The data
  read](plan.md#the-data-read)); every key, with what a class is known by ([Keys and
  selection](plan.md#keys-and-selection)); the orders, by code units, by moment and by lines; the sums and shares in
  whole numbers; how far the consequences are reconciled and what a removal comes to ([What the consequences come
  to](plan.md#what-the-consequences-come-to)); the folders drawn as one ([The lines by
  folder](plan.md#the-lines-by-folder)); the columns of Landing Order and the longest chain of waits ([The Tab Landing
  Order](plan.md#the-tab-landing-order)). Where the build reads otherwise than the plan's words, the record binds it:
  where a gap's evidence is cut ([D12](final-implementation.md#d12-where-a-gaps-evidence-is-cut)), what the number of an
  entry counts ([D13](final-implementation.md#d13-what-the-number-of-an-entry-counts)), and when Run record and the
  caption on a loop stand ([D16](final-implementation.md#d16-sentences-of-the-plan-that-say-it-shorter)). What no
  document shows it takes from [the list](plan.md#what-the-eighteen-show-between-them) and the component cases.
- **[#22][i22] `kotlin-desktop-workspace` and [#29][i29] `compose-web-app`:** a fixture boards' index with twenty-three
  boards, five of them live copies. The two new ones are among those that `60-one-reader` of `other-owner/example-plans`
  opens, so its first and fourth unit now lead to a board. The Context opens the work board of its repository by a key,
  and its state board as a file.
- **[#25][i25] and [#26][i26]**, the Compose renderer: what this board leaves to a renderer is listed in
  [`plan.md`](plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise): the Arrows of Landing
  Order, the Cells of one stage under its head, the width a drawing takes, and what stands open after the first drawing.
- **The design's follow-up F7** has this board's Source Tab already (section 6).

## 5. Neighbouring issues

- **[#1][i1]**, the tracking issue: #11 is the eighth of its units, #4 to #13, which land in that order.
- **[#5][i5]**, closed: the contract. Its record takes two notes: two more fixture boards, and the keys of the other
  Tabs, which are held in the same way.
- **[#6][i6]**, closed: the elements and the registry. A note in its record says that these Tabs join the third kind and
  register none of their own.
- **[#7][i7]**, closed: the preview. Its record needs no note.
- **[#8][i8] and [#9][i9]**, closed: the two work boards. Notes in their records say what moved up for a tracking
  board's units, and that a name of the data that may hold any character enters a key through `keyPart`.
- **[#10][i10]**, closed: the board itself. This change closes two of its follow-ups (section 6) and one of its known
  gaps (section 7), and its record takes notes on what else moved up, on the documents that grew and on its fixture
  boards.
- **[#40][i40]**, open, a file's path that names a drive: an address of the repository's two boards that climbs to its
  root and goes on with a drive gives an `openFile` such a path, as elsewhere on this board today. The repair is the
  pattern's and reaches the Context with no edit.
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: the kind does not call `validate`, and each of its documents holds a key once, however the data
  names things.
- **[#43][i43]**, open, a question on the design, whether a repository keeps its boards' data without the drawn boards:
  the Context opens the repository's work board by its key and would stand; its state board opens a drawn file, and
  would need what that issue puts in its place.
- **[#49][i49]**, open, a repository named in another letter case: the new displays compare names through the shared
  functions, so a repair of these reaches them.
- **[#50][i50]**, open, the caption under a figure of issues filed and landed: the figure of a tracking board's units
  says which day its lines stop at, the board's own or a later one recorded, and so is true. The caption is a setting
  from now on, and the work boards' stands in one place, `ISSUE_FLOW` of `src/boards/runs/items.js` (section 6).
- **[#52][i52], [#53][i53] and [#54][i54]**, open, three defects of the two work boards: none arises in what this unit
  draws, and none changes with what moves. A tracking board reads each review by the table of this kind.
- **[#55][i55]**, open, the work outside a tracking board that a unit waits for: a roadmap that names such work is still
  refused, so it has none of the new Tabs either. Beside it, and named by no issue, stands a unit's need of a unit that
  is not filed yet, `needs[].from` as `{ "unit": n }`, a form that the dashboards skill takes until the unit is filed
  and this kind refuses in the same way: one of the 112 files at hand, a roadmap of another checkout, is refused for it,
  at five places.
- **Outside this repository**, two things bear on this unit, and neither holds it up:
  - The dashboards skill's guidance (`GUIDANCE.md` §11) names the kinds of this package as one more place where a change
    to what a board shows, or to how it derives it, is made, as the design has it
    ([§8.8](../architecture.md#88-the-organizations-rules)). From the landing on, that holds of every Tab of an issue's
    or a tracking issue's board but Source.
  - The organization's vocabulary has gained two terms since the contract took its pinned copy: the **PartitionBar**,
    one bar of nested parts, and the **ToggleButton**, a button that stays pressed. The template draws the lines by
    folder with both. The contract has no element for either (section 6).

## 6. Follow-ups

**Closed by this change:**

| Follow-up of | What it was | How |
|---|---|---|
| [#8](../8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves), [#9](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves) | The fixture boards of the later kinds, with their expected documents | This kind's stand whole, and two more join |
| [#10](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) | The board's other Tabs and its Context | Drawn, in the eighteen expected documents |
| [#10](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) | The cases of real data that none of the sixteen fixture boards shows | `2-page-reader` and `3-parts-form` show each of the seventeen, held at its element by a gating case |

**Left by this unit:**

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **The PartitionBar and the ToggleButton as elements of the contract**: the pinned copy of the vocabulary brought up to the organization's, a form for one bar of nested parts and one for a button that stays pressed, with their constructors, their check and their drawing in the preview | The contract with `src/elements/` and `src/preview/`, as a change of its own; then the lines by folder in this kind, the first display that would take them, and [#15][i15] and the renderers, [#25][i25] and [#26][i26], in the same way | The folders of a change seen at all their levels at once, and its kinds of file counted in or out one by one, as on the HTML board; until then a ShareBar stands per level, inside Disclosures, and one Switch counts the generated boards |
| The same Tabs in Kotlin | [#21][i21] | The board made where no JavaScript runs, held to the same documents |
| This board's Source Tab, its data file as text and its plan's documents as markup, once the Source Tab's form as elements is settled for every board | The design's follow-up F7 | The one Tab of the skill's board that no unit draws |
| The work outside a tracking board that a unit waits for ([#55][i55]), and with it a unit's need of a unit that is not filed yet, which the skill's data names as `{ "unit": n }` | This repository, a change of its own: the reading of both, what a unit waits for, a case on a fixture board and its expected document; then [#20][i20] and [#21][i21] in the same way | Such a roadmap's board is drawn, Landing Order with it |
| The caption of the two work boards' figure of days ([#50][i50]) | This repository, a change of its own, of one line in `src/boards/runs/items.js`, and the two boards' expected documents | The caption is true where an issue was filed or landed after the board's day |
| A press on a step of a StepBar, and an anchor on `openFile`: [#10's two](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) on the contract. The stages of How it was built and the references of these Tabs would take them too | The contract first, as that record has it | A step leads to its record, and a reference lands on its section |
| What an element holds, copied once: [#10's follow-up](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) on `src/elements/build.js` weighs more with documents twice as large | This repository, a change of its own in `src/elements/` | The cases that damage data and make large boards take less time, and no document changes |
| The words and rules of this board from one source, for the skill's scripts and templates and for this kind | The design's follow-ups F2 to F4 | The two copies end (section 7) |
| **Closed** ([issue 13][i13]) for the public repositories, whose issue boards are run; the one form refused is [issue 62][i62]. The private repositories' boards are [#13's follow-up](../13-js-first-release/consequences.md#6-follow-ups). **Noted 2026-12-29 ([issue 12][i12]):** run on the boards at hand; the rest stays open. The kind run on the issue boards of the organization's other repositories | [#12][i12], whose `elements` command makes the document of any data file it is given | The forms of the new fields shown on more files (section 7) |
| **Closed** ([issue 13][i13]): both runs of [pull request 58][pr58] passed. Both runs of continuous integration on the change's pull request, on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The first run of this change on Windows, and on Node 22.12.0, the package's floor, on either system: every test set, the documents' bytes shown alike on both, and the boards of a stated time made inside it there |
| **Closed** ([issue 13][i13]): every picture of the pages looked at, each beside its HTML board, and each defect has an issue of its own. What stands right of 1,280 px was compared as text, and the HTML boards' inspector was not opened ([the readings, and what they did not see](../13-js-first-release/final-implementation.md#the-readings-in-a-browser)). The eighteen expected documents drawn by the preview and read whole in a browser, each beside the HTML board of its data ([`plan.md`, The expected documents](plan.md#the-expected-documents)). `CONTRIBUTING.md` lets the reading wait where no browser is at hand, and no longer than this | This repository, by hand, before the package's first release, [#13][i13], at the latest | How the new Tabs look and read when they are drawn, and what assumptions A5 and A7 rest on (section 8) |
| The repository's state boards, which draw these Tabs as planned and name the moved modules at their old places | The landing, which refreshes them | The state boards show the kind whole and the code where it stands |
| A component case for each of three things that none holds (section 7): a gap's evidence with two `:`; the place of an entry behind one that is `null`, which is to be the data's own; and the four rules of code that stood before, which the expected documents alone hold | This repository, with the next change of `footprint.js`, of `impact.js` or of a shared module | Each rule fails a case that names it, from which the Kotlin kind can be written |
| **Noted 2026-12-29 ([issue 69][i69]):** words that still say `yet` on a board that is over, or of a dropped unit ([issue 74][i74]): here those of a Row's entry, its consequences and the Context | This repository, a change of its own, with [#10's share](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves); then [#20][i20] and [#21][i21] in the same way | A board that is over, or a dropped unit, names nothing as still to come |

## 7. Known gaps

What the plan accepts as the board's own limits is in its [Risks & edge cases](plan.md#risks--edge-cases). The gaps that
[#10's record](../10-js-plan-board-core/consequences.md#7-known-gaps) names hold of the new Tabs too, but for two: the
review that a finished fix answered and the cases of real data below its table, which `3-parts-form` and `2-page-reader`
show. Those below are this unit's own, or weigh more with it.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| What no fixture board shows, which the plan lists ([What the eighteen show between them](plan.md#what-the-eighteen-show-between-them)): the two languages may draw it differently | The component cases of each language's kind ([`plan.md`, Test plan](plan.md#test-plan)) | One real board is drawn differently in the two languages, while both equal every expected document |
| What real boards reach and the fixture boards do not. Of the kind as it landed, the twelve files that #10's record compares reach nothing more than the eighteen, and of the new modules fifteen blocks; the other files at hand, the skill's cases of its own checks and the boards of other checkouts among them, reach 113 blocks more of the whole kind, most of them what stands where a field is left out ([`final-implementation.md`](final-implementation.md#the-code-that-only-real-boards-reach)) | For each block a component case that fails with another value in it, and the kind's run over every file at hand, once; in JavaScript alone | The Kotlin kind draws such a form of real data in another way, while both equal every expected document |
| Faulty data: no document of the contract holds what a kind gives for it, its rule ids and places among it | The component cases of the readers and the case that damages the data at every place, in JavaScript alone | The Kotlin kind draws a board that this one refuses, and every test of both passes |
| Forms of the data that no file at hand holds: a dump whose classes moved, or one with no path; a thing the data names twice; a phase or a kind of file by a name that every object answers to, such as `constructor`; a kind of file or of new class by another name; a name of a module, a note or a kind with white space, `/` or `#` in it. The readers take each as the skill's template and scripts have it, and [the plan](plan.md#the-data-read) says how each is drawn | The component cases; the case that damages the data, which names an entry of each list twice and puts such a name at every place; and board `11-record-form`, whose values are made up | A real file writes the field in another form, and its board is refused |
| One value of another form refuses the whole board, in many more fields than before, those of a unit's own run and tests among them | The problem names the field, its rule and its place; the kind is run over every file at hand before a document is written | One unit's test class holds its count as text, and the tracking board makes no document, though its HTML still draws |
| A unit that waits for work outside its board ([#55][i55]), or needs a unit that is not filed yet, refuses the whole board | The problem names the rule and the place | Such a roadmap's board makes no document, though its HTML board draws |
| That no key of a landed document is lost: no test holds it, since the documents are written anew with the code | A comparison with the baseline's documents, none of whose 29,379 keys is lost; from the landing on, the deterministic cases on keys that stay while the data grows, for the changes they make | A key goes with a later change, a viewer's open Disclosure or choice is lost, and every test passes |
| **Noted 2026-12-29 ([issue 13][i13]):** the reading is no longer owed. **Noted 2026-12-29 ([issue 69][i69]):** they now differ where the kind says what the data does, each listed in [the plan](plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise) ([what was built](../../69-board-words/final-implementation.md)). The skill's template and this kind say the same words, and no test ties the two, over nine more displays | The template compared once more with the kind as built, on 2026-12-29, and the reading in a browser beside the HTML board of the same data, still owed (section 6); from the landing on, the clause in the skill's guidance (section 5) | A word changes in the template, and the HTML board and the document name one thing differently |
| An expected document is the code's own output, so a wrong word in it is held as right | Its read-through as text before it is committed, against the plan's tables; the component cases, whose values are written by hand | A wrong caption stands in the document the code makes and in the expected one alike, and every test passes |
| A document has no bound on its size. An entry stands under each selection of a filter, and a folder on both sides of a Switch, so a board grows by more than its data | The sizes, measured once; three large boards, of 1,000 test classes and 40 stages by 200 Rows, of 5,000 folders, and of 100 units, made inside a stated time | A board of some thousand test classes makes a document of 25 MB without white space, which a reader takes long to load |
| **Noted 2026-12-29 ([issue 13][i13]):** the pictures of all eighteen are looked at since, in part as section 6 says; no test set has one still. How the new Tabs look when they are drawn: no expected document of this change has been read in a browser, and no test set and no run of continuous integration has one. As text, the new Tabs and the Context were read line by line on boards 17 and 18, and on boards 5 to 16 every line that no board read before holds; on boards 1 to 4 in part, on 2 and 3 only what the kind words itself, and not the prose and the names that their data brings; and of the two new boards' Tabs Design and Timeline the elements of the seventeen cases alone | What the preview writes for each element, held by its own tests; the reading in a browser of section 6 | A Tab holds every word and cannot be read with ease, a bar too short for its text or a grid too wide for the page, and every test passes |
| A reading of the data that is slower and gives the same document: the classes or the lines by folder worked out anew at each use, the classes of a Row or the Rows of a folder searched for ([`final-implementation.md`](final-implementation.md#what-the-checks-of-s12-filled)) | Three large boards made inside a stated time. It is seen where a walk over a board's waits forgets what it has found, or the Rows of the folders are worked out anew at each use. **The case on 1,000 test classes sees none of the slower readings that were tried**: it fails by its limit alone, for a board that takes ten times as long. The cost of the others, seconds at these sizes, was timed once | A board of a thousand test classes takes 6 s to make where it takes 3, and every test passes |
| The time of a tracking board whose units wait for one another in one long chain: the entry of each unit reads the waits of the whole board anew, so the time grows faster than the square of the units ([`final-implementation.md`, Measurements](final-implementation.md#measurements)) | The board of 100 units, a chain of 99 waits, made inside a stated time; the largest tracking board at hand has 21 units, which take less than 0.1 s | A board of 400 units in one chain takes 12 to 13 s to make, and every test passes |
| The Legends of the Tabs Timeline and Run record on any board: the gating case on Legends leaves both out, the first since its walk does not know the looks of the Tiles and of their bars ([D10](final-implementation.md#d10-the-gating-case-on-the-legends-does-not-go-over-the-tab-timeline)), the second as none stands over the same displays of the work boards | Component cases. Of Timeline: `draws the Tab's parts`, `sums each kind of work, a fix by its route` and `draws a line per visit and explains its words` of `plan-board/timeline-tab.test.js`, the four on the Tiles of `plan-board/tiles.test.js`, and `explains the Tracers` of `plan-board/legends.test.js`. Of Run record: `explains the verdicts of the table it is handed` of `landed-runs.test.js`, `explains what it drew alone` of `clock.test.js`, `explains the lines, the band and the points, and lists every day` of `flow.test.js`, and, on the table a tracking board hands over, `reads a review left running on a run that landed as one with no verdict` of `plan-board/record-tab.test.js` | A look of either Tab has no entry in its Legend on one kind of board, and every test passes |
| Where a gap's evidence is cut, for a reference with two `:`, such as `Foo.kt:12:5`, and for a code span with a `:` behind it: the case on that evidence has one `:` alone. The code span keeps its opening backtick, so its file is not found and it is placed in the folder that holds the board's own documents, as on the HTML board ([D12](final-implementation.md#d12-where-a-gaps-evidence-is-cut)) | The template's own expression, taken over as it stands | The Kotlin kind, or a later change, cuts at the last `:`; a Row loses a file of the change, and every test passes. 31 references of two boards at hand are placed so today, on the HTML board alike |
| The place of an entry of a list that stands behind one that is `null`: it is numbered, and an entry of the consequences is found by its address, as if the `null` were not there ([D13](final-implementation.md#d13-what-the-number-of-an-entry-counts)) | None of the 112 files at hand holds a `null` in one of these lists | A change of the consequences names the entry after the one it is about, and every test passes |
| Four rules of code that stood before this change, which no component case holds: that the visits of a clock are put in the order of their starts before its stretches are joined (`clock.js`); the key `…/commits` of a Row's entry, and the keys of the lines under its `depends on` (`plan-board/row-entry.js`); and the key of a visit's Cell `Time` (`run-entries.js`) | The expected documents, which fail with each of them changed | The Kotlin kind breaks one, and the difference in a whole document is all that says so |
| That no module of `src/boards/` gives on what it imports, in the forms that the gating case on the folders does not find: a later name of one statement, a member of a member, a name taken out of a namespace by a pattern, and a name given on by a longer way ([D14](final-implementation.md#d14-what-the-case-on-a-name-given-on-finds)) | Nothing in the tree has one of these forms | A name has two places that it is imported from, and every test passes |
| The README's example, which no test reads | Its run once as written | A Tab is renamed, the example still gives the old name, and every test passes |

## 8. The plan's assumptions

How each of [`plan.md`'s assumptions](plan.md#assumptions) stands with the build. **None has failed.** Two rest on the
reading in a browser, which is still owed (section 6). **Noted 2026-12-29 ([issue 13][i13]):** the
reading is made: A5 does not hold as the preview draws it, and A7 holds.

- **A1, the displays ported are the template's at the skill's commit `a19ecab`: holds.** No later commit touches the
  template. The two later commits of the skill change its scripts and rules alone, and bring the data no field and no
  form that this kind does not read ([`final-implementation.md`, The kind over real
  data](final-implementation.md#the-kind-over-real-data)). A change of the template after 2026-12-29 is a change of its
  own here, and until it is made the two boards differ there (section 7).
- **A2, the data's fields have the forms the skill's scripts write: holds for the 112 files at hand.** 110 make a board,
  and the two others are refused as at the baseline. A file of a real board that is refused, though its HTML board
  draws, would show it wrong: the reading is then corrected, and a case holds the form.
- **A3, a set of Tabs stands for each filter: stands.** The sizes are what the plan reckoned, 17.07 MB for the eighteen
  and 3.2 MB for the largest, and the tests go over them inside their time. If the first applications find the size a
  burden to a reader, the filter's other Tabs hold lines that choose, and `all` the whole.
- **A4, the notes, the modules and the kinds of file are ordered by their names: stands.** If a board's reader needs
  another order, the data gives a list.
- **A5, one Bar per unit says what the template's steps and points say: not shown yet.** The words and figures of the
  Bars were read as text; whether the growth of the classes over the units is seen from them, the reading in a browser
  shows. If it is not, a drawing on a canvas is added beside them. **Noted 2026-12-29 ([issue 13][i13]):** it does not
  hold as the preview draws it, [issue 67][i67]: the figures tell the growth, the Bars do not.
- **A6, a tone tells a blocker that has not landed: stands.** The two Arrows have a tone and an entry in the Legend
  each. If a renderer cannot tell them apart, or the contract gives a mark a state, the Arrows take the state.
- **A7, a ShareBar per level of folders says what one bar of nested parts says: not shown yet.** The reading in a
  browser of a real change's lines is the first to show whether a reader needs all levels at once. If so, the follow-up
  on the PartitionBar comes before the first release. **Noted 2026-12-29 ([issue 13][i13]):** it holds: no reader
  needed all folder levels at once, so no PartitionBar comes before the release.
- **A8, a class, an entry of the consequences, a stage and a file can each be a subject with no change to the contract:
  holds.** The expected documents hold a subject of each of the nine new forms, and pass the contract's own tests with
  its schemas unchanged.
- **A9, eighteen fixture boards are enough: holds.** The gating case on states finds every entry; no block of the kind
  as it landed is run by the twelve files and not by the eighteen; and a component case holds each block that other data
  reaches alone. If a further case turns up, a board gains the value, with no code to change.
- **A10, the work boards' displays do not change: holds.** Their five expected documents are the same to the byte.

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
[i17]: https://github.com/SpartanLaboratories/.dashboards/issues/17
[i18]: https://github.com/SpartanLaboratories/.dashboards/issues/18
[i19]: https://github.com/SpartanLaboratories/.dashboards/issues/19
[i20]: https://github.com/SpartanLaboratories/.dashboards/issues/20
[i21]: https://github.com/SpartanLaboratories/.dashboards/issues/21
[i22]: https://github.com/SpartanLaboratories/.dashboards/issues/22
[i25]: https://github.com/SpartanLaboratories/.dashboards/issues/25
[i26]: https://github.com/SpartanLaboratories/.dashboards/issues/26
[i29]: https://github.com/SpartanLaboratories/.dashboards/issues/29
[i40]: https://github.com/SpartanLaboratories/.dashboards/issues/40
[i41]: https://github.com/SpartanLaboratories/.dashboards/issues/41
[i42]: https://github.com/SpartanLaboratories/.dashboards/issues/42
[i43]: https://github.com/SpartanLaboratories/.dashboards/issues/43
[i49]: https://github.com/SpartanLaboratories/.dashboards/issues/49
[i50]: https://github.com/SpartanLaboratories/.dashboards/issues/50
[i52]: https://github.com/SpartanLaboratories/.dashboards/issues/52
[i53]: https://github.com/SpartanLaboratories/.dashboards/issues/53
[i54]: https://github.com/SpartanLaboratories/.dashboards/issues/54
[i55]: https://github.com/SpartanLaboratories/.dashboards/issues/55
[i62]: https://github.com/SpartanLaboratories/.dashboards/issues/62
[i67]: https://github.com/SpartanLaboratories/.dashboards/issues/67
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[i74]: https://github.com/SpartanLaboratories/.dashboards/issues/74
[pr58]: https://github.com/SpartanLaboratories/.dashboards/pull/58
