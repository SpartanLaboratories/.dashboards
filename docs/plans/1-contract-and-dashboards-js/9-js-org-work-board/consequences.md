# Issue #9 — The org work board's JavaScript definition (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#9][i9], unit `js-org-work-board` of
  [`../architecture.md`](../architecture.md#11-decomposition), the sixth unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `0932371`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what is
  taken from and given to each unit, [What cannot be tested automatically](plan.md#what-cannot-be-tested-automatically)
  for what a person reads, [Documentation impact](plan.md#documentation-impact) for the edits to the design and to the
  landed records, and [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order). The build as made, its
  measurements and where it departs from the plan stand in [`final-implementation.md`](final-implementation.md).

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag
or release is made. The package gains no exported name, no exported path, no script and no dependency. What a consumer
sees change is a value: `boardKinds`, exported already, holds a second kind, so `boardKindOfDocument(boardKinds, data)`
finds the kind of an org work board's data where it found none ([`plan.md`, Public surface](plan.md#public-surface)).

The contract's schemas, colours and vocabulary do not change. Its fixtures gain two boards with an expected document
each, which every later reader, in either language, is held to, and its README names two more forms of selection key, a
repository's day and a repository's week, which the schema takes as it stands. They are Experimental, as the contract
is.

## 2. Blast radius in this repository

- **Moved in `dashboards-js/src/`:** ten modules of `boards/work-board/` go to a folder of their own, `boards/runs/`,
  which is no kind of board: `types.js`, `states.js`, `read.js`, `forest.js`, `row.js`, `run.js`, `flow.js`,
  `clock.js`, `waits.js` and `inspector.js`. Five stay and hold what only the repository work board says and arranges:
  `kind.js`, `header.js`, `runs.js`, `record.js` and `context.js` ([`plan.md`, Modules](plan.md#modules)). Outside
  `src/boards/` one file imports from that folder, `src/kinds/shipped.js`, and the file it names stays.
- **New in `dashboards-js/src/`:** four modules in `boards/runs/`, made of what stood in the five: `tree.js`,
  `tiles.js`, `systems.js` and `context.js`; and the nine of the new kind in `boards/org-work-board/`: `kind.js`,
  `types.js`, `read.js`, `places.js`, `header.js`, `repositories.js`, `weeks.js`, `record.js` and `context.js`.
- **Changed in `dashboards-js/src/`:** the modules that any board uses, `reading.js`, `calendar.js`, `links.js` and
  `parts.js`, each with new functions and none taken away; `kinds/shipped.js`, which registers the kind; and the header
  comment of `index.js`.
- **New in `contract/fixtures/`:** the data of two boards under `boards/`, at
  `example-owner/example-org/docs/plans/org-work-board/board.json` and
  `other-owner/example-org/docs/plans/org-work-board/board.json`; and the expected document of each at the same key
  under `expected/`.
- **In `dashboards-js/test/`:** nine test files and the models they share move with their modules to
  `component/boards/runs/`. Sixteen test files are new: twelve in the component set, and one each in the gating, the
  deterministic, the nonfunctional and the end-to-end set. Three new files are run by no set:
  `component/boards/org-work-board/models.js`, and a `support.js` in `deterministic/boards/` and in
  `nonfunctional/boards/`, which hold the helpers that both kinds' files use. The five files left in
  `component/boards/work-board/` keep the cases of what stays there, and three of them gain some. The component and the
  deterministic files of the four changed modules gain cases, `component/kinds/shipped.test.js` lists two kinds, and
  `gating/boards/work-board/kind.test.js` changes one import path ([`plan.md`, Test files](plan.md#test-files)).
- **Changed elsewhere:** `contract/fixtures/boards/index.json` (two repositories at its end) and `contract/README.md`;
  `README.md`, `CHANGELOG.md` and `CONTRIBUTING.md`; and [`../architecture.md`](../architecture.md), with four dated
  notes, and the records of [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md) and
  [#8](../8-js-work-board/consequences.md), with dated notes and closed marks (section 5).
- **Not changed:** the three fixture repository work boards and their expected documents, byte for byte, by which the
  move is held; `package.json`, the lock file, `tsconfig.json`, `src/elements/`, `src/preview/`, `src/cli/`, `bin/`, the
  registry's own code, the contract's schemas, colours and vocabulary, and the workflow.
- **What takes the new documents with no edit:** the contract's test of its fixtures, which goes by the boards' index;
  the entry point's, the validation's and the preview's tests, which walk the folder of expected documents; and
  `write-expected.js`, which writes the documents of every kind the registry ships.
- **What a later change must do.** A module of `src/boards/runs/` makes part of five expected documents, of two kinds.
  A change to one that alters what it gives fails the deterministic set until
  `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them anew; the difference is then read
  on both boards, in the diff and in the preview, before it is committed. What both boards draw is changed once, in
  `runs/`; what one of them alone says or arranges stands in that kind's folder.
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`.
- **Time.** The nonfunctional set damages a second board's data at each of its places and makes three large boards more,
  and the preview's tests draw two documents more ([`plan.md`, Risks & edge cases](plan.md#risks--edge-cases)).
- **Continuous integration:** the workflow does not change; both runs keep their check names and take in the new tests.
  What they have still to show is in section 6.
- **What goes stale:** the state boards under `docs/dashboards/`, which say that one kind is shipped, draw the org work
  board as planned, and name the ten moved modules at their old places, until they are refreshed at the landing
  (section 6). The boards' files under `docs/plans/1-contract-and-dashboards-js/` are generated, and committed with the
  documents.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js) and
  [§11](../architecture.md#11-decomposition)), the README, `CONTRIBUTING.md` and `contract/README.md`.

## 3. Adoption

- **The repository work board** takes every part it shares with the new kind from `src/boards/runs/` and `src/boards/`
  in this change. No copy of a moved part stays in its folder, and none is made in the org work board's: a run, a Row, a
  Tile, a clock and a day are each drawn by one module for both boards.
- **`boardAction` of `src/boards/links.js`**, which opens the board that a Row's address names, makes its key with the
  function the new `boardLink` uses, so a key is made in one place. The two functions stay apart: the one reads an
  address relative to the repository work board's page and falls back to a file of the board's own repository, the other
  reads a path in any repository and falls back to its page on GitHub.
- **The helpers of the first kind's deterministic and nonfunctional tests** move to a file that both kinds' tests
  import.
- **The HTML board's own renderer**, `templates/work/org-board.html` of the dashboards skill, works straight from the
  same `board.json` and stays as it is, as do the generator that writes that file and its check. The design moves the
  data's rules into this package with F2 and makes the HTML board from the kind's document with F4
  ([§11](../architecture.md#11-decomposition)); until then two copies of the words stand (section 7).
- **`src/preview/`** takes nothing from the kinds' code and draws the two new documents as it stands.

## 4. Sibling units

Five siblings have landed, [#4][i4] to [#8][i8], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. What passes at each seam is in
[`plan.md`](plan.md#interfaces-with-sibling-units); what binds each later unit:

- **[#10][i10] `js-plan-board-core` and [#11][i11] `js-plan-board-tabs`:**
  - What any board uses stands in `src/boards/`: the readers of names, times and objects under issue numbers, the
    reading of a document under one schema name or several, `boardLink`, `fileUrl` and `footerLines` among it. What the
    boards of runs share stands in `src/boards/runs/`. A part of `runs/` that a board of another sort needs moves up to
    `src/boards/`; it is not imported from there, and not copied.
  - A board of another repository opens by its key, and its page on GitHub stands in where its folder makes no key
    ([`plan.md`, Repositories, places and names](plan.md#repositories-places-and-names)).
  **Noted 2026-12-27 ([issue 10][i10]):** built so. What the kind needed of `src/boards/runs/` moved up to
  `src/boards/`: the looks, the reviews, the dependencies, the systems, a tracking issue's progress, the visits and the
  Tiles.
  **Noted 2026-12-28 ([issue 11][i11]):** what a tracking board's runs need moved up in the same way: a run's record,
  the landed runs, the clock, the figure of days, what waits on what.
- **[#12][i12] `js-tooling`:** `elements` has a second kind to run, found in the same way, and makes its document from
  the one file it is given.
- **[#13][i13] `js-first-release`:** the release ships two kinds, the repository work board first in the registry. The
  README's section on this kind is part of module 1's account. **Noted 2026-12-29 ([issue 13][i13]):** it ships
  three, the issue board among them.
- **[#15][i15] `kotlin-elements`:** two more documents to read and to write back alike.
- **[#16][i16] `kotlin-view-state`:** a week's Cell and a day's row each select a key of their own first, then their
  issues'. A repository's day and its week carry the repository in their key, so one date of two repositories is two
  selections. One issue is the subject of elements in several Tabs and in the inspector. An `openBoard` can name a board
  that no index lists, and what an application then does is that unit's to say (section 7).
- **[#17][i17] `kotlin-board-source`:** how this board follows the runs between two landings is settled there
  (section 6). The kind reads its first document and passes over any other, so what is chosen there changes no board
  made from one document.
- **[#18][i18] `kotlin-work-board`:** nothing it must honour changes, since its three expected documents stay the same
  to the byte. What [#19][i19] shares with it is what stands in `src/boards/runs/`. Its Kotlin, made from the start for
  the runs of several repositories, each issue given with its repository, serves both units as it is.
- **[#19][i19] `kotlin-org-work-board`:** its document equals the two expected documents, element for element. What they
  rest on is stated in the plan and binds it: the escaping of an address in `fileUrl`, segment by segment, as
  `encodeURIComponent` has it; the ISO week in whole numbers; the day a landing counts on, which in a repository's
  figure is the day its date begins with and in the weeks its day in UTC; the days of the clock in UTC; the order of the
  repositories, of the issues in `Blocking` and of the inspector's entries; stable sorts
  ([`plan.md`, What every board shares](plan.md#what-every-board-shares),
  [What the boards of runs share](plan.md#what-the-boards-of-runs-share) and
  [The Tab Run record](plan.md#the-tab-run-record)). The data it refuses is the data this kind refuses
  ([`plan.md`, The data read](plan.md#the-data-read)), which no document of the contract shows (section 7).
- **[#22][i22] `kotlin-desktop-workspace`:** the titles open boards by their keys, which its index holds where the
  machine has the repository's checkout. For an issue board that GitHub does not hold yet, that checkout is the one
  place it can be opened from.
- **[#25][i25] and [#26][i26]**, the Compose renderer: what this board leaves to a renderer is listed in
  [`plan.md`](plan.md#what-is-left-to-a-renderer-and-what-is-left-out). Three of its shapes are new to the contract's
  documents: a Panel that holds Panels; a small canvas in each of many Panels, 640 by 118; and a Row with a Cell for
  each week, as many as 520, and one for their total.
- **[#29][i29] `compose-web-app`:** a fixture boards' index with five boards to show, three of them live copies. Of the
  boards that these two open, that index lists two, the work boards of `example-owner/example-repo` and of
  `other-owner/.example-boards`; it lists no issue's board yet. **Noted 2026-12-27 ([issue 10][i10]):** it lists
  sixteen.
  **Noted 2026-12-28 ([issue 11][i11]):** it lists eighteen.
- **The design's follow-up F7** gains this board's Source Tab (section 6).

## 5. Neighbouring issues

- **[#5][i5]**, closed: the contract. This change dates two rows of its record: the fixture boards, which gain two, and
  its known gap on keys made from the data's own identities, which holds of this board's.
- **[#6][i6]**, closed: the elements and the registry. A dated note in its record says that this kind joins the registry
  as that record has it.
- **[#7][i7]**, closed: the preview. Its record needs no note.
- **[#8][i8]**, closed: the repository work board. This change closes two follow-ups of its record, both runs of
  continuous integration on its [pull request][pr48] and the refresh of the state boards, and dates two more; and it
  puts right, by a dated note, what that record says of the day on which the cumulative flow counts a landing. Two of
  its follow-ups stay open as they are: a Row with no title of its own, whose lines show its number alone, and the
  reckoning and drawing of a loop of waits. The displays they name are now in `src/boards/runs/`, but for the run
  record, and are drawn on both boards, so each is settled for both at once.
- **[#1][i1]**, the tracking issue: #9 is the sixth of its units, #4 to #13, which land in that order.
- **[#40][i40]**, open, a file's path that names a drive: the one `openFile` of this kind names the board's own data
  file, at a path the code writes. No path of the data reaches one.
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: the kind's code does not call `validate`; the documents it makes hold no inherited field and each
  key once.
- **[#43][i43]**, open, a question on the design, whether a repository keeps its boards' data without the drawn boards:
  the kind makes the key of an issue's board from the folder of the path it is given, whatever the file in it is called,
  so those links would stand. Two kinds of link lead to a drawn board's page on GitHub, a repository's state board and
  an issue board whose folder makes no key, and would need what that issue puts in their place.
- **Outside this repository**, two things follow from this unit, and neither holds it up:
  - The dashboards skill's guidance (`GUIDANCE.md` §11) has every change to a board weighed for each type of board. The
    clause that names the kinds of this package as one more place such a change is made
    ([§8.8](../architecture.md#88-the-organizations-rules)) is not there yet, and with this unit it holds for two
    kinds.
  - The organization's document of boards' names (`policy/nomenclature/boards.md` of `.github`) gives the org work
    board's data as `org-work-board/1`, where the generator writes `org-work-board/2`. The kind reads both.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **How the board follows the runs between two landings.** An application shows the board as its `board.json` was last written, where the skill's live view reads each checkout's work board again. A reader of the contract cannot do the same today: the index names a data document once, so a repository's own `board.json` cannot be named under this board too; a document's bytes are given on as they stand, so no reader merges two; and one kind reads a schema. Three ways are open: the index comes to name those files for this board, the registry comes to say what else a kind reads, or the generator writes the live file anew as the runs move | [#17][i17], which plans the registry and the Workspace source, then [#19][i19] and [#22][i22]; and this kind, in the same step as the contract where the contract changes | A board whose runs move while they work. Where the kind reads more than one document, it takes a repository's newer data in place of the nested data, by `<owner>/<name>`, with the time it was read; keeps out the names of private repositories, which the generator takes out of the nested data; says which document a problem is in; and is held by a fixture board of several documents |
| This board's Source Tab, its data file as text, once the Source Tab's form as elements is settled for every board | The design's follow-up F7 | The one Tab of the skill's board that the document does not hold |
| The words and rules of this board from one source, for the skill's scripts and templates and for this kind | The design's follow-ups F2 to F4 | The two copies end (section 7) |
| **Closed** ([issue 13][i13]): the organization's own board is refused, since its data names blockers twice, and a copy without the repeats passes both commands. **Noted 2026-12-29 ([issue 12][i12]):** run on the org work board data at hand; the organization's own is not among it, and this stays open. The kind run on the organization's own `board.json` | [#12][i12], whose `elements` command makes the document of any data file it is given | The forms of the data shown on real data, and not on the generator and made-up files alone (section 7) |
| The clause in the skill's guidance (section 5) | The skill's repository | A change to an HTML board reaches the two kinds' code too |
| The schema's name in the organization's document of boards' names (section 5) | The organization's rules repository | The data called by the name it is written under |
| **Closed** ([pull request 51](https://github.com/SpartanLaboratories/.dashboards/pull/51), [run 51912285565](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51912285565)). Both runs of continuous integration on the change's pull request: every test set at Node 22.12.0, on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The kind shown on the package's floor, and its documents' bytes on both systems |
| **Closed**: they were refreshed when the second kind landed. The repository's state boards, which say that one kind is shipped and name the moved modules at their old places | The landing, which refreshes them | The state boards show the registry's second kind and the code where it stands |
| **Closed** ([issue 11][i11]): the issue board's other Tabs, and two more fixture boards. **Noted 2026-12-27 ([issue 10][i10]):** the issue and tracking boards' sixteen are added. The other kinds of board, each with its fixture board | [#10][i10] and [#11][i11] | The registry complete, and every board held to an expected document |

## 7. Known gaps

What the plan accepts as the board's own limits is in its [Risks & edge cases](plan.md#risks--edge-cases) and holds as
it has them: a board only as fresh as its last writing, a document without a bound on its size, and two repositories of
one name, whose issues share a label. What the first kind's record says of
[a large board that never comes to its end](../8-js-work-board/consequences.md#7-known-gaps) holds of this kind's large
boards too, which are measured in the same way.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| An `openBoard` that names a board no index holds: a title opens its board by its key whether or not GitHub holds that board, and only an index of real boards says whether it is there | The key's form, held by a gating case; the Chip in the repository's Panel that counts the boards not on GitHub yet; what an application does with a key its index lacks, which is [#16][i16]'s to say | A press on a title that opens nothing, on a machine without that repository's checkout |
| An issue board that GitHub does not hold yet and whose folder makes no key, such as one with a capital letter: it has neither a key nor a page, so its title opens nothing | The issue's number, which opens the issue on GitHub; the same Chip, which counts the board; the form of a plan folder's name, a number and words in lower case joined by hyphens, which makes a key | An issue in progress whose title cannot be pressed, until its folder is on GitHub |
| One repository's faulty data refuses the whole board ([assumption A1](plan.md#assumptions)) | A problem names the repository's place, the field and the rule; the generator refuses to write a nested document of another schema or repository | One repository's file is written with a number as text, and no repository is shown |
| The data's forms against the generator that writes them: no schema states the shape of `board.json`, and no `board.json` of the organization itself was read ([assumption A9](plan.md#assumptions)) | A problem names the field, its rule and its place; a field the kind does not read is passed over, whatever it holds; the forms come from the generator, from the skill's own check and from its made-up files | The generator writes a field in another form, and the board makes no document, though its HTML still draws |
| A wait or a roadmap's item that names a repository in another letter case than the board has it, `o/lib` where the board has `o/Lib`, is taken for an issue of another repository, here and on the repository work board: names are compared as they are written, as on the HTML boards, though GitHub takes the two for one ([issue 49][i49]) | Where the generators read the tracker, they write the repository of a wait and of a roadmap's item as GitHub gives it; the org work board's refuses a repository, and a data file, named otherwise; this kind refuses a repository listed twice, whatever its case, and data that does not write its repository as its entry does | One issue stands twice: with its title and its state, and by its number alone, as `lib#1`. What waits on it under that name, in `Blocking` too, and the tracking issue that names it so are shown with the second alone |
| **Noted 2026-12-29 ([issue 69][i69]):** they now differ where a visit that a clock's window cuts reads `<part> of <whole> in this window` ([what was built](../../69-board-words/final-implementation.md)). The skill's template and this kind say the same words, and nothing ties the two: the words and rules are ported from the template at one commit | The read-through beside the HTML board of the same data ([`plan.md`, The expected documents](plan.md#the-expected-documents)); and the clause in the skill's guidance, once it is written (section 5) | A word changes in the template, and the HTML board and the document name one thing differently |
| What neither fixture board shows, such as more than 520 weeks, [one week left out](final-implementation.md#d3-the-words-for-one-week-left-out), a board where nothing has landed and one on which no repository has data: the two languages may draw it differently | Each kind's own component tests ([`plan.md`, component](plan.md#component)) | One real board is drawn differently in the two languages, while both equal every expected document |
| Faulty data: no document of the contract holds what a kind gives for it, its rule ids and places among it | The component tests of this kind and its case that damages the data at every place, in JavaScript alone | The Kotlin kind draws a board that this one refuses, and every test of both passes |
| An expected document is the code's own output, so a wrong word in it is held as right | Its read-through before it is committed, against the plan's tables; the component tests, whose values are written by hand; for a repository's tree, the case that holds it equal on both boards | A wrong caption stands in the document the code makes and in the expected one alike, and every test passes |
| The copy of the skill's fixture board against its own: held once, by a comparison whose result [`final-implementation.md`](final-implementation.md#measurements) gives, since the skill's repository is not beside a checkout in continuous integration | The comparison, run again when the skill's fixture changes | The skill's fixture gains a case that the copy lacks |
| On the clock a day is UTC's, where the HTML board takes the reader's: the day that `Most at once` names, with the window about it, and the day given for a run with no step times | Each visit in the inspector and each end of the clock's pieces stands as a time, which a renderer shows in the reader's zone | The busiest moment falls near midnight, and the two boards name neighbouring days for it |
| A landing whose time is written with an offset counts in its repository's figure on the day its date begins with, and in the weeks on its day in UTC, as on the HTML board | The generator writes a landing's day alone, and for a day alone the two are one; the second fixture board holds the case, `example-lib#7` | A landing stands on a Sunday in a figure, and in the Cell of the week that begins the day after |
| The caption under a figure of issues filed and landed calls the last day drawn the board's date. Where the data records a day later than the one it was generated on, the lines run on to the later day, and the caption gives that one, here and on the repository work board, as on the HTML boards; here one repository's later day moves the end of every figure ([issue 50][i50]) | The header, which gives the moment the data was generated; the figure's list of days, which gives each day with its issues | A figure ends after the day in the header, and its caption says that this is the board's date |
| The README's example, which no test reads | Its run once as written before the change lands | A name is changed, the example still gives the old one, and every test passes |

## 8. The plan's assumptions and follow-ups, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed. One, A9, is not confirmed.

- **A1, one repository's faulty data refuses the board: held.** A fault gives its rule and its place in the
  repository's entry, such as `/repositories/0/board/rows/0/issue`, and no document. What that costs is in section 7.
- **A2, two fixture boards are enough: held.** No third was needed; what neither shows is in section 7.
- **A3, a repository's name opens its page on GitHub, and the words `repository work board` open that board by its key:
  held**, in both expected documents. Where the key would pass 160 characters, the words open the board's page on
  GitHub.
- **A4, the template's words about its own page are left out: held.** Neither expected document says how a page follows
  its data, or how a choice clears.
- **A5, an issue of a repository that is not on the board is shown by its label and opens its page on GitHub: held**, by
  the cases of `parts.test.js` and `waits.test.js` on such an issue.
- **A6, a repository listed twice, or data of another repository than its entry's, is a fault: held.** The first gives
  `entry-once` at the second's `name`, the other `field-form` at the data's `repo`. Where no repository holds data, the
  Tab `Repositories` stands alone under six Tiles of 0. A landing with no date is counted and said, and stands in no
  week.
- **A7, a repository's day and a repository's week each have a form of selection key: held.** The second expected
  document has both, `contract/README.md` names them, and no schema changed.
- **A8, the repository work board's displays do not change: held.** Its three expected documents are the same to the
  byte.
- **A9, the shapes read stand for the organization's own file: not confirmed**, and this repository cannot confirm it.
  It holds no `board.json` of the organization and none was read, so nothing here says whether one has these shapes. A
  value of another form is refused by its rule and its place. The run of the kind on that file, a follow-up of
  section 6, is what can tell.

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) stand in section 6, each still open. The build adds none.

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
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[pr48]: https://github.com/SpartanLaboratories/.dashboards/pull/48
