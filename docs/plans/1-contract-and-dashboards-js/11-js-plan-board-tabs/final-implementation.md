# Final implementation: the issue and tracking boards' remaining Tabs

The as-built record of
[`SpartanLaboratories/.dashboards#11`](https://github.com/SpartanLaboratories/.dashboards/issues/11), unit 8
(`js-plan-board-tabs`) of the repository's [design](../architecture.md#11-decomposition), built from
[`plan.md`](plan.md). It states what was built, what was measured, and where the build departs from the plan and why.
What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-11-js-plan-board-tabs`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **Host of the measurements:** Linux, Node 22.24.0, four cores. Nothing was run on Windows.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, keys, words and cases the plan
gives, save what [Deviations](#deviations) names.

- **`dashboards-js/src/boards/`**: what a tracking board's runs draw alike with the two work boards, out of `runs/` and
  `work-board/`: `run-record.js`, `run.js`, `landed-runs.js`, `clock.js`, `flow.js`, `waits.js` and `run-entries.js`,
  with the type `Run` in `types.js` and the reader `pairsOf` in `reading.js`. All three kinds draw from there, no copy
  stays in the old places, and `runs/items.js` makes the small records that the work boards hand over.
- **`dashboards-js/src/boards/plan-board/`**: twenty modules beside the twenty-three that stood, twelve of which change.
  Three read the new blocks of the data, three derive what several displays say, two hold the inspector's entry of a Row
  and what every entry is made of, and twelve draw: the Tabs Decisions, As built with its sub-Tabs Final state, Who
  feels it, Consequences and How it was built, Tests, Landing Order and Run record, and the Context at the board's foot.
- **`contract/fixtures/`**: two fixture boards more, `2-page-reader` and `3-parts-form`, with their expected documents;
  values added to nine of the sixteen that stood; and the sixteen expected documents with the new Tabs.
- **Tests:** thirty-three new files, one component file for each new module among them and `gating/folders.test.js`,
  which holds which folder may import from which; three that moved with their modules; and cases, assertions or data in
  twenty-seven more.
- **Documents:** `README.md`, `CHANGELOG.md`, `contract/README.md` and `CONTRIBUTING.md`, and dated notes in the records
  of [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md),
  [#8](../8-js-work-board/consequences.md), [#9](../9-js-org-work-board/consequences.md) and
  [#10](../10-js-plan-board-core/consequences.md).

### Where the plan leaves it open

What the modules do where the plan gives no rule, or can be read in more than one way.

**The shared modules**

- Of two nodes of the graph of waits with one key the first stands, and a node whose `waitsOn` names another twice waits
  on it once.
- A Row of the landed runs and of the clock stands at the issue's identity, `#<n>` for one of the place's repository and
  `<owner>/<name>#<n>` for another. The one group that the repository work board hands the clock has the key `runs`,
  which stands in no element's key, since the group has no heading.

**The data read**

- An older code of a test set that is written as a number is read as a count, so that one below 0 or not whole is a
  `field-form`.
- A record of the lines by folder that is not whole, of which nothing is drawn, is read through all the same, so that a
  fault inside it is told.
- The repository of a follow-up is left out where it is the board's own, as that of a roadmap's item is.

**What is derived**

- `entryNamed` passes over white space at the ends of an address.
- `rowsAt` takes a path for a folder's where the record keeps a folder of it, and for `./`; any other for a file's.
- `worstOf` of no class is `not-run`. A `testSet` written `none` names no set, and the older code is asked next.

**Final state**

- A change of no single system brings two entries to the Legend `systems`: `no system colour`, for its Card's tone, and
  the entry `apart`.
- The words of `None: the impact as built is the impact the plan recorded.` stand at `/words`, the word `Source` at
  `/source` and the reference at `/ref`. A Row that names no file has no caption of its files.

**Consequences and the ABI dumps**

- Of two interfaces of one dump that one API entry names, the entry's Badge carries the first.
- In an interface's entry of the inspector `Returned by` is left out where no member returns it.
- The first part of a unit's Bar among the merges reads `<n> at the unit's base`, where that of a dump's own Bar reads
  `<n> at the base`.
- The Legend `systems` holds the systems of the entries and units drawn in a system's colour, of the units among the
  merges, and of the API entries that name a new interface.

**How it was built**

- A stage's fact `finished` stands wherever its time is recorded, that of a stage not done among them.
- The heading of a stage's Rows counts each id that the stage names once, an id no Row has among them.
- A file at the repository's root chooses itself and its Rows, and not the folder `./`.
- The state at the end of a Row brings an entry of the Legend `states`, and none of `stages`.

**Tests**

- A class linked to no Row stands at `tests/by-row/unlinked/<identity>`.
- The Legend `sets` holds a test set where an element of the display carries its tone, and `no test set` where its
  heading or its Cell is drawn, so that a class named after a set brings no entry.

**Landing Order and Run record**

- The caption `/reading` names a unit's repository with its owner, as the data writes it.
- A run has merged where its record holds `merged`, and has a time for its merge where that names a day. A unit with no
  issue has no run on the Tab, and its Row's entry still holds its run.

**The Context**

- A Card's count stands at `…/count/words` and its moment at `…/count/at`; the words that open the repository's two
  boards at `…/words/work-board` and `…/words/state-board`; the caption `this board` of an item at `…/this`.
- A milestone whose label begins as the line of a run that did not run is drawn: such a line is the trail's alone.
- The Legend `marks` holds the unit up next where its Tag stands, with no Ring drawn beside it there, and `systems` the
  systems whose names the documents draw in their colours.

## Acceptance

The ten items of [Acceptance](plan.md#acceptance):

1. **The Tabs in their order, the sub-Tabs of As built in theirs, How it was built on an issue's board alone, and the
   Context before the footer's two parts.** Met: the gating case `has the Tabs of each board, and the sub-Tabs of As
   built and Tests, in their order` holds them for each of the eighteen boards, written out by hand. Where Run record
   stands is said in [its section of the plan](plan.md#the-tab-run-record), and is built so
   ([D16](#d16-sentences-of-the-plan-that-say-it-shorter)).
2. **Each of the sixteen expected documents holds every key it held at the baseline, on an element of the same kind with
   the same words, tone and state.** Met: 29,379 keys at the baseline, 54,720 now, none lost, and no `text`, `time`,
   `tone`, `state`, `glyph` or `value` changed on a key that stood.
3. **Every entry of every table of states the change adds shows in one expected document or another, outside a Legend.**
   Met; the gating set holds it.
4. **Each of the seventeen cases of real data shows on one of the two further boards, and no block of the kind that
   landed is reached by the twelve files of real boards and not by the fixture boards.** Met: the gating case `shows
   each case that real boards brought` holds the seventeen at twenty-seven elements, and [what the engine
   counted](#the-code-that-only-real-boards-reach) the second half.
5. **No value of a data file makes the kind throw; what it cannot use is a rule problem at its place; what is left out,
   and a name no table knows, reads as the plan says.** Met; the readers' component cases and the nonfunctional case on
   damaged data hold it.
6. **The five expected documents of the two work boards keep every byte, and the contract's schemas, tokens and
   vocabulary do not change.** Met.
7. **The kind makes a board of every `plan.json` at hand that it makes one of at the baseline.** Met: 110 of 112, and
   the two it refuses are refused at the baseline too ([The kind over real data](#the-kind-over-real-data)).
8. **Which folder may import from which, and no module gives on what it imports.** Met; `gating/folders.test.js` holds
   it, the second for the forms that [D14](#d14-what-the-case-on-a-name-given-on-finds) names.
9. **The keys a board chooses and the subjects of its inspector are the same set.** Met: the gating set holds it for the
   eighteen fixture boards, and it is so on each of the 110 boards made of the data at hand.
10. **`npm test` and `npm run typecheck` pass from a clean copy on Linux and on Windows, the documents say what the
    change adds, the landed units' records carry their notes, no version moves and nothing is published.** Met on Linux
    at Node 22.24.0. Windows, and Node 22.12.0, the package's floor, are left to the two runs of continuous integration
    on the change's pull request ([follow-ups](consequences.md#6-follow-ups)).

Of [the reading of the expected documents](plan.md#the-expected-documents), the one as text was made, and the one in a
browser is owed: it is among the [follow-ups](consequences.md#6-follow-ups), before the package's first release at the
latest.

## Measurements

| Check | Result |
|---|---|
| `npm ci`, in a copy of the working tree with no `node_modules` | nine packages, 0 vulnerabilities reported |
| `npm run typecheck` | exit 0 |
| `npm test` | 1,436 cases: 1,434 passing and 2 skipped by design, the one that only Windows runs and the one that asks for a SpartanUI checkout |
| `node test/gating/boards/write-expected.js`, twice | `unchanged` for each of the 23 expected documents both times, and the SHA-256 of every file below `contract/fixtures/` the same before the first run and after the second |
| The sixteen expected documents against the baseline's, every key that stood | none lost, none changed |
| What must not change | `git diff --stat` against the baseline is empty for `package.json`, the lock file, `tsconfig.json`, `src/index.js`, `src/kinds/`, `src/elements/`, `src/preview/`, `src/cli/`, `bin/`, the contract's schemas, tokens and vocabulary, `test/gating/contract/`, `test/gating/index.test.js`, `test/gating/boards/support.js`, `write-expected.js` and the five expected documents of the work boards; and of the fixture boards' data for boards 1 to 4, 8, 11 and 13 and the five work boards |
| The README's example, run as written from `dashboards-js/` | the seven Tabs, `Design`, `Timeline`, `Decisions`, `As built`, `Tests`, `Landing Order` and `Run record`, one to a line |
| The length of the lines that the change writes in source and test files | none over 120 characters |
| The scan of what is committed, over every file the change writes | plain, nothing found; `--whole`, nothing but the word `Pages`, 19 times, in the made-up data of `61-list-order`, `2-page-reader` and `3-parts-form` and in their expected documents, where it is the word of the made-up projects for their own pages |
| Relative links and anchors of the Markdown files the change writes | each to a file that is there and a heading it holds |

Each set by itself, one after the other, in a copy of the tree at the baseline, `2b0dec3`, and in a copy of the working
tree, on the same machine in the same half hour:

| Set | Cases before | Cases after | Time before | Time after |
|---|---|---|---|---|
| gating | 174 | 180 | 22.3 s | 35.8 s |
| component | 899 | 1,077 | 6.5 s | 9.8 s |
| integration | 17 | 17 | 0.3 s | 0.4 s |
| deterministic | 95 | 110 | 3.5 s | 5.9 s |
| nonfunctional | 41 | 44 | 46.3 s | 108.8 s |
| e2e | 8 | 8 | 1.1 s | 1.1 s |
| `npm test`, all six at once | 1,234 | 1,436 | 75 s | 148 s |

- **The case on damaged data** takes 98 s of the nonfunctional set's time, where it took 41 s at the baseline. It
  damages 1,115 places in 13 ways each and gives each of 130 lists one of its entries a second time, 14,625 documents:
  9,142 of the two boards that stood, 697 places and 81 lists, each document now drawn with its other Tabs and its
  Context, and 5,483 of two small boards that hold every field of the new Tabs once, 418 places and 49 lists. The kind
  makes a board of 7,252 of them and refuses the others; of the 130 with an entry a second time it draws 93 and
  refuses 37. The case sets no limit of its own.
- **The three large boards**, each made and validated, against a limit of 30 s: 1,000 test classes with 40 stages by 200
  Rows in 3.1 s; the lines of 5,000 folders, ten Rows reaching each, in 3.1 s; 100 units with a run, tests and a dump
  each, a chain of 99 waits with every fourth unit waiting on two, in 1.7 s. In the form that an expected document has
  they are 60.6, 64.4 and 31.9 MB, and without its white space 25.2, 25.5 and 13.9 MB. What the limit holds of them is
  in [What the checks of S12 filled](#what-the-checks-of-s12-filled).
- **One long chain of units**, each waiting on the one before it and nothing else recorded: 0.6 s with 100 units, 2.5 s
  with 200 and 12 to 13 s with 400. A board of 21 units, as many as the largest tracking board at hand has, takes less
  than 0.1 s.
- **What the plan reckoned otherwise** is in [D18](#d18-what-the-plan-reckoned-otherwise).

## The fixture boards

Eighteen fixture boards of this kind stand, and twenty-three expected documents with the five of the work boards.

**The data.** Each of the eleven data files that are new or changed has the bytes and the SHA-256 of [the plan's
tables](plan.md#the-fixture-boards): the nine boards that gained values, and boards 17,
`other-owner/example-books/docs/plans/2-page-reader/plan.json`, and 18,
`other-owner/example-parts/docs/plans/3-parts-form/plan.json`. The index holds their revisions and, at its end, the two
new repositories with one board each, neither a live copy: 13,764 bytes, as the plan says. **The values added disturb
nothing that stood:** the kind as it was at the baseline, run over each of the nine boards before and after, loses no
key and changes no `text`, `time`, `tone`, `state`, `glyph` or `value`. Boards 15 and 16 gain the three elements that
name their parent, and on board 15 the Chip of the issue it depends on, which is its parent, opens the parent's board.

**Sizes**, in bytes, and what each expected document holds: its elements, its keys, which are those of the elements and
of the parts, slots and steps that its bars hold, and the entries of its inspector.

| Board | Folder | Before | After | Times as large | Elements | Keys | Entries |
|---|---|---|---|---|---|---|---|
| 1 | `example-owner/example-repo`, `55-client` | 1,189,844 | 2,566,464 | 2.16 | 8,861 | 9,037 | 79 |
| 2 | `example-owner/example-repo`, `38-empty-greeting` | 1,523,085 | 3,026,110 | 1.99 | 9,898 | 9,949 | 115 |
| 3 | `example-owner/example-app`, `36-greeting-checks/38-empty-greeting` | 1,533,982 | 3,197,162 | 2.08 | 10,307 | 10,364 | 137 |
| 4 | `example-owner/example-lib`, `70-live-checks` | 487,286 | 890,561 | 1.83 | 3,145 | 3,170 | 39 |
| 5 | `other-owner/!.example-boards`, `10-vault/11-record-form` | 487,242 | 1,231,149 | 2.53 | 4,274 | 4,364 | 90 |
| 6 | `other-owner/!.example-boards`, `10-vault/12-index` | 198,422 | 367,536 | 1.85 | 1,394 | 1,420 | 17 |
| 7 | `other-owner/!.example-boards`, `10-vault/13-writing` | 134,288 | 198,499 | 1.48 | 776 | 793 | 6 |
| 8 | `other-owner/!.example-boards`, `10-vault/14-compaction` | 65,386 | 109,777 | 1.68 | 441 | 459 | 4 |
| 9 | `other-owner/!.example-boards`, `10-vault/15-export` | 109,619 | 184,706 | 1.68 | 733 | 752 | 6 |
| 10 | `other-owner/!.example-boards`, `10-vault/16-old-format` | 61,779 | 123,195 | 1.99 | 511 | 517 | 9 |
| 11 | `other-owner/!.example-boards`, `17-read-twice` | 228,766 | 309,044 | 1.35 | 1,132 | 1,161 | 14 |
| 12 | `other-owner/!.example-boards`, `18-reader-cache` | 101,221 | 276,445 | 2.73 | 1,025 | 1,091 | 4 |
| 13 | `other-owner/!.example-boards`, `20-two-places` | 80,198 | 92,367 | 1.15 | 356 | 369 | 0 |
| 14 | `other-owner/example-plans`, `60-one-reader` | 474,489 | 871,704 | 1.84 | 2,941 | 2,990 | 24 |
| 15 | `other-owner/example-plans`, `61-list-order` | 403,525 | 707,334 | 1.75 | 2,550 | 2,590 | 47 |
| 16 | `other-owner/example-plans`, `70-every-step` | 977,385 | 1,609,021 | 1.65 | 5,392 | 5,694 | 27 |
| 17 | `other-owner/example-books`, `2-page-reader` | none | 856,761 | — | 2,858 | 3,117 | 27 |
| 18 | `other-owner/example-parts`, `3-parts-form` | none | 452,073 | — | 1,638 | 1,678 | 19 |
| | the eighteen | 8,056,517 | 17,069,908 | 2.12 | 58,232 | 59,515 | 664 |
| | the five of the work boards | 1,935,744 | 1,935,744 | 1.00 | | | |

**The seventeen cases of real data** stand on boards 17 and 18 at the elements that [the
plan](plan.md#the-two-further-boards) names, each with its words;
`wip/steps/remediation/visit/2027-03-09T10:30:00Z/body/route` and `header/facts/as-built/text` do not stand, and no
element of board 18 holds `Run not running for`.

**The read-through.** No document was drawn by the `preview` command and read in a browser, since the host of the build
has none: **every expected document was read as text.** Each was written out as an outline, one line for each element
that holds others, with its kind, its words, its tone, its state, what it chooses and what it opens, the parts of a bar
below it; and the words were held against the tables of the displays in the plan and, where the plan gives the HTML
board's own sentence, against that sentence.

| Boards | What was read |
|---|---|
| 17 and 18 | every Tab after Timeline and the Context, line by line, against what [the plan says each must show](plan.md#the-two-further-boards) |
| 5, 6, 7, 9, 10, 12, 14, 15, 16, then 8, 11, 13 | of the same Tabs and the Context, every line that no board read before it holds, in this order |
| 4 and 1 | of the same, every line longer than a name that no board read before holds; the names of Rows, files and issues were passed over |
| 2 and 3 | of the same, the lines that the kind words itself and no board read before holds: the heads of Panels and Tabs, the Pills, the Badges and the sentences with a count. The prose of their data was not read |

Every difference from the HTML board is one that [the plan
names](plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise). **What the reading corrected:**
nothing. What it does not show, and until when the reading in a browser is owed, is in
[`consequences.md`](consequences.md#7-known-gaps).

## The kind over real data

The kind was run over every `plan.json`, and every file named `<name>.plan.json`, of this repository's working tree, of
the dashboards skill and of the other checkouts that stand beside this one, and beside it the kind as it was at the
baseline, `2b0dec3`. The files of other checkouts are told by their number alone.

| Files | Count | A board made | Refused | Refused here, made at the baseline |
|---|---|---|---|---|
| the eighteen fixture boards | 18 | 18 | 0 | 0 |
| this repository's, below `docs/` | 11 | 11 | 0 | 0 |
| the dashboards skill's | 31 | 30 | 1 | 0 |
| of other checkouts | 52 | 51 | 1 | 0 |
| in all | 112 | 110 | 2 | 0 |

- **No board is lost.** Each of the 110 documents is valid, and in each the keys chosen in the header, the Tabs, the
  inspector and the footer are the inspector's subjects, each once.
- **The two refusals are refusals of the baseline too.** One is a roadmap of another checkout some of whose units are
  not filed yet, file 12 of the 52 in the order of their paths: five `field-form` problems, each at a unit's
  `needs[].from` written as `{ "unit": n }`, the baseline's five to the byte
  ([follow-ups](consequences.md#6-follow-ups)). The other is the skill's own template of the data, a file of
  placeholders such as `<unit slug>` and an issue 0: the baseline's kind gives 11 problems for it and this kind 12, the
  one more a `field-form` at `/followUps/0/issue`, since a follow-up's issue is read now.
- **The skill's template** stands as it stood at the commit `a19ecab` that the plan ports: no later commit touches it.
  Two later commits of the skill change its scripts and its rules alone, where an event's counts are read from and which
  stage a new test class takes, and neither brings the data a field or a form that the kind does not read. Compared on
  2026-12-29 ([A1](consequences.md#8-the-plans-assumptions)).

### The code that only real boards reach

What the engine counted, block by block, of the code below `src/boards/` while the kind made each board: a block is a
stretch of code the engine counts by itself, a branch or a function's body, and it is named here where one list of data
files ran it and another did not.

**The twelve files that [the record of #10](../10-js-plan-board-core/final-implementation.md#the-kind-over-real-data)
compares**, this repository's eight boards as they stood at the baseline and the skill's four data files, **beside the
eighteen fixture boards**:

- **Of the kind that landed, none.** No block of a module that stood at the baseline is run by the twelve and not by the
  eighteen, where the sixteen left 41.
- **Of the new modules, fifteen**, each run by the component set and each held by a component case that fails with the
  block changed. No case on an expected document fails with any of the fifteen changes, as none must, since no fixture
  board runs the block.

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

**The other files at hand**, the skill's other 27 files, the 52 of other checkouts and the 11 of this repository's
working tree, **beside the eighteen and the twelve together**, run **113 blocks** more, 59 of them the skill's files, 59
those of other checkouts and 3 those of this repository's working tree, some run by more than one list. By module:
`step-bodies.js` 16; `reading.js` 11; `dumps.js` 11; `read.js` 7; `row-entry.js` 6; `header.js`, `read-run.js`,
`standing.js` and `timeline.js` 5 each; `dependencies.js` and `steps.js` 4 each; `clock.js`, `design.js`, `how-built.js`
and `references.js` 3 each; `history.js`, `landing-order.js`, `tests-tab.js` and `run.js` 2 each; and one each in
fourteen other modules. What they are:

- what stands where a field is left out, a fallback of the form `?? …` or `? undefined`, the greater part of them;
- the words of a state that no fixture board is in: a plan written again, a land accepted, `No unit is at work.`, a
  stage held while the run waits on you, the ABI dumps not recorded on a landed board, a run with no step times and no
  landing date;
- the refusal of data at fault: the blocks of `reading.js` and `read-run.js` that word a problem and give the refusal,
  which the two refused files run and no board that is made does.

**All 113 are run by the component set, and a component case holds each.** For 104 of them another value was put in the
block's place, 110 changes in all since a few blocks took two or three, one at a time with the 783 component cases below
`test/component/boards/`: with each a case fails. The other nine are no value of their own, pieces that the engine cuts
from a neighbour's expression or the end of a function after its last `return`, and stand or fall with the neighbour.
**Nine blocks are held by a case, an assertion or data that stands for them alone**, and by nothing else of the gating,
component and deterministic cases:

| Module | The block | What brings a board there | The case |
|---|---|---|---|
| `dumps.js` | `?? []`, in `namesIn` | a code span of an API entry's surface that begins with no type's name, such as a function's | `names the new types an entry names, and those none names` |
| `dumps.js` | `? undefined`, of the line on the kinds of new classes | a dump with no new class | the same |
| `dumps.js` | `? []`, in `mergesPart` | a Row that is no unit, on a tracking issue's board | `names the units not drawn by their reason, and none that will never land` |
| `history.js` | `? {}`, of the step Branch | a board that records no branch | `reads back each step from what the board holds` |
| `landing-order.js` | `?? place.repo`, in a unit's Card | a unit of the board's own repository, whose issue names none, of which what is read says that it is under way | `says in which repository a unit is read to be under way, where no run of its own is embedded` |
| `read.js` | `? undefined`, of a system's identity | a system with no `slug` | `requires repo, issue and each thing's name` |
| `references.js` | `?? (words === "" ? address : words)` | GitHub's own address with nothing after it | `draws each form of reference` |
| `tests-tab.js` | `? []`, in `rowGroups` | a tracking issue's board with a group that holds no unit, under By Row | `tells none linked from no tests recorded` |
| `timeline.js` | `(other) => other?.how === "exact"`, of the bound before and of the bound after | two approximate bounds out of order, a step's end after the next one's start | `holds an approximate bound between the times of its own stretch alone` |

The change that makes each of the nine fail is in the tables below, `—` in the column **Also**.

## Each new case seen failing

Each new or moved case, and each standing one that changed, was run in a scratch copy with one change planted, seen to
fail for the reason it names, and the change taken back. The tables hold 469 changes of the code, and the last of them
18 values of the data; `In` is a module below `dashboards-js/src/boards/`, a change of several lines is given by its
first, a long line is cut where `…` stands after it, and an empty first cell stands for the case above it.

**Also** names what else fails with the change, of the gating case on the folders and the gating, component and
deterministic cases below `test/*/boards/`, 893 cases:

- `D` with numbers: the fixture boards of [the table above](#the-fixture-boards) whose expected documents fail; `D`
  alone: another case of the kind's gating or deterministic file.
- `W` with numbers: the work boards whose expected documents fail, as the index holds them, 1 to 3 the repository work
  boards and 4 and 5 the org work boards.
- A file, by its name below `test/component/boards/` or with its set before it: another case of it fails, the file of
  the case itself among them. `—`: this case alone holds the rule.

Of three groups:

- **The cases that moved with their modules** fail too. For five the change is the one that the record of the unit that
  wrote them gives; for each other it is the nearest other reading of the rule its name states.
- **For the gating cases on Legends and on the inspector** the expected documents were written anew in the copy before
  the cases ran, and put back after, since the first of them reads those documents; so no expected document fails there.
- **Where a change is not the one [the plan](plan.md#test-plan) names**:
  [D17](#d17-changes-planted-otherwise-than-the-plan-names).

**`gating/folders.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| lets a module of src/boards/ import from no folder below it | `run.js` | `/** @import { Review, Run, Visit } from "./types.js" */` | `/** @import { Review, Run, Visit } from "./runs/types.js" */` | — |
| lets a kind import from its own folder, from what any board uses and, a work board alone, from what the runs share | `org-work-board/kind.js` | nothing before `import { contextPanel } from "./context.js";` | `import { placeOf as other } from "../work-board/kind.js";` | — |
| | `plan-board/tabs/deep.js` | no such file | a file that holds `import { clockItems } from "../../runs/items.js";` (a file two folders down) | — |
| | `plan-board/who.js` | nothing after `import { consequenceKey } from "./references.js";` | ``const held = await import(`../runs/items.js`);`` (a specifier between backticks) | — |
| | `plan-board/record-tab.js` | nothing after `import { clockOf } from "../clock.js";` | `import { clockItems } from "../runs/clock.js";` | — |
| lets what the runs share import from no kind | `runs/items.js` | nothing after `import { VERDICTS } from "../reviews.js";` | `import { landedRuns } from "../work-board/record.js";` | — |
| gives on nothing that a module imports | `runs/clock.js` | no such file | a file that holds `export { clockOf } from "../clock.js";` | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export { clockOf };` (given on in a list of exports) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = clockOf;` (given on as a constant) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export default clockOf;` (given on as the default) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = /** @type {typeof clockOf} */ (clockOf);` (given on as a constant, a cast about it) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export let clockOfRuns = clockOf;` (given on by `let`) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export var clockOfRuns = clockOf;` (given on by `var`) | — |
| | `runs/clock.js` | no such file | a file that holds `import { clockOf } from "../clock.js";` and `export const clockOfRuns = clockOf, other = 1;` (the first of two names of one statement) | — |
| | `runs/clock.js` | no such file | a file that holds `import * as clock from "../clock.js";` and `export const clockOfRuns = clock.clockOf;` (a member of an imported namespace) | — |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | `plan-board/kind.js` | `column 4 records every difference.` | `column 4 holds every difference.` (a word of the code) | D 1 to 18, `plan-board/kind` |
| | `contract/fixtures/boards/index.json` | the repository `other-owner/example-parts` with its board | left out (a board taken out of the index) | D |
| shows every state its tables hold in one expected document or another | `plan-board/states.js` | nothing after `export const TEST_RESULTS = table({` | `flaky: { glyph: "≈", word: "flaky", tone: "warning", meaning: "its latest runs differ" },` (a state added to a table) | `plan-board/states` |
| explains in a Legend each look a display draws, and no other | `plan-board/legends.js` | `...statesDrawn(key, RECONCILIATIONS, drawn),` | `` ...namesOf(RECONCILIATIONS).map((state) => stateEntry(`${key}/${state}`, RECONCILIATIONS[state], RECONCILIATIO `` … (a Pill: an entry added) | `plan-board/final-state`, `plan-board/legends` |
| | `plan-board/legends.js` | `...statesDrawn(key, RECONCILIATIONS, drawn),` | left out (a Pill: an entry taken out) | `plan-board/final-state`, `plan-board/legends` |
| | `plan-board/legends.js` | `...systemEntries(key, board.model, systems, { none }),` | `...systemEntries(key, board.model, systems.slice(1), { none }),` (a Card and a Row: an entry taken out) | `plan-board/consequences`, `plan-board/context`, `plan-board/decisions-tab`, `plan-board/final-state`, `plan-board/kind`, `plan-board/landing-order`, `plan-board/legends`, `plan-board/tests-tab`, `plan-board/who` |
| | `plan-board/legends.js` | `...systemEntries(key, board.model, systems, { none }),` | `...systemEntries(key, board.model, [...systems, board.model.systems.find(({ slot }) => slot === 12)?.slug ?? "` … (a Card and a Row: an entry added) | `plan-board/consequences`, `plan-board/context`, `plan-board/decisions-tab`, `plan-board/final-state`, `plan-board/folders`, `plan-board/how-built`, `plan-board/legends`, `plan-board/tests-tab`, `plan-board/who` |
| | `plan-board/final-state.js` | `tone: AS_BUILT[state].tone,` | `tone: "neutral",` (a part of a bar: its tone no entry has) | `plan-board/final-state` |
| | `plan-board/legends.js` | `...(tones.has("critical")` | left out (a Card's and a Row's tone: the entry of a breaking one taken out) | `plan-board/consequences`, `plan-board/legends`, `plan-board/who` |
| | `plan-board/legends.js` | `...(tones.has("warning")` | `...(true` (a Card's tone: the entry of one worth noting always written) | `plan-board/consequences`, `plan-board/kind`, `plan-board/legends`, `plan-board/who` |
| | `plan-board/legends.js` | `effects: { head: "Effects downstream", entries: tableEntries(EFFECTS) },` | `effects: { head: "Effects downstream", entries: () => [] },` (a Pill: the effects' entries taken out) | `plan-board/legends`, `plan-board/who` |
| | `plan-board/legends.js` | `changes: { head: "API changes", entries: tableEntries(API_CHANGES) },` | `` changes: { head: "API changes", entries: (key) => Object.keys(API_CHANGES).map((state) => stateEntry(`${key}/$ `` … (a Pill: every change's entry written) | `plan-board/consequences`, `plan-board/legends` |
| | `plan-board/legends.js` | `` ...wordEntries(key, [["tags", isTagged, `${plain}a red or yellow card names its system as a Tag`]]), `` | left out (a Tag: its entry taken out) | `plan-board/consequences`, `plan-board/legends` |
| | `plan-board/legends.js` | `...(badges.some((text) => text.endsWith("not stated ?")) ? ["not stated ?: none recorded"] : []),` | left out (a Badge: the words of a tier not stated taken out) | `plan-board/consequences`, `plan-board/legends` |
| | `plan-board/legends.js` | `...(has("nothing published")` | `"nothing published: the change touches no published artifact, so no version moves",` (a Badge: a mark of the release always said) | `plan-board/consequences`, `plan-board/legends`, `plan-board/who` |
| | `plan-board/legends.js` | `["removed", "critical", removed],` | left out (a part of a Bar: the entry of what was removed taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `` return parts.flatMap(([name, tone, text]) => (tones.has(tone) ? [boxEntry(`${key}/${name}`, { tone }, text)] : `` … | `` return parts.flatMap(([name, tone, text]) => [boxEntry(`${key}/${name}`, { tone }, text)]); `` (a part of a Bar: every entry written) | `plan-board/consequences`, `plan-board/legends` |
| | `plan-board/legends.js` | `["supplied", has(SEAM_SUPPLIED),` | `["supplied", false,` (what a new interface's Row holds: the entry of a supplied implementation taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `` legendEntry(`${key}/track`, [], "a party Orbit: one kind of party, further from the change outwards"), `` | left out (the Orbit: its tracks' entry taken out) | `plan-board/legends`, `plan-board/who` |
| | `plan-board/legends.js` | `["none", tags.has("no stage"), "no stage, a Row to be built that no stage names"],` | `["none", isThere, "no stage, a Row to be built that no stage names"],` (an entry added: that of the Tag no stage, wherever the Rows stand) | `plan-board/how-built`, `plan-board/legends` |
| | `plan-board/legends.js` | `["own", "background", "a folder's own files: what its folders leave of it"],` | left out (an entry taken out: that of a folder's own files) | `plan-board/folders`, `plan-board/legends` |
| | `plan-board/legends.js` | `...(isOn("FullPulse") ? [entry("active", "a stage's column in a FullPulse: its stage at work now")] : []),` | left out (an entry taken out: that of the mark of a stage's column) | D, `plan-board/how-built`, `plan-board/legends` |
| | `plan-board/legends.js` | `const stages = drawn.filter((element) => !ROW_END.test(element.key));` | `const stages = [];` (an entry taken out: those of the stages' Pills) | D, `plan-board/how-built`, `plan-board/legends` |
| | `plan-board/folders.js` | `systems: SIDES.flatMap(([, kinds]) => systemsIn(foldersIn(root, kinds), kinds, model)),` | `systems: [],` (an entry taken out: that of a system's colour on a part) | `plan-board/folders` |
| | `plan-board/tests-tab.js` | `legendsIn(key, drawn, ["systems", "sets", "results", "linked"], board, systems)` | `legendsIn(key, drawn, ["sets", "results", "linked"], board, systems)` (systems left out of By Row) | `plan-board/tests-tab` |
| | `plan-board/legends.js` | `results: { head: "Latest results", entries: tableEntries(TEST_RESULTS) },` | `` results: { head: "Latest results", entries: (key) => namesOf(TEST_RESULTS).map((state) => stateEntry(`${key}/$ `` … (a Pill: every result's entry written) | D, `plan-board/legends`, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `.filter((set) => (set === "none" ? isNoSet : tones.has(TEST_SETS[set].tone)))` | `.filter((set) => set !== "none" && tones.has(TEST_SETS[set].tone))` (a Cell: the entry of no test set taken out) | `plan-board/legends`, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `drawn.some((element) => WORST.test(element.key)),` | `false,` (a Cell of By Row: its entry taken out) | `plan-board/legends`, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `["none", isSaid("none linked"), "none linked, no class names this Row: not a failed test, and nothing pending"` … | `["none", true, "none linked, no class names this Row: not a failed test, and nothing pending"],` (an entry added: that of none linked, always) | `plan-board/legends`, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `results: { head: "Latest results", entries: tableEntries(TEST_RESULTS) },` | `results: { head: "Latest results", entries: () => [] },` (a Pill: the results' entries taken out) | D, `plan-board/legends`, `plan-board/tests-tab` |
| | `plan-board/landing-order.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "blocks", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` (an Arrow: its Legend taken out of Landing Order) | `plan-board/landing-order` |
| | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(() => drawn.length >= 0).map(` (an Arrow: both entries always written) | `plan-board/landing-order`, `plan-board/legends` |
| | `plan-board/legends.js` | `...(drawn.some((element) => carries(element, "Arrow", "accent"))` | `...(drawn.some((element) => carries(element, "Arrow"))` (an entry added: a Verdict being written, of any Arrow) | D, `plan-board/landing-order`, `plan-board/legends` |
| | `plan-board/landing-order.js` | `systems: blocking.map(({ row }) => systemOf(board.model, row.system)?.slug),` | `systems: [],` (a Card: the systems' entries taken out) | `plan-board/landing-order` |
| | `plan-board/context.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "states", "runs"]);` (a Tag: the Legend of the marks taken out of the Context) | D, `plan-board/context` |
| | `plan-board/context.js` | `systems: model.systems.filter((system) => systemAction(system, model) !== undefined).map(({ slug }) => slug),` | `systems: model.systems.map(({ slug }) => slug),` (an entry added: every system's, drawn or not) | `plan-board/context` |
| | `plan-board/context.js` | `const LEGENDS = Object.freeze(["systems", "states", "runs", "marks"]);` | `const LEGENDS = Object.freeze(["systems", "runs", "marks"]);` (a Pill: the Legend of the states taken out of the Context) | D, `plan-board/context` |
| | `plan-board/legends.js` | `["scale", tones.size > 0,` | `["scale", false,` (the classes after each merge: the entry of their scale taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `const added = has(SEAM_NEW) ? "; new: the change added it" : "";` | `const added = "";` (a new implementation's Tag: its words taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `["gate", has(SEAM_GATE),` | `["gate", false,` (the gate: its entry taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `["gap", has(SEAM_GAP),` | `["gap", false,` (the gap: its entry taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `["returned", isReturned,` | `["returned", false,` (a member that returns an interface: its entry taken out) | `plan-board/legends` |
| | `plan-board/legends.js` | `toneOf(element) === "neutral")`, of a new interface's Row | `toneOf(element) === "none-such")` (a new interface that no API entry names: its entry taken out) | `plan-board/legends` |
| has an entry of the inspector for each key it chooses, and chooses each entry | `plan-board/record-tab.js` | `return record === undefined ? [] : record.flow.days.map((day) => dayEntry(day, record.setting, board.place));` | `return record === undefined ? [] : record.flow.days.slice(1).map((day) => dayEntry(day, record.setting, board.` … (the figure choosing a day no entry holds) | `plan-board/inspector`, `plan-board/kind`, `plan-board/record-tab` |
| | `plan-board/context.js` | `` standing.next === row ? Tag({ key: `${line}/next`, text: "UP NEXT" }) : undefined, `` | `` standing.next === row ? Tag({ key: `${line}/next`, action: { kind: "select", keys: ["row:none-such"] }, text:  `` … (the Context choosing a unit no entry holds) | `plan-board/context` |
| has the Tabs of each board, and the sub-Tabs of As built and Tests, in their order | `plan-board/kind.js` | `asBuiltTab(board),` | `testsTab(board),` (Tests before As built) | D 1 to 18, `plan-board/kind` |
| | `plan-board/as-built-tab.js` | `...(board.model.tracking ? [] : [howItWasBuilt(board)]),` | `howItWasBuilt(board),` (How it was built on a tracking board) | D 1, 12 to 14, 16, 17, `plan-board/as-built-tab`, `plan-board/kind` |
| | `plan-board/record-tab.js` | `return landed.groups.length > 0 \|\| isTimed \|\| flow.days.length > 0` | `return landed.groups.length >= 0 \|\| isTimed \|\| flow.days.length > 0` (Run record on a board with no unit) | D 13, `plan-board/kind`, `plan-board/record-tab` |
| | `plan-board/kind.js` | `contextPanel(board),` | `` ...footerLines(`${folder}/plan.json`), `` (the Context last) | D 1 to 18, `plan-board/kind` |

**`gating/boards/work-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | `work-board/record.js` | `unrecorded: "with no run record in this board's data",` | `unrecorded: "with no record of a run in this board's data",` (a word of the setting handed to `landed-runs.js`) | W 3 |
| | `work-board/record.js` | `"Every run on one clock, a bar each, …` | `"Each run on one clock, a bar each, …` (a word of the setting handed to `clock.js`) | W 1 to 3 |
| | `work-board/runs.js` | `kicker: "issues on this board · one day",` | `kicker: "issues of this board · one day",` (a word of the setting handed to `flow.js`) | W 1, 3 |

**`component/boards/reading.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads an object's entries as pairs in the order of their names, and refuses no name | `reading.js` | nothing before `return (value, path, found) => {` | `if (entry !== undefined) {` (`namedOf` in `pairsOf`'s place) | D 5, `plan-board/classes`, `plan-board/context`, `plan-board/kind`, `plan-board/read-classes`, `plan-board/read-footprint`, `plan-board/read-impact`, `plan-board/read`, `plan-board/tests-tab`, `deterministic/reading` |
| | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (the object's own order kept) | D 1 to 5, 15, `plan-board/classes`, `plan-board/context`, `plan-board/footprint`, `plan-board/read-classes`, `plan-board/read-footprint`, `plan-board/read`, `plan-board/tests-tab`, `deterministic/reading` |
| | `reading.js` | `return wrongType("an object", value, path, found);`, in `pairsOf` | `return wrongType("names", value, path, found);` (another word in the message) | — |

**`component/boards/run-record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of a run's record absent, empty, of another type and of another form | `run-record.js` | `["step", "from", "to"],` | `["from", "to"],` | `plan-board/read`, `run-record`, `runs/read` |
| | `run-record.js` | `under a name without white space, '/' or '#'` | `under a name` (another word in the message) | — |
| requires what a visit and a review are known by | `run-record.js` | `["pass"],` | `),` | `plan-board/read`, `runs/read` |
| takes a visit and a review once, and no visit that ends before it begins | `run-record.js` | `const readVisits = onceBy(readVisit, ({ step, from }) =>` | `const readVisits = onceBy(readVisit, () => undefined);` | `runs/read` |
| | `run-record.js` | `no earlier than its from` | `after its from` (another word in the message) | — |

**`component/boards/run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a run's visits in the order they began, each as long as it was | `run.js` | `a.from - b.from \|\| a.to - b.to` | `b.from - a.from \|\| a.to - b.to` | D 1, 12, 16, 17, W 1 to 5, `clock`, `landed-runs`, `run-entries`, `runs/inspector`, `work-board/record`, `deterministic/run` |
| gives of two visits that began together the one that ended first | `run.js` | `a.from - b.from \|\| a.to - b.to` | `a.from - b.from \|\| b.to - a.to` | D 1, W 1 to 4 |
| sums a run's time, and each kind of work's in the kinds' order | `run.js` | `return WORK_KINDS.flatMap((kind) => {` | `return WORK_KINDS.toReversed().flatMap((kind) => {` | D 1, 12, 16, 17, W 1 to 5, `run-entries`, `runs/inspector`, `deterministic/run` |
| reads the time of a moment by its stamp, else by its day | `run.js` | `moment.day * DAY_SECONDS + second` | `moment.day * DAY_SECONDS` | `clock`, `deterministic/clock`, `deterministic/run` |
| shows a run's Rows as built, a state it does not know last | `run.js` | `"no Rows recorded"` | `"no Row recorded"` | W 3, `landed-runs`, `work-board/record` |
| shows a run's reviews as slots of the most in view, with what each found | `run.js` | `max: Math.max(slots, qa.length)` | `max: qa.length` | D 17, `landed-runs`, `deterministic/run` |
| reads a review in the look it is handed | `run.js` | `const { word, tone } = lookOf(review);` | `const { word, tone } = VERDICTS[verdictIn(review, lookOf === undefined)];` (the slot read by the table of verdicts) | D 1, 12, 16, 17, W 3, `run-entries`, `run`, `deterministic/run` |
| says that a run is still going only where it is open | `run.js` | `${isOpen ? " so far" : ""}` | `${run?.merged === undefined && isOpen !== undefined ? " so far" : ""}` | W 1, 3, `plan-board/record-tab`, `run-entries`, `run`, `runs/inspector`, `deterministic/run` |

**`component/boards/landed-runs.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| shows each run on both sides of the Switch, its bar in hours as long as the longest run | `landed-runs.js` | `parts: active < longest ? [...parts, rest] : parts` | `parts: rest === undefined ? [] : parts` | D 17, `landed-runs`, `work-board/record` |
| | `landed-runs.js` | `"On: hours on one scale, the longest run setting the width."` | `"On: hours on one scale, the longest run setting the size."` (a word on the side in hours) | D 1, 12, 16, 17, W 1 to 3 |
| says what a run has no record of | `landed-runs.js` | `text: "no step times recorded" })];` | `text: "no times recorded" })];` | D 12, W 3, `work-board/record` |
| | `landed-runs.js` | `` with no time recorded, not summed`; `` | `` with no time recorded`; `` | D 1, 17, W 1, 2, `work-board/record` |
| | `landed-runs.js` | `String(run.rows ?? "—")` | `String(run.rows ?? "")` | W 3, `work-board/record` |
| | `landed-runs.js` | `{ written: "not recorded" }` | `{ written: "unknown" }` | `work-board/record` |
| | `run.js` | `text: "no review recorded"` | `text: "no reviews"` | D 12, W 3, `run`, `work-board/record` |
| stands every group on one scale of hours and one count of slots | `landed-runs.js` | `const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, place));` | `const drawn = (scale) =>` (the longest active time taken over each group's own runs) | D 17 |
| | `landed-runs.js` | `const drawn = (scale) => groups.map((group) => groupOf(group, scale, most, place));` | `const drawn = (scale) =>` (the most reviews taken over each group's own runs) | D 17 |
| heads a group with words or with an issue, its note and what it is part of | `landed-runs.js` | `` captionOf(`${key}/note`, note), `` | left out | D 1, 12, 16, 17, `plan-board/record-tab` |
| names the landed runs with no record, beside the groups and alone | `landed-runs.js` | `return kept([unrecorded]);` | `return [];` | D 14, `work-board/record`, `deterministic/landed-runs` |
| explains the verdicts of the table it is handed | `landed-runs.js` | `...Object.entries(verdicts)` | `...Object.entries(VERDICTS)` (the table of verdicts in place of the one handed in) | D 1, 12, 16, 17, W 1 to 3, `plan-board/record-tab`, `work-board/record` |
| | `landed-runs.js` | ``return boxEntry(`${key}/verdict-${name}`, { tone, planned: planned === true }, words);`` | ``return boxEntry(`${key}/verdict-${name}`, { tone, planned: planned === false }, words);`` (the Box of a verdict drawn the other way) | — |
| | `landed-runs.js` | `{ tone, planned: planned === true },`, of an as-built state | `{ tone, planned: planned !== true },` (the Box of a state drawn the other way) | D 1, 12, 16, 17, W 1 to 3 |
| | `landed-runs.js` | `{ tone: "neutral", planned: true },` | `{ tone: "neutral", planned: false },` (the Box of a review not used drawn the other way) | D 17 |

**`component/boards/clock.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands the runs in the order they started, one with no visit at its landing | `clock.js` | `return placed.sort((a, b) => a.from - b.from);` | `return placed.sort((a, b) => b.from - a.from);` | D 1, 12, 17, W 1 to 5, `clock` |
| finds the first moment most runs were at work at once | `clock.js` | `.sort((a, b) => a.at - b.at \|\| a.change - b.change);` | `.sort((a, b) => a.at - b.at \|\| b.change - a.change);` | — |
| gives the whole record, its last fourteen days, and the days round the most at once | `clock.js` | `to: (day + 1) * DAY_SECONDS + NOON,` | `to: (day + 1) * DAY_SECONDS + NOON - 1,` | D 17 |
| cuts a run at a window's edge, and counts those outside it | `clock.js` | `return { from: Math.max(from, window.from), to: Math.min(to, window.to) };` | `return { from, to: Math.min(to, window.to) };` | D 17 |
| joins what 90 minutes or less part, and lays the pieces end to end | `clock.js` | `from - last.to <= JOIN_SECONDS` | `from - last.to < JOIN_SECONDS` | D 16 |
| keeps a piece within the years a stamp can write | `clock.js` | `from: Math.max(MIN_SECOND, from - PAD_SECONDS),` | `from: from - PAD_SECONDS,` | — |
| gives every bar of a window the clock's length, a visit inside another none of its own | `clock.js` | `const until = Math.max(end, placeOf(to));` | `const until = placeOf(to);` | — |
| says how long each run was at work, and where one landed with no times | `clock.js` | `` · no step times recorded`, `` | `` · no times recorded`, `` | D 12, W 3, 5 |
| explains what it drew alone | `clock.js` | `["cut", isCut, "the clock cut` | `["cut", true, "the clock cut` | `clock`, `deterministic/clock` |
| says so where no run can be placed, and how many are not drawn | `clock.js` | `` unplaced === 0 ? undefined : `${counted(unplaced `` | `` unplaced === 1 ? undefined : `${counted(unplaced `` | D 1, 12, 14, 16, 17, W 1 to 5, `clock`, `org-work-board/record`, `plan-board/record-tab`, `deterministic/clock` |
| puts the runs of two boards under their repositories | `clock.js` | `heading === undefined \|\| run.group === inside[index - 1]?.group` | `heading === undefined \|\| run.group !== inside[index - 1]?.group` | D 17, W 4, 5, `clock`, `org-work-board/record`, `plan-board/record-tab`, `deterministic/clock` |
| opens on the most at once where asked | `clock.js` | `opensOnMost && name === "most";` | `opensOnMost && name !== "most";` | W 5, `org-work-board/record` |
| cuts the clock only where no run of any group was active | `clock.js` | `return { window, inside, pieces: piecesOf(inside, window) };` | `const each = [...new Set(inside.map((run) => run.group))];` (the pieces of the clock made for each group's runs apart) | D 17, W 5, `plan-board/kind` |
| heads each group once in a window, before its first Row | `clock.js` | `heading === undefined \|\| run.group === inside[index - 1]?.group` | `heading === undefined` | D 17, W 4, 5 |

**`component/boards/flow.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| counts what was filed and landed on each day, and to its end | `flow.js` | `landedTotal += held.landed.length;` | `landedTotal += held.filed.length;` | D 1, 14, 16, 17, W 1, 3 to 5, `flow`, `org-work-board/repositories`, `plan-board/record-tab`, `run-entries`, `runs/inspector` |
| draws to the day it was made, else the tracker's, never before the last day recorded | `flow.js` | `const end = Math.max(last, boardDay ?? last);` | `const end = boardDay ?? last;` | D 14, W 1, `plan-board/record-tab` |
| names every day of ten or fewer, the Mondays of 76 or fewer, else the first days of months | `flow.js` | `(8 - weekdayOfDay(first + index)) % 7` | `(7 - weekdayOfDay(first + index)) % 7` | D 16, W 3 to 5, `flow` |
| names by the width of the lines | `flow.js` | `12 ? dayNumber(year + 1, 1, 1) : dayNumber` | `12 ? dayNumber(year + 2, 1, 1) : dayNumber` | — |
| leaves out a day too near the last one named, and walks no further than its names | `flow.js` | `x(next) < x(index) + LABEL_WIDTH` | `x(next) < x(index)` | — |
| draws three days of counts in whole numbers | `flow.js` | `const TOP = 10;` | `const TOP = 11;` | D 1, 14, 16, 17, W 1, 3 to 5, `flow` |
| draws four lines of the grid or fewer above the foot, each at its count | `flow.js` | `most / step <= 4` | `most / step <= 5` | D 14, 17, W 1 |
| turns each line only at right angles, on days that share a pixel too | `flow.js` | `return !level && !upright;` | `return !level;` | — |
| keeps the words at the lines' ends apart, and draws no band where nothing is open | `flow.js` | `y(landedTotal) - 8, filedAt + 14)` | `y(landedTotal) - 8, filedAt)` | W 5 |
| notes what is not drawn | `flow.js` | `} else if (landedOn < filedOn) {` | `} else if (landedOn > filedOn) {` | D 1, 14, 16, 17, W 3 to 5, `flow`, `org-work-board/places`, `plan-board/inspector`, `plan-board/record-tab`, `run-entries`, `runs/inspector` |
| says so where no issue has a filing day | `flow.js` | `` .join("; ")}.`; `` | `` .join(", ")}.`; `` | W 5, `flow` |
| explains the lines, the band and the points, and lists every day | `flow.js` | `"landed: by the day each landed"` | `"landed: by the day it landed"` | D 1, 14, 16, 17, W 1, 3 to 5, `flow`, `plan-board/record-tab` |
| draws the small frame over a span wider than its days | `flow.js` | `Object.freeze({ width: 640, height: 118` | `Object.freeze({ width: 641, height: 118` | W 4, 5 |
| takes its keys, its words and its day's key from the setting | `flow.js` | `text = notes.length === 0 ? setting.none` | `text = notes.length === 1 ? setting.none` | D 12, W 2, `org-work-board/repositories`, `plan-board/record-tab`, `deterministic/flow` |
| takes its noun, its words for the closed and its end's caption from the setting | `flow.js` | `["unfiled", unfiled, one, "with no recorded filing date"],` | `["unfiled", unfiled, "issue", "with no recorded filing date"],` | D 12, 14, 16, `plan-board/record-tab`, `deterministic/flow` |
| | `flow.js` | `` `dated before the ${one}'s filing` `` | `` `dated before the issue's filing` `` | D 14 |
| | `flow.js` | `["closed", closed, one, closedWords],` | `["closed", closed, "issue", closedWords],` | D 14, 16, `plan-board/record-tab` |
| | `flow.js` | `` `the band between the lines: ${one}s on this board still open` `` | `` `the band between the lines: issues on this board still open` `` | D 1, 14, 16, 17, `plan-board/record-tab` |
| | `flow.js` | `` select it for that day's ${one}s` `` | `` select it for that day's issues` `` | D 1, 14, 16, 17, `plan-board/record-tab` |
| | `flow.js` | `` captionOf(`${key}/until`, setting.until(last)), `` | `` captionOf(`${key}/until`, `no projection: the lines stop at the board's date, ${dayWords(last)}`), `` | D 14, `plan-board/record-tab` |
| chooses an item of another repository by its own key | `flow.js` | `selectionKey(repo ?? own, number)` | `selectionKey(own, number)` | D 14 |

**`component/boards/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands each issue as far out as its longest chain of waits | `waits.js` | `(dist.get(waiting) ?? 0) <= from` | `dist.get(waiting) === undefined` | D 1, 17, W 1 to 3, `plan-board/landing-order`, `runs/waits`, `waits` |
| ends a loop of waits with its rounds, the issue itself not counted | `waits.js` | `changed && round <= seen.size;` | `changed && round <= 2 * seen.size;` (the rounds doubled: with no guard at all the reading does not end) | W 3 |
| draws what waits round the centre on tracks, each under the one it waits through, with an Arrow from it, and as a list | `waits.js` | `return first * ofSecond - second * ofFirst \|\| inOrder(a, b);` | `return inOrder(a, b) \|\| first * ofSecond - second * ofFirst;` (the nodes' own order first) | `runs/waits` |
| | `waits.js` | `` const passing = through === node.key ? "" : ` · via ${graph.nodes.get(through)?.label ?? through}`; `` | `const passing = through === node.key ? "" : "";` | D 1, 14, 17, W 1 to 3, 5, `plan-board/landing-order`, `runs/waits` |
| holds a name no node has and draws none of it | `waits.js` | `up.forEach((waiting) => waiting.sort(compare));` | `up.forEach((waiting, key) => {` (a node made for each name that no node has) | — |
| explains the classes drawn and no other | `waits.js` | `.filter(({ name }) => names.has(name))` | `.filter(({ name }) => names.has(name) \|\| name !== undefined)` | D 1, 12, 14, 16, 17, W 1 to 3, 5, `plan-board/landing-order`, `runs/waits`, `deterministic/waits` |

**`component/boards/run-entries.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says when a run landed | `run-entries.js` | `if (at === undefined && !isLanded) {` | `if (at === undefined) {` | W 1, 3, 5, `runs/inspector` |
| says how long a run took, by kind of work and visit by visit | `run-entries.js` | `counted(visits.length, "timed visit")` | `counted(visits.length + untimed, "timed visit")` | D 1, 17, W 1 to 4, `runs/inspector` |
| says what was built and what each review found, in the look it is handed | `run-entries.js` | `const { word } = lookOf(review);` | `const { word } = VERDICTS[verdictIn(review, false)];` (the review read by the table of verdicts) | D 1, 12, 16, 17, W 3, `plan-board/record-tab` |
| says what was filed and landed on a day, one list or both | `run-entries.js` | `items.length === 0` | `items.length < 0` | D 1, 14, 16, 17, W 1, 3 to 5, `plan-board/record-tab`, `runs/inspector`, `deterministic/run-entries` |
| | `run-entries.js` | `issueIdentity(item.number, item.repo, place.repo)` | `issueIdentity(item.number, undefined, place.repo)` | D 14 |

**`component/boards/runs/read.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a run's fault at its place in the Row | `runs/read.js` | `run: readRun,` | `run: (value, path, found) => readRun(value, path.slice(0, -1), found),` | `runs/read` |

**`component/boards/runs/states.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| names the statuses under way | `runs/states.js` | `const UNDER_WAY = Object.freeze(["building", "planning", "halted", "escalated", "in-progress"]);` | `const UNDER_WAY = Object.freeze(["building", "planning", "escalated", "in-progress"]);` | W 3, `runs/items` |

**`component/boards/runs/items.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the clock the Rows that ran or landed, and no chain | `runs/items.js` | `.filter((row) => row.chain === undefined && (row.run !== undefined \|\| overAt(row) !== undefined))` | `.filter((row) => row.run !== undefined \|\| overAt(row) !== undefined)` | W 3, `clock` |
| gives a landing's day of a Row that has landed or is merged alone | `runs/items.js` | `return ["landed", "merged"].includes(rowStatus(row)) ? row.landed?.date : undefined;` | `return row.landed?.date;` | `clock`, `runs/inspector`, `runs/items` |
| gives the figure's items, the closed told by the Row and by its status | `runs/items.js` | `isClosed: row.closed \|\| CLOSED.includes(status),` | `isClosed: row.closed \|\| CLOSED.includes(''),` | W 1, 3, `flow` |
| reads a review by the work boards' own table | `runs/items.js` | `const { word, tone } = VERDICTS[name];` | `const { tone } = VERDICTS[name];` | `runs/inspector` |

**`component/boards/runs/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| ranks the open issues by how many wait, then by the longest chain, then by their order | `runs/waits.js` | `b.reached.count - a.reached.count \|\|` | `a.reached.count - b.reached.count \|\|` | W 1 to 3, 5, `runs/inspector`, `runs/waits` |

**`component/boards/runs/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says nothing of a landing for an issue under way, though its Row holds a day of one | `runs/inspector.js` | `landedAt({ landed: overAt(row) })` | `landedAt({ landed: row.landed?.date })` | — |

**`component/boards/work-board/record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| heads each group with its issue, what that is part of, and its count | `work-board/record.js` | `above === undefined \|\| above === parent` | `above === undefined && above === parent` (`&&` between the two conditions) | — |

**`component/boards/plan-board/read.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| requires repo, issue and each thing's name | `plan-board/read.js` | `slug === undefined ? undefined : [slug, "slug"]` | `[slug ?? "", "slug"]` (two with none taken for one) | — |
| reads each of the small fields absent, empty, of another type, of another form or unknown | `plan-board/read.js` | `notes: readNotes,` | left out (the reader of `notes` taken out) | D 1 to 5, `plan-board/context`, `plan-board/read` |
| | `plan-board/read.js` | `issue: readNumber,` | `issue: readText,` (`items[].issue` read as a text) | D 3, 5, 15, 16, `plan-board/context`, `plan-board/kind`, `plan-board/read` |
| | `plan-board/read.js` | `"a string or a list"` | `"a string"` (another word in the message of a note) | — |
| | `plan-board/read.js` | `"a string or an object"` | `"a string"` (another word in the message of an entry of a note) | — |
| leaves out an item, a follow-up and a note that say nothing | `plan-board/read.js` | `({ issue, ...item }) => (issue === undefined ? undefined : Object.freeze({ ...item, issue })),` | `({ issue, ...item }) => Object.freeze({ ...item, ...(issue === undefined ? {} : { issue }) }),` (an item with no `issue` kept) | — |
| takes a unit's own days where they stand, else those read of its board | `plan-board/read.js` | `return dates;` | `return Object.freeze({ ...daysOf(undefined, reading), ...dates });` (the missing day filled from the other) | — |
| | `plan-board/read.js` | `return dates;` | `const read = daysOf(undefined, reading) ?? {};` (the later of the two) | `plan-board/read`, `plan-board/record-tab` |
| tells a unit with no run from one whose units ran | `plan-board/read.js` | `const readRuns = listOf(` | `const readRuns = made(` (an empty `runs` read as none) | `plan-board/record-tab` |

**`component/boards/plan-board/read-run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads the phase of a line of the board's trail, and none of a mirror's | `plan-board/read-run.js` | `Object.freeze({ ...line, ...(column === undefined ? {} : { phase: column }) }),` | `Object.freeze({ ...line, ...(column === undefined ? {} : { column }) }),` (the field held as `column`) | D 1 to 4, 17, `plan-board/context`, `plan-board/history`, `plan-board/read` |

**`component/boards/plan-board/read-impact.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of the consequences absent, empty, of another type, of another form or unknown | `plan-board/read-impact.js` | `downstream: readDownstream,` | left out (the reader of `downstream` taken out) | D 1 to 3, 5 to 7, 12, 15 to 18, `plan-board/consequences`, `plan-board/final-state`, `plan-board/impact`, `plan-board/inspector`, `plan-board/kind`, `plan-board/who` |
| | `plan-board/read-impact.js` | `version: readText,` | `version: readCount,` (`release.version` read as a count) | D 1 to 3, 5, 6, 12, 15 to 18, `plan-board/consequences`, `plan-board/impact`, `plan-board/read-impact`, `plan-board/who` |
| counts a number and a list alike, and keeps a 0 | `plan-board/read-impact.js` | `return readTexts(value, path, found)?.length;` | `return readTexts(value, path, found)?.length \|\| undefined;`, and the same of a number (`count \|\| undefined`) | — |
| | `plan-board/read-impact.js` | `"a number or a list"` | `"a number"` (another word in the message) | — |
| reads only true as a flag | `plan-board/read-impact.js` | `unreleased: readFlag,` | `unreleased: (value, path, found) => (typeof value === "string" && value.trim() !== "" ? true : readFlag(value,` … (a text taken as true) | `plan-board/read-impact` |

**`component/boards/plan-board/read-classes.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | `plan-board/read-classes.js` | `result: readResult,` | left out (the reader of `result` taken out) | D 1, 3, 5, 6, 15 to 17, `plan-board/classes`, `plan-board/tests-tab` |
| | `plan-board/read-classes.js` | `tests: readCount,` | `tests: readText,` (`tests` read as a text) | D 1, 3, 5, 6, 15 to 17, `plan-board/classes`, `plan-board/tests-tab` |
| reads an older code as a number and as a text | `plan-board/read-classes.js` | `return typeof value === "number" ? readDigits(value, path, found) : readText(value, path, found);` | `return readText(value, path, found);` (a number refused) | D 17, `plan-board/classes`, `plan-board/read-classes` |
| reads a module of any name | `plan-board/read-classes.js` | `pairsOf(pairsOf(readCounted))` | `namedOf(namedOf(readCounted))` (`namedOf`) | `plan-board/classes`, `plan-board/kind`, `plan-board/tests-tab` |

**`component/boards/plan-board/read-footprint.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads each field of the lines by folder absent, empty, of another type, of another form or unknown | `plan-board/read-footprint.js` | `tree: foldersAt(1),` | left out (the reader of `tree` taken out) | D 2, 3, 5, `plan-board/folders`, `plan-board/footprint`, `plan-board/inspector`, `plan-board/kind`, `plan-board/legends`, `plan-board/read-footprint`, `plan-board/row-entry` |
| | `plan-board/read-footprint.js` | `const LINES = Object.freeze({ files: readCount, add: readCount, del: readCount });` | `const LINES = Object.freeze({ files: readCount, add: readText, del: readCount });` (`add` read as a text) | D 2, 3, 5, `plan-board/folders`, `plan-board/footprint`, `plan-board/read` |
| refuses folders nested too deep | `plan-board/read-footprint.js` | `if (level > MAX_LEVELS && Array.isArray(value) && value.length > 0) {` | `if (level < 0 && Array.isArray(value) && value.length > 0) {` (the depth not counted) | — |
| | `plan-board/read-footprint.js` | `must nest no deeper than` | `must not nest below` (another word in the message) | — |

**`component/boards/plan-board/standing.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| keeps the first of the entries that are one, and every one with no identity | `plan-board/standing.js` | `entries.filter((entry) => {` | `entries.toReversed().filter((entry) => {` (the last kept) | D 1 to 3, 5, 6, 10, 14 to 18, `plan-board/classes`, `plan-board/consequences`, `plan-board/context`, `plan-board/dumps`, `plan-board/folders`, `plan-board/footprint`, `plan-board/impact`, `plan-board/inspector`, `plan-board/kind`, `plan-board/row-entry`, `plan-board/row-parts`, `plan-board/standing`, `plan-board/tests-tab` |

**`component/boards/plan-board/states.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds each state's look, frozen, in its order | `plan-board/states.js` | `word: "partly reconciled",` | `word: "partially reconciled",` (a word) | D 1, 6, 16, 17, `plan-board/final-state`, `plan-board/legends` |
| | `plan-board/states.js` | `failed: { glyph: "✕", word: "failed", tone: "critical", meaning: "its latest run failed" },` | `skipped: { glyph: "↷", word: "skipped", tone: "neutral", meaning: "its latest run skipped it" },` (an order: skipped before failed) | D 15, `plan-board/legends` |

**`component/boards/plan-board/references.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws each form of reference | `plan-board/references.js` | `label ?? (words === "" ? address : words)` | `label ?? words` (the words left without its beginning) | — |
| makes each new form of selection key | `plan-board/references.js` | `` return id ?? `at/${place}`; `` | `return id ?? String(place);` (the stage's number with no `at/`) | D 15, `plan-board/how-built`, `plan-board/inspector` |
| | `plan-board/references.js` | ``path === undefined ? `at/${place}` : keyPart(path)`` | ``keyPart(path ?? `at/${place}`)`` (a dump's place through `keyPart`) | `plan-board/dumps`, `plan-board/inspector` |

**`component/boards/plan-board/history.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads back each step from what the board holds | `plan-board/history.js` | `return branch === undefined ? {} : { branch };` | `return { branch: branch ?? "none" };` (a word in its place) | — |
| places a line of the trail by its label alone, whatever its phase | `plan-board/history.js` | `const isOfStep = (entry) => entry.label !== undefined && stepOfTrail(entry, { tracking, steps: run.steps }) ==` … | `const isOfStep = (entry) =>` (the phase handed on as a milestone's column) | D 2, 3 |

**`component/boards/plan-board/timeline.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds an approximate bound between the times of its own stretch alone | `plan-board/timeline.js` | `before.findLast((other) => other?.how === "exact")` | `before.findLast((other) => other !== undefined)` (held by the bound before it, exact or not) | — |
| | `plan-board/timeline.js` | `after.find((other) => other?.how === "exact")` | `after.find((other) => other !== undefined)` (held by the bound after it, exact or not) | — |

**`component/boards/plan-board/impact.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| raises an entry's compatibility and never lowers it | `plan-board/impact.js` | `return COMPATIBILITIES.indexOf(said) > COMPATIBILITIES.indexOf(floor) ? said : floor;` | `return compat === undefined ? floor : said;` (`compat` in the floor's place) | D 5 |
| takes a removal as compatible only where no released version had it | `plan-board/impact.js` | `(release.unreleased \|\| release.first !== undefined)` | `(release.unreleased \|\| release.nothingPublished \|\| release.first !== undefined)` (also where nothing was published) | — |
| | `plan-board/impact.js` | `(release.unreleased \|\| release.first !== undefined)` | `(release.unreleased \|\| release.rides !== undefined \|\| release.first !== undefined)` (also where it rides) | — |
| words a release, one mark standing in place of another | `plan-board/impact.js` | `` return [...(bump === "none" ? [] : [BUMPS[bump]]), `first release, ${first}`].join(" · "); `` | `` return [...(bump === "none" ? [] : [BUMPS[bump]]), `first release, ${first}`, ...(version === undefined ? [] : `` … (the version beside `first`) | D 6 |
| | `plan-board/impact.js` | `...(rides === undefined && version !== undefined ? [version] : []),` | `...(version !== undefined ? [version] : []),` (the version beside `rides`) | D 5 |
| says that no version moves only where nobody would see a difference | `plan-board/impact.js` | `impact.downstream.every(({ effect }) => effect === undefined \|\| effect === "none") &&` | `impact.downstream.length === 0 &&` (the downstream list's emptiness alone) | D 7, `plan-board/consequences` |
| says how far the consequences are reconciled | `plan-board/impact.js` | `const since = counted.filter((row) => isLandedState(rowState(row, standing)) && row.unit?.prior !== "landed");` | `const since = counted.filter((row) => isLandedState(rowState(row, standing)));` (a unit landed before the board counts) | — |
| finds the entry a change names, counted from 0 | `plan-board/impact.js` | `weighed.sections[name][Number(place)];` | `weighed.sections[name][Number(place) - 1];` (counted from 1) | D 1, 3, 5, 6, 17, `plan-board/consequences`, `plan-board/final-state` |
| takes the first of two entries of one unit, and none for no Row of a unit | `plan-board/impact.js` | `const ofUnits = eachOnce(` | `const ofUnits = impact.units.filter(({ unit }) => unit !== undefined && units.has(unit));` (the last one) | `plan-board/consequences` |
| | `plan-board/impact.js` | `const units = new Map(rows.flatMap((row) => (row.unit === undefined ? [] : [[row.id, row]])));` | `const units = new Map(rows.map((row) => [row.id, row]));` (an entry of a Row that is no unit kept) | `plan-board/impact` |
| names every entry | `plan-board/impact.js` | `` name: named ?? `Entry ${n}`, `` | `name: named ?? "",` (the name left out) | `plan-board/who` |

**`component/boards/plan-board/classes.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| tells a class apart by its module, its name and what else it needs | `plan-board/classes.js` | `return [...(unit === undefined ? [] : [unit.id]), module, name, apart ?? ""].map(keyPart).join("/");` | `return keyPart(name);` (by its name) | D 1, 3, 5, 6, 15 to 17, `plan-board/classes`, `plan-board/inspector`, `plan-board/kind`, `plan-board/tests-tab` |
| reads a class's set by its name, else its older code, else its folder, else none | `plan-board/classes.js` | `return setNamed(item.testSet) ?? setOfCode(item.testLevel) ?? setNamed(folder) ?? "none";` | `return setNamed(folder) ?? setNamed(item.testSet) ?? setOfCode(item.testLevel) ?? "none";` (the folder first) | — |
| reads how a class ended by its state, else by its counts | `plan-board/classes.js` | `return over("failed") ? "failed" : counted;` | `const byCounts = over("failed") ? "failed" : counted;` (the counts first) | — |
| takes the worst of several: failed, not run, skipped, passed | `plan-board/classes.js` | `(["failed", "not-run", "skipped", "passed"])` | `(["failed", "skipped", "not-run", "passed"])` (skipped before not run) | `plan-board/tests-tab` |
| stands a class once over the lists, in the first that has it | `plan-board/classes.js` | `const each = eachOnce([...added, ...amended, ...relevant], ({ identity }) => identity);` | `const each = Object.freeze([...added, ...amended, ...relevant]);` (once for each list) | D 5, `plan-board/classes`, `plan-board/kind`, `plan-board/tests-tab` |
| links a class to its unit where it names any Row | `plan-board/classes.js` | `const own = item.rows.length > 0 && unit !== undefined ? [unit.id] : [];` | `const own = item.rows.some((id) => ids.has(id)) && unit !== undefined ? [unit.id] : [];` (where it names a Row of this board) | D 1, 17, `plan-board/tests-tab` |
| shortens a name and gives its folder | `plan-board/classes.js` | `if (isFile(name)) {` | `if (isFile(name) && !QUALIFIED.test(name)) {` (the last point taken in a file's name) | D 5 |
| counts every other test by module, an unknown set under none | `plan-board/classes.js` | nothing after `const set = setNamed(name) ?? byCode ?? "none";` | `if (set === "none") {` (the unknown one left out) | D 15, `plan-board/tests-tab` |

**`component/boards/plan-board/footprint.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| counts the files at the root as what the folders leave | `plan-board/footprint.js` | `files: left("files"),` | `files: record.largest.filter(({ path }) => !path.includes("/")).length,` (taken from the largest files) | D 5, `plan-board/folders`, `plan-board/footprint` |
| | `plan-board/footprint.js` | `children: oncePerPath([...tree, ...(own.files > 0 ? [own] : [])]),` | `children: oncePerPath([...tree]),` (left out) | D 2, 3, 5, `plan-board/folders` |
| counts a folder's own files as what its folders leave of it | `plan-board/footprint.js` | `own: Math.max(0, lines - below),` | `own: 0,` (left out) | D 2, 3, 5, `plan-board/folders`, `plan-board/footprint` |
| draws a folder as one with the one it holds only where one holds a line, and as many | `plan-board/footprint.js` | `const [only, ...others] = heldIn(inner, kinds);` | `const [only, ...others] = inner.children;` (one child in the record) | D 5, `plan-board/footprint` |
| | `plan-board/footprint.js` | `if (only === undefined \|\| others.length > 0 \|\| countedIn(only, kinds) !== countedIn(inner, kinds)) {` | `if (only === undefined \|\| others.length > 0) {` (one child whatever its count) | D 2, 3, `plan-board/folders`, `plan-board/footprint` |
| orders folders by their lines, then by the code units of their paths | `plan-board/footprint.js` | `.toSorted(byLines)` | left out (the data's order) | D 5, `plan-board/folders`, `plan-board/footprint` |
| leaves the generated boards out of every sum | `plan-board/footprint.js` | `folders: foldersIn(inner, kinds),` | `folders: foldersIn(inner, Object.keys(FILE_KINDS)),` (taken out of the first level alone) | D 2, 3, `plan-board/folders` |
| takes a folder's tone from the one system that owns its code | `plan-board/footprint.js` | `const tone = systemTone(systemOf(model, folder.system));` | `const tone = systemTone(systemOf(model, folder.system) ?? model.systems[0]);` (the first system of several) | D 5, `plan-board/folders` |
| finds a Row's files by the first rule that holds | `plan-board/footprint.js` | `return inOrder.length > 0 \|\| found.length === 1 ? found : [];` | `return found;` (the bare name taken where two files carry it) | — |
| | `plan-board/footprint.js` | `changed: list !== "relevant" }]` | `changed: true }]` (a class that is only relevant counted as changed) | D 3, `plan-board/folders` |
| | `plan-board/footprint.js` | `candidate.includes("/") ? deepest(candidate) : undefined` | `deepest(candidate)` (a bare name looked for in the folders as it is written) | — |
| | `plan-board/footprint.js` | `candidate.includes("/") ? deepest(candidate) : undefined` | `reference.includes("/") ? deepest(candidate) : undefined` (a bare name in no folder at all) | — |
| reads the references of a gap's evidence | `plan-board/footprint.js` | `.replace(AFTER_COLON, "").replace(LEADING_HERE, ""))` | `.replace(LEADING_HERE, ""))` (the number of the line kept) | D 2, 3, `plan-board/folders`, `plan-board/footprint` |
| gives the Rows a folder and a file reach, in the board's order | `plan-board/footprint.js` | `addBelow(folder, id);` | left out (those below alone) | D 2, 3 |
| takes a folder and a file once, the first that names it | `plan-board/footprint.js` | `held.flatMap((folder) => {` | `held.toReversed().flatMap((folder) => {` (the last kept) | D 2, 3, 5, `plan-board/folders`, `plan-board/footprint` |
| | `plan-board/footprint.js` | `if (met.has(folder.path)) {` | `if (met.size < 0) {` (both kept) | — |
| | `plan-board/footprint.js` | `children: firstOf(folder.children)` | `children: oncePerPath(folder.children)` (each path once among its neighbours alone) | — |
| | `plan-board/footprint.js` | `return [];` before `met.add(folder.path);` | `return firstOf(folder.children);` (what a later one holds drawn in its place) | — |
| | `plan-board/footprint.js` | `children: oncePerPath([...tree, ...(own.files > 0 ? [own] : [])]),` | `children: Object.freeze([...tree, ...(own.files > 0 ? [own] : [])]),` (`./` twice) | — |

**`component/boards/plan-board/entry-parts.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a part that opens and shuts, and none of nothing | `plan-board/entry-parts.js` | `return held.length === 0 ? undefined : Disclosure({ key, text, open: true, children: held });` | `return Disclosure({ key, text, open: true, children: held });` (an empty one drawn) | — |
| heads a sentence and a list of sentences | `plan-board/entry-parts.js` | `` texts.map((text, index) => proseGroup(`${key}/${index + 1}`, text, place)), `` | `` texts.map((text, index) => proseGroup(`${key}/${index}`, text, place)), `` (numbered from 0) | D 1 to 6, 8, 9, 11, 17, 18, `plan-board/row-entry` |
| draws a fact that is a reference | `plan-board/entry-parts.js` | `` return factGroup(key, label, referenceOf(`${key}/ref`, address, refs)); `` | `` return factGroup(key, label, referenceOf(`${key}/link`, address, refs)); `` (a key) | D 1 to 3, 5 to 9, 12, 15 to 18, `plan-board/consequences` |
| names a Row, which chooses it | `plan-board/entry-parts.js` | `return Text({ key, subject, action: select({ keys: [subject] }), text: titleWords(row.name) ?? row.id });` | `return Text({ key, subject, action: select({ keys: [subject] }), text: row.name ?? row.id });` (the name as it is written) | `plan-board/final-state`, `plan-board/folders`, `plan-board/how-built`, `plan-board/tests-tab` |

**`component/boards/plan-board/row-parts.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says what holds a unit back and what is read of it, whatever its run | `plan-board/row-parts.js` | `` Text({ key: `${last}/words`, text: "comes after" }), `` | `` Text({ key: `${last}/words`, text: "after" }), `` (a word of it) | D 14, `plan-board/context`, `plan-board/row-parts` |
| draws changes, each numbered under its key | `plan-board/row-parts.js` | `` factGroup(`${at}/facts/link`, "the reason", `` | `` factGroup(`${at}/facts/link`, "reason", `` (a word) | D 5, `plan-board/final-state`, `plan-board/row-entry` |
| names a unit by its number and its name, which chooses it | `plan-board/row-parts.js` | `` return row.unit?.n === undefined ? name : `${row.unit.n}. ${name}`; `` | `` return row.unit?.n === undefined ? name : `${row.unit.n} · ${name}`; `` (a word) | D 1, 12, 16, 17, `plan-board/dumps`, `plan-board/final-state`, `plan-board/tests-tab` |

**`component/boards/plan-board/row-entry.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a Row's entry with everything | `plan-board/row-entry.js` | `` proseGroup(`${at}/line/what`, what, board.place), `` | left out | D 2, 3, 5, 9 |
| draws a Row's entry with nothing | `plan-board/row-entry.js` | `` `Evidence at ${sha ?? "the baseline"}` `` | `` `Evidence at ${sha}` `` | — |
| draws a unit's part | `plan-board/row-entry.js` | `` unitDump(`${key}/dump`, row, unit, board), `` | `` unitDump(`x${key}/dump`, row, unit, board), `` | D 1, 12, 14, 16, 17, `plan-board/row-entry` |
| draws a file tree as a Group of its own | `plan-board/row-entry.js` | `` const at = `${parent}/${level}/${keyPart(name)}`; `` | `` const at = `x${parent}/${level}/${keyPart(name)}`; `` | D 1 to 3, 5, 9 |
| draws what a unit waits on, what it holds up and what it is known by | `plan-board/row-entry.js` | `const open = state === "dropped" ? "dropped" : "blocking";` | `const open = "blocking";` | D 14, 16 |
| says a unit's report once, and of its dump what is recorded | `plan-board/row-entry.js` | `const isSaid = standing.kind === "halted" && run.waitingOn === undefined;` | `const isSaid = run.waitingOn === undefined;` | D 16 |
| adds a Row's six further parts in their order, each only where it applies | `plan-board/row-entry.js` | `["stages", stagesPart],` | `["classes", rowClassesPart],` (the classes before the stages) | D 3, 5, 6, 15 |
| | `plan-board/row-entry.js` | `["waits", waitsPart],` | `["record", landedRunPart],` (its run before what waits on it) | D 1, 12, 16, 17 |
| | `plan-board/landing-order.js` | `if (!board.model.tracking \|\| row.unit === undefined) {` | `if (row.unit === undefined) {` (what waits on it on an issue's board too) | — |

**`component/boards/plan-board/design.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the words for no Row, and the marks of a Row's As built Cell, by themselves | `plan-board/design.js` | `` return cellMarks(`design/row/${row.id}`, "built", row, board); `` | `` return cellMarks(`design/row/${row.id}`, "verdict", row, board); `` (the marks of another Cell) | D 1, 6, 7, 14 to 17, `plan-board/final-state` |
| | `plan-board/design.js` | `return tracking ? "No units recorded." : "No Rows recorded.";` | `return tracking ? "No unit recorded." : "No Rows recorded.";` (a word) | `plan-board/design` |

**`component/boards/plan-board/decisions-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds all first, then a Tab for each verdict some option has | `plan-board/decisions-tab.js` | `return held.length === 0 ? [] : [tabOf(name, held)];` | `return [tabOf(name, held)];` (an empty verdict's Tab) | D 1 to 4, 6, 8 to 12, 14, 15, 17, 18, `plan-board/decisions-tab` |
| | `plan-board/decisions-tab.js` | `children: [tabOf("all", options), ...byVerdict] });` | `children: [...byVerdict, tabOf("all", options)] });` (`all` last) | D 1 to 6, 8 to 12, 14, 15, 17, 18, `plan-board/decisions-tab` |
| stands an option with no verdict or an unknown one under all alone | `plan-board/decisions-tab.js` | `row.options.map((option) => ({ row, option, verdict: known(OPTION_STATES, option.verdict) })),` | `row.options.map((option) => ({ row, option, verdict: known(OPTION_STATES, option.verdict) ?? "deferred" })),` (under `deferred`) | — |
| draws what an option is, why, and where it is from | `plan-board/decisions-tab.js` | `` wins === undefined ? undefined : `Would have won if: ${wins}`, place), `` | `wins, place),` (`Would have won if: ` left out) | D 1 to 5 |
| says so where no option is recorded | `plan-board/decisions-tab.js` | `options.length === 0` | `options.length < 0` (the filter with `all 0`) | D 7, 13, 16 |

**`component/boards/plan-board/as-built-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds its sub-Tabs in their order, How it was built on an issue's board alone | `plan-board/as-built-tab.js` | `...(board.model.tracking ? [] : [howItWasBuilt(board)]),` | `howItWasBuilt(board),` (on both kinds of board) | D 1, 12 to 14, 16, 17, `plan-board/kind` |

**`component/boards/plan-board/final-state.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands the statements in the order as planned, amended, deviated | `plan-board/final-state.js` | `});` | `}).toSorted(([, a], [, b]) => b.length - a.length);` (by their counts) | D 3 |
| says how many are not as planned, in three forms, and so far while the run goes on | `plan-board/final-state.js` | `` const alike = total === 1 ? "1 of 1 as planned" : `all ${total} as planned`; `` | `` const alike = `all ${total} as planned`; `` (`all 1 as planned`) | D 15, 18 |
| | `plan-board/final-state.js` | `${isOver ? "" : " so far"}` | `${isOver ? "" : ""}` (` so far` left out) | D 15, `plan-board/final-state` |
| draws no statement of a unit, or of a state no table knows | `plan-board/final-state.js` | `if (model.tracking) {` | left out (a unit's counted) | — |
| | `plan-board/final-state.js` | `return state === undefined ? [] : [{ row, statement, n: index + 1, state }];` | `return [{ row, statement, n: index + 1, state: state ?? "amended" }];` (an unknown state counted) | `plan-board/final-state` |
| holds all first, then each state some Row is in | `plan-board/final-state.js` | `` return held.length === 0 ? [] : [tabOf(state, `${AS_BUILT[state].word} ${held.length}`, held)]; `` | `` return [tabOf(state, `${AS_BUILT[state].word} ${held.length}`, held)]; `` (an empty state's Tab) | D 1 to 12, 14 to 18 |
| draws a Card for each Row with what was built of it | `plan-board/final-state.js` | `` captionOf(`${facts}/files`, counted(files.length, "file")), `` | `` captionOf(`${facts}/files`, counted(commits.length, "file")), `` (the files counted as commits) | D 1 to 3, 5 |
| says the words of Design on a board with no Row | `plan-board/final-state.js` | `Text({ key: "final/none", text: noneWords(board) })` | `Text({ key: "final/none", text: "No Row in this state." })` (`No Row in this state.`) | D 13 |
| says how far the consequences are reconciled | `plan-board/final-state.js` | `const isPartly = tracking && state === "partial";` | `const isPartly = state === "partial";` (the words of one kind on both) | D 6 |
| says none so far only from what units recorded | `plan-board/final-state.js` | `const soFar = !isReconciled && changes.length === 0 && unchanged.length > 0 && missing.length === 0;` | `const soFar = !isReconciled && changes.length === 0;` (said from the absence of a change) | D 7, 9, 15, `plan-board/final-state` |
| names the units that recorded no change, and those with no record | `plan-board/final-state.js` | `missing.length === 0` | `missing.length >= 0` (the missing ones left out) | D 12, 17, `plan-board/final-state` |
| | `plan-board/final-state.js` | `same.length === 0` | `same.length === 1` (the line kept for none and left out for one) | D 1, 16, 17 |
| draws a change with what, why, when, its reference and the entry it names | `plan-board/final-state.js` | `...changes.map((change) => changeCard(key, change, board)),` | `...changes.map((change, index) => changeCard(key, { ...change, n: index + 1 }, board)),` (numbered among those drawn) | D 17 |
| | `plan-board/final-state.js` | `action: select({ keys: [chosen] }),` | `action: select({ keys: [] }),` (the entry not chosen) | D 1, 3, 5, 6, 17, `plan-board/kind` |
| gives an entry for each state with a Pill | `plan-board/final-state.js` | `.map(({ n, statement }) => {` | `.map(({ statement }, index) => {` (a statement numbered within its state) | D 2, 3, 5 |

**`component/boards/plan-board/who.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| holds three tracks on every board, an empty one an empty Group | `plan-board/who.js` | `["systems", ["system"]],` | `["artifacts", ["artifact"]],` (the tracks in another order) | D 1 to 3, 5 to 7, 12, 15 to 18, `plan-board/who` |
| stands an unknown kind on the outermost track | `plan-board/who.js` | `return found?.[0] ?? "others";` | `return found?.[0] ?? "systems";` (on the innermost) | D 5 |
| numbers an entry by its place in the data, on every track | `plan-board/who.js` | `.map((one) =>` | `.map((one, index) =>` (numbered within its track) | D 1, 2, 5, 15, `plan-board/who` |
| says which is missing, the record or an entry | `plan-board/who.js` | `return noneTab("No downstream entry recorded.", [` | `return noneTab("No downstream impact recorded yet.", [` (the words of no record for no entry) | D 9 |
| draws a compatibility only where the effect does not say it | `plan-board/who.js` | `` compatPill(`${key}/effect/compatibility`, one.compat, [look]), `` | `` compatPill(`${key}/effect/compatibility`, one.compat, []), `` (drawn beside an effect of its tone) | D 1 to 3, 5, 15, 17 |

**`component/boards/plan-board/consequences.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says each section's count, and None recorded where it is empty | `plan-board/consequences.js` | `` text: `${title} · ${entries.length}`, `` | `text: title,` (the count left out) | D 1 to 3, 5 to 7, 9, 12, 15 to 18 |
| | `plan-board/consequences.js` | `` ? [Text({ key: `${key}/none`, text: "None recorded." })] `` | `? []` (nothing said of an empty section) | D 6, 7, 9, 12, 16 to 18 |
| gives the box of words in its four cases | `plan-board/consequences.js` | `if (impact.none === undefined && !movesNothing && !isEmpty) {` | `if (impact.none === undefined && !movesNothing) {` (no box where every section is empty) | — |
| | `plan-board/consequences.js` | `` ` (the run is at ${stepTitle(standing.step, context)})`; `` | `` ` (the run is at ${standing.step})`; `` (the step by its name in the data) | D 4, 10, 11, 13, 14 |
| names the system of a red or yellow Card, and none for a step | `plan-board/consequences.js` | `` compat === "compatible" \|\| section === "conversion" ? undefined : systemTag(`${key}/system`, system), `` | `` compat === "compatible" ? undefined : systemTag(`${key}/system`, system), `` (a step's system named) | D 3, 5 |
| | `plan-board/consequences.js` | `text: system?.name ?? system?.slug ?? OUTSIDE` | `text: system?.name ?? OUTSIDE` (the slug left out on the Card) | — |
| | `plan-board/consequences.js` | `system?.name ?? system?.slug ?? "outside this` … | `system?.name ?? "outside this` … (the slug left out in the entry) | — |
| | `plan-board/consequences.js` | `` compat === "compatible" \|\| section === "conversion" ? undefined : systemTag(`${key}/system`, system), `` | `` systemTag(`${key}/system`, system), `` (on every Card) | D 1 to 3, 5 to 7, 12, 15 to 18, `plan-board/consequences` |
| | `plan-board/consequences.js` | `` compat === "compatible" ? undefined : systemTag(`${at}/line/system`, system), `` | `` compat === "compatible" \|\| system === undefined ? undefined : systemTag(`${at}/line/system`, system), `` (a unit's left out where it has none) | — |
| counts the units recorded, and says of the others that they are not | `plan-board/consequences.js` | `const recorded = rows.filter(({ row }) => weighed?.units.has(row.id)).length;` | `const recorded = rows.length;` (every unit counted) | D 1, 14, 16, 17 |
| | `plan-board/consequences.js` | `entry === undefined` | `entry !== undefined` (the sentence on the recorded ones) | D 1, 12, 14, 16, 17, `plan-board/consequences`, `plan-board/kind` |
| gives an entry of the inspector with the changes that name it | `plan-board/consequences.js` | `weighed.changes.filter(({ entry }) => entry === one).map(({ change }) => change);` | `weighed.changes.map(({ change }) => change);` (every change under every entry) | D 1, 3, 5, 6, 17 |
| gives a unit's entry its own consequences | `plan-board/consequences.js` | `if (!model.tracking \|\| weighed === undefined \|\| row.unit === undefined) {` | `if (weighed === undefined \|\| row.unit === undefined) {` (on an issue's board too) | — |
| | `plan-board/consequences.js` | `` ?? Text({ key: `${key}/text`, text: "Not recorded yet." }), `` | `,` (nothing said of a unit with no record) | D 1, 16, 17 |

**`component/boards/plan-board/dumps.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| tells the three checks apart, a loss recorded by any entry of the API that is a removal or breaking | `plan-board/dumps.js` | `entry.change === "removed" \|\| compat === "breaking");` | `entry.change === "removed");` (a breaking entry not counted) | — |
| counts a class that moved neither as added nor as removed, its members at the base | `plan-board/dumps.js` | `before.members + membersIn(moved.in) - membersIn(moved.out) - members.removed);` | `before.members - members.removed);` (the moved members left out of the base) | D 5 |
| | `plan-board/dumps.js` | ``return path === undefined ? "" : ` ${lead} ${path}`;`` | ``return ` ${lead} ${path ?? ""}`;`` (the missing path as an empty text) | `plan-board/dumps` |
| draws a dump new at the merge, its figures from 0, and one with no path by its place | `plan-board/dumps.js` | `` name: dump.path ?? `Dump ${index + 1}`, `` | `` name: dump.path ?? `Dump ${index}`, `` (numbered from 0) | `plan-board/dumps` |
| | `plan-board/dumps.js` | `` text: `${before.lines} → ${after.lines} lines` `` | `` text: `${before.lines \|\| ""} → ${after.lines} lines` `` (a 0 left out) | D 5 |
| | `plan-board/dumps.js` | `` name: dump.path ?? `Dump ${index + 1}`, `` | the number counted among the dumps that changed | — |
| says once what moved between dumps that did not change, and which did not change | `plan-board/dumps.js` | `const same = still.filter((dump) => dump.moved.in.length + dump.moved.out.length === 0);` | `const same = still;` (a dump a class moved between counted as unchanged) | D 5 |
| | `plan-board/dumps.js` | `.filter(({ path }) => path === undefined \|\| !pathsChanged.has(path))` | `.filter(({ path }) => !pathsChanged.has(path))` (the move taken for one from the changed dump) | — |
| | `plan-board/dumps.js` | the moves of `dump.moved.in` alone | those of `dump.moved.out` said too (said from both dumps) | D 5 |
| | `plan-board/dumps.js` | `` const others = `${counted(same.length, "other dump")} did not change`; `` | `` const others = `${same.length} other dump did not change`; `` (`dump` for two) | — |
| names the new types an entry names, and those none names | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...new Set(classes.added)];` (nested classes counted) | D 3, 5 |
| | `plan-board/dumps.js` | `const unnamed = types.filter((name) => !named.has(name));` | `const unnamed = types;` (every type listed as unnamed) | D 3, 5 |
| | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...classes.added].filter((name) => !name.includes("$"));` (the names as often as the data writes them) | — |
| | `plan-board/dumps.js` | `["interface", "interface", "interfaces"],` | the name `interface`, and then the word for one, written otherwise | D 3, 5 |
| | `plan-board/dumps.js` | `["interface", "interface", "interfaces"],` | the word for several written otherwise | — |
| | `plan-board/dumps.js` | `["abstract", "abstract class", "abstract classes"],` | the name, and then the word for one, written otherwise; the same in turn in the rows of `open` and `annotation` | D 5 |
| | `plan-board/dumps.js` | `["abstract", "abstract class", "abstract classes"],` | the word for several written otherwise; the same in turn in the rows of `open` and `annotation` | — |
| | `plan-board/dumps.js` | `["final", "final class", "final classes"],` | the name, and then the word for several, written otherwise | D 5 |
| | `plan-board/dumps.js` | `["final", "final class", "final classes"],` | the word for one written otherwise | — |
| | `plan-board/dumps.js` | `["nested", "nested class", "nested classes"],` | the name, and then the word for one, written otherwise | D 3, 5 |
| | `plan-board/dumps.js` | `["nested", "nested class", "nested classes"],` | the word for several written otherwise | — |
| | `plan-board/dumps.js` | the rows of `CLASS_KINDS` in the order they are said | `interface` and `abstract` in each other's place; then `open` and `final`; then `annotation` and `nested` | D 5 |
| | `plan-board/dumps.js` | `FIRST_NAME.exec(code)?.[1] ?? []` | `FIRST_NAME.exec(code)?.[1] ?? code` (the span itself taken for the name) | — |
| | `plan-board/dumps.js` | `const FIRST_NAME = /^([A-Z][A-Za-z0-9_]*)/u;` | `const FIRST_NAME = /([A-Z][A-Za-z0-9_]*)/u;` (a type further on in the span taken for the name) | — |
| | `plan-board/dumps.js` | `kinds.length === 0 ? undefined : Text(` | `kinds.length < 0 ? undefined : Text(` (the line on kinds with none) | — |
| says of a new interface who supplies, takes and returns it, its tiers, its gate and what the dump cannot show, in its Row and in its entry | `plan-board/dumps.js` | `` ...seam.returnedBy.map((name) => `${name} ↩`)]; `` | `...seam.returnedBy];` (the mark of a member that returns it left out) | D 5 |
| | `plan-board/dumps.js` | `if (gate !== undefined) {` | left out (the gap of a gate not said) | D 5 |
| says what stands where no dump is recorded | `plan-board/dumps.js` | `return standing.landed ? none("The ABI dumps' change is not recorded on this board.") : [];` | `return none("The ABI dumps' change is not recorded on this board.");` (said before the landing too) | D 6, 7, 9, 15, `plan-board/consequences` |
| draws the classes after each merge only where two units changed a dump | `plan-board/dumps.js` | `return figured.filter(({ dump }) => dump.changed).length < 2 ? [] : figured;` | `return figured.filter(({ dump }) => dump.changed).length < 1 ? [] : figured;` (drawn for one unit) | D 16 |
| says where a unit's base differs from the count after the one before it | `plan-board/dumps.js` | `last === undefined \|\| last === before ? undefined : apart` | `last === undefined ? undefined : apart` (said where they agree) | D 17, `plan-board/dumps` |
| names the units not drawn by their reason, and none that will never land | `plan-board/dumps.js` | `const isOut = state === "dropped" \|\| state === "deferred" \|\| isLeftForLater(row, standing);` | `const isOut = false;` (a dropped unit counted as still to land) | — |
| | `plan-board/dumps.js` | `unit.dump === undefined && isLanded(row));` | `unit.dump === undefined);` (every unit with no record named as not recorded) | D 17 |
| | `plan-board/dumps.js` | `(row.unit === undefined ? [] : [{ row, unit: row.unit }])` | `[{ row, unit: row.unit ?? { blockedBy: [], named: {} } }]` (a Row that is no unit counted) | — |
| draws a dump, and an interface of one, once, the first that names it | `plan-board/dumps.js` | `return eachOnce(numbered, ({ path }) => path);` | `return numbered;` (a dump drawn twice) | — |
| | `plan-board/dumps.js` | `seams: eachOnce(dump.seams, ({ name }) => name),` | `seams: dump.seams,` (an interface drawn twice) | — |
| | `plan-board/references.js` | ``path === undefined ? `at/${place}` : keyPart(path)`` | ``keyPart(path ?? `Dump ${place}`)`` (the dump with no path chosen by the words it is drawn by) | `plan-board/inspector`, `plan-board/references` |
| | `plan-board/dumps.js` | `` `about/seam-at/${dump.n}` `` | `` `about/seam/at/${dump.n}` `` (its entries below `about/seam/at/<n>`) | — |
| | `plan-board/dumps.js` | `dump.seams.find((one) => entryOf(one, board) === weighed)` | `dump.seams.findLast((one) => entryOf(one, board) === weighed)` (the last of the two interfaces) | — |

**`component/boards/plan-board/how-built.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a Row a Cell for each stage that touches it, and no other | `plan-board/how-built.js` | `...own.map((staged) => {` | `...stages.map((staged) => {` (a Cell for every stage) | D 9, 10, 15, 18, `plan-board/kind` |
| says of a stage that it was not finished when the run ended | `plan-board/how-built.js` | `look: over && !isDone ? STAGE_ENDS.stopped : stageLook(stage, false),` | `look: isDone ? stageLook(stage, false) : stageLook({ ...stage, state: "todo" }, false),` (drawn as to come) | D 10, 15, 18, `plan-board/how-built` |
| counts the Rows to be built that no stage names | `plan-board/how-built.js` | `const unnamed = rows.filter((row) => isToBuild(row, board) && touching(row, stages).length === 0).length;` | `const unnamed = rows.filter((row) => touching(row, stages).length === 0).length;` (every Row no stage names) | D 9, 15 |
| tells a stage with no id from one whose id is its number | `plan-board/how-built.js` | `stage,` | `stage: { ...stage, id: stage.id ?? String(n) },` (the number as its id) | D 15, `plan-board/inspector` |
| says in a Cell's entry what the stage did there | `plan-board/how-built.js` | `return standing.held` | `` return `Stage ${name} is working on this Row now.`; `` (the waiting one worded as one at work) | — |
| says in a Row's entry which stages touch it, or why none does | `plan-board/how-built.js` | `if (isToBuild(row, board)) {` | `` return `Not built here: `` (one sentence for the three) | D 9, 15 |
| says which of four things holds where no stage is recorded | `plan-board/how-built.js` | `return model.branch !== undefined \|\| isAt \|\| isVisited;` | `return isVisited;` (the branch told by the history alone) | D 11 |

**`component/boards/plan-board/folders.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| draws a level as a ShareBar with a Disclosure for each folder, and its own files last | `plan-board/folders.js` | `...(own > 0` | `...(own < 0` (its own files left out) | D 2, 3, 5, `plan-board/folders` |
| draws two sides with keys of their own | `plan-board/folders.js` | `` const [off, on] = SIDES.map(([name, kinds]) => sideOf(`${key}/${name}`, kinds, lines, board)); `` | `` const [off, on] = SIDES.map(([, kinds]) => sideOf(`${key}/side`, kinds, lines, board)); `` (one set of keys) | D 2, 3, 5, `plan-board/folders`, `plan-board/kind` |
| says so where a side has no line, and where only documents and boards changed | `plan-board/folders.js` | `` children: [Text({ key: `${key}/none`, text: "No line of the kinds counted here changed." })], `` | `children: [],` (nothing said of a side with no line) | — |
| | `plan-board/folders.js` | `` isBuilt ? undefined : Text({ key: `${key}/note`, text: note }), `` | `` isBuilt \|\| byKind.length > 0 ? undefined : Text({ key: `${key}/note`, text: note }), `` (the note only where no kind is counted) | — |
| says how many of the largest files stand, and what the rest hold | `plan-board/folders.js` | `text: file.binary ? "binary" : changeWords(file) }),` | `text: changeWords(file) }),` (+0 −0 for a binary file) | D 5 |
| says in the entry of a folder and of a file whose it is | `plan-board/folders.js` | `const outside = systems === 1 ? "one system, and files outside every system's paths" : undefined;` | `const outside = systems === 1 ? "1 system" : undefined;` (the files outside left out) | — |
| | `plan-board/folders.js` | `const name = known(FILE_KINDS, kind);` | `return kind === undefined ? undefined : (FILE_KINDS[kind] ?? kind);` (the kind read from the table as it is written) | — |
| says in a Row's entry how each of its files was found | `plan-board/folders.js` | `` text: `, a folder this change touched${changed ? CHANGED : ""}` }), `` | `text: ", a folder this change touched" }),` (the words on the class left out) | D 3, 5 |
| says that the lines are not recorded, by the state of the run | `plan-board/folders.js` | `return standing.landed \|\| standing.stopped` | `return standing.landed \|\| standing.stopped \|\| true` (the landed words before the landing) | D 4, 6 to 9, 11, 15, `plan-board/kind` |

**`component/boards/plan-board/tests-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says why a list is empty | `plan-board/tests-tab.js` | `return tests === undefined ? "No tests recorded on this board." : "None recorded for this change.";` | `const held = tests === undefined ? 0 : tests.added.length + tests.amended.length + tests.relevant.length;` (by whether a list holds a class) | — |
| stands By Row only where a class is recorded | `plan-board/tests-tab.js` | `if (each.length === 0) {` | `if (each.length === 0 && model.tests === undefined) {` (wherever the block of tests stands) | — |
| | `plan-board/tests-tab.js` | `children: kept([byRowTab(board), ...namesOf(LISTS).map((list) => listTab(list, board)), otherTab(board)]),` | `children: kept([...namesOf(LISTS).map((list) => listTab(list, board)), otherTab(board), byRowTab(board)]),` (By Row last) | D 1, 3, 5, 6, 15 to 17 |
| counts the classes and the tests of each set, a 0 as 0 | `plan-board/tests-tab.js` | `const tests = testsIn(classes);` | `const tests = testsIn(classes) \|\| undefined;` (a count of 0 read as none) | D 5 |
| says what a class is, ran and verifies, on its Card and in its entry | `plan-board/tests-tab.js` | `const ids = [...new Set(item.rows)];` | `const ids = [...new Set(item.rows)].filter((id) => unit !== undefined \|\| board.model.rows.some((one) => one.id` … (an id no Row has left out) | D 5, `plan-board/tests-tab` |
| draws every other test by module, its Cells adding up | `plan-board/tests-tab.js` | `...SETS.map((set) => {` | `...SETS.filter((set) => set !== "none").map((set) => {` (an unknown set in no Cell) | D 15 |
| names the units that record tests, and those that do not | `plan-board/tests-tab.js` | `text: recording.length === 0 ? "No unit records any tests yet:" : "The other units record no tests yet:",` | `text: "The other units record no tests yet:",` (The other units where none does) | D 12, 14 |
| gives a Row a Cell for each set, with the worst result, and the Cell an entry of its classes | `plan-board/tests-tab.js` | `` pillOf(`${at}/worst`, TEST_RESULTS[worstOf(held)]), `` | `` pillOf(`${at}/worst`, TEST_RESULTS[held.at(-1)?.outcome ?? "not-run"]), `` (the last result) | D 6 |
| | `plan-board/tests-tab.js` | `` pillOf(`${key}/worst`, TEST_RESULTS[worstOf(held)]), `` | `` pillOf(`${key}/worst`, TEST_RESULTS[held.at(-1)?.outcome ?? "not-run"]), `` (the last result, in the Cell's entry) | D 6 |
| tells none linked from no tests recorded | `plan-board/tests-tab.js` | `const none = row.unit !== undefined && row.unit.tests === undefined ? "no tests recorded" : "none linked";` | `const none = "none linked";` (one word for both) | D 1, 17 |
| | `plan-board/tests-tab.js` | `return held.length === 0 ? [] : [/** @type {const} */ ([name, held])];` | `return held.length < 0 ? [] : [/** @type {const} */ ([name, held])];` (the heading of a group that holds no unit) | — |
| lists the classes linked to no Row, and the Row a board does not have | `plan-board/classes.js` | `const linked = unit === undefined ? [...new Set(item.rows.filter((id) => ids.has(id)))] : own;` | `const linked = unit === undefined ? [...new Set(item.rows)] : own;` (the unknown one counted as linked) | D 5, `plan-board/classes` |

**`component/boards/plan-board/landing-order.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands a unit after the last of its blockers on this board | `plan-board/landing-order.js` | `const column = blockers.reduce((most, blocker) => Math.max(most, columnOf(blocker) + 1), 1);` | `const column = blockers[0] === undefined ? 1 : columnOf(blockers[0]) + 1;` (after the first of its blockers) | D 1, 17 |
| tells by an Arrow's tone whether its blocker has landed | `plan-board/landing-order.js` | `const marks = [...workOf(), ...blocks.map((blocked) => Arrow({ to: cardKey(blocked), tone }))];` | `const toneOf = (/** @type {Model.Row} */ blocked) => (isLandedState(rowState(blocked, standing)) ? "neutral" :` … (by the state of the unit that waits) | D 1, 14, 16, 17 |
| says in which repository a unit is read to be under way, where no run of its own is embedded | `plan-board/landing-order.js` | `` `in ${repo ?? place.repo}: ${readingWords(unit.reading)}` `` | `` `${repo === undefined ? "" : `in ${repo}: `}${readingWords(unit.reading)}` `` (the board's own repository left unnamed) | — |
| | `plan-board/landing-order.js` | `scope === undefined && unit.reading !== undefined && isReadGoing(row)` | `unit.reading !== undefined && isReadGoing(row)` (the caption beside the run) | — |
| ends a loop, and closes up a column it leaves empty | `plan-board/landing-order.js` | `return 1;` | `return 0;` (the unit met again counted in no column) | — |
| | `plan-board/landing-order.js` | `return [...new Set(placed.map(({ column }) => column))]` | `return Array.from({ length: Math.max(0, ...placed.map(({ column }) => column)) }, (_, index) => index + 1)` (the empty column kept) | — |
| says what waits on a unit, how far, and that nothing does | `plan-board/landing-order.js` | `const { count, deepest, dist, loop } = reached;` | `const { deepest, dist, loop } = reached;` (the direct waits alone counted) | D 1, 14 |
| stands each unit in its class among the waits | `plan-board/landing-order.js` | `if (isUnitAtWork(row, standing) \|\| state === "in-progress" \|\| state === "partially-built") {` | `if (isUnitAtWork(row, standing)) {` (a unit in progress as not started) | — |

**`component/boards/plan-board/record-tab.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| stands where a landed run, a timed visit or a filing day does, its three parts in their order | `plan-board/record-tab.js` | `return landed.groups.length > 0 \|\| isTimed \|\| flow.days.length > 0` | `return landed.groups.length > 0 && (isTimed \|\| flow.days.length >= 0)` (on a landed run alone) | D 14, `plan-board/kind`, `plan-board/record-tab` |
| | `plan-board/record-tab.js` | `opensOnMost: false` | `opensOnMost: true` (the clock open on the most at once) | D 17 |
| takes a unit's own days, else those read of its board | `plan-board/read.js` | `if (dates !== undefined) {` | left out (the reading's first) | `plan-board/read` |
| leaves a unit out of the figure that is dropped, deferred or left for later, and counts it | `plan-board/record-tab.js` | `isClosed: state === "dropped" \|\| state === "deferred" \|\| isLeftForLater(row, standing),` | `isClosed: false,` (drawn as open) | D 14, 16, `plan-board/record-tab` |
| names the last day recorded where it is later than the board's | `plan-board/record-tab.js` | `end === shown` | `` `no projection: the lines stop at the board's date, ${dayWords(end)}`, `` (the board's day always) | D 14 |
| counts an issue once among the runs, a unit's first | `plan-board/record-tab.js` | `if (seen.has(identity)) {` | left out (the last) | `plan-board/inspector`, `plan-board/record-tab` |
| says that a run goes on only while neither its unit has landed nor it has merged | `plan-board/record-tab.js` | `return (row !== undefined && hasLanded(row, board)) \|\| run.merged !== undefined;` | `return (row !== undefined && hasLanded(row, board) && false) \|\| run.merged !== undefined;` (asked of the merge alone) | `plan-board/record-tab` |
| draws the clock and the figure where no unit has landed, and no landed runs | `landed-runs.js` | `if (entries.length === 0) {` | left out (the lede with 0 landed runs) | D 14, `landed-runs`, `plan-board/record-tab`, `work-board/record`, `deterministic/landed-runs` |
| orders the runs and the groups by when they landed | `plan-board/record-tab.js` | `.map(({ held, ...group }) => ({ ...group, runs: byTime(held, ({ run }) => mergedAt(run)) }));` | `.map(({ held, ...group }) => ({ ...group, runs: held }));` (the runs in the board's order) | — |
| | `plan-board/record-tab.js` | `groups: byTime(groups, ({ runs }) => runs.map(({ run }) => mergedAt(run))[0]).map(({ runs, ...group }) => ({` | `groups: groups.map(({ runs, ...group }) => ({` (the groups in the board's order) | — |
| gives an entry to a run of a unit's unit, and none to one that is a unit | `plan-board/record-tab.js` | `run.merged === undefined ? "a run, read from its issue board" : "a landed run, read from its issue board";` | `"a landed run, read from its issue board";` (the caption of a landed run on both) | — |
| reads a review left running on a run that landed as one with no verdict | `plan-board/record-tab.js` | `lookOf: lookIn(over),` | `lookOf: lookIn(false),` (running on both) | D 17 |
| | `plan-board/record-tab.js` | `hasVerdict: name !== "running" && name !== "none"` | `hasVerdict: name === "running" && name !== "none"` (a verdict taken for none, and none for one) | D 1, 12, 16, 17 |

**`component/boards/plan-board/tiles.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads how a review ended by the route it is handed | `plan-board/tiles.js` | `return isMinor \|\| route === "on-the-spot" ? "minor" : "other";` | `return isMinor \|\| review.route === "on-the-spot" ? "minor" : "other";` (the review's own route read in resultOf) | `plan-board/tiles` |
| takes a review's route from the fix that answers it | `plan-board/tiles.js` | `result: resultOf(review, { route: routeOf(run, review.pass), over }),` | `result: resultOf(review, { route: review.route, over }),` (the review's own route handed over by the Tile) | — |

**`component/boards/plan-board/context.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| says what stands where there is no roadmap | `plan-board/context.js` | `if (parent !== undefined) {` | `if (parent !== undefined && tracking) {` (one sentence for both) | D 6 to 10 |
| reads an item's state in either case of letters | `plan-board/context.js` | `const said = state.toUpperCase();` | `const said = state;` (capitals alone) | D 5, 15 |
| tells this board's item by its number and no other repository | `plan-board/context.js` | `return issue === model.issue && repo === undefined;` | `return issue === model.issue && (repo === undefined \|\| repo !== undefined);` (by its number) | — |
| | `plan-board/context.js` | `const items = tracking && roadmap !== undefined ? itemsOf(roadmap, board) : [];` | `const items = tracking && roadmap !== undefined ? roadmap.items : [];` (the items as the data writes them, where the board's own is counted) | — |
| | `plan-board/context.js` | `...itemsOf(roadmap, board).map((item) =>` | `...roadmap.items.map((item) =>` (the items as the data writes them, on the roadmap's Card) | — |
| names a follow-up by its issue, else its name | `plan-board/context.js` | `if (issue !== undefined) {` | `if (issue !== undefined && name === undefined) {` (its name first) | — |
| puts the trail in the order of its moments | `plan-board/context.js` | `.toSorted((first, second) => byMoment(first.event, second.event) \|\| first.index - second.index)` | `.toSorted((first, second) => byMoment(first.event, second.event) \|\| first.event.at.localeCompare(second.event.` … (the trail before the milestones) | D 1 to 4, 14, 16, 18 |
| | `plan-board/context.js` | `return one.seconds - other.seconds;` | `return one.written < other.written ? -1 : Number(one.written > other.written);` (the written dates compared) | — |
| | `plan-board/context.js` | `return Number(one.seconds !== undefined) - Number(other.seconds !== undefined);` | `return Number(other.seconds !== undefined) - Number(one.seconds !== undefined);` (the day alone after the instant) | — |
| | `plan-board/context.js` | `const name = known(PHASES, phase);` | `return /** @type {any} */ (PHASES)[phase] ?? phase;` (the phase read from the table as it is written) | — |
| leaves out a line that says a run did not run, and does not count it | `plan-board/context.js` | `countLine(key, counted(events.length, "event")),` | `countLine(key, counted(model.milestones.length + model.trail.length, "event")),` (counted) | D 18 |
| opens the work board by the key of the board.json beside its page, the state board by its file | `plan-board/context.js` | `boardLink(repo, { path: workPath }, "board.json");` | `boardLink(repo, { path: workPath });` (the key of a plan.json) | D 1, 3 to 5, 8 to 14, 16 to 18, `plan-board/context` |
| | `plan-board/context.js` | `if (links === undefined) {` | `if (links === undefined \|\| address === undefined) {` (the own places where links stands) | D 2, 6, 7, 15 |
| names a document with no path and one with no label | `plan-board/context.js` | `` ? [label === undefined ? undefined : Text({ key: `${at}/ref`, text: label })] `` | `? []` (the first left out) | D 5 |
| | `plan-board/context.js` | `text: system.name ?? system.slug` | `text: system.name ?? ""` (the slug of a system with no name left out) | — |
| orders the notes by their names, and draws a text, a list and moments | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (the data's order) | D 1 to 5, 15, `plan-board/classes`, `plan-board/footprint`, `plan-board/read-classes`, `plan-board/read-footprint`, `plan-board/read`, `plan-board/tests-tab`, `reading`, `deterministic/reading` |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| orders the entries | `plan-board/inspector.js` | `...[...sectionsOf(board)].map(([subject, citations]) => sectionEntry(subject, citations, board)),` | `...statementEntries(board),` (the statements' states before the sections) | D 2, 3, 5, 15, 18 |
| | `plan-board/inspector.js` | `...consequenceEntries(board),` | `...seamEntries(board),` (the new interfaces before the consequences) | D 3, 5 |
| | `plan-board/inspector.js` | `...stageEntries(board),` | `...cellEntries(board),` (the Cells before the stages) | D 9, 10, 15, 18 |
| | `plan-board/inspector.js` | `...classEntries(board),` | `...folderEntries(board),` (the folders before the classes) | D 3, 5 |
| | `plan-board/inspector.js` | `...classEntries(board),` | `...linkedEntries(board),` (the Cells of By Row before the classes) | D 1, 3, 5, 6, 17 |
| | `plan-board/inspector.js` | `...runEntries(board),` | `...dayEntries(board),` (the days before the runs) | D 17 |
| has one entry for each subject | `plan-board/folders.js` | `return Object.freeze([...folders, ...files]);` | `return Object.freeze(SIDES.flatMap(() => [...folders, ...files]));` (an entry for each side) | D 2, 3, 5, `plan-board/folders`, `plan-board/inspector`, `plan-board/kind` |
| | `plan-board/record-tab.js` | `const seen = new Set(units.map(({ unit }) => issueIdentity(unit.named.issue, unit.named.repo, place.repo)));` | `const seen = new Set(units.slice(0, 0).map(({ unit }) => issueIdentity(unit.named.issue, unit.named.repo, plac` … (an entry for a run's issue that is a unit too) | `plan-board/record-tab` |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| reads both sides of a Switch | `plan-board/legends.js` | `return [...(element.offChildren ?? []), ...(element.onChildren ?? [])];` | `return [...(element.offChildren ?? [])];` (`offChildren` alone) | `plan-board/legends` |
| says a state's word behind a count | `plan-board/legends.js` | `const own = text.replace(COUNT_BEFORE, "");` | `const own = text;` (the number read as the word's own: the count not passed over) | `plan-board/legends` |
| writes each new Legend of what was drawn | `plan-board/legends.js` | `` ...(isMissing ? [boxEntry(`${key}/missing`, { tone: "neutral", planned: true }, words)] : []), `` | `` boxEntry(`${key}/missing`, { tone: "neutral", planned: true }, words), `` (an entry always written) | D 1 to 11, 13 to 16, 18, `plan-board/final-state` |
| | `plan-board/legends.js` | `element.parts.map((part) => part.tone ?? toneOf(element))` | `element.parts.flatMap((part) => part.tone ?? [])` (a part's tone read only where it is written) | D 3, 5, 17 |
| | `plan-board/legends.js` | `...(badges.includes("implement · closed") ? ["closed: nothing can implement it"] : []),` | `"closed: nothing can implement it",` (an entry always written) | D 2, 6, 15 |
| | `plan-board/legends.js` | `["none", tags.has("no stage"), "no stage, a Row to be built that no stage names"],` | `["none", isThere, "no stage, a Row to be built that no stage names"],` (an entry written wherever the Rows stand) | D 9, 10, 18, `plan-board/how-built` |
| | `plan-board/legends.js` | `const tones = new Set(bars.flatMap((bar) => bar.parts.map((part) => part.tone ?? toneOf(bar))));` | `const tones = new Set(bars.flatMap((bar) => bar.parts.flatMap((part) => part.tone ?? [])));` (a part's tone read only where it is written) | D 2, 3, 5, `plan-board/folders` |
| | `plan-board/legends.js` | `const stages = drawn.filter((element) => !ROW_END.test(element.key));` | `const stages = drawn;` (a Row's own state read as a stage's) | — |
| | `plan-board/legends.js` | `const isOn = (kind) => drawn.some((element) => element.kind === "Cell" && carries(element, kind));` | `const isOn = (kind) => drawn.some((element) => carries(element, kind, "accent") && element.tone === undefined)` … (the mark read off a Cell that writes no tone alone) | — |
| | `plan-board/legends.js` | `...statesDrawn(key, STAGE_ENDS, drawn),` | left out (a stage not finished explained among the Rows by stage alone) | — |
| | `plan-board/legends.js` | `.filter((set) => (set === "none" ? isNoSet : tones.has(TEST_SETS[set].tone)))` | left out (an entry always written, for every set) | D 1 to 18, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `["unrecorded", isSaid("no tests recorded"), "no tests recorded, the unit's board records no test class"],` | `["unrecorded", true, "no tests recorded, the unit's board records no test class"],` (an entry always written, for a unit with no tests recorded) | D 3, 5, 6, 15, 16, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `` String.raw`^tests\/(?:added\|amended\|relevant)\/set\/none$`, `` | `` String.raw`^tests\/.*\/set\/none$`, `` (a class named set read as what stands for no test set) | — |
| | `plan-board/legends.js` | `const tones = new Set(drawn.map(toneOf));` | `const tones = new Set(drawn.filter(({ kind }) => kind === "Cell").map(toneOf));` (a set's tone read off a Cell alone) | D 1, 3, 5, 6, 15 to 17, `plan-board/tests-tab` |
| | `plan-board/legends.js` | `const WORST = /^tests\/by-row\/row\/[^/]+\/set\/[^/]+\/worst$/u;` | `const WORST = /\/worst$/u;` (any Pill of a worst result read as a Cell's of By Row) | — |
| | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(() => drawn.length >= 0).map(` (an entry always written) | D 12, 17, `plan-board/landing-order` |
| | `plan-board/legends.js` | `return BLOCKS.filter(([, tone]) => drawn.some((element) => carries(element, "Arrow", tone))).map(` | `return BLOCKS.filter(([, tone]) =>` (an Arrow's tone read only where it is written) | `plan-board/landing-order` |
| takes an accent Arrow alone for a Verdict being written | `plan-board/legends.js` | `...(drawn.some((element) => carries(element, "Arrow", "accent"))` | `...(drawn.some((element) => carries(element, "Arrow"))` (any Arrow) | D 1, 12, 14, 16, 17, `plan-board/landing-order` |
| tells the Ring round all the Rows from that of the unit up next | `plan-board/legends.js` | `const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(ownOf(element)));` | `const isHeld = others.some((element) => carries(element, "Ring", "accent") && !isUpNext(drawnIn([element])));` (the Tag `UP NEXT` looked for in all that an element holds) | — |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a valid document of the smallest board | `plan-board/kind.js` | `decisionsTab(board),` | `asBuiltTab(board),` (As built before Decisions) | D 1 to 18, `plan-board/kind` |
| | `plan-board/who.js` | `return Tab({ key: "tab/as-built/who", text: "Who feels it", children });` | `return Tab({ key: "tab/as-built/whom", text: "Who feels it", children });` (a sub-Tab's key) | D 1 to 18, `plan-board/as-built-tab`, `plan-board/kind`, `plan-board/who` |
| | `plan-board/how-built.js` | `key: "tab/as-built/how-built",` | `key: "tab/as-built/built",` (the sub-Tab's key) | D 2 to 11, 15, 18, `plan-board/as-built-tab`, `plan-board/how-built` |
| | `plan-board/kind.js` | `asBuiltTab(board),` | `testsTab(board),` (Tests before As built) | D 1 to 18, `plan-board/kind` |
| | `plan-board/kind.js` | `model.tracking ? landingOrderTab(board) : undefined,` | `landingOrderTab(board),` (Landing Order on an issue's board) | D 2 to 11, 15, 18 |
| | `plan-board/kind.js` | `contextPanel(board),` | `` ...footerLines(`${folder}/plan.json`), `` (the Context last) | D 1 to 18 |
| makes a tracking board and a roadmap with no unit | `plan-board/kind.js` | `model.tracking ? landingOrderTab(board) : undefined,` | `recordTab(board),` (Run record before Landing Order) | D 1, 12, 14, 16, 17 |
| hands its displays what it derived once | `plan-board/impact.js` | `const { impact, rows } = model;` | `const { rows } = model;` (weighed made for a board with no consequences) | D 4, 8, 10, 11, 13, 14, `plan-board/consequences`, `plan-board/dumps`, `plan-board/final-state`, `plan-board/impact`, `plan-board/row-entry`, `plan-board/who` |
| keeps each key its own where the data's names are words of the keys | `plan-board/final-state.js` | `` const at = `${key}/units/unit/${row.id}`; `` | `` const at = `${key}/units/${row.id}`; `` (a unit's Card at final/changes/units/<Row id>) | D 1, 17, `plan-board/final-state` |
| | `plan-board/dumps.js` | `` const key = `${card}/seams/seam/${keyPart(seam.name)}`; `` | `` const key = `${card}/seams/${keyPart(seam.name)}`; `` (an interface's Row at <card>/seams/<name>) | D 3, 5, `plan-board/dumps` |
| | `plan-board/classes.js` | `return [...(unit === undefined ? [] : [unit.id]), module, name, apart ?? ""].map(keyPart).join("/");` | `return [...(unit === undefined ? [] : [unit.id]), module, name, ...(apart === undefined ? [] : [apart])].map(k` … (a class's identity without its last segment) | D 1, 3, 5, 6, 15 to 17, `plan-board/classes`, `plan-board/inspector`, `plan-board/tests-tab` |

**`deterministic/boards/reading.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `reading.js` | nothing before `export function pairsOf(entry) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | D 1 to 5, 15, 17, `plan-board/classes`, `plan-board/context`, `plan-board/footprint`, `plan-board/kind`, `plan-board/read-classes`, `plan-board/read-footprint`, `plan-board/read-impact`, `plan-board/read`, `plan-board/tests-tab`, `reading` |

**`deterministic/boards/run-record.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run-record.js` | nothing before `const readCount = countFrom(0);` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | W 3, 5, `plan-board/read`, `plan-board/record-tab`, `run-entries`, `run-record`, `runs/inspector`, `runs/read` |
| | `run-record.js` | `export const readReviews = onceBy(…);` | the reader handed `value.sort()` where the value is a list | D, W |
| gives a model that is frozen at every depth | `run-record.js` | `return /** @type {Visit} */ (modelled(read));` | `return /** @type {Visit} */ ({ ...read });` | `runs/read` |

**`deterministic/boards/run.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run.js` | nothing before `export function activeSeconds(run) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | D 1, 12, 16, 17, W 1 to 3, 5, `clock`, `landed-runs`, `plan-board/record-tab`, `run-entries`, `run`, `runs/inspector`, `work-board/record` |
| | `run.js` | `return (run?.visits ?? []).toSorted(` | `return (run?.visits ?? []).sort(` | D 1, 12, 16, 17, W 1 to 5, `clock`, `landed-runs`, `run-entries`, `run`, `runs/inspector`, `work-board/record` |

**`deterministic/boards/landed-runs.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `landed-runs.js` | `` const words = `${counted(missing.length, "landed run")} ${setting.unrecorded}:`; `` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | D 14, 17, W 3, `landed-runs`, `plan-board/record-tab`, `work-board/record` |
| | `landed-runs.js` | nothing after `const entries = groups.flatMap((group) => group.entries);` | `missing.sort();` | — |

**`deterministic/boards/clock.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `clock.js` | nothing before `export function landedAt({ run, landed }) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | `clock` |
| | `clock.js` | `const clock = clockRuns(groups);` | `const clock = clockRuns(groups.sort());` | — |

**`deterministic/boards/flow.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `flow.js` | nothing before `export function dayKey(day) {` | `let calls = 0;` (a count of calls kept in the module and written into what the function gives) | D 1, 14, 16, 17, W 1, 3, `flow`, `plan-board/inspector`, `plan-board/kind`, `plan-board/record-tab`, `run-entries`, `runs/inspector`, `deterministic/run-entries` |
| | `flow.js` | nothing after `export function flowModel(items, boardDay) {` | `items.sort();` | — |
| gives frames that are frozen | `flow.js` | `return Object.freeze({ days: Object.freeze(days), end, unfiled, undated, early, closed });` | `return Object.freeze({ days, end, unfiled, undated, early, closed });` | — |

**`deterministic/boards/waits.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `waits.js` | `return { dist, via, deepest, count: dist.size - 1, loop: changed };` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | D 1, 12, 14, 16, 17, W 1 to 5, `org-work-board/kind`, `plan-board/landing-order`, `plan-board/row-entry`, `runs/inspector`, `runs/waits`, `waits` |
| | `waits.js` | nothing after `const byKey = new Map();` | `nodes.sort();` | — |

**`deterministic/boards/run-entries.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `run-entries.js` | `const rows = run?.rows;` | `calls += 1;` (a count of calls kept in the module and written into what the function gives) | D 1, 12, 16, 17, W 1 to 5, `org-work-board/kind`, `plan-board/record-tab`, `run-entries`, `runs/inspector` |
| | `run-entries.js` | nothing after ``const key = `${setting.about}/${formatDay(day)}`;`` | `filed.sort();` | — |

**`deterministic/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives the expected document of … from frozen data, and from data with its fields reversed | `reading.js` | `return Object.freeze(pairs.sort(([first], [second]) => byCodeUnits(first, second)));` | `return Object.freeze(pairs);` (an object's own order kept in `pairsOf`) | D 1 to 5, 15, `plan-board/classes`, `plan-board/context`, `plan-board/footprint`, `plan-board/read-classes`, `plan-board/read-footprint`, `plan-board/read`, `plan-board/tests-tab`, `reading`, `deterministic/reading` |
| keeps every key of the other Tabs when their lists grow, a class first runs, a stage ends and a unit lands | `plan-board/tests-tab.js` | `` const key = `tests/${list}/class/${identity}`; `` | `` const key = `tests/${list}/class/${board.classes[list].indexOf(classed) + 1}`; `` (a class keyed by its position in its list) | D 1, 3, 5, 6, 15 to 17, `plan-board/tests-tab` |
| | `plan-board/context.js` | `.map(({ event }) => event);` | `` .map(({ event }, place) => ({ ...event, at: `${event.at.split("/")[0]}/${place + 1}` })); `` (an entry of the trail keyed by its position in what is drawn) | D 1 to 5, 11, 14, 16 to 18, `plan-board/context` |
| | `plan-board/folders.js` | `...listed.map((file) => {` | `...listed.map((file, place) => {` (a file keyed by its position among the largest) | D 2, 3, 5, `plan-board/folders` |

**`nonfunctional/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| gives a valid document or problems for data damaged at any place | `plan-board/read-classes.js` | `return isObject(value) ? readCounts(value, path, found) : readClassCount(value, path, found);` | `return value.classes.length > 0 \|\| isObject(value) ? readCounts(value, path, found) : readClassCount(value, path, found);` (`.length` read off a field that is not checked) | — |
| | `plan-board/context.js` | `const name = known(PHASES, phase);` | `return /** @type {any} */ (PHASES)[phase] ?? phase;` (a phase read from its table as it is written) | `component/plan-board/context` |
| | `plan-board/dumps.js` | `const top = [...new Set(classes.added)].filter((name) => !name.includes("$"));` | `const top = [...classes.added].filter((name) => !name.includes("$"));` (a new type drawn as often as it is named) | `component/plan-board/dumps` |
| | the case's own data, the small tracking board | `inPlace: "fixed",` | left out (a field of the small documents taken out) | — |
| makes an issue's board of 1,000 test classes and 40 stages by 200 Rows in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | `nonfunctional/plan-board/kind` |
| draws the lines of 5,000 folders in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | `nonfunctional/plan-board/kind` |
| | `plan-board/footprint.js` | `return (isFolder ? lines.byFolder.get(path) : lines.byFile.get(path)) ?? [];` | `const { byFolder, byFile } = rowsReaching(lines.reach, lines.folders);` before it, and the `return` from those two (the Rows worked out anew each time `rowsAt` asks) | — |
| makes a tracking board of 100 units with a run, tests and a dump each in a stated time | the test file itself | `const LIMIT = 30_000;` | `const LIMIT = 0;` (the limit set to 0) | `nonfunctional/plan-board/kind` |
| | `plan-board/landing-order.js` | in `columnOf`, the look into `found`, and `found.set(row.id, column);` | the look taken out, and `open.delete(row.id);` in place of the second (the walk of the columns with no memory) | — |
| | `waits.js` | in `reach`, the walk over the Set `seen` | a walk that calls itself for each unit that waits, with the way it came by and no memory of what others walked | — |

**`e2e/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted | Also |
|---|---|---|---|---|
| makes a fixture board's document through the package's name, and the command draws it | `plan-board/landing-order.js` | `text: "Landing Order", children` | `text: "Landing order", children` (the words `Landing Order` changed in the kind) | — |

**The values of the data put right**, for `shows each case that real boards brought`
(`gating/boards/plan-board/kind.test.js`): the board's data file is changed and nothing else. With each the board's own
expected document fails as well, and for the unit up next the deterministic case on the other Tabs' keys too.

| The case of real data | Board | The value put right |
|---|---|---|
| the step `document` while a board's own run is at it | 17 | `wip.step` is `landing` |
| the unit up next where nothing holds it up | 17 | unit 4 has not landed, and unit 5 comes after it |
| a visit whose start is taken from the end of the one before it | 18 | a `since` given to the branch's visit |
| a step's first commit beside a start the board knows already | 18 | the research visit's `since` left out |
| the route of a review that the run's fix does not answer | 18 | the fix answers Quality Review 1: `wip.remediation.pass` is 1 |
| an interview that recorded no question | 18 | a question to the interview |
| a fix with no stage, or no route, recorded | 18 | a stage to the fix; and, by itself, a route to it |
| a stage that was not done | 18 | the stage S3 done |
| a merge that names no pull request | 18 | the merge's note names `PR #4` |
| the units filed, told from the board where no visit records that step | 17 | a visit of the step `sub-issues` |
| a point raised at a step or by an event | 18 | the first point's `raised` left out |
| a question answered with no words of the answer | 18 | an `answer` to the question |
| a line that says where a run stopped | 18 | the line's label names the step alone |
| a commit with no branch or tag named | 18 | a `ref` to the landing |
| a unit whose repository holds no ABI dump | 17 | unit 1's `dump.dumps` is 1 |
| a system that names no top system | 18 | a `top` to the system |
| a `#` in prose that begins no reference | 18 | the `#` of the function's sentence written `#2` |

### What the checks of S12 filled

[S12](plan.md#s12-the-checks) holds the whole build against the plan. What it filled is part of the tables above: the
blocks that [only real boards run](#the-code-that-only-real-boards-reach), each with its case; a list sorted in place
for each shared module whose functions take one ([D9](#d9-four-cases-on-steadiness-hand-in-lists-of-two)); a look of
each Legend; and a word of each setting that a work board hands on. What it found of the three cases with a stated time
is this. Each fails with its limit set to 0. What a slower reading that gives the same document costs, each board made
and validated:

| The reading | 1,000 classes, 40 stages by 200 Rows | 5,000 folders | 100 units |
|---|---|---|---|
| as it is | 3.1 to 3.2 s | 3.1 s | 1.8 to 2.1 s |
| the Rows that reach each folder and each file worked out anew each time `rowsAt` asks | | 93 to 104 s: the case fails | |
| the walk of the columns with no memory of what it has walked | | | 99 to 127 s: the case fails |
| `reach` with no memory of what it has walked | | | 330 to 382 s: the case fails |
| `linkedTo` searching every class for each Row | 3.2 to 3.4 s | | |
| the classes worked out anew at each reading | 6.2 to 6.3 s | | |
| `rowsAt` walking every folder for each folder | | 8.0 to 8.1 s | |
| the lines by folder worked out anew at each reading | | 3.1 to 3.2 s | |

- **The stated time holds three readings**: that the Rows of the folders are worked out once, and that the walk of the
  columns and `reach` each remember what they have walked. Each takes its board three times past the limit or more, so
  the case fails on a machine twice as fast too.
- **What is slower by less is not seen**, the four last readings of the table: each adds between nothing that two runs
  can tell apart and 5 s, and the case passes with it. The board of 1,000 test classes fails by its limit alone ([known
  gaps](consequences.md#7-known-gaps)).

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D2,
D3, D5 and D11 are what the modules draw and give one another; D12 and D13 how two things of the data are read; D1, D4,
D6, D9, D10, D14 and D17 the tests; D7, D8 and D15 the documents; D16 where two places of the plan differ; and D18 what
was measured unlike the plan's reckoning.

### D1. The landing's line of an issue under way

- **Plan:** [Test plan](plan.md#component-the-shared-modules), the case that `runs/inspector.test.js` gains: `says
  nothing of a landing for an issue under way, though its Row holds a day of one`.
- **Built:** the case holds that the entry of such an issue has no element `about/<identity>/no-times`, the sentence `No
  step times recorded on its board; it landed <day>.`, which is what `overAt` decides. The line `landed <day>` above it,
  which the entry draws from the Row's own day whatever its status, stands.
- **Why:** [What moves up](plan.md#what-moves-up) gives `runItem(row)` the Row's landing date as its `landed`, as the
  inspector read it before, and lets nothing change in a moved module beside what it names. The line is drawn so at the
  baseline.
- **The plan's basis:** of the expected documents those of #10 grow by this unit, and no others
  ([§11](../architecture.md#11-decomposition)).

### D2. A verdict of the Legend that has no meaning

- **Plan:** [What moves up](plan.md#what-moves-up), `landedRunsOf`: the Legend explains the slots by `verdicts`, "each
  entry's `meaning` after its word".
- **Built:** an entry of the table that has no `meaning` is explained by its glyph and its word alone, with no colon
  after them. The case `explains the verdicts of the table it is handed` of `test/component/boards/landed-runs.test.js`
  holds it.
- **Why:** a look's `meaning` is optional (`Look`, `src/boards/looks.js`), and the plan does not say what stands for one
  that is missing; the word `undefined` would stand otherwise. Every entry of the work boards' table has a meaning, so
  nothing they draw changes.
- **The plan's basis:** a board's document holds its Legends ([§6.1](../architecture.md#61-the-contract-contract)).

### D3. The reader of a count or a list is exported

- **Plan:** [`src/boards/plan-board/`: the readers](plan.md#srcboardsplan-board-the-readers): `read-impact.js` exports
  `readImpact`, the readers of its parts being internal.
- **Built:** `read-impact.js` also exports `readCountOrList`, and the case `counts a number and a list alike, and keeps
  a 0` of `read-impact.test.js` calls it. No module of `src/` imports it.
- **Why:** every count the model holds is 0 where its field is left out, so no model tells a 0 that was read from one
  that was not, and by the model alone the case could not fail with the change the plan names for it, `count ||
  undefined`.
- **The plan's basis:** the functions behind the package's entry point are none of the surfaces that
  [§9](../architecture.md#9-extension-and-stability) promises.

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
- **The plan's basis:** the port of what the template reads and derives
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D5. The Legends' module does not change with the Context

- **Plan:** [S9: The Context](plan.md#s9-the-context), the step `roadmap`, lists `legends.js` among its files.
- **Built:** `legends.js` holds nothing that stands for the Context alone. The Context asks `legendsOf` for `systems`,
  `states`, `runs` and `marks` by their names, and hands its own name as `display`.
- **Why:** the four Legends read what the Context draws as they read any display: a system's colour from the slugs
  handed, a state and a unit's run from their Pills, and the unit up next from its Tag, wherever that stands. The cases
  `says what stands where there is no roadmap` and `names a document with no path and one with no label` hold the four
  on the Context, and the gating case on Legends holds them on all eighteen boards.
- **The plan's basis:** as D2's ([§6.1](../architecture.md#61-the-contract-contract)).

### D6. The case on the other Tabs' keys holds a fourth board, and what stays

- **Plan:** [Test plan](plan.md#deterministic), `deterministic/boards/plan-board/kind.test.js`, the new case: boards 15,
  16 and 17 each changed, and for each the keys that go, written out by hand, and no other; planted, "a class, an entry
  of the trail and a file each keyed by its position in what is drawn".
- **Built:** the case holds the three boards with the changes and the keys of the plan's table, and beside them: for
  each board one element that stays, by its key and its text, before the change and after it; the line more of board
  17's trail last in the data and, by its moment, before the two lines that stand last; and a fourth board, 5, with one
  more file in its record of the lines by folder, the largest of all, of which no key goes. The case reads the Tabs
  after `tab/timeline`, every entry of the inspector and the Context.
- **Why:** an element keyed by its position keeps every key when its list grows, since the positions that stood stand,
  so the keys that go are the same with the planted change as without it, and the case as the plan words it passes. What
  stays at its key tells the two apart. None of boards 15, 16 and 17 records the lines by folder, so a file's key is
  held on the one made-up board that does.
- **The plan's basis:** each element has a key that stays the same while the element does
  ([§6.1](../architecture.md#61-the-contract-contract)).

### D7. The README's comment stands on two lines

- **Plan:** [The documents](plan.md#the-documents), `README.md`: in the example the comment becomes `// [ 'Design',
  'Timeline', 'Decisions', 'As built', 'Tests', 'Landing Order', 'Run record' ]`.
- **Built:** the comment holds those words on two lines, the second a comment of its own that begins `// 'Tests'`.
- **Why:** on one line with its statement it is 151 characters, past the 120 that `.editorconfig` gives every file.
- **The plan's basis:** each unit adds its part to the README and its entry to the CHANGELOG
  ([§11](../architecture.md#11-decomposition)).

### D8. The kind's opening comment is written with the documents

- **Plan:** [The documents](plan.md#the-documents), **Comments**, has the opening comment of `kind.js` say which Tabs
  the kind draws and that the Tab Source is not among them. The files of the documents' stage,
  [S11](plan.md#s11-the-documents), do not have `kind.js` among them.
- **Built:** the comment says both, and in which three cases Run record stands
  ([D16](#d16-sentences-of-the-plan-that-say-it-shorter)). It is one of the documents, and nothing else in the file is.
- **Why:** the two places of the plan differ, and no other stage's files name the comment.
- **The plan's basis:** as D7's ([§11](../architecture.md#11-decomposition)).

### D9. Four cases on steadiness hand in lists of two

- **Plan:** [Test plan](plan.md#deterministic), the new files of the shared modules: for each exported function `gives
  the same result for the same arguments, with other calls between, and leaves them as they were`, by `assertSteady`;
  planted, one for each module, a list of the argument sorted in place.
- **Built:** in `test/deterministic/boards/landed-runs.test.js`, `clock.test.js`, `flow.test.js` and
  `run-entries.test.js` the list that would be sorted holds two entries: two landed runs with no record, two groups, of
  which the second has no item, two issues with no filing date, and two issues filed on the day. What the cases expect
  is written out by hand for the two.
- **Why:** the arguments are frozen, and a frozen list of one entry is sorted in place with no write, so that a case
  with a list of one passes with the change the plan names for it. With a list of two each fails with it, and nothing
  else does. The cases of `run-record.js`, `run.js` and `waits.js` hand in lists of two in the same way.
- **The plan's basis:** the kinds are pure ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D10. The gating case on the Legends does not go over the Tab Timeline

- **Plan:** [The Legends, as a whole](plan.md#the-legends-as-a-whole), **Held by tests**: the gating case "goes over
  every Tab but Run record, every sub-Tab and the Context"; and [Test plan](plan.md#gating), the row of `explains in a
  Legend each look a display draws, and no other`: "over the WIP Panel, every Tab but Run record, …".
- **Built:** the case goes over the WIP Panel, the Tabs Design and Decisions, the four sub-Tabs of As built with the
  lines by folder, the five Tabs of Tests, Landing Order and the Context: every Tab but Timeline and Run record. The
  Legends of the Tab Timeline, its own and those of its Tiles, are held by component cases, as at the baseline: `draws
  the Tab's parts`, `sums each kind of work, a fix by its route` and `draws a line per visit and explains its words` of
  `plan-board/timeline-tab.test.js`; `counts Rows and their groups`, `counts options by verdict and by what settled
  them`, `counts what is built` and `counts reviews` of `plan-board/tiles.test.js`; and `explains the Tracers` of
  `plan-board/legends.test.js`. [Known gaps](consequences.md#7-known-gaps) name both Tabs.
- **Why:** `looksOf` and `explainedBy`, by which the case reads a display, do not know the looks of the Tiles, the parts
  of their bars and their slots, so the case cannot walk that Tab as it stands, and teaching it those looks is work that
  the plan does not hold.
- **The plan's basis:** as D2's ([§6.1](../architecture.md#61-the-contract-contract)).

### D11. Names the modules give one another

- **Plan:** [File-by-file changes](plan.md#file-by-file-changes), the exports of each module, by which a module "may
  export a further name to its neighbours where the build needs it".
- **Built:** every name the plan gives, and twelve more in five modules, none of which the package's entry point
  exports:

  | Module | Exported beside the plan's list | What it gives | Taken by |
  |---|---|---|---|
  | `consequences.js` | `entryTone` | the tone of what stands for an entry | `who.js` |
  | | `compatPill` | the Pill of a compatibility, where the entry's own looks do not have its tone | `who.js` |
  | | `effectLook`, `needLook` | the look of a downstream effect, and of what a party must change | `who.js` |
  | | `sourceLine` | the line that says where the consequences are from | `who.js` |
  | | `kindTag` | the Tag of a party's kind | `who.js`, `how-built.js` |
  | `dumps.js` | `seamNamedBy` | the key of the new interface that an API entry names | `consequences.js` |
  | | `unitsMerged` | the units whose merges are drawn | `consequences.js` |
  | `footprint.js` | `deepestIn` | the deepest folder of a record that holds a path | `folders.js` |
  | `impact.js` | `knownRelease` | the release of some consequences, where the board knows its bump | `consequences.js` |
  | `row-parts.js` | `numberedName` | a unit by its number and its name | `dumps.js`, `final-state.js`, `tests-tab.js` |
  | | `unitChoice` | the same as one Text, which chooses the unit | `final-state.js`, `tests-tab.js` |

- **Why:** each is one rule, one word or one part that several displays apply, and one function for each keeps them
  alike.
- **The plan's basis:** as D3's ([§9](../architecture.md#9-extension-and-stability)).

### D12. Where a gap's evidence is cut

- **Plan:** [The lines by folder](plan.md#the-lines-by-folder), **A Row's files in the change**: a reference is the
  first word of a piece of the gap's evidence, "without what follows its last `:` and holds no `/`".
- **Built:** the word is cut at the first `:` that no `/` follows, so that `Foo.kt:12:5` gives `Foo.kt`, where the
  plan's words give `Foo.kt:12`, which is no reference. A code span with a `:` behind it, `` `Foo.kt:12`: ``, gives
  `Foo.kt` with the span's opening backtick, where the plan's words give no reference; two of the data files at hand
  hold 31 such.
- **Why:** the cut is the template's own expression, so the two boards name the same references. The case `reads the
  references of a gap's evidence` of `footprint.test.js` holds the cut at one `:`; no case holds two ([known
  gaps](consequences.md#7-known-gaps)).
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D13. What the number of an entry counts

- **Plan:** a number that stands for an entry is "its place in the data's list": that of a follow-up with neither an
  issue nor a name and that of an event of the trail ([The Context](plan.md#the-context)), of an entry of the
  consequences and of a change ([What the consequences come to](plan.md#what-the-consequences-come-to)), and of a dump
  with no path ([The ABI dumps](plan.md#the-abi-dumps)). The address of an entry of the consequences, `<section>.<n>`,
  is "counted from 0 in the data".
- **Built:** the number is the entry's place among those that its reader keeps, and the address is read in the same
  list. An entry that is `null` is kept in no list; of the follow-ups one with neither an issue, a name nor a note is
  not kept either, nor, of the entries of a note, one that says nothing. So an entry behind such a one has a number less
  than its place in the data, and an address leads to the entry after the one it names. An empty object in any other of
  these lists is counted, and so is an entry that is named twice and drawn once. The case `names a follow-up by its
  issue, else its name` of `context.test.js` holds that every follow-up is counted, and not those alone that have no
  better name: the fourth of eight stands at `/4`.
- **Why:** what draws a list has the model alone, and a reader leaves out of the model what says nothing. No data file
  at hand holds such an entry, and none of the fixture boards does ([known gaps](consequences.md#7-known-gaps)).
- **The plan's basis:** a kind reads its data into a checked model
  ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D14. What the case on a name given on finds

- **Plan:** [Test plan](plan.md#gating), `folders.test.js`, `gives on nothing that a module imports`: no `export …
  from`, and no imported name in a list of a module's exports, as its default, or as the whole value of "a constant it
  exports, a cast about it or none".
- **Built:** the case finds these, and with them such a value of a name declared with `let` or `var`, of the first of
  several names of one statement, and one that is a member of an imported namespace. Not found are a later name of such
  a statement, a member of a member, a name taken out of a namespace by a pattern and, as the plan has it, one given on
  by a longer way ([known gaps](consequences.md#7-known-gaps)). An exported arrow function of two parameters or more,
  the first with the name of an import, would be read as giving that name on. Nothing in the tree has any of these
  forms.
- **Why:** each form that the case finds gives a name a second place to be imported from within one statement, as the
  forms do that the plan lists.
- **The plan's basis:** the folders of the package's source ([§5](../architecture.md#5-the-repositorys-layout)).

### D15. Words of three documents

- **Plan:** [The documents](plan.md#the-documents): the README's Tab Run record stands "once a unit has a run or a
  filing day"; `CHANGELOG.md` and `contract/README.md` name the selection key of "a new interface of an ABI dump".
- **Built:** the README's words are "once a landed run is recorded, a run has a timed visit or a unit that counts has a
  filing day"; the other two say "a new interface or abstract class of an ABI dump".
- **Why:** each says what the plan's own design has ([The Tab Run record](plan.md#the-tab-run-record) and [Keys and
  selection](plan.md#keys-and-selection)): a unit at work whose run has no timed visit brings no such Tab, nor does the
  filing day of a unit that is dropped, deferred or left for later; and an abstract class is chosen by the same form of
  key.
- **The plan's basis:** as D7's ([§11](../architecture.md#11-decomposition)).

### D16. Sentences of the plan that say it shorter

In five places a sentence of the plan says less than the rule that the plan gives elsewhere, that the code it moves
follows, or that the template has. The build, its comments and the documents follow the rule:

| The plan's sentence | The rule, as built |
|---|---|
| [Acceptance](plan.md#acceptance), item 1: Run record stands "where a unit's run or filing day is recorded" | [The Tab Run record](plan.md#the-tab-run-record) has it whole: where a landed unit has a run, or a unit of one that is itself a tracking issue has a run that merged; where a run has a timed visit; or where a unit that the figure counts has a filing day |
| [The Tab Run record](plan.md#the-tab-run-record), the board's day: the latest among the run's last update, "its run's start (`run.since`)" and the last updates of the units' mirrors | `run.since` is the start of the step that the run stands at, as [the rule of times of #10](../10-js-plan-board-core/plan.md#the-rule-of-times) reads it, and no start of the run |
| [The Tab Landing Order](plan.md#the-tab-landing-order), what waits on a unit: the caption on a loop stands "where the waits form a loop"; and [Risks](plan.md#risks--edge-cases), by which the entry of a unit says so | The caption stands where the units that wait on the unit form a loop among themselves. A loop that runs through the unit itself ends at it and is not told, as on the work boards |
| [The Context](plan.md#the-context): "a number opens GitHub and a title its board, as everywhere on this board" | A number beside a title opens GitHub. One that stands alone opens the issue's board where the data names one, as everywhere on this board |
| [What moves up](plan.md#what-moves-up), the table of what each shared module gives: `reviewSlots` draws a slot for each review, what each found, "and their counts one after the other" | The counts stand one after the other where more than one review has its findings counted, a `?` for one that has not, as on the work boards |

- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D17. Changes planted otherwise than the plan names

- **Plan:** [Test plan](plan.md#test-plan), for each case the change that is planted, in the column **Planted**, and
  what else fails with it, in the column **Also**, the expected documents by their boards among it.
- **Built:** each change is given in [the tables above](#each-new-case-seen-failing) as it was planted. They are the
  plan's but for three:

  | Case | The plan's change | As planted, and why |
  |---|---|---|
  | `ends a loop of waits with its rounds, the issue itself not counted`, of `waits.test.js` | the guard of the loop taken out | its rounds doubled: with no guard at all the reading does not end |
  | the case on steadiness of `deterministic/boards/reading.test.js` | a list of the argument sorted in place | a count of calls kept in the module: `pairsOf`, the function the change adds, takes an object and no list |
  | `takes the first of two entries of one unit, and none for no Row of a unit`, of `impact.test.js` | the last one; both | the last one; and an entry kept of a Row that is no unit. Two entries of one unit cannot both be drawn, since they are held by the unit |

  **The boards.** Of the 114 rows of the plan's tables that name the boards whose documents fail, 113 are planted in the
  code, and one, `shows each case that real boards brought`, in the data. Of the 113, 86 fail the boards that the plan
  names and no others. The 27 below fail others; in 18 of them every board the plan names is among those found. With
  each of the plan's fourteen rows that name the documents of the work boards one of these fails.

  | Case | The plan's boards | The boards found, over the changes of the case |
  |---|---|---|
  | reads an object's entries as pairs in the order of their names, and refuses no name | 5 | 1 to 5, 15 |
  | says what a run has no record of | 1, 12, 16, 17 | 1, 12, 17 |
  | draws what waits round the centre on tracks, each under the one it waits through, with an Arrow from it, and as a list | 1, 17 | 1, 14, 17 |
  | says how long a run took, by kind of work and visit by visit | 1, 12, 16, 17 | 1, 17 |
  | says what was built and what each review found, in the look it is handed | 17 | 1, 12, 16, 17 |
  | says what was filed and landed on a day, one list or both | 14 | 1, 14, 16, 17 |
  | reads each field of the consequences absent, empty, of another type, of another form or unknown | 1 to 3, 5 to 7, 9, 12, 15 to 18 | 1 to 3, 5 to 7, 12, 15 to 18 |
  | reads each field of a test class and of the others counted, absent, empty, of another type, of another form or unknown | 1, 3 | 1, 3, 5, 6, 15 to 17 |
  | reads each of the small fields absent, empty, of another type, of another form or unknown | 1 to 5 | 1 to 5, 15, 16 |
  | says that no version moves only where nobody would see a difference | 7, 9 | 7 |
  | tells a class apart by its module, its name and what else it needs | 5 | 1, 3, 5, 6, 15 to 17 |
  | leaves the generated boards out of every sum | 2, 3, 5 | 2, 3 |
  | writes each new Legend of what was drawn | 2, 3, 5 | 1 to 18 |
  | adds a Row's six further parts in their order, each only where it applies | 3, 5, 6, 15 | 1, 3, 5, 6, 12, 15 to 17 |
  | orders the entries | 17 | 1 to 3, 5, 6, 9, 10, 15, 17, 18 |
  | has one entry for each subject | 5 | 2, 3, 5 |
  | says how far the consequences are reconciled | 1, 16, 17 | 6 |
  | holds three tracks on every board, an empty one an empty Group | 1 to 3, 6, 7, 12, 15 to 18 | 1 to 3, 5 to 7, 12, 15 to 18 |
  | says each section's count, and None recorded where it is empty | 6, 7, 9, 12, 16 to 18 | 1 to 3, 5 to 7, 9, 12, 15 to 18 |
  | gives the box of words in its four cases | 7 | 4, 10, 11, 13, 14 |
  | gives an entry of the inspector with the changes that name it | 5 | 1, 3, 5, 6, 17 |
  | gives a unit's entry its own consequences | 1, 12, 16, 17 | 1, 16, 17 |
  | names the new types an entry names, and those none names | 5 | 3, 5 |
  | says of a stage that it was not finished when the run ended | 10, 18 | 10, 15, 18 |
  | says in a Row's entry how each of its files was found | 2, 3, 5 | 3, 5 |
  | opens the work board by the key of the `board.json` beside its page, the state board by its file | 2, 5 to 7, 15 | 1 to 18 |
  | orders the notes by their names, and draws a text, a list and moments | 5 | 1 to 5, 15 |

  **The cases beyond the plan's tables**: `gives frames that are frozen` of `deterministic/boards/flow.test.js` and
  `gives a model that is frozen at every depth` of `run-record.test.js`. What the plan has in one row, the standing
  cases of what `design.js`, `row-parts.js` and `entry-parts.js` export called by themselves, is eight cases, each with
  a name of its own: one, three and four.
- **Why:** the plan's columns were reckoned from what each board's data holds and from the changes tried on a trial of
  the design. What a change makes fail is known when it is planted.
- **The plan's basis:** one folder for each named test set ([§5](../architecture.md#5-the-repositorys-layout)), and the
  expected documents that hold the two languages' kinds in step ([§8.8](../architecture.md#88-the-organizations-rules)).

### D18. What the plan reckoned otherwise

- **Plan:** [The tests](plan.md#the-tests), the times of the suite and of its sets;
  [nonfunctional](plan.md#nonfunctional), the time of a long chain of units; [Current state](plan.md#current-state), the
  data files at hand; and [Test plan](plan.md#deterministic), the boards that hold the order of `pairsOf`.
- **Built:** as [measured](#measurements), beside the plan's figures:

  | What | The plan's | Measured |
  |---|---|---|
  | `npm test` | 110 to 135 s, where the baseline's takes 54 to 68 s | 148 s, where the baseline's takes 75 s |
  | gating, component, deterministic, nonfunctional, e2e, each by itself | 26, 7, 5, 84 and 1 s | 35.8, 9.8, 5.9, 108.8 and 1.1 s |
  | the same sets at the baseline | 17, 5, 3, 36 and 1 s | 22.3, 6.5, 3.5, 46.3 and 1.1 s |
  | a board of units alone, each waiting on the one before it, 100, 200 and 400 of them | 0.4, 1.4 and 6 s | 0.6, 2.5 and 12 to 13 s |
  | the data files at hand | 105, of which 104 make a board | 112, of which 110 do |
  | the boards that fail with an object's own order kept in `pairsOf` | 1 to 5 | 1 to 5 and 15 |

- **Why:** the machine was slower in the hour of these measurements for both trees alike: by either figure the suite
  takes twice what the baseline's takes. The plan's figures for a long chain are of units whose blockers stood a hundred
  places apart in the order, so that the longest chain was of three waits; those here are of one chain through all the
  units. Of the seven files more, two are the two further fixture boards.
- **The plan's basis:** its own trials, by which it holds the sizes and the time to be no burden
  ([A3](plan.md#assumptions)); no section of the design gives either.
