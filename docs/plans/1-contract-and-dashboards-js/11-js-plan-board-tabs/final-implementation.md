# Final implementation: the issue and tracking boards' remaining Tabs

The record of what is built of
[`SpartanLaboratories/.dashboards#11`](https://github.com/SpartanLaboratories/.dashboards/issues/11), unit 8
(`js-plan-board-tabs`) of the repository's [design](../architecture.md#11-decomposition), from [`plan.md`](plan.md). It
states what stands, what was measured, and where the build departs from the plan and why. What the unit leaves behind
is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-11-js-plan-board-tabs`.
- **Versions moved:** none.
- **Host of the measurements:** Linux, Node 22. Nothing here was run on Windows.

## What stands

Of the stages of [Stages](plan.md#stages):

| Stage | Stands |
|---|---|
| S1, Shared parts | built |
| S2, The data read | built |
| S3, What is derived | built |
| S4, Decisions and the final state | built |
| S5, Consequences | built |
| S6, How it was built | built |
| S7, Tests | built |
| S8, Landing Order and Run record | built |
| S9, The Context | built |
| S10, The fixture boards | built |
| S11, The documents | built |
| S12, The checks | checked: passed, with what [its section](#s12-the-checks) leaves open |

### S1: Shared parts

What a tracking board's runs draw alike with the work boards stands in `dashboards-js/src/boards/`, where any board
uses it, and the two work boards draw from there. Their five expected documents keep every byte.

| Module of `src/boards/` | Stands | Exports |
|---|---|---|
| `types.js` | gains the typedef `Run`, which `runs/types.js` names by alias | |
| `run-record.js` | new, out of `runs/read.js` | `readReviews`, `readRun` |
| `run.js` | `runs/run.js`, moved | `visitsOf`, `activeSeconds`, `timeByKind`, `timeOf`, `activeWords`, `asBuiltShares`, `asBuiltBar`, `slotsOf`, `reviewSlots`; typedef `ReviewLook` |
| `landed-runs.js` | new, out of `work-board/record.js` | `landedRunsOf`; typedefs `LandedRun`, `RunGroup`, `RecordSetting` |
| `clock.js` | `runs/clock.js`, moved | `landedAt`, `clockRuns`, `clockOf`; typedefs `ClockItem`, `ClockGroup`, `ClockSetting` |
| `flow.js` | `runs/flow.js`, moved | `LARGE_FRAME`, `SMALL_FRAME`, `flowModel`, `dayKey`, `labelledDays`, `flowOf`; typedefs `FlowItem`, `FlowDay`, `Flow`, `FlowFrame`, `FlowSetting` |
| `waits.js` | new, out of `runs/waits.js` | `waitsGraph`, `reach`, `tracksOf`, `waitsOrbit`, `waitsList`, `waitsLegend`; typedefs `WaitNode`, `WaitClass`, `WaitsGraph`, `Reach` |
| `run-entries.js` | new, out of `runs/inspector.js` | `landedLine`, `runParts`, `dayEntry`; typedef `RunItem` |
| `runs/items.js` | new | `lookIn`, `runItem`, `overAt`, `clockItems`, `flowItems`, `ISSUE_FLOW` |

- **What stays where it was.** `runs/states.js` gains `isUnderWay`. `runs/waits.js` makes the nodes, `issueNodes(models,
  place)`, and keeps its ranking, its table of classes and the Tab Blocking. `runs/inspector.js` keeps everything of an
  issue. `work-board/record.js` keeps `landedRuns`, which gives `RunGroup`s, `parentTitle`, its meanings of the verdicts
  and its words.
- **Where the keys stand.** `waitsOrbit(key, …)` draws the Orbit at `<key>/orbit`, `waitsList(key, …)` its Rows at
  `<key>/list/<identity>`, and `waitsLegend(key, …)` takes the Legend's own key. A Row of the landed runs and of the
  clock stands at the issue's identity, `#<n>` for one of the place's repository and `<owner>/<name>#<n>` for another.
  The repository work board hands the clock one group, `runs`, with no heading.
- **What the graph of waits does with what the plan leaves open.** Of two nodes with one key the first stands, and a
  node whose `waitsOn` names another twice waits on it once.
- **Tests.** `test/gating/folders.test.js`, four cases. They read every file below `src/boards/`, however far down it
  stands, a file in a folder of a folder belonging to the first of the two; they find a specifier between quotes, in
  code and in comments, and that of an `import(…)` between backticks too; and they find a module that gives on a name it
  imports through `export … from`, in a list of its exports, as its default, or as the whole value of a constant it
  exports, a cast about it or none. A name declared with `let` or `var` is read as a constant is, and so is the first
  of several names that one statement declares; a member of a namespace that the module imports, given on as such a
  value, is found too. What a module makes of such a name is its own, and a name given on by a longer way,
  through a constant that the module does not export at once, is not found. A component file and a deterministic file
  for each of the seven shared modules, and `test/component/boards/runs/items.test.js`. The cases of `runs/run.test.js`,
  `runs/clock.test.js` and `runs/flow.test.js` moved with their files, their names, data and assertions as they were,
  each handing in the items a work board's Rows make; the two cases of `runs/waits.test.js` that call `reach` alone
  moved to `waits.test.js`, on nodes. `runs/read.test.js`, `runs/states.test.js` and `runs/inspector.test.js` gain one
  case each.

### S2: The data read

The kind reads and checks the blocks it read past, and draws nothing of them yet: every tree it makes is the one it made
before, and no expected document changes.

| Module | Stands | Exports |
|---|---|---|
| `src/boards/reading.js` | gains the reader of an object's names that are free text, and gives out its `field-type` | `pairsOf`, `wrongType` |
| `src/boards/plan-board/standing.js` | gives out its list without repeats, which now keeps an entry with no identity | `eachOnce` |
| `src/boards/plan-board/read-impact.js` | new: the consequences, the ABI dumps among them | `readImpact`, `readCountOrList` |
| `src/boards/plan-board/read-classes.js` | new: the test classes of a board and of a unit | `readTests` |
| `src/boards/plan-board/read-footprint.js` | new: the lines a change touched, folder by folder | `readFootprint` |
| `src/boards/plan-board/read.js` | reads `impact`, `tests`, `roadmap`, `followUps`, `notes`, `documents[].note`, `links.repoBoard`, `links.repoPage`, `links.workBoard` and `asBuilt.footprint`; of a unit `run`, `runs`, `tests` and `dates`, and `created` and `landed.date` of its `reading` | |
| `src/boards/plan-board/read-run.js` | the board's own trail is read with each line's `column` as its `phase`; a mirror's trail as before | `readPhasedTrail` |
| `src/boards/plan-board/types.js` | the types of [The data read](plan.md#the-data-read), with `Pairs`, `PhasedLine`, `DumpFigures` and `TestResult` named for what the plan writes in place | |

- **A unit's days.** `BoardUnit.dates` holds the unit's own days where its data holds `dates`, an empty one too, and
  they alone; else the days read of its board, `reading.created` and `reading.landed.date`; and nothing where neither
  holds a day. `Reading` keeps its two days as they are read.
- **What the readers do where the plan leaves it open.** An older code of a test set written as a number is a count: one
  below 0 or not whole is a `field-form`. A note that is neither a string nor a list, and an entry of a note that is
  neither a string nor an object, is a `field-type` at it. A list of a note whose entries all say nothing leaves the
  note out, as an empty list does. `tests.other.byModule` as an empty object is held as a list with no module, and the
  block `other` without `byModule` as none. A record of the lines by folder that is not whole is still read through, so
  a fault inside it is told. A repository of a roadmap's item and of a follow-up that is the board's own is left out, as
  on a Row.
- **Tests.** `test/component/boards/plan-board/read-impact.test.js`, `read-classes.test.js` and `read-footprint.test.js`,
  new, with three, three and two cases. `read.test.js` gains four cases, and `read-run.test.js`, `history.test.js` and
  `standing.test.js` one each; `test/component/boards/reading.test.js` and `test/deterministic/boards/reading.test.js`
  one each. Seventeen cases in all. A block's case holds, for every field the block reads, that the field taken away,
  `null`, an empty string and white space alone read alike, and that a value of another JSON type is one problem at its
  place; `models.js` gains `placed`, `assertLeftOutAlike` and `assertRefused` for it.
- **Standing cases that changed.** In `read.test.js`, `reads the smallest board` and `reads each field of a board and of
  a Row` expect the two lists every model now holds, the phase of a line of the trail and the note of a document. `reads
  past what it does not draw` no longer hands in the fields that are read; it hands in what is still read past: a
  unit's `closedOutside` and `entry`, a run's record's `activeMs` and `sized`, a note's `retime`, `backfill` and
  `reword`, `changes[].link` and `.source`, `dump.computed.from`, `dumps[].module`, the `base` and `updated` of `tests`,
  `footprint.computed.from`, and a field no table names in each new block.

### S3: What is derived

What several displays read of the new blocks is worked out once, with the board, and nothing draws it yet: no expected
document changes.

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `states.js` | gains the eight tables of states and the three tables of names | `RECONCILIATIONS`, `COMPATIBILITIES`, `EFFECTS`, `NEEDS`, `API_CHANGES`, `DUMP_CHECKS`, `STAGE_ENDS`, `TEST_RESULTS`; `PARTY_KINDS`, `TIERS`, `EXTEND_TIERS` |
| `references.js` | gains the nine selection keys | `statementsKey(state)`, `stageKey(id, place)`, `cellKey(row, id, place)`, `linkedKey(row, set)`, `classKey(list, identity)`, `consequenceKey(section, n)`, `seamKey(path, place, name)`, `folderKey(path)`, `fileKey(path)` |
| `impact.js` | new: what the consequences come to | `SECTIONS`, `weighedOf`, `entryNamed`, `releaseWords`, `systemOfEntry`, `compatFloor`, `compatOf` |
| `classes.js` | new: what is derived of the test classes | `TEST_SETS`, `classesOf`, `setOf`, `outcomeOf`, `outcomeWords`, `worstOf`, `linkedTo`, `otherOf`, `testsIn` |
| `footprint.js` | new: the folders by their lines | `FILE_KINDS`, `COUNTED`, `linesOf`, `countedIn`, `foldersIn`, `folderTone`, `rowsAt` |
| `kind.js` | derives `weighed`, `classes` and `lines` once with the board | |
| `types.js` | `Board` gains `weighed?`, `classes` and `lines?`; the types of what is derived, with `Compatibility`, `KnownRelease`, `TestSetName` and `TestOutcome` named for what the plan writes in place | |

- **The selection keys.** A stage's key and a Cell's take the stage's id and its place among the stages, and put `at/`
  before the place of a stage with no id. `seamKey` puts the dump's path and the name through `keyPart`, and for a dump
  with no path takes `at/` and the dump's place among the dumps, from 1, as a stage with no id does: `keyPart` leaves no
  `/` in a path, so no path is `at/` and a number; `folderKey` and `fileKey` take the path as the data writes it;
  `classKey` takes a class's identity as its element keys hold it.
- **The Maps.** `Classes` holds `byRow`, the classes of `each` linked to a Row, by the Row's id, which `linkedTo` reads.
  `Lined` holds, beside what the plan lists, `byFolder` and `byFile`, the ids of the Rows that reach a folder and a
  file, which `rowsAt` reads; they are made once, from each Row's reach, by the folders that begin a path and the paths
  that a folder begins.
- **What the derivations do where the plan leaves it open.** `entryNamed` passes over white space at the ends of an
  address. A change's `row` is a Row that has a unit. `Shown.folder` is the deepest of the folders drawn as one, and
  `label` holds the names of all of them. `rowsAt` takes a path for a folder's where the record keeps a folder of it,
  and for `./`; else for a file's. `otherOf` gives a module's sets in the order they are drawn, and leaves an older
  code's count out where the module holds the set's name too. `worstOf` of no class is `not-run`. A `testSet` written
  `none` is no set's name, and goes on to the older code. A folder's tone follows its `system` alone, as on the HTML
  board: one that names no system of the board, several among them, is `strong-neutral`.
- **The expression of a test set's folder** is put together from the table's names with `new RegExp`, since the
  literal runs past the line length.
- **Tests.** `impact.test.js`, `classes.test.js` and `footprint.test.js`, new, with eight, eight and ten cases;
  `states.test.js` and `references.test.js` gain one each. Twenty-eight cases in all. `models.js` makes its board with
  the three that the kind derives.

### S4: Decisions and the final state

The board has the Tabs Decisions and As built after Design and Timeline, As built with its sub-Tab Final state. The
sixteen expected documents change by this, and keep every key they held ([The expected
documents](#the-expected-documents)).

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `entry-parts.js` | new, out of `inspector.js` | `disclosed`, `headedProse`, `headedList`, `referenceFact`, `rowName` |
| `row-entry.js` | new, out of `inspector.js`: a Row's entry, with its columns and a unit's parts | `rowEntry` |
| `inspector.js` | keeps `inspectorOf`, the entry of an option and that of a section, and joins the entries of the statements' states after them | `inspectorOf` |
| `decisions-tab.js` | new: the Tab Decisions | `decisionsTab` |
| `as-built-tab.js` | new: the Tab As built, with the sub-Tabs that stand | `asBuiltTab` |
| `final-state.js` | new: the sub-Tab Final state | `finalState`, `statementEntries` |
| `design.js` | gives out the words for a board with no Row and the marks of a Row's As built Cell | `noneWords`, `builtMarks` |
| `row-parts.js` | gains the lines of changes, out of `inspector.js`, and a unit by its number and its name | `changeLines`, `numberedName`, `unitChoice` |
| `legends.js` | reads both sides of a Switch and a state's word behind a count; tells the Ring round all the Rows from that of the unit up next; gains the Legends `systems` and `reconciliation`, and takes what a display hands for them | |
| `kind.js` | joins the two Tabs | |

- **The inspector taken apart, no key changed.** A Row's entry is made in `row-entry.js` as it was, from the parts of
  `entry-parts.js`, and every key and word of it stands. After its four columns `rowEntry` calls, in one order, what
  each display has of a Row; none stands yet. `disclosed`, which was `columnOf`, gives nothing where it would hold
  nothing. The second half of `runLine`, what holds a unit back and what is read of it, stands as a function of its
  own in `row-parts.js`, not given out yet.
- **The entry a change names** stands as words on Final state, `Consequences: <the section's title> · <the entry's
  name>`, and chooses nothing until the entries of the consequences have their entries in the inspector.
- **What the displays do where the plan leaves it open.** A change's `when` is a Text with no role, as `changeLines`
  writes it. The sentence `None: the impact as built is the impact the plan recorded.` holds its words at `/words`,
  the word `Source` at `/source` and the reference at `/ref`. A unit's Card among the changes holds its changes that
  are drawn, numbered among them. The caption of the files is left out where the Row names none. The Legend `systems`
  of Decisions holds `no system colour` where a Row with an option has no system's colour, as `systemEntries` gives
  it. On Final state a change of no single system brings both `no system colour` and the entry `apart`. A statement
  is counted on an issue's board alone, and of a Row that is no unit.
- **The Legends.** A display hands its board, and, new: `systems`, the slugs of the systems it drew; `none`, its words
  for what has no system's colour; `apart`, whether it drew a change of no single system; and `display`, its name.
  The entry of a landed unit with no record is read from the dashed line whose key ends `/own/missing`.
- **Tests.** New: `entry-parts.test.js` (4 cases), `row-entry.test.js` (the six cases of a Row's entry, moved from
  `inspector.test.js` with their names, data and assertions), `decisions-tab.test.js` (4), `as-built-tab.test.js`
  (1) and `final-state.test.js` (11). `legends.test.js` gains four cases, `design.test.js` one and
  `row-parts.test.js` two. `inspector.test.js` keeps four cases, `orders the entries` with the statements' states
  after the sections. `kind.test.js` holds the Tabs of the smallest board. The gating case on Legends goes over the
  WIP Panel, Design, Decisions and Final state of each of the sixteen boards, a display walked to where another
  begins, with the tone of an option's Row, of a Row's Card and of a change's Card, each part of the statements' bar
  and the dashed line of a landed unit with no record among the looks.
- **What waits for a later stage.** The gating case on states takes `RECONCILIATIONS` when the fixture boards are
  filled: `planned` shows in none of the sixteen documents today, `partly reconciled` in one and `as built` in two.
  The case `holds its sub-Tabs in their order, How it was built on an issue's board alone` holds the sub-Tabs that
  stand.

### S5: Consequences

As built holds its sub-Tabs Who feels it and Consequences after Final state. The sixteen expected documents change by
this, and keep every key they held ([The expected documents](#the-expected-documents)).

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `who.js` | new: the sub-Tab Who feels it | `whoFeelsIt` |
| `consequences.js` | new: the sub-Tab Consequences, the inspector's entries of the consequences, a unit's own consequences in its Row's entry, and what an entry says by its marks | `consequencesTab`, `consequenceEntries`, `unitConsequence`, `entryPills`, `releaseBadge`, and for its neighbours `entryTone`, `compatPill`, `effectLook`, `needLook`, `kindTag`, `sourceLine` |
| `dumps.js` | new: the ABI dumps compared, the classes after each unit's merge, and the inspector's entries of the new interfaces | `dumpsPart`, `mergesPart`, `tierBadges`, `seamEntries`, and for its neighbours `seamNamedBy`, `unitsMerged` |
| `impact.js` | gives out the reader of a release that is known | `knownRelease` |
| `row-entry.js` | calls a unit's own consequences after a Row's four columns | |
| `inspector.js` | joins the entries of the consequences and of the new interfaces after those of the statements | |
| `final-state.js` | the entry a change names chooses that entry | |
| `as-built-tab.js` | joins the two sub-Tabs | |
| `legends.js` | gains the Legends `parties`, `compatibilities`, `effects`, `needs`, `changes`, `release`, `tiers`, `dumps`, `seams` and `merges` | |

- **Who feels it.** Three tracks stand on the Orbit on every board, an empty one an empty Group, and a kind no table
  knows stands on the outermost. An entry carries its number in the data on its Chip and on its Row.
- **Consequences.** The four sections stand each as a Panel with its count; the ABI dumps stand before the entries of
  the API on an issue's board, and the classes after each merge there on a tracking issue's board, which also holds
  the units' Panel.
- **The entries of the inspector.** An entry of the consequences is chosen by `consequence:<section>/<n>`, a new
  interface by `seam:<dump>/<name>`, the dump by its path, or by `seam:at/<n>/<name>` in a dump with no path. A unit's
  Row's entry gains `Its consequences` on a tracking issue's board.
- **What the displays do where the plan leaves it open.** A dump with no path is named and keyed by its place in the
  data's list, counted before a path named twice is dropped: it is drawn as `Dump <n>`, its Card stands at
  `…/dump-at/<n>`, and an interface of it is chosen by `seam:at/<n>/<name>` and has its entry at
  `about/seam-at/<n>/<name>`, beside the `…/dump/<path>`, `seam:<path>/<name>` and `about/seam/<path>/<name>` of a dump
  with a path, so that a dump whose path is the very words another is drawn by is not taken for it. Of two interfaces of
  one dump that one API entry names, the entry's Badge carries the first. A new type that the data names twice is said
  once, and the figure of the classes stays as the data counts it, since two classes of one name stand in two packages.
  A move that names no other dump says how many classes moved and which way, and ends there; among the dumps that did
  not change it reads `<n> classes to <path>`, beside a changed dump with no path too. The sentence on the dumps that
  did not change lists each as `<path> <n> classes`, joined by a comma. Where the dumps were read stands as a line of
  its own within the lede's line. An interface's `Returned by` is left out where no member returns it; `Supplied
  implementations` and `Taken by` say `none in the dump` and `no member of the dump takes it`. A unit's Bar among the
  merges says its first part as `<n> at the unit's base`. The Legend `systems` of Consequences holds the systems of the
  entries and units drawn in a system's colour, of the units among the merges, and of the API entries that name a new
  interface.
- **The Legends.** A part of a Bar whose tone the constructor left out is read as its Bar's. The Bars of the dumps and
  those of the merges are told apart by their keys.
- **Tests.** New: `who.test.js` (5 cases), `consequences.test.js` (6) and `dumps.test.js` (11). `row-entry.test.js`
  gains `adds a Row's six further parts in their order, each only where it applies`, which holds the one part that
  stands. `legends.test.js`'s case `writes each new Legend of what was drawn` goes over the ten new Legends.
  `inspector.test.js`'s `orders the entries` has the consequences and the new interfaces after the statements,
  `as-built-tab.test.js` and `kind.test.js` the three sub-Tabs, and `final-state.test.js` the entry a change chooses.
  The gating case on Legends goes over Who feels it and Consequences too, six displays of each of the sixteen boards:
  the tone of an entry's Chip, Row and Card, of a new interface's Row and of a unit's Row among the merges, the Tag of
  a system and of a new implementation, the Badges of the release and of the tiers with each mark they carry, each
  part of a Bar of the dumps and of the merges, the Orbit, and what a new interface's Row holds.
- **What waits for a later stage.** The five further parts of a Row's entry, each with its display.

### S6: How it was built

As built holds, on an issue's board, its fourth sub-Tab, How it was built: each Row against the implementation stages,
and under them the lines the change touched, folder by folder. The eleven expected documents of the issues' boards
change by this, and keep every key they held ([The expected documents](#the-expected-documents)); those of the five
tracking issues' boards keep every byte.

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `how-built.js` | new: the sub-Tab How it was built, the inspector's entries of a stage and of a Row at a stage, and a Row's stages in its entry | `howItWasBuilt`, `stageEntries`, `cellEntries`, `stagesPart` |
| `folders.js` | new: the lines by folder as drawn, the inspector's entries of a folder and of a file, and a Row's files in the change in its entry | `foldersPart`, `folderEntries`, `rowFilesPart` |
| `footprint.js` | gives out the deepest folder a record keeps that begins a path, which a file's Row and its entry choose | `deepestIn` |
| `as-built-tab.js` | joins the sub-Tab on an issue's board alone | |
| `row-entry.js` | calls a Row's stages and its files in the change after a unit's own consequences | |
| `inspector.js` | joins the entries of the stages, of the Cells of the Rows by stage, and of the folders and the files, after those of the new interfaces | |
| `legends.js` | gains the Legends `matrix` and `lines`; `stages` explains a stage its run did not finish, and has the display's own words for a finished stage and for the one at work among the Rows by stage; `marks` has there the two entries of a stage's column | |

- **The Rows by stage.** A Row holds a Cell for each stage that touches it, and for no other, then its end: its own
  state, with how many stages touch it or, where none does, the Tag `no stage` or `left for later`. A stage is known by
  its id, and one with none by its place: `stage:at/<n>` where it is chosen, `…/stage-at/<n>` in the keys of a list of
  stages, beside `…/stage/<id>`. On a run that has landed or was stopped, a stage that is not done reads `not finished
  when the run ended`, and none carries the mark of the stage at work. With no stage recorded, one of four sentences
  stands in place of the facts and the Rows.
- **The lines by folder.** A Panel, with its own words where no record stands. With a record: what the change comes
  to, each kind of file, and a Switch whose two sides, without the generated boards and with them, hold each the
  ShareBar of the top folders, a Disclosure for each folder that holds folders, with the ShareBar of its own level and
  its own files as the last part, a line for a folder that holds none, and the largest files. The contract's schema
  holds no element for one bar of nested parts, and does not change.
- **The entries of the inspector.** A stage is chosen by `stage:<identity>`, a Row at a stage by `cell:<Row
  id>/<identity>`, a folder by `folder:<path>` and a file by `file:<path>`. A folder and a file have one entry each,
  though both sides of the Switch draw them. A Row's entry gains `Its stages · <n>` on an issue's board, and `Its
  files in the change · <n>` where the board records the lines by folder and the Row reaches one.
- **What the displays do where the plan leaves it open.** Each count stands with its noun by the count: `1 stage`, `1
  Row`, `1 file`, `1 line`. A stage's fact `finished` stands wherever its time is recorded, and reads `time not
  recorded` for a done stage recorded late. The heading of a stage's Rows counts each id it names once, an id no Row
  has among them. The two entries of `marks` among the Rows by stage are `…/active` and `…/held`, as the marks they
  explain are named elsewhere. The Legend `matrix` stands where the Rows by stage are drawn, and not beside the
  sentence for no stage; its first two entries stand with it, the two of the Tags where drawn. The entry `…/part` of
  the Legend `lines` stands where a ShareBar is drawn, `…/read` wherever the record names its merge. The Legend
  `systems` of the lines by folder holds the systems of the folders drawn in a system's colour, on either side. In a
  Row's entry the file and the folder of a line each choose themselves alone; in the display a folder chooses the Rows
  it reaches with itself, and a file its folder and its Rows. A file at the repository's root chooses no folder. The
  moment of a stage's `started` and `finished` stands below the fact at `…/date`, and the word of a file's kind and of
  its lines in its two Cells at `…/kind/word` and `…/lines/words`.
- **A folder stands once over the whole record**, whatever folder holds it: the first of a path counts, a folder before
  those it holds, and a later one is left out with what it holds. A folder that the record names `./` stands in the
  place of the files at the root. **A file's kind is worded by `kindWords`**, which asks the table whether it holds the
  name before it reads it: a kind no table knows stands by its own word, `constructor` too, a name that every object
  answers to.
- **The Legends.** A Row's own state at the end of its Row is not read as a stage's, so that a Row recorded in
  progress on a board whose run is over brings no entry of a stage at work.
- **Tests.** New: `how-built.test.js` (7 cases) and `folders.test.js` (7). `inspector.test.js` gains `has one entry for
  each subject`, with a folder and a file that both sides draw, and its `orders the entries` has the stages, the
  Cells, the folders and the files. `row-entry.test.js`'s `adds a Row's six further parts in their order, each only
  where it applies` holds the three parts that stand. `legends.test.js`'s `writes each new Legend of what was drawn`
  goes over `matrix`, `lines`, a stage not finished and the words of `stages` and `marks` among the Rows by stage.
  `as-built-tab.test.js` and `kind.test.js` have the four sub-Tabs of an issue's board. The gating case on Legends goes
  over How it was built and, as a display of its own, the lines by folder, on the eleven boards of an issue: the tone
  of a Row of the Rows by stage, the two Tags at a Row's end, what the Rows by stage say by their absence and their
  count, and each part of a ShareBar of the lines by folder by its tone.
- **What waits for a later stage.** Three further parts of a Row's entry, each with its display. The case `has one
  entry for each subject` gains a run's issue that is a unit too when the Tab of the units' runs stands.

### S7: Tests

The board holds, after As built, the Tab Tests: the test classes by what the change did to them, every other test by
module, and, where a class is recorded, each Row against the test sets of the classes linked to it. On a tracking
issue's board the classes are its units', and a unit stands where a Row does. All sixteen expected documents change by
this, and keep every key they held ([The expected documents](#the-expected-documents)).

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `tests-tab.js` | new: the Tab Tests with its sub-Tabs, the inspector's entries of a class and of a Row's classes of one set, and a Row's test classes in its entry | `testsTab`, `classEntries`, `linkedEntries`, `rowClassesPart` |
| `kind.js` | joins the Tab after As built | |
| `row-entry.js` | calls a Row's test classes between its stages and its files in the change | |
| `inspector.js` | joins the entries of the classes and of the Cells of By Row after those of the Rows by stage, before the folders and the files | |
| `legends.js` | gains the Legends `sets`, `results` and `linked` | |

- **Added, Amended, Relevant.** Each is a sub-Tab named with its count of classes. Its classes stand by test set, a
  heading for each set with its classes and its tests, and a Card for each class: its short name, which chooses it,
  its module, its result with the counts of its latest run, the stage that brought it, and the Rows it verifies. On a
  tracking issue's board a Card names its unit, and the list opens with the units that record tests, each with its
  results, and those that record none. A list with no class says why, by whether the run is over and whether the board
  records tests at all.
- **Other.** Every other test by module, a Cell for each test set and one for all, the Cells of a module adding up to
  it. A count of 0 stands as 0.
- **By Row.** The first sub-Tab, and only where the board, or a unit's, records a class. Each Row of the code, or each
  unit, holds a Cell for each set of the classes linked to it, with the worst result of the latest runs and the count,
  and at its end how many classes it holds, `none linked`, or `no tests recorded` for a unit whose board records no
  test. A Cell chooses its Row, its classes of that set and itself. Below stand the classes linked to no Row, each with
  its set and, where it names an id no Row has, that id.
- **The entries of the inspector.** A class is chosen by `test:<list>/<identity>`, a Row's classes of one set by
  `tests:<Row id>/<set>`. A class's entry holds its full name, its set, its tests, its latest result with the review
  that ran it, the Rows it verifies and its stage. A Row's entry gains `Its test classes · <n>` on a board that records
  a class, with one sentence where no class names the Row.
- **What the displays do where the plan leaves it open.** Each count stands with its noun by the count: `1 class`, `1
  test`. A Row's test classes stand in the entry of every Row of a board that records a class, the Rows outside the
  code among them. A class linked to no Row is keyed `tests/by-row/unlinked/<identity>`, with its parts `/name`,
  `/set`, `/unit` and `/away`. The Rows of By Row stand under their group's name alone. The count of a Cell stands at
  `…/count`, the words at a Row's end at `…/end/words`. A module of Other is keyed by its name on an issue's board and
  below its unit on a tracking issue's.
- **The Legends.** `sets` holds a test set where an element of the display carries its tone, and what stands for no
  test set where its heading or its Cell is drawn, so that a class named after a set brings none. `results` holds a
  result where a Pill shows it. `linked` holds a Cell's entry where a worst result stands in a Cell of By Row, and the
  two of a Row's end where their words are drawn.
- **Tests.** New: `tests-tab.test.js` (9 cases). `legends.test.js`'s `writes each new Legend of what was drawn` goes
  over `sets`, `results` and `linked`. `row-entry.test.js`'s `adds a Row's six further parts in their order, each only
  where it applies` holds the four parts that stand. `inspector.test.js`'s `orders the entries` has the classes and the
  Cells of By Row. `kind.test.js` has the Tab and its sub-Tabs. The gating case on Legends goes over By Row on the two
  boards that draw it and over the four other sub-Tabs on all sixteen, thirteen displays in all: a Card's and a Cell's
  tone by its set, each result's Pill, a Cell of By Row and the words at a Row's end.
- **What waits for a later stage.** Two further parts of a Row's entry, each with its display. The case `has one
  entry for each subject` gains a run's issue that is a unit too when the Tab of the units' runs stands.

### S8: Landing Order and Run record

A tracking issue's board holds, after Tests, the Tab Landing Order, and last the Tab Run record where a unit's run or
filing day is recorded, which one of the sixteen fixture boards does. What waits on a unit, the landed runs, the
clock and the figure of days are drawn by the modules of `src/boards/` that the work boards draw from. The five
expected documents of the tracking issues' boards change by this, and keep every key they held ([The expected
documents](#the-expected-documents)); those of the eleven issues' boards keep every byte.

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `landing-order.js` | new: the Tab Landing Order, and what waits on a unit in its Row's entry | `landingOrderTab`, `waitsPart` |
| `record-tab.js` | new: the Tab Run record, a unit's run in its Row's entry, and the inspector's entries of a run of a unit's own unit and of a day | `recordTab`, `runEntries`, `dayEntries`, `landedRunPart` |
| `tiles.js` | gives out how a review ended, by the route it is handed in place of the run | `resultOf(review, { route, over })` |
| `kind.js` | joins Landing Order on a tracking issue's board, and Run record where it stands | |
| `row-entry.js` | calls what waits on a unit and its run after a Row's files in the change | |
| `inspector.js` | joins the entries of the runs and of the days after those of the folders and the files | |
| `legends.js` | gains the Legend `blocks`; `marks` asks for an Arrow to a Verdict being written of an Arrow in the tone accent alone | |

- **Landing Order.** The units in columns, a unit one column after the furthest of its blockers among the board's
  units. The columns are read by a walk from each unit to its blockers; a unit met again before its own column is
  known counts as standing in the first, and a column a loop leaves with no unit is left out. A unit's Card carries
  the marks of its work and an Arrow to the Card of each unit it blocks, `neutral` where the unit it goes from has
  landed and `warning` where it has not. A blocker that is no unit of the board has neither Card nor Arrow. With no
  unit the Tab holds its lede and one sentence.
- **What waits on a unit**, in its Row's entry on a tracking issue's board: how many units wait and how far, the Orbit
  of `waits.js` with the unit at its centre, the same units as a list, a caption where the waits form a loop, and the
  Legend of the classes drawn. A unit recorded in progress or partially built is at work there, with a run that names
  it or without; on a board that has landed or was stopped none is at work or up next.
- **Run record.** The runs of the board are one list, the same for the Tab and for the inspector's entries, made
  each time it is asked for: each unit's own run, and the runs of the units of a unit that is itself a tracking
  issue. An issue stands once, a unit of the board before any that a list of runs names, and a unit with such a list
  is a heading and never a run. The landed runs stand in the group `own` and a group
  `units/<Row id>` for each such unit, a group's runs in the order they merged and the groups in the order of their
  first; the clock holds every run, landed or not; the figure counts the units with an issue, and leaves out, and
  counts, one that is dropped, deferred or left for later. The Tab stands where a landed run has a record, a run has a
  timed visit, or a unit the figure counts has a filing day.
- **How a review reads there.** By `resultOf` with the review's own route, and `over` for the run of a unit that has
  landed and for one that merged: a review left running on such a run reads `no verdict recorded`. The Tile of the
  board's own reviews hands `resultOf` the route that answers the review, its own or that of the run's fix.
- **The entries of the inspector.** A unit's Row's entry gains `What waits on it` and, for a unit with a run, `Its
  run, as its board records it`. A run of a unit's own unit that merged or has a timed visit has an entry chosen by
  its issue's key, with the unit it is part of; a day of the figure is `day:<date>`.
- **What the displays do where the plan leaves it open.** A unit's line `/reading` names its repository as the data
  writes it, `<owner>/<name>`. A run of a unit's own unit is of the board's own repository, since the data has its
  number alone. A run has merged where its record holds `merged`; it has a time for its merge where that names a day.
  A unit with no issue has no run on the Tab, and its Row's entry still holds its run. The Legend `systems` of Landing
  Order holds the systems of the units, and `no system colour` where one has none.
- **The Legends.** An Arrow is read in its own tone, and in its Card's where the constructor left it out. Run
  record's Legends are those of `landed-runs.js`, `clock.js` and `flow.js`.
- **Tests.** New: `landing-order.test.js` (6 cases) and `record-tab.test.js` (10). `tiles.test.js` gains `reads how a
  review ended by the route it is handed` and `takes a review's route from the fix that answers it`;
  `legends.test.js` gains `takes an accent Arrow alone for a Verdict being written`, and its `writes each new Legend
  of what was drawn` goes over `blocks`. `row-entry.test.js`'s `adds a Row's six further parts in their order, each
  only where it applies` holds all six. `inspector.test.js`'s `orders the entries` has the runs and then the days on
  a tracking issue's board, and its `has one entry for each subject` an issue that is a unit and stands in a list of
  runs. `kind.test.js`'s `makes a tracking board and a roadmap with no unit` holds the Tabs of a tracking issue's
  board, Run record last. The gating case on Legends goes over Landing Order on the five boards of a tracking issue,
  fourteen displays in all: the tone of a unit's Card and each Arrow by its tone.
- **What waits for a later stage.** The Context, and with it the walk of the footer by the gating case on the
  inspector.

### S9: The Context

Every board holds the Context, a Panel, as the first part of its footer, before the two parts that stood. All sixteen
expected documents change by this, and keep every key they held ([The expected documents](#the-expected-documents)).

| Module of `src/boards/plan-board/` | Stands | Exports |
|---|---|---|
| `context.js` | new: the Context, its Cards and its Legends | `contextPanel` |
| `row-parts.js` | gives out what holds a unit back and what is read of it, the second half of a run's line, which goes on calling it | `heldLines` |
| `kind.js` | joins the Context to the footer, first | |

- **The Cards**, in a grid of three columns: the parent's roadmap item that the board is, on a tracking issue's board
  whose roadmap names an item with its issue's number and no other repository; the roadmap; the follow-ups and
  related issues; the trail; the plans and documents; and the notes, where the data has one. A Card's first line is
  its count, with a moment where it has one. After the Cards stand the Legends of what they drew: the systems, the
  states, the units' runs and the marks.
- **The roadmap**, by the first that fits: a tracking issue's units, each a line of its number, its issue and its
  Row's name, its state, how its run goes and the Tag of the unit up next, with what holds it back and what is read
  of it below for a unit with no mirror of its run; the items of the roadmap an issue's data holds, the board's own
  marked `this board` with its section of the roadmap; for an issue with a parent, one sentence that names the parent
  and the repository work board; for any other, one that names both of the repository's boards. An item's state is a
  caption in small letters, read in either case of letters.
- **The follow-ups** stand by their issue, else by their name with `not filed`, else by their place in the data's
  list, one named twice once; **the trail** holds the milestones and the trail's lines in one list in the order of
  their moments, a line that says a run did not run left out and not counted; **the documents** stand in the data's
  order, then the repository work board and the repository state board, then each system whose name opens something;
  **the notes** under their names, in the order of the names' code units.
- **The repository's two boards.** The work board opens by the key of the `board.json` beside its page, the state
  board by its file. Where the data's `links` stand and name none for a board, or one that leads out of the
  repository, its words stand and open nothing; with no `links` at all the two stand at the repository's own places.
- **What the Context does where the plan leaves it open.** A Card's count stands at `…/count/words` and its moment at
  `…/count/at`. In the two sentences of the roadmap the parent's Chip stands at `…/words/parent`, and the words that
  open the two boards at `…/words/work-board` and `…/words/state-board`. An item's caption `this board` stands at
  `…/this`. A document with no path stands as a Text of its label at `…/ref`. An entry of a note is a line `…/<n>` of
  its words, `…/text`, and its moment, `…/when`, a note that is a text being a list of one. A milestone whose label
  begins as a line of a run that did not run stands, since such a line is the trail's alone. Items of a roadmap that are
  one issue stand once, the first that names it, in the roadmap's lines and in the count `<k> of <n> items` of the
  board's own item alike. A phase is worded by `phaseWords`, which asks the table whether it holds the name before it
  reads it: a phase no table knows stands as it is written, `constructor`, `toString` and `__proto__` too, names that
  every object answers to. No line of the Context chooses anything.
- **The Legends.** `marks` holds the unit up next where its Tag stands, with no Ring drawn beside it there.
  `systems` holds the systems whose names the documents draw in their colours.
- **Tests.** New: `context.test.js` (9 cases). `row-parts.test.js` gains `says what holds a unit back and what is
  read of it, whatever its run`. `kind.test.js` gains `hands its displays what it derived once` and `keeps each key
  its own where the data's names are words of the keys`, and its `makes a valid document of the smallest board`
  holds the Context first in the footer. The gating case on Legends goes over the Context on all sixteen boards,
  fifteen displays in all: a system's name in its colour and the Tag of the unit up next; the Tag of a phase says its
  own word. The gating case on the inspector walks the footer too.
- **What waits for a later stage.** The gating case on the Tabs of each board, with the first child of the footer,
  which the plan writes for the eighteen boards.

### S10: The fixture boards

Eighteen fixture boards of this kind stand, and twenty-three expected documents with the five of the work boards. The
kind's code did not change for them.

- **The data.** The data documents of boards 5, 6, 7, 9, 10, 12, 14, 15 and 16 gained their values, and boards 17,
  `other-owner/example-books/docs/plans/2-page-reader/plan.json`, and 18,
  `other-owner/example-parts/docs/plans/3-parts-form/plan.json`, are new. Each of the eleven files was written by a
  throwaway script from the block [the plan](plan.md#the-fixture-boards) gives, a value set at the path its name
  says, a new field last in its object and the entries of a name that ends in `+` at the end of their list, and none
  was typed. Each has the bytes and the SHA-256 of the plan's table. Boards 1 to 4, 8, 11 and 13 were not touched.
- **That the added values disturb nothing that stood.** The kind as it stands at the baseline, `2b0dec3`, was run
  over each of the nine boards before and after: no key goes, and no `text`, `time`, `tone`, `state`, `glyph` or
  `value` changes. Boards 15 and 16 gain the three elements that name their parent, `header/facts/parent` with its
  label and its Chip; on board 15 the Chip of the issue it depends on, `wip/facts/depends/on/#40/number`, which is its
  parent, now opens the parent's board.
- **The index.** `contract/fixtures/boards/index.json` holds the nine new revisions and, at its end, the
  repositories `other-owner/example-books` and `other-owner/example-parts` with one board each, neither a live copy:
  13,764 bytes, as the plan says.
- **The expected documents.** `node test/gating/boards/write-expected.js` wrote eleven: those of the nine boards
  that gained values and of the two new ones. The other twelve, the five of the work boards among them, were
  `unchanged`, and a second run said `unchanged` for all 23. Their sizes are under [The expected
  documents](#the-expected-documents).
- **The Tabs of each board** are those of [the plan's table](plan.md#what-the-eighteen-show-between-them): How it was
  built on the twelve boards of an issue, By Row on boards 1, 3, 5, 6, 15, 16 and 17, Landing Order on the six boards
  of a tracking issue, Run record on all of those but board 13. Every entry of the eight new tables of states shows
  in one expected document or another, outside a Legend.
- **The seventeen cases of real data** stand on boards 17 and 18 at the elements the plan names, each with the words
  the plan gives; `wip/steps/remediation/visit/2027-03-09T10:30:00Z/body/route`, and
  `header/facts/as-built/text`, do not stand; and no element of board 18 holds `Run not running for`.

**Read through.** There is no browser on the machine of the build, so no document was drawn by the preview and read
on a page: **the documents were read as text, and no browser was used.** The reading of all eighteen in a browser is
owed, before the package's first release at the latest, as `CONTRIBUTING.md` has it where no browser is at hand
([`consequences.md`, section 6](consequences.md#6-follow-ups)). Each expected document was written out as an
outline, one line for each element that holds others, with its kind, its words, its tone, its state, what it chooses
and what it opens, the parts of a bar below it, and a subtree that repeats one already written named and not written
again.

| Boards | What was read |
|---|---|
| 17 and 18 | the outline of every Tab after Timeline and of the Context, line by line, against what [the plan says each must show](plan.md#the-two-further-boards) |
| 5, 6, 7, 9, 10, 12, 14, 15, 16, then 8, 11, 13 | of the same Tabs and the Context, every line that no board read before it holds, in this order |
| 4 and 1 | of the same, every line longer than a name that no board read before holds; the names of Rows, files and issues were passed over |
| 2 and 3 | of the same, the lines that the kind words itself and no board read before holds: the heads of Panels and Tabs, the Pills, the Badges and the sentences with a count. The prose of their data was not read |

The words of the outlines were held against the tables of the displays in the plan and, where the plan gives the
template's sentence for them, against that sentence. The reading found nothing to correct: no difference that [What
is left to a renderer, what is left out, and what is said
otherwise](plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise) does not name. What it
does not show: how a document looks when drawn, and the Tabs Design and Timeline and the run's Panel of the two new
boards beyond the seventeen elements that the gating case holds.

**Tests.**

- `test/gating/boards/plan-board/kind.test.js`: the count of boards is 18; the case on states holds the eight new
  tables; the case on Legends counts its displays over the eighteen boards, `[18, 18, 18, 18, 18, 18, 12, 12, 7, 18,
  18, 18, 18, 6, 18]`; and two new cases. `has the Tabs of each board, and the sub-Tabs of As built and Tests, in
  their order` holds, for each of the eighteen boards by its key, the Tabs in their order with the words and the key
  of each, the sub-Tabs with their counts, and the Panel `context` first in the footer. `shows each case that real
  boards brought` holds the seventeen cases at twenty-seven elements. Both make the board from its data, so that a
  value of the data put right makes the case fail.
- `test/deterministic/boards/plan-board/kind.test.js`: its two cases for each board go over the eighteen, and `keeps
  every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit lands` is new
  ([D6](#d6-the-case-on-the-other-tabs-keys-holds-a-fourth-board-and-what-stays)).
- `test/nonfunctional/boards/plan-board/kind.test.js`: the case on damaged data goes over two more small boards, an
  issue's and a tracking issue's, that hold every field of the other Tabs once, the `route` and the `inPlace` of a
  review of a unit's run among them, 418 places between them. The case states no fewer places than the documents are
  written with, 697 of the two boards that stood and 418 of the two small ones; among the odd values it puts at each
  place stands `constructor`, a name that every object answers to; and it gives each list one of its entries a second
  time, at its end, which is drawn once or refused. And three new cases, `makes an issue's board of 1,000 test classes
  and 40 stages by 200 Rows in a stated time`; `draws the lines of 5,000 folders in a stated time`, with 10, 100, 1,000
  and 5,000 folders at its four levels and 100 Rows, the evidence of each a file directly in one of the ten folders at
  the top, so that ten Rows reach each folder below it; and `makes a tracking board of 100 units with a run, tests and a
  dump each in a stated time`, each unit waiting on the one before it, a chain of 99 waits, and every fourth on the one
  before that too, so that the ways through the waits double 25 times.
- `test/e2e/boards/plan-board/kind.test.js`: the case takes board 16 by its key and asks the page for `Landing
  Order` and `Run record` beside `Design` and `Timeline`.

Ten cases more than with S9: two in the gating set, five in the deterministic set, four of them the two cases of each
new board, and three in the nonfunctional set.

### S11: The documents

What the change adds is said where a reader looks for it, with the texts [the plan gives](plan.md#the-documents).

| File | Stands |
|---|---|
| `README.md` | row 1 of the modules' table says `the repository work board, the org work board and the issue board, all but its Tab Source`; the first paragraph of `## The issue board` is the plan's; the example's comment names the seven Tabs ([D7](#d7-the-readmes-comment-stands-on-two-lines)). The section's last paragraph stands as it was |
| `CHANGELOG.md` | under `[Unreleased]`, `### Added`: the bullet of the issue board loses `Its other Tabs are planned.` and keeps its sixteen; one bullet more stands last, with the plan's words. Nothing under Changed |
| `contract/README.md` | the paragraph on selection keys names the nine more forms, after a section of a document's, and both forms of `seam:`, that of a dump with a path and `seam:at/<n>/<name>` of one with none |
| `CONTRIBUTING.md` | the bullet on where a kind of board stands says that `test/gating/folders.test.js` holds which of these folders may import from which; the one on the tests of the fixture boards says when the reading of an expected document in a browser may wait, and until when |
| `consequences.md` of `5-contract`, `6-js-elements`, `8-js-work-board`, `9-js-org-work-board` and `10-js-plan-board-core` | the twenty notes of [the plan's table](plan.md#documentation-impact), dated 2026-12-28, by additions alone: a row's note at the head of its first cell, a bullet's on lines of its own at its end, and that of the paragraph with its list in a paragraph after the list. The names of files, folders and functions in them stand in code spans |
| `dashboards-js/src/boards/plan-board/kind.js` | its opening comment names the Tabs the kind draws and says that the Tab Source is not among them ([D8](#d8-the-kinds-opening-comment-is-written-with-the-documents)) |

- **The README's example was run once as written**, from `dashboards-js/`: it prints the seven Tabs, `Design`,
  `Timeline`, `Decisions`, `As built`, `Tests`, `Landing Order` and `Run record`, one to a line.
- **Wrapping.** The new bullet of the CHANGELOG and the paragraph of the contract's README are wrapped at 120
  characters, their words as the plan gives them.
- **Tests.** No case is added or changed. The type check and the tests pass as with S10, and the writer says
  `unchanged` for all 23 expected documents.

### S12: The checks

The whole change, checked once more as it stands, from the plan's [S12](plan.md#s12-the-checks). With it twenty-six test
files change, and two modules that the tests share, `models.js` of the kind's component cases and `support.js` of the
nonfunctional ones: four files whose cases hand in lists of two
([D9](#d9-four-cases-on-steadiness-hand-in-lists-of-two)), and twenty-two that gain a case, an assertion or other data,
so that a case holds each block of code that real boards run ([The code that only real boards
reach](#the-code-that-only-real-boards-reach)), a stated time holds the readings it can ([What the checks of S12
filled](#what-the-checks-of-s12-filled)), and a case of its own holds each rule that an expected document alone held, or
nothing ([Each new case seen failing](#each-new-case-seen-failing)). Five modules of `src/boards/plan-board/` change
with them: `context.js`, `dumps.js`, `folders.js`, `footprint.js` and `references.js` read what the data names twice,
what it does not name, and a name that every object answers to, as [S3](#s3-what-is-derived), [S5](#s5-consequences),
[S6](#s6-how-it-was-built) and [S9](#s9-the-context) have it, and `contract/README.md` names the second form of `seam:`
([S11](#s11-the-documents)). Two comments change besides, that of `reachOf` in `footprint.js` and that of the record of
the runs in `record-tab.js`, each to say what the code does. No expected document changes by any of it.

**What the checks leave open:**

- nothing was run on Windows;
- no document was drawn and read in a browser, which is owed before the package's first release, and of boards 1 to 4
  the text was read in part, as **Read through** under [S10](#s10-the-fixture-boards) has it.

#### A clean copy

The working tree as it stands was copied whole to a scratch folder, without `node_modules` and without the
repository's history. From `dashboards-js/` there:

| Command | Result |
|---|---|
| `npm ci` | the packages of the lock file installed, 0 vulnerabilities reported |
| `npm run typecheck` | exit 0 |
| `npm test` | 1,436 tests: 1,434 passing, 2 skipped by design, 0 failing; 149 s, and 151 s in the working tree |
| `node test/gating/boards/write-expected.js`, twice | `unchanged` for each of the 23 expected documents both times, and the SHA-256 of each of the 23 files the same before the first run and after the second |

- The copy's `dashboards-js/` and `contract/` were then compared with the working tree's, file by file: no file
  differs, so the runs changed nothing.
- **What must not change**, read from `git status` and `git diff --stat` in the working tree: nothing is changed in
  `dashboards-js/package.json`, `package-lock.json` and `tsconfig.json`, in `.github/`, in `src/index.js`,
  `src/kinds/`, `src/elements/`, `src/preview/`, `src/cli/` and `bin/`, in `contract/schema/`, `contract/tokens/` and
  `contract/vocabulary/`, in `test/gating/contract/`, `test/gating/index.test.js`, `test/gating/boards/support.js` and
  `write-expected.js`. Of the data documents below `contract/fixtures/boards/`, the nine of boards 5, 6, 7, 9, 10, 12,
  14, 15 and 16 and the index are changed and the two of boards 17 and 18 are new; those of boards 1 to 4, 8, 11 and
  13 and of the five work boards are not changed, and neither are the five expected documents of the work boards.
- The boards' own files below `docs/plans/` stand changed in the working tree by the boards themselves and are no
  part of the change.
- **The sixteen expected documents against the baseline's**, compared once more by the throwaway script: 29,379 keys
  at the baseline, 54,720 now, none lost, and no `text`, `time`, `tone`, `state`, `glyph` or `value` changed on a key
  that stood.

#### Each case seen failing once

Each stage recorded its planted changes as it stood ([Each new case seen failing](#each-new-case-seen-failing)). What
was missing with the whole build standing, the planted changes that were made then, and the 397 changes of S1 to S9
planted once more in the tree as it stands, are in [What the checks of S12 filled](#what-the-checks-of-s12-filled).

#### The boards at hand, with the whole build

**The boards at hand.** The kind as it stands was run over every `plan.json`, and every file named
`<name>.plan.json`, of this repository's working tree, of the dashboards skill and of the other checkouts that stand
beside this one, and beside it the kind as it stands at the baseline, `2b0dec3`. The files of other checkouts are told
by their number alone.

| Files | Count | A board made | Refused | Refused here, made at the baseline |
|---|---|---|---|---|
| the eighteen fixture boards | 18 | 18 | 0 | 0 |
| this repository's, below `docs/` of the working tree | 11 | 11 | 0 | 0 |
| the dashboards skill's | 31 | 30 | 1 | 0 |
| of other checkouts | 52 | 51 | 1 | 0 |
| in all | 112 | 110 | 2 | 0 |

- **No board is lost.** Each of the 110 documents is valid, and in each the keys chosen in the header, the Tabs, the
  inspector and the footer are the inspector's subjects, each once.
- **The two refusals are refusals of the baseline too.** One is the roadmap of the other checkouts some of whose
  units are not filed yet, file 12 of the 52 in the order of their paths, with the same five `field-form` problems at a
  unit's `needs[].from`, byte for byte the baseline's. The other is the skill's own template of the data, a file of
  placeholders such as `<unit slug>` and an issue 0, which the count of 105 did not hold: the baseline's kind gives 11
  problems for it and this kind 12, the one more a `field-form` at `/followUps/0/issue`, since a follow-up's issue is
  read now.
- **Against the count of 105**: the fixture boards are 18 where they were 16; this repository's are the 11 of the
  working tree where they were the 8 of the baseline, which stand among the twelve files of
  [the code that only real boards reach](#the-code-that-only-real-boards-reach) and all make a board; the skill's are
  the 30 and its template; and the other checkouts hold one file more, which both kinds make a board of.
- **The skill's template compared once more** ([A1](plan.md#assumptions)). In the skill's checkout at hand the folder
  of the dashboards skill is byte for byte what it was at the commit `a19ecab`: three commits stand after it, and none
  touches that folder. The template has gained nothing, so nothing is taken in and nothing is left to a change of its
  own. Whether the skill has moved on beyond the checkout at hand was not read.

#### The code that only real boards reach

What the engine counted, block by block, of the code below `src/boards/` while the kind made each board: a block is a
stretch of code the engine counts by itself, a branch or a function's body. The count was taken by a throwaway script
over one list of data files and then another, and a block is named where the second list ran it and the first did not.

**The twelve files of the record of #10**, this repository's eight boards as they stood at the baseline and the
skill's four data files, **beside the eighteen fixture boards**:

- **Of the kind that landed, none.** No block of a module that stood at the baseline is run by the twelve and not by
  the eighteen, where the sixteen left 41.
- **Of the new modules, fifteen**, each run by the component set and each held by a component case, seen failing with
  the block changed in a scratch copy. With none of the fifteen changes does a case on an expected document fail, as
  it must not, since no fixture board runs the block.

| Module | The block | What brings a board there | As planted | The component case that fails |
|---|---|---|---|---|
| `classes.js` | `?? testSet`, in `identityOf` | a class named as a file, with no path | `(path ?? testSet)` → `(path)` | `tells a class apart by its module, its name and what else it needs` |
| `classes.js` | `: name`, in `shortOf` | a class named as a file whose path is none, or no file's | `isFile(path) ? path : ""` | `shortens a name and gives its folder` |
| `classes.js` | `: {}`, in `shortOf` | a class named as a file with no folder | `: { folder: "" }` | `shortens a name and gives its folder` |
| `consequences.js` | the Text `not stated`, in `sourceLine` | a source that makes no reference | `"not stated."` | `gives the box of words in its four cases`, and in `who.test.js` `says which is missing, the record or an entry` |
| `final-state.js` | `: "active"`, in `shownRows` | a Row at work while the run goes on | `"held" : "held"` | `holds all first, then each state some Row is in` |
| `folders.js` | `one system, and files outside every system's paths` | a folder of one system that holds such files | the comma taken out | `says in the entry of a folder and of a file whose it is` |
| `footprint.js` | `\|\| byCodeUnits(first.path, second.path)` | two folders with the same lines | the two paths changed round | `orders folders by their lines, then by the code units of their paths`, and `counts a folder's own files as what its folders leave of it` |
| `footprint.js` | `: []`, in `filesNamed` | a bare name that no file, or more than one, carries | `: found` | `finds a Row's files by the first rule that holds` |
| `footprint.js` | `: undefined`, in `reachOf` | a reference with no folder in it, of a class the change added or of evidence | `: "docs"` | `finds a Row's files by the first rule that holds` |
| `read-impact.js` | `?? NONE`, five times: `downstream`, `adaptation`, `api`, `conversion`, `changes` | consequences that leave a section out | the fallback taken out, one section at a time | `reads each field of the consequences absent, empty, of another type, of another form or unknown`, and between 4 and 7 cases of `impact.test.js` with each |
| `tests-tab.js` | `? undefined`, in By Row's facts | By Row with no Row in its scope | `scope.length < 0` | `lists the classes linked to no Row, and the Row a board does not have` |

- **The guard on a bare name in `reachOf`**, `candidate.includes("/")`, is held by `finds a Row's files by the first
  rule that holds`: its record keeps a folder `bare`, written without its slash, beside `docs/`, and the evidence
  `bare.md` is found in `docs/`, from the board's own folder. With the guard taken out the case finds `bare.md` in the
  folder `bare`; with a bare name looked for in no folder at all it finds none
  ([What the checks of S12 filled](#what-the-checks-of-s12-filled)).

**The other files at hand**, the skill's other 27 files, the 52 of other checkouts and the 11 of this repository's
working tree, **beside the eighteen and the twelve together**: they run **113 blocks** more, 59 of them the skill's
files, 59 those of other checkouts and 3 those of this repository's working tree, some run by more than one list. By
module: `step-bodies.js` 16; `reading.js` 11; `dumps.js` 11; `read.js` 7; `row-entry.js` 6; `header.js`,
`read-run.js`, `standing.js` and `timeline.js` 5 each; `dependencies.js` and `steps.js` 4 each; `clock.js`,
`design.js`, `how-built.js` and `references.js` 3 each; `history.js`, `landing-order.js`, `tests-tab.js` and `run.js`
2 each; and one each in fourteen other modules. What they are:

- what stands where a field is left out, a fallback of the form `?? …` or `? undefined`, the greater part of them;
- the words of a state that no fixture board is in: a plan written again, a land accepted, `No unit is at work.`, a
  stage held while the run waits on you, the ABI dumps not recorded on a landed board, a run with no step times and
  no landing date;
- the refusal of data at fault: the blocks of `reading.js` and `read-run.js` that word a problem and give the
  refusal, which the two refused files run and no board that is made does.

**All 113 are run by the component set, and a component case holds each.** For 104 of them a change was planted in a
scratch copy, another value in the block's place, 110 changes in all since a few blocks took two or three, one at a
time with the 783 component cases below `test/component/boards/` run for each: with each of the 110 a case fails. The
other nine are no value of their own, pieces that the engine cuts from a neighbour's expression or the end of a
function after its last `return`, and stand or fall with the neighbour.

Nine of the blocks are held by a case, an assertion or data that stands for them alone:

| Module | The block | What brings a board there | As planted | The component case that fails |
|---|---|---|---|---|
| `dumps.js` | `?? []`, in `namesIn` | a code span of an API entry's surface that begins with no type's name, such as a function's | `?? code`, the span itself; and `FIRST_NAME` without its `^`, a type further on in the span | `names the new types an entry names, and those none names` |
| `dumps.js` | `? undefined`, of the line on the kinds of new classes | a dump with no new class | `kinds.length < 0` | `names the new types an entry names, and those none names` |
| `dumps.js` | `? []`, in `mergesPart` | a Row that is no unit, on a tracking issue's board | `[{ row, unit: row.unit ?? { blockedBy: [], named: {} } }]` | `names the units not drawn by their reason, and none that will never land` |
| `history.js` | `? {}`, of the step Branch | a board that records no branch | `return { branch: branch ?? "none" };` | `reads back each step from what the board holds` |
| `landing-order.js` | `?? place.repo`, in a unit's Card | a unit of the board's own repository, whose issue names none, of which what is read says that it is under way | the repository named only where the issue names one | `says in which repository a unit is read to be under way, where no run of its own is embedded` |
| `read.js` | `? undefined`, of a system's identity | a system with no `slug` | `[slug ?? "", "slug"]` | `requires repo, issue and each thing's name` |
| `references.js` | `?? (words === "" ? address : words)` | GitHub's own address with nothing after it | `label ?? words` | `draws each form of reference` |
| `tests-tab.js` | `? []`, in `rowGroups` | a tracking issue's board with a group that holds no unit, under By Row | `held.length < 0` | `tells none linked from no tests recorded` |
| `timeline.js` | `(other) => other?.how === "exact"`, of the bound before and of the bound after | two approximate bounds out of order, a step's end after the next one's start | `(other) => other !== undefined`, in each of the two | `holds an approximate bound between the times of its own stretch alone` |

What each of these changes made fail is in [What the checks of S12 filled](#what-the-checks-of-s12-filled).

#### Sizes and times

**Each expected document's size**, at the baseline `2b0dec3` and now:

| No. | Board | Bytes at the baseline | Bytes now | Times as large |
|---|---|---|---|---|
| 1 | `55-client` | 1,189,844 | 2,566,464 | 2.16 |
| 2 | `38-empty-greeting` of `example-repo` | 1,523,085 | 3,026,110 | 1.99 |
| 3 | `38-empty-greeting` of `example-app` | 1,533,982 | 3,197,162 | 2.08 |
| 4 | `70-live-checks` | 487,286 | 890,561 | 1.83 |
| 5 | `11-record-form` | 487,242 | 1,231,149 | 2.53 |
| 6 | `12-index` | 198,422 | 367,536 | 1.85 |
| 7 | `13-writing` | 134,288 | 198,499 | 1.48 |
| 8 | `14-compaction` | 65,386 | 109,777 | 1.68 |
| 9 | `15-export` | 109,619 | 184,706 | 1.68 |
| 10 | `16-old-format` | 61,779 | 123,195 | 1.99 |
| 11 | `17-read-twice` | 228,766 | 309,044 | 1.35 |
| 12 | `18-reader-cache` | 101,221 | 276,445 | 2.73 |
| 13 | `20-two-places` | 80,198 | 92,367 | 1.15 |
| 14 | `60-one-reader` | 474,489 | 871,704 | 1.84 |
| 15 | `61-list-order` | 403,525 | 707,334 | 1.75 |
| 16 | `70-every-step` | 977,385 | 1,609,021 | 1.65 |
| 17 | `2-page-reader` | not there | 856,761 | — |
| 18 | `3-parts-form` | not there | 452,073 | — |
| | the eighteen | 8,056,517, of sixteen | 17,069,908 | 2.12 |
| | the five of the work boards | 1,935,744 | 1,935,744 | 1.00 |

The eighteen hold 59,515 elements, 287 bytes each on average. The plan's trial made 17.1 MB, the largest, board 3,
3.2 MB.

**Each set's time**, by itself and one after the other, in a tree of the baseline and in the clean copy, on the same
machine in the same hour:

| Set | Cases at the baseline | Time at the baseline | Cases now | Time now |
|---|---|---|---|---|
| gating | 174 | 25.6 s | 180 | 38.0 s |
| component | 899 | 8.5 s | 1,077 | 10.7 s |
| integration | 17, of which 2 skipped | 0.3 s | 17, of which 2 skipped | 0.3 s |
| deterministic | 95 | 4.3 s | 110 | 6.7 s |
| e2e | 8 | 1.1 s | 8 | 1.1 s |
| nonfunctional | 41 | 50.9 s | 44 | 123.5 s |
| `npm test`, all six at once | 1,234 | 82 s | 1,436 | 149 to 152 s |

- **The case on damaged data** takes 112 s of the nonfunctional set's 124 s, in a run of the set that timed each case,
  where it took 49 s at the baseline: 1,115 places in 13 ways each and one entry of each of 130 lists a second time,
  14,625 documents, against 697 places in the same 13 ways at the baseline, and each document that makes a board is now
  drawn with its other Tabs and its Context. The case sets no limit of its own, and passes.
- **The three large boards** of the new cases, each made and validated, against a limit of 30 s: 1,000 test classes with
  40 stages by 200 Rows in 3.2 to 3.5 s, a document of 25.2 MB; the lines of 5,000 folders, ten Rows reaching each, in
  3.1 to 3.4 s, 25.5 MB; and 100 units with a run, tests and a dump each, every fourth waiting on two, in 1.9 to 2.0 s,
  13.9 MB. What the limit holds of them is in [What the checks of S12 filled](#what-the-checks-of-s12-filled).

## The boards at hand

The kind was run over every `plan.json` at hand once the readers stood, beside the kind as it stands at the baseline,
`2b0dec3`. The files of other checkouts are told by their number alone.

| Files | Count | A board made | Refused | The tree the baseline makes |
|---|---|---|---|---|
| the sixteen fixture boards | 16 | 16 | 0 | 16 |
| this repository's, at the baseline | 8 | 8 | 0 | 8 |
| the dashboards skill's | 30 | 30 | 0 | 30 |
| of other checkouts | 51 | 50 | 1 | 51 |
| in all | 105 | 104 | 1 | 105 |

- **The one refusal** is the one of the baseline: file 11 of the other checkouts, a roadmap some of whose units are not
  filed yet. Five problems, each a `field-form` at a unit's `needs[].from` written as `{ "unit": n }`:
  `/rows/12/unit/needs/0/from`, `/rows/13/unit/needs/1/from`, `/rows/14/unit/needs/0/from`,
  `/rows/16/unit/needs/0/from` and `/rows/17/unit/needs/0/from`. The baseline's kind gives the same five.
- **No board is lost**, and for each of the 105 files the outcome, the tree or the problems, is byte for byte the
  baseline's.
- Beside the 105: the eleven `plan.json` files that stand below `docs/plans/` of the working tree today all make a
  board, and so do the eleven data files written for the fixture boards of S10, each the baseline's tree.
- With S3 built the same run gives the same: 104 of 105, and each of the 105 outcomes the baseline's.
- **With S4 built the kind makes 104 of the 105**, the same one refused with the same five problems, and none lost. The
  trees differ from the baseline's by the new Tabs. Each of the 104 documents is valid, and in each the keys chosen in
  the header, the Tabs, the inspector and the footer are the inspector's subjects, each once. So for the eleven data
  files written for the fixture boards of S10 with the seven fixture boards they leave as they are.
- **With S5 built the same**: 104 of the 105, the same one refused with the same five problems, none lost, each of the
  104 documents valid with the keys it chooses the inspector's subjects. So for the eleven data files written for the
  fixture boards of S10 and the eleven below `docs/plans/` of the working tree.
- **With S6 built the same**: 104 of the 105, the same one refused with the same five problems, none lost, each of the
  104 documents valid with the keys it chooses the inspector's subjects, each once. So for the two further lists of
  eleven.
- **With S7 built the same**: 104 of the 105, the same one refused with the same five problems, none lost, each of the
  104 documents valid with the keys it chooses the inspector's subjects, each once. So for the two further lists of
  eleven.
- **With S8 built the same**: 104 of the 105, the same one refused with the same five problems, none lost, each of the
  104 documents valid with the keys it chooses the inspector's subjects, each once. So for the two further lists of
  eleven.
- **With S9 built the same**: the kind makes a board of 104 of the 105 data files at hand, the sixteen fixture
  boards, this repository's 8, the dashboards skill's 30 and 50 of the 51 of other checkouts; the one refused is the
  one of the baseline, with the same five problems, and none is lost. Each of the 104 documents is valid, and in each
  the keys chosen in the header, the Tabs, the inspector and the footer are the inspector's subjects, each once. So
  for the two further lists of eleven: 126 boards of 127 files in all.
- **With S10 built** the kind's code is as it was with S9, and the eleven data files written for the fixture boards
  stand in the checkout: the kind makes a valid document of each of the eighteen fixture boards.
- **With the whole build**, counted anew over all that is at hand now: 110 boards of 112 files, the two refused both
  refused at the baseline, and none lost ([The boards at hand, with the whole
  build](#the-boards-at-hand-with-the-whole-build)).

## The expected documents

The sixteen expected documents of the issue and tracking boards were written anew by `node
test/gating/boards/write-expected.js` and each compared with the document that stood at the baseline, `2b0dec3`, by a
throwaway script: every key that stood, of an element and of a part, stands on an element of the same kind with the
same `text`, `time`, `tone`, `state`, `glyph` and `value`, and the inspector's entries that stood stand in the order
they had.

| With | Keys at the baseline | Keys now | Lost | Fields changed | The sixteen documents |
|---|---|---|---|---|---|
| S4 | 29,379 | 40,525 | 0 | 0 | 11.77 MB, the largest 2.49 MB; 8.06 MB at the baseline |
| S5 | 29,379 | 42,713 | 0 | 0 | 12.31 MB, the largest 2.66 MB |
| S6 | 29,379 | 45,084 | 0 | 0 | 13.08 MB, the largest 2.96 MB; eleven written anew, the five of the tracking issues' boards `unchanged` |
| S7 | 29,379 | 46,451 | 0 | 0 | 13.50 MB, the largest 3.12 MB; the sixteen written anew |
| S8 | 29,379 | 48,188 | 0 | 0 | 13.99 MB, the largest 3.12 MB; the five of the tracking issues' boards written anew, the eleven of the issues' boards `unchanged` |
| S9 | 29,379 | 50,124 | 0 | 0 | 14.52 MB, the largest 3.20 MB; the sixteen written anew |
| S10 | 29,379 | 54,720 | 0 | 0 | 15.76 MB, the largest 3.20 MB; nine written anew for the values their data gained, seven `unchanged` |

The five expected documents of the work boards were `unchanged`, and a second run of the writer changed no byte.

**Each document's size with S10**, the eighteen of the issue and tracking boards, 17.07 MB with 59,515 elements, 287
bytes each on average; the five of the work boards hold 1.94 MB as before:

| No. | Board | Bytes | Elements |
|---|---|---|---|
| 1 | `55-client` | 2,566,464 | 9,037 |
| 2 | `38-empty-greeting` of `example-repo` | 3,026,110 | 9,949 |
| 3 | `38-empty-greeting` of `example-app` | 3,197,162 | 10,364 |
| 4 | `70-live-checks` | 890,561 | 3,170 |
| 5 | `11-record-form` | 1,231,149 | 4,364 |
| 6 | `12-index` | 367,536 | 1,420 |
| 7 | `13-writing` | 198,499 | 793 |
| 8 | `14-compaction` | 109,777 | 459 |
| 9 | `15-export` | 184,706 | 752 |
| 10 | `16-old-format` | 123,195 | 517 |
| 11 | `17-read-twice` | 309,044 | 1,161 |
| 12 | `18-reader-cache` | 276,445 | 1,091 |
| 13 | `20-two-places` | 92,367 | 369 |
| 14 | `60-one-reader` | 871,704 | 2,990 |
| 15 | `61-list-order` | 707,334 | 2,590 |
| 16 | `70-every-step` | 1,609,021 | 5,694 |
| 17 | `2-page-reader` | 856,761 | 3,117 |
| 18 | `3-parts-form` | 452,073 | 1,678 |

## Measurements

On Linux, Node 22.24.0, in the working tree, with S1 to S11 built. What was measured of the whole build from a clean
copy, each set's time at the baseline beside it, is under [A clean copy](#a-clean-copy) and [Sizes and
times](#sizes-and-times):

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm test` | 1,436 tests with the whole build: 1,434 passing and 2 skipped by design, the one only Windows runs and the one that asks for a SpartanUI checkout. With S1 to S10 and with S1 to S11 alike: 1,435, in 110 to 117 s. With S1 to S9: 1,425, in 78 s. With S1 to S8: 1,413. With S1 to S7: 1,395. With S1 to S6: 1,386. With S1 to S5: 1,371. With S1 to S4: 1,348. With S1 to S3: 1,321. With S1 and S2: 1,293. With S1 alone: 1,276. Before the change: 1,234, with the same two skipped |
| `node test/gating/boards/write-expected.js` | with S1, S2 and S3, `unchanged` for each of the 21 expected documents, said so after each of the eight steps of S1 and at the ends of S2 and S3. With S4, and again with S5, the sixteen of the issue and tracking boards are written anew, the five of the work boards are `unchanged`, and a second run says `unchanged` for all 21. With S6 the eleven of the issues' boards are written anew, the other ten are `unchanged`, and a second run says `unchanged` for all 21. With S7 the sixteen are written anew, the five of the work boards are `unchanged`, and a second run says `unchanged` for all 21. With S8 the five of the tracking issues' boards are written anew, the other sixteen are `unchanged`, and a second run says `unchanged` for all 21. With S9 the sixteen are written anew, the five of the work boards are `unchanged`, and a second run says `unchanged` for all 21. With S10 eleven are written anew, the nine whose data gained values and the two new ones, the other twelve are `unchanged`, and a second run says `unchanged` for all 23 |
| The files' line length | no line of a file of S1 to S10 is over 120 characters, and no line that S11 wrote but the rows of tables |
| Each set by itself, one after the other, with the whole build | gating 180 cases in 38 s; component 1,077 in 11 s; integration 17, of which 2 skipped, in under 1 s; deterministic 110 in 7 s; e2e 8 in 1 s; nonfunctional 44 in 124 s |
| The case on damaged data | 1,115 places in 13 ways each and one entry of each of 130 lists a second time, 14,625 documents, in 100 s in the run that a throwaway script timed board by board: the two boards that stood, 697 places and 81 lists, 9,142 documents, take 60 s, each document now drawn with its other Tabs and its Context; the two new boards, 418 places and 49 lists, 5,483 documents, take 40 s. The kind makes a board of about half of the documents, 7,252, and refuses the others; of the 130 with an entry a second time it draws 93 and refuses 37. Making takes nearly nine tenths of the time, validating the rest. The case sets no limit of its own |
| The three large boards | 1,000 test classes with 40 stages by 200 Rows: made and validated in 3.2 to 3.5 s, a document of 25.2 MB; the lines of 5,000 folders, ten Rows reaching each: 3.1 to 3.4 s, 25.5 MB; 100 units, each waiting on the one before it and every fourth on two: 1.9 to 2.0 s, 13.9 MB |

## Each new case seen failing

Each new or moved case was run in a scratch copy of the working tree with one change planted, seen to fail for the
reason it names, and the change taken back. `In` is a module below `dashboards-js/src/boards/`; a planted change of
several lines is given by its first. With each change the gating cases on the folders, and the gating, component and
deterministic cases below `test/*/boards/`, were run, 736 cases in all; **Also** names the other files of which a case
failed: `W`, the gating and deterministic cases that hold the work boards' expected documents; `D`, those of the issue
board's.

- **Where `D` or `W` stands with numbers**, the change was planted with the whole build standing and the same cases run,
  893 by then: the numbers after `D` are the fixture boards whose expected documents fail, those after `W` the work
  boards as the index holds them.
- **The moved cases.** The records of the units that wrote them give a planted change for five: `opens on the most at
  once where asked`, `names by the width of the lines`, `draws the small frame over a span wider than its days` and
  `takes its keys, its words and its day's key from the setting`, planted as there, and `puts the runs of two boards
  under their repositories`, planted on the group, which a repository now is. For each other moved case the change is
  the nearest other reading of the rule its name states.
- **Where the plan's planted change was made otherwise.** `ends a loop of waits with its rounds, the issue itself not
  counted`: the rounds were doubled, since with no guard at all the reading does not end. `lets a kind import from its
  own folder, …`: the kind's module `plan-board/record-tab.js` does not stand yet, so a file of that name was made in
  the copy, importing `../runs/items.js`.
- **What the plan expects to fail with a case, and did not yet.** Where the plan's column names `D` with numbers, no
  case of the issue board's documents failed: the kind draws none of the shared displays until its Tabs Landing Order
  and Run record stand.
- **The deterministic files.** Each module's case `gives the same result for the same arguments, with other calls
  between, and leaves them as they were` was seen failing with a count of calls kept in the module and written into
  what one function gives. Where a function gives a large tree, the case holds the keys of its elements, written out by
  hand, and the whole tree of a small call beside them.

### The cases of S1

**`gating/folders.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| lets a module of src/boards/ import from no folder below it | `run.js` | `/** @import { Review, Run, Visit } from "./types.js" */` | `/** @import { Review, Run, Visit } from "./runs/types.js" */` | — |
| lets a kind import from its own folder | `plan-board/record-tab.js` | no such file | a file that holds `import { clockItems } from "../runs/items.js";

export const items = clockItems;` | — |
| lets a kind import from its own folder | `org-work-board/kind.js` | nothing before `import { contextPanel } from "./context.js";` | `import { placeOf as other } from "../work-board/kind.js";` | — |
| lets a kind import from its own folder | `plan-board/tabs/deep.js` | no such file | a file that holds `import { clockItems } from "../../runs/items.js";` (a file two folders down) | — |
| lets a kind import from its own folder | `plan-board/who.js` | nothing after `import { consequenceKey } from "./references.js";` | ``const held = await import(`../runs/items.js`);`` (a specifier between backticks) | — |
| lets what the runs share import from no kind | `runs/items.js` | nothing after `import { VERDICTS } from "../reviews.js";` | `import { landedRuns } from "../work-board/record.js";` | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `export { clockOf } from "../clock.js";` | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export { clockOf };` (given on in a list of exports) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = clockOf;` (given on as a constant) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export default clockOf;` (given on as the default) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = /** @type {typeof clockOf} */ (clockOf);` (given on as a constant, a cast about it) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export let clockOfRuns = clockOf;` (given on by `let`) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export var clockOfRuns = clockOf;` (given on by `var`) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = clockOf, other = 1;` (the first of two names of one statement) | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `import * as clock from "../clock.js";` and `export const clockOfRuns = clock.clockOf;` (a member of an imported namespace) | — |

The last four were planted with the whole build standing, each alone, with the 893 cases run. The case's own list
holds a line of each of the four forms, and with the pattern read back to `const` alone, to a `;` or the line's end
alone, or with no namespace looked at, the case fails on that line, each seen.

**`component/boards/run-record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of a run's record absent, empty, of another type and of another form | `run-record.js` | `["step", "from", "to"],` | `["from", "to"],` | `component/run-record`, `component/runs/read` |
| reads each field of a run's record absent, empty, of another type and of another form | `run-record.js` | `under a name without white space, '/' or '#'` | `under a name` (another word in the message) | — |
| requires what a visit and a review are known by | `run-record.js` | `["pass"],` | `),` | `component/runs/read` |
| takes a visit and a review once, and no visit that ends before it begins | `run-record.js` | `const readVisits = onceBy(readVisit, ({ step, from }) =>` | `const readVisits = onceBy(readVisit, () => undefined);` | `component/runs/read` |
| takes a visit and a review once, and no visit that ends before it begins | `run-record.js` | `no earlier than its from` | `after its from` (another word in the message) | — |

**`component/boards/runs/read.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a run's fault at its place in the Row | `runs/read.js` | `run: readRun,` | `run: (value, path, found) => readRun(value, path.slice(0, -1), found),` | `component/runs/read` |

**`component/boards/run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a run's visits in the order they began, each as long as it was | `run.js` | `a.from - b.from \|\| a.to - b.to` | `b.from - a.from \|\| a.to - b.to` | W, `component/clock`, `component/landed-runs`, `component/run-entries`, `component/runs/inspector`, `component/work-board/record`, `deterministic/run` |
| gives of two visits that began together the one that ended first | `run.js` | `a.from - b.from \|\| a.to - b.to` | `a.from - b.from \|\| b.to - a.to` | W |
| sums a run's time, and each kind of work's in the kinds' order | `run.js` | `return WORK_KINDS.flatMap((kind) => {` | `return WORK_KINDS.toReversed().flatMap((kind) => {` | W, `component/run-entries`, `component/runs/inspector`, `deterministic/run` |
| reads the time of a moment by its stamp, else by its day | `run.js` | `moment.day * DAY_SECONDS + second` | `moment.day * DAY_SECONDS` | `component/clock`, `deterministic/clock`, `deterministic/run` |
| shows a run's Rows as built, a state it does not know last | `run.js` | `"no Rows recorded"` | `"no Row recorded"` | W, `component/landed-runs`, `component/work-board/record` |
| shows a run's reviews as slots of the most in view, with what each found | `run.js` | `max: Math.max(slots, qa.length)` | `max: qa.length` | `component/landed-runs`, `deterministic/run` |
| reads a review in the look it is handed | `run.js` | `const { word, tone } = lookOf(review);` | `const { word, tone } = VERDICTS[verdictIn(review, lookOf === undefined)];` (the slot read by the table of verdicts) | W, `component/run-entries`, `component/run`, `deterministic/run` |
| says that a run is still going only where it is open | `run.js` | `${isOpen ? " so far" : ""}` | `${run?.merged === undefined && isOpen !== undefined ? " so far" : ""}` | W, `component/run-entries`, `component/run`, `component/runs/inspector`, `deterministic/run` |

**`component/boards/runs/states.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| names the statuses under way | `runs/states.js` | `const UNDER_WAY = Object.freeze(["building", "planning", "halted", "escalated", "in-progress"]);` | `const UNDER_WAY = Object.freeze(["building", "planning", "escalated", "in-progress"]);` | W, `component/runs/items` |

**`component/boards/runs/items.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads a review by the work boards' own table | `runs/items.js` | `const { word, tone } = VERDICTS[name];` | `const { tone } = VERDICTS[name];` | `component/runs/inspector` |
| gives the clock the Rows that ran or landed, and no chain | `runs/items.js` | `.filter((row) => row.chain === undefined && (row.run !== undefined \|\| overAt(row) !== undefined))` | `.filter((row) => row.run !== undefined \|\| overAt(row) !== undefined)` | W, `component/clock` |
| gives a landing's day of a Row that has landed or is merged alone | `runs/items.js` | `return ["landed", "merged"].includes(rowStatus(row)) ? row.landed?.date : undefined;` | `return row.landed?.date;` | `component/clock`, `component/runs/inspector`, `component/runs/items` |
| gives the figure's items, the closed told by the Row and by its status | `runs/items.js` | `isClosed: row.closed \|\| CLOSED.includes(status),` | `isClosed: row.closed \|\| CLOSED.includes(''),` | W, `component/flow` |

**`component/boards/runs/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says nothing of a landing for an issue under way, though its Row holds a day of one | `runs/inspector.js` | `landedAt({ landed: overAt(row) })` | `landedAt({ landed: row.landed?.date })` | — |

**`component/boards/landed-runs.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| shows each run on both sides of the Switch, its bar in hours as long as the longest run | `landed-runs.js` | `parts: active < longest ? [...parts, rest] : parts` | `parts: rest === undefined ? [] : parts` | `component/landed-runs`, `component/work-board/record` |
| shows each run on both sides of the Switch, its bar in hours as long as the longest run | `landed-runs.js` | `"On: hours on one scale, the longest run setting the width."` | `"On: hours on one scale, the longest run setting the size."` (a word on the side in hours) | W 1 to 3, D 1, 12, 16, 17 |
| says what a run has no record of | `landed-runs.js` | `text: "no step times recorded" })];` | `text: "no times recorded" })];` | W, `component/work-board/record` |
| says what a run has no record of | `landed-runs.js` | `` with no time recorded, not summed`; `` | `` with no time recorded`; `` | W, `component/work-board/record` |
| says what a run has no record of | `landed-runs.js` | `String(run.rows ?? "—")` | `String(run.rows ?? "")` | W, `component/work-board/record` |
| says what a run has no record of | `landed-runs.js` | `{ written: "not recorded" }` | `{ written: "unknown" }` | `component/work-board/record` |
| says what a run has no record of | `run.js` | `text: "no review recorded"` | `text: "no reviews"` | W, `component/run`, `component/work-board/record` |
| stands every group on one scale of hours and one count of slots | `landed-runs.js` | `const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, place));` | `const drawn = (scale) =>` (the longest active time taken over each group's own runs) | — |
| stands every group on one scale of hours and one count of slots | `landed-runs.js` | `const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, place));` | `const drawn = (scale) =>` (the most reviews taken over each group's own runs) | — |
| heads a group with words or with an issue, its note and what it is part of | `landed-runs.js` | `` captionOf(`${key}/note`, note), `` | left out | — |
| names the landed runs with no record, beside the groups and alone | `landed-runs.js` | `return kept([unrecorded]);` | `return [];` | `component/work-board/record`, `deterministic/landed-runs` |
| explains the verdicts of the table it is handed | `landed-runs.js` | `...Object.entries(verdicts)` | `...Object.entries(VERDICTS)` (the table of verdicts in place of the one handed in) | W, `component/work-board/record` |
| explains the verdicts of the table it is handed | `landed-runs.js` | ``return boxEntry(`${key}/verdict-${name}`, { tone, planned: planned === true }, words);`` | ``return boxEntry(`${key}/verdict-${name}`, { tone, planned: planned === false }, words);`` (the Box of a verdict drawn the other way) | — |
| explains the verdicts of the table it is handed | `landed-runs.js` | `{ tone, planned: planned === true },`, of an as-built state | `{ tone, planned: planned !== true },` (the Box of a state drawn the other way) | W 1 to 3, D 1, 12, 16, 17 |
| explains the verdicts of the table it is handed | `landed-runs.js` | `{ tone: "neutral", planned: true },` | `{ tone: "neutral", planned: false },` (the Box of a review not used drawn the other way) | D 17 |

**`component/boards/work-board/record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| heads each group with its issue, what that is part of, and its count | `work-board/record.js` | `above === undefined \|\| above === parent` | `above === undefined && above === parent` (`&&` between the two conditions) | — |

**`component/boards/clock.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands the runs in the order they started, one with no visit at its landing | `clock.js` | `return placed.sort((a, b) => a.from - b.from);` | `return placed.sort((a, b) => b.from - a.from);` | W, `component/clock` |
| finds the first moment most runs were at work at once | `clock.js` | `.sort((a, b) => a.at - b.at \|\| a.change - b.change);` | `.sort((a, b) => a.at - b.at \|\| b.change - a.change);` | — |
| gives the whole record, its last fourteen days, and the days round the most at once | `clock.js` | `to: (day + 1) * DAY_SECONDS + NOON,` | `to: (day + 1) * DAY_SECONDS + NOON - 1,` | — |
| cuts a run at a window's edge, and counts those outside it | `clock.js` | `return { from: Math.max(from, window.from), to: Math.min(to, window.to) };` | `return { from, to: Math.min(to, window.to) };` | — |
| joins what 90 minutes or less part, and lays the pieces end to end | `clock.js` | `from - last.to <= JOIN_SECONDS` | `from - last.to < JOIN_SECONDS` | — |
| keeps a piece within the years a stamp can write | `clock.js` | `from: Math.max(MIN_SECOND, from - PAD_SECONDS),` | `from: from - PAD_SECONDS,` | — |
| gives every bar of a window the clock's length, a visit inside another none of its own | `clock.js` | `const until = Math.max(end, placeOf(to));` | `const until = placeOf(to);` | — |
| says how long each run was at work, and where one landed with no times | `clock.js` | `` · no step times recorded`, `` | `` · no times recorded`, `` | W |
| explains what it drew alone | `clock.js` | `["cut", isCut, "the clock cut` | `["cut", true, "the clock cut` | `component/clock`, `deterministic/clock` |
| says so where no run can be placed, and how many are not drawn | `clock.js` | `` unplaced === 0 ? undefined : `${counted(unplaced `` | `` unplaced === 1 ? undefined : `${counted(unplaced `` | W, `component/clock`, `component/org-work-board/record`, `deterministic/clock` |
| puts the runs of two boards under their repositories | `clock.js` | `heading === undefined \|\| run.group === inside[index - 1]?.group` | `heading === undefined \|\| run.group !== inside[index - 1]?.group` (first planted in the record of #9, on the repository; here on the group) | W, `component/clock`, `component/org-work-board/record`, `deterministic/clock` |
| opens on the most at once where asked | `clock.js` | `opensOnMost && name === "most";` | `opensOnMost && name !== "most";` (as in the record of #9) | W, `component/org-work-board/record` |
| cuts the clock only where no run of any group was active | `clock.js` | `return { window, inside, pieces: piecesOf(inside, window) };` | `const each = [...new Set(inside.map((run) => run.group))];` (the pieces of the clock made for each group's runs apart) | W |
| heads each group once in a window, before its first Row | `clock.js` | `heading === undefined \|\| run.group === inside[index - 1]?.group` | `heading === undefined` | W |

**`component/boards/flow.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| counts what was filed and landed on each day, and to its end | `flow.js` | `landedTotal += held.landed.length;` | `landedTotal += held.filed.length;` | W, `component/flow`, `component/org-work-board/repositories`, `component/run-entries`, `component/runs/inspector` |
| draws to the day it was made, else the tracker's, never before the last day recorded | `flow.js` | `const end = Math.max(last, boardDay ?? last);` | `const end = boardDay ?? last;` | W |
| names every day of ten or fewer, the Mondays of 76 or fewer, else the first days of months | `flow.js` | `(8 - weekdayOfDay(first + index)) % 7` | `(7 - weekdayOfDay(first + index)) % 7` | W, `component/flow` |
| names by the width of the lines | `flow.js` | `12 ? dayNumber(year + 1, 1, 1) : dayNumber` | `12 ? dayNumber(year + 2, 1, 1) : dayNumber` (as in the record of #9) | — |
| leaves out a day too near the last one named, and walks no further than its names | `flow.js` | `x(next) < x(index) + LABEL_WIDTH` | `x(next) < x(index)` | — |
| draws three days of counts in whole numbers | `flow.js` | `const TOP = 10;` | `const TOP = 11;` | W, `component/flow` |
| draws four lines of the grid or fewer above the foot, each at its count | `flow.js` | `most / step <= 4` | `most / step <= 5` | W |
| turns each line only at right angles, on days that share a pixel too | `flow.js` | `return !level && !upright;` | `return !level;` | — |
| keeps the words at the lines' ends apart, and draws no band where nothing is open | `flow.js` | `y(landedTotal) - 8, filedAt + 14)` | `y(landedTotal) - 8, filedAt)` | W |
| notes what is not drawn | `flow.js` | `} else if (landedOn < filedOn) {` | `} else if (landedOn > filedOn) {` | W, `component/flow`, `component/org-work-board/places`, `component/run-entries`, `component/runs/inspector` |
| says so where no issue has a filing day | `flow.js` | `` .join("; ")}.`; `` | `` .join(", ")}.`; `` | W, `component/flow` |
| explains the lines, the band and the points, and lists every day | `flow.js` | `"landed: by the day each landed"` | `"landed: by the day it landed"` | W, `component/flow` |
| draws the small frame over a span wider than its days | `flow.js` | `Object.freeze({ width: 640, height: 118` | `Object.freeze({ width: 641, height: 118` (as in the record of #9) | W |
| takes its keys, its words and its day's key from the setting | `flow.js` | `text = notes.length === 0 ? setting.none` | `text = notes.length === 1 ? setting.none` (as in the record of #9) | W, `component/org-work-board/repositories`, `deterministic/flow` |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `["unfiled", unfiled, one, "with no recorded filing date"],` | `["unfiled", unfiled, "issue", "with no recorded filing date"],` | `deterministic/flow` |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `` `dated before the ${one}'s filing` `` | `` `dated before the issue's filing` `` | — |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `["closed", closed, one, closedWords],` | `["closed", closed, "issue", closedWords],` | — |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `` `the band between the lines: ${one}s on this board still open` `` | `` `the band between the lines: issues on this board still open` `` | — |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `` select it for that day's ${one}s` `` | `` select it for that day's issues` `` | — |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `` captionOf(`${key}/until`, setting.until(last)), `` | `` captionOf(`${key}/until`, `no projection: the lines stop at the board's date, ${dayWords(last)}`), `` | — |
| chooses an item of another repository by its own key | `flow.js` | `selectionKey(repo ?? own, number)` | `selectionKey(own, number)` | — |

**`component/boards/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands each issue as far out as its longest chain of waits | `waits.js` | `(dist.get(waiting) ?? 0) <= from` | `dist.get(waiting) === undefined` | W, `component/runs/waits`, `component/waits` |
| ends a loop of waits with its rounds, the issue itself not counted | `waits.js` | `changed && round <= seen.size;` | `changed && round <= 2 * seen.size;` (the rounds doubled: with no guard at all the reading does not end) | W |
| draws what waits round the centre on tracks | `waits.js` | `return first * ofSecond - second * ofFirst \|\| inOrder(a, b);` | `return inOrder(a, b) \|\| first * ofSecond - second * ofFirst;` (the nodes' own order first) | `component/runs/waits` |
| draws what waits round the centre on tracks | `waits.js` | `` const passing = through === node.key ? "" : ` · via ${graph.nodes.get(through)?.label ?? through}`; `` | `const passing = through === node.key ? "" : "";` | W, `component/runs/waits` |
| holds a name no node has and draws none of it | `waits.js` | `up.forEach((waiting) => waiting.sort(compare));` | `up.forEach((waiting, key) => {` (a node made for each name that no node has) | — |
| explains the classes drawn and no other | `waits.js` | `.filter(({ name }) => names.has(name))` | `.filter(({ name }) => names.has(name) \|\| name !== undefined)` | W, `component/runs/waits`, `deterministic/waits` |

**`component/boards/runs/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| ranks the open issues by how many wait | `runs/waits.js` | `b.reached.count - a.reached.count \|\|` | `a.reached.count - b.reached.count \|\|` (a check that the cases that stayed still hold the ranking) | W, `component/runs/inspector`, `component/runs/waits` |

**`component/boards/run-entries.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says when a run landed | `run-entries.js` | `if (at === undefined && !isLanded) {` | `if (at === undefined) {` | W, `component/runs/inspector` |
| says how long a run took, by kind of work and visit by visit | `run-entries.js` | `counted(visits.length, "timed visit")` | `counted(visits.length + untimed, "timed visit")` | W, `component/runs/inspector` |
| says what was built and what each review found, in the look it is handed | `run-entries.js` | `const { word } = lookOf(review);` | `const { word } = VERDICTS[verdictIn(review, false)];` (the review read by the table of verdicts) | W |
| says what was filed and landed on a day, one list or both | `run-entries.js` | `items.length === 0` | `items.length < 0` | W, `component/runs/inspector`, `deterministic/run-entries` |
| says what was filed and landed on a day, one list or both | `run-entries.js` | `issueIdentity(item.number, item.repo, place.repo)` | `issueIdentity(item.number, undefined, place.repo)` | — |

**`deterministic/boards/run-record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run-record.js` | nothing before `const readCount = countFrom(0);` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | W, `component/run-entries`, `component/run-record`, `component/runs/inspector`, `component/runs/read` |
| gives a model that is frozen at every depth | `run-record.js` | `return /** @type {Visit} */ (modelled(read));` | `return /** @type {Visit} */ ({ ...read });` | `component/runs/read` |

**`deterministic/boards/run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run.js` | nothing before `export function activeSeconds(run) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | W, `component/clock`, `component/landed-runs`, `component/run-entries`, `component/run`, `component/runs/inspector`, `component/work-board/record` |

**`deterministic/boards/landed-runs.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `landed-runs.js` | `` const words = `${counted(missing.length, "landed run")} ${setting.unrecorded}:`; `` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | W, `component/landed-runs`, `component/work-board/record` |

**`deterministic/boards/clock.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `clock.js` | nothing before `export function landedAt({ run, landed }) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | `component/clock` |

**`deterministic/boards/flow.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `flow.js` | nothing before `export function dayKey(day) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | W, `component/flow`, `component/run-entries`, `component/runs/inspector`, `deterministic/run-entries` |
| gives frames that are frozen | `flow.js` | `return Object.freeze({ days: Object.freeze(days), end, unfiled, undated, early, closed });` | `return Object.freeze({ days, end, unfiled, undated, early, closed });` | — |

**`deterministic/boards/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `waits.js` | `return { dist, via, deepest, count: dist.size - 1, loop: changed };` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | W, `component/org-work-board/kind`, `component/runs/inspector`, `component/runs/waits`, `component/waits` |

**`deterministic/boards/run-entries.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run-entries.js` | `const rows = run?.rows;` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | W, `component/org-work-board/kind`, `component/run-entries`, `component/runs/inspector` |

### The cases of S2

Each of the seventeen cases of S2, with 753 cases run for each change. `D` stands where the data of a fixture board
holds the field that the change misreads; the numbers the plan gives are those of the boards once they are filled.

- **Where the plan's planted change was made otherwise.** `deterministic/boards/reading.test.js`: `pairsOf` takes no
  list to sort in place, so the change is a count of calls kept in the module, as for the shared modules of S1.
- **What a case holds beyond the plan's example.** `places a line of the trail by its label alone, whatever its phase`
  also hands in a line whose label names no step, with the phase `verdict`: the line `Research started: …` is placed
  by its label under the planted change too, and the case would not fail with it alone ([D4](#d4-a-second-line-in-the-case-on-a-trail-lines-place)).

**`component/boards/reading.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads an object's entries as pairs in the order of their names, and refuses no name | `reading.js` | nothing before `return (value, path, found) => {` | `if (entry !== undefined) {` (`namedOf` in `pairsOf`'s place) | `component/plan-board/read-classes`, `component/plan-board/read-footprint`, `component/plan-board/read-impact`, `component/plan-board/read`, `deterministic/reading` |
| reads an object's entries as pairs in the order of their names, and refuses no name | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (the object's own order kept) | `component/plan-board/read-classes`, `component/plan-board/read-footprint`, `component/plan-board/read`, `deterministic/reading` |
| reads an object's entries as pairs in the order of their names, and refuses no name | `reading.js` | `return wrongType("an object", value, path, found);`, in `pairsOf` | `return wrongType("names", value, path, found);` (another word in the message) | — |

**`deterministic/boards/reading.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `reading.js` | nothing before `export function pairsOf(entry) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | `component/plan-board/read-classes`, `component/plan-board/read-footprint`, `component/plan-board/read-impact`, `component/plan-board/read`, `component/reading` |

**`component/boards/plan-board/standing.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| keeps the first of the entries that are one, and every one with no identity | `plan-board/standing.js` | `entries.filter((entry) => {` | `entries.toReversed().filter((entry) => {` (the last kept) | D, `component/plan-board/inspector`, `component/plan-board/row-parts`, `component/plan-board/standing` |

**`component/boards/plan-board/read-impact.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of the consequences absent, empty, of another type, of another form or unknown | `plan-board/read-impact.js` | `downstream: readDownstream,` | left out (the reader of `downstream` taken out) | — |
| reads each field of the consequences absent, empty, of another type, of another form or unknown | `plan-board/read-impact.js` | `version: readText,` | `version: readCount,` (`release.version` read as a count) | D, `component/plan-board/read-impact` |
| counts a number and a list alike, and keeps a 0 | `plan-board/read-impact.js` | `return readTexts(value, path, found)?.length;` | `return readTexts(value, path, found)?.length \|\| undefined;` (`count || undefined`) | — |
| counts a number and a list alike, and keeps a 0 | `plan-board/read-impact.js` | `"a number or a list"` | `"a number"` (another word in the message) | — |
| reads only true as a flag | `plan-board/read-impact.js` | `unreleased: readFlag,` | `unreleased: (value, path, found) => (typeof value === "string" && value.trim() !== "" ? true : readFlag(value,` … (a text taken as true) | `component/plan-board/read-impact` |

**`component/boards/plan-board/read-classes.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | `plan-board/read-classes.js` | `result: readResult,` | left out (the reader of `result` taken out) | — |
| reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | `plan-board/read-classes.js` | `tests: readCount,` | `tests: readText,` (`tests` read as a text) | D |
| reads an older code as a number and as a text | `plan-board/read-classes.js` | `return typeof value === "number" ? readDigits(value, path, found) : readText(value, path, found);` | `return readText(value, path, found);` (a number refused) | `component/plan-board/read-classes` |
| reads a module of any name | `plan-board/read-classes.js` | `pairsOf(pairsOf(readCounted))` | `namedOf(namedOf(readCounted))` (`namedOf`) | — |

**`component/boards/plan-board/read-footprint.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of the lines by folder absent, empty, of another type, of another form or unknown | `plan-board/read-footprint.js` | `tree: foldersAt(1),` | left out (the reader of `tree` taken out) | `component/plan-board/read-footprint` |
| reads each field of the lines by folder absent, empty, of another type, of another form or unknown | `plan-board/read-footprint.js` | `const LINES = Object.freeze({ files: readCount, add: readCount, del: readCount });` | `const LINES = Object.freeze({ files: readCount, add: readText, del: readCount });` (`add` read as a text) | D, `component/plan-board/read` |
| refuses folders nested too deep | `plan-board/read-footprint.js` | `if (level > MAX_LEVELS && Array.isArray(value) && value.length > 0) {` | `if (level < 0 && Array.isArray(value) && value.length > 0) {` (the depth not counted) | — |
| refuses folders nested too deep | `plan-board/read-footprint.js` | `must nest no deeper than` | `must not nest below` (another word in the message) | — |

**`component/boards/plan-board/read.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each of the small fields absent, empty, of another type, of another form or unknown | `plan-board/read.js` | `notes: readNotes,` | left out (the reader of `notes` taken out) | `component/plan-board/read` |
| reads each of the small fields absent, empty, of another type, of another form or unknown | `plan-board/read.js` | `issue: readNumber,` | `issue: readText,` (`items[].issue` read as a text) | D, `component/plan-board/read` |
| reads each of the small fields absent, empty, of another type, of another form or unknown | `plan-board/read.js` | `"a string or a list"` | `"a string"` (another word in the message of a note) | — |
| reads each of the small fields absent, empty, of another type, of another form or unknown | `plan-board/read.js` | `"a string or an object"` | `"a string"` (another word in the message of an entry of a note) | — |
| leaves out an item, a follow-up and a note that say nothing | `plan-board/read.js` | `({ issue, ...item }) => (issue === undefined ? undefined : Object.freeze({ ...item, issue })),` | `({ issue, ...item }) => Object.freeze({ ...item, ...(issue === undefined ? {} : { issue }) }),` (an item with no `issue` kept) | — |
| takes a unit's own days where they stand, else those read of its board | `plan-board/read.js` | `return dates;` | `return Object.freeze({ ...daysOf(undefined, reading), ...dates });` (the missing day filled from the other) | — |
| takes a unit's own days where they stand, else those read of its board | `plan-board/read.js` | `return dates;` | `const read = daysOf(undefined, reading) ?? {};` (the later of the two) | `component/plan-board/read` |
| tells a unit with no run from one whose units ran | `plan-board/read.js` | `const readRuns = listOf(` | `const readRuns = made(` (an empty `runs` read as none) | — |

**`component/boards/plan-board/read-run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads the phase of a line of the board's trail, and none of a mirror's | `plan-board/read-run.js` | `Object.freeze({ ...line, ...(column === undefined ? {} : { phase: column }) }),` | `Object.freeze({ ...line, ...(column === undefined ? {} : { column }) }),` (the field held as `column`) | D, `component/plan-board/history`, `component/plan-board/read` |

**`component/boards/plan-board/history.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| places a line of the trail by its label alone, whatever its phase | `plan-board/history.js` | `const isOfStep = (entry) => entry.label !== undefined && stepOfTrail(entry, { tracking, steps: run.steps }) ==` … | `const isOfStep = (entry) =>` (the phase handed on as a milestone's column) | D |

### The cases of S3

Each of the twenty-eight cases of S3, with 781 cases run for each change. No case of an expected document fails with
any of them, since no display draws what is derived yet; the numbers the plan gives are those of the boards once the
Tabs stand.

- **What the plan expects to fail with a case, and did not yet.** `holds each state's look, frozen, in its order`: the
  gating case on states lists the tables whose states a document shows, and takes the eight new ones when their
  displays stand.
- **Where the plan's planted change was made otherwise.** `takes the first of two entries of one unit, and none for no
  Row of a unit`: the units are held by their Row's id, so both of two cannot stand; the second change planted keeps the
  entry of a Row that is no unit, the other half of the case's name.

**`component/boards/plan-board/states.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds each state's look, frozen, in its order | `plan-board/states.js` | `word: "partly reconciled",` | `word: "partially reconciled",` (a word) | — |
| holds each state's look, frozen, in its order | `plan-board/states.js` | `failed: { glyph: "✕", word: "failed", tone: "critical", meaning: "its latest run failed" },` | `skipped: { glyph: "↷", word: "skipped", tone: "neutral", meaning: "its latest run skipped it" },` (an order: skipped before failed) | — |

**`component/boards/plan-board/references.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes each new form of selection key | `plan-board/references.js` | `` return id ?? `at/${place}`; `` | `return id ?? String(place);` (the stage's number with no `at/`) | — |
| makes each new form of selection key | `plan-board/references.js` | ``path === undefined ? `at/${place}` : keyPart(path)`` | ``keyPart(path ?? `at/${place}`)`` (a dump's place through `keyPart`) | `component/plan-board/dumps`, `component/plan-board/inspector` |

**`component/boards/plan-board/impact.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| raises an entry's compatibility and never lowers it | `plan-board/impact.js` | `return COMPATIBILITIES.indexOf(said) > COMPATIBILITIES.indexOf(floor) ? said : floor;` | `return compat === undefined ? floor : said;` (`compat` in the floor's place) | — |
| takes a removal as compatible only where no released version had it | `plan-board/impact.js` | `(release.unreleased \|\| release.first !== undefined)` | `(release.unreleased \|\| release.nothingPublished \|\| release.first !== undefined)` (also where nothing was published) | — |
| takes a removal as compatible only where no released version had it | `plan-board/impact.js` | `(release.unreleased \|\| release.first !== undefined)` | `(release.unreleased \|\| release.rides !== undefined \|\| release.first !== undefined)` (also where it rides) | — |
| words a release, one mark standing in place of another | `plan-board/impact.js` | `` return [...(bump === "none" ? [] : [BUMPS[bump]]), `first release, ${first}`].join(" · "); `` | `` return [...(bump === "none" ? [] : [BUMPS[bump]]), `first release, ${first}`, ...(version === undefined ? [] : `` … (the version beside `first`) | — |
| words a release, one mark standing in place of another | `plan-board/impact.js` | `...(rides === undefined && version !== undefined ? [version] : []),` | `...(version !== undefined ? [version] : []),` (the version beside `rides`) | — |
| says that no version moves only where nobody would see a difference | `plan-board/impact.js` | `impact.downstream.every(({ effect }) => effect === undefined \|\| effect === "none") &&` | `impact.downstream.length === 0 &&` (the downstream list's emptiness alone) | — |
| says how far the consequences are reconciled | `plan-board/impact.js` | `const since = counted.filter((row) => isLandedState(rowState(row, standing)) && row.unit?.prior !== "landed");` | `const since = counted.filter((row) => isLandedState(rowState(row, standing)));` (a unit landed before the board counts) | — |
| finds the entry a change names, counted from 0 | `plan-board/impact.js` | `weighed.sections[name][Number(place)];` | `weighed.sections[name][Number(place) - 1];` (counted from 1) | — |
| takes the first of two entries of one unit, and none for no Row of a unit | `plan-board/impact.js` | `const ofUnits = eachOnce(` | `const ofUnits = impact.units.filter(({ unit }) => unit !== undefined && units.has(unit));` (the last one) | — |
| takes the first of two entries of one unit, and none for no Row of a unit | `plan-board/impact.js` | `const units = new Map(rows.flatMap((row) => (row.unit === undefined ? [] : [[row.id, row]])));` | `const units = new Map(rows.map((row) => [row.id, row]));` (an entry of a Row that is no unit kept) | `component/plan-board/impact` |
| names every entry | `plan-board/impact.js` | `` name: named ?? `Entry ${n}`, `` | `name: named ?? "",` (the name left out) | — |

**`component/boards/plan-board/classes.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| tells a class apart by its module, its name and what else it needs | `plan-board/classes.js` | `return [...(unit === undefined ? [] : [unit.id]), module, name, apart ?? ""].map(keyPart).join("/");` | `return keyPart(name);` (by its name) | `component/plan-board/classes` |
| reads a class's set by its name, else its older code, else its folder, else none | `plan-board/classes.js` | `return setNamed(item.testSet) ?? setOfCode(item.testLevel) ?? setNamed(folder) ?? "none";` | `return setNamed(folder) ?? setNamed(item.testSet) ?? setOfCode(item.testLevel) ?? "none";` (the folder first) | — |
| reads how a class ended by its state, else by its counts | `plan-board/classes.js` | `return over("failed") ? "failed" : counted;` | `const byCounts = over("failed") ? "failed" : counted;` (the counts first) | — |
| takes the worst of several: failed, not run, skipped, passed | `plan-board/classes.js` | `(["failed", "not-run", "skipped", "passed"])` | `(["failed", "skipped", "not-run", "passed"])` (skipped before not run) | — |
| stands a class once over the lists, in the first that has it | `plan-board/classes.js` | `const each = eachOnce([...added, ...amended, ...relevant], ({ identity }) => identity);` | `const each = Object.freeze([...added, ...amended, ...relevant]);` (once for each list) | `component/plan-board/classes` |
| links a class to its unit where it names any Row | `plan-board/classes.js` | `const own = item.rows.length > 0 && unit !== undefined ? [unit.id] : [];` | `const own = item.rows.some((id) => ids.has(id)) && unit !== undefined ? [unit.id] : [];` (where it names a Row of this board) | — |
| shortens a name and gives its folder | `plan-board/classes.js` | `if (isFile(name)) {` | `if (isFile(name) && !QUALIFIED.test(name)) {` (the last point taken in a file's name) | — |
| counts every other test by module, an unknown set under none | `plan-board/classes.js` | nothing after `const set = setNamed(name) ?? byCode ?? "none";` | `if (set === "none") {` (the unknown one left out) | — |

**`component/boards/plan-board/footprint.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| counts the files at the root as what the folders leave | `plan-board/footprint.js` | `files: left("files"),` | `files: record.largest.filter(({ path }) => !path.includes("/")).length,` (taken from the largest files) | `component/plan-board/footprint` |
| counts the files at the root as what the folders leave | `plan-board/footprint.js` | `children: oncePerPath([...tree, ...(own.files > 0 ? [own] : [])]),` | `children: oncePerPath([...tree]),` (left out) | D 2, 3, 5, `component/plan-board/folders` |
| counts a folder's own files as what its folders leave of it | `plan-board/footprint.js` | `own: Math.max(0, lines - below),` | `own: 0,` (left out) | `component/plan-board/footprint` |
| draws a folder as one with the one it holds only where one holds a line, and as many | `plan-board/footprint.js` | `const [only, ...others] = heldIn(inner, kinds);` | `const [only, ...others] = inner.children;` (one child in the record) | `component/plan-board/footprint` |
| draws a folder as one with the one it holds only where one holds a line, and as many | `plan-board/footprint.js` | `if (only === undefined \|\| others.length > 0 \|\| countedIn(only, kinds) !== countedIn(inner, kinds)) {` | `if (only === undefined \|\| others.length > 0) {` (one child whatever its count) | `component/plan-board/footprint` |
| orders folders by their lines, then by the code units of their paths | `plan-board/footprint.js` | `.toSorted(byLines)` | left out (the data's order) | `component/plan-board/footprint` |
| leaves the generated boards out of every sum | `plan-board/footprint.js` | `folders: foldersIn(inner, kinds),` | `folders: foldersIn(inner, Object.keys(FILE_KINDS)),` (taken out of the first level alone) | — |
| takes a folder's tone from the one system that owns its code | `plan-board/footprint.js` | `const tone = systemTone(systemOf(model, folder.system));` | `const tone = systemTone(systemOf(model, folder.system) ?? model.systems[0]);` (the first system of several) | — |
| finds a Row's files by the first rule that holds | `plan-board/footprint.js` | `return inOrder.length > 0 \|\| found.length === 1 ? found : [];` | `return found;` (the bare name taken where two files carry it) | — |
| finds a Row's files by the first rule that holds | `plan-board/footprint.js` | `changed: list !== "relevant" }]` | `changed: true }]` (a class that is only relevant counted as changed) | — |
| reads the references of a gap's evidence | `plan-board/footprint.js` | `.replace(AFTER_COLON, "").replace(LEADING_HERE, ""))` | `.replace(LEADING_HERE, ""))` (the number of the line kept) | `component/plan-board/footprint` |
| gives the Rows a folder and a file reach, in the board's order | `plan-board/footprint.js` | `addBelow(folder, id);` | left out (those below alone) | — |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `held.flatMap((folder) => {` | `held.toReversed().flatMap((folder) => {` (the last kept) | D 2, 3, 5, `component/plan-board/folders`, `component/plan-board/footprint` |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `if (met.has(folder.path)) {` | `if (met.size < 0) {` (both kept) | — |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `children: firstOf(folder.children)` | `children: oncePerPath(folder.children)` (each path once among its neighbours alone) | — |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `return [];` before `met.add(folder.path);` | `return firstOf(folder.children);` (what a later one holds drawn in its place) | — |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `children: oncePerPath([...tree, ...(own.files > 0 ? [own] : [])]),` | `children: Object.freeze([...tree, ...(own.files > 0 ? [own] : [])]),` (`./` twice) | — |

### The cases of S4

Each of the twenty-seven new cases of S4, the six moved to `row-entry.test.js` and the cases that changed, with 808
cases run for each change. The gating case on Legends reads the expected documents, so for its changes the documents
were written anew in the scratch copy before the cases ran, and put back after.

- **The moved cases** of a Row's entry: planted as the record of #10 has them, in `row-entry.js` now.
- **Where the plan's planted change was made otherwise.** `holds its sub-Tabs in their order, How it was built on an
  issue's board alone`: How it was built does not stand yet, so `on both` cannot be planted; a sub-Tab was given twice.
  `says a state's word behind a count`: the count is not passed over, so that it is read with the word. `writes each
  new Legend of what was drawn`: the entry always written is that of a landed unit with no record; a part's tone that
  the constructor left out is read by no Legend that stands yet. `orders the entries`: the statements' states before
  the sections, the kinds of subject that stand. The gating case on Legends: an entry added and one taken out for a
  Pill and for the tone of a Row and a Card, and a tone no entry has for a part of a bar; a Tag, a Badge, a Cell and
  an Arrow of the new displays are drawn by none that stands yet.
- **`D`** names the gating and deterministic cases that hold the expected documents of the issue and tracking boards.
  With a change planted for the gating case on Legends the documents were written anew, so those cases do not fail
  there.

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads both sides of a Switch | `plan-board/legends.js` | `return [...(element.offChildren ?? []), ...(element.onChildren ?? [])];` | `return [...(element.offChildren ?? [])];` (`offChildren` alone) | — |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `` ...(isMissing ? [boxEntry(`${key}/missing`, { tone: "neutral", planned: true }, words)] : []), `` | `` boxEntry(`${key}/missing`, { tone: "neutral", planned: true }, words), `` (an entry always written) | D, `component/plan-board/final-state` |
| says a state's word behind a count | `plan-board/legends.js` | `const own = text.replace(COUNT_BEFORE, "");` | `const own = text;` (the number read as the word's own: the count not passed over) | — |
| tells the Ring round all the Rows from that of the unit up next | `plan-board/legends.js` | `const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(ownOf(element)));` | `const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(drawnIn([element])));` (the Tag `UP NEXT` looked for in all that an element holds) | — |

**`component/boards/plan-board/design.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the words for no Row, and the marks of a Row's As built Cell, by themselves | `plan-board/design.js` | `` return cellMarks(`design/row/${row.id}`, "built", row, board); `` | `` return cellMarks(`design/row/${row.id}`, "verdict", row, board); `` (the marks of another Cell) | D, `component/plan-board/final-state` |
| gives the words for no Row, and the marks of a Row's As built Cell, by themselves | `plan-board/design.js` | `return tracking ? "No units recorded." : "No Rows recorded.";` | `return tracking ? "No unit recorded." : "No Rows recorded.";` (a word) | `component/plan-board/design` |

**`component/boards/plan-board/row-parts.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws changes, each numbered under its key | `plan-board/row-parts.js` | `` factGroup(`${at}/facts/link`, "the reason", `` | `` factGroup(`${at}/facts/link`, "reason", `` (a word) | D, `component/plan-board/final-state`, `component/plan-board/row-entry` |
| names a unit by its number and its name, which chooses it | `plan-board/row-parts.js` | `` return row.unit?.n === undefined ? name : `${row.unit.n}. ${name}`; `` | `` return row.unit?.n === undefined ? name : `${row.unit.n} · ${name}`; `` (a word) | D, `component/plan-board/final-state` |

**`component/boards/plan-board/entry-parts.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a part that opens and shuts, and none of nothing | `plan-board/entry-parts.js` | `return held.length === 0 ? undefined : Disclosure({ key, text, open: true, children: held });` | `return Disclosure({ key, text, open: true, children: held });` (an empty one drawn) | — |
| heads a sentence and a list of sentences | `plan-board/entry-parts.js` | `` texts.map((text, index) => proseGroup(`${key}/${index + 1}`, text, place)), `` | `` texts.map((text, index) => proseGroup(`${key}/${index}`, text, place)), `` (numbered from 0) | D, `component/plan-board/row-entry` |
| draws a fact that is a reference | `plan-board/entry-parts.js` | `` return factGroup(key, label, referenceOf(`${key}/ref`, address, refs)); `` | `` return factGroup(key, label, referenceOf(`${key}/link`, address, refs)); `` (a key) | D |
| names a Row, which chooses it | `plan-board/entry-parts.js` | `return Text({ key, subject, action: select({ keys: [subject] }), text: titleWords(row.name) ?? row.id });` | `return Text({ key, subject, action: select({ keys: [subject] }), text: row.name ?? row.id });` (the name as it is written) | `component/plan-board/final-state` |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a Row's entry with everything | `plan-board/row-entry.js` | `` proseGroup(`${at}/line/what`, what, board.place), `` | left out (as in the record of #10: left out) | D |
| draws a Row's entry with nothing | `plan-board/row-entry.js` | `` `Evidence at ${sha ?? "the baseline"}` `` | `` `Evidence at ${sha}` `` (as in the record of #10: `?? "the baseline"` left out) | — |
| draws a unit's part | `plan-board/row-entry.js` | `` unitDump(`${key}/dump`, row, unit, board), `` | `` unitDump(`x${key}/dump`, row, unit, board), `` (as in the record of #10) | D, `component/plan-board/row-entry` |
| draws a file tree as a Group of its own | `plan-board/row-entry.js` | `` const at = `${parent}/${level}/${keyPart(name)}`; `` | `` const at = `x${parent}/${level}/${keyPart(name)}`; `` (as in the record of #10) | D |
| draws what a unit waits on, what it holds up and what it is known by | `plan-board/row-entry.js` | `const open = state === "dropped" ? "dropped" : "blocking";` | `const open = "blocking";` (as in the record of #10) | D |
| says a unit's report once, and of its dump what is recorded | `plan-board/row-entry.js` | `const isSaid = standing.kind === "halted" && run.waitingOn === undefined;` | `const isSaid = run.waitingOn === undefined;` (as in the record of #10) | D |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...[...sectionsOf(board)].map(([subject, citations]) => sectionEntry(subject, citations, board)),` | `...statementEntries(board),` (the statements' states before the sections) | D |

**`component/boards/plan-board/decisions-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds all first, then a Tab for each verdict some option has | `plan-board/decisions-tab.js` | `return held.length === 0 ? [] : [tabOf(name, held)];` | `return [tabOf(name, held)];` (an empty verdict's Tab) | D, `component/plan-board/decisions-tab` |
| holds all first, then a Tab for each verdict some option has | `plan-board/decisions-tab.js` | `children: [tabOf("all", options), ...byVerdict] });` | `children: [...byVerdict, tabOf("all", options)] });` (`all` last) | D, `component/plan-board/decisions-tab` |
| stands an option with no verdict or an unknown one under all alone | `plan-board/decisions-tab.js` | `row.options.map((option) => ({ row, option, verdict: known(OPTION_STATES, option.verdict) })),` | `row.options.map((option) => ({ row, option, verdict: known(OPTION_STATES, option.verdict) ?? "deferred" })),` (under `deferred`) | — |
| draws what an option is, why, and where it is from | `plan-board/decisions-tab.js` | `` wins === undefined ? undefined : `Would have won if: ${wins}`, place), `` | `wins, place),` (`Would have won if: ` left out) | D |
| says so where no option is recorded | `plan-board/decisions-tab.js` | `options.length === 0` | `options.length < 0` (the filter with `all 0`) | D |

**`component/boards/plan-board/as-built-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds its sub-Tabs in their order, How it was built on an issue's board alone | `plan-board/as-built-tab.js` | `children: [finalState(board)] });` | `children: [finalState(board), finalState(board)] });` (a sub-Tab twice: How it was built does not stand yet, so `on both` cannot be planted) | D, `component/plan-board/kind` |

**`component/boards/plan-board/final-state.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands the statements in the order as planned, amended, deviated | `plan-board/final-state.js` | `});` | `}).toSorted(([, a], [, b]) => b.length - a.length);` (by their counts) | D |
| says how many are not as planned, in three forms, and so far while the run goes on | `plan-board/final-state.js` | `` const alike = total === 1 ? "1 of 1 as planned" : `all ${total} as planned`; `` | `` const alike = `all ${total} as planned`; `` (`all 1 as planned`) | D |
| says how many are not as planned, in three forms, and so far while the run goes on | `plan-board/final-state.js` | `${isOver ? "" : " so far"}` | `${isOver ? "" : ""}` (` so far` left out) | D, `component/plan-board/final-state` |
| draws no statement of a unit, or of a state no table knows | `plan-board/final-state.js` | `if (model.tracking) {` | left out (a unit's counted) | — |
| draws no statement of a unit, or of a state no table knows | `plan-board/final-state.js` | `return state === undefined ? [] : [{ row, statement, n: index + 1, state }];` | `return [{ row, statement, n: index + 1, state: state ?? "amended" }];` (an unknown state counted) | `component/plan-board/final-state` |
| holds all first, then each state some Row is in | `plan-board/final-state.js` | `` return held.length === 0 ? [] : [tabOf(state, `${AS_BUILT[state].word} ${held.length}`, held)]; `` | `` return [tabOf(state, `${AS_BUILT[state].word} ${held.length}`, held)]; `` (an empty state's Tab) | D |
| draws a Card for each Row with what was built of it | `plan-board/final-state.js` | `` captionOf(`${facts}/files`, counted(files.length, "file")), `` | `` captionOf(`${facts}/files`, counted(commits.length, "file")), `` (the files counted as commits) | D |
| says the words of Design on a board with no Row | `plan-board/final-state.js` | `Text({ key: "final/none", text: noneWords(board) })` | `Text({ key: "final/none", text: "No Row in this state." })` (`No Row in this state.`) | D |
| says how far the consequences are reconciled | `plan-board/final-state.js` | `const isPartly = tracking && state === "partial";` | `const isPartly = state === "partial";` (the words of one kind on both) | — |
| says none so far only from what units recorded | `plan-board/final-state.js` | `const soFar = !isReconciled && changes.length === 0 && unchanged.length > 0 && missing.length === 0;` | `const soFar = !isReconciled && changes.length === 0;` (said from the absence of a change) | `component/plan-board/final-state` |
| names the units that recorded no change, and those with no record | `plan-board/final-state.js` | `missing.length === 0` | `missing.length >= 0` (the missing ones left out) | `component/plan-board/final-state` |
| names the units that recorded no change, and those with no record | `plan-board/final-state.js` | `same.length === 0` | `same.length === 1` (the line kept for none and left out for one) | D 1, 16, 17 |
| draws a change with what, why, when, its reference and the entry it names | `plan-board/final-state.js` | `entry &&` | `entry === null &&` (the entry's link left out) | D, `component/plan-board/final-state` |
| draws a change with what, why, when, its reference and the entry it names | `plan-board/final-state.js` | `...changes.map((change) => changeCard(key, change, board)),` | `...changes.map((change, index) => changeCard(key, { ...change, n: index + 1 }, board)),` (numbered among those drawn) | — |
| gives an entry for each state with a Pill | `plan-board/final-state.js` | `.map(({ n, statement }) => {` | `.map(({ statement }, index) => {` (a statement numbered within its state) | D |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a valid document of the smallest board | `plan-board/kind.js` | `decisionsTab(board),` | `asBuiltTab(board),` (As built before Decisions) | D |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...statesDrawn(key, RECONCILIATIONS, drawn),` | `` ...namesOf(RECONCILIATIONS).map((state) => stateEntry(`${key}/${state}`, RECONCILIATIONS[state], RECONCILIATIO `` … (a Pill: an entry added) | `component/plan-board/final-state`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...statesDrawn(key, RECONCILIATIONS, drawn),` | left out (a Pill: an entry taken out) | `component/plan-board/final-state`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...systemEntries(key, board.model, systems, { none }),` | `...systemEntries(key, board.model, systems.slice(1), { none }),` (a Card and a Row: an entry taken out) | `component/plan-board/decisions-tab`, `component/plan-board/final-state`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...systemEntries(key, board.model, systems, { none }),` | `...systemEntries(key, board.model, [...systems, board.model.systems.find(({ slot }) => slot === 12)?.slug ?? "` … (a Card and a Row: an entry added) | `component/plan-board/decisions-tab`, `component/plan-board/final-state`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/final-state.js` | `tone: AS_BUILT[state].tone,` | `tone: "neutral",` (a part of a bar: its tone no entry has) | `component/plan-board/final-state` |

### The cases of S5

Each of the twenty-two new cases of S5 and the cases that changed, with 831 cases run for each change. For the changes
of the gating case on Legends the documents were written anew in the scratch copy before the cases ran, and put back
after.

- **Where the plan's planted change was made otherwise.** `holds its sub-Tabs in their order, How it was built on an
  issue's board alone`: Consequences before Who feels it, since How it was built does not stand yet. `adds a Row's six
  further parts in their order, each only where it applies`: the one part that stands left out. `orders the entries`:
  the new interfaces before the consequences.
- **What the gating case on Legends could not be seen failing for.** Of what S5 draws, the sixteen expected documents
  hold no Row of the classes after each merge, no new implementation's Tag, no gate, no gap, no member that returns an
  interface, and no new interface that no API entry names. For these looks the component case `writes each new Legend
  of what was drawn` was seen failing, and the gating case takes them when the fixture boards are filled.
- **`D`** as for S4.

**`component/boards/plan-board/who.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds three tracks on every board, an empty one an empty Group | `plan-board/who.js` | `["systems", ["system"]],` | `["artifacts", ["artifact"]],` (the tracks in another order) | D, `component/plan-board/who` |
| stands an unknown kind on the outermost track | `plan-board/who.js` | `return found?.[0] ?? "others";` | `return found?.[0] ?? "systems";` (on the innermost) | — |
| numbers an entry by its place in the data, on every track | `plan-board/who.js` | `.map((one) =>` | `.map((one, index) =>` (numbered within its track) | D, `component/plan-board/who` |
| says which is missing, the record or an entry | `plan-board/who.js` | `return noneTab("No downstream entry recorded.", [` | `return noneTab("No downstream impact recorded yet.", [` (the words of no record for no entry) | — |
| draws a compatibility only where the effect does not say it | `plan-board/who.js` | `` compatPill(`${key}/effect/compatibility`, one.compat, [look]), `` | `` compatPill(`${key}/effect/compatibility`, one.compat, []), `` (drawn beside an effect of its tone) | D |

**`component/boards/plan-board/consequences.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says each section's count, and None recorded where it is empty | `plan-board/consequences.js` | `` text: `${title} · ${entries.length}`, `` | `text: title,` (the count left out) | D |
| says each section's count, and None recorded where it is empty | `plan-board/consequences.js` | `` ? [Text({ key: `${key}/none`, text: "None recorded." })] `` | `? []` (nothing said of an empty section) | — |
| gives the box of words in its four cases | `plan-board/consequences.js` | `if (impact.none === undefined && !movesNothing && !isEmpty) {` | `if (impact.none === undefined && !movesNothing) {` (no box where every section is empty) | — |
| gives the box of words in its four cases | `plan-board/consequences.js` | `` ` (the run is at ${stepTitle(standing.step, context)})`; `` | `` ` (the run is at ${standing.step})`; `` (the step by its name in the data) | D |
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `` compat === "compatible" \|\| section === "conversion" ? undefined : systemTag(`${key}/system`, system), `` | `` compat === "compatible" ? undefined : systemTag(`${key}/system`, system), `` (a step's system named) | D |
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `text: system?.name ?? system?.slug ?? OUTSIDE` | `text: system?.name ?? OUTSIDE` (the slug left out on the Card) | — |
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `system?.name ?? system?.slug ?? "outside this` … | `system?.name ?? "outside this` … (the slug left out in the entry) | — |
| counts the units recorded, and says of the others that they are not | `plan-board/consequences.js` | `const recorded = rows.filter(({ row }) => weighed?.units.has(row.id)).length;` | `const recorded = rows.length;` (every unit counted) | D |
| counts the units recorded, and says of the others that they are not | `plan-board/consequences.js` | `entry === undefined` | `entry !== undefined` (the sentence on the recorded ones) | D, `component/plan-board/consequences` |
| gives an entry of the inspector with the changes that name it | `plan-board/consequences.js` | `weighed.changes.filter(({ entry }) => entry === one).map(({ change }) => change);` | `weighed.changes.map(({ change }) => change);` (every change under every entry) | D |
| gives a unit's entry its own consequences | `plan-board/consequences.js` | `if (!model.tracking \|\| weighed === undefined \|\| row.unit === undefined) {` | `if (weighed === undefined \|\| row.unit === undefined) {` (on an issue's board too) | — |
| gives a unit's entry its own consequences | `plan-board/consequences.js` | `` ?? Text({ key: `${key}/text`, text: "Not recorded yet." }), `` | `,` (nothing said of a unit with no record) | D |

**`component/boards/plan-board/dumps.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| tells the three checks apart, a loss recorded by any entry of the API that is a removal or breaking | `plan-board/dumps.js` | `entry.change === "removed" \|\| compat === "breaking");` | `entry.change === "removed");` (a breaking entry not counted) | — |
| counts a class that moved neither as added nor as removed, its members at the base | `plan-board/dumps.js` | `before.members + membersIn(moved.in) - membersIn(moved.out) - members.removed);` | `before.members - members.removed);` (the moved members left out of the base) | — |
| counts a class that moved neither as added nor as removed, its members at the base | `plan-board/dumps.js` | ``return path === undefined ? "" : ` ${lead} ${path}`;`` | ``return ` ${lead} ${path ?? ""}`;`` (the missing path as an empty text) | `component/plan-board/dumps` |
| draws a dump new at the merge, its figures from 0, and one with no path by its place | `plan-board/dumps.js` | `` name: dump.path ?? `Dump ${index + 1}`, `` | `` name: dump.path ?? `Dump ${index}`, `` (numbered from 0) | `component/plan-board/dumps` |
| says once what moved between dumps that did not change, and which did not change | `plan-board/dumps.js` | `const same = still.filter((dump) => dump.moved.in.length + dump.moved.out.length === 0);` | `const same = still;` (a dump a class moved between counted as unchanged) | — |
| says once what moved between dumps that did not change, and which did not change | `plan-board/dumps.js` | `.filter(({ path }) => path === undefined \|\| !pathsChanged.has(path))` | `.filter(({ path }) => !pathsChanged.has(path))` (the move taken for one from the changed dump) | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...new Set(classes.added)];` (nested classes counted) | D 3, 5 |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `const unnamed = types.filter((name) => !named.has(name));` | `const unnamed = types;` (every type listed as unnamed) | D |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...classes.added].filter((name) => !name.includes("$"));` (the names as often as the data writes them) | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["interface", "interface", "interfaces"],` | the name `interface`, and then the word for one, written otherwise | D 3, 5 |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["interface", "interface", "interfaces"],` | the word for several written otherwise | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["abstract", "abstract class", "abstract classes"],` | the name, and then the word for one, written otherwise; the same in turn in the rows of `open` and `annotation` | D 5 |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["abstract", "abstract class", "abstract classes"],` | the word for several written otherwise; the same in turn in the rows of `open` and `annotation` | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["final", "final class", "final classes"],` | the name, and then the word for several, written otherwise | D 5 |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["final", "final class", "final classes"],` | the word for one written otherwise | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["nested", "nested class", "nested classes"],` | the name, and then the word for one, written otherwise | D 3, 5 |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `["nested", "nested class", "nested classes"],` | the word for several written otherwise | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | the rows of `CLASS_KINDS` in the order they are said | `interface` and `abstract` in each other's place; then `open` and `final`; then `annotation` and `nested` | D 5 |
| says of a new interface who supplies, takes and returns it, its tiers, its gate and what the dump cannot show,  | `plan-board/dumps.js` | `` ...seam.returnedBy.map((name) => `${name} ↩`)]; `` | `...seam.returnedBy];` (the mark of a member that returns it left out) | — |
| says of a new interface who supplies, takes and returns it, its tiers, its gate and what the dump cannot show,  | `plan-board/dumps.js` | `if (gate !== undefined) {` | left out (the gap of a gate not said) | — |
| says what stands where no dump is recorded | `plan-board/dumps.js` | `return standing.landed ? none("The ABI dumps' change is not recorded on this board.") : [];` | `return none("The ABI dumps' change is not recorded on this board.");` (said before the landing too) | `component/plan-board/consequences` |
| draws the classes after each merge only where two units changed a dump | `plan-board/dumps.js` | `return figured.filter(({ dump }) => dump.changed).length < 2 ? [] : figured;` | `return figured.filter(({ dump }) => dump.changed).length < 1 ? [] : figured;` (drawn for one unit) | — |
| says where a unit's base differs from the count after the one before it | `plan-board/dumps.js` | `last === undefined \|\| last === before ? undefined : apart` | `last === undefined ? undefined : apart` (said where they agree) | `component/plan-board/dumps` |

The rows on `CLASS_KINDS` are twenty-one changes, each planted alone with the whole build standing and the 893 cases
run: each of the table's eighteen strings with a letter more, and three pairs of its rows in each other's place. The
case hands in all six kinds twice, out of the order they are said in, each once as one and once as several, beside a
kind the table does not hold, and both sentences are written out by hand. The seven strings that fail no expected
document, the six words for several but that of `final` and the word for one final class, fail this case alone.
| names the units not drawn by their reason, and none that will never land | `plan-board/dumps.js` | `const isOut = state === "dropped" \|\| state === "deferred" \|\| isLeftForLater(row, standing);` | `const isOut = false;` (a dropped unit counted as still to land) | — |
| names the units not drawn by their reason, and none that will never land | `plan-board/dumps.js` | `unit.dump === undefined && isLanded(row));` | `unit.dump === undefined);` (every unit with no record named as not recorded) | — |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/dumps.js` | `return eachOnce(numbered, ({ path }) => path);` | `return numbered;` (a dump drawn twice) | — |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/dumps.js` | `seams: eachOnce(dump.seams, ({ name }) => name),` | `seams: dump.seams,` (an interface drawn twice) | — |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/references.js` | ``path === undefined ? `at/${place}` : keyPart(path)`` | ``keyPart(path ?? `Dump ${place}`)`` (the dump with no path chosen by the words it is drawn by) | `component/plan-board/inspector`, `component/plan-board/references` |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/dumps.js` | `` `about/seam-at/${dump.n}` `` | `` `about/seam/at/${dump.n}` `` (its entries below `about/seam/at/<n>`) | — |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/dumps.js` | `dump.seams.find((one) => entryOf(one, board) === weighed)` | `dump.seams.findLast((one) => entryOf(one, board) === weighed)` (the last of the two interfaces) | — |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| writes each new Legend of what was drawn | `plan-board/legends.js` | `element.parts.map((part) => part.tone ?? toneOf(element))` | `element.parts.flatMap((part) => part.tone ?? [])` (a part's tone read only where it is written) | D |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `...(badges.includes("implement · closed") ? ["closed: nothing can implement it"] : []),` | `"closed: nothing can implement it",` (an entry always written) | D |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| adds a Row's six further parts in their order, each only where it applies | `plan-board/row-entry.js` | `const FURTHER = Object.freeze([/** @type {const} */ (["consequences", unitConsequence])]);` | `const FURTHER = Object.freeze(/** @type {[string, typeof unitConsequence][]} */ ([]));` (the part left out) | D |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...consequenceEntries(board),` | `...seamEntries(board),` (the new interfaces before the consequences) | D |

**`component/boards/plan-board/as-built-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds its sub-Tabs in their order, How it was built on an issue's board alone | `plan-board/as-built-tab.js` | `children: [finalState(board), whoFeelsIt(board), consequencesTab(board)],` | `children: [finalState(board), consequencesTab(board), whoFeelsIt(board)],` (Consequences before Who feels it) | D, `component/plan-board/kind` |

**`component/boards/plan-board/final-state.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a change with what, why, when, its reference and the entry it names | `plan-board/final-state.js` | `action: select({ keys: [chosen] }),` | `action: select({ keys: [] }),` (the entry not chosen) | D |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a valid document of the smallest board | `plan-board/who.js` | `return Tab({ key: "tab/as-built/who", text: "Who feels it", children });` | `return Tab({ key: "tab/as-built/whom", text: "Who feels it", children });` (a sub-Tab's key) | D, `component/plan-board/as-built-tab`, `component/plan-board/who` |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(tones.has("critical")` | left out (a Card's and a Row's tone: the entry of a breaking one taken out) | `component/plan-board/consequences`, `component/plan-board/legends`, `component/plan-board/who` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(tones.has("warning")` | `...(true` (a Card's tone: the entry of one worth noting always written) | `component/plan-board/consequences`, `component/plan-board/legends`, `component/plan-board/who` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `effects: { head: "Effects downstream", entries: tableEntries(EFFECTS) },` | `effects: { head: "Effects downstream", entries: () => [] },` (a Pill: the effects' entries taken out) | `component/plan-board/legends`, `component/plan-board/who` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `changes: { head: "API changes", entries: tableEntries(API_CHANGES) },` | `` changes: { head: "API changes", entries: (key) => Object.keys(API_CHANGES).map((state) => stateEntry(`${key}/$ `` … (a Pill: every change's entry written) | `component/plan-board/consequences`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `` ...wordEntries(key, [["tags", isTagged, `${plain}a red or yellow card names its system as a Tag`]]), `` | left out (a Tag: its entry taken out) | `component/plan-board/consequences`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(badges.some((text) => text.endsWith("not stated ?")) ? ["not stated ?: none recorded"] : []),` | left out (a Badge: the words of a tier not stated taken out) | `component/plan-board/consequences`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(has("nothing published")` | `"nothing published: the change touches no published artifact, so no version moves",` (a Badge: a mark of the release always said) | `component/plan-board/consequences`, `component/plan-board/legends`, `component/plan-board/who` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `["removed", "critical", removed],` | left out (a part of a Bar: the entry of what was removed taken out) | `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `` return parts.flatMap(([name, tone, text]) => (tones.has(tone) ? [boxEntry(`${key}/${name}`, { tone }, text)] : `` … | `` return parts.flatMap(([name, tone, text]) => [boxEntry(`${key}/${name}`, { tone }, text)]); `` (a part of a Bar: every entry written) | `component/plan-board/consequences`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `["supplied", has(SEAM_SUPPLIED),` | `["supplied", false,` (what a new interface's Row holds: the entry of a supplied implementation taken out) | `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `` legendEntry(`${key}/track`, [], "a party Orbit: one kind of party, further from the change outwards"), `` | left out (the Orbit: its tracks' entry taken out) | `component/plan-board/legends`, `component/plan-board/who` |

### The cases of S6

Each of the fifteen new cases of S6 and the cases that changed, with 846 cases run for each change: 31 changes. For
the changes of the gating case on Legends the documents were written anew in the scratch copy before the cases ran,
and put back after.

- **Where the plan's planted change was made otherwise.** `gives a Row a Cell for each stage that touches it, and no
  other`: a Cell for every stage, with its Pill. `adds a Row's six further parts in their order, each only where it
  applies`: the files before the stages, since the classes do not stand yet. `orders the entries`: the folders before
  the stages, and the Cells before the stages. `has one entry for each subject`: an entry of each folder and file for
  each side. `says so where a side has no line, and where only documents and boards changed` was seen failing twice,
  once for each half of its name.
- **What the gating case on Legends was seen failing for.** An entry added, that of the Tag `no stage` wherever the
  Rows stand; and an entry taken out for each of a part of a ShareBar in the tone of a folder's own files, a part in a
  system's colour, the mark of a stage's column, and the Pills of the stages.
- **`D`**: the sixteen expected documents hold the Rows by stage on two boards and the lines by folder with a record
  on two, and no board with both, so that `orders the entries` planted as the folders before the stages fails alone.
  The numbers the plan names stand once the fixture boards are filled.

**`component/boards/plan-board/how-built.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a Row a Cell for each stage that touches it, and no other | `plan-board/how-built.js` | `...own.map((staged) => {` | `...stages.map((staged) => {` (a Cell for every stage) | D |
| says of a stage that it was not finished when the run ended | `plan-board/how-built.js` | `look: over && !isDone ? STAGE_ENDS.stopped : stageLook(stage, false),` | `look: isDone ? stageLook(stage, false) : stageLook({ ...stage, state: "todo" }, false),` (drawn as to come) | D, `component/plan-board/how-built` |
| counts the Rows to be built that no stage names | `plan-board/how-built.js` | `const unnamed = rows.filter((row) => isToBuild(row, board) && touching(row, stages).length === 0).length;` | `const unnamed = rows.filter((row) => touching(row, stages).length === 0).length;` (every Row no stage names) | D |
| tells a stage with no id from one whose id is its number | `plan-board/how-built.js` | `stage,` | `stage: { ...stage, id: stage.id ?? String(n) },` (the number as its id) | D, `component/plan-board/inspector` |
| says in a Cell's entry what the stage did there | `plan-board/how-built.js` | `return standing.held` | `` return `Stage ${name} is working on this Row now.`; `` (the waiting one worded as one at work) | — |
| says in a Row's entry which stages touch it, or why none does | `plan-board/how-built.js` | `if (isToBuild(row, board)) {` | `` return `Not built here: `` (one sentence for the three) | D |
| says which of four things holds where no stage is recorded | `plan-board/how-built.js` | `return model.branch !== undefined \|\| isAt \|\| isVisited;` | `return isVisited;` (the branch told by the history alone) | D |

**`component/boards/plan-board/folders.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a level as a ShareBar with a Disclosure for each folder, and its own files last | `plan-board/folders.js` | `...(own > 0` | `...(own < 0` (its own files left out) | D, `component/plan-board/folders` |
| draws two sides with keys of their own | `plan-board/folders.js` | `` const [off, on] = SIDES.map(([name, kinds]) => sideOf(`${key}/${name}`, kinds, lines, board)); `` | `` const [off, on] = SIDES.map(([, kinds]) => sideOf(`${key}/side`, kinds, lines, board)); `` (one set of keys) | D, `component/plan-board/folders` |
| says so where a side has no line, and where only documents and boards changed | `plan-board/folders.js` | `` children: [Text({ key: `${key}/none`, text: "No line of the kinds counted here changed." })], `` | `children: [],` (nothing said of a side with no line) | — |
| says so where a side has no line, and where only documents and boards changed | `plan-board/folders.js` | `` isBuilt ? undefined : Text({ key: `${key}/note`, text: note }), `` | `` isBuilt \|\| byKind.length > 0 ? undefined : Text({ key: `${key}/note`, text: note }), `` (the note only where no kind is counted) | — |
| says how many of the largest files stand, and what the rest hold | `plan-board/folders.js` | `text: file.binary ? "binary" : changeWords(file) }),` | `text: changeWords(file) }),` (+0 −0 for a binary file) | — |
| says in the entry of a folder and of a file whose it is | `plan-board/folders.js` | `const outside = systems === 1 ? "one system, and files outside every system's paths" : undefined;` | `const outside = systems === 1 ? "1 system" : undefined;` (the files outside left out) | — |
| says in the entry of a folder and of a file whose it is | `plan-board/folders.js` | `const name = known(FILE_KINDS, kind);` | `return kind === undefined ? undefined : (FILE_KINDS[kind] ?? kind);` (the kind read from the table as it is written) | — |
| says in a Row's entry how each of its files was found | `plan-board/folders.js` | `` text: `, a folder this change touched${changed ? CHANGED : ""}` }), `` | `text: ", a folder this change touched" }),` (the words on the class left out) | D |
| says that the lines are not recorded, by the state of the run | `plan-board/folders.js` | `return standing.landed \|\| standing.stopped` | `return standing.landed \|\| standing.stopped \|\| true` (the landed words before the landing) | D |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| writes each new Legend of what was drawn | `plan-board/legends.js` | `["none", tags.has("no stage"), "no stage, a Row to be built that no stage names"],` | `["none", isThere, "no stage, a Row to be built that no stage names"],` (an entry written wherever the Rows stand) | D, `component/plan-board/how-built` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `const tones = new Set(bars.flatMap((bar) => bar.parts.map((part) => part.tone ?? toneOf(bar))));` | `const tones = new Set(bars.flatMap((bar) => bar.parts.flatMap((part) => part.tone ?? [])));` (a part's tone read only where it is written) | D, `component/plan-board/folders` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `const stages = drawn.filter((element) => !ROW_END.test(element.key));` | `const stages = drawn;` (a Row's own state read as a stage's) | — |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `const isOn = (kind) => drawn.some((element) => element.kind === "Cell" && carries(element, kind));` | `const isOn = (kind) => drawn.some((element) => carries(element, kind, "accent") && element.tone === undefined)` … (the mark read off a Cell that writes no tone alone) | — |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `...statesDrawn(key, STAGE_ENDS, drawn),` | left out (a stage not finished explained among the Rows by stage alone) | — |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| adds a Row's six further parts in their order, each only where it applies | `plan-board/row-entry.js` | `["stages", stagesPart],` | `["files", rowFilesPart],` (the files before the stages) | D |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...stageEntries(board),` | `...folderEntries(board),` (the folders before the stages) | — |
| orders the entries | `plan-board/inspector.js` | `...stageEntries(board),` | `...cellEntries(board),` (the Cells before the stages) | D |
| has one entry for each subject | `plan-board/folders.js` | `return Object.freeze([...folders, ...files]);` | `return Object.freeze(SIDES.flatMap(() => [...folders, ...files]));` (an entry for each side) | D, `component/plan-board/folders`, `component/plan-board/inspector` |

**`component/boards/plan-board/as-built-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds its sub-Tabs in their order, How it was built on an issue's board alone | `plan-board/as-built-tab.js` | `...(board.model.tracking ? [] : [howItWasBuilt(board)]),` | `howItWasBuilt(board),` (on both kinds of board) | D |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a valid document of the smallest board | `plan-board/how-built.js` | `key: "tab/as-built/how-built",` | `key: "tab/as-built/built",` (the sub-Tab's key) | D, `component/plan-board/as-built-tab`, `component/plan-board/how-built` |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `["none", tags.has("no stage"), "no stage, a Row to be built that no stage names"],` | `["none", isThere, "no stage, a Row to be built that no stage names"],` (an entry added: that of the Tag no stage, wherever the Rows stand) | `component/plan-board/how-built`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `["own", "background", "a folder's own files: what its folders leave of it"],` | left out (an entry taken out: that of a folder's own files) | `component/plan-board/folders`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(isOn("FullPulse") ? [entry("active", "a stage's column in a FullPulse: its stage at work now")] : []),` | left out (an entry taken out: that of the mark of a stage's column) | `component/plan-board/how-built`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `const stages = drawn.filter((element) => !ROW_END.test(element.key));` | `const stages = [];` (an entry taken out: those of the stages' Pills) | `component/plan-board/how-built`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/folders.js` | `systems: SIDES.flatMap(([, kinds]) => systemsIn(foldersIn(root, kinds), kinds, model)),` | `systems: [],` (an entry taken out: that of a system's colour on a part) | `component/plan-board/folders` |

### The cases of S7

Each of the nine new cases of S7 and the cases that changed, with 855 cases run for each change: 26 changes. For the
changes of the gating case on Legends the documents were written anew in the scratch copy before the cases ran, and put
back after.

- **Where the plan's planted change was made otherwise.** `stands By Row only where a class is recorded` was seen
  failing twice, once with By Row wherever the block of tests stands and once with By Row last. `gives a Row a Cell for
  each set, with the worst result, and the Cell an entry of its classes` twice, for the Cell and for its entry. `adds a
  Row's six further parts in their order, each only where it applies`: the classes before the stages. `orders the
  entries`: the folders before the classes, and the Cells of By Row before the classes. `makes a valid document of the
  smallest board`: Tests before As built.
- **What the gating case on Legends was seen failing for.** A Legend left out of By Row; every result's entry written;
  an entry added, that of `none linked` wherever By Row stands; and an entry taken out for each of what stands for no
  test set, a Cell of By Row and the results' Pills.
- **`D`**: the sixteen expected documents hold By Row on two boards and the units that record tests on four. The
  numbers the plan names stand once the fixture boards are filled.

**`component/boards/plan-board/tests-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says why a list is empty | `plan-board/tests-tab.js` | `return tests === undefined ? "No tests recorded on this board." : "None recorded for this change.";` | `const held = tests === undefined ? 0 : tests.added.length + tests.amended.length + tests.relevant.length;` (by whether a list holds a class) | — |
| stands By Row only where a class is recorded | `plan-board/tests-tab.js` | `if (each.length === 0) {` | `if (each.length === 0 && model.tests === undefined) {` (wherever the block of tests stands) | — |
| stands By Row only where a class is recorded | `plan-board/tests-tab.js` | `children: kept([byRowTab(board), ...namesOf(LISTS).map((list) => listTab(list, board)), otherTab(board)]),` | `children: kept([...namesOf(LISTS).map((list) => listTab(list, board)), otherTab(board), byRowTab(board)]),` (By Row last) | D |
| counts the classes and the tests of each set, a 0 as 0 | `plan-board/tests-tab.js` | `const tests = testsIn(classes);` | `const tests = testsIn(classes) \|\| undefined;` (a count of 0 read as none) | — |
| says what a class is, ran and verifies, on its Card and in its entry | `plan-board/tests-tab.js` | `const ids = [...new Set(item.rows)];` | `const ids = [...new Set(item.rows)].filter((id) => unit !== undefined \|\| board.model.rows.some((one) => one.id` … (an id no Row has left out) | `component/plan-board/tests-tab` |
| draws every other test by module, its Cells adding up | `plan-board/tests-tab.js` | `...SETS.map((set) => {` | `...SETS.filter((set) => set !== "none").map((set) => {` (an unknown set in no Cell) | — |
| names the units that record tests, and those that do not | `plan-board/tests-tab.js` | `text: recording.length === 0 ? "No unit records any tests yet:" : "The other units record no tests yet:",` | `text: "The other units record no tests yet:",` (The other units where none does) | D |
| gives a Row a Cell for each set, with the worst result, and the Cell an entry of its classes | `plan-board/tests-tab.js` | `` pillOf(`${at}/worst`, TEST_RESULTS[worstOf(held)]), `` | `` pillOf(`${at}/worst`, TEST_RESULTS[held.at(-1)?.outcome ?? "not-run"]), `` (the last result) | — |
| gives a Row a Cell for each set, with the worst result, and the Cell an entry of its classes | `plan-board/tests-tab.js` | `` pillOf(`${key}/worst`, TEST_RESULTS[worstOf(held)]), `` | `` pillOf(`${key}/worst`, TEST_RESULTS[held.at(-1)?.outcome ?? "not-run"]), `` (the last result, in the Cell's entry) | — |
| tells none linked from no tests recorded | `plan-board/tests-tab.js` | `const none = row.unit !== undefined && row.unit.tests === undefined ? "no tests recorded" : "none linked";` | `const none = "none linked";` (one word for both) | D |
| lists the classes linked to no Row, and the Row a board does not have | `plan-board/classes.js` | `const linked = unit === undefined ? [...new Set(item.rows.filter((id) => ids.has(id)))] : own;` | `const linked = unit === undefined ? [...new Set(item.rows)] : own;` (the unknown one counted as linked) | `component/plan-board/classes` |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| writes each new Legend of what was drawn | `plan-board/legends.js` | `.filter((set) => (set === "none" ? isNoSet : tones.has(TEST_SETS[set].tone)))` | left out (an entry always written, for every set) | D, `component/plan-board/tests-tab` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `["unrecorded", isSaid("no tests recorded"), "no tests recorded, the unit's board records no test class"],` | `["unrecorded", true, "no tests recorded, the unit's board records no test class"],` (an entry always written, for a unit with no tests recorded) | D, `component/plan-board/tests-tab` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `` String.raw`^tests\/(?:added\|amended\|relevant)\/set\/none$`, `` | `` String.raw`^tests\/.*\/set\/none$`, `` (a class named set read as what stands for no test set) | — |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `const tones = new Set(drawn.map(toneOf));` | `const tones = new Set(drawn.filter(({ kind }) => kind === "Cell").map(toneOf));` (a set's tone read off a Cell alone) | D, `component/plan-board/tests-tab` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `const WORST = /^tests\/by-row\/row\/[^/]+\/set\/[^/]+\/worst$/u;` | `const WORST = /\/worst$/u;` (any Pill of a worst result read as a Cell's of By Row) | — |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| adds a Row's six further parts in their order, each only where it applies | `plan-board/row-entry.js` | `["stages", stagesPart],` | `["classes", rowClassesPart],` (the classes before the stages) | D |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...classEntries(board),` | `...folderEntries(board),` (the folders before the classes) | D |
| orders the entries | `plan-board/inspector.js` | `...classEntries(board),` | `...linkedEntries(board),` (the Cells of By Row before the classes) | D |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a valid document of the smallest board | `plan-board/kind.js` | `asBuiltTab(board),` | `testsTab(board),` (Tests before As built) | D |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/tests-tab.js` | `legendsIn(key, drawn, ["systems", "sets", "results", "linked"], board, systems)` | `legendsIn(key, drawn, ["sets", "results", "linked"], board, systems)` (systems left out of By Row) | `component/plan-board/tests-tab` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `results: { head: "Latest results", entries: tableEntries(TEST_RESULTS) },` | `` results: { head: "Latest results", entries: (key) => namesOf(TEST_RESULTS).map((state) => stateEntry(`${key}/$ `` … (a Pill: every result's entry written) | `component/plan-board/legends`, `component/plan-board/tests-tab` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `.filter((set) => (set === "none" ? isNoSet : tones.has(TEST_SETS[set].tone)))` | `.filter((set) => set !== "none" && tones.has(TEST_SETS[set].tone))` (a Cell: the entry of no test set taken out) | `component/plan-board/legends`, `component/plan-board/tests-tab` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `drawn.some((element) => WORST.test(element.key)),` | `false,` (a Cell of By Row: its entry taken out) | `component/plan-board/legends`, `component/plan-board/tests-tab` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `["none", isSaid("none linked"), "none linked, no class names this Row: not a failed test, and nothing pending"` … | `["none", true, "none linked, no class names this Row: not a failed test, and nothing pending"],` (an entry added: that of none linked, always) | `component/plan-board/legends`, `component/plan-board/tests-tab` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `results: { head: "Latest results", entries: tableEntries(TEST_RESULTS) },` | `results: { head: "Latest results", entries: () => [] },` (a Pill: the results' entries taken out) | `component/plan-board/legends`, `component/plan-board/tests-tab` |

### The cases of S8

Each of the fifteen new cases of S8, the three cases the other files gained and the cases that changed, with 873 cases
run for each change: 33 changes. For the changes of the two gating cases the documents were written anew in the
scratch copy before the cases ran, and put back after.

- **Where the plan's planted change was made otherwise.** `ends a loop, and closes up a column it leaves empty` was
  seen failing twice, once for each half of the change the plan names. `takes a unit's own days, else those read of
  its board`: the reader holds which days a unit has, so the change was planted in `read.js`. `counts an issue once
  among the runs, a unit's first`: an issue taken at its last place, a unit of the board no longer first. `orders the
  runs and the groups by when they landed` twice, for the runs and for the groups. `draws the clock and the figure
  where no unit has landed, and no landed runs`: the lede is the shared module's, so the change was planted in
  `landed-runs.js`, and the work board's own cases fail with it. `writes each new Legend of what was drawn` twice: an
  entry always written, and an Arrow's tone read only where it is written. `adds a Row's six further parts in their
  order, each only where it applies` twice: a unit's run before what waits on it, and what waits on it on an issue's
  board too. `has one entry for each subject`: an entry for a run's issue that is a unit too. `makes a tracking board
  and a roadmap with no unit`: Run record before Landing Order; and `makes a valid document of the smallest board`:
  Landing Order on an issue's board.
- **What the gating cases were seen failing for.** On Legends: the Legend of the Arrows left out of Landing Order;
  both its entries always written; the entry of a Verdict being written added, for any Arrow; and the systems'
  entries taken out, for the tone of a unit's Card. On the inspector: the figure choosing a day that no entry holds.
  An entry that nothing chooses, a run the Tab does not draw, fails no case over the sixteen documents, none of which
  holds a run of a unit's own unit: the case `gives an entry to a run of a unit's unit, and none to one that is a
  unit` holds it until a fixture board does.
- **`D`**: the sixteen expected documents hold Landing Order on five boards and Run record on one of them, the only
  one that records a unit's run or filing day. The numbers the plan names stand once the fixture boards are filled.

**`component/boards/plan-board/landing-order.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands a unit after the last of its blockers on this board | `plan-board/landing-order.js` | `const column = blockers.reduce((most, blocker) => Math.max(most, columnOf(blocker) + 1), 1);` | `const column = blockers[0] === undefined ? 1 : columnOf(blockers[0]) + 1;` (after the first of its blockers) | D |
| tells by an Arrow's tone whether its blocker has landed | `plan-board/landing-order.js` | `const marks = [...workOf(), ...blocks.map((blocked) => Arrow({ to: cardKey(blocked), tone }))];` | `const toneOf = (/** @type {Model.Row} */ blocked) => (isLandedState(rowState(blocked, standing)) ? "neutral" :` … (by the state of the unit that waits) | D |
| ends a loop, and closes up a column it leaves empty | `plan-board/landing-order.js` | `return 1;` | `return 0;` (the unit met again counted in no column) | — |
| ends a loop, and closes up a column it leaves empty | `plan-board/landing-order.js` | `return [...new Set(placed.map(({ column }) => column))]` | `return Array.from({ length: Math.max(0, ...placed.map(({ column }) => column)) }, (_, index) => index + 1)` (the empty column kept) | — |
| says what waits on a unit, how far, and that nothing does | `plan-board/landing-order.js` | `const { count, deepest, dist, loop } = reached;` | `const { deepest, dist, loop } = reached;` (the direct waits alone counted) | D |
| stands each unit in its class among the waits | `plan-board/landing-order.js` | `if (isUnitAtWork(row, standing) \|\| state === "in-progress" \|\| state === "partially-built") {` | `if (isUnitAtWork(row, standing)) {` (a unit in progress as not started) | — |

**`component/boards/plan-board/record-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands where a landed run, a timed visit or a filing day does, its three parts in their order | `plan-board/record-tab.js` | `return landed.groups.length > 0 \|\| isTimed \|\| flow.days.length > 0` | `return landed.groups.length > 0 && (isTimed \|\| flow.days.length >= 0)` (on a landed run alone) | `component/plan-board/kind`, `component/plan-board/record-tab` |
| stands where a landed run, a timed visit or a filing day does, its three parts in their order | `plan-board/record-tab.js` | `opensOnMost: false` | `opensOnMost: true` (the clock open on the most at once) | D 17 |
| takes a unit's own days, else those read of its board | `plan-board/read.js` | `if (dates !== undefined) {` | left out (the reading's first) | `component/plan-board/read` |
| leaves a unit out of the figure that is dropped, deferred or left for later, and counts it | `plan-board/record-tab.js` | `isClosed: state === "dropped" \|\| state === "deferred" \|\| isLeftForLater(row, standing),` | `isClosed: false,` (drawn as open) | `component/plan-board/record-tab` |
| names the last day recorded where it is later than the board's | `plan-board/record-tab.js` | `end === shown` | `` `no projection: the lines stop at the board's date, ${dayWords(end)}`, `` (the board's day always) | — |
| counts an issue once among the runs, a unit's first | `plan-board/record-tab.js` | `if (seen.has(identity)) {` | left out (the last) | `component/plan-board/inspector`, `component/plan-board/record-tab` |
| says that a run goes on only while neither its unit has landed nor it has merged | `plan-board/record-tab.js` | `return (row !== undefined && hasLanded(row, board)) \|\| run.merged !== undefined;` | `return (row !== undefined && hasLanded(row, board) && false) \|\| run.merged !== undefined;` (asked of the merge alone) | `component/plan-board/record-tab` |
| draws the clock and the figure where no unit has landed, and no landed runs | `landed-runs.js` | `if (entries.length === 0) {` | left out (the lede with 0 landed runs) | `component/landed-runs`, `component/plan-board/record-tab`, `component/work-board/record`, `deterministic/landed-runs` |
| orders the runs and the groups by when they landed | `plan-board/record-tab.js` | `.map(({ held, ...group }) => ({ ...group, runs: byTime(held, ({ run }) => mergedAt(run)) }));` | `.map(({ held, ...group }) => ({ ...group, runs: held }));` (the runs in the board's order) | — |
| orders the runs and the groups by when they landed | `plan-board/record-tab.js` | `groups: byTime(groups, ({ runs }) => runs.map(({ run }) => mergedAt(run))[0]).map(({ runs, ...group }) => ({` | `groups: groups.map(({ runs, ...group }) => ({` (the groups in the board's order) | — |
| gives an entry to a run of a unit's unit, and none to one that is a unit | `plan-board/record-tab.js` | `run.merged === undefined ? "a run, read from its issue board" : "a landed run, read from its issue board";` | `"a landed run, read from its issue board";` (the caption of a landed run on both) | — |
| reads a review left running on a run that landed as one with no verdict | `plan-board/record-tab.js` | `lookOf: lookIn(over),` | `lookOf: lookIn(false),` (running on both) | — |
| reads a review left running on a run that landed as one with no verdict | `plan-board/record-tab.js` | `hasVerdict: name !== "running" && name !== "none"` | `hasVerdict: name === "running" && name !== "none"` (a verdict taken for none, and none for one) | D 1, 12, 16, 17 |

**`component/boards/plan-board/tiles.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads how a review ended by the route it is handed | `plan-board/tiles.js` | `return isMinor \|\| route === "on-the-spot" ? "minor" : "other";` | `return isMinor \|\| review.route === "on-the-spot" ? "minor" : "other";` (the review's own route read in resultOf) | `component/plan-board/tiles` |
| takes a review's route from the fix that answers it | `plan-board/tiles.js` | `result: resultOf(review, { route: routeOf(run, review.pass), over }),` | `result: resultOf(review, { route: review.route, over }),` (the review's own route handed over by the Tile) | — |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| takes an accent Arrow alone for a Verdict being written | `plan-board/legends.js` | `...(drawn.some((element) => carries(element, "Arrow", "accent"))` | `...(drawn.some((element) => carries(element, "Arrow"))` (any Arrow) | D, `component/plan-board/landing-order` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(() => drawn.length >= 0).map(` (an entry always written) | D, `component/plan-board/landing-order` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(([, tone]) =>` (an Arrow's tone read only where it is written) | `component/plan-board/landing-order` |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| adds a Row's six further parts in their order, each only where it applies | `plan-board/row-entry.js` | `["waits", waitsPart],` | `["record", landedRunPart],` (its run before what waits on it) | D |
| adds a Row's six further parts in their order, each only where it applies | `plan-board/landing-order.js` | `if (!board.model.tracking \|\| row.unit === undefined) {` | `if (row.unit === undefined) {` (what waits on it on an issue's board too) | — |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...runEntries(board),` | `...dayEntries(board),` (the days before the runs) | — |
| has one entry for each subject | `plan-board/record-tab.js` | `const seen = new Set(units.map(({ unit }) => issueIdentity(unit.named.issue, unit.named.repo, place.repo)));` | `const seen = new Set(units.slice(0, 0).map(({ unit }) => issueIdentity(unit.named.issue, unit.named.repo, plac` … (an entry for a run's issue that is a unit too) | `component/plan-board/record-tab` |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a tracking board and a roadmap with no unit | `plan-board/kind.js` | `model.tracking ? landingOrderTab(board) : undefined,` | `recordTab(board),` (Run record before Landing Order) | D |
| makes a valid document of the smallest board | `plan-board/kind.js` | `model.tracking ? landingOrderTab(board) : undefined,` | `landingOrderTab(board),` (Landing Order on an issue's board) | D |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/landing-order.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "blocks", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` (an Arrow: its Legend taken out of Landing Order) | `component/plan-board/landing-order` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(() => drawn.length >= 0).map(` (an Arrow: both entries always written) | `component/plan-board/landing-order`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...(drawn.some((element) => carries(element, "Arrow", "accent"))` | `...(drawn.some((element) => carries(element, "Arrow"))` (an entry added: a Verdict being written, of any Arrow) | `component/plan-board/landing-order`, `component/plan-board/legends` |
| explains in a Legend each look a display draws, and no other | `plan-board/landing-order.js` | `systems: blocking.map(({ row }) => systemOf(board.model, row.system)?.slug),` | `systems: [],` (a Card: the systems' entries taken out) | `component/plan-board/landing-order` |
| has an entry of the inspector for each key it chooses, and chooses each entry | `plan-board/record-tab.js` | `return record === undefined ? [] : record.flow.days.map((day) => dayEntry(day, record.setting, board.place));` | `return record === undefined ? [] : record.flow.days.slice(1).map((day) => dayEntry(day, record.setting, board.` … (the figure choosing a day no entry holds) | `component/plan-board/inspector`, `component/plan-board/record-tab` |

### The cases of S9

Each of the twelve new cases of S9 and the cases that changed, with 885 cases run for each change: 22 changes. For the
changes of the two gating cases the documents were written anew in the scratch copy before the cases ran, and put back
after.

- **Where the plan's planted change was made otherwise.** `puts the trail in the order of its moments` was seen
  failing three times, once for each of the changes the plan names, and `opens the work board by the key of the
  board.json beside its page, the state board by its file` twice. `orders the notes by their names, and draws a text,
  a list and moments`: the reader orders the notes, so the data's order was planted in `pairsOf` of `reading.js`, and
  the cases of the other blocks whose names are free text fail with it. `keeps each key its own where the data's names
  are words of the keys` three times, once for each key the plan names; the class's identity was planted without its
  last segment where that segment is empty. `says what holds a unit back and what is read of it, whatever its run`: a
  word of it. `makes a valid document of the smallest board`: the Context last in the footer.
- **What the gating cases were seen failing for.** On Legends: the Legend of the marks taken out of the Context, for
  the Tag of the unit up next; the Legend of the states taken out, for a Pill; and an entry added, every system's
  whether its name is drawn or not. On the inspector: a line of the Context choosing a unit that no entry holds.
- **`D`**: the numbers the plan names stand once the fixture boards are filled.

**`component/boards/plan-board/context.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| puts the trail in the order of its moments | `plan-board/context.js` | `.toSorted((first, second) => byMoment(first.event, second.event) \|\| first.index - second.index)` | `.toSorted((first, second) => byMoment(first.event, second.event) \|\| first.event.at.localeCompare(second.event.` … (the trail before the milestones) | D |
| puts the trail in the order of its moments | `plan-board/context.js` | `return one.seconds - other.seconds;` | `return one.written < other.written ? -1 : Number(one.written > other.written);` (the written dates compared) | — |
| puts the trail in the order of its moments | `plan-board/context.js` | `return Number(one.seconds !== undefined) - Number(other.seconds !== undefined);` | `return Number(other.seconds !== undefined) - Number(one.seconds !== undefined);` (the day alone after the instant) | — |
| puts the trail in the order of its moments | `plan-board/context.js` | `const name = known(PHASES, phase);` | `return /** @type {any} */ (PHASES)[phase] ?? phase;` (the phase read from the table as it is written) | — |
| leaves out a line that says a run did not run, and does not count it | `plan-board/context.js` | `countLine(key, counted(events.length, "event")),` | `countLine(key, counted(model.milestones.length + model.trail.length, "event")),` (counted) | — |
| tells this board's item by its number and no other repository | `plan-board/context.js` | `return issue === model.issue && repo === undefined;` | `return issue === model.issue && (repo === undefined \|\| repo !== undefined);` (by its number) | — |
| tells this board's item by its number and no other repository | `plan-board/context.js` | `const items = tracking && roadmap !== undefined ? itemsOf(roadmap, board) : [];` | `const items = tracking && roadmap !== undefined ? roadmap.items : [];` (the items as the data writes them, where the board's own is counted) | — |
| tells this board's item by its number and no other repository | `plan-board/context.js` | `...itemsOf(roadmap, board).map((item) =>` | `...roadmap.items.map((item) =>` (the items as the data writes them, on the roadmap's Card) | — |
| says what stands where there is no roadmap | `plan-board/context.js` | `if (parent !== undefined) {` | `if (parent !== undefined && tracking) {` (one sentence for both) | D |
| reads an item's state in either case of letters | `plan-board/context.js` | `const said = state.toUpperCase();` | `const said = state;` (capitals alone) | — |
| names a follow-up by its issue, else its name | `plan-board/context.js` | `if (issue !== undefined) {` | `if (issue !== undefined && name === undefined) {` (its name first) | — |
| opens the work board by the key of the board.json beside its page, the state board by its file | `plan-board/context.js` | `boardLink(repo, { path: workPath }, "board.json");` | `boardLink(repo, { path: workPath });` (the key of a plan.json) | D, `component/plan-board/context` |
| opens the work board by the key of the board.json beside its page, the state board by its file | `plan-board/context.js` | `if (links === undefined) {` | `if (links === undefined \|\| address === undefined) {` (the own places where links stands) | D |
| orders the notes by their names, and draws a text, a list and moments | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (the data's order) | D, `component/plan-board/classes`, `component/plan-board/footprint`, `component/plan-board/read-classes`, `component/plan-board/read-footprint`, `component/plan-board/read`, `component/plan-board/tests-tab`, `component/reading`, `deterministic/reading` |
| names a document with no path and one with no label | `plan-board/context.js` | `` ? [label === undefined ? undefined : Text({ key: `${at}/ref`, text: label })] `` | `? []` (the first left out) | — |
| names a document with no path and one with no label | `plan-board/context.js` | `text: system.name ?? system.slug` | `text: system.name ?? ""` (the slug of a system with no name left out) | — |

**`component/boards/plan-board/row-parts.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says what holds a unit back and what is read of it, whatever its run | `plan-board/row-parts.js` | `` Text({ key: `${last}/words`, text: "comes after" }), `` | `` Text({ key: `${last}/words`, text: "after" }), `` (a word of it) | D, `component/plan-board/context`, `component/plan-board/row-parts` |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| hands its displays what it derived once | `plan-board/impact.js` | `const { impact, rows } = model;` | `const { rows } = model;` (weighed made for a board with no consequences) | D, `component/plan-board/consequences`, `component/plan-board/dumps`, `component/plan-board/final-state`, `component/plan-board/impact`, `component/plan-board/row-entry`, `component/plan-board/who` |
| keeps each key its own where the data's names are words of the keys | `plan-board/final-state.js` | `` const at = `${key}/units/unit/${row.id}`; `` | `` const at = `${key}/units/${row.id}`; `` (a unit's Card at final/changes/units/<Row id>) | D, `component/plan-board/final-state` |
| keeps each key its own where the data's names are words of the keys | `plan-board/dumps.js` | `` const key = `${card}/seams/seam/${keyPart(seam.name)}`; `` | `` const key = `${card}/seams/${keyPart(seam.name)}`; `` (an interface's Row at <card>/seams/<name>) | D, `component/plan-board/dumps` |
| keeps each key its own where the data's names are words of the keys | `plan-board/classes.js` | `return [...(unit === undefined ? [] : [unit.id]), module, name, apart ?? ""].map(keyPart).join("/");` | `return [...(unit === undefined ? [] : [unit.id]), module, name, ...(apart === undefined ? [] : [apart])].map(k` … (a class's identity without its last segment) | D, `component/plan-board/classes`, `component/plan-board/inspector`, `component/plan-board/tests-tab` |
| makes a valid document of the smallest board | `plan-board/kind.js` | `contextPanel(board),` | `` ...footerLines(`${folder}/plan.json`), `` (the Context last) | D |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| explains in a Legend each look a display draws, and no other | `plan-board/context.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "states", "runs"]);` (a Tag: the Legend of the marks taken out of the Context) | `component/plan-board/context` |
| explains in a Legend each look a display draws, and no other | `plan-board/context.js` | `systems: model.systems.filter((system) => systemAction(system, model) !== undefined).map(({ slug }) => slug),` | `systems: model.systems.map(({ slug }) => slug),` (an entry added: every system's, drawn or not) | `component/plan-board/context` |
| explains in a Legend each look a display draws, and no other | `plan-board/context.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "runs", "marks"]);` (a Pill: the Legend of the states taken out of the Context) | `component/plan-board/context` |
| has an entry of the inspector for each key it chooses, and chooses each entry | `plan-board/context.js` | `` standing.next === row ? Tag({ key: `${line}/next`, text: "UP NEXT" }) : undefined, `` | `` standing.next === row ? Tag({ key: `${line}/next`, action: { kind: "select", keys: ["row:none-such"] }, text:  `` … (the Context choosing a unit no entry holds) | `component/plan-board/context` |

### The cases of S10

Each of the three new cases of the gating and deterministic sets, the three new cases of the nonfunctional set and the
cases that changed, with one change planted at a time in a scratch copy of the working tree: 19 changes of the code, of
the index or of a limit, one of the data the case on damaged data writes for itself, and 18 of a value of the data. With
a change of the code the gating case on the folders and the gating, component and deterministic cases below
`test/*/boards/` were run, 898 cases; with one of the nonfunctional set, that set's file of the kind; with the
end-to-end case, its file; with a value of the data, the kind's gating and deterministic files.

- **The gating case on Legends** reads the expected documents, so they were written anew in the scratch copy before
  the cases ran, and put back after. The two new gating cases make each board from its data and needed none.
- **`shows each case that real boards brought`** was seen failing once for each of the seventeen cases, twice for
  the fix with no stage or route, with the one value that brings the case put right in the data of its board. With
  each, the gating case on the expected documents and the two deterministic cases of that board fail too, since the
  document is no longer the expected one: `D` with the board's number.
- **`has the Tabs of each board, …`** four times, once for each change the plan names; Run record was put on board
  13 by letting the Tab stand where nothing of its three parts does.
- **`keeps every key of the other Tabs when …`** three times, for a class, an entry of the trail and a file each
  keyed by its position. Each fails on what stays: the class `AlikeTest` of board 15, the line `Filed late: the
  letters' page, which no unit reads` of board 17 and the file `vault/src/test/record/FormTest.txt` of board 5 no
  longer stand at their keys.
- **The three cases with a stated time** fail with the limit set to 0, and the four that stood fail with them. Two
  of the three fail by their time with a slower reading too. `draws the lines of 5,000 folders …`, with the Rows
  that reach each folder and each file worked out anew each time `rowsAt` asks: 104 s. `makes a tracking board of 100
  units …`, with the walk of the columns keeping no memory of what it has walked: 127 s; and with `reach` keeping
  none: 382 s. `makes an issue's board of 1,000 test classes …` fails by its limit alone: no slower reading that
  gives the same document takes it past 30,000 ms
  ([What the checks of S12 filled](#what-the-checks-of-s12-filled)).
- **`gives the expected document of … from frozen data, and from data with its fields reversed`** fails for boards
  1 to 5 and 15 with an object's own order kept in `pairsOf`, as does the case beside it on the document made twice,
  since those boards' data holds names out of their order; the component cases of every block whose names are free
  text fail with it.

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | `plan-board/kind.js` | `column 4 records every difference.` | `column 4 holds every difference.` (a word of the code) | D, `component/plan-board/kind` |
| is found by the registry for each board's data, and makes its expected document of it | `contract/fixtures/boards/index.json` | the repository `other-owner/example-parts` with its board | left out (a board taken out of the index) | D |
| shows every state its tables hold in one expected document or another | `plan-board/states.js` | nothing after `export const TEST_RESULTS = table({` | `flaky: { glyph: "≈", word: "flaky", tone: "warning", meaning: "its latest runs differ" },` (a state added to a table) | `component/plan-board/states` |
| explains in a Legend each look a display draws, and no other | `plan-board/tests-tab.js` | `legendsIn(key, drawn, ["systems", "sets", "results", "linked"], board, systems)` | `legendsIn(key, drawn, ["sets", "results", "linked"], board, systems)` (`systems` left out of By Row) | `component/plan-board/tests-tab` |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order | `plan-board/kind.js` | `asBuiltTab(board),` | `testsTab(board),` (Tests before As built) | D, `component/plan-board/kind` |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order | `plan-board/as-built-tab.js` | `...(board.model.tracking ? [] : [howItWasBuilt(board)]),` | `howItWasBuilt(board),` (How it was built on a tracking board) | D, `component/plan-board/as-built-tab`, `component/plan-board/kind` |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order | `plan-board/record-tab.js` | `return landed.groups.length > 0 \|\| isTimed \|\| flow.days.length > 0` | `return landed.groups.length >= 0 \|\| isTimed \|\| flow.days.length > 0` (Run record on a board with no unit) | D, `component/plan-board/kind`, `component/plan-board/record-tab` |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order | `plan-board/kind.js` | `contextPanel(board),` | `` ...footerLines(`${folder}/plan.json`), `` (the Context last) | D, `component/plan-board/kind` |

**`deterministic/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the expected document of … from frozen data, and from data with its fields reversed | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (an object's own order kept in `pairsOf`) | D, `component/plan-board/classes`, `component/plan-board/context`, `component/plan-board/footprint`, `component/plan-board/read-classes`, `component/plan-board/read-footprint`, `component/plan-board/read`, `component/plan-board/tests-tab`, `component/reading`, `deterministic/reading` |
| keeps every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit lands | `plan-board/tests-tab.js` | `` const key = `tests/${list}/class/${identity}`; `` | `` const key = `tests/${list}/class/${board.classes[list].indexOf(classed) + 1}`; `` (a class keyed by its position in its list) | D, `component/plan-board/tests-tab` |
| keeps every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit lands | `plan-board/context.js` | `.map(({ event }) => event);` | `` .map(({ event }, place) => ({ ...event, at: `${event.at.split("/")[0]}/${place + 1}` })); `` (an entry of the trail keyed by its position in what is drawn) | D, `component/plan-board/context` |
| keeps every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit lands | `plan-board/folders.js` | `...listed.map((file) => {` | `...listed.map((file, place) => {` (a file keyed by its position among the largest) | D, `component/plan-board/folders` |

**`nonfunctional/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a valid document or problems for data damaged at any place | `plan-board/read-classes.js` | `return isObject(value) ? readCounts(value, path, found) : readClassCount(value, path, found);` | `return value.classes.length > 0 \|\| isObject(value) ? readCounts(value, path, found) : readClassCount(value, path, found);` (`.length` read off a field that is not checked) | — |
| gives a valid document or problems for data damaged at any place | `plan-board/context.js` | `const name = known(PHASES, phase);` | `return /** @type {any} */ (PHASES)[phase] ?? phase;` (a phase read from its table as it is written) | `component/plan-board/context` |
| gives a valid document or problems for data damaged at any place | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...classes.added].filter((name) => !name.includes("$"));` (a new type drawn as often as it is named) | `component/plan-board/dumps` |
| gives a valid document or problems for data damaged at any place | the case's own data, the small tracking board | `inPlace: "fixed",` | left out (a field of the small documents taken out) | — |
| makes an issue's board of 1,000 test classes and 40 stages by 200 Rows in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | the four cases with a stated time that stood |
| draws the lines of 5,000 folders in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | the four cases with a stated time that stood |
| draws the lines of 5,000 folders in a stated time | `plan-board/footprint.js` | `return (isFolder ? lines.byFolder.get(path) : lines.byFile.get(path)) ?? [];` | `const { byFolder, byFile } = rowsReaching(lines.reach, lines.folders);` before it, and the `return` from those two (the Rows worked out anew each time `rowsAt` asks) | — |
| makes a tracking board of 100 units with a run, tests and a dump each in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | the four cases with a stated time that stood |
| makes a tracking board of 100 units with a run, tests and a dump each in a stated time | `plan-board/landing-order.js` | in `columnOf`, the look into `found`, and `found.set(row.id, column);` | the look taken out, and `open.delete(row.id);` in place of the second (the walk of the columns with no memory) | — |
| makes a tracking board of 100 units with a run, tests and a dump each in a stated time | `waits.js` | in `reach`, the walk over the Set `seen` | a walk that calls itself for each unit that waits, with the way it came by and no memory of what others walked | — |

**`e2e/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a fixture board's document through the package's name, and the command draws it | `plan-board/landing-order.js` | `text: "Landing Order", children` | `text: "Landing order", children` (the words `Landing Order` changed in the kind) | — |

**The values of the data put right**, for `shows each case that real boards brought`
(`gating/boards/plan-board/kind.test.js`); the board's data file is changed and nothing else:

| The case of real data | Board | The value put right | Also |
|---|---|---|---|
| the step `document` while a board's own run is at it | 17 | `wip.step` is `landing` | D 17 |
| the unit up next where nothing holds it up | 17 | unit 4 has not landed, and unit 5 comes after it | D 17, and the deterministic case on the other Tabs' keys |
| a visit whose start is taken from the end of the one before it | 18 | a `since` given to the branch's visit | D 18 |
| a step's first commit beside a start the board knows already | 18 | the research visit's `since` left out | D 18 |
| the route of a review that the run's fix does not answer | 18 | the fix answers Quality Review 1: `wip.remediation.pass` is 1 | D 18 |
| an interview that recorded no question | 18 | a question to the interview | D 18 |
| a fix with no stage, or no route, recorded | 18 | a stage to the fix | D 18 |
| a fix with no stage, or no route, recorded | 18 | a route to the fix | D 18 |
| a stage that was not done | 18 | the stage S3 done | D 18 |
| a merge that names no pull request | 18 | the merge's note names `PR #4` | D 18 |
| the units filed, told from the board where no visit records that step | 17 | a visit of the step `sub-issues` | D 17 |
| a point raised at a step or by an event | 18 | the first point's `raised` left out | D 18 |
| a question answered with no words of the answer | 18 | an `answer` to the question | D 18 |
| a line that says where a run stopped | 18 | the line's label names the step alone | D 18 |
| a commit with no branch or tag named | 18 | a `ref` to the landing | D 18 |
| a unit whose repository holds no ABI dump | 17 | unit 1's `dump.dumps` is 1 | D 17 |
| a system that names no top system | 18 | a `top` to the system | D 18 |
| a `#` in prose that begins no reference | 18 | the `#` of the function's sentence written `#2` | D 18 |

### What the checks of S12 filled

The tables above were written as each stage stood. With the whole build standing, the changes that could not be
planted as the plan words them then, and the looks that no fixture board showed then, were planted in a scratch copy of
the working tree, one at a time, with the gating case on the folders and the gating, component and deterministic cases
below `test/*/boards/` run for each, 892 cases.

**A kind's module that imports from what the runs share**, the plan's change for `lets a kind import from its own
folder, from what any board uses and, a work board alone, from what the runs share`, now that the kind's module stands:

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| lets a kind import from its own folder, from what any board uses and, a work board alone, from what the runs share | `plan-board/record-tab.js` | nothing after `import { clockOf } from "../clock.js";` | `import { clockItems } from "../runs/clock.js";` | — |

**A list of the argument sorted in place**, the plan's change for each module's case `gives the same result for the
same arguments, with other calls between, and leaves them as they were`. The arguments of these cases are frozen, so
a list sorted in place is a write the engine refuses, and the case fails on the `TypeError`:

| In | As it is | As planted | Also |
|---|---|---|---|
| `run-record.js` | `export const readReviews = onceBy(…);` | the reader handed `value.sort()` where the value is a list | seven cases that make a board's document from frozen data, of the work boards and of this kind |
| `run.js` | `return (run?.visits ?? []).toSorted(` | `return (run?.visits ?? []).sort(` | W 1 to 5; D 1, 12, 16, 17; the component cases of `clock`, `landed-runs`, `run-entries`, `run`, `runs/inspector` and `work-board/record` |
| `landed-runs.js` | nothing after `const entries = groups.flatMap((group) => group.entries);` | `missing.sort();` | — |
| `clock.js` | `const clock = clockRuns(groups);` | `const clock = clockRuns(groups.sort());` | — |
| `flow.js` | nothing after `export function flowModel(items, boardDay) {` | `items.sort();` | — |
| `waits.js` | nothing after `const byKey = new Map();` | `nodes.sort();` | — |
| `run-entries.js` | nothing after ``const key = `${setting.about}/${formatDay(day)}`;`` | `filed.sort();` | — |

- **Four of the seven cases could not fail with it as they stood**, those of `landed-runs.js`, `clock.js`, `flow.js`
  and `run-entries.js`: each handed in frozen lists of one entry or none, and a list of one entry is sorted with no
  write. Their data now holds a list of two ([D9](#d9-four-cases-on-steadiness-hand-in-lists-of-two)), and each was
  seen failing with the change of the table, alone.
- `reading.js` stays as recorded with S2: `pairsOf` takes no list.

**The looks of the Legends that no expected document held with S5**, for the gating case `explains in a Legend each
look a display draws, and no other`, the expected documents written anew in the scratch copy before the cases ran and
put back after. Each of the six fails the gating case now, and the component case `writes each new Legend of what was
drawn` with it:

| In | As it is | As planted |
|---|---|---|
| `plan-board/legends.js` | `["scale", tones.size > 0,` | `["scale", false,` (the classes after each merge: the entry of their scale taken out) |
| `plan-board/legends.js` | `const added = has(SEAM_NEW) ? "; new: the change added it" : "";` | `const added = "";` (a new implementation's Tag: its words taken out) |
| `plan-board/legends.js` | `["gate", has(SEAM_GATE),` | `["gate", false,` (the gate: its entry taken out) |
| `plan-board/legends.js` | `["gap", has(SEAM_GAP),` | `["gap", false,` (the gap: its entry taken out) |
| `plan-board/legends.js` | `["returned", isReturned,` | `["returned", false,` (a member that returns an interface: its entry taken out) |
| `plan-board/legends.js` | `toneOf(element) === "neutral")`, of a new interface's Row | `toneOf(element) === "none-such")` (a new interface that no API entry names: its entry taken out) |

**What the stated time of the three large boards holds, and what it does not.** Each of the three cases fails with
its limit set to 0. What a slower reading that gives the same document costs, each board made and validated, on the
machine of the build:

| The reading | 1,000 classes, 40 stages by 200 Rows | 5,000 folders | 100 units |
|---|---|---|---|
| as it is | 3.1 to 3.2 s | 3.1 s | 1.8 to 2.1 s |
| the Rows that reach each folder and each file worked out anew each time `rowsAt` asks | | 104 s: the case fails | |
| the walk of the columns with no memory of what it has walked | | | 127 s: the case fails |
| `reach` with no memory of what it has walked | | | 382 s: the case fails |
| `linkedTo` searching every class for each Row | 3.2 to 3.4 s | | |
| the classes worked out anew at each reading | 6.2 to 6.3 s | | |
| `rowsAt` walking every folder for each folder | | 8.0 to 8.1 s | |
| the lines by folder worked out anew at each reading | | 3.1 to 3.2 s | |

- **The stated time holds three readings**: that the Rows of the folders are worked out once, and that the walk of
  the columns and `reach` each remember what they have walked. Each takes its board three times past the limit or
  more, so the case fails on a machine twice as fast too.
- **What is slower by less is not seen**, the four last readings of the table: each adds between nothing that two
  runs can tell apart and 5 s, and the case passes with it. The board of 1,000 test classes fails by its limit alone.

**The cases that hold what only real boards run.** Each change was planted alone, with the gating case on the
folders and the gating, component and deterministic cases below `test/*/boards/` run for each, 893 cases; the case
named fails and no other, so no case on an expected document does:

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `FIRST_NAME.exec(code)?.[1] ?? []` | `FIRST_NAME.exec(code)?.[1] ?? code` (the span itself taken for the name) | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `const FIRST_NAME = /^([A-Z][A-Za-z0-9_]*)/u;` | `const FIRST_NAME = /([A-Z][A-Za-z0-9_]*)/u;` (a type further on in the span taken for the name) | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `kinds.length === 0 ? undefined : Text(` | `kinds.length < 0 ? undefined : Text(` (the line on kinds with none) | — |
| names the units not drawn by their reason, and none that will never land | `plan-board/dumps.js` | `(row.unit === undefined ? [] : [{ row, unit: row.unit }])` | `[{ row, unit: row.unit ?? { blockedBy: [], named: {} } }]` (a Row that is no unit counted) | — |
| says in which repository a unit is read to be under way, where no run of its own is embedded | `plan-board/landing-order.js` | `` `in ${repo ?? place.repo}: ${readingWords(unit.reading)}` `` | `` `${repo === undefined ? "" : `in ${repo}: `}${readingWords(unit.reading)}` `` (the board's own repository left unnamed) | — |
| says in which repository a unit is read to be under way, where no run of its own is embedded | `plan-board/landing-order.js` | `scope === undefined && unit.reading !== undefined && isReadGoing(row)` | `unit.reading !== undefined && isReadGoing(row)` (the caption beside the run) | — |
| tells none linked from no tests recorded | `plan-board/tests-tab.js` | `return held.length === 0 ? [] : [/** @type {const} */ ([name, held])];` | `return held.length < 0 ? [] : [/** @type {const} */ ([name, held])];` (the heading of a group that holds no unit) | — |
| finds a Row's files by the first rule that holds | `plan-board/footprint.js` | `candidate.includes("/") ? deepest(candidate) : undefined` | `deepest(candidate)` (a bare name looked for in the folders as it is written) | — |
| finds a Row's files by the first rule that holds | `plan-board/footprint.js` | `candidate.includes("/") ? deepest(candidate) : undefined` | `reference.includes("/") ? deepest(candidate) : undefined` (a bare name in no folder at all) | — |
| requires repo, issue and each thing's name | `plan-board/read.js` | `slug === undefined ? undefined : [slug, "slug"]` | `[slug ?? "", "slug"]` (two with none taken for one) | — |
| reads back each step from what the board holds | `plan-board/history.js` | `return branch === undefined ? {} : { branch };` | `return { branch: branch ?? "none" };` (a word in its place) | — |
| draws each form of reference | `plan-board/references.js` | `label ?? (words === "" ? address : words)` | `label ?? words` (the words left without its beginning) | — |
| holds an approximate bound between the times of its own stretch alone | `plan-board/timeline.js` | `before.findLast((other) => other?.how === "exact")` | `before.findLast((other) => other !== undefined)` (held by the bound before it, exact or not) | — |
| holds an approximate bound between the times of its own stretch alone | `plan-board/timeline.js` | `after.find((other) => other?.how === "exact")` | `after.find((other) => other !== undefined)` (held by the bound after it, exact or not) | — |

- With the first three, `consequences/other` holds `fun of(text): Reader`, or `Reader`, or a line on kinds stands
  with no new class. With the fourth, the Row `k` stands among the units not recorded and the sentence counts `3
  units still to land`. With the two of the reading, `in progress` stands for `in o/r: in progress`, or a caption
  stands beside the run of unit `c`. With the group's, the heading `tests/by-row/group/Notes` stands. With the two
  of the bare name, `bare.md` is found in the folder `bare`, or in none. With the system's, `entry-once at
  '/systems/1/slug'` is told too; with the branch's, `none`; with the address's, a reference with no words; with
  the two of the bounds, `11:00 exact clamped` for `10:30 approx`, or `10:30 exact clamped` for `11:00 approx`.

**Three cases for which the plan names two changes and one was planted.** The six, each with the boards the plan
expects for it:

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `` compat === "compatible" \|\| section === "conversion" ? undefined : systemTag(`${key}/system`, system), `` | `` systemTag(`${key}/system`, system), `` (on every Card) | D 1 to 3, 5 to 7, 12, 15 to 18, the plan's; two more cases of its file |
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `` compat === "compatible" ? undefined : systemTag(`${at}/line/system`, system), `` | `` compat === "compatible" \|\| system === undefined ? undefined : systemTag(`${at}/line/system`, system), `` (a unit's left out where it has none) | — |
| draws a dump new at the merge, its figures from 0, and one with no path by its place | `plan-board/dumps.js` | `` text: `${before.lines} → ${after.lines} lines` `` | `` text: `${before.lines \|\| ""} → ${after.lines} lines` `` (a 0 left out) | D 5 |
| draws a dump new at the merge, its figures from 0, and one with no path by its place | `plan-board/dumps.js` | `` name: dump.path ?? `Dump ${index + 1}`, `` | the number counted among the dumps that changed | — |
| says once what moved between dumps that did not change, and which did not change | `plan-board/dumps.js` | the moves of `dump.moved.in` alone | those of `dump.moved.out` said too (said from both dumps) | D 5 |
| says once what moved between dumps that did not change, and which did not change | `plan-board/dumps.js` | `` const others = `${counted(same.length, "other dump")} did not change`; `` | `` const others = `${same.length} other dump did not change`; `` (`dump` for two) | — |

**A word of the setting a work board hands on**, the plan's three changes for the five documents of the work boards,
whose boards are numbered here as the index holds them, 1 to 3 the repository work boards and 4 and 5 the org work
boards. With each, the gating case `is found by the registry for each board's data, and makes its expected document of
it` of `gating/boards/work-board/kind.test.js` fails, and the two deterministic cases of each board named:

| Handed to | In | As it is | As planted | The work boards whose documents fail |
|---|---|---|---|---|
| `landed-runs.js` | `work-board/record.js` | `unrecorded: "with no run record in this board's data",` | `unrecorded: "with no record of a run in this board's data",` | 3 |
| `clock.js` | `work-board/record.js` | `"Every run on one clock, a bar each, …` | `"Each run on one clock, a bar each, …` | 1, 2, 3 |
| `flow.js` | `work-board/runs.js` | `kicker: "issues on this board · one day",` | `kicker: "issues of this board · one day",` | 1, 3 |

**The planted changes of S1 to S9, once more in the tree as it stands.** The tables above hold 397 changes for the cases
of S1 to S9. Each was applied to a scratch copy of the whole build, one at a time, with the gating case on the folders
and the gating, component and deterministic cases below `test/*/boards/` run for each, 893 cases.

- **390 apply, and with each of the 390 its case fails.** Seven no longer apply, since a later stage rewrote the line
  they change: the file made for the folders' case where `plan-board/record-tab.js` did not stand; the sub-Tab given
  twice, and Consequences before Who feels it, in `as-built-tab.js`; the link of a change's entry left out, in
  `final-state.js`; and three orders of a Row's further parts and of the inspector's entries as they stood between
  stages. The changes that took their place are in the tables of the later stages and in this section.
- **The boards whose expected documents fail**, which the stages before the fixture boards were filled could not see: of
  the plan's 114 rows that name boards by number, 113 have a change planted in the tables above, and for 86 of them the
  boards found, over the changes of the case, are the plan's exactly, for two of them with the changes of this section.
  Twenty-seven show others, in 18 of them the plan's boards and more: the change planted for the case is not always the
  one of the plan's trial, and a change of several lines reaches further than a word. They are:

| Case | The plan's boards | The boards found, one entry for each planted change |
|---|---|---|
| reads an object's entries as pairs in the order of their names, and refuses no name | 5 | 5; 1 to 5, 15; none |
| says what a run has no record of | 1, 12, 16, 17 | 12; 1, 17; none; none; 12 |
| draws what waits round the centre on tracks, each under the one it waits through, with an Arrow from it, and as a list | 1, 17 | none; 1, 14, 17 |
| says how long a run took, by kind of work and visit by visit | 1, 12, 16, 17 | 1, 17 |
| says what was built and what each review found, in the look it is handed | 17 | 1, 12, 16, 17 |
| says what was filed and landed on a day, one list or both | 14 | 1, 14, 16, 17; 14 |
| reads each field of the consequences absent, empty, of another type, of another form or unknown | 1 to 3, 5 to 7, 9, 12, 15 to 18 | 1 to 3, 5 to 7, 12, 15 to 18; 1 to 3, 5, 6, 12, 15 to 18 |
| reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | 1, 3 | 1, 3, 5, 6, 15 to 17; 1, 3, 5, 6, 15 to 17 |
| reads each of the small fields absent, empty, of another type, of another form or unknown | 1 to 5 | 1 to 5; 3, 5, 15, 16; none; none |
| says that no version moves only where nobody would see a difference | 7, 9 | 7 |
| tells a class apart by its module, its name and what else it needs | 5 | 1, 3, 5, 6, 15 to 17 |
| leaves the generated boards out of every sum | 2, 3, 5 | 2, 3 |
| writes each new Legend of what was drawn | 2, 3, 5 | 1 to 11, 13 to 16, 18; 3, 5, 17; 2, 6, 15; 9, 10, 18; 2, 3, 5; none; none; none; 1 to 18; 3, 5, 6, 15, 16; none; 1, 3, 5, 6, 15 to 17; none; 12, 17; none |
| adds a Row's six further parts in their order, each only where it applies | 3, 5, 6, 15 | 3, 5, 6, 15; 1, 12, 16, 17; none |
| orders the entries | 17 | 2, 3, 5, 15, 18; 3, 5; 9, 10, 15, 18; 3, 5; 1, 3, 5, 6, 17; 17 |
| has one entry for each subject | 5 | 2, 3, 5; none |
| says how far the consequences are reconciled | 1, 16, 17 | 6 |
| holds three tracks on every board, an empty one an empty Group | 1 to 3, 6, 7, 12, 15 to 18 | 1 to 3, 5 to 7, 12, 15 to 18 |
| says each section's count, and None recorded where it is empty | 6, 7, 9, 12, 16 to 18 | 1 to 3, 5 to 7, 9, 12, 15 to 18; 6, 7, 9, 12, 16 to 18 |
| gives the box of words in its four cases | 7 | none; 4, 10, 11, 13, 14 |
| gives an entry of the inspector with the changes that name it | 5 | 1, 3, 5, 6, 17 |
| gives a unit's entry its own consequences | 1, 12, 16, 17 | none; 1, 16, 17 |
| names the new types an entry names, and those none names | 5 | 3, 5; none; 3, 5 |
| says of a stage that it was not finished when the run ended | 10, 18 | 10, 15, 18 |
| says in a Row's entry how each of its files was found | 2, 3, 5 | 3, 5 |
| opens the work board by the key of the `board.json` beside its page, the state board by its file | 2, 5 to 7, 15 | 1, 3 to 5, 8 to 14, 16 to 18; 2, 6, 7, 15 |
| orders the notes by their names, and draws a text, a list and moments | 5 | 1 to 5, 15 |

- **The work boards' documents** fail with 49 of the 390, and each of the plan's fourteen rows that name `W` shows it.
- The plan's row `shows each case that real boards brought` is planted in the data and recorded with S10, with its
  boards.

## Deviations

Each states the plan section the build departs from, what was built and why.

### D1. The landing's line of an issue under way

- **Plan:** [Test plan](plan.md#test-plan), the case `runs/inspector.test.js` gains: `says nothing of a landing for an
  issue under way, though its Row holds a day of one`.
- **Built:** the case holds that the entry of such an issue has no element `about/<identity>/no-times`, the sentence `No
  step times recorded on its board; it landed <day>.`, which is what `overAt` decides. The line `landed <day>` above it,
  which the entry draws from the Row's own day whatever its status, stands as it did.
- **Why:** [What moves up](plan.md#what-moves-up) gives `runItem(row)` the Row's landing date as its `landed`, as the
  inspector read it before, and lets nothing change in a moved module beside what it names; the line is drawn so at the
  baseline.

### D2. A verdict of the Legend that has no meaning

- **Plan:** [What moves up](plan.md#what-moves-up), `landedRunsOf`: the Legend explains the slots by `verdicts`, "each
  entry's `meaning` after its word".
- **Built:** an entry of the table that has no `meaning` is explained by its glyph and its word alone, with no colon
  after them. The case `explains the verdicts of the table it is handed` of
  `test/component/boards/landed-runs.test.js` holds it.
- **Why:** a look's `meaning` is optional (`Look`, `src/boards/looks.js`), and the plan does not say what stands for one
  that is missing; the words `undefined` would stand otherwise. Every entry of the work boards' table has a meaning, so
  nothing they draw changes.

### D3. The reader of a count or a list is exported

- **Plan:** [`src/boards/plan-board/`: the readers](plan.md#srcboardsplan-board-the-readers): `read-impact.js` exports
  `readImpact`, the readers of its parts being internal.
- **Built:** `read-impact.js` also exports `readCountOrList`, and the case `counts a number and a list alike, and keeps
  a 0` of `read-impact.test.js` calls it.
- **Why:** every count the model holds is 0 where its field is left out, so no model tells a 0 that was read from one
  that was not, and the case could not fail with the change the plan names for it, `count || undefined`. No module of
  `src/` imports the reader from there.

### D4. A second line in the case on a trail line's place

- **Plan:** [Test plan](plan.md#component-the-kinds-readers-and-what-is-derived), `history.test.js`, `places a line of
  the trail by its label alone, whatever its phase`: it gives `Research started: …` with the phase `verdict`, and
  expects it at Research.
- **Built:** the case hands in that line, a line `Nothing of a step` and a line `Plan accepted`, each with a phase, and
  a milestone of the same label and column as the second. It holds the first at Research, the third at the plan, the
  second at no step, and the milestone at the plan.
- **Why:** a line whose label names a step is placed by it before any column is looked at (`stepOfTrail`), so the line
  the plan gives stays at Research when the phase is handed on as a column, the change planted for the case. The line
  that names no step is the one that moves.

### D5. The Legends' module does not change with the Context

- **Plan:** [S9: The Context](plan.md#s9-the-context), the step `roadmap`, lists `legends.js` among its files.
- **Built:** `legends.js` stands as S8 left it. The Context asks `legendsOf` for `systems`, `states`, `runs` and
  `marks` by their names, and hands its own name as `display`.
- **Why:** the four Legends read what the Context draws as they stand: a system's colour from the slugs handed, a
  state and a unit's run from their Pills, and the unit up next from its Tag, which `marks` already reads wherever
  the Tag stands. The cases `says what stands where there is no roadmap` and `names a document with no path and one
  with no label` hold the four on the Context, and the gating case on Legends holds them on all sixteen boards.

### D6. The case on the other Tabs' keys holds a fourth board, and what stays

- **Plan:** [Test plan](plan.md#deterministic), `deterministic/boards/plan-board/kind.test.js`, the new case: boards
  15, 16 and 17 each changed, and for each the keys that go, written out by hand, and no other; planted, "a class, an
  entry of the trail and a file each keyed by its position in what is drawn".
- **Built:** the case holds the three boards with the changes and the keys of the plan's table, and beside them:
  for each board one element that stays, by its key and its text, before the change and after it; the line more of
  board 17's trail last in the data and, by its moment, before the two lines that stand last; and a fourth board,
  5, with one more file in its record of the lines by folder, the largest of all, of which no key goes. The case
  reads the Tabs after `tab/timeline`, every entry of the inspector and the Context.
- **Why:** an element keyed by its position keeps every key when its list grows, since the positions that stood
  stand, so the keys that go are the same with the planted change as without it, and the case as the plan words it
  passes. What stays at its key tells the two apart. None of boards 15, 16 and 17 records the lines by folder, so a
  file's key is held on the one made-up board that does.

### D7. The README's comment stands on two lines

- **Plan:** [The documents](plan.md#the-documents), `README.md`: in the example the comment becomes `// [ 'Design',
  'Timeline', 'Decisions', 'As built', 'Tests', 'Landing Order', 'Run record' ]`.
- **Built:** the comment holds those words on two lines, the second a comment of its own that begins `// 'Tests'`.
- **Why:** on one line with its statement it is 151 characters, past the 120 that `.editorconfig` gives every file.

### D8. The kind's opening comment is written with the documents

- **Plan:** [S11: The documents](plan.md#s11-the-documents) lists five kinds of file for its steps, and `kind.js` is
  not among them; [The documents](plan.md#the-documents), **Comments**, has the opening comment of `kind.js` say which
  Tabs the kind draws and that the Tab Source is not among them.
- **Built:** the comment says so, written with the documents. Nothing but the comment changes in the file, and no
  expected document changes with it.
- **Why:** the comment did not say it when the Tabs and the Context stood, and no stage's list of files names the
  comment by itself.

### D9. Four cases on steadiness hand in lists of two

- **Plan:** [Test plan](plan.md#deterministic), the new files of the shared modules: for each exported function
  `gives the same result for the same arguments, with other calls between, and leaves them as they were`, by
  `assertSteady`; planted, one for each module, a list of the argument sorted in place.
- **Built:** in `test/deterministic/boards/landed-runs.test.js`, `clock.test.js`, `flow.test.js` and
  `run-entries.test.js` a list that the case hands in holds two entries where it held one: two landed runs with no
  record, a second group with no item, two issues with no filing date, and two issues filed on the day. What the
  cases expect is written out by hand for the two, and no case is added.
- **Why:** the arguments are frozen, and a frozen list of one entry is sorted in place with no write, so the four
  cases passed with the change the plan names for them. With a list of two each fails with it, and with nothing
  else; the cases of `run-record.js`, `run.js` and `waits.js` handed in lists of two already.

### D10. The gating case on the Legends does not go over the Tab Timeline

- **Plan:** [The Legends, as a whole](plan.md#the-legends-as-a-whole), **Held by tests**: the gating case "goes over
  every Tab but Run record, every sub-Tab and the Context"; and [Test plan](plan.md#test-plan), the row of `explains in
  a Legend each look a display draws, and no other`: "over the WIP Panel, every Tab but Run record, …".
- **Built:** the case goes over the WIP Panel, the Tabs Design and Decisions, the four sub-Tabs of As built with the
  lines by folder, the five Tabs of Tests, Landing Order and the Context: every Tab but Timeline and Run record. The
  Legends of the Tab Timeline, those of its Tiles and of the timeline itself, are held by the component cases of
  `tiles.test.js`, `timeline-tab.test.js` and `legends.test.js`, as they were before this change.
- **Why:** `looksOf` and `explainedBy` do not know the looks of the Tiles, the parts of their bars and their slots, so
  the case cannot walk that Tab as it stands, and teaching it those looks is work the plan does not hold. The plan's
  two sentences and the known gaps of `consequences.md`, which name Run record alone as left out, are to be brought
  to it: a look of the Tab Timeline with no entry in its Legend is seen by the component cases alone.
