# Implementation plan: the issue and tracking boards in JavaScript, the remaining Tabs

Covers: `SpartanLaboratories/.dashboards#11`, "The issue and tracking boards in JavaScript: the remaining Tabs", unit
`js-plan-board-tabs` of [`../architecture.md`](../architecture.md#11-decomposition), the eighth unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md#11-decomposition), unit `js-plan-board-tabs`; it is binding:
sections [1](../architecture.md#1-requirements), [3](../architecture.md#3-assumptions),
[4](../architecture.md#4-non-goals), [5](../architecture.md#5-the-repositorys-layout),
[6.1](../architecture.md#61-the-contract-contract), [6.2](../architecture.md#62-module-1-dashboards-js),
[7](../architecture.md#7-interactions), [8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards),
[9](../architecture.md#9-extension-and-stability), [11](../architecture.md#11-decomposition) (the rows of units 7 to 13
and 16 to 21, and the follow-up row F7) and [12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-11-js-plan-board-tabs`.

Research: none; the unit rests on the design, the contract, the package's code, the template the board is drawn by today
and the data files at hand.

This plans the rest of the issue board of `dashboards-js`: the Tabs Decisions, As built with its sub-Tabs, and Tests; a
tracking board's Landing Order and the Tab of its units' runs; the Context at every board's foot; the inspector's entries
and the Legends of each; the move of what a tracking board's runs draw alike with the work boards to the folder any board
uses; and the fixture boards that hold it all, two of them new.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

The skill's files are cited by their path below the dashboards skill, as `templates/work/dashboard.html:3549`; a line
number alone, as `:3549`, is of the file its sentence names, and in the design of a display of that template. The lines
are those of the skill's commit `a19ecab`, the last that changed the template. The plan of #10,
[`../10-js-plan-board-core/plan.md`](../10-js-plan-board-core/plan.md), describes the code this one builds on;
its [`final-implementation.md`](../10-js-plan-board-core/final-implementation.md) says where that code was built
otherwise.

## Requirements

The issue board of `dashboards-js` shows the rest of what the skill's HTML board shows of the same data. Beside Design and
Timeline, an issue's board has the Tabs **Decisions**, **As built** with its sub-Tabs **Final state**, **Who feels it**,
**Consequences** and **How it was built**, and **Tests**. A tracking issue's board has them without How it was built, and
also **Landing Order** and **Run record**, the Tab of its units' runs. Every board has its **Context** above the footer's
two parts, and the inspector has an entry for everything the new displays choose. The sixteen expected documents grow by
these, no key they hold changes, and two further fixture boards show the cases that real boards brought.

What is drawn is what the template draws of the same data, in the contract's elements: the same facts, the same words, the
same rules of what is counted, what is left out and what is said where nothing is recorded. The words that speak of a
gesture or of the HTML board itself are left out, as on the two Tabs that stand. The board's Source Tab stays with the HTML
board.

Three things hold of the displays that are made:

- **A choice among entries is a set of Tabs.** Where the template shows one of several selections of the same entries
  behind a row of Buttons with their counts, a Group holds one Tab per selection, each with its own entries, so that every
  selection stands in the document and a renderer needs no data to show one. The windows of the clock stand so already.
- **The lines a change touched, folder by folder, are ShareBars inside Disclosures**, one ShareBar for each level of
  folders. The contract holds no element for one bar of nested parts, and it does not change here.
- **What two kinds of board draw alike is drawn by the same code**, in the folder any board uses, and the work boards'
  documents keep every byte.

### Acceptance

1. An issue's board has the Tabs Design, Timeline, Decisions, As built and Tests, in this order. A tracking issue's board
   has Landing Order after them, and Run record last, where a unit's run or filing day is recorded. Under As built the
   sub-Tabs stand in the order given above, How it was built on an issue's board alone. The Context stands before the
   footer's two parts.
2. Each of the sixteen expected documents holds every key it held at the baseline, on an element of the same kind with the
   same words, tone and state.
3. Every entry of every table of states the change adds shows in one expected document or another, outside a Legend.
4. Each of the seventeen cases of real data that the record of #10 lists shows on one of the two further boards, at a
   named element with its words, and no block of the kind that landed is reached by the twelve files of real boards that
   record compares, this repository's eight and the skill's four, and not by the fixture boards.
5. No value of a data file makes the kind throw. A value it reads and cannot use is a rule problem at its place; `null`, an
   empty string and white space alone read as left out; a name no table knows is shown by its own word, or as [The data
   read](#the-data-read) says an unknown one reads.
6. The five expected documents of the work boards and the org work board keep every byte, and the contract's schemas,
   tokens and vocabulary do not change.
7. The kind makes a board of every `plan.json` at hand that it makes one of at the baseline: this repository's 8, the
   skill's 30 and 50 of 51 of other checkouts. The result is recorded with the build.
8. No module of the kind imports from `src/boards/runs/` or from another kind's folder, no module that stands directly in
   `src/boards/` imports from a folder below it, and no module there gives on what it imports: a gating case holds all
   three.
9. The keys a board chooses and the subjects of its inspector are the same set, over the header, the Tabs, the inspector
   and the footer.
10. `npm test` and `npm run typecheck` pass from a clean copy on Linux and on Windows; `README.md`, `CHANGELOG.md` and
    `contract/README.md` say what the change adds; the landed units' records that name this one carry their notes. No
    version moves, and nothing is published.

## Current state

Baseline: commit `2b0dec3` (`main`, after the issue board's core landed), from which the topic branch is cut; the branch
has since taken in `8e89d93` of `main`, a workflow file and one bullet of `CHANGELOG.md`, with nothing below
`dashboards-js/` or `contract/`. Paths below are under `dashboards-js/` unless they begin with `contract/`, `docs/`,
`templates/` or `plan/`, the last two being of the skill.

- **The kind as it stands.** `src/boards/plan-board/`, twenty-three modules, registered third in `src/kinds/shipped.js`.
  `kind.js` reads the first document, derives what several displays read once (`boardOf`) and draws the header with the WIP
  Panel, the Tabs `tab/design` and `tab/timeline`, the inspector, the systems' Legend and a footer of two parts.
- **What it reads past.** The fields the new displays need are read past and never a fault today, listed at the end of [The
  data read of #10](../10-js-plan-board-core/plan.md#the-data-read): `impact`, `tests`, `roadmap`, `followUps`, `notes`,
  `documents[].note`, `trail[].column`, `asBuilt.footprint`, `links.repoBoard`, `links.workBoard`, `links.repoPage`; of a
  unit `run`, `runs`, `tests`, `dates`, `entry`, `closedOutside`, and `created` and `landed` of its `reading`.
- **What the new displays call and do not write again.** Of the kind: `groupsOf`, `nameOfUnit`, `unitsNamed`,
  `isLandedState`, `openBlockers`, `rowState`, `isLeftForLater` (`standing.js`); `stateElement`, `stateMeaning`,
  `landingChips`, `builtWords`, `statementList`, `runLine`, `optionPill`, `systemLabel`, `unitLine`, `dumpWords`
  (`row-parts.js`); `workMarks`, `momentFact` (`run-parts.js`); `stageList` (`stages.js`); `referenceOf`, `systemAction`,
  `rowKey`, `optionKey`, `isCommit` (`references.js`); `legendsOf` (`legends.js`); the `UnitChain` of `chain.js`. Shared:
  `keyPart`, `issueChip`, `titleLine`, `proseGroup`, `captionOf`, `factGroup`, `headed`, `lineOf`, `cellOf`, `boxEntry`,
  `legendEntry` (`parts.js`); `table`, `known`, `pillOf`, `marksOf` (`looks.js`); `pathFrom`, `boardFrom`, `fileFrom`,
  `boardLink` (`links.js`); `counted`, `joined`, `percentOf`, `spanWords` (`words.js`).
- **What a tracking board's runs draw stands with the work boards.** The landed runs side by side are drawn in
  `src/boards/work-board/record.js:110-335`; the runs on one clock in `src/boards/runs/clock.js`; the figure of issues
  filed and landed in `src/boards/runs/flow.js`; what waits on what in `src/boards/runs/waits.js`; what a run's record says
  in `src/boards/runs/run.js`; the record is read in `src/boards/runs/read.js:46-119`; and the inspector's entries of a run
  and of a day are in `src/boards/runs/inspector.js:67-197` and `:366-399`. All of them take a work board's `Row` or its
  whole model, which this kind has none of.
- **Three rules no test holds.** `src/boards/plan-board/` imports nothing from `runs/`, and no module directly in
  `src/boards/` imports from a folder below it: true of the tree today, the types named in JSDoc among them, and held by no
  case, since `test/gating/src.test.js` holds purity and the imports of packages alone. And the case of
  `test/gating/boards/plan-board/kind.test.js:389`, that the inspector has an entry for each key chosen, walks the header,
  the Tabs and the inspector and not the footer, where the Context stands. The case on Legends there (`:368`) walks the WIP
  Panel and the Tab Design alone.
- **The fixture boards.** The index names twenty-one, sixteen of this kind (`:257` holds the count); their expected
  documents are 8.06 MB with 28,751 elements, 280 bytes each on average, the largest 1.53 MB. Four tests walk every one.
- **What draws these displays today.** The skill's `templates/work/dashboard.html`: Decisions (`:3549-3563`); As built,
  Final state (`:3565-3585`, its ShareBar `:5292-5330`, its changes from the planned consequences `:3698-3757`),
  Consequences (`:3767-3883`, the ABI dumps `:4168-4288`, a tracking board's classes after each merge `:4289-4365`), Who
  feels it (`:3885-3946`) and How it was built (`:4615-4754`, the lines by folder `:4755-4914`); Tests (`:3587-3697`, By
  Row `:4915-4982`); Landing Order (`:3948-3975`, what waits on a unit `:4366-4509`); the Tab of the units' runs
  (`:4983-5117`, `:5118-5291`, `:4510-4614`); and the Context (`:4041-4083`). The words behind them are in the skill's
  `plan/RULES.md` §2.
- **The data at hand.** 105 files: the sixteen fixture boards, this repository's 8 `plan.json` files, the skill's 30 and 51
  of other checkouts. The kind makes a board of 104. The one it refuses is a roadmap some of whose units are not filed yet:
  a unit's `needs[].from` as `{ "unit": n }` is a `field-form` at its place. The readers of [The data
  read](#the-data-read), tried over the 105 files, find no fault in any, and pass over only the fields listed there; the
  reader of a run's record finds none in the 31 units' runs they hold. The largest lists among them: 263 test classes on
  one issue's board, 572 over the units of one tracking board, 16 stages, 37 Rows, 60 folders and 50 files in one record of
  lines by folder, 12 landed runs on one tracking board, 82 lines of a trail, 15 documents.
- **What the fixture boards reach.** The data of this repository's eight boards and of the skill's four data files reaches
  41 blocks of the kind's code that the sixteen fixture boards do not.
- **The tests at the baseline:** 1,234 cases, 1,232 passing and 2 skipped by design (one only Windows runs, one asks for a
  SpartanUI checkout), 56 to 61 s on Linux at Node 22.24.0.

**What the code as built decides, where the architecture leaves it open**

- A part of a bar carries a key, a value, a text and a tone, and no action (`src/elements/types.js`, `Part`), so what
  chooses the thing a part stands for is an element beside the bar.
- A mark carries a tone and no state, so nothing about an Arrow is dashed: a tone tells a wait that is open from one that
  has ended.
- An element carries at most one action, and `select` replaces the selection with all its keys at once.
- A list that holds a Tab holds Tabs alone, so a lede above a set of Tabs needs a Group that holds the Tabs.
- An Orbit's children are one Group per track, the innermost first, and a Group with no children is a valid track.
- A Switch holds two lists, `offChildren` and `onChildren`; its keys are counted in both, so the two sides of one drawing
  have two sets of keys.
- What the template calls a badge is one of three kinds here: a state with its glyph and its word is a **Pill**; a class of
  thing by its word alone is a **Tag**; a short mark on what carries it, the release and the two tiers, is a **Badge**, the
  first of this package.

The plan rests on no fact from outside the repository and the dashboards skill.

## Assumptions

Each states what would change if it turned out false.

- **A1. The displays ported are the template's at the skill's commit `a19ecab`.** The build compares the template once more
  at its end. A change that is no more than a field and its words is taken in; anything larger is named and left to a change
  of its own, and until then the two boards differ there.
- **A2. The data's fields have the forms the skill's scripts write**, as found in the 105 files at hand. If a real file
  holds a value of another form, the kind refuses the board by the value's rule and place, and the reading is corrected.
- **A3. A set of Tabs stands for each filter.** An entry stands in the document once under `all` and once under its own
  selection. If the size of the documents is a burden, the filter's other Tabs hold lines that choose, and `all` the whole.
- **A4. The notes, the modules and the kinds of file are ordered by their names**, since a JSON object has no order. If a
  board needs them in an order of its own, the data gives a list.
- **A5. One Bar per unit says what the template's steps and points say** of the classes after each unit's merge. If the
  shape of the growth itself is wanted, a drawing on a canvas is added beside the Bars.
- **A6. A tone tells a blocker that has not landed**, since a mark is never dashed. If a mark gains a state in the contract,
  the Arrows take it.
- **A7. A ShareBar per level of folders says what one bar of nested parts says**, for a reader who opens a folder at a time.
  If all levels must be seen at once, the contract gains the element first ([Non-goals](#non-goals)).
- **A8. A class, an entry of the consequences, a stage and a file can each be a subject with no change to the contract**,
  whose schema holds a selection key only to a character that is not white space.
- **A9. Eighteen fixture boards are enough** for every state of the tables and every case of the data at hand. What they do
  not show is listed with the case that holds it instead. If a further case turns up, a board is added with no code to
  change for it.
- **A10. The work boards' displays do not change.** Parts that this kind needs move out of their folders; the five expected
  documents prove that nothing they show moved with them.

## Non-goals

- **The board's Source Tab**: the follow-up F7 of the architecture.
- **The same Tabs in Kotlin**: #21, held to the expected documents this change grows.
- **The HTML board's own renderer.** The skill's template goes on drawing the board from its data; nothing in the skill
  changes.
- **The work outside a tracking board that a unit waits for** (#55), and its neighbour, a unit's need of a unit that is not
  filed yet (`needs[].from` as `{ "unit": n }`): the kind refuses both forms by their rule and place, as it does today.
- **The defects #40, #49, #50, #52, #53 and #54**, each a change of its own. The figure a tracking board draws of its units
  filed and landed has a true caption from the start ([What moves up](#what-moves-up)); the work boards' keep theirs, which
  is #50's.
- **A press on a step of a StepBar, and an anchor on a file**: the two follow-ups of #10.
- **One bar of nested parts and a button that stays pressed, as elements of the contract.** The template draws the lines by
  folder with a PartitionBar and ToggleButtons, two terms the vocabulary gained after the contract's pinned copy of it. A
  follow-up records the two for the contract, with this display as the first that would take them.
- **Any change to the contract's schemas, tokens or vocabulary, to `src/elements/`, `src/preview/` or `src/cli/`**, or to a
  dependency, a version or the continuous integration.
- **A bound on a document's size.**

## Design

The issue board's kind gains the readers of the blocks it read past, a layer that works out once what several displays say,
and one module for each display. What a tracking board's runs draw alike with the work boards moves to the folder any board
uses first, with the work boards' documents held to the byte at every step. The new Tabs stand after the two that stand, the
Context before the footer's two parts, and no key that stands moves.

### Modules

The four layers of the package stay, each importing only from those before it:

| Layer | What stands there after the change |
|---|---|
| `src/elements/`, `src/kinds/outcome.js` | unchanged |
| `src/boards/*.js` | what any board uses; and now a run's record and what it says, the landed runs side by side, the runs on one clock, the figure of days, what waits on what, and the inspector's entries of a run and of a day |
| `src/boards/runs/` | what only the two work boards draw: a repository's runs as a tree, their context, their ranking of what blocks what, and the small records they hand to the shared modules |
| `src/boards/plan-board/`, `work-board/`, `org-work-board/` | one kind of board each |

No module of `src/boards/*.js` imports from a folder below it, `runs/` imports from no kind, a kind imports from no other
kind, and `plan-board/` imports nothing from `runs/`. A gating case holds the four statements, the types that JSDoc's
`@import` and `import(…)` name among them, since a type taken from below binds a module as much as a function does. A file
in a folder of a folder belongs to the first of the two.

```mermaid
flowchart BT
    elements["src/elements/ and src/kinds/outcome.js"]
    shared["src/boards/*.js"]
    runs["src/boards/runs/"]
    work["src/boards/work-board/"]
    org["src/boards/org-work-board/"]
    plan["src/boards/plan-board/"]
    shared --> elements
    runs --> shared
    work --> runs
    org --> runs
    work --> shared
    org --> shared
    plan --> shared
```

The data's way through the kind, the new parts in the second line of each box:

```mermaid
flowchart LR
    data["plan.json"] --> read["readFirst, readPlanBoard<br/>read-impact, read-classes, read-footprint"]
    read -- "faults" --> failure["failure, with every problem"]
    read --> model["model: PlanBoard"]
    model --> derived["standing, place, refs, chain<br/>weighed, classes, lines"]
    derived --> displays["header, Design, Timeline<br/>Decisions, As built, Tests, Landing Order, Run record, Context"]
    displays --> entries["inspector, Legends"]
    entries --> tree["boardElements"]
```

**The kind's modules that are new**, twenty beside the twenty-three that stand; each export's signature stands with its
display below and in [File-by-file changes](#file-by-file-changes). No module's name begins with `test-`, which Node's runner
takes for a test file wherever it is run with no path, and none is `tests.js`, whose own test file would be `tests.test.js`.

| Module | Exports | What it holds |
|---|---|---|
| `read-impact.js` | `readImpact` | the reader of the consequences, the ABI dumps among them |
| `read-classes.js` | `readTests` | the reader of the test classes, a board's and a unit's |
| `read-footprint.js` | `readFootprint` | the reader of the lines a change touched, folder by folder |
| `impact.js` | `SECTIONS`, `weighedOf(model, standing, chain)`, `entryNamed(address, weighed)`, `releaseWords(release, short)`, `systemOfEntry(entry, model)` | the four sections with their titles and questions, and what the board derives of its consequences once: each entry's compatibility, the words of a release, whether no version moves, how far they are reconciled, and which changes are whose |
| `classes.js` | `TEST_SETS`, `classesOf(model)`, `setOf(item)`, `outcomeOf(result)`, `outcomeWords(result)`, `worstOf(classes)`, `linkedTo(row, classes)`, `otherOf(tests)`, `testsIn(classes)` | what it derives of the test classes: a class's set, identity, short name and folder, its latest result, the worst of several, and which Rows or units it is linked to |
| `footprint.js` | `FILE_KINDS`, `COUNTED`, `linesOf(model, refs)`, `countedIn(folder, kinds)`, `foldersIn(folder, kinds)`, `folderTone(folder, kinds, model)`, `rowsAt(lines, path)` | the folders with the root's own files, a folder drawn as one with the one it holds, what a folder's own files changed, and which Rows reach which folder and file |
| `entry-parts.js` | `disclosed(key, text, children)`, `headedProse(key, words, text, board)`, `headedList(key, words, texts, board)`, `referenceFact(key, label, address, board)`, `rowName(key, row, board)` | the parts every entry of the inspector is made of, taken out of `inspector.js` as they stand (its `columnOf` is `disclosed` here) |
| `row-entry.js` | `rowEntry(row, board)` | the inspector's entry of a Row and of a unit, taken out of `inspector.js`, and what it gains |
| `decisions-tab.js` | `decisionsTab(board)` | the Tab Decisions |
| `as-built-tab.js` | `asBuiltTab(board)` | the Tab As built, the list of its sub-Tabs |
| `final-state.js` | `finalState(board)`, `statementEntries(board)` | the sub-Tab Final state |
| `who.js` | `whoFeelsIt(board)` | the sub-Tab Who feels it |
| `consequences.js` | `consequencesTab(board)`, `consequenceEntries(board)`, `unitConsequence(key, row, board)`, `entryPills(key, weighed, board)`, `releaseBadge(key, release)` | the sub-Tab Consequences, and what an entry says wherever it is drawn |
| `dumps.js` | `dumpsPart(key, board)`, `mergesPart(key, board)`, `tierBadges(key, entry)`, `seamEntries(board)` | the ABI dumps of an issue's board, and a tracking board's classes after each unit's merge |
| `how-built.js` | `howItWasBuilt(board)`, `stageEntries(board)`, `cellEntries(board)`, `stagesPart(key, row, board)` | the sub-Tab How it was built: each Row against the stages |
| `folders.js` | `foldersPart(key, board)`, `folderEntries(board)`, `rowFilesPart(key, row, board)` | the lines by folder as drawn |
| `tests-tab.js` | `testsTab(board)`, `classEntries(board)`, `linkedEntries(board)`, `rowClassesPart(key, row, board)` | the Tab Tests |
| `landing-order.js` | `landingOrderTab(board)`, `waitsPart(key, row, board)` | the Tab Landing Order |
| `record-tab.js` | `recordTab(board)`, `runEntries(board)`, `dayEntries(board)`, `landedRunPart(key, row, board)` | the Tab Run record |
| `context.js` | `contextPanel(board)` | the Context |

Of the modules that stand, `types.js`, `read.js` and `read-run.js` gain the fields of [The data read](#the-data-read);
`states.js` the new tables of states; `legends.js` the Legends the new displays ask for, by name, as the standing ones are,
and the walk into a Switch's two sides; `standing.js` exports `eachOnce`; `tiles.js` exports `resultOf(review, { route, over
})`, how a review ended; `design.js` exports `noneWords(board)` and `builtMarks(row, board)`; `row-parts.js` gains
`changeLines(key, changes, board)`, out of `inspector.js`, and exports `heldLines(key, row, board)`, the second half of its
`runLine`; `reading.js` gains `pairsOf(entry)`; `references.js` gains the new selection keys; `inspector.js` keeps
`inspectorOf` with the entries of an option and of a section, and gives its other parts to `row-entry.js` and
`entry-parts.js`; `kind.js` derives the three new things and joins the new Tabs and the Context.

`Board` becomes `{ model, standing, place, refs, chain?, weighed?, classes, lines? }`, made once in `kind.js`:

| Field | Made by | Stands |
|---|---|---|
| `weighed` | `weighedOf(model, standing, chain)` | where the board records consequences |
| `classes` | `classesOf(model)` | always; its lists are empty where no class is recorded |
| `lines` | `linesOf(model, refs)` | on an issue's board whose record holds the lines by folder |

### What moves up

**The rule**: what a tracking board's Run record and Landing Order draw alike with the work boards moves to `src/boards/`,
with `git mv` where a file moves whole, and is imported from there by all three kinds. Nothing is copied, and nothing is
given on from its old place. Each shared module takes the smallest record it needs and never a work board's `Row`. **The
five expected documents of the work boards keep every byte after every step of the move**: `node
test/gating/boards/write-expected.js` says `unchanged` for each of the five, and `npm run test:gating` passes, before the
next module moves.

| Shared module | Taken from | Exports |
|---|---|---|
| `src/boards/types.js` | `runs/types.js` | gains the typedef `Run`: `{ visits: Visit[], untimed: number, rows?: number, asBuilt: Counts, qa: Review[], merged?: Moment }`. `runs/types.js` names it by alias, as it does `Visit` and `Review` |
| `src/boards/run-record.js` (new) | `runs/read.js:46-119`: `readFindings`, `readSeverities`, `readStates`, `readAsBuilt`, `readReview`, `readReviews`, `readVisit`, `readVisits`, `readRun` | `readReviews`, `readRun`. None depends on the board's own repository, so they are plain readers and no functions of one |
| `src/boards/run.js` | the file `runs/run.js`, moved | `visitsOf(run)`, `activeSeconds(run)`, `timeByKind(run)`, `timeOf(moment, second)`, `activeWords(run, isOpen)`, `asBuiltShares(run, key)`, `asBuiltBar(run, key)`, `slotsOf(reviews, lookOf, key)`, `reviewSlots(run, lookOf, key, slots)`; typedef `ReviewLook` |
| `src/boards/landed-runs.js` (new) | `work-board/record.js`: `timesOf`, `runRow`, `groupOf`, `recordLegend`, `recordOf` and the types `Scale` and `Most` | `landedRunsOf({ groups, missing }, setting, place)`; typedefs `LandedRun`, `RunGroup`, `RecordSetting` |
| `src/boards/clock.js` | the file `runs/clock.js`, moved | `landedAt(item)`, `clockRuns(groups)`, `clockOf(groups, place, setting)`; typedefs `ClockItem`, `ClockGroup`, `ClockSetting` |
| `src/boards/flow.js` | the file `runs/flow.js`, moved | `LARGE_FRAME`, `SMALL_FRAME`, `flowModel(items, boardDay)`, `dayKey(day)`, `labelledDays(first, count, x, width)`, `flowOf(flow, setting, place)`; typedefs `FlowItem`, `FlowDay`, `Flow`, `FlowFrame`, `FlowSetting` |
| `src/boards/waits.js` (new) | `runs/waits.js`: `waitsGraph`, `reach`, `tracksOf`, `lookOf`, and of `centreTab` the Orbit and the list, and `waitsLegend` | `waitsGraph(nodes)`, `reach(graph, centre)`, `tracksOf(graph, reached)`, `waitsOrbit(key, graph, node, reached)`, `waitsList(key, graph, node, reached, wordsOf)`, `waitsLegend(key, classes, drawn, centre)`; typedefs `WaitNode`, `WaitClass`, `WaitsGraph`, `Reach` |
| `src/boards/run-entries.js` (new) | `runs/inspector.js`: `landedLine`, `timesOf`, `asBuiltOf`, `reviewsOf`, the first half of `runOf`, and `dayEntry` | `landedLine(key, item)`, `runParts(key, item)`, `dayEntry(day, setting, place)`; typedef `RunItem` |

`run-record.js` is a module of its own and no part of `reading.js`: it needs `AS_BUILT` of `looks.js`, which itself imports
`knownFirst` from `reading.js`.

**The records they take**, every field `readonly`:

```js
ReviewLook     { name: string, word: string, tone: Tone, hasVerdict: boolean }      // how one review reads
LandedRun      Issue & { label: string, run: Run, landed?: Moment, lookOf: (review: Review) => ReviewLook }
RunGroup       { key: string, heading: string | Issue, note?: string, partOf?: number, entries: LandedRun[] }
RecordSetting  { verdicts: Readonly<Record<string, Look>>, unrecorded: string }
ClockItem      Issue & { label: string, run?: Run, landed?: Moment, isOpen: boolean }
ClockGroup     { key: string, heading?: string, items: ClockItem[] }
ClockSetting   { lede: string, none: string, opensOnMost: boolean }
FlowItem       Issue & { filed?: Moment, landed?: Moment, isLanded: boolean, isClosed: boolean }
FlowSetting    today's fields, with { words: { one: string, opened: string, closed: string }, until: (end: number) => string }
WaitClass      { name: string, tone: Tone, planned?: true, words: string }
WaitNode       { key, identity, label: string, order: number, look: WaitClass, waitsOn: string[] }   // a board's may hold more
RunItem        { run?: Run, landed?: Moment, isLanded: boolean, isOpen: boolean, lookOf: LandedRun["lookOf"] }
```

`Issue` is the one of `parts.js`, `{ number, repo?, title? }`; `repo` stands only where it is another repository than the
place's. A group's `key` is what follows `record/<scale>/group/`: `none` or `#<n>` on the repository work board, `own` and
`units/<Row id>` on a tracking board. What changes inside each module beside its place, and nothing else does:

- **`label`** is what a board writes for the issue's number before its title: `#47` on both work boards, the org work board
  included, whose Rows of the clock stand under their repository's heading; `lib#5` on a tracking board for a unit of
  another repository. A Row's text is the label, then a space and `titleWords` of the title where it has one, as
  `issueWords` writes it today.
- **`activeWords(run, isOpen)`**: ` so far` stands where `isOpen`. The list of the states under way
  (`runs/run.js:61`) moves to `runs/states.js` as `isUnderWay(status)`. `visitsOf`, `activeSeconds` and `timeByKind` take a
  run that is missing too, as today, and give nothing or 0 of it.
- **`slotsOf` and `reviewSlots`** read each review through `lookOf`. A review whose look has no verdict (`hasVerdict` false)
  says that look's word in place of its findings and counts in no total, as `none` does today. **Two readings of a review
  meet here and are never mixed**: a work board's by `VERDICTS` through `verdictIn(review, over)`, and a tracking board's by
  `REVIEW_RESULTS` of `plan-board/states.js`, where a review left running on a landed run, or with a verdict no table knows,
  reads `no verdict recorded`.
- **`landedRunsOf`** is today's `recordOf`: the lede, the Switch `record/scale` with the Rows of every group on both sides,
  its note, the line of the landed runs with no record and the Legend; where no entry stands, that line alone, or nothing.
  `heading` is a text, or an issue drawn by `titleLine`; `note`, a caption at `<group>/note` under it, stands on a tracking
  board alone; `partOf` is the line `part of #n`. `missing` is a list of `Issue`s, and `unrecorded` what follows their count:
  `with no run record in this board's data` on a work board. `verdicts` is the table the Legend explains the slots by, each
  entry's `meaning` after its word, in the table's order, those whose `name` a drawn review's look has. The longest active
  time and the most reviews are taken over every group, so that every bar and every SlotBar of the Tab stands on one scale.
- **`clockOf`** gives one Group, as today, and takes groups in the board's order, each with the items that are to be placed;
  a Row's group is `key`, and where the group has a `heading`, a Text of role `heading` stands at `clock/<window>/<key>`
  before the first Row of the group in that window. The org work board's group is `{ key: "repository/<owner>/<name>",
  heading }`, so its key is the one that stands; the repository work board has one group with no heading. `landedAt(item)`
  is `timeOf(run?.merged, noon)`, else `timeOf(landed, noon)`: the item carries `landed` only where the work is over. The
  clock is cut over the runs of every group together.
- **`flowModel`** counts an item once: closed where `isClosed`; else unfiled with no filing day; else on its filing day, and
  where `isLanded` on its landing's. `flowOf` gives one Group, as today. `words.one` is the noun of a count (`issue`,
  `unit`), its plural with an `s`, wherever the figure names one: in its notes (`<n> <one>s with no recorded filing date`,
  `<n> landings dated before the <one>'s filing`) and in its Legend (`the band between the lines: <one>s on this board still
  open`, `select it for that day's <one>s`). `words.opened` is what the Legend says is filed: `opened: <opened>, by the day
  each was filed`, `the issues on this board` on a work board. `words.closed` is the whole of what the note on the closed
  says after its count and noun: on a work board `closed without landing (cancelled, not planned, a duplicate, or a tracking
  issue closed with no merge of its own)`, as today. `until(end)` is the caption of the figure's end: a work board's is `no
  projection: the lines stop at the board's date, <day>`, as today.
- **`waitsGraph(nodes)`** takes the nodes made: `up` holds, by a node's key, the nodes whose `waitsOn` names it, itself left
  out, in the order of `order` and then of the keys' code units, which the graph keeps as `compare`, since the ranking of
  `runs/waits.js` sorts by it too. A name no node has is held in `up` and drawn by no one. The functions are generic over
  the node (`@template {WaitNode} N`), so that a board reads what else it put in its own: a work board its `number`, `repo`,
  Row and entry, a tracking board its Row. `tracksOf` gives each track with its distance, `[distance, nodes]`, the nearest
  first; the distance is the last part of its Group's key. `waitsOrbit` draws the centre, which chooses its key, and a Group
  per track; `waitsList` a Row per node, its text the `name` of `wordsOf(node)` → `{ name, state }`, two texts, its State
  the Text `<row>/state/word`, and how it waits: `waits on <label> directly`, else `<n> waits from <label>`, with ` · via
  <label>` for one that waits through another; `waitsLegend` the centre, the tracks and the classes drawn, `centre` the
  words of the first.
- **`runParts(key, item)`** is the entry of a run with a record: `landedLine`, its times, its Rows as built, its reviews.
  What an issue with no record says stays in `runs/inspector.js`, over `landedLine`, `landedAt` and `overAt`. `dayEntry(day,
  { about, dayKey, kicker }, place)` keys each issue of a day by its identity.

A small new module of the boards of runs, `src/boards/runs/items.js`, makes these records from a work board's Rows, once for
both work boards:

| Export | Gives |
|---|---|
| `lookIn(row)` | `(review) => ReviewLook`, by `VERDICTS` and `verdictOf(row, review)` |
| `runItem(row)` | the `RunItem` of a Row: `landed` its landing's date, `isLanded` its status `landed`, `isOpen` `isUnderWay(rowStatus(row))` |
| `overAt(row)` | the landing's day of a Row that has landed or is merged, and nothing for any other, whatever day it holds; the clock's items and the entry of an issue with no record take it from here |
| `clockItems(model, repo)` | the `ClockItem`s of one repository: its Rows with no chain that have a run or a day by `overAt`, which is their `landed`; `repo` given on the org work board alone |
| `flowItems(rows)` | the `FlowItem`s of its Rows: `isClosed` for a closed Row and for the statuses `abandoned`, `not-planned` and `duplicate` |
| `ISSUE_FLOW` | the `words` and the `until` both work boards' settings of the figure hold |

**What stays where it is.** In `work-board/record.js`: `landedRuns`, which picks and orders the landed runs and now gives
`RunGroup`s, `parentTitle`, the table of verdicts with `VERDICT_MEANINGS`, `CLOCK_WORDS` and `recordTab`. In `runs/waits.js`:
the making of the nodes with `ELSEWHERE`, now `issueNodes(models, place)`, which `kind.js` of each work board hands to
`waitsGraph`, `rankedWaits`, `isOpen`, `stateWord`, `waitingWords`, `CLASSES`, `NO_BOARD`, the
rest of `centreTab`, `rankRow` and `blockingTab`. In `runs/inspector.js`: everything of an issue.

**The keys that stand and come out byte for byte**, whatever the parameters are called: `record/lede`, `record/scale`,
`record/note`, `record/missing/…`, `record/legend/…`, `record/<scale>/#<n>/…`, `record/<scale>/group/…`; `clock/lede`,
`clock/windows`, `clock/<window>/…`, `clock/<window>/repository/<owner>/<name>`, `clock/legend/…`, `clock/unplaced`,
`clock/none`; `flow/…`, and the org work board's figures under their repositories' keys; `waits/…`; `about/…`.

**Who calls each, and which cases move with it.** Every module that stands in `src/boards/` has a component file and a
deterministic one, `test/component/boards/<name>.test.js` and `test/deterministic/boards/<name>.test.js`, the second built
on `assertSteady` of `test/deterministic/boards/support.js`; so have these seven. A case that calls a moved function by
itself moves with it, its text and its assertion unchanged but for the record it hands in. **A case that reads a Cell, a
Tile, a Legend or an entry of a work board through that board's data stays**, and so guards what the board hands in; what it
says of a shared module, a new case of that module says on the module's own records.

| Module | Its callers after the move | Its component cases |
|---|---|---|
| `run-record.js` | `runs/read.js` (a Row's `run` and `qa`), `plan-board/read.js` (a unit's `run` and `runs[]`) | new: the record's fields absent, empty, of another type and of another form, by a table; a visit without its step, its start or its end; a review without its number; a visit and a review that stand twice; a visit that ends before it begins. `runs/read.test.js` keeps its cases and holds one fault of a run through a Row, at `/rows/0/run/visits/0` |
| `run.js` | `landed-runs.js`, `clock.js`, `run-entries.js`, `work-board/record.js` (`timeOf`) | the 6 of `runs/run.test.js`, moved; new: a review read by the look it is handed. The five statuses under way are held where `isUnderWay` stands, in `runs/states.test.js` |
| `landed-runs.js` | `work-board/record.js`, `plan-board/record-tab.js` | new: a run on both scales; what a run has no record of; one scale and one count of slots over two groups; a heading of words, of an issue, with a note; the line of what has no record, with entries and alone; a table of verdicts of its own in the Legend. The 8 of `work-board/record.test.js` stay, its helper `order` reading the groups as `landedRuns` now gives them |
| `clock.js` | `work-board/record.js`, `org-work-board/record.js`, `runs/inspector.js` (`landedAt`), `plan-board/record-tab.js` | the 12 of `runs/clock.test.js`, moved, on items; new: the clock cut only where no run of any group was active; a heading once per group in a window |
| `flow.js` | `work-board/kind.js`, `work-board/runs.js`, `org-work-board/places.js`, `org-work-board/repositories.js`, `plan-board/record-tab.js` | the 14 of `runs/flow.test.js`, moved, on items; new: the noun, the words for what is closed and the end's caption taken from the setting; an item of another repository chosen by its own key |
| `waits.js` | `runs/waits.js`, `runs/inspector.js` (`reach`), `plan-board/landing-order.js` | of the 14 of `runs/waits.test.js`, the two that call `reach` alone: `stands each issue as far out as its longest chain of waits` and `ends a loop of waits with its rounds, the issue itself not counted`; new: the nodes on tracks, each under the one it waits through, with an Arrow from it, and as a list; a name no node has; the Legend of the classes drawn. The other 12 stay |
| `run-entries.js` | `runs/inspector.js`, `plan-board/record-tab.js`, `plan-board/row-entry.js` | new: when a run landed; how long it took, by kind of work and visit by visit; what was built and what each review found, in the look handed; what was filed and landed on a day, one list or both. The 19 of `runs/inspector.test.js` stay, and it gains one: an issue under way whose Row holds a landing's day |

**The JSDoc** of a moved function stands as it is, save where what it takes has changed; its first line is then:

| Function | The first line of its JSDoc |
|---|---|
| `activeWords(run, isOpen)` | A run's active time in words, with `so far` after it for a run still under way. |
| `slotsOf(reviews, lookOf, key)` | A run's reviews as the slots of a SlotBar, each in the look its board reads it in. |
| `reviewSlots(run, lookOf, key, slots)` | A run's Quality Reviews: a slot each, what each found, and their counts one after the other. |
| `landedRunsOf({ groups, missing }, setting, place)` | The landed runs side by side, group by group, in shares and in hours on one scale. |
| `landedAt(item)` | When a run with no timed visit landed. |
| `clockRuns(groups)` | The runs of the clock: the groups in the order given, the runs of each in the order they started. |
| `clockOf(groups, place, setting)` | The runs of some groups on one clock, in the windows it has. |
| `flowModel(items, boardDay)` | The flow of some issues or units: those filed and those landed on each day. |
| `waitsGraph(nodes)` | What waits on what among some nodes. |
| `waitsOrbit(key, graph, node, reached)` | What waits on a node, round it on tracks by the longest chain of waits. |
| `waitsList(key, graph, node, reached, wordsOf)` | What waits on a node as a list, the nearest first, each with how it waits. |
| `waitsLegend(key, classes, drawn, centre)` | The Legend of an Orbit of waits: its centre, its tracks and the classes drawn. |
| `landedLine(key, item)`, `runParts(key, item)` | The line of a run's landing. What a board records of a run: its landing, its times, its Rows as built and its reviews. |
| `dayEntry(day, setting, place)` | The inspector's entry of a day: what was filed and landed on it. |

None of them throws for a value a reader has checked, and none returns a failure: each gives `undefined` or an empty list
where there is nothing to draw, as its neighbours do.

`runs/items.js` has a component file of its own, `test/component/boards/runs/items.test.js`: which Rows stand on the clock,
which are closed, and whose landing is given. `work-board/runs.test.js`, `runs/waits.test.js` and `runs/inspector.test.js`
follow the import lines of what moves.

### The kind

`makeTree` (`kind.js`) reads the first document as today, returns the failure as it is, else derives once and draws:

`model` → `standing` → `refs`, `place` → `chain` (a tracking board) → `weighed`, `classes`, `lines` →
`boardElements({ kind: "plan-board", title, header, tabs, inspector, legends, footer })`.

- `tabs`: `tab/design`, `tab/timeline`, then `tab/decisions`, `tab/as-built`, `tab/tests`; on a tracking board
  `tab/landing-order`; and `tab/record` where `recordTab(board)` gives one.
- `legends`: the systems' Legend alone, as today; every other Legend stands in the display it explains.
- `footer`: `contextPanel(board)`, then today's two parts: `footerLines("<folder>/plan.json")` and `footer/columns`.
- A set of one display's entries of the inspector stands after the entries that stand today ([Keys and
  selection](#keys-and-selection) gives the order).

### The data read

The readers are the kind's own style, those of `src/boards/reading.js`: a reader never throws, gathers every fault with the
place of its value, and one fault refuses the whole board with every fault told. `types.js` gains, every field `readonly`,
every list `readonly T[]`, `Pairs<T>` standing for `readonly (readonly [string, T])[]` and `RunRecord` for the shared `Run`:

```js
PlanBoard    gains { impact?: Impact, tests?: Tests, roadmap?: Roadmap, followUps: FollowUp[], notes: Pairs<NoteEntry[]> }
             documents: { label?, path?, note?: string }[]
             trail: (TrailLine & { phase?: string })[]
             links?: today's fields & { repoBoard?, repoPage?, workBoard?: string }
Landed       gains { footprint?: Footprint }
BoardUnit    gains { run?: RunRecord, runs?: { issue: number, run: RunRecord }[], tests?: Tests,
                     dates?: { created?, landed?: Moment } }
Reading      gains { created?: Moment, landed?: Moment }

Impact       { reconciled: boolean, summary?, none?, source?, link?: string, release?: Release,
               downstream: Party[], adaptation: Adaptation[], api: ApiChange[], conversion: Migration[],
               changes: ImpactChange[], units: UnitImpact[], dump?: AbiDumps }
Release      { bump?, version?, note?: string, unreleased, nothingPublished: boolean, rides?, first?: string }
Effect       { system?, summary?, link?, compat?: string }                     // what every entry may carry
Party        Effect & { who?, kind?, effect?: string }
Adaptation   Effect & { who?, need?: string }
ApiChange    Effect & { surface?, change?, tier?, extendTier?: string }
Migration    { what?, link?, compat?: string }
ImpactChange { what?, why?, when?, ref?, system?, entry?, unit?: string, none: boolean }
UnitImpact   { unit?: string, reconciled: boolean, summary?, compat?, source?, link?: string, release?: Release,
               changes: ImpactChange[] }
AbiDumps     { base?, merge?: string, dumps: AbiDump[] }
AbiDump      { path?: string, changed: boolean, before, after: { lines, classes, members: number },
               classes: { added: string[], removed: number }, members: { added, removed: number },
               addedKinds: Pairs<number>, seams: Seam[], moved: { in, out: Move[] } }
Seam         { name: string, kind?: string, members: number, implementations: { name: string, nested, isNew: boolean }[],
               takenBy, returnedBy: string[] }
Move         { path?: string, classes, members: number }

Tests        { added, amended, relevant: TestClass[], other?: Pairs<Pairs<{ classes: number, tests?: number }>>,
               rowNames: Pairs<string> }
TestClass    { name: string, module?, path?, stage?, testSet?, testLevel?: string, tests?: number, rows: string[],
               result?: { state?: string, passed?, failed?, skipped?, pass?: number, at?: Moment, note?: string } }

Footprint    { base?, merge?: string, totals: Lines & { byKind: Pairs<Lines> }, tree: Folder[], largest: ChangedFile[],
               rest: Lines }
Lines        { files, add, del: number }
Folder       Lines & { path: string, kinds: Pairs<number>, system?: string, systems?: number, children: Folder[] }
ChangedFile  { path: string, add, del: number, binary: boolean, kind?, system?: string }

Roadmap      { issue: number, title?: string, asOf?: Moment, items: RoadmapItem[] }
RoadmapItem  { issue: number, repo?, title?, state?, stateReason?, ref?, section?: string }
FollowUp     { issue?: number, repo?, title?, note?, name?: string }
NoteEntry    { what: string, when?: Moment }
```

The words of the tables below:

| Word | Its reader | Another JSON type | Another form |
|---|---|---|---|
| text | `readText` | `field-type` | none: any string |
| moment | `readMoment` | `field-type` | none: a string that names no day has no day, and is shown as written |
| flag | `readFlag` | `field-type` | none; **only `true` counts**, `false` and an absent one read alike |
| count | `countFrom(0)` | `field-type` | `field-form` for a number below 0 or not whole |
| number | `countFrom(1)` | `field-type` | `field-form` for a number below 1 or not whole |
| list of … | `listOf` | `field-type` | that of its entries; an entry that reads as nothing is left out |
| count or list | new, `readCountOrList` of `read-impact.js`: a list counts its entries that read as a text, one of white space alone passed over as in every list | `field-type` for anything but a number or a list | that of a count; an entry that is no text is a `field-type` at it |
| names of … | new shared reader `pairsOf(entry)` of `reading.js`, beside `namedOf`: an object's entries as pairs in the code units' order of their names, a name of white space alone left out, **no name refused** | `field-type` | that of its entries |

**Absent, `null`, an empty string and white space alone always read as left out**; an empty list is a list with no entry. The
tables say what a left out field gives and how a name no table knows reads. A component case holds each of the four for every
field (absent, empty, another type, another form or an unknown name), written as one table of cases per block. A count of 0
is a count and is drawn as `0`, never taken for one that is left out.

**An object's names are free text** in three places: the names of the notes, of the modules under `tests.other` and of a kind
of file or a new class. A name with white space, `/` or `#` refuses no board and enters a key through `keyPart`. `namedOf`,
which refuses one, stays for Row ids (`rowNames`). Of the 105 files none holds such a name today, so nothing but a case tells
the two readers apart.

**A table is read by a name of the data only where the table itself holds that name**, through `known` of `looks.js` or
`Object.hasOwn`. `constructor`, `toString` and `__proto__` are names no table knows, though every object answers to them: a
phase or a kind of file so named is shown by its own word, and no function of the language's stands in its place.

**A list that names one thing twice: the first counts, and it is drawn and counted once**: a class by its identity, a unit
of the consequences, a dump, a folder, a file, a new interface by its path or its name, an item of the roadmap by its issue,
a follow-up by its issue or its name. A folder stands once in the whole record and not among its neighbours alone, whatever
folder holds it. None is a fault, since nothing else of the data names it by its place. The reader keeps every entry; the
derivation drops the later ones through `eachOnce(entries, identity)`, which `standing.js` exports and which keeps an entry
whose identity is `undefined`. **Two new classes of one name are two**, since they stand in two packages and the data writes
the name alone: the figure counts both, and a line that lists the names says each once.

#### `impact`, the consequences

| Field | Read as | Left out | A name no table knows |
|---|---|---|---|
| the block | an object | no consequences recorded: a box of words says so, and Final state has no list of changes | |
| `basis` | text | the plan's | the plan's; `as-built` alone reads as reconciled |
| `summary`, `none` | text, as prose | nothing is drawn for it | |
| `source`, `link` | text, a reference | `not stated` in the box, else nothing | a reference that leads nowhere keeps its words |
| `release.bump` | text | no release is drawn, its note among it; `unreleased` and `first` still count for a removal | as left out; known: `none`, `fix`, `feat`, `major` |
| `release.version`, `.note` | text | left out of the words | |
| `release.unreleased`, `.nothingPublished` | flag | no such mark | |
| `release.rides`, `.first` | text, its outer white space cut | no such mark | |
| `downstream[]` `{ who, kind, effect, system, summary, link, compat }` | texts | with no `who`, `Entry <n>` stands for its name | `kind`: the outermost track, with no word of its kind; `effect`: no Pill, and compatible; `system`: as none, `outside the repository's systems`; `compat`: as left out |
| `adaptation[]` `{ who, need, system, summary, link, compat }` | texts | the same | `need`: no Pill, and nothing required |
| `api[]` `{ surface, change, tier, extendTier, system, summary, link, compat }` | texts | the same, for `surface` | `change`: no Pill, and compatible; a tier: `not stated ?` |
| `conversion[]` `{ what, link, compat }` | texts | `Step <n>` alone | |
| `changes[]` `{ what, why, when, ref, system, entry, unit, none }` | texts, `none` a flag | a change with no `what`, `why`, `when` and `ref` is not drawn; `when` stands as written | `entry` is `<section>.<n>` counted from 0, and one that leads nowhere is no reference; `unit` is a Row's id, and one no Row has is none; `system`: the entry's, else none |
| `units[]` `{ unit, basis, summary, release, compat, source, link, changes[] }` | as above | a unit of the board with no entry says `Not recorded yet: …` | an entry whose `unit` names no Row of the board is not drawn |
| `dump` | an object; one with no `dumps` reads as none | on an issue's board that has landed and holds an `impact`: `The ABI dumps' change is not recorded on this board.`; else nothing | |
| `dump.computed` `{ base, merge }` | texts | the sentence `Read from the dumps at the base … and at the merge …` stands only with both | |
| `dump.dumps` | list | as no record; an **empty list** says `No ABI dump in this repository: …` | |
| `dumps[]` `{ path, changed, before, after }` | text, flag, and `{ lines, classes, members }` of counts | `path`: `Dump <n>`; a count, or the whole `before` of a dump that is new: 0 | |
| `dumps[].classes` `{ added, removed }`, `.members` `{ added, removed }` | `classes.added` a list of texts, the other three a count or list | 0, or no name | |
| `dumps[].addedKinds` | names of counts | none | known: `interface`, `abstract`, `open`, `final`, `annotation`, `nested`; another is left out |
| `dumps[].seams[]` `{ name, kind, members, implementations[] { name, nested, isNew }, takenBy[], returnedBy[] }` | texts, flags, a count or list | an interface with no `name`, and an implementation with none, is left out | `kind`: `abstract` reads `abstract class`, `interface` as it is, another by its own word, none as `type` |
| `dumps[].moved` `{ in[], out[] }` of `{ path, classes, members }` | texts, counts or lists | nothing moved | |

Not read: `changes[].link`, `changes[].source`, `dump.computed.from`, `dumps[].module`.

#### `tests`, on a board and on a unit

| Field | Read as | Left out | A name no table knows |
|---|---|---|---|
| the block | an object | no tests recorded; on a unit, `no tests recorded` | |
| `added`, `amended`, `relevant` | lists | empty | |
| `[].class` | text; `name` in the model | the entry is left out | |
| `[].module`, `.path`, `.stage` | texts | left out of the Card | |
| `[].testSet` | text | then `testLevel`, then the folder `testing/<set>/` of its path or else of its name, then `no test set` | goes on to the next in the same way |
| `[].testLevel` | a number, held as its digits, or a text | as above | the older codes `1`, `2`, `3`, `4a`, `4b`, `4c`, `5`, never shown |
| `[].tests` | count | `tests not counted`; 0 is `0 tests` | |
| `[].rows[]` | texts | linked to no Row | an id no Row of the board has: By Row says so in its list of unlinked classes |
| `[].result` `{ state, passed, failed, skipped, pass, at, note }` | text, three counts, a number, a moment, a text | `not run yet` | `state`: read from the counts; known: `passed`, `failed`, `skipped`, `not-run` |
| `other.byModule` | names of (names of (a count, or `{ classes, tests }` of counts)); an object with no `classes` counts 0 | `Not counted yet: …`; an empty object the same | a set by its name or its older code, the name before the code where a module holds both; **another name counts under `no test set`**, so that a module's Cells add up to its sum |
| `rowNames` (a unit's) | names of texts, Row ids (`namedOf`) | the Row's id stands for its name | |

Not read: `base`, `updated`.

#### `asBuilt.footprint`, the lines by folder

| Field | Read as | Left out | A name no table knows |
|---|---|---|---|
| the block, `totals.byKind`, `tree`, `largest`, `rest` | objects and lists | with any of them missing no lines by folder are drawn, and the sentence for none recorded stands | |
| `computed` `{ base, merge }` | texts | `no parent` for the base; with no merge, the sentence is left out | |
| `totals` `{ files, add, del }` and each of `byKind` | counts | 0 | a kind that is none of `code`, `tests`, `dump`, `build`, `documents`, `boards` is neither counted nor listed |
| `tree[]` `{ path, files, add, del, kinds, system, systems, children }` | text, counts, names of counts, text, count, the same again | with no `path`, left out; `kinds`: no lines | `system`: as several systems. Nesting past `MAX_LEVELS` (32) is `tree-depth`, as nested stages are |
| `largest[]` `{ path, add, del, bin, kind, system }` | texts, counts, a flag, `binary` in the model | with no `path`, left out | its `kind`: not listed |
| `rest` `{ files, add, del }` | counts | 0: every file of the change is named | |

Not read: `computed.from`.

#### The small fields

| Field | Read as | Left out | A name or form no table knows |
|---|---|---|---|
| `roadmap` `{ issue, title, asOf, items[] }` | number, text, moment, list | with no `issue`, no roadmap | |
| `roadmap.items[]` `{ issue, repo, title, state, stateReason, ref, section }` | number, a repository other than the board's own (`otherThan`), texts | with no `issue`, left out; `repo` as none: the board's own | `state` in capitals or small letters alike: `open`, `closed`, `closed · not planned`, `closed · duplicate`; another by its own word |
| `followUps[]` `{ issue, repo, title, note, name }` | number, repository, texts | with neither `issue`, `name` nor `note`, left out; **with both an `issue` and a `name`, the issue is drawn** | |
| `notes` | names of (a text, or a list of a text or of `{ what: text, when: moment }`) | an empty list and an empty text leave the note out, and so an entry with no `what` | |
| `documents[].note` | text, as prose | nothing; a document with no `path` keeps its words and opens nothing, one with no `label` is named by its path | |
| `trail[].column` | text, **held as `phase` in the model** | no phase | a phase by its own word |
| `links.repoBoard`, else `links.repoPage`; `links.workBoard` | texts, addresses from the board's folder | where `links` stands and does not name it, the words with nothing to open; with **no `links` at all**, the repository's own places, `docs/dashboards/index.html` and `docs/plans/index.html` | an address that leads out of the repository: the words alone |
| `rows[].unit.run`, `rows[].unit.runs[]` `{ issue, run }` | `readRun`; `issue` a number, of the board's repository | no run mirrored; an entry of `runs` with no `issue` or no `run` is left out; `runs` that stands, empty too, says that the unit is itself a tracking issue | that reader's own (a visit without its step, a review without its number: `field-required`) |
| `rows[].unit.dates` `{ created, landed }` | moments | with **no `dates` at all**, `reading.created` and `reading.landed.date`; where `dates` stands, its own fields alone | a text that names no day: no day |

**Why the phase of a line of the trail has another name in the model than in the data.** `stepOfTrail` (`steps.js:356`)
takes a `column` for a milestone's and places a milestone by it, while a line of the trail is placed by its label alone. A
model that calls the new field `column` moves lines of the trail from one step's Tab to another, and the documents of boards
2 and 3 lose keys that stand. The trail that a unit's mirror holds for a step (`recon.<step>.trail`) keeps today's reader,
which reads no phase, since none is drawn of it.

**Still read past, whatever they hold, and never a fault**: `unit.closedOutside`, `unit.entry`; of a run's record `activeMs`
and `sized`; of a note's entries `retime`, `backfill` and `reword`; what the tables above list as not read; and any field
not named here or in [the list of #10](../10-js-plan-board-core/plan.md#the-data-read). The entry `{ issue, closed? }` of
`unit.after` is refused, as today ([Non-goals](#non-goals)).

**The kind is run over the 105 files again** once the readers are written and before an expected document is: at the
baseline 104 make a board, and none may be lost. The record tells the files of other checkouts by their number alone.

### Keys and selection

Every key is `<display>/<identity>/<part>`, made of the data's own identities, by the rules of [Keys and selection of
#10](../10-js-plan-board-core/plan.md#keys-and-selection): a name enters as it is, free text through `keyPart`, an entry with
no identity is numbered from 1 under the key of what holds its list, and a name of the data never stands at the same level as
a fixed word: a list whose neighbours are fixed words stands one level down, under the word for what it lists, as in
`…/row/<Row id>`, `…/unit/<Row id>`, `…/class/<identity>`, `…/seam/<name>`, `…/type/<name>`, `…/folder/<path>` and
`…/group/<name>`, since a Row may be called `none` and an interface `label`. An entry drawn in two Tabs of a filter has two
keys, by the Tab's own name.

| Keys | Of |
|---|---|
| `tab/decisions`, `decisions/…` | the Tab Decisions; its filter `decisions/shown`, a Tab `decisions/shown/<all, accepted, partial, deferred, declined>` |
| `tab/as-built`, `tab/as-built/<final, who, consequences, how-built>` | the Tab As built and its sub-Tabs |
| `final/…` | Final state; its filter `final/shown`, a Tab `final/shown/<all, or an as-built state>` |
| `who/…` | Who feels it |
| `consequences/…` | Consequences; a section `consequences/<downstream, adaptation, api, conversion>`, its entries `…/<n>`; the ABI dumps `consequences/dumps`, the classes after each merge `consequences/merges`, the units `consequences/units` |
| `how-built/…` | How it was built; the lines by folder `how-built/lines`, the two sides of its Switch `how-built/lines/<without, with>` |
| `tab/tests`, `tests/…`, `tab/tests/<by-row, added, amended, relevant, other>` | the Tab Tests, what it holds and its Tabs |
| `tab/landing-order`, `landing-order/…` | Landing Order |
| `tab/record`, `record/…`, `clock/…`, `flow/…` | Run record, by the shared modules |
| `context`, `context/…` | the Context |
| `about/<the kind of subject>/<its identity>/…` | the inspector's entries, as today; the new kinds: `statements`, `stage`, `cell`, `tests`, `test`, `consequence`, `seam`, `folder`, `file`, `day`, `run` |

**The keys of the parts that a display below gives by their words alone**, each below the key of what holds it. A name that
neither this table nor a display gives is one of #10's own list there (`label`, `text`, `ref`, `code`, `chip`, `date`,
`pill`), and the word a table of states or of names has for it.

| Where | The keys of its parts |
|---|---|
| words before, between and after a Chip, a unit or a file | `/before`, `/middle`, `/after`; words on one side alone `/words` |
| the place the dumps were read at | `/read`, a line of `/words`, `/base`, `/and`, `/merge`, `/end` |
| a change, by `changeLines` or of the consequences | `/what`, `/why`; its line `/facts`: `/when`, `/ref`, `/link` for the reason, `/unit`, `/entry` |
| an option on Decisions | `/row/name`; `/option/name`, `/option/signature`, `/option/summary`; `/verdict/pill`; `/why/text`, `/why/wins`; `/source/ref` |
| a Row's Card on Final state | its line `/facts`: `/commits/<n>`, `/files`, `/verified`, `/record` |
| an entry of Who feels it | `/kind/tag`; `/effect/compatibility`, `/effect/pill`; `/what/text`. What it must do: `/need`, `/name`, `/text`. The release: `/badge`, `/note` |
| the line of `entryPills`, and of a unit's Card | `/compatibility`, `/kind`, `/effect`, `/need`, `/change`, `/call`, `/implement`, `/system`; `/release` |
| a changed dump's Card | `/figures/lines`, `/figures/classes`, `/figures/members`; `/check/pill`, `/check/words`; `/named/words`, `/named/rest` |
| a new interface | its Cells `/supplied`, with `/<n>/name` and `/<n>/new`; `/what`, with `/words`, `/call`, `/implement`, `/gate`, `/gap`; `/taken`, with `/<n>`. In its entry `/supplied`, `/taken`, `/returned`, `/gate`, `/entry` |
| a unit among the classes after each merge | its Cells `/classes`, `/merge`, `/others` |
| the Rows by stage | in a stage's head `/name`, `/line/kind`, `/line/state`; in its Cell `/state`; in the last Cell `/end/state`, `/end/count`, `/end/none`, `/end/left` |
| the entry of a stage, and of a Cell | `/line/name`, `/line/kind`, `/line/state`, `/brief`, `/report`, `/started`, `/finished`, `/ref`, `/rows`; `/state`, `/words`, `/stage`, `/row` |
| the entry of a folder, and of a file | `/size`, `/kinds/<kind>`, `/systems`, `/rows`; `/size`, `/system`, `/rows` |
| a file found for a Row, `/<n>` | `/how`, `/reference`, `/where`, `/file` or `/folder`, `/after` |
| a unit on the lists of Tests | `/number`, `/issue`, `/name`, `/count`, `/result/<result>` |
| a class: on its Card; in its entry; linked to no Row | `/rows/words`, `/rows/row/<Row id>`, `/rows/there`, `/unit/words`, `/unit/name`; `/line/list`, `/line/set`, `/line/result`, `/path`, `/module`, `/tests`, `/latest/words`, `/latest/review`, `/latest/at`, `/note`, `/rows`, `/stage`, `/unit`; `/name`, `/set`, `/unit`, `/away` |
| By Row: the line of its counts; the entry of a Cell | `/facts/classes`, `/facts/rows`; `/worst`, `/words`, `/class/<identity>` with `/name`, `/result`, `/facts` |
| the lines of the Context | a unit's `/number`, `/issue` or `/name`, `/state`, `/run`, `/next`; a follow-up's `/name`, `/filed`; an event's `/label`, `/ref`; a document's `/ref`; the boards' and the systems' `/name`, `/words`; a Text `—` `/dash`, and the note after it `/note` |
| the run of a unit's unit | `/part-of/words`, `/part-of/unit` |
| the entries of a new Legend, below the Legend's key: a state's, a set's and a system's by its name or its tone, and these | `parties` `/centre`, `/track`; `compatibilities` `/tone-breaking`, `/tone-notable`, `/tags`; `release` `/version`; `tiers` `/tiers`; `dumps` and `merges` `/base`, `/added`, `/removed`, and `/scale`; `seams` `/supplied`, `/returned`, `/gate`, `/gap`, `/none`; `matrix` `/empty`, `/count`, `/none`, `/left`; `lines` `/several`, `/documents`, `/own`, `/part`, `/read`; `linked` `/cell`, `/none`, `/unrecorded`; `blocks` `/landed`, `/open`; `reconciliation` `/missing`; `systems` `/apart` |

**Selection keys.** The four forms that stand keep theirs. New, with no change to the schema, each named in the paragraph of
`contract/README.md` on selection keys:

| Key | What it names | Chosen by |
|---|---|---|
| `statements:<state>` | the statements of one as-built state | the Pill of that state beside the ShareBar |
| `stage:<id>` | an implementation stage by its id; one with no id by its place among the stages, `stage:at/<n>` from 1 | its head Cell; a Cell of its column |
| `cell:<Row id>/<stage>` | a Row at a stage, the stage as above | that Cell, which chooses its Row and its stage too |
| `tests:<Row id>/<set>` | the classes of one test set linked to a Row, or to a unit; the set by its name, `none` for no test set | that Cell of By Row |
| `test:<list>/<…>` | a test class in one of the lists `added`, `amended` and `relevant` | its Card, and its line wherever it is listed |
| `consequence:<section>/<n>` | an entry of the consequences, by its number from 1 in the data's order | its Card, its Chip, its line, and a change that names it (the data's `<section>.<n>` counts from 0) |
| `seam:<dump>/<name>` | an interface or abstract class new in an ABI dump, the dump by its path; in one with no path by its place among the dumps, `seam:at/<n>/<name>` from 1 | its line; the Badge of the tier to implement it, on its API entry's Card, carries it as its `subject` |
| `folder:<path>`, `file:<path>` | a folder or a file the change touched, the path as the data writes it; the files at the root are `folder:./` | the Chip in the folder's Disclosure; the file's line |

- **A class's identity**, after its list, is its segments joined by `/`, each through `keyPart`: on a tracking board its
  unit's Row id; its module, empty for none; its name; and what tells it apart, empty where nothing does, so that each
  identity has as many segments as any other of its board and none is the beginning of another. For a name that is a
  file's, `/\.(?:[cm]?[jt]sx?|kts?|java|py|sh|ps1|rb|go|rs)$/` with no white space in it, that is its path, else its
  `testSet`; for a name that is one word with no package, `/^[^\s.]+$/`, its `testSet`, else its older code. Several files
  of a module may share a name, and so may two classes named without their package. The element keys and the selection key
  hold the same segments.
- **A stage with no id** is `at/<n>`, which no id can be, since an id is a name and holds no `/`: a stage whose id is `2`
  and a second stage with no id are two subjects. The keys of a stage's list hold the same difference (`…/stage-at/<n>`).
- **A dump with no path** is `at/<n>` too, which no path can be in a key, since `keyPart` leaves no `/` in one: a dump whose
  path is `Dump 2` and a second dump with no path, which is drawn by the same words, are two. Their Cards and the entries of
  their interfaces hold the same difference (`…/dump/<path>` and `…/dump-at/<n>`, `about/seam/<path>/<name>` and
  `about/seam-at/<n>/<name>`).
- **A unit is chosen by its own key everywhere**, its issue's `<owner>/<name>#<n>` or `row:<id>`, and its entry holds what
  each display has of it. So a unit's Card under Consequences, its Card on Landing Order, its landed run and its place on
  the clock need no key of their own. The run of a unit's unit is chosen by its issue's key and has an entry of its own. A
  day is `day:<date>`, as on the repository work board.
- **Several keys at once**: a Cell of How it was built chooses `cell:…`, its Row's key and `stage:…`; a folder its own key
  and those of the Rows it reaches; a file its own, its folder's and those of the Rows. Each key chosen has its entry, and
  no subject has two.

**The order of the inspector's entries** is the data's and does not depend on what is shown: the Rows, the options and the
sections as today; then the statements' states in the table's order; the entries of the consequences by section and number;
the new interfaces and abstract classes by dump; the stages, then the Cells, Row by Row; the test classes by list, then the
Cells of By Row; the folders and the files; the runs of units' units; and the days.

### The new tables of states

`states.js` gains eight tables beside the nine that stand, made with the shared `table`, their entries in the order a Legend
lists them. The glyphs and the words are the template's; a meaning is what a Legend says after the word.

| Table | Entries: name — glyph, word, tone — meaning |
|---|---|
| `RECONCILIATIONS` | `planned` — `…` "planned", neutral, dashed — impact planned: the plan's, nothing reconciled yet; `partial` — `◐` "partly reconciled", warning — impact partly reconciled: changes recorded as the work lands; `as-built` — `✓` "as built", good — impact as built: reconciled with the build |
| `COMPATIBILITIES` | `breaking` — `✕` "breaking", critical; `notable` — `⚠` "worth noting", warning. The third, `compatible`, has no look: nothing is drawn for it |
| `EFFECTS` | `none` — `○` "no change", neutral; `additive` — `+` "additive", neutral; `behaviour` — `~` "behaviour change", warning; `breaking` — `!` "breaking", critical — each: effect downstream |
| `NEEDS` | `none` — `○` "nothing to change", neutral; `optional` — `◇` "optional change", neutral; `required` — `!` "required change", warning — it does not break; `breaking` — `!` "required change", critical — not adapting breaks it |
| `API_CHANGES` | `added` — `+` "added", neutral; `changed` — `~` "changed", warning; `deprecated` — `⚠` "deprecated", warning; `removed` — `✕` "removed", critical — each: API change; `unreleased` — `✕` "removed", neutral — API change: no released version had it, so nothing breaks |
| `DUMP_CHECKS` | `kept` — `✓` "nothing removed", good — the dump lost no class or member; `recorded` — `!` "a recorded removal", warning — the dump lost a class or member, and an API entry records it; `unrecorded` — `✕` "an unrecorded removal", critical — the dump lost a class or member that no API entry records |
| `STAGE_ENDS` | `stopped` — `…` "not finished when the run ended", neutral, dashed — a stage not finished when the run ended |
| `TEST_RESULTS` | `passed` — `✓` "passed", good — its latest run passed; `failed` — `✕` "failed", critical — its latest run failed; `skipped` — `↷` "skipped", neutral — its latest run skipped it; `not-run` — `…` "not run yet", neutral, dashed — no result recorded yet (pending); `untouched` — `⊘` "not run: untouched by this change", neutral — counted only: never run for this change |

**Three entries are looks of the board and no names of the data**: `NEEDS.breaking`, `API_CHANGES.unreleased` and
`TEST_RESULTS.untouched`, which the board gives an entry by what else it reads. A `need`, a `change` or a `state` of the data
written so is one that no table knows.

The names a word alone says, frozen objects of the same module: `PARTY_KINDS` (`consumer`, `system`, `repository`, `artifact`
"published artifact", `operator`), `TIERS` (`stable-core` "Stable Core", `supported-extension` "Supported Extension",
`experimental` "Experimental", `internal` "internal"), and `EXTEND_TIERS`, the same with `closed` "closed".

In the tables of keys below, **chooses X** says that the element carries X as its `subject` and a `select` of it; what is
chosen with it is named. **Prose** is `proseGroup`, **reference** `referenceOf`, **fact** `factGroup`, **headed** the shared
`headed`, **caption** `captionOf`; a part a table does not name takes its key by [Keys and
selection](#keys-and-selection). **A unit by its number and its name** is one Text, `<n>. <name>`: the name is `titleWords`
of its Row's, else the Row's id, and stands alone where the unit has no number. Whatever has nothing to say is left out.

### The Tab Decisions

`decisions-tab.js`, `decisionsTab(board)` → the Tab `tab/decisions`, text `Decisions` (`:3549-3563`): every option of every
Row, by the verdict it got. Its children, in this order:

| Element | Key | What |
|---|---|---|
| Text | `decisions/lede` | `Declined options stay on record: a later plan argues against them before reopening a question.` |
| Text | `decisions/none` | with no option on the board, `no options recorded yet`, and nothing after it |
| Group | `decisions/shown` | the filter: the Tab `…/all`, text `all <n>`, then one for each of `accepted`, `partial`, `deferred` and `declined` that holds an option, text `<verdict> <n>` |
| Legends | `decisions/legend/<name>` | `systems`, `options` |

**An option is counted by the verdict its data names**, `known(OPTION_STATES, option.verdict)`: one with none, or with a word
no table knows, stands under `all` alone, though its Pill reads `declined` there, as `optionLook` gives it on Design. A
deferred option that a change settled stands under `deferred`, its Pill `deferred → accepted`.

Per option, in the order of the board's Rows and of each Row's options, a Row
`decisions/shown/<verdict>/option/<Row id>/<option id>`: its tone its Row's system's, its text `titleWords` of the option's
name, else its id; it chooses the option. Its Cells, each left out where it has nothing:

| Cell | Key | What |
|---|---|---|
| `Row` | `/row` | Text `titleWords` of the Row's name, else its id |
| `Option` | `/option` | its name as prose; its signature, a CodeLabel; its summary as prose |
| `Verdict` | `/verdict` | `optionPill` |
| `Why` | `/why` | `why` as prose; `Would have won if: <wins>` as prose |
| `Source` | `/source` | the reference |

**Its Legends**: `systems`, an entry per colour of the Rows' systems, by the shared `systemEntries` with
`{ none: "no system colour" }`; `options`, the entry that stands (`legends.js`), which names the verdicts drawn and
`deferred → accepted` as settled in column 4 where one is.

**The inspector** gains nothing: an option's entry stands ([The inspector of
#10](../10-js-plan-board-core/plan.md#the-inspector)).

### The Tab As built

`as-built-tab.js`, `asBuiltTab(board)` → the Tab `tab/as-built`, text `As built`, whose children are its sub-Tabs alone:
`tab/as-built/final` "Final state", `tab/as-built/who` "Who feels it", `tab/as-built/consequences` "Consequences", and on an
issue's board `tab/as-built/how-built` "How it was built". Each sub-Tab holds its display and its Legends.

#### What the consequences come to

`impact.js` derives once what three sub-Tabs and the inspector say. `weighedOf(model, standing, chain)` → `Weighed`, or
`undefined` where the board records no consequences:

```js
Weighed         { impact: Impact, release?: Release & { bump: "none" | "fix" | "feat" | "major" }, movesNothing: boolean,
                  sections: { downstream, adaptation, api, conversion: WeighedEntry[] }, reconciliation: Reconciliation,
                  changes: WeighedChange[], units: ReadonlyMap<string, UnitImpact> }
WeighedEntry    { section: string, n: number, name: string, entry: Effect, compat: "breaking" | "notable" | "compatible",
                  system?: PlanSystem }
WeighedChange   { n: number, change: ImpactChange, entry?: WeighedEntry, row?: Row, system?: PlanSystem }
Reconciliation  { state: "planned" | "partial" | "as-built", landed, total: number, unchanged, missing: Row[] }
```

- **The four sections**, `SECTIONS`, stand in the order downstream, adaptation, api, conversion, each with its title and its
  question ([Consequences](#consequences)): Final state names a section by its title, and the inspector too.
- **An entry's `n`** is its place in the data's list from 1. **Its name** is `titleWords` of `who`, `surface`, or `Step <n>`
  for the conversion; else `Entry <n>`.
- **Its compatibility** (`compatFloor`, `compatOf`) is the higher of what it is and what `compat` says, `compatible` below
  `notable` below `breaking`: `compat` raises it and never lowers it. What it is: a `downstream` entry is breaking by the
  effect `breaking`, notable by `behaviour`; an `api` entry breaking by `removed`, notable by `deprecated` and `changed`; an
  `adaptation` notable by the need `required`; any other compatible, a step of the conversion and a unit among them, which
  take `compat` alone. **A removal is compatible where the release is `unreleased` or names a `first`**, whether its `bump`
  is known or not, since no released version had the surface; not where nothing was published, nor where the release
  `rides`.
- **Its system** is the board's system of its slug, `undefined` for none and for a slug no system has.
- **The release** stands only with a known `bump`. **`releaseWords(release, short)`** → its parts joined by ` · `:
  1. with a `first`: the bump's words, left out where it is `none`; then `first release, <first>`. Nothing else stands beside
     it: not the version, no other mark, and not `no version moves`.
  2. else the bump's words (`none` "no version moves", `fix` "fix · a bugfix release", `feat` "feat · a feature release",
     `major` "major · a breaking release"); where `unreleased`, `new, unreleased: its first release is its own`, `short` its
     first two words alone, `new, unreleased`; where `nothingPublished`, `nothing published`; then `rides <rides>,
     unreleased`, which stands in place of the version, else the version.
- **`movesNothing`**, that no version moves because nothing downstream would see a difference: on a board that is no tracking
  board, with the bump `none` and no `first`, where every `downstream` entry has the effect `none` or states none, no `api`
  entry stands and no `adaptation` is `required`. A downstream effect no table knows is one that is not `none`.
- **How far they are reconciled** (`:3718-3730`): `as-built` by `basis` alone; else `partial` where `changes` holds an
  entry, a recorded "no change" among them, or a unit has landed since the board began (`isLandedState`, and `unit.prior` is
  not `landed`); else `planned`. `total` and `landed` are the chain's. `unchanged` are the counted units that a change with
  `none: true` names; `missing` the counted units landed since the board began that no change names.
- **`changes`** are those of the initiative, or of an issue's board its own: an entry that is not `none: true` and holds a
  `what`, `why`, `when` or `ref`. Its `n` is its place in the data's list from 1, the entries that are not drawn counted
  too; its `entry` is what `<section>.<n>` leads to, counted from 0 in the data
  (`entryNamed(address, weighed)`), `row` the unit its `unit` names, its system the one its own `system` names, else its
  entry's.
- **`units`** holds the entry of each unit of the board by its Row's id: of two that name one unit the first, and none for an
  entry that names no Row of a unit.

#### Final state

`final-state.js`, `finalState(board)` → the Tab `tab/as-built/final` (`:3565-3585`, `:5292-5330`, `:3732-3757`). Its
children:

| Element | Key | When |
|---|---|---|
| Text, `The verdict is never edited to match what was built: every difference lives here.` | `final/lede` | always |
| the statements by state | `final/statements` | an issue's board with a recorded statement of a known state |
| the filter with its Cards | `final/shown` | the board has a Row |
| Text, the words the Tab Design has for a board with no Row (`noneWords`, which `design.js` exports) | `final/none` | it has none |
| the changes from the planned consequences | `final/changes` | the board records consequences |
| Legends | `final/legend/<name>` | `systems`, `reconciliation`, `states`, `runs`, `reviews`, `dependencies`, `marks`, `references` |

**The statements by state**, a Group over the statements of the Rows that are no unit, each whose `state` is `as-planned`,
`amended` or `deviated`:

| Key | What |
|---|---|
| `/lede` | Text `Every As built statement by its state.` |
| `/bar` | a ShareBar of the states that have one, **in the order as planned, amended, deviated**: per state the part `/bar/<state>`, its value their count, its text `<n> <word>`, its tone the state's |
| `/figure` | Text: `<k> of <n> not as planned` where some are not; else `all <n> as planned`, and `1 of 1 as planned` for one alone; then ` so far` while the run has neither landed nor been stopped |
| `/states` | a line of a Pill per state, `/states/<state>`, text `<n> <word>`, which chooses `statements:<state>` |

**The filter** holds the Tab `final/shown/all`, `all <n>`, then one per as-built state that some Row is in, in the order of
`AS_BUILT`, text `<its word> <n>`, by `rowState`. The Group carries the FullPulse, or the Ring alone while the run waits,
where the run names the column As built and no single Row (`standing.atWork` holds `built`), as the column's head on Design
does.

Per Row, in the order of the board's Rows, a Card `final/shown/<state>/row/<Row id>`: its text `<n> · <name>` for a unit
with a number, else the name (`titleWords`, else the id); its tone its system's; dashed where its state's look is; its marks
those of the Row's As built Cell on Design (`builtMarks(row, board)`, which `design.js` exports); it chooses the Row. Below
its key:

| Key | What |
|---|---|
| `/state` | `stateElement` |
| `/next` | the shared `nextLine`, for the unit up next, with its open blockers, as on Design |
| `/where` | prose |
| `/issue` | a unit's: a fact `issue`, its Chip, which opens the unit's board where it has one |
| `/landing` | `landingChips` |
| `/lead`, `/statements`, `/text` | `builtWords`: the statements, or the summary, or `Not built yet.` while pending with neither |
| `/unit/…` | `runLine` |
| `/changes` | a Group of the changes from the verdict, by `changeLines(key, changes, board)` (`row-parts.js`, taken out of `inspector.js:230-247`): per change `/changes/<n>` with `what` and `why` as prose and the line of `when`, the reference and the reason |
| `/facts` | a line: the fact `commits`, each a reference; the caption `<n> files` (`1 file`); the caption `verified` where the record says how; and the fact `record` with the reference `link`, or, for a unit with no `link` and no board, the fact `folder` |

**The changes from the planned consequences**, a Panel `final/changes`, text
`Consequences: changes from the plan · <total>`, the total the changes drawn, the initiative's and the units':

| Key | What |
|---|---|
| `/lede` | Text `How the consequences differed from the plan; Consequences shows them as they now stand.` |
| `/state` | a line of the Pill `/state/pill`, `RECONCILIATIONS`, its text on a tracking board that is partly reconciled `partly reconciled · <l> of <t> units` (`1 unit`), and the Text `/state/words`: as built `Reconciled with the build.`; planned `Nothing reconciled yet: changes are recorded here as the work lands.`; partly, on a tracking board `So far, with <l> of <t> units landed; the rest is reconciled as the others land.`, else `So far, as implementation recorded them; the landing reconciles the rest.` |
| `/own` | the initiative's, on a tracking board headed `The initiative`, else a plain Group: `/own/<n>`, a Card per change; then the sentences below |
| `/units` | on a tracking board, headed `Units`: a Card `/units/unit/<Row id>` per unit whose entry holds changes, and the sentence `/units/none` |

- **A change's Card**: its text `titleWords` of `what`, else `Change <n>`; its tone its system's, else neutral; `why` as
  prose (`…/why`); the line `…/facts` of the unit it names (`…/unit`, by its number and its name, which chooses the unit),
  `when` as written, the reference, and, where it leads to an entry, the Text `…/entry`, `Consequences: <the section's
  title> · <the entry's name>`, which chooses `consequence:<section>/<n>`.
- **A unit's Card** there: its text the unit by its number and its name, its tone its system's; it chooses the unit; its
  changes, `…/changes/<n>`, by `changeLines`.
- **The sentences of the initiative**, each a line of its words and of the units it names, per unit a Text `…/unit/<Row id>`,
  the unit by its number and its name, which chooses it:

  | Key | When | What |
  |---|---|---|
  | `/own/none` | reconciled, and no change drawn | `None: the impact as built is the impact the plan recorded.`, then `Source` and the reference |
  | `/own/none-so-far` | not reconciled, no change drawn, a unit recorded no change, and **no landed unit is missing** | `None so far:` the units `recorded no change to the initiative's impact.` |
  | `/own/no-change` | a unit recorded no change, and the line above does not stand | `No change:` the units `recorded no change to the initiative's impact.` |
  | `/own/missing`, dashed | a landed unit is missing | `Not recorded yet:` the units `has landed, and its effect on the initiative's impact is not recorded.`, or for several `have landed, and their effect on the initiative's impact is not recorded.` |

  So `None so far` is said only from what units recorded, and never from the absence of a record.
- **The units reconciled with no change**, `/units/none`: `Reconciled with no change from the planned impact:` and the units
  whose entry has the basis `as-built` and no change drawn.
- An issue's board, planned and with no change, has the state's line alone.

**Its Legends**: `systems` over the systems of the Rows and of the changes, with the entry `apart`, a Box in the tone
neutral, `an impact change of no single system: the impact as a whole, or a party outside this repository's systems`, where
such a Card stands; `reconciliation`, the state drawn, by its look and its meaning, and, where the line `/own/missing`
stands, a dashed Box, `a landed unit whose effect on the impact is not recorded yet`; the others stand in `legends.js`.

**The inspector's entry of a state's statements**, `statementEntries(board)`, per state that has a Pill: `subject`
`statements:<state>`, `text` `<n> statements <word>` (`1 statement …`), below `about/statements/<state>`:

| Key | What |
|---|---|
| `/state` | a line of the state's Pill and the caption of its meaning |
| `/count` | Text `<n> of the <N> statements the As built Cells record, in <r> Rows.`, each noun by its count |
| `/row/<Row id>` | per Row that has one, in the order of the Rows, a Group of the Row's name, which chooses it, and its statements of that state, `/row/<Row id>/<i>`, a line of the number `<i>.` where the verdict's list is numbered, the prose and the § Chip, `<i>` the statement's place among all of its Row |

#### Who feels it

`who.js`, `whoFeelsIt(board)` → the Tab `tab/as-built/who` (`:3885-3946`): the `downstream` entries of the consequences on an
Orbit round the change, by the kind of party each is.

| Element | Key | When |
|---|---|---|
| Card, text `No downstream impact recorded yet.`, its Text `/words` `Filled from consequences.md when the plan is accepted, as Consequences is.` | `who/none` | no consequences recorded: then nothing else |
| Card, text `No downstream entry recorded.`; `/words` the data's `none` as prose; `/source` the Text `Source` and the reference, or `not stated` | `who/none` | recorded, with no downstream entry: then nothing else |
| Text `Each party Orbit is a kind of party further from the change.` | `who/lede` | an entry stands, as do all below |
| prose of `summary` | `who/summary` | |
| a Group placed as a grid of 2 | `who/board` | the two Groups below |
| Legends | `who/legend/<name>` | `parties`, `compatibilities`, `systems`, `effects`, `needs`, `release` |

The Group `who/reach`: the Orbit; the caption `who/tracks`, `From the change outwards: systems; published artifacts;
repositories, consumers, operators.`, since a Group has no words of its own; and, with a release, the Group `who/release` of
its Badge (below) and its note as prose. The Group `who/list`: a Row per entry, then `who/needs`.

- **The Orbit** `who/orbit`, its text `#<issue>`, holds **three Groups on every board**, `who/orbit/systems`,
  `who/orbit/artifacts` and `who/orbit/others`, an empty one with no children, so that a track is the same one on every
  board. An entry stands on the first by the kind `system`, on the second by `artifact`, and on the third by `repository`,
  `consumer`, `operator` and by a kind that is left out or that no table knows.
- **An entry's Chip**, `who/orbit/<track>/<n>`: its text its number in the data's list, **the same on every track**; its tone
  its compatibility's, else its system's, else neutral; it chooses `consequence:downstream/<n>`.
- **Its Row**, `who/list/<n>`: text `<n> · <name>`, the same tone and the same choice; its Cells `Kind`, a Tag by
  `PARTY_KINDS`; `Effect`, the effect's Pill, and before it the Pill of its compatibility where the effect's own does not
  have that tone; `What it is`, its summary as prose.
- **`who/needs`**, headed `What each must do`, where an `adaptation` stands: per entry a line `/<n>` of the need's Pill, the
  Text `<name>.` and the summary as prose.

**The release's Badge**, one form wherever the board draws it, `releaseBadge(key, release)` of `consequences.js`: a Badge,
text `version · <releaseWords>`.

**Its Legends**: `parties`: a round Box, `the change, at the centre`; words alone, `a party Orbit: one kind of party, further
from the change outwards`. `compatibilities`: per tone drawn, a Box: critical `breaking: a consumer breaks unless it adapts`,
warning `worth noting: a deprecation or other non-breaking change`; and, per Pill drawn, its look and `the entry's
compatibility, where its effect does not say so`. `systems`, over the entries that are compatible, `none` as `outside this
repository's systems`. `effects`, `needs` and `release`, as on Consequences.

#### Consequences

`consequences.js`, `consequencesTab(board)` → the Tab `tab/as-built/consequences` (`:3767-3883`): what the change does to
those outside it, as best known now.

| Element | Key | When |
|---|---|---|
| Text `The change's impact as best known now. How it differed from the plan is under Final state.` | `consequences/lede` | always |
| a line: the release's Badge `/release`, its `note` as prose `/note`, the facts `source` and `detail` | `consequences/head` | each where it stands |
| prose of `summary` | `consequences/summary` | |
| the box of words, a Card | `consequences/none` | the four cases below |
| a Panel per section | `consequences/<section>` | consequences are recorded |
| a Panel of the units | `consequences/units` | a tracking board, whether consequences are recorded or not |
| Legends | `consequences/legend/<name>` | `compatibilities`, `systems`, `effects`, `needs`, `changes`, `release`, `tiers`, `dumps`, `seams`, `merges` |

**The box of words**:

| When | Its text | What it holds |
|---|---|---|
| nothing is recorded | `No downstream impact recorded yet.` | Text `/source`: `Source: nothing written so far (the run is at <stepTitle>).`, the bracket only where the run is at a step; Text `/words`: `This Tab is filled from consequences.md, and plan.md where it states API or migration facts, when the plan is accepted, and reconciled from final-implementation.md at the landing.` |
| the data says there is none (`none`), no version moves (`movesNothing`), or the four lists are empty | `No downstream impact recorded.` | `/none`, the data's words as prose; `/version`, where `movesNothing`, `No downstream effect, so no version moves: a version moves only when a consumer of a published artifact would see a difference.`; `/source`, the Text `Source:` and the reference, or `not stated` |

**The sections**, by `SECTIONS` and in its order, each a Panel whose text is `<title> · <count>`, whose first child is the
caption `/question`, and which holds a Card per entry, or **where it is empty the Text `/none`, `None recorded.`**, never
left out:

| Section | Title | Question |
|---|---|---|
| `downstream` | `Downstream effects` | `Who or what downstream is affected: consumers, other systems and repositories, published artifacts.` |
| `adaptation` | `Adaptation requirements` | `What a consumer or another system must change to adopt it.` |
| `api` | `API changes` | `Public surface added, changed, deprecated or removed, with its stability tier where known.` Before its Cards stand [the ABI dumps](#the-abi-dumps) or [the classes after each unit's merge](#the-classes-after-each-units-merge) |
| `conversion` | `Conversion steps` | `The ordered migration steps a consumer follows.` |

**An entry's Card**, `consequences/<section>/<n>`: its text its name; its tone critical for a breaking entry, warning for a
notable one, else its system's, else neutral; it chooses `consequence:<section>/<n>`. Its line `/line` is
`entryPills(key, weighed, board)`, which the inspector's entry draws too; the board gives the release, by which a removal is
read, and the new interface that an entry names:

1. the Pill of its compatibility, **only where none of its own Pills has that tone**: a raised entry, a step, a unit;
2. of a `downstream` entry the Tag of its kind and the Pill of its effect; of an `adaptation` the Pill of its need,
   `breaking` where the entry is, for one that is required; of an `api` entry the Pill of its change and the two Badges of
   its tiers;
3. on a red or yellow Card, its system as a Tag, or the Tag `outside the repository's systems`; a step of the conversion has
   no system and no such Tag.

A removal that no released version had is drawn by `API_CHANGES.unreleased`; raised by `compat`, it keeps that look and the
Pill of its compatibility says the rest. **The tiers** (`tierBadges(key, entry)`): the Badge `/call`, `call · <TIERS, or
"not stated ?">`, and the Badge `/implement`, `implement · <EXTEND_TIERS, or "not stated ?">`, which carries the `subject`
of the new interface that its entry names, where there is one. Below the line: `/text`, its `summary` as prose, of a step
its `what`; `/link`, the fact `detail`.

**The units**, on a tracking board: the Panel's text `Units · <n> of <m> recorded`, its question `Each unit's own impact in
a sentence or two; its board holds the rest.`; a Card `/unit/<Row id>` per unit, text `<n>. <slug, else the Row's id>`, its
tone by `compat` alone, else its system's; it chooses the unit. It holds the line `/line` of the Pill of its compatibility,
the Badge of its release with `short` words, left out without a known bump, and on a red or yellow Card its system's Tag, or
`outside the repository's systems` where it has none;
`/text`, its summary as prose, or, with no entry, the Text `Not recorded yet: summarised from the unit's own impact once its
plan is accepted.`; the fact `versions`, the unit's `versions`; the fact `detail`. With no unit, the Text `/none`: `No units
yet: they appear when the architecture is signed off.`

**Its Legends**, each of exactly what was drawn: `compatibilities` as in Who feels it, with `the card's compatibility, where
no mark on it says so` for the Pill and, words alone, `a red or yellow card names its system as a Tag` where one stands, and
before it `a system's colour: nothing breaks, nothing to note;` where a compatible Card stands too; `systems`, `none` as
`outside this repository's systems`; `effects`, `needs` (`what a consumer must change`, then a colon and the meaning where
the look has one, on Who feels it too) and `changes`, by their tables; `release`, words alone, `version · …, the release
this change takes` and, for each mark drawn on any Badge, `; new, unreleased: the artifact has no release yet, so no
existing version moves`, `; nothing published: the change touches no published artifact, so no version moves`, `; rides …,
unreleased: the change lands into the version named, already set and not yet released, and is released with it, so no
version moves`, `; first release, …: the change made the artifact's first release, at the version named, so there was no
earlier version to move`; `tiers`, words alone, `call · … and implement · …, its stability tiers, to call it and to
implement or subclass it, as its API entry records them`, `; closed: nothing can implement it` and `; not stated ?: none
recorded` where drawn.

**The inspector's entry of an entry**, `consequenceEntries(board)`, for each entry of the four sections: `subject`
`consequence:<section>/<n>`, `text` its name; below `about/consequence/<section>/<n>`: the caption `/section`, the section's
title; `/line`, `entryPills`; `/text`, prose; the fact `system`, its system's name in its colour, else `outside this
repository's systems`, left out for a step; the facts `source`, of the consequences, and `detail`; and `/changes`, headed
`Changed since the plan`, the changes that name it, each by `changeLines`.

**A unit's own**, `unitConsequence(key, row, board)`, in its Row's entry on a tracking board that records consequences, a
Disclosure `Its consequences`: its summary, or `Not recorded yet.`; the fact `version`, `releaseWords` in full; the fact
`versions in the architecture`, the unit's `versions`; the facts `source` and `detail`.

##### The ABI dumps

`dumps.js`, `dumpsPart(key, board)`, `<key>` `consequences/dumps` (`:4168-4288`), on an issue's board that records
consequences:

| When | What |
|---|---|
| no record, and the board has landed | Text `/none`: `The ABI dumps' change is not recorded on this board.` Before the landing, nothing |
| an empty list | Text `/none`: `No ABI dump in this repository: no figure to draw and nothing for the check to compare.` |
| no dump changed | a Card `/card`, text `The ABI dumps`: the sentences of what moved and what did not change, `/moved` and `/same`; `/read`, where they were read; and `/check`, the check `kept` |
| one changed | the line `/lede`: `The ABI dumps compared: what the public surface gained and lost.`, then where they were read; a Card per changed dump; then `/moved`, `/same` and `/other` |

- **Where they were read**: ` Read from the dumps at the base <base> and at the merge <merge>.`, only with both, each a
  CodeLabel.
- **What stands of the dumps that did not change**: `/moved`, for the classes that only moved between two of them, said
  once, from the dump they moved into: `Moved to another module, no declaration changed: <n> classes from <path> to
  <path>.`, several joined by `; `; `/same`, for those with no move: `<n> other dumps did not change: <path> <n> classes, …;
  nothing added or removed.` (`1 other dump`), or, where none changed and none moved, `The dumps did not change: …`. A move
  into a changed dump is said by that dump's Card alone, and so is one from a changed dump. A move that names no other dump
  is said all the same, `<n> classes to <path>`.
- `/other`: `Named by an added entry, not a new class in the dump:` and the types, each once, `/other/type/<keyPart>`: those
  an `added` entry of another tier than `internal` names that no changed dump lists as new.

**A changed dump's Card**, `<key>/dump/<keyPart of its path>`, or `<key>/dump-at/<n>` with no path; its text the path, else
`Dump <n>`, `<n>` its place in the data's list from 1:

| Key | What |
|---|---|
| `/figures` | a line of three Texts: `<before> → <after> lines`; `<before> → <after> classes (+<added> −<removed>)`; `<before> → <after> members (+<added> −<removed>)`. Each is as the data counts it, two classes of one name as two; a count that is left out is 0 and is drawn as 0 |
| `/moved` | `<n> classes moved in from <path>, <n> classes moved out to <path>: not counted as added or removed.` A move that names no other dump ends at `moved in` or `moved out` |
| `/bar` | a Bar of its members: `/bar/base`, the members at the base **with what moved in, without what moved out**, less those removed, neutral, `<n> at the base`; `/bar/removed`, critical, `<n> removed`; `/bar/added`, good, `<n> added`. A part of 0 is left out, and with none no Bar stands |
| `/kinds` | `New classes: 2 interfaces · 1 final class.`, by `addedKinds` in the order interface, abstract class, open class, final class, annotation class, nested class, a count of 0 left out |
| `/check` | the check's Pill and its sentence |
| `/named` | `Named by an entry: <k> of the <n> new top-level types`, ` (and <n> file facades for top-level functions)`, `.`, and ` Not named by any entry:` with the types, each a CodeLabel `/named/type/<keyPart>` |
| `/seams` | headed `New interfaces and abstract classes`: a Row per one, below |

- **A class that moved is neither added nor removed.** `moved.in` and `moved.out` count in classes and members.
- **The check** (`DUMP_CHECKS`): `kept` with no class and no member removed, `No class or member the dump held at the base
  is gone.`; else `The dump lost <n> classes and <n> members` and, `recorded`, `; an API entry records a removal or a
  breaking change.` **where any `api` entry of the board is a removal or is breaking**, whether or not it names the class,
  since an entry names a surface and not its members; `unrecorded`, `, and no API entry records a removal or a breaking
  change.`
- **The new types**: the names of `classes.added` with no `$` are top-level, **each name once**; those that end in `Kt` are
  file facades, the others types. **What an entry names** (`namesIn(entry)`): of each code span of its `surface`, text
  between two backticks, the first name, `/^([A-Z][A-Za-z0-9_]*)/`.
- **A new interface or abstract class**, a Row `<card>/seams/seam/<keyPart of its name>`: its text its name; its tone the
  system's of its API entry; it chooses `seam:<dump>/<name>`. **Its API entry** is the first `added` entry that names it,
  else the first that is no removal. Its Cells:

  | Cell | What |
  |---|---|
  | `Supplied implementations` | a CodeLabel per implementation, a nested one as `.Name` under its interface, with the Tag `new` where the change added it; else `none supplied` |
  | `What it is` | Text `<kind> · <n> members`; `tierBadges` of its entry; the opt-in gate its entry names, a CodeLabel; the caption `⚠ gap: …` |
  | `Taken by` | a CodeLabel per member that takes it, and per one that returns it, `<name> ↩`; with neither, `no member of the dump takes it` |

  **The gate** is the first code span of its entry's `summary` that begins `@SubclassOptInRequired(` or `@OptIn(`. **The
  gap** is what the dump cannot show: with a gate `the dump does not record this gate`; with no entry `no API entry names
  it, so its tiers are not stated`; with an `extendTier` `experimental` or `supported-extension` and no gate `the dump does
  not record an opt-in gate, and its entry names none`; else none.

**Its Legends**: `dumps`: a Box per part of a Bar drawn, `members at the base`, `members added`, `members removed`, and the
checks drawn; `seams`: words alone, `a supplied implementation, a nested one as .Name; new: the change added it`, `↩ a
member that returns it`, `the opt-in gate its API entry names`, `⚠ gap: what the dump cannot show`, and a Box in the tone
neutral, `no API entry with a system names it`, each where drawn.

**The inspector's entry of an interface**, `seamEntries(board)`: `subject` `seam:<dump>/<name>`, `text` its name; below
`about/seam/<path>/<name>`, or `about/seam-at/<n>/<name>` in a dump with no path: `/line`, `tierBadges`; `/words`,
`<Kind> new in <path>, with <n> members in the dump.`; headed `Supplied implementations`, `Taken by` and `Returned by`,
the names in full, ` (new)` after one the change added, `none in the dump` and `no member of the dump takes it` where
empty; headed `Its opt-in gate`: the gate and `, as its API entry names it; the dump does not record it`, else `the dump
records none`, `, and its API entry names none` where it has one; headed `Its API entry`: the entry's name, which
chooses it, else `no API entry names it`; and where the dumps were read.

##### The classes after each unit's merge

`dumps.js`, `mergesPart(key, board)`, `<key>` `consequences/merges` (`:4289-4365`), on a tracking board, **only where the
merges of two units or more changed a dump**. It draws the units whose `dump` stands with a `dumps` of 1 or more, in landing
order, the Rows' own:

| Key | What |
|---|---|
| `/lede` | `The classes in the ABI dumps after each unit's merge, in landing order: <c> of <n> units drawn changed a dump.` |
| `/unit/<Row id>` | a Row, its text the unit by its number and its name, its tone its system's; it chooses the unit |
| `/missing` | the line `Not drawn:` of what is not: `/unrecorded`, `not recorded for`, and the Chips of the landed units with no figure; `/without`, `no ABI dump at the merge of`, and those of the units whose `dumps` is 0; `/to-land`, `<n> units still to land`, those that have not landed and are neither dropped, deferred nor left for later. A unit's Chip is `/unit/<Row id>` |

A unit's Cells: `Classes`, Text `<before> → <after>`, or `<after>` where its merge changed no dump; `Its merge`, Text
`+<added> −<removed>`, or `the dumps did not change`; `Against the others`, a Bar on **one scale over every unit drawn**, as
the dump's own Bar has its parts: `/bar/base` neutral, the classes at its base less those removed; `/bar/removed` critical;
`/bar/added` good; and `/bar/rest`, in the tone `background`, what the longest Bar leaves over, left out for the longest. **A
break is said**: where a unit's classes at its base differ from those after the unit before it, the caption `/break`, `<n>
at its base, <m> after the unit before it: something else changed the dumps between them`, stands in its Cell `Classes`. No
figure is projected: each is the count recorded at that merge.

**Its Legend**, `merges`: a Box per part drawn (`classes at the unit's base`, `classes its merge added`, `classes its merge
removed`), and words alone, `one scale over all the units, the longest setting it`.

#### How it was built

`how-built.js`, `howItWasBuilt(board)` → the Tab `tab/as-built/how-built` on an issue's board alone (`:4615-4754`): each Row
against the implementation stages that built it, and under them the lines the change touched, folder by folder. A tracking
board has no such Tab: its units' stages and lines are on their own boards.

| Element | Key | When |
|---|---|---|
| Text `Each Row against the implementation stages that build it.` | `how-built/lede` | always |
| a line of three Texts | `how-built/facts` | a stage is recorded |
| the Rows by stage, a Group | `how-built/rows` | a stage is recorded |
| Text, one of the four sentences below | `how-built/none` | none is |
| the Legends of the two above | `how-built/legend/<name>` | `systems`, `stages`, `states`, `marks`, `matrix` |
| the lines by folder, a Panel | `how-built/lines` | always, with its own words where nothing is recorded |

**The stages** are the run's `stages`, in their order. **A stage's identity** is its id, else `at/<n>`; what names it on the
board is its id, else its number `<n>`. **A stage's look** is `stageLook(stage, false)`, and, where the run has landed or was
stopped and the stage is at work or to come, `STAGE_ENDS.stopped`: `not finished when the run ended`.

**The facts**: `/size`, `<n> stages × <m> Rows` (each noun by its count); `/several`, `<k> Rows built across two stages or
more`; `/none`, `<k> Rows to be built that no stage names`, or `every Row to be built is named by a stage`. **A Row to be
built** is one that is no unit, that the verdict does not leave for later (`isLeftForLater`) and that is neither `dropped`
nor `deferred`; the count of those no stage names counts them alone, and never a Row that is left.

**The Rows by stage**, below `how-built/rows`:

- `how-built/head`, a Row, text `Row`: per stage a Cell `how-built/head/stage/<identity>`, its text what names the stage; in
  it `/name`, a caption of its name, and `/line`, the Tag of its kind (`check`, `work`, none for any other) and the Pill of
  its look; the stage at work carries `marksOf`, `held` while the run waits, else `active`; it chooses `stage:<identity>`.
- per group (`groupsOf`) with a name, the Text `how-built/group/<keyPart of the name>`, role `heading`, `<name> · <n> Rows`.
- per Row, `how-built/row/<Row id>`: its text its name, its tone its system's; it chooses the Row. It holds **a Cell for
  each stage that touches it, and for no other**: `…/stage/<identity>`, its text what names the stage, its tone and its
  dashes the look's, its child the look's Pill, the marks of the stage at work; it chooses `cell:<Row id>/<identity>` with
  the Row's key and the stage's. A stage touches a Row whose id stands in its `rows`; an id no Row has is passed over. Last
  the Cell `…/end`, text `As built`: the Pill of the Row's state (`rowState`), and the caption `<n> stages`; with none, for
  a Row to be built the Tag `no stage`, for one left for later the Tag `left for later`, for any other nothing.

A renderer sets the Cells of one stage under its head by the text both carry.

**With no stage recorded**, by whether the branch is cut and whether the run is over:

| The branch | The run | The sentence |
|---|---|---|
| not cut | goes on | `The stages arrive with the plan's stage table when the branch is cut; each Row is then drawn against them here.` |
| not cut | stopped | `The run ended before its branch was cut, so no stage was recorded to draw the Rows against.` |
| cut | goes on | `No implementation stage is recorded yet: the run's stages reach the board with its stage reports, and each Row is then drawn against them here.` |
| either, any other | landed or stopped | `No implementation stage is recorded on this board, so there is nothing to draw the Rows against: its run recorded none (a board from before stages were recorded, or a plan with no stages).` |

**The branch is cut** where the board names a `branch`, where the step the run stands at (`standing.step`) is
`implementation` or stands after it in `STEP_ORDER`, or where the history holds a visit to `implementation`.

**Its Legends**: `systems` over the Rows' systems; `stages`, `STAGE_STATES` drawn with `done` as `a work stage finished (a
check with no result recorded reads so too)`, `current` as `the stage at work now`, or `the stage at work, paused while the
run waits on you`, and `STAGE_ENDS`; `states`; `marks`, the FullPulse or the Ring on a stage's Cells, `a stage's column in a
FullPulse: its stage at work now`, `a stage's column, the Ring alone: its stage at work, paused while the run waits on you`;
`matrix`, head `The Rows against the stages`, words alone: `no Cell of a stage in a Row: the stage does not touch it`; `<n>
stages, how many touch the Row`; and, where drawn, `no stage, a Row to be built that no stage names` and `left for later, a
Row its verdict leaves as is`.

**The inspector's entries.** `stageEntries(board)`, per stage: `subject` `stage:<identity>`, `text` `titleWords` of its
name, else `Stage <what names it>`; below `about/stage/<identity>`: `/line`, the Label `Stage <…>`, the Tag of its kind, its
look's Pill; headed `What it establishes`, its `brief`; `At its end`, its `report`, of a done one; the facts `started` and
`finished`, the second `time not recorded` for a done stage recorded late; the fact `in the plan`, its `ref`; and headed
`Touched`, `Will touch` or `Touches <n> Rows`, by whether it is done, to come or at work: per Row the Pill of its state and
its name, which chooses it, an id no Row has as it is, or `No Row named.`

`cellEntries(board)`, per Cell drawn: `subject` `cell:<Row id>/<identity>`, `text` `<the Row's name> · stage <…>`; below
`about/cell/<Row id>/<identity>`: the Pill; the Text `/words`: `Stage <…> worked on this Row and is finished.`, `Stage <…>,
a check, covered this Row and passed.`, `… and failed.`, `Stage <…> is working on this Row now.`, `Stage <…> was working on
this Row when the run stopped to wait on you.`, `Stage <…> will work on this Row.`, `Stage <…> was to work on this Row; it
was not finished when the run ended.`, by its look; a line of the stage's name, which chooses the stage; and a line of the
Row's state and its name, which chooses the Row.

**A Row's entry gains** `stagesPart(key, row, board)`, on an issue's board, the Disclosure `Its stages · <n>`: a line per
stage that touches it, the Pill and the stage's name, which chooses it; with none, the sentence of the table above where no
stage is recorded; else, for a Row to be built, `No stage names this Row: it is to be built, and the stage list does not say
where.`; for one left for later, `Left for later: its verdict leaves it as is.`; for any other, `Not built here: <the
state's meaning>.`

##### The lines by folder

`footprint.js` derives, `folders.js` draws: `foldersPart(key, board)`, `<key>` `how-built/lines` (`:4755-4914`), a Panel,
text `The lines this change touched`.

**What is derived.** `linesOf(model, refs)` → `Lined`, or `undefined` on a tracking board and with no record:

```js
Lined   { record: Footprint, root: Folder, folders: ReadonlyMap<string, Folder>, files: ChangedFile[],
          reach: ReadonlyMap<string, Reached[]> }
Reached { reference: string, how: "linked test class" | "gap evidence", file?: string, folder?: string, changed: boolean }
Shown   { folder: Folder, label: string, lines: number, own: number, folders: Shown[] }
```

- **The kinds of file**, `FILE_KINDS`, in this order with their words: `code` "code", `tests` "tests", `dump` "ABI dumps",
  `build` "build files", `documents` "documents", `boards` "generated boards". `COUNTED` is all but the last. A kind no table
  knows is counted nowhere.
- **`root`** is the repository: its folders are the record's `tree`, **each path once over the whole of it**, the first
  counting, a folder before those it holds; a later one is left out with what it holds. **The files at the repository's
  root** are a folder of their own, path `./`, name `files at the root`: the totals less the sum of the top folders, in
  files, in lines added and removed and in each kind's lines, none below 0; it stands where a file is left and the record
  names no folder of that path. It is taken from no list, since the record names only the largest files.
- **`countedIn(folder, kinds)`** is the sum of its lines of those kinds. **What a folder's own files changed** is that less
  the same of its folders, and 0 where that is below 0.
- **`foldersIn(folder, kinds)`** → its folders that hold a line of the kinds, as `Shown`, **by their lines, the most first,
  those of the same count by the code units of the path**. **A folder that holds exactly one folder with a line of the
  kinds, and of the same count, is drawn as one with it**, by both names, and so on down: `label` is its path below the
  folder it stands in, then the name of the one it holds. A folder that holds one such folder of fewer lines has files of
  its own that changed, and stands by itself.
- **`folderTone(folder, kinds, model)`**: where a line of code, tests or ABI dumps among the kinds changed in it, its
  system's tone (`systemTone`) where one system of the board owns it and has a colour, `plain` for Internal Tooling among
  them, else `strong-neutral`, for several systems or one with no colour on this board; `neutral` for documents, build files
  and generated boards alone.

**What is drawn**, with a record:

| Key | What |
|---|---|
| `/lede` | Text `Where this change landed in the repository: each folder by the lines changed under it.` |
| `/facts` | a line: `/files`, `<n> files changed`; `/lines`, `+<added> −<removed> lines`; `/drawn`, `drawn: <n> lines of the kinds counted` |
| `/note` | where no file of code, tests, ABI dumps or build files changed: `No code, tests, ABI dump or build file changed in this repository: this change landed documents and boards only.` |
| `/kinds` | a line: per kind the record counts, `/kinds/<kind>`, a fact, its label the kind's word, its Text `<n> files · <n> lines` |
| `/generated` | a Switch, off, text `Count the generated boards too`: `offChildren` the side `<key>/without` over `COUNTED`, `onChildren` the side `<key>/with` over every kind |
| `/rows` | a line `Rows whose files are found here (<k> of <n>):` and the name of each, which chooses the Row; none with none |
| `/legend/<name>` | `systems`, `lines` |

`/drawn` is the count of the side that shows first, without the generated boards.

**A side**, a Group: the ShareBar `/bar` of the top folders; per folder of them its Disclosure or its line; `/files`. Where
no line of its kinds changed, the Text `/none`, `No line of the kinds counted here changed.`, in place of all three.

- **A ShareBar**, `<at>/bar`, per level: a part `<at>/bar/folder/<keyPart of the path>` per folder shown, its value its
  lines, its text `<label>: <n> lines`, its tone `folderTone`; then, where the folder's own files changed any, the part
  `<at>/bar/own`, in the tone `background`, its text `its own files: <n> lines`. Without it the parts would be shares of
  less than the folder. At the top the files at the root are a folder among the others.
- **A folder with a folder shown in it**, the Disclosure `<side>/folder/<keyPart of the path>`, closed, text `<label> · <n>
  lines`: `/chip`, a Chip of its path, which chooses `folder:<path>` and the Rows it reaches; its ShareBar; and its folders,
  each the same again, down the levels the record keeps. **A folder with none** is a line under the same key: its Chip, and
  the Text `<n> lines`.
- **The largest files**, the Disclosure `<side>/files`, closed, text `The largest files · <n> of the kinds counted`, or `The
  files · <n> of the kinds counted` where the record sums none: the caption `/rest`, `of the <N> largest; the other <n>
  files, +<added> −<removed> lines, summed in their folders`, or `every file of the change is named`; and per file a Row
  `<side>/file/<keyPart of the path>`, its text the path, its Cells `Kind` and `Lines`, `+<added> −<removed>`, or `binary`
  where the record counts none. It chooses `file:<path>`, the deepest folder the record keeps that holds it, and the Rows it
  reaches.

**The generated boards are out of every sum of the side without them**: of each folder's lines at every level, of its own
files', of which folder is one with the one it holds, of the order, and of the list of files.

**With no record**, Text `/none`: on a board that has landed, `Not recorded: the lines this change touched, folder by
folder, were not read at its landing.`; before the landing, `The lines this change touches, folder by folder, are read from
git when it lands.`; on one that was stopped, the first, since none will be read. The template draws nothing on a stopped
board.

**A Row's files in the change** (`:4804-4824`), `reach`, by the Row's id, a Row with none left out. **The references of a
Row** are the paths of the test classes of the board whose `rows` name it, `linked test class`, and those its gap's evidence
names, `gap evidence`, each reference of a kind once. **Evidence** gives, of each entry, what stands before its first dash
between white space (`—`, `–` or `-`), cut at each `;`, of each piece the first word, without what follows its last `:` and
holds no `/`, and without a leading `./`; it is a reference where it does not begin with `#`, ends in a point and letters or
digits, and has no `http` scheme. A reference is found by the first of these that holds:

1. **the same path** as one of the largest files: the reference as it is written;
2. the same path **from the board's own folder**: the reference below `docs/plans/<folder>`, where it does not begin with it;
3. **the same name with the reference's folders in order** along the file's path, a folder `...`, `…` or `.`
   standing for any: every file that has it;
4. **a bare name only where one file alone carries it**;
5. else, for a class the change added or amended and for evidence, **the deepest folder the record keeps** whose path begins
   the reference, as it is written, where a bare name is in none, and then from the board's folder;
6. else nothing: **a class that is only relevant and is not among the largest files is left out**, since it was run and not
   changed.

`changed` says that a class was added or amended, or that a file was found. **`rowsAt(lines, path)`** → the Rows a folder or
a file reaches: a file's, those whose reference found it; a folder's, those with a file below it, or a folder below it or
above it; the root's own, those with a file that has no folder. They stand in the order of the board's Rows.

**Its Legends**: `systems`, the systems' colours drawn; `lines`, head `Lines by folder`: a Box in `strong-neutral`, `code,
tests or ABI dumps of several systems, or of a system with no colour on this board`; in `neutral`, `documents, build files
and generated boards only: no system colour`; in `background`, `a folder's own files: what its folders leave of it`, each
where drawn; words alone, `a part: the lines changed under the folder, added plus removed, of the kinds counted; a folder
that holds one folder alone is drawn as one with it`; and, with a `merge`, `read with git at the landing, the merge against
its first parent (<base, or "no parent"> → <merge>); folders kept four levels below the repository's root, the largest files
by name`.

**The inspector's entries**, `folderEntries(board)`, each once: each folder some side draws, each file it lists, and each
folder and file that a listed file or a line of a Row's entry chooses, though no side draws it: a folder drawn as one with
the one it holds, or a file of a kind that no table knows. **A
folder**: `subject` `folder:<path>`, `text` the path, or `Files at the root`; below `about/folder/<keyPart>`: `/size`, `<n>
files · +<added> −<removed> lines`; headed `Lines by kind`, a line per kind it has, `<word>: <n>`; the fact `systems`: the
system's name in its colour; `<n> systems` for several; `one system, and files outside every system's paths` where the
record counts one and names none; else `none: outside every system's paths`; and headed `Rows it reaches`, their names, or
`none found`. **A file**: `subject` `file:<path>`, `text` its path; `/size`, `+<added> −<removed> lines · <kind>`, or `a
binary file: no lines counted · <kind>`; the fact `system`; the Rows. For a folder drawn as one with the one it holds, the
entry and the Chip are of the innermost, whose lines they are.

**A Row's entry gains** `rowFilesPart(key, row, board)`, the Disclosure `Its files in the change · <n>`, left out for a Row
that reaches none: per reference a line of the caption `<how>`, a CodeLabel of the reference, and `a file among the
largest:` with the file's path, which chooses it, or `under <folder>, a folder this change touched`, the folder choosing
itself, with `; the class is one the change added or amended` where it is.

### The Tab Tests

`tests-tab.js`, `testsTab(board)` → the Tab `tab/tests`, text `Tests` (`:3587-3697`, `:4915-4982`): the test classes by what
the change did to them, by test set and by Row.

#### What is derived of a class

`classes.js`, `classesOf(model)` → `{ added, amended, relevant: Classed[], each: Classed[] }`. On an issue's board the
classes are its own; on a tracking board its units', in the order of the Rows, and the board's own `tests` are not drawn, as
on the template.

```js
Classed { list: "added" | "amended" | "relevant", item: TestClass, unit?: Row, set: TestSetName, short: string,
          folder?: string, outcome: "passed" | "failed" | "skipped" | "not-run", identity: string, linked: string[] }
```

- **`TEST_SETS`**, in the order they are drawn, each with its older code, its words and its tone: `gating` (`1`),
  `component` (`2`), `integration` (`3`), `deterministic` (`4a`), `e2e` (`4b`), `nonfunctional` (`4c`), `uat` (`5`), their
  words their names and their tones `test-set-<name>`; and `none`, `no test set`, neutral.
- **A class's set**, `setOf(item)`: its `testSet` where it is one of the names; else its `testLevel` where it is an older
  code; else the set its path names, or its name where it has no path, by
  `/(?:^|[./\\])testing[./\\](gating|…|uat)(?:[./\\]|$)/`; else `none`.
- **Its identity** is that of [Keys and selection](#keys-and-selection). Within one list a class stands once, the first.
  `each` holds every class once over the three lists, by its identity without the list, **in the first list that has it**,
  in the order added, amended, relevant: By Row counts from it.
- **Its short name**: of a name that is a file's, what follows its last `/`; of a qualified one, what follows its last `.`,
  where it begins with a small letter and holds no white space; else the name. **Its folder** is what stands before that, of
  a file's name its path's where the path is a file's too; none for a name with nothing before.
- **How it ended**, `outcomeOf(result)`: its `state` where it is `passed`, `failed`, `skipped` or `not-run`; else by its
  counts, `failed` over 0, then `passed` over 0, then `skipped` over 0; else `not-run`, and with no result.
  `outcomeWords(result)`: the look's word, and ` · <n> passed, <n> failed, <n> skipped`, each count over 0, left out where
  the one count over 0 is the state's own, and for `not-run`.
- **The worst of several**, `worstOf(classes)`: failed, not run, skipped, passed, the first that one of them has. A class
  with no result is worse than one that was skipped, since nothing says that it was looked at.
- **What it is linked to**, `linked`: on an issue's board the ids its `rows` name that a Row of the board has, each once; on
  a tracking board **its unit's Row, where it names any Row**, since the ids are those of the unit's own board.

#### The Tab

| Element | Key | What |
|---|---|---|
| Text | `tests/lede` | `What the change adds, amends and runs, by test set.`, on a tracking board `Every unit's tests, summed.` |
| Group | `tests/lists` | the Tabs below |

The Tabs of `tests/lists`: `tab/tests/by-row` "By Row", first, **only where a class is recorded**; then `tab/tests/added`
`Added <n>`, `tab/tests/amended` `Amended <n>`, `tab/tests/relevant` `Relevant <n>`, `tab/tests/other` `Other <n>`, `<n>`
the classes of each.

**On a tracking board** each of the four opens with `<list>/units`, a Group: per unit that records tests a line
`/unit/<Row id>`: its number, `<n>.`, its Chip and its name, which chooses the unit; the Text `<n> classes`; and a Pill per
result its classes have, in the table's order, `<n> <word>`; under Other, `<n> other classes`, or `not counted yet`. Then
one line `/rest` that names the others: `The other units record no tests yet:` and per unit `/rest/unit/<Row id>`, its Chip,
or its name with no issue; where no unit records any, `No unit records any tests yet:`. With no unit on the board, nothing.

**Added, Amended and Relevant**, `<list>` `tests/<added, amended, relevant>`: per set that has a class, in the sets' order,
a Group `<list>/set/<set>`: the Text `/head`, role `heading`, `<words> · <n> classes`, and ` · <n> tests` where a class
counts any; and a Card per class, `<list>/class/<identity>`, in the data's order. The Card's text is its short name, its
tone its set's; it chooses `test:<list>/<identity>`. Below its key:

| Key | What |
|---|---|
| `/result` | the Pill of `TEST_RESULTS`, its text `outcomeWords` |
| `/folder` | caption |
| `/facts` | a caption, joined by ` · `: its module; `<n> tests` (`0 tests` for a count of 0), or `tests not counted`; `stage <stage>`; `Quality Review <pass>` |
| `/note` | the result's note as prose |
| `/rows` | with a Row named, a line `verifies` and each: a Row of the board by its name, which chooses it; an id no Row has as it is; on a tracking board the name its unit's `rowNames` has, else the id, a Text alone, then `on its board` |
| `/unit` | on a tracking board, a line of the word `unit` and the unit by its number and its name, which chooses it |

**Other**, `tests/other`: per module, in the code units' order of the names, a Row `tests/other/module/<keyPart of the
module>`, on a tracking board `tests/other/unit/<Row id>/module/…` under the Text `tests/other/unit/<Row id>/name`, its unit
by its number and its name, which chooses it. Its text is the module; per set
that some module of the table has, in the sets' order, a Cell `…/set/<set>`, its text the set's words, its tone the set's,
its Text `<n>`, with ` (<n> tests)` where the data counts them, left out for a module with none; and the Cell `…/all`,
`All`, the sum of its classes. A set under a name no table knows counts under `no test set`, so that the Cells add up to the
sum. Then the Pill `tests/other/untouched` of `TEST_RESULTS.untouched`. Of a set that two entries of a module name, by its
name and by its older code, the name's counts.

**What stands where a list is empty**, the Text `<list>/none`; for Other, where nothing is counted:

| The run | The board | The sentence |
|---|---|---|
| goes on | an issue's | Added: `No test class added on the branch yet: Added grows with each implementation stage, from the branch's diff against its base.` Amended: `No existing test class changed on the branch yet: Amended grows with each implementation stage, from the same diff.` Relevant: `Nothing recorded yet: Relevant arrives with each review, the tests it ran beyond Added and Amended.` Other: `Not counted yet: every other test, per module and test set, is counted with the review.` |
| goes on | a tracking issue's | `None recorded on its units' boards yet.` |
| landed or stopped | an issue's that records tests | `None recorded for this change.` |
| landed or stopped | an issue's that records none | `No tests recorded on this board.` |
| landed or stopped | a tracking issue's | `None recorded on its units' boards.` |

Whether a board records tests is whether its `tests` block stands, and not whether a list of it does.

**By Row**, `tests/by-row` (`:4915-4982`), over `each`:

| Key | What |
|---|---|
| `/lede` | Text `Each Row against the test sets of the classes linked to it.`; on a tracking board `Each unit against the test sets of its classes linked to a Row.` |
| `/group/<keyPart>`, `/row/<Row id>` | with a linked class: the board's Rows by their groups, or its units; else the Text `/none`, `This board records no class linked to a Row, so every Row reads none linked.`, on a tracking board `No class recorded on the units' boards names one of their Rows, so no unit has a linked class.` |
| `/unlinked` | a Disclosure, closed, `<n> classes linked to no Row`: a line per class, its short name, which chooses it, the caption of its set, on a tracking board its unit, and, where it names a Row the board does not have, `names <ids>, not a Row of this board` |
| `/facts` | a line: `<n> classes recorded · <k> linked to a Row`; `Code Rows with a linked class: <k> of <n>`, over the Rows of the group `Code`, left out with none; on a tracking board `Units with a linked class: <k> of <n>` |

A Row's text is its name, a unit's its number and its name; its tone its system's; it chooses the Row. It holds, per set
that a linked class of the board has, in the sets' order, and only where one of its own does, a Cell `…/set/<set>`: its text
the set's words, its tone the set's; in it the Pill `/worst` of the worst latest result among them and the Text `/count`,
`<n> classes`, and ` · <n> tests` where one is counted; it chooses `tests:<Row id>/<set>`. Last the Cell `…/end`, `Linked`:
`<n> classes`; else `none linked`, or, for a unit whose board records no tests, `no tests recorded`: the two are told apart,
since the first says that nothing names it and the second that nothing is known.

**Its Legends**, in each of the Tabs, `<list>/legend/<name>`: in By Row first `systems`, over the systems of the Rows drawn,
`none` as `no system colour`, since a Row there stands in its system's tone; `sets`, an entry per set drawn, a Box in its
tone and its words; `results`, `TEST_RESULTS` drawn; and in By Row `linked`, words alone: `a Cell: the classes of that test
set linked to the Row, their tests, and the worst latest result among them` (`the unit's Rows` on a tracking board); `none
linked, no class names this Row: not a failed test, and nothing pending`; `no tests recorded, the unit's board records no
test class`, each where drawn.

**The inspector's entries.** `classEntries(board)`, per class of a list: `subject` `test:<list>/<identity>`, `text` its
short name; below `about/test/<list>/<identity>`: `/name`, a CodeLabel of its name in full; `/line`, the caption of the list
(`Added`, `Amended`, `Relevant`), a Label of its set in the set's tone, and its Pill; the facts `path` and `module`,
CodeLabels, `tests`, the count or `not counted`, `latest result`, `outcomeWords`, `Quality Review <pass>` and the moment;
its note as prose; headed `Board Rows it verifies`, as on its Card; the facts `stage` and `unit`.

`linkedEntries(board)`, per Cell of By Row: `subject` `tests:<Row id>/<set>`, `text` `<the Row's name> · <the set's words>`;
below `about/tests/<Row id>/<set>`: the Pill of the worst; the Text `<n> classes of this test set linked to this Row, <n>
tests in all; the state above is the worst latest result among them.` (`linked to a Row of the unit's board` on a tracking
board; `, <n> tests in all` left out where none of them counts its tests); and per class a line of its short name, which
chooses it by the list `each` has it in, its Pill, and the caption of its tests and its module.

**A Row's entry gains** `rowClassesPart(key, row, board)`, the Disclosure `Its test classes · <n>`: headed by each set that
has one, a line per class linked to it, its short name, which chooses it, and its Pill; with none, on a board that records a
class, `No test class names this Row.`

### The Tab Landing Order

`landing-order.js`, `landingOrderTab(board)` → the Tab `tab/landing-order`, text `Landing Order`, on a tracking board alone
(`:3948-3974`): the units by the earliest each can start, and what blocks each.

| Element | Key | What |
|---|---|---|
| Text | `landing-order/lede` | `Columns are the earliest a unit can start.` |
| Text | `landing-order/none` | with no unit, `noneWords(board)`, and nothing after it |
| Group | `landing-order/columns` | placed as a grid of as many columns as it has children: a Group `landing-order/column/<n>`, from 1, per column that holds a unit |
| Legends | `landing-order/legend/<name>` | `systems`, `states`, `runs`, `blocks`, `marks` |

**The units** are the Rows that have a `unit`, in the board's order. **What blocks one** is what `unitsNamed(unit.blockedBy,
board)` finds among them, itself left out; a blocker that is no unit of the board has no Card here and no Arrow, and stands
in the unit's entry under `depends on`, as today.

**A unit's column** is one after the furthest of its blockers' columns, the first for one with none. It is read by a walk
from each unit to its blockers that holds what it has found: a unit met again before its own column is known, which only a
loop brings, counts as standing in the first. A loop may so leave a column with no unit; such a column is left out, and the
numbers of the columns after it close up.

**A Card**, `landing-order/unit/<Row id>`: its text `<n> · <the unit's slug, else the Row's id>`, the number left out where
there is none; its tone its system's; dashed where its state's look is; it chooses the unit. Below its key:

| Key | What |
|---|---|
| `/issue` | `issueChip`, or the caption `not filed yet` |
| `/state` | `stateElement` |
| `/run` | `runState` of its mirror (`unitScope`), its Pill unmarked |
| `/reading` | with no mirror, where what is read of it says it is under way (`isReadGoing`), the caption `in <its repository>: <readingWords>` |
| `/next` | the Tag `UP NEXT`, for the unit up next |

**Its marks** are those of its work, then its Arrows. Of its work, on a board that has neither landed nor been stopped: for
a unit at work (`isAtWork`) `workMarks` of its mirror, or with none `active`, `held` while the board's own run waits; else
`next` for the unit up next. **Its Arrows**: one to the Card of each unit it blocks, in the order of the Rows, with a tone
of its own: `neutral` where the unit it goes from has landed (`isLandedState`), `warning` where it has not. A renderer draws
the way of an Arrow; the documents say between which Cards.

**Its Legends**: `systems`, over the units' systems, `none` as `no system colour`; `states`, `runs` and `marks`, those that
stand; and `blocks`, new, head `What blocks what`, each where such an Arrow is drawn: `landed`, a short Line in the tone
neutral with its head at the end, `an Arrow: from a unit to one it blocks; it has landed`; `open`, the same in the tone
warning, `an Arrow in this tone: its blocker has not landed`. The entry `charging` of `marks`, an Arrow to a Verdict being
written, is asked of the Arrows in the tone accent alone, so that it does not stand here.

**What waits on a unit**, `waitsPart(key, row, board)`, in the entry of each unit of a tracking board (`:4366-4509`), the
Disclosure `<key>`, text `What waits on it`:

| Key | What |
|---|---|
| `/words` | Text `<k> units wait on it, directly or through others; the longest chain is <K> waits.` (`1 unit waits on it`, `1 wait`); with none, `Nothing on this board waits on unit <n>.`, the Row's id for a missing number, and nothing after it |
| `/orbit` | `waitsOrbit` |
| `/list/…` | `waitsList` |
| `/loop` | where the waits form a loop, the caption `The waits recorded form a loop: a unit in it stands as far out as the loop allowed, not by a longest chain.` |
| `/legend` | `waitsLegend`, its centre in the words `at the centre: the unit whose waits are drawn` |

The nodes (`WaitNode`), one per unit of the board: `key` its selection key (`rowKey`), `identity` `unit/<Row
id>`, which no key of a track can be, `order` its number, else 0, and `waitsOn` the selection keys of its blockers. **Its
`label`** is `issueLabel` of its issue, so `#6` or `lib#5`; `u<n>` for one not filed yet, or its Row's id where it has no
number either. In the list its name is `<n> · <slug, else Row id> · <label>`, or with `not filed yet` in the label's place.
Its look is the first of these it is in:

| Name | Tone | Which units | Words of the Legend | Its state in the list |
|---|---|---|---|---|
| `landed` | good | `isLandedState` | `landed` | `landed` |
| `complete` | good | `complete` | `complete · not merged` | the same |
| `closed` | neutral | `dropped`, `deferred`, or left for later (`isLeftForLater`) | `not built in this plan: dropped, deferred or left for later` | the state's word, or `left for later` |
| `work` | accent | on a board neither landed nor stopped, `isUnitAtWork`, or in progress or partially built | `at work` | `at work`, or `at work · waiting on you` while its run or the board's own waits |
| `next` | accent, dashed | the unit up next | `up next · not started` | the same |
| `pending` | neutral, dashed | any other | `not started` | `not started` for `pending`; else the word of its state |

The template counts a unit whose data says `in-progress`, with no run that names it, as not started; here it is at work, as
the chain in the header draws it already, `in-progress` and `partially-built` both (`statusOf`, `chain.js:97`). On a board
that is over no unit is at work or up next.

### The Tab Run record

`record-tab.js`, `recordTab(board)` → the Tab `tab/record`, text `Run record`, on a tracking board (`:4983-5291`,
`:4510-4614`), or `undefined`. **It stands where one of its three parts has something to draw**: a landed unit has a run, or
a unit of one that is itself a tracking issue has a run that merged; a run has a timed visit; or a unit that the figure
counts has a filing day. Its children, in this order; the first gives nothing where no landed run stands and none is
missing, as on the work boards, and the other two always stand, each saying so in its own words where it has nothing:

1. `landedRunsOf({ groups, missing }, setting, place)`, the keys `record/…`;
2. `clockOf(groups, place, setting)`, the keys `clock/…`;
3. `flowOf(flowModel(items, boardDay), setting, place)`, the keys `flow/…`.

**The runs of the board**, `unitRuns(board)`, the same for the three displays, the inspector and the condition above:
first, in the order of the Rows, the `run` of each unit with an issue; and, where a unit's data has `runs`, the entries of
that list, in its order, as runs of that unit's own units. **An issue counts once, at its first place, a unit of this board
before any that only a list of `runs` names**: every key of the Tab holds an issue's identity, and two of one would clash. A
unit whose data has `runs` is a heading and never a run.

**The landed runs.** The units' own runs make the group `own`, its heading this issue with its title, its note `its units'
runs`: those of the units that have landed. A group `units/<Row id>` per unit with `runs`, its heading that unit's issue
with its Row's name, its note `a unit of #<issue> that is itself a tracking issue: its units' runs`: those of its `runs`
whose run has a time for its merge. An entry's `landed` is its run's `merged`; its `title` the Row's name, none for a run of
a unit's unit, of which the data has the number alone. **Within a group** the runs stand in the order they merged, one with
no time for it after them, in the board's order; **the groups** in the order of their first landing, one with no time last.
`missing` is the landed units with an issue and with neither a `run` nor `runs`, `unrecorded` the words `with no run record
mirrored on this board`. A group with no entry is left out.

**How a review reads here**, `lookOf`, by `resultOf(review, { route, over })` of `tiles.js`. It takes the review and the
route that answers it, in place of today's run, since a unit's record has no fixes of its own to look for one in; the Tile
of the board's own reviews hands it `routeOf(run, review.pass)`, and this display the review's own `route`, with `over` true
for the run of a unit that has landed and for one that merged. The look is `REVIEW_RESULTS`'s, `hasVerdict` false for
`running` and `none`. **The Legend's `verdicts`**: that table with the meaning `a review's result, by its Quality Review
number` for `pass`, `minor` and `other`, and for `none` `a review recorded as running on a landed run: no verdict on
record`; `unused` keeps its own entry of the shared Legend.

**The clock.** The group `own`, with no heading, holds every unit's own run, landed or not; the group `units/<Row id>` those
of a unit with `runs`, under the heading `<n>. #<issue> <the Row's name>`, the number left out where there is none. **An
item is open**, so that its active time reads ` so far`, while its run has no `merged` and the unit it is the run of has not
landed. It carries no `landed`: a run with no timed visit stands at its merge, and one with neither is counted by the shared
line of the runs not placed. The setting:

| Field | Value |
|---|---|
| `lede` | `Its units' runs on one clock, a bar each, a segment per visit; where no run was active the clock is cut for every bar alike.` |
| `none` | `No unit's run has a step time or a merge recorded yet: there is nothing to put on the clock.` |
| `opensOnMost` | `false` |

**The units filed and landed**, an item per unit with an issue, in the order of the Rows:

- `filed` and `landed` are `unit.dates.created` and `unit.dates.landed`; for a unit with no `dates` at all,
  `reading.created` and `reading.landed`;
- `isLanded` where its state says so (`isLandedState`) or `landed` has a day; `isClosed` where it is dropped, deferred or
  left for later, so that it is out of the figure and counted in its notes;
- its title is its Row's name, else its slug.

The setting: `key` `flow`; the frame `LARGE_FRAME`; `about` `about/day`; the shared `dayKey`; `kicker` `units on this board
· one day`; and

| Field | Value |
|---|---|
| `lede` | `The units on this board, filed and landed, day by day: the band between the two lines is the units still open.` |
| `none` | `No unit on this board has a filing date mirrored from the repository work board: there is nothing to draw yet.` |
| `words` | `one` `unit`; `opened` `the units on this board (issues on this board)`; `closed` `dropped, deferred or left for later` |
| `until(end)` | `no projection: the lines stop at the board's date, <day>` where `end` is the board's day; else `no projection: the lines stop at the last day recorded, <day>` |

**The board's day** is the latest day among its run's last update (`run.updated`), its run's start (`run.since`) and the
last updates of its units' mirrors (`unit.live.updated`) (`dataStamp`, `:5555`); with none of them the day of its landing
(`asBuilt.date`), and with that missing too, none. `flowModel` ends the lines on the last day recorded where that is later,
and the caption says which of the two it is. The work boards' caption names the board's date in both cases, which is #50's.

**The inspector.** `landedRunPart(key, row, board)`, in the entry of a unit that has a `run`: the Disclosure `Its run, as
its board records it`, which holds `runParts` with `isLanded` by the unit's state, `landed` the run's `merged`, and `isOpen`
and `lookOf` as above. `runEntries(board)`, for each run of a unit's unit that the Tab draws, one that merged or
has a timed visit: `subject` its issue's key, `text` its label; below `about/run/<identity>`: the caption `/kicker`, `a
landed run, read from its issue board`, or `a run, read from its issue board` for one with no merge; the line `/part-of`, `a
unit of` and the unit's Chip; and `runParts`. An issue that is a unit of this board has that unit's entry and none of these.
`dayEntries(board)`: the shared `dayEntry` for each day of the flow. Both give nothing where the Tab does not stand.

### The Context

`context.js`, `contextPanel(board)` → the Panel `context`, text `Context`, the first child of the footer (`:1732`,
`:4040-4083`). It holds the Group `context/cards`, a grid of three columns, of these Cards in this order, and then the
Legends `context/legend/<name>`: `systems`, `states`, `runs`, `marks`, each of what the Cards drew.

| Card | Key | Stands | Its text |
|---|---|---|---|
| the parent's roadmap item that this board is | `context/item` | on a tracking board whose `roadmap` holds an item with this issue's number and no other repository | `Roadmap item` |
| the roadmap | `context/roadmap` | always | `Roadmap` |
| the follow-ups | `context/follow-ups` | always | `Follow-ups and related issues` |
| the trail | `context/trail` | always | `Trail` |
| the documents | `context/documents` | always | `Plans and documents` |
| the notes | `context/notes` | where the data has one | `Notes` |

A Card's first child is the line `/count`: its words as a caption and, where one is named below, a moment. What follows is a
line per entry; an issue with its title is `titleLine`. None of these lines chooses anything: a number opens GitHub and a
title its board, as everywhere on this board.

**`context/item`**: its count `#<the parent's number>`, with ` · <k> of <n> items` where the roadmap lists two or more, each
issue once, and `asOf`; the line `/parent`, the parent's issue and title; the line `/own`, this issue's item as below. A
tracking board whose roadmap names no such item has no Card.

**`context/roadmap`**, by the first that fits:

| The board | Its count | What it holds |
|---|---|---|
| a tracking board | `#<issue> · <n> units`, and the run's last update | per unit a Group `/unit/<Row id>`: its line `/line`, of `<n>.`; its issue and its Row's name, or the name alone; the Pill of its state; `runState` of its mirror, unmarked; and the Tag `UP NEXT`; and below it, for a unit with no mirror, `heldLines(key, row, board)`, what holds it back and what is read of it: the second half of `runLine` (`row-parts.js`), which goes on calling it. With no unit, `/none`: `noneWords(board)` |
| an issue whose data has a `roadmap` | `asOf`, left out where it is | the line `/parent`; per item, each issue once, in the data's order, a line `/item/<identity>` |
| an issue with a `parent` and no `roadmap` | none | the line `/words`: `#<issue> is a unit of the tracking issue`, the parent's Chip, `: its tracking board lists its roadmap item and units, and the`, `repository work board`, which opens it, `the roadmap.` |
| any other | none | the line `/words`: `No roadmap item claims #<issue>: it has no tracking parent. The`, `repository work board`, `and the`, `repository state board`, each of which opens it, `show the roadmap.` |

**An item's line**: its issue and title; the caption `/state`; and on the item that is this board, which has its number and
no other repository, the caption `this board` and the reference `/section` to the item's `ref`, in the words `roadmap:
<section>`, or `its roadmap section` where the section has no name. **Its state** is in small letters, by the shared
`closedWord` over the capitals of the two fields, so that `closed` and `CLOSED` read alike: `open`; `closed`; `closed · not
planned`; `closed · duplicate`; another as it is written; none recorded, no caption. It is a caption, as on the work boards,
and no Pill: it is the tracker's word and no state of the table of the Rows.

**`context/follow-ups`**: its count their number; per entry a line, `/issue/<identity>` for one with an issue, its issue and
title, else `/name/<keyPart of its name>`, a CodeLabel of the name and the caption `not filed`, else `/<n>`, its place in
the data's list; then its note as prose, after a Text `—` where something stands before it. One named twice stands once.
With none, Text `/none`: `None recorded.`

**`context/trail`**: its count `<n> events` (`1 event`); the milestones and the trail in one list, a line `/milestone/<n>` or
`/line/<n>`, the number its place in its own list of the data, so that no key moves when a line is added:

- the moment `/at`; the Tag `/phase`, a milestone's `column` and a line's `phase`, by `PHASES`: `gap` `GAP`, `considered`
  `CONSIDERED`, `verdict` `VERDICT`, `built` `BUILT`, another as it is written; its label as prose; a milestone's note as
  prose; its reference;
- **the order** is by moment: a line whose date names no day first; then by day; on a day, those with no time before those
  with one, and these by their instant; at the same moment the milestones, then the trail, each in the data's order;
- a line whose label begins `Run not running for ` is left out and not counted, as a stretch in which the run did not run is
  said nowhere on the board;
- with none, Text `/none`: `No dated events yet.`

**`context/documents`**: per document, in the data's order, a line `/document/<n>`: its reference with its `label`, else its
path; a Text of its label for one with no path; then its note as prose, as above. Then `/work-board`, `Repository work
board`, `every run in the repository`; `/state-board`, `Repository state board`, `the repository as built`; and per system
whose name opens something (`systemAction`) `/system/<slug>`, a Label of its name in its tone, which opens it, and `its
system board`. The last three kinds are a line of the name, which carries the action, and the words as a caption.

**The repository's two boards**, `boardAddresses(model)`, wherever the Context names one (`:1904-1912`):

| | Its address | Its action |
|---|---|---|
| the work board | `links.workBoard` | `boardLink(repo, { path }, "board.json")`: the board by the key of the `board.json` beside its page |
| the state board | `links.repoBoard`, else `links.repoPage` | `fileFrom(folder, address)`: its file |

An address is read from the board's folder (`pathFrom`). Where `links` stands and does not name one, or names one that leads
out of the repository, its words stand and open nothing. With no `links` at all, a board written before its data named them,
the paths are the repository's own places, `docs/plans/index.html` and `docs/dashboards/index.html`, read from its root.

**`context/notes`**: per note, in the code units' order of the names, `/note/<keyPart of the name>`, headed `<name>.`: a
text as prose; a list as one `/<n>` per entry, its words as prose and its moment where it has one.

### The inspector, as a whole

`inspectorOf(board)` gives the entries in the order [Keys and selection](#keys-and-selection) states, by the functions of
the modules that draw what they are about. **Every key that an element of the header, a Tab, the inspector or the footer
chooses has one entry, and every entry is chosen by one.**

| Subject | Made by | Stands for |
|---|---|---|
| a Row, a unit | `rowEntry` (`row-entry.js`) | each Row |
| an option, a section | `inspector.js`, as today | each option; each section a statement cites |
| `statements:<state>` | `statementEntries` (`final-state.js`) | each state with a Pill beside the ShareBar |
| `consequence:<section>/<n>` | `consequenceEntries` (`consequences.js`) | each entry of the four sections |
| `seam:<dump>/<name>` | `seamEntries` (`dumps.js`) | each new interface or abstract class drawn |
| `stage:…`, `cell:…` | `stageEntries`, `cellEntries` (`how-built.js`) | each stage; each Cell drawn |
| `test:…`, `tests:…` | `classEntries`, `linkedEntries` (`tests-tab.js`) | each class of the three lists; each Cell of By Row |
| `folder:…`, `file:…` | `folderEntries` (`folders.js`) | each folder and each file drawn, those of one side of the Switch included |
| an issue's key, of a unit's unit | `runEntries` (`record-tab.js`) | each such run drawn |
| `day:<date>` | `dayEntries` (`record-tab.js`) | each day of the flow |

**A Row's entry** has what stands today, unchanged and with the same keys: its line, then the four columns as Disclosures,
open; the fourth holds a unit's facts, its run now and its dump. After them, each a Disclosure, open, left out where it does
not apply:

| Key below `about/row/<Row id>` | Text | Made by | On |
|---|---|---|---|
| `/consequences` | `Its consequences` | `unitConsequence` | a tracking board that records consequences, for a unit |
| `/stages` | `Its stages · <n>` | `stagesPart` | an issue's board |
| `/classes` | `Its test classes · <n>` | `rowClassesPart` | a board that records a test class |
| `/files` | `Its files in the change · <n>` | `rowFilesPart` | an issue's board that records the lines by folder, for a Row that reaches one |
| `/waits` | `What waits on it` | `waitsPart` | a tracking board, for a unit |
| `/record` | `Its run, as its board records it` | `landedRunPart` | a tracking board, for a unit with a `run` |

`rowEntry` calls the six in this order and knows nothing of what they draw. A display's module gives the entries of its own
subjects and its part of a Row's; `row-entry.js` imports those modules, and none of them imports it. `entry-parts.js` holds
what they share, so that no two import each other.

**A choice does what the template's links do.** The template's entries link to the Tab where a thing is drawn; here the
choice of its key marks it wherever it stands and opens its entry, so the entries carry no link to a Tab.

### The Legends, as a whole

Each display ends with the Legends it asks for, by name, of exactly what it drew. `legendsOf(key, elements, names, context)`
stands; `LEGENDS` gains these names, each a head and a function from what was drawn to entries. A display hands it the
elements it returns, without its own Legends.

| Name | Head | Asked for by |
|---|---|---|
| `systems` | `Systems` | every sub-Tab and Tab that draws a system's tone, By Row among them; its words for what has none are the display's, handed in the context |
| `reconciliation` | `The consequences` | Final state |
| `parties` | `The Orbit` | Who feels it |
| `compatibilities` | `Compatibility` | Who feels it, Consequences |
| `effects` | `Effects downstream` | Who feels it, Consequences |
| `needs` | `What a consumer must change` | Who feels it, Consequences |
| `changes` | `API changes` | Consequences |
| `release` | `The release` | Who feels it, Consequences |
| `tiers` | `Stability tiers` | Consequences |
| `dumps` | `The ABI dumps` | Consequences, on an issue's board |
| `seams` | `New interfaces` | the same |
| `merges` | `After each merge` | Consequences, on a tracking board |
| `matrix` | `The Rows against the stages` | How it was built |
| `lines` | `Lines by folder` | the lines by folder |
| `sets` | `Test sets` | the Tabs of Tests |
| `results` | `Latest results` | the Tabs of Tests |
| `linked` | `Rows and their classes` | By Row |
| `blocks` | `What blocks what` | Landing Order |

`options`, `states`, `runs`, `reviews`, `dependencies`, `marks`, `references` and `stages` stand; `stages` gains
`STAGE_ENDS`. How it was built has its own wording of `done` and `current` in `stages`, and its own two entries in `marks`
([How it was built](#how-it-was-built)): the context carries the display's name, `display`, by which the two functions
choose, so that the WIP Panel and Design keep theirs. The Legends of the shared modules,
`record/legend`, `clock/legend`, `flow/legend` and that of the waits, are made where they are drawn. The document's own
`legends` stays the systems' alone.

**What a Legend reads.** `drawnIn` walks `children` and, new, a Switch's `offChildren` and `onChildren`, so that a look on
one side has its entry though a renderer shows the other. A look is found as today, by the glyph, the tone and the word of a
Pill (`shows`). New, `says` passes over a count that stands before the word (`3 as planned`, `2 passed`), a number and a
space; what follows it after ` · ` (`failed · 4 passed, 2 failed`, `partly reconciled · 4 of 5 units`) it passes over
already. **A tone that a constructor left out is read as the one it stands for** (`toneOf`): neutral for an element, the
holder's for a part, a slot and a mark. The part of a folder of documents, the members at a dump's base and an Arrow in its
Card's own tone are written with none, and have their entries all the same. For what is no Pill:

- a test set's tone and a system's are read from the elements that carry them; a Card of Consequences in a system's tone
  brings the entry, a red or yellow one that of its compatibility;
- a Badge is told by its key's last segment, `release`, `call` or `implement`, and what it says by its text;
- an Arrow by its tone, as in [Landing Order](#the-tab-landing-order);
- a part of a bar by its tone, for `lines`, `dumps` and `merges`; the part `background` of a ShareBar as `a folder's own
  files`, while that of a Bar is what the longest leaves over, which the words on the scale explain;
- the mark of a stage's column by the key of the Cell that carries it, in How it was built; elsewhere a Ring is that of the
  unit up next where the Tag `UP NEXT` stands in the element that carries it and in none within it that carries a Ring of
  its own, so that the Ring round all the Rows (`final/shown`) is not read by the unit in it.

**Two looks that read alike.** No two states of the tables that one display asks for share glyph, tone and word, but for the
pair #10 names, a stage at work and a Row in progress. Two pairs differ in their tone alone: `NEEDS.required` and
`NEEDS.breaking`, critical where not adapting breaks the consumer; and `API_CHANGES.removed` and `API_CHANGES.unreleased`,
neutral where no released version had it.

**Self-evident, and with no entry**: the Tag of a party's kind, of a phase and of a test class's list; a system's Label or
Tag, a name beside its colour, which the systems' Legend explains; the Labels of facts; `UP NEXT` outside `marks`; `this
board`; `not filed`; a CodeLabel; a Chip of an issue.

**Held by tests.** The gating case that stands over the WIP Panel and the Tab Design goes over every Tab but Run record,
every sub-Tab and the Context: each Pill, each Tag of a state, each Badge, each mark, each tone of a Card, a Row, a Chip and
a Cell and each part of a bar has its entry in a Legend of that display, but for the self-evident; and each entry's look is
drawn there. The Tabs of a filter are one display; each Tab of Tests is one of its own. The Legends of Run record are the
shared modules', held by their own component cases on every table a board hands them. The inspector's entries are not
walked: each looks as in the display it is about, and those that draw a figure of their own (`depends on`, `What waits on
it`) have a Legend of their own.

### What is left to a renderer, what is left out, and what is said otherwise

The lines are those of `templates/work/dashboard.html`. What #10 left to a renderer, or out, stays so ([its
table](../10-js-plan-board-core/plan.md#what-is-left-to-a-renderer-and-what-is-left-out)).

**Left to a renderer**: the count on the corner of the units' Cards while a unit is chosen, and the fading of the units
nothing ties to it (`:4480-4489`): the entry of the chosen unit holds the same counts; the chain of waits drawn back from
one that is picked (`:4400-4433`, `:4500`): the list says how each waits; the lines of an Arrow; the width a drawing takes
from the screen and what it does on a narrow one; which Tab, which side of a Switch and which Disclosures stand open after
the first drawing; arrow keys, focus and tooltips; the zone of a time.

**Left out:**

| The template draws | Here |
|---|---|
| the Source Tab (`:1596`, `:1701`) | nothing: a follow-up of the architecture, F7 |
| the filters as Buttons that hide Cards (`:3549-3585`) | Tabs, an entry under `all` and under its own |
| the zoom, the breadcrumb and the kinds' ToggleButtons of the lines by folder (`:4755-4914`) | the Disclosures down the levels; a Switch for the generated boards alone |
| a second link beside a number and its title (`pair`, `:1827`) | one Chip and one title, each with one action |
| a class's link to its Row on Design; an entry's link to its Card; a unit's link `board` | the choice of the thing; the unit's Chip, which opens its board |
| an implement Badge that is itself pressed to open its interface (`:4280`) | the Badge carries the interface as its subject; the interface's line chooses it |
| the glyphs before a unit's run on Landing Order (`▶ step`) and their Legend entries (`:3969`, `:3971`) | the Pill of the run, with its own look and entry; a unit read elsewhere names its repository |
| `dashed: unit not built` (`:3971`) | the Pill of the state `pending`, whose sample is dashed |
| the times inside a note's text, shown in the reader's zone (`richTimes`) | the text as written; the entry's own moment, where it has one, is a time |
| words that name a gesture: `Click a unit for its row and its run in full.` (`:1695`), `Click a class …`, `Hover …`, `Choose one for its chain.`, `press a kind's ToggleButton …` | the rest of the sentence, or nothing |
| the names of colours in the Legend of the compatibilities | the sample's tone and the words |

**Said otherwise**, and why:

- `1 of 1 as planned` and `all <n> as planned`, where the template counts how many are not.
- `Entry <n>` for an entry of the consequences with no name, `Change <n>`, `Dump <n>`, `Stage <n>`: a thing is always named.
- A test class under a set no table knows counts under `no test set`, so that a module's Cells add up to its sum.
- A roadmap item's state in small letters, as the work boards have it.
- The notes, the modules and the kinds of file in the code units' order of their names, as a JSON object has no order of its
  own.
- The caption of the flow's end names the last day recorded where that is later than the board's own.
- **The first of two entries that name one unit counts**, everywhere; the template takes the last for its Card and the first
  for its entry.
- An issue counts once among the runs, where the template would draw it twice.
- The trail by moment, where the template compares the dates as they are written, so that a day alone and a stamp in another
  zone stand in their order.
- A column of Landing Order that only a loop leaves empty is left out.
- A unit whose data says it is in progress is at work among the waits, with no run that names it.
- `<n> units still to land`, below the classes after each merge, counts no unit that is dropped, deferred or left for later.
- A landed unit's active time never reads ` so far`, though its run records no time for its merge.
- What a need asks reads `what a consumer must change` on Who feels it too, where the template says `what a party must
  change` there: one entry for one look.
- A number is written with no mark for its thousands.
- The release has one Badge, `version · …`, wherever it is drawn.
- A removal that no released version had keeps its neutral look where `compat` raises it, and the Pill of its compatibility
  says the rest.
- A unit's Card on Final state has its issue as a fact, in place of the link `board`.
- A stopped board says `Not recorded` of the lines by folder, where the template draws nothing.
- A stage that does not touch a Row has no Cell in it, where the template draws an empty one.
- `Its run, as its board records it` stands in a unit's entry whichever Tab is shown, as does `What waits on it`: an entry
  does not depend on the Tab a reader is on.

> **Noted 2026-12-29 ([issue 69](https://github.com/SpartanLaboratories/.dashboards/issues/69)):** more is said
> otherwise, each so that the words say what the data does. A dump's members that stayed of the base are
> `members kept from the base`, where the template says `members at the base`. A Tile whose steps have no visit says
> `not recorded` once the run is past them or over, or has none of them, where the template says `not yet`. A review's
> slot says `minor findings only, or an on-the-spot fix`, where the template says `minor findings only`. A dropped unit
> is not listed among what blocks the next one, and its own entry draws no `blocks` and says
> `Not recorded: the unit was dropped.`, where the template draws it as blocking and as still to land; the Landing Order
> draws what depends on it as recorded, as the template does. A visit that the clock's window cuts says
> `<part> of <whole> in this window`, where the template writes the visit's times and whole length. The HTML board's
> template follows in a change of its own for `not yet` and `minor findings only`; until then the two differ.

### The fixture boards

Eighteen boards of this kind stand after the change: the sixteen of #10, by [the numbers its plan gives
them](../10-js-plan-board-core/plan.md#the-fixture-boards), and two more, 17 and 18. With the five of the work boards that
makes twenty-three expected documents. No code changes for the two boards, five boards are live copies as at the baseline,
and no key that an expected document holds changes.

| Boards | What happens to their data |
|---|---|
| 1 to 4 | nothing: they are copies of the skill's files and hold data for the new displays |
| 8, 11, 13 | nothing: each shows the sentences for nothing recorded, in its own state of the run |
| 5, 6, 7, 9, 10, 12, 14, 15, 16 | [values are added](#what-nine-boards-gain) |
| 17, 18 | [new](#the-two-further-boards) |

**Each file is written by a throwaway script from the block this document gives, and never typed.** A data document is its
value as two-space JSON with a final line feed, `JSON.stringify(value, null, 2)` and `"\n"`, as every fixture board is; the
script stops where the bytes or the SHA-256 are not those below, which are the `revision` in the index.

| No. | Bytes | SHA-256 |
|---|---|---|
| 5 | 50,666 | `f0c4b9b55b8900eaece428d150d4e54ce1c2c25fd2a26bc4f0529d3079e61d29` |
| 6 | 11,499 | `859310e1116888ba10d1c35f2e0ccfd27dc6f4f978d85abb8378fd94e948225d` |
| 7 | 6,733 | `1e201081296194684fb4296214599f6c1c80b32e605ab93f5855df9da487c9d7` |
| 9 | 4,540 | `f79f1bcbee0e7d7c0cf7e04799c8c76519faba435c9c3234391a619054eba0d3` |
| 10 | 3,902 | `affd68aa6a5fa763c31ca8ddfc68ae494aeee3d9af6c722980f06e3cf11fe004` |
| 12 | 7,608 | `31c2a47dff92f7267640484175c13f06bf8a442067a4d5583cea5c8d2ed8fcac` |
| 14 | 19,316 | `8b8fd80a98bd46744a3fc3bcc30c08ea10bf5d3a0175f6b77546f2b16f09a9f9` |
| 15 | 24,621 | `e23df8b82d20e86741c45d9c93073bae9c1841c65349dfb5c38f2320ce542435` |
| 16 | 54,011 | `c5a18b83c97ed020604d76ed19e6c8b7627c02b4d779bca3f8baedcfa87212bf` |
| 17 | 26,757 | `aa268da66ea69eddc4483588e714c023cfefe0e6c98085ca02dac6a49c9b0a21` |
| 18 | 16,822 | `aeb9272ec109ef50aefd89ddf63382f8faef717660fa676db76957bd036a7efc` |

Boards 1 to 4, 8, 11 and 13 keep the bytes and the SHA-256 that the plan of #10 gives them. Every added value is made up: it
names no person, no repository that exists, and no address but those of the made-up machine.

**That an added value disturbs nothing that stands** is seen by comparing two documents of one board, made by the kind as it
stands at the baseline, before and after: of the nine boards no key goes and no word, tone or state changes; boards 15 and
16 gain the three elements that name their parent.

#### The two further boards

Board 14 opens both already, by keys that no index holds at the baseline.

| No. | Its key, below `contract/fixtures/boards/` and again below `contract/fixtures/expected/` | Title in the index | The board |
|---|---|---|---|
| 17 | `other-owner/example-books/docs/plans/2-page-reader/plan.json` | `example-books · #2 issue board` | "A page's reader": a tracking issue on the one-branch line, at its own Document step, four of its five units landed, one filed late and up next |
| 18 | `other-owner/example-parts/docs/plans/3-parts-form/plan.json` | `example-parts · #3 issue board` | "The form of a part": an issue that has landed, whose record leaves out here and there what other boards say |

**They agree with board 14**, which reads both at 2027-03-12T08:20Z. Its unit 1 is board 18: landed on 9 March 2027 with
pull request 4, merge `5c6d7e8` and version `0.4.0`. Its unit 4 is board 17, at its Implementation with one of three units
landed: on board 17, written on 16 March, three units were filed on 10 March, one of them landed on the 11th, and two were
filed after that reading, one of which has landed.

**Why two.** A run at its Document step goes on, while the commit with no branch named, and a step's first commit beside a
start that is known, stand only on a run that is over; so no one board holds every case. The unit up next needs a board with
units, and a tracking issue at its own Document step has the run that goes on and that unit at once; so two are enough.

**The seventeen cases** that [section 7 of the record of
#10](../10-js-plan-board-core/consequences.md#7-known-gaps) lists below its table, each at an element of its
board. The gating set holds this table by hand, one entry per line: the board, the element's key, its words.

| Case | Board | The element, and what it says |
|---|---|---|
| the step `document` while a board's own run is at it | 17 | the Tab `wip/phase/now`, `Now: Document`; its Text `wip/phase/now/body/words`, which begins `The documents are brought up to the build on the branch: ` |
| the unit up next where nothing holds it up | 17 | `wip/next/words`, `Not started.`; `header/chain/progress/next`, `#21` `up next`, with no `blocked by` |
| a visit whose start is taken from the end of the one before it, on a run that has waited | 18 | `tile/timeline/visit/plan/to-2027-03-08T13:00:00Z/start/at`, 11:15, the end of the wait; `tile/timeline/visit/branch/to-2027-03-08T13:05:00Z/start/at`, 13:00, the end of the visit before |
| a step's first commit beside a start the board knows already | 18 | `tile/timeline/visit/research/2027-03-08T07:50:00Z/start/at`, 07:50, with a commit of that step at 08:05 |
| the route of a review that the run's fix does not answer | 18 | the slot `tile/reviews/bar/1`, `Quality Review 1: other findings`, `critical`; `tile/reviews/bar/2`, `Quality Review 2: minor findings only`, `warning` |
| an interview that recorded no question | 18 | `wip/steps/interview/visit/2027-03-08T07:10:00Z/body/words`, `No interview question was recorded.` |
| a fix with no stage, or no route, recorded | 18 | `wip/steps/remediation/visit/2027-03-09T10:30:00Z/body/words`, `No stage was recorded.`, and no element `…/body/route` |
| a stage that was not done | 18 | the Disclosure `wip/steps/implementation/visit/2027-03-08T13:05:00Z/body/stages/stage/S3`, `S3 · The guide · not started` |
| a merge that names no pull request | 18 | `wip/steps/merge/visit/2027-03-09T15:00:00Z/body/words/1`, `The pull request was merged.` |
| the units filed, told from the board where no visit records that step | 17 | `wip/phase/steps/sub-issues/recorded/units`, `5 of 5 units filed as sub-issues` |
| a point raised at a step or by an event | 18 | `wip/now/open/1/raised`, `raised at Research`; `…/2/raised`, `raised at Plan`; `…/3/raised`, `raised at plan-stage` |
| a question answered with no words of the answer | 18 | `wip/steps/plan/visit/2027-03-08T09:30:00Z/asked/1/answer`, `answered` and its time |
| a line that says where a run stopped | 18 | `wip/steps/document/recorded/trail/1`, `Halted during the Document step: which form the guide shows`; `…/trail/2`, `Resumed at Document` |
| a commit with no branch or tag named | 18 | `header/facts/as-built`: the hash, the day and `PR #4`, and no element `…/text` |
| a unit whose repository holds no ABI dump | 17 | `design/row/reader-core/built/dump`, `ABI dump · no ABI dump in this repository at its merge` |
| a system that names no top system | 18 | `legend/systems/system-9/words`, `Parts` |
| a `#` in prose that begins no reference | 18 | `header/function/1`, `Gives a part one form, with a # before its number, so that one reader reads every page.`; `design/row/one-form/gap/text/1`, `A part stands as a list or as a line, as pages/cover/title#2 does.` |

Board 18 shows three things more that real boards brought: the review that a finished fix answered,
`wip/steps/remediation/visit/2027-03-09T10:30:00Z/body/review/1`, which the record of #10 has as a gap of its own; an
earlier round of a plan's stage that was accepted, with the reason it ran again; and a point raised by a word no table knows.
With the two boards, no block of the kind that landed is reached by the twelve files that the record of #10 compares and not
by the fixture boards, where the sixteen leave 41. The other files at hand, the skill's cases of its own checks and the
boards of other checkouts, reach 113 more of the whole kind, most of them what stands where a field is left out. A component
case holds each of those: with another value in its place, the case fails.

##### Board 17, `2-page-reader`

<details><summary>Board 17, <code>other-owner/example-books/docs/plans/2-page-reader/plan.json</code></summary>

```json
{
  "$comment": "A made-up tracking issue whose units land into its own branch, at its Document step, with one unit filed late.",
  "schema": "plan-board/1", "repo": "other-owner/example-books", "issue": 2, "slug": "2-page-reader",
  "folder": "docs/plans/2-page-reader", "kind": "tracking", "status": "building", "branch": "feat/issue-2-page-reader",
  "title": "A page's reader", "issueTitle": "Three pages read their parts in three ways",
  "function": "Reads the parts of every page in one way, in the order the page gives them.",
  "sized": "2027-03-09T13:00:00Z", "baseline": { "ref": "main", "sha": "7c8d9e0", "date": "2027-03-09" }, "asBuilt": null,
  "systems": [
    { "slug": "books", "name": "Books", "top": "Books", "slot": 8, "status": "built" },
    { "slug": "books-tools", "name": "tools", "top": "Internal Tooling", "status": "built" }
  ],
  "issueBoards": {},
  "milestones": [
    { "column": "gap", "label": "The gaps named", "date": "2027-03-09T13:40:00Z" },
    { "column": "considered", "label": "The ways weighed", "date": "2027-03-10T09:30:00Z", "ref": "architecture.md" },
    {
      "column": "verdict", "label": "The units settled", "date": "2027-03-10T11:00:00Z",
      "ref": "architecture.md#3-the-units"
    }
  ],
  "trail": [
    { "date": "2027-03-09T13:00:00Z", "label": "Sized: a tracking issue of three units" },
    { "date": "2027-03-10T11:20:00Z", "label": "3 of 3 units filed as sub-issues", "column": "verdict" },
    { "date": "2027-03-12T10:15:00Z", "label": "Filed late: the reader's messages" },
    { "date": "2027-03-16T08:40:00Z", "label": "Filed late: the letters' page, which no unit reads" }
  ],
  "documents": [
    { "label": "The architecture", "path": "architecture.md", "note": "The three units and what each reads." }
  ],
  "rows": [
    {
      "id": "reader-core", "group": "The reader", "name": "The reader of a page", "system": "books",
      "where": "src/reader",
      "gap": {
        "kind": "duplicated", "summary": "Three pages have readers of their own.",
        "evidence": ["src/list/read.js:12", "src/cover/read.js:8"]
      },
      "options": [
        {
          "id": "one-reader", "name": "One reader for every page", "verdict": "accepted",
          "why": "A part has one form since `0.4.0` of the parts."
        },
        {
          "id": "reader-each", "name": "A reader for each page", "verdict": "declined",
          "why": "Three readers find three orders."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Read a page's parts in the order the page gives them.", "ref": "architecture.md#2-the-reader",
            "label": "2"
          }
        ]
      },
      "asBuilt": {
        "state": "landed", "summary": "One reader reads the parts of a page in their order.", "commits": ["b1c2d3e"]
      },
      "unit": {
        "n": 1, "slug": "reader-core", "issue": 13, "blockedBy": [], "versions": "0.6.0", "folder": "13-reader-core",
        "board": "13-reader-core/dashboard.html",
        "landing": { "pr": 14, "merge": "b1c2d3e", "into": "feat/issue-2-page-reader" },
        "dates": { "created": "2027-03-10", "landed": "2027-03-11" },
        "dump": {
          "merge": "b1c2d3e", "dumps": 0, "changed": false, "lines": [0, 0], "classes": [0, 0], "members": [0, 0],
          "added": { "classes": 0, "members": 0 }, "removed": { "classes": 0, "members": 0 }
        },
        "run": {
          "visits": [
            {
              "step": "sizing", "label": "Sizing", "family": "planning", "shade": 0, "from": "2027-03-10T12:00:00Z",
              "to": "2027-03-10T12:10:00Z", "ms": 600000
            },
            {
              "step": "interview", "label": "Interview", "family": "planning", "shade": 25,
              "from": "2027-03-10T12:10:00Z", "to": "2027-03-10T12:30:00Z", "ms": 1200000
            },
            {
              "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-03-10T12:30:00Z",
              "to": "2027-03-10T15:00:00Z", "ms": 9000000
            },
            {
              "step": "branch", "label": "Branch", "family": "build", "shade": 0, "from": "2027-03-10T15:00:00Z",
              "to": "2027-03-10T15:05:00Z", "ms": 300000
            },
            {
              "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
              "from": "2027-03-11T07:30:00Z", "to": "2027-03-11T12:00:00Z", "ms": 16200000
            },
            {
              "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0, "from": "2027-03-11T12:00:00Z",
              "to": "2027-03-11T12:50:00Z", "ms": 3000000
            },
            {
              "step": "remediation", "label": "Correction", "family": "checking", "shade": 100,
              "from": "2027-03-11T12:50:00Z", "to": "2027-03-11T13:20:00Z", "ms": 1800000
            },
            {
              "step": "document", "label": "Document", "family": "landing", "shade": 0, "from": "2027-03-11T13:20:00Z",
              "to": "2027-03-11T14:00:00Z", "ms": 2400000
            },
            {
              "step": "merge", "label": "Merge", "family": "landing", "shade": 100, "from": "2027-03-11T14:50:00Z",
              "to": "2027-03-11T15:00:00Z", "ms": 600000
            }
          ],
          "activeMs": 35100000, "untimed": 0, "rows": 6, "asBuilt": { "as-planned": 4, "amended": 1, "deferred": 1 },
          "qa": [
            {
              "pass": 1, "verdict": "changes-requested", "at": "2027-03-11T12:50:00Z", "route": "on-the-spot",
              "findings": { "documentation": 1, "test": 1 }, "severity": { "minor": 2 }
            }
          ],
          "sized": "2027-03-10T12:10:00Z", "merged": "2027-03-11T15:00:00Z"
        },
        "tests": {
          "base": "feat/issue-2-page-reader", "updated": "2027-03-11T12:50:00Z",
          "added": [
            {
              "class": "books.reader.OrderTest", "module": "books", "testSet": "gating",
              "path": "src/test/reader/OrderTest.txt", "tests": 8, "rows": ["part-order"], "stage": "S1",
              "result": { "state": "passed", "passed": 8, "pass": 1, "at": "2027-03-11T12:40:00Z" }
            },
            {
              "class": "books.reader.TwoFormsTest", "module": "books", "testSet": "component",
              "path": "src/test/reader/TwoFormsTest.txt", "tests": 3, "rows": ["part-order", "older-parts"],
              "stage": "S2",
              "result": { "state": "passed", "passed": 2, "skipped": 1, "pass": 1, "at": "2027-03-11T12:40:00Z" }
            }
          ],
          "amended": [], "relevant": [], "other": { "byModule": { "books": { "gating": 11, "component": 24 } } },
          "rowNames": { "part-order": "The order of the parts", "older-parts": "Parts of the older form" }
        }
      }
    },
    {
      "id": "reader-pages", "group": "The pages", "name": "The list and the cover", "system": "books",
      "where": "src/list, src/cover", "gap": { "kind": "duplicated", "summary": "The two pages keep their own readers." },
      "options": [], "verdict": { "kind": "build", "summary": "Take the shared reader on the list and the cover." },
      "asBuilt": {
        "state": "landed", "summary": "The two pages read through the shared reader.", "commits": ["c2d3e4f"]
      },
      "unit": {
        "n": 2, "slug": "reader-pages", "issue": 15, "blockedBy": [13], "folder": "15-reader-pages",
        "board": "15-reader-pages/dashboard.html",
        "landing": { "pr": 16, "merge": "c2d3e4f", "into": "feat/issue-2-page-reader" },
        "dates": { "created": "2027-03-10", "landed": "2027-03-13" },
        "run": {
          "visits": [
            {
              "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-03-12T08:00:00Z",
              "to": "2027-03-12T09:20:00Z", "ms": 4800000
            },
            {
              "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
              "from": "2027-03-12T09:30:00Z", "to": "2027-03-12T15:30:00Z", "ms": 21600000
            },
            {
              "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0, "from": "2027-03-13T08:00:00Z",
              "to": "2027-03-13T09:00:00Z", "ms": 3600000
            },
            {
              "step": "remediation", "label": "Correction", "family": "checking", "shade": 100,
              "from": "2027-03-13T09:00:00Z", "to": "2027-03-13T11:30:00Z", "ms": 9000000
            },
            {
              "step": "qa", "label": "Quality Review 2", "family": "checking", "shade": 0, "from": "2027-03-13T11:30:00Z",
              "to": "2027-03-13T12:10:00Z", "ms": 2400000
            },
            {
              "step": "merge", "label": "Merge", "family": "landing", "shade": 100, "from": "2027-03-13T13:50:00Z",
              "to": "2027-03-13T14:00:00Z", "ms": 600000
            }
          ],
          "activeMs": 42000000, "untimed": 2, "rows": 4, "asBuilt": { "as-planned": 3, "deviated": 1 },
          "qa": [
            {
              "pass": 1, "verdict": "changes-requested", "at": "2027-03-13T09:00:00Z", "route": "remediation",
              "findings": { "code": 3 }, "severity": { "minor": 1, "other": 2 }
            },
            { "pass": 2, "verdict": "running" }
          ],
          "merged": "2027-03-13T14:00:00Z"
        },
        "tests": {
          "base": "feat/issue-2-page-reader", "updated": "2027-03-13T12:10:00Z", "added": [],
          "amended": [
            {
              "class": "books.list.ListTest", "module": "books", "testLevel": 2, "path": "src/test/list/ListTest.txt",
              "tests": 12, "rows": ["list-reads"], "stage": "S1",
              "result": { "state": "passed", "passed": 12, "pass": 2, "at": "2027-03-13T12:00:00Z" }
            }
          ],
          "relevant": [
            {
              "class": "books.cover.CoverTest", "module": "books", "testLevel": 2, "path": "src/test/cover/CoverTest.txt",
              "tests": 6, "rows": [],
              "result": { "state": "passed", "passed": 6, "pass": 2, "at": "2027-03-13T12:00:00Z" }
            }
          ],
          "rowNames": { "list-reads": "The list reads through the reader" }
        },
        "dump": {
          "merge": "c2d3e4f", "dumps": 1, "changed": true, "lines": [0, 48], "classes": [0, 5], "members": [0, 26],
          "added": { "classes": 5, "members": 26 }, "removed": { "classes": 0, "members": 0 }
        }
      }
    },
    {
      "id": "reader-check", "group": "The tools", "name": "The check of a page's order", "system": "books-tools",
      "where": "tools/order", "gap": { "kind": "missing", "summary": "Nothing says when a page loses its order." },
      "options": [],
      "verdict": { "kind": "build", "summary": "Read every page and compare its order with the page's own." },
      "asBuilt": {
        "state": "landed", "summary": "The check reads every page and names the first part out of place.",
        "commits": ["d3e4f5a"]
      },
      "unit": {
        "n": 3, "slug": "reader-check", "issue": 17, "blockedBy": [13],
        "landing": { "pr": 18, "merge": "d3e4f5a", "into": "feat/issue-2-page-reader" },
        "dates": { "created": "2027-03-10", "landed": "2027-03-14" },
        "runs": [
          {
            "issue": 23,
            "run": {
              "visits": [
                {
                  "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-03-12T10:00:00Z",
                  "to": "2027-03-12T11:00:00Z", "ms": 3600000
                },
                {
                  "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                  "from": "2027-03-12T12:00:00Z", "to": "2027-03-12T15:00:00Z", "ms": 10800000
                },
                {
                  "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0,
                  "from": "2027-03-12T15:00:00Z", "to": "2027-03-12T15:30:00Z", "ms": 1800000
                }
              ],
              "activeMs": 16200000, "untimed": 1, "rows": 2, "asBuilt": { "as-planned": 2 },
              "qa": [{ "pass": 1, "verdict": "approved", "at": "2027-03-12T15:30:00Z", "findings": { "code": 0 } }],
              "merged": "2027-03-12T16:00:00Z"
            }
          },
          {
            "issue": 24,
            "run": {
              "visits": [
                {
                  "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-03-13T08:00:00Z",
                  "to": "2027-03-13T08:40:00Z", "ms": 2400000
                },
                {
                  "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                  "from": "2027-03-13T08:40:00Z", "to": "2027-03-13T16:10:00Z", "ms": 27000000
                },
                {
                  "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0,
                  "from": "2027-03-14T08:00:00Z", "to": "2027-03-14T08:50:00Z", "ms": 3000000
                }
              ],
              "activeMs": 32400000, "untimed": 0, "rows": 3, "asBuilt": { "as-planned": 1, "amended": 2 },
              "qa": [
                {
                  "pass": 1, "verdict": "approved", "at": "2027-03-14T08:50:00Z", "findings": { "documentation": 1 },
                  "severity": { "minor": 1 }
                }
              ],
              "merged": "2027-03-14T10:00:00Z"
            }
          }
        ],
        "dump": {
          "merge": "d3e4f5a", "dumps": 2, "changed": true, "lines": [55, 71], "classes": [6, 8], "members": [30, 37],
          "added": { "classes": 3, "members": 9 }, "removed": { "classes": 1, "members": 2 }
        }
      }
    },
    {
      "id": "reader-words", "group": "The reader", "name": "The reader's messages", "system": "books",
      "where": "src/reader",
      "gap": { "kind": "partial", "summary": "A page that cannot be read says no more than that." }, "options": [],
      "verdict": { "kind": "build", "summary": "Name the part and the line at which the reading stopped." },
      "asBuilt": { "state": "landed", "summary": "Every message names the part and the line.", "commits": ["e4f5a6b"] },
      "unit": {
        "n": 4, "slug": "reader-words", "issue": 19, "blockedBy": [13], "folder": "19-reader-words",
        "board": "19-reader-words/dashboard.html",
        "landing": { "pr": 20, "merge": "e4f5a6b", "into": "feat/issue-2-page-reader" },
        "dates": { "created": "2027-03-12", "landed": null },
        "dump": {
          "merge": "e4f5a6b", "dumps": 2, "changed": false, "lines": [71, 71], "classes": [8, 8], "members": [37, 37],
          "added": { "classes": 0, "members": 0 }, "removed": { "classes": 0, "members": 0 }
        }
      }
    },
    {
      "id": "letters-page", "group": "The pages", "name": "The letters' page", "system": "books", "where": "src/letters",
      "gap": {
        "kind": "missing", "summary": "The letters' page was not among the three.", "evidence": ["src/letters/read.js:4"]
      },
      "options": [], "verdict": { "kind": "build", "summary": "Take the shared reader on the letters' page too." },
      "asBuilt": { "state": "pending" },
      "unit": {
        "n": 5, "slug": "letters-page", "issue": 21, "blockedBy": [13, 15],
        "dates": { "created": "2027-03-16", "landed": null }
      }
    }
  ],
  "impact": {
    "basis": "plan", "summary": "Every page gives its parts in the order it holds them.", "none": null,
    "release": { "bump": "feat", "version": "books 0.6.0" },
    "downstream": [
      {
        "who": "Pages made from a list", "kind": "consumer", "system": "books", "effect": "behaviour",
        "summary": "A part that stood out of its place moves to it.", "link": "architecture.md#4-who-sees-it"
      },
      {
        "who": "People who write pages", "kind": "operator", "system": null, "effect": "additive",
        "summary": "The check names the first part out of place."
      }
    ],
    "adaptation": [
      {
        "who": "Pages made from a list", "need": "optional", "system": "books", "summary": "Drop an order of their own."
      }
    ],
    "api": [
      {
        "surface": "`PageReader`", "change": "added", "tier": "stable-core", "extendTier": "closed", "system": "books",
        "summary": "Reads a page's parts."
      }
    ],
    "conversion": [],
    "changes": [
      { "unit": "reader-core", "none": true },
      {
        "what": "The cover keeps its first part in front", "why": "Its page names it so", "when": "#15 landing",
        "ref": "PR #16", "unit": "reader-pages", "entry": "downstream.0"
      }
    ],
    "units": [
      {
        "unit": "reader-core", "basis": "as-built", "summary": "Adds the reader, and nothing uses it yet.",
        "release": { "bump": "none", "version": null }, "compat": null, "source": "13-reader-core/impact.md",
        "link": "13-reader-core/impact.md", "changes": []
      },
      {
        "unit": "reader-pages", "basis": "as-built",
        "summary": "The list and the cover change their order where it was wrong.",
        "release": { "bump": "feat", "version": "books 0.6.0" }, "compat": "notable",
        "source": "15-reader-pages/impact.md", "link": "15-reader-pages/impact.md",
        "changes": [
          {
            "what": "The cover keeps its first part in front", "why": "Its page names it so", "when": "Stage S2",
            "ref": "PR #16"
          }
        ]
      }
    ],
    "source": "architecture.md", "link": "architecture.md#4-who-sees-it"
  },
  "wip": {
    "step": "document", "since": "2027-03-16T08:30:00Z", "updated": "2027-03-16T09:10:00Z",
    "detail": "The guide is brought up to the four units that have landed.",
    "steps": [
      "sizing", "interview", "research", "architecture", "sub-issues", "implementation", "document", "landing", "merge",
      "landed"
    ],
    "line": { "name": "one-branch", "into": "feat/issue-2-page-reader" }, "current": [], "next": "letters-page",
    "document": {
      "tasks": [
        {
          "id": "reconcile-documents", "name": "The architecture and the build", "state": "done",
          "started": "2027-03-16T08:30:00Z", "finished": "2027-03-16T08:55:00Z",
          "report": "The architecture names what each unit reads."
        },
        {
          "id": "readme-changelog", "name": "The README and the CHANGELOG", "state": "current",
          "started": "2027-03-16T08:55:00Z"
        },
        { "id": "state-boards", "name": "The state boards", "state": "todo" }
      ]
    },
    "event": { "name": "document", "at": "2027-03-16T08:55:00Z", "note": "The architecture follows the build" },
    "waits": [], "outages": [],
    "history": {
      "sizing": [
        { "since": "2027-03-09T12:50:00Z", "ended": "2027-03-09T13:00:00Z", "endedBy": "sized", "to": "interview" }
      ],
      "interview": [
        {
          "since": "2027-03-09T13:00:00Z", "ended": "2027-03-09T13:20:00Z", "endedBy": "research-planning",
          "to": "research",
          "interview": [
            {
              "text": "Do the units land one by one?", "options": ["Each into the default branch.", "Into one branch."],
              "answer": "Into one branch.", "asked": "2027-03-09T13:05:00Z", "answered": "2027-03-09T13:18:00Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2027-03-09T13:20:00Z", "ended": "2027-03-09T13:40:00Z", "endedBy": "research-complete",
          "to": "architecture", "research": { "phase": "complete", "nothing": true }
        }
      ],
      "architecture": [
        {
          "since": "2027-03-09T13:40:00Z", "ended": "2027-03-10T11:00:00Z", "endedBy": "plan-accepted", "to": "sub-issues"
        }
      ],
      "implementation": [
        { "since": "2027-03-10T11:20:00Z", "ended": "2027-03-16T08:30:00Z", "endedBy": "unit-landed", "to": "document" }
      ]
    },
    "blockers": { "waitsOn": [], "blocks": [] }
  }
}
```

</details>

**What it must show in the new Tabs:**

- Tabs: Design, Timeline, Decisions, As built (Final state, Who feels it, Consequences), Tests, Landing Order, Run record.
- Decisions: `all 2`, `accepted 1`, `declined 1`.
- Final state: `all 5`, `landed 4`, `pending 1`; `Consequences: changes from the plan · 2`; `partly reconciled · 4 of 5
  units`; the initiative's one change, the Card of unit 2 with its own, `No change:` unit 1, and `Not recorded yet:` units 3
  and 4 with `have landed, and their effect on the initiative's impact is not recorded.`
- Consequences: `Units · 2 of 5 recorded`; unit 2 in the tone warning, with the Pill `worth noting`; units 3, 4 and 5 `Not
  recorded yet: …`.
- The classes after each merge: `… in landing order: 2 of 3 units drawn changed a dump.`; unit 2 `0 → 5`, `+5 −0`; unit 3
  `6 → 8`, `+3 −1` and `6 at its base, 5 after the unit before it: something else changed the dumps between them`; unit 4 `8`
  and `the dumps did not change`; `Not drawn:` `no ABI dump at the merge of #13; 1 unit still to land`. The longest Bar is
  unit 3's, of 9 classes, so unit 2's leaves 4 over and unit 4's 1.
- Tests: `Added 2`, `Amended 1`, `Relevant 1`, `Other 35`; `The other units record no tests yet:` `#17`, `#19`, `#21`; a
  class names its unit's Row by its name, `verifies The order of the parts … on its board`. By Row: `4 classes recorded · 3
  linked to a Row`, `Units with a linked class: 2 of 5`, units 3 to 5 `no tests recorded`, and `1 class linked to no Row`.
- Landing Order: three columns, `#13`; `#15`, `#17` and `#19`; `#21`; five Arrows, each neutral, since every blocker has
  landed. In the entry of unit 1: `4 units wait on it, directly or through others; the longest chain is 2 waits.`
- Run record: the group of the board with `#13` and `#15`, and the group of unit 3, `a unit of #2 that is itself a tracking
  issue: its units' runs`, with `#23` and `#24`; unit 4 named as a landed run with none mirrored; Quality Review 2 of `#15`
  `no verdict recorded`; the clock with the heading `3. #17 The check of a page's order`; five units filed on 10, 12 and
  16 March, three landed on 11, 13 and 14 March, and one landing with no recorded date.

##### Board 18, `3-parts-form`

<details><summary>Board 18, <code>other-owner/example-parts/docs/plans/3-parts-form/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of an issue that has landed, whose record leaves out here and there what other boards say.",
  "schema": "plan-board/1", "repo": "other-owner/example-parts", "issue": 3, "slug": "3-parts-form",
  "folder": "docs/plans/3-parts-form", "kind": "issue", "status": "built", "branch": "feat/issue-3-parts-form",
  "title": "The form of a part", "issueTitle": "A part of a page has two forms",
  "function": "Gives a part one form, with a # before its number, so that one reader reads every page.",
  "sized": "2027-03-08T07:10:00Z", "baseline": { "ref": "main", "sha": "4b5c6d7", "date": "2027-03-08" },
  "asBuilt": {
    "sha": "5c6d7e8", "pr": 4, "merge": "5c6d7e8", "version": "0.4.0", "date": "2027-03-09", "at": "2027-03-09T15:10:00Z",
    "commits": [{ "sha": "9a0b1c2", "at": "2027-03-08T08:05:00Z", "step": "research" }]
  },
  "systems": [{ "slug": "parts", "name": "Parts", "slot": 9, "status": "built" }], "issueBoards": {},
  "milestones": [
    { "column": "gap", "label": "The gaps named", "date": "2027-03-08T07:50:00Z" },
    { "column": "verdict", "label": "Plan accepted", "date": "2027-03-08T13:00:00Z", "ref": "plan.md" },
    { "column": "built", "label": "Merged", "date": "2027-03-09T15:10:00Z", "ref": "PR #4" }
  ],
  "trail": [
    { "date": "2027-03-08T07:50:00Z", "label": "Research started: `two-forms`" },
    { "date": "2027-03-08T09:20:00Z", "label": "Research returned: `two-forms`", "ref": "research/two-forms.md" },
    { "date": "2027-03-08T10:30:00Z", "label": "Halted at Plan: whether the older form stays" },
    { "date": "2027-03-08T16:35:00Z", "label": "Run not running for 35 minutes" },
    { "date": "2027-03-09T13:20:00Z", "label": "Halted during the Document step: which form the guide shows" },
    { "date": "2027-03-09T13:50:00Z", "label": "Resumed at Document" },
    { "date": "2027-03-09T14:30:00Z", "label": "Document: the guide shows one form" }
  ],
  "documents": [
    { "label": "The plan", "path": "plan.md" },
    { "label": "What was built", "path": "final-implementation.md" }
  ],
  "rows": [
    {
      "id": "one-form", "name": "The one form", "system": "parts", "where": "src/part",
      "gap": {
        "kind": "duplicated", "summary": "A part stands as a list or as a line, as pages/cover/title#2 does.",
        "evidence": ["src/part/list.js:20", "src/part/line.js:6"]
      },
      "options": [
        {
          "id": "line", "name": "The line for every part", "verdict": "accepted", "why": "A reader takes it in one step."
        },
        { "id": "both", "name": "Both, named by a mark", "verdict": "declined", "why": "Every reader would ask first." }
      ],
      "verdict": {
        "kind": "build",
        "statements": [{ "text": "Write every part as a line.", "ref": "plan.md#21-the-line", "label": "2.1" }]
      },
      "asBuilt": {
        "state": "as-planned", "statements": [{ "text": "Every part is a line.", "state": "as-planned" }],
        "commits": ["5c6d7e8"]
      }
    },
    {
      "id": "old-lists", "name": "Lists written before", "system": "parts", "where": "src/part",
      "gap": { "kind": "unverified", "summary": "Nobody knows which pages still hold lists." }, "options": [],
      "verdict": { "kind": "build", "summary": "Read a list as the lines it holds." },
      "asBuilt": {
        "state": "amended", "summary": "A list reads as its lines, and an empty one as none.",
        "changes": [
          {
            "what": "An empty list reads as no part", "why": "One page holds an empty list", "when": "Quality Review 1",
            "ref": "PR #4"
          }
        ]
      }
    },
    {
      "id": "form-guide", "name": "The guide", "system": "parts", "where": "docs",
      "gap": { "kind": "missing", "summary": "The guide shows both forms." }, "options": [],
      "verdict": { "kind": "build", "summary": "Show the line alone." },
      "asBuilt": { "state": "as-planned", "summary": "The guide shows the line alone." }
    }
  ],
  "impact": {
    "basis": "as-built", "summary": "A part has one form, and a list written before reads as its lines.", "none": null,
    "release": { "bump": "feat", "version": "parts 0.4.0" },
    "downstream": [
      {
        "who": "Readers of a page", "kind": "consumer", "system": "parts", "effect": "additive",
        "summary": "They read one form in place of two.", "link": "plan.md#4-consequences"
      },
      {
        "who": "`other-owner/example-books`", "kind": "repository", "system": null, "effect": "additive",
        "summary": "Its shared reader needs the one form."
      }
    ],
    "adaptation": [{ "who": "Readers of a page", "need": "none", "system": "parts", "summary": "A list still reads." }],
    "api": [], "conversion": [], "changes": [], "source": "plan.md", "link": "plan.md#4-consequences",
    "dump": { "computed": { "base": "4b5c6d7", "merge": "5c6d7e8", "from": "git" }, "dumps": [] }
  },
  "wip": {
    "step": "landed", "since": "2027-03-09T15:10:00Z", "updated": "2027-03-09T15:10:00Z",
    "detail": "Every part has one form.",
    "steps": [
      "sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing",
      "merge", "landed"
    ],
    "current": [],
    "stages": [
      {
        "id": "S1", "name": "The line", "state": "done", "rows": ["one-form"], "started": "2027-03-08T13:05:00Z",
        "finished": "2027-03-08T16:00:00Z", "report": "Parts are written as lines."
      },
      {
        "id": "S2", "name": "Older lists", "state": "done", "rows": ["old-lists"], "started": "2027-03-09T07:30:00Z",
        "finished": "2027-03-09T09:10:00Z", "report": "A list reads as its lines."
      },
      {
        "id": "S3", "name": "The guide", "state": "todo", "rows": ["form-guide"], "brief": "Left for the Document step.",
        "steps": [{ "id": "examples", "name": "The examples" }]
      },
      {
        "id": "S4", "name": "Every page read", "kind": "check", "state": "done", "result": "passed",
        "rows": ["one-form", "old-lists"], "started": "2027-03-09T09:10:00Z", "finished": "2027-03-09T09:30:00Z",
        "report": "Every page reads as before."
      }
    ],
    "event": { "name": "landed", "at": "2027-03-09T15:10:00Z" },
    "qa": [
      {
        "pass": 1, "verdict": "changes-requested", "at": "2027-03-09T10:30:00Z", "findings": { "code": 2, "test": 1 },
        "severity": { "minor": 1, "other": 2 }, "note": "An empty list was read as one part."
      },
      {
        "pass": 2, "verdict": "changes-requested", "at": "2027-03-09T12:30:00Z", "route": "on-the-spot",
        "findings": { "documentation": 1 }, "severity": { "minor": 1 }
      }
    ],
    "qaMax": 3,
    "remediation": {
      "pass": 2, "route": "on-the-spot",
      "steps": [{ "id": "fixes", "name": "Minor fixes for Quality Review 2, made on the spot", "state": "done" }]
    },
    "open": [
      { "text": "Pages of other repositories may still hold lists.", "raised": "research" },
      {
        "text": "The longest line a reader takes is not stated.", "raised": "plan-accepted", "ref": "plan.md#21-the-line"
      },
      { "text": "The name of the older form is not settled.", "raised": "plan-stage" }
    ],
    "waits": [{ "step": "plan", "since": "2027-03-08T10:30:00Z", "ended": "2027-03-08T11:15:00Z", "by": "halted" }],
    "outages": [],
    "history": {
      "sizing": [
        { "since": "2027-03-08T07:00:00Z", "ended": "2027-03-08T07:10:00Z", "endedBy": "sized", "to": "interview" }
      ],
      "interview": [
        {
          "since": "2027-03-08T07:10:00Z", "ended": "2027-03-08T07:50:00Z", "endedBy": "research-planning",
          "to": "research", "interview": []
        }
      ],
      "research": [
        {
          "since": "2027-03-08T07:50:00Z", "ended": "2027-03-08T09:30:00Z", "endedBy": "research-complete", "to": "plan",
          "questions": [
            {
              "question": "two-forms", "rows": ["one-form", "old-lists"], "findings": "research/two-forms.md",
              "state": "complete", "started": "2027-03-08T07:55:00Z", "returned": "2027-03-08T09:20:00Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2027-03-08T09:30:00Z", "ended": "2027-03-08T10:30:00Z", "endedBy": "halted", "held": true,
          "to": "halted",
          "asked": [
            {
              "step": "plan", "text": "Does the older form stay readable?",
              "options": ["Read it as lines.", "Refuse it."], "asked": "2027-03-08T10:30:00Z",
              "answered": "2027-03-08T11:15:00Z"
            }
          ]
        },
        {
          "since": null, "ended": "2027-03-08T13:00:00Z", "endedBy": "plan-accepted", "to": "branch",
          "plan": {
            "state": "writing",
            "stages": [
              {
                "id": "write", "state": "done", "started": "2027-03-08T09:30:00Z", "finished": "2027-03-08T11:40:00Z",
                "report": "The plan names every place a part is written."
              },
              {
                "id": "check", "state": "done", "started": "2027-03-08T12:20:00Z", "finished": "2027-03-08T12:45:00Z",
                "report": "Empty lists are covered.", "result": "accepted",
                "rounds": [
                  {
                    "started": "2027-03-08T11:40:00Z", "finished": "2027-03-08T12:00:00Z",
                    "report": "The plan covers the issue.", "result": "accepted"
                  }
                ],
                "reopened": "A page with an empty list was found after the check."
              },
              {
                "id": "consequences", "state": "done", "started": "2027-03-08T12:45:00Z",
                "finished": "2027-03-08T12:52:00Z", "report": "Readers of the older form are named."
              },
              {
                "id": "report", "state": "done", "started": "2027-03-08T12:52:00Z", "finished": "2027-03-08T13:00:00Z",
                "report": "The plan was accepted."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": null, "ended": "2027-03-08T13:05:00Z", "endedBy": "branch-cut", "to": "implementation",
          "branch": "feat/issue-3-parts-form"
        }
      ],
      "implementation": [
        {
          "since": "2027-03-08T13:05:00Z", "ended": "2027-03-09T09:30:00Z", "endedBy": "qa-pass", "to": "qa",
          "stages": [
            {
              "id": "S1", "name": "The line", "state": "done", "rows": ["one-form"], "started": "2027-03-08T13:05:00Z",
              "finished": "2027-03-08T16:00:00Z", "report": "Parts are written as lines."
            },
            {
              "id": "S2", "name": "Older lists", "state": "done", "rows": ["old-lists"],
              "started": "2027-03-09T07:30:00Z", "finished": "2027-03-09T09:30:00Z",
              "report": "A list reads as its lines."
            },
            {
              "id": "S3", "name": "The guide", "state": "todo", "rows": ["form-guide"],
              "brief": "Left for the Document step.", "steps": [{ "id": "examples", "name": "The examples" }]
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2027-03-09T09:30:00Z", "ended": "2027-03-09T10:30:00Z", "endedBy": "qa-pass", "to": "remediation",
          "qa": [
            {
              "pass": 1, "verdict": "changes-requested", "at": "2027-03-09T10:30:00Z",
              "findings": { "code": 2, "test": 1 }, "severity": { "minor": 1, "other": 2 }
            }
          ]
        },
        {
          "since": "2027-03-09T11:40:00Z", "ended": "2027-03-09T12:30:00Z", "endedBy": "qa-pass", "to": "remediation",
          "qa": [
            {
              "pass": 2, "verdict": "changes-requested", "at": "2027-03-09T12:30:00Z", "route": "on-the-spot",
              "findings": { "documentation": 1 }, "severity": { "minor": 1 }
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2027-03-09T10:30:00Z", "ended": "2027-03-09T11:40:00Z", "endedBy": "qa-pass", "to": "qa",
          "qa": [
            {
              "pass": 1, "verdict": "changes-requested", "at": "2027-03-09T10:30:00Z",
              "findings": { "code": 2, "test": 1 }, "severity": { "minor": 1, "other": 2 }
            }
          ],
          "remediation": { "pass": 1 }
        },
        {
          "since": "2027-03-09T12:30:00Z", "ended": "2027-03-09T13:00:00Z", "endedBy": "document", "to": "document",
          "remediation": {
            "pass": 2, "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes", "name": "Minor fixes for Quality Review 2, made on the spot", "state": "done",
                "finished": "2027-03-09T13:00:00Z"
              }
            ]
          }
        }
      ],
      "landing": [
        { "since": "2027-03-09T14:40:00Z", "ended": "2027-03-09T15:00:00Z", "endedBy": "landing", "to": "merge" }
      ],
      "merge": [
        {
          "since": "2027-03-09T15:00:00Z", "ended": "2027-03-09T15:10:00Z", "endedBy": "merge", "to": "landed",
          "event": { "name": "merge", "at": "2027-03-09T15:10:00Z", "note": "Merged into main" }
        }
      ]
    },
    "blockers": { "waitsOn": [], "blocks": [] }
  }
}
```

</details>

**What it must show in the new Tabs:**

- Tabs: Design, Timeline, Decisions, As built (Final state, Who feels it, Consequences, How it was built), Tests.
- Final state: `1 of 1 as planned`; `all 3`, `as planned 2`, `amended 1`; `as built`, `Reconciled with the build.`, and
  `None: the impact as built is the impact the plan recorded.`
- Consequences: `version · feat · a feature release · parts 0.4.0`; `No ABI dump in this repository: no figure to draw and
  nothing for the check to compare.`; `API changes · 0` and `Conversion steps · 0`, each with `None recorded.`
- How it was built: `4 stages × 3 Rows`, `2 Rows built across two stages or more`, `every Row to be built is named by a
  stage`; S3 `not finished when the run ended`; the check S4 with a Cell in two Rows; `Not recorded: the lines this change
  touched, folder by folder, were not read at its landing.`
- Tests: no Tab By Row; `No tests recorded on this board.` under each.
- Context: `9 events` in the trail, the milestone `The gaps named` before the line of the same moment, `Research started:
  two-forms`; **no element anywhere holds `Run not running for`**.

#### What nine boards gain

Each block is an object whose names say where its values stand. A name is a path from the board's value, its parts parted by
a point; a Row is named by its id. The value is set there, a new field as the last of its object, the fields of a block in
the order it gives them. A name that ends in `+` adds the entries of its list at the end of the list that stands. No block
replaces a value.

**Board 5, `11-record-form`**, a sub-issue that landed into another issue's branch, gains the most: its consequences as
built with a dump of each kind, its test classes, the lines by folder, its parent's roadmap with the ten items that the work
board of its repository gives it, follow-ups, notes, two documents, and the two boards of its repository, the work board
among them that the index holds.

<details><summary>What board 5 gains</summary>

```json
{
  "impact": {
    "basis": "as-built",
    "summary": "A record has one form: its length stands before its text, so that a text of two lines is one record.",
    "none": null,
    "release": {
      "bump": "feat", "version": "vault 0.2.0", "rides": "0.2.0",
      "note": "The branch sets `0.2.0` once, for all of its units."
    },
    "downstream": [
      {
        "who": "Programs that write a vault", "kind": "consumer", "system": "vault-index", "effect": "additive",
        "summary": "They may hand over a text of several lines.", "link": "impact.md#1-who-sees-it"
      },
      {
        "who": "Programs that split a vault's file at its lines", "kind": "consumer", "system": null,
        "effect": "behaviour", "compat": "breaking", "summary": "A record may hold a line's end, so a split cuts it.",
        "link": "impact.md#1-who-sees-it"
      },
      {
        "who": "The index of a vault", "kind": "system", "system": "vault-index", "effect": "behaviour",
        "compat": "compatible", "summary": "It is made again once, since every record stands at another place."
      },
      {
        "who": "`com.example:vault`", "kind": "artifact", "system": "vault-index", "effect": "additive",
        "summary": "Gains the form of a record."
      },
      {
        "who": "`other-owner/example-app`", "kind": "repository", "system": null, "effect": "none",
        "summary": "Reads through the vault and never the file."
      },
      {
        "who": "People who mend a vault by hand", "kind": "operator", "system": null, "effect": "breaking",
        "summary": "A length written wrong hides what follows it.", "link": "impact.md#1-who-sees-it"
      },
      {
        "who": "The translators of the guide", "kind": "translator", "system": null, "effect": "none",
        "summary": "One paragraph is new."
      }
    ],
    "adaptation": [
      {
        "who": "Programs that split a vault's file at its lines", "need": "required", "system": null,
        "compat": "breaking", "summary": "Read records through the vault.", "link": "impact.md#2-what-each-must-do"
      },
      {
        "who": "Programs that write a vault", "need": "none", "system": "vault-index",
        "summary": "Nothing: the older call stands."
      }
    ],
    "api": [
      {
        "surface": "`RecordForm`, the form of a record", "change": "added", "tier": "stable-core",
        "extendTier": "supported-extension", "system": "vault-index",
        "summary": "`@SubclassOptInRequired(RecordExtension::class)` guards a form of one's own.",
        "link": "impact.md#3-the-surface"
      },
      {
        "surface": "`RecordKey`, a record's own number", "change": "added", "tier": "supported-extension",
        "compat": "notable", "system": "vault-index", "summary": "A key made from the text no longer compares."
      },
      {
        "surface": "`RecordMark` and `Vault.form`", "change": "added", "tier": "stable-core", "extendTier": "closed",
        "system": "vault-index", "summary": "Where a reader stopped, and the form a vault has."
      },
      {
        "surface": "`Vault.read`", "change": "changed", "tier": "stable-core", "extendTier": "closed",
        "system": "vault-index", "summary": "Returns a text with its line ends."
      }
    ],
    "conversion": [
      {
        "what": "Read a vault's records through `Vault.read`, not line by line.", "compat": "notable",
        "link": "impact.md#4-moving-over"
      },
      { "what": "Write a file of the first form again with `vault mend`." }
    ],
    "changes": [
      {
        "what": "The programs that split the file were not in the plan", "why": "One was found by the first review",
        "when": "Quality Review 1", "ref": "PR #51", "entry": "downstream.1"
      },
      {
        "what": "The index is made again once", "why": "Every record moved", "when": "Stage S1", "system": "vault-index"
      }
    ],
    "source": "impact.md", "link": "impact.md",
    "dump": {
      "computed": { "base": "1a2b3c4", "merge": "6f7a8b9", "from": "git" },
      "dumps": [
        {
          "path": "vault/api/vault.api", "module": "vault", "changed": true,
          "before": { "lines": 188, "classes": 14, "members": 82 },
          "after": { "lines": 235, "classes": 22, "members": 120 },
          "classes": {
            "added": ["FormKt", "Length", "RecordForm", "RecordForm$Text", "RecordKey", "RecordMark", "Written"],
            "removed": ["LineEnd"]
          },
          "members": {
            "added": 31, "removed": ["LineEnd public fun <init> ()V", "Vault public fun lines ()Ljava/util/List;"]
          },
          "addedKinds": { "interface": 1, "abstract": 1, "open": 1, "final": 2, "annotation": 1, "nested": 1 },
          "seams": [
            {
              "name": "RecordForm", "kind": "interface", "members": 2,
              "implementations": [{ "name": "RecordForm.Text", "nested": true, "isNew": true }],
              "takenBy": ["Vault.write"], "returnedBy": ["Vault.form"]
            },
            {
              "name": "RecordKey", "kind": "abstract", "members": 3, "implementations": [], "takenBy": [],
              "returnedBy": []
            }
          ],
          "moved": { "in": [{ "path": "reader/api/reader.api", "classes": 2, "members": 9 }], "out": [] }
        },
        {
          "path": "vault-form/api/vault-form.api", "module": "vault-form", "changed": true, "before": null,
          "after": { "lines": 22, "classes": 3, "members": 11 },
          "classes": { "added": ["PlainText", "TextForm", "TextFormKt"], "removed": [] },
          "members": { "added": 11, "removed": [] }, "addedKinds": { "interface": 1, "final": 2 },
          "seams": [
            {
              "name": "TextForm", "kind": "interface", "members": 2,
              "implementations": [{ "name": "PlainText", "nested": false, "isNew": true }], "takenBy": [],
              "returnedBy": ["TextFormKt.formOf"]
            }
          ]
        },
        {
          "path": "reader/api/reader.api", "module": "reader", "changed": false,
          "before": { "lines": 160, "classes": 19, "members": 88 },
          "after": { "lines": 120, "classes": 17, "members": 79 }, "classes": { "added": [], "removed": [] },
          "members": { "added": 0, "removed": [] }, "addedKinds": {}, "seams": [],
          "moved": { "in": [], "out": [{ "path": "vault/api/vault.api", "classes": 2, "members": 9 }] }
        },
        {
          "path": "tools/api/tools.api", "module": "tools", "changed": false,
          "before": { "lines": 40, "classes": 5, "members": 21 }, "after": { "lines": 34, "classes": 4, "members": 18 },
          "classes": { "added": [], "removed": [] }, "members": { "added": 0, "removed": [] }, "addedKinds": {},
          "seams": [],
          "moved": { "in": [], "out": [{ "path": "vault-check/api/vault-check.api", "classes": 1, "members": 3 }] }
        },
        {
          "path": "vault-check/api/vault-check.api", "module": "vault-check", "changed": false,
          "before": { "lines": 12, "classes": 2, "members": 4 }, "after": { "lines": 18, "classes": 3, "members": 7 },
          "classes": { "added": [], "removed": [] }, "members": { "added": 0, "removed": [] }, "addedKinds": {},
          "seams": [], "moved": { "in": [{ "path": "tools/api/tools.api", "classes": 1, "members": 3 }], "out": [] }
        },
        {
          "path": "site/api/site.api", "module": "site", "changed": false,
          "before": { "lines": 61, "classes": 7, "members": 33 }, "after": { "lines": 61, "classes": 7, "members": 33 },
          "classes": { "added": [], "removed": [] }, "members": { "added": 0, "removed": [] }, "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "base": "feat/issue-10-vault", "updated": "2027-02-26T13:50:00Z",
    "added": [
      {
        "class": "vault.record.FormTest", "module": "vault", "testSet": "gating",
        "path": "vault/src/test/record/FormTest.txt", "tests": 9, "rows": ["record-form"], "stage": "S2",
        "result": {
          "state": "passed", "passed": 9, "pass": 2, "at": "2027-02-26T13:50:00Z",
          "note": "Run again once the end of a record was checked."
        }
      },
      {
        "class": "vault.record.KeyTest", "module": "vault", "testSet": "component",
        "path": "vault/src/test/record/KeyTest.txt", "tests": 5, "rows": ["record-key", "old-key"], "stage": "S2",
        "result": { "passed": 4, "failed": 0, "skipped": 1, "pass": 2, "at": "2027-02-26T13:50:00Z" }
      },
      {
        "class": "vault.read.ReadTwiceTest", "module": "vault", "testLevel": "4a",
        "path": "vault/src/test/read/ReadTwiceTest.txt", "tests": 2, "rows": ["record-form", "record-mark"],
        "stage": "S2", "result": { "state": "passed", "passed": 2, "pass": 2 }
      },
      {
        "class": "form.test.js", "module": "tools", "testSet": "gating", "path": "tools/test/gating/form.test.js",
        "tests": 3, "rows": ["record-tests"], "result": { "state": "passed", "passed": 3, "pass": 2 }
      },
      {
        "class": "form.test.js", "module": "tools", "testSet": "component", "path": "tools/test/component/form.test.js",
        "tests": 4, "rows": ["record-tests"], "result": { "state": "passed", "passed": 4, "pass": 2 }
      },
      {
        "class": "MarkTest", "module": "vault", "testSet": "gating", "tests": 0, "rows": ["record-mark"],
        "result": { "state": "skipped" }
      },
      {
        "class": "MarkTest", "module": "vault", "testSet": "component", "rows": ["record-mark"],
        "result": { "state": "passed" }
      },
      {
        "class": "vault.record.OldFormTest", "module": "vault", "tests": 1, "rows": ["old-form"],
        "result": { "state": "passed", "passed": 1, "pass": 2 }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "vault.record.FormTest", "module": "vault", "testSet": "gating",
        "path": "vault/src/test/record/FormTest.txt", "tests": 9, "rows": ["record-form"],
        "result": { "state": "passed", "passed": 9, "pass": 2 }
      }
    ],
    "other": null
  },
  "roadmap": {
    "issue": 10, "title": "Vault: keep every record once", "asOf": "2027-03-12T08:15:00Z",
    "items": [
      {
        "issue": 11, "title": "Vault: the record's form", "state": "closed", "ref": "../roadmap.md#1-the-records-form",
        "section": "The record's form"
      },
      { "issue": 12, "title": "Vault: the index", "state": "open" },
      { "issue": 13, "title": "Vault: writing", "state": "open" },
      { "issue": 14, "title": "Vault: compaction", "state": "open" },
      { "issue": 15, "title": "Vault: export", "state": "open" },
      { "issue": 16, "title": "Vault: the old importer's format", "state": "closed", "stateReason": "not_planned" },
      { "issue": 32, "title": "Document the vault", "state": "open" },
      { "issue": 33, "title": "A second index", "state": "closed", "stateReason": "not_planned" },
      { "issue": 34, "title": "Name the record's parts", "state": "closed" },
      { "issue": 5, "repo": "other-owner/example-lib", "title": "Give the record a checksum", "state": "open" }
    ]
  },
  "followUps": [
    { "issue": 34, "title": "Name the record's parts", "note": "It landed together with this issue." },
    {
      "issue": 5, "repo": "other-owner/example-lib", "title": "Give the record a checksum",
      "note": "A length says where a record ends, and not that it is whole."
    },
    { "name": "mend-in-place", "note": "Mend a vault's file without a second copy." }
  ],
  "notes": {
    "first form": "A record of the first form ends at its line's end.",
    "paths": ["`record` stands for `vault/src/main/record`.", "Line numbers are those of the baseline."],
    "corrections": [
      { "what": "The guide named the sign that was declined.", "when": "2027-02-26T14:30:00Z" },
      { "what": "The first example held two records." }
    ]
  },
  "documents+": [
    { "label": "What it asks of others", "path": "impact.md", "note": "Who sees the change, and what each must do." },
    { "label": "A letter to the translators" }
  ],
  "links.repoBoard": "../../../dashboards/index.html", "links.workBoard": "../../index.html",
  "asBuilt.footprint": {
    "computed": { "base": "1a2b3c4", "merge": "6f7a8b9", "from": "git diff --numstat --no-renames" },
    "totals": {
      "files": 26, "add": 4245, "del": 126,
      "byKind": {
        "code": { "files": 5, "add": 216, "del": 56 }, "tests": { "files": 5, "add": 260, "del": 8 },
        "dump": { "files": 5, "add": 86, "del": 57 }, "build": { "files": 2, "add": 3, "del": 2 },
        "documents": { "files": 6, "add": 299, "del": 3 }, "boards": { "files": 3, "add": 3381, "del": 0 }
      }
    },
    "tree": [
      {
        "path": "docs/", "files": 7, "add": 3665, "del": 0, "kinds": { "documents": 284, "boards": 3381 }, "system": null,
        "children": [
          {
            "path": "docs/plans/", "files": 6, "add": 3665, "del": 0, "kinds": { "documents": 284, "boards": 3381 },
            "system": null,
            "children": [
              {
                "path": "docs/plans/10-vault/", "files": 6, "add": 3665, "del": 0,
                "kinds": { "documents": 284, "boards": 3381 }, "system": null,
                "children": [
                  {
                    "path": "docs/plans/10-vault/11-record-form/", "files": 6, "add": 3665, "del": 0,
                    "kinds": { "documents": 284, "boards": 3381 }, "system": null
                  }
                ]
              }
            ]
          },
          { "path": "docs/images/", "files": 1, "add": 0, "del": 0, "kinds": { "documents": 0 }, "system": null }
        ]
      },
      {
        "path": "vault/", "files": 10, "add": 479, "del": 77,
        "kinds": { "code": 272, "tests": 211, "dump": 69, "build": 4 }, "system": null, "systems": 2,
        "children": [
          {
            "path": "vault/src/", "files": 8, "add": 419, "del": 64, "kinds": { "code": 272, "tests": 211 },
            "system": null, "systems": 2,
            "children": [
              {
                "path": "vault/src/main/", "files": 5, "add": 216, "del": 56, "kinds": { "code": 272 }, "system": null,
                "systems": 2,
                "children": [
                  {
                    "path": "vault/src/main/record/", "files": 4, "add": 199, "del": 25, "kinds": { "code": 224 },
                    "system": "vault-index"
                  },
                  {
                    "path": "vault/src/main/read/", "files": 1, "add": 17, "del": 31, "kinds": { "code": 48 },
                    "system": "vault"
                  }
                ]
              },
              {
                "path": "vault/src/test/", "files": 3, "add": 203, "del": 8, "kinds": { "tests": 211 }, "system": null,
                "systems": 2,
                "children": [
                  {
                    "path": "vault/src/test/record/", "files": 2, "add": 168, "del": 6, "kinds": { "tests": 174 },
                    "system": "vault-index"
                  },
                  {
                    "path": "vault/src/test/read/", "files": 1, "add": 35, "del": 2, "kinds": { "tests": 37 },
                    "system": "vault"
                  }
                ]
              }
            ]
          },
          { "path": "vault/api/", "files": 1, "add": 58, "del": 11, "kinds": { "dump": 69 }, "system": "vault-index" }
        ]
      },
      {
        "path": "tools/", "files": 3, "add": 57, "del": 6, "kinds": { "tests": 57, "dump": 6 }, "system": null,
        "children": [
          {
            "path": "tools/test/", "files": 2, "add": 57, "del": 0, "kinds": { "tests": 57 }, "system": null,
            "children": [
              {
                "path": "tools/test/component/", "files": 1, "add": 31, "del": 0, "kinds": { "tests": 31 }, "system": null
              },
              { "path": "tools/test/gating/", "files": 1, "add": 26, "del": 0, "kinds": { "tests": 26 }, "system": null }
            ]
          },
          { "path": "tools/api/", "files": 1, "add": 0, "del": 6, "kinds": { "dump": 6 }, "system": null }
        ]
      },
      {
        "path": "reader/", "files": 1, "add": 0, "del": 40, "kinds": { "dump": 40 }, "system": "reader",
        "children": [
          { "path": "reader/api/", "files": 1, "add": 0, "del": 40, "kinds": { "dump": 40 }, "system": "reader" }
        ]
      },
      {
        "path": "vault-form/", "files": 1, "add": 22, "del": 0, "kinds": { "dump": 22 }, "system": "vault-index",
        "children": [
          {
            "path": "vault-form/api/", "files": 1, "add": 22, "del": 0, "kinds": { "dump": 22 }, "system": "vault-index"
          }
        ]
      },
      {
        "path": "vault-check/", "files": 1, "add": 6, "del": 0, "kinds": { "dump": 6 }, "system": null,
        "children": [
          { "path": "vault-check/api/", "files": 1, "add": 6, "del": 0, "kinds": { "dump": 6 }, "system": null }
        ]
      }
    ],
    "largest": [
      {
        "path": "docs/plans/10-vault/11-record-form/dashboard.html", "add": 2100, "del": 0, "bin": false,
        "kind": "boards", "system": null
      },
      {
        "path": "docs/plans/10-vault/11-record-form/plan.js", "add": 641, "del": 0, "bin": false, "kind": "boards",
        "system": null
      },
      {
        "path": "docs/plans/10-vault/11-record-form/plan.json", "add": 640, "del": 0, "bin": false, "kind": "boards",
        "system": null
      },
      {
        "path": "docs/plans/10-vault/11-record-form/plan.md", "add": 180, "del": 0, "bin": false, "kind": "documents",
        "system": null
      },
      {
        "path": "vault/src/test/record/FormTest.txt", "add": 120, "del": 6, "bin": false, "kind": "tests",
        "system": "vault-index"
      },
      {
        "path": "vault/src/main/record/Form.txt", "add": 96, "del": 12, "bin": false, "kind": "code",
        "system": "vault-index"
      },
      {
        "path": "docs/plans/10-vault/11-record-form/final-implementation.md", "add": 70, "del": 0, "bin": false,
        "kind": "documents", "system": null
      },
      { "path": "vault/api/vault.api", "add": 58, "del": 11, "bin": false, "kind": "dump", "system": "vault-index" },
      { "path": "vault/src/main/read/Reader.txt", "add": 17, "del": 31, "bin": false, "kind": "code", "system": "vault" },
      {
        "path": "vault/src/test/record/KeyTest.txt", "add": 48, "del": 0, "bin": false, "kind": "tests",
        "system": "vault-index"
      },
      {
        "path": "vault/src/main/record/Key.txt", "add": 38, "del": 9, "bin": false, "kind": "code",
        "system": "vault-index"
      },
      {
        "path": "vault/src/main/record/Length.txt", "add": 44, "del": 0, "bin": false, "kind": "code",
        "system": "vault-index"
      },
      { "path": "docs/images/record.png", "add": 0, "del": 0, "bin": true, "kind": "documents", "system": null }
    ],
    "rest": { "files": 13, "add": 193, "del": 57 }
  }
}
```

</details>

What it must show:

- Final state: `1 of 4 not as planned`; `all 9`, `as planned 3`, `amended 2`, `deviated 1`, `dropped 1`, `deferred 1`,
  `pending 1`; `Consequences: changes from the plan · 2`, the second with no entry, in its system's tone.
- Who feels it: the Chip 3 alone on the first track, 4 alone on the second, 1, 2, 5, 6 and 7 on the third, 7 among them of a
  kind no table knows; 2 and 6 critical, 3 warning though its `compat` is `compatible`; 2 with the Pill `breaking` before
  `behaviour change`; the Badge `version · feat · a feature release · rides 0.2.0, unreleased`.
- Consequences: `RecordKey` in the tone warning with the Pill `worth noting`, `call · Supported Extension` and `implement ·
  not stated ?`; the first step of the conversion the same, with no system.
- The dump `vault/api/vault.api`: `188 → 235 lines`, `14 → 22 classes (+7 −1)`, `82 → 120 members (+31 −2)`; `2 classes
  moved in from reader/api/reader.api: not counted as added or removed.`; a Bar of `89 at the base`, `2 removed` and `31
  added`; `New classes: 1 interface · 1 abstract class · 1 open class · 2 final classes · 1 annotation class · 1 nested
  class.`; `an unrecorded removal`, `The dump lost 1 class and 2 members, and no API entry records a removal or a breaking
  change.`; `Named by an entry: 3 of the 5 new top-level types (and 1 file facade for top-level functions).`, `Length` and
  `Written` by none; `RecordForm` with its gate, `the dump does not record this gate`, and `Vault.form ↩`; `RecordKey` with
  `none supplied` and `no member of the dump takes it`.
- The dump `vault-form/api/vault-form.api`, new: `0 → 22 lines`, `nothing removed`, `0 of the 2 new top-level types`, and
  `TextForm`, `no API entry names it, so its tiers are not stated`. Then `Moved to another module, no declaration changed: 1
  class from tools/api/tools.api to vault-check/api/vault-check.api.`; `1 other dump did not change: site/api/site.api 7
  classes; nothing added or removed.`; and `Vault`, named by an added entry and not new.
- The lines by folder: `26 files changed`, `+4245 −126 lines`, `drawn: 990 lines of the kinds counted`. Without the
  generated boards the parts are `vault/` 556, `docs/plans/10-vault/11-record-form/` 284 (four folders drawn as one),
  `tools/` 63, `reader/api/` 40, `vault-form/api/` 22, `files at the root` 19 and `vault-check/api/` 6; with them the
  documents' folder comes first, with 3665. In `vault/`: `vault/src/` 483, `vault/api/` 69 and `its own files: 4 lines`.
  `vault/` is in `strong-neutral`, since it holds files of two systems; `vault/src/main/record/` in its system's tone. `The
  largest files · 10 of the kinds counted`, and 13 on the other side; `of the 13 largest; the other 13 files, +193 −57
  lines, summed in their folders`; the picture `binary`; `Rows whose files are found here (4 of 9):`.
- Tests: `Added 8`, `Amended 0` with `None recorded for this change.`, `Relevant 1`, `Other 0`; `gating · 3 classes · 12
  tests`, `component · 3 classes · 9 tests`, `deterministic · 1 class · 2 tests`, `no test set · 1 class · 1 test`; two
  classes named `form.test.js` and two named `MarkTest`, each a Card of its own; `KeyTest` `passed · 4 passed, 1 skipped`.
  By Row: `8 classes recorded · 7 linked to a Row`, since the class under Relevant is one of those added; `Code Rows with a
  linked class: 3 of 4`; `The mark of a record` with `skipped` under gating; and `OldFormTest`, `names old-form, not a Row
  of this board`.
- Context: `#10` and its ten items, `#11` `closed`, `this board`, `roadmap: The record's form`; `#16` and `#33` `closed ·
  not planned`; three follow-ups, one of them `not filed`; the notes `corrections`, `first form` and `paths`, in that order;
  four documents, the last with no address; `Repository work board`, which opens
  `other-owner/!.example-boards/docs/plans/board.json`.

**Board 6, `12-index`**, an issue at a Resolution: consequences by the plan with a change, a first release, a removal that no
released version had, and a test that failed.

```json
{
  "impact": {
    "basis": "plan", "summary": "A record is found by its key without reading the file.", "none": null,
    "release": {
      "bump": "feat", "version": "vault-index 0.1.0", "first": "vault-index 0.1.0",
      "note": "The index has no release yet."
    },
    "downstream": [
      {
        "who": "Programs that look a record up", "kind": "consumer", "system": "vault-index", "effect": "additive",
        "summary": "`index.find()` answers at once.", "link": "plan.md#4-consequences"
      }
    ],
    "adaptation": [
      {
        "who": "Programs that look a record up", "need": "optional", "system": "vault-index",
        "summary": "Ask the index in place of the reader."
      }
    ],
    "api": [
      {
        "surface": "`Index.find`", "change": "added", "tier": "experimental", "extendTier": "experimental",
        "system": "vault-index", "summary": "One record by its key."
      },
      {
        "surface": "`Index.lines`", "change": "removed", "tier": "experimental", "system": "vault-index",
        "summary": "It stood on the branch alone."
      }
    ],
    "conversion": [],
    "changes": [
      {
        "what": "`Index.lines` is gone", "why": "The first review found that nothing calls it",
        "when": "Quality Review 1", "entry": "api.1"
      }
    ],
    "source": "plan.md", "link": "plan.md#4-consequences"
  },
  "tests": {
    "base": "feat/issue-10-vault", "updated": "2027-03-12T07:40:00Z",
    "added": [
      {
        "class": "vault.index.KeyFormTest", "module": "vault", "testSet": "gating",
        "path": "vault/src/test/index/KeyFormTest.txt", "tests": 6, "rows": ["key-form"], "stage": "S1",
        "result": {
          "state": "failed", "passed": 4, "failed": 2, "pass": 1, "at": "2027-03-12T07:30:00Z",
          "note": "`a-b` with `c` reads as `a` with `b-c`."
        }
      },
      {
        "class": "vault.index.RebuildTest", "module": "vault", "testSet": "component",
        "path": "vault/src/test/index/RebuildTest.txt", "tests": 3, "rows": ["rebuild", "index-tests"], "stage": "S2"
      }
    ],
    "amended": [
      {
        "class": "vault.record.FormTest", "module": "vault", "testSet": "gating",
        "path": "vault/src/test/record/FormTest.txt", "tests": 10, "rows": ["key-form"], "stage": "S1",
        "result": { "state": "passed", "passed": 10, "pass": 1, "at": "2027-03-12T07:30:00Z" }
      }
    ],
    "relevant": []
  }
}
```

It must show: `partly reconciled` with `So far, as implementation recorded them; the landing reconciles the rest.`; `version
· feat · a feature release · first release, vault-index 0.1.0`; `Index.lines` `removed` in the tone neutral, its Card in its
system's; `Added 2`, `Amended 1`; `failed · 4 passed, 2 failed` with its note, and `not run yet`; By Row `3 classes recorded
· 3 linked to a Row` and, for `The form of a key`, `gating` `2 classes · 16 tests` with `failed`; `Not counted yet: …` under
Other; the two boards of its repository named with nothing to open, since its `links` name neither.

**Board 7, `13-writing`**, an issue whose run waits: consequences of which no version moves.

```json
{
  "impact": {
    "basis": "plan", "summary": null, "none": null,
    "release": {
      "bump": "none", "version": null, "nothingPublished": true, "note": "Writing is used inside the vault alone."
    },
    "downstream": [
      {
        "who": "Programs that write a vault", "kind": "consumer", "system": "vault", "effect": "none",
        "summary": "They call what they called before."
      }
    ],
    "adaptation": [
      { "who": "Programs that write a vault", "need": "none", "system": "vault", "summary": "Nothing to change." }
    ],
    "api": [], "conversion": [], "changes": [], "source": "plan.md", "link": "plan.md#4-consequences"
  }
}
```

It must show: `planned` with `Nothing reconciled yet: changes are recorded here as the work lands.`; `version · no version
moves · nothing published`; the box `No downstream impact recorded.` with `No downstream effect, so no version moves: …`; and
the four sections with 1, 1, 0 and 0.

**Board 9, `15-export`**, an escalated issue: consequences whose data says there are none.

```json
{
  "impact": {
    "basis": "plan", "summary": null, "none": "Nobody reads the exported file but the person who asked for it.",
    "release": null, "downstream": [], "adaptation": [], "api": [], "conversion": [], "changes": [], "source": "plan.md",
    "link": "plan.md#4-consequences"
  }
}
```

It must show: under Who feels it and Consequences the data's own words, `Nobody reads the exported file but the person who
asked for it.`, and `Source`; no Badge of a release.

**Board 10, `16-old-format`**, a cancelled issue: its stages.

```json
{
  "wip.stages": [
    {
      "id": "S1", "name": "The reader", "state": "done", "rows": ["old-records", "old-dates"],
      "started": "2027-01-29T10:00:00Z", "finished": "2027-01-29T10:55:00Z", "report": "A file of the old form is read."
    },
    {
      "id": "S2", "name": "Dates with no zone", "state": "current", "rows": ["old-dates"],
      "started": "2027-01-29T10:55:00Z"
    },
    { "id": "S3", "name": "The check", "kind": "check", "state": "todo" }
  ]
}
```

It must show: `3 stages × 2 Rows`, `1 Row built across two stages or more`, `every Row to be built is named by a stage`,
since both Rows are dropped; S2 and S3 `not finished when the run ended`; `2 stages` at the end of `Dates with no zone`; `No
tests recorded on this board.`

**Board 12, `18-reader-cache`**, a tracking issue closed with no merge of its own: consequences as built, two units' runs,
one of them with no time recorded, and no filing day.

<details><summary>What board 12 gains</summary>

```json
{
  "impact": {
    "basis": "as-built", "summary": "A second read costs nothing, and a cache never grows past its bound.", "none": null,
    "release": { "bump": "feat", "version": "reader 0.3.0", "note": "Both units go out in one release." },
    "downstream": [
      {
        "who": "Programs that read a file twice", "kind": "consumer", "system": "reader", "effect": "additive",
        "summary": "The second read is fast.", "link": "impact.md"
      }
    ],
    "adaptation": [], "api": [], "conversion": [], "changes": [],
    "units": [
      {
        "unit": "cache", "basis": "as-built", "summary": "The reader gains a cache of a hundred records.",
        "release": { "bump": "feat", "version": "reader-cache 0.1.0", "unreleased": true }, "compat": null,
        "source": "35-cache/impact.md", "link": "35-cache/impact.md", "changes": []
      },
      {
        "unit": "limits", "basis": "as-built", "summary": "The bound is a number its caller gives.",
        "release": { "bump": "none", "version": null, "nothingPublished": true }, "compat": null, "source": "impact.md",
        "link": null, "changes": []
      }
    ],
    "source": "impact.md", "link": "impact.md"
  },
  "rows.cache.unit.run": {
    "visits": [
      {
        "step": "research", "label": "Research", "family": "planning", "shade": 50, "from": "2027-01-21T09:30:00Z",
        "to": "2027-01-21T11:00:00Z", "ms": 5400000
      },
      {
        "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-01-21T11:00:00Z",
        "to": "2027-01-21T12:30:00Z", "ms": 5400000
      },
      {
        "step": "branch", "label": "Branch", "family": "build", "shade": 0, "from": "2027-01-21T12:30:00Z",
        "to": "2027-01-21T12:30:00Z", "ms": 0
      },
      {
        "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
        "from": "2027-01-22T08:00:00Z", "to": "2027-01-22T13:00:00Z", "ms": 18000000
      },
      {
        "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0, "from": "2027-01-22T13:00:00Z",
        "to": "2027-01-22T13:40:00Z", "ms": 2400000
      },
      {
        "step": "document", "label": "Document", "family": "landing", "shade": 0, "from": "2027-01-22T13:40:00Z",
        "to": "2027-01-22T14:10:00Z", "ms": 1800000
      },
      {
        "step": "merge", "label": "Merge", "family": "landing", "shade": 100, "from": "2027-01-22T14:10:00Z",
        "to": "2027-01-22T14:20:00Z", "ms": 600000
      }
    ],
    "activeMs": 33600000, "untimed": 0, "rows": 4, "asBuilt": { "as-planned": 3, "amended": 1 },
    "qa": [{ "pass": 1, "verdict": "approved", "at": "2027-01-22T13:40:00Z", "findings": { "code": 0 } }],
    "sized": "2027-01-21T09:30:00Z", "merged": "2027-01-22T14:20:00Z"
  },
  "rows.limits.unit.run": {
    "visits": [], "activeMs": 0, "untimed": 3, "rows": 2, "asBuilt": { "as-planned": 2 }, "qa": [],
    "merged": "2027-02-05T15:30:00Z"
  }
}
```

</details>

It must show: `as built` with `None: the impact as built is the impact the plan recorded.` and `Reconciled with no change
from the planned impact:` both units; on their Cards `version · feat · a feature release · new, unreleased · reader-cache
0.1.0` and `version · no version moves · nothing published`; `None recorded on its units' boards.` under each Tab of Tests,
and no By Row; Landing Order in two columns, the second `example-lib#36`; in the Run record `#35`, then `example-lib#36`
with no active time, on the clock at its merge; and `No unit on this board has a filing date mirrored from the repository
work board: there is nothing to draw yet.`

**Board 14, `60-one-reader`**, a roadmap whose units stand in several repositories: the days their boards were read with. One
unit's work was merged the day before its issue was filed, and one filing was read a day after the board's last update.

```json
{
  "rows.parts-form.unit.reading.created": "2027-03-05", "rows.parts-list.unit.reading.created": "2027-03-10",
  "rows.parts-list.unit.reading.landed": { "date": "2027-03-09" }, "rows.parts-index.unit.reading.created": "2027-03-09",
  "rows.page-reader.unit.reading.created": "2027-03-09", "rows.page-order.unit.reading.created": "2027-03-10",
  "rows.page-cache.unit.reading.created": "2027-03-10", "rows.page-keys.unit.reading.created": "2027-03-11",
  "rows.page-marks.unit.reading.created": "2027-03-11", "rows.old-parts.unit.reading.created": "2027-03-11",
  "rows.one-reader.unit.reading.created": "2027-03-13"
}
```

It must show: Landing Order in three columns, the last with units 3, 6 and 14; `parts-form` named as a landed run with none
mirrored, and `No unit's run has a step time or a merge recorded yet: there is nothing to put on the clock.`; the figure
with nine units filed from 5 to 13 March and one landed on 9 March; one landing dated before its filing, one unit with no
filing date, and three dropped; and `no projection: the lines stop at the last day recorded, ` with 13 March, while the
board's day is the 12th.

**Board 15, `61-list-order`**, an issue at its Implementation: its parent and the roadmap it stands on, consequences by the
plan with nothing reconciled, and a test class with each result, linked to no Row.

<details><summary>What board 15 gains</summary>

```json
{
  "parent": { "issue": 40, "title": "Lists and pages in one order", "board": "../40-one-order/dashboard.html" },
  "impact": {
    "basis": "plan", "summary": "Every list reads in one order, and a page's lists follow it.", "none": null,
    "release": { "bump": "feat", "version": "lists 0.1.0", "unreleased": true },
    "downstream": [
      {
        "who": "Pages that show a list", "kind": "system", "system": "books", "effect": "behaviour",
        "summary": "Entries may stand in another place than today.", "link": "plan.md#5-consequences"
      },
      {
        "who": "People who order a list by hand", "kind": "operator", "system": null, "effect": "additive",
        "summary": "The tool does it for them."
      }
    ],
    "adaptation": [
      {
        "who": "Pages that show a list", "need": "required", "system": "books",
        "summary": "Take the order from `lists/order`."
      }
    ],
    "api": [
      {
        "surface": "`ListOrder`", "change": "added", "tier": "experimental", "extendTier": "internal", "system": "lists",
        "summary": "The one order of a list."
      },
      {
        "surface": "`ListOrder.byPlace`", "change": "removed", "tier": "experimental", "system": "lists",
        "summary": "It stood on the branch for a day."
      }
    ],
    "conversion": [{ "what": "Give every entry of a list its number." }], "changes": [], "source": "plan.md",
    "link": "plan.md#5-consequences"
  },
  "tests": {
    "base": "main", "updated": "2027-03-12T08:00:00Z",
    "added": [
      {
        "class": "lists.order.NumberTest", "module": "lists", "testSet": "gating",
        "path": "lists/src/test/order/NumberTest.txt", "tests": 7, "stage": "S1",
        "result": { "state": "passed", "passed": 7, "at": "2027-03-12T07:20:00Z" }
      },
      {
        "class": "lists.sort.AlikeTest", "module": "lists", "testSet": "component",
        "path": "lists/src/test/sort/AlikeTest.txt", "tests": 5, "stage": "S3",
        "result": {
          "state": "failed", "passed": 4, "failed": 1, "at": "2027-03-12T07:20:00Z",
          "note": "Two entries of one number have no order."
        }
      },
      {
        "class": "lists.sort.LongListTest", "module": "lists", "testSet": "nonfunctional",
        "path": "lists/src/test/sort/LongListTest.txt", "tests": 1, "stage": "S3",
        "result": { "state": "skipped", "skipped": 1, "at": "2027-03-12T07:20:00Z" }
      },
      {
        "class": "lists.sort.NamesTest", "module": "lists", "testSet": "deterministic",
        "path": "lists/src/test/sort/NamesTest.txt", "tests": 4, "stage": "S5", "result": { "state": "not-run" }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "books.list.PageListTest", "module": "books", "testSet": "e2e",
        "path": "books/src/test/list/PageListTest.txt"
      }
    ],
    "other": {
      "byModule": {
        "tools": { "gating": 3 }, "books": { "gating": 4, "component": { "classes": 12, "tests": 96 }, "smoke": 2 }
      }
    }
  },
  "roadmap": {
    "issue": 40, "title": "Lists and pages in one order", "asOf": "2027-03-12T08:00:00Z",
    "items": [
      { "issue": 44, "title": "Order every list by hand", "state": "closed", "stateReason": "duplicate" },
      {
        "issue": 61, "title": "Lists: one order for every list", "state": "open",
        "ref": "../40-one-order/roadmap.md#1-lists"
      },
      { "issue": 70, "title": "A unit at every step", "state": "open" },
      { "issue": 62, "title": "The pages' own order" }
    ]
  }
}
```

</details>

It must show: `1 of 1 as planned so far`; `planned`; `version · feat · a feature release · new, unreleased: its first
release is its own · lists 0.1.0`; `ListOrder.byPlace` `removed` in the tone neutral; `7 stages × 8 Rows`, `2 Rows built
across two stages or more` and `1 Row to be built that no stage names`, `Lists written before`; `left for later` at the end
of `Lists ordered by name`; the stage with no id under `6`; `Added 4` with `passed`, `failed`, `skipped` and `not run yet`,
`Relevant 1` with `tests not counted`, `Other 21`: in `books` `gating` 4, `component` `12 (96 tests)`, `no test set` 2 and
`All` 18, in `tools` 3; `This board records no class linked to a Row, so every Row reads none linked.`; the roadmap `#40`
with `#44` `closed · duplicate`, `#62` with no state, and `#61`, `this board`, `its roadmap section`.

**Board 16, `70-every-step`**, a tracking issue whose units each stand at another step: its parent and roadmap, consequences
by the plan of which its one landed unit changed nothing, that unit's run, the days of most units, and a class that names no
Row.

<details><summary>What board 16 gains</summary>

```json
{
  "parent": { "issue": 40, "title": "Lists and pages in one order", "board": "../40-one-order/dashboard.html" },
  "impact": {
    "basis": "plan", "summary": "Shows a reader where every unit of a chain stands.", "none": null,
    "release": { "bump": "feat", "version": "lists 0.3.0" },
    "downstream": [
      {
        "who": "People who follow a chain", "kind": "operator", "system": "lists", "effect": "additive",
        "summary": "Each unit says its step.", "link": "architecture.md#4-consequences"
      }
    ],
    "adaptation": [], "api": [], "conversion": [], "changes": [{ "unit": "landed", "none": true }],
    "units": [
      {
        "unit": "landed", "basis": "as-built", "summary": "Each list gains a head, which a reader may leave out.",
        "release": { "bump": "feat", "version": "lists 0.3.0" }, "compat": null, "source": "71-landed/impact.md",
        "link": "71-landed/impact.md", "changes": []
      }
    ],
    "source": "architecture.md", "link": "architecture.md#4-consequences"
  },
  "roadmap": {
    "issue": 40, "title": "Lists and pages in one order", "asOf": "2027-03-12T08:00:00Z",
    "items": [
      { "issue": 44, "title": "Order every list by hand", "state": "closed", "stateReason": "duplicate" },
      { "issue": 61, "title": "Lists: one order for every list", "state": "open" },
      {
        "issue": 70, "title": "A unit at every step", "state": "open", "ref": "../40-one-order/roadmap.md#2-every-step",
        "section": "Every step"
      },
      { "issue": 62, "title": "The pages' own order" }
    ]
  },
  "rows.landed.unit.run": {
    "visits": [
      {
        "step": "sizing", "label": "Sizing", "family": "planning", "shade": 0, "from": "2027-02-04T10:30:00Z",
        "to": "2027-02-04T10:40:00Z", "ms": 600000
      },
      {
        "step": "research", "label": "Research", "family": "planning", "shade": 50, "from": "2027-02-04T10:40:00Z",
        "to": "2027-02-04T13:00:00Z", "ms": 8400000
      },
      {
        "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-02-05T08:00:00Z",
        "to": "2027-02-05T10:30:00Z", "ms": 9000000
      },
      {
        "step": "branch", "label": "Branch", "family": "build", "shade": 0, "from": "2027-02-05T10:30:00Z",
        "to": "2027-02-05T10:35:00Z", "ms": 300000
      },
      {
        "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
        "from": "2027-02-08T08:00:00Z", "to": "2027-02-08T15:30:00Z", "ms": 27000000
      },
      {
        "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 0, "from": "2027-02-09T08:00:00Z",
        "to": "2027-02-09T09:00:00Z", "ms": 3600000
      },
      {
        "step": "remediation", "label": "Correction", "family": "checking", "shade": 100, "from": "2027-02-09T09:00:00Z",
        "to": "2027-02-09T11:00:00Z", "ms": 7200000
      },
      {
        "step": "qa", "label": "Quality Review 2", "family": "checking", "shade": 0, "from": "2027-02-10T08:00:00Z",
        "to": "2027-02-10T08:45:00Z", "ms": 2700000
      },
      {
        "step": "document", "label": "Document", "family": "landing", "shade": 0, "from": "2027-02-10T08:45:00Z",
        "to": "2027-02-10T10:00:00Z", "ms": 4500000
      },
      {
        "step": "landing", "label": "Landing", "family": "landing", "shade": 50, "from": "2027-02-10T11:30:00Z",
        "to": "2027-02-10T12:00:00Z", "ms": 1800000
      }
    ],
    "activeMs": 65100000, "untimed": 0, "rows": 5, "asBuilt": { "as-planned": 4, "deviated": 1 },
    "qa": [
      {
        "pass": 1, "verdict": "changes-requested", "at": "2027-02-09T09:00:00Z", "route": "remediation",
        "findings": { "code": 2, "test": 1 }, "severity": { "minor": 1, "other": 2 }
      },
      { "pass": 2, "verdict": "approved", "at": "2027-02-10T08:45:00Z", "findings": { "code": 0 } }
    ],
    "sized": "2027-02-04T10:40:00Z", "merged": "2027-02-10T12:00:00Z"
  },
  "rows.landed.unit.dates": { "created": "2027-02-02", "landed": "2027-02-10" },
  "rows.sizing.unit.dates": { "created": "2027-02-02", "landed": null },
  "rows.interview.unit.dates": { "created": "2027-02-02", "landed": null },
  "rows.research.unit.dates": { "created": "2027-02-02", "landed": null },
  "rows.architecture.unit.dates": { "created": "2027-02-02", "landed": null },
  "rows.plan.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.branch.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.implementation.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.review.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.correction.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.document.unit.dates": { "created": "2027-02-03", "landed": null },
  "rows.landing.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.merge.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.escalated.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.cancelled.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.complete.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.next.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.dropped.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.deferred.unit.dates": { "created": "2027-02-04", "landed": null },
  "rows.complete.unit.tests": {
    "base": "feat/issue-70-every-step", "updated": "2027-03-11T09:00:00Z",
    "added": [
      {
        "class": "books.chain.CompleteTest", "module": "books", "testSet": "gating",
        "path": "books/src/test/chain/CompleteTest.txt", "tests": 3, "stage": "S1",
        "result": { "state": "passed", "passed": 3, "pass": 1, "at": "2027-03-11T09:00:00Z" }
      }
    ],
    "amended": [], "relevant": [], "rowNames": {}
  }
}
```

</details>

It must show: `partly reconciled · 1 of 18 units` and `None so far:` unit 1 `recorded no change to the initiative's
impact.`; under Tests `Added 1`, and in By Row `No class recorded on the units' boards names one of their Rows, so no unit
has a linked class.` and `Units with a linked class: 0 of 21`; Landing Order in two columns, `#88` after `#86` and `#89`
with an Arrow in the tone warning from each, and `#72`, `#76` and `#78` after `#71` with one in neutral; in the Run record
`#71` with its run, on both scales; seventeen units filed on 2, 3 and 4 February and one landed on the 10th; one unit with
no filing date, `#86`, and two out of the figure, `#89` and `#90`; the unit left for later has no issue and is no item of
it; and the Card `Roadmap item`, `#40 · 3 of 4 items`, with `#70`, `this board`, `roadmap: Every step`.

#### The index

`contract/fixtures/boards/index.json`: the nine boards that gain values take their new `revision`, and two repositories join
at its end, first `other-owner/example-books` with board 17, then `other-owner/example-parts` with board 18. Each of the two
has `kind` `plan-board`; its `title`; one document, its `key`, its `revision` and its `file`, `file:///home/example/<the
repository's name>/docs/plans/<folder>/plan.json`; and `html`, the `dashboard.html` beside that file. Neither is `live`. The
file is then 13,764 bytes, in the same form as today. No other line of it changes.

#### What the eighteen show between them

**The Tabs of each**, which the gating set holds by hand:

| Boards | Tabs | Under As built | Under Tests |
|---|---|---|---|
| 3, 5, 6, 15 | Design, Timeline, Decisions, As built, Tests | Final state, Who feels it, Consequences, How it was built | By Row, Added, Amended, Relevant, Other |
| 2, 4, 7, 8, 9, 10, 11, 18 | the same | the same | Added, Amended, Relevant, Other |
| 1, 16, 17 | the same, then Landing Order and Run record | Final state, Who feels it, Consequences | By Row, Added, Amended, Relevant, Other |
| 12, 14 | the same as 1 | the same as 1 | Added, Amended, Relevant, Other |
| 13 | the same, then Landing Order: it has no unit, so no Run record | the same as 1 | Added, Amended, Relevant, Other |

**Every entry of the eight new tables** shows on a board, outside a Legend; the gating case on states finds each:

| Table | Its entries, by the boards that show each |
|---|---|
| `RECONCILIATIONS` | planned 7, 9, 15; partly 1, 6, 16, 17; as built 2, 3, 5, 12, 18 |
| `COMPATIBILITIES` | the Pill `breaking` 3, 5; the Pill `worth noting` 1, 3, 5, 17 |
| `EFFECTS` | none 2, 5, 7; additive 1, 3, 5, 6, 12, 15 to 18; behaviour 1, 2, 3, 5, 15, 17; breaking 3, 5 |
| `NEEDS` | none 2, 5, 7, 18; optional 1, 2, 3, 6, 17; required 1, 15; breaking 1, 3, 5 |
| `API_CHANGES` | added 1, 2, 3, 5, 6, 15, 17; changed 2, 5; deprecated 1, 3; removed 3; unreleased 6, 15 |
| `DUMP_CHECKS` | nothing removed 2, 5; recorded 3; unrecorded 5 |
| `STAGE_ENDS` | 10, 18 |
| `TEST_RESULTS` | passed 1, 3, 5, 6, 15, 16, 17; failed 1, 6, 15; skipped 3, 5, 15; not run yet 1, 6, 15; untouched 1, 3, 15, 17 |

The names a word alone says: `PARTY_KINDS`, all five, `system` on 5 and 15; `TIERS`, `Supported Extension` on 5, `internal`
on 2, the others on 1; `EXTEND_TIERS`, `Supported Extension` on 5, `internal` on 2 and 15, `Experimental` on 1 and 6,
`Stable Core` on 2 and 3, `closed` on 1, 3, 5 and 17. Of the seven test sets, `uat` stands on 3 alone.

**What no document shows, and a component case holds instead:** the lines by folder of a change of documents and boards
alone; consequences on a landed board with no record of the dumps, and a landed unit with no figure of its dumps; `all <n>
as planned`; a stage at work while the run waits on you; a new interface whose tier asks for a gate that its entry does not
name; a folder of one system that also holds files outside every system's paths; a run that ended before its branch was cut,
with no stage; a Row that was dropped or deferred and that no stage touched; a loop of units that wait for one another;
among the waits a unit that is dropped, deferred or left for later, and one at work while its run waits on you; a run of a
unit's unit that has not merged; an option with no verdict or with one no table knows; a unit of a tracking board that
records tests of which none names a Row while another's do; under By Row a group of a tracking board that holds no unit; a
unit read to be under way in the board's own repository; an entry of the API whose words begin with no type's name; a bare
name in a gap's evidence, found from the board's own folder; an entry of the consequences, a change, a dump and a stage with
no name of its own; of a sentence with one form for one and another for several, the form that no board's count brings;
every other word that a table does not know; and faulty data, of which no document is made.

### The expected documents

`node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes the eighteen beside the five of the work
boards; run twice, the second run changes no byte, and none of the five ever changes. Each stage that joins a display to the
kind writes them anew at its end ([Stages](#stages)).

**Each is compared with the document that stood at the baseline**, by a throwaway script, at each such stage and once more
at the end: every key that stood stands on an element of the same kind with the same `text`, `time`, `tone`, `state`,
`glyph` and `value`. The result goes in `final-implementation.md`. No test can hold it, since none has the older document to
read.

**Each is read through twice, against what its board must show and the tables of the displays.** Before it is committed, as
text, the Tabs this change adds and the Context: every element with its words, its tone, its state and what it chooses; of
boards 1 to 4, whose data is long, what the kind words itself. And whole, in a browser beside the HTML board of the same
data, drawn by `node bin/dashboards.js preview <document> --out <page>`: before the package's first release at the latest,
as `CONTRIBUTING.md` allows where no browser is at hand, since no test set and no run of continuous integration has one
([What cannot be tested automatically](#what-cannot-be-tested-automatically)). A difference that [What is left to a renderer, what is left out, and
what is said otherwise](#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise) does not name is a finding.
What a reading corrected goes in the same record.

**Their size.** At the baseline the sixteen hold 8.06 MB, and the kind as it stands makes 0.54 MB more of boards 17 and 18.
A trial of these displays, drawn by the tables of this document over the eighteen, makes **17.1 MB, twice what stands**, the
largest, board 3, 3.2 MB. Boards 1 to 3 take half of it, their options, statements and folders drawn on two sides or in two
Tabs each. The build measures each and records it.

**The time.** On the machine of the build the suite takes 110 to 135 s from one run to another, where the baseline's
takes 54 to 68 s. Set by set, one after the other, with the baseline's of the same hour beside it: gating 26 s and 17 s,
component 7 s and 5 s, deterministic 5 s and 3 s, nonfunctional 84 s and 36 s, e2e 1 s both. The case that damages data
takes nine tenths of the nonfunctional set's ([What the damaged data costs](#nonfunctional)). Continuous integration
runs the baseline's suite in 77 s on Linux and in 129 s on Windows, so this one takes some 2.5 and 4.5 minutes there; a
job is ended after 15.

### Errors and logging

- A fault of the data is a `failure` with rule problems, each with its rule, its place and a message that says what was
  received. The new readers give the rules that stand, `field-required`, `field-type`, `field-form` and `tree-depth`; none is
  added, and each message that one of them words itself a component case compares whole. An entry named twice is no fault
  here ([The data read](#the-data-read)).
- A constructor throws a `TypeError` for a field that breaks its form. Every value of the data is checked before it reaches
  one, so such a throw is a defect of the kind.
- A reference, an address or a key that cannot be made is no fault: the words stand and open nothing. So is a change that
  names no entry, a class that names no Row, and a unit that no Row has.
- The code logs nothing: it is pure, and its caller has the outcome.

### The tests

The [Test plan](#test-plan) gives each case with the change of the code or the data that must make it fail. The sets, the
paths and the style are the package's, as [the plan of #10](../10-js-plan-board-core/plan.md#the-tests) and
`CONTRIBUTING.md` have them: `node:test` and `node:assert/strict`, one component file for each module at the module's path,
each case a sentence, and every expected value written out by hand and never made by another module.

| Set | What it holds of this change, and why there |
|---|---|
| component | every rule of this design once, in the file of the module that draws or reckons it, and each thing that no fixture board shows |
| gating | that the change may land: which folder imports from which; the kind on the eighteen fixture boards, its Tabs, its states, its Legends, its inspector and the seventeen cases; the work boards' five documents |
| deterministic | the same bytes for the same data, and keys that stay while the data grows; one file for each of the seven modules that move up |
| nonfunctional | no throw and no invalid document for the new fields damaged at any place, and large boards inside the stated time, two of them made so that a walk or a look-up that keeps nothing of what it found runs past it |
| e2e | a board's data to its drawing, with a Tab of this change |
| integration | no case: the kind reads no file and calls nothing outside the package |

What moves with its module is in the table of [What moves up](#what-moves-up). `component/boards/plan-board/models.js`
changes with `kind.js`: its `boardOf` makes `weighed`, `classes` and `lines` by the calls `kind.js` makes, in their order,
and it gains `unitRow(id, unit, fields)`, the data of a Row that is a unit. It still holds no expected value.

### The documents

The line numbers are those of the topic branch, which has taken in `8e89d93`.

**`README.md`**, two edits; `:13` and `:42` stay true:

- In the modules' table, row 1's state (`:27`): `the repository work board, the org work board and the issue board, whose
  Tabs Design and Timeline are built` becomes `the repository work board, the org work board and the issue board, all but
  its Tab Source`.
- The section `## The issue board` (`:172-197`). Its first paragraph becomes:

  > The kind `plan-board` reads an issue board's data file, `plan.json` (schema `plan-board/1`), of an issue, of a tracking
  > issue or of a roadmap, and makes its `board-elements/1` document: the header; the run, with its StepBar, the step it is
  > at and each finished step in a Tab of its own; the Tab `Design`, a Row for each part of the change with its gap, what
  > was weighed, the verdict and what was built; the Tab `Timeline`, with the time each step took and five Tiles; the Tab
  > `Decisions`, every option by the verdict it got; the Tab `As built`, with what was built and every difference from the
  > plan, who feels it, its consequences, and how it was built, stage by stage and folder by folder; and the Tab `Tests`,
  > the test classes by what the change did to them and by Row. A tracking issue's board has a Row for each unit, their
  > chain, a Card for each unit at work, the Tab `Landing Order` and, once a unit has a run or a filing day, the Tab `Run
  > record`. The board's Context stands at its foot, with the roadmap, the follow-ups, the trail, the documents and the
  > notes, and the inspector has an entry for everything that can be chosen. The HTML board's Tab `Source` has no
  > counterpart here. From `dashboards-js/`, this module runs as written:

  In its example the comment `// [ 'Design', 'Timeline' ]` becomes `// [ 'Design', 'Timeline', 'Decisions', 'As built',
  'Tests', 'Landing Order', 'Run record' ]`, since the board it reads is a tracking issue's with units' runs. The example is
  run once as written; Node may print the seven over several lines. The section's last paragraph stays.

**`CHANGELOG.md`**, `[Unreleased]`, `### Added`: the bullet of #10 (`:55-62`) loses its sentence `Its other Tabs are
planned.` and keeps its count of sixteen, which is what that change brought. One new bullet stands last, after the one on
`.github/workflows/post-footer.yml` (`:63-64`):

> - The other Tabs of the issue board in `dashboards-js`: Decisions; As built, with Final state, Who feels it, Consequences
>   and How it was built; Tests; and on a tracking issue's board Landing Order and Run record, its units' landed runs side
>   by side, their runs on one clock, and the units filed and landed. The board's Context stands at its foot, and the
>   inspector has an entry for everything these choose. The contract gains two fixture boards, their index's entries and
>   their expected documents, for cases that real boards hold; the expected documents of the other sixteen show the new
>   Tabs. It names nine more forms of selection key: an as-built state's statements, a stage, a Row at a stage, the test
>   classes of one set linked to a Row, a test class, an entry of the consequences, a new interface of an ABI dump, a folder
>   and a file.

Nothing goes under Changed: no name, no schema and no document of a released kind changes.

**`contract/README.md`**, the paragraph on selection keys (`:172-178`): after `` a section of a document's
`section:<path>#<anchor>`, `` come the words

> the statements of an as-built state `statements:<state>`, a stage's `stage:<id>`, or `stage:at/<n>` for one with no id, a
> Row at a stage `cell:<row>/<stage>`, the test classes of one set linked to a Row `tests:<row>/<set>`, a test class's
> `test:<list>/<what it is known by>`, an entry of the consequences `consequence:<section>/<n>`, a new interface of an ABI
> dump `seam:<dump>/<name>`, or `seam:at/<n>/<name>` for one of a dump with no path, a folder's `folder:<path>` and a file's
> `file:<path>`,

and the rest stands.

**`CONTRIBUTING.md`**, two edits. The bullet on where a kind of board stands (`:50-55`) gains after `which is no kind.` the
sentence `` `test/gating/folders.test.js` holds which of these folders may import from which. `` The bullet on the tests of
the fixture boards (`:73-75`) gains at its end:

> Only where no browser is at hand may that reading wait, until before the package's first release at the latest: the
> document is then read through as text before it is committed, and the record of the change names it among the readings
> still owed.

**Comments**: the opening comment of `kind.js` says which Tabs the kind draws and that the Tab Source is not among them; so
do the opening comments of `inspector.js`, `row-parts.js`, `legends.js`, `states.js`, `reading.js` and
`runs/{inspector,waits,read,states}.js` of what each gives up or gains. The comment of `src/index.js` names the kinds alone
and stays.

**Words.** Committed text says `expected board-elements/1 document`, `the kind's code` and `the fixture boards' index`, and
names the kinds of board as the organization does.

### Public surface

| Surface | Open or closed | Tier |
|---|---|---|
| `boardKinds`, its third kind drawing more of the same data | Open: the registry takes further kinds | Experimental, as [the architecture](../architecture.md#9-extension-and-stability) has the registry |
| The document's keys, its words and its arrangement | Closed: a consumer draws it and reads no key's form | Experimental, with the contract |
| Nine more forms of selection key | Open: a board may add a form without a new major | Experimental, with the contract |
| Two more fixture boards, and the sixteen with their other Tabs | Data the modules are held to | Experimental, with the contract |
| `src/boards/`, what moves up among it | Internal | Not reachable through the package's name |

No export is added to `src/index.js`, and nothing a consumer reaches is renamed or taken away. A value of the data that was
read past is now checked, so a file that holds one in another form is refused where it was drawn; none of the files at hand
does. No version moves: the package is private at `0.1.0-SNAPSHOT`.

### Stages

The board's Rows: `data-read`, `decisions-tab`, `as-built-tab`, `tests-tab`, `context`, `landing-order-tab`,
`units-runs-tab`, `shared-parts`, `expected-documents`, `tests`, `documents`. (`source-tab`, `kotlin-code` and `html-board`
are left as they are: the non-goals say so.) Every stage leaves the type check and the tests passing, so that each could
land by itself; all of them land in one change. A module's component test is written in the step that writes the module.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Shared parts | What a tracking board's runs share with the work boards, moved up to where any board can use it, those boards' documents staying the same | work | folders: Which folder may import from which; record: A run's record read; run: What a run's record says; landed-runs: The landed runs side by side; clock: The runs on one clock; flow: The work filed and landed; waits: What waits on what; entries: A run's and a day's entries |
| S2 | The data read | The consequences, the test classes, the lines by folder and the small fields read and checked, with no board of today refused | work | names: Names of any form, in order; impact: The consequences; classes: The test classes; footprint: The lines by folder; small-fields: The roadmap, follow-ups, notes and links; units: A unit's runs and days; data-files: The boards at hand read again |
| S3 | What is derived | What several displays need, worked out once: compatibility, how far reconciled, each class's set and result, the folders by their lines | work | states: The tables of states; consequences: The consequences weighed; classes: The classes' sets and results; folders: The folders by their lines |
| S4 | Decisions and the final state | The Tab Decisions, and what was built with every change from the plan | work | decisions: Decisions; statements: The statements by state; final-state: The Rows as built; changes: The changes from the planned consequences |
| S5 | Consequences | Who feels the change, what it asks of them, and what the public surface gained and lost | work | who: Who feels it; consequences: The four sections; dumps: The ABI dumps; merges: The classes after each unit's merge |
| S6 | How it was built | Each Row against the stages that built it, and the lines the change touched, folder by folder | work | rows-by-stage: The Rows by stage; footprint: The lines by folder; row-files: A Row's files in the change |
| S7 | Tests | The test classes by what the change did to them, by test set and by Row | work | classes: Added, amended and relevant; other: Every other test; by-row: By Row |
| S8 | Landing Order and Run record | A tracking issue's units in the order they can land, what waits on each, and their runs | work | order: Landing Order; waits: What waits on a unit; landed-runs: The landed runs; clock: The runs on one clock; flow: The units filed and landed |
| S9 | The Context | The roadmap, the follow-ups, the trail, the documents and the notes at the board's foot | work | roadmap: The roadmap; follow-ups: Follow-ups and related issues; trail: The trail; documents: Plans and documents; notes: Notes |
| S10 | The fixture boards | Two more fixture boards, the made-up ones filled for the new Tabs, and every expected document read through | work | additions: The made-up boards filled; two-boards: The two further boards; index: The index; expected: The expected documents; reading: Read through; held: Held by the tests |
| S11 | The documents | What the change adds, said where a reader looks for it | work | readme: The README; changelog: The CHANGELOG; contract: The contract's README and the guide for contributors; records: Notes in the earlier records |
| S12 | The checks | The whole change shown to hold | check | clean-copy: A clean copy; planted: Each case seen failing once; data-files: The boards at hand; coverage: The code that only real boards reached; sizes: Sizes and times |

S1 to S3 build on each other in their order. S4 needs S3; S5 to S9 need S4, whose first step takes the inspector apart, and
S8 needs S1; S10 needs them all, then S11, then S12. Below, a source path is
below `src/boards/plan-board/`, a test path below `test/component/boards/plan-board/`, unless it says otherwise, and a
module's own test file is `<module>.test.js`.

**What S4 to S9 do alike.** Each joins its display to the kind when it is drawn: its Tab, or its place in one, in `kind.js`
or `as-built-tab.js`, a new Tab with the case of `kind.test.js` on the Tabs of the smallest board; its entries in
`inspector.js` and its part of a Row's entry in `row-entry.js`; its Legends in `legends.js`; its names in the gating case on
Legends. A display whose neighbours are not drawn yet stands by itself: As built has the sub-Tabs drawn so far. Each writes
the sixteen documents anew at its end, and each is compared with the one at the baseline ([The expected
documents](#the-expected-documents)).

#### S1: Shared parts

Rows: `shared-parts`, `tests`. The steps are done in this order, which is that of the imports between the modules; after
each, `npm run typecheck`, `npm test` and `write-expected.js`, and the next only with the work boards' five documents
unchanged. Source paths are below `src/boards/`, test paths below `test/component/boards/`; each step also writes
`test/deterministic/boards/<name>.test.js`.

| Step | Files |
|---|---|
| `folders` | `test/gating/folders.test.js`; the tree keeps the rule at the baseline, so it is held from the first move on |
| `record` | `types.js`, `runs/types.js` (`Run`); `run-record.js`, `runs/read.js`; `run-record.test.js`, `runs/read.test.js` |
| `run` | `git mv runs/run.js run.js` and `git mv` of its test; `runs/{states,clock,inspector}.js`, `work-board/record.js`; `runs/items.js` (`lookIn`), `runs/items.test.js`, `runs/states.test.js` |
| `landed-runs` | `landed-runs.js`, `work-board/record.js`; `landed-runs.test.js`, `work-board/record.test.js` |
| `clock` | `git mv runs/clock.js clock.js` and `git mv` of its test; `runs/{items,inspector}.js` (`overAt`, `clockItems`), `work-board/record.js`, `org-work-board/record.js`; `runs/items.test.js`, `runs/inspector.test.js` |
| `flow` | `git mv runs/flow.js flow.js` and `git mv` of its test; `runs/{items,inspector}.js`, `work-board/{kind,runs}.js`, `org-work-board/{places,repositories}.js`; `work-board/runs.test.js`, `runs/inspector.test.js` |
| `waits` | `waits.js`, `runs/{waits,inspector}.js`, `work-board/kind.js`, `org-work-board/kind.js` (`waitsGraph(issueNodes(…))`); `waits.test.js`, `runs/waits.test.js`, `runs/inspector.test.js` |
| `entries` | `run-entries.js`, `runs/inspector.js`; `run-entries.test.js`, `runs/inspector.test.js` |

#### S2: The data read

Rows: `data-read`, `tests`. No document changes.

| Step | Files |
|---|---|
| `names` | `src/boards/reading.js` (`pairsOf`), `standing.js` (`eachOnce`); `test/component/boards/reading.test.js`, `test/deterministic/boards/reading.test.js`, `standing.test.js` |
| `impact` | `types.js`, `read-impact.js`, `read.js`; `read-impact.test.js` |
| `classes` | `types.js`, `read-classes.js`, `read.js`; `read-classes.test.js` |
| `footprint` | `types.js`, `read-footprint.js`, `read.js`; `read-footprint.test.js` |
| `small-fields` | `types.js`, `read.js`, `read-run.js` (`trail[].column` as `phase`); `read.test.js`, `read-run.test.js`, `history.test.js` |
| `units` | `types.js`, `read.js` (`run`, `runs`, `tests`, `dates`, the two days of `reading`); `read.test.js` |
| `data-files` | none changed: the kind over every `plan.json` at hand, with the count of boards made and each refusal; `final-implementation.md` |

#### S3: What is derived

Rows: `as-built-tab`, `tests-tab`, `tests`. No document changes; `kind.js` derives the three from here on.

| Step | Files |
|---|---|
| `states` | `states.js`, `references.js` (the new selection keys); `states.test.js`, `references.test.js` |
| `consequences` | `impact.js`, `kind.js`; `impact.test.js`, `models.js` |
| `classes` | `classes.js`, `kind.js`; `classes.test.js` |
| `folders` | `footprint.js`, `kind.js`; `footprint.test.js` |

#### S4: Decisions and the final state

Rows: `decisions-tab`, `as-built-tab`, `tests`.

| Step | Files |
|---|---|
| `decisions` | `entry-parts.js`, `row-entry.js` and `inspector.js` (taken apart, no key changed); `legends.js` (the walk into a Switch, the names of these displays); `decisions-tab.js`, `kind.js`; their tests; `test/gating/boards/plan-board/kind.test.js` (the case on Legends over every Tab drawn) |
| `statements` | `final-state.js`, `as-built-tab.js`; `inspector.js` (`statementEntries`) |
| `final-state` | `final-state.js`, `design.js` (`noneWords`, `builtMarks`), `row-parts.js` (`changeLines`); `design.test.js`, `row-parts.test.js` |
| `changes` | `final-state.js`, `legends.js`; the entry a change names stands as words, and is chosen from S5 on, when it has an entry of the inspector |

#### S5: Consequences

Rows: `as-built-tab`, `tests`.

| Step | Files |
|---|---|
| `who` | `who.js`, `consequences.js` (`releaseBadge`, `entryPills`, `consequenceEntries`), `as-built-tab.js`, `legends.js`, `inspector.js` |
| `consequences` | `consequences.js`, `dumps.js` (`tierBadges`), `row-entry.js` (`unitConsequence`), `final-state.js` (the choice of the entry a change names), `legends.js` |
| `dumps` | `dumps.js` (`dumpsPart`, `seamEntries`), `consequences.js` (the interface an entry names), `legends.js`, `inspector.js` |
| `merges` | `dumps.js` (`mergesPart`), `legends.js` |

#### S6: How it was built

Rows: `as-built-tab`, `tests`.

| Step | Files |
|---|---|
| `rows-by-stage` | `how-built.js`, `as-built-tab.js`, `row-entry.js`, `legends.js`, `inspector.js` |
| `footprint` | `folders.js`, `how-built.js`, `legends.js`, `inspector.js` |
| `row-files` | `folders.js` (`rowFilesPart`), `row-entry.js` |

#### S7: Tests

Rows: `tests-tab`, `tests`.

| Step | Files |
|---|---|
| `classes` | `tests-tab.js`, `kind.js`, `legends.js`, `inspector.js` (`classEntries`) |
| `other` | `tests-tab.js` |
| `by-row` | `tests-tab.js` (`linkedEntries`, `rowClassesPart`), `row-entry.js`, `legends.js`, `inspector.js` |

#### S8: Landing Order and Run record

Rows: `landing-order-tab`, `units-runs-tab`, `tests`.

| Step | Files |
|---|---|
| `order` | `landing-order.js`, `kind.js`, `legends.js` (`blocks`; `charging` of an accent Arrow alone) |
| `waits` | `landing-order.js` (`waitsPart`), `row-entry.js` |
| `landed-runs` | `record-tab.js`, `tiles.js` (`resultOf`), `row-entry.js` (`landedRunPart`), `inspector.js` (`runEntries`), `kind.js`; `tiles.test.js` |
| `clock` | `record-tab.js` |
| `flow` | `record-tab.js` (`dayEntries`), `inspector.js` |

#### S9: The Context

Rows: `context`, `tests`. All in `context.js` and its test; the first step joins it to the footer in `kind.js`, and has the
gating case on the inspector walk the footer.

| Step | Files |
|---|---|
| `roadmap` | `context.js`, `row-parts.js` (`heldLines`), `kind.js`, `legends.js`; `row-parts.test.js`, `test/gating/boards/plan-board/kind.test.js` |
| `follow-ups`, `trail`, `documents`, `notes` | `context.js` |

#### S10: The fixture boards

Rows: `expected-documents`, `tests`. No JSON is typed ([The fixture boards](#the-fixture-boards)).

| Step | Files |
|---|---|
| `additions` | the `plan.json` files of boards 5, 6, 7, 9, 10, 12, 14, 15 and 16 below `contract/fixtures/boards/` |
| `two-boards` | the `plan.json` files of boards 17 and 18 |
| `index` | `contract/fixtures/boards/index.json` |
| `expected` | the eighteen expected documents below `contract/fixtures/expected/`, by `write-expected.js` |
| `reading` | the reading as text: no file but what it corrects; what was read goes in `final-implementation.md` |
| `held` | `test/gating/boards/plan-board/kind.test.js` (the count, the new tables, the Tabs, the seventeen cases); `kind.test.js` of the deterministic, nonfunctional and e2e sets |

The data, the index, the documents and the count of boards are one step to the tests: they pass again when all four stand.

#### S11: The documents

Rows: `documents`.

| Step | Files |
|---|---|
| `readme` | `README.md` |
| `changelog` | `CHANGELOG.md` |
| `contract` | `contract/README.md`, `CONTRIBUTING.md` |
| `records` | `consequences.md` of `5-contract`, `6-js-elements`, `8-js-work-board`, `9-js-org-work-board` and `10-js-plan-board-core`, when the build is recorded ([Documentation impact](#documentation-impact)) |

#### S12: The checks

Rows: none; it checks all.

| Step | Files |
|---|---|
| `clean-copy` | none changed: a clean copy, `npm ci`, the [runs](#runs); `write-expected.js` twice; `git diff --stat` for what must not change |
| `planted` | a scratch copy; what each planted change made fail goes in `final-implementation.md` |
| `data-files` | the kind over every `plan.json` of this repository, of the skill and, where they stand beside it, of other checkouts, those told by their number alone; the skill's template compared once more ([A1](#assumptions)); `final-implementation.md` |
| `coverage` | the blocks of the kind's code, the new modules among them, that the twelve files of #10's record reach and the eighteen fixture boards do not: none, or each named with the component case that holds it; of what the other files alone reach, the count, what it is, and for each a component case seen to fail with another value in it; `final-implementation.md` |
| `sizes` | each expected document's size, and each set's time before and after; `final-implementation.md` |

Continuous integration runs on the change's pull request and is read there; it is no step of a stage.

## File-by-file changes

What [the plan of #10](../10-js-plan-board-core/plan.md#file-by-file-changes) asks of every source file holds here: an
opening comment that says what the module is and what it guarantees; `//region` in the longer ones; JSDoc on every exported
function and typedef, with `@param`, `@returns` and, where it applies, `@throws`; `//language=RegExp` and a reading above
each regular expression; relative imports with their `.js`; every field `readonly`, every list `readonly T[]`, every
returned object and exported table frozen. Every function is pure and keeps nothing between calls. A **reader** has the form
`(value, path, found) => T | undefined`, gathers its faults in `found`, the one argument it changes, and never throws.
Everything else gives a value, `undefined` or an empty list where there is nothing to draw, never a failure, and throws for
no value a reader has let through; `makeTree` alone gives an `Outcome`. No file logs. A module may export a further name to
its neighbours where the build needs it.

In the signatures `Element`, `Group`, `Tab`, `Panel`, `Pill`, `Badge`, `Row` of the elements and so on are the contract's
types of `src/elements/types.js`; `Row`, `Board` and what [The data read](#the-data-read) names are the kind's; `Entry` is
`InspectorEntry`; and `?` after a result says `| undefined`. Paths are under `dashboards-js/`.

### Modules any board uses: `src/boards/`

The records, the shapes and what changes inside each moved module are in [What moves up](#what-moves-up); these are the
signatures.

```js
// run-record.js (new). Imports calendar.js, looks.js, names.js, reading.js.
export const readReviews: Reader<readonly Review[]>
export const readRun: Reader<Run>

// run.js (moved from runs/). Imports calendar.js, looks.js, names.js, parts.js, reviews.js, words.js, elements/.
export function visitsOf(run: Run | undefined): readonly Visit[]                // unchanged, as are the next three
export function activeSeconds(run: Run | undefined): number
export function timeByKind(run: Run | undefined): readonly (readonly [WorkKind, number])[]
export function timeOf(moment: Moment | undefined, second: number): number?
export function activeWords(run: Run | undefined, isOpen: boolean): string
export function asBuiltShares(run: Run, key: string): readonly Part[]
export function asBuiltBar(run: Run, key: string): readonly Element[]
export function slotsOf(reviews: readonly Review[], lookOf: (review: Review) => ReviewLook, key: string): readonly Slot[]
export function reviewSlots(run: Run, lookOf: (review: Review) => ReviewLook, key: string, slots: number): readonly Element[]

// landed-runs.js (new). Imports run.js, visits.js, links.js, looks.js, parts.js, words.js, elements/.
export function landedRunsOf(runs: { groups: readonly RunGroup[], missing: readonly Issue[] }, setting: RecordSetting,
    place: Place): readonly Element[]

// clock.js (moved from runs/). Imports run.js, visits.js, calendar.js, links.js, names.js, parts.js, words.js, elements/.
export function landedAt(item: Pick<ClockItem, "run" | "landed">): number?
export function clockRuns(groups: readonly ClockGroup[]): { runs, unplaced, peak }    // today's; a run holds its item and group
export function clockOf(groups: readonly ClockGroup[], place: Place, setting: ClockSetting): Group

// flow.js (moved from runs/). Imports calendar.js, links.js, parts.js, words.js, elements/.
export const LARGE_FRAME: FlowFrame, SMALL_FRAME: FlowFrame
export function flowModel(items: readonly FlowItem[], boardDay?: number): Flow
export function dayKey(day: number): string
export function labelledDays(first: number, count: number, x: (index: number) => number, width: number): readonly number[]
export function flowOf(flow: Flow, setting: FlowSetting, place: Place): Group

// waits.js (new). Imports reading.js (byCodeUnits), parts.js, words.js, elements/.
export function waitsGraph<N extends WaitNode>(nodes: readonly N[]): WaitsGraph<N>      // { nodes, up, compare }
export function reach(graph: WaitsGraph, centre: string): Reach
export function tracksOf<N extends WaitNode>(graph: WaitsGraph<N>, reached: Reach): readonly (readonly [number, readonly N[]])[]
export function waitsOrbit(key: string, graph: WaitsGraph, node: WaitNode, reached: Reach): Element
export function waitsList<N extends WaitNode>(key: string, graph: WaitsGraph<N>, node: N, reached: Reach,
    wordsOf: (node: N) => { name: string, state: string }): readonly Element[]
export function waitsLegend(key: string, classes: readonly WaitClass[], drawn: readonly WaitNode[], centre: string): Legend?

// run-entries.js (new). Imports run.js, visits.js, reviews.js, calendar.js, links.js, looks.js, names.js, parts.js,
// words.js, elements/, and of flow.js the types of a day.
export function landedLine(key: string, item: RunItem): Element?
export function runParts(key: string, item: RunItem): readonly Element[]
export function dayEntry(day: FlowDay, setting: Pick<FlowSetting, "about" | "dayKey" | "kicker">, place: Place): Entry
```

| File | What changes |
|---|---|
| `types.js` | gains `Run` |
| `reading.js` | gains `export function pairsOf<T>(entry: Reader<T>): Reader<readonly (readonly [string, T])[]>`, beside `namedOf`, whose comment says when each is used; exports `wrongType`, which the kind's reader of a count or a list calls |

### The boards of runs and the two work boards

| File | What changes |
|---|---|
| `src/boards/runs/items.js` (new) | `lookIn(row)`, `runItem(row)`, `overAt(row)`, `clockItems(model, repo?)`, `flowItems(rows)`, `ISSUE_FLOW` ([What moves up](#what-moves-up)) |
| `src/boards/runs/types.js` | `Run` by alias |
| `src/boards/runs/read.js` | gives up `:46-119`; imports `readReviews` and `readRun` |
| `src/boards/runs/states.js` | gains `isUnderWay(status: string): boolean`, from `run.js:61` |
| `src/boards/runs/waits.js` | makes the nodes, `issueNodes(models, place)`, and keeps its ranking, its Tab and its table of classes, over the moved graph |
| `src/boards/runs/inspector.js` | gives up what `run-entries.js` holds, and hands it `runItem(row)` |
| `src/boards/work-board/record.js` | keeps `landedRuns`, which gives `RunGroup`s, `parentTitle`, `VERDICT_MEANINGS`, its words and `recordTab` |
| `src/boards/work-board/{kind,runs}.js`, `src/boards/org-work-board/{kind,record,places,repositories}.js` | import the moved modules, and hand them the items of `runs/items.js` and the nodes of `runs/waits.js` |

### `src/boards/plan-board/`: the readers

Each imports `../reading.js` alone, and `read-classes.js` nothing of the other two.

```js
// read-impact.js (new)
export const readImpact: Reader<Impact>
// internal: the readers of a release, of an entry of each section, of a change, a unit and a dump
// read-classes.js (new)
export const readTests: Reader<Tests>
// read-footprint.js (new)
export const readFootprint: Reader<Footprint>        // a folder's reader knows its depth: past MAX_LEVELS it is `tree-depth`
```

| File | What changes |
|---|---|
| `types.js` | gains the types of [The data read](#the-data-read) and of what is derived; `Board` gains `weighed?`, `classes`, `lines?` |
| `read.js` | reads the new fields of the board, of `asBuilt`, of a unit and of its `reading`; its roadmap, follow-ups, notes and links are readers of its own |
| `read-run.js` | `readTrail` (`:102`) stays for a mirror; the board's own trail is read by `readPhasedTrail`, with `column` as `phase` |

### `src/boards/plan-board/`: what is derived

```js
// impact.js (new). Imports standing.js, looks.js (known), parts.js (titleWords), systems.js.
export const SECTIONS: Readonly<Record<keyof Weighed["sections"], { title: string, question: string }>>
export function weighedOf(model: PlanBoard, standing: Standing, chain?: UnitChain): Weighed?
export function entryNamed(address: string | undefined, weighed: Pick<Weighed, "sections">): WeighedEntry?
export function releaseWords(release: Weighed["release"], short: boolean): string?
export function systemOfEntry(entry: Effect, model: PlanBoard): PlanSystem?

// classes.js (new). Imports standing.js (eachOnce), states.js (TEST_RESULTS), looks.js, parts.js (keyPart).
export const TEST_SETS: Readonly<Record<TestSetName, { code?: string, words: string, tone: Tone }>>
export function classesOf(model: PlanBoard): Classes
// { added, amended, relevant, each }, with the classes of each Row held by its id
export function setOf(item: TestClass): TestSetName
export function outcomeOf(result: TestClass["result"]): Outcome      // a name of TEST_RESULTS
export function outcomeWords(result: TestClass["result"]): string
export function worstOf(classes: readonly Classed[]): Outcome
export function linkedTo(row: Row, classes: Classes): readonly Classed[]
export function otherOf(tests: Tests | undefined):
    readonly { module: string, sets: ReadonlyMap<TestSetName, { classes: number, tests?: number }>, all: number }[]
export function testsIn(classes: readonly Classed[]): number?      // undefined where none of them counts its tests

// footprint.js (new). Imports standing.js, references.js, systems.js, reading.js (byCodeUnits).
export const FILE_KINDS: Readonly<Record<string, string>>, COUNTED: readonly string[]
export function linesOf(model: PlanBoard, refs: References): Lined?
export function countedIn(folder: Folder, kinds: readonly string[]): number
export function foldersIn(folder: Folder, kinds: readonly string[]): readonly Shown[]
export function folderTone(folder: Folder, kinds: readonly string[], model: PlanBoard): Tone
export function rowsAt(lines: Lined, path: string): readonly string[]      // Row ids, in the order of the board's Rows
```

`classesOf` and `linesOf` hold what is asked for by Row, by folder and by file in Maps, so that no display searches one list
for each entry of another.

| File | What changes |
|---|---|
| `standing.js` | exports `eachOnce<T>(entries: readonly T[], identity: (entry: T) => string?): readonly T[]` |
| `states.js` | [the eight tables](#the-new-tables-of-states), `PARTY_KINDS`, `TIERS`, `EXTEND_TIERS` |
| `references.js` | gains `statementsKey`, `stageKey`, `cellKey`, `linkedKey`, `classKey`, `consequenceKey`, `seamKey`, `folderKey` and `fileKey`, each a text from the identities it names; each display and the inspector take a key from here |

### `src/boards/plan-board/`: the displays

Each takes the `Board` and gives frozen elements; the elements, the keys and the words are in the section of its display.

```js
// entry-parts.js (new): what entries of the inspector are made of, taken out of inspector.js as it stands
export function disclosed(key: string, text: string, children: readonly (Element | undefined)[]): Disclosure?
export function headedProse(key: string, words: string, text: string | undefined, board: Board): Group?
export function headedList(key: string, words: string, texts: readonly string[], board: Board): Group?
export function referenceFact(key: string, label: string, address: string | undefined, board: Board): Group?
export function rowName(key: string, row: Row, board: Board): Element
// row-entry.js (new)
export function rowEntry(row: Row, board: Board): Entry
// decisions-tab.js, as-built-tab.js, final-state.js, who.js (new)
export function decisionsTab(board: Board): Tab
export function asBuiltTab(board: Board): Tab
export function finalState(board: Board): Tab;            export function statementEntries(board: Board): readonly Entry[]
export function whoFeelsIt(board: Board): Tab
// consequences.js (new)
export function consequencesTab(board: Board): Tab;       export function consequenceEntries(board: Board): readonly Entry[]
export function unitConsequence(key: string, row: Row, board: Board): Element?
export function entryPills(key: string, weighed: WeighedEntry, board: Board): readonly Element[]
export function releaseBadge(key: string, release: Weighed["release"], short?: boolean): Badge?
// dumps.js (new)
export function dumpsPart(key: string, board: Board): readonly Element[]
export function mergesPart(key: string, board: Board): readonly Element[]
export function tierBadges(key: string, entry: ApiChange | undefined, subject?: string): readonly Badge[]
export function seamEntries(board: Board): readonly Entry[]
// how-built.js (new)
export function howItWasBuilt(board: Board): Tab
export function stageEntries(board: Board): readonly Entry[];    export function cellEntries(board: Board): readonly Entry[]
export function stagesPart(key: string, row: Row, board: Board): Element?
// folders.js (new)
export function foldersPart(key: string, board: Board): Panel;   export function folderEntries(board: Board): readonly Entry[]
export function rowFilesPart(key: string, row: Row, board: Board): Element?
// tests-tab.js (new)
export function testsTab(board: Board): Tab
export function classEntries(board: Board): readonly Entry[];    export function linkedEntries(board: Board): readonly Entry[]
export function rowClassesPart(key: string, row: Row, board: Board): Element?
// landing-order.js (new)
export function landingOrderTab(board: Board): Tab
export function waitsPart(key: string, row: Row, board: Board): Element?
// record-tab.js (new)
export function recordTab(board: Board): Tab?
export function runEntries(board: Board): readonly Entry[];      export function dayEntries(board: Board): readonly Entry[]
export function landedRunPart(key: string, row: Row, board: Board): Element?
// context.js (new)
export function contextPanel(board: Board): Panel
```

`consequences.js` imports `dumps.js`, for its section on the API and for the two Badges of an entry's tiers; `dumps.js`
imports no module of a display. `who.js` imports `consequences.js`. No module of a display imports `inspector.js` or
`row-entry.js`.

| File | What changes |
|---|---|
| `inspector.js` | `inspectorOf(board)`, the options and the sections; the lists of the other entries joined in [their order](#keys-and-selection); gives `:230-247` to `row-parts.js` and its other parts to `entry-parts.js` and `row-entry.js` |
| `row-parts.js` | gains `changeLines(key, changes, board)`; exports `heldLines(key, row, board)`, which `runLine` goes on calling |
| `design.js` | exports `noneWords(board): string` (`:346`) and `builtMarks(row, board): readonly Mark[]`, the marks `cellMarks` (`:229`) gives a Row's As built Cell |
| `tiles.js` | exports `resultOf(review, { route, over })` (`:212`) → a look of `REVIEW_RESULTS` by its name; the Tile hands it `routeOf(run, review.pass)` |
| `legends.js` | the names of [The Legends, as a whole](#the-legends-as-a-whole); `drawnIn` walks a Switch's two sides; `charging` asks for an Arrow in the tone accent |
| `kind.js` | derives `weighed`, `classes` and `lines` in `boardOf`; joins the Tabs and the Context ([The kind](#the-kind)) |

### Outside `src/`

| File | What changes |
|---|---|
| `contract/fixtures/boards/**/plan.json` | nine changed, two new ([The fixture boards](#the-fixture-boards)) |
| `contract/fixtures/boards/index.json` | [The index](#the-index) |
| `contract/fixtures/expected/**/plan.json` | sixteen changed, two new, by `write-expected.js` |
| `README.md`, `CHANGELOG.md`, `contract/README.md`, `CONTRIBUTING.md` | [The documents](#the-documents) |

### Test files

Paths are under `dashboards-js/test/`.

| File | What changes |
|---|---|
| `gating/folders.test.js` (new) | which folder imports from which |
| `gating/boards/plan-board/kind.test.js` | the count; the new tables; the Legends over every display; the footer; the Tabs; the seventeen cases |
| `component/boards/{run,clock,flow}.test.js` (moved from `component/boards/runs/`) | on the records; new cases |
| `component/boards/{run-record,landed-runs,waits,run-entries}.test.js` (new) | the moved cases and new ones |
| `component/boards/runs/waits.test.js` | gives up the two cases that move |
| `component/boards/runs/{read,states,inspector}.test.js`, `component/boards/work-board/{record,runs}.test.js` | a new case each in the first three; the import lines, and the helper of `record.test.js` |
| `component/boards/runs/items.test.js` (new) | the records made from a Row |
| `component/boards/reading.test.js` | `pairsOf` |
| `component/boards/plan-board/` | twenty new files, one for each new module; `models.js` and the files of `read`, `read-run`, `history`, `standing`, `states`, `references`, `timeline`, `legends`, `tiles`, `design`, `row-parts` and `inspector` changed, and `kind.test.js`, whose smallest board has the new Tabs; the cases of `inspector.test.js` on a Row's entry move to `row-entry.test.js` |
| `deterministic/boards/{run-record,run,landed-runs,clock,flow,waits,run-entries}.test.js` (new) | one case for each function, by `assertSteady` |
| `deterministic/boards/reading.test.js`, `deterministic/boards/plan-board/kind.test.js` | new cases |
| `nonfunctional/boards/plan-board/kind.test.js` | two more documents of the damaged data; three large boards |
| `e2e/boards/plan-board/kind.test.js` | names its board, and a Tab of this change |

### Not changed, and why

`package.json`, `package-lock.json`, `tsconfig.json`, `.github/`: no dependency, no script, and the new files stand under
the globs that run. `src/index.js`, `src/kinds/`, `src/elements/`, `src/preview/`, `src/cli/` and `bin/`: the kind is
registered, and the preview draws the new documents as it stands. `contract/schema/`, `contract/tokens/` and
`contract/vocabulary/`. The data documents of boards 1 to 4, 8, 11 and 13, and of the five work boards with their expected
documents. `test/gating/contract/`, `test/gating/index.test.js`, `test/gating/boards/support.js` and `write-expected.js`,
which go by the index.

## Documentation impact

**Levels**, as [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md) has them.
Level 1, in the code: the opening comment of each new module and of each that gives up or gains a part, the JSDoc of every
export and helper, the reading of each regular expression, the opening comment of each test file. Level 2: nothing
generated. Level 3: `README.md`, `CHANGELOG.md`, `contract/README.md` and `CONTRIBUTING.md`, with the texts of [The
documents](#the-documents). Level 4: this plan, `consequences.md` and `final-implementation.md`.

**README currency.** The change adds Tabs that the README says are planned, so the README changes with it, as
[R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has it.

**Dated notes in the earlier records**, by additions alone, made when the build is recorded; `<date>` is that day. The note
of a table's row stands at the head of its first cell, that of a bullet or a paragraph at its end. `[i11]` is defined in
each of the five records. In the records the names of files, folders and functions stand in code spans, as their neighbours
do.

| Where | The note |
|---|---|
| [`../5-contract/consequences.md`, section 6](../5-contract/consequences.md#6-follow-ups-this-unit-leaves), the row at `:179` | `**Noted <date> ([issue 11][i11]):** two more issue and tracking boards are added, and the sixteen show their other Tabs.` |
| [the same file, section 7](../5-contract/consequences.md#7-known-gaps), the row at `:196` | `**Noted <date> ([issue 11][i11]):** the keys of the issue and tracking boards' other Tabs are held in the same way.` |
| [`../6-js-elements/consequences.md`, section 4](../6-js-elements/consequences.md#4-sibling-units), the bullet at `:113-116` | `**Noted <date> ([issue 11][i11]):** the issue board's other Tabs join that kind and register none of their own.` |
| [`../8-js-work-board/consequences.md`, section 4](../8-js-work-board/consequences.md#4-sibling-units), the bullet on every later kind (`:91-100`) | `**Noted <date> ([issue 11][i11]):** a run's record and what it says, the landed runs side by side, the runs on one clock, the figure of days, what waits on what and the inspector's entries of a run and of a day moved up to src/boards/, for a tracking board's units. A name of the data that may hold any character, such as a note's, enters a key through keyPart.` |
| the same section, the bullet at `:105-109` | `**Noted <date> ([issue 11][i11]):** the two further fixture boards stand at keys of that form too.` |
| [the same file, section 6](../8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row at `:179` | `**Closed** ([issue 11][i11]): the issue board's other Tabs, and two more fixture boards.` |
| [`../9-js-org-work-board/consequences.md`, section 4](../9-js-org-work-board/consequences.md#4-sibling-units), the bullet at `:102-111` | `**Noted <date> ([issue 11][i11]):** what a tracking board's runs need moved up in the same way: a run's record, the landed runs, the clock, the figure of days, what waits on what.` |
| the same section, the bullet at `:143-146` | `**Noted <date> ([issue 11][i11]):** it lists eighteen.` |
| [the same file, section 6](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row at `:192` | `**Closed** ([issue 11][i11]): the issue board's other Tabs, and two more fixture boards.` |
| [`../10-js-plan-board-core/consequences.md`, section 4](../10-js-plan-board-core/consequences.md#4-sibling-units), the bullet on #11 (`:103-120`) | `**Noted <date> ([issue 11][i11]):** built so. More moved up than the three modules named here: the reader of a run's record, what a run's record says, the graph of what waits on what, and the inspector's entries of a run and of a day.` |
| the same section, the bullets on #15 (`:125-127`) and on #20 and #21 (`:138-146`) | `**Noted <date> ([issue 11][i11]):** eighteen documents now, which hold this board's other Tabs too.` |
| the same section, the bullet on #29 (`:154-157`) | `**Noted <date> ([issue 11][i11]):** twenty-three boards, five of them live copies; the two more are among those that 60-one-reader opens.` |
| [the same file, section 5](../10-js-plan-board-core/consequences.md#5-neighbouring-issues), the bullet on #50 (`:192-193`) | `**Noted <date> ([issue 11][i11]):** a tracking board's figure names the last day recorded where that is later than the board's, so its caption is true.` |
| [the same file, section 6](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves), the row at `:222` | `**Closed** ([issue 11][i11]).` |
| the same table, the row at `:232` | `**Closed** ([issue 11][i11]): two more fixture boards show each of them.` |
| [the same file, section 7](../10-js-plan-board-core/consequences.md#7-known-gaps), the row at `:251` | `**Noted <date> ([issue 11][i11]):** the cases below this table show on two more fixture boards, each held at its element by a gating case.` |
| the same table, the row at `:256` | `**Closed** ([issue 11][i11]): the fixture board 3-parts-form shows it.` |
| the same section, the paragraph with its list (`:260-272`) | `**Noted <date> ([issue 11][i11]):** each shows on 2-page-reader of other-owner/example-books or on 3-parts-form of other-owner/example-parts.` |
| [the same file, section 8](../10-js-plan-board-core/consequences.md#8-the-plans-assumptions-and-follow-ups-as-built), assumption A4 (`:288-290`) | `**Noted <date> ([issue 11][i11]):** eighteen now, and the cases of real data among them.` |

The records of `4-repository-foundation` and `7-js-preview` need no note, nor does
[`../architecture.md`](../architecture.md): its section 8.1 leaves the Source Tab to the HTML board already.

## Test plan

Paths are under `dashboards-js/test/`. Data is given as the fields beside what `planData` adds (`o/r`, issue 1,
`docs/plans/1-a`). Where a row names a table or a list of the design, its case holds every row of it, with the keys and the
words written out by hand.

**Each case is seen failing once.** The column **Planted** is the change that must make the case fail: where a rule names a
place, an order or a count, it is the nearest other reading of that rule. The build makes each on a scratch copy, sees the
case fail for the reason it names, takes the change back, and records both in `final-implementation.md`; nothing planted is
committed. The column **Also** says what else is expected to fail with it: `D` with numbers, the gating and deterministic
cases that hold the expected documents of those boards, and `W` those of the work boards; `—`, nothing, so that this case
alone holds the rule. Most of the numbers were seen on a trial of these displays over the eighteen boards. A case for which
the build finds something else says so in the record.

### component: the shared modules

A moved case keeps its name, its data and its assertions, but for the record it hands in ([What moves up](#what-moves-up));
the planted change of each moved case is the one its first writing had. New, but for the two marked as moved:

| File below `component/boards/` | Case | Gives, and expects | Planted | Also |
|---|---|---|---|---|
| `reading.test.js` | reads an object's entries as pairs in the order of their names, and refuses no name | `{"b":1,"a/c":2,"#":3,"a b":4," ":5}`: `#`, `a b`, `a/c`, `b`, the white space left out; a list, a text: `field-type` at its place, in the words `must be an object`; an entry at fault: its own rule at its name | `namedOf` in `pairsOf`'s place; the object's own order; another word in the message | D 5; D 5; — |
| `run-record.test.js` | reads each field of a run's record absent, empty, of another type and of another form | a table over a run, a visit and a review: nothing, or the rule and its place; a state of a name with white space, `/` or `#`, with its message | a visit without its `step` let through; another word in the message | `runs/read.test.js`; — |
| | requires what a visit and a review are known by | a visit with no `step`, no `from`, no `to`; a review with no `pass`: `field-required` | the requirement of `pass` taken out | — |
| | takes a visit and a review once, and no visit that ends before it begins | two alike: `entry-once` at the second; `to` before `from`: `field-form` at the visit, in the words `no earlier than its from` | the first of the two rules taken out; another word in the message | — |
| `run.test.js` | reads a review in the look it is handed | a look `no verdict recorded` with no verdict, beside one of `✓ passed`: the slots `Quality Review 1: no verdict recorded`, `Quality Review 2: passed`; the first in no total | the slot read by `VERDICTS` | D 1, 12, 16, 17; W |
| | says that a run is still going only where it is open | `isOpen` true and false: `1 h active so far`, `1 h active` | ` so far` where there is no `merged` | W |
| `landed-runs.test.js` | shows each run on both sides of the Switch, its bar in hours as long as the longest run | one group, runs of 10 h and 5 h with the same kinds of work: whole Timelines in shares; in hours, bars of 10 h, the second with a rest of 5 h; the words on the Switch's two sides | the rest left out; a word on the side in hours | W; D 1, 12, 16, 17 with W |
| | says what a run has no record of | no visit, an untimed one, no Row, no landing's day, no review: the five sentences | each sentence, one at a time | D 1, 12, 16, 17; W |
| | stands every group on one scale of hours and one count of slots | two groups, the longest run, of 10 h, and the most reviews, 3, in the second: a run of 5 h in the first has a bar of half, and 3 slots | the longest taken per group; the most reviews taken per group | D 17 |
| | heads a group with words or with an issue, its note and what it is part of | the three forms: the Text, `titleLine`, the captions `/note` and `part of #n` | the note left out | D 1, 12, 16, 17 |
| | names the landed runs with no record, beside the groups and alone | one missing with a group; one with none; none at all: the line, the line alone, nothing | the line only where a group stands | D 14 |
| | explains the verdicts of the table it is handed | a table of two, one drawn: that entry alone, with its meaning; the Box dashed of a verdict whose look the table draws dashed, of an as-built state not built yet and of a review not used, and whole of a verdict and a state beside them | `VERDICTS` in its place; the Box of a verdict, of a state and of a review not used each drawn the other way | D 1, 12, 16, 17 with W; —, D 1, 12, 16, 17 with W, D 17 |
| `clock.test.js` | cuts the clock only where no run of any group was active | two groups, the second active through the first's pause: no cut | the cut made for each group | D 17; W |
| | heads each group once in a window, before its first Row | two groups with headings, one with none | a heading before each Row | D 17 |
| `flow.test.js` | takes its noun, its words for the closed and its end's caption from the setting | `unit`, `dropped`, `until`; an item of each note: `1 unit with no recorded filing date`, `1 landing dated before the unit's filing`, `1 unit dropped`, the band, the point and the caption | `issue` written in the module, in each of the five places | D 1, 12, 14, 16, 17 |
| | chooses an item of another repository by its own key | `repo` `o/lib`, number 5: `o/lib#5` | the place's repository in the key | D 14 |
| `waits.test.js` | draws what waits round the centre on tracks, each under the one it waits through, with an Arrow from it, and as a list | five nodes on two tracks: the Groups `…/orbit/1` and `…/orbit/2`, the Chips in order, the Arrows; the Rows with their words and `via` | the tracks in the order of the nodes; `via` left out | D 1, 17; W |
| | holds a name no node has and draws none of it | `waitsOn` an unknown key: no Orbit entry, no Arrow, no Row | the name drawn as a node | — |
| | explains the classes drawn and no other | three classes, two drawn: the centre, the tracks and two entries | every class | D 1, 12, 14, 16, 17; W |
| | stands each issue as far out as its longest chain of waits (moved) | as it is | the shortest chain | D 1, 17; W |
| | ends a loop of waits with its rounds, the issue itself not counted (moved) | as it is | the guard of the loop taken out | — |
| `run-entries.test.js` | says when a run landed | a day; landed with none; under way with a merge; under way with neither: `landed` and the moment, `its landing day not recorded`, the merge, nothing; its Rows by their count | `isLanded` not asked | W |
| | says how long a run took, by kind of work and visit by visit | two kinds, a visit with no times, open and over: the sentence with ` so far` and without, the shares, a Row per visit; no visit: `no step times recorded` | the visits with no times counted | D 1, 12, 16, 17; W |
| | says what was built and what each review found, in the look it is handed | states with their counts; two reviews by a look of its own; neither recorded: nothing | the reviews read by `VERDICTS` | D 17 |
| | says what was filed and landed on a day, one list or both | both; only a landing; an item of another repository: the two lists, the count of those open, the keys by identity | an empty list drawn; the place's repository in the key | D 14; W |
| `runs/items.test.js` | gives the clock the Rows that ran or landed, and no chain | a Row with a run, one landed with none, one of a chain, one open with none | the chain's Row given | W |
| | gives a landing's day of a Row that has landed or is merged alone | `landed`, `merged`, `building`, each with a landing's day; `landed` with none | the day of any Row given | — |
| | gives the figure's items, the closed told by the Row and by its status | a closed Row; `abandoned`, `not-planned`, `duplicate`; an open one | the three statuses not asked | W |
| | reads a review by the work boards' own table | `running` on a landed Row and on an open one | `REVIEW_RESULTS`' words | — |

Three files of the boards of runs gain one case each: `runs/read.test.js`, `gives a run's fault at its place in the
Row`, a visit without its `step`, at `/rows/0/run/visits/0`; `runs/states.test.js`, `names the statuses under way`, the
five and no other, planted: one of them left out; and `runs/inspector.test.js`, `says nothing of a landing for an issue
under way, though its Row holds a day of one`, planted: the Row's own day in place of `overAt`. In
`work-board/record.test.js` the standing case `heads each group with its issue, what that is part of, and its count`
gains an issue that is its own parent, which is said to be part of nothing, planted: `&&` between the two conditions.

### component: the kind's readers and what is derived

The files stand in `component/boards/plan-board/`.

| File | Case | Gives, and expects | Planted | Also |
|---|---|---|---|---|
| `read-impact.test.js` | reads each field of the consequences absent, empty, of another type, of another form or unknown | [the table](#impact-the-consequences), one entry a field: the model, or the rule and its place | the reader of `downstream` taken out; `release.version` read as a count | D 1, 2, 3, 5 to 7, 9, 12, 15 to 18 |
| | counts a number and a list alike, and keeps a 0 | `3`, `["a","b","c"]`, `0`, `[]`; `"3"`: `field-type`, in the words `a number or a list` | `count \|\| undefined`; another word in the message | — |
| | reads only true as a flag | `true`, `false`, absent; `"yes"`: `field-type` | a text taken as true | — |
| `read-classes.test.js` | reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | [the table](#tests-on-a-board-and-on-a-unit) | the reader of `result` taken out; `tests` read as a text | D 1, 3 |
| | reads an older code as a number and as a text | `2`, `"4a"`: `"2"`, `"4a"` | a number refused | D 17 |
| | reads a module of any name | `"a b/c#d"` | `namedOf` | — |
| `read-footprint.test.js` | reads each field of the lines by folder absent, empty, of another type, of another form or unknown | [the table](#asbuiltfootprint-the-lines-by-folder); with `rest` missing, no record | the reader of `tree` taken out; `add` read as a text | D 2, 3, 5 |
| | refuses folders nested too deep | 33 levels: `tree-depth` at the place of the last, in the words `no deeper than 32 levels` | the depth not counted; another word in the message | — |
| `read.test.js` | reads each of the small fields absent, empty, of another type, of another form or unknown | [the table](#the-small-fields); a note that is neither a text nor a list, and an entry of one that is neither a text nor an object, each with its message | the reader of `notes` taken out; `items[].issue` read as a text; another word in each message | D 1 to 5; D 1 to 5; — |
| | leaves out an item, a follow-up and a note that say nothing | an item with no `issue`; a follow-up of a `title` alone; `[]`, `""` and `{ when }` | an item with no `issue` kept | — |
| | takes a unit's own days where they stand, else those read of its board | `dates` with `created` alone beside a `reading` with both, later ones; no `dates` | the missing day filled from the other; the later of the two | — |
| | tells a unit with no run from one whose units ran | `run`, `runs` of two, `runs` `[]`, neither | an empty `runs` read as none | — |
| | requires repo, issue and each thing's name (standing) | besides what it holds: two systems with no `slug`, `field-required` at each and no `entry-once` | two with none taken for one | — |
| `read-run.test.js` | reads the phase of a line of the board's trail, and none of a mirror's | `column` on each: `phase` `gap`; no field | the field held as `column` | D 1 to 4, 17 |
| `history.test.js` | places a line of the trail by its label alone, whatever its phase | `Research started: …` with the phase `verdict`: at Research | the phase handed on as a milestone's column | D 2, 3 |
| | reads back each step from what the board holds (standing) | besides what it holds: a board that records no `branch`, none at the step Branch | a word in its place | — |
| `standing.test.js` | keeps the first of the entries that are one, and every one with no identity | three of one name, two with none | the last kept | — |
| `states.test.js` | holds each state's look, frozen, in its order | the eight tables and the three of words, written out whole | a word; an order | the gating case on states |
| `references.test.js` | makes each new form of selection key | the nine forms, a stage with an id and at a place, a dump with a path and at a place, a dump whose path is `at/3`, a name with white space, `/`, `#` and `%` | the stage's number with no `at/`; a dump's place through `keyPart` | — |
| | draws each form of reference (standing) | besides what it holds: `https://github.com/` alone, its words the whole address | the words left without its beginning | — |
| `timeline.test.js` | holds an approximate bound between the times of its own stretch alone (standing) | besides what it holds: two approximate bounds out of order, a step's end at 11:00 and the next one's start at 10:30, both as they are | held by the bound beside it, exact or not | — |
| `impact.test.js` | raises an entry's compatibility and never lowers it | each section's floors with `compat` above, below, absent and unknown | `compat` in the floor's place | D 5 |
| | takes a removal as compatible only where no released version had it | `unreleased`, `first`, `nothingPublished`, `rides`, none, each with and without a known `bump` | also where nothing was published; also where it rides | — |
| | words a release, one mark standing in place of another | one line for each pair of marks, in full and `short` | the version beside `first`; the version beside `rides` | D 6; D 5 |
| | says that no version moves only where nobody would see a difference | the five conditions met; each taken away; a tracking board | the downstream list's emptiness alone | D 7, 9 |
| | says how far the consequences are reconciled | `basis`, a change, a recorded "no change", a unit landed since, one landed before the board, none | a unit landed before the board counts | — |
| | finds the entry a change names, counted from 0 | `downstream.0`, `api.9`, `odd`, none | counted from 1 | D 1, 3, 5, 6, 17 |
| | takes the first of two entries of one unit, and none for no Row of a unit | two of one, one of a Row that is no unit | the last one; both | — |
| | names every entry | `who`, `surface`, white space, none; a step: `Entry 2`, `Step 1` | the name left out | — |
| `classes.test.js` | tells a class apart by its module, its name and what else it needs | two files of one name; two names with no package under two sets; one name in two modules; one class twice | by its name | D 5 |
| | reads a class's set by its name, else its older code, else its folder, else none | each alone, each beside another that differs, an unknown name | the folder first | — |
| | reads how a class ended by its state, else by its counts | `passed` with a failed count; counts alone, failed with passed; none | the counts first | — |
| | takes the worst of several: failed, not run, skipped, passed | each pair; one with no result beside one skipped | skipped before not run | — |
| | stands a class once over the lists, in the first that has it | one under added and relevant | once for each list | D 5 |
| | links a class to its unit where it names any Row | a unit's class with a Row of the unit's own board, one with none | where it names a Row of this board | D 1, 17 |
| | shortens a name and gives its folder | a file's, a qualified one, one of one word, a sentence | the last point taken in a file's name | D 5 |
| | counts every other test by module, an unknown set under none | a name, an older code, both, an unknown one | the unknown one left out | D 15 |
| `footprint.test.js` | counts the files at the root as what the folders leave | totals above the folders' sum; equal; below | taken from the largest files; left out | D 2, 3, 5 |
| | counts a folder's own files as what its folders leave of it | 10 of which 7 below; 7 of 7; 7 of 9 | left out | D 2, 3, 5 |
| | draws a folder as one with the one it holds only where one holds a line, and as many | one child of the same count; one of fewer; two, of which one has no line; three levels | one child in the record; one child whatever its count | D 5; D 2, 3 |
| | orders folders by their lines, then by the code units of their paths | two of one count, `B/` and `a/` | the data's order | D 5 |
| | leaves the generated boards out of every sum | boards at the third level, beside documents | taken out of the first level alone | D 2, 3, 5 |
| | takes a folder's tone from the one system that owns its code | one with a slot, one with none, several, none; documents alone | the first system of several | D 5 |
| | finds a Row's files by the first rule that holds | a case for each of the six: the same path; from the board's folder; the name with its folders in order, `…` among them; a bare name one file has, and one two have; the deepest folder; nothing. Of a record that keeps the folders `bare`, written without its slash, and `docs/`: the evidence `bare.md` in `docs/`, found from the board's folder | the bare name taken where two files carry it; a class that is only relevant counted as changed; a bare name looked for in the folders as it is written; a bare name in no folder at all | —; D 3; —; — |
| | reads the references of a gap's evidence | `src/a.js:12 — words`; two parted by `;`; `#12`; an address; a sentence | the number of the line kept | D 2, 3 |
| | gives the Rows a folder and a file reach, in the board's order | a folder above, the same, below; the root | those below alone | D 2, 3 |
| | takes a folder and a file once, the first that names it | two of one path at one level, two files of one path; a folder inside itself, one that a folder before it holds too, with what it holds, and the files at the root where the record names a folder `./` | the last kept; both kept; each path once among its neighbours alone; what a later one holds drawn in its place; `./` twice | — |

### component: the kind's displays

| File | Case | Gives, and expects | Planted | Also |
|---|---|---|---|---|
| `legends.test.js` | reads both sides of a Switch | a look on one side alone: its entry | `offChildren` alone | — |
| | takes an accent Arrow alone for a Verdict being written | an Arrow in accent, in warning | any Arrow | D 1, 12, 14, 16, 17 |
| | writes each new Legend of what was drawn | [the table](#the-legends-as-a-whole), each name with one thing drawn, with all, with none; a part and an Arrow whose tone the constructor left out | an entry always written; a part's tone read only where it is written | the gating case on Legends; D 2, 3, 5 |
| | says a state's word behind a count | `3 as planned`, `12 passed`; `3 as planned` for the word `planned` | the number read as the word's own | the gating case on Legends |
| | tells the Ring round all the Rows from that of the unit up next | a tracking board that waits with the column As built at work and a unit up next: `held` and `next` | the Tag `UP NEXT` looked for in all that an element holds | — |
| `tiles.test.js` | reads how a review ended by the route it is handed | `resultOf` of `changes-requested` with each route and none; of `running` with `over` true and false | the review's own route read in `resultOf` | — |
| | takes a review's route from the fix that answers it | a review with no route and no finding by its severity, which the run's fix answers `on-the-spot`: the slot `Quality Review 1: minor findings only`; with no fix, `other findings` | the review's own route handed over by the Tile | — |
| `design.test.js`, `row-parts.test.js`, `entry-parts.test.js` | the standing cases of what they export now, called by themselves | as they are | a word of each | D |
| `row-entry.test.js` | the cases of a Row's entry, moved from `inspector.test.js` | as they are | as they had | D |
| | adds a Row's six further parts in their order, each only where it applies | an issue's Row and a unit with all; each taken away | the classes before the stages | D 3, 5, 6, 15 |
| `inspector.test.js` | orders the entries | a board with one of each kind of subject | the days before the runs | D 17 |
| | has one entry for each subject | a run's issue that is a unit too; a folder on both sides | an entry for each side | D 5 |
| `decisions-tab.test.js` | holds all first, then a Tab for each verdict some option has | four verdicts; two; with their counts | an empty verdict's Tab; `all` last | D 1 to 6, 8 to 12, 14, 15, 17, 18 |
| | stands an option with no verdict or an unknown one under all alone | none, `odd` | under `deferred` | — |
| | draws what an option is, why, and where it is from | every field; none but its id: the five Cells, their keys and words | `Would have won if: ` left out | D 1 to 5 |
| | says so where no option is recorded | no Row; a Row with none: `no options recorded yet`, no Tabs | the filter with `all 0` | D 7, 13, 16 |
| `as-built-tab.test.js` | holds its sub-Tabs in their order, How it was built on an issue's board alone | both kinds of board | on both | D 1, 12, 13, 14, 16, 17 |
| `final-state.test.js` | stands the statements in the order as planned, amended, deviated | counts of 1, 3 and 2 | by their counts | D 3 |
| | says how many are not as planned, in three forms, and so far while the run goes on | 2 of 5; 3 of 3; 1 of 1; each on a landed, a stopped and a running board | `all 1 as planned`; ` so far` left out | D 15, 18 |
| | draws no statement of a unit, or of a state no table knows | both | both counted | — |
| | holds all first, then each state some Row is in | a Row in each of three | an empty state's Tab | D |
| | draws a Card for each Row with what was built of it | a Row with every field; a pending one: `Not built yet.` | the files counted as commits | D 1, 2, 3, 5 |
| | says the words of Design on a board with no Row | none | `No Row in this state.` | D 13 |
| | says how far the consequences are reconciled | each state on both kinds of board; `1 of 1 unit` | the words of one kind on both | D 1, 16, 17 |
| | says none so far only from what units recorded | a unit that recorded none; a landed one missing beside it; no record at all | said from the absence of a change | D 7, 9, 15 |
| | names the units that recorded no change, and those with no record | one, two; `has`, `have`; no unit reconciled without a change, and no line of them; one | the missing ones left out; the line kept for none and left out for one | D 12, 17; D 1, 16, 17 |
| | draws a change with what, why, when, its reference and the entry it names | each alone; after a recorded "no change" one with no `what`: `Change 2`, at `own/2`; one with none of the four | the entry's link left out; numbered among those drawn | D 1, 3, 5, 6, 17; D 17 |
| | gives an entry for each state with a Pill | two states over three Rows, an amended statement second of its Row: its number 2 | a statement numbered within its state | D 2, 3, 5 |
| `who.test.js` | holds three tracks on every board, an empty one an empty Group | one consumer | the empty ones left out | D 1, 2, 3, 6, 7, 12, 15 to 18 |
| | stands an unknown kind on the outermost track | `odd`, none | left out | D 5 |
| | numbers an entry by its place in the data, on every track | a system third | numbered by track | D 1, 2, 5, 15 |
| | says which is missing, the record or an entry | none; recorded with none, with and without `none` and `source` | one sentence for both | D 9 |
| | draws a compatibility only where the effect does not say it | `behaviour` raised to breaking; `breaking` | always | D 1, 2, 3, 5, 15, 17 |
| `consequences.test.js` | says each section's count, and None recorded where it is empty | one of four filled | the empty ones left out | D 6, 7, 9, 12, 16, 17, 18 |
| | gives the box of words in its four cases | nothing recorded at a step and at none; `none`; no version moves; four empty lists; an entry | the box for no version left out | D 7 |
| | names the system of a red or yellow Card, and none for a step | an entry and a unit, each of the board's system, of none; one of a system with no name, by its slug, on the Card and in the entry; a compatible one; a step | on every Card; a unit's left out where it has none; the slug left out, in each of the two places | D 1, 2, 3, 5 to 7, 12, 15 to 18; —; — |
| | counts the units recorded, and says of the others that they are not | two of three, beside an entry that names no Row; none; no unit: `Units · 2 of 3 recorded` | the entry of no Row counted | — |
| | gives an entry of the inspector with the changes that name it | two of three changes | every change | D 5 |
| | gives a unit's entry its own consequences | an entry with a release and versions; a unit with none: `Not recorded yet.`; a board with no consequences: nothing | the unit's `versions` left out | D 1, 12, 16, 17 |
| `dumps.test.js` | tells the three checks apart, a loss recorded by any entry of the API that is a removal or breaking | nothing lost; lost with a removal of another name; lost with a breaking change of another name; lost with neither | a breaking entry that is no removal not counted | — |
| | counts a class that moved neither as added nor as removed, its members at the base | moved in, moved out: the Bar's base; a move each way that names no other dump: `2 classes moved in, 1 class moved out` | the base as the dump had it; the missing path as an empty text | D 5; — |
| | draws a dump new at the merge, its figures from 0, and one with no path by its place | `before` `null`; after a dump that did not change one with no `path`: `Dump 2`, at `dump-at/2` | a 0 left out; numbered among those that changed | D 5; — |
| | says once what moved between dumps that did not change, and which did not change | one move, two, into a changed dump, none; one that names no other dump, beside a changed dump with no path: `2 classes to api/b.api`; one other dump, two others | said from both dumps; `dump` for two; the move taken for one from the changed dump | D 5; —; — |
| | names the new types an entry names, and those none names | types, facades, nested ones; a surface of two code spans; one whose span begins with no type's name, `fun of(text): Reader`; a type and a facade named twice each: the figure `(+5 −0)`, the names once; a dump with no new class: no line on their kinds, on who names them or on another entry's | a facade among the types; the span itself, or a type further on in it, taken for the name; the line on kinds with none; the names as often as the data writes them | D 5; —; —; — |
| | says of a new interface who supplies, takes and returns it, its tiers, its gate and what the dump cannot show, in its Row and in its entry | each of the three gaps and none | the gap of a missing entry for all | D 5 |
| | says what stands where no dump is recorded | landed, running; an empty list; none changed | the landed sentence on both | D 6, 7, 9, 15 |
| | draws the classes after each merge only where two units changed a dump | one, two | from one on | D 16 |
| | says where a unit's base differs from the count after the one before it | alike, apart, after a unit with no figure | compared with the unit one number below | — |
| | names the units not drawn by their reason, and none that will never land | the three; a unit dropped, one deferred, one left for later, each with no figure; two Rows that are no unit, one of them landed | joined as one count; the three counted as still to land; a Row that is no unit counted | D 17; —; — |
| | draws a dump, and an interface of one, once, the first that names it | two of one path; two of one name in a dump; a dump whose path is `Dump 2` and a second with no path, an interface of one name in both: two keys, two entries; an API entry that names two interfaces of one dump: its Badge carries the first | the last kept; both kept; the dump with no path chosen by the words it is drawn by; its entries below `about/seam/at/<n>`; the last of the two interfaces | — |
| `how-built.test.js` | gives a Row a Cell for each stage that touches it, and no other | three stages, a Row of two; an id no Row has | an empty Cell for the third | D 9, 10, 15, 18 |
| | says of a stage that it was not finished when the run ended | at work and to come, on a run that goes on, landed, stopped | drawn as to come | D 10, 18 |
| | counts the Rows to be built that no stage names | one left for later, one dropped, one to be built | every Row | D 9, 15 |
| | tells a stage with no id from one whose id is its number | `{ id: "2" }` and a second with none, nor a name: the entry `Stage 2` | the number as its id | D 15 |
| | says in a Cell's entry what the stage did there | a stage done; a check passed, failed; at work, the run going on and waiting; to come; not finished when the run ended: the seven sentences | the waiting one worded as one at work | — |
| | says in a Row's entry which stages touch it, or why none does | two stages; none recorded; to be built and named by none; left for later; dropped | one sentence for the last three | D 9, 15 |
| | says which of four things holds where no stage is recorded | [the table](#how-it-was-built): a branch named, the step, a visit; going on, landed, stopped | the branch told by the history alone | D 11 |
| `folders.test.js` | draws a level as a ShareBar with a Disclosure for each folder, and its own files last | three levels | its own files left out | D 2, 3, 5 |
| | draws two sides with keys of their own | boards and code | one set of keys | D 2, 3, 5 |
| | says so where a side has no line, and where only documents and boards changed | boards alone; documents and boards | the first left out | — |
| | says how many of the largest files stand, and what the rest hold | a rest; none; a binary file | `0` for a binary file | D 5 |
| | says in the entry of a folder and of a file whose it is | one system; two; one, and files outside every system's paths; none; a binary file; a folder no side draws; a file of the kind `odd` and one of the kind `constructor`, each by its own word | the files outside left out; the kind read from the table as it is written | — |
| | says in a Row's entry how each of its files was found | a class among the largest files; one under a folder, added; evidence | the words on the class left out | D 2, 3, 5 |
| | says that the lines are not recorded, by the state of the run | running, landed, stopped; `rest` missing | the landed words before the landing | D 4, 6, 7, 8, 9, 11, 15 |
| `tests-tab.test.js` | says why a list is empty | the four lists, by whether the run is over, the board records tests, and its kind | by whether a list holds a class | — |
| | stands By Row only where a class is recorded | `tests` with no class; one class | wherever `tests` stands | — |
| | counts the classes and the tests of each set, a 0 as 0 | `0`, none, 3 | `tests \|\| undefined` | D 5 |
| | says what a class is, ran and verifies, on its Card and in its entry | every field; none; an id no Row has; a unit's names | the id left out | D 5 |
| | draws every other test by module, its Cells adding up | two modules, one with a set the other lacks | an unknown set in no Cell | D 15 |
| | names the units that record tests, and those that do not | some, none | `The other units` where none does | D 12, 14 |
| | gives a Row a Cell for each set, with the worst result, and the Cell an entry of its classes | two sets, a failed and a passed class; a set whose classes count no tests | the last result | D 6 |
| | tells none linked from no tests recorded | a unit with a class of no Row, one with no `tests`; a Row that is no unit, alone in its group: neither it nor the group's heading | one word for both; the heading of a group that holds no unit | D 1, 17; — |
| | lists the classes linked to no Row, and the Row a board does not have | none named; one unknown; one of each | the unknown one counted as linked | D 5 |
| `landing-order.test.js` | stands a unit after the last of its blockers on this board | blockers in columns 1 and 2; one off the board | after the first | D 1, 17 |
| | tells by an Arrow's tone whether its blocker has landed | landed, at work, dropped | by the state of the unit that waits | D 1, 14, 16, 17 |
| | says in which repository a unit is read to be under way, where no run of its own is embedded | a unit of the board's own repository, whose issue names none: `in o/r: in progress`; one of another; one read as under way whose run is embedded, and one read as landed: no caption | the board's own repository left unnamed; the caption beside the run | — |
| | ends a loop, and closes up a column it leaves empty | two units that wait for each other and a third after them: three columns; the same beside a unit that waits for nothing: four | the empty column kept; the unit met again counted in no column | — |
| | says what waits on a unit, how far, and that nothing does | one, four, none; a loop | the direct waits alone | D 1, 14 |
| | stands each unit in its class among the waits | [the table](#the-tab-landing-order) | a unit in progress as not started | — |
| `record-tab.test.js` | stands where a landed run, a timed visit or a filing day does, its three parts in their order | each alone; none; two runs at once: the clock opens on its whole record | on a landed run alone; the clock open on the most at once | D 14; D 17 |
| | takes a unit's own days, else those read of its board | as the reader gives them | the reading's first | — |
| | leaves a unit out of the figure that is dropped, deferred or left for later, and counts it | the three; an open one | drawn as open | D 14, 16 |
| | names the last day recorded where it is later than the board's | earlier, the same, later; no day of the board | the board's day always | D 14 |
| | counts an issue once among the runs, a unit's first | an issue that is a unit and one of `runs` | the last | — |
| | says that a run goes on only while neither its unit has landed nor it has merged | a landed unit whose run has no `merged`; one at work; a run that merged: ` so far` on the second alone, in the clock and in the entry | asked of `merged` alone | — |
| | draws the clock and the figure where no unit has landed, and no landed runs | one run under way: the first element is the clock's | the lede with `0 landed runs` | D 14 |
| | orders the runs and the groups by when they landed | two groups, one with no time | by their numbers | — |
| | gives an entry to a run of a unit's unit, and none to one that is a unit | one that merged, one with a timed visit alone, one with neither, one that is a unit: the caption, the unit it is part of | the caption of a landed run on both | — |
| | reads a review left running on a run that landed as one with no verdict | landed; going on; among the landed runs a review with a verdict by what it found, one with none by its word | `in progress` on both; a verdict taken for none, and none for one | D 17; D 1, 12, 16, 17 |
| `context.test.js` | puts the trail in the order of its moments | no day; a day alone beside an instant of that day; two zones; one moment for a milestone and a line; the phases `constructor`, `toString` and `__proto__`, each by its own word | the trail before the milestones; the written dates compared; the day alone after the instant; the phase read from the table as it is written | D 1 to 4, 14, 16, 18; D 18; —; — |
| | leaves out a line that says a run did not run, and does not count it | one among three | counted | D 18 |
| | tells this board's item by its number and no other repository | `#1` and `o/lib#1`; an item named twice: `2 of 2 items`, and one line | by its number; the items as the data writes them, on each of the two Cards | — |
| | says what stands where there is no roadmap | a parent, none; a tracking board, one with an item | one sentence for both | D 6 to 10 |
| | reads an item's state in either case of letters | `CLOSED` with `NOT_PLANNED`, `closed` with `duplicate`, `open`, `odd`, none | capitals alone | D 5, 15 |
| | names a follow-up by its issue, else its name | both, each, one twice | its name first | — |
| | opens the work board by the key of the `board.json` beside its page, the state board by its file | `links` with both, with neither; none at all; an address out of the repository | the key of a `plan.json`; the own places where `links` stands | D 2, 5, 6, 7, 15 |
| | orders the notes by their names, and draws a text, a list and moments | three notes | the data's order | D 5 |
| | names a document with no path and one with no label | both | the first left out | D 5 |
| `kind.test.js` | hands its displays what it derived once | a board with all three, one with none | `weighed` made for a board with no consequences | D 4, 8, 10, 11, 13, 14 |
| | keeps each key its own where the data's names are words of the keys | an issue's board and a tracking board whose Rows, units, stages, options, modules, notes, folders, dumps and interfaces are called `none`, `label`, `rest`, `before`, `end`, `1` or hold white space, `/`, `#` and `%`; two classes of one name, one of a set called `result`: valid, one entry for each key chosen | a unit's Card at `final/changes/units/<Row id>`; an interface's Row at `<card>/seams/<name>`; a class's identity without its last segment | — |

### gating

`gating/folders.test.js` (new), over the text of every file below `src/boards/`, however far down it stands, its comments
among it, since a type that JSDoc's `@import` or `import(…)` names binds a module as an import does:

| Case | Expects | Planted, one for each half |
|---|---|---|
| lets a module of src/boards/ import from no folder below it | no specifier of a file directly there names one; a specifier between backticks, `` import(`./runs/items.js`) ``, is found as one between quotes is; a file two folders down is read, and belongs to the first | `@import … from "./runs/types.js"` in `run.js` |
| lets a kind import from its own folder, from what any board uses and, a work board alone, from what the runs share | none other, by folder | `../runs/clock.js` in `plan-board/record-tab.js`; `../work-board/kind.js` in `org-work-board/kind.js`; `../../runs/items.js` in a file `plan-board/tabs/deep.js`; `` import(`../runs/items.js`) `` in `plan-board/who.js` |
| lets what the runs share import from no kind | none | `../work-board/record.js` in `runs/items.js` |
| gives on nothing that a module imports | in any file of src/boards/ no `export … from`, and no name that the file imports in a list of its exports, as its default, or as the whole value of a constant it exports, a cast about it or none. What a module makes of such a name is its own. A name given on by a longer way, through a constant that the module does not export at once, is not found | in a file `runs/clock.js` that imports `clockOf`: `export { clockOf } from "../clock.js"`; `export { clockOf }`; `export const clockOfRuns = clockOf`; `export default clockOf` |

`gating/boards/plan-board/kind.test.js`:

| Case | What changes | Planted | Also |
|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | 18 boards | a word of the code; a board taken out of the index | deterministic |
| shows every state its tables hold in one expected document or another | the eight new tables in its list; a side of a Switch is walked as children are | a state added to a table | — |
| explains in a Legend each look a display draws, and no other | over the WIP Panel, every Tab but Run record, each sub-Tab of As built, each Tab of Tests and the Context; a display is walked to where another begins; `looksOf` and `explainedBy` know a Badge, the tone of a Card, a Row, a Chip and a Cell, a part of a bar but for what a Bar leaves over, an Arrow by its tone, the mark of a stage's column and the self-evident Tags of [The Legends](#the-legends-as-a-whole), a tone that is not written read as the one it stands for; `BESIDE` passes over a count before a state's word and figures after it | an entry added and one taken out, for each of a Pill, a Tag, a Badge, a Card, a Cell, an Arrow and a part of a bar; `systems` left out of By Row | D |
| has an entry of the inspector for each key it chooses, and chooses each entry | the footer is walked too | the Context choosing a unit no entry holds; an entry nothing chooses | D |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order (new) | [the table](#what-the-eighteen-show-between-them), the text and the key of each written by hand for the eighteen; the first child of the footer the Panel `context` | Tests before As built; How it was built on a tracking board; Run record on board 13; the Context last | D |
| shows each case that real boards brought (new) | [the seventeen](#the-two-further-boards), each by its board, the element's key, its words and, where the table names it, what must not stand | for each case the one value that brings it, put right in the data: a `since` given to the branch's visit, a `ref` to the landing, a question to the interview, and so on | D 17, 18 |

The cases on documents valid and in the writer's form, on boards opened by a key and on files inside the repository stand
and go over all eighteen. `gating/contract/` and `gating/index.test.js` go by the index: one byte of a data file changed
makes the case on revisions fail. **The five documents of the work boards** are held by those boards' own gating and
deterministic cases; planted, one at a time: a word of the setting a work board hands to `landed-runs.js`, to `clock.js` and
to `flow.js`.

### deterministic

- `deterministic/boards/{run-record,run,landed-runs,clock,flow,waits,run-entries}.test.js` (new) and `reading.test.js`: for
  each exported function `gives the same result for the same arguments, with other calls between, and leaves them as they
  were`, by `assertSteady`. Planted, one for each module: a list of the argument sorted in place.
- `deterministic/boards/plan-board/kind.test.js`: its two cases for each board, over the eighteen. Planted: an object's own
  order kept in `pairsOf`, which the reversed data of boards 1 to 5 shows.
- the same file, new: `keeps every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit
  lands`. It reads the Tabs after `tab/timeline`, their entries and the Context. The lists were seen on a trial; each key
  goes with all below it:

  | Board | What is changed | The keys that go, written out by hand, and no other |
  |---|---|---|
  | 15 | one more entry at the end of each section of the consequences, one more class, module, follow-up, note and document; a result for `PageListTest`; S5 done, by which `order-key` leaves `in-progress` | `final/shown/in-progress`; `final/shown/all/row/order-key/lead` and `about/row/order-key/built/lead`; `final/legend/states/in-progress`; `how-built/legend/stages/current`, `how-built/legend/states/in-progress`, `how-built/legend/marks`; `tests/relevant/legend/results/not-run`; `context/follow-ups/none` |
  | 16 | unit 17 lands on 12 February 2027, two days after unit 1, so that the window of 14 days still holds both; it has a run and its days | `final/shown/complete`; `final/changes/own/none-so-far`; `final/legend/states/complete`; `landing-order/legend/states/complete`; `about/row/complete/built/unit/branch`; `context/legend/states/complete` |
  | 17 | unit 5 lands; a third run in unit 3's `runs`; one more line of the trail | `final/shown/all/row/letters-page/next`; `final/shown/pending`; `final/legend/states/pending`, `final/legend/marks`; `consequences/merges/missing/to-land`; `landing-order/unit/letters-page/next`; `landing-order/legend/states/pending`, `landing-order/legend/marks`; `about/row/reader-core/waits/legend/next`, `about/row/reader-pages/waits/legend/next`; `context/roadmap/unit/letters-page/line/next`; `context/legend/states/pending`, `context/legend/marks` |

  Planted: a class, an entry of the trail and a file each keyed by its position in what is drawn.

### nonfunctional

`nonfunctional/boards/plan-board/kind.test.js`:

| Case | What changes, and what it expects | Planted |
|---|---|---|
| gives a valid document or problems for data damaged at any place | two more small documents, an issue's board and a tracking issue's, that hold every new field once and little else; each distinct place taken away and given each odd value, `constructor` among them, a name that every object answers to; each list with one of its entries a second time; no fewer places than the documents are written with, 697 of the two that stand and 418 of the two small ones | `.length` read off a field that is not checked; a phase read from its table as it is written; a new type drawn as often as it is named; a field of the small documents taken out |
| makes an issue's board of 1,000 test classes and 40 stages by 200 Rows in a stated time (new) | valid, inside 30,000 ms, its stages, its classes and the classes of a Row by their counts | the limit set to 0 |
| draws the lines of 5,000 folders in a stated time (new) | four levels, of 10, 100, 1,000 and 5,000 folders; 100 Rows, the evidence of each a file directly in one of the ten folders at the top, so that ten Rows reach each folder; valid, inside 30,000 ms | the limit; the Rows that reach each folder and each file worked out anew each time `rowsAt` asks |
| makes a tracking board of 100 units with a run, tests and a dump each in a stated time (new) | each unit waits on the one before it, a chain of 99 waits, and every fourth on the one before that too, so that the ways through the waits double 25 times; valid, inside 30,000 ms | the limit; the walk of the columns, and `reach`, each with no memory of what it has walked |

**What the stated time holds.** On the machine of the build the three boards are made in some 3, 3 and 2 s. With the Rows of
the folders worked out anew at each asking the second takes some 100 s; with no memory in the walk of the columns the third
takes 2 minutes, and with none in `reach` over 6: each fails by its limit, on a machine twice as fast too. **What is slower
by less is not seen.** At these sizes that is each other reading that was tried: `linkedTo` through every class adds some
tenths of a second at most to the first board, the classes worked out anew at each reading 2 to 3 s; `rowsAt` through every
folder adds 5 s to the second, and its lines worked out anew at each reading nothing that two runs tell apart ([What cannot
be tested automatically](#what-cannot-be-tested-automatically)).

**What a long chain of units costs.** The entry of each unit reads the waits of the whole board anew, so the time grows
faster than the square of the units: a board of units alone, each waiting on the one before it, is made in 0.4 s with 100, in
1.4 s with 200 and in 6 s with 400. The largest tracking board at hand has 21, so the graph is not kept between entries.

**What the damaged data costs.** The case damages 1,115 places in 13 ways each and doubles an entry of 130 lists, 14,625
documents: 9,142 of the two boards that stand, 60 s since each draws the other Tabs as well, and 5,483 of the two small
ones that hold each new field once, 40 s. Nine tenths of it is the making of a document and one tenth its check. The
case stays whole and sets no limit of its own: a place left out is a fault of the data that nothing finds. What would
shorten it is less copying in the elements' constructors, a follow-up of [`consequences.md`, section
6](consequences.md#6-follow-ups).

### e2e

`e2e/boards/plan-board/kind.test.js`, the standing case: it takes the last board of the kind in the index, which is board 18
from now on, and asks for the name of a unit of board 16. It takes board 16 by its key instead, and asks for `Landing Order`
and `Run record` beside `Design` and `Timeline`. Planted: the word `Landing Order` changed in the kind.

**integration** gains no case.

### Runs

While building, from `dashboards-js/`: `npm run typecheck` and the set at work, a single file by `node --test <path>`. After
each step of S1, and at each stage's end: `npm test` and `node test/gating/boards/write-expected.js`, the work boards' five
documents unchanged. At the end, from a clean copy: `npm ci`, `npm test`, `npm run typecheck`, `write-expected.js` twice.
The change touches one module and the contract's files that its tests read, so every set here exercises it, and there is no
other module's suite to run.

### What cannot be tested automatically

- That a board reads well, and says what the HTML board says: the read-through of [The expected
  documents](#the-expected-documents), as text and drawn. How a document looks in a browser no test and no run of continuous
  integration shows.
- That a reading is no slower than it need be, where the same document comes of it and what is lost is seconds: that the
  classes and the lines by folder of a board are worked out once, and that the classes of a Row and the Rows of a folder are
  looked up and not searched for. What each would cost is under [nonfunctional](#nonfunctional).
- That no key of the baseline's documents is lost: a comparison by a script, recorded, since no test has an older document
  to read.
- The kind over the data of real boards: run once over all that are at hand, and recorded.
- That the fixture boards reach what real boards reach: a comparison of what the engine counted, recorded.
- That the skill's template and this kind go on saying the same words.
- The README's example, which no test reads: run once as written.
- What a kind gives for data at fault, in a form both languages can be held to: a document of the contract is made of data
  that is whole, so the readers' component cases hold it here alone.
- That a word of the kind is the right one: an expected document is the code's own output, so the read-through and the
  hand-written values of the component cases hold it.

What each of these leaves open, and how a break would look, is in [`consequences.md`, section
7](consequences.md#7-known-gaps).

## Risks & edge cases

- **The size of the work.** It is as much of the template again as #10 ported, over nine displays. The stages, each of which
  can land, the order of the moves and the documents read by hand are what keep it whole.
- **The size of the documents.** Twice what stands ([The expected documents](#the-expected-documents)), and four tests walk
  every one. The build measures them; [A3](#assumptions) says what gives way if they are a burden.
- **The moves could change what the work boards show.** Their five documents are compared after every step of S1, and what
  the documents do not show the moved cases hold.
- **An expected document is the code's own output**, so a wrong word is held as right: the read-through and the hand-written
  values guard against it.
- **The tests' time.** About two minutes, twice what the baseline takes: the walk over larger documents, and the damaged data
  of the new fields. No board and no place is left out of a test to save time.
- **Two languages must reckon alike.** Every sum, count and column is a whole number, a share is `percentOf`'s, and every
  order is by moment, by a number or by code units, each stated with its ties.
- **A real file that makes a board today could be refused** once a field is read. The readers are run over every file at
  hand before an expected document is written, and none may be lost.
- **Words a pure file may not hold**, in strings too: `process`, `performance`, `fetch`, `Date`. The names `dates` and
  `processes` are no finds, since whole words are searched; a message is worded round the four.
- **The added data could change what stands**, through a field that a standing display reads too, such as `parent`,
  `documents`, `wip.stages` or `trail`. Each board is compared before and after, and none of the nine loses a key.
- **The repository is public.** Every added value of a fixture board is made up, and the data is scanned as every committed
  file is.
- **The template moves on** after the commit `a19ecab`; the last stage reads what it has gained ([A1](#assumptions)).
- **Free text in keys.** A class's name, a module, a note's name, a path and a type go through `keyPart`, so two that differ
  make two keys and none breaks a key's form; what the data names twice is drawn once, and what it does not name is known by
  its place, after an `at/` that no name of the data can be.
- **A name that every object answers to**, such as `constructor`, where the data names a state or a kind: every table is
  asked whether it holds the name before it is read ([The data read](#the-data-read)).
- **A loop of units that wait for one another** ends in both walks, the columns' and the chains', and the entry of a unit
  says so.
- **#40, a path that names a drive**: an address of the two boards of the repository that climbs to its root and goes on
  with a drive gives an `openFile` such a path, as elsewhere on this board today; the repair is the pattern's.
- **#49**: names of repositories are compared by exact letter case here too, through the shared functions.
- **`main` has moved** since the baseline: the topic branch holds `8e89d93` already, and `CHANGELOG.md` is written over it.
  A later change there is taken in before the unit lands.

## Version control

The work stands on `feat/issue-11-js-plan-board-tabs` and closes #11, in one pull request.

**What must land together:**

- each move of S1 with its tests and the import lines it changes;
- a display with its tests, its entries, its Legends and the expected documents it changes;
- the fixture data with the index, the expected documents and the count of boards, since the index names only boards that
  stand;
- the documents, and the notes in the earlier records with the record of the build.

**Types**, each subject ending `(#11)`: `refactor(dashboards-js):` for the moves, which change nothing a board shows;
`feat(dashboards-js):` for the Tabs, the Context and the fixture boards; `test(dashboards-js):`, `fix(dashboards-js):` and
`docs(dashboards-js):` for what the reviews bring; `docs(plan):` or `docs:` for this plan, the records and the documents.
There is no `!` and no `BREAKING CHANGE`: nothing is released, and no public name goes. A message carries no trailer that
names a tool.

Moved files are moved with `git mv`, so that their history follows them. No version moves, and nothing is published or
tagged. Nothing is committed that names a private repository.

**Kept out of the work's commits**: the board files that stand changed in the working tree, every `plan.json`, `plan.js` and
`dashboard.html` below `docs/plans/1-contract-and-dashboards-js/`, this unit's folder among them, `docs/plans/board.*` and
`docs/plans/index.html`. They are the boards' own and are committed apart.

## Interfaces with sibling units

**Taken from earlier units, as built:** `contract` (#5): `board-elements/1`, `board-index/1`, the index of the fixture
boards, the forms of a key, a path and an address. `js-elements` (#6): the constructors, among them those of a Badge, an
Orbit, a ShareBar and a Switch, the actions and marks, the outcome, `validate`. `js-preview` (#7): the `preview` command.
`js-work-board` (#8) and `js-org-work-board` (#9): what moves up from their code. `js-plan-board-core` (#10): the kind, its
`Board`, `References` and `Standing`, its tables, its Legends and its ways of drawing a Row, a unit and a run, as its
[deviations](../10-js-plan-board-core/final-implementation.md#deviations) have them.

**Given to later units:**

- `js-tooling` (#12): the `elements` command runs the kind, which now reads every block of an issue board's data but the few
  fields that [The data read](#the-data-read) lists as read past, and refuses a value of another form in them.
- `js-first-release` (#13): the kind complete but for its Tab Source, and `README.md` and `CHANGELOG.md` as this unit leaves
  them.
- `kotlin-elements` (#15): eighteen documents of this kind to read and to write back alike, with shapes that no expected
  document held before: a Badge; Tabs inside a Tab; an Orbit with an empty track; ShareBars inside Disclosures inside a
  Switch; Cards in a grid of columns joined by Arrows of two tones; a Panel in the footer.
- `kotlin-view-state` (#16): nine more forms of selection key; a `select` of several keys at once, a Cell's with its Row and
  its stage, a folder's with its Rows; Tabs in Tabs, each list with a choice of its own; a Switch in one Tab of an issue's
  board.
- `kotlin-board-source` (#17), `kotlin-work-board` (#18) and `kotlin-org-work-board` (#19): the work boards' documents do
  not change; the code they are written to stands in part in `src/boards/` now ([What moves up](#what-moves-up)).
- `kotlin-plan-board-core` (#20) and `kotlin-plan-board-tabs` (#21): bound to the value by the eighteen documents, and by
  the rules they rest on: the data read and what is refused where; the orders, by code units, by moment and by lines; the
  sums and shares in whole numbers; the columns of Landing Order; the longest chain of waits; the folders drawn as one; what
  a class is known by; how far the consequences are reconciled.
- `kotlin-desktop-workspace` (#22), `compose-elements` (#25), `compose-marks` (#26) and `compose-web-app` (#29): what is
  left to a renderer ([the table](#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise)); an index with
  twenty-three boards, five of them live copies.
- The architecture's follow-up F7 has the board's Tab Source.

## Sequencing & follow-ups

S1 to S3 in order, S4 to S9 in the order given, S10 after them, S11 after S10 with its notes in the earlier records when the
build is recorded, S12 last. `main` is taken in once more before `CHANGELOG.md` is written, if it has moved again.

Left for later, each named where it arises:

- the board's Tab Source (F7);
- the same Tabs in Kotlin (#21);
- **one bar of nested parts and a button that stays pressed, as elements of the contract**, which the vocabulary has gained
  since the contract's pinned copy of it; the lines by folder are the first display that would take them. This joins the
  contract's other follow-ups;
- the work outside a tracking board that a unit waits for (#55), and beside it a unit's need of a unit that is not filed yet;
- the caption of the work boards' figure of days (#50), whose words are the setting's from now on, so that its repair is one
  line of `runs/items.js`;
- a press on a step of a StepBar, and an anchor on a file, the two follow-ups of #10;
- the skill's own boards made from the module's documents, which ends the two copies of the words (F2 to F4).

## Considerations

None.
