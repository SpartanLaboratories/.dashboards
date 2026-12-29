# Issue #10 — The issue and tracking boards in JavaScript: the board itself (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#10][i10], unit `js-plan-board-core` of
  [`../architecture.md`](../architecture.md#11-decomposition), the seventh unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `2447dda`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what is
  taken from and given to each unit, [What cannot be tested automatically](plan.md#what-cannot-be-tested-automatically)
  for what a person reads, [Documentation impact](plan.md#documentation-impact) for the edits to the landed records, and
  [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order). The build as made, its measurements and
  where it departs from the plan stand in [`final-implementation.md`](final-implementation.md).

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag or
release is made. The package gains no exported name, no exported path, no script and no dependency. What a consumer sees
change is a value: `boardKinds`, exported already, holds a third kind, so `boardKindOfDocument(boardKinds, data)` finds
the kind of the data of an issue's board, a tracking issue's and a roadmap's among them, where it found none
([`plan.md`, Public surface](plan.md#public-surface)).

The contract's schemas, colours and vocabulary do not change. Its fixtures gain sixteen boards with an expected document
each, which every later reader, in either language, is held to. Its README names two more forms of selection key, an
option's and that of a section of a document, which the schema takes as it stands, and says how an entry that has no
identity in the data is keyed. They are Experimental, as the contract is.

## 2. Blast radius in this repository

- **Moved up in `dashboards-js/src/`:** what the two work boards and the new kind draw alike leaves `boards/runs/` for
  `boards/`. `runs/systems.js` moves whole. Parts of eight of the others make seven new modules, `types.js`, `looks.js`,
  `reviews.js`, `dependencies.js`, `progress.js`, `visits.js` and `tiles.js`, and join `systems.js`, `parts.js` and
  `reading.js` ([`plan.md`, What moves up from the boards of runs](plan.md#what-moves-up-from-the-boards-of-runs)).
- **New in `dashboards-js/src/`:** beside those seven, the twenty-three modules of the kind, in `boards/plan-board/`
  ([`plan.md`, Modules](plan.md#modules)).
- **Changed in `dashboards-js/src/`:** `boards/parts.js`, `boards/reading.js` and `boards/links.js`, each with new
  functions and none taken away; the modules that `boards/runs/` keeps, all but `flow.js`; `kind.js` and `record.js` of
  `boards/work-board/`; `context.js`, `read.js` and `repositories.js` of `boards/org-work-board/`; `kinds/shipped.js`,
  which registers the kind; and the header comment of `index.js`.
- **New in `contract/fixtures/`:** the data of sixteen boards under `boards/`, each at its key, and the expected
  document of each at the same key under `expected/` ([`plan.md`, The fixture boards](plan.md#the-fixture-boards)).
- **In `dashboards-js/test/`:** thirty-nine test files are new: twenty-eight in the component set, eight in the
  deterministic, and one each in the gating, the nonfunctional and the end-to-end set. Two new files are run by no set:
  `component/boards/trees.js`, the helpers that read a board's elements, taken out of `component/boards/runs/models.js`,
  and `component/boards/plan-board/models.js`. `component/boards/runs/systems.test.js` moves with its module, and the
  cases of every other function that moves go to the test file of its new module. Of the thirty-two other files that
  change, sixteen change their import lines alone, five those and their comments, and eleven what they hold ([`plan.md`,
  Test files](plan.md#test-files)).
- **Changed elsewhere:** `contract/fixtures/boards/index.json`, where three repositories gain issue boards and two
  repositories join; `contract/README.md`, `README.md` and `CHANGELOG.md`; and the records of
  [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md), [#8](../8-js-work-board/consequences.md)
  and [#9](../9-js-org-work-board/consequences.md), with dated notes and closed marks (section 5).
- **Not changed:** the five fixture work boards and their expected documents, byte for byte, by which the move is held;
  `package.json`, the lock file, `tsconfig.json`, `src/elements/`, `src/preview/`, `src/cli/`, `bin/`, the registry's
  own code, the contract's schemas, colours and vocabulary, and the workflow; and `CONTRIBUTING.md` and
  [`../architecture.md`](../architecture.md), what they say of the kinds staying true ([`plan.md`, Not changed, and
  why](plan.md#not-changed-and-why)).
- **What takes the new documents with no edit:** the contract's test of its fixtures, which goes by the fixture boards'
  index; the entry point's, the validation's and the preview's tests, which walk the folder of expected documents; and
  `write-expected.js`, which writes the documents of every kind the registry ships.
- **What a later change must do.** A module of `src/boards/` makes part of as many as twenty-one expected documents, of
  three kinds; one of `src/boards/runs/` of five, of two kinds. A change to one that alters what it gives fails the
  deterministic set until `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them anew; the
  difference is then read on every kind of board it reaches, in the diff and in the preview, before it is committed.
  What this board alone says or arranges stands in `src/boards/plan-board/`.
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`.
- **Time and size.** Four tests go over every expected document, of which there are twenty-one where there were five;
  the sixteen new ones come to eight megabytes. The nonfunctional set damages two documents more at each of their places
  and makes large boards in four cases more. [`final-implementation.md`](final-implementation.md#the-fixture-boards)
  gives the size of each file, and the time of each set before and after
  ([Measurements](final-implementation.md#measurements)).
- **Continuous integration:** the workflow does not change; both runs keep their check names and run the new tests.
- **What goes stale:** the state boards under `docs/dashboards/`, which say that two kinds are shipped, draw the issue
  board's as planned, and name `runs/systems.js` and the parts that leave the other modules of `runs/` at their old
  places, until they are refreshed at the landing (section 6). The boards' files under
  `docs/plans/1-contract-and-dashboards-js/` are generated, and committed with the documents.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js) and
  [§11](../architecture.md#11-decomposition)), the README, `contract/README.md`, and `CONTRIBUTING.md` for where a
  kind's code and what two kinds share stand.

## 3. Adoption

- **The repository work board and the org work board** take every part they share with the new kind from `src/boards/`
  in this change. No copy of a moved part stays in `src/boards/runs/`, no module there gives one on from its old place,
  and none is made in the new kind's folder: a system's colour, a Quality Review, a dependency, a tracking issue's
  progress, a visit to a step and the frame of a Tile are each drawn by one module for the three kinds. `runs/` keeps
  what only a board of runs draws, and the new kind imports nothing from it.
- **`repositoryPath`, `boardAction` and `fileAction` of `src/boards/links.js`** keep their form and their results for
  the two work boards, whose addresses are relative to `docs/plans/`. The new `pathFrom`, `boardFrom` and `fileFrom`
  read an address relative to any folder by the same walk over `.` and `..`, so that walk is written once.
- **The HTML board's own renderer**, `templates/work/dashboard.html` of the dashboards skill, works straight from the
  same `plan.json` and stays as it is, as do the scripts that write that file and their check. The design moves the
  data's rules into this package with F2 and makes the HTML board from the kind's document with F4
  ([§11](../architecture.md#11-decomposition)); until then two copies of the words stand (section 7).
- **`src/preview/`** takes nothing from the kinds' code and draws the sixteen new documents as it stands.

## 4. Sibling units

Six siblings have landed, [#4][i4] to [#9][i9], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. What passes at each seam is in [`plan.md`](plan.md#interfaces-with-sibling-units);
what binds each later unit:

- **[#11][i11] `js-plan-board-tabs`:** adds to this kind and registers none of its own.
  - Its Tabs stand after `tab/timeline`, and its Context before the footer's two parts. The sixteen expected documents
    grow by them, and no key they hold changes.
  - The kind reads past the fields that it does not draw, which the plan lists, so it refuses no value in them. Once
    [#11][i11] reads one, a value of another form refuses a board that this unit draws, so it runs the kind over the
    data files at hand again.
  - The plan's line numbers are those of the skill's commit `278413e`, and the template has changed since: at `8fd3dc6`
    its Tests Tab tells a test class named without its package apart by its test set, and at `2ea84b0` its As built Tab
    says which classes moved from one ABI dump to another. The Tabs are ported from the template as it then stands.
  - It builds on the modules as they were built: the names they give one another beside the plan's lists
    ([D1](final-implementation.md#d1-names-the-modules-give-one-another)), the types that differ
    ([D3](final-implementation.md#d3-types-that-differ-from-the-plans)), and what the tests share
    ([D13](final-implementation.md#d13-what-the-tests-share-and-where-they-stand)).
  - A Legend lists only what its display drew, so each display it adds explains itself.
  - A tracking board's Tab of its units' runs shows their landed runs side by side, their runs on one clock, and the
    units filed and landed day by day. `work-board/record.js`, `runs/clock.js` and `runs/flow.js` of `src/boards/` draw
    these for the work boards today. What it takes of them moves up to `src/boards/`, as this unit's parts did, since
    the kind imports nothing from `runs/`.
  **Noted 2026-12-28 ([issue 11][i11]):** built so. More moved up than the three modules named here: the reader of a
  run's record, what a run's record says, the graph of what waits on what, and the inspector's entries of a run and of a
  day.
- **[#12][i12] `js-tooling`:** `elements` has a third kind to run, found in the same way, and makes its document from
  the one file it is given.
- **[#13][i13] `js-first-release`:** the release ships three kinds, the two work boards first in the registry. The
  README's section on this kind is part of module 1's account.
- **[#15][i15] `kotlin-elements`:** sixteen more documents to read and to write back alike, with shapes that no expected
  document held before: a Panel, StepBars and Tabs in the header; Cards that hold StepBars, Tabs and Disclosures; a
  CodeBlock; and Tracers.
  **Noted 2026-12-28 ([issue 11][i11]):** eighteen documents now, which hold this board's other Tabs too.
- **[#16][i16] `kotlin-view-state`:** two more forms of selection key, an option's and that of a section of a document.
  Tabs stand in several places of one board, the step Panel's and each Card's, each with a choice of its own. The first
  Tab under a StepBar has one key whatever step the run is at, so a viewer who reads it follows the run from step to
  step. An `openBoard` can name a board that no index lists, and what an application then does is that unit's to say
  (section 7).
- **[#17][i17] `kotlin-board-source`:** the kind reads its first document and passes over any other. One document is
  enough to follow a run, those of a tracking issue's units too, since a tracking board's data holds a copy of each
  unit's run. A live copy's file stands below `docs/plans/.live/view/`, and its key has no such part.
- **[#18][i18] `kotlin-work-board` and [#19][i19] `kotlin-org-work-board`:** nothing they must honour changes, since the
  five expected documents stay the same to the byte. What [#20][i20] shares with them is what stands in `src/boards/`.
- **[#20][i20] `kotlin-plan-board-core` and [#21][i21] `kotlin-plan-board-tabs`:** their document equals the sixteen
  expected documents, element for element. What those rest on is stated in the plan and binds it: the data read, and
  what is refused where ([The data read](plan.md#the-data-read)); the times of a run, in whole seconds ([The rule of
  times](plan.md#the-rule-of-times)); days in UTC; the order of steps, groups, entries and sections; how free text
  enters a key, `keyPart` ([What moves up from the boards of runs](plan.md#what-moves-up-from-the-boards-of-runs)); and
  stable sorts. Where the build departs from the plan, the build binds it: what some data makes, where a run stands, how
  its reviews are numbered, and what a unit and a merge are called (D4 to D11 of the
  [Deviations](final-implementation.md#deviations)). The data it refuses is the data this kind refuses, which no
  document of the contract shows (section 7).
  **Noted 2026-12-28 ([issue 11][i11]):** eighteen documents now, which hold this board's other Tabs too.
- **[#22][i22] `kotlin-desktop-workspace`:** the issue boards that the two work boards open by their keys now have a
  kind that draws them. The path of an `openFile` is a file's name as it stands, and it can begin with a drive until
  [#40][i40] is settled (section 5).
- **[#25][i25] and [#26][i26]**, the Compose renderer: what this board leaves to a renderer is listed in
  [`plan.md`](plan.md#what-is-left-to-a-renderer-and-what-is-left-out), whether the four columns of its Rows stand in
  line among it. The shapes new to the expected documents are those named at [#15][i15]; the contract's hand-written
  documents hold a CodeBlock and a Tracer already.
- **[#29][i29] `compose-web-app`:** a fixture boards' index with twenty-one boards to show, five of them live copies. Of
  the twenty issue boards that the documents of the five work boards open by their keys, it lists seven: `55-client` of
  `example-owner/example-repo`, and `11-record-form`, `12-index`, `13-writing`, `15-export`, `16-old-format` and
  `17-read-twice` of `other-owner/.example-boards`.
  **Noted 2026-12-28 ([issue 11][i11]):** twenty-three boards, five of them live copies; the two more are among those
  that `60-one-reader` opens.
- **The design's follow-up F7** has this board's Source Tab already (section 6).

## 5. Neighbouring issues

- **[#5][i5]**, closed: the contract. This change dates two rows of its record: the fixture boards, which gain sixteen,
  and its known gap on keys made from the data's own identities, which holds of this board's.
- **[#6][i6]**, closed: the elements and the registry. A dated note in its record says that this kind joins the registry
  as that record has it.
- **[#7][i7]**, closed: the preview. Its record needs no note.
- **[#8][i8]**, closed: the repository work board. Dated notes in its record say that the new fixture boards stand at
  keys of the form it gives and that they are added; and one puts right what it says of [#40][i40], that no path of that
  board begins with a drive.
- **[#9][i9]**, closed: the org work board. This change closes two follow-ups of its record, both runs of continuous
  integration on its [pull request][pr51] and the refresh of the state boards, and dates what it says of a part that
  another kind needs, of the issue boards its index lists and of the kinds to come. Its other follow-ups and its known
  gaps stay as they are.
- **[#1][i1]**, the tracking issue: #10 is the seventh of its units, #4 to #13, which land in that order.
- **[#40][i40]**, open, a file's path that names a drive: an address of this board's data that climbs to the
  repository's root and goes on with a drive gives an `openFile` such a path, as on the repository work board today
  ([the case, on that issue][i40c]). A board's page and a system's can be given so; a reference to a document cannot, as
  its form takes no colon. The kind asks the contract's pattern whether a path may be opened, so a repair of that
  pattern reaches it with no edit ([`plan.md`, Risks & edge cases](plan.md#risks--edge-cases)).
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: the kind's code does not call `validate`; the documents it makes hold no inherited field and each
  key once.
- **[#43][i43]**, open, a question on the design, whether a repository keeps its boards' data without the drawn boards:
  the kind makes the key of an issue's board from the folder of the address it is given, whatever the file in it is
  called, so those links would stand. A system's board or page, and an issue board whose folder makes no key, open a
  drawn file, and would need what that issue puts in its place.
- **[#49][i49]**, open, a repository named in another letter case: the kind takes a name for its own repository's letter
  for letter, as the two work boards do (section 7). It reads and names through the shared `otherThan`, `issueIdentity`
  and `issueLabel`, and a repair of these reaches it; but two of its own functions compare a name themselves,
  `namedReader` of `read-run.js` and `referenceOf` of `references.js`
  ([D17](final-implementation.md#d17-where-a-repositorys-name-is-compared)), and change with them.
- **[#50][i50]**, open, the caption under a figure of issues filed and landed: this unit draws no such figure. A
  tracking board's, of its units, is [#11][i11]'s.
  **Noted 2026-12-28 ([issue 11][i11]):** a tracking board's figure names the last day recorded where that is later than
  the board's, so its caption is true.
- **[#52][i52]**, open, the issues that landed together, which the two work boards do not name: this kind names them, in
  the record of a landing and beside the landing of a unit. What it uses can serve them (section 6).
- **[#53][i53]**, open, a Row of a live work board whose issue's board stands on the default branch alone: the board
  that the Row should open is one this kind draws (section 6).
- **[#54][i54]**, open, how the two work boards count a run's reviews: neither of its two cases arises here, where the
  reviews are taken in the order of their numbers and each verdict is read through the shared `verdictIn` (section 6).
- **Outside this repository**, three things bear on this unit, and none holds it up:
  - The dashboards skill's guidance (`GUIDANCE.md` §11) names the kinds of this package as one more place where a change
    to what a board shows, or to how it derives it, is made, as the design has it
    ([§8.8](../architecture.md#88-the-organizations-rules)). It names two, the repository work board's and the org work
    board's, and has each further kind count from its landing. So once this one lands, a change to the template of an
    issue's or a tracking issue's board is one to this kind and its expected documents too.
  - The skill's template and its check read a reference to a file that ends `.kts` whole from the commit `a19ecab` on,
    as this kind does ([`plan.md`, References and addresses](plan.md#references-and-addresses)). An HTML board drawn
    before keeps a link that leads to no file until it is drawn again.
  - From the commit `2ea84b0` on, the skill's data gives the work outside a tracking board that a unit waits for.
    `unit.closedOutside` lists the issues of the unit's `blockedBy` that are no unit of the board and are closed, and
    they hold nothing up. On a roadmap, an entry `{ issue, closed? }` of `unit.after` names work that is no unit of the
    board, which holds the unit up until it is `closed: true`. This kind reads past the first, so it still names such an
    issue as one that holds the unit up. It refuses the second, with `field-form` at the entry, so the roadmap's board
    makes no document (section 6).

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| A press on a step of a StepBar that opens that step's Tab below it. In the contract a step carries a key, a text and a status, so the contract comes first: an optional action of a step, its constructor, and the preview that draws it | The contract with `src/elements/` and `src/preview/`; then this kind, and [#20][i20]'s in the same way | The strip leads to a step's record, as the Tabs below it do |
| An anchor on `openFile`, which takes a path alone today, so that a reference to a section opens its file at the head | The contract, in the same way; then this kind, and what opens a file, the Opener of [#22][i22] and the web application, [#29][i29] | A reference lands on the section that its words name and the inspector quotes |
| **Closed** ([issue 11][i11]). The board's other Tabs and its Context | [#11][i11] | The board complete, in the sixteen expected documents |
| The same board in Kotlin | [#20][i20] and [#21][i21] | The board made where no JavaScript runs, held to the same documents |
| This board's Source Tab, its data file as text, once the Source Tab's form as elements is settled for every board | The design's follow-up F7 | The one Tab of the skill's board that no unit draws |
| The words and rules of this board from one source, for the skill's scripts and templates and for this kind | The design's follow-ups F2 to F4 | The two copies end (section 7) |
| **Closed** ([issue 13][i13]) for the public repositories, whose issue boards are run; the one form refused is [issue 62][i62]. The private repositories' boards are [#13's follow-up](../13-js-first-release/consequences.md#6-follow-ups). **Noted 2026-12-29 ([issue 12][i12]):** run on the boards at hand; the rest stays open. The kind run on the issue boards of the organization's other repositories | [#12][i12], whose `elements` command makes the document of any data file it is given | The forms of the data shown on more files than this repository's own and the skill's four (section 7) |
| The clause of the skill's guidance on this package's kinds, which names two, the repository work board's and the org work board's (section 5) | The skill's repository, once this kind lands | The clause names each of the three kinds, and the template it goes with |
| Which issues landed together, said on the two work boards ([issue 52][i52]): at the skill's commit `8fd3dc6` their templates say it in a Row's state, and the kinds `work-board` and `org-work-board` do not | This repository, a change of its own: the two kinds, their fixture boards and expected documents. What this kind draws of it, `landedTogether`, can move up to `src/boards/` then | The document of a work board names the issues that its HTML board names |
| A Row of a live repository work board whose issue's board stands on the default branch and in no checkout ([issue 53][i53]). The skill keeps a copy of such a board below `docs/plans/.live/default/`, so the Row's address begins `default/docs/plans/`; `repositoryPath` (`src/boards/links.js`) takes that for a folder below `docs/plans/`, and the Row opens a key that no index holds | This repository, a change of its own: `docs/plans/.live/default/` read as the repository's root, as `docs/plans/.live/view/` is read as `docs/plans/` | The Row opens the board of its issue, which this kind draws |
| How the two work boards count a run's reviews ([issue 54][i54]): a review with no verdict is not taken for the one running, so a second is added beside it, and the last review is the last in the data, not the one with the highest number | This repository, a change of its own: `reviewsShown` of `src/boards/runs/states.js`, with the reviews sorted by number and each verdict read through `verdictIn`, and a component case for each | A work board shows the reviews that the issue's own board shows |
| The work outside a tracking board that a unit waits for, as the skill writes it (section 5), [#55][i55] | This repository, a change of its own: the reading of `unit.closedOutside` and of the entry `{ issue, closed? }`, what a unit waits for, and a case on a fixture board with its expected document; then [#20][i20], in the same way | A roadmap whose unit comes after such work is drawn, and a closed issue holds nothing up, as on the HTML board |
| **Closed** ([issue 11][i11]): two more fixture boards show each of them. The cases of real data that none of the sixteen fixture boards shows (section 7), on a board of their own or on those that stand: data and an expected document, with no code to change | [#11][i11], whose Tabs change every expected document of this kind, or a change of its own | The Kotlin kind held to them by an expected document, and not by its own component tests alone |
| What an element holds, copied once: `src/elements/build.js` copies it again at each level above it, on which the case that damages data spends much of its time ([D14](final-implementation.md#d14-the-case-of-damaged-data)) | This repository, a change of its own in `src/elements/` | The cases that damage data and make large boards take less time, and no document changes |
| Both runs of continuous integration on the change's pull request: every test set at Node 22.12.0, on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The kind shown on the package's floor, and its documents' bytes on both systems |
| The repository's state boards, which say that two kinds are shipped and name the moved parts at their old places | The landing, which refreshes them | The state boards show the registry's third kind and the code where it stands |
| **Noted 2026-12-29 ([issue 69][i69]):** a unit that its own repository reads as landed is still listed as a blocker, which `heldBy` leaves out ([issue 73][i73]) | This repository, a change of its own: `openBlockers` of `plan-board/standing.js`, with a component case; then [#20][i20] and [#21][i21] in the same way | A unit is not said to be blocked by one that has landed |
| **Noted 2026-12-29 ([issue 69][i69]):** words that still say `yet` on a board that is over ([issue 74][i74]): here the Tile of the Quality Reviews and `Not yet written.` on Design | This repository, a change of its own, with component cases and the expected documents that change; then [#20][i20] and [#21][i21] in the same way | A board that is over names nothing as still to come |

## 7. Known gaps

What the plan accepts as the board's own limits is in its [Risks & edge cases](plan.md#risks--edge-cases) and holds as
it has them: a board only as fresh as its last writing, a document without a bound on its size, and a path that names a
drive. What the first kind's record says of [a large board that never comes to its
end](../8-js-work-board/consequences.md#7-known-gaps) holds of this kind's large boards too, which are measured in the
same way.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| An `openBoard` that names a board no index holds: an issue, a unit and a parent open their boards by the keys their addresses make, and only an index of real boards says whether a board is there | The key's form, held by a gating case; what an application does with a key its index lacks, which is [#16][i16]'s to say | A press on an issue's number that opens nothing |
| No schema states the shape of `plan.json`, and one value of another form refuses the whole board, one in the copy of a unit's run among them ([assumptions A2 and A3](plan.md#assumptions)) | A problem names the field, its rule and its place; a field the kind does not read is passed over, whatever it holds; the kind was run over every `plan.json` of this repository and the skill's four ([`final-implementation.md`](final-implementation.md#the-kind-over-real-data)) | One unit's run holds a number as text, and the tracking board makes no document, though its HTML still draws; so does a roadmap's whose unit comes after work outside the board (section 5) |
| A repository named in another letter case than the board has it, `o/lib` where the board has `o/Lib`, is taken for another one: names are compared as they are written, as on the HTML board, though GitHub takes the two for one ([issue 49][i49]) | Each `plan.json` at hand spells a repository in one way | An issue of the board's own repository is shown as `lib#7` and opens on GitHub, where `#7` would open its board |
| **Noted 2026-12-29 ([issue 69][i69]):** they now differ where the kind says what the data does, each listed in [the plan of #11](../11-js-plan-board-tabs/plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise) ([what was built](../../69-board-words/final-implementation.md)). The skill's template and this kind say the same words, and no test ties the two: the words and rules are ported from the template as it stands at the commits the plan names ([assumption A1](plan.md#assumptions)) | The read-through beside the HTML board of the same data, and the template compared once more with the kind as built ([`final-implementation.md`](final-implementation.md#the-fixture-boards)); from the landing on, the clause in the skill's guidance (section 5) | A word changes in the template, and the HTML board and the document name one thing differently |
| **Noted 2026-12-28 ([issue 11][i11]):** the cases below this table show on two more fixture boards, each held at its element by a gating case. What none of the sixteen fixture boards shows, which the plan lists ([What the sixteen show between them, and what none shows](plan.md#what-the-sixteen-show-between-them-and-what-none-shows)), with the cases below this table: the two languages may draw it differently | Each kind's own component tests ([`plan.md`, Test plan](plan.md#test-plan)) | One real board is drawn differently in the two languages, while both equal every expected document |
| Faulty data: no document of the contract holds what a kind gives for it, its rule ids and places among it | The component tests of this kind and its case that damages the data at every place, in JavaScript alone | The Kotlin kind draws a board that this one refuses, and every test of both passes |
| An expected document is the code's own output, so a wrong word in it is held as right | Its read-through before it is committed, against the plan's tables; the component tests, whose values are written by hand | A wrong caption stands in the document the code makes and in the expected one alike, and every test passes |
| The four copies of the skill's data files against its own: held once, by a comparison whose result [`final-implementation.md`](final-implementation.md#the-fixture-boards) gives, since the skill's repository is not beside a checkout in continuous integration | The comparison, run again when the skill's files change | One of the skill's files gains a case that its copy lacks |
| The days of a run, in the caption of the Tile `Timeline`, are UTC's, where the HTML board takes the reader's | Each start and end of a step stands in the lines below as a time, which a renderer shows in the reader's zone | A run that begins near midnight has one day in the caption and its neighbour in its first line |
| **Closed** ([issue 11][i11]): the fixture board `3-parts-form` shows it. The review that a finished fix answered, drawn in that step's Tab from the visit's own record: no test holds it, and no fixture board shows it | The kind's run over this repository's own data, six of whose seven files draw it | The review is left out of the Tab of a finished fix, and every test passes |
| A `qaMax` of 0, which is no limit: three texts give it as a number, `of at most 0` beside the reviews in the WIP Panel, `at most 0 reviews` while a review runs, and `, of at most 0` on the next review that a fix names | The skill's scripts write 3 there, or nothing | Data written by hand with a `qaMax` of 0 shows a review `of at most 0` |
| The README's example, which no test reads | Its run once as written ([`final-implementation.md`](final-implementation.md#measurements)) | A name is changed, the example still gives the old one, and every test passes |
| **Noted 2026-12-29 ([issue 69][i69]):** a tracking board whose data names no steps takes the order of an issue's run, in which the document, landing and merge steps follow the implementation | Its steps line and its Timeline take the same order, and every fixture board of the kind names its steps | While its plan lands, the Tile `As built` says `not recorded` of an implementation still to come |
| **Noted 2026-12-29 ([issue 69][i69]):** a run that is halted or escalated, with neither the step it goes back to nor its last one recorded, says `not yet` of every step its list holds | Such a run reads as it did before | A Tile says `not yet` of a step that the run has passed |

**Cases of real data that none of the sixteen shows and the plan does not list.** One or more of the files of [the kind
over real data](final-implementation.md#the-kind-over-real-data) hold each:

- **of a run:** the step `document` while a board's own run is at it; the unit up next where nothing holds it up; a
  visit whose start is taken from the end of the one before it, on a run that has waited; a step's first commit beside a
  start the board knows already; and the route of a review that the run's fix does not answer;
- **of a finished step:** an interview that recorded no question; a fix with no stage, or no route, recorded; a stage
  that was not done; a merge that names no pull request; and the units filed, told from the board where no visit records
  that step;
- **of a point, a question or the trail:** a point raised at a step or by an event; a question answered with no words of
  the answer; and a line that says where a run stopped;
- **of the rest:** a commit with no branch or tag named; a unit whose repository holds no ABI dump; a system that names
  no top system; and a `#` in prose that begins no reference.

**Noted 2026-12-28 ([issue 11][i11]):** each shows on `2-page-reader` of `other-owner/example-books` or on
`3-parts-form` of `other-owner/example-parts`.

## 8. The plan's assumptions and follow-ups, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed. Three, A1, A2 and A4, leave a follow-up of section 6.

- **A1, the board ported is the skill's template at the commits the plan names: held** for everything these Tabs draw.
  The template has changed since, as the assumption allows for, and until the kind follows it the two boards differ on
  the work outside a tracking board that a unit waits for (section 5).
- **A2, the data's fields have the forms the skill's scripts write: held** in every file the kind was run over, the
  seven of this repository and the skill's four
  ([`final-implementation.md`](final-implementation.md#the-kind-over-real-data)). From the commit `2ea84b0` on, the
  scripts write one form more, the entry of a roadmap's `unit.after` that names work outside the board, which the kind
  refuses by its rule and its place (section 5).
- **A3, a fault in a unit's mirror refuses the whole tracking board: held.** Such a fault gives its rule and its place,
  such as `/rows/1/unit/live/qaMax`, and no document. What that costs is in section 7.
- **A4, sixteen fixture boards are enough: held** for every state of the tables, each of which one expected document or
  another shows. Some cases of real data show in none; section 7 lists them, and a follow-up of section 6 adds them with
  no code to change.
  **Noted 2026-12-28 ([issue 11][i11]):** eighteen now, and the cases of real data among them.
- **A5, the board shows the run as its file was last written: held.** The time of the step under way is reckoned to the
  board's last update and says so, as `20 min so far` does on the board `12-index`. The kind reads no clock.
- **A6, a step with no visit recorded is told from what else the board holds: held.** Twelve of the sixteen boards hold
  a history of visits and four hold none. A step that nothing tells of says `The history records nothing for this step.`
- **A7, the template's words about its page are left out: held.** No expected document speaks of a gesture, of a sound
  or of how a page follows a run.
- **A8, an option and a section of a document each have a form of selection key: held.** The expected documents have
  both, `contract/README.md` names them, and no schema changed.
- **A9, the work boards' displays do not change: held.** Their five expected documents are the same to the byte.

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) stand in section 6, each still open. The build adds four:
the reviews that the two work boards count, the work outside a tracking board, the cases of real data that no fixture
board shows, and the copies of what an element holds.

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
[i40c]: https://github.com/SpartanLaboratories/.dashboards/issues/40#issuecomment-8112842637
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
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[i73]: https://github.com/SpartanLaboratories/.dashboards/issues/73
[i74]: https://github.com/SpartanLaboratories/.dashboards/issues/74
[pr51]: https://github.com/SpartanLaboratories/.dashboards/pull/51
