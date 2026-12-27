# Implementation plan: the issue and tracking boards in JavaScript, the board itself

Covers: `SpartanLaboratories/.dashboards#10`, "The issue and tracking boards in JavaScript: the board itself", unit
`js-plan-board-core` of [`../architecture.md`](../architecture.md#11-decomposition), the seventh unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md#11-decomposition), unit `js-plan-board-core`; it is binding:
sections [1](../architecture.md#1-requirements), [3](../architecture.md#3-assumptions),
[4](../architecture.md#4-non-goals), [5](../architecture.md#5-the-repositorys-layout),
[6.1](../architecture.md#61-the-contract-contract), [6.2](../architecture.md#62-module-1-dashboards-js),
[7](../architecture.md#7-interactions), [8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards),
[9](../architecture.md#9-extension-and-stability), [11](../architecture.md#11-decomposition) (the rows of units 7 and 8
and the follow-up row F7) and [12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-10-js-plan-board-core`.

Research: none; the unit rests on the design, the contract, the package's code and the template the board is drawn by
today.

This plans the third kind of board of `dashboards-js`: the code that reads an issue board's data file, `plan.json`
(schema `plan-board/1`), checks it, and makes its `board-elements/1` document, for an issue, a tracking issue and a
roadmap alike; the move of what it draws alike with the work boards to the folder any board uses; the sixteen fixture
boards the new kind is held to; and their expected documents. Of the board's Tabs it makes the first two, `Design` and
`Timeline`; the others follow in #11.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

The skill's files are cited by their path below the dashboards skill, as `templates/work/dashboard.html:3211`; a line
number alone, as `:3347`, is of the file its sentence names. The lines are those of the skill's commit `278413e`. The
template has since come to say which issues landed together; as it says it at the commit `8fd3dc6`, that is ported with
the rest and told here in full ([The Tabs under the StepBar](#the-tabs-under-the-stepbar), [The Tab
Design](#the-tab-design)).

## Requirements

`dashboards-js` gains its third kind of board: the issue board, and the tracking board of an issue that has sub-issues.
Its code takes the board's data file, `plan.json` of the schema `plan-board/1`, checks it, and makes the board's
`board-elements/1` document: what the skill's template draws of the same data today, as elements that any renderer can
draw. The kind joins `boardKinds`, so every reader of the registry finds it and the `preview` command draws it. What it
draws alike with the work boards is drawn by the same code. The four data files the skill already tests its template
with stand among the fixture boards, with made-up boards for what they never show, each with its expected document.

Two things hold of the board that is made:

- **The step Panel.** Under the StepBar it is a set of Tabs in a Group of their own. The first Tab is the step the run
  is at, headed `Now: <step>`; after it stands one Tab per finished step, in the order of the StepBar. A finished step's
  visits are Disclosures, the latest open; a step with one visit shows it open, with no head. The StepBar takes no
  press: in the contract a step carries a key, a text and a status alone. The contract's schema does not change.
- **References.** A reference to a section of a document opens the file, and its words name the section; the section's
  own excerpt stands in the inspector. The contract's `openFile` takes a path and no anchor.

### Acceptance

1. `boardKinds` holds a third kind, `plan-board`, whose schema is `plan-board/1`. It makes issue boards and tracking
   boards alike, a roadmap's among them.
2. The four data files the skill holds stand among the fixture boards with every name made up, and twelve made-up boards
   beside them ([The fixture boards](#the-fixture-boards)). Each is named in the fixture boards' index and has its
   expected `board-elements/1` document, which the kind makes from its data, byte for byte, on Linux and on Windows.
3. Every state of the kind's own tables, and of the shared tables it draws from, shows in one expected document or
   another. Each expected document is valid by the schema and by the contract's rules beyond it.
4. No value of a data file makes the kind throw. A value it reads and cannot use is a rule problem at its place, a JSON
   Pointer. Data of the older forms the skill's template still reads makes a board.
5. The five expected documents that stand today keep every byte.
6. The kind makes a board of each `plan.json` in this repository and of each of the skill's own four; the result is
   recorded with the build.
7. `npm test` and `npm run typecheck` pass from a clean copy on both systems; `README.md`, `CHANGELOG.md` and
   `contract/README.md` say what the change adds.
8. No version moves: the package stays private at `0.1.0-SNAPSHOT`, and nothing is published.

## Current state

Baseline: commit `2447ddaefd56549340c98c48c64e24af2b192956` (`main`, after the org work board landed), from which the
topic branch is cut. Paths below are under `dashboards-js/` unless they begin with `contract/`, `docs/` or `templates/`,
the last being of the skill.

- **The registry.** `src/kinds/shipped.js:11` ships two kinds. A kind is `{ id, schemas, makeTree }`
  (`src/kinds/types.js:24-28`); `makeTree(documents)` returns an `Outcome`, `{ success: true, value }` or
  `{ success: false, problems }` (`src/kinds/outcome.js:43`, `:56`). A schema name belongs to one kind, and
  `boardKindOfDocument` finds a data document's kind by the `schema` it names (`src/kinds/registry.js:141`).
  `plan-board` stands already among the kinds' names (`src/kinds/ids.js:9`), in both contract schemas
  (`contract/schema/board-elements/1.schema.json:14`, `contract/schema/board-index/1.schema.json:90`) and in
  `contract/README.md:102`, and the registry's tests already use `plan-board/1`
  (`test/component/kinds/registry.test.js:123`): no schema of the contract changes.
- **What any board uses**, the seven modules of `src/boards/*.js`: `calendar.js` (days and times as whole numbers, UTC),
  `links.js` (names, keys, addresses and the actions that open them), `names.js` (steps, Quality Reviews, findings,
  kinds of work), `parts.js` (lines, titles, Chips, captions, facts, Cells, Legends, the footer, and the `Place` a part
  is made for, `parts.js:18-22`), `prose.js` (code and references in a sentence), `reading.js` (readers that check each
  value and give each fault as a rule problem at its place) and `words.js` (counts, spans, shares).
- **What the boards of runs share**, the fourteen modules of `src/boards/runs/`. Among them stands what an issue's board
  draws too: the looks of a verdict, a build state, a locality, a hold and the as-built states
  (`runs/states.js:82-190`), a dependency's line and a tracking issue's progress (`runs/row.js:228-317`, `:430-489`), a
  review's line (`runs/row.js:398-412`), a run's visits (`runs/run.js:25-102`), a Tile's frame (`runs/tiles.js:53-57`),
  the systems' Legend (`runs/systems.js`), the entries of those Legends (`runs/tree.js:98-237`) and the readers of a
  dependency (`runs/read.js:48-50`, `:90-93`, `:206-228`). Their types are those of one repository's work board
  (`runs/types.js`).
- **Purity.** `test/gating/src.test.js:14` names the pure folders `boards`, `elements`, `kinds` and `preview` and walks
  each to any depth, so a new folder below `src/boards/` is held without an edit. Its words are searched in the code
  with the comments taken out, strings included.
- **The fixture boards.** `contract/fixtures/boards/index.json` names five boards; each has its expected document at the
  same key below `contract/fixtures/expected/`, of 254,105, 185,656, 351,718, 590,642 and 553,623 bytes.
  `test/gating/contract/fixtures.test.js` holds the index with each revision (`:805`), the names of the folders (`:844`)
  and the writer's form of each expected document (`:885`). `test/gating/boards/write-expected.js` goes over every kind
  the registry ships, so it writes the new kind's documents with no edit.
- **What draws the board today.** The skill's `templates/work/dashboard.html` draws it from `plan.json`: the header
  (`:1571-1579`, `:2946-2973`), the WIP Panel (`:1583`, `:2975-3159`), the Tabs (`:1588-1597`, their Panels `:1602` and
  `:1614`) and the inspector (`:3504-3541`). Nothing makes `board-elements/1` of the data.
- **What the data holds.** A board's data is the file `docs/plans/<folders>/plan.json`, and its live copy below
  `docs/plans/.live/view/`. It says what the board is of (`repo`, `issue`, `folder`, `kind`, the titles and the branch),
  its `systems` and its `rows`, the run in `wip` with what each finished visit left in `wip.history`, the landing in
  `asBuilt`, the `milestones` and the `trail`, and on a tracking board each unit's mirror in `rows[].unit.live`. The
  skill's writers have changed its form over time, so files of older forms stand in repositories ([The data
  read](#the-data-read)).
- **The names in the data.** Measured over the skill's four data files and the seven `plan.json` files of this
  repository: every Row, option, system, stage, substage, question, plan stage and Document stage id is a name (no white
  space, `/` or `#`), and none repeats in its list; a verdict step's `id` holds spaces (`A-3 (part)`), so it is text and
  never enters a key; the fix stages of two boards, those of issues 4 and 5, have no `id`.
- **The tests at the baseline:** 896 cases in 139 suites, of which one runs on Windows alone; 47 s on the machine they
  were measured on (Node 22.24.0).
- **The architecture** settles this unit as unit 7 of [`../architecture.md`](../architecture.md#11-decomposition); unit
  8's part (the other Tabs and the Context) is not here, and the template's Tab `Source` is left to the follow-up F7.

**What the code as built decides, where the architecture leaves it open**

- A step of a StepBar carries a key, a text and a status alone (`src/elements/types.js:104`), so it takes no press and
  no mark.
- `openFile` takes a path of the board's own repository and no anchor (`src/elements/actions.js:90`,
  `src/elements/patterns.js:58`).
- A document's key is lower case and at most 160 characters (`src/elements/patterns.js:29-39`, `:107`), so a folder such
  as `9-Page-Marks` makes none.
- A clock time is no text: a moment with a time is written as `time` for a renderer to show in its reader's zone
  (`src/boards/parts.js:174-177`).
- An element has a tone and no strength, and a place and a size on a canvas alone (`src/elements/types.js:225-234`).
- A kind reads its first data document (`src/boards/reading.js:489-495`).

The plan rests on no fact from outside the repository and the dashboards skill.

## Assumptions

Each states what would change if it turned out false.

- **A1. The board that is ported is the skill's template at its commit `278413e`, with the issues that landed together
  as it says them at `8fd3dc6`.** If the template changes again before the skill makes its own boards from this package,
  the two differ until the kind follows it.
- **A2. The data's fields have the forms the skill's scripts write.** The forms of [The data read](#the-data-read) come
  from the template's readers, the skill's check, its four data files and the seven `plan.json` files of this
  repository. If a real file holds a value of another form, the kind refuses it by its rule and place, and the reading
  is corrected.
- **A3. A fault in a unit's mirror refuses the whole tracking board**, as a fault in one repository's data refuses the
  org work board. If a tracking board with one faulty mirror should still show the others, the reading would keep the
  mirror's problems on its unit, and its Card would name them.
- **A4. Sixteen fixture boards are enough.** If a case of the data at large shows in none, another is added, with no
  code to change for it.
- **A5. The board shows the run as its file was last written.** The time of the step under way is reckoned to the
  board's last update and said to be `so far`. If a time that runs on is wanted, the contract needs an element that
  carries when it began.
- **A6. A step with no visit recorded is told from what else the board holds**, and says so where nothing does. If every
  file came to hold a visit per step, the telling would stand unused and nothing drawn would change.
- **A7. The words of the template that speak of its page are left out**: a gesture, a sound, how the page follows a run.
  If an application needs words for these, they are its own.
- **A8. An option and a section of a document each have a form of selection key**, named in `contract/README.md`. No
  schema changes, since the schema holds a selection key only to a character that is not white space.
- **A9. The work boards' displays do not change.** Parts that this kind needs move out of their folder; the five
  expected documents prove that nothing they show moved with them.

## Non-goals

- **The board's other Tabs** (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab
  and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them.
- **The same board in Kotlin**: #20, then #21, held to the expected documents this change adds.
- **The HTML board's own renderer.** The skill's template goes on drawing the board from its data; nothing in the skill
  changes.
- **The template's Tab `Source`**: the follow-up F7 of the architecture.
- **Which issues landed together, on the two work boards.** Their templates say it too at the commit `8fd3dc6`; their
  kinds do not, and their documents keep every byte here.
- **An action on a StepBar's step, and an anchor on `openFile`.** Each needs a new field of the contract; this change
  uses the contract as it stands.
- **Following a run while it goes**: live progress notes, the running clock, sound.
- **How two names of a repository that differ in letter case are compared** (#49), and the caption of the
  filed-and-landed figure (#50).
- **Any change to the contract's schemas, tokens or vocabulary, to `src/elements/`, `src/preview/` or `src/cli/`**, or
  to a dependency, a version or the continuous integration.

## Design

The issue board is a third kind of board beside the two work boards. What it draws alike with them moves to the folder
any board uses, and keeps their documents to the byte. The new kind reads its one data document, derives once what
several displays say, and draws one board for an issue, a tracking issue and a roadmap alike.

### Modules

Four layers, each importing only from those before it:

| Layer | What stands there after the change |
|---|---|
| `src/elements/`, `src/kinds/outcome.js` | unchanged |
| `src/boards/*.js` | what any board uses: days and times, names and addresses, words, parts, reading; and now looks, reviews, dependencies, systems, a tracking issue's progress, visits, Tiles |
| `src/boards/runs/` | what only the two work boards draw: a repository's runs as a tree, the clock, the flow, the waits. No other kind imports from it |
| `src/boards/plan-board/` (new), beside `work-board/` and `org-work-board/` | one kind of board |

No module of `src/boards/*.js` imports from a folder below it, none of `runs/` from a kind, and **`plan-board/` imports
nothing from `runs/`**.

The layers, each arrow an import:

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

The data's way through the new kind:

```mermaid
flowchart LR
    data["plan.json"] --> read["readFirst, readPlanBoard"]
    read -- "faults" --> failure["failure, with every problem"]
    read --> model["model: PlanBoard"]
    model --> derived["standingOf, placeOf, referencesOf,<br/>chainOf on a tracking board, timelineOf"]
    derived --> displays["header with the WIP Panel, Design, Timeline,<br/>inspector, the systems' Legend, footer"]
    displays --> tree["boardElements"]
```

**The kind's modules**, `src/boards/plan-board/`, twenty-three of them; each export's signature stands in [File-by-file
changes](#file-by-file-changes).

| Module | Exports | What it holds |
|---|---|---|
| `types.js` | typedefs alone | the checked model ([The data read](#the-data-read)), and what is derived of it: `Board`, `Scope`, `References`, `Standing`, `RunStanding`, `UnitChain`, `Finished`, `Visited`, `Bound`, `Timed`, `TimedVisit`, `Tracing` |
| `states.js` | `STATUSES`, `HEAD_STATES`, `OPTION_STATES`, `RESEARCH_STATES`, `POINT_STATES`, `STAGE_STATES`, `PLAN_STAGE_STATES`, `RUN_KINDS`, `REVIEW_RESULTS`; `optionLook(option, settlement)`, `stageLook(stage, finished)`, `planStageLook(stage, passed, finished)`, `readingGoes(reading)`, `readingWords(reading)` | the tables of looks only this kind shows |
| `steps.js` | `STEP_ORDER`, `stepsOf(run)`, `familyOf(step)`, `fixName(route, pass)`, `stepTitle(step, context)`, `routeWords(route)`, `stepOfEvent(name)`, `raisedWords(raised)`, `stepOfTrail(entry, context)`, `nextStepWords(step, context)` | the steps of a run: their order, families and names, and the step an event or a line of the trail belongs to |
| `read-run.js` | `runReader(own)`, `namedReader(own, units)` | the reader of a run: `wip`, and a unit's `live`; and of an issue's reference |
| `read.js` | `PLAN_BOARD_SCHEMA`, `readPlanBoard(document)` | the reader of the whole data file |
| `references.js` | `placeOf(model)`, `referencesOf(model, folder)`, `unitReferences(row, refs)`, `referenceOf(key, address, refs, label)`, `rowKey(row, place)`, `optionKey(row, option)`, `sectionKey(address, refs)`, `fileTree(files)`, `systemAction(system, model)` | where an address of the data leads, what is written for it, and the selection keys |
| `standing.js` | `standingOf(model)`, `runStandingOf(run, over)`, `reviewsShown(run, over)`, `routeOf(run, pass)`, `rowState(row, standing)`, `settlementOf(row, option)`, `verdictKind(row)`, `isLeftForLater(row, standing)`, `isAtWork(row, standing)`, `mirrorOf(row, standing)`, `isReadGoing(row)`, `isUnitAtWork(row, standing)`, `unitNamed(named, board)`, `openBlockers(row, board)`, `heldBy(row, board)`, `researchOf(row, board)` | what is derived once and drawn in several places |
| `history.js` | `finishedOf(scope)`, `recordedOf(model, step)`, `identitiesOf(visits)` | the finished steps of a run with their visits, recorded or reconstructed; what the board still holds of a step with no visit; the identity of each visit of a step, which its keys hold |
| `timeline.js` | `timelineOf(model, standing)`, `tracingsOf(timed, tracking)`, `timedWords(time)`, `lineKey(visit)`, `partKey(visit)` | the rule of times: every visit of the run with its bounds; what each KPI Tile is traced from; a time in words, approximate or so far |
| `chain.js` | `chainOf(board)`, `chainSteps(key, board, text)` | a tracking board's units as the counts and the steps of its chain |
| `stages.js` | `stageList(key, stages, scope, options)`, `planStageList(key, stages, scope, options)`, `fixStageList(key, stages, scope, options)` | the stages of an implementation; plan and architecture stages; the stages of a fix and of the Document step: each a list of Disclosures |
| `step-bodies.js` | `runningBody(key, step, scope)`, `finishedBody(key, step, visit, scope)` | what a step's record holds, while the run is at it and after |
| `step-panel.js` | `stepTabs(scope)` | the Tabs under the StepBar |
| `run-parts.js` | `questionList(key, questions, place, lead?)`, `reviewBlock(key, review, over, place)`, `pointList(key, points, refs, words?)`, `unitScope(row, base, board)`, `waitingQuestions(run, step)`, `waitLine(key, run, standing, place)`, `landedTogether(key, numbers, repo, place)`, `runState(key, scope, marked)` | what the displays of a run draw alike: its questions, a review, its open points, what it waits on, the issues that landed together with one, and the word of a unit's run |
| `row-parts.js` | `systemLabel(key, row, board)`, `stateElement(key, row, board)`, `sectionLabel(statement)`, `statementList(key, statements, refs, { numbered, marked })`, `landingChips(key, row, board)`, `runLine(key, row, board)`, `dumpWords(dump, whole)`, `optionPill(key, row, option)`, `optionLine(key, row, option)`, `unitLine(key, row, board)`, `stateMeaning(state, rows, standing)` | what the Tab Design, the Cards, the Legends and the inspector draw alike of a Row |
| `legends.js` | `legendsOf(key, elements, names, { board, waitsOn, holds })`, `isDrawn(elements, look)`, `tracerLegend(key, tracings)` | the Legends of the WIP Panel, of the Tab Design and of the Tracers, each read from what its display drew |
| `wip.js` | `wipPanel(board)` | the WIP Panel, of an issue board and of a tracking board |
| `header.js` | `headerOf(board)` | the header |
| `design.js` | `designTab(board)` | the Tab Design |
| `tiles.js` | `kpiTiles(board, tracings)` | the KPI Tiles with their Tracers |
| `timeline-tab.js` | `timelineTab(board, timed)` | the Tab Timeline |
| `inspector.js` | `inspectorOf(board)` | the inspector's entries |
| `kind.js` | `planBoard` | the kind |

Three small types carry the context through the drawing modules, so that no function takes more than three or four
arguments:

- `Board`: `{ model, standing, place, refs, chain? }`, made once in `kind.js`, `chain` a tracking board's alone;
- `Scope`: `{ base, run, standing, refs, board, unit? }`: one run and where it is drawn. `base` is what its elements'
  keys begin with, `run` the board's own `wip` or a unit's mirror, `standing` that run's `RunStanding`, `refs` what the
  addresses of that run are resolved from (a unit's mirror is relative to the **unit's** folder), `unit` the Row it is
  of. Every module that draws a run takes a `Scope`, so the board's own run and a unit's are drawn by the same code;
- `References`: `{ repo, folder, place }`.

**#11 builds on** `references.js`, `standing.js`, `states.js`, `steps.js`, `legends.js`, `row-parts.js`, `run-parts.js`
and `design.js`'s way of drawing a Row's states. No export stands without a user in this change; what #11 needs beside
them it exports when it needs it.

### What moves up from the boards of runs

**The rule**: a part of `runs/` that this kind needs moves to `src/boards/`, with `git mv` where a whole file moves, and
is imported from there by both. Nothing is copied, nothing re-exported from its old place, and the five expected
documents that stand today keep every byte: `node test/gating/boards/write-expected.js` reports `unchanged` for each,
and `npm run test:gating` passes, after each module that moves.

| Shared module | Taken from | Exports |
|---|---|---|
| `src/boards/types.js` (new) | `runs/types.js` | typedefs: `Counts`, `System`, `Named`, `Dependency`, `Blocked`, `Review`, `Chain`, `Unit`, `Visit`. `Named` is `{ issue?, repo?, unit?, slug? }`, what names an issue or a unit that has none yet (today's `Blocker`); `Dependency` and `Blocked` become a `Named` with their other fields, so `issue` is optional in the type while the reader of each still requires it. The shared `Chain` holds what `progressOf` reads (`total`, `landed`, `dropped`, `deferred`, `left`, `planned`, `done`, `closed`, `current`, `next`) and gains optional `complete` (a count) and `stopped` (`true`); its list `units`, which `runs/forest.js:411` alone reads, stays in `runs/types.js`, whose own `Chain` is the shared one with `units`. `Unit` gains optional `words`. The work boards' reader gives none of the three new fields. `runs/types.js` keeps its own types and names the shared ones by alias (`/** @typedef {import("../types.js").System} System */`), as it does `Moment`; its `Dependency` alone is the shared one with its `issue` required (`import("../types.js").Dependency & { readonly issue: number }`), as `runs/inspector.js:264-268` and `runs/waits.js:105` read a number |
| `src/boards/looks.js` (new) | `runs/states.js`: `Look`, `table`, `known`, `namesOf`, `AS_BUILT`, `asBuiltParts`; `runs/row.js`: `pillOf`, `marksOf`; `runs/tree.js`: `stateEntry`, the three entries of `marksLegend` | `table(looks)`, `known(looks, name)`, `namesOf(looks)`, `AS_BUILT`, `asBuiltParts(counts)`, `pillOf(key, look, text?, marks?)`, `marksOf(mark)`, `stateEntry(key, look, meaning?, word?)`, `markEntries(key, drawn)` with `drawn` a set of `active`, `held`, `next`; typedef `Look` |
| `src/boards/reviews.js` (new) | `runs/states.js`: `VERDICTS`, `Verdict`, `IN_PLACE`, `reviewWords`, `inPlaceOf`, the body of `verdictOf`; `runs/row.js`: one line of `reviewsCell`; `runs/tree.js`: `VERDICT_MEANINGS`, `hasFindings`, the entries of `reviewsLegend` and the words of its findings caption | `VERDICTS`, `IN_PLACE`, `FINDINGS_WORDS`, `verdictIn(review, over)`, `reviewWords(review)`, `inPlaceOf(review)`, `hasFindings(review)`, `reviewLine(key, review, verdict)`, `reviewEntries(key, verdicts, inPlace)` |
| `src/boards/dependencies.js` (new) | `runs/states.js`: `BUILDS`, `LOCALITIES`, `Locality`, `HOLDS`, `Hold`, `BLOCKED`, `closedWord`, `buildOf`, `localityOf`; `runs/row.js`: `nameOf`, `blockersOf`, `localityWord`, `dependencyState`, the bodies of `waitsOnCell` and `blocksCell`; `runs/tree.js`: the entries of `dependenciesLegend` | `BUILDS`, `LOCALITIES`, `HOLDS`, `BLOCKED`, `closedWord(state, stateReason)`, `buildOf(dependency)`, `localityOf(dependency, repo)`, `identityIn(named, repo)`, `nameOf(key, named, place)`, `blockersOf(key, blockers, place)`, `dependencyState(key, dependency, repo)`, `waitsOnLines(key, waitsOn, place)`, `blocksLines(key, blocks, holdOf, place)`, `dependencyEntries(key, drawn, repo)` with `drawn` `{ waitsOn, holds, blocked }` |
| `src/boards/systems.js` | the file `runs/systems.js`, moved; `systemTone` from `runs/states.js`; `systemOf` from `runs/row.js` | `TONES`, `systemTone(system)`, `systemOf(model, slug)`, `systemEntries(key, model, slugs, words)`, `systemsLegend(key, model, slugs, archived)`. `model` is anything that holds `systems`; `archived`, whether a system of the board is archived, is given by each caller: `work-board/kind.js:85`, `org-work-board/repositories.js:164` and this kind |
| `src/boards/progress.js` (new) | `runs/row.js`: `unitWords`, `progressOf`, the up-next line of `stateCell` | `unitWords(unit)`, `progressOf(key, chain, place)`, `nextLine(key, blockedBy, place)` |
| `src/boards/visits.js` (new) | `runs/run.js`: `visitIdentity`, `visitWords`, `visitParts`, `kindEntries` | the four; `visitParts(visits, key, { identity = visitIdentity, length } = {})`, `identity` what a visit's key ends with and `length` a visit's time in words, by default `spanWords(to - from)` |
| `src/boards/tiles.js` (new) | `runs/tiles.js`: `tileOf` and its closure `barOf` | `tileOf(name, text, figure, note, more?)`, the figure a string, the note a caption's words, an element or `undefined`; `sharesOf(name, shares)`: the ShareBar `tile/<name>/bar` and its Legend `tile/<name>/legend` for shares `{ name, value, text, tone, planned? }`, one of value 0 left out, `[]` where none is left |
| `src/boards/parts.js` | `runs/row.js`: `referenceLine` | gains `referenceLine(key, words, number, place)` and, new, `keyPart(text)`: free text as a key holds it, each character of white space, each `/`, `#` and `%` written as `%` and the four upper-case hexadecimal digits of its UTF-16 code unit, and any other character as it is; and, new, `headed(key, words, children)`: a Group, one below another, of the Label `<key>/label` and what stands under it, `undefined` where nothing does. `factGroup` stays for a label beside one short thing on a line |
| `src/boards/reading.js` | `runs/read.js`: `readOther`, `byIssue`, `readLocality` and the two inline readers of `waitsOn` and `blocks`; `runs/forest.js`: `MAX_LEVELS` | gains `MAX_LEVELS`, `otherThan(own)`, `byIssue(own)`, `waitsOnReader(own)`, `blocksReader(own)` and, new, `namedOf(entry)` and `onceOf(entry)` ([The data read](#the-data-read)) |
| `src/boards/links.js` | | gains `pathFrom(folder, address)`, `boardFrom(folder, address, repo)`, `fileFrom(folder, address)`, `commitUrl(repo, sha)`, `githubFile(address)` |

What changes inside each, beside its place:

- **`verdictIn(review, over)`**: `over` says whether the run the review is of is over (landed or cancelled). It is what
  `runs/states.js` `verdictOf(row, review)` computes today; that function stays there and becomes
  `verdictIn(review, ["landed", "abandoned"].includes(rowStatus(row)))`.
- **`reviewLine`** is the line `reviewsCell` builds for one review, key `<key>` given whole: the Pill `<key>/verdict`,
  the Tag `<key>/in-place`, the caption `<key>/findings`.
- **`waitsOnLines` and `blocksLines`** name each entry with `nameOf` and key it with `identityIn`: for an issue the Chip
  and the identity of today, so the work boards' bytes stay; for a unit with no issue its slug, else `unit <n>`, and
  `unit-<n>`; one with no number is keyed `slug-<slug>`. `holdOf` is a function `(blocked) => Hold`: the work boards
  pass the one that reads their Row, this kind its own.
- **`progressOf`**: a `chain.stopped` reads `cancelled · <landed> of <total> landed` and draws no unit at work and none
  up next; a unit's own `words` stand in place of `unitWords(unit)`; `chain.complete` over 0 adds
  `<k> complete, not merged` before the counts of its caption.
- **`AS_BUILT`** gains each state's `meaning`, which this kind's Legends read: the words of
  `templates/work/dashboard.html:1930-1942`, save that `in-progress` says
  `being worked on now: a stage, a Row a current stage builds, or a unit whose run is under way`, because a stage at
  work and a Row in progress are one look with one entry. No code of the work boards reads a meaning of that table, so
  no byte moves; a component test that compares `asBuiltParts` whole takes the new field.
- **The links of a folder.** An issue board's addresses are relative to its **own folder**; a work board's to
  `docs/plans/`. The walk over `..` and `.` that `repositoryPath` does today becomes an inner function that is given the
  folder's segments, and the mapping of `docs/plans/.live/` to `docs/plans/` one function after it. `repositoryPath`,
  `boardAction`, `boardLink`, `fileAction` keep their form and their results. An empty folder is the repository's root.
  `pathFrom(folder, address)` is `undefined` for an address that is not relative and for one that leads out of the
  repository. `boardFrom` opens the board by the key of the `plan.json` beside the page the address names, else the
  page's file, exactly as `boardAction` does from `docs/plans/`. `fileFrom` opens the file. An address's anchor (`#…`)
  is cut before either.
- **`githubFile(address)`** reads `https://github.com/<owner>/<name>/blob/<ref>/<path>` as `{ repo, ref, path }`, where
  the path starts at the **first** `docs/plans/` after `/blob/` and the ref is what stands before it (a branch's name
  may hold `/`); `undefined` for any other address, and for one with a `%`, a `?` or a `#`. With `boardLink` it opens a
  unit's board in another repository by its key.

**What stays in `runs/`**: `states.js` (`ROW_STATES`, `IMPACTS`, `rowStatus`, `shownState`, `landedInto`, `verdictOf`,
`reviewsShown`, `holdOf`, `impactOf`), `row.js` (the Rows and their Cells, `rowPill`, `bareState`, `bareStateElement`,
`systemLabel`, `asIssue`, `issueIn`, `issueWords`, `NOT_STARTED`, `isNotStarted`), `run.js` (`visitsOf`,
`activeSeconds`, `timeByKind`, `timeOf`, `activeWords`, `asBuiltShares`, `asBuiltBar`, `slotsOf`, `reviewSlots`),
`tiles.js` (`tilesOf`), `tree.js`, `forest.js`, `clock.js`, `flow.js`, `waits.js`, `context.js`, `inspector.js`,
`read.js`, `types.js`.

**What else changes with them**: the import lines of every module that names something that moved, each listed with its
line in [File-by-file changes](#file-by-file-changes); the head comments of the files that lose or gain parts; and the
tests. Every case that calls a moved function by itself moves to the test file of its new module, its text and its
assertion unchanged, and the five tree helpers of `test/component/boards/runs/models.js` move to
`test/component/boards/trees.js` ([The tests](#the-tests)).

**Issue #49** (repository names compared by exact letter case) touches `issueIdentity`, `issueLabel` and, with this
change, `otherThan` in `reading.js` (moved from `runs/read.js`). The kind compares no repository name itself: it reads
through `otherThan` and names through `links.js`, so a repair there repairs this board. The repair is not part of this
unit.

### The kind

`src/boards/plan-board/kind.js` exports the frozen `planBoard`: `id` `"plan-board"`, `schemas` `["plan-board/1"]`,
`makeTree(documents)`. `makeTree` reads the first document (`readFirst(documents, readPlanBoard)`), returns the failure
as it is, else derives once and draws:

`model` → `standing = standingOf(model)` → `place`, `refs` → `chain` (tracking board) →
`timed = timelineOf(model, standing)` →
`boardElements({ kind: "plan-board", title, header, tabs, inspector, legends, footer })`.

- `title`: `<repository's name> · #<issue> issue board`, on a tracking board and a roadmap too
  (`templates/work/dashboard.html:2944`).
- `tabs`: `tab/design` ("Design"), then `tab/timeline` ("Timeline"). #11 adds its Tabs after the two.
- `legends`: the systems' Legend alone, `legend/systems`; every other Legend stands in the display it explains.
- `footer`: `footerLines("<folder>/plan.json")` and a last Text `footer/columns`: "Columns 1 to 3 are written once;
  column 4 records every difference." (`:4074`.) #11 puts the Context before them.

It joins `boardKinds` in `src/kinds/shipped.js` after the org work board; `test/component/kinds/shipped.test.js` then
lists the three. `BOARD_KIND_IDS` already holds `plan-board`.

### The data read

`types.js` holds the model: every field `readonly`, every list `readonly T[]`, an optional field `?:`. In short (shared
types from `../types.js`, `Moment` from `../reading.js`; `Pairs<T>` stands for `readonly (readonly [string, T])[]`; the
typedefs are written out in [File-by-file changes](#file-by-file-changes)):

```js
PlanBoard    { repo: string, issue: number, folder: string, tracking: boolean, spans: boolean, title?, issueTitle?,
               function?, status?, branch?: string, sized?: Moment, parent?: Related, fixOf?: Related,
               baseline?: Commit, asBuilt?: Landed, closed?: { at?: Moment }, systems: PlanSystem[],
               links?: { boards: Pairs<string>, pages: Pairs<string> }, issueBoards: (readonly [number, string])[],
               milestones: Milestone[], trail: TrailLine[], documents: { label?, path?: string }[],
               foundation?: { considered: boolean }, rows: Row[], run: Run }
Related      Named & { issue: number, title?, board?: string }     // the issue it is part of, or a fix to
Commit       { ref?, sha?: string, date?: Moment }
Landed       Commit & { at?: Moment, pr?: number, merge?, version?, into?: string, landedWith: number[],
               commits: { sha?: string, at?: Moment, step?: string }[],
               approx: { step?: string, visit?: number, since?: Moment, ended?: Moment, source?: string }[] }
PlanSystem   System & { board?, page?: string }
Milestone    { column?, label?: string, date?: Moment, ref?, note?: string }
TrailLine    { date?: Moment, label?, ref?: string }

Facts        // what a run and a visit of its history both hold
             { interview: Question[], asked: Question[], questions: Researched[], research?: Research,
               plan?: PlanStep, architecture: PlanStage[], stages: Stage[], remediation?: Fix,
               document: FixStage[], qa: RunReview[], open: Point[], branch?, detail?: string,
               units?: { done: number, total: number }, event?: { name?: string, at?: Moment, note?: string } }
Run          Facts & { step?: string, since?, updated?: Moment, steps: string[], current: string[], next?, resume?,
               last?, waitingOn?: string, qaMax?: number, waitsOn: Dependency[], blocks: Blocked[],
               waits: Stretch[], outages: Stretch[], history: Pairs<PastVisit[]>,
               landing?: { pr?: number, merge?, version?: string, date?: Moment },
               line?: { name?, into?: string },
               status?: string, verdicts?: { written: number, total: number }, deviations?: number,
               rowNames: Pairs<string>, recon: Pairs<Recon> }       // the last five in a unit's mirror alone
PastVisit    Facts & { since?, ended?: Moment, endedBy?, to?: string, held: boolean, outage?: string }
Recon        Facts & { ended?, sized?: Moment, trail: TrailLine[], milestones: Milestone[],
               planStages: PlanStage[], archStages: PlanStage[] }
Stretch      { step?: string, since?, ended?: Moment }
Question     { text: string, options: string[], answer?: string, asked?, answered?: Moment, step?: string }
Researched   { question: string, rows: string[], findings?, state?: string, started?, returned?: Moment }
Research     { phase?: string, drafted?: number, since: Pairs<Moment>, nothing: boolean }
PlanStep     { state?, from?: string, pass?: number, against?: string, stages: PlanStage[] }
PlanStage    { id: string, state?: string, started?, finished?: Moment, report?, result?: string, late: boolean,
               rounds: Round[], reopened?: string }
Round        { started?, finished?: Moment, report?, result?, reopened?: string }
Stage        { id?, name?, state?, brief?, kind?, ref?: string, rows: string[], started?, finished?: Moment,
               report?, result?: string, late: boolean, steps: Substage[] }
Substage     { id?, name?, state?: string, finished?: Moment, steps: Substage[] }
Fix          { pass?: number, route?: string, steps: FixStage[] }
FixStage     { id?, name?, state?: string, started?, finished?: Moment, report?: string, rounds: Round[],
               reopened?: string }
RunReview    Review & { date?, at?: Moment, note?, report?: string }
Point        { text: string, raised?, ref?: string, resolved: boolean }

Row          { id: string, group?, name?, system?, where?: string, gap?: Gap, options: Option[], verdict?: Verdict,
               asBuilt?: Built, unit?: BoardUnit }
Gap          { kind?, summary?, detail?: string, evidence: string[], source?, link?: string }
Option       { id: string, name?, signature?, summary?, verdict?: string, chosen: boolean, why?, wins?, source?,
               link?: string }
Verdict      { kind?: string, numbered: boolean, statements: Statement[], summary?, defense?: string,
               steps: { id?, what?: string, files: string[], check?, link?: string }[], tests: string[],
               risks: string[], leaves: string[], source?, link?: string }
Statement    { text: string, state?, ref?, label?: string, refNumber?: { ref?, label?, from?: string },
               excerpt?: { ref?, heading?, paragraph?: string } }
Built        { state?: string, statements: Statement[], summary?: string, changes: Change[], files: string[],
               tests?: string, commits: string[], verified?: string, issue?: Named, into?: string, pr?: number,
               merge?, link?: string }
Change       { what?, why?, when?, ref?, link?: string, settles?: { option?, verdict?: string } }
BoardUnit    { n?: number, slug?: string, named: Named, blockedBy: Named[], versions?, branch?, folder?,
               board?: string, live?: Run, landing?: { pr?: number, merge?, into?: string, landedWith: number[] },
               prior?: string, reading?: Reading, needs: { from?: Named, artifact?, version?: string, out: boolean }[],
               after: Named[], dump?: Dump }
Reading      { unread: boolean, status?, step?, board?: string, asOf?: Moment,
               chain?: { landed: number, total: number, started: boolean } }
Dump         { merge?: string, dumps: number, changed: boolean, lines, classes, members: readonly [number, number],
               added, removed: { classes: number, members: number } }
```

`read.js` exports `PLAN_BOARD_SCHEMA` (`"plan-board/1"`) and `readPlanBoard(document)` → `Outcome<PlanBoard>`, through
`readDocument`; `read-run.js` exports `runReader(own)` → `Reader<Run>` and `namedReader(own, units)`. The reader of a
statement, of a plan stage and of every other part stays internal to the module that uses it. **A field is required only
where the board needs it to say which issue, Row, option, system, question or review it speaks of**; any other may be
missing, null, or a text of white space alone, which the shared `present` reads as a value left out, and then its words
or its link are not drawn. A list that is missing is empty, a flag that is missing is false, a missing `wip` is a run
that holds nothing.

New in `reading.js`, beside `numberedOf`: `namedOf(entry)`, the reader of an object whose names are names (`isName`) as
pairs in the order of the names by their code units; a name that is none is `field-form` at it and what stands under it
is not read; a value that is no object is `field-type`. And `onceOf(entry)`, the reader of a list of plain values that
each stand once, of `wip.steps[]` and the two `landedWith[]`: a value that repeats is `entry-once` at its own place in
the list, where `onceBy` names a field of an entry.

| At | Read as | When it is missing |
|---|---|---|
| `schema` | `"plan-board/1"` | the document is refused (`data-document`) |
| `repo` | `<owner>/<name>` (`readRepository`) | `field-required` |
| `issue` | a whole number from 1 | `field-required` |
| `folder` | text; one `/` at its end is cut; what is left is a path of the contract's form (`matches("path", …)`), else `field-form` | `docs/plans/<slug>`; with no `slug`, `docs/plans` |
| `slug` | text; for the folder alone | |
| `kind` | text: `tracking` makes a tracking board, any other value an issue board | an issue board |
| `spans` | text: any makes the board a roadmap | none |
| `title`, `issueTitle`, `function`, `status`, `branch` | text | its words are left out |
| `sized` | a moment | |
| `parent`, `fixOf` | an object: `issue` an issue's reference (below), required; `title`, `board` text | not part of one, no fix |
| `baseline` | an object: `ref`, `sha` text, `date` a moment | `—` in the header |
| `asBuilt` | an object: `ref`, `sha`, `merge`, `version`, `into` text; `pr` from 1; `landedWith[]` issue numbers of this repository, whole numbers from 1, each once (`entry-once` at `…/landedWith/<i>`); `date`, `at` moments; `commits[]` `{ sha, at, step }`; `approx[]` `{ step, visit, since, ended, source }`, `visit` from 1 | |
| `closed` | an object with `at`, a moment; that it stands says the board was closed with no merge of its own | |
| `systems[]` | each once by its `slug`, a name and required; `name`, `top`, `status`, `board`, `page` text; `slot` a count | none |
| `links` | an object: `boards`, `pages`, each names → text; that it stands matters ([References and addresses](#references-and-addresses)) | read past, and `systems[].board` or `page` counts |
| `issueBoards` | issue numbers → text (`numberedOf`) | none |
| `milestones[]` | `date` a moment; `column`, `label`, `ref`, `note` text | none |
| `trail[]` | `date` a moment; `label`, `ref` text | none |
| `documents[]` | `label`, `path` text | none |
| `foundation` | an object with the flag `considered`; that it stands matters ([Where the board stands](#where-the-board-stands)) | |
| `rows[]` | each once by its `id`, a name and required | none |
| `wip` | a run | a run that holds nothing |

**A run** (`wip`, and a unit's `live`) and **a visit** (`history.<step>[]`) read their common fields by one table,
`Facts`, written once in `read-run.js`:

| At | Read as |
|---|---|
| `interview[]`, `asked[]` | `text`; `options[]` texts; `answer` text; `asked`, `answered` moments; `step` a name. One with no `text` is left out |
| `questions[]` | each once by its `question`, a name and required; `rows[]` texts; `findings`, `state` text; `started`, `returned` moments |
| `research` | `phase` text; `drafted` a count; `since` names → moments; `nothing` a flag |
| `plan` | `state`, `from`, `against` text; `pass` from 1; `stages[]` plan stages |
| `architecture` | an object: its `stages[]`, plan stages |
| plan stages | each once by its `id`, a name and required; `state`, `report`, `result`, `reopened` text; `started`, `finished` moments; `late` a flag; `rounds[]` `{ started, finished, report, result, reopened }` |
| `stages[]` | each once by its `id`, a name; one with no `id` stands by its place; `name`, `state`, `brief`, `kind`, `ref`, `report`, `result` text; `rows[]` texts; `started`, `finished` moments; `late` a flag; `steps[]` nested: `id` a name, once in its list, one with no `id` standing by its place too; `name`, `state` text, `finished` a moment, `steps[]` |
| `remediation` | `pass` from 1; `route` text; `steps[]` fix stages: `id` a name, once; `name`, else the older `what`; `state`, `report`, `reopened` text; `started`, `finished` moments; `rounds[]` |
| `document` | an object: its `tasks[]`, fix stages |
| `qa[]` | each once by its `pass`, from 1 and required; `verdict`, `route`, `note`, `report` text; `date`, `at` moments; `findings`, `severity` counts (`countsOf`) |
| `open[]` | `text`, `raised`, `ref` text; `resolved`: any text or `true` says it is resolved. One with no `text` is left out |
| `branch`, `detail` | text |
| `units` | `done`, `total` counts |
| `event` | `name`, `note` text; `at` a moment |

Beside them a run holds: `step`, `resume`, `last` names; `since`, `updated` moments; `steps[]` names, each once
(`entry-once` at `…/steps/<i>`); `current[]` texts; `next`, `waitingOn` text; `qaMax` a count; `blockers`
`{ waitsOn[], blocks[] }`, by the shared `waitsOnReader(own)` and `blocksReader(own)`; `waits[]`, `outages[]`
`{ step, since, ended }`; `history` names → lists of visits; `landing` `{ pr, merge, version, date }`; `line`
`{ name, into }`; and in a mirror `status` text, `verdicts` `{ written, total }` counts, `deviations` a count,
`rowNames` names → text, `recon` names → `{ ended, sized, trail[], milestones[], planStages[], archStages[] }` with the
fields of the table above. A visit holds `since`, `ended` moments, `endedBy`, `to`, `outage` text, `held` a flag.

**A Row:**

| At, below `rows[]` | Read as |
|---|---|
| `group`, `name`, `system`, `where` | text |
| `gap` | `kind`, `summary`, `detail`, `source`, `link` text; `evidence[]` texts |
| `options[]` | each once in its Row by its `id`, a name and required; `name`, `signature`, `summary`, `verdict`, `why`, `wins`, `source`, `link` text; `chosen` a flag |
| `verdict` | `kind`, `summary`, `defense`, `source`, `link` text; `list`: `numbered` numbers the statements; `statements[]`; `steps[]` `{ id, what, files[], check, link }`, the `id` text; `tests[]`, `risks[]`, `leaves[]` texts |
| a statement | `text`, `state`, `ref`, `label` text; `refNumber` `{ ref, label, from }`; `excerpt` `{ ref, heading, paragraph }`. One with no `text` is left out, and the others are numbered from 1 in their order |
| `asBuilt` | `state`, `summary`, `tests`, `verified`, `into`, `merge`, `link` text; `statements[]`; `changes[]` `{ what, why, when, ref, link, settles }`, `settles` an option's id or `{ option, verdict }`, else `field-form`; `files[]`, `commits[]` texts; `issue` an issue's reference; `pr` from 1 |
| `unit` | `n` a count; `slug`, `versions`, `branch`, `folder`, `board`, `prior` text; `issue` an issue's reference; `blockedBy[]`, `after[]` references, a unit's number among them; `live` a run; `landing` `{ pr, merge, into, landedWith[] }`, the last as in the board's `asBuilt`, of the unit's own repository; `needs[]` `{ from, artifact, version, out }`; `reading` `{ unread, status, step, board, asOf, chain { landed, total, started } }`; `dump`, whole only with every figure |

- **An issue's reference** has two forms, and where a unit may be meant a third: a whole number from 1, an issue of this
  repository; `"<owner>/<name>#<n>"`, one of another; `{ "unit": <n> }`, a unit of this board by its number while it has
  no issue. The second form is `/^([\w.-]+\/[\w.-]+)#([1-9][0-9]*)$/`. One reader, `namedReader(own, units)`, gives a
  `Named` of any of them; `otherThan(own)` leaves this repository's own name out, so an issue has one identity however
  it is written. Any other value is `field-form`: `must be an issue's number or "<owner>/<name>#<n>"`, with
  `or { "unit": <n> }` where a unit may be meant.
- **A filed unit stands once.** Its issue is its selection key, so a second Row with the same one is `entry-once` at
  `/rows/<i>/unit/issue` (`checkOnce`, `must stand once on the board. …`).
- **A unit's number stands once** (`entry-once` at `/rows/<i>/unit/n`, the same words): a unit with no issue yet is
  named and keyed by it wherever another unit waits on it.
- **Substages nest no deeper than `MAX_LEVELS`** (32): a list one too deep is `tree-depth` at it,
  `must nest no deeper than 32 levels`, and is not read further.
- **A unit's mirror is part of the board**: a fault in it is a fault of the board, at its place below
  `/rows/<i>/unit/live`.
- **Read past, whatever they hold, and never a fault**: `$comment`; `impact`, `tests`, `roadmap`, `followUps`, `notes`,
  `documents[].note`, which the boards' other Tabs draw; `links.workBoard`, `links.repoBoard`, `links.repoPage`;
  `wip.updating`, `wip.qa[].reportCopy`, `wip.qa[].startUnrecorded`, `wip.open[].copy`, `wip.open[].shownOpen`, the live
  views' own; `excerpt.hash`, `foundation.at`, `foundation.function`; `unit.run`, `unit.runs`, `unit.tests`,
  `unit.dates`, `unit.entry`, `unit.reading.created`, `unit.reading.landed`, `unit.needs`' `since`; `waits[].by`,
  `outages[].reason`; `line.at`; `plan.since`; `trail[].column`; a mirror's `recon.<step>.reconstructed`;
  `asBuilt.footprint`; `questions[]`' own notes; and any field not named here.
- **Older forms** are read as the template reads them, and no fault: a `summary` where a verdict or an as-built record
  has no statement; `what` for a fix stage's `name`; a question with no `state` ([Steps, names, states and their
  looks](#steps-names-states-and-their-looks)); `systems[].page` and `links.pages`; the steps `state-boards` and
  `boards`; an as-built state of a landed unit in the words `as-planned`, `amended`, `deviated`.
- Every problem is gathered and given in the document's order (`problemsOf`).

What the data files of today hold, and the names in them, is in [Current state](#current-state).

### References and addresses

An address of the data is relative to the **board's own folder**; an address inside a unit's mirror to the **unit's
folder**, the folder of its `unit.board`'s page (`61-build-rules/dashboard.html` → `61-build-rules/`), else the board's
own where `unit.board` is missing or has no `/`. An address with a scheme (`https:`) or one that begins with `/` or `\`
is no relative address.

- `referencesOf(model, folder)` → `{ repo, folder, place }`.
- `unitReferences(row, refs)` → the `References` of that unit's mirror, the same place with the unit's folder.
- `placeOf(model)` → the `Place` of the shared parts: `prefix` `""`, `repo` the board's, `boardOf(number, repo)` over
  one table by `issueIdentity`, filled in this order, a later one winning: `issueBoards`; `parent`; `fixOf`; on a
  tracking board each unit's `board`. An address of this repository opens by `boardFrom(folder, address, repo)`. A unit
  in another repository opens by its `reading.board`, through `githubFile` and `boardLink`, so by the board's key where
  its folder makes one; where `githubFile` cannot read the address, a web address opens as the link it is. The board's
  own issue is taken out of the table: its number opens GitHub.
- `systemAction(system, model)` → what a system's name opens: where `links` stands, `links.boards[<slug>]`, else
  `links.pages[<slug>]`, relative to the board's folder; where it does not, `system.board`, else `system.page`, from the
  repository's root; `openFile` (`fileFrom`), or nothing.

**A reference** is a `ref`, a `link`, a document's `path` or a question's `findings` (a gap's `evidence` is text and no
reference). `referenceOf(key, address, refs, label)` draws it, as a list of elements, one or two. The forms, tried in
this order, are the template's (`refHtml`, `templates/work/dashboard.html:1862-1873`), but for the two points below the
table:

| The address | Elements |
|---|---|
| 7 to 40 characters of `0-9a-f` | CodeLabel, the sha as written, opening the commit on GitHub (`commitUrl`) |
| `PR #n`, `PR n` | Chip `PR #n`, opening the pull request |
| `#n`, `<owner>/<name>#n` | `issueChip`, `lone`: the board where the issue has one, else GitHub |
| `http://…`, `https://…` | Text opening it, its words `label`, else the address without `https://github.com/` (with or without `www.`) |
| a path to a file, `FILE_REFERENCE` below | CodeLabel opening the file (`openFile`, the path from the repository's root), its words `label`, else the path **with its anchor**, as written, so that the section is named; the text after it, trimmed, as a second element, a Text `<key>/rest` |
| a path that ends `/`, `/^[\w./-]+\/$/` | CodeLabel, no action: `openFile` takes a file |
| anything else | `proseGroup` |

The forms as expressions, in that order: `/^[0-9a-f]{7,40}$/`, `/^PR #?(\d+)$/i`, `/^#(\d+)$/`,
`/^([\w.-]+\/[\w.-]+)#(\d+)$/`, `/^https?:\/\//`, and

```js
//language=RegExp
const FILE_REFERENCE = /^([\w./-]+\.(?:md|html|json|kts|kt|dsl|txt))(?!\w)(#[\w-]+)?([\s\S]*)$/u;
```

- The template's expression tries `kt` before `kts` and asks for nothing after the extension, so it reads
  `build.gradle.kts` as `build.gradle.kt` followed by the text `s`. The kind tries `kts` first and takes an extension
  only where no letter, digit or `_` follows it.
- The template writes a link to a section by its path alone (`:1870`); the kind writes the anchor with it.

A relative path that leads out of the repository keeps its words and opens nothing, and so does a path that begins with
`/`. `label` has one use, `<file> › <heading>` in the inspector. Words that stood in the link's place on the HTML board
stand as a Label before the reference: `in the plan`, `the reason`, `detail`, `findings`.

- `sectionKey(address, refs)` → the selection key of the section an address names,
  `section:<path from the repository's root>#<anchor>`, without the `#` where the address has no anchor. The address is
  cut at its first `#`; `undefined` unless the part before it is a relative address (no scheme, not beginning `/` or
  `\`) that is not empty, holds no white space, does not end `/`, and `pathFrom(refs.folder, part)` gives a path of the
  contract's form. The anchor is what follows the `#`, as written; an empty one is none. The Rows' and the inspector's §
  Chips carry it.
- `fileTree(files)` → the files nested by their folders, as the template's `ftParts` and `ftTree` (`:1849-1851`) nest
  them: `\` read as `/` and a leading `./` dropped; the levels are the module (the folders before `src/<set>/`, else the
  top folder), the source set (its name, `src/` left out), and the rest of the folders as one line; a path with fewer
  levels keeps those it has; a folder written with a last `/` stands as a file of its parent; a path listed twice is
  drawn once; folders stand in the order of their first file. A node is `{ level, name, path, count, kids }`: `level` is
  `module`, `set`, `folder` or `file`; `name` is what the level is called, a `folder`'s with its last `/`, as the
  template writes it (`:1853`); `path` is the path down to it; `count` the files at and below it, 1 for a file, whose
  `kids` is empty. The inspector draws a folder as a Disclosure, open, `<name> · <n> files` (`1 file`), and a file as a
  CodeLabel ([The inspector](#the-inspector) gives their keys).

### Keys and selection

Every key is `<display>/<identity>/<part>`, made of the data's own identities. A name of the data enters a key as it is
where it is read as a name; a group's name, a folder's name and a file's path are free text and enter through `keyPart`
([What moves up from the boards of runs](#what-moves-up-from-the-boards-of-runs), `parts.js`), each as one segment.
Where the entries of a list have no identity in the data (statements, a verdict's steps, changes, evidence, risks,
tests, interview questions, open points, rounds, lines of the trail, stages with no id) they are numbered from 1 under
their holder's key; `contract/README.md`'s rule on keys gains that clause.

| Keys | Of |
|---|---|
| `header/…` | the header |
| `wip/…` | the WIP Panel; `<base>` below is `wip` on an issue board, `wip/phase` and `wip/unit/<Row id>` on a tracking board |
| `wip/note/<steps, units, substages>`, `wip/legend/<name>` | the captions that explain its StepBars and substages; its Legends ([The Legends and the footer](#the-legends-and-the-footer)) |
| `<base>/strip`, `<base>/strip/<step>` | a run's StepBar and its steps |
| `<base>/steps`, `<base>/now`, `<base>/steps/<step>` | the Group of the Tabs under it; the first Tab, the step now; one Tab per finished step |
| `<base>/steps/<step>/visit/<since>` | a visit, by the stamp it began at: a visit that runs keeps its key when it ends. With no such stamp `…/visit/to-<ended>`; a moment that is no stamp by its day; one alike before it adds `/<n>`; with neither, `…/visit/<n>`, its number, save a visit under way, which is `…/visit/running`. The key is the same whether the visit is drawn as a Group, alone in its Tab, or as a Disclosure |
| `<base>/steps/<step>/recorded` | a finished step read back from what the board holds |
| `…/stage/<id>`, `…/stage-at/<place>` of one with no id, `…/step/<id>`, `…/step-at/<place>`, `…/question/<question>`, `…/review/<pass>`, `…/asked/<n>`, `…/open/<n>` | parts of a step's record |
| `tab/design`, `design/lede`, `design/rows`, `design/none`, `design/legend/<name>` | the Tab Design, its lede, the Group of its Rows, the words for none, its Legends |
| `design/head`, `design/head/<name, gap, considered, verdict, built>` | the head Row of its columns, and its Cells |
| `design/group/<keyPart of the name>` | a group's head |
| `design/row/<Row id>`, `design/row/<Row id>/<name, gap, considered, verdict, built>`, `design/row/<Row id>/considered/option/<option id>` | a Row, its Cells, an option |
| `tab/timeline`, `timeline/lede`, `timeline/tiles`, `timeline/legend` | the Tab Timeline, its lede, the line of its KPI Tiles, the Legend of its Tracers |
| `tile/<name>`, `tile/<name>/<note, bar, legend, tracer>` | its Tiles `timeline`, `rows`, `options`, `verdicts`, `built`, `reviews`, and what each holds |
| `tile/timeline/visit/<step>/<identity>`, `tile/timeline/bar/<step>/<identity>` | a visit's line and its part of the bar, by the identity its Tab under the StepBar gives it |
| `tile/rows/bar/group/<keyPart of the group>/<tone>`, `tile/rows/bar/none/<tone>`, `tile/reviews/review/<pass>` | the parts of the Rows' bar; a review's line |
| `about/row/<Row id>/…`, `about/option/<Row id>/<option id>/…`, `about/section/<keyPart of "<path>#<anchor>">/…` | the inspector's entries: of a Row, of an option, of a section, whose path and anchor are one segment, so that no folder's name can meet a word below it |
| `<files>/<level>/<keyPart of the name>`, one below another, and `<folder>/file/<keyPart of the path>` | a file tree, the Group `<files>`: in it a folder is keyed below its folder by its level (`module`, `set`, `folder`) and name, a file by its whole path |
| `legend/systems`, `footer/…` | the board's Legend, the footer |

Where a table of [The Tabs under the StepBar](#the-tabs-under-the-stepbar) to [The inspector](#the-inspector) says "the
Label `X` and …", it is the shared `headed` ([What moves up from the boards of
runs](#what-moves-up-from-the-boards-of-runs)): the Label at `<key>/label`, a sentence under it at `<key>/text`, a
reference at `<key>/ref`, the entries of a list at `<key>/<n>`.

**A name of the data never stands at the same level as a fixed word**: a Row may be named `head`, a step `now`. That is
why a Row stands under `design/row/`, a unit under `wip/unit/`, an option under `…/option/`, a stage under `…/stage/`,
and why the first Tab is `<base>/now` and not `<base>/steps/now`.

**A part a table does not name.** A table names an element's key by what follows its holder's. Where it names an element
and not the parts it is made of, they take: `label` for the Label of a fact or of a headed group, `text` for the Text of
a sentence or of prose, `ref` for a reference, `code` for a CodeLabel, `chip` for a Chip, `date` for a moment and `pill`
for a Pill.

**No list gives one identity twice.** Where two entries of the data can name one thing (a unit that waits on one unit by
its issue and by its number), the thing stands once, at its first place.

**Selection keys**, and what chooses them:

| Key | Of | Carried by |
|---|---|---|
| `<owner>/<name>#<n>` | a filed unit, by its issue's own repository | `select` and `subject` of its Row; its Card in the WIP Panel carries the `subject` alone, as it holds Tabs and Disclosures that take their own presses |
| `row:<Row id>` | any other Row | the same; a unit not filed yet has it on its Card too |
| `option:<Row id>/<option id>` | an option | `select` and `subject` of the option in the Considered Cell, and in the inspector's lists |
| `section:<path>#<anchor>` | a section a statement cites | `select` and `subject` of the § Chips |

The first two stand in the contract already; `contract/README.md` gains the last two. An element that shows a key and
chooses it carries both. A Row carries its own `select`; its Cells carry no action, so a press anywhere on a Row that is
not on an option, a Chip or a link chooses the Row. A key is chosen only where the inspector has its entry: an address
that names no section is no Chip.

### Steps, names, states and their looks

**Steps** (`steps.js`). Names come from `names.js` (`stepName`, `passName`); this module adds what only an issue's board
asks for. A step no table knows is shown by its id, as `stepName` gives it.

- `STEP_ORDER`: `sizing`, `interview`, `research`, `architecture`, `plan`, `branch`, `implementation`, `qa`,
  `remediation`, `document`, `landing`, `merge`, `landed`. `stepsOf(run)`: the run's own `steps` where it has any, else
  `STEP_ORDER`.
- `familyOf(step)` → the kind of work: planning for `sizing`, `interview`, `research`, `architecture`, `plan`,
  `sub-issues`, `boards`; build for `branch`, `implementation`; checking for `qa`, `remediation`; landing for
  `document`, `landing`, `state-boards`, `merge`; else other.
- `fixName(route, pass)`: `stepName("remediation", route)`, and ` of Quality Review <pass>` after it for a pass over 1.
  `stepTitle(step, { route, pass })`: `fixName` for `remediation`, else `stepName(step)`. A **halt** names a fix step
  bare, `stepName(step, route)`; everything else about a run names it by `stepTitle`.
- **A route.** The kind knows `on-the-spot`, `remediation` and `re-plan-then-remediation`. Any other, an older id among
  them, names the fix step `Correction`, as on the work boards, and gives no route line.
- `routeWords(route)`, `undefined` for a route the kind does not know: `on-the-spot` →
  `fixed on the spot, no additional review`; `remediation` → `a Correction, then the next review`;
  `re-plan-then-remediation` → `a Resolution: a plan re-pass, then the fixes, then the next review`.
- `stepOfEvent(name)`: `sized` → `sizing`; `research-planning`, `research-started`, `research-returned`,
  `research-verifying`, `research-complete` → `research`; `interview` → itself; `architecture-signed-off` →
  `architecture`; `sub-issues-filed` → `sub-issues`; `boards-created` → `boards`; `plan-accepted` → `plan`; `branch-cut`
  → `branch`; `implementation-stage` → `implementation`; `qa-pass` → `qa`; `document`, `landing`, `state-boards`,
  `merge`, `landed` → themselves; else `undefined`.
- `raisedWords(raised)`, trimmed, `""` for none: `implementation-stage` alone or with an id →
  `raised during Implementation`, with `, stage <id>` (an id of the form `S<n>` without its `S`); `quality review <n>`
  or `qa pass <n>`, any case, an optional `#` → `raised during Quality Review <n>`; an event's or a step's id →
  `raised at <the step's name>`; anything else → `raised at <raised>`. (`templates/work/dashboard.html:1982-1985`.)
- `nextStepWords(step, { steps, route, oneBranch, into })`: what the step Panel says comes next, the first that holds
  (`templates/work/dashboard.html:2318`, `:2338`):

  | The step | Next |
  |---|---|
  | `document`, on the one-branch line | `Landing: the tracking issue's own land, which merges the branch <into> into the default branch` (`the branch` alone with no name) |
  | `merge`, where the run's steps hold `sub-issues` after it | `Sub-issues: each unit filed` |
  | `sub-issues` | `Boards: creating each unit's board` where the steps hold `boards` after it, else `Implementation: the first unit's run, its board laid when it starts` |
  | `remediation` with a known route | `Document (no additional review)` on the spot; else `Quality Review: the next review` |
  | `qa`, where the run gives its steps and none is `document` | `Landing, or a Correction or Resolution if the review requests changes` |
  | `landing`, where the steps hold `state-boards` | `State boards: the pre-merge refresh on the branch` |
  | `landing`, where the run gives no steps or none is `merge` | `Landed` |
  | `qa` | `Document, or a Correction or Resolution if the review requests changes` |
  | `remediation` | `Quality Review: the next review` |
  | `document`; `landing`, `state-boards`; `merge` | `Landing`; `Merge`; `Landed` |
  | `boards` | `Landing: the tracking plan's own` |
  | any other | the name of the step after it in the run's order; nothing after the last, nor for a step the order lacks |

- `stepOfTrail(entry, { tracking, steps })`: the step a milestone or a line of the trail belongs to ([Finished steps,
  and a step read back from the history](#finished-steps-and-a-step-read-back-from-the-history)).

**Looks** (`states.js`), each table made with the shared `table`, its entries in the order a Legend lists them. The
glyphs and words are the template's.

| Table | Entries: name — glyph, word, tone — meaning, where a Legend has one |
|---|---|
| `STATUSES` | `planned` — `…` "planned · nothing built", neutral, dashed; `building` — `●` "building", neutral; `built` — `✓` "built", good; `abandoned` — `✕` "abandoned", critical |
| `HEAD_STATES` | `working` — `●` "Work in progress", accent — the run is under way; `halted` — `⏸` "Waiting on you", warning — the run waits for your answer; `escalated` — `⇧` "Escalated", serious — the run waits while the issue's scope is re-decided; `cancelled` — `✕` "Cancelled", critical — the run was cancelled before it landed; nothing is at work; `landed` — `✓` "Landed", good — merged; nothing is at work; `closed` — `✓` "Closed", good — every unit closed, no merge of its own; nothing is at work; `not-started` — `…` "Not started", neutral, dashed — its board was laid before its run |
| `OPTION_STATES` | `accepted` — `✓` "accepted", good — the option the verdict took; `partial` — `◐` "partial", warning — adopted in part: what was taken, what wasn't; `deferred` — `◌` "deferred", warning, dashed — left open at plan time, settled in column 4; `declined` — `✕` "declined", critical — ruled out, with the trade-off |
| `RESEARCH_STATES` | `planning` — `✎` "planning", critical — the question is being drafted; `researching` — `↻` "researching", serious — being researched; `returned` — `✓` "returned", serious — its findings are back, awaiting verification; `verifying` — `◇` "verifying", warning — its findings are being verified; `complete` — `✔` "complete", good — verified; kept until the plan is accepted |
| `POINT_STATES` | `open` — `!` "open", warning — raised during the run, not resolved yet; `answered` — `✓` "answered", neutral — a question put to you, answered; `waiting` — `?` "waiting on you", warning — a question put to you, not answered yet |
| `STAGE_STATES` | `done` — `✓` "done", strong-neutral — a stage finished, or a unit whose part of the step is done; `passed` — `✓` "passed", good — a check stage that passed; `failed` — `✕` "failed", critical — a check stage that failed; `current` — the look of `AS_BUILT["in-progress"]` itself, whose entry stands with the states; `todo` — `…` "to come", neutral, dashed — a stage to come, or a unit whose part of the step is to come; `unfinished` — `…` "in progress when the step ended", neutral, dashed — a stage at work when its step ended; `unstarted` — `…` "not started", neutral, dashed — a stage not started when its step ended |
| `PLAN_STAGE_STATES` | `accepted` — `✓` "accepted", good — a check/accept round that accepted it; `sent-back` — `↺` "sent back", warning — a check/accept round that sent it back to be revised, not failed; `unrecorded` — `…` "not recorded", neutral, dashed — a stage passed over, its report not recorded |
| `RUN_KINDS` | `run` — `▶` "run", neutral — a unit in progress: its own run's step, from its board; `halted` — `⏸` "waiting on you", warning — the unit's run waits on you; `escalated` — `⇧` "escalated", serious — the unit's scope is being re-decided; `cancelled` — `✕` "run cancelled", critical — the unit's run was abandoned |
| `REVIEW_RESULTS` | `pass` — `✓` "passed", good; `minor` — `~` "minor findings only", warning; `other` — `✕` "other findings", critical; `running` — `…` "running", accent; `none` — `–` "no verdict recorded", neutral; `unused` — `…` "a review not used", neutral, dashed |

An unknown value of the data: an as-built state is `pending`; an option's verdict `declined`; a question's state
`returned` where it has findings, else `researching`; a status its own words in a Pill of tone neutral with no glyph; a
stage's state `todo`; a review's verdict `running` (the shared `verdictIn`). All as the template reads them.

- `optionLook(option, settlement)` → `Look`, with the word the Pill carries: a deferred option an as-built change
  settled takes the settling verdict's look, never dashed, its word `deferred → <word>` (a settling verdict other than
  `accepted`, `partial` and `declined` reads `accepted`); a `partial` one with `chosen` reads `partial · chosen`.
- `stageLook(stage, finished)` → a done stage of kind `check` by its `result` (`passed`, `failed`), any other done stage
  `done`; one recorded late reads `<word> · time not recorded`; `current` and to come as they are, and in a **finished**
  view `unfinished` and `unstarted`.
- `planStageLook(stage, passed, finished)`: [The stages a step draws](#the-stages-a-step-draws).
- `readingGoes(reading)`: the rule `isReadGoing` of [Where the board stands](#where-the-board-stands);
  `readingWords(reading)`: [A tracking board](#a-tracking-board-its-chain-and-its-cards).

### Where the board stands

`standing.js` derives once what several displays read; the template does it in `derive()`
(`templates/work/dashboard.html:4079-4097`) and in small functions beside its displays.

```js
Standing     { landed: boolean, closed: boolean, stopped: boolean, notStarted: boolean, held: boolean, head: HeadState,
               step?: string, charging: boolean, atWork: string[], next?: Row, oneBranch: boolean, branch?: string }
RunStanding  { kind: RunKind, step?: string, held: boolean, over: boolean, steps: string[],
               context: { route?: string, pass?: number } }
```

`standingOf(model)` → `Standing`:

| Field | What it says | Rule |
|---|---|---|
| `landed` | the board's work has landed | the run's step is `landed`, or the status `built` |
| `closed` | closed with no merge of its own | a tracking board that has landed and has `closed` |
| `stopped` | cancelled | step `cancelled`, or status `abandoned` |
| `notStarted` | laid before its run | no step, and status `planned` |
| `held` | the run waits | step `halted` or `escalated`, and not landed or stopped |
| `head` | the name of its `HEAD_STATES` | the first that holds of `closed`, `landed`, `cancelled` (stopped), `halted`, `escalated`, `not-started`, else `working` |
| `step` | the step the run stands at | `landed` where it landed; while it waits its `resume`, else its `last`; else its step |
| `charging` | the verdicts are being written | neither landed nor stopped, and the step it stands at is `plan` (`:2900`) |
| `atWork` | the addresses at work | none on a landed or stopped board; else the run's `current`, then the columns a foundation has still to fill, each once |
| `next` | the unit up next | on a tracking board neither landed nor stopped, the unit Row the run's `next` names, where it is not at work, its state is `pending` and it is not left for later |
| `oneBranch` | the units land into one branch | a tracking board whose `line.name` is `one-branch` |
| `branch` | the branch the board names | below |

- **What a foundation has still to fill** (an issue board alone, where `foundation` stands): `gap` while the board has
  no Row; `considered` where `foundation.considered` is true and no Row has an option.
- **An address** is `<Row id>.<column>`, or a column alone (`gap`, `considered`, `verdict`, `built`), the column itself
  at work. `<Row id>.units` is a unit being filed: its Row is **not** at work by it.
- **The branch** is named where the board's `branch` is given and it is not merged yet: on the one-branch line until the
  board has landed, and then it is `line.into`, else the board's own; on every other board until its plan has landed.
  **A plan has landed** where the board has; on a tracking board also where its status is `building` or `built`, where
  the step it stands at is `implementation` or `landed`, where its `landing` has a pull request or a merge, or where a
  unit has started: a unit whose state is not `pending` and whose `prior` is neither `in-progress` nor `landed`, or one
  the run's own `current` names by an address other than `.units`.

`runStandingOf(run, over)` → `RunStanding`, for the board's own run (`over`: it landed or was cancelled) and for a
unit's mirror (`over` false: a mirror is read only while its Row is at work):

| Field | Rule |
|---|---|
| `kind` | `halted`, `escalated`, `cancelled` (step `cancelled`, or the mirror's status `abandoned`), else `run`: a name of `RUN_KINDS` |
| `step` | as above: while it waits its `resume`, else its `last` |
| `held` | halted or escalated |
| `over` | as given |
| `steps` | `stepsOf(run)` |
| `context` | `{ route, pass }` of its fix step, each the first that is there: `remediation`'s own; the last review that requested changes; the last visit to `remediation` in its history |

The step a waiting run stands at is one rule, `resume`, else `last`, for the board's run and a mirror alike.

**A Row's state**, `rowState(row, standing)` → a name of `AS_BUILT` (`:2119-2134`):

1. Its stored state: `asBuilt.state` where the table knows it, else `pending`. `dropped`, `deferred`, `complete` and
   `landed` stand as they are, whatever follows.
2. Else, for a Row that is no unit's and whose as-built statements all carry `as-planned`, `amended` or `deviated`: the
   furthest from the plan of them.
3. On a board neither landed nor stopped, the run speaks over that: on a tracking board a `pending` unit at work is
   `in-progress`; on an issue board, of the stages that name the Row, any current → `in-progress`, some done and some
   not → `partially-built`, none done → `pending`, all done → what 1 and 2 gave. With no stage that names it, they
   stand.

A unit has **landed** in the states `landed`, `as-planned`, `amended`, `deviated`.

| Function | Rule |
|---|---|
| `verdictKind(row)` | `leave` or `build` (any other kind, and none) once the verdict is written, that is it holds a statement or a summary; else `undefined` |
| `isLeftForLater(row, standing)` | its verdict is `leave` and its state is none of `deviated`, `dropped`, `deferred`, `complete`, `landed` |
| `settlementOf(row, option)` | the first as-built change whose `settles` names the option: `{ verdict, change }`, the verdict `accepted` where the change gives none |
| `isAtWork(row, standing)` | an address of it in `atWork`, `.units` apart |
| `mirrorOf(row, standing)` | its unit's `live`, on a tracking board while the Row is at work; else `undefined` |
| `isReadGoing(row)` | it has a reading, and `readingGoes` of it (`states.js`): its status is `planning`, `building`, `in-progress`, `complete`, `merged`, `halted` or `escalated`; not where the reading has a `chain` that has not started and its step is `merge`, `sub-issues` or `boards` |
| `isUnitAtWork(row, standing)` | at work; or `pending` and its reading going; or its `prior` is `in-progress` and its state `in-progress` or `complete` |
| `unitNamed(named, board)` | `{ named: Named, row?: Row }`, the unit a reference names, found among the board's units by its number (`unit`), else by its issue (`issueIdentity`): `named` its issue and repository, or, for a unit with no issue, its number and its slug, its Row's id where it has none; for a reference that names no unit of the board the reference as it is, with no `row` |
| `openBlockers(row, board)` | its unit's `blockedBy`, each as `unitNamed` gives it, each once, without those whose Row has landed. One that is no unit of the board counts as not landed |
| `heldBy(row, board)` | [A tracking board](#a-tracking-board-its-chain-and-its-cards) |
| `researchOf(row, board)` | the least advanced state, in the order of `RESEARCH_STATES`, of the run's questions whose `rows` name the Row; none where no question does, and none on a landed or a stopped board (`:2288`, `:4094`) |
| `routeOf(run, pass)` | the route that answers a review: the review's own; else `remediation`'s, where its pass is that one or none is given; else the route of the visit to `remediation` that answered it |

**The reviews a run shows**, `reviewsShown(run, over)` → `RunReview[]` in the order of their numbers, the last with an
`inPlace` where it has one (`:2022-2039`): the recorded ones; and one running that the data does not record until its
verdict arrives. None is added where one is recorded as running, where the last approved, or where `over`. Else its
number is the one the current stage of `remediation.steps` names (`Quality Review <n>` or `qa pass <n>` in its name, any
case), at the step `qa` with no such name the last number plus 1 (1 for the first); at any other step none. It is added
only where it is within `qaMax`, is greater than the last and is not recorded. Where none is added and the last review
requested changes on the route `on-the-spot`, that review carries `inPlace`: `fixing` while the run is at `remediation`
or waits to resume there, `fixed` else and on a board that is over.

### The header

`header.js`, `headerOf(board)`: what the board is of, then the WIP Panel. In the template the Panel stands between the
header and the Tabs (`templates/work/dashboard.html:1571-1596`), so it is the last element of the document's `header`,
above the Tabs.

| Element | Key | What |
|---|---|---|
| the title's line | `header/title` | `titleLine` of the board's issue and its `title`, the title in the role `title`. The board names no board for its own issue, so the Chip `#<n>` opens GitHub and the title opens nothing |
| the issue's line | `header/issue` | `proseGroup`: `issueTitle`, the issue's own title, as it stands on GitHub |
| the function | `header/function` | `proseGroup`: `function` |
| the chain | `header/chain` | on a tracking board alone ([A tracking board: its chain and its Cards](#a-tracking-board-its-chain-and-its-cards)) |
| the facts | `header/facts` | `lineOf` of the facts below, in this order |
| the WIP Panel | `wip` | [The WIP Panel](#the-wip-panel), [A tracking board: its chain and its Cards](#a-tracking-board-its-chain-and-its-cards) |

The facts, each a `factGroup` `header/facts/<name>` with its label, left out where it has nothing to say:

| `<name>` | Label | What it holds |
|---|---|---|
| `status` | `status` | not on a tracking board, whose chain says it: `…/pill`, the status's Pill (`STATUSES`; an unknown one its own words); left out with no `status` |
| `systems` | `system`, `systems` for more than one | per system a Label `…/system/<slug>` in its `systemTone`: its name, else its slug, ` · planned` after a planned one and ` · ⊟ archived` after an archived one; it opens the system's board (`systemAction`) |
| `parent` | `part of` | the issue's Chip, lone: its board, else GitHub |
| `fix` | `fix to` | the same |
| `branch` | `branch` | CodeLabel `…/name`: `standing.branch` |
| `baseline` | `baseline` | always: Text the `ref`; CodeLabel the `sha`, opening its commit where it has a sha's form; the date (`momentText`). With none of the three, Text `—` |
| `as-built` | `as built` | always: Text `asBuilt.into`, else `asBuilt.ref`; the sha, the date, the Chip `PR #n`. Without `asBuilt` a Text, `planned`: `— · not landed`, or `— · closed, no merge of its own` on a closed board |
| `version` | `ships as` | Text `asBuilt.version` |

The Chip of an issue is one Chip with one action, as on the work boards: the template's second link to GitHub beside a
Chip that opens a board is left out, and so are the crumbs above its title.

### The WIP Panel

This is the Panel of an issue board; a tracking board's is in [A tracking
board](#a-tracking-board-its-chain-and-its-cards).

`wip.js`, `wipPanel(board)` → the Panel `wip`, with no `text`: its first child is its heading. An issue board draws the
run itself, `<base>` `wip`; a tracking board draws Cards ([A tracking board: its chain and its
Cards](#a-tracking-board-its-chain-and-its-cards)), each run in one under a base of its own. The parts below are
functions of a `Scope`, so a Card's run is drawn by the same code.

| Element | Key | When | What |
|---|---|---|---|
| the head line | `<base>/head` | always | below |
| the wait | `<base>/wait` | the run waits | `waitLine` (`run-parts.js`). Halted: a line, tone warning, of the Text `Waiting on you:` and `proseGroup` of `waitingOn`, else `detail`, else the Text `(not stated)`. Escalated: Text, tone serious: `Escalated: the run waits while the issue's scope is re-decided.` |
| the StepBar | `<base>/strip` | not on a cancelled run | below |
| the detail | `<base>/detail` | the run has one and draws no Tabs | `proseGroup` of `detail`. With Tabs the first one says it |
| the facts | `<base>/facts` | it has any | below |
| the Tabs | `<base>/steps` | not on a cancelled run, nor on a board not started | [The Tabs under the StepBar](#the-tabs-under-the-stepbar) |
| the note | `<base>/not-started` | a board not started | `proseGroup`: `Its board was laid from <#n>'s documents; its run starts when it is sized.`, `<#n>` its parent as `issueLabel` writes it; without a parent `its tracking issue's` |
| the captions | `wip/note/<steps, units, substages>` | the Panel drew what one explains | [The Legends and the footer](#the-legends-and-the-footer) |
| the Legends | `wip/legend/<name>` | each where it has an entry | [The Legends and the footer](#the-legends-and-the-footer) |

**The head line**: `…/state`, the Pill of `standing.head`; on an issue board that landed into a branch (`asBuilt.into`)
its text `Landed into <branch>`; it carries a FullPulse while the run works and the Ring alone while it waits
(`marksOf`). `…/step`, Text `step <the step's name>`: the step the run stands at, left out where the Pill says it
(landed, closed, cancelled, not started) and where none is known. `…/since`: the Text `since` and the moment, only where
the run draws no Tabs. `…/updated`: the Text `updated` and the moment.

**The StepBar**: a step per id of `stepsOf(run)`, key `<base>/strip/<step>`, its text the step's name (a fix step bare,
by the run's route; `landed` reads `Closed` on a closed board), its status: every step `done` once landed; else `done`
before the step the run stands at, `current` at it, `todo` after; every step `todo` where that step is not in the order
or not known. A step of the contract carries no mark, no tone and no action: the Pill of the head line carries the
FullPulse or the Ring, the status says which step is at work, and what each step holds is reached by the Tabs below.

**The facts**, each a `factGroup`:

| Key | Label | What | When |
|---|---|---|---|
| `…/facts/research` | `research` | with questions: Text `<n> of <m> returned`, and where some are open ` · open:` with a CodeLabel `…/open/<question>` for each; with none, and the research planning: `planning`, ` · <n> question(s) drafted` | not on a landed or cancelled board. A question is returned from the state `returned` on |
| `…/facts/reviews` | `Quality Reviews` | per review shown (`reviewsShown`) a `reviewLine` at `…/review/<pass>`; then the caption `of at most <qaMax>` | there is a review |
| `…/facts/depends` | `depends on` | `waitsOnLines(…/on, waitsOn, place)` | the run waits on an issue |
| `…/facts/holds` | `blocks · enables` | `blocksLines(…/on, blocks, holdOf, place)`: `enables` once the status is `built`, else `blocks` | it holds one up |

What a landed board says of its landing (pull request, merge, version, date) stands once, in its first Tab ([The Tabs
under the StepBar](#the-tabs-under-the-stepbar)).

**The run's own list of stages** that the template draws in the strip beside the step Panel (`stageStrip`,
`templates/work/dashboard.html:2493`, `pstageStrip`, `:2621`) is left out: the same stages stand in the first Tab below
it, each with its state and more.

### The Tabs under the StepBar

`step-panel.js`, `stepTabs(scope)` → the Group `<base>/steps`, whose children are Tabs alone. It is a set of Tabs even
where the first stands alone, so that every key, and what is open, stays when the first step finishes. A run that was
cancelled has neither a StepBar nor Tabs. A board not started has its StepBar, every step of it to come, and no Tabs:
the note of [The WIP Panel](#the-wip-panel) says what it waits for.

**Counts.** Wherever a display, from the header to the Legends, gives a count with a noun, the noun is singular for one,
by the total where two figures stand: `1 of 1 stage done`, `1 of 1 question answered`, `1 open point`, `Touches 1 Row`,
`1 Quality Review`. The shared `counted` makes them.

**Parts that a run's displays share**, `run-parts.js` (each returns `undefined` where it has nothing to say):

- `questionList(key, questions, place, lead?)` → Group: Text `<key>/count`, `<n> of <m> questions answered`,
  ` · <k> waiting` where some wait, `<lead>: ` before it where one is given; then per question a Group `<key>/<n>`: the
  line `…/line` of the Pill `…/state` (`POINT_STATES`: `answered` or `waiting`) and `proseGroup` `…/text`; its options,
  a Group `…/options` of the Label `options` and a `proseGroup` `…/options/<i>` each; and one fact `…/answer`, a
  `factGroup`: `answer` with the answer as prose and the moment it came; without an answer `answered`, else `asked`,
  with the moment. A question is answered once it has its `answer` or its `answered`.
- `reviewBlock(key, review, over, place)` → Group: `<key>/line`, the shared `reviewLine` with `verdictIn(review, over)`;
  `<key>/when`, the moment of its `at`, else its `date`; `<key>/route`, Text `route: <routeWords>`; `<key>/note`, prose;
  `<key>/report`, prose: ``the test report: `<path>` (a build output, not committed)``.
- `pointList(key, points, refs, words = "")` → Group: Text `<key>/count`, `<n> open points<words>`; per point a line
  `<key>/<n>`: the Pill `…/state` (`POINT_STATES.open`), prose `…/text`, Text `…/raised` (`raisedWords`), and
  `referenceOf(…/ref)`.
- `waitingQuestions(run, step)` → the questions a halt waits on: at `interview` those of the interview, at any other
  step the `asked` ones of that step; the unanswered alone.
- `landedTogether(key, numbers, repo, place)` → the issues that landed together with one, the others its pull request
  closed (the template's `landedWithText`, `:3430` at `8fd3dc6`): a `factGroup`, label `landed together with`, of their
  Chips by `chipsOf`, in the order of the data; `repo` is the repository they are of, `undefined` for the board's own.
  Words alone, with no Pill, no StepBar and no count, as none of them is a sub-issue of the one.

**The first Tab**, `<base>/now`. Its text: `Now: <stepTitle>`; `Now: Waiting on you (<step>)`, the step named as a halt
names it; `Now: Escalated (<step>)`; `Landed`; `Closed`. No bracket where the step is not known, and `Now` alone for a
run that names none. Its children, in this order:

| Element | Key | When | What |
|---|---|---|---|
| the latest report | `<base>/now/latest` | the run has a `detail` and is not over; on a halt only where it also has `waitingOn` (else the wait line says the detail) | a line: the Chip `…/mark`, `Now`, tone accent, with the FullPulse, the Ring alone while the run waits; and `proseGroup` `…/text` of the detail |
| the report of a run that is over | `<base>/now/detail` | the run landed or closed, and has a `detail` | `proseGroup` |
| the landing | `<base>/now/landing` | the board landed | facts, below |
| the questions of a halt | `<base>/now/asked` | `waitingQuestions` gives any, not at `interview`, whose body has its own | `questionList`, lead `Asked at the halt` |
| the step's record | `<base>/now/body` | not over | Group of `runningBody(…, step, scope)` ([What each step's record holds](#what-each-steps-record-holds)) |
| the open points | `<base>/now/open` | some are not resolved | `pointList` of those |
| the facts | `<base>/now/facts` | not over | facts, below |

- **The landing's facts**, `…/landing/<name>`: `pull-request`, label `pull request`, the Chip `PR #n`; `merge`, `merge`,
  CodeLabel the sha, opening the commit; `version`, `ships as`; `date`, `landed`, the moment; `into`, `into`, CodeLabel
  the branch; `with`, `landedTogether` of `asBuilt.landedWith`. All from one record: `asBuilt` where it has a `pr` or a
  `merge`, else `run.landing`, which names no such issue; never the pull request of one beside the merge of the other. A
  closed board has the fact `closed`, the moment `closed.at`, and the Text `every sub-issue closed, no merge of its own`
  (`every unit closed, …` on a roadmap).
- **The facts**, `…/facts/<name>`: `event`, label `last event`: CodeLabel its name, and its moment; `since`, `since`, or
  `waiting since` while the run waits; `next`, `next`: `nextStepWords`; `branch`, `branch`, at the step `branch`:
  CodeLabel `standing.branch`, of a unit its run's `branch`; `plan`, `plan`, at `plan` and `implementation` and for the
  board's own run alone: a reference to the first of `documents` whose path is a plan's
  (`/(^|\/)plan(-[\w-]+)?\.md(#.*)?$/`); `deviations`, `deviations`, at `implementation` and `remediation`:
  `<n> recorded`. The board's own is the sum of its Rows' `changes`, `0 recorded` where none is, and no fact on a board
  with no Row; a unit's is its mirror's `deviations`, where it gives one.

The wait line above the StepBar and this Tab's head say that a run waits and where; the template's lines "Held still at
…" and "Escalated from …" would say it a third time and are not drawn.

**One Tab per finished step**, `<base>/steps/<step>`, its text the step's name (a fix step bare, by the run's route), in
the order of the run's steps; what a finished step is: [Finished steps, and a step read back from the
history](#finished-steps-and-a-step-read-back-from-the-history). In it:

- **recorded visits**: one visit → a Group `…/visit/<identity>`, open, with no head. More → the caption `…/line`,
  `<n> visits` (`<n> Quality Reviews` at `qa`), then per visit a Disclosure `…/visit/<identity>`, the latest `open`. Its
  text is what is there of name, short account and end, joined by ` · `; its tone that of its first review's verdict
  where it has one, else neutral. No time stands in it: times are facts of the body;
- **no recorded visit**: the line `…/line` of the Text `reconstructed from the history` and, where its end is known, the
  Text `finished` and the moment; then the Group `…/recorded` ([Finished steps, and a step read back from the
  history](#finished-steps-and-a-step-read-back-from-the-history)).

**A visit's children**, below its key, in this order: `…/body`, the Group of `finishedBody(…)`; `…/asked`, the questions
of the halt that ended it, `questionList` with the lead `Asked at the halt`; `…/detail`, prose, not at `sizing`;
`…/open`, `pointList` with the words ` when it ended`; `…/facts`: `event`, `last event`; `since`, `since`; `ended`,
`ended`, or `ended, waiting on you` for a visit a halt ended (`held` and no `outage`), with its moment, the Text
`not recorded` where it has none, and, where `endedBy` is known and no `outage`, the Text `by` and the CodeLabel of the
event; `then`, `then`: the name of the step `to`, where it is another.

| Of a visit | Words (template `:2811-2857`) |
|---|---|
| name | at `remediation` its `fixName(route, pass)`; at `qa` with reviews `Quality Review <n>`, `Quality Reviews <n>, <m>`; else `Visit <i> of <n>`. Several visits of one review (the same first review, or the same `remediation.pass`) add ` · visit <k>`, counted in their order |
| short account | `implementation`, `remediation`, `document`: `<k> of <n> stages done`; `research`: `nothing to research`, else `<k> of <n> questions returned` (those with findings); `interview`: `<k> of <n> questions answered`; `qa`: the findings line of its first review where they are counted; `plan`: `<k> of <n> plan stages done`, with none `plan accepted` where `endedBy` is `plan-accepted`, else `not accepted in this visit` where it ended by anything; `architecture`: `<k> of <n> architecture stages done`; `branch`: `branch <name>`; else, with `units`, `<k> of <n> units` |
| end | its first review's verdict word; else `waited on you` for a visit a halt ended; else nothing |

### What each step's record holds

`step-bodies.js`: `runningBody(key, step, scope)` and `finishedBody(key, step, visit, scope)`, each a list of elements
below `key`. The words are the template's (`templates/work/dashboard.html`: `PANEL`, `:2371-2465`; `PAST`,
`:2778-2809`), save where a sentence there says who does the work or holds a time inside it. "Text" is a Text of the
role `body`.

**While the run is at the step:**

| Step | Below `key` | What |
|---|---|---|
| `sizing` | `/words` | Text: `The issue is being sized: its systems and how much planning it takes.` |
| `interview` | `/questions` | `questionList`; with none `/words`: `No interview question recorded yet.` |
| `research`, nothing to research (`research.nothing` and no question) | `/words` | a line: Text `Nothing to research: no question needed research, so the next step followed.`, and with `since.complete` the Text `at` and the moment. No StepBar: it would read as research that left no record |
| `research` | `/bar` | StepBar `planning`, `research`, `verification` (keys `/bar/<phase>`): done before the phase, current at it, all done when complete, all to come with no phase. The phase is `research.phase`; with none it is read from the questions' states, the first that holds: `verification` where one is verifying, `complete` where every one is complete, `research` where one is past planning, `planning` where there is a question (`:2380`) |
| | `/times/<phase>` | `factGroup`, label `<phase> from`, the moment of `research.since` for each of the three that has one |
| | `/words` | with no phase: `No research event recorded yet.`; at `planning`: `Planning the research questions.`, `Planning the research questions: <n> drafted so far.` |
| | `/count` | with questions: `<k> of <n> questions returned`, ` · <v> verifying`, ` · research complete` where every one is |
| | `/question/<question>` | a Group: the line `…/line` of the Pill `…/state` (`RESEARCH_STATES`) and the CodeLabel `…/name`; `…/rows`, Text `bears on <names>` (the Rows' names, backticks out, joined by `, `), or `bears on no Row: the whole Considered column`; `…/returned`, a fact `returned`, else `…/sent`, a fact `sent`, with its moment; `…/findings`, the Label `findings` and the reference |
| `architecture`, with architecture stages | `/count` | `Architecture stage <i> of <n>: <name> · <k> done`; with none current `<k> of <n> architecture stages done` |
| | `/words` | `The architecture is drafted with its units, checked and accepted, and put to you; once you sign it off, its consequences are written.` |
| | `/stages` | the Group of `planStageList` |
| | `/options` | the board's own run, while the board has no unit: Text `<n> options weighed so far` (`1 option`), counted over its Rows |
| `architecture`, without | `/words`, `/options` | `The architecture weighs the options and decomposes the work into its units; the step ends at its sign-off.` |
| `plan`, with plan stages | `/count` | `Plan stage <i> of <n>: <name> · <k> done`; with none current `<k> of <n> plan stages done` |
| | `/words` | `plan.state` `re-pass`: `The plan this unit takes from its parent's architecture is re-validated against the code as it is now, then drafted in full, checked and accepted, its consequences written, and reported to you.`; else `The plan is drafted in full, checked and accepted, its consequences written, and reported to you.` |
| | `/stages` | the Group of `planStageList` |
| `plan`, without | `/bar` | StepBar of two steps, `/bar/plan` current and `/bar/accepted` to come, `plan accepted`. The first's text: `plan writing`; of a re-pass `re-pass after Quality Review <n>` (`from` `qa`), `re-pass from #<parent>'s plan`, or `re-pass from the parent's plan` where none is known (`from` `parent`), `re-pass verifying the existing plan`, ` against <against>` (`from` `existing`), `re-pass` for any other |
| | `/words` | of a re-pass alone: `from` `qa`: `The plan is re-passed to answer Quality Review <n>'s findings`, `; the fixes and the next review follow` on the route `re-plan-then-remediation`, `.`; `existing`: ``The plan already written is verified against `<against>` as it stands now, and each delta recorded.``, with no `against` `… verified against the code as it stands now, and each delta recorded.`; any other: `The plan this unit takes from its parent's architecture is verified, and the unit's own written.` |
| `plan`, both | `/verdicts` | `<w> of <t> verdicts written`: the board's own counted from its Rows, a unit's from the mirror's `verdicts`; nothing with no Row |
| | `/to-write` | the board's own run, while `w < t`: `Still to write: <the first six names>.`, `…, and <n> more.` after six |
| `branch` | `/words` | `Plan accepted; the branch is confirmed next.` |
| `implementation` | `/count` | `Stage <id, else its place> of <n> · <k> done`; with none current `<k> of <n> stages done`; with no stage `/words`: `Its stages are in the plan; none recorded here yet.` The phase of a tracking board: [A tracking board: its chain and its Cards](#a-tracking-board-its-chain-and-its-cards) |
| | `/stages` | the Group of `stageList` |
| `qa` | `/count` | `Quality Review <n> running`, ` · at most <m> reviews`: n the last review's where it runs, else the last number plus 1 |
| | `/review/<pass>` | `reviewBlock` of each review shown (`reviewsShown`), the running one last |
| `remediation` | `/answering` | `Answering Quality Review <n>`, ` · <the verdict's word>`: n the fix's `pass`, else the last review's, else `?` |
| | `/route` | `Route: <routeWords>.` for a route the kind knows |
| | `/review/<pass>` | `reviewBlock` of the last review |
| | `/stages` | the Group of `fixStageList` of its `steps`; while it has none, of the stages its route takes (below), and then `/note`: `Correction or Resolution after a Quality Review; each stage is recorded as it runs.` |
| | `/before` | the fix visits of its history that answered another review: Text `Before this one`, and per visit the line `/before/<identity>`: Text `<fixName>: answering Quality Review <n>`, ` · <routeWords>`, and a fact `ended` with the moment |
| `document` | `/words` | `The documents are brought up to the build on the branch: the documentation reviewed and reconciled, the Dokka check, the plan and its consequences reconciled, the README and the CHANGELOG, and the state boards as built, then the Document commit that carries them.` |
| | `/report` | the last review that has a `report`: prose ``The test report of Quality Review <n>: `<path>` (a build output, not committed)`` |
| | `/count` | `<k> of <n> stages done`, ` · <c> in parallel` for more than one current. With none: `No stage recorded yet.`, on the one-branch line ``No stage recorded yet: the tracking issue's own landing, after its last unit, brings the documents up to the build on the branch `<b>`, and then merges the branch into the default branch.`` (`on its branch` with no name) |
| | `/stages` | the Group of `fixStageList` |
| `landing` | `/words` | prose, below |
| `state-boards` | `/words` | `The pre-merge refresh: the state boards brought up on the branch as built, stamped at its head, and committed there in one board commit; the merge follows.` |
| `merge` | `/words` | prose: `The pull request PR #<n> is being merged; landed follows the merge.`, without the number where the last event is not `merge` or its note names none |
| `sub-issues` | `/words` | a roadmap: `The plan has landed: each unit of its architecture is filed in its own repository, as an issue this one waits on.`; else `The plan has landed: each unit of its architecture is filed as a sub-issue of this one. A unit's board appears when its run starts.`; on the one-branch line ``The plan's documents are on the branch `<b>`: each unit of its architecture is filed as a sub-issue of this one; each unit lands into that branch, and the tracking issue's own landing, after the last of them, merges the branch into the default branch. A unit's board appears when its run starts.`` (`on its branch` with no name) |
| | `/count`, `/stages` | on the one-branch line, with Document stages: `The plan's Document stages: <k> of <n> done`, and the Group of `fixStageList` |
| | `/units` | the units' progress, below |
| `boards` | `/words`, `/units` | `Each unit's board was created ahead of its run, from this issue's documents: its Gap and Considered columns, not started.`, and the progress |
| any other, and none | `/words` | `Nothing recorded for this step.`, only where the run has no `detail` |

- **`landing`.** `accepted` is true where the last event is `landing`; the pull request is the first `PR #<n>` of its
  note. A run whose steps hold `document`: `The documents and the state boards are on the branch; the land is accepted
  (PR #<n>): the branch carries the code, the version bump, the reconciled documents and the state boards; the merge is
  next.`, not accepted `The documents and the state boards are on the branch; the land follows; the merge is next.` An
  older order of steps begins `Quality Review <n> approved; ` (`The review approved; ` with none) and goes on, with a
  step `merge`: `the land is accepted (PR #<n>): ` or `the land follows: `, then
  `the branch brought up to date, the code, the version bump and the reconciled documents committed on it.`; with none:
  `the land is accepted and being merged in PR #<n>, its state boards refreshed on the branch before the merge.` or
  `the land follows: its state boards refreshed on the branch, then the merge.` The bracket and the `in PR #<n>` fall
  away with no number.
- **The stages a fix takes while none is recorded**, by its route, the first current, the others to come: `on-the-spot`:
  `Minor fixes for Quality Review <n>, made on the spot`; `The Document step, with no additional review`.
  `re-plan-then-remediation`: `Plan re-pass for Quality Review <n>'s findings`; `Fixes`; the next review. `remediation`:
  `Fixes for Quality Review <n>'s findings`; the next review. No route the kind knows:
  `Fixes for the findings of Quality Review <n>, with a plan re-pass first where the plan itself is wrong`; the next
  review. The next review is `Quality Review <n+1>`, `, of at most <m>`. Their keys are their places.
- **The units' progress** (`/units`): with no unit the Text
  `The units come from the architecture; none is on the board yet.` Else Text `/units/count`,
  `<k> of <n> units filed as sub-issues` (`… filed` on a roadmap), or `… with a board` at `boards`; then per unit the
  line `/units/unit/<Row id>`: the Pill `…/state` (`STAGE_STATES` `done`, `current` or `todo`), Text `…/n` `<n>.`, the
  unit's name `…/name`: a filed one's `titleLine` with its Row's name, else its name as prose; and the caption
  `…/words`: filed `filed`, else `to file`; at `boards` with a board `board created`, else `its board to create`, or,
  not filed, `its sub-issue first` (`its issue first` on a roadmap). At work, with the FullPulse: the units whose
  `<Row id>.units` is in the run's `current`; where no address ends `.units`, the first still to do; none while the run
  waits.

**Once the step has finished** (`visit` a `PastVisit`):

| Step | Below `key` | What |
|---|---|---|
| `sizing` | `/words` | `Sized: the run starts at <the name of the step to>.`, without `to` `Sized.` |
| `interview` | `/questions` | as while it ran; with none `/words`: `No interview question was recorded.` |
| `research` | as while it ran | every phase up to the last one reached done and none current; with no phase `No research event was recorded.` |
| `architecture` | `/count`, `/stages` | `<k> of <n> architecture stages done · architecture final` where `endedBy` is `plan-accepted`, else ` · not made final in this visit`; the stages, finished. With none `/words`: `The architecture weighed the options and decomposed the work into its units.` |
| `plan` | `/count`, `/stages` | `<k> of <n> plan stages done · plan accepted`, else ` · not accepted in this visit`; the stages, finished. With none `/bar` as while it ran, its first step done and `plan accepted` done or to come, and `/words`, `The plan was not accepted in this visit.`, where it was not |
| `branch` | `/words` | ``The branch: `<name>`.``, else `No branch is recorded for this step.` |
| `implementation` | `/count`, `/stages` | `<k> of <n> stages done`; the stages, finished. With none `/words`: `No stage was recorded.` |
| `qa` | `/review/<pass>` | `reviewBlock` of each; with none `/words`: `No review verdict was recorded in this visit.` |
| `remediation` | `/answering`, `/route`, `/review/<pass>`, `/stages` | `Answering Quality Review <n>`; the route; its first review; the stages, finished, or `/words`: `No stage was recorded.` |
| `document` | `/count`, `/stages` | as `implementation` |
| `landing` | `/words` | with a step `document`: `The land was accepted (PR #<n>): the branch carried the code, the version bump, the reconciled documents and the state boards.`; an older order with `merge`: `The review had approved; the land was accepted (PR #<n>): the branch brought up to date, the code, the version bump and the reconciled documents committed on it.`; without: `The review had approved; the land was accepted and merged in PR #<n>.`, or, the last event not `landing`, `The review had approved; the merge followed.` The number is read from the event's note as while it ran; with none, the bracket and the `in PR #<n>` fall away |
| `state-boards` | `/words` | `The state boards were brought up on the branch as built, stamped at its head, and committed there before the merge.` |
| `merge` | `/words` | `The pull request PR #<n> was merged.` |
| `sub-issues` | `/units`, `/count`, `/stages` | Text `<k> of <n> units filed as sub-issues` (`filed` on a roadmap) from the visit's `units`; the plan's Document stages as while it ran, finished |
| `boards` | `/units` | Text `<k> of <n> units with a board` |
| any other | nothing | its `detail` is drawn by the visit itself |

### The stages a step draws

`stages.js`: three functions, each `(key, stages, scope, options)` → a list of Disclosures below `key`; `options` is
`{ finished?: boolean, plan?: "plan" | "architecture" }`. While the run is at the step the current stage stands `open`
and carries the FullPulse, the Ring alone while the run waits; in a finished view every one is closed and none is
marked. A Disclosure's text names it whole, with its state in words, so nothing depends on colour; its tone is the
state's; one to come is `planned`; its first child is a status line, so none is empty.

| | `stageList` | `planStageList` | `fixStageList` |
|---|---|---|---|
| of | the stages of an implementation | the plan's or an architecture's stages, those of the ids below alone | the stages of a fix, and of the Document step |
| key | `<key>/stage/<id>`; with no id `<key>/stage-at/<place>` | `<key>/stage/<id>` | as `stageList` |
| text | `<id> · <name> · <word>`; what is missing left out | `<place> · <name> · <word>`, and ` · after round <r>`, `, <result word>` where it ran before | `<name, else its id> · <word>` |
| look | `stageLook(stage, finished)` | `planStageLook(stage, passed, finished)` | `stageLook(stage, finished)` |

- **A name's round**: a plan stage's, a fix's or a Document stage's name takes `, round <n>` once it has earlier
  `rounds` and is not to come: n is their count plus 1.
- **An id as a name** where a stage or a substage has none: `-` and `_` read as spaces, the first letter a capital
  (`dokka-check` → `Dokka check`).
- **Plan and architecture stages**: `re-pass` → `re-pass`; `write` → `write`; `check` → `check/accept`; `consequences` →
  `write consequences`; `report` → `report`. Their briefs, drawn as a caption: of a plan:
  `The parent's design re-validated against the code as it is now`; `The plan drafted in full`;
  `The plan checked, then accepted or sent back`; `What the change does to its surroundings, written down`;
  `The plan reported and put to you; it ends when the plan is accepted`. Of an architecture: `write`:
  `The architecture drafted, with its units`; `check`: `The architecture checked, then accepted or sent back`; `report`:
  `The architecture and its units put to you; it ends at your sign-off`; `consequences`:
  `What the change does to its surroundings, written down`.
- **`planStageLook(stage, passed, finished)`** → a done `check` with the `result` `accepted` reads
  `PLAN_STAGE_STATES.accepted`, with `sent back` `sent-back`; any other done stage, a check with another result or none
  among them, `STAGE_STATES.done`; `current`; to come `todo`, or, where a later stage of its list is not to come
  (`passed`), `PLAN_STAGE_STATES.unrecorded`. In a finished view one that was current is `STAGE_STATES.unfinished` and
  every other not done `unrecorded`. A done one recorded late reads `<word> · time not recorded`.

**A stage's children** (implementation):

| Key below the stage | What | When |
|---|---|---|
| `/line` | a line: the Pill `/line/state`; the caption `/line/rows`, `<n> Rows`, where it names a Row; the facts `/line/started`, `started`, and `/line/finished`, `finished`, with their moments; one recorded late has `finished` with the Text `not recorded` | always; `finished` of a done stage alone |
| `/brief` | prose, role caption: its `brief` | it has one |
| `/report` | the Label `At its end` and its `report` as prose | a done stage |
| `/steps` | the Label `Inside the stage`, of a current one, else `Its substages`; then its substages | a stage with substages; in a finished view a done one alone |
| `/rows` | a Group: a line `/rows/head` of the Label `…/label`, `Touches <n> Rows`, `Will touch …` of one to come, `Touched …` of a done one and in a finished view, and beside it the one state's Pill `…/state` where all the Rows stand alike; then per Row the line `/rows/row/<keyPart of the id>`: its state's Pill `…/state` where they differ, its name `…/name` as prose, its as-built `summary` `…/summary` as prose. A Row of a unit's mirror has its name alone, from `rowNames`, else its id | it names a Row; a Row named twice counts once. An id that names no Row of the board shows as it is |
| `/plan` | the Label `in the plan` and the reference `ref` | it has one |

- **Substages** (template `:2507-2547`). Each by its number, `<the stage's place>-<i>-…`, and its name. Its state: in a
  done stage all done; in one to come unmarked, one recorded done apart; in the current one done where recorded, else at
  work the first not done, at its innermost depth, and every one it lies under, and the rest to come. One without
  substages is a Text `…/step/<id>` (`…/step-at/<i>` with no id): `<glyph> <number> <name>`, the glyphs `✓`, `▶`, `…`
  and none unmarked; at work it has the tone accent and the FullPulse, the Ring while the run waits; to come it is
  `planned`. One with substages is a Disclosure of the same text, glyph, tone, state and mark, its text going on with
  ` · <n> substages`, or ` · <d> of <n> done` once one below it is done or at work, and
  ` · at <the number of the innermost at work>` while that is under it. So each substage at work, the ones it lies under
  among them, is accent and carries the mark. It stands open only while the one at work is under it, and its substages
  stand below its own key.
- **A plan or architecture stage's children**: `/line`, the Pill `…/state` and the facts `…/started`, `started`, of a
  stage that is not to come, and `…/ended`, `ended`, of a done one, each with the Text `not recorded` where the record
  has no time or was late; `/brief`; `/reopened`, the Label `Reopened` and its reason; `/report`, `At its end`; then per
  earlier round the Group `/round/<n>`: a line `…/head` of the Label `…/label`, `Round <n>`, and, for a check's, the
  Pill `…/result` of its result; `…/reopened`, the Text `Reopened:` and the reason as prose; `…/report`, prose; the
  facts `…/started` and `…/ended`, as the stage's.
- **A fix's or a Document stage's children**: the same without the brief; `/line` is that of a stage of an
  implementation; a time it does not hold is left out, not said, and a round has no result.

### Finished steps, and a step read back from the history

`history.js`, `finishedOf(scope)` → `readonly Finished[]`, `{ step, visits: readonly Visited[] }` or
`{ step, recorded: Recon }`, a `Visited` a visit with its `identity`, `name`, `account`, `end`, `verdict?`.
`identitiesOf(visits)` gives the visits of one step their identities, by the rule of [Keys and
selection](#keys-and-selection); the Tab Timeline uses it too, so a visit is one thing in both.

**Which steps have finished** (`templates/work/dashboard.html`, `finishedOf`, `:2729`), in the order of the run's steps,
`landed` never among them: none of a cancelled run; every one of a run that landed; else each that stands before the
step the run stands at, and any other than it that has a visit in `history`. Earlier visits of the step the run is at
show once it ends; at `remediation` its body names them.

**A step with visits** in `history` shows those. **One with none** is read back:

- a unit's from its mirror's `recon.<step>`, where it has one;
- the board's own from what the board still holds, `recordedOf(model, step)` → `Recon` (`reconStep`, `:2750-2769`): the
  lines of the `trail` and the `milestones` that belong to the step (`stepOfTrail`); at `sizing` the moment `sized`; at
  `interview` its questions; the questions a halt asked at that step; at `research` the questions the trail names; at
  `branch` the board's `branch`; at `plan`, not on a tracking board, the plan stages the trail tells, and at
  `architecture`, on a tracking board, the architecture stages; at `implementation` the run's `stages`; at `document`
  its Document stages; at `qa` the reviews, at `remediation` those that requested changes; at `sub-issues` and `boards`
  the count of units filed or with a board. Its end is the latest of the stamps of those lines, milestones and reviews
  and of `sized`.

What `…/recorded` holds, in this order, each part only where there is something: `/sized`, the Text `Sized` and the
moment; `/questions`; `/asked`; `/research`, Text `<n> questions in the trail` and per question the line
`/research/question/<question>`: the CodeLabel and the Label `findings` with its reference, or the caption
`no findings in the trail`; `/branch`, as a finished visit's; `/stages`, a caption over the list, finished:
`The plan stages as the trail tells them, with no time`, `The architecture stages as …`,
`The stages as the board holds them now`, or `<k> of <n> stages done` for the Document step; `/review/<pass>`, each
review's block, at `remediation` under the Text `/review/<pass>/answering`, `Answering Quality Review
<n>`, ` · <routeWords>`; `/units`, as a finished visit's; `/milestones`, the Label `Milestones` (`Milestone` for one), and
per milestone the line `/milestones/<n>`: the moment, the label as prose, the reference, the note as prose; `/trail`,
the Label `The trail`, and per line `/trail/<n>`: the moment, the label as prose, the reference. With none of them: Text
`/none`, `The history records nothing for this step.`

**The step a line belongs to**, `stepOfTrail(entry, { tracking, steps })`, over a trail line's or a milestone's `label`,
its backticks out, white space joined, letter case ignored. The tables in their order, the first that fits:

| The label | The step |
|---|---|
| `halted`, `resumed` or `escalated`, then `at`, `in` or `during`, then words that begin: `filing the units` → `sub-issues`; `creating the units` → `boards`; `the interview`, `interview` → `interview`; `research` → `research`; `the architecture`, `architecture` → `architecture`; `the plan`, `plan` → `plan`; `the branch`, `branch` → `branch`; `implementation` → `implementation`; `quality review`, `qa` → `qa`; `the correction`, `the resolution`, `correction`, `resolution`, `remediation` → `remediation`; `the document step`, `document` → `document`; `the landing`, `landing` → `landing`; `the state boards`, `state boards` → `state-boards`; `the merge`, `merge` → `merge`; `sizing` → `sizing`; any other words | that step; for other words none |
| begins `run started`, `sized`, `sizing`, `resized` or `re-sized`, as a word | `sizing` |
| begins `interview` | `interview` |
| begins `research`, `verification`, `findings` or `nothing to research` | `research` |
| begins `architecture` | `architecture` |
| begins `<n> of <m> units filed` (or `unit`), or `sub-issues filed` | `sub-issues` |
| begins `<n> of <m> unit boards created` (or `board`) | `boards` |
| begins `plan`, as a word | `plan` |
| begins `branch`, as a word | `branch` |
| begins `S<n>`, `implementation` or `stage`, as a word | `implementation` |
| begins `qa pass` or `quality review` | `qa` |
| begins `remediation`, `correction` or `resolution`, as a word | `remediation` |
| begins `document`, as a word | `document` |
| begins `state boards`, as a word | `state-boards` |
| begins `merge` or `merging`, as a word | `merge` |
| begins `landing` or `landed`, as a word | `landing` |
| none of them, a milestone | by its `column`: `gap` → `research`; `considered` → `architecture` on a tracking board, else `plan`; `verdict` → `plan`; `built` → `landing` |

Then: `research` reads `plan` where the run gives its steps and none is `research` (a small fix has no such step); and
`plan` reads `landing` on a tracking board, whose plan lands at its landing step.

- **The questions the trail names**: each name in backticks (`` `[a-z0-9][a-z0-9-]*` ``) of a line that begins
  `research started:` or `research returned:`, once each, in their order; its findings the `ref` of a line that returned
  it.
- **The stages the trail tells** (`reconStages`, `:2646-2662`), read from the labels of the step's lines of the trail,
  backticks out, white space runs as one space, trimmed. The two patterns (`:2643-2644`):

  ```js
  //language=RegExp
  const PLAN_STAGE_LINE = /^plan stage(?: reopened)?: (re-pass|write consequences|write|check\/accept|report)(?:, round \d+)?(?: · (?:re-pass|write consequences|write|check\/accept|report): (?:done|accepted|sent back)(?: — (.*))?)?$/i;
  //language=RegExp
  const ARCHITECTURE_STAGE_LINE = /^architecture stage(?: reopened)?: (write consequences|write|check\/accept|report)(?:, round \d+)?(?: · (?:write consequences|write|check\/accept|report): (?:done|accepted|sent back)(?: — (.*))?)?$/i;
  ```

  | | Plan stages | Architecture stages |
  |---|---|---|
  | the stages, in order | `re-pass`, `write`, `check`, `consequences`, `report`; without `re-pass` unless the issue has a `parent` or a line begins `plan stage: re-pass` or `plan stage reopened: re-pass` | `write`, `check`, `report`, `consequences` |
  | a line that moves | `PLAN_STAGE_LINE` | `ARCHITECTURE_STAGE_LINE` |
  | a line that opens `consequences` | none | begins `Architecture signed off`, as words, any case |
  | a line that closes | begins `Plan accepted` | begins `Architecture final` |

  With no line that matches the moving pattern there are no stages. Else every stage is to come and the first is
  current, none with a time, and the lines are read in order:

  - **a moving line** opens the stage its first name writes (`check/accept` is `check`, `write consequences` is
    `consequences`), with its second part's text after `—` as the report of the stage it closes;
  - **to open** a stage that is already current does nothing. Else the current one is done, with that report; a `check`
    that is closed reads `accepted` where `consequences` or `report` opens and `sent back` where `write` or `re-pass`
    does. Where the opened stage stands before the closed one, every later stage that had run keeps what it had (its
    report, result and reopened) as a round and is to come again; the opened stage, where it had run, keeps what it had
    as a round too, and is current;
  - **the sign-off's line** opens `consequences` in the same way, with no report;
  - **a closing line** makes the current stage done with no report, a `check` as `accepted`.

### A tracking board: its chain and its Cards

A tracking board is an issue board of an issue that has units: each unit is a Row. Beside the parts of [The
header](#the-header) and [The WIP Panel](#the-wip-panel) it has a chain, its units in landing order with how many have
landed, and its WIP Panel draws **Cards** in place of the run itself: the tracking issue's own run in one, each unit at
work in one of its own. It draws them from its first event on, with no unit yet too, so that no key moves when its units
come.

**The chain**, `chain.js`. `chainOf(board)`, given the `Board` before it has its `chain`, → `UnitChain`, the shared
`Chain` ([What moves up from the boards of runs](#what-moves-up-from-the-boards-of-runs)) and `counted`, the Rows it
counts, in the order of the data, which is the landing order. The units are the Rows that have a `unit`.

| Field | Rule (`templates/work/dashboard.html:2913-2938`) |
|---|---|
| `counted` | the units neither `dropped` nor `deferred` nor left for later |
| `total`, `landed` | how many are counted, and how many of those have landed ([Where the board stands](#where-the-board-stands)) |
| `dropped`, `deferred`, `left` | how many units are each; they stand out of the total and are named after it |
| `complete` | how many units are `complete` |
| `done` | the board has landed; or it counts a unit and every counted one has landed |
| `closed`, `stopped` | `standing.closed`; `standing.stopped`, only where it is not done |
| `planned` | nothing has started: none has landed, none is at work, none is complete, and it is neither done nor stopped |
| `current` | the units at work (`isUnitAtWork`), none on a landed or a stopped board |
| `next` | `standing.next`, with its `blockedBy` from `openBlockers` |

A unit goes to `progressOf` as the shared `Unit`: its `n`, its `issue` and `repo`, or, not filed, `slug`: its Row's id,
so that its key holds no free text and stays unique; and always its `words`: `waiting on you`, `escalated` or
`run cancelled` for a mirror that waits or was cancelled; `in progress (<stepTitle>)` for one that runs, `in progress`
where it names no step; for a `pending` unit with no mirror whose reading is going its `readingWords`; else
`in progress`.

`chainSteps(key, board, text)` → a StepBar `key`, or `undefined` where nothing is counted: per counted unit a step
`<key>/<Row id>`, its text `text(row)`, its status `done` for one that has landed; `current` for one at work, or
`pending` with its reading going, on a board neither landed nor stopped, and for one whose state is `complete`,
`in-progress` or `partially-built`; else `todo` (`:2922`).

**In the header**, `header/chain`: a Group of the Label `…/label`, `tracking issue · chain`;
`progressOf("header/chain/progress", chain, place)`, which says, for instance, `1 of 11 landed`,
`#47 in progress (Plan)`, `#62 up next, blocked by #47`; and `chainSteps("header/chain/bar", …)`, a step's text its
unit's issue as `issueLabel` writes it, else its number `n`, else its slug, else its Row's id.

**The WIP Panel's children**, in this order; each run is drawn by the functions of [The WIP Panel](#the-wip-panel) and
[The Tabs under the StepBar](#the-tabs-under-the-stepbar) under its own base:

| Element | Key | When |
|---|---|---|
| the phase's Card | `wip/phase` | always |
| a unit's Card, one per unit | `wip/unit/<Row id>` | the unit is at work (`isAtWork`) on a board neither landed nor stopped; in the order of the Rows |
| the Card of the unit up next | `wip/next` | a unit is up next and no unit's Card has a mirror to draw |
| the Card of what waits | `wip/waiting` | the tracking issue's run or a mirror drawn is halted |
| the captions, the Legends | `wip/note/<steps, units, substages>`, `wip/legend/<name>` | [The Legends and the footer](#the-legends-and-the-footer) |

**The phase's Card**, text `#<n> · the tracking issue's own phase`, its tone the head's Pill's where the run waits or
was cancelled, else neutral. In order: `wip/phase/head`; `wip/phase/wait`, on a halt the Text
`What it waits on is under “Waiting on you”.` in the tone warning, on an escalation the line of [The WIP
Panel](#the-wip-panel); `wip/phase/strip`; `wip/phase/detail`, under the rule of [The WIP Panel](#the-wip-panel);
`wip/phase/chain`, Text: `The chain · <n> of <m> units landed`, ` · <k> complete, not merged`, then what stands out of
the count (` · 2 dropped`), or `The chain · no units yet`; `wip/phase/units`, `chainSteps` with each unit's name
(`titleWords` of its Row's `name`, else its slug, else its id), ` · ☑ complete` after one that is complete and
` · UP NEXT` after the one up next; `wip/phase/facts`; the Tabs `wip/phase/steps`, or, on a board not started, the note
`wip/phase/not-started` of [The WIP Panel](#the-wip-panel).

The first Tab of the phase at the step `implementation` has no stage of its own to show. Its body is one Text, `/words`:
`<k> units at work: each has its own Card below.` (`1 unit at work: it has its own Card below.`), or
`No unit is at work.`

**A unit's Card**, text `In progress · unit <n>` (`In progress` with no number), its tone accent, or that of its run's
kind where it waits or was cancelled (`RUN_KINDS`), and neutral with no mirror; it carries the unit's key as its
`subject` and no action. In order:

| Key below `wip/unit/<Row id>` | What | When |
|---|---|---|
| `/name` | `unitLine` ([The Tab Design](#the-tab-design)) | always |
| `/unread` | Text: `Its run is not mirrored here: its board is not in this tree yet.` | no mirror: then nothing else |
| `/run` | the line `runState` (below), marked | with a mirror |
| `/wait` | the Text of the phase's Card on a halt; the line of [The WIP Panel](#the-wip-panel) on an escalation | it waits |
| `/strip` | the StepBar of its run | not cancelled |
| `/detail` | `proseGroup` of the mirror's `detail`, as [The WIP Panel](#the-wip-panel) draws the board's own | the run was cancelled, so that no Tab says it, and has one |
| `/facts` | `research` as in [The WIP Panel](#the-wip-panel); `updated`, the moment; `Quality Reviews` as in [The WIP Panel](#the-wip-panel); `branch`, CodeLabel the mirror's, while the unit has not landed | each where it has something |
| `/steps` | the Tabs of [The Tabs under the StepBar](#the-tabs-under-the-stepbar) | not cancelled |

A unit's `Scope`: `base` the Card's key, `run` its mirror, `standing` `runStandingOf(mirror, false)`, `refs`
`unitReferences(row, refs)`, `unit` the Row. What its Panel says otherwise than the board's own: a question's and a
stage's Rows are named from the mirror's `rowNames`, else by their ids; its parent is the tracking issue; its branch is
the mirror's; it names no plan document, no count of options and no Row still to write.

**The Card of the unit up next**, text `Up next · unit <n>`: `wip/next/name`, `unitLine`; `wip/next/line`, the shared
`nextLine` (the Tag `UP NEXT`, the blocked Pill and each blocker's name); `wip/next/words`, Text:
`Not started: it starts once its blockers have landed.`, or `Not started.` with none open. Its Card carries the Ring of
a unit up next (`marksOf("next")`) and the unit's key as its `subject`.

**The Card of what waits**, text `⏸ Waiting on you`, tone warning. Per run that is halted, the tracking issue's first
and then each unit's in the order of the Rows, a Group `wip/waiting/phase` or `wip/waiting/unit/<Row id>`: `…/name`, the
issue's Chip and the Text `the tracking issue`, or `unitLine`; `…/text`, `proseGroup` of `waitingOn`, else `detail`,
else `(not stated)`; per question it waits on (`waitingQuestions`) `…/question/<n>`, its text as prose; the caption
`…/options`, `the options: in its step Panel`, where a question has any; the caption `…/resumes`, `resumes at <step>`, a
unit's `its run resumes at <step>`, a fix step named bare, where the run says it. The questions with their options stand
in the first Tab of the run they are of, the tracking issue's in its phase's.

**The word of a unit's run**, `runState(key, scope, marked)` (`run-parts.js`) → a line, from the scope's run and where
it stands: the Pill `<key>/state` of the run's kind (`RUN_KINDS`), its text `run at <stepTitle>` for one that runs
(`run at ?` with no step), else the kind's word; and, where it waits, the Text `<key>/at`, `at <the step>`, a halt
naming a fix step bare. `marked`, the Pill carries the FullPulse, the Ring alone while that run or the board's own
waits, and nothing for a cancelled one. The Card's is marked; the As built Cell's is not, as the Cell carries the mark.

**A unit read from another repository** (`unit.reading`). `readingWords(reading)` → its status in words: `landed`
"landed"; `merged` "merged, awaiting close"; `complete` "complete, not merged"; `building`, `planning`, `in-progress`
"in progress"; `halted` "waiting on you"; `escalated` "escalated"; `abandoned` "cancelled"; `not-planned` "closed, not
planned"; `duplicate` "closed as a duplicate"; any other "not started"; and `planned, no unit of its own started` for
`building`, `planning` or `in-progress` while it is not going (`readingGoes`). `""` for one marked `unread`.

`runLine(key, row, board)` (`row-parts.js`) → what a unit's As built Cell says of its run, a list of lines, empty for a
Row with neither a mirror nor a reading nor a hold. The inspector's entry draws it too, for a unit with a mirror alone
([The inspector](#the-inspector)):

- **with a mirror** `<key>/run`, the line `runState`, not marked; `<key>/review`, the shared `reviewLine` of the last
  review it shows; `<key>/updated`, a line of the Text `updated` and the moment;
- **with none**, what holds it back, `<key>/held/…`, then what is read of it, `<key>/reading`: the Text
  `in <owner>/<name>: <word>`, ` (<the step's name>)` only while its reading is going and its step is neither `halted`
  nor `escalated`, ` · <n> of <m> units of its own landed` where its `chain` counts any (the line's Text `…/words`);
  and, with an `asOf`, the Text `…/as-of`, `as of`, and the moment `…/date`. One marked `unread`: Text
  `its progress is not read on this board: <owner>/<name>'s own work board has it`. The repository is that of the unit's
  issue.

`heldBy(row, board)` (`standing.js`) → what keeps a roadmap's unit from starting, `{ needs, after }`, or `undefined`
where nothing does: only on a roadmap, for a `pending` unit whose reading is not going and does not read `landed`;
`needs` those whose `out` is not true; `after` the units it comes after, each as `unitNamed` gives it, without itself
and without one that has landed, was dropped or reads `landed` (`:2206-2208`); each unit once. Drawn by `runLine`: per
need the line `<key>/held/need/<n>`: Text `held: waits for`, CodeLabel `<artifact>:<version>`, Text
`to be published, from` and the unit's name, `unit <n>` or its Chip; with no version
`held: waits for the next version of` and the artifact alone, followed by `, from`; with no artifact
`held: waits for a version to be published, from`. A need that names no unit (`from` left out) ends before `, from` or
`from`. The keys of its parts: `…/words` the first Text, `…/artifact` the CodeLabel, `…/from` the second Text, `…/unit`
the unit's name. Then the line `<key>/held/after`: Text `…/words`, `comes after`, and each unit's name at
`…/<identity>`.

### The Tab Design

`design.js`, `designTab(board)` → the Tab `tab/design`, text `Design`: the board's Rows, each in five Cells side by
side, the Row's name and the four columns that tell a change (`templates/work/dashboard.html:3401-3493`). Its children,
in this order:

| Key | What |
|---|---|
| `design/lede` | a caption. On a tracking board it begins `One Row per unit, in landing order; each unit is planned and built on its own board.` and goes on as every board's: `Choose a Row, an option or a statement's § reference for its detail and the section that holds the rest.` |
| `design/rows` | a Group: the head Row, then per group its head and its Rows, all side by side in it, so that the columns stand in line |
| `design/none` | only with no Row, prose. On a landed or stopped board `No Rows recorded.` (`No units recorded.` on a tracking board). Else on a tracking board `No units yet: they are written from the architecture at its sign-off.`; where a foundation has a column to fill ([Where the board stands](#where-the-board-stands)) `The Gap column is being written from the issue and its documents: the Rows appear here as soon as they are.`, or, where `considered` is one of them, `The Gap and Considered columns are being written from <the parent, as issueLabel writes it>'s documents: …`, `the issue and its documents` where there is no parent; else `No Rows yet: they are named from the gaps before the research starts.` |
| `design/legend/<name>` | its Legends, [The Legends and the footer](#the-legends-and-the-footer) |

**The head Row**, `design/head`, text `Columns`, no action. Five Cells `design/head/<column>`, always all five:

| Column | Text | Question |
|---|---|---|
| `name` | `Row`; `Unit` on a tracking board | none: the Cell holds nothing |
| `gap` | `Gap` | `What was missing or wrong at the baseline` |
| `considered` | `Considered` | `Every option weighed, each with its verdict` |
| `verdict` | `Verdict` | `The decision and its defence, or why the gap stays` |
| `built` | `As built` | `What exists now, and every change from the verdict` |

Each of the four holds `…/question`, a caption, and one line of what has come of the column: `…/milestone`, a line of
the first of the board's `milestones` with that `column`: its label as prose (`…/label`), its moment (`…/date`), its
reference (`…/ref`); with no milestone the Text `…/state`, `being written` where a foundation has the column to fill,
else, at `built` on a board that has not landed, `not landed`; else nothing. A column at work (an address of
`standing.atWork` that is a column alone) is marked here and nowhere else: its head Cell carries the FullPulse, the Ring
alone while the run waits.

**A count of a Cell is said at 0 too**, as the template says it: `0 evidence`, `0 options`,
`0 steps · 0 tests · 0 risks`, `0 changes · 0 commits`.

**Groups.** The Rows stand by their `group`, the groups in the order of their first Row. An issue board then orders the
groups `Code`, `Tests`, `Documents`, `Release`, `Left for later`, any other and the Rows of none after them in their
order; a tracking board keeps the order of the data, its landing order. A group with a name has a head
`design/group/<keyPart(name)>`, a Text of the role `heading`: `<name> · <n> Rows` (`1 Row`; `units`, `unit` on a
tracking board).

**A Row**, `design/row/<Row id>`: `tone` `systemTone` of its system; `text` `titleWords` of its `name`, else its id;
`action` `select` of `rowKey(row, place)`, and `subject` the same key. It carries no `state`: the As built Cell says
what is built. Its five Cells, `design/row/<Row id>/<column>`, are always all drawn, each with the column's text, made
by one function of `design.js` (the shared `cellOf` takes no tone, state or mark, and leaves an empty Cell out):

| Column | Children, below `design/row/<Row id>/<column>` |
|---|---|
| `name` | `…/line`, a line: on a tracking board the Text `…/number`, `<n>.`, and a filed unit's Chip `…/issue`, lone, so it opens the unit's board where there is one, else GitHub; then `…/system`, `systemLabel`, and the Tag `…/archived`, `⊟ archived`, where the system is archived. Then `…/where`, prose: `where` |
| `gap` | `…/line`, a line: the Tag `…/kind`, the gap's `kind`; the caption `…/evidence`, `<n> evidence`. Then `…/text`, prose of `summary`, else the Text `Not yet written.`. Then `…/link`, a fact `research` with the reference `gap.link` |
| `considered` | `…/line`, a line: the caption `…/count`, `<n> options` (`1 option`); while a question of the research bears on the Row the Pill `…/research` of `researchOf` (`RESEARCH_STATES`). Then per option the Group `…/option/<option id>` (below), or, with none, the Text `…/text`, `Not yet written.`. Then `…/link`, a fact `alternatives` with the `link` of the option taken: the first `accepted`, or `partial` with `chosen`, else the first option |
| `verdict` | `…/line`, a line: once it is written the Tag `…/kind`, `build` or `leave as is`; the caption `…/counts`, `<n> steps · <n> tests · <n> risks` (`1 step`, `1 test`, `1 risk`). Then `…/statements`, `statementList`, `numbered` where the verdict's list is; with no statement `…/text`, prose of `summary`, else the Text `Not yet written.`. Then `…/link`, a fact `plan` with `verdict.link` |
| `built` | below |

- **An option** is `optionLine` (below), key `design/row/<Row id>/considered/option/<option id>`.
- **The As built Cell**: `tone` the state's, `state` `planned` for a `pending` and a `deferred` Row. In this order:
  `…/state`, `stateElement`; `…/next`, the shared `nextLine`, for the unit up next; `…/landing`, `landingChips`;
  `…/lead`, prose of the as-built `summary` while the Row is `in-progress` or `partially-built` and has statements too;
  `…/statements`, `statementList`, `marked`, `numbered` where the verdict's list is; with no statement `…/text`, prose
  of `summary`, else, while `pending`, the Text `Not built yet.`; `runLine` with the key `…/unit`; on a tracking board
  `…/dump`, a caption: `ABI dump · <dumpWords(dump, false)>`, or `ABI dump · not recorded` for a unit that has landed
  with none; the caption `…/counts`, `<n> changes · <n> commits` (`1 change`, `1 commit`); `…/link`, a fact: `record`
  with `asBuilt.link`, else, for a unit with no board, `folder` with the CodeLabel of `unit.folder`. A unit with a board
  is opened by the Chip of its first Cell.

**What a Cell carries as marks**, in this order, each only where it holds:

| Cell | Mark | When |
|---|---|---|
| `considered` | `Ring` in the research state's tone | the Row has one (`researchOf`) |
| any | `marksOf("active")`, or `marksOf("held")` where that run or the board's own waits | `<Row id>.<column>` is at work; the `name` Cell at `<Row id>.units`, a unit being filed |
| `considered` | `Arrow`, `to` the Row's `verdict` Cell, tone `accent` | `standing.charging` and the Row's verdict is not written |
| `built` | `marksOf("next")` | the unit up next, whose Cell carries no other mark |

"That run" is a unit's mirror (`mirrorOf`). The contract's Arrow has no still form: while the run waits its entry of the
Legend says so ([The Legends and the footer](#the-legends-and-the-footer)).

**What a Row's displays share**, `row-parts.js`; the Cards, the Cells and the inspector use them:

- `systemLabel(key, row, board)` → Label in the system's tone: the system's name, else its slug; `no system recorded`
  for a Row that names none.
- `stateElement(key, row, board)` → a line: the Pill `<key>/pill` of `AS_BUILT[rowState(row, standing)]`; for a
  `deferred` Row whose `asBuilt.issue` is given the Text `<key>/to`, `→`, and its Chip `<key>/issue`, lone.
- `optionPill(key, row, option)` → `pillOf` of `optionLook(option, settlementOf(row, option))`.
- `optionLine(key, row, option)` → an option as one line: a wrap Group with `action` `select` and `subject`, both
  `optionKey(row, option)`; `state` `planned` where its look is dashed (a `deferred` one not settled). Its children:
  `optionPill` `<key>/verdict`; the Text `<key>/name`, `titleWords` of its name, else its id; the CodeLabel
  `<key>/signature`. The Considered Cell, the Row's entry of the inspector and an option's list `Weighed against` all
  draw it.
- `unitLine(key, row, board)` → a unit by its issue: a filed one's `titleLine`, its title the unit's slug, else its
  Row's id; one not filed that word alone, a Text. The Cards, the Card up next, the Card of what waits and the inspector
  draw it.
- `stateMeaning(state, rows, standing)` → the `meaning` of `AS_BUILT[state]`; of `landed`, where one of `rows` that has
  landed names the branch it landed into (`asBuilt.into`, else `unit.landing.into`, trimmed):
  `merged into the branch <name>` (`branches <name>, <name>` for several, each once in the order of the Rows), and
  `; a unit with no branch named, into the default branch` where another that has landed names none (`:1947-1950`). The
  Legend gives it the Rows it drew, the inspector its one Row.
- `statementList(key, statements, refs, { numbered, marked })` → `undefined` with none; else a Group of a line
  `<key>/<n>` per statement, numbered from 1: `marked`, the Pill `…/state` where `AS_BUILT` knows its `state`;
  `numbered`, the Text `…/number`, `<n>.`; `…/text`, its text as prose; and, where its `ref` is a relative path to a
  file, the § Chip `…/section`: text `sectionLabel(statement).text`, `action` `select` and `subject` its `sectionKey`.
- `sectionLabel(statement)` → `{ text, guessed }`, the first that holds (`:2096-2105`):
  1. its own `label`, trimmed;
  2. from the heading of its `excerpt`: `§<number>` where it begins with a number, by
     `/^((?:\d+\.)*\d+|[A-Z]\d+(?:\.\d+)*|[A-Z][A-Za-z0-9]?-[A-Za-z0-9]+)\.?(?=\s|$)/`; else `§ <heading>`, one over 32
     characters cut to its first 31 (by code point), what stands from the last white space on dropped (`/\s+\S*$/`), a
     whole word too, with `…`; then its backticks taken out;
  3. its `refNumber.label`, where `refNumber.ref` is its own `ref`, trimmed, and the label begins `§`: as it is where
     `refNumber.from` is `headings`, else with `?` after it;
  4. the digits its anchor begins with, `/^(\d+)(?=-|$)/`: `§<n>?`;
  5. `§ <anchor>`; with no anchor `§`.

  `guessed` is true where the text ends with the `?` of 3 or 4: the Legend explains it.
- `landingChips(key, row, board)` → for a unit alone, a line: the Chip `<key>/pull-request`, `PR #<n>`, of
  `unit.landing.pr`, else `asBuilt.pr`, opening the pull request; the Chip `<key>/merge`,
  `merge <the first 7 characters>`, of `unit.landing.merge`, else `asBuilt.merge`, where it has the form of a sha,
  opening the commit; then `<key>/with`, `landedTogether` of `unit.landing.landedWith`. All in the repository of the
  unit's issue. `undefined` where neither of the two Chips stands.
- `runLine(key, row, board)` → [A tracking board: its chain and its Cards](#a-tracking-board-its-chain-and-its-cards).
- `dumpWords(dump, whole)` → what the merge of a unit did to its repository's ABI dumps (`:4293-4298`): with `dumps` 0
  `no ABI dump in this repository at its merge`; not `changed` `the ABI dump did not change: <n> classes, <n> members`
  (`the <n> ABI dumps did not change: …` for more than one), the figures after the merge; else
  `<a> → <b> classes (+<n> −<n>) · <a> → <b> members (+<n> −<n>)`, and, `whole`, `<a> → <b> lines · ` before it. `−0`
  where none was removed.

### The Tab Timeline

`timeline-tab.js`, `timelineTab(board, timed)` → the Tab `tab/timeline`, text `Timeline`: the run's time by its steps,
and under it what those steps made (`templates/work/dashboard.html:3168-3397`; its rules `plan/RULES.md:428-560`). Its
children, in this order:

| Key | What | When |
|---|---|---|
| `timeline/lede` | a caption: `The running step is open-ended: its time runs to the board's last update.` | a visit runs |
| `tile/timeline` | the Timeline Tile | always |
| `timeline/tiles` | a `lineOf` of the five KPI Tiles, `kpiTiles(board, tracings)` | always |
| `timeline/legend` | the Tracers' Legend, [The Legends and the footer](#the-legends-and-the-footer) | it has an entry: a board whose steps have made nothing yet draws captions `… · not yet` alone, and none of its entries |

Nothing in this Tab chooses an entry of the inspector.

**The types** (`types.js`); every number is a whole second from 1970 or a whole number of seconds:

```js
Bound       { at: number, how: "exact" | "approx" | "by" | "now", clamped: boolean, merge: boolean }
TimedVisit  { step: string, pass?: number, route?: string, label: string, identity: string, family: WorkKind, shade: number,
              start?: Bound, end?: Bound, seconds?: number, disordered: boolean, approx: boolean, running: boolean, day?: number }
Timed       { visits: TimedVisit[], left: string[] }        // left: the steps the board holds nothing of
Tracing     { tile: string, steps: string[], words: string, tone: Tone, to?: string, seconds?: number, approx: boolean,
              running: boolean, visits: number }
```

#### The rule of times

`timeline.js`, `timelineOf(model, standing)` → `Timed`: every visit of the board's own run with its two bounds, from the
record alone. A bound the record does not give stays unknown; nothing is guessed. These steps, in this order, each a
function of its own (`templates/work/dashboard.html`: `timelineSteps`, `:3211-3253`; `approxBounds`, `:3197-3204`):

1. **The run's line.** The steps are `stepsOf(run)` without `landed`. The run is in flight unless the board landed or
   was stopped; then the step it is at is `standing.step`, and its last moment is `run.updated`, where that is a time
   (the kind reads no clock). Only a moment with a time (`seconds`) is a bound; a day alone is none.
2. **The recorded visits**: each visit of `history.<step>`, of the steps of the line alone: its number, at `qa` that of
   its first review, at `remediation` its own `remediation.pass`, else that of its first review; its route, at
   `remediation` alone, its own `remediation.route`, else its first review's; its start `since` and its end `ended`,
   both exact. They are sorted by their end, else their start, else 0, then by the place of their step in the line.
3. **The steps with no recorded visit**, in flight those before the step the run is at alone (none where that is not
   known or not in the line), are read back with `recordedOf(model, step)` ([Finished steps, and a step read back from
   the history](#finished-steps-and-a-step-read-back-from-the-history)). `qa` and `remediation` with reviews give one
   visit per review: its number; at `qa` its end the review's `at`; at `remediation` the review's `route`; its day that
   of the review's `at`, else its `date`, else the record's end. Any other gives one visit where the record holds a line
   of the trail, a milestone, the moment `sized`, an interview question, a research question, a stage or a count of
   units; at `sizing` its end is the moment `sized`; its day that of the record's end. A step whose record holds none of
   these is one of `left`. They are sorted, two of `qa` and `remediation` by their review's number, then their step's
   place; any others by their step's place; and each is put before the first recorded visit of a later step, else at the
   end.
4. **The visit under way**, of a run in flight whose step is in the line. The run waits, for this rule, where it has an
   open wait, the one made up below included. While the run waits it is the visit the question cut short: its end is the
   open wait's `since`, it has no start of its own, and it is left out where a recorded visit of the step ended at that
   moment, or an outage did. The open wait is the first of `run.waits` with a time and no `ended`; a run at `halted` or
   `escalated` with none has one from `run.since`. A run that does not wait, a halted one with neither among them, has a
   visit of its step to its last moment (`how` `now`), `running`: it starts at `run.since` where the run's own `step` is
   that step, else it has no start of its own. Its number, at `qa`: the highest number of a review recorded with a
   verdict that is not `running`, plus 1, or 1; at `remediation`: `remediation.pass`.
5. **The merge.** On a board that landed or was stopped, the last visit ends at `asBuilt.at`, exact and `merge`, where
   that is a time not before the visit's start.
6. **A neighbour's bound.** Two visits next to each other whose steps are the same, or in the line one after the other
   or going back, are neighbours (the later one's place less the earlier one's is at most 1). Up to four rounds over the
   list, until one changes nothing: a missing end takes the next visit's exact start; a missing start the exact end of
   the one before. Across a wait that has ended, or an outage, a bound passes as its other end: a start at the moment
   one ended gives the `since` of it, an end at the moment one began its `ended`.
7. **Approximate bounds**, `asBuilt.approx`, those alone whose `source` is `arrival`: each fills a bound still missing
   of the visit it names, the `visit`-th of its `step` (the first where none is given). One pass over the neighbours
   then hands them on as in 6. In each stretch of neighbours an approximate bound later than the next exact one is set
   to that one, else one earlier than the exact one before to that one: exact, and `clamped`.
8. **A first commit.** A step with one visit, whose start is missing or is an approximate one later than it, takes the
   first of `asBuilt.commits` of that step with a time, by time, where it is not after the visit's end: a start of `how`
   `by`. It says the step was under way by then, so it gives no duration.
9. **The names** (`label`), over the final list: at `qa` `passName(pass)`, without a number `Quality Review`,
   ` · visit <n>` after it where the step has several; at `remediation` `fixName(route, pass)`, without a number
   `stepName("remediation", route)` with ` · visit <n>` where there are several; the route is the visit's own, else
   `routeOf(run, pass)`, else that of the run's `RunStanding`; any other step its name, ` · visit <n>` where it has
   several, `n` the visit's place among those of its step. The parts of one review, or of one fix, that a wait or an
   outage cut keep the name and add ` · visit <k>`.
10. **The time**: `seconds` is the end less the start, where the start is exact or approximate and there is an end; a
    difference below 0 gives none and `disordered`. `approx` is true with one approximate bound. `family` is
    `familyOf(step)`; `shade` 50 for the one step of its family that has a visit, else `round(100 · k / (n − 1))`, half
    up in whole numbers, for the `k`-th of `n`, counted from 0 in the order of the line: so a family of two or more
    steps has its first in the first shade of its kind of work and its last in the second.

A wait and an outage are never named, drawn or counted: they only bound the visits around them.

**A visit's identity** is the one of [Keys and selection](#keys-and-selection), so that a visit is one thing under the
StepBar and here: `identitiesOf` over the visits of its step, a visit under way last among them, by the stamp it
**recorded** as its start, never one a neighbour gave: `<since>`, else `to-<ended>`. The running visit with no `since`
is `running`. One read back is `recorded`, one of a review `pass-<n>`. Keys: its line
`tile/timeline/visit/<step>/<identity>`, its part of the bar `tile/timeline/bar/<step>/<identity>`; `timeline.js` makes
both, and `tracingsOf` names them.

`timedWords({ seconds, approx, running })` → `≈ ` before an approximate time, the shared `spanWords(seconds)`, ` so far`
after a running one; `—` with no `seconds`.

#### The Timeline Tile

`tile/timeline`, text `Timeline`; `figure` the sum of the visits' `seconds`, as `timedWords` without `so far`, `≈` where
a visit summed is approximate; `—` where none is timed. Its children, in this order:

| Key | What | When |
|---|---|---|
| `…/note` | a caption, joined by ` · `: `so far` while a visit runs; the run's days; what is not summed; what is approximate. `no step recorded` where all are empty | always |
| `…/legend` | the Legend, with no heading, of the kinds of work the bar draws: the shared `kindEntries` over the timed visits, each named `<kind>: <the names of its steps, joined by " · ">`, each step once, in the order of its first visit; a fix step by the route of the first of its visits that has one | a visit is timed |
| `…/visits` | a Group of a line per visit, in the order of `visits` | there is one |
| `…/words` | a caption: what the words of the lines mean, joined by ` · ` | a line uses one |
| `…/bar` | a `Timeline`, a part per timed visit: the shared `visitParts` with the visit's `identity` as above and `timedWords` as its `length` | a visit is timed |

- **The run's days**: the UTC days of the first and the last of all bounds, a running end apart; with no bound, of the
  visits' own `day`s; `dayWords` of the one, or `<a> – <b>`.
- **What is not summed**: `not summed: <labels> (a bound not recorded)`; `not summed: <labels> (bounds out of order)`;
  `no record of: <the names of the steps left>`; labels joined by `, `.
- **What is approximate**: `≈ approximate bounds: <labels>`;
  `a recorded time kept over the update's arrival: <label>'s start` (`<label>'s end`), for each clamped bound.
- **A visit's line**: `/sample`, the Box of its `workTone`, only where the bar draws the visit; `/label`, its label,
  role `label`; `/start` and `/end`, a bound each, with the Text `/to`, `→`, between them; `/span`, `timedWords`. A
  bound is a Group of its moment, `…/at` (`time`, by `formatStamp`), with a Text `…/how` before it: `by`, `≈`, or
  `as of` for the running end; and `…/merged`, `merged`, after the merge. A bound not known is the Text `—`.
- **The words explained**, each where a line uses it: `as of: the step running, to the board's last update` ·
  `— not recorded` · `≈ the time the update arrived` · `by: the step under way at its first commit` ·
  `merged: the run's end, the merge`.

#### The Tracers

`tracingsOf(timed, tracking)` → one `Tracing` per KPI Tile, in the Tiles' order, from the steps that made what the Tile
counts (`:3187`):

| Tile | On an issue board | On a tracking board |
|---|---|---|
| `rows` | `sizing`, `research` | `sizing`, `research` |
| `options` | `research` | `research`, `architecture` |
| `verdicts` | `plan` | `architecture` |
| `built` | `branch`, `implementation` | `implementation` |
| `reviews` | `qa`, `remediation` | none |

`words` are the names of those of the steps that have a visit, or of all where none has, joined by ` + `, a fix step by
its visits' route; `tone` is `workTone` of the first step's family at 50; `seconds` their timed visits' sum, `approx`
and `running` as of any of them, `visits` how many there are; `to` the key of the first timed visit's part of the bar,
else of their first visit's line, else nothing.

A Tile whose steps have a visit carries the mark `Tracer`, `to` that key, `tone`, and `text` `<words> · <timedWords>`.
One whose steps have not run carries none, and its last child is the caption `tile/<name>/tracer`: `<words> · not yet`.
A tracking board's Quality Reviews carry none, and the caption `no step of its own: no tracer`.

#### The KPI Tiles

`tiles.js`, `kpiTiles(board, tracings)` → five Tiles by the shared `tileOf`: a short figure, a caption that begins with
what it counts, its bar with the bar's own Legend in it by the shared `sharesOf`, and its Tracer. A Tile with nothing to
draw has no bar and no Legend.

| Tile | Text | Figure | Caption | Bar |
|---|---|---|---|---|
| `rows` | `Rows`; `Units` on a tracking board | the count | `<n> groups: <names>` (`1 group: …`), the names in the order the Tab Design draws the groups, as its bar has them; with no Row `no Rows yet`, on a tracking board `no units yet`; none where no Row names a group | its own, below |
| `options` | `Options weighed` | the count | `<n> accepted · <n> partial · <n> deferred · <n> declined`, by the options' own verdicts, none of 0; `none yet` | `accepted`, `partial`, `deferred`, `declined`, `settled-accepted`, `settled-partial`, `settled-declined`: the look of `optionLook`, words `<glyph> <word>`, one still open `◌ deferred, open` and `planned` |
| `verdicts` | `Verdicts` | how many are `build` | `build · <n> left for later`, said for 0 too, then ` · <n> not yet written` where some are; while none is written `of <n> · none written yet`, with no Row `none written yet` | `build`, strong-neutral, `build`; `leave`, neutral, `left for later`; `open`, neutral and `planned`, `not yet written` |
| `built` | `As built` | `<built> / <counted>` | `Rows built` or `units landed`; then every state with its count, `<n> left for later`, `<n> changes` (`1 change`), none of them for 0 | every state of `AS_BUILT` in its order, `<glyph> <word>`; `left`, neutral, `left for later` |
| `reviews` | `Quality Reviews` | the count | `of at most <qaMax>`, where the run gives one, and `no Quality Review yet` where none is shown, joined by ` · `; none where neither holds | its own, below |

- **`built`**: counted are the Rows neither `dropped` nor `deferred` nor left for later; built, of them, those
  `as-planned`, `amended` or `deviated`, on a tracking board those that have landed. A Row left for later counts in no
  state ([Where the board stands](#where-the-board-stands)).
- **The bar of `rows`** (`:3298`): a ShareBar `tile/rows/bar`; the groups in the order the Tab Design draws them, a part
  per system tone in each, in the order of the shared `TONES`, `tile/rows/bar/group/<keyPart(group)>/<tone>`, the Rows
  of no group `tile/rows/bar/none/<tone>`; its value the count, its tone that one, its text
  `<group, else Rows>: <n> · <names>`, the names of the systems of that tone as the shared `systemEntries` writes them,
  joined by `, ` (`no system colour` for a tone of none); its Legend `tile/rows/legend`, `systemEntries` over the
  systems of the Rows with `no system colour`.
- **The bar of `reviews`**: a `SlotBar` `tile/reviews/bar`, `max` the greater of the reviews shown and `qaMax`, 3 where
  the run gives none; a slot per review shown (`reviewsShown(run, over)`), `tile/reviews/bar/<pass>`, text
  `<passName>: <the result's word>`, tone the result's (`REVIEW_RESULTS`). A review's result is read from
  `verdictIn(review, over)`: `approved` → `pass`; `running`, `none` → themselves; `changes-requested` → `minor` where
  its findings are counted by severity and every one is minor, or its route is `on-the-spot`, else `other`. Its Legend
  holds each result drawn, `<glyph> <word>`, and `a review not used` where slots are left.
- **Under it**, per review the caption `tile/reviews/review/<pass>`: `<passName>: <the verdict's word>`,
  `, <the words of IN_PLACE>` for one fixed in place, ` · <reviewWords>`; and with two or more counted the caption
  `tile/reviews/by-pass`: `findings, pass by pass: 3 → 5`, `?` for one not counted.
- A figure and its caption never repeat a word: the caption says what the figure counts.

### The inspector

`inspector.js`, `inspectorOf(board)` → the document's `inspector`: one entry `{ subject, text, children }` for each
selection key the board chooses ([Keys and selection](#keys-and-selection)), so that every element that chooses
something has what it chooses. Their order is made from the data: the Rows in their order; then the options, in that of
their Rows; then the sections, each once, in the order in which the Rows' statements first name them, a Row's verdict
before its as-built record. The words are those of the template's inspector (`templates/work/dashboard.html:3520-3539`).

A press on the HTML board chooses one column of a Row; here a press chooses the Row ([Keys and
selection](#keys-and-selection)), so its entry holds the four columns, each in a Disclosure that stands open and can be
shut.

Two forms stand below. **headed** is the shared `headed` ([What moves up from the boards of
runs](#what-moves-up-from-the-boards-of-runs)), the words given its Label. **fact** is the shared `factGroup`: a
lower-case Label beside one short thing, an address by `referenceOf`. Whatever has nothing to say is left out.

**A Row**, below `about/row/<Row id>`: `subject` `rowKey(row, place)`, `text` `titleWords` of its name, else its id. Its
children:

| Key | What |
|---|---|
| `/where` | a line: `systemLabel` (`…/system`) and `where` as prose (`…/text`) |
| `/gap` | a Disclosure, open, `1 · Gap`, or `1 · Gap · <kind>` |
| `/considered` | a Disclosure, open, `2 · Considered`, or `2 · Considered · <n> options` (`1 option`) |
| `/verdict` | a Disclosure, open, `3 · Verdict`, or `3 · Verdict · build`, `3 · Verdict · leave as is` once it is written |
| `/built` | a Disclosure, open, `4 · As built`, or `4 · As built · at <asBuilt.sha of the board>` |

| Below | Key | What |
|---|---|---|
| `/gap` | `/text` | prose of `summary`, else the Text `Not yet written.` |
| | `/detail` | prose |
| | `/evidence` | headed `Evidence at <baseline sha>`, or `Evidence at the baseline`: each as prose |
| | `/source`, `/link` | facts `source`, `detail` |
| `/considered` | `/option/<option id>` | `optionLine`, one per option |
| | `/none` | with none, the Text `No options recorded yet.` |
| `/verdict` | `/statements` | `statementList`, `numbered` where the verdict's list is |
| | `/text` | with no statement, prose of `summary`, else the Text `Not yet written.` |
| | `/defense` | prose |
| | `/steps` | headed `Steps`: per step a Group `/steps/<n>` of the line `…/line` (the Label `…/line/id`, the step's id, else `·`, and `what` as prose `…/line/what`), its file tree `…/files`, the fact `check` (`…/check`, prose) and the fact `in the plan` (`…/link`) |
| | `/tests`, `/leaves`, `/risks` | headed `Tests`, `Leaves to other units`, `Risks and what bounds them`: each entry as prose |
| | `/source`, `/link` | facts `source`, `detail` |
| `/built` | `/state` | `stateElement` |
| | `/meaning` | a caption: `stateMeaning(state, [row], standing)` |
| | `/landing` | `landingChips` |
| | `/lead`, `/statements`, `/text` | as in the As built Cell ([The Tab Design](#the-tab-design)), `Not built yet.` while `pending` with neither |
| | `/changes` | headed `Changes from the verdict`: per change a Group `/changes/<n>` of `what` (`…/what`) and `why` (`…/why`), each as prose, and the line `…/facts` of the Text `when`, the reference `ref` and the fact `the reason` with `link` |
| | `/files` | headed `Files`: the file tree, below `…/files/tree` |
| | `/tests`, `/verified` | headed `Tests`, `Verified`, each prose |
| | `/commits` | headed `Commits`: a line of references |
| | `/moved` | a fact `moved to`: the issue's Chip, lone; only where the state's line does not say it, that is, on a Row that is not `deferred` |
| | `/unit`, `/run`, `/dump` | a unit's alone, below |
| | `/link` | a fact `detail` |

**The file tree** (`fileTree`, [References and addresses](#references-and-addresses)) is a Group of its own, left out
with no file, whose key is `<files>`: `…/steps/<n>/files`, or the `/files/tree` of `/built`. In it a folder is a
Disclosure, open, `<name> · <n> files` (`1 file`), keyed `<parent>/<level>/<keyPart of its name>` below the folder that
holds it, or below `<files>`; a file a CodeLabel of its name, keyed `<parent>/file/<keyPart of its path>`. A folder's
path alone would not do for a key: `a/b/src/main/X.kt` and `a/b/README.md` give two folders whose path is `a/b/`. A
file's name opens nothing: a file a plan names may not stand yet, or no more.

**A unit**, below `about/row/<Row id>/built`:

| Key | What |
|---|---|
| `/unit` | headed `Unit`: |
| `/unit/name` | a line: the Text `<n>.`, left out with no number, and `unitLine` |
| `/unit/depends` | headed `depends on`: `waitsOnLines` over what its unit's `blockedBy` names, each made a `Dependency` from `unitNamed`: build `clear` where the unit it names has landed, `dropped` where its state is `dropped`, else `blocking`, and none for an issue that is no unit of the board; its locality the shared `localityOf`'s, and `local-repository` for a unit with no issue |
| `/unit/holds` | headed `blocks · enables`: `blocksLines` over the units whose `blockedBy` names it, in the order of the Rows, `enables` where it has landed, else `blocks` |
| `/unit/legend` | the Legend `Dependencies` of what the two drew, by `dependencyEntries` |
| `/unit/versions`, `/unit/branch` | facts `versions` (prose) and `branch` (CodeLabel): the unit's own branch, else its mirror's, while it has not landed |
| `/unit/folder` | only for a unit with no board: a fact `folder` with its reference, else the Text `no plan folder yet` |
| `/run` | only with a mirror (`mirrorOf`), headed `Its run now, from its board`: `runLine`; a fact `since`, the moment; `waitLine`; and, where the wait does not say it, prose of the mirror's `detail` |
| `/dump` | headed `ABI dump at its merge`: the Text `…/words`, `dumpWords(dump, true)`, and the line `…/read` of the Text `read at its merge`, a CodeLabel of the merge's sha that opens the commit in the unit's repository, and, for more than one dump, the Text `summed over its <n> dumps`. With no figures the Text `…/words`: `Not recorded for this unit.` once it has landed, else `Not recorded yet: it is recorded when the unit lands.` |

The two functions that make the lists of dependencies and of holds are internal to `inspector.js`.

**An option**, below `about/option/<Row id>/<option id>`: `subject` `optionKey(row, option)`, `text` `titleWords` of its
name, else its id:

| Key | What |
|---|---|
| `/signature` | a CodeBlock |
| `/line` | a line: `optionPill` (`…/verdict`) and the Row's name (`…/row`), a Text with `select` and `subject` of the Row's key |
| `/summary` | prose |
| `/why` | prose, headed by its verdict: `Why it was taken` (accepted), `What was taken, and what wasn't` (partial), `Why it was left open` (deferred), `Why it was declined` (declined), any other `Why` |
| `/settled` | only where an as-built change settles it (`settlementOf`), headed `Settled in column 4`: the change's `what` (`…/what`) and `why` (`…/why`), each prose, and its reference (`…/ref`) |
| `/wins` | headed `Would have won if`, prose |
| `/source`, `/link` | facts `source`, `detail` |
| `/others` | headed `Weighed against`: the Row's other options, each an `optionLine` at `…/option/<option id>` |

**A section** that statements rest on, below `about/section/<keyPart of "<path>#<anchor>">`: `subject` its `sectionKey`,
`text` the heading of the first excerpt the statements carry, without its backticks; else `<file> › <anchor>`, `<file>`
the path as the first statement writes it; else the file:

| Key | What |
|---|---|
| `/kind` | a caption, by the path: `A section of the plan` (`/(^|\/)plan(-[\w-]+)?\.md$/`), `A section of the architecture` (`/(^|\/)architecture\.md$/`), `A section of the as-built record` (`/(^|\/)final-implementation\.md$/`), else `A section of a document` |
| `/paragraph` | prose of that excerpt's `paragraph`, else the Text `No paragraph under the heading.` |
| `/none` | in its place where no statement carries an excerpt, the Text `The section's heading and first paragraph are not copied to this board yet.`; and where the number a § Chip shows is `guessed`, ` The number is read from the link's anchor alone, which drops a heading's dots.`, and, for a number of two digits or more, ` 42 may be 4.2.` with the anchor's own digits, the dot before the last |
| `/open` | a fact `open the section`: `referenceOf` with the label `<file> › <the excerpt's heading without backticks, else the anchor>` |
| `/statements` | headed `Statements that rest on it`: per statement, in the order of the Rows, a Group `/statements/<n>` of the line `…/line` (the Row's name, a Text with `select` and `subject` of the Row's key; the caption `Verdict · statement <i>` or `As built · statement <i>`; for an as-built one the Pill of its state) and its text as prose |

The HTML board's inspector shows one statement for one § reference; two statements that rest on one section have one key
here, so the entry is the section's and lists both. The contract holds an entry once per key (`subject-once`).

### The Legends and the footer

**The rule**: a Legend stands in the display it explains, explains every look the display drew that does not say itself,
and nothing else. It is made from what the display drew and never from a second reading of the data, so the two cannot
part: `legends.js` walks the elements a display returned, each before what it holds, depth first through `children` (the
kind draws no Switch), and asks which looks are among them.

- `isDrawn(elements, look)`: some Pill has the look's glyph and tone and says its word. A Pill says a word where its
  text is the word; where the text begins with it and goes on with ` · `, ` at ` or ` into `
  (`done · time not recorded`, `run at Plan`, `Landed into <branch>`); or where it ends with ` · <word>`
  (`Quality Review 1 · approved`). So `in progress when the step ended` is not `in progress`, and `deferred → accepted`
  is not `accepted`.
- The contract's constructors leave out what is a default, so an element with no `tone` reads as `neutral`, and a mark
  with none has its element's: the Ring of an accent Card holds no tone of its own. The two readings are one small
  function each, internal to `legends.js`.
- The walk does not go below an element whose key ends `/facts/depends` or `/facts/holds`: what the shared
  `waitsOnLines` and `blocksLines` draw has its Legend from the data, by the shared `dependencyEntries`, and one of its
  looks, `✕ dropped`, is a Row's look too.
- `legendsOf(key, elements, names, { board, waitsOn, holds })` → a list: per name of `names`, in that order, the Legend
  `<key>/<name>` where it has an entry. `waitsOn` are the dependencies of the board's own run and `holds` the names of
  `HOLDS` its facts drew, each `[]` where the display draws none. The names are the display's to give, because
  `✓ accepted` is a check that accepted a plan in one display and an option taken in the other.
- An entry of a look is the shared `stateEntry`, `<glyph> <word>, <meaning>` beside its Box; another with a sample is
  `boxEntry`; one of words alone is `legendEntry` with no sample, which the contract allows where words explain
  themselves.

| Name | Head | Entries |
|---|---|---|
| `run` | `The run` | `HEAD_STATES` drawn. `now`, a Box in the tone accent, where a Chip `Now` stands: `Now, the run's latest report`. `card-<tone>` per tone a Card has, neutral apart: accent `a unit at work, its run read from its own board`; warning `a run that waits on you`; serious `a run that waits while its issue's scope is re-decided`; critical `a run that was cancelled` |
| `points` | `Questions and open points` | `POINT_STATES` drawn |
| `research` | `Research` | `RESEARCH_STATES` drawn; where a Considered Cell carries the state's Ring, the sample carries it too |
| `stages` | `Stages` | `STAGE_STATES` drawn, `current` apart (its look is a Row's in progress, and stands with the states), then `PLAN_STAGE_STATES` drawn, then `late`, words alone where a Pill ends `time not recorded`: `time not recorded: recorded late, with no time` |
| `options` | `Options` | `OPTION_STATES` drawn; per settling verdict drawn (a Pill whose text begins `deferred → `), `settled-<verdict>`, its look with the meaning `left open at plan time, settled in column 4` |
| `states` | `States` | `AS_BUILT` drawn, in its order; `landed` with `stateMeaning` over the board's Rows |
| `kinds` | `Kinds` | words alone, each where a Tag of it stands in a Cell: `gap`: `<the kinds drawn, joined by ", ">: the gap's kind`; `verdict`: `<build, leave as is: those drawn>: the verdict's kind` |
| `runs` | `Units' runs` | `RUN_KINDS` drawn, `run` with the word `run at <step>` |
| `reviews` | `Quality Reviews` | the shared `reviewEntries`: a verdict by `isDrawn`, an in-place word by its Tag; then the caption `FINDINGS_WORDS` where a caption whose key ends `/findings` begins with a digit |
| `dependencies` | `Dependencies` | the shared `dependencyEntries` from `waitsOn`, from what `holds` drew, and `blocked` where the blocked Pill stands |
| `marks` | `Marks` | the shared `markEntries`: `active` for a FullPulse on anything but a head Cell of the Tab Design; `next` where the Tag `UP NEXT` stands; `held` for a Ring in the tone accent on an element that is no head Cell and holds no such Tag. Then `column`, a FullPulse on a head Cell: `FullPulse on a column's head: that column at work, no single Row named`; `column-held`, a Ring there: `Ring alone on a column's head: that column at work, paused while the run waits on you`; `charging`, its sample a short Line in the tone accent with its head at the end: `an Arrow to a Verdict: that verdict being written`, and `, held still while the run waits on you` while it waits |
| `references` | `References` | words alone where a § Chip ends with `?`: `§n?, a section number read from its link alone: the plan file was not there to tell §4.2 from §42` |

The WIP Panel asks for `run`, `points`, `research`, `stages`, `states`, `runs`, `reviews`, `dependencies`, `marks`; the
Tab Design for `options`, `states`, `kinds`, `research`, `runs`, `reviews`, `dependencies`, `marks`, `references`, with
no `waitsOn` and no `holds`, as its Cells draw only the blocked Pill of the unit up next.

**What the contract's elements do not say by a look** stands as a caption, each only where the WIP Panel drew what it
explains: `wip/note/steps`,
`The steps of a run, and the stages of one, in their order: done; the one it is at; to come.`; `wip/note/units`,
`The tracking issue's units, in landing order: landed; in progress, or complete and not merged; to come.`;
`wip/note/substages`, `✓ done, ▶ at work, … to come; no glyph in a stage not started.` (the glyphs are those of [The
stages a step draws](#the-stages-a-step-draws)).

**The Tracers' Legend**, `timeline/legend`, `tracerLegend(key, tracings)`, head `Tracers`, each entry where it applies:
`drawn`, its sample a short Line in the tone neutral:
`a tracer: from a Tile up to the steps that made it, in the tone of their kind of work, its label their time`;
`untimed`, words alone: `a tracer that says "—": its steps have no time recorded`; `none`, words alone:
`no tracer: a Tile with no step of its own`. The Legends of the Tiles' bars stand in their Tiles ([The Tab
Timeline](#the-tab-timeline)).

**The systems' Legend**, `legend/systems`, the only one of the document's `legends`: the shared `systemsLegend` over the
systems of the data in their order and then the system of each Row, with the entry for an archived system where a system
of the board is archived. Its words for what has no system's colour are the shared ones.

**Self-evident, and with no entry**: the Pills of the header (each is a word with its Label before it); a Chip, a
CodeLabel; the word `baseline`.

**The footer**: `footerLines("<folder>/plan.json")`, then the Text `footer/columns`, role `caption`:
`Columns 1 to 3 are written once; column 4 records every difference.` #11 puts the Context before them.

**Held by tests.** A component case: no two looks of the tables one display asks for share glyph, tone and word,
`current` and `in-progress` apart, which are one look by design. A gating case over every expected document of the kind:
each Pill, each Tag of a state, and each mark under the WIP Panel and the Tab Design, outside their Legends and outside
what has its Legend from the data, has its entry in a Legend of that display; and each entry's look is drawn in that
display. The second is what keeps a Legend from promising what is not there.

### What is left to a renderer, and what is left out

The lines are those of `templates/work/dashboard.html`.

| The template draws | Here |
|---|---|
| the crumbs above the title, with their links to the repository's shared boards (`:1572`, `:2946-2947`) | nothing: the fact `part of` opens the parent's board |
| a second link, `GitHub ↗`, beside a number that opens a board (`:1828`, used at `:2964`, `:2966`) | one Chip with one action: the board, GitHub where there is none |
| marks and presses on the steps of the StepBar (`:2977-2988`), and a unit's system swatch on its step of the chain (`:2928`) | a step of the contract carries a key, a text and a status alone: the Pill of the head line carries the mark, and the Tabs below hold what each step holds |
| the list of stages in the strip itself (`stageStrip`, `:2493`; `pstageStrip`, `:2621`), a finished step's short account there (`:2859`), and the way "back to now" | the same stages in the first Tab; the account in the visit's own text; the first Tab |
| the lines `Held still at …` and `Escalated from …` (`:2673-2674`) | the wait line above the StepBar and the first Tab's text, which say both |
| what is said only while a pointer rests on it (`title=`), and the line `Hover a segment for its times.` (`:3315`) | in words where it matters, else nothing |
| a substage drawn as behind the one at work, read from live progress notes (`:2518-2528`) | done, at work or to come, as recorded |
| the first sentence of a gap in bold (`:3431-3432`) | one paragraph |
| the `where` and the baseline's Chip in every Gap Cell (`:3426-3427`, `:3433`) | once: the `where` in the Row's first Cell, the baseline in the header and in the Row's entry of the inspector |
| a press on a Cell, which chooses its Row and that column (`:3469`) | a press on the Row, whose entry holds all four columns |
| the link `board` at the foot of a unit's As built Cell (`:3448-3449`) | the unit's Chip in the Row's first Cell |
| a column at work, marked around every Cell of it (`:3463`, its bands `:3494`) | marked on the column's head Cell alone |
| the running step's time, drawn again by the clock every half minute (`:3391-3397`), and the zone of the times (`:3274`) | the time to the board's last update; each renderer shows a time in its reader's zone |
| an outlined mark for a visit with no time, and a sliver of the bar for one of no length | no Box on the line of the first, whose time is `—`; a part of the value 0 for the second, `under 1 min` in its words |
| a Tracer's steps by their ids (`:3362-3364`), and its bracket over several segments (`:3369-3389`) | their names; the Tracer ends at the first of its steps' parts |
| a review's findings under its slot (`:4111-4159`) | a caption per review below the SlotBar |
| in the inspector: a mirror's StepBar and its earlier Quality Reviews; one entry per statement; the link `each dump on its board` | the unit's Card holds the first two; one entry per section, which lists its statements; the unit's Chip opens its board |
| the step a stopped run stands at by two rules, one in the strip and one for the times | one rule everywhere: its `resume`, else its `last` |
| on a run with no research step, a milestone about research read for the plan (`:2747-2748`), a line of the trail about it for no step (`:2752`) | both read for the plan |
| a link to a section written as the file's path alone (`:1870`) | the path with its anchor, so that the section is named; the section's excerpt stands in the inspector |
| a system with no colour as `<name> (no system colour)` in the bar of the Tile `Rows` (`:3298`) | `no system colour`, the words of the Legend of systems |
| the groups in the caption of the Tile `Rows` in the order of the data (`:3286`) | in the order the Tab Design draws them, as the Tile's bar has them |
| the tracking issue's own questions with their options in the card of what waits (`:3119`) | their text there; the options in the first Tab of the phase's Card, as a unit's stand in its own |
| live following (`:1800`, `:5580-5621`), sound (`:5463-5488`), live progress notes (`:1978`, `:2992`, `:3004-3013`), rendered copies of documents | nothing: they belong to the skill's live views |
| the Source Tab (`:1596`, `:1701`, `:3970`) | nothing: the set's own follow-up F7 covers it |

**Said otherwise**, and why:

- A finished interview or research with nothing recorded is told in the past tense: nothing more will come of it.
- A time stands beside a sentence, never in it: the contract keeps a time apart from text, so that a renderer shows it
  in its reader's zone.
- A check that ran before reads `after round <n>`: a word for what the HTML board sets beside its Pill in a small form
  of its own.
- The phase's Tabs stand at every step, not at some: they are where every part of the run is reached.
- The Cards of a tracking board stand from its first event on, so that no key moves when its units come.
- The count of units complete and not merged stands in the header too, as the header is read without the Panel.
- The Card of the unit up next stands wherever no unit's run is drawn, while the tracking issue's own step is shown too:
  the step Panel takes no room from it here.
- A unit's Quality Reviews carry their findings, as the board's own do.
- One row of Legend entries is several Legends, each with its head, so that each entry stands with what it explains.
- The issues that landed together with one are Chips after their words, with no `and` before the last, as every list of
  issues is.

**Left to a renderer:** the choice in each list of Tabs, which Disclosures stand open after the first drawing, what is
selected, how wide the Panels stand, scrolling, and whether the Cells of the Rows stand in line.

### The fixture boards

**Why sixteen.** The fixture boards are what hold this code, and the Kotlin code written to it later, to the same
output. So every state of every table of the kind, and of the shared tables it draws from, shows in one expected
document or another, with no exception, and a gating case holds that. A run stands at one step at a time, so each state
a run can be in needs a board of its own; the four data files the skill holds show four.

| No. | Its key, below `contract/fixtures/boards/` and again below `contract/fixtures/expected/` | The board | From |
|---|---|---|---|
| 1 | `example-owner/example-repo/docs/plans/55-client/plan.json` | a tracking issue being built, a unit of it waiting | `verify/fixtures/tracking.plan.json` |
| 2 | `example-owner/example-repo/docs/plans/38-empty-greeting/plan.json` | an issue that has landed | `plan/examples/38-handshake-empty-name/plan.json` |
| 3 | `example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting/plan.json` | a sub-issue that has landed | `verify/fixtures/sub-issue.plan.json` |
| 4 | `example-owner/example-lib/docs/plans/70-live-checks/plan.json` | an issue at its Research, a live copy | `verify/fixtures/live-issue.plan.json` |
| 5 | `other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json` | a sub-issue that landed into another issue's branch, its times in every form | made up |
| 6 | `other-owner/!.example-boards/docs/plans/10-vault/12-index/plan.json` | an issue at a Resolution, a live copy | made up |
| 7 | `other-owner/!.example-boards/docs/plans/10-vault/13-writing/plan.json` | an issue whose run waits on an answer | made up |
| 8 | `other-owner/!.example-boards/docs/plans/10-vault/14-compaction/plan.json` | a board laid before its run | made up |
| 9 | `other-owner/!.example-boards/docs/plans/10-vault/15-export/plan.json` | an escalated issue | made up |
| 10 | `other-owner/!.example-boards/docs/plans/10-vault/16-old-format/plan.json` | a cancelled issue | made up |
| 11 | `other-owner/!.example-boards/docs/plans/17-read-twice/plan.json` | a fix to another issue, its verdicts being written | made up |
| 12 | `other-owner/!.example-boards/docs/plans/18-reader-cache/plan.json` | a tracking issue closed with no merge of its own | made up |
| 13 | `other-owner/!.example-boards/docs/plans/20-two-places/plan.json` | a roadmap at its Architecture, with no unit yet | made up |
| 14 | `other-owner/example-plans/docs/plans/60-one-reader/plan.json` | a roadmap whose units stand in several repositories | made up |
| 15 | `other-owner/example-plans/docs/plans/61-list-order/plan.json` | an issue at its Implementation, its stages in every form | made up |
| 16 | `other-owner/example-plans/docs/plans/70-every-step/plan.json` | a tracking issue whose units each stand at another step | made up |

A data document is its value as two-space JSON with a final line feed, as the other fixture boards are:
`JSON.stringify(value, null, 2)` and `"\n"`. `.gitattributes` keeps its line ends the same on every checkout, so its
revision is the same. What each file must be:

| No. | Bytes | SHA-256, its `revision` in the index |
|---|---|---|
| 1 | 85,215 | `c873ab1039574447d8478b8c48b7524a7da3aa028f09a1315713deefc75b741c` |
| 2 | 127,028 | `6c21ca9f9cbfb9cf86e79202f1adcf906c652cb9ff5aef316a3c1b64ae699ec4` |
| 3 | 126,271 | `16c503348e66d51b095d6335de5aeb51ffc0e79400d850fc06e4418fbe867475` |
| 4 | 30,522 | `94b01ee596d303e02701b9df14ade3ed98a3152307a19233ed6a952f6585904d` |
| 5 | 23,162 | `ca5ccc395d209cbc1c5331c9ce833cda180d27201159653c913dd1aad2e9f1a9` |
| 6 | 8,635 | `3a5b3731ca06847e337a84d26ef7dfb7a4d129e8d7f86bc28e03963f4e5ba493` |
| 7 | 5,973 | `6f9b68672910f14fd407ff7448742c2fe38fbc95879143e59fbd0613b35800d0` |
| 8 | 3,029 | `a0372ca758e7fcee6bd59dd62ee9507eb606671bd9b93de9e4bf944597d4a7a3` |
| 9 | 4,217 | `d2dc16564e2cf5c6e4bd2f2b0911aa866b71d93538544ddf96c7e8238b44dcca` |
| 10 | 3,262 | `fa3f9eb3ab16ad6123e6ee9ba5c19e6649c85cc2f94f9a6f0e8acda9e54344d6` |
| 11 | 10,499 | `4c73bea427e23a47a0d9d15e74d93b1c1c5054cfceabf687f34d5a906e497a19` |
| 12 | 3,445 | `53b30eb4293f0c43724448c4cf21e5b2443b2b77e7dc5699578ead602aff97c9` |
| 13 | 3,464 | `fce1db4d90e0ac91a83dcc4c791753536518912d4bd01ef7cc075a883b9fcc79` |
| 14 | 18,898 | `409618e63170844273ffab9b75236d7070bb7cdcf4c899e4f0fd6990578995e6` |
| 15 | 20,385 | `ab6f175865047a10146f8d1094e056263aca0a9c00799ab2f7cbf380c21d7328` |
| 16 | 46,027 | `47c6e14ba90077dcc586290c1f22184efa90d5719845dcd3432d468b92d01d18` |

#### The index

`contract/fixtures/boards/index.json` keeps its repositories in their places, each gaining its boards after its work
board: `example-owner/example-repo` boards 1 and 2, `example-owner/example-app` board 3, `other-owner/.example-boards`
boards 5 to 13 in the order of their numbers. Two repositories join at its end: `example-owner/example-lib` with board
4, then `other-owner/example-plans` with boards 14, 15 and 16. Each board has `kind` `plan-board`; `title`
`<the repository's name> · #<n> issue board`; one document, its `key`, its `revision` (the SHA-256 of the file's bytes)
and its `file`; and `html`, the `dashboard.html` beside that file.

The `file:` URLs are of the made-up machine the contract's documents use:
`file:///home/example/<the repository's name>/docs/plans/<folder>/plan.json`. Boards 4 and 6 are live copies, `live`
`true`, their files below `docs/plans/.live/view/`:
`file:///home/example/example-lib/docs/plans/.live/view/70-live-checks/` and
`file:///home/example/.example-boards/docs/plans/.live/view/10-vault/12-index/`. A key holds no `.live` segment, so a
live copy's key is its repository's committed path.

**The boards agree with the fixture boards that stand.** The work board of `example-owner/example-repo` opens board 1,
and the work board of `other-owner/.example-boards` boards 5, 6, 7, 9, 10 and 11, by these very keys; the steps, titles,
systems and states that the second's Rows give of issues 11 to 18 and 20 are those of boards 5 to 13. They differ in
three places. The second work board gives issue 17 a folder below `10-vault/11-record-form/` and a board beside it at
`17-read-twice/`, and board 11 stands where the work board's link leads. The counts of Rows and changes it gives of
issue 11 are not those of board 5. And it does not say which issues landed together with issue 11, as no work board's
kind reads that. Issue 10, the tracking issue of boards 5 to 10, gets no fixture board. The issue numbers that boards 14
to 16 use are used by no other fixture document of those repositories.

#### Boards 1 to 4: copies with every name made up

Field for field as the skill's files: every key, number, state, date, time, order and `null` as it is there, every list
as long, every sentence as it reads there but for the names in it. The names change by this table, applied in its order,
each line to the result of the line before it, to every string value and every field name:

| Of | In the skill's file → here |
|---|---|
| folders and slugs | `55-http-client-stack` → `55-client`; `61-build-logic` → `61-build-rules`; `47-java-23-bytecode` → `47-version-floor`; `38-handshake-empty-name` → `38-empty-greeting`; `36-handshake-hardening` → `36-greeting-checks`; `70-live-verification` → `70-live-checks` |
| repositories and coordinates | the repository that `wip.blockers.blocks[0].repo` of the tracking file names → `example-owner/example-lib`; `io.github.spartanlaboratories:WebTools` → `io.github.example-owner:example-repo`; `io.github.spartanlaboratories` → `io.github.example-owner`; `SpartanLaboratories/WebTools` → `example-owner/<the copy's repository>` |
| packages | `com/spartanlabs/webtools` → `com/example`; `com.spartanlabs.webtools` → `com.example`; `com/spartanlabs` → `com/example`; `com.spartanlabs` → `com.example`; `webtools/udp/` → `link/`; `webtools.kotlin` → `example.kotlin`; `webtools.published` → `example.published` |
| modules | `webtools-http-commoncheck` → `client-commoncheck`; `webtools-http-test-fixtures` → `client-fixtures`; `webtools-http-url-policy` → `client-addresses`; `webtools-http-transport` → `client-transport`; `webtools-http-budget` → `client-limits`; `webtools-http-facades` → `client-calls`; `webtools-http-core` → `client-core`; `webtools-http-cache` → `client-cache`; `webtools-http-testing` → `example-client-testing`; `webtools-http common core` → `client core`; `webtools-http` → `example-client`; `webtools-feeds` → `feeds`; `webtools-scraping` → `pages`; `webtools-browser` → `browser`; `webtools-udp` → `example-link`; `gradle-build` → `build`; `build-logic` → `build-rules`; `java-floor` → `version-floor`; `http-core` → `client-core` |
| types and names | `WebToolsBuild` → `ExampleBuild`; `ExperimentalForInheritanceWebToolsApi` → `ExperimentalForInheritanceExampleApi`; `webtoolsUrl` → `exampleUrl`; `WebTools`, then `webtools` → the copy's repository; the word that begins `function` in the tracking file → `example-lib` |
| the greeting | `MultiConnectionUDP` → `Example`; `Handshake` → `Greeting`; `handshake` → `greeting`; `Iam` → `Hello`; `mcups` → `example`; `UDP` → `link`; `Udp` → `Link`; `udp` → `link` |
| one commit, one word | `1e27071` → `0a1b2c3`, so that this board and the work board of its repository name one merge of issue 61; `Removed: "parse` → `Taken out: "parse`, the one word of the four files that the scan of what is committed refuses |

The copy's repository is `example-repo` for boards 1 and 2, `example-app` for board 3 and `example-lib` for board 4. Two
lines of the table name what they replace by where it stands in the tracking file. Then, on board 1 alone, these values
are set whole:

| Place | Value |
|---|---|
| `title`, `issueTitle` | `One client for every service`; `Client: one way to call a service, with its address rules, its cache and its tests` |
| `systems[0].name`, `systems[0].top` | `Build` |
| `systems[2]` to `systems[7]`, `name` | `client test fixtures`; `address rules`; `transport`; `answer cache`; `request limits`; `call helpers` |
| `rows[0]` to `rows[10]`, `name` | `Shared build rules`; `The floor raised to version 11 (#47)`; `Client core`; `Shared test fixtures`; `Address rules`; `Transport`; `Answer cache`; `Request limits`; `Call helpers`; `Feeds`; `Client documentation` |

The titles and names are those the two work boards give the same issues. Names of public services in the text stay.

**That the copies are faithful is checked once**, by a throwaway script that applies the tables, compares every path,
type and value with the skill's file and lists the strings that differ; what it found goes in `final-implementation.md`.
Of boards 1 to 4 the files hold 1,087, 1,297, 1,338 and 345 string values, of which 211, 344, 369 and 81 differ; every
other value is equal and every list as long. The sizes and SHA-256 above say whether a copy came out right. No test can
hold it, since the skill's repository is not beside a checkout in continuous integration. The scan of what is committed
(run with `--whole`) finds nothing in any of the sixteen files.

**What board 1 must show** (its data begins its Implementation on 2026-10-22 and was last updated the same evening):

- the title `example-repo · #55 issue board`; no fact `status` and no `branch`, as it is a tracking issue whose plan has
  landed; ten systems, of which the two built ones open their state boards;
- the chain: `1 of 11 landed`, `#47 waiting on you`, `#62 up next, blocked by #47`, `1 complete, not merged`;
- the phase's Card at `Now: Implementation`: `1 unit at work: it has its own Card below.`;
  `The chain · 1 of 11 units landed · 1 complete, not merged`; it blocks `example-lib#9` and `example-lib#16`;
- unit 2's Card in the tone warning, waiting at its Landing, with its Quality Review 1 approved and its branch
  `fix/issue-47-version-floor`; of its finished steps, Sizing and Research read back from the record its mirror carries,
  Plan, Branch, Implementation and Quality Review as recorded visits, and Correction with
  `The history records nothing for this step.`;
- the Card of what waits, with unit 2 alone, `its run resumes at Landing`; no Card of the unit up next, as a mirror is
  drawn;
- in the Tab Design four groups in landing order (Build 2, example-client 7, feeds 1, Documents 1); unit 1 `landed`,
  with `PR #89`, its merge `8122af7` and `the 3 ABI dumps did not change: 96 classes, 540 members`; unit 2 `complete`;
  unit 3 with the Tag `UP NEXT`, the blocked Pill and the Ring;
- the Tiles: 11 units; 42 options, `11 accepted · 31 declined`; 11 `build`; `1 / 11`; no Quality Review of its own; the
  Timeline Tile with Research, Architecture, Landing and the running Implementation, and
  `no record of: Sizing, Interview`.

**What board 2 must show** (landed, and known by days alone):

- the header `built`, the state `Landed`; no first Tab but `Landed`, with `PR #59`, the merge `806ce8e` and
  `example-link 2.0.0a`;
- every finished step read back from the trail and the milestones, none with a time; Quality Review with its two
  reviews, 18 findings, then 5, each `changes requested` and `other findings`; Correction with both, each under what it
  answers;
- 11 Rows in the groups Code 4, Tests 2, Documents 2, Release 1, Left for later 2; two Rows left for later; `9 / 9`:
  `4 as planned · 5 amended · 2 left for later · 20 changes`;
- the option `tests/e2e-4b` as `deferred → accepted`, and in its entry `Settled in column 4`;
- 66 statements with their excerpts, so § Chips by number and by heading and an entry for each section;
- the Timeline Tile with eight visits, `—` for each and for the figure, and no bar;
  `no record of: Branch, Implementation`.

**What board 3 must show**, beside what it shares with board 2: the fact `part of #36`, which opens that issue's board;
issue 52, named in its text, opening the board that `issueBoards` gives it; a Row `deferred` to `#53`; Quality Reviews
with no day.

**What board 4 must show** (at its Research, one question returned with no Row, two being researched):

- the header `planned · nothing built`; the state `Work in progress` with the FullPulse;
- the first Tab `Now: Research`: the phases with `research` current, four questions, `2 of 4 questions returned`, one on
  two Rows and one on no Row, the last event `research-returned`;
- Interview read back from its questions (`2 of 2 questions answered`), Sizing a visit with no start;
- two Considered Cells at work, each with its research Pill, its Ring and the FullPulse; the verdicts
  `Not yet written.`;
- the Tiles: `of 11 · none written yet`; `0 / 11`; Research's time `so far`; the Tracers of `As built` and
  `Quality Reviews` `not yet`.

#### Boards 5 to 16: made up

Each is given as a sentence of what it is; its data, as a value, in a block that `JSON.parse` reads and whose two-space
form has the bytes and the SHA-256 of the table above (the blocks are written compact, many fields to a line); the cases
it holds; and what its expected document must show. A field that holds nothing worth saying is not in the table of
cases.

Where a bullet quotes a text, the element's text is exactly that; `…` in a quoted text is the board's own character
unless it is said to stand for what is left out.

**Board 5, `11-record-form`**: a sub-issue that landed into its tracking issue's branch, with every field a Row can hold
and a time in each form the rule of times gives.

Its data, as a value (the file is the same value as two-space JSON, 23,162 bytes with its final line feed):

<details><summary>Board 5, <code>other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of a run that landed into its tracking issue's branch, with a record of every step but one.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 11, "slug": "11-record-form",
  "folder": "docs/plans/10-vault/11-record-form", "kind": "issue", "status": "built", "branch": "feat/issue-11-record-form",
  "title": "Vault: the record's form", "issueTitle": "Give every record one form",
  "function": "Says how a record stands in a vault's file, so that it reads the same way every time.",
  "sized": "2027-02-24T21:40:00Z",
  "parent": { "issue": 10, "board": "../dashboard.html" },
  "baseline": { "ref": "feat/issue-10-vault", "sha": "1a2b3c4", "date": "2027-02-24" },
  "asBuilt": {
    "into": "feat/issue-10-vault", "sha": "6f7a8b9", "pr": 51, "merge": "6f7a8b9", "version": "0.2.0", "date": "2027-02-26", "at": "2027-02-26T15:40:00Z",
    "landedWith": [34, 43],
    "commits": [{ "sha": "5a6b7c8", "at": "2027-02-24T21:58:00Z", "step": "research" }],
    "approx": [
      { "step": "sizing", "since": "2027-02-24T21:50:00Z", "source": "arrival" },
      { "step": "document", "since": "2027-02-26T14:05:00Z", "source": "arrival" }
    ]
  },
  "systems": [{ "slug": "vault-index", "name": "index", "top": "Vault", "slot": 1, "status": "built" }],
  "links": { "boards": {}, "pages": { "vault-index": "../../../dashboards/vault-index/index.html" } },
  "issueBoards": { "12": "../12-index/dashboard.html" },
  "milestones": [
    { "column": "gap", "label": "The gaps named", "date": "2027-02-24T21:56:00Z" },
    { "column": "considered", "label": "The options weighed", "date": "2027-02-24T23:20:00Z", "note": "One option was left open." },
    { "column": "verdict", "label": "Plan accepted", "date": "2027-02-25T00:20:00Z", "ref": "plan.md" },
    { "column": "built", "label": "Landed into the branch", "date": "2027-02-26T15:40:00Z", "ref": "PR #51" }
  ],
  "trail": [
    { "date": "2027-02-24T21:55:00Z", "label": "Research started: `record-form`" },
    { "date": "2027-02-24T22:08:00Z", "label": "Research returned: `record-form`", "ref": "research/record-form.md" },
    { "date": "2027-02-26T14:40:00Z", "label": "Document: the documents follow the build" }
  ],
  "documents": [{ "label": "The plan", "path": "plan.md" }, { "label": "What was built", "path": "final-implementation.md" }],
  "rows": [
    { "id": "record-form", "group": "Code", "name": "The form of a record", "system": "vault-index", "where": "`vault/record`",
      "gap": { "kind": "missing", "summary": "Nothing says where a record ends.", "detail": "A text of two lines reads as two records.", "evidence": ["A record of two lines comes back as two.", "`vault/read` stops at the first line's end."], "source": "the issue's first example", "link": "../architecture.md#2-the-records-form" },
      "options": [
        { "id": "length-first", "name": "The length before the text", "signature": "record(length: Int, text: String)", "summary": "A record begins with how long it is.", "verdict": "accepted", "why": "No sign is kept from a text.", "source": "`research/record-form.md`", "link": "research/record-form.md#what-was-found" },
        { "id": "one-sign", "name": "One sign at the end", "summary": "A sign closes each record.", "verdict": "declined", "why": "The sign could stand in a text.", "wins": "Records never held a text of their own." }
      ],
      "verdict": { "kind": "build", "list": "numbered",
        "statements": [
          { "text": "Write a record's length before its text.", "ref": "plan.md#21-the-record", "excerpt": { "ref": "plan.md#21-the-record", "heading": "2.1 The record", "paragraph": "A record is its length, a space and its text." } },
          { "text": "Keep one form for every record of a vault.", "ref": "../architecture.md#2-the-records-form", "excerpt": { "ref": "../architecture.md#2-the-records-form", "heading": "2 The record's form", "paragraph": "Every unit reads and writes the one form." } }
        ],
        "defense": "A length costs a few characters and keeps no sign from a text.",
        "steps": [
          { "id": "A-1 (part)", "what": "Write the length and the text", "files": ["vault/src/main/record/Form.txt", "vault/src/main/record/Length.txt"], "check": "a text of two lines is one record", "link": "plan.md#21-the-record" },
          { "id": "A-2", "what": "Read them back", "files": ["vault/src/test/record/FormTest.txt"] }
        ],
        "tests": ["A text of two lines comes back whole.", "An empty text is a record."],
        "risks": ["A length written wrong hides what follows it; the reader checks the end of each record."],
        "leaves": ["The index of the records, to #12."], "source": "`plan.md`", "link": "plan.md#21-the-record" },
      "asBuilt": {
        "statements": [
          { "text": "A record is written with its length first.", "state": "as-planned", "ref": "final-implementation.md#the-form-as-built", "excerpt": { "ref": "final-implementation.md#the-form-as-built", "heading": "The form as built", "paragraph": "The length stands before the text, in digits." } },
          { "text": "Every record of a vault has the one form.", "state": "as-planned", "ref": "final-implementation.md#the-form-as-built" }
        ],
        "files": ["vault/src/main/record/Form.txt", "vault/src/main/record/Length.txt", "vault/src/test/record/FormTest.txt"],
        "tests": "Nine tests read records back.", "commits": ["5f6a7b8", "PR #51"], "link": "final-implementation.md" } },
    { "id": "record-key", "group": "Code", "name": "The key of a record", "system": "vault-index", "where": "`vault/record`",
      "gap": { "kind": "unclear", "summary": "Two records of one text cannot be told apart." },
      "options": [
        { "id": "own-number", "name": "A number of its own", "verdict": "partial", "chosen": true, "why": "The number was taken; counting it across vaults was not." },
        { "id": "whole-text", "name": "The text itself", "verdict": "declined", "why": "Two records may hold one text." }
      ],
      "verdict": { "kind": "build", "statements": [
        { "text": "Give each record a number of its own.", "ref": "research/record-form.md#what-was-found", "excerpt": { "ref": "research/record-form.md#what-was-found", "heading": "What was found", "paragraph": "A number tells two records of one text apart." } },
        { "text": "Count the numbers from one." }
      ] },
      "asBuilt": {
        "statements": [
          { "text": "Each record has a number of its own.", "state": "as-planned" },
          { "text": "The numbers count from zero.", "state": "amended", "ref": "final-implementation.md#the-key-as-built" }
        ],
        "changes": [{ "what": "The numbers count from zero, not from one.", "why": "The first record is then the file's own.", "when": "2027-02-26", "ref": "7a8b9c0", "link": "final-implementation.md#the-key-as-built" }] } },
    { "id": "record-mark", "group": "Code", "name": "The mark of a record", "system": "vault-index", "where": "`vault/record`",
      "gap": { "kind": "missing", "summary": "Nothing marks a record that was cut short." },
      "options": [
        { "id": "mark-last", "name": "A mark at its end", "verdict": "deferred", "why": "Its cost was not known yet." },
        { "id": "mark-first", "name": "A mark at its start", "verdict": "deferred", "why": "Its cost was not known yet." }
      ],
      "verdict": { "kind": "build", "summary": "Mark a record that is whole." },
      "asBuilt": { "state": "deviated", "summary": "The mark stands at the end, and only for a long record.",
        "changes": [
          { "what": "Long records alone carry the mark.", "why": "A short one is read at once.", "settles": { "option": "mark-last", "verdict": "partial" } },
          { "what": "No mark stands at the start.", "why": "It cannot say that the end was written.", "settles": { "option": "mark-first", "verdict": "declined" } }
        ] } },
    { "id": "old-records", "group": "Code", "name": "Records of the first form", "system": "vault-index",
      "gap": { "kind": "missing", "summary": "The first form cannot be read." }, "options": [],
      "verdict": { "kind": "build", "summary": "Read the first form too." },
      "asBuilt": { "state": "dropped", "summary": "Not built: no file holds the first form." } },
    { "id": "record-tests", "group": "Tests", "name": "Tests of the form", "system": "vault-index",
      "gap": { "kind": "untested", "summary": "Nothing reads a record back." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write each kind of text and read it back.", "tests": ["Every text comes back whole."] },
      "asBuilt": { "state": "as-planned", "summary": "Nine tests read records back." } },
    { "id": "record-guide", "group": "Documents", "name": "The guide to the form", "system": "vault-index",
      "gap": { "kind": "missing", "summary": "The form is written down nowhere." }, "options": [],
      "verdict": { "kind": "build", "summary": "Describe the form with an example." },
      "asBuilt": { "state": "amended", "summary": "The guide holds two examples.", "changes": [{ "what": "A second example shows an empty text." }] } },
    { "id": "next-version", "group": "Release", "name": "The next version", "system": "vault-index",
      "gap": { "kind": "due", "summary": "The form is new." }, "options": [],
      "verdict": { "kind": "build", "summary": "Raise the version by a minor step." },
      "asBuilt": { "state": "as-planned", "summary": "The version is 0.2.0.", "verified": "The version stands in the file's first line." } },
    { "id": "shared-form", "group": "Left for later", "name": "One form for both files", "system": "vault-index",
      "gap": { "kind": "duplicated", "summary": "The list file has a form of its own." }, "options": [],
      "verdict": { "kind": "leave", "summary": "The list file belongs to another repository." },
      "asBuilt": { "state": "deferred", "summary": "It is asked for there.", "issue": "other-owner/example-lib#5" } },
    { "id": "other-languages", "group": "Left for later", "name": "Records in other languages", "system": "vault-index",
      "gap": { "kind": "untested", "summary": "No text of another language is read back." }, "options": [],
      "verdict": { "kind": "leave", "summary": "The form keeps any text as it is." }, "asBuilt": null }
  ],
  "wip": {
    "step": "landed", "since": "2027-02-26T15:40:00Z", "updated": "2027-02-26T15:40:00Z",
    "detail": "The record's form is in the branch of #10.",
    "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "tidy", "landed"],
    "current": [],
    "event": { "name": "landed", "at": "2027-02-26T15:40:00Z" },
    "qa": [
      { "pass": 1, "verdict": "changes-requested", "date": "2027-02-26", "at": "2027-02-26T13:00:00Z", "route": "on-the-spot", "findings": { "documentation": 1, "code": 2, "build script": 1 }, "severity": { "minor": 3, "other": 1, "security": 0 }, "note": "The end of a record was not checked.", "report": "build/reports/record/index.html" },
      { "pass": 2, "verdict": "approved", "date": "2027-02-26", "at": "2027-02-26T13:50:00Z", "findings": { "code": 0 } }
    ],
    "qaMax": 3,
    "document": { "tasks": [{ "id": "reconcile-documents", "state": "done" }, { "id": "readme-changelog", "name": "The README and the CHANGELOG", "state": "done" }] },
    "waits": [{ "step": "remediation", "since": "2027-02-26T13:05:00Z", "ended": "2027-02-26T13:15:00Z", "by": "halted" }],
    "outages": [{ "step": "qa", "since": "2027-02-26T13:30:00Z", "ended": "2027-02-26T13:40:00Z", "reason": "The computer restarted." }],
    "history": {
      "plan": [{ "since": "2027-02-24T22:10:00Z", "ended": "2027-02-25T00:20:00Z", "endedBy": "plan-accepted", "to": "branch", "event": { "name": "plan-accepted", "at": "2027-02-25T00:20:00Z" },
        "plan": { "state": "re-pass", "from": "parent", "stages": [
          { "id": "re-pass", "state": "done", "started": "2027-02-24T22:10:00Z", "finished": "2027-02-24T22:40:00Z", "report": "The design holds against the code." },
          { "id": "write", "state": "done", "started": "2027-02-24T22:40:00Z", "finished": "2027-02-24T23:30:00Z", "report": "The plan names every file." },
          { "id": "check", "state": "done", "started": "2027-02-24T23:30:00Z", "finished": "2027-02-25T00:05:00Z", "report": "The plan covers the issue.", "result": "accepted" },
          { "id": "consequences", "state": "done", "started": "2027-02-25T00:05:00Z", "finished": "2027-02-25T00:12:00Z", "report": "The index follows the form." },
          { "id": "report", "state": "done", "started": "2027-02-25T00:12:00Z", "finished": "2027-02-25T00:20:00Z", "report": "The plan was accepted." }
        ] } }],
      "branch": [{ "since": "2027-02-26T08:50:00Z", "ended": "2027-02-26T09:00:00Z", "endedBy": "branch-cut", "to": "implementation", "branch": "feat/issue-11-record-form" }],
      "implementation": [{ "since": "2027-02-26T09:00:00Z", "ended": "2027-02-26T12:00:00Z", "endedBy": "qa-pass", "to": "qa", "detail": "Records are written and read back.",
        "stages": [
          { "id": "S1", "name": "The record", "state": "done", "rows": ["record-form", "record-key", "record-mark"], "brief": "The form, the key and the mark of a record.", "ref": "plan.md#21-the-record", "started": "2027-02-26T09:00:00Z", "finished": "2027-02-26T10:30:00Z", "report": "A record is written with its length." },
          { "id": "S2", "name": "Tests and guide", "state": "done", "rows": ["record-tests", "record-guide"], "started": "2027-02-26T10:30:00Z", "finished": "2027-02-26T11:40:00Z", "report": "Every kind of text is read back." },
          { "id": "S3", "name": "The check", "kind": "check", "state": "done", "result": "passed", "started": "2027-02-26T11:40:00Z", "finished": "2027-02-26T12:00:00Z", "report": "All tests pass." }
        ] }],
      "qa": [
        { "since": "2027-02-26T12:00:00Z", "ended": "2027-02-26T13:00:00Z", "endedBy": "qa-pass", "to": "remediation",
          "qa": [{ "pass": 1, "verdict": "changes-requested", "at": "2027-02-26T13:00:00Z", "route": "on-the-spot", "findings": { "documentation": 1, "code": 2, "build script": 1 }, "severity": { "minor": 3, "other": 1, "security": 0 }, "report": "build/reports/record/index.html" }],
          "open": [{ "text": "The end of a record is not checked.", "raised": "quality review 1", "ref": "plan.md#21-the-record" }] },
        { "since": "2027-02-26T13:20:00Z", "ended": "2027-02-26T13:30:00Z", "endedBy": "outage", "held": true, "outage": "The computer restarted.", "to": "qa", "qa": [{ "pass": 2, "verdict": "running" }] },
        { "since": "2027-02-26T13:40:00Z", "ended": "2027-02-26T13:50:00Z", "endedBy": "qa-pass", "to": "document", "qa": [{ "pass": 2, "verdict": "approved", "at": "2027-02-26T13:50:00Z", "findings": { "code": 0 } }] }
      ],
      "remediation": [
        { "since": "2027-02-26T13:00:00Z", "ended": "2027-02-26T13:05:00Z", "endedBy": "halted", "held": true, "to": "halted",
          "asked": [{ "step": "remediation", "text": "May a record be refused when its end is missing?", "options": ["Refuse it.", "Read what is there."], "answer": "Refuse it.", "asked": "2027-02-26T13:05:00Z", "answered": "2027-02-26T13:15:00Z" }],
          "remediation": { "pass": 1, "route": "on-the-spot", "steps": [{ "id": "fixes", "name": "Minor fixes for Quality Review 1, made on the spot", "state": "current", "started": "2027-02-26T13:00:00Z" }, { "id": "documents", "name": "The Document step", "state": "todo" }] } },
        { "since": "2027-02-26T13:15:00Z", "ended": "2027-02-26T13:20:00Z", "endedBy": "qa-pass", "to": "qa",
          "remediation": { "pass": 1, "route": "on-the-spot", "steps": [{ "id": "fixes", "name": "Minor fixes for Quality Review 1, made on the spot", "state": "done", "started": "2027-02-26T13:15:00Z", "finished": "2027-02-26T13:20:00Z", "report": "A record with no end is refused." }] } }
      ],
      "landing": [{ "since": "2027-02-26T15:00:00Z", "ended": "2027-02-26T15:00:00Z", "endedBy": "landing", "to": "tidy", "event": { "name": "landing", "at": "2027-02-26T15:00:00Z", "note": "land accepted, PR #51" } }],
      "tidy": [{ "since": "2027-02-26T15:00:00Z", "ended": null, "endedBy": "landed", "to": "landed", "detail": "The branch of the unit is taken away." }]
    },
    "blockers": {
      "waitsOn": [],
      "blocks": [{ "issue": 12, "state": "OPEN" }, { "issue": 6, "repo": "other-owner/example-app", "state": "CLOSED", "stateReason": "COMPLETED" }]
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `asBuilt` | landed into another issue's branch, `into`; one sha for the landing and its merge; a version; a day and a time; two issues that landed together with it |
| `asBuilt.commits` | a step whose start is not recorded, `research`, was under way by its first commit |
| `asBuilt.approx` | an arrival later than the time recorded for the same bound, which the recorded time overrules (`sizing`); one that stands (`document`) |
| `sized`, `trail`, `milestones` | what Sizing, Research and Document are read back from; the history holds nothing for Interview |
| `links`, `issueBoards`, `parent` | a system's page and two issues' boards, below and beside the board's folder |
| `rows[0]` `record-form` | every field of a gap, an option, a verdict and an as-built record: numbered statements, a signature, two steps (the first id holds a space), files, a check, tests, a risk, what it leaves, sources, a defence, evidence, commits by sha and by pull request |
| `rows[1]` `record-key` | an option taken in part, `chosen`; no as-built state of its own, so the furthest of its statements; a statement with no `ref`; a change with its commit and a reason to open |
| `rows[2]` `record-mark` | two options left open and settled, one in part and one declined; the older form, a `summary` with no statement |
| `rows[3]` `old-records`; `rows[5]` `record-guide`; `rows[6]` `next-version` | a Row dropped; a change with no reason; `verified` |
| `rows[7]` `shared-form`; `rows[8]` `other-languages` | left for later and moved to an issue of another repository; left for later with `asBuilt` `null` |
| `wip.steps` | `tidy`, a step no table knows |
| `wip.qa` | a kind of finding no table knows (`build script`), a severity of 0, a note, a report, a review whose findings are all 0 |
| `wip.document` | a stage named by its id alone |
| `wip.waits`, `wip.outages` | a wait that cuts a fix in two visits; an outage that cuts a review in two |
| `history.plan` | the five plan stages of a re-pass, accepted |
| `history.implementation` | a stage with its brief, its reference and three Rows; a check that passed |
| `history.qa`, `history.remediation` | a visit with an open point; one cut while its review ran; a fix cut by a halt with its question answered, and then ended |
| `history.landing`, `history.tidy` | a visit of no length; one with no end |
| `blockers.blocks` | an issue of this repository, open; one of another, closed |

**What board 5 must show:**

- in the header `built`; `part of` with `#10`, which opens that issue's board; `baseline` `feat/issue-10-vault`,
  `1a2b3c4` and the day; `as built` `feat/issue-10-vault`, `6f7a8b9`, the day and `PR #51`; `ships as` `0.2.0`; no fact
  `branch`, and no `fix to`;
- the Pill `Landed into feat/issue-10-vault`; twelve steps, each done, `tidy` by its id; `blocks · enables` with
  `enables` twice, for `#12`, which opens its board, and for `example-app#6`;
- the first Tab `Landed`: the report, then `PR #51`, `6f7a8b9`, `0.2.0`, the moment, the branch it landed into, and
  `landed together with` `#34` and `#43`, which open GitHub; and a Tab for each of the eleven steps before `landed`;
- Quality Review 1 `changes requested`, `4 findings (3 minor, 1 other; 1 documentation, 2 code, 1 build script)`, with
  no word on a fix in place, since a second review followed; Quality Review 2 `approved`, `0 findings`; `of at most 3`;
- Sizing, Research and Document read back from the history, Research with its question, its findings and the milestone
  `The gaps named`, Document with `2 of 2 stages done` and the stage `Reconcile documents · done`; Interview with
  `The history records nothing for this step.`;
- Plan, one visit with no head, its five stages done and `check/accept` `accepted`; Implementation with
  `S3 · The check · passed`;
- Quality Review with three visits, the last open: `Quality Review 1 · 4 findings (…) · changes requested`, where `…`
  stands for the counts, with `1 open point when it ended`; `Quality Review 2 · visit 1 · no verdict recorded`;
  `Quality Review 2 · visit 2 · 0 findings · approved`;
- Correction with two: `Correction · visit 1 · 0 of 2 stages done · waited on you`, its stages
  `in progress when the step ended` and `not started`, and the question asked at the halt with its answer;
  `Correction · visit 2 · 1 of 1 stage done`;
- `tidy` with its report alone, `ended` `not recorded`, `by` `landed`;
- the groups Code 4, Tests 1, Documents 1, Release 1, Left for later 2, in this order; the Cells in the states as
  planned, amended, deviated, dropped, as planned, amended, as planned, deferred with `→` and `example-lib#5`, and
  pending, in the order of the Rows;
- the options `accepted`, `declined`, `partial · chosen`, `deferred → partial` and `deferred → declined`; a signature in
  the Considered Cell and in the option's entry;
- § Chips `§2.1`, `§2`, `§ The form as built`, `§ What was found`, and, with no excerpt, `§ the-form-as-built` and
  `§ the-key-as-built`;
- in the inspector the entry of `record-form` with every part of [The inspector](#the-inspector) that an issue's Row can
  hold, its file trees among them; the four captions of a section's entry; the section `the-form-as-built` with two
  statements that rest on it; `the-key-as-built` with the words for a section not copied to the board;
- the Timeline Tile `≈ 8 h 25 min`; Research from `by` its first commit, with no time; Document from `≈` its start,
  `≈ 55 min`; Sizing and Landing `under 1 min`; `tidy` to `merged`; the caption with
  `not summed: Research (a bound not recorded)`, `no record of: Interview`, `≈ approximate bounds: Document` and
  `a recorded time kept over the update's arrival: Sizing's start`; five kinds of work in its Legend, `other: tidy` the
  last;
- the Tiles: 9 Rows; 6 options, `1 accepted · 1 partial · 2 deferred · 2 declined`; `7`, `build · 2 left for later`;
  `6 / 6` with `3 as planned · 2 amended · 1 deviated · 1 dropped · 1 deferred · 1 left for later · 4 changes`; 2
  Quality Reviews with the slots `minor findings only`, `passed` and `a review not used`, and
  `findings, pass by pass: 4 → 0`; the Tracer of the options `Research · —`.


**Board 6, `12-index`**: an issue at the fixes of its first review, on the route that plans again first, read from its
live copy.

Its data, as a value (the file is the same value as two-space JSON, 8,635 bytes with its final line feed):

<details><summary>Board 6, <code>other-owner/!.example-boards/docs/plans/10-vault/12-index/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of a run at the fixes of its first review, read from its live view.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 12, "slug": "12-index",
  "folder": "docs/plans/10-vault/12-index", "kind": "issue", "status": "building", "branch": "feat/issue-12-index",
  "title": "Vault: the index", "issueTitle": "Find a record without reading the whole file",
  "function": "Keeps where each record stands, so that one is found at once.",
  "sized": "2027-02-24T16:00:00Z",
  "parent": { "issue": 10, "board": "../dashboard.html" },
  "baseline": { "ref": "feat/issue-10-vault", "sha": "2b3c4d5", "date": "2027-02-24" },
  "systems": [{ "slug": "vault-index", "name": "index", "top": "Vault", "slot": 1, "status": "built" }],
  "links": { "boards": {}, "pages": { "vault-index": "../../../dashboards/vault-index/index.html" } },
  "issueBoards": { "11": "../11-record-form/dashboard.html", "14": "../14-compaction/dashboard.html" },
  "rows": [
    { "id": "key-form", "group": "Code", "name": "The form of a key", "system": "vault-index", "where": "`index.key()`",
      "gap": { "kind": "unclear", "summary": "A key of two parts can be read in two ways.", "evidence": ["`a-b` and `c` read as `a` and `b-c`."] },
      "options": [
        { "id": "length-first", "name": "The length before each part", "verdict": "accepted", "why": "No sign is kept from a key." },
        { "id": "one-sign", "name": "One sign between the parts", "verdict": "declined", "why": "The sign could stand in a part." }
      ],
      "verdict": { "kind": "build", "summary": "Write the length of each part before it.", "link": "plan.md#keys" },
      "asBuilt": { "state": "in-progress", "summary": "The first form lacked the length of the last part." } },
    { "id": "rebuild", "group": "Code", "name": "Making the index again", "system": "vault-index", "where": "`index.rebuild()`",
      "gap": { "kind": "missing", "summary": "A lost index cannot be made again." }, "options": [],
      "verdict": { "kind": "build", "summary": "Read the file once and write the index beside it." }, "asBuilt": { "state": "in-progress" } },
    { "id": "index-tests", "group": "Tests", "name": "Tests of the index", "system": "vault-index",
      "gap": { "kind": "untested", "summary": "Nothing finds a record by its key." }, "options": [],
      "verdict": { "kind": "build", "summary": "Find every record of a file by its key." }, "asBuilt": { "state": "pending" } },
    { "id": "index-guide", "group": "Documents", "name": "The guide to the index", "system": "vault-index",
      "gap": { "kind": "missing", "summary": "Nothing says where the index stands." }, "options": [],
      "verdict": { "kind": "build", "summary": "Say where it stands and how it is made again." }, "asBuilt": { "state": "pending" } },
    { "id": "index-release", "group": "Release", "name": "The next version", "system": "vault-index",
      "gap": { "kind": "due", "summary": "The index is new." }, "options": [],
      "verdict": { "kind": "build", "summary": "It goes out with the vault." }, "asBuilt": { "state": "pending" } }
  ],
  "wip": {
    "step": "remediation", "since": "2027-03-12T07:40:00Z", "updated": "2027-03-12T08:00:00Z",
    "detail": "Resolution of the findings in `index.rebuild()`, after PR #52; the key form follows #11 and other-owner/example-lib#5.",
    "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": ["key-form.built", "rebuild.built"],
    "qa": [{ "pass": 1, "verdict": "changes-requested", "date": "2027-03-12", "at": "2027-03-12T07:40:00Z", "route": "re-plan-then-remediation", "findings": { "documentation": 1, "test": 0, "code": 2 }, "severity": { "minor": 1, "other": 2 }, "report": "build/reports/index/index.html" }],
    "qaMax": 3,
    "remediation": { "pass": 1, "route": "re-plan-then-remediation", "steps": [
      { "id": "plan-again", "name": "Plan re-pass for Quality Review 1's findings", "state": "done", "started": "2027-03-12T07:44:00Z", "finished": "2027-03-12T07:48:00Z", "report": "The form of a key is planned anew.", "reopened": "The last part needs its length too.",
        "rounds": [{ "started": "2027-03-12T07:40:00Z", "finished": "2027-03-12T07:44:00Z", "report": "The last part was left out." }] },
      { "id": "fixes", "name": "Fixes", "state": "current", "started": "2027-03-12T07:48:00Z" },
      { "id": "review", "name": "Quality Review 2, of at most 3", "state": "todo" }
    ] },
    "open": [{ "text": "The form of a key waits for other-owner/example-lib#5.", "raised": "quality review 1", "ref": "plan.md#keys" }],
    "event": { "name": "qa-pass", "at": "2027-03-12T07:40:00Z", "note": "Quality Review 1: changes requested" },
    "history": {
      "plan": [{ "since": "2027-02-25T09:00:00Z", "ended": "2027-02-25T11:00:00Z", "endedBy": "plan-accepted", "to": "branch" }],
      "implementation": [{ "since": "2027-02-26T09:30:00Z", "ended": "2027-02-26T11:00:00Z", "endedBy": "qa-pass", "to": "qa",
        "stages": [
          { "id": "S1", "name": "The key", "state": "done", "rows": ["key-form"], "started": "2027-02-26T09:30:00Z", "finished": "2027-02-26T10:10:00Z", "report": "A key is written and read." },
          { "id": "S2", "name": "The index", "state": "done", "rows": ["rebuild", "index-tests"], "started": "2027-02-26T10:10:00Z", "finished": "2027-02-26T11:00:00Z", "report": "The index is made again from the file." }
        ] }],
      "qa": [{ "since": "2027-03-12T07:00:00Z", "ended": "2027-03-12T07:40:00Z", "endedBy": "qa-pass", "to": "remediation",
        "qa": [{ "pass": 1, "verdict": "changes-requested", "at": "2027-03-12T07:40:00Z", "route": "re-plan-then-remediation", "findings": { "documentation": 1, "test": 0, "code": 2 }, "severity": { "minor": 1, "other": 2 } }] }]
    },
    "blockers": {
      "waitsOn": [
        { "issue": 11, "state": "CLOSED", "stateReason": "COMPLETED", "build": "clear", "locality": "local-repository" },
        { "issue": 5, "repo": "other-owner/example-lib", "state": "OPEN", "build": "blocking", "locality": "local-organization" },
        { "issue": 3, "repo": "parent-owner/example-base", "state": "OPEN", "build": "blocking", "locality": "local-parent-org" }
      ],
      "blocks": [{ "issue": 14, "state": "OPEN" }]
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `wip.steps` | a small fix's line, with no Interview and no Research |
| `wip.detail` | a sentence that names code, a pull request, an issue of this repository and one of another |
| `wip.qa` | findings counted by their weight and by their kind, with a test report |
| `wip.remediation` | a Resolution: its first stage done in its second round, with the first round and the reason it ran again; the second at work; the next review to come |
| `wip.open` | a point raised during a review, not resolved, with its reference |
| `blockers.waitsOn` | three: closed and clear, in this repository; open and blocking, in another of the same organization; open and blocking, in the parent organization |
| `blockers.blocks`, `issueBoards` | an issue held up, whose board opens |
| `history.plan` | a visit with no stage of its own |
| `history` | nothing for Branch, which the board's own `branch` tells |
| `rows` | a verdict with a link to its section; Rows in progress and pending; one with an as-built `summary` and no statement |

**What board 6 must show:**

- the header `building`, `part of` with `#10`, `branch` `feat/issue-12-index`, `as built` `— · not landed`; the system
  `index`, which opens its page through `links.pages`;
- the Pill `Work in progress` with the FullPulse, `step Resolution`, and ten steps with `Resolution` current;
- `depends on` with `#11` (`clear`, `repo`), which opens its board, `example-lib#5` (`blocking`, `organization`) and
  `example-base#3` (`blocking`, `parent organization`); `blocks · enables` with `blocks` for `#14`, which opens its
  board;
- Quality Review 1 `changes requested`, `3 findings (1 minor, 2 other; 1 documentation, 2 code)`, with no word on a fix
  in place; `of at most 3`;
- the first Tab `Now: Resolution`: the Chip `Now` with the FullPulse beside the latest report, in which
  `index.rebuild()` stands as code and `PR #52`, `#11` and `example-lib#5` as references;
  `Answering Quality Review 1 · changes requested`;
  `Route: a Resolution: a plan re-pass, then the fixes, then the next review.`; the review's block with its test report;
  the stages `Plan re-pass for Quality Review 1's findings, round 2 · done`, with `Reopened` and `Round 1`,
  `Fixes · in progress`, open with the FullPulse, and `Quality Review 2, of at most 3 · to come`; `1 open point`,
  `raised during Quality Review 1`, with its reference; the facts `last event` `qa-pass`, `since`, `next`
  `Quality Review: the next review` and `deviations` `0 recorded`;
- the Tabs Sizing, read back, with `Sized` and its moment; Plan, one visit whose StepBar has `plan writing` and
  `plan accepted` both done; Branch, read back, ``The branch: `feat/issue-12-index`.``; Implementation with its two
  stages; Quality Review with the one review;
- the groups Code 2, Tests 1, Documents 1 and Release 1; two As built Cells in progress, each with the FullPulse; three
  pending, `Not built yet.`;
- the Timeline Tile `4 h 30 min`; Resolution `20 min so far`, its end `as of` the last update;
  `not summed: Sizing (a bound not recorded)`, `no record of: Branch`;
- the Tiles: 5 Rows; 2 options, `1 accepted · 1 declined`; `5`, `build · 0 left for later`; `0 / 5` with
  `2 in progress · 3 pending`; one Quality Review, the slot `other findings` and two not used; the Tracer of the Rows
  `Sizing · —`, and `Research · not yet` in the place of the options' one.

**Board 7, `13-writing`**: an issue whose run waits for an answer in the middle of a fix.

Its data, as a value (the file is the same value as two-space JSON, 5,973 bytes with its final line feed):

<details><summary>Board 7, <code>other-owner/!.example-boards/docs/plans/10-vault/13-writing/plan.json</code></summary>

```json
{
  "$comment": "A made-up board whose run waits on a question in the middle of a fix.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 13, "slug": "13-writing",
  "folder": "docs/plans/10-vault/13-writing", "kind": "issue", "status": "building", "branch": "feat/issue-13-writing",
  "title": "Vault: writing", "issueTitle": "Write records in the order they come",
  "function": "Writes records to a vault's file, each once and in their order.",
  "sized": "2027-02-25T13:00:00Z",
  "parent": { "issue": 10, "board": "../dashboard.html" },
  "baseline": { "ref": "feat/issue-10-vault", "sha": "3c4d5e6", "date": "2027-02-25" },
  "systems": [{ "slug": "vault", "name": "Vault", "top": "Vault", "slot": 1, "status": "built" }],
  "links": { "boards": { "vault": "../../../dashboards/vault/dashboard.html" }, "pages": {} },
  "issueBoards": { "12": "../12-index/dashboard.html" },
  "rows": [
    { "id": "append", "group": "Code", "name": "Adding a record", "system": "vault", "where": "`vault/write`",
      "gap": { "kind": "missing", "summary": "Nothing writes a record yet." }, "options": [],
      "verdict": { "kind": "build", "summary": "Add each record at the end of the file." }, "asBuilt": { "state": "in-progress", "summary": "Records are added at the end." } },
    { "id": "order", "group": "Code", "name": "The order of records", "system": "vault", "where": "`vault/write`",
      "gap": { "kind": "missing", "summary": "Two records of one second have no order." }, "options": [],
      "verdict": { "kind": "build", "summary": "Keep the order the records came in." }, "asBuilt": { "state": "in-progress" } },
    { "id": "write-tests", "group": "Tests", "name": "Tests of writing", "system": "vault",
      "gap": { "kind": "untested", "summary": "Nothing holds the order." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write two records and read them back." }, "asBuilt": { "state": "in-progress" } },
    { "id": "write-guide", "group": "Documents", "name": "The guide to writing", "system": "vault",
      "gap": { "kind": "missing", "summary": "The order is written down nowhere." }, "options": [],
      "verdict": { "kind": "build", "summary": "Say which order records keep." }, "asBuilt": { "state": "in-progress" } }
  ],
  "wip": {
    "step": "halted", "resume": "remediation", "since": "2027-02-26T11:20:00Z", "updated": "2027-03-11T09:00:00Z",
    "detail": "Two records written in one second have no order yet.", "waitingOn": "Which of two record orders to keep.",
    "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": ["append.built", "order.built", "write-tests.built", "write-guide.built"],
    "asked": [
      { "step": "remediation", "text": "May the fix change the first line of the file?", "options": [], "answer": "Yes: nothing reads it yet.", "asked": "2027-02-26T11:20:00Z", "answered": "2027-03-11T09:00:00Z" },
      { "step": "remediation", "text": "Which order do two records of one second keep?", "options": ["The order they were written in.", "The order of their keys."], "answer": null, "asked": "2027-02-26T11:20:00Z", "answered": null }
    ],
    "qa": [{ "pass": 1, "verdict": "changes-requested", "date": "2027-02-26", "route": "on-the-spot", "findings": { "documentation": 0, "test": 1, "code": 1 }, "severity": { "minor": 2, "other": 0 }, "note": "No test holds the order of two records of one second." }],
    "qaMax": 3,
    "remediation": { "pass": 1, "route": "on-the-spot", "steps": [
      { "id": "fixes", "name": "Minor fixes for Quality Review 1, made on the spot", "state": "current", "started": "2027-02-26T11:05:00Z" },
      { "id": "documents", "name": "The Document step", "state": "todo" }
    ] },
    "event": { "name": "halted", "at": "2027-02-26T11:20:00Z" },
    "waits": [{ "step": "remediation", "since": "2027-02-26T11:20:00Z", "ended": null, "by": "halted" }],
    "history": {
      "implementation": [
        { "since": "2027-02-26T10:00:00Z", "ended": "2027-02-26T10:30:00Z", "endedBy": "qa-pass", "to": "qa", "detail": "Every record is written once.",
          "stages": [{ "id": "S1", "name": "Writing", "state": "done", "rows": ["append", "order", "write-tests", "write-guide"], "started": "2027-02-26T10:00:00Z", "finished": "2027-02-26T10:30:00Z", "report": "Records are written and read back." }] }
      ]
    },
    "blockers": { "waitsOn": [{ "issue": 12, "state": "OPEN", "build": "blocking" }], "blocks": [] }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `wip.step`, `wip.resume`, `wip.waits` | halted, to go on at the fix; the wait still open |
| `wip.waitingOn`, `wip.detail` | both given: what it waits on, and the latest report |
| `wip.asked` | two questions put at that step: one answered; one not, with two options |
| `wip.qa` | a review known by its day alone, with a note, its findings minor and fixed on the spot |
| `wip.remediation` | its first stage at work, its second to come |
| `wip.current` | the As built Cells of all four Rows |
| `history` | one visit to Implementation, with a report and a stage of four Rows; nothing for Sizing, Plan, Branch or Quality Review |
| `links.boards` | a system's state board |
| `blockers.waitsOn` | a dependency with no locality of its own |

**What board 7 must show:**

- the Pill `Waiting on you` with the Ring and no FullPulse, `step Correction`; the line `Waiting on you:` with
  `Which of two record orders to keep.`;
- the first Tab `Now: Waiting on you (Correction)`: the latest report beside the Chip `Now`, which carries the Ring;
  `Asked at the halt: 0 of 1 question answered · 1 waiting`, that question with its two options, the answered one not
  drawn; `Answering Quality Review 1 · changes requested`; `Route: fixed on the spot, no additional review.`; the stages
  `Minor fixes for Quality Review 1, made on the spot · in progress`, open with the Ring, and
  `The Document step · to come`; the facts `last event` `halted`, `waiting since`, `next`
  `Document (no additional review)` and `deviations` `0 recorded`;
- Quality Review 1 `changes requested`, `fixing`, `2 findings (2 minor; 1 test, 1 code)`; `depends on` `#12`, `blocking`
  and `repo`, which opens its board;
- the Tabs Sizing, read back, with `Sized`; Plan, `The history records nothing for this step.`; Branch, read back;
  Implementation, one visit with `1 of 1 stage done`, its stage `Touched 4 Rows`, all in progress; Quality Review, read
  back: the review's block with its day and its note;
- four As built Cells in progress, each with the Ring alone; the system `Vault`, which opens its state board;
- the Timeline Tile `30 min`: Quality Review 1 from the end of the Implementation to `—`, Correction from `—` to the
  moment the question was put; `not summed: Sizing, Quality Review 1, Correction (a bound not recorded)`;
  `no record of: Plan, Branch`; no lede, as no visit runs;
- the Tiles: 4 Rows; no option, `none yet`; `4`, `build · 0 left for later`; `0 / 4` with `4 in progress`; one Quality
  Review, the slot `minor findings only` and two not used.

**Board 8, `14-compaction`**: an issue whose board was laid from its tracking issue's documents, before its run.

Its data, as a value (the file is the same value as two-space JSON, 3,029 bytes with its final line feed):

<details><summary>Board 8, <code>other-owner/!.example-boards/docs/plans/10-vault/14-compaction/plan.json</code></summary>

```json
{
  "$comment": "A made-up board laid ahead of its run, from its tracking issue's documents.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 14, "slug": "14-compaction",
  "folder": "docs/plans/10-vault/14-compaction", "kind": "issue", "status": "planned", "branch": null,
  "title": "Vault: compaction", "issueTitle": "Take out the records a newer one replaces",
  "function": "Takes replaced records out of a vault, so that its file stops growing.",
  "parent": { "issue": 10, "title": "Vault: keep every record once", "board": "../dashboard.html" },
  "baseline": { "ref": "feat/issue-10-vault", "sha": "4d5e6f7", "date": "2027-03-10" }, "asBuilt": null,
  "systems": [
    { "slug": "old-importer", "name": "Old importer", "top": "Old importer", "slot": 3, "status": "archived", "page": "docs/dashboards/old-importer/index.html" }
  ],
  "issueBoards": { "12": "../12-index/dashboard.html" },
  "rows": [
    { "id": "replaced-records", "group": "Code", "name": "Replaced records", "system": "old-importer", "where": "`vault/compact`",
      "gap": { "kind": "missing", "summary": "A record that a newer one replaces stays in the file for good.", "evidence": ["`vault/records.txt` grows by a line at every change."], "link": "../architecture.md#4-compaction" },
      "options": [
        { "id": "when-asked", "name": "Take them out when asked", "summary": "One call reads the file and writes it anew.", "verdict": "accepted", "why": "A write stays as fast as it is." },
        { "id": "at-every-write", "name": "Take them out at every write", "summary": "Each write drops what it replaces.", "verdict": "declined", "why": "Every write would read the whole file." }
      ],
      "verdict": null, "asBuilt": { "state": "pending" } },
    { "id": "read-order", "group": "Tests", "name": "The order records are read in", "system": null, "where": "`vault/compact.test`",
      "gap": { "kind": "untested", "summary": "Nothing says that the order stays the same.", "evidence": [] },
      "options": [], "verdict": null, "asBuilt": null }
  ],
  "wip": {
    "step": null, "since": null, "updated": "2027-03-10T09:00:00Z", "detail": "", "current": [], "qa": [], "qaMax": 3,
    "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "blockers": { "waitsOn": [{ "issue": 12, "state": "OPEN", "build": "blocking" }], "blocks": [] }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `status`, `wip.step` | planned, and no step: not started |
| `wip.steps` | the twelve steps of a feature |
| `wip.detail` | an empty text, which says nothing |
| `parent` | its tracking issue, with a title and a board |
| `branch`, `asBuilt` | `null` |
| `systems[0]` | archived; opened by its own `page`, as the board has no `links` |
| `rows[0]` `replaced-records` | options weighed and no verdict written; a gap's `link` that leads out of the board's folder |
| `rows[1]` `read-order` | no system, no option, no evidence, `asBuilt` `null` |
| `blockers.waitsOn` | a dependency with no locality of its own |

**What board 8 must show:**

- in the header `planned · nothing built`; the system `Old importer · ⊟ archived`, which opens its page; `part of` with
  `#10`, which opens that issue's board; no fact `branch`; `baseline` `feat/issue-10-vault`, `4d5e6f7` and the day;
  `as built` `— · not landed`;
- the Pill `Not started` with no mark, `updated` and its moment, no `step` and no `since`; twelve steps, every one to
  come; `depends on` with `#12`, `blocking` and `repo`, which opens its board;
  `Its board was laid from #10's documents; its run starts when it is sized.`; no Tabs under the StepBar, and no detail;
- the groups Code 1 and Tests 1; the Tag `⊟ archived` in the first Row's first Cell, `no system recorded` in the
  second's; `1 evidence` and `0 evidence`; the fact `research` with `../architecture.md#4-compaction`, which opens the
  file above the board's folder; the options `accepted` and `declined`; `0 options` with `Not yet written.`; both
  verdicts `Not yet written.` with `0 steps · 0 tests · 0 risks` and no Tag; both Rows `pending`, `Not built yet.`;
  `not landed` under the head `As built`;
- in the inspector `Evidence at 4d5e6f7`, `2 · Considered` and `No options recorded yet.` for the second Row,
  `Weighed against` in both options' entries;
- the Timeline Tile `—` with `no step recorded`: no line, no bar, and no lede;
- the Tiles: 2 Rows, `2 groups: Code, Tests`; 2 options, `1 accepted · 1 declined`; `0`, `of 2 · none written yet`;
  `0 / 2` with `2 pending`; `0`, `of at most 3 · no Quality Review yet`, its three slots not used; and in the place of
  the five Tracers `Sizing + Research · not yet`, `Research · not yet`, `Plan · not yet`,
  `Branch + Implementation · not yet` and `Quality Review + Correction · not yet`, with no Tracers' Legend;
- the systems' Legend with its entry for an archived system and its words for what has no system's colour.

**Board 9, `15-export`**: an escalated issue whose steps kept no record of their own.

Its data, as a value (the file is the same value as two-space JSON, 4,217 bytes with its final line feed):

<details><summary>Board 9, <code>other-owner/!.example-boards/docs/plans/10-vault/15-export/plan.json</code></summary>

```json
{
  "$comment": "A made-up board whose run was escalated while a review ran, and whose steps kept no record of their own.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 15, "slug": "15-export",
  "folder": "docs/plans/10-vault/15-export", "kind": "issue", "status": "building", "branch": "feat/issue-15-export",
  "title": "Vault: export", "issueTitle": "Write a vault out as plain text",
  "function": "Writes every record of a vault to a text file.",
  "parent": { "issue": 10, "board": "../dashboard.html" },
  "baseline": { "ref": "feat/issue-10-vault", "sha": "4d5e6f7", "date": "2027-03-10T15:00:00Z" },
  "systems": [{ "slug": "site", "name": "Site", "top": "Site", "slot": 14, "status": "built" }],
  "trail": [
    { "date": "2027-03-10T15:10:00Z", "label": "Run started" },
    { "date": "2027-03-10T17:30:00Z", "label": "Plan accepted", "ref": "plan.md" },
    { "date": "2027-03-11T08:00:00Z", "label": "Branch cut: `feat/issue-15-export`" },
    { "date": "2027-03-11T14:00:00Z", "label": "S1 done", "ref": "5e6f7a8" }
  ],
  "documents": [{ "label": "The plan", "path": "plan.md" }],
  "rows": [
    { "id": "export-file", "group": "Code", "name": "The exported file", "system": "site", "where": "`export/`",
      "gap": { "kind": "missing", "summary": "No tool but this one can read a vault." },
      "options": [{ "id": "plain-text", "name": "Plain text, a line per record", "verdict": "accepted", "why": "Every tool reads it." }],
      "verdict": { "kind": "build", "summary": "Write a line per record, in the order they are read.", "steps": [{ "id": "1", "what": "Write the file", "files": ["export/src/main/Export.txt"] }], "tests": ["The file holds every record."], "risks": [], "link": "plan.md" },
      "asBuilt": { "state": "as-planned", "summary": "The file is written as planned.", "commits": ["5e6f7a8"] } },
    { "id": "export-guide", "group": "Documents", "name": "A guide to the file", "system": "site",
      "gap": { "kind": "missing", "summary": "Nothing tells how to read the file." },
      "options": [{ "id": "later", "name": "Write it once the form is settled", "verdict": "deferred", "why": "The form may still change." }],
      "verdict": { "kind": "leave", "summary": "It waits for the form." }, "asBuilt": { "state": "pending" } }
  ],
  "wip": {
    "step": "escalated", "last": "qa", "since": "2027-03-11T16:20:00Z", "updated": "2027-03-11T16:20:00Z",
    "detail": "Other tools need a form of their own, which no unit of the vault covers.", "waitingOn": "Whether a second form belongs to this issue.",
    "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": ["built"], "qa": [{ "pass": 1, "verdict": "running" }], "qaMax": 3,
    "stages": [{ "id": "S1", "name": "The file", "state": "done", "rows": ["export-file"], "started": "2027-03-11T09:00:00Z", "finished": "2027-03-11T14:00:00Z", "report": "The file is written and its test passes." }],
    "event": { "name": "escalated", "at": "2027-03-11T16:20:00Z" },
    "waits": [{ "step": "qa", "since": "2027-03-11T16:20:00Z", "ended": null, "by": "escalated" }],
    "blockers": { "waitsOn": [], "blocks": [] }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `wip.step`, `wip.last` | escalated from its Quality Review, by the older field alone, with no `resume` |
| `wip.waitingOn`, `wip.detail` | both given: an escalation shows the detail alone |
| `wip.current` | the column `built` at work, no Row named |
| `wip.qa` | a review recorded as running |
| `wip.stages` | the run's own stages, still there after its Implementation |
| `trail` | four lines that tell Sizing, Plan, Branch and Implementation, one with a commit; there is no `history` |
| `rows[0]` `export-file` | the older form of a verdict and of an as-built record: a `summary` and no statement, with a step, its file, a test and a link |
| `rows[1]` `export-guide` | left for later, its one option deferred and still open |
| `systems[0]` | a system that opens nothing |

**What board 9 must show:**

- the Pill `Escalated` with the Ring and no FullPulse, `step Quality Review`;
  `Escalated: the run waits while the issue's scope is re-decided.` in the tone serious; what it waits on nowhere;
- the first Tab `Now: Escalated (Quality Review)`: the report beside the Chip `Now`, which carries the Ring;
  `Quality Review 1 running · at most 3 reviews`; the review's block, `in progress`; the facts `last event` `escalated`,
  `waiting since`, and `next` `Document, or a Correction or Resolution if the review requests changes`;
- four finished steps, each read back with `reconstructed from the history`: Sizing with the line `Run started`; Plan
  with `Plan accepted` and `plan.md`, which opens the plan; Branch with ``The branch: `feat/issue-15-export`.`` and its
  line; Implementation with `The stages as the board holds them now`, the stage `S1 · The file · done` and the line
  `S1 done` with its commit;
- on the head Cell `As built` the Ring alone, and on no Cell of a Row; the option `deferred`, drawn as planned; the
  kinds `build` and `leave as is`; the verdict's `1 step · 1 test · 0 risks`; `export-file` `as planned` with
  `1 commit`, `export-guide` `pending`;
- the Timeline Tile `—` with five lines, no bar and no lede: Quality Review 1 from `—` to 16:20 on 11 March 2027;
  `not summed: Sizing, Plan, Branch, Implementation, Quality Review 1 (a bound not recorded)`;
- the Tiles: 2 Rows; 2 options, `1 accepted · 1 deferred`; `1`, `build · 1 left for later`; `1 / 1` with
  `1 as planned · 1 left for later`; one Quality Review, the slot `running` and two not used; the Tracers `Sizing · —`,
  `Plan · —`, `Branch + Implementation · —` and `Quality Review · —`, with their entry in the Legend, and
  `Research · not yet`.

**Board 10, `16-old-format`**: an issue whose run was cancelled.

Its data, as a value (the file is the same value as two-space JSON, 3,262 bytes with its final line feed):

<details><summary>Board 10, <code>other-owner/!.example-boards/docs/plans/10-vault/16-old-format/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of a run that was cancelled while a review ran.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 16, "slug": "16-old-format",
  "folder": "docs/plans/10-vault/16-old-format", "kind": "issue", "status": "abandoned", "branch": "feat/issue-16-old-format",
  "title": "Vault: the old importer's format", "issueTitle": "Read what the old importer wrote",
  "function": "Reads a file of the old importer into a vault.",
  "parent": { "issue": 10, "board": "../dashboard.html" },
  "baseline": { "ref": "main", "sha": "1b2c3d4", "date": "2027-01-28" },
  "systems": [{ "slug": "old-importer", "name": "Old importer", "top": "Old importer", "slot": 3, "status": "archived" }],
  "rows": [
    { "id": "old-records", "group": "Code", "name": "Records of the old form", "system": "old-importer",
      "gap": { "kind": "missing", "summary": "A vault cannot read the old form." },
      "options": [{ "id": "reader", "name": "A reader of its own", "verdict": "accepted", "why": "The two forms share nothing." }],
      "verdict": { "kind": "build", "summary": "Read the old form line by line." },
      "asBuilt": { "state": "dropped", "summary": "Not built: nothing writes the old form any more." } },
    { "id": "old-dates", "group": "Code", "name": "Dates with no zone", "system": "old-importer",
      "gap": { "kind": "unclear", "summary": "The old dates name no zone." },
      "options": [], "verdict": { "kind": "build", "summary": "Read them in the zone of the file." },
      "asBuilt": { "state": "dropped", "summary": "Not built, with the reader." } }
  ],
  "wip": {
    "step": "cancelled", "since": "2027-01-29T11:20:00Z", "updated": "2027-01-29T11:20:00Z",
    "detail": "The old importer is archived, so nothing is left to read.",
    "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": [], "qa": [{ "pass": 1, "verdict": "running" }], "qaMax": null,
    "event": { "name": "cancelled", "at": "2027-01-29T11:20:00Z" },
    "history": {
      "plan": [{ "since": "2027-01-29T09:40:00Z", "ended": "2027-01-29T09:10:00Z", "endedBy": "plan-accepted", "to": "branch" }],
      "implementation": [
        { "since": "2027-01-29T10:00:00Z", "ended": "2027-01-29T11:00:00Z", "endedBy": "qa-pass", "to": "qa",
          "stages": [{ "id": "S1", "name": "The reader", "state": "done", "rows": ["old-records", "old-dates"], "finished": "2027-01-29T10:55:00Z" }] }
      ]
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `status`, `wip.step` | abandoned; cancelled |
| `wip.qa`, `wip.qaMax` | a review still recorded as running; no most given |
| `history.plan` | a visit whose end lies before its start |
| `history.implementation` | a stage with its end and no start |
| `rows` | both dropped; one with no option |
| `systems[0]` | archived, and it opens nothing |
| `wip` | no `blockers` |

**What board 10 must show:**

- in the header `abandoned`; `branch` `feat/issue-16-old-format`; `as built` `— · not landed`;
- the Pill `Cancelled` with no mark, `since` and `updated`; the detail
  `The old importer is archived, so nothing is left to read.`; no StepBar and no Tabs; `Quality Review 1` with
  `no verdict recorded`, and no most;
- two As built Cells `dropped`, no Cell marked; one option `accepted`, and `Not yet written.` in the Considered Cell of
  the other Row;
- the Timeline Tile `1 h`: Plan with both its bounds and `—`; Implementation `1 h`; Quality Review 1 from the end of the
  Implementation to `—`; `not summed: Quality Review 1 (a bound not recorded)`,
  `not summed: Plan (bounds out of order)`, `no record of: Sizing, Branch, Correction, Document, Landing, Merge`; no
  lede;
- the Tiles: 2 Rows, `1 group: Code`; 1 option, `1 accepted`; `2`, `build · 0 left for later`; `0 / 0` with `2 dropped`;
  one Quality Review, the slot `no verdict recorded` and two not used; the Tracers `Plan · —`, `Implementation · 1 h`
  and `Quality Review · —`.

**Board 11, `17-read-twice`**: a fix to another issue, its verdicts being written and its plan checked for the second
time.

Its data, as a value (the file is the same value as two-space JSON, 10,499 bytes with its final line feed):

<details><summary>Board 11, <code>other-owner/!.example-boards/docs/plans/17-read-twice/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of a fix whose plan is being checked for the second time.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 17, "slug": "17-read-twice",
  "folder": "docs/plans/17-read-twice", "kind": "issue", "status": "planned", "branch": "fix/issue-17-read-twice",
  "title": "Fix: a record read twice", "issueTitle": "A record is read twice when its file grows",
  "function": "Reads every record of a file once, however often the file grows.",
  "sized": "2027-03-11T06:30:00Z",
  "fixOf": { "issue": 11, "title": "Vault: the record's form", "board": "../10-vault/11-record-form/dashboard.html" },
  "baseline": { "ref": "main", "sha": "8a9b0c1", "date": "2027-03-11" }, "asBuilt": null,
  "systems": [],
  "milestones": [
    { "column": "gap", "label": "The cause found", "date": "2027-03-11T09:00:00Z", "ref": "research/read-path.md" },
    { "column": "considered", "label": "Research complete", "date": "2027-03-11T13:00:00Z" }
  ],
  "trail": [{ "date": "2027-03-01", "label": "Issue filed", "ref": "#17" }],
  "documents": [{ "label": "The plan", "path": "plan.md" }, { "label": "What was found", "path": "research/README.md" }],
  "rows": [
    { "id": "read-once", "group": "Code", "name": "Where reading goes on", "where": "`Reader.next()`",
      "gap": { "kind": "wrong", "summary": "Reading starts again at the last record, not after it.", "evidence": ["The last record of `a.log` is read again when the file grows."] },
      "options": [
        { "id": "after-the-record", "name": "Go on after the last record", "verdict": "accepted", "why": "Its length is known." },
        { "id": "skip-alike", "name": "Leave out a record read before", "verdict": "declined", "why": "Two records may be alike." }
      ],
      "verdict": { "kind": "build", "statements": [{ "text": "Go on after the last record read.", "ref": "plan.md#where-reading-goes-on" }] },
      "asBuilt": { "state": "pending" } },
    { "id": "read-mark", "group": "Code", "name": "The mark of what was read", "where": "`Reader.mark`",
      "gap": { "kind": "unclear", "summary": "The mark says where a record begins." },
      "options": [{ "id": "end-of-record", "name": "Mark where a record ends", "verdict": "accepted", "why": "Nothing is worked out twice." }],
      "verdict": { "kind": "build", "statements": [{ "text": "Mark where the last record ends.", "ref": "plan.md#the-mark" }] },
      "asBuilt": { "state": "pending" } },
    { "id": "keep-mark", "group": "Code", "name": "The mark after a stop", "where": "`Reader.close()`",
      "gap": { "kind": "missing", "summary": "The mark is lost when the reader stops." },
      "options": [{ "id": "beside-the-file", "name": "Write the mark beside the file", "verdict": "accepted", "why": "The next reader finds it." }],
      "verdict": { "kind": "build", "statements": [{ "text": "Write the mark when the reader stops.", "ref": "plan.md#the-mark" }] },
      "asBuilt": { "state": "pending" } },
    { "id": "reader-tests", "group": "Tests", "name": "Tests of a file that grows",
      "gap": { "kind": "untested", "summary": "No test lets a file grow." }, "options": [], "asBuilt": { "state": "pending" } },
    { "id": "count-tests", "group": "Tests", "name": "Tests of the count",
      "gap": { "kind": "untested", "summary": "Nothing counts the records read." }, "options": [], "asBuilt": { "state": "pending" } },
    { "id": "guide", "group": "Documents", "name": "The guide to reading",
      "gap": { "kind": "stale", "summary": "It says that a file never grows." }, "options": [], "asBuilt": { "state": "pending" } },
    { "id": "version", "group": "Release", "name": "The next version",
      "gap": { "kind": "due", "summary": "The fix has to reach its readers." }, "options": [], "asBuilt": { "state": "pending" } },
    { "id": "old-reader", "group": "Left for later", "name": "The older reader",
      "gap": { "kind": "duplicated", "summary": "It reads a record twice too." }, "options": [], "asBuilt": { "state": "pending" } }
  ],
  "wip": {
    "step": "plan", "since": "2027-03-11T13:00:00Z", "updated": "2027-03-12T08:12:00Z",
    "detail": "The mark is written when the reader stops; three Rows have their verdicts.",
    "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": ["considered", "verdict"],
    "qa": [], "qaMax": 3,
    "research": { "phase": "complete", "drafted": 3, "since": { "planning": "2027-03-11T07:10:00Z", "research": "2027-03-11T08:00:00Z", "verification": "2027-03-11T11:30:00Z", "complete": "2027-03-11T13:00:00Z" } },
    "questions": [
      { "question": "read-path", "rows": ["read-once", "read-mark"], "findings": "research/read-path.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T09:00:00Z" },
      { "question": "kept-mark", "rows": ["keep-mark"], "findings": "research/kept-mark.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T10:20:00Z" },
      { "question": "other-readers", "rows": [], "findings": "research/other-readers.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T11:30:00Z" }
    ],
    "plan": { "state": "writing", "stages": [
      { "id": "write", "state": "done", "started": "2027-03-11T16:00:00Z", "finished": "2027-03-11T17:10:00Z", "report": "The mark is written when the reader stops.", "reopened": "The plan lost the mark when the reader stops.",
        "rounds": [{ "started": "2027-03-11T13:00:00Z", "finished": "2027-03-11T15:20:00Z", "report": "Reading goes on after the last record." }] },
      { "id": "check", "state": "current", "started": "2027-03-11T17:10:00Z",
        "rounds": [{ "started": "2027-03-11T15:20:00Z", "finished": "2027-03-11T16:00:00Z", "report": "A reader that stops loses its mark.", "result": "sent back" }] },
      { "id": "consequences", "state": "todo" },
      { "id": "report", "state": "todo" }
    ] },
    "event": { "name": "plan-stage", "at": "2027-03-11T17:10:00Z", "note": "check/accept, round 2" },
    "history": {
      "sizing": [{ "since": "2027-03-11T06:10:00Z", "ended": "2027-03-11T06:30:00Z", "endedBy": "sized", "to": "interview", "detail": "A fix to what #11 built." }],
      "interview": [{ "since": "2027-03-11T06:30:00Z", "ended": "2027-03-11T07:10:00Z", "endedBy": "research-planning", "to": "research",
        "interview": [{ "text": "May a file grow while it is read?", "options": ["Yes.", "No."], "answer": "Yes.", "asked": "2027-03-11T06:35:00Z", "answered": "2027-03-11T07:05:00Z" }] }],
      "research": [{ "since": "2027-03-11T07:10:00Z", "ended": "2027-03-11T13:00:00Z", "endedBy": "research-complete", "to": "plan",
        "research": { "phase": "complete", "drafted": 3, "since": { "planning": "2027-03-11T07:10:00Z", "research": "2027-03-11T08:00:00Z", "verification": "2027-03-11T11:30:00Z", "complete": "2027-03-11T13:00:00Z" } },
        "questions": [
          { "question": "read-path", "rows": ["read-once", "read-mark"], "findings": "research/read-path.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T09:00:00Z" },
          { "question": "kept-mark", "rows": ["keep-mark"], "findings": "research/kept-mark.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T10:20:00Z" },
          { "question": "other-readers", "rows": [], "findings": "research/other-readers.md", "state": "complete", "started": "2027-03-11T08:00:00Z", "returned": "2027-03-11T11:30:00Z" }
        ] }]
    },
    "blockers": { "waitsOn": [], "blocks": [] }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `fixOf` | the issue it fixes, whose board opens |
| `systems` | none |
| `sized`, `history.sizing` | both: the visit stands, and what else the board holds of Sizing is not read back |
| `milestones` | two, of the Gap and the Considered column, one with its reference |
| `trail` | one line that belongs to no step, `Issue filed`, which nothing draws |
| `wip.current` | two columns at work, no Row named |
| `wip.plan` | four plan stages: `write` done in its second round, with the reason it ran again; `check` at work in its second, its first `sent back`; two to come |
| `wip.questions` | three, each complete; one that bears on no Row |
| `rows[0]` to `rows[2]` | a verdict of one statement each, two of them resting on one section, none with an excerpt |
| `rows[3]` to `rows[7]` | no verdict and no option |
| `history` | Sizing, Interview and Research as recorded visits |

**What board 11 must show:**

- in the header `planned · nothing built`; `fix to` with `#11`, which opens its board; no fact `system` and no
  `part of`; `branch` `fix/issue-17-read-twice`;
- the Pill `Work in progress` with the FullPulse, `step Plan`; `research` `3 of 3 returned`;
- the first Tab `Now: Plan`: the latest report; `Plan stage 2 of 4: check/accept, round 2 · 1 done`; the four stages
  `1 · write, round 2 · done · after round 1`, with `Reopened` and its reason, then `Round 1`;
  `2 · check/accept, round 2 · in progress · after round 1, sent back`, open with the FullPulse;
  `3 · write consequences · to come`; `4 · report · to come`; `3 of 8 verdicts written`; `Still to write: Tests of a
  file that grows, Tests of the count, The guide to reading, The next version, The older reader.`; the facts
  `last event` `plan-stage`, `since`, `next` `Branch` and `plan` `plan.md`;
- the Tabs Sizing, `Sized: the run starts at Interview.`; Interview, `1 of 1 question answered`; Research, its three
  phases done, `3 of 3 questions returned · research complete`, a question on
  `Where reading goes on, The mark of what was read`, and one that `bears on no Row: the whole Considered column`;
- the head Cells `Considered` and `Verdict` with the FullPulse; under `Gap` and under `Considered` their milestones;
  three Considered Cells with the Pill `complete` and its Ring; five Verdict Cells each named by an Arrow of its Row's
  Considered Cell;
- the § Chips `§ where-reading-goes-on` and, twice, `§ the-mark`, whose entry lists two statements; `no system recorded`
  in every Row, and the systems' Legend with those words alone;
- the groups Code 3, Tests 2, Documents 1, Release 1 and Left for later 1;
- the Timeline Tile `1 day 2 h`, `so far`; Plan `19 h 12 min so far`, its end `as of` the last update; the Tracers
  `Sizing + Research · 6 h 10 min`, `Research · 5 h 50 min` and `Plan · 19 h 12 min so far`, and two captions `not yet`;
- the Tiles: 8 Rows; 4 options, `3 accepted · 1 declined`; `3`, `build · 0 left for later · 5 not yet written`; `0 / 8`
  with `8 pending`; `0`, `of at most 3 · no Quality Review yet`.

**Board 12, `18-reader-cache`**: a tracking issue closed once every unit had landed, with no merge of its own.

Its data, as a value (the file is the same value as two-space JSON, 3,445 bytes with its final line feed):

<details><summary>Board 12, <code>other-owner/!.example-boards/docs/plans/18-reader-cache/plan.json</code></summary>

```json
{
  "$comment": "A made-up tracking board closed once every unit had landed, with no merge of its own.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 18, "slug": "18-reader-cache",
  "folder": "docs/plans/18-reader-cache", "kind": "tracking", "status": "built", "branch": null,
  "title": "Reader: a first cache, replaced", "issueTitle": "Keep what the reader has read",
  "function": "Keeps the records a reader has read, so that a second read is fast.",
  "baseline": { "ref": "main", "sha": "2c3d4e5", "date": "2027-01-19" }, "asBuilt": null,
  "closed": { "at": "2027-02-05T16:00:00Z" },
  "systems": [{ "slug": "reader", "name": "Reader", "top": "Reader", "slot": 2, "status": "built" }],
  "rows": [
    { "id": "cache", "group": "Reader", "name": "The cache", "system": "reader",
      "gap": { "kind": "missing", "summary": "A second read reads the file again." },
      "options": [{ "id": "in-memory", "name": "A cache in memory", "verdict": "accepted", "why": "It needs no file." }],
      "verdict": { "kind": "build", "summary": "Keep the last hundred records." },
      "asBuilt": { "state": "landed", "summary": "The last hundred records are kept." },
      "unit": { "n": 1, "slug": "cache", "issue": 35, "blockedBy": [], "landing": { "pr": 39, "merge": "3d4e5f6", "landedWith": [38] } } },
    { "id": "limits", "group": "Reader", "name": "Its limits", "system": null,
      "gap": { "kind": "missing", "summary": "Nothing bounds how much a cache keeps." },
      "options": [], "verdict": { "kind": "build", "summary": "A bound that every cache takes." },
      "asBuilt": { "state": "landed", "summary": "A cache takes its bound from its caller." },
      "unit": { "n": 2, "slug": "limits", "issue": "other-owner/example-lib#36", "blockedBy": [35], "landing": { "pr": 37, "merge": "4e5f6a7", "landedWith": [33] } } }
  ],
  "wip": {
    "step": "landed", "since": "2027-02-05T16:00:00Z", "updated": "2027-02-05T16:00:00Z", "detail": "Both units landed.",
    "steps": ["sizing", "interview", "research", "architecture", "document", "landing", "merge", "sub-issues", "implementation", "landed"],
    "current": [], "qa": [], "qaMax": null, "event": { "name": "closed", "at": "2027-02-05T16:00:00Z" },
    "history": {
      "sub-issues": [{ "since": "2027-01-21T09:00:00Z", "ended": "2027-01-21T09:30:00Z", "endedBy": "sub-issues-filed", "to": "implementation", "units": { "done": 2, "total": 2 } }],
      "implementation": [{ "since": "2027-01-21T09:30:00Z", "ended": "2027-02-05T16:00:00Z", "endedBy": "closed", "to": "landed" }]
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `closed`, `status`, `asBuilt` | closed on a day and a time; built; nothing merged of its own |
| `rows[0].unit` | a unit of this repository with its pull request, its merge and an issue that landed together with it |
| `rows[1].unit` | one of another repository, and so its pull request, its merge and the issue that landed together with it; blocked by the first, with no system |
| both units | no ABI dump recorded |
| `history.sub-issues`, `history.implementation` | a visit with its count of units; one with no stage |
| `history` | nothing for the seven steps before them |

**What board 12 must show:**

- in the header no fact `status`; `as built` `— · closed, no merge of its own`; the chain `closed · 2 of 2`, both its
  steps done;
- the phase's Card alone, with the Pill `Closed`: ten steps, each done, the last `Closed`;
  `The chain · 2 of 2 units landed`;
- the first Tab `Closed`: `Both units landed.`, and `closed` with its moment and
  `every sub-issue closed, no merge of its own`; nine Tabs more, seven of them with
  `The history records nothing for this step.`, Sub-issues with `2 of 2 units filed as sub-issues`, Implementation with
  `No stage was recorded.`;
- the group `Reader · 2 units`; both Units `landed`: the first with `PR #39`, `merge 3d4e5f6` and `landed together with`
  `#38`; the second with `PR #37`, `merge 4e5f6a7` and `landed together with` `example-lib#33`, which open in
  `other-owner/example-lib`, as the Unit's Chip `example-lib#36` does; `ABI dump · not recorded` on both, and in the
  inspector `Not recorded for this unit.`;
- in the inspector `depends on` with `#35`, `clear`, for the second, and `blocks · enables` with `enables` for the
  first;
- the Timeline Tile `15 days 7 h`: Sub-issues `30 min`, Implementation `15 days 7 h`;
  `no record of: Sizing, Interview, Research, Architecture, Document, Landing, Merge`;
- the Tiles: 2 Units, `1 group: Reader`; 1 option, `1 accepted`; `2`, `build · 0 left for later`; `2 / 2` with
  `units landed · 2 landed`; `0`, `no Quality Review yet`, three slots not used; the Tracer
  `Implementation · 15 days 7 h`, three captions `not yet`, and `no step of its own: no tracer`.

**Board 13, `20-two-places`**: a roadmap whose architecture is being checked, with no unit yet.

Its data, as a value (the file is the same value as two-space JSON, 3,464 bytes with its final line feed):

<details><summary>Board 13, <code>other-owner/!.example-boards/docs/plans/20-two-places/plan.json</code></summary>

```json
{
  "$comment": "A made-up roadmap whose architecture is being checked: it has no unit yet.",
  "schema": "plan-board/1", "repo": "other-owner/.example-boards", "issue": 20, "slug": "20-two-places",
  "folder": "docs/plans/20-two-places", "kind": "tracking", "spans": "repositories", "status": "planned", "branch": "feat/issue-20-two-places",
  "title": "Reader: read from two places", "issueTitle": "One reader over a vault and a second source",
  "function": "Reads records from a vault and from a second source as one list.",
  "baseline": { "ref": "main", "sha": "4d5e6f7", "date": "2027-03-11" }, "asBuilt": null,
  "systems": [{ "slug": "reader", "name": "Reader", "top": "Reader", "slot": 2, "status": "built" }],
  "milestones": [{ "column": "considered", "label": "Architecture drafted", "date": "2027-03-11T14:00:00Z", "ref": "architecture.md" }],
  "rows": [],
  "wip": {
    "step": "architecture", "since": "2027-03-11T10:00:00Z", "updated": "2027-03-11T15:30:00Z", "detail": "The architecture is being checked.",
    "steps": ["sizing", "interview", "research", "architecture", "document", "landing", "merge", "sub-issues", "implementation", "landed"],
    "current": ["considered"], "qa": [], "qaMax": null,
    "architecture": { "stages": [
      { "id": "write", "state": "done", "started": "2027-03-11T10:00:00Z", "finished": "2027-03-11T14:00:00Z", "report": "The architecture is drafted, with three units." },
      { "id": "check", "state": "current", "started": "2027-03-11T14:00:00Z" },
      { "id": "report", "state": "todo" },
      { "id": "consequences", "state": "todo" }
    ] },
    "event": { "name": "architecture-stage", "at": "2027-03-11T14:00:00Z" },
    "history": {
      "sizing": [{ "since": null, "ended": "2027-03-11T08:00:00Z", "endedBy": "sized", "to": "interview" }],
      "interview": [{ "since": "2027-03-11T08:00:00Z", "ended": "2027-03-11T08:40:00Z", "endedBy": "research-planning", "to": "research", "interview": [{ "text": "Which source wins where both hold a record?", "options": [], "answer": "The vault.", "asked": "2027-03-11T08:10:00Z", "answered": "2027-03-11T08:40:00Z" }] }],
      "research": [{ "since": "2027-03-11T08:40:00Z", "ended": "2027-03-11T10:00:00Z", "endedBy": "research-complete", "to": "architecture", "research": { "nothing": true, "since": { "complete": "2027-03-11T10:00:00Z" } } }]
    },
    "blockers": {
      "waitsOn": [{ "issue": 12, "state": "OPEN", "build": "blocking" }, { "issue": 7, "repo": "other-owner/example-app", "state": "OPEN", "build": "blocking" }],
      "blocks": []
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `kind`, `spans` | a tracking board that is a roadmap |
| `rows` | none |
| `wip.architecture` | four architecture stages, the second at work |
| `wip.current` | the column `considered` at work |
| `history.research` | nothing to research |
| `history.sizing` | a visit with no start |
| `milestones` | one, with a day, a time and a reference |
| `blockers.waitsOn` | an issue of this repository whose board the data does not name; one of another repository of the organization |
| `branch` | named, as its plan has not landed |

**What board 13 must show:**

- in the header the chain `planned · no units yet`, with no StepBar; `branch` `feat/issue-20-two-places`; the system
  `Reader`;
- the phase's Card: the Pill `Work in progress` with the FullPulse, `step Architecture`; `The chain · no units yet`;
  `depends on` with `#12` (`blocking`, `repo`), which opens GitHub, and `example-app#7` (`blocking`, `organization`);
- the first Tab `Now: Architecture`: the latest report; `Architecture stage 2 of 4: check/accept · 1 done`;
  `1 · write · done`, `2 · check/accept · in progress`, `3 · report · to come`, `4 · write consequences · to come`;
  `0 options weighed so far`; the facts `last event` `architecture-stage`, `since` and `next` `Document`;
- the Tabs Sizing, one visit whose `since` is not there and whose `ended` is; Interview, `1 of 1 question answered`;
  Research, `Nothing to research: no question needed research, so the next step followed.`, with no StepBar;
- in the Tab Design the head Row alone, its Cell `Considered` with the FullPulse and the milestone
  `Architecture drafted`; `No units yet: they are written from the architecture at its sign-off.`;
- the Timeline Tile `7 h 30 min`; Architecture `5 h 30 min so far`; `not summed: Sizing (a bound not recorded)`; the
  Tracers `Sizing + Research · 1 h 20 min`, `Research + Architecture · 6 h 50 min so far` and
  `Architecture · 5 h 30 min so far`, the caption `Implementation · not yet`, and `no step of its own: no tracer`;
- the Tiles: 0 Units, `no units yet`; `0`, `none yet`; `0`, `none written yet`; `0 / 0`, `units landed`; `0`,
  `no Quality Review yet`; no bar but that of the three slots not used.


**Board 14, `60-one-reader`**: a roadmap whose plan has landed and whose units stand in four repositories, the last of
them being filed.

Its data, as a value (the file is the same value as two-space JSON, 18,898 bytes with its final line feed):

<details><summary>Board 14, <code>other-owner/example-plans/docs/plans/60-one-reader/plan.json</code></summary>

```json
{
  "$comment": "A made-up roadmap whose plan has landed: its units stand in other repositories, and the last is being filed.",
  "schema": "plan-board/1", "repo": "other-owner/example-plans", "issue": 60, "slug": "60-one-reader",
  "folder": "docs/plans/60-one-reader", "kind": "tracking", "spans": "repositories", "status": "building", "branch": "feat/issue-60-one-reader",
  "title": "One reader for every page", "issueTitle": "Every page reads its parts in a way of its own",
  "function": "Gives the pages one reader, and the parts one form.",
  "baseline": { "ref": "main", "sha": "2a2b2c2", "date": "2027-03-08" }, "asBuilt": null,
  "systems": [
    { "slug": "parts", "name": "Parts", "top": "Parts", "slot": 9, "status": "built" },
    { "slug": "books", "name": "Books", "top": "Books", "slot": 8, "status": "built" },
    { "slug": "reader", "name": "Reader", "top": "Reader", "slot": 10, "status": "planned" },
    { "slug": "tools", "name": "Tools", "top": "Tools", "slot": 11, "status": "built" }
  ],
  "milestones": [
    { "column": "considered", "label": "The ways weighed", "date": "2027-03-11", "ref": "architecture.md" },
    { "column": "verdict", "label": "The plan merged", "date": "2027-03-12", "ref": "PR #63" }
  ],
  "trail": [
    { "date": "2027-03-08T09:00:00Z", "label": "Sized: a roadmap" },
    { "date": "2027-03-11", "label": "Architecture signed off", "ref": "architecture.md" }
  ],
  "documents": [{ "label": "The architecture", "path": "architecture.md" }],
  "rows": [
    { "id": "parts-form", "group": "example-parts", "name": "The form of a part", "system": "parts",
      "gap": { "kind": "duplicated", "summary": "A part has two forms." },
      "options": [{ "id": "one-form", "name": "One form for every part", "verdict": "accepted", "why": "One reader can then read it." }],
      "verdict": { "kind": "build", "statements": [{ "text": "Give every part one form.", "ref": "architecture.md#parts" }] },
      "asBuilt": { "state": "landed", "summary": "Every part has one form." },
      "unit": { "n": 1, "slug": "parts-form", "issue": "other-owner/example-parts#3", "blockedBy": [], "versions": "0.4.0", "prior": "landed",
        "landing": { "pr": 4, "merge": "5c6d7e8" },
        "reading": { "status": "landed", "board": "https://github.com/other-owner/example-parts/blob/main/docs/plans/3-parts-form/dashboard.html", "asOf": "2027-03-12T08:20:00Z", "landed": { "pr": 4, "merge": "5c6d7e8", "date": "2027-03-09" } } } },
    { "id": "parts-list", "group": "example-parts", "name": "The list of parts", "system": "parts",
      "gap": { "kind": "missing", "summary": "Nothing lists the parts." }, "options": [],
      "verdict": { "kind": "build", "summary": "List every part once." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 2, "slug": "parts-list", "issue": "other-owner/example-parts#5", "blockedBy": ["other-owner/example-parts#3"],
        "reading": { "status": "merged", "step": "merge", "board": "https://github.com/other-owner/example-parts/blob/main/docs/plans/5-parts-list/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "parts-index", "group": "example-parts", "name": "The index of parts", "system": "parts",
      "gap": { "kind": "missing", "summary": "A part is found by reading them all." }, "options": [],
      "verdict": { "kind": "build", "summary": "Keep where each part stands." }, "asBuilt": { "state": "complete" },
      "unit": { "n": 3, "slug": "parts-index", "issue": "other-owner/example-parts#8", "blockedBy": ["other-owner/example-parts#5"], "prior": "in-progress",
        "reading": { "status": "complete", "step": "merge", "board": "https://github.com/other-owner/example-parts/blob/main/docs/plans/8-parts-index/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "page-reader", "group": "example-books", "name": "A page's reader", "system": "books",
      "gap": { "kind": "duplicated", "summary": "Three pages have readers of their own." }, "options": [],
      "verdict": { "kind": "build", "summary": "Bring the three into one." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 4, "slug": "page-reader", "issue": "other-owner/example-books#2", "blockedBy": ["other-owner/example-parts#3"],
        "reading": { "status": "building", "step": "implementation", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/2-page-reader/dashboard.html", "asOf": "2027-03-12T08:20:00Z", "chain": { "landed": 1, "total": 3, "started": true } } } },
    { "id": "page-order", "group": "example-books", "name": "The order of a page's parts", "system": "books",
      "gap": { "kind": "unclear", "summary": "Parts stand as they were read." }, "options": [],
      "verdict": { "kind": "build", "summary": "Order them by their numbers." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 5, "slug": "page-order", "issue": "other-owner/example-books#4", "blockedBy": [],
        "reading": { "status": "planning", "step": "plan", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/4-page-order/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "page-cache", "group": "example-books", "name": "A page kept once read", "system": "books",
      "gap": { "kind": "missing", "summary": "A page is read anew each time." }, "options": [],
      "verdict": { "kind": "build", "summary": "Keep a page while its parts stay the same." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 6, "slug": "page-cache", "issue": "other-owner/example-books#6", "blockedBy": ["other-owner/example-books#2"],
        "reading": { "status": "building", "step": "sub-issues", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/6-page-cache/dashboard.html", "asOf": "2027-03-12T08:20:00Z", "chain": { "landed": 0, "total": 4, "started": false } } } },
    { "id": "page-keys", "group": "example-books", "name": "The keys of a page", "system": "books",
      "gap": { "kind": "unclear", "summary": "Two pages can share a key." }, "options": [],
      "verdict": { "kind": "build", "summary": "Give each page a key of its own." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 7, "slug": "page-keys", "issue": "other-owner/example-books#7", "blockedBy": [],
        "reading": { "status": "halted", "step": "interview", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/7-page-keys/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "page-marks", "group": "example-books", "name": "Marks in a page", "system": "books",
      "gap": { "kind": "stale", "summary": "Marks stand for parts that are gone." }, "options": [],
      "verdict": { "kind": "build", "summary": "Take a mark out with its part." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 8, "slug": "page-marks", "issue": "other-owner/example-books#9", "blockedBy": [],
        "reading": { "status": "escalated", "step": "plan", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/9-Page-Marks/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "old-parts", "group": "example-parts", "name": "Parts of the first form", "system": "parts",
      "gap": { "kind": "stale", "summary": "Older parts have the first form." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write them again." }, "asBuilt": { "state": "dropped", "summary": "None is left." },
      "unit": { "n": 9, "slug": "old-parts", "issue": "other-owner/example-parts#10", "blockedBy": [],
        "reading": { "status": "abandoned", "board": "https://github.com/other-owner/example-parts/blob/main/docs/plans/10-old-parts/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "parts-twice", "group": "example-parts", "name": "Parts named twice", "system": "parts",
      "gap": { "kind": "unclear", "summary": "Two parts may share a name." }, "options": [],
      "verdict": { "kind": "build", "summary": "Refuse the second." }, "asBuilt": { "state": "dropped", "summary": "The list refuses it already." },
      "unit": { "n": 10, "slug": "parts-twice", "issue": "other-owner/example-parts#11", "blockedBy": [],
        "reading": { "status": "not-planned", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "parts-again", "group": "example-parts", "name": "Parts read again", "system": "parts",
      "gap": { "kind": "wrong", "summary": "A part is read twice." }, "options": [],
      "verdict": { "kind": "build", "summary": "Read it once." }, "asBuilt": { "state": "dropped", "summary": "The index covers it." },
      "unit": { "n": 11, "slug": "parts-again", "issue": "other-owner/example-parts#13", "blockedBy": [],
        "reading": { "status": "duplicate", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "one-reader", "group": "example-books", "name": "The one reader", "system": "reader",
      "gap": { "kind": "missing", "summary": "No reader serves every page." },
      "options": [
        { "id": "new-reader", "name": "A reader of its own", "verdict": "accepted", "why": "No page owns it." },
        { "id": "first-page", "name": "The first page's reader", "verdict": "declined", "why": "It knows that page alone." }
      ],
      "verdict": { "kind": "build", "statements": [{ "text": "Write one reader that every page uses.", "ref": "architecture.md#the-reader" }] },
      "asBuilt": { "state": "pending" },
      "unit": { "n": 12, "slug": "one-reader", "issue": "other-owner/example-books#12", "blockedBy": ["other-owner/example-parts#3", "other-owner/example-parts#10"],
        "needs": [
          { "from": "other-owner/example-parts#8", "artifact": "com.example:parts", "version": "0.5.0" },
          { "from": "other-owner/example-parts#5", "artifact": "com.example:lists" },
          { "from": "outside-owner/example-tool#12" },
          { "from": "other-owner/example-parts#3", "artifact": "com.example:parts", "version": "0.4.0", "out": true }
        ],
        "after": ["other-owner/example-books#2", "other-owner/example-books#4"],
        "reading": { "status": "planned", "board": "https://github.com/other-owner/example-books/blob/main/docs/plans/12-one-reader/dashboard.html", "asOf": "2027-03-12T08:20:00Z" } } },
    { "id": "other-tool", "group": "example-tool", "name": "The tool that writes parts", "system": "tools",
      "gap": { "kind": "stale", "summary": "It writes the first form." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write the one form." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 13, "slug": "other-tool", "issue": "outside-owner/example-tool#12", "blockedBy": [], "reading": { "unread": true } } },
    { "id": "reader-guide", "group": "example-plans", "name": "The guide to the reader", "system": "reader",
      "gap": { "kind": "missing", "summary": "Nothing says how a page is read." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write it once the reader stands." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 14, "slug": "reader-guide", "blockedBy": ["other-owner/example-books#12"] } }
  ],
  "wip": {
    "step": "sub-issues", "since": "2027-03-12T07:50:00Z", "updated": "2027-03-12T08:20:00Z",
    "detail": "Thirteen units are filed; the guide's is being filed.",
    "steps": ["sizing", "interview", "research", "architecture", "document", "landing", "merge", "sub-issues", "implementation", "landed"],
    "current": ["reader-guide.units"], "next": "one-reader",
    "landing": { "pr": 63, "merge": "5a5b5c5", "date": "2027-03-12" },
    "event": { "name": "landed", "at": "2027-03-12T07:50:00Z", "note": "PR #63 merged" },
    "history": {
      "architecture": [{ "since": "2027-03-10T09:00:00Z", "ended": "2027-03-11T16:00:00Z", "endedBy": "plan-accepted", "to": "document",
        "architecture": { "stages": [
          { "id": "write", "state": "done", "started": "2027-03-10T09:00:00Z", "finished": "2027-03-11T10:00:00Z", "report": "Fourteen units in four repositories." },
          { "id": "check", "state": "done", "started": "2027-03-11T10:00:00Z", "finished": "2027-03-11T12:00:00Z", "report": "No unit waits for itself.", "result": "accepted" },
          { "id": "report", "state": "done", "started": "2027-03-11T12:00:00Z", "finished": "2027-03-11T14:00:00Z", "report": "The units stand as they were put." },
          { "id": "consequences", "state": "done", "started": "2027-03-11T14:00:00Z", "finished": "2027-03-11T16:00:00Z", "report": "Three pages change." }
        ] } }],
      "document": [{ "since": "2027-03-11T16:00:00Z", "ended": "2027-03-12T07:10:00Z", "endedBy": "landing", "to": "landing",
        "document": { "tasks": [
          { "id": "documents", "name": "The architecture and its consequences", "state": "done", "started": "2027-03-11T16:00:00Z", "finished": "2027-03-11T17:00:00Z", "report": "Both say the same." },
          { "id": "list-of-units", "state": "done", "started": "2027-03-12T07:00:00Z", "finished": "2027-03-12T07:10:00Z", "report": "Each unit names its repository." }
        ] } }],
      "landing": [{ "since": "2027-03-12T07:10:00Z", "ended": "2027-03-12T07:40:00Z", "endedBy": "merge", "to": "merge", "event": { "name": "landing", "at": "2027-03-12T07:20:00Z", "note": "land accepted, PR #63" } }],
      "merge": [{ "since": "2027-03-12T07:40:00Z", "ended": "2027-03-12T07:50:00Z", "endedBy": "landed", "to": "sub-issues", "event": { "name": "merge", "at": "2027-03-12T07:40:00Z", "note": "merging PR #63" } }]
    },
    "blockers": {
      "waitsOn": [
        { "issue": 46, "repo": "other-owner/example-lib", "state": "OPEN", "build": "pre-built", "locality": "local-organization" },
        { "issue": 9, "repo": "other-owner/example-parts", "state": "CLOSED", "stateReason": "NOT_PLANNED", "build": "dropped", "locality": "local-organization" },
        { "issue": 11, "repo": "outside-owner/example-tool", "state": "OPEN", "build": "blocking", "locality": "external" }
      ],
      "blocks": []
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `kind`, `spans`, `status`, `wip.landing` | a roadmap being built; its plan landed in PR 63 |
| `systems` | four, one planned; none names a board or a page |
| `trail` | two lines: the first alone tells Sizing; the second is of a step that has a visit |
| `milestones` | one of the Considered column and one of the Verdict column, the second's reference a pull request |
| `rows[0]` `parts-form` | landed, read from its own repository, with its pull request, merge and version |
| `rows[1]` `parts-list` | merged and not closed yet |
| `rows[2]` `parts-index` | complete and not merged, its `prior` `in-progress` |
| `rows[3]` `page-reader` | at work with units of its own, one of three landed |
| `rows[4]` `page-order` | at its plan |
| `rows[5]` `page-cache` | its own chain not started |
| `rows[6]` `page-keys` | waiting on an answer |
| `rows[7]` `page-marks` | escalated; the folder of its board, `9-Page-Marks`, makes no key |
| `rows[8]` to `rows[10]`: `old-parts`, `parts-twice`, `parts-again` | dropped: its run cancelled; closed as not planned; closed as a duplicate |
| `rows[11]` `one-reader` | the unit up next, blocked by one that landed and one that was dropped; its four needs: an artifact and its version; an artifact alone; neither; one that is already `out`; it comes after two others |
| `rows[12]` `other-tool` | a unit of another organization, its progress not read |
| `rows[13]` `reader-guide` | not filed; `wip.current` `reader-guide.units` says it is being filed |
| `history` | Architecture with its four stages; Document with a stage named by its id alone; Landing and Merge told by their event's note; nothing for Interview and Research |
| `blockers.waitsOn` | pre-built; dropped, closed as not planned; blocking, of an organization outside |

**What board 14 must show:**

- in the header the chain `1 of 11 landed`; at work, in this order, `example-parts#5` `merged, awaiting close`,
  `example-parts#8` `in progress`, `example-books#2` and `example-books#4` `in progress`, `example-books#7`
  `waiting on you`, `example-books#9` `escalated`; `example-books#12` `up next`, `blocked by` `example-parts#10` alone,
  the landed `example-parts#3` left out; the note `1 complete, not merged · 3 dropped`; a StepBar of eleven steps, one
  done, six at work and four to come, the last by its number, `14`;
- no fact `status`, and no `branch`, as its plan has landed; `as built` `— · not landed`; `Reader · planned` among the
  four systems, none of which opens anything;
- the phase's Card: `Work in progress` with the FullPulse, `step Sub-issues`;
  `The chain · 1 of 11 units landed · 1 complete, not merged · 3 dropped`; the units' StepBar, with
  `The index of parts · ☑ complete` and `The one reader · UP NEXT`; `depends on` with `example-lib#46` (`pre-built`,
  `organization`), `example-parts#9` (`dropped`, `organization`, `closed · not planned`) and `example-tool#11`
  (`blocking`, `external`);
- the first Tab `Now: Sub-issues`: the latest report, `Thirteen units are filed; the guide's is being filed.`;
  `The plan has landed: each unit of its architecture is filed in its own repository, as an issue this one waits on.`;
  `13 of 14 units filed`, thirteen lines `filed`, the last, `The guide to the reader`, `in progress` with the FullPulse
  and `to file`; the facts `last event` `landed`, `since` and `next`
  `Implementation: the first unit's run, its board laid when it starts`;
- seven Tabs more: Sizing, read back, with its line `Sized: a roadmap`; Interview and Research with
  `The history records nothing for this step.`; Architecture, `4 of 4 architecture stages done · architecture final`,
  its check `accepted`; Document, `2 of 2 stages done`, with `List of units · done`; Landing, `The land was accepted (PR
  #63): the branch carried the code, the version bump, the reconciled documents and the state boards.`; Merge,
  `The pull request PR #63 was merged.`;
- the Card `Up next · unit 12` with the Ring and `Not started: it starts once its blockers have landed.`; no unit's
  Card, as `wip.current` names no unit's build, and no Card of what waits;
- in the Tab Design the groups `example-parts · 6 units`, `example-books · 6 units`, `example-tool · 1 unit` and
  `example-plans · 1 unit`; the As built Cells of its fourteen units: unit 1 `landed`, with `PR #4` and `merge 5c6d7e8`,
  which open in `other-owner/example-parts`, `in other-owner/example-parts: landed` and `ABI dump · not recorded`; unit
  2 `pending`, `in other-owner/example-parts: merged, awaiting close (Merge)`; unit 3 `complete`,
  `in other-owner/example-parts: complete, not merged (Merge)`; unit 4
  `in other-owner/example-books: in progress (Implementation) · 1 of 3 units of its own landed`; unit 5
  `in other-owner/example-books: in progress (Plan)`; unit 6
  `in other-owner/example-books: planned, no unit of its own started · 0 of 4 units of its own landed`; unit 7
  `in other-owner/example-books: waiting on you`; unit 8 `in other-owner/example-books: escalated`; units 9 to 11
  `dropped`, read `cancelled`, `closed, not planned` and `closed as a duplicate`; each of these with `as of` and its
  moment; unit 12 `UP NEXT` with the Ring, `blocked by` `example-parts#10`; `held: waits for` `com.example:parts:0.5.0`
  `to be published, from` `example-parts#8`; `held: waits for the next version of` `com.example:lists`, from
  `example-parts#5`; `held: waits for a version to be published, from` `example-tool#12`; the need already out left out;
  `comes after` `example-books#2` and `example-books#4`; `in other-owner/example-books: not started`; unit 13
  `its progress is not read on this board: outside-owner/example-tool's own work board has it`; unit 14 its name Cell
  with the FullPulse, and no Chip;
- a unit's Chip opens its board by its key; that of `example-books#9` its page on GitHub, as its board's folder makes no
  key; those of units 10, 11 and 13, which name no board, their issues on GitHub;
- the § Chips `§ parts` and `§ the-reader`, their entries' text `A section of the architecture`; the milestones under
  `Considered` and `Verdict`, the second with `PR #63`;
- in the inspector unit 12 with `depends on` `example-parts#3`, `clear`, and `example-parts#10`, `dropped`; unit 1 with
  `blocks · enables` and `enables`; unit 14, whose key is `row:reader-guide`, with `no plan folder yet`;
- the Timeline Tile `1 day 23 h`, `so far`: Sizing `—`, Architecture `1 day 7 h`, Document `15 h 10 min`, Landing
  `30 min`, Merge `10 min`, Sub-issues `30 min so far`; `not summed: Sizing (a bound not recorded)`,
  `no record of: Interview, Research`;
- the Tiles: 14 Units, `4 groups: example-parts, example-books, example-tool, example-plans`; 3 options,
  `2 accepted · 1 declined`; `14`, `build · 0 left for later`; `1 / 11`,
  `units landed · 3 dropped · 1 landed · 1 complete · 9 pending`; `0`, `no Quality Review yet`; the Tracers `Sizing · —`
  and, twice, `Architecture · 1 day 7 h`, the caption `Implementation · not yet`, and `no step of its own: no tracer`.

**Board 15, `61-list-order`**: an issue in the middle of its Implementation, after a halt and an outage, its stages in
every form.

Its data, as a value (the file is the same value as two-space JSON, 20,385 bytes with its final line feed):

<details><summary>Board 15, <code>other-owner/example-plans/docs/plans/61-list-order/plan.json</code></summary>

```json
{
  "$comment": "A made-up board of a run in the middle of its implementation, after a halt and an outage.",
  "schema": "plan-board/1", "repo": "other-owner/example-plans", "issue": 61, "slug": "61-list-order",
  "folder": "docs/plans/61-list-order", "kind": "issue", "status": "building", "branch": "feat/issue-61-list-order",
  "title": "Lists: one order for every list", "issueTitle": "Give every list one order",
  "function": "Puts the entries of every list in one order that stays the same.",
  "baseline": { "ref": "main", "sha": "3a4b5c6", "date": "2027-03-10T16:00:00Z" }, "asBuilt": null,
  "systems": [
    { "slug": "lists", "name": "Lists", "top": "Lists", "slot": 7, "status": "planned" },
    { "slug": "books", "name": "Books", "top": "Books", "slot": 8, "status": "built" }
  ],
  "links": { "boards": { "books": "../../dashboards/books/dashboard.html" }, "pages": { "lists": "../../dashboards/lists/index.html" } },
  "milestones": [
    { "column": "gap", "label": "The gaps named", "date": "2027-03-11T07:30:00Z" },
    { "column": "considered", "label": "The options weighed", "date": "2027-03-11T10:00:00Z", "ref": "research/order.md" },
    { "column": "verdict", "label": "Plan accepted", "date": "2027-03-11T13:30:00Z", "ref": "plan.md" }
  ],
  "documents": [{ "label": "The plan", "path": "plan.md" }],
  "rows": [
    { "id": "order-key", "group": "Code", "name": "What a list is ordered by", "system": "lists", "where": "`lists/order`",
      "gap": { "kind": "unclear", "summary": "Two lists of the same entries come in two orders." },
      "options": [
        { "id": "own-number", "name": "A number of each entry", "verdict": "accepted", "why": "It never changes." },
        { "id": "written-order", "name": "The order they were written in", "verdict": "declined", "why": "A file written anew loses it." }
      ],
      "verdict": { "kind": "build", "statements": [
        { "text": "Order a list by the number of its entries.", "ref": "plan.md#21-the-number", "label": "§2.1" },
        { "text": "Give two entries of one number the order of their names.", "ref": "plan.md#22-two-of-one-number", "excerpt": { "ref": "plan.md#22-two-of-one-number", "heading": "2.2 Two of one number", "paragraph": "Names settle what numbers leave open." } },
        { "text": "Leave a list of one entry as it is.", "ref": "plan.md#lists-of-one", "excerpt": { "ref": "plan.md#lists-of-one", "heading": "Lists of one", "paragraph": "" } },
        { "text": "Keep alike entries in the order they came in.", "ref": "plan.md#what-a-list-does-when-two-of-its-entries-are-alike", "excerpt": { "ref": "plan.md#what-a-list-does-when-two-of-its-entries-are-alike", "heading": "What a list does when two of its entries are alike", "paragraph": "It keeps them as they came." } },
        { "text": "Sort once, when a list is made.", "ref": "plan.md#31-sorting", "refNumber": { "ref": "plan.md#31-sorting", "label": "§3.1", "from": "headings" } },
        { "text": "Hold no list longer than a page.", "ref": "plan.md#42-limits", "refNumber": { "ref": "plan.md#42-limits", "label": "§42", "from": "anchor" } },
        { "text": "Name the order in every list.", "ref": "plan.md#5-names" },
        { "text": "Let an empty list have no order.", "ref": "plan.md#the-empty-list" },
        { "text": "Change no list that is read from a file.", "ref": "plan.md" }
      ] },
      "asBuilt": { "state": "in-progress", "summary": "Lists are ordered by number; two of one number are not settled yet.",
        "statements": [{ "text": "A list is ordered by the number of its entries.", "state": "as-planned" }],
        "changes": [{ "what": "The order is named once for all lists.", "why": "Every list has the same one." }] } },
    { "id": "stable-sort", "group": "Code", "name": "A sort that keeps alike entries in place", "system": "lists", "where": "`lists/sort`",
      "gap": { "kind": "wrong", "summary": "The sort moves alike entries." }, "options": [],
      "verdict": { "kind": "build", "summary": "Sort so that alike entries keep their places." },
      "asBuilt": { "state": "pending", "summary": "Lists keep alike entries in place; the pages' lists do not yet." } },
    { "id": "page-sort", "group": "Code", "name": "The order of a page's lists", "system": "books", "where": "`books/list`",
      "gap": { "kind": "missing", "summary": "A page shows its lists as they come." }, "options": [],
      "verdict": { "kind": "build", "summary": "A page takes the one order." }, "asBuilt": { "state": "pending" } },
    { "id": "order-tests", "group": "Tests", "name": "Tests of the order", "system": "lists",
      "gap": { "kind": "untested", "summary": "Nothing holds the order." }, "options": [],
      "verdict": { "kind": "build", "summary": "Shuffle each list and order it again." }, "asBuilt": { "state": "pending" } },
    { "id": "order-guide", "group": "Documents", "name": "The guide to the order", "system": "lists",
      "gap": { "kind": "missing", "summary": "The order is written down nowhere." }, "options": [],
      "verdict": { "kind": "build", "summary": "Say what a list is ordered by." }, "asBuilt": { "state": "pending" } },
    { "id": "sort-tool", "group": "Tools", "name": "The tool that sorts a file", "system": "books", "where": "`tools/sort`",
      "gap": { "kind": "duplicated", "summary": "The tool has a sort of its own." }, "options": [],
      "verdict": { "kind": "build", "summary": "The tool takes the one order." }, "asBuilt": { "state": "as-planned", "summary": "The tool sorts as every list does." } },
    { "id": "by-name", "group": "Left for later", "name": "Lists ordered by name", "system": "lists",
      "gap": { "kind": "missing", "summary": "No list can be ordered by name." },
      "options": [{ "id": "a-second-order", "name": "A second order to choose", "verdict": "deferred", "why": "Nobody has asked for it yet." }],
      "verdict": { "kind": "leave", "summary": "One order is enough for now." }, "asBuilt": { "state": "pending" } },
    { "id": "old-order", "name": "Lists written before", "system": "lists",
      "gap": { "kind": "unclear", "summary": "Older files hold lists of no known order." }, "options": [],
      "verdict": { "kind": "build", "summary": "Order them when they are read." }, "asBuilt": { "state": "pending" } }
  ],
  "wip": {
    "step": "implementation", "since": "2027-03-12T06:30:00Z", "updated": "2027-03-12T08:05:00Z",
    "detail": "The second check found two entries of one number in no order.",
    "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
    "current": ["order-key.built"],
    "stages": [
      { "id": "S1", "name": "The number of an entry", "state": "done", "rows": ["order-key", "sort-tool"], "brief": "Every entry takes a number, and the tool uses it.", "ref": "plan.md#21-the-number", "started": "2027-03-11T13:35:00Z", "finished": "2027-03-11T14:30:00Z", "report": "Lists and the tool sort by number.",
        "steps": [{ "id": "number", "name": "The number", "state": "done", "finished": "2027-03-11T14:00:00Z" }, { "id": "tool", "name": "The tool", "state": "done", "finished": "2027-03-11T14:30:00Z" }] },
      { "id": "S2", "name": "The first check", "kind": "check", "state": "done", "result": "passed", "started": "2027-03-11T14:30:00Z", "finished": "2027-03-11T14:50:00Z", "report": "Every list keeps its order." },
      { "id": "S3", "name": "Alike entries", "state": "done", "late": true, "rows": ["stable-sort"], "report": "Alike entries keep their places." },
      { "id": "S4", "name": "The second check", "kind": "check", "state": "done", "result": "failed", "started": "2027-03-12T06:30:00Z", "finished": "2027-03-12T07:20:00Z", "report": "Two entries of one number have no order." },
      { "id": "S5", "name": "Two of one number", "state": "current", "rows": ["order-key"], "brief": "Names settle what numbers leave open.", "started": "2027-03-12T07:20:00Z",
        "steps": [
          { "id": "find", "name": "Where it happens", "state": "done", "finished": "2027-03-12T07:35:00Z" },
          { "id": "settle", "name": "Settle it", "steps": [
            { "id": "names", "name": "Compare the names", "state": "done", "finished": "2027-03-12T07:50:00Z" },
            { "id": "signs", "name": "Signs in a name", "steps": [{ "id": "letters", "name": "Letters" }, { "id": "digits", "name": "Digits" }] }
          ] },
          { "id": "check-again", "name": "Check it again" }
        ] },
      { "name": "The pages' lists", "state": "todo", "rows": ["stable-sort", "page-sort"] },
      { "id": "S7", "name": "Tests and guide", "state": "todo", "rows": ["order-tests", "order-guide"], "steps": [{ "id": "examples", "name": "The examples", "state": "done" }, { "id": "guide", "name": "The guide" }] }
    ],
    "qa": [], "qaMax": 3,
    "open": [
      { "text": "Two entries of one name and one number are not settled.", "raised": "implementation-stage S3", "ref": "plan.md#22-two-of-one-number" },
      { "text": "The tool's name may change.", "raised": "plan-accepted", "resolved": "2027-03-12T07:00:00Z" }
    ],
    "event": { "name": "implementation-stage", "at": "2027-03-12T07:20:00Z", "note": "S4 reported done; S5 next" },
    "waits": [{ "step": "plan", "since": "2027-03-11T11:00:00Z", "ended": "2027-03-11T12:30:00Z", "by": "halted" }],
    "outages": [{ "step": "implementation", "since": "2027-03-11T17:00:00Z", "ended": "2027-03-12T06:30:00Z", "reason": "The computer was off." }],
    "history": {
      "sizing": [{ "since": null, "ended": "2027-03-11T07:00:00Z", "endedBy": "sized", "to": "interview" }],
      "interview": [{ "since": "2027-03-11T07:00:00Z", "ended": "2027-03-11T07:20:00Z", "endedBy": "research-planning", "to": "research", "interview": [
        { "text": "Which lists take the order?", "options": ["Every list.", "The lists of a page."], "answer": "Every list.", "asked": "2027-03-11T07:05:00Z", "answered": "2027-03-11T07:18:00Z" },
        { "text": "May a list keep its old order?", "options": [], "answer": "No.", "asked": "2027-03-11T07:05:00Z", "answered": "2027-03-11T07:19:00Z" }
      ] }],
      "research": [{ "since": "2027-03-11T07:20:00Z", "ended": "2027-03-11T09:00:00Z", "endedBy": "research-complete", "to": "plan",
        "research": { "phase": "complete", "drafted": 2, "since": { "planning": "2027-03-11T07:20:00Z", "research": "2027-03-11T07:40:00Z", "verification": "2027-03-11T08:40:00Z", "complete": "2027-03-11T09:00:00Z" } },
        "questions": [
          { "question": "order", "rows": ["order-key"], "findings": "research/order.md", "state": "complete", "started": "2027-03-11T07:40:00Z", "returned": "2027-03-11T08:20:00Z" },
          { "question": "stable-sorts", "rows": ["stable-sort", "page-sort"], "findings": "research/stable-sorts.md", "state": "complete", "started": "2027-03-11T07:40:00Z", "returned": "2027-03-11T08:35:00Z" }
        ] }],
      "plan": [
        { "since": "2027-03-11T09:00:00Z", "ended": "2027-03-11T11:00:00Z", "endedBy": "halted", "held": true, "to": "halted",
          "asked": [{ "step": "plan", "text": "Do older files keep their lists as they are?", "options": ["Leave them.", "Order them when they are read."], "answer": "Order them when they are read.", "asked": "2027-03-11T11:00:00Z", "answered": "2027-03-11T12:30:00Z" }],
          "plan": { "state": "writing", "stages": [
            { "id": "write", "state": "done", "started": "2027-03-11T09:00:00Z", "finished": "2027-03-11T10:40:00Z", "report": "The plan names every list." },
            { "id": "check", "state": "current", "started": "2027-03-11T10:40:00Z" },
            { "id": "consequences", "state": "todo" }, { "id": "report", "state": "todo" }
          ] } },
        { "since": "2027-03-11T12:30:00Z", "ended": "2027-03-11T13:30:00Z", "endedBy": "plan-accepted", "to": "branch",
          "plan": { "state": "writing", "stages": [
            { "id": "write", "state": "done", "started": "2027-03-11T09:00:00Z", "finished": "2027-03-11T10:40:00Z", "report": "The plan names every list." },
            { "id": "check", "state": "done", "started": "2027-03-11T10:40:00Z", "finished": "2027-03-11T13:00:00Z", "report": "Older files are covered.", "result": "accepted" },
            { "id": "consequences", "state": "done", "started": "2027-03-11T13:00:00Z", "finished": "2027-03-11T13:15:00Z", "report": "The pages follow the lists." },
            { "id": "report", "state": "done", "started": "2027-03-11T13:15:00Z", "finished": "2027-03-11T13:30:00Z", "report": "The plan was accepted." }
          ] } }
      ],
      "branch": [{ "since": "2027-03-11T13:30:00Z", "ended": "2027-03-11T13:35:00Z", "endedBy": "branch-cut", "to": "implementation", "branch": "feat/issue-61-list-order" }],
      "implementation": [{ "since": "2027-03-11T13:35:00Z", "ended": "2027-03-11T17:00:00Z", "endedBy": "outage", "held": true, "outage": "The computer was off.", "to": "implementation", "detail": "Alike entries were being kept in place.",
        "stages": [
          { "id": "S1", "name": "The number of an entry", "state": "done", "rows": ["order-key", "sort-tool"], "started": "2027-03-11T13:35:00Z", "finished": "2027-03-11T14:30:00Z", "report": "Lists and the tool sort by number." },
          { "id": "S2", "name": "The first check", "kind": "check", "state": "done", "result": "passed", "started": "2027-03-11T14:30:00Z", "finished": "2027-03-11T14:50:00Z", "report": "Every list keeps its order." },
          { "id": "S3", "name": "Alike entries", "state": "current", "rows": ["stable-sort"], "started": "2027-03-11T14:50:00Z" },
          { "id": "S4", "name": "The second check", "kind": "check", "state": "todo" }
        ] }]
    },
    "blockers": {
      "waitsOn": [
        { "issue": 46, "repo": "other-owner/example-lib", "state": "OPEN", "build": "pre-built", "locality": "local-organization" },
        { "issue": 40, "state": "CLOSED", "stateReason": "NOT_PLANNED", "build": "dropped", "locality": "local-repository" },
        { "issue": 11, "repo": "outside-owner/example-tool", "state": "OPEN", "build": "blocking", "locality": "external" }
      ],
      "blocks": []
    }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `links`, `systems` | `links.boards` opens one system, `links.pages` the other, which is planned |
| `rows[0]` `order-key` | nine statements, each reference's § Label made by another line of the rule: its own label; a numbered heading; a heading with no number, its paragraph empty; a long heading, cut; a number from the headings; one from the anchor alone; the anchor's digits; an anchor with no digits; no anchor. While it is at work it has an as-built `summary`, a statement and a change too |
| `rows[1]` `stable-sort` | partially built: one of its stages done, one to come |
| `rows[5]` `sort-tool` | built as planned while the run goes on, in a group of its own |
| `rows[6]` `by-name`; `rows[7]` `old-order` | left for later, its option deferred and still open; a Row of no group |
| `wip.stages` | seven: done, with substages; a check that passed; one recorded late; a check that failed; one at work, its substages three deep; one to come with no id; one to come with a substage recorded done apart |
| `wip.open` | two points, one resolved |
| `wip.waits`, `wip.outages` | a wait that cut the plan in two visits; an outage that cut the implementation |
| `history.sizing` | a visit with no start |
| `history.plan` | two visits: the first with its check at work when the halt ended it, and the question asked there; the second accepted |
| `history.implementation` | an earlier visit to the step the run is at |
| `blockers.waitsOn` | pre-built; dropped, in this repository; blocking, of an organization outside |

**What board 15 must show:**

- in the header `building`; the systems `Lists · planned`, which opens its page, and `Books`, which opens its state
  board; `branch` `feat/issue-61-list-order`;
- the Pill `Work in progress` with the FullPulse, `step Implementation`; `depends on` with `example-lib#46`
  (`pre-built`, `organization`), `#40` (`dropped`, `repo`, `closed · not planned`) and `example-tool#11` (`blocking`,
  `external`);
- the first Tab `Now: Implementation`: the latest report,
  `The second check found two entries of one number in no order.`; `Stage S5 of 7 · 4 done`; the stages
  `S1 · The number of an entry · done`, `S2 · The first check · passed`,
  `S3 · Alike entries · done · time not recorded`, `S4 · The second check · failed`,
  `S5 · Two of one number · in progress`, open with the FullPulse, `The pages' lists · to come`, which has no id, and
  `S7 · Tests and guide · to come`; S1 with its two substages done, `Touched 2 Rows`, each with its own Pill, and
  `in the plan` with `plan.md#21-the-number`;
- S5's substages `✓ 5-1 Where it happens`; `▶ 5-2 Settle it · 1 of 2 done · at 5-2-2-1`, which holds
  `✓ 5-2-1 Compare the names` and `▶ 5-2-2 Signs in a name · 0 of 2 done · at 5-2-2-1`, which holds `▶ 5-2-2-1 Letters`
  and `… 5-2-2-2 Digits`; `… 5-3 Check it again`; the three at work each with the FullPulse; S7's `✓ 7-1 The examples`
  and, with no glyph, `7-2 The guide`;
- below them `1 open point`, `raised during Implementation, stage 3`, with its reference, the resolved one not drawn;
  the facts `last event` `implementation-stage`, `since`, `next` `Quality Review`, `plan` `plan.md` and `deviations`
  `1 recorded`;
- five Tabs more: Sizing, `Sized: the run starts at Interview.`, with no `since`; Interview,
  `2 of 2 questions answered`; Research, `2 of 2 questions returned · research complete`; Plan, `2 visits`; Branch,
  ``The branch: `feat/issue-61-list-order`.``. The earlier visit to Implementation stands in no Tab while the run is at
  that step, and has its line in the Timeline Tile;
- of the Plan's visits `Visit 1 of 2 · 1 of 4 plan stages done · waited on you`, its body
  `1 of 4 plan stages done · not accepted in this visit`, `1 · write · done`,
  `2 · check/accept · in progress when the step ended`, `3 · write consequences · not recorded`,
  `4 · report · not recorded`, then `Asked at the halt: 1 of 1 question answered`, `ended, waiting on you` and `then`
  `Waiting on you`; and `Visit 2 of 2 · 4 of 4 plan stages done`, open, its body
  `4 of 4 plan stages done · plan accepted`, its check `accepted`;
- the Rows' states: `order-key` `in progress` with the FullPulse, its lead sentence
  `Lists are ordered by number; two of one number are not settled yet.`, one statement `as planned` and `1 change`;
  `stable-sort` `partially built` with its summary; `sort-tool` `as planned`; the others `pending`; the option
  `deferred`, drawn as planned; three milestones, under `Gap`, `Considered` and `Verdict`;
- the § Chips, in this order, `§2.1`, `§2.2`, `§ Lists of one`, `§ What a list does when two of…`, `§3.1`, `§42?`,
  `§5?`, `§ the-empty-list` and `§`; the References' Legend; in the inspector `No paragraph under the heading.` for
  `Lists of one`, ` 42 may be 4.2.` for `§42?` and no such sentence for `§5?`;
- the groups Code 3, Tests 1, Documents 1, Left for later 1 and Tools 1, then the Row of no group, with no head;
- the Timeline Tile `10 h 5 min`, `so far`: Sizing `—`, its end 07:00; Interview `20 min`; Research `1 h 40 min`;
  `Plan · visit 1` `2 h`; `Plan · visit 2` `1 h`; Branch `5 min`; `Implementation · visit 1` `3 h 25 min`;
  `Implementation · visit 2` `1 h 35 min so far`; `not summed: Sizing (a bound not recorded)`;
- the Tiles: 8 Rows, `5 groups: Code, Tests, Documents, Left for later, Tools`; 3 options,
  `1 accepted · 1 deferred · 1 declined`; `7`, `build · 1 left for later`; `1 / 7`,
  `Rows built · 1 as planned · 1 partially built · 1 in progress · 4 pending · 1 left for later · 1 change`; `0`,
  `of at most 3 · no Quality Review yet`; the Tracers `Sizing + Research · 1 h 40 min`, `Research · 1 h 40 min`,
  `Plan · 3 h` and `Branch + Implementation · 5 h 5 min so far`, and the caption
  `Quality Review + Correction · not yet`.

**Board 16, `70-every-step`**: a tracking issue whose units land into one branch, with a unit at each step of a run. Its
Rows' ids are the states they show.

Its data, as a value (the file is the same value as two-space JSON, 46,027 bytes with its final line feed):

<details><summary>Board 16, <code>other-owner/example-plans/docs/plans/70-every-step/plan.json</code></summary>

```json
{
  "$comment": "A made-up tracking board whose units stand one at each step of a run, and land into one branch.",
  "schema": "plan-board/1", "repo": "other-owner/example-plans", "issue": 70, "slug": "70-every-step",
  "folder": "docs/plans/70-every-step", "kind": "tracking", "status": "building", "branch": "docs/issue-70-every-step",
  "title": "A unit at every step", "issueTitle": "Show a unit at every step of its run",
  "function": "Holds one unit in each state that a unit can stand in.",
  "sized": "2027-02-01T09:00:00Z",
  "baseline": { "ref": "main", "sha": "7a7b7c7", "date": "2027-02-01" }, "asBuilt": null,
  "systems": [
    { "slug": "lists", "name": "Lists", "top": "Lists", "slot": 7, "status": "planned" },
    { "slug": "books", "name": "Books", "top": "Books", "slot": 8, "status": "built" },
    { "slug": "tools", "name": "Tools", "top": "Tools", "slot": 11, "status": "built" }
  ],
  "milestones": [
    { "column": "gap", "label": "The states named", "date": "2027-02-01T18:00:00Z" },
    { "column": "verdict", "label": "The units filed", "date": "2027-02-04T10:00:00Z" }
  ],
  "trail": [
    { "date": "2027-02-01T09:00:00Z", "label": "Sized: a tracking issue" },
    { "date": "2027-02-04T10:00:00Z", "label": "20 of 21 units filed" },
    { "date": "2027-02-10T12:00:00Z", "label": "#71 landed into the branch", "ref": "PR #101" }
  ],
  "documents": [{ "label": "The architecture", "path": "architecture.md" }],
  "rows": [
    { "id": "landed", "group": "Lists", "name": "A unit that has landed", "system": "lists",
      "gap": { "kind": "missing", "summary": "Lists have no head." }, "options": [],
      "verdict": { "kind": "build", "summary": "Give each list a head." },
      "asBuilt": { "state": "landed", "summary": "Each list has a head." },
      "unit": { "n": 1, "slug": "landed", "issue": 71, "blockedBy": [], "versions": "0.3.0", "folder": "71-landed/", "board": "71-landed/dashboard.html", "branch": "feat/issue-71-landed",
        "landing": { "pr": 101, "merge": "6a6b6c6", "into": "feat/issue-70-every-step" },
        "dump": { "merge": "6a6b6c6", "dumps": 1, "changed": true, "lines": [420, 455], "classes": [40, 43], "members": [210, 231], "added": { "classes": 4, "members": 25 }, "removed": { "classes": 1, "members": 4 } } } },
    { "id": "sizing", "group": "Lists", "name": "A unit being sized", "system": "lists",
      "gap": { "kind": "missing", "summary": "Lists have no foot." }, "options": [],
      "verdict": { "kind": "build", "summary": "Give each list a foot." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 2, "slug": "sizing", "issue": 72, "blockedBy": [71], "folder": "72-sizing/", "board": "72-sizing/dashboard.html",
        "live": { "step": "sizing", "since": "2027-03-12T08:20:00Z", "updated": "2027-03-12T08:20:00Z", "detail": "Its systems are being named.",
          "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"] } } },
    { "id": "interview", "group": "Lists", "name": "A unit that waits at its interview", "system": "lists",
      "gap": { "kind": "unclear", "summary": "An empty list has no meaning." }, "options": [],
      "verdict": { "kind": "build", "summary": "Say what an empty list means." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 3, "slug": "interview", "issue": 73, "blockedBy": [], "folder": "73-interview/", "board": "73-interview/dashboard.html",
        "live": { "step": "halted", "resume": "interview", "since": "2027-03-12T07:30:00Z", "updated": "2027-03-12T07:30:00Z", "detail": "One question is left.", "waitingOn": "What an empty list shows.",
          "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "interview": [
            { "text": "May a list be empty?", "options": ["Yes.", "No."], "answer": "Yes.", "asked": "2027-03-12T07:10:00Z", "answered": "2027-03-12T07:25:00Z" },
            { "text": "What does an empty list show?", "options": ["Nothing.", "A line that says so."], "answer": null, "asked": "2027-03-12T07:30:00Z", "answered": null }
          ],
          "history": { "sizing": [{ "since": "2027-03-12T06:50:00Z", "ended": "2027-03-12T07:05:00Z", "endedBy": "sized", "to": "interview" }] } } } },
    { "id": "research", "group": "Lists", "name": "A unit at its research", "system": "lists",
      "gap": { "kind": "unclear", "summary": "Long lists are slow." }, "options": [],
      "verdict": { "kind": "build", "summary": "Read a long list in parts." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 4, "slug": "research", "issue": 74, "blockedBy": [], "folder": "74-research/", "board": "74-research/dashboard.html",
        "live": { "step": "research", "since": "2027-03-11T09:00:00Z", "updated": "2027-03-12T08:10:00Z", "detail": "One finding is being verified.",
          "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "research": { "phase": "verification", "drafted": 5, "since": { "planning": "2027-03-11T09:00:00Z", "research": "2027-03-11T10:00:00Z", "verification": "2027-03-12T07:00:00Z" } },
          "questions": [
            { "question": "last-part", "rows": ["parts"], "state": "planning" },
            { "question": "first-part", "rows": ["parts"], "state": "researching", "started": "2027-03-12T08:00:00Z" },
            { "question": "page-size", "rows": ["sizes"], "findings": "research/page-size.md", "state": "returned", "started": "2027-03-11T10:00:00Z", "returned": "2027-03-12T07:40:00Z" },
            { "question": "long-lists", "rows": ["parts", "sizes"], "findings": "research/long-lists.md", "state": "verifying", "started": "2027-03-11T10:00:00Z", "returned": "2027-03-11T18:00:00Z" },
            { "question": "other-tools", "rows": [], "findings": "research/other-tools.md", "state": "complete", "started": "2027-03-11T10:00:00Z", "returned": "2027-03-11T12:00:00Z" }
          ],
          "rowNames": { "parts": "The parts of a list", "sizes": "How long a part is" },
          "event": { "name": "research-verifying", "at": "2027-03-12T08:10:00Z", "note": "long-lists" },
          "recon": {
            "sizing": { "ended": "2027-03-11T08:00:00Z", "sized": "2027-03-11T08:00:00Z" },
            "interview": { "ended": "2027-03-11T09:00:00Z", "interview": [{ "text": "How long may a list be?", "options": [], "answer": "As long as it needs.", "answered": "2027-03-11T08:50:00Z" }], "trail": [{ "date": "2027-03-11T09:00:00Z", "label": "Interview answered" }] }
          } } } },
    { "id": "architecture", "group": "Lists", "name": "A unit at its architecture", "system": "lists",
      "gap": { "kind": "missing", "summary": "Lists cannot hold lists." }, "options": [],
      "verdict": { "kind": "build", "summary": "Let a list hold lists." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 5, "slug": "architecture", "issue": 75, "blockedBy": [], "folder": "75-architecture/", "board": "75-architecture/dashboard.html",
        "live": { "step": "architecture", "since": "2027-03-11T14:00:00Z", "updated": "2027-03-12T08:00:00Z", "detail": "Four units of its own are being checked.",
          "steps": ["sizing", "interview", "research", "architecture", "document", "landing", "merge", "sub-issues", "implementation", "landed"],
          "architecture": { "stages": [
            { "id": "write", "state": "done", "started": "2027-03-11T14:00:00Z", "finished": "2027-03-12T07:50:00Z", "report": "Four units, in one order." },
            { "id": "check", "state": "current", "started": "2027-03-12T07:50:00Z" }, { "id": "report", "state": "todo" }, { "id": "consequences", "state": "todo" }
          ] },
          "history": { "research": [{ "since": "2027-03-11T10:00:00Z", "ended": "2027-03-11T14:00:00Z", "endedBy": "research-complete", "to": "architecture", "research": { "phase": "complete", "since": { "complete": "2027-03-11T14:00:00Z" }, "nothing": true } }] } } } },
    { "id": "plan", "group": "Lists", "name": "A unit at its plan", "system": "lists",
      "gap": { "kind": "stale", "summary": "A list keeps entries that are gone." }, "options": [],
      "verdict": { "kind": "build", "summary": "Take them out when a list is read." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 6, "slug": "plan", "issue": 76, "blockedBy": [71], "folder": "76-plan/", "board": "76-plan/dashboard.html",
        "live": { "step": "plan", "since": "2027-03-12T06:00:00Z", "updated": "2027-03-12T08:05:00Z", "detail": "The plan is being checked.",
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "plan": { "state": "re-pass", "from": "parent", "stages": [
            { "id": "re-pass", "state": "todo" }, { "id": "write", "state": "done", "late": true, "report": "The plan names every list." },
            { "id": "check", "state": "current", "started": "2027-03-12T07:30:00Z" }, { "id": "consequences", "state": "todo" }, { "id": "report", "state": "todo" }
          ] },
          "verdicts": { "written": 3, "total": 7 } } } },
    { "id": "branch", "group": "Lists", "name": "A unit at its branch", "system": "lists",
      "gap": { "kind": "duplicated", "summary": "Two lists hold the same entries." }, "options": [],
      "verdict": { "kind": "build", "summary": "Keep one of them." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 7, "slug": "branch", "issue": 77, "blockedBy": [], "folder": "77-branch/", "board": "77-branch/dashboard.html",
        "live": { "step": "branch", "since": "2027-03-12T08:25:00Z", "updated": "2027-03-12T08:25:00Z", "branch": "fix/issue-77-branch",
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "event": { "name": "plan-accepted", "at": "2027-03-12T08:25:00Z" },
          "history": { "plan": [{ "since": "2027-03-12T06:00:00Z", "ended": "2027-03-12T08:25:00Z", "endedBy": "plan-accepted", "to": "branch", "plan": { "state": "re-pass", "from": "existing", "against": "8a8b8c8" } }] } } } },
    { "id": "implementation", "group": "Lists", "name": "A unit at its implementation", "system": "lists",
      "gap": { "kind": "missing", "summary": "Rows of a list have no names." }, "options": [],
      "verdict": { "kind": "build", "summary": "Name each row." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 8, "slug": "implementation", "issue": 78, "blockedBy": [71], "folder": "78-implementation/", "board": "78-implementation/dashboard.html",
        "live": { "step": "implementation", "since": "2027-03-12T07:00:00Z", "updated": "2027-03-12T08:15:00Z", "detail": "The ends of a list are at work.", "branch": "feat/issue-78-implementation",
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "stages": [
            { "id": "S1", "name": "The names", "state": "done", "rows": ["row-names"], "started": "2027-03-12T07:00:00Z", "finished": "2027-03-12T07:50:00Z", "report": "Each row has a name." },
            { "id": "S2", "name": "The ends", "state": "current", "rows": ["row-names", "ends"], "started": "2027-03-12T07:50:00Z" },
            { "id": "S3", "name": "A check", "kind": "check", "state": "todo" }
          ],
          "rowNames": { "row-names": "The names of rows" }, "deviations": 2,
          "event": { "name": "implementation-stage", "at": "2027-03-12T07:50:00Z", "note": "S1 reported done; S2 next" } } } },
    { "id": "review", "group": "Lists", "name": "A unit at its review", "system": "lists",
      "gap": { "kind": "untested", "summary": "Nothing tests a long list." }, "options": [],
      "verdict": { "kind": "build", "summary": "Test a list of a thousand rows." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 9, "slug": "review", "issue": 79, "blockedBy": [], "folder": "79-review/", "board": "79-review/dashboard.html",
        "live": { "step": "qa", "since": "2027-03-12T08:00:00Z", "updated": "2027-03-12T08:00:00Z", "detail": "The first review runs.", "branch": "feat/issue-79-review", "qa": [], "qaMax": 3,
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "history": { "implementation": [{ "since": "2027-03-11T15:00:00Z", "ended": "2027-03-12T08:00:00Z", "endedBy": "qa-pass", "to": "qa" }] } } } },
    { "id": "correction", "group": "Books", "name": "A unit at its second fix", "system": "books",
      "gap": { "kind": "wrong", "summary": "A page shows a list twice." }, "options": [],
      "verdict": { "kind": "build", "summary": "Show each list once." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 10, "slug": "correction", "issue": 80, "blockedBy": [], "folder": "80-correction/", "board": "80-correction/dashboard.html",
        "live": { "step": "remediation", "since": "2027-03-12T07:20:00Z", "updated": "2027-03-12T07:20:00Z", "detail": "A list is still shown twice on a long page.", "branch": "fix/issue-80-correction", "qaMax": 3,
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "qa": [
            { "pass": 1, "verdict": "changes-requested", "at": "2027-03-11T16:00:00Z", "route": "remediation", "findings": { "documentation": 0, "test": 1, "code": 1 }, "severity": { "minor": 0, "other": 2 } },
            { "pass": 2, "verdict": "changes-requested", "at": "2027-03-12T07:20:00Z", "route": "remediation", "findings": { "documentation": 0, "test": 0, "code": 1 }, "severity": { "minor": 0, "other": 1 } }
          ],
          "remediation": { "pass": 2, "route": "remediation" },
          "history": {
            "qa": [
              { "since": "2027-03-11T15:00:00Z", "ended": "2027-03-11T16:00:00Z", "endedBy": "qa-pass", "to": "remediation", "qa": [{ "pass": 1, "verdict": "changes-requested", "at": "2027-03-11T16:00:00Z", "route": "remediation", "findings": { "documentation": 0, "test": 1, "code": 1 }, "severity": { "minor": 0, "other": 2 } }] },
              { "since": "2027-03-11T17:00:00Z", "ended": "2027-03-12T07:20:00Z", "endedBy": "qa-pass", "to": "remediation", "qa": [{ "pass": 2, "verdict": "changes-requested", "at": "2027-03-12T07:20:00Z", "route": "remediation", "findings": { "documentation": 0, "test": 0, "code": 1 }, "severity": { "minor": 0, "other": 1 } }] }
            ],
            "remediation": [{ "since": "2027-03-11T16:00:00Z", "ended": "2027-03-11T17:00:00Z", "endedBy": "qa-pass", "to": "qa", "remediation": { "pass": 1, "route": "remediation", "steps": [{ "id": "fixes", "name": "Fixes", "state": "done", "started": "2027-03-11T16:00:00Z", "finished": "2027-03-11T17:00:00Z", "report": "A short page shows each list once." }] } }]
          } } } },
    { "id": "document", "group": "Books", "name": "A unit at its documents", "system": "books",
      "gap": { "kind": "missing", "summary": "A page has no guide." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write one." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 11, "slug": "document", "issue": 81, "blockedBy": [], "folder": "81-document/", "board": "81-document/dashboard.html",
        "live": { "step": "document", "since": "2027-03-12T07:40:00Z", "updated": "2027-03-12T08:20:00Z", "detail": "The guide and the CHANGELOG are at work.", "branch": "feat/issue-81-document", "qaMax": 3,
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "qa": [{ "pass": 1, "verdict": "changes-requested", "at": "2027-03-12T07:20:00Z", "route": "on-the-spot", "findings": { "documentation": 1, "test": 0, "code": 1 }, "severity": { "minor": 2, "other": 0 }, "report": "build/reports/books/index.html" }],
          "history": { "remediation": [{ "since": "2027-03-12T07:20:00Z", "ended": "2027-03-12T07:40:00Z", "endedBy": "document", "to": "document", "remediation": { "pass": 1, "route": "on-the-spot", "steps": [{ "id": "fixes", "name": "Fixes", "state": "done", "started": "2027-03-12T07:20:00Z", "finished": "2027-03-12T07:40:00Z", "report": "A page is named as its list names it." }] } }] },
          "document": { "tasks": [
            { "id": "read-again", "name": "The documents read again", "state": "done", "started": "2027-03-12T07:40:00Z", "finished": "2027-03-12T08:00:00Z", "report": "Two sentences were wrong." },
            { "id": "guide", "name": "The guide", "state": "current", "started": "2027-03-12T08:00:00Z" },
            { "id": "changelog", "name": "The CHANGELOG", "state": "current", "started": "2027-03-12T08:05:00Z" },
            { "id": "last-look", "state": "todo" }
          ] } } } },
    { "id": "landing", "group": "Books", "name": "A unit at its landing", "system": "books",
      "gap": { "kind": "stale", "summary": "A page names a list that is gone." }, "options": [],
      "verdict": { "kind": "build", "summary": "Name the lists there are." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 12, "slug": "landing", "issue": 82, "blockedBy": [], "folder": "82-landing/", "board": "82-landing/dashboard.html",
        "live": { "step": "landing", "since": "2027-03-12T08:10:00Z", "updated": "2027-03-12T08:12:00Z", "branch": "fix/issue-82-landing", "qaMax": 3,
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "qa": [{ "pass": 1, "verdict": "approved", "at": "2027-03-12T07:00:00Z" }],
          "event": { "name": "landing", "at": "2027-03-12T08:12:00Z", "note": "land accepted, PR #102" } } } },
    { "id": "merge", "group": "Books", "name": "A unit at its merge", "system": "books",
      "gap": { "kind": "wrong", "summary": "A page ends before its last list." }, "options": [],
      "verdict": { "kind": "build", "summary": "Show every list." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 13, "slug": "merge", "issue": 83, "blockedBy": [], "folder": "83-merge/", "board": "83-merge/dashboard.html",
        "live": { "step": "merge", "since": "2027-03-12T08:28:00Z", "updated": "2027-03-12T08:28:00Z", "branch": "fix/issue-83-merge", "qaMax": 3,
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "qa": [{ "pass": 1, "verdict": "approved", "at": "2027-03-11T17:30:00Z", "findings": { "documentation": 0, "test": 0, "code": 0 } }],
          "event": { "name": "merge", "at": "2027-03-12T08:28:00Z", "note": "merging PR #103" },
          "history": {
            "sizing": [{ "since": "2027-03-11T09:00:00Z", "ended": "2027-03-11T09:10:00Z", "endedBy": "sized", "to": "plan" }],
            "plan": [{ "since": "2027-03-11T09:10:00Z", "ended": "2027-03-11T10:00:00Z", "endedBy": "plan-accepted", "to": "branch" }],
            "branch": [{ "since": "2027-03-11T10:00:00Z", "ended": "2027-03-11T10:05:00Z", "endedBy": "branch-cut", "to": "implementation", "branch": "fix/issue-83-merge" }],
            "implementation": [{ "since": "2027-03-11T10:05:00Z", "ended": "2027-03-11T16:30:00Z", "endedBy": "qa-pass", "to": "qa", "stages": [{ "id": "S1", "name": "The last list", "state": "done", "rows": ["last-list"], "started": "2027-03-11T10:05:00Z", "finished": "2027-03-11T16:30:00Z", "report": "A page shows every list." }] }],
            "qa": [{ "since": "2027-03-11T16:30:00Z", "ended": "2027-03-11T17:30:00Z", "endedBy": "qa-pass", "to": "document", "qa": [{ "pass": 1, "verdict": "approved", "at": "2027-03-11T17:30:00Z", "findings": { "documentation": 0, "test": 0, "code": 0 } }] }],
            "document": [{ "since": "2027-03-11T17:30:00Z", "ended": "2027-03-12T08:00:00Z", "endedBy": "landing", "to": "landing", "document": { "tasks": [{ "id": "changelog", "name": "The CHANGELOG", "state": "done", "finished": "2027-03-12T08:00:00Z" }] } }],
            "landing": [{ "since": "2027-03-12T08:00:00Z", "ended": "2027-03-12T08:28:00Z", "endedBy": "merge", "to": "merge", "event": { "name": "landing", "at": "2027-03-12T08:02:00Z", "note": "land accepted, PR #103" } }]
          } } } },
    { "id": "escalated", "group": "Books", "name": "A unit whose scope is decided again", "system": "books",
      "gap": { "kind": "missing", "summary": "No page can be turned." }, "options": [],
      "verdict": { "kind": "build", "summary": "Turn them one by one." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 14, "slug": "escalated", "issue": 84, "blockedBy": [], "folder": "84-escalated/", "board": "84-escalated/dashboard.html",
        "live": { "step": "escalated", "last": "research", "since": "2027-03-12T06:40:00Z", "updated": "2027-03-12T06:40:00Z", "detail": "It needs a second system.",
          "steps": ["sizing", "interview", "research", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"],
          "history": { "research": [{ "since": "2027-03-12T06:00:00Z", "ended": "2027-03-12T06:40:00Z", "endedBy": "escalated", "to": "escalated" }] } } } },
    { "id": "cancelled", "group": "Books", "name": "A unit whose run was cancelled", "system": "books",
      "gap": { "kind": "duplicated", "summary": "Two pages show one list." }, "options": [],
      "verdict": { "kind": "build", "summary": "Keep one page." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 15, "slug": "cancelled", "issue": 85, "blockedBy": [], "folder": "85-cancelled/", "board": "85-cancelled/dashboard.html",
        "live": { "step": "cancelled", "status": "abandoned", "since": "2027-03-11T12:00:00Z", "updated": "2027-03-11T12:00:00Z", "detail": "Both pages are needed.",
          "steps": ["sizing", "plan", "branch", "implementation", "qa", "remediation", "document", "landing", "merge", "landed"] } } },
    { "id": "no-mirror", "group": "Books", "name": "A unit whose run is not seen", "system": "books",
      "gap": { "kind": "unclear", "summary": "A page has no size." }, "options": [],
      "verdict": { "kind": "build", "summary": "Give each page a size." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 16, "slug": "no-mirror", "issue": 86, "blockedBy": [] } },
    { "id": "complete", "group": "Books", "name": "A unit that is complete", "system": "books",
      "gap": { "kind": "missing", "summary": "A page has no number." }, "options": [],
      "verdict": { "kind": "build", "summary": "Number the pages." }, "asBuilt": { "state": "complete", "summary": "Every page has a number." },
      "unit": { "n": 17, "slug": "complete", "issue": 87, "blockedBy": [], "folder": "87-complete/", "board": "87-complete/dashboard.html", "branch": "feat/issue-87-complete" } },
    { "id": "next", "group": "Tools", "name": "The unit up next", "system": "tools",
      "gap": { "kind": "missing", "summary": "No tool reads a page." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write one." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 18, "slug": "next", "issue": 88, "blockedBy": [86, 89] } },
    { "id": "dropped", "group": "Tools", "name": "A unit that was dropped", "system": "tools",
      "gap": { "kind": "missing", "summary": "No tool writes a page." }, "options": [],
      "verdict": { "kind": "build", "summary": "Write one." }, "asBuilt": { "state": "dropped", "summary": "A page is written by hand." },
      "unit": { "n": 19, "slug": "dropped", "issue": 89, "blockedBy": [] } },
    { "id": "deferred", "group": "Tools", "name": "A unit moved to another issue", "system": "tools",
      "gap": { "kind": "missing", "summary": "No tool compares two pages." }, "options": [],
      "verdict": { "kind": "build", "summary": "Compare them line by line." }, "asBuilt": { "state": "deferred", "issue": "other-owner/example-lib#5" },
      "unit": { "n": 20, "slug": "deferred", "issue": 90, "blockedBy": [] } },
    { "id": "later", "group": "Tools", "name": "A unit left for later", "system": "tools",
      "gap": { "kind": "missing", "summary": "No tool prints a page." }, "options": [],
      "verdict": { "kind": "leave", "summary": "Nobody prints one yet." }, "asBuilt": { "state": "pending" },
      "unit": { "n": 21, "slug": "later", "blockedBy": [] } }
  ],
  "wip": {
    "step": "implementation", "since": "2027-02-04T10:00:00Z", "updated": "2027-03-12T08:30:00Z",
    "detail": "One unit has landed into the branch; fifteen are at work.",
    "steps": ["sizing", "interview", "research", "architecture", "sub-issues", "implementation", "document", "landing", "merge", "landed"],
    "line": { "name": "one-branch", "into": "feat/issue-70-every-step", "at": "2027-02-01T09:00:00Z" },
    "current": ["sizing.built", "interview.built", "research.built", "architecture.built", "plan.built", "branch.built", "implementation.built", "review.built", "correction.built", "document.built", "landing.built", "merge.built", "escalated.built", "cancelled.built", "no-mirror.built"],
    "next": "next",
    "waits": [{ "step": "architecture", "since": "2027-02-02T12:00:00Z", "ended": "2027-02-03T08:00:00Z", "by": "halted" }],
    "history": {
      "sizing": [{ "since": "2027-02-01T08:30:00Z", "ended": "2027-02-01T09:00:00Z", "endedBy": "sized", "to": "interview" }],
      "interview": [{ "since": "2027-02-01T09:00:00Z", "ended": "2027-02-01T10:30:00Z", "endedBy": "research-planning", "to": "research",
        "interview": [{ "text": "Which states does a unit have?", "options": [], "answer": "One for each step.", "asked": "2027-02-01T09:10:00Z", "answered": "2027-02-01T10:20:00Z" }] }],
      "research": [{ "since": "2027-02-01T10:30:00Z", "ended": "2027-02-01T18:00:00Z", "endedBy": "research-complete", "to": "architecture",
        "research": { "phase": "complete", "drafted": 1, "since": { "planning": "2027-02-01T10:30:00Z", "research": "2027-02-01T11:00:00Z", "verification": "2027-02-01T16:00:00Z", "complete": "2027-02-01T18:00:00Z" } },
        "questions": [{ "question": "unit-states", "rows": [], "findings": "research/unit-states.md", "state": "complete", "started": "2027-02-01T11:00:00Z", "returned": "2027-02-01T16:00:00Z" }] }],
      "architecture": [
        { "since": "2027-02-01T18:00:00Z", "ended": "2027-02-02T12:00:00Z", "endedBy": "halted", "held": true, "to": "halted",
          "asked": [{ "step": "architecture", "text": "Do the units land into one branch?", "options": ["Into one branch.", "Each by itself."], "answer": "Into one branch.", "asked": "2027-02-02T12:00:00Z", "answered": "2027-02-03T08:00:00Z" }],
          "architecture": { "stages": [
            { "id": "write", "state": "current", "started": "2027-02-02T10:00:00Z", "reopened": "Two units stood in one state.", "rounds": [{ "started": "2027-02-01T18:00:00Z", "finished": "2027-02-02T09:00:00Z", "report": "Twenty units." }] },
            { "id": "check", "state": "todo", "rounds": [{ "started": "2027-02-02T09:00:00Z", "finished": "2027-02-02T10:00:00Z", "report": "Two units stand in one state.", "result": "sent back" }] },
            { "id": "report", "state": "todo" }, { "id": "consequences", "state": "todo" }
          ] } },
        { "since": "2027-02-03T08:00:00Z", "ended": "2027-02-03T17:00:00Z", "endedBy": "plan-accepted", "to": "sub-issues",
          "architecture": { "stages": [
            { "id": "write", "state": "done", "started": "2027-02-02T10:00:00Z", "finished": "2027-02-03T12:00:00Z", "report": "Twenty-one units.", "reopened": "Two units stood in one state.", "rounds": [{ "started": "2027-02-01T18:00:00Z", "finished": "2027-02-02T09:00:00Z", "report": "Twenty units." }] },
            { "id": "check", "state": "done", "started": "2027-02-03T12:00:00Z", "finished": "2027-02-03T14:00:00Z", "report": "Each unit has a state of its own.", "result": "accepted", "rounds": [{ "started": "2027-02-02T09:00:00Z", "finished": "2027-02-02T10:00:00Z", "report": "Two units stand in one state.", "result": "sent back" }] },
            { "id": "report", "state": "done", "started": "2027-02-03T14:00:00Z", "finished": "2027-02-03T16:00:00Z", "report": "The units stand as they were put." },
            { "id": "consequences", "state": "done", "started": "2027-02-03T16:00:00Z", "finished": "2027-02-03T17:00:00Z", "report": "Lists change before pages." }
          ] } }
      ],
      "sub-issues": [{ "since": "2027-02-03T17:00:00Z", "ended": "2027-02-04T10:00:00Z", "endedBy": "sub-issues-filed", "to": "implementation", "units": { "done": 20, "total": 21 },
        "document": { "tasks": [{ "id": "documents", "name": "The plan's documents on the branch", "state": "done", "started": "2027-02-03T17:00:00Z", "finished": "2027-02-04T09:00:00Z", "report": "The architecture stands on the branch." }] } }]
    },
    "blockers": { "waitsOn": [], "blocks": [] }
  }
}
```

</details>

| Part of it | The case |
|---|---|
| `systems` | three, one planned; none opens anything |
| `wip.line`, `wip.steps` | its units land into the branch `feat/issue-70-every-step`, and it lands last |
| `wip.current` | fifteen units, by their `built` Cells |
| `wip.next`, `rows[17]` `next` | the unit up next, blocked by one whose run is not seen here, #86, and one that was dropped, #89 |
| `rows[0]` `landed` | its pull request, its merge, the branch it landed into, its version, and an ABI dump with every figure |
| `rows[1]` to `rows[12]` | a unit's mirror at each step of a run, from Sizing to Merge |
| `rows[2]` `interview` | it waits: one question answered, one not |
| `rows[3]` `research` | a question in each of the five states; two Rows named from `rowNames`; Sizing and Interview in `recon` |
| `rows[4]` `architecture` | a unit that is a tracking issue itself, with nothing to research |
| `rows[5]` `plan` | a re-pass with a stage not recorded, one recorded late and its check at work; `verdicts` 3 of 7 |
| `rows[6]` `branch` | its plan was an existing one, verified against `8a8b8c8` |
| `rows[7]` `implementation` | three stages, a Row named and one by its id; `deviations` 2 |
| `rows[8]` `review` | its first review runs and is not recorded yet; a visit to Implementation with no stage |
| `rows[9]` `correction` | the fix of its second review, with no stage recorded; two visits to Quality Review and the first fix in its history |
| `rows[10]` `document` | two Document stages at work at once, one stage named from its id; a review fixed on the spot, with its test report |
| `rows[11]` `landing` | the land accepted, by its event's note; a review whose findings are not recorded |
| `rows[12]` `merge` | a visit to each step before Merge but the fix |
| `rows[13]` `escalated` | from its Research, by `last` |
| `rows[14]` `cancelled` | cancelled by its step and its status |
| `rows[15]` `no-mirror`; `rows[16]` `complete` | at work with no mirror; complete and not merged |
| `rows[18]` `dropped`; `rows[19]` `deferred`; `rows[20]` `later` | dropped; moved to `other-owner/example-lib#5`; left for later and not filed |
| `wip.waits`, `history.architecture` | a wait between two visits; `write` in its second round, and the check sent back |
| `history.sub-issues` | 20 of 21 units filed, with one Document stage of the plan |
| `wip` | no `event` and no `qa` |

**What board 16 must show:**

- in the header the chain `1 of 18 landed`; the fifteen units at work in the order of the Rows, among them `#72`
  `in progress (Sizing)`, `#73` `waiting on you`, `#79` `in progress (Quality Review)`, `#80`
  `in progress (Correction of Quality Review 2)`, `#84` `escalated`, `#85` `run cancelled` and `#86` `in progress`;
  `#88` `up next`, `blocked by` `#86` and `#89`; `1 complete, not merged · 1 dropped · 1 deferred · 1 left for later`; a
  StepBar of eighteen steps, one done, sixteen at work, one to come;
- `branch` `feat/issue-70-every-step`, the branch its units land into; no fact `status`; `as built` `— · not landed`;
- the phase's Card: ten steps, five done, Implementation at work and four to come;
  `The chain · 1 of 18 units landed · 1 complete, not merged · 1 dropped · 1 deferred · 1 left for later`; the first Tab
  `Now: Implementation`: the report `One unit has landed into the branch; fifteen are at work.`,
  `15 units at work: each has its own Card below.`, the facts `since`, `next` `Document` and `deviations` `0 recorded`,
  with no `last event` and no `plan`;
- its other Tabs: Sizing, `Sized: the run starts at Interview.`; Interview, `1 of 1 question answered`; Research,
  `1 of 1 question returned · research complete`, `bears on no Row: the whole Considered column`; Architecture,
  `2 visits`; Sub-issues, `20 of 21 units filed as sub-issues` and `The plan's Document stages: 1 of 1 done`;
- of the Architecture's visits `Visit 1 of 2 · 0 of 4 architecture stages done · waited on you`, its body
  `0 of 4 architecture stages done · not made final in this visit`,
  `1 · write, round 2 · in progress when the step ended · after round 1`, with `Reopened`, its reason and `Round 1`,
  `2 · check/accept · not recorded · after round 1, sent back`, `3 · report · not recorded`,
  `4 · write consequences · not recorded`, then `Asked at the halt: 1 of 1 question answered`; and
  `Visit 2 of 2 · 4 of 4 architecture stages done`, open, its body
  `4 of 4 architecture stages done · architecture final`, `1 · write, round 2 · done · after round 1` and
  `2 · check/accept, round 2 · accepted · after round 1, sent back`;
- fifteen Cards in the order of the Rows, each `In progress · unit <n>`:
  - #72 `run at Sizing`, with its first Tab alone;
  - #73 in the tone warning, `waiting on you` with the Ring, `at Interview`,
    `What it waits on is under “Waiting on you”.`; `Now: Waiting on you (Interview)`, `One question is left.`,
    `1 of 2 questions answered · 1 waiting`;
  - #74 `3 of 5 returned · open:` with `last-part` and `first-part`; the phases planning and research done and
    verification at work; `3 of 5 questions returned · 1 verifying`; the five states of a question;
    `bears on The parts of a list, How long a part is`; Sizing and Interview read back, `Sized`, the question and
    `Interview answered`;
  - #75 `Architecture stage 2 of 4: check/accept · 1 done`; its Research
    `Nothing to research: no question needed research, so the next step followed.`;
  - #76 `Plan stage 3 of 5: check/accept · 1 done`; `1 · re-pass · not recorded`,
    `2 · write · done · time not recorded`, `3 · check/accept · in progress`, `4 · write consequences · to come`,
    `5 · report · to come`; `3 of 7 verdicts written`, with no `Still to write`;
  - #77 `Plan accepted; the branch is confirmed next.`; its Plan `re-pass verifying the existing plan against 8a8b8c8`
    and `plan accepted`, both done;
  - #78 `Stage S2 of 3 · 1 done`; `Touches 2 Rows` with `The names of rows` and `ends`; `S3 · A check · to come`;
    `deviations` `2 recorded`;
  - #79 `Quality Review 1 running · at most 3 reviews`, `in progress`; its Implementation `No stage was recorded.`;
  - #80 `run at Correction of Quality Review 2`; `Answering Quality Review 2 · changes requested`;
    `Route: a Correction, then the next review.`; `1 finding (1 other; 1 code)`; the two stages its route takes,
    `Fixes for Quality Review 2's findings` at work and `Quality Review 3, of at most 3` to come, with the note that
    says none is recorded; `Before this one` with
    `Correction: answering Quality Review 1 · a Correction, then the next review`; its Tab Quality Review
    `2 Quality Reviews`, the first `Quality Review 1 · 2 findings (2 other; 1 test, 1 code) · changes requested`;
  - #81 `1 of 4 stages done · 2 in parallel`, `The guide` and `The CHANGELOG` at work, `Last look · to come`;
    ``The test report of Quality Review 1: `build/reports/books/index.html` (a build output, not committed)``; in its
    facts `fixed` and `2 findings (2 minor; 1 documentation, 1 code)`; its Tab Correction, one visit,
    `Answering Quality Review 1`, `Route: fixed on the spot, no additional review.`, `Fixes · done`;
  - #82 the first Tab's words with `the land is accepted (PR #102)`; `Quality Review 1` `approved`,
    `findings not recorded`;
  - #83 `The pull request PR #103 is being merged; landed follows the merge.`; `0 findings`; a Tab of one visit for each
    step before Merge, and Correction with `The history records nothing for this step.`;
  - #84 in the tone serious, `escalated` with the Ring, `at Research`,
    `Escalated: the run waits while the issue's scope is re-decided.`; `Now: Escalated (Research)`,
    `No research event recorded yet.`;
  - #85 in the tone critical, `run cancelled` with no mark, its detail `Both pages are needed.`, no StepBar and no Tabs;
  - #86 `Its run is not mirrored here: its board is not in this tree yet.`;
  - every other step of these runs that has finished with nothing recorded:
    `The history records nothing for this step.`;
- no Card of the unit up next; the Card `⏸ Waiting on you` with unit 3 alone: `What an empty list shows.`,
  `What does an empty list show?`, `the options: in its step Panel`, `its run resumes at Interview`; the Legend
  `The run` with the four tones of a Card;
- in the Tab Design the groups `Lists · 9 units`, `Books · 8 units` and `Tools · 4 units`; unit 1 `landed`, `PR #101`,
  `merge 6a6b6c6`, `40 → 43 classes (+4 −1) · 210 → 231 members (+25 −4)`; the units at work `in progress`, each with
  its run's word, its last review and `updated`, and marked with the FullPulse, #73 and #84 with the Ring alone; #87
  `complete`; #88 `UP NEXT` with the Ring; #89 `dropped`; #90 `deferred` `→` `example-lib#5`; the last unit
  `leave as is`, `pending`, with no Chip; the milestones `The states named` under `Gap` and `The units filed` under
  `Verdict`; `0 options` and `Not yet written.` in every Considered Cell;
- in the inspector unit 1 with `merged into the branch feat/issue-70-every-step`,
  `420 → 455 lines · 40 → 43 classes (+4 −1) · 210 → 231 members (+25 −4)` and `read at its merge` `6a6b6c6`;
- the Timeline Tile `38 days 4 h`, `so far`: Sizing `30 min`, Interview `1 h 30 min`, Research `7 h 30 min`,
  `Architecture · visit 1` `18 h`, `Architecture · visit 2` `9 h`, Sub-issues `17 h`, Implementation
  `35 days 23 h so far`; the Tracers `Sizing + Research · 8 h`, `Research + Architecture · 1 day 11 h`,
  `Architecture · 1 day 3 h` and `Implementation · 35 days 23 h so far`, and `no step of its own: no tracer`;
- the Tiles: 21 Units, `3 groups: Lists, Books, Tools`; `0`, `none yet`; `20`, `build · 1 left for later`; `1 / 18`,
  `units landed · 1 dropped · 1 landed · 1 complete · 15 in progress · 1 deferred · 1 pending · 1 left for later`; `0`,
  `no Quality Review yet`.


#### What the sixteen show between them, and what none shows

Every entry of every table of the kind, and of the shared tables it draws from, is drawn in one expected document or
another. The numbers are those of the boards above.

| The table | Its entries, by the board that shows each |
|---|---|
| `STATUSES` | planned 4, 8, 11; building 6, 7, 9, 15; built 2, 3, 5; abandoned 10. A tracking board has no such Pill: 1, 12, 13, 14, 16 |
| `HEAD_STATES` | working 1, 4, 6, 11, 13, 14, 15, 16; halted 7; escalated 9; cancelled 10; landed 2, 3, and into a branch 5; closed 12; not started 8 |
| `OPTION_STATES` | accepted and declined in 1 to 3 and most others; partial, deferred then partial, deferred then declined 5; deferred then accepted 2, 3; deferred and open 4, 9, 15 |
| `RESEARCH_STATES` | all five 16, unit 4; complete 11 too |
| `POINT_STATES` | open 6, 15; waiting 7, 16; answered 4, 5, 11, 13, 15, 16 |
| `STAGE_STATES` | done and to come in most; passed 5, 15; failed 15; in progress when the step ended 5, 15, 16; not started 5; recorded late 15, 16 |
| `PLAN_STAGE_STATES` | accepted 5, 14, 15, 16; sent back 11, 16; not recorded 15, 16 |
| `RUN_KINDS` | working, halted, escalated and cancelled 16; halted 1 too |
| `REVIEW_RESULTS` | passed, minor findings only, a review not used 5; other findings 2, 3, 6; running 9; no verdict recorded 10 |
| `IN_PLACE` | fixing 7; fixed 16, unit 11 |
| `BUILDS` | clear and blocking 6; pre-built and dropped 14, 15 |
| `LOCALITIES` | this repository, the organization and the parent organization 6; external 14, 15 |
| `HOLDS`, `BLOCKED` | blocks 1, 6; enables 5, 12, 14; the blocked Pill 1, 14, 16 |
| `AS_BUILT` | as planned, amended, deviated, dropped, deferred 5; landed and complete 1, 14, 16; partially built and in progress 15; pending in most |
| the marks | the FullPulse with the Ring 1, 4, 6, 11, 13 to 16; the Ring alone 1, 7, 9, 16; a unit up next 1, 14, 16; a column at work 11, 13, and held 9; the Arrows of a verdict being written 11 |
| the kinds of work | all in 5, with `other` for a step no table knows |

**What none shows**, which the component tests hold: a tracking issue's own run that waits, with its Group in the Card
of what waits; a foundation of a tracking issue with no Row yet; the bodies of the steps `boards` and `state-boards`
while a run is at them; the words `(not stated)`; a first Tab whose text is `Now` alone; a roadmap that was closed; a
list cut at its length, with ` …, and <n> more.`; an earlier round with a reason of its own; Rows of which none names a
group; and words of the data that a table does not know, but for the two boards 5 and 12 hold.

### The expected documents

`node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them beside the five that stand; run
twice, the second run changes no byte, and neither run changes a byte of the five. Each new one is then drawn by
`node bin/dashboards.js preview <document> --out <page>` and **read through in a browser before it is committed**, Tab
by Tab, against what its board must show and the tables of the displays, from [The header](#the-header) to [The Legends
and the footer](#the-legends-and-the-footer), boards 1 to 4 beside the skill's own HTML board of their data. What was
read, what it corrected, and each file's size go in `final-implementation.md`.

The preview draws a Row as its title and its Cells in a wrapping line, so the four columns stand there as Cells that
each name their column, not side by side; whether a renderer aligns them is its own. It draws a StepBar's step as its
text and its status in words (`✓ done`, `▸ current`, `to do`).

**What cannot be compared with the HTML board**: what [What is left to a renderer, and what is left
out](#what-is-left-to-a-renderer-and-what-is-left-out) leaves out or says otherwise. The reader has that table beside
the two boards, and a difference that is not in it is a finding.

**Their size is a risk to measure.** The sixteen data files hold 520,032 bytes. The five expected documents that stand
are 13 to 26 times as large as their data (`example-repo` 351,718 of 26,222; `example-app` 254,105 of 19,799;
`.example-boards` 590,642 of 23,075; `example-org` 185,656 of 13,066; `other-owner/example-org` 553,623 of 22,979), so
the sixteen may come to some megabytes together: perhaps less for boards 1 to 3, whose data is mostly prose that is
drawn once or twice. Four tests go over every expected document and grow with them: `test/gating/index.test.js`
(`:133`), `test/gating/elements/validate.test.js` (`:39`), `test/gating/contract/fixtures.test.js` (`:161-170`, `:893`)
and, through `drawnDocuments` of `test/gating/preview/support.js` (`:31`), the preview's. The sizes, and each set's time
before and after, are measured in the last stage and recorded in `final-implementation.md`; the whole suite takes 47 s
at the baseline on the machine the plan was measured on (896 cases). Where a test reads one document several times over,
it comes to parse each file once and share it, as `drawnDocuments` does; no board is left out of a test to save time.

### Errors and logging

- A fault of the data is a `failure` with rule problems, each with its rule, its place and a message that says what was
  received; nothing of the kind's code throws for any JSON value.
- The rules are those the repository work board gives: `data-document`, `field-required`, `field-type`, `field-form`,
  `entry-once` and `tree-depth`. None is added.
- A constructor throws a `TypeError` for a field that breaks its form; every value of the data is checked before it
  reaches one, so such a throw is a defect of the kind, which the nonfunctional cases on damaged data hold off.
- An address or a key that cannot be made is no fault: the words stand and open nothing.
- A step, a state or a word that no table knows is no fault: it is shown by its own words, or as the table says an
  unknown one reads ([Steps, names, states and their looks](#steps-names-states-and-their-looks)).
- The code logs nothing: it is pure, and its caller has the outcome.

### The tests

The [Test plan](#test-plan) gives each case's values. The sets are the package's, as
[R-12](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md) defines them; frameworks
`node:test` and `node:assert/strict`, with no mock library. Each case is a sentence in the package's style, what it
gives and what it expects written out by hand, and never "what another module gives". A test file opens with a comment
that says what it holds. Paths are under `dashboards-js/test/`.

| Set | What it holds here, and why there |
|---|---|
| component | each module by itself: every rule of this design once, in the file of the module that draws it, and each thing that no fixture board shows |
| gating | that the change may land: the kind on the sixteen fixture boards, its documents valid, in the writer's form, with their keys and Legends whole |
| deterministic | the same bytes for the same data, and keys that stay while the data grows |
| nonfunctional | no throw and no invalid document for data damaged at any place, and large boards inside a stated time |
| e2e | a board's data to a page, as a consumer of the package goes |
| integration | no case: the kind reads no file and calls nothing outside the package |

**What moves with its module.** A case that calls a moved function by itself moves to the test file of its new module,
its text and its assertion unchanged but for what this table says. A case that reads a Cell, a Tile, a Legend or a bar
of a work board stays where it is, and changes at most an import path: it is what holds those boards across the move. Of
`component/boards/runs/`:

| From | To |
|---|---|
| `states.test.js` `:37`, the one case over all tables | split: `VERDICTS` to `reviews.test.js`, `BUILDS`, `LOCALITIES` and `HOLDS` to `dependencies.test.js`, `AS_BUILT` to `looks.test.js`, each with its check that the table is frozen; `ROW_STATES` and `IMPACTS` stay |
| `states.test.js` `:108` (why an issue is closed), `:155` (a locality) | `dependencies.test.js` |
| `states.test.js` `:204` (the as-built states in order) | `looks.test.js`; its entries gain each state's `meaning` |
| `states.test.js` `:214` (a system's tone) | `systems.test.js` |
| `systems.test.js`, whole | `component/boards/systems.test.js`, whose calls of `systemsLegend` now give `archived` |
| `forest.test.js` `:151`, the line that `MAX_LEVELS` is 32 | `reading.test.js`, a case of its own; `forest.test.js` imports `MAX_LEVELS` from `reading.js` for the rest of its case |
| `models.js`: `elementsOf`, `at`, `wordsOf`, `lines`, `keys` | `component/boards/trees.js`; the twenty files that import them from `models.js` today import them there ([Test files](#test-files)) |

`run.test.js`, `row.test.js`, `tiles.test.js` and `tree.test.js` keep every case.

**The kind's own component tests** stand in `component/boards/plan-board/`. `models.js` there holds what they share and
no expected value:

| Export | What |
|---|---|
| `REPO`, `FOLDER` | `"o/r"`, `"docs/plans/1-a"` |
| `planData(fields)` | the data document `{ schema: "plan-board/1", repo: REPO, issue: 1, folder: FOLDER, ...fields }` |
| `modelOf(fields)` | its `PlanBoard`; fails the test with the problems where the reader refuses it |
| `boardOf(fields)` | its `Board`, made by the calls `kind.js` makes, in their order |
| `scopeOf(fields)` | the `Scope` of the board's own run |
| `unitScopeOf(fields, id)` | the `Scope` of the mirror of the unit whose Row has that id |
| `faultsOf(document)` | each problem of a document the reader refuses, as `<rule> at '<place>'`; fails the test where it takes it |

**Held by the tests besides**, for the Legends: no two looks of the tables one display asks for share glyph, tone and
word, `current` and `in-progress` apart, which are one look by design; and over every expected document of the kind,
each Pill, each Tag of a state, and each mark under the WIP Panel and the Tab Design, outside their Legends and outside
what has its Legend from the data, has its entry in a Legend of that display, and each entry's look is drawn in that
display. The second is what keeps a Legend from promising what is not there.

### The documents

The repository's `README.md` and `CHANGELOG.md` say what the third kind of board is and holds, and `contract/README.md`
the forms of key it adds. The line numbers are those of the baseline.

**`README.md`**, three edits and a section:

- In `## Status` (`README.md:12-13`): `two kinds of board, the repository work board and the org work board:` becomes
  `three kinds of board, the repository work board, the org work board and the issue board, which a tracking issue's
  board is too:`.
- In the modules' table, row 1's state (`README.md:27`):
  `two kinds of board, the repository work board and the org work board` becomes `three kinds of board, the repository
  work board, the org work board and the issue board, whose Tabs Design and Timeline are built`.
- In `## What dashboards-js holds` (`README.md:41-42`):
  `with two kinds, the repository work board and the org work board,` becomes
  `with three kinds, the repository work board, the org work board and the issue board,`. The example below it builds a
  registry of its own and prints `[ 'work-board' ]`: it stays.
- A section `## The issue board` after `## The org work board` (`README.md:144-170`), in that section's form:

  > The kind `plan-board` reads an issue board's data file, `plan.json` (schema `plan-board/1`), of an issue, of a
  > tracking issue or of a roadmap, and makes its `board-elements/1` document: the header; the run, with its StepBar, the
  > step it is at and each finished step in a Tab of its own; the Tab `Design`, a Row for each part of the change with
  > its gap, what was weighed, the verdict and what was built; the Tab `Timeline`, with the time each step took and five
  > Tiles; for a tracking issue a Row for each unit, their chain and a Card for each unit at work; and an inspector entry
  > for each Row, option and section of a document. Its other Tabs are planned. From `dashboards-js/`, this module runs
  > as written:

  ```js
  import { readFileSync } from "node:fs";
  import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";

  const file = "../contract/fixtures/boards/example-owner/example-repo/docs/plans/55-client/plan.json";
  const data = JSON.parse(readFileSync(file, "utf8"));
  const outcome = boardKindOfDocument(boardKinds, data)?.makeTree([data]);
  if (outcome?.success) {
    console.log(outcome.value.tabs?.map((tab) => tab.text)); // [ 'Design', 'Timeline' ]
  } else {
    console.log(outcome?.problems ?? "no kind of board reads this document");
  }
  ```

  > Another issue's board opens by the key of its data, by its page where the folder makes no key, and an issue with no
  > board opens on GitHub. A reference to a section of a document opens the file, its words name the section, and the
  > inspector quotes it. The board shows the run as its `plan.json` was last written: the kind reads that document alone,
  > and no clock.

- Nothing from `:172` on counts boards or kinds, and there is no table of contents.

**`CHANGELOG.md`**, `[Unreleased]`, `### Added`, after the second kind's entry (`CHANGELOG.md:49-54`):

> - The third kind of board in `dashboards-js`, the issue board, a tracking issue's and a roadmap's among it, registered
>   in `boardKinds`: it reads `plan-board/1`, checks it, and makes its `board-elements/1` document: the header; the run
>   with its StepBar, the step it is at and each finished step in a Tab of its own; the Tab Design, a Row for each part
>   of the change; the Tab Timeline with the time each step took and five Tiles; a tracking issue's units and their
>   chain; and the inspector's entries of Rows, options and sections. Its other Tabs are planned. The contract gains
>   sixteen fixture boards, their index's entries and their expected documents: the dashboards skill's four, copied with
>   every name made up, and twelve for what those never show. It names two more forms of selection key, an option and a
>   section of a document.

**`CONTRIBUTING.md`**: no edit ([Not changed, and why](#not-changed-and-why)).

**`contract/README.md`**, two sentences:

- The paragraph on selection keys (`contract/README.md:172-176`): after `` a Row's `row:<id>`, `` come the words
  `` an option's `option:<row>/<id>`, a section of a document's `section:<path>#<anchor>`, ``; the rest stands.
- The rule on keys (`contract/README.md:131-135`) gains a last sentence: `An entry of a list whose entries have no
  identity in the data is numbered from 1 under the key of what holds the list.` It is what the kind does with
  statements, evidence and the like, and says when a number is no position of an element.

The schema's own description of a selection key gives examples and stays, and so do the documents to test against
(`contract/README.md:317-351`).

**Comments**: `src/index.js:6-9`, `ships with two kinds, the repository work board and the org work board,` becomes
`ships with three kinds, the repository work board, the org work board and the issue board,`; `src/kinds/shipped.js:1-2`
in the same way.

**Words.** Committed text says `expected board-elements/1 document`, `the kind's code` and `the fixture boards' index`;
the kinds of board are named as the organization names them: `issue board`, `tracking board`, `repository work board`,
`org work board`, `state board`.

### Public surface

| Surface | Open or closed | Tier |
|---|---|---|
| `boardKinds` holding a third kind, `id` `plan-board`, `schemas` `["plan-board/1"]` | Open: the registry takes further kinds | Experimental, as [the architecture](../architecture.md#9-extension-and-stability) has the registry |
| The document's keys, its words and its arrangement | Closed: a consumer draws it and reads no key's form | Experimental, with the contract |
| Two more forms of selection key, `option:<row>/<id>` and `section:<path>#<anchor>` | Open: a board may add a form without a new major | Experimental, with the contract |
| The sixteen fixture boards and their expected documents | Data the modules are held to | Experimental, with the contract |
| `src/boards/`, `src/boards/plan-board/` among it | Internal | Not reachable through the package's name |

No export is added to `src/index.js`. Nothing that a consumer reaches is renamed or taken away. No version moves: the
package is private at `0.1.0-SNAPSHOT`.

### Stages

The board's Rows: `data-read`, `header-and-wip`, `design-tab`, `timeline-tab`, `tracking-units`, `shared-parts`,
`kind-registered`, `fixture-boards`, `tests`, `documents`. (`remaining-tabs`, `kotlin-code` and `html-board` are left as
they are: the non-goals say so.) Every stage leaves the type check and the tests passing, and all of them land in one
change. A module's component test is written in the step that writes the module. The five expected documents that stand
today keep every byte after every step of S1.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Shared parts | The parts of the work boards' runs that an issue's board needs too, moved up to what any board uses, those boards' documents staying the same | work | types: Types and looks; reviews: Reviews; dependencies: Dependencies; systems: Systems; progress: A tracking issue's progress; visits: Visits; tiles: Tiles; readers: Readers, links and keys |
| S2 | The data read | An issue's board data checked into a model, with the steps' names, the states' looks and where each address leads | work | tables: Steps and states; run: A run read; board: The board read; references: References and keys |
| S3 | What is derived | Where the board stands, the finished steps, the times and a tracking issue's chain | work | standing: Where the board stands; history: The finished steps; timeline: The rule of times; chain: The chain |
| S4 | The run | The header and the WIP Panel: the StepBar, the step's Tabs, a tracking issue's Cards | work | parts: Parts of a run and of a Row; stages: Stages; bodies: What a step holds; panel: The Tabs under the StepBar; legends: The Legends; wip: The WIP Panel and the header |
| S5 | The Tabs | The Tab Design, the Tab Timeline with its Tiles, and the inspector | work | design: The Tab Design; tiles: The Tiles; timeline: The Tab Timeline; inspector: The inspector |
| S6 | The kind | The kind of board made from the parts and registered | work | kind: The kind; registry: Registered |
| S7 | The fixture boards | Sixteen fixture boards, their index's entries and their expected documents, read through in the preview | work | copies: The four copies; made: The twelve made up; index: The index; expected: The expected documents; reading: Read through; held: Held by the tests |
| S8 | The documents | What the change adds, said where a reader looks for it | work | readme: The README; changelog: The CHANGELOG; contract: The contract's README; notes: Notes in the earlier documents |
| S9 | The checks | The whole change shown to hold | check | clean: A clean copy; planted: Each case seen failing once; copies: The copies compared; data: The kind over the repositories' own data; measures: Sizes and times; diff: What must not change; links: Scans and links |

S2 to S5 build on each other in their order. What is run in a step, and at the end, is in [Runs](#runs).

#### S1: Shared parts

Rows: `shared-parts`. Each step moves its parts, changes the imports, moves their cases, runs `npm test` and
`write-expected.js`, and goes on only with the five documents unchanged. The order is that of the imports between the
shared modules. Source paths are below `src/boards/`, test paths below `test/component/boards/`.

| Step | Files |
|---|---|
| `types` | `types.js`, `looks.js`; `runs/{types,states,row,tree,inspector,read,run}.js`, `work-board/record.js`; `trees.js` and the import lines of the twenty test files; `looks.test.js`, `runs/states.test.js`; `test/gating/boards/work-board/kind.test.js` (`AS_BUILT`) |
| `reviews` | `reviews.js`; `runs/{states,row,tree,run,inspector}.js`, `work-board/record.js`; `reviews.test.js`, `runs/states.test.js`; the gating file (`VERDICTS`) |
| `dependencies` | `dependencies.js`; `runs/{states,row,tree,context,waits}.js`; `dependencies.test.js`, `runs/states.test.js`; the gating file (`BUILDS`, `LOCALITIES`, `HOLDS`) |
| `systems` | `git mv runs/systems.js systems.js` and `git mv` of its test to `systems.test.js`; `runs/{states,row,context,inspector}.js`, `work-board/kind.js`, `org-work-board/{context,repositories}.js`; `runs/states.test.js` |
| `progress` | `progress.js`; `runs/{row,types}.js`; `progress.test.js` |
| `visits` | `visits.js`; `runs/{run,clock,inspector}.js`, `work-board/record.js`; `visits.test.js` |
| `tiles` | `tiles.js`; `runs/tiles.js`; `tiles.test.js` |
| `readers` | `reading.js`, `links.js`, `parts.js`; `runs/{read,forest,row}.js`, `work-board/{kind,record}.js`, `org-work-board/read.js`; `reading.test.js`, `links.test.js`, `parts.test.js`, `runs/forest.test.js`; the deterministic files of the shared modules |

#### S2: The data read

Rows: `data-read`. Paths below `src/boards/plan-board/` and `test/component/boards/plan-board/`.

| Step | Files |
|---|---|
| `tables` | `types.js`, whole, the types the later steps use among them; `steps.js`, `states.js`; `steps.test.js`, `states.test.js` |
| `run` | `read-run.js`; `read-run.test.js`, `models.js` (`REPO`, `FOLDER`, `planData`) |
| `board` | `read.js`; `read.test.js`, `models.js` (`modelOf`, `faultsOf`) |
| `references` | `references.js`; `references.test.js` |

#### S3: What is derived

Rows: `header-and-wip`, `timeline-tab`, `tracking-units`. `chain` comes last, as it reads `standing`.

| Step | Files |
|---|---|
| `standing` | `standing.js`; `standing.test.js`, `models.js` (`boardOf`, `scopeOf`, `unitScopeOf`) |
| `history` | `history.js`; `history.test.js` |
| `timeline` | `timeline.js`; `timeline.test.js` |
| `chain` | `chain.js`; `chain.test.js` |

#### S4: The run

Rows: `header-and-wip`, `tracking-units`. `legends` comes before `wip`.

| Step | Files |
|---|---|
| `parts` | `run-parts.js`, then `row-parts.js`; their tests |
| `stages` | `stages.js`; `stages.test.js` |
| `bodies` | `step-bodies.js`; `step-bodies.test.js` |
| `panel` | `step-panel.js`; `step-panel.test.js` |
| `legends` | `legends.js`; `legends.test.js` |
| `wip` | `wip.js`, `header.js`; `wip.test.js`, `header.test.js` |

#### S5: The Tabs

Rows: `design-tab`, `timeline-tab`.

| Step | Files |
|---|---|
| `design` | `design.js`; `design.test.js` |
| `tiles` | `tiles.js`; `tiles.test.js` |
| `timeline` | `timeline-tab.js`; `timeline-tab.test.js` |
| `inspector` | `inspector.js`; `inspector.test.js` |

#### S6: The kind

Rows: `kind-registered`.

| Step | Files |
|---|---|
| `kind` | `src/boards/plan-board/kind.js`; `test/component/boards/plan-board/kind.test.js`; `models.js`'s `boardOf` made to follow `kind.js`'s calls |
| `registry` | `src/kinds/shipped.js`, the comment of `src/index.js`; `test/component/kinds/shipped.test.js` |

#### S7: The fixture boards

Rows: `fixture-boards`, `tests`. No JSON is typed: each data file is written by a throwaway script, from the skill's
file by [the tables](#boards-1-to-4-copies-with-every-name-made-up) or from this document's block, and checked by its
bytes and its SHA-256.

| Step | Files |
|---|---|
| `copies` | the four `plan.json` files of boards 1 to 4 below `contract/fixtures/boards/` |
| `made` | the twelve of boards 5 to 16 |
| `index` | `contract/fixtures/boards/index.json` |
| `expected` | the sixteen expected documents below `contract/fixtures/expected/`, written by `write-expected.js` |
| `reading` | no file but what the reading corrects; what was read goes in `final-implementation.md` |
| `held` | `test/gating/boards/plan-board/kind.test.js`, `test/deterministic/boards/plan-board/kind.test.js`, `test/nonfunctional/boards/plan-board/kind.test.js`, `test/e2e/boards/plan-board/kind.test.js` |

#### S8: The documents

Rows: `documents`.

| Step | Files |
|---|---|
| `readme` | `README.md` |
| `changelog` | `CHANGELOG.md` |
| `contract` | `contract/README.md` |
| `notes` | `consequences.md` of `5-contract`, `6-js-elements`, `8-js-work-board` and `9-js-org-work-board`, when the build is recorded |

#### S9: The checks

Rows: none; it checks all.

| Step | Files |
|---|---|
| `clean` | none changed: a clean copy, `npm ci`, the runs |
| `planted` | a scratch copy; `final-implementation.md` |
| `copies` | a throwaway script over boards 1 to 4 and the skill's files; the skill's template as it then stands beside the one at `8fd3dc6`, for what it has gained that these Tabs or the header draw; `final-implementation.md` |
| `data` | the kind over each `plan.json` below `docs/plans/` of this repository, with the state each was in (a board with the status `building` at its Document step and a tracking issue being built among them), and over the skill's own four: a valid document each, or what was refused and why; `final-implementation.md` |
| `measures` | each expected document's size and each set's time before and after; `final-implementation.md` |
| `diff` | none changed: `git diff --stat` for the files that must not change, the five standing expected documents first |
| `links` | none changed but what a scan or a link corrects: the scan of what is committed over every file the change writes, the words these documents avoid, and every link and anchor |

Continuous integration runs on the change's pull request and is read there; it is no step of a stage.

## File-by-file changes

Every source file opens with a comment that says what the module is and what it guarantees (level 1 of
[R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)); longer files are
grouped with `//region`; each regular expression carries `//language=RegExp` and, above it, the reading of its parts;
every exported function and typedef has JSDoc with `@param`, `@returns` and `@throws` where they apply. A relative
import carries its `.js` extension. A field of a typedef is `readonly`, a list `readonly T[]`, an optional field `?:`
and never `| undefined`. Every returned object is frozen or built by a constructor, a list a reader or a model holds is
frozen, and every exported table is frozen. A list of elements that a display's function returns to its caller is a
plain array typed `readonly`, which a constructor then copies. Every function is pure and keeps nothing between calls.
None takes or gives a `Result` but the data readers (`readDocument`, `readFirst`, `readWorkBoard`, `readOrgBoard` and
`readPlanBoard`) and each kind's `makeTree`, which give an `Outcome`; none throws for a value of the data, and a
`TypeError` of a constructor is a defect of the code. The list of problems a reader is given is the one mutable
argument, local to one reading. No file logs: a kind is pure and its caller has the outcome. A module may export a
further name to its neighbours where the build needs it; the package's entry point exports none of them. Paths are under
`dashboards-js/` unless they begin otherwise, and a line number is of the file at the baseline.

In the signatures, `Element`, `Group`, `Pill`, `Chip`, `Label`, `Panel`, `Tab`, `Disclosure`, `StepBar`, `Legend`,
`Part`, `Mark`, `Action`, `Tone` and `InspectorEntry` are the contract's types of `src/elements/types.js` (`Element` is
`BoardElement`, `Group` is `GroupElement`, and so on), `Outcome` is `src/kinds/types.js`'s, `Reader` is
`src/boards/reading.js`'s, `Place` is `src/boards/parts.js`'s, `WorkKind` is `src/boards/names.js`'s, and `?` after a
result says `| undefined`.

### Modules any board uses: `src/boards/`

#### `src/boards/types.js` (new)

The types that the boards of runs and the plan board share; types alone, no value. It imports `Moment` from
`reading.js`. See [What moves up from the boards of runs](#what-moves-up-from-the-boards-of-runs).

```js
/** @typedef {readonly (readonly [string, number])[]} Counts */
/** System      { slug: string, name?: string, top?: string, slot?: number, status?: string } */
/** Named       { issue?: number, repo?: string, unit?: number, slug?: string }   an issue, or a unit that has none */
/** Dependency  Named & { state?, stateReason?, build?: string, locality?: string | null, via?, why?: string } */
/** Blocked     Named & { state?, stateReason?, hold?: string } */
/** Review      { pass: number, verdict?, route?, inPlace?: string, findings: Counts, severity: Counts } */
/** Chain       { total, landed, dropped, deferred, left: number, planned, done, closed: boolean,
 *                current: readonly Unit[], next?: Unit, complete?: number, stopped?: true } */
/** Unit        { n?: number, issue?: number, repo?: string, slug?: string, name?, state?, step?, route?: string,
 *                blockedBy: readonly Named[], words?: string } */
/** Visit       { step: string, label?, family?: string, shade?: number, from: number, to: number } */
```

#### `src/boards/looks.js` (new)

How a state is shown, the as-built states, and the Pill, the mark and the Legend's entry of a look. Imports
`elements/elements.js`, `elements/marks.js`, `parts.js` (`boxEntry`) and `reading.js` (`knownFirst`).

```js
/** Look  { glyph: string, word: string, tone: Tone, planned?: true, meaning?: string } */
export const AS_BUILT   // frozen table of Look, the ten states in today's order, each with its meaning
export function table<K>(looks: Record<K, Look>): Readonly<Record<K, Look>>
export function known<K>(looks: Readonly<Record<K, unknown>>, name: string | undefined): K?
export function namesOf<K>(looks: Readonly<Record<K, unknown>>): readonly K[]
export function asBuiltParts(counts: Counts): readonly (Look & { state: string, count: number })[]
export function pillOf(key: string, look: Look, text?: string, marks?: readonly Mark[]): Pill
export function marksOf(mark: "active" | "held" | "next" | undefined): readonly Mark[]
export function stateEntry(key: string, look: Look, meaning?: string, word?: string): Group
export function markEntries(key: string, drawn: ReadonlySet<string | undefined>): readonly Group[]
```

`markEntries` gives the entries `<key>/active`, `<key>/held` and `<key>/next` of those names that `drawn` holds, with
the words `runs/tree.js:226-228` has today. The meanings of `AS_BUILT` are those of
`templates/work/dashboard.html:1930-1942` of the skill, `in-progress`'s as [What moves
up](#what-moves-up-from-the-boards-of-runs) gives it.

#### `src/boards/reviews.js` (new)

A Quality Review's verdict, words, line and Legend entries. Imports `looks.js`, `names.js`, `parts.js` and
`elements/elements.js`.

```js
export const VERDICTS        // the frozen table of the four verdicts, as runs/states.js:82-87 has it
/** Verdict  keyof typeof VERDICTS */
export const IN_PLACE        // as runs/states.js:91-100
export const FINDINGS_WORDS: string   // the words of the findings caption, runs/tree.js:145-147
export function verdictIn(review: Review, over: boolean): Verdict
export function reviewWords(review: Review): string?
export function inPlaceOf(review: Review): "fixed" | "fixing"?
export function hasFindings(review: Review): boolean
export function reviewLine(key: string, review: Review, verdict: Verdict): Group?
export function reviewEntries(key: string, verdicts: ReadonlySet<Verdict>,
    inPlace: ReadonlySet<string | undefined>): readonly Group[]
```

`reviewEntries` gives an entry per verdict of `VERDICTS` that `verdicts` holds, keyed `<key>/<verdict>`, then one per
in-place word, `<key>/<fixed | fixing>`. A verdict's meaning is that of `runs/tree.js:127-132` (internal here) with
`, by its Quality Review number` after it, as today (`:153`).

#### `src/boards/dependencies.js` (new)

A dependency's build state and locality, the lines of what waits on what, and their Legend entries. Imports `looks.js`,
`links.js`, `parts.js`, `words.js` and `elements/elements.js`.

```js
export const BUILDS, LOCALITIES, HOLDS   // the frozen tables of runs/states.js:103-154
export const BLOCKED                     // runs/states.js:157
/** Locality  keyof typeof LOCALITIES;  Hold  keyof typeof HOLDS */
export function closedWord(state: string | undefined, stateReason: string | undefined): string?
export function buildOf(dependency: Dependency): keyof typeof BUILDS?
export function localityOf(dependency: Dependency, repo: string): { key: Locality, name?: string }?
export function identityIn(named: Named, repo: string): string
export function nameOf(key: string, named: Named, place: Place): Element
export function blockersOf(key: string, blockers: readonly Named[], place: Place): readonly Element[]
export function dependencyState(key: string, dependency: Dependency, repo: string): Element?
export function waitsOnLines(key: string, waitsOn: readonly Dependency[], place: Place): readonly (Element | undefined)[]
export function blocksLines(key: string, blocks: readonly Blocked[], holdOf: (blocked: Blocked) => Hold,
    place: Place): readonly (Element | undefined)[]
export function dependencyEntries(key: string,
    drawn: { waitsOn: readonly Dependency[], holds: ReadonlySet<Hold>, blocked: boolean },
    repo: string): readonly Group[]
```

`identityIn` is `issueIdentity` for a named issue, else `unit-<n>`, else `slug-<slug>`. `nameOf` is the issue's lone
Chip, else a Text of `slug`, else `unit <n>`. `localityOf` of a dependency with no issue is `local-repository` where it
has no `repo` and no recorded locality. `dependencyEntries` gives the entries of `runs/tree.js:192-212` with their keys.

#### `src/boards/systems.js` (moved from `runs/systems.js`)

The colours of systems and their Legend. Imports `parts.js`.

```js
export const TONES: readonly Tone[]
export function systemTone(system: System | undefined): Tone
export function systemOf(model: { systems: readonly System[] }, slug: string | undefined): System?
export function systemEntries(key: string, model: { systems: readonly System[] },
    slugs: readonly (string | undefined)[], words: { none: string, before?: string }): readonly Group[]
export function systemsLegend(key: string, model: { systems: readonly System[] },
    slugs: readonly (string | undefined)[], archived: boolean): Legend?
```

#### `src/boards/progress.js` (new)

A tracking issue's progress. Imports `dependencies.js`, `looks.js`, `names.js`, `parts.js`, `words.js` and
`elements/elements.js`.

```js
export function unitWords(unit: Unit): string
export function progressOf(key: string, chain: Chain, place: Place): Group
export function nextLine(key: string, blockedBy: readonly Named[], place: Place): Group?
```

`progressOf` is today's (`runs/row.js:276-317`), with the three additions of [What moves
up](#what-moves-up-from-the-boards-of-runs). `nextLine(key, …)` is the line today's `stateCell` builds at `<cell>/next`:
the Tag `<key>/tag`, the Pill `<key>/blocked` where a blocker is open, and each blocker below `<key>/blocked`.

#### `src/boards/visits.js` (new)

A run's visits as words, parts of a bar and Legend entries. Imports `calendar.js`, `names.js`, `parts.js` and
`words.js`.

```js
export function visitIdentity(visit: Visit): string        // <step>/<stamp of from>
export function visitWords(visit: Visit): string
export function visitParts<V extends Visit>(visits: readonly V[], key: string,
    options?: { identity?: (visit: V) => string, length?: (visit: V) => string }): readonly Part[]
export function kindEntries(key: string, visits: readonly Visit[], name: (kind: WorkKind) => string): readonly Group[]
```

#### `src/boards/tiles.js` (new)

A Tile's frame and its bar with the bar's Legend. Imports `parts.js` and `elements/elements.js`.

```js
/** Share  { name: string, value: number, text: string, tone: Tone, planned?: boolean } */
export function tileOf(name: string, text: string, figure: string, note: string | Element | undefined,
    more?: readonly (Element | undefined)[]): Element
export function sharesOf(name: string, shares: readonly Share[]): readonly (Element | undefined)[]
```

#### `src/boards/parts.js` (changed)

Gains, beside what it holds:

```js
export function referenceLine(key: string, words: string, number: number | undefined, place: Place): Group?
export function keyPart(text: string): string
export function headed(key: string, words: string, children: readonly (Element | undefined)[]): Group?
```

`keyPart` replaces each match of `/[\s/#%]/gu` by `%` and the four upper-case hexadecimal digits of its code unit ([What
moves up](#what-moves-up-from-the-boards-of-runs)). `headed` is a Group, one below another, of the Label `<key>/label`
and what stands under it.

#### `src/boards/reading.js` (changed)

Gains the readers of a dependency, of names and of plain values that each stand once, and the bound of a tree's levels.
Its opening comment says so. It imports, new, `issueIdentity` of `links.js` and the typedefs of `types.js`.

```js
export const MAX_LEVELS = 32
export function otherThan(own: string): Reader<string>    // a repository, left out where it is own
export function byIssue(own: string): (entry: { issue?: number, repo?: string }) => readonly [string, string]?
export function waitsOnReader(own: string): Reader<readonly Dependency[]>
export function blocksReader(own: string): Reader<readonly Blocked[]>
export function namedOf<T>(entry: Reader<T>): Reader<readonly (readonly [string, T])[]>
export function onceOf<T extends string | number>(entry: Reader<T>): Reader<readonly T[]>
```

`waitsOnReader` and `blocksReader` read what `runs/read.js:206-228` reads today, each entry with its `issue` required
and once by `byIssue(own)`; the reader of a locality moves with them as an internal function. `onceOf` reads each entry
with its path, as `onceBy` does, since one that is not read is left out, and gives the entries to `checkOnce`, each by
its own text at its own place.

#### `src/boards/links.js` (changed)

The walk over `.` and `..` of `repositoryPath` (`:179-191`) becomes an internal function given the folder's segments,
and the mapping of `docs/plans/.live/` (`:195-196`) one after it; `repositoryPath`, `boardAction`, `boardLink` and
`fileAction` keep their signatures and results. New:

```js
export function pathFrom(folder: string, address: string): string?
export function boardFrom(folder: string, address: string, repo: string): Action?
export function fileFrom(folder: string, address: string): Action?
export function commitUrl(repo: string, sha: string): string      // https://github.com/<repo>/commit/<sha>
export function githubFile(address: string): { repo: string, ref: string, path: string }?
```

`pathFrom` cuts the address at its first `#` and gives `undefined` for what is then empty, is not relative or leads out
of the repository. `githubFile` reads `/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/blob\/(.+?)\/(docs\/plans\/.*)$/u`,
and gives `undefined` for any other address and for one with a `%`, a `?` or a `#`.

### The boards of runs: `src/boards/runs/`

Each keeps what it exports but what moved, and re-exports nothing from its old place. A line number is of the import
that changes. An import that a file no longer needs goes with the part that needed it; a type its comments import comes
from the module it moved to, or goes in the same way (`Look` at `row.js:40` and `tree.js:34`, `Verdict` at
`tree.js:34`).

| File (changed) | What leaves it | What it imports instead, and what else changes |
|---|---|---|
| `states.js` | `Look`, `table`, `known`, `namesOf`, `AS_BUILT`, `asBuiltParts`; `VERDICTS`, `IN_PLACE`, `reviewWords`, `inPlaceOf`; `BUILDS`, `LOCALITIES`, `HOLDS`, `BLOCKED`, `closedWord`, `buildOf`, `localityOf`; `systemTone` | `:5-7`: `table` and `known` of `../looks.js`, `verdictIn` of `../reviews.js`, `HOLDS` of `../dependencies.js`; `verdictOf` becomes `verdictIn(review, ["landed", "abandoned"].includes(rowStatus(row)))`. Head comment: the states of a Row and of an impact, and what a repository's data says of each |
| `row.js` | `pillOf`, `marksOf`, `systemOf`, `referenceLine`, `nameOf`, `blockersOf`, `unitWords`, `progressOf`, `localityWord`, `dependencyState` | `:7-35`; `stateCell` calls `progressOf` and `nextLine`, `reviewsCell` `reviewLine`, `waitsOnCell` `waitsOnLines`, `blocksCell` `blocksLines` with `(blocked) => holdOf(blocked, row)`. Head comment: the Row of an issue with its six Cells and their Pills |
| `run.js` | `visitIdentity`, `visitWords`, `visitParts`, `kindEntries` | `:5-9`: `asBuiltParts` of `../looks.js`, `VERDICTS` and `reviewWords` of `../reviews.js`. Head comment: a run's time, its Rows as built and its Quality Reviews |
| `tree.js` | `stateEntry`, `VERDICT_MEANINGS`, `hasFindings`, the entries of `reviewsLegend`, `dependenciesLegend` and `marksLegend` | `:6-29`: `stateEntry`, `markEntries`, `namesOf` of `../looks.js`; `reviewEntries`, `hasFindings`, `FINDINGS_WORDS`, `inPlaceOf` of `../reviews.js`; `dependencyEntries` of `../dependencies.js`; from `states.js` still `ROW_STATES`, `IMPACTS`, `rowStatus`, `verdictOf`, `reviewsShown`, `holdOf`, `impactOf`. The three Legends call the shared entries and keep their heads and keys |
| `tiles.js` | `tileOf` and `barOf` | imports `tileOf` and `sharesOf` of `../tiles.js`; `tilesOf` calls `tileOf(name, text, String(count), note, more)` and `sharesOf` with one share per state it draws |
| `types.js` | the fields of `System`, `Dependency`, `Blocked`, `Blocker`, `Review`, `Unit`, `Visit`, `Counts` | each a `@typedef` alias of `../types.js`'s, `Blocker` of `Named`, `Dependency` with its `issue` required; `Chain` is the shared one with `units` |
| `clock.js` | none | `:13`: `visitIdentity`, `visitWords`, `kindEntries` of `../visits.js` |
| `context.js` | none | `:8-9`: `systemOf` and `systemTone` of `../systems.js`, `closedWord` of `../dependencies.js` |
| `forest.js` | `MAX_LEVELS` | imports it of `../reading.js` |
| `inspector.js` | none | `:12-34`: `pillOf`, `asBuiltParts` of `../looks.js`; `VERDICTS`, `reviewWords` of `../reviews.js`; `systemOf`, `systemTone` of `../systems.js`; `visitIdentity`, `visitParts`, `visitWords` of `../visits.js` |
| `read.js` | `readOther`, `byIssue`, `readLocality`, the readers of `waitsOn` and `blocks` | `:7-30`: `otherThan`, `byIssue`, `waitsOnReader`, `blocksReader` of `../reading.js`, `AS_BUILT` of `../looks.js` |
| `waits.js` | none | `:22`: `closedWord` of `../dependencies.js` |

`flow.js` names nothing that moves and is not changed.

### `src/boards/work-board/` and `src/boards/org-work-board/`

| File (changed) | Edit |
|---|---|
| `work-board/kind.js` | `:11`: `MAX_LEVELS` of `../reading.js`; `:14`: `systemsLegend` of `../systems.js`; `:85` gives it `model.rows.some(({ systemArchived }) => systemArchived)` |
| `work-board/record.js` | `:22`: `referenceLine` of `../parts.js`; `:23-31`: `kindEntries`, `visitParts` of `../visits.js`; `:32`: `asBuiltParts`, `namesOf` of `../looks.js`, `VERDICTS` of `../reviews.js`; `:36`: the type `Verdict` of `../reviews.js` |
| `org-work-board/context.js` | `:10`: `systemEntries` of `../systems.js` |
| `org-work-board/read.js` | `:28`: `MAX_LEVELS` of `../reading.js` |
| `org-work-board/repositories.js` | `:10`: `systemsLegend` of `../systems.js`; `:164` gives it `model.rows.some(({ systemArchived }) => systemArchived)` |

No other file of the two folders names anything that moves.

### `src/boards/plan-board/` (new)

Twenty-three modules. Each imports from `src/elements/`, from `src/boards/*.js` and from its neighbours, never from
`runs/`; each is pure and throws for no value of the data. The imports named with each give the order of the modules,
which holds no circle; of the words, the days, the names and the parts (`words.js`, `calendar.js`, `names.js`,
`parts.js`) each also takes what it needs.

#### `types.js`

Types alone, the seam between the other twenty-two. `Moment` is `reading.js`'s; `System`, `Named`, `Dependency`,
`Blocked`, `Review`, `Chain` and `Unit` are `../types.js`'s. Every field is `readonly`; `[]` below stands for
`readonly T[]` and `Pairs<T>` for `readonly (readonly [string, T])[]`.

```js
/** PlanBoard  { repo: string, issue: number, folder: string, tracking: boolean, spans: boolean, title?: string,
 *    issueTitle?: string, function?: string, status?: string, branch?: string, sized?: Moment, parent?: Related,
 *    fixOf?: Related, baseline?: Commit, asBuilt?: Landed, closed?: { at?: Moment }, systems: PlanSystem[],
 *    links?: { boards: Pairs<string>, pages: Pairs<string> }, issueBoards: (readonly [number, string])[],
 *    milestones: Milestone[], trail: TrailLine[], documents: DocumentLink[], foundation?: { considered: boolean },
 *    rows: Row[], run: Run } */
/** Related      Named & { issue: number, title?: string, board?: string } */
/** Commit       { ref?: string, sha?: string, date?: Moment } */
/** Landed       Commit & { at?: Moment, pr?: number, merge?: string, version?: string, into?: string,
 *                 landedWith: number[], commits: { sha?: string, at?: Moment, step?: string }[],
 *                 approx: { step?: string, visit?: number, since?: Moment, ended?: Moment, source?: string }[] } */
/** PlanSystem   System & { board?: string, page?: string } */
/** Milestone    { column?: string, label?: string, date?: Moment, ref?: string, note?: string } */
/** TrailLine    { date?: Moment, label?: string, ref?: string } */
/** DocumentLink { label?: string, path?: string } */

/** Facts        { interview: Question[], asked: Question[], questions: Researched[], research?: Research,
 *                 plan?: PlanStep, architecture: PlanStage[], stages: Stage[], remediation?: Fix, document: FixStage[],
 *                 qa: RunReview[], open: Point[], branch?: string, detail?: string,
 *                 units?: { done: number, total: number }, event?: { name?: string, at?: Moment, note?: string } } */
/** Run          Facts & { step?: string, since?: Moment, updated?: Moment, steps: string[], current: string[],
 *                 next?: string, resume?: string, last?: string, waitingOn?: string, qaMax?: number,
 *                 waitsOn: Dependency[], blocks: Blocked[], waits: Stretch[], outages: Stretch[],
 *                 history: Pairs<PastVisit[]>,
 *                 landing?: { pr?: number, merge?: string, version?: string, date?: Moment },
 *                 line?: { name?: string, into?: string }, status?: string,
 *                 verdicts?: { written: number, total: number }, deviations?: number,
 *                 rowNames: Pairs<string>, recon: Pairs<Recon> } */
/** PastVisit    Facts & { since?: Moment, ended?: Moment, endedBy?: string, to?: string, held: boolean,
 *                 outage?: string } */
/** Recon        Facts & { ended?: Moment, sized?: Moment, trail: TrailLine[], milestones: Milestone[],
 *                 planStages: PlanStage[], archStages: PlanStage[] } */
/** Stretch      { step?: string, since?: Moment, ended?: Moment } */
/** Question     { text: string, options: string[], answer?: string, asked?: Moment, answered?: Moment, step?: string } */
/** Researched   { question: string, rows: string[], findings?: string, state?: string, started?: Moment,
 *                 returned?: Moment } */
/** Research     { phase?: string, drafted?: number, since: Pairs<Moment>, nothing: boolean } */
/** PlanStep     { state?: string, from?: string, pass?: number, against?: string, stages: PlanStage[] } */
/** PlanStage    { id: string, state?: string, started?: Moment, finished?: Moment, report?: string, result?: string,
 *                 late: boolean, rounds: Round[], reopened?: string } */
/** Round        { started?: Moment, finished?: Moment, report?: string, result?: string, reopened?: string } */
/** Stage        { id?: string, name?: string, state?: string, brief?: string, kind?: string, ref?: string,
 *                 rows: string[], started?: Moment, finished?: Moment, report?: string, result?: string, late: boolean,
 *                 steps: Substage[] } */
/** Substage     { id?: string, name?: string, state?: string, finished?: Moment, steps: Substage[] } */
/** Fix          { pass?: number, route?: string, steps: FixStage[] } */
/** FixStage     { id?: string, name?: string, state?: string, started?: Moment, finished?: Moment, report?: string,
 *                 rounds: Round[], reopened?: string } */
/** RunReview    Review & { date?: string, at?: Moment, note?: string, report?: string } */
/** Point        { text: string, raised?: string, ref?: string, resolved: boolean } */

/** Row          { id: string, group?: string, name?: string, system?: string, where?: string, gap?: Gap,
 *                 options: Option[], verdict?: Verdict, asBuilt?: Built, unit?: BoardUnit } */
/** Gap          { kind?: string, summary?: string, detail?: string, evidence: string[], source?: string,
 *                 link?: string } */
/** Option       { id: string, name?: string, signature?: string, summary?: string, verdict?: string, chosen: boolean,
 *                 why?: string, wins?: string, source?: string, link?: string } */
/** Verdict      { kind?: string, numbered: boolean, statements: Statement[], summary?: string, defense?: string,
 *                 steps: { id?: string, what?: string, files: string[], check?: string, link?: string }[],
 *                 tests: string[], risks: string[], leaves: string[], source?: string, link?: string } */
/** Statement    { text: string, state?: string, ref?: string, label?: string,
 *                 refNumber?: { ref?: string, label?: string, from?: string },
 *                 excerpt?: { ref?: string, heading?: string, paragraph?: string } } */
/** Built        { state?: string, statements: Statement[], summary?: string, changes: Change[], files: string[],
 *                 tests?: string, commits: string[], verified?: string, issue?: Named, into?: string, pr?: number,
 *                 merge?: string, link?: string } */
/** Change       { what?: string, why?: string, when?: string, ref?: string, link?: string,
 *                 settles?: { option?: string, verdict?: string } } */
/** BoardUnit    { n?: number, slug?: string, named: Named, blockedBy: Named[], versions?: string, branch?: string,
 *                 folder?: string, board?: string, live?: Run,
 *                 landing?: { pr?: number, merge?: string, into?: string, landedWith: number[] }, prior?: string,
 *                 reading?: Reading, needs: Need[], after: Named[], dump?: Dump } */
/** Need         { from?: Named, artifact?: string, version?: string, out: boolean } */
/** Reading      { unread: boolean, status?: string, step?: string, board?: string, asOf?: Moment,
 *                 chain?: { landed: number, total: number, started: boolean } } */
/** Dump         { merge?: string, dumps: number, changed: boolean, lines, classes, members: readonly [number, number],
 *                 added, removed: { classes: number, members: number } } */

/** Board        { model: PlanBoard, standing: Standing, place: Place, refs: References, chain?: UnitChain } */
/** Scope        { base: string, run: Run, standing: RunStanding, refs: References, board: Board, unit?: Row } */
/** References   { repo: string, folder: string, place: Place } */
/** Standing     { landed: boolean, closed: boolean, stopped: boolean, notStarted: boolean, held: boolean,
 *                 head: keyof typeof HEAD_STATES, step?: string, charging: boolean, atWork: string[], next?: Row,
 *                 oneBranch: boolean, branch?: string } */
/** RunStanding  { kind: keyof typeof RUN_KINDS, step?: string, held: boolean, over: boolean, steps: string[],
 *                 context: { route?: string, pass?: number } } */
/** Resolved     { named: Named, row?: Row }          a unit that a reference names */
/** Settlement   { verdict: string, change: Change } */
/** UnitChain    Chain & { counted: Row[] } */
/** Finished     { step: string, visits: Visited[] } | { step: string, recorded: Recon } */
/** Visited      { visit: PastVisit, identity: string, name: string, account?: string, end?: string,
 *                 verdict?: Verdict of reviews.js } */
/** FileNode     { level: "module" | "set" | "folder" | "file", name: string, path: string, count: number,
 *                 kids: FileNode[] } */
/** Bound        { at: number, how: "exact" | "approx" | "by" | "now", clamped: boolean, merge: boolean } */
/** TimedVisit   { step: string, pass?: number, route?: string, label: string, identity: string, family: WorkKind,
 *                 shade: number, start?: Bound, end?: Bound, seconds?: number, disordered: boolean, approx: boolean,
 *                 running: boolean, day?: number } */
/** Timed        { visits: TimedVisit[], left: string[] } */
/** Tracing      { tile: string, steps: string[], words: string, tone: Tone, to?: string, seconds?: number,
 *                 approx: boolean, running: boolean, visits: number } */
```

In the signatures below, `Verdict` alone is a Row's verdict of this file, and `ReviewVerdict` is `reviews.js`'s
`Verdict`.

#### `states.js`

The looks only this kind shows ([Steps, names, states and their looks](#steps-names-states-and-their-looks)). Imports
`looks.js`.

```js
export const STATUSES, HEAD_STATES, OPTION_STATES, RESEARCH_STATES, POINT_STATES, STAGE_STATES, PLAN_STAGE_STATES,
    RUN_KINDS, REVIEW_RESULTS    // each a frozen table of Look, made with table, in the order of the Design's table
export function optionLook(option: Option, settlement: Settlement?): Look
export function stageLook(stage: { state?: string, kind?: string, result?: string, late?: boolean },
    finished: boolean): Look
export function planStageLook(stage: PlanStage, passed: boolean, finished: boolean): Look
export function readingGoes(reading: Reading): boolean
export function readingWords(reading: Reading): string
```

#### `steps.js`

The steps of a run: order, families, names, and the step an event or a line of the trail belongs to. Imports `names.js`.

```js
export const STEP_ORDER: readonly string[]
export function stepsOf(run: Run): readonly string[]
export function familyOf(step: string): WorkKind
export function fixName(route: string | undefined, pass: number | undefined): string
export function stepTitle(step: string, context: { route?: string, pass?: number }): string
export function routeWords(route: string | undefined): string?
export function stepOfEvent(name: string | undefined): string?
export function raisedWords(raised: string | undefined): string
export function nextStepWords(step: string,
    context: { steps: readonly string[], route?: string, oneBranch: boolean, into?: string }): string?
export function stepOfTrail(entry: { label?: string, column?: string },
    context: { tracking: boolean, steps: readonly string[] }): string?
```

`steps` of the two contexts is the run's own list, empty where it gives none: the rules that ask whether a run gives a
step read it, and the order where it is empty is `STEP_ORDER`.

#### `read-run.js`

The reader of a run and of an issue's reference ([The data read](#the-data-read)). Imports `reading.js`, `names.js`.

```js
export function runReader(own: string): Reader<Run>
export function namedReader(own: string, units: boolean): Reader<Named>    // units: { unit: n } is taken too
```

#### `read.js`

The reader of the data file. Imports `reading.js`, `read-run.js`, `elements/patterns.js`, `kinds/outcome.js` (types).

```js
export const PLAN_BOARD_SCHEMA = "plan-board/1"
export function readPlanBoard(document: unknown): Outcome<PlanBoard>
```

Internal, a reader each: `readRow`, `readOption`, `readVerdict`, `readStatement`, `readBuilt`, `readUnit`, `readDump`,
`readReading`, `readSystem`, `readLinks`.

#### `references.js`

Where an address leads and what is written for it ([References and addresses](#references-and-addresses)). Imports
`links.js`, `parts.js`, `elements/`.

```js
export function placeOf(model: PlanBoard): Place                       // prefix ""
export function referencesOf(model: PlanBoard, folder: string): References
export function unitReferences(row: Row, refs: References): References
export function referenceOf(key: string, address: string | undefined, refs: References,
    label?: string): readonly Element[]                                // [] for no address
export function rowKey(row: Row, place: Place): string
export function optionKey(row: Row, option: Option): string
export function sectionKey(address: string | undefined, refs: References): string?
export function fileTree(files: readonly string[]): readonly FileNode[]
export function systemAction(system: PlanSystem, model: PlanBoard): Action?
```

`unitReferences` gives the folder of the page `pathFrom(refs.folder, unit.board)` names, where `unit.board` holds a `/`
and that path exists, else `refs.folder`.

#### `standing.js`

What is derived once ([Where the board stands](#where-the-board-stands)). Imports `steps.js`, `states.js`, `looks.js`,
`links.js`.

```js
export function standingOf(model: PlanBoard): Standing
export function runStandingOf(run: Run, over: boolean): RunStanding
export function reviewsShown(run: Run, over: boolean): readonly (RunReview & { inPlace?: string })[]
export function routeOf(run: Run, pass: number): string?
export function rowState(row: Row, standing: Standing): keyof typeof AS_BUILT
export function settlementOf(row: Row, option: Option): Settlement?
export function verdictKind(row: Row): "leave" | "build"?
export function isLeftForLater(row: Row, standing: Standing): boolean
export function isAtWork(row: Row, standing: Standing): boolean
export function mirrorOf(row: Row, standing: Standing): Run?
export function isReadGoing(row: Row): boolean
export function isUnitAtWork(row: Row, standing: Standing): boolean
export function unitNamed(named: Named, board: Board): Resolved
export function openBlockers(row: Row, board: Board): readonly Resolved[]
export function heldBy(row: Row, board: Board): { needs: readonly Need[], after: readonly Resolved[] }?
export function researchOf(row: Row, board: Board): keyof typeof RESEARCH_STATES?
```

#### `history.js`

The finished steps of a run ([Finished steps](#finished-steps-and-a-step-read-back-from-the-history)). Imports
`steps.js`, `standing.js`, `reviews.js`, `names.js`, `calendar.js`, `words.js`.

```js
export function finishedOf(scope: Scope): readonly Finished[]
export function recordedOf(model: PlanBoard, step: string): Recon
export function identitiesOf(
    visits: readonly { since?: Moment, ended?: Moment, running?: boolean }[]): readonly string[]
```

Internal: `reconstructedStages(labels, rules)`, the reading of the stages the trail tells, its two sets of rules as
constants; `questionsInTrail(lines)`.

#### `timeline.js`

The rule of times ([The Tab Timeline](#the-tab-timeline)). Imports `steps.js`, `standing.js`, `history.js`,
`calendar.js`, `names.js`, `words.js`.

```js
export function timelineOf(model: PlanBoard, standing: Standing): Timed
export function tracingsOf(timed: Timed, tracking: boolean): readonly Tracing[]
export function timedWords(time: { seconds?: number, approx: boolean, running: boolean }): string
export function lineKey(visit: TimedVisit): string    // tile/timeline/visit/<step>/<identity>
export function partKey(visit: TimedVisit): string    // tile/timeline/bar/<step>/<identity>
```

Internal, one per rule, in their order: `recordedVisits`, `readBackVisits`, `visitUnderWay`, `endAtMerge`, `passBounds`,
`approximateBounds`, `firstCommits`, `nameVisits`, `timeVisits`.

#### `chain.js`

A tracking board's units as counts and steps ([A tracking board](#a-tracking-board-its-chain-and-its-cards)). Imports
`standing.js`, `states.js`, `steps.js`, `elements/`.

```js
export function chainOf(board: Board): UnitChain
export function chainSteps(key: string, board: Board, text: (row: Row) => string): StepBar?
```

#### `stages.js`

The stages of a step as Disclosures ([The stages a step draws](#the-stages-a-step-draws)). Imports `states.js`,
`standing.js`, `references.js`, `looks.js`, `parts.js`, `words.js`, `elements/`.

```js
export function stageList(key: string, stages: readonly Stage[], scope: Scope,
    options: { finished?: boolean }): readonly Disclosure[]
export function planStageList(key: string, stages: readonly PlanStage[], scope: Scope,
    options: { finished?: boolean, plan: "plan" | "architecture" }): readonly Disclosure[]
export function fixStageList(key: string, stages: readonly FixStage[], scope: Scope,
    options: { finished?: boolean }): readonly Disclosure[]
```

#### `run-parts.js`

What the displays of a run draw alike ([The Tabs under the StepBar](#the-tabs-under-the-stepbar)). Imports `states.js`,
`standing.js`, `steps.js`, `references.js`, `looks.js`, `reviews.js`, `parts.js`, `names.js`, `words.js`, `elements/`.

```js
export function unitScope(row: Row, base: string, board: Board): Scope?    // of the unit's mirror, where it is read
export function questionList(key: string, questions: readonly Question[], place: Place, lead?: string): Group?
export function reviewBlock(key: string, review: RunReview, over: boolean, place: Place): Group
export function pointList(key: string, points: readonly Point[], refs: References, words?: string): Group?
export function waitingQuestions(run: Run, step: string | undefined): readonly Question[]
export function waitLine(key: string, run: Run, standing: RunStanding, place: Place): Element?
export function landedTogether(key: string, numbers: readonly number[], repo: string | undefined, place: Place): Group?
export function runState(key: string, scope: Scope, marked: boolean): Group
```

#### `row-parts.js`

What the Tab Design, the Cards, the Legends and the inspector draw of a Row ([The Tab Design](#the-tab-design), [A
tracking board](#a-tracking-board-its-chain-and-its-cards)). Imports `states.js`, `standing.js`, `run-parts.js`,
`references.js`, `steps.js`, `looks.js`, `reviews.js`, `systems.js`, `progress.js`, `dependencies.js`, `links.js`,
`parts.js`, `words.js`, `elements/`.

```js
export function systemLabel(key: string, row: Row, board: Board): Label
export function stateElement(key: string, row: Row, board: Board): Group
export function sectionLabel(statement: Statement): { text: string, guessed: boolean }
export function statementList(key: string, statements: readonly Statement[], refs: References,
    options: { numbered: boolean, marked: boolean }): Group?
export function landingChips(key: string, row: Row, board: Board): Group?
export function runLine(key: string, row: Row, board: Board): readonly Element[]
export function dumpWords(dump: Dump, whole: boolean): string
export function optionPill(key: string, row: Row, option: Option): Pill
export function optionLine(key: string, row: Row, option: Option): Group
export function unitLine(key: string, row: Row, board: Board): Element
export function stateMeaning(state: keyof typeof AS_BUILT, rows: readonly Row[], standing: Standing): string
```

#### `legends.js`

The Legends, each read from what its display drew ([The Legends and the footer](#the-legends-and-the-footer)). Imports
`states.js`, `looks.js`, `reviews.js`, `dependencies.js`, `row-parts.js`, `parts.js`, `elements/`.

```js
export function legendsOf(key: string, elements: readonly Element[], names: readonly string[],
    context: { board: Board, waitsOn: readonly Dependency[], holds: readonly Hold[] }): readonly Legend[]
export function isDrawn(elements: readonly Element[], look: Look): boolean
export function tracerLegend(key: string, tracings: readonly Tracing[]): Legend?
```

Internal: the walk over the elements, `toneOf(element)` and `markToneOf(mark, element)`.

#### `step-bodies.js`

What a step's record holds ([What each step's record holds](#what-each-steps-record-holds)). Imports `steps.js`,
`states.js`, `standing.js`, `stages.js`, `run-parts.js`, `row-parts.js`, `references.js`, `parts.js`, `elements/`.

```js
export function runningBody(key: string, step: string | undefined, scope: Scope): readonly Element[]
export function finishedBody(key: string, step: string, visit: PastVisit, scope: Scope): readonly Element[]
```

#### `step-panel.js`

The Tabs under the StepBar ([The Tabs under the StepBar](#the-tabs-under-the-stepbar)). Imports `steps.js`,
`standing.js`, `history.js`, `step-bodies.js`, `run-parts.js`, `references.js`, `parts.js`, `elements/`.

```js
export function stepTabs(scope: Scope): Group?    // undefined for a run that was cancelled or has not started
```

#### `wip.js`

The WIP Panel of both boards ([The WIP Panel](#the-wip-panel), [A tracking
board](#a-tracking-board-its-chain-and-its-cards)). Imports `standing.js`, `states.js`, `steps.js`, `chain.js`,
`step-panel.js`, `run-parts.js`, `row-parts.js`, `legends.js`, `looks.js`, `reviews.js`, `progress.js`,
`dependencies.js`, `parts.js`, `elements/`. Internal: `runParts(scope)`, the parts of one run, and a function per Card.

```js
export function wipPanel(board: Board): Panel
```

#### `header.js`

The header ([The header](#the-header)). Imports `wip.js`, `states.js`, `chain.js`, `progress.js`, `references.js`,
`systems.js`, `looks.js`, `links.js`, `parts.js`, `elements/`.

```js
export function headerOf(board: Board): readonly Element[]
```

#### `design.js`

The Tab Design ([The Tab Design](#the-tab-design)). Imports `standing.js`, `states.js`, `row-parts.js`, `references.js`,
`legends.js`, `looks.js`, `progress.js`, `systems.js`, `parts.js`, `words.js`, `elements/`.

```js
export function designTab(board: Board): Tab
```

#### `tiles.js`

The five KPI Tiles with their Tracers ([The Tab Timeline](#the-tab-timeline)). Imports `standing.js`, `states.js`,
`timeline.js`, `tiles.js` of `src/boards/`, `looks.js`, `reviews.js`, `systems.js`, `names.js`, `parts.js`, `words.js`,
`elements/`.

```js
export function kpiTiles(board: Board, tracings: readonly Tracing[]): readonly Element[]
```

#### `timeline-tab.js`

The Tab Timeline with the Timeline Tile. Imports `timeline.js`, `tiles.js`, `legends.js`, `steps.js`, `visits.js`,
`names.js`, `calendar.js`, `parts.js`, `words.js`, `elements/`.

```js
export function timelineTab(board: Board, timed: Timed): Tab
```

#### `inspector.js`

The inspector's entries ([The inspector](#the-inspector)). Imports `standing.js`, `states.js`, `references.js`,
`row-parts.js`, `run-parts.js`, `looks.js`, `dependencies.js`, `links.js`, `parts.js`, `words.js`, `elements/`.
Internal: the two functions that make a unit's lists of dependencies and of holds, the one that draws a file tree, one
function per part of an entry.

```js
export function inspectorOf(board: Board): readonly InspectorEntry[]
```

#### `kind.js`

The kind ([The kind](#the-kind)). Imports the reader, the derivations and the displays above, `elements/board.js`,
`kinds/outcome.js`, `links.js`, `parts.js`, `reading.js`, `systems.js`.

```js
export const planBoard: BoardKind    // frozen { id: "plan-board", schemas: ["plan-board/1"], makeTree }
```

### Outside `src/boards/`

| File | Change |
|---|---|
| `src/kinds/shipped.js` (changed) | imports `planBoard`; `boardKinds` is `addBoardKind(addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard), planBoard)`; its opening comment names the three |
| `src/index.js` (changed) | its opening comment (`:6-9`) alone |
| `contract/fixtures/boards/**/plan.json` (new, 16) | [The fixture boards](#the-fixture-boards) |
| `contract/fixtures/boards/index.json` (changed) | [The index](#the-index) |
| `contract/fixtures/expected/**/plan.json` (new, 16) | written by `test/gating/boards/write-expected.js` |
| `README.md`, `CHANGELOG.md`, `contract/README.md` (changed) | [The documents](#the-documents) |

### Test files

Paths are under `dashboards-js/test/`.

| File | Change, and what it takes from which helper |
|---|---|
| `component/boards/trees.js` (new) | `elementsOf`, `at`, `wordsOf`, `lines`, `keys`, moved from `component/boards/runs/models.js` |
| `component/boards/runs/models.js` (changed) | gives up those five; keeps `REPO`, `modelOf`, `boardOf`, `rowOf` |
| `component/boards/runs/{clock,context,flow,inspector,row,tiles,tree,waits}.test.js` (changed) | import the tree helpers from `../trees.js` |
| `component/boards/work-board/{context,header,kind,record,runs}.test.js`, `component/boards/org-work-board/{context,header,kind,record,repositories,weeks}.test.js` (changed) | the same |
| `component/boards/runs/systems.test.js` (moved to `component/boards/systems.test.js`) | its calls of `systemsLegend` give `archived`; `keys`, `lines` of `trees.js`, `modelOf` of `runs/models.js` |
| `component/boards/runs/states.test.js` (changed) | gives up the cases and the lines that move |
| `component/boards/runs/run.test.js` (changed) | imports `visitParts` from `visits.js` |
| `component/boards/runs/forest.test.js` (changed) | imports `MAX_LEVELS` from `reading.js`, its line `:151` moved out |
| `component/boards/{looks,reviews,dependencies,progress,visits,tiles}.test.js` (new) | tree helpers of `trees.js` |
| `component/boards/{parts,links,reading}.test.js` (changed) | gain the cases of what they gain |
| `component/boards/plan-board/` (new) | `models.js` and twenty-two test files, one per module but `types.js`; `trees.js` of the folder above |
| `component/kinds/shipped.test.js` (changed) | lists the three kinds |
| `gating/boards/work-board/kind.test.js` (changed) | `VERDICTS` of `reviews.js`, `BUILDS`, `LOCALITIES`, `HOLDS` of `dependencies.js`, `AS_BUILT` of `looks.js`; `IMPACTS`, `ROW_STATES` stay |
| `gating/boards/plan-board/kind.test.js` (new) | `../support.js`, `../../contract/support.js` |
| `deterministic/boards/{looks,reviews,dependencies,systems,progress,visits,tiles}.test.js` (new) | `support.js` |
| `deterministic/boards/{links,parts,reading}.test.js` (changed) | gain cases |
| `deterministic/boards/plan-board/kind.test.js` (new) | `../support.js`, `../../../gating/boards/support.js` |
| `nonfunctional/boards/plan-board/kind.test.js` (new) | `../support.js` |
| `e2e/boards/plan-board/kind.test.js` (new) | `../../../gating/boards/support.js` |

### Not changed, and why

`package.json`, `package-lock.json` (no dependency, script or export); `tsconfig.json` (its includes cover the new
files); `.github/` (`npm test` runs new files by its globs); `src/elements/`, `src/kinds/registry.js`,
`src/kinds/ids.js`, `src/kinds/outcome.js` (the kind's name is known already); `src/preview/`, `src/cli/`, `bin/` (the
preview draws the new documents as it stands); `contract/schema/`, `contract/tokens/`, `contract/vocabulary/`; the five
data documents that stand and their expected documents; `test/gating/contract/fixtures.test.js`,
`test/gating/boards/support.js` and `write-expected.js` (they go by the index and the registry);
`test/gating/kinds/shipped.test.js`, `test/gating/kinds/ids.test.js`, `test/gating/index.test.js`,
`test/gating/elements/validate.test.js` and the preview's tests (they go over whatever stands); `CONTRIBUTING.md`, whose
paragraph on kinds of board (`CONTRIBUTING.md:50-53`) stays true: what two kinds share stands in `src/boards/`, and what
the boards of runs share in `src/boards/runs/`, which is no kind.

## Documentation impact

**Levels**, as [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md) has them.
Level 1, in the code. Level 2: nothing generated. Level 3: `README.md`, `CHANGELOG.md` and `contract/README.md`, with
the texts of [The documents](#the-documents), and the comments of `src/index.js` and `src/kinds/shipped.js`. Level 4:
this plan, `consequences.md` and `final-implementation.md`.

**Level 1 parts.** Each new module's opening comment; the opening comment of each module that gives up or gains a part;
the JSDoc of every export and helper; each regular expression's `//language=RegExp` comment and reading; each test
file's opening comment.

**README currency.** The change registers the third kind of board, so the README changes with it, as
[R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has it.

**Dated notes in the earlier records**, made when the build is recorded; `<date>` is the day they are made. `[i10]` is
defined already in the records of #8 and #9 and is added to those of #5 and #6 with their other definitions:
`[i10]: https://github.com/SpartanLaboratories/.dashboards/issues/10`.

| Where | Edit |
|---|---|
| [`../5-contract/consequences.md`, section 6](../5-contract/consequences.md#6-follow-ups-this-unit-leaves), the row whose first cell begins "**Noted 2026-12-26 ([issue 9][i9]):** the org work board's two are added." (`:179`) | "**Noted `<date>` ([issue 10][i10]):** the issue and tracking boards' sixteen are added." at the head of its first cell |
| [the same file, section 7](../5-contract/consequences.md#7-known-gaps), the row that begins "**Noted 2026-12-26 ([issue 9][i9]):** the org work board's keys are held in the same way." (`:196`) | "**Noted `<date>` ([issue 10][i10]):** the issue and tracking boards' keys are held in the same way." at the head of its first cell |
| [`../6-js-elements/consequences.md`, section 4](../6-js-elements/consequences.md#4-sibling-units), the bullet "**[#9][i9] to [#11][i11]**, the other kinds: the same; …" (`:113-115`) | "**Noted `<date>` ([issue 10][i10]):** so does the issue board's." at its end |
| [`../8-js-work-board/consequences.md`, section 4](../8-js-work-board/consequences.md#4-sibling-units), the bullet on `[#10][i10]` and `[#11][i11]` (`:105-108`) | "**Noted `<date>` ([issue 10][i10]):** built so; the issue boards' fixture boards stand at keys of that form." at its end |
| [the same file, section 5](../8-js-work-board/consequences.md#5-neighbouring-issues), the bullet on `[#40][i40]` (`:147-149`), which says that no path begins with a drive | "**Noted `<date>` ([issue 10][i10]):** an address that climbs to the repository's root and goes on with a drive, such as `../../C:/x.html`, does give one." at its end |
| [the same file, section 6](../8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row "The other kinds of board, each with its fixture board" (`:177`) | "**Noted `<date>` ([issue 10][i10]):** the issue and tracking boards' sixteen are added." at the head of its first cell |
| [`../9-js-org-work-board/consequences.md`, section 4](../9-js-org-work-board/consequences.md#4-sibling-units), the bullet on `[#10][i10]` and `[#11][i11]` (`:102-108`) | "**Noted `<date>` ([issue 10][i10]):** built so. What the kind needed of `src/boards/runs/` moved up to `src/boards/`: the looks, the reviews, the dependencies, the systems, a tracking issue's progress, the visits and the Tiles." at its end |
| the same file, section 4, the bullet on `[#29][i29]` (`:140-142`, "it lists no issue's board yet") | "**Noted `<date>` ([issue 10][i10]):** it lists sixteen." at its end |
| [the same file, section 6](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row "The other kinds of board, each with its fixture board" (`:188`) | "**Noted `<date>` ([issue 10][i10]):** the issue and tracking boards' sixteen are added." at the head of its first cell |
| the same table, the row "Both runs of continuous integration on the change's pull request: …" (`:186`) | "**Closed** ([pull request 51](https://github.com/SpartanLaboratories/.dashboards/pull/51), [run 51912285565](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51912285565))." at the head of its first cell |
| the same table, the row on the repository's state boards, which say that one kind is shipped (`:187`) | "**Closed**: they were refreshed when the second kind landed." at the head of its first cell |

`../7-js-preview/consequences.md` needs no note (what it says of #9 to #11 stays true), nor do the records of
`4-repository-foundation`, nor [`../architecture.md`](../architecture.md): its section 8.1 leaves the Source Tab out
already, with the follow-up F7.

## Test plan

Frameworks, conventions and what moves with its module are in [The tests](#the-tests). Paths are under
`dashboards-js/test/`. In a table, "places" of a problem are its rule and its JSON Pointer; data is given as the fields
beside what the helper of [The tests](#the-tests) adds; `dN` is `docs/plans/1-a`, and a stamp such as `10:00` is that
time on 2027-01-01 in UTC. Where a row names a table or a section of the design, its case holds every row of that table,
with the keys and the words written out in the test by hand.

### component: the shared modules

`component/boards/looks.test.js`:

| Case | Gives | Expects |
|---|---|---|
| knows a name of a table and no other | `AS_BUILT` with `"amended"`, `"odd"`, `undefined`, `"constructor"`; `namesOf` of a table of two | `"amended"`, then `undefined` three times; the two names in order |
| makes a Pill in a look | the look `✓ good` "done", `planned` and not, a text of its own, a FullPulse | a Pill of that glyph, tone and text, `state` `planned` where the look is, its marks |
| marks what is at work, held and up next | `"active"`, `"held"`, `"next"`, `undefined` | a FullPulse, a Ring, a Ring, each tone `accent`; `[]` |
| writes a Legend's entry of a look | `✓` "landed", tone good, with no meaning, with `merged`, with the word `x` | words `✓ landed`, `✓ landed, merged`, `✓ x`, each beside a Box of the tone |
| writes the entries of the marks drawn | `drawn` with `active`, `held` and `next` each alone, all three, none | keys `k/active`, `k/held`, `k/next` with `FullPulse, breathing: being worked on now`, `Ring alone, still: being worked on, paused while the run waits on you`, `UP NEXT still outer Ring: the next unit, not started`; `[]` |

beside the moved cases of the frozen `AS_BUILT` (each state now with its `meaning`, written out whole) and of
`asBuiltParts`.

`component/boards/reviews.test.js`, beside the moved `VERDICTS`:

| Case | Gives | Expects |
|---|---|---|
| reads a verdict, and one left running on a run that is over | each verdict, `odd`, none; `running` with `over` true and false | itself; `running`; `running`; `none` and `running` |
| says what a review found | kinds `{documentation: 2, code: 3}` with severities `{minor: 1, other: 4}`; `{code: 1}`; `{code: 0}`; neither; the same recorded `running` | `5 findings (1 minor, 4 other; 2 documentation, 3 code)`; `1 finding (1 code)`; `0 findings`; `findings not recorded`; `undefined` |
| reads a fix in place and a counted review | `inPlace` `fixing`, `fixed`, `odd`, none; reviews counted, uncounted, running | `fixing`, `fixed`, `fixed`, `undefined`; `hasFindings` true, false, false |
| writes a review's line | `{pass: 2, verdict: "changes-requested", inPlace: "fixing"}` with one code finding; the same without either | `✕ Quality Review 2 · changes requested`, the Tag `✎ fixing in place · no additional review`, the caption `1 finding (1 code)`, keys `k/verdict`, `k/in-place`, `k/findings`; the Pill and `findings not recorded` |
| explains the verdicts and the fixes drawn | no verdict; `running` and `approved` with `fixed` | `[]`; `k/approved` `✓ approved, a review verdict, by its Quality Review number`, `k/running` `… in progress, the review running now, by its Quality Review number`, `k/fixed` `✎ fixed in place · no additional review, the findings were fixed on the spot, and no additional review ran` |

`component/boards/dependencies.test.js`, beside the moved tables, `closedWord` and the locality cases:

| Case | Gives | Expects |
|---|---|---|
| reads a build state that is recorded | `blocking`, `odd`, none | `blocking`, `undefined`, `undefined` |
| identifies and names an issue or a unit | `{issue: 5}`, `{issue: 5, repo: "o/lib"}`, `{unit: 3, slug: "a"}`, `{slug: "a"}`, `{unit: 3}` | identities `#5`, `o/lib#5`, `unit-3`, `slug-a`, `unit-3`; a Chip `#5`, a Chip `lib#5`, Texts `a`, `a`, `unit 3` |
| draws each blocker by its identity | none, one, two | `[]`; keys `k/#5`; `k/#5`, `k/unit-3` |
| draws a dependency's state | a build and a locality; each alone; neither | a DualStatePill `⊘ blocking` and `⌂ repo`; a Pill; a Tag `⌂ repo`; `undefined` |
| draws what waits on what | no entry; an issue closed not planned with `why`; a unit with no issue | `[]`; the line's Chip, state, `why` and `closed · not planned`; the Text of its slug, keyed `k/unit-3/number` |
| draws what is held up | no entry; an issue, `holdOf` giving `enables` | `[]`; its Chip and `→ enables` |
| explains the dependencies drawn | `waitsOn` alone, `holds` alone, `blocked` alone, nothing | entries `build-…` and `locality-…`; `hold-…`; `blocked` with `⊘ blocked by #n, a blocker of the next unit has not landed`; `[]` |

`component/boards/systems.test.js`, the moved file, and:

| Case | Gives | Expects |
|---|---|---|
| finds a system by its slug | a model of one system; its slug, another, `undefined` | the system, `undefined`, `undefined` |
| adds the archived entry where it is told to | the same slugs with `archived` true and false | a last entry `k/archived`; none |

`component/boards/progress.test.js`:

| Case | Gives | Expects |
|---|---|---|
| says where a chain stands | planned with 3; 1 of 3 landed; done with 3 of 3; closed with 2 of 2; `stopped` with 1 of 3; a total of 0 and of 1, planned | `planned · 3 units`, `1 of 3 landed`, `landed · 3 of 3`, `closed · 2 of 2`, `cancelled · 1 of 3 landed`, `planned · no units yet`, `planned · 1 unit` |
| draws no unit where nothing is under way | the units current and next on a done, a planned and a stopped chain | the total alone |
| names what stands out of the count | `complete` 1, `dropped` 1, `deferred` 1, `left` 1; all 0 | the caption `1 complete, not merged · 1 dropped · 1 deferred · 1 left for later`; no caption |
| says what a unit at work does | a unit of step `qa`; one with `words` `in progress (Plan)` | `in progress (Quality Review)`; `in progress (Plan)` |
| names the unit up next and what blocks it | no blocker, one, two | `#4 up next`; with `blocked by #3`; with `blocked by #3 #2` |
| writes the line of the next unit | `nextLine` with none and with one blocker | the Tag `UP NEXT`; with the Pill `⊘ blocked by` and `#3` |

`component/boards/visits.test.js`:

| Case | Gives | Expects |
|---|---|---|
| identifies and names a visit | step `plan` from 2027-01-01T23:30:00Z; with a label and without | `plan/2027-01-01T23:30:00Z`; the label, then `plan` |
| makes the parts of a bar, with its own key and length where given | one visit of 3,900 s; the same with `identity` giving `x` and `length` giving `≈ 5 min` | key `k/plan/2027-01-01T23:30:00Z`, value 3900, text `plan (planning): 1 h 5 min`, tone `work-planning-b`; key `k/x`, text `plan (planning): ≈ 5 min` |
| explains the kinds of work in their order | a build visit, then two planning visits of shades 0 and 100 | `kind-planning` with two samples, then `kind-build` with one |

`component/boards/tiles.test.js`:

| Case | Gives | Expects |
|---|---|---|
| makes a Tile with its caption and what else it holds | a note of words, an element, `undefined`, and one more element | Tile `tile/x`, figure as given; a caption `tile/x/note`; the element as it is; no caption; the more after it |
| makes a bar and its Legend of the shares over 0 | values 2 and 0, the first `planned` | the ShareBar `tile/x/bar` with the part `tile/x/bar/a`; the Legend `tile/x/legend` with one dashed entry |
| makes nothing where every share is 0 | values 0 | `[]` |

`component/boards/parts.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| writes words before an issue's Chip | 5; `undefined` | the line of `k/words` and `k/number`; `undefined` |
| writes free text as a key holds it | `a b`, a tab, `a/b`, `#1`, `50%`, `a·b`, `é`, a lone surrogate, `""` | `a%0020b`, `%0009`, `a%002Fb`, `%00231`, `50%0025`, `a·b`, `é`, the surrogate, `""` |
| gives two keys for two texts that differ | `a b` and `a%0020b` | `a%0020b` and `a%00250020b` |
| heads what stands under a Label | two children, one `undefined`; none | a Group with `k/label` then the child; `undefined` |

`component/boards/links.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| reads a path from a folder | from `dN`: `x.md`, `../x.md`, `../../x/y.md`, `../../../x.md`, `./x`, `x.md#a`, `../.live/view/2-b/plan.md`; from `""`: `x.md` | `dN/x.md`, `docs/plans/x.md`, `docs/x/y.md`, `x.md`, `dN/x`, `dN/x.md`, `docs/plans/2-b/plan.md`, `x.md` |
| gives no path for what leads nowhere | `../../../../x.md`, `https://e.example/x`, `/x`, `\x`, `#a`, `""` | `undefined` each |
| opens a board by the key beside its page | `boardFrom(dN, …, "o/r")`: `2-b/dashboard.html`; `9-Page-Marks/dashboard.html`; `../../../../x.html` | `openBoard` `o/r/docs/plans/1-a/2-b/plan.json`; `openFile` of the page; `undefined` |
| opens a file, and gives a commit's address | `fileFrom(dN, "plan.md#x")`; `commitUrl("o/r", "abc1234")` | `openFile` `dN/plan.md`; `https://github.com/o/r/commit/abc1234` |
| reads a file's page on GitHub | a ref `feat/x`; a path that holds `docs/plans/` twice | repo `o/r`, ref `feat/x`, the path; ref `main`, the path from the first |
| reads no other address | no `/blob/`, another host, one with `%20`, with `?a`, with `#a` | `undefined` each |

`component/boards/reading.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| holds a tree to 32 levels | `MAX_LEVELS` | 32 |
| leaves out the board's own repository | `otherThan("o/r")` of `o/r`, `o/lib`, `x` | `undefined`; `o/lib`; `field-form` |
| identifies an entry by its issue | `{issue: 5}`, with `repo: "o/lib"`, `{}` | `["#5", "issue"]`, `["o/lib#5", "issue"]`, `undefined` |
| reads what waits and what is held up, each once | an entry with no `issue`; one issue twice; `repo` the own | `field-required`; `entry-once`; the repository left out |
| reads names as pairs in the order of their code units | `{b: "1", a: "2", B: "3"}`; `{"a b": "1"}`; `[]`; a number under a good name | `B`, `a`, `b`; `field-form` at the name, nothing under it; `field-type`; `field-type` at it |
| reads plain values that each stand once | `onceOf(readName)` of `["a", "b"]`; `["a", 5, "a"]`; `5` | the two, frozen; `field-type` at 1 and `entry-once` at 2; `field-type` |

### component: the kind

Each file stands in `component/boards/plan-board/`.

`states.test.js`:

| Case | Gives | Expects |
|---|---|---|
| shows each state with its glyph, its word, its tone and its meaning | the nine tables | every entry written out as `name: glyph word, tone, planned — meaning`, in the order of [the table of looks](#steps-names-states-and-their-looks); each table frozen |
| gives an option the look of its verdict or of what settled it | `accepted`; `partial` and `chosen`; `deferred` unsettled; settled `declined`; settled `odd`; a verdict `odd` | `accepted`; `partial · chosen`; `deferred`, planned; `✕ deferred → declined`, critical, not planned; `✓ deferred → accepted`; `declined` |
| gives a stage its look while its step runs and after | done work, done check `passed`, `failed`, with no result, done and late, current, to come; current and to come, finished | `done`, `passed`, `failed`, `done`, `done · time not recorded`, the look of `in-progress`, `todo`; `unfinished`, `unstarted` |
| gives a plan stage its look | done check `accepted`, `sent back`, with none; a done `write`; done and late; to come with `passed` and without; current and to come, finished | `accepted`, `sent-back`, `done`, `done`, `accepted · time not recorded`, `unrecorded`, `todo`; `unfinished`, `unrecorded` |
| says whether a reading is going | each status; `building` with a chain not started at `sub-issues`; started | true for `planning`, `building`, `in-progress`, `complete`, `merged`, `halted`, `escalated`; false for the rest and for the chain not started; true |
| says where a unit read elsewhere stands | each status, `odd`, `building` not going, `unread` | the words of [A tracking board](#a-tracking-board-its-chain-and-its-cards); `not started`; `planned, no unit of its own started`; `""` |
| keeps the looks of one display apart | the tables the WIP Panel and the Tab Design ask for | no two of one glyph, tone and word, `current` and `in-progress` apart |

`steps.test.js`:

| Case | Gives | Expects |
|---|---|---|
| orders a run's steps, its own where it gives any | a run with none; with `["sizing", "tidy"]` | `STEP_ORDER` written out; the two |
| gives each step its kind of work | each of the thirteen, `sub-issues`, `boards`, `state-boards`, `tidy` | as [Steps, names, states and their looks](#steps-names-states-and-their-looks) lists |
| names a fix step by its route and its review | each route, `odd`, none, at review 1, 2 and none | `Correction`, `Resolution`; ` of Quality Review 2` for 2 alone; `stepTitle("qa")` `Quality Review` |
| says a known route in words | the three, `odd`, none | the three sentences; `undefined` |
| finds the step of each event | every event name of the list, `halted` | its step; `undefined` |
| says where a point was raised | `implementation-stage S3`, `implementation-stage docs`, `implementation-stage`, `Quality Review 2`, `qa pass #2`, `qa-pass`, `plan`, `a call`, `""` | `raised during Implementation, stage 3`, `…, stage docs`, `raised during Implementation`, `raised during Quality Review 2` twice, `raised at Quality Review`, `raised at Plan`, `raised at a call`, `""` |
| says what comes next | each row of the table of `nextStepWords`; the last step; `tidy` with no steps of the run | the row's words; `undefined`; `undefined` |
| finds the step of a line of the trail | one label for each row of the two tables (`Halted at the plan`, `Run started`, `3 of 5 units filed`, `2 of 5 unit boards created`, `S2 done`, `Merging PR #3`, …), `Halted at lunch`, `Issue filed`; a milestone of each column, `considered` on both kinds of board | the row's step; `undefined`; `undefined`; `research`, `architecture`, `plan`, `plan`, `landing` |
| moves a step a board does not have | `research` where the run's steps hold none; `plan` on a tracking board | `plan`; `landing` |

`read-run.test.js`:

| Case | Gives | Expects |
|---|---|---|
| reads each field of a run and of a visit | every field of the two tables of [The data read](#the-data-read), given | the model's fields, a moment with its stamp and day, frozen |
| takes a field left out as none | each missing, `null` and `"  "` | an empty list, a false flag, no field |
| refuses a value of another type or form | per field, one of another type, one of another form | `field-type` or `field-form` at its place, one problem each |
| requires what names a thing | a question, a plan stage, a review without its name; an empty interview `text` and point `text` | `field-required` at the entry; the two left out, no fault |
| holds each entry once | a question, a plan stage, a stage, a substage, a fix stage, a review, a step twice | `entry-once` at the second |
| reads substages to 32 levels | 32 and 33 levels below one stage | read; `tree-depth` at the list one too deep |
| reads an issue's reference in its forms | 5, `o/lib#5`, `o/r#5`, `{unit: 3}`, `"#5"`, `0`; the unit form where none may be meant | `{issue: 5}`, `{issue: 5, repo: "o/lib"}`, `{issue: 5}`, `{unit: 3}`, `field-form` three times |

`read.test.js`:

| Case | Gives | Expects |
|---|---|---|
| reads the smallest board | `{ schema, repo, issue: 1 }` | folder `docs/plans`, an issue board, every list empty, a run that holds nothing |
| reads each field of a board and of a Row | every field of the tables given | the model's fields, frozen at every depth, the data left as it was |
| takes the folder from the data, else from the slug | `folder` with a `/` at its end; none with `slug` `2-b`; `../x` | cut; `docs/plans/2-b`; `field-form` |
| reads the kind and the roadmap | `kind` `tracking`, `odd`; `spans` `x` | tracking; not; `spans` true |
| requires repo, issue and each thing's name | each missing; a Row, an option, a system with no name | `field-required` at its place |
| holds Rows, options, systems, a filed unit and a unit's number once | each twice | `entry-once` at the second's name, at `/rows/1/unit/issue`, at `/rows/1/unit/n` |
| reads the issues that landed together with one | `landedWith` of `asBuilt` and of a unit's `landing`, each: `[34, 43]`; `[34, 34]`; `[0]`; none | the two; `entry-once` at `…/landedWith/1`; `field-form` at `…/landedWith/0`; `[]` |
| reads a change's settled option in both forms | `"b"`, `{option, verdict}`, `5` | the two; `field-form` |
| reads a dump with all its figures, else none | whole; one without `lines` | the dump; no dump, no fault |
| reads past what it does not draw | every field of the list of those read past, each of a wrong type | the same model as without them |
| reads the older forms | a verdict with a `summary` alone, a fix stage with `what`, `links.pages`, `systems[].page` | read, no fault |
| refuses a fault in a unit's mirror at its place | `rows[0].unit.live.qaMax` `"x"` | `field-type at '/rows/0/unit/live/qaMax'` |
| gives every problem in the document's order | three faults written back to front of the model | the three, in the document's order |

`references.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws each form of reference | `abc1234`; `PR #5`; `#5`; `o/lib#5`; a GitHub address, with a label and without; `plan.md#2-x`; `build.gradle.kts`; `plan.md:12`; `a/b/`; `see the plan`; none | CodeLabel opening the commit; Chip to the pull request; Chips `#5`, `lib#5`; Text `o/r/pull/3` or the label; CodeLabel `plan.md#2-x` opening `dN/plan.md`; one CodeLabel opening `dN/build.gradle.kts`; CodeLabel `plan.md` and Text `k/rest` `:12`; CodeLabel with no action; a proseGroup; `[]` |
| opens nothing outside the repository | `../../../../x.md`, `/etc/x.md` | a CodeLabel with its words and no action |
| reads a mirror's address from the unit's folder | `unit.board` `2-b/dashboard.html`, `dashboard.html`, none; `plan.md` | opens `dN/2-b/plan.md`, `dN/plan.md`, `dN/plan.md` |
| keys a section | `plan.md#1-a`, `plan.md`, `plan.md#`, `https://e.example/a.md`, `#x`, `a b.md`, `a/` | `section:dN/plan.md#1-a`, `section:dN/plan.md` twice, `undefined` four times |
| knows whose board an issue has | `issueBoards`, `parent`, `fixOf`, a unit's board, each for one number; the board's own issue | each opens it, a later source winning; `undefined` |
| opens another repository's unit by its reading | a GitHub page of folder `7-a`, of `7-A`, another web address, none | `openBoard` `o/lib/docs/plans/7-a/plan.json`; `openLink` to the page; `openLink` to the address; `undefined` |
| keys a Row and an option | a plain Row; a filed unit here and elsewhere; a unit with no issue | `row:a`, `o/r#5`, `o/lib#5`, `row:a`; `option:a/b` |
| finds what a system's name opens | with `links`: `boards`, `pages`, neither though `board` stands; without: `board`, `page`, neither | the four paths as `openFile`; `undefined` twice |
| nests files by their folders | `m/src/main/kotlin/a/B.kt`; `README.md`; `a/b/`; `.\a\c.txt` and `a/c.txt`; `a/b/src/main/X.kt` with `a/b/README.md` | module `m`, set `main`, folder `kotlin/a/`, file `B.kt`; the file alone; module `a` with the file `b/`; one file; two modules, `a/b` and `a` with folder `b/`, their counts |

`standing.test.js`:

| Case | Gives | Expects |
|---|---|---|
| names how the board's head stands | tracking landed with `closed`; `landed`; `cancelled`; `halted`; `escalated`; planned with no step; a step | `closed`, `landed`, `cancelled`, `halted`, `escalated`, `not-started`, `working` |
| stands a waiting run where it resumes | halted with `resume`; with `last` alone; escalated with neither | the step; the last; none |
| sees verdicts being written | step `plan`; halted with `resume` `plan`; landed | true, true, false |
| lists what is at work, a foundation's columns among it | `current`; `foundation` with no Row; with `considered` and no option; a foundation on a tracking board; a landed board | the addresses; with `gap`; with `considered`; no column added; none |
| names the unit up next or says why none | `next` naming a pending unit; one at work, built, left for later, no unit; a landed board | the Row; `undefined` five times |
| names the branch until it is merged | an issue board before and after landing; a tracking board per rule of the plan's landing; the one-branch line with `into` | each case of [the rules](#where-the-board-stands) |
| reads a unit's mirror's run | halted, escalated, step `cancelled`, status `abandoned`, running; the context from each source | the kind and step; `{route, pass}` of the first source |
| shows the review running now | each case of the reviews of [Where the board stands](#where-the-board-stands) | the passes, the last `running` or with `inPlace` |
| finds a review's route | its own; `remediation`'s for its pass and with none; the history's | the route; `undefined` with none |
| gives each Row its state | stored states; statements of each adaptation; a tracking unit at work; stages current, part done, all to come, all done, none naming it | as the three rules |
| reads a verdict, what is left and what is settled | `leave`, `odd`, unwritten; settled by id and by object | `leave`, `build`, `undefined`; the flag; `{verdict: "accepted", change}` |
| knows what is at work | `a.gap`, `a.units`, a mirror on and off work | `isAtWork` true, false; `mirrorOf` the run or `undefined` |
| knows a unit at work from elsewhere | a going reading on a pending unit; `prior` `in-progress` with `complete` | `isUnitAtWork` true twice |
| finds the unit a reference names | by number, by issue, a unit of no issue and no slug, an issue of no unit | the Row, the Row, slug its id, no Row |
| keeps the blockers not landed, each once | one landed, one not, one twice by number and issue | the one, once |
| holds a roadmap's unit back | needs, one `out`; `after` with one landed, one dropped, itself; not a roadmap | the two lists; `undefined` |
| gives the least advanced research of a Row | two questions on one Row; a landed board | the earlier state; `undefined` |

`history.test.js`:

| Case | Gives | Expects |
|---|---|---|
| finishes the steps before the one the run is at | at `plan`; waiting; a visit to a later step; landed; cancelled | `sizing`, `interview`, …; the same by `resume`; that step too; all but `landed`; none |
| shows a step's visits, or reads it back | a step with two visits; one with none; a unit's with `recon` | `visits`; `recorded` from the board; `recorded` from the mirror |
| identifies a visit | `since`; `ended` alone; a day alone; two of one stamp; neither; a running one with no `since` | `<since>`, `to-<ended>`, the day, `…/2`, its number, `running` |
| reads back each step from what the board holds | one board per step of the rule | the parts named for that step, `ended` the latest stamp |
| reads the stages the trail tells | plan lines with a report and a check sent back, a stage opened again; architecture lines with the sign-off; lines that name none | the states, reports, results and rounds written out; `[]` |
| reads the questions the trail names | two started, one returned with a `ref` | both once, the returned one's findings |
| names and sums up each visit | visits of two reviews, two of one review, a fix, a plan with and without stages | `Quality Review 1`, `… · visit 2`, `Correction`, `Visit 1 of 2`, the accounts and ends of [The Tabs under the StepBar](#the-tabs-under-the-stepbar) |

`timeline.test.js`, the run's steps `sizing`, `plan`, `implementation`, `qa`, `remediation`, `landing`:

| Case | Gives | Expects |
|---|---|---|
| takes a recorded visit's bounds | `history.sizing` 10:00 to 10:30, landed | exact bounds, 1800 s, `Sizing`; a bound by a day alone is none |
| reads back a step with no visit | `sized` 09:05, step `implementation`, nothing of `plan` | Sizing with no start, its end 09:05; `left` `["plan"]` |
| runs the visit under way to the last update | step `plan`, `since` 10:00, `updated` 11:00; halted, `resume` `plan`, no wait and no `since` | start 10:00, end 11:00 `now`, running, 3600 s; no start, end 11:00 `now`, running |
| ends a waiting visit at its question | halted, `resume` `plan`, an open wait since 10:00 | no start, end 10:00, not running; left out where a recorded visit ended at 10:00 |
| ends a landed run, and a stopped one, at its merge | `landing` since 11:00, `asBuilt.at` 12:00, landed; the same stopped; `asBuilt.at` 10:00 | end 12:00, `merge`, 3600 s, both; no end |
| takes a neighbour's bound, across a wait and an outage | `sizing` since 09:00, `plan` 10:00 to 11:00; the same with a wait 09:30 to 10:00 | Sizing ends 10:00; ends 09:30 |
| fills an approximate bound, and clamps one past a recorded time | `plan` ended 11:00, an arrival `since` 10:00; then 12:00 | start `approx` 10:00, 3600 s; start 11:00 `exact`, `clamped`, 0 s |
| says a step was under way by its first commit | the same visit, a commit at 10:30 | start `by` 10:30, no seconds |
| names each visit | two of `plan`; `qa` of pass 1 cut by a wait; `remediation` of pass 2; `qa` with no pass | `Plan · visit 1`, `Plan · visit 2`; `Quality Review 1 · visit 1`, `… · visit 2`; `Correction of Quality Review 2`; `Quality Review` |
| gives no time for bounds out of order | since 11:00, ended 10:00 | no seconds, `disordered` |
| shades a family's steps in their order | one build step; two; three planning steps | 50; 0 and 100; 0, 50 and 100 |
| traces each Tile to its steps | an issue board with `sizing` 1800 s; a tracking board | `words` `Sizing`, tone `work-planning-b`, `to` the part's key, 1800; `reviews` with no step |
| writes a time in words | 3900 s; approximate; running; none | `1 h 5 min`, `≈ 1 h 5 min`, `1 h 5 min so far`, `—` |

`chain.test.js`:

| Case | Gives | Expects |
|---|---|---|
| counts a tracking board's units | one each landed, dropped, deferred, left, complete, pending | `total` 3, `landed` 1, each other count 1, `counted` three Rows |
| says when the chain is planned, done, closed and stopped | each | the flags of [the table](#a-tracking-board-its-chain-and-its-cards) |
| gives each unit at work its words | mirrors halted, escalated, cancelled, at `plan`, with no step; a going reading; none | `waiting on you`, `escalated`, `run cancelled`, `in progress (Plan)`, `in progress`, the reading's, `in progress` |
| draws a step per counted unit | landed, at work, complete, pending; none counted | `done`, `current`, `current`, `todo`, keys `k/<Row id>`; `undefined` |

`stages.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws a stage as a Disclosure that names it whole | done, current, to come, with no id | `S1 · One · done`, `S2 · Two · in progress` open with the FullPulse, `… · to come` planned, keys `stage/<id>`, `stage-at/<place>` |
| closes every stage of a finished view | the same, `finished` | none open, none marked, `in progress when the step ended`, `not started` |
| holds a stage's parts | brief, report, two Rows, `ref`, times, late, two levels of substages | each element of [the table of a stage's children](#the-stages-a-step-draws) in order; the substages' texts and marks |
| names a stage by its id where it has no name | `dokka-check` | `Dokka check` |
| draws the plan and architecture stages | the five and an unknown id, a round before, a check sent back | the known alone, `2 · check/accept, round 2 · in progress · after round 1, sent back`; the briefs; the rounds |
| draws the stages of a fix and of the Document step | `name`, `what` in the data, no name | `<name> · <word>`, no brief, a time left out where none |
| draws nothing of no stage | `[]` to each | `[]` |

`step-bodies.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws the body of each running step | per step of the running table, the smallest record and a full one | each row's words and elements, written out |
| draws the body of each finished step | per step of the finished table, both | the same |
| reads the research phase from the questions where none is named | states with one `verifying`; all `complete`; one `returned`; all `planning` | the StepBar at verification; all done; at research; at planning |
| says the stages a fix takes while none is recorded | each route and none | the stages of [What each step's record holds](#what-each-steps-record-holds), the first current |
| counts the units filed and with a board | a roadmap, a tracking issue, `boards` | the counts, the words per unit, the one at work marked |

`step-panel.test.js`:

| Case | Gives | Expects |
|---|---|---|
| heads the first Tab with where the run is | at `plan`; halted; escalated; landed; closed; no step | `Now: Plan`, `Now: Waiting on you (Plan)`, `Now: Escalated (Plan)`, `Landed`, `Closed`, `Now` |
| gives one Tab per finished step in the StepBar's order | at `implementation` | Tabs `sizing`, `interview`, … after `now` |
| draws one visit open with no head, more as Disclosures | one visit; two | a Group; `2 visits` and two Disclosures, the last open |
| reads a step back | a step with no visit, with a stamp and without | `reconstructed from the history`, `finished`, then the parts |
| says how a visit ended | by `plan-accepted`, on to `branch`; by a halt; by an outage; with no end; on to its own step | the fact `ended` with its moment, `by` and the event, and the fact `then` `Branch`; `ended, waiting on you`; `ended` with no `by`; `not recorded`; no `then` |
| draws the parts of the first Tab | a detail, a halt, questions, open points, a landing from `asBuilt`, others landed together with it, and from `wip.landing` | each element of [The Tabs under the StepBar](#the-tabs-under-the-stepbar) in order |
| draws no Tabs for a cancelled or unstarted run | each | `undefined` |

`run-parts.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws the scope of a unit at work | a mirror; none | base, run, standing and the unit's folder; `undefined` |
| draws questions and their count | one answered with a moment, one not with options, a lead; one; none | `Asked at the halt: 1 of 2 questions answered · 1 waiting`; `1 of 1 question answered`; `undefined` |
| draws a review's block | with a date, a route, a note, a report; with none | each line; the line alone |
| draws open points | two with `raised` and a `ref`, the words ` when it ended`; none | `2 open points when it ended`; `undefined` |
| finds what a halt waits on | at `interview`; at `plan` with two asked there, one answered | the interview's; the one |
| says what a run waits for | halted with `waitingOn`, with `detail` alone, with neither; escalated; running | the line, `(not stated)` in the third; the sentence; `undefined` |
| says which issues landed together with one | `[34, 43]` of the place's own repository; `[33]` of `o/lib`; `[]` | the Label `landed together with` and the Chips `#34`, `#43`; the Label and the Chip `lib#33`, which opens it in `o/lib`; `undefined` |
| says a unit's run in a word | at `qa`; halted at `remediation`; escalated; cancelled; marked and not | `run at Quality Review`; `waiting on you`, `at Correction`; `escalated`; `run cancelled`; the marks |

`row-parts.test.js`:

| Case | Gives | Expects |
|---|---|---|
| names a Row's system | a system; none | its name in its tone; `no system recorded` |
| shows a Row's state, and where it moved | `deferred` with an issue; `pending` | `→ deferred`, `→`, `#5`; the Pill alone |
| labels a section by the first rule that holds | a `label`; heading `2.1 The size`; heading `R2. Name`; a heading with backticks; `What a list does when two of its entries have the same number`; a `refNumber` from headings, from an anchor; anchor `7-x`; `the-x`; none | `§3`, `§2.1`, `§R2`, the heading, `§ What a list does when two of…`, `§4.2`, `§42?` guessed, `§7?` guessed, `§ the-x`, `§` |
| lists statements with their § Chips | numbered, marked, a `ref` to a section, a web `ref`, none | the lines and Chips of [The Tab Design](#the-tab-design); `undefined` |
| shows a unit's landing | a pull request and a merge; these and two issues that landed together with it, in another repository; a merge that is no sha; such issues with neither pull request nor merge; a plain Row | two Chips; the two and `landed together with`, all of that repository; the first alone; `undefined` twice |
| says what a unit's run or reading is | a mirror; a reading going with its chain; `unread`; needs and `after`; nothing | the lines of [A tracking board](#a-tracking-board-its-chain-and-its-cards); `[]` |
| writes a dump in words | 0 dumps; unchanged, 1 and 3; changed, whole and not; none removed | `no ABI dump in this repository at its merge`; `the ABI dump did not change: 10 classes, 20 members`, `the 3 ABI dumps did not change: …`; `40 → 43 classes (+4 −1) · 210 → 231 members (+25 −4)`, with `420 → 455 lines · ` before; `−0` |
| draws an option as one line | an open deferred one, a chosen partial one | the Pill, name, signature, `select` and `subject`; `planned` for the first |
| names a unit | filed; not filed | its Chip and slug; the slug |
| says what a state means | `amended`; `landed` with one branch, two, one and one with none, none | the table's; `merged into the branch x`, `merged into the branches x, y`, `…; a unit with no branch named, into the default branch`, `merged into the default branch` |

`legends.test.js`:

| Case | Gives | Expects |
|---|---|---|
| sees a look in each form of a Pill's text | the word; word ` · more`; ` at x`; ` into x`; `x · <word>`; `in progress when the step ended` for `in progress`; `deferred → accepted` for `accepted` | true five times, false twice |
| writes each entry from what is drawn | per name of [the table of Legends](#the-legends-and-the-footer), elements that draw one entry, then all | that entry; all, in order, with their words written out |
| writes no Legend of nothing | `[]` with every name | `[]` |
| passes over what has its Legend from the data | a Pill `✕ dropped` below a key that ends `/facts/depends` | no `states` entry |
| explains the Tracers | a drawn one, an untimed one, a Tile with none, nothing | the three entries each; `undefined` |

`wip.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws the parts of an issue board's Panel | a run that works, waits, landed into a branch, was cancelled, has not started | each element of [The WIP Panel](#the-wip-panel) present and left out, its key and words |
| draws the facts of a run | research open and planning; reviews with a most; depends; blocks and enables | `1 of 2 returned · open:`, `planning · 3 questions drafted`, `of at most 3`, the lines |
| draws a tracking board's Cards in their order | a phase at work, two units, one up next, one halted | `wip/phase`, `wip/unit/…`, no `wip/next`, `wip/waiting` |
| draws the Card up next where no mirror is drawn | a unit up next with and without blockers | the Card and its sentence |
| draws what waits, the tracking issue's first | the tracking run halted and a unit halted | two Groups, `resumes at`, `its run resumes at`, `(not stated)` |
| says an unmirrored unit and a cancelled run | a unit at work with no `live`; one cancelled | the sentence alone; the detail, no StepBar, no Tabs |
| says what the StepBars' looks mean | a run's StepBar, a chain, substages | `wip/note/steps`, `units`, `substages`, each only then |

`header.test.js`:

| Case | Gives | Expects |
|---|---|---|
| names the board and links its issue | a title, issue title, function | the three lines; the Chip to GitHub |
| draws each fact with what it has to say | every field; none | each of [the table of facts](#the-header), in order; `status` with no status left out, `baseline` `—`, `as built` `— · not landed`, `— · closed, no merge of its own` |
| draws a tracking board's chain | units | `tracking issue · chain`, the progress, the StepBar by issue, number, slug and id; no `status` |

`design.test.js`:

| Case | Gives | Expects |
|---|---|---|
| heads the columns | a milestone of each column, none, a foundation, a landed board; a column at work, held | the questions, the line each, `being written`, `not landed`; the marks |
| orders the groups | an issue board and a tracking board with the five groups, another, and Rows of none | the issue order; the data's |
| says why there is no Row | landed, tracking, a foundation filling `gap`, `considered` with and without a parent, none | the six sentences |
| draws each Cell with everything and with nothing | a full Row; a Row with an id alone | the children of [The Tab Design](#the-tab-design); `0 evidence`, `0 options`, `0 steps · 0 tests · 0 risks`, `0 changes · 0 commits`, `Not yet written.`, `Not built yet.` |
| marks what each Cell shows | research, at work, held, a unit being filed, charging, up next | each mark and its condition |

`tiles.test.js`:

| Case | Gives | Expects |
|---|---|---|
| counts Rows and their groups | none, one group, two; a tracking board | `no Rows yet`, `1 group: Code`, `2 groups: …`, `no units yet`, no caption with no group |
| counts options by verdict and by what settled them | none; each of the seven shares | `none yet`; the figures and the bar |
| counts verdicts | none written, some, all, no Row | `of 2 · none written yet`, `build · 0 left for later · 1 not yet written`, `none written yet` |
| counts what is built | each state, left for later, changes; a tracking board | `<built> / <counted>` and the caption |
| counts reviews | none; each result; two counted | `no Quality Review yet`, the slots, `findings, pass by pass: 3 → 5` |
| marks each Tile with its Tracer or says why none | steps run, not run, a tracking board's reviews | the mark; `… · not yet`; `no step of its own: no tracer` |

`timeline-tab.test.js`:

| Case | Gives | Expects |
|---|---|---|
| draws the Tab's parts | a running visit; a board with no step | the lede, Tiles, Legend; no lede, `no step recorded`, figure `—`, no bar |
| notes what is not summed and what is approximate | a visit with no bound, out of order, a step left, an approximate and a clamped bound | each part of the note |
| draws a line per visit and explains its words | each form of bound | `by`, `≈`, `as of`, `merged`, `—`; the caption with those used |

`inspector.test.js`:

| Case | Gives | Expects |
|---|---|---|
| orders the entries | two Rows with options and sections | Rows, options, sections in first naming |
| draws a Row's entry with everything and with nothing | a full Row; an id alone | each part of [The inspector](#the-inspector); four Disclosures with their short texts |
| draws an option's entry | each verdict, settled, with others | the heading per verdict, `Settled in column 4`, `Weighed against` |
| draws a section's entry | two statements on one section, with an excerpt, with none, a number guessed | one entry listing both; the two sentences and ` 42 may be 4.2.` |
| draws a unit's part | filed and not, a mirror, a dump, none | `depends on`, `blocks · enables`, the Legend, `no plan folder yet`, the run, the dump's words |
| draws a file tree as a Group of its own | `a/b/src/main/X.kt` and `a/b/README.md`; no file | the Group with its Disclosures and CodeLabels, every key once; nothing |

`kind.test.js`:

| Case | Gives | Expects |
|---|---|---|
| is a frozen kind of one schema | `planBoard` | `id` `plan-board`, `schemas` `["plan-board/1"]`, frozen |
| makes a valid document of the smallest board | `{ schema, repo: "o/r", issue: 1 }` | `validate` `[]`; title `r · #1 issue board`; Tabs `Design`, `Timeline`; the footer's two parts |
| makes a tracking board and a roadmap with no unit | each | the phase's Card; `No units yet: …` |
| reads the first document alone | two documents, the second at fault | the first's tree |
| gives the problems and no tree | `[]`; a Row with no `id` | `data-document`; `field-required at '/rows/0'` |

`component/kinds/shipped.test.js`:
`ships a frozen registry that holds the work board, the org work board and the issue board`: `boardKinds.kinds`
deep-equals `[workBoard, orgWorkBoard, planBoard]`.

### gating

`gating/boards/plan-board/kind.test.js`, on the sixteen fixture boards:

| Case | Expects |
|---|---|
| is found by the registry for each board's data, and makes its expected document of it | 16 boards; `kind.id` `plan-board`; `validate` `[]`; `deepEqual` with the expected file |
| refuses no document, another schema, a field at fault and substages nested too deep | `[]` `data-document` at `''`; `plan-board/2` `data-document` at `/schema`; a Row with no `id` `field-required` at `/rows/0`; 33 levels of substages below a stage of `wip.stages`: `tree-depth` at the pointer `/wip/stages/0`, then `/steps/0` 32 times, then `/steps` |
| has each expected document valid and in the writer's form | `validate` `[]`; `writerFaults` `[]` |
| names every board it opens by a document key | each `openBoard.board` matches `PATTERNS.documentKey`, 160 characters at most; at least one over all |
| opens no file outside the board's repository | each `openFile.path` begins with no `/`, holds no `..`, no `\` and no `:` |
| shows every state its tables hold in one expected document or another | for each entry of the kind's nine tables and of `AS_BUILT`, `VERDICTS`, `IN_PLACE`, `BUILDS`, `LOCALITIES`, `HOLDS` and `BLOCKED`, an element outside every Legend that carries the entry's glyph, its tone (none for `neutral`) and its word: a Pill, a side of a DualStatePill, a Tag whose text is `<glyph> <word>`, or a slot whose text ends with the word; `unused` of `REVIEW_RESULTS`, drawn as an empty slot, by its Legend entry alone |
| explains in a Legend each look a display draws, and no other | the rule of [The tests](#the-tests) |
| has an entry of the inspector for each key it chooses, and chooses each entry | the keys of every `select` under the Tabs, the header and the inspector, and the subjects of the inspector, as two equal sets |

The case on files holds the form of each path, since sixteen boards make a list of all of them too long to write; the
case on states asks for glyph and tone beside the word, so that a word in running text does not meet it.

`gating/boards/work-board/kind.test.js` changes its import paths alone.

### deterministic

`deterministic/boards/plan-board/kind.test.js`:

| Case | Gives | Expects |
|---|---|---|
| gives the expected document of `<key>`, byte for byte, each time | each of the sixteen, twice | the expected file's bytes |
| gives it from frozen data, and from data with its fields reversed | `frozen`, `reversed` | the same bytes |
| keeps every key when a list gains an entry, and when the run goes on | board 15 with one more Row, option, stage and review at the end of their lists; board 11 with the visit under way ended and the run at its next step | every key of the first document stands in the second, but for those below `wip/now`; those of the visit that ran where its identity was `running`, its line and part below `tile/timeline/`; and a Legend's entry for a look the second board no longer draws |

New files `deterministic/boards/{looks,reviews,dependencies,systems,progress,visits,tiles}.test.js`, and new cases in
`links`, `parts` and `reading`, one case for each function the module gains:
`gives the same result for the same arguments, with other calls between, and leaves them as they were`. The kind's own
modules need no file there: its expected documents hold them.

### nonfunctional

`nonfunctional/boards/plan-board/kind.test.js` damages a board's data at every place and makes large boards in a stated
time, with `ODD`, `RULES`, `placesOf`, `changed` and `leads` of `../support.js`:

| Case | Gives | Expects |
|---|---|---|
| gives a valid document or problems for data damaged at any place | two documents of the test's own, an issue board and a tracking board, that hold every field of [The data read](#the-data-read) once, a field of `Facts` once in `wip` and once in a visit of its history, and a mirror's own fields in the one mirror; each distinct place taken away and given each odd value (13 changes) | a valid document, or problems whose rule is one of the six and whose place leads to a place of the damaged document; no throw; both outcomes occur; the count of places above a lower bound the case states; well under 30 s |
| makes an issue board of 200 Rows in a stated time | 5 options and 5 statements each | valid, inside 30,000 ms |
| makes a tracking board of 100 units in a stated time | each with a mirror that holds a run of every step | valid, inside 30,000 ms |
| makes a run of 1,000 visits in a stated time | `history` | valid, inside 30,000 ms |
| makes wide and deep substages in a stated time | 8 wide and 4 deep below each other; one 32 levels deep | valid, inside 30,000 ms |

A mirror is read by the reader that reads `wip`, so the damaged mirror holds only what is its own.

### e2e

`e2e/boards/plan-board/kind.test.js`:
`makes a fixture board's document through the package's name, and the command draws it`: board 16; exit 0,
`wrote page.html\n`; the page holds the title, `Design`, `Timeline` and a unit's name.

**integration** gains no case.

### Each case seen failing once

Each new case is run once with the one thing it guards taken away or changed, in a scratch copy, and seen to fail for
the reason it names, before it passes; what was planted for each goes in `final-implementation.md`, and nothing planted
is committed. A component case is failed by a fault in the module under test; a gating or deterministic case by an edit
of a fixture, an expected document or the kind; a nonfunctional one by a guard taken out of the reading or a limit set
to 0; the e2e case by a word changed in what it looks for. For the shared modules, one change in each display that
moved, seen to fail a deterministic case of a work board and taken back:

| Module | Planted |
|---|---|
| `reviews.js` | a word of the findings caption |
| `dependencies.js` | a locality's word |
| `systems.js` | the archived entry's words |
| `progress.js` | the word before a blocker |
| `visits.js` | the words of a visit |
| `tiles.js` | a bar's key |
| `looks.js` | the Ring of a run held left out |

### Runs

While building, from `dashboards-js/`: `npm run typecheck` and the set at work, a single file by `node --test <path>`.
At each stage's end `npm test`. At the end, from a clean copy: `npm ci`, `npm test`, `npm run typecheck`;
`node test/gating/boards/write-expected.js` twice, the five standing documents unchanged both times. The change touches
one module and the contract's files, which its tests read: every set here exercises the change, and there is no other
module's suite to run.

### What cannot be tested automatically

- That a board reads well: the read-through of [The expected documents](#the-expected-documents).
- That boards 1 to 4 are faithful copies of the skill's files: compared once by script, since the skill's repository is
  not beside a checkout in continuous integration.
- The kind over the repositories' own data files, run once and recorded.
- What an application does with a key its index lacks.

## Risks & edge cases

- **The move could change what the two work boards show.** Their five expected documents are compared after every step
  of S1, and their component cases are kept. What the documents do not show their component cases hold.
- **Size.** The sixteen expected documents may come to some megabytes, and four tests walk every expected document. S9
  measures both ([The expected documents](#the-expected-documents)).
- **The fixture data must come out exactly**: each file is held to its bytes and its SHA-256, written by a script and
  never typed.
- **The repository is public.** The copies are made by the tables and scanned; the made-up boards are made up from the
  first.
- **Words a pure file may not hold**, in strings too: `process`, `performance`, `fetch`, `Date`. A label or a message of
  `src/boards/` is worded round them.
- **An expected document is the code's own output**, so a wrong word would be held as right: the read-through and the
  component tests' hand-written values are what guard against it.
- **The template moves on** after the commit `8fd3dc6`; a later change to it does not reach the module. The last stage
  reads what it has gained by then: what is no more than a field and its words is made here too, and anything larger is
  named in `final-implementation.md` and in `consequences.md`, for a change of its own.
- **#49**: repository names are compared by exact letter case. This kind compares none itself and names through
  `issueIdentity`, `issueLabel` and `otherThan`, so a repair in `links.js` and `reading.js` repairs this board too.
- **A path with a drive** (#40). The contract's pattern for a path takes one, so an address of the data that climbs to
  the repository's root and goes on with a drive, such as `../../../C:/x.html` for a board or for a system's page, gives
  an `openFile` the path `C:/x.html`, as one does on the repository work board today. `links.js` gets no rule of its own
  for it: the repair is the pattern's, which `boardFrom` and `fileFrom` ask, and it reaches this board with no edit.
- **A board is only as fresh as its last writing**, and the running step's time reaches to its last update.
- **A document opens boards that no index holds.** The key says which board is meant; what an application does with a
  key its index lacks is #16's to say.
- **One field of another form refuses the whole board**; the problems name each place.
- **Free text in keys.** Every such text goes through `keyPart`, so two that differ make two keys and none breaks a
  key's form. A list of the data that names one thing twice draws it once, so that no key stands twice.
- **Numbers** are whole numbers alone; a duration below 0 is none; a share is `percentOf`'s.
- **A state no table knows** is shown by its own word, or as the table says.
- **A long history.** A case of 1,000 visits holds the kind to its time.

## Version control

The work stands on `feat/issue-10-js-plan-board-core` and closes #10. One change holds it: the moved and new modules
with their tests, the registry, the fixture boards with their index's entries and expected documents, and the documents.
These land together: the registry without the fixtures leaves the kind unheld, and the index names only boards that
stand. Its type is `feat:`; the moves of S1 and the notes in the earlier records are parts of it (`refactor:` and
`docs:` where they stand apart in its history). Moved files are moved with `git mv`, so that their history follows them.
No version moves. Nothing is committed that names a private repository. The unit lands on the default branch by itself
and leaves nothing broken: no public name, schema or command changes.

## Interfaces with sibling units

**Taken from earlier units, as built:** `contract` (#5): `board-elements/1`, `board-index/1`, the fixture boards' index
and its rules, the forms of a key, a path and an address. `js-elements` (#6): the constructors, the actions and marks,
the outcome, `boardElements`, `validate`, the registry. `js-preview` (#7): the `preview` command. `js-work-board` (#8)
and `js-org-work-board` (#9): the shared parts of `src/boards/`, and what moves up from `src/boards/runs/`.

**Given to later units:**

- `js-plan-board-tabs` (#11): the kind and its `Board`, `Scope` and `References`; `references.js`, `standing.js`,
  `states.js`, `steps.js`, `legends.js`, `row-parts.js`, `run-parts.js` and `design.js`'s way of drawing a Row's states;
  its Tabs after `tab/timeline`, its Context before the footer's two parts; the sixteen expected documents, which grow
  by its Tabs; and the fields it will read that this kind reads past (`impact`, `tests`, `roadmap`, `followUps`,
  `notes`, `documents[].note`, `unit.run`, `unit.runs`, `unit.tests`, `unit.dates`, `unit.entry`, `asBuilt.footprint`).
- `js-tooling` (#12): a third kind its `elements` command can make a document with.
- `js-first-release` (#13): the third kind; `boardKinds`' order, the two work boards first.
- `kotlin-elements` (#15): sixteen more `board-elements/1` documents that it reads and writes alike, the first of the
  expected documents with a Panel and Tabs in the header, with Cards that hold Tabs and Disclosures, with a CodeBlock
  and with Tracers.
- `kotlin-view-state` (#16): two more forms of selection key; Tabs in several places of one board, each with a choice of
  its own; an `openBoard` whose key no index holds.
- `kotlin-board-source` (#17): the kind reads its first document alone and passes over any other; a live copy's file
  stands below `docs/plans/.live/view/`, its key without that part.
- `kotlin-plan-board-core` (#20) and `kotlin-plan-board-tabs` (#21): the sixteen data documents and their expected
  documents, which the Kotlin kind's equal element for element; and the rules they rest on: the data read and what is
  refused where ([The data read](#the-data-read)), the rule of times in whole seconds ([The Tab
  Timeline](#the-tab-timeline)), the days in UTC, the order of steps, groups, entries and sections, the escaping of
  `keyPart` and the stable sorts.
- `kotlin-desktop-workspace` (#22): issue boards that the work boards open by their keys.
- `compose-elements` (#25) and `compose-marks` (#26): what is left to a renderer ([What is left to a renderer, and what
  is left out](#what-is-left-to-a-renderer-and-what-is-left-out)), and the shapes named under `kotlin-elements` above.
- `compose-web-app` (#29): an index with twenty-one boards.

## Sequencing & follow-ups

S1 to S5 in order; S6 once the parts stand; S7 after S6; S8 after S7, its notes in the earlier records when the build is
recorded; S9 last.

Left for later: the board's other Tabs and its Context (#11); the same board in Kotlin (#20, #21); an action on a
StepBar's step that opens its Tab, and an anchor on `openFile`, each a field the contract would gain; which issues
landed together, on the two work boards; the template's Tab `Source` (F7); the skill's own boards made from the module's
documents, ending the two copies of the words (F2 to F4).

## Considerations

None.

[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i10]: https://github.com/SpartanLaboratories/.dashboards/issues/10
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i29]: https://github.com/SpartanLaboratories/.dashboards/issues/29
