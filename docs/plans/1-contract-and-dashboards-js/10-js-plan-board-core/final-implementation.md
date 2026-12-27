# Final implementation: the issue board's kind, its core

The as-built record of
[`SpartanLaboratories/.dashboards#10`](https://github.com/SpartanLaboratories/.dashboards/issues/10), unit 7
(`js-plan-board-core`) of the repository's [design](../architecture.md#11-decomposition), built from
[`plan.md`](plan.md). It states what was built, what was measured, and where the build departs from the plan and why.
What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-10-js-plan-board-core`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **Host of the measurements:** Linux, Node 22.24.0, four cores.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, words, keys and cases the plan
gives, save what [Deviations](#deviations) names.

- **`dashboards-js/src/boards/plan-board/`**: the kind `plan-board`, registered third in `src/kinds/shipped.js`.
- **`dashboards-js/src/boards/`**: what any board uses, moved up from `runs/`: `looks.js`, `reviews.js`,
  `dependencies.js`, `systems.js`, `progress.js`, `visits.js` and `tiles.js`, with `types.js`; and more in `links.js`,
  `parts.js` and `reading.js`.
- **`contract/fixtures/`**: sixteen fixture boards, their index's entries and their expected documents.
- **Tests:** a component file for each new module that holds more than types, a deterministic file for each shared one,
  and a file of the kind in the gating, deterministic, nonfunctional and e2e sets.
- **Documents:** `README.md`, `CHANGELOG.md` and `contract/README.md`, and dated notes in the records of
  [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md), [#8](../8-js-work-board/consequences.md)
  and [#9](../9-js-org-work-board/consequences.md).

## Acceptance

The eight items of [Acceptance](plan.md#acceptance):

1. **`boardKinds` holds a third kind, `plan-board`, of the schema `plan-board/1`**, for an issue's board, a tracking
   board and a roadmap's. Met.
2. **The skill's four data files with every name made up, and twelve made-up boards, each in the fixture boards' index
   and with its expected document, which the kind makes byte for byte.** Met on Linux; Windows is left to continuous
   integration, as in item 7.
3. **Every state of the kind's tables and of the shared ones shows in one expected document or another, and each of
   those documents is valid.** Met; the gating set holds both.
4. **No value of a data file makes the kind throw, one it cannot use is a rule problem at its place, and data of the
   older forms makes a board.** Met.
5. **The five expected documents that stood before keep every byte.** Met.
6. **The kind makes a board of each `plan.json` in this repository and of each of the skill's four.** Met ([The kind
   over real data](#the-kind-over-real-data)).
7. **`npm test` and `npm run typecheck` pass from a clean copy on both systems, and the three documents say what the
   change adds.** Met on Linux at Node 22.24.0. Windows, and Node 22.12.0, the package's floor, are left to the two runs
   of continuous integration on the change's pull request ([follow-ups](consequences.md#6-follow-ups-this-unit-leaves)).
8. **No version moves, and nothing is published.** Met.

## Measurements

| Check | Result |
|---|---|
| `npm ci`, in a copy of the working tree with no `node_modules` | exit 0 |
| `npm test` | 1,234 tests: 1,233 passing and one skipped, `writes to a path in Windows' long form, whose drive has a colon` of `test/integration/cli/files.test.js`, which only Windows runs |
| `npm run typecheck` | exit 0 |
| `node test/gating/boards/write-expected.js`, twice | all 21 expected documents unchanged both times, the five that stood before among them |
| The whole suite | 56 s; the plan gives 47 s for the 896 tests before the change |
| What must not change | `git diff --stat` is empty for every path of [Not changed, and why](plan.md#not-changed-and-why), the five standing expected documents first |
| The README's example | prints `[ 'Design', 'Timeline' ]` |
| The scan of what is committed, plain and `--whole`, over every file the change writes | nothing found |
| Relative links and anchors of the Markdown files the change writes | each to a file that is there and a heading it holds |

Each set by itself, before and after:

| Set | Tests before | Tests after | Time before | Time after |
|---|---|---|---|---|
| gating | 166 | 174 | 11.1 s | 20.6 s |
| component | 616 | 899 | 5.3 s | 6.0 s |
| integration | 17 | 17 | 0.3 s | 0.1 s |
| deterministic | 54 | 95 | 1.5 s | 2.8 s |
| nonfunctional | 36 | 41 | 35.4 s | 33.2 s |
| e2e | 7 | 8 | 0.8 s | 0.7 s |

The large boards, each made and validated, against a limit of 30 s: 200 Rows 0.7 s; 100 units 0.3 s; 1,000 visits 0.5 s;
the wide and the deep substages 0.1 s.

## The fixture boards

**Boards 1 to 4 against the skill's files**, every path, type and value, after the plan's mapping of names:

| Board | Strings | Strings that differ | Other differences |
|---|---|---|---|
| 1 | 1,087 | 211 | 0 |
| 2 | 1,297 | 344 | 0 |
| 3 | 1,338 | 369 | 0 |
| 4 | 345 | 81 | 0 |

Each string that differs is one the mapping changes, and each of the sixteen files has the size and the SHA-256 the plan
gives.

**The skill's template** has changed since the commit the plan read, `8fd3dc6`. As it stands at the skill's commit
`a19ecab`, it draws one thing more that these Tabs show: the work outside a tracking board that a unit waits for, which
is left to a change of its own ([Neighbouring issues](consequences.md#5-neighbouring-issues)). The skill's four data
files are the same.

**Sizes and times.** Sizes in bytes; times in milliseconds, the median of 21 runs. The sixteen data files hold 520,032
bytes and their expected documents 8,056,517.

| Board | Folder | Data | Expected document | Elements | Inspector entries | Made in | Validated in |
|---|---|---|---|---|---|---|---|
| 1 | `example-owner/example-repo`, `55-client` | 85,215 | 1,189,844 | 4,358 | 56 | 39 | 7 |
| 2 | `example-owner/example-repo`, `38-empty-greeting` | 127,028 | 1,523,085 | 5,293 | 64 | 46 | 8 |
| 3 | `example-owner/example-app`, `36-greeting-checks/38-empty-greeting` | 126,271 | 1,533,982 | 5,224 | 67 | 46 | 8 |
| 4 | `example-owner/example-lib`, `70-live-checks` | 30,522 | 487,286 | 1,862 | 39 | 17 | 2 |
| 5 | `other-owner/!.example-boards`, `10-vault/11-record-form` | 23,162 | 487,242 | 1,716 | 20 | 21 | 5 |
| 6 | `other-owner/!.example-boards`, `10-vault/12-index` | 8,635 | 198,422 | 747 | 7 | 8 | 1 |
| 7 | `other-owner/!.example-boards`, `10-vault/13-writing` | 5,973 | 134,288 | 528 | 4 | 6 | 1 |
| 8 | `other-owner/!.example-boards`, `10-vault/14-compaction` | 3,029 | 65,386 | 275 | 4 | 3 | 0 |
| 9 | `other-owner/!.example-boards`, `10-vault/15-export` | 4,217 | 109,619 | 443 | 4 | 8 | 1 |
| 10 | `other-owner/!.example-boards`, `10-vault/16-old-format` | 3,262 | 61,779 | 270 | 3 | 3 | 0 |
| 11 | `other-owner/!.example-boards`, `17-read-twice` | 10,499 | 228,766 | 854 | 14 | 10 | 2 |
| 12 | `other-owner/!.example-boards`, `18-reader-cache` | 3,445 | 101,221 | 402 | 3 | 5 | 1 |
| 13 | `other-owner/!.example-boards`, `20-two-places` | 3,464 | 80,198 | 297 | 0 | 4 | 1 |
| 14 | `other-owner/example-plans`, `60-one-reader` | 18,898 | 474,489 | 1,685 | 19 | 20 | 2 |
| 15 | `other-owner/example-plans`, `61-list-order` | 20,385 | 403,525 | 1,392 | 20 | 16 | 3 |
| 16 | `other-owner/example-plans`, `70-every-step` | 46,027 | 977,385 | 3,405 | 21 | 43 | 5 |

**The read-through.** Each of the sixteen expected documents was drawn by the `preview` command and read in a browser
at 1,400 pixels: no error, and nothing wider than the window. Each was also read as text, every element in order,
against everything that [its board must show](plan.md#the-fixture-boards) and the tables of the displays. All of it
stands there. Each of the sixteen, and not boards 1 to 4 alone, was laid beside the HTML board that the skill's template
draws of the same data, and every text of the one looked for in the other. Every difference is one that
[the plan leaves out or says otherwise](plan.md#what-is-left-to-a-renderer-and-what-is-left-out), one that the plan's
lists ask for, or a time that the HTML board measures to the clock of the machine that draws it. **What the reading
corrected:** nothing.

## The kind over real data

The kind made a valid document, with no problem, of each `plan.json` it was given:

| Data | Kind, status and step | Rows | Elements |
|---|---|---|---|
| `4-repository-foundation` | issue, built, landed | 10 | 5,972 |
| `5-contract` | issue, built, landed | 8 | 8,004 |
| `6-js-elements` | issue, built, landed | 13 | 6,694 |
| `7-js-preview` | issue, built, landed | 8 | 4,976 |
| `8-js-work-board` | issue, built, landed | 10 | 4,707 |
| `9-js-org-work-board` | issue, building, at its Document step | 9 | 3,659 |
| `1-contract-and-dashboards-js` | tracking, building, at its implementation | 10 | 3,782 |
| the skill's `verify/fixtures/tracking.plan.json` | tracking, building, at its implementation | 11 | 4,358 |
| the skill's `verify/fixtures/sub-issue.plan.json` | issue, built, landed | 11 | 5,224 |
| the skill's `verify/fixtures/live-issue.plan.json` | issue, planned, at its research | 11 | 1,862 |
| the skill's `plan/examples/38-handshake-empty-name/plan.json` | issue, built, landed | 11 | 5,293 |

## Each new case seen failing

Each new case was run in a scratch copy with one fault planted, seen to fail, and the fault taken back. For the
component cases many faults were planted, one at a time, in the module under test, and the one given here failed the
fewest cases beside its own. `In` is a module below `dashboards-js/src/boards/`, with the declaration the fault stands
in, or `src/kinds/shipped.js`, or what else is named.

**The shared modules**, each fault seen to fail the cases of `test/deterministic/boards/work-board/kind.test.js` or
`test/deterministic/boards/org-work-board/kind.test.js` that compare an expected document's bytes:

| In | As it is | As planted |
|---|---|---|
| `reviews.js` | `the findings it returned` | `the finding it returned` |
| `dependencies.js` | the locality `repo` | `repos` |
| `systems.js` | `⊟ archived, its system is archived` | `⊟ archived, the system is archived` |
| `progress.js` | `blocked by` | `waits for` |
| `visits.js` | a visit's kind of work in round brackets | in square ones |
| `tiles.js` | the key `<key>/bar` | `<key>/bars` |
| `looks.js` | the Ring of a run held | left out |

**`component/boards/dependencies.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| shows each build state, locality and hold with its glyph, its word and its tone | `dependencies.js`, `LOCALITIES` | `"locality-parent-organization"` | `"locality-parent-organizationx"` |
| reads the locality of a unit with no issue as an issue's | `dependencies.js`, `localityOf` | `0` | `1` |
| reads a build state that is recorded and known | `dependencies.js` | `return known(BUILDS, dependency.build)` | `return dependency.build` |
| identifies and names an issue, or a unit that has none | `dependencies.js`, `identityIn` | `` `slug-${slug}` `` | `` `xslug-${slug}` `` |
| draws each blocker by its identity | `dependencies.js`, `blockersOf` | `` `${key}/${identityIn(blocker, place.repo)}` `` | `` `x${key}/${identityIn(blocker, place.repo)}` `` |
| draws a dependency's build state and its locality, both or the one there is | `dependencies.js`, `localityWord` | `LOCALITIES[key].word` | left out |
| draws what waits on what: the name, the state, why it is so, and how it was closed | `dependencies.js`, `waitsOnLines` | `` `${line}/state` `` | `` `x${line}/state` `` |
| draws what is held up, with what the issue does to it | `dependencies.js`, `blocksLines` | `` `${key}/${identityIn(blocked, place.repo)}` `` | `` `x${key}/${identityIn(blocked, place.repo)}` `` |
| explains the dependencies drawn | `dependencies.js`, `LOCALITIES` | `"this repository"` | `"this repositoryx"` |

**`component/boards/links.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads a path from a folder, up to the address's anchor | `links.js`, `pathFrom` | `""` | `"x"` |
| gives no path for an address that leads nowhere in the repository | `links.js`, `pathFrom` | `\|\|` | `&&` |
| opens a board from a folder by the key beside its page, or its page where the folder makes no key | `links.js`, `boardFrom` | `path === undefined` | `!(path === undefined)` |
| opens a file from a folder, and gives a commit's address | `links.js`, `fileFrom` | `path === undefined` | `!(path === undefined)` |
| reads a file's page on GitHub, its path from the first docs/plans/ on | `links.js`, `githubFile` | `===` | `!==` |
| reads no other address as a file's page | `links.js`, `MORE_THAN_A_FILE` | `/[%?#]/u` | `/(?!)/` |

**`component/boards/looks.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| shows each as-built state with its glyph, its word, its tone and what it means | `looks.js`, `AS_BUILT` | `"✕"` | `"✕x"` |
| knows a name of a table and no other | `looks.js`, `known` | `name !== undefined && Object.hasOwn(looks, name)` | `!(name !== undefined && Object.hasOwn(looks, name))` |
| makes a Pill in a look, dashed for one that is planned | `looks.js`, `pillOf` | `look.planned === true` | `!(look.planned === true)` |
| marks what is at work, held and up next | `looks.js`, `marksOf` | `===` | `!==` |
| writes a Legend's entry of a look: its glyph, its word and what it means, beside a Box of its tone | `looks.js`, `stateEntry` | `===` | `!==` |
| writes the entries of the marks drawn | `looks.js`, `MARK_WORDS` | `"Ring alone, still: … while the run waits on you"` | `"Ring alone, still: … while the run waits on youx"` |

**`component/boards/parts.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| writes words before an issue's Chip | `parts.js`, `referenceLine` | `` issueChip(`${key}/number`, number, undefined, place) `` | left out |
| writes free text as a key holds it | `parts.js`, `keyPart` | `"0"` | `"0x"` |
| gives two keys for two texts that differ | `parts.js`, `keyPart` | `"0"` | `"0x"` |
| heads what stands under a Label, and nothing where nothing does | `parts.js`, `headed` | `...held` | left out |

**`component/boards/progress.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| says where a tracking issue's units stand | `progress.js`, `progressOf` | `"landed"` | `"landedx"` |
| draws no unit at work and none up next where nothing is under way | `progress.js`, `progressOf` | `&&` | `\|\|` |
| names what stands apart from the count, where there is any | `progress.js`, `progressOf` | `0` | `1` |
| says what a unit at work does, in its own words where it has them | `progress.js`, `unitWords` | `words !== undefined` | `!(words !== undefined)` |
| names the unit up next and what blocks it | `progress.js`, `progressOf` | `text: "up next"` | left out |
| writes the line of what is up next | `progress.js`, `nextLine` | `` `${key}/blocked` `` | `` `x${key}/blocked` `` |

**`component/boards/reading.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| holds a tree to 32 levels | `reading.js`, `MAX_LEVELS` | `32` | `33` |
| leaves out the board's own repository | `reading.js`, `readRepository` | `&&` | `\|\|` |
| identifies an entry by its issue | `reading.js`, `byIssue` | `"issue"` | `"issuex"` |
| reads what waits on what and what is held up, each issue once and the own repository left out | `reading.js`, `blocksReader` | `"issue"` | `"issuex"` |
| reads names as pairs in the order of their code units, and nothing under what is no name | `reading.js`, `namedOf` | `!==` | `===` |
| reads plain values that each stand once | `reading.js`, `readName` | `isName(text)` | `!(isName(text))` |

**`component/boards/reviews.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| shows each verdict with its glyph, its word and its tone | `reviews.js`, `VERDICTS` | `tone: "good"` | left out |
| says what a review found, and nothing of one recorded as running | `reviews.js`, `reviewWords` | `"running"` | `"runningx"` |
| reads a fix in place, and whether a review's findings are counted | `reviews.js`, `inPlaceOf` | `"fixed"` | `"fixedx"` |
| writes a review's line: its verdict, a fix in place and what it found | `reviews.js`, `reviewLine` | `` pillOf(`${key}/verdict`, look, `${passName(review.pass)} · ${look.wor… `` | left out |
| explains the verdicts and the fixes in place drawn | `reviews.js`, `VERDICT_MEANINGS` | `"the review running now"` | `"the review running nowx"` |

**`component/boards/systems.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| finds a system by its slug | `systems.js`, `systemOf` | `===` | `!==` |
| adds the archived entry where it is told to | `systems.js`, `TONES` | `"system-1"` | `"system-1x"` |

**`component/boards/tiles.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| makes a Tile with its figure, its caption and what else it holds | `tiles.js`, `tileOf` | `` `tile/${name}` `` | `` `xtile/${name}` `` |
| makes a bar and its Legend of the shares over 0 | `tiles.js`, `sharesOf` | `` `${key}/legend` `` | `` `x${key}/legend` `` |
| makes nothing where every share is 0 | `tiles.js`, `sharesOf` | `0` | `1` |

**`component/boards/visits.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| identifies a visit by its step and its start, and names it by its label, else its step | `visits.js`, `visitIdentity` | `` `${step}/${formatStamp(from)}` `` | `` `x${step}/${formatStamp(from)}` `` |
| makes the parts of a bar, with a key's end and a length in words of its own where it is given them | `visits.js`, `visitParts` | `-` | `+` |
| explains the kinds of work in their order, with a sample of each tone drawn | `visits.js`, `kindEntries` | `"a"` | `"ax"` |

**`component/kinds/shipped.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| ships a frozen registry that holds the work board, the org work board and the issue board | `shipped.js` | the third `addBoardKind` | left out |

**`component/boards/plan-board/chain.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| counts a tracking board's units | `plan-board/chain.js`, `chainOf` | `.filter((row) => isLeftForLater(row, standing))` | left out |
| says when the chain is planned, done, closed and stopped | `plan-board/chain.js`, `chainOf` | `true` | `false` |
| gives each unit at work its words | `plan-board/chain.js`, `chainOf` | `isOver` | `!(isOver)` |
| names the unit up next, with what blocks it | `plan-board/chain.js`, `chainOf` | `next: unitOf(standing.next, board)` | left out |
| draws a step per counted unit | `plan-board/chain.js`, `chainSteps` | `` `${key}/${row.id}` `` | `` `x${key}/${row.id}` `` |

**`component/boards/plan-board/design.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| heads the columns | `plan-board/design.js`, `columnState` | `` `${at}/ref` `` | `` `x${at}/ref` `` |
| says what has come of a column with no milestone | `plan-board/design.js`, `headingOf` | `===` | `!==` |
| marks a column at work on its head | `plan-board/design.js`, `headRow` | `"active"` | `"activex"` |
| orders the groups | `plan-board/design.js`, `designTab` | `"heading"` | `"headingx"` |
| says why there is no Row | `plan-board/design.js`, `noneWords` | `tracking` | `!(tracking)` |
| draws each Cell with everything | `plan-board/design.js`, `verdictParts` | `` factGroup(`${key}/link`, "plan", referenceOf(`${key}/link/ref`, row.v… `` | left out |
| draws each Cell with nothing | `plan-board/design.js`, `gapParts` | `` ?? Text({ key: `${key}/text`, text: "Not yet written." }) `` | left out |
| draws a unit's Cells | `plan-board/design.js`, `nameParts` | `` issue === undefined ? undefined : issueChip(`${key}/issue`, issue, re… `` | left out |
| draws a tracking board's Row that is no unit | `plan-board/design.js`, `dumpCaption` | `!model.tracking \|\| row.unit === undefined` | `!model.tracking` |
| marks what each Cell shows | `plan-board/design.js`, `cellMarks` | `tone: RESEARCH_STATES[research].tone` | left out |
| marks a unit by its own run, and one that is being filed | `plan-board/design.js`, `cellMarks` | `"name"` | `"namex"` |
| explains what the Rows drew | `plan-board/design.js`, `LEGENDS` | `"options"` | `"optionsx"` |
| draws a Row that is left as it is, and one with two options taken | `plan-board/design.js`, `verdictParts` | `kind === "leave" ? "leave as is" : "build"` | `"build"` |
| draws an issue board's Row as no unit | `plan-board/design.js`, `dumpCaption` | `!model.tracking \|\| row.unit === undefined` | `row.unit === undefined` |

**`component/boards/plan-board/header.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| names the board and links its issue | `plan-board/header.js`, `headerOf` | `titleLine("header/title", { number: model.issue, title: model.title }…` | left out |
| draws each fact with what it has to say | `plan-board/header.js`, `builtFact` | `` `PR #${pr}` `` | `` `xPR #${pr}` `` |
| says what a fact lacks | `plan-board/header.js`, `builtFact` | `"— · closed, no merge of its own"` | `"— · closed, no merge of its ownx"` |
| draws a tracking board's chain | `plan-board/header.js`, `chainGroup` | `chainSteps("header/chain/bar", board, nameIn)` | left out |

**`component/boards/plan-board/history.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| finishes the steps before the one the run is at | `plan-board/history.js`, `finishedOf` | `0` | `1` |
| shows a step's visits, or reads it back | `plan-board/history.js`, `finishedOf` | `1` | `2` |
| identifies a visit | `plan-board/history.js`, `identitiesOf` | `` ?? (end === undefined ? undefined : `to-${end}`) `` | left out |
| reads back each step from what the board holds | `plan-board/history.js`, `keptOf` | `"boards"` | `"boardsx"` |
| reads the stages the trail tells | `plan-board/history.js`, `againStage` | `"todo"` | `"todox"` |
| reads the questions the trail names | `plan-board/history.js`, `questionsInTrail` | `"returned"` | `"returnedx"` |
| names and sums up each visit | `plan-board/history.js`, `visitName` | `+` | `-` |
| gives each visit its identity and its verdict | `plan-board/history.js`, `visitedOf` | `...(verdict === undefined ? {} : { verdict })` | left out |

**`component/boards/plan-board/inspector.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| orders the entries | `plan-board/inspector.js`, `sectionEntry` | `text: notCopiedWords(citations, anchor)` | left out |
| draws a Row's entry with everything | `plan-board/inspector.js`, `stepsPart` | `` proseGroup(`${at}/line/what`, what, board.place) `` | left out |
| draws a Row's entry with nothing | `plan-board/inspector.js`, `gapColumn` | `?? "the baseline"` | left out |
| draws an option's entry | `plan-board/inspector.js`, `optionEntry` | `` rowName(`${key}/line/row`, row, board) `` | left out |
| draws a section's entry | `plan-board/inspector.js`, `sectionsOf` | `"Verdict"` | `"Verdictx"` |
| says what a section's entry does not know | `plan-board/inspector.js`, `notCopiedWords` | `!citations.some(({ statement }) => sectionLabel(statement).guessed)` | `citations.some(({ statement }) => sectionLabel(statement).guessed)` |
| draws a unit's part | `plan-board/inspector.js`, `unitParts` | `` `${key}/dump` `` | `` `x${key}/dump` `` |
| draws a file tree as a Group of its own | `plan-board/inspector.js`, `treeOf` | `` `${parent}/${level}/${keyPart(name)}` `` | `` `x${parent}/${level}/${keyPart(name)}` `` |
| draws what a unit waits on, what it holds up and what it is known by | `plan-board/inspector.js`, `dependenciesOf` | `state === "dropped" ? "dropped" : "blocking"` | `"blocking"` |
| says a unit's report once, and of its dump what is recorded | `plan-board/inspector.js`, `unitRun` | `standing.kind === "halted" && run.waitingOn === undefined` | `run.waitingOn === undefined` |

**`component/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| is a frozen kind of one schema | `plan-board/kind.js`, `planBoard` | `"plan-board/1"` | `"plan-board/1x"` |
| makes a valid document of the smallest board | `plan-board/kind.js`, `makeTree` | `"footer/columns"` | `"footer/columnsx"` |
| makes a tracking board and a roadmap with no unit | `plan-board/kind.js`, `makeTree` | `designTab(board)` | left out |
| explains the systems' colours | `plan-board/kind.js`, `makeTree` | `"archived"` | `"archivedx"` |
| reads the first document alone | `reading.js`, `readFirst` | `documents[0]` | `documents.at(-1)` |
| gives the problems and no tree | `plan-board/kind.js`, `makeTree` | `!read.success` | `!(!read.success)` |

**`component/boards/plan-board/legends.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| sees a look in each form of a Pill's text | `plan-board/legends.js`, `GOES_ON` | `" · "` | `" · x"` |
| writes the entries of a run, its points and its research | `plan-board/legends.js`, `CARD_TONES` | `"warning"` | `"warningx"` |
| writes the entries of the stages, the options and the states | `plan-board/legends.js`, `optionEntries` | `"Pill"` | `"Pillx"` |
| writes the entries of the kinds, the runs, the reviews and the dependencies | `plan-board/legends.js`, `kindEntries` | `"Tag"` | `"Tagx"` |
| writes the entries of the marks and of the references | `plan-board/legends.js`, `workEntries` | `` boxEntry( `${key}/column-held`, { tone: "neutral", marks: marksOf( `` | left out |
| writes the Legends asked for, in their order | `plan-board/legends.js`, `legendsOf` | `` `${key}/${name}` `` | `` `x${key}/${name}` `` |
| passes over what has its Legend from the data | `plan-board/legends.js`, `FROM_DATA` | `/\/facts\/(?:depends\|holds)$/u` | `/(?!)/` |
| tells the looks of one display apart | `plan-board/states.js` | `waiting: { glyph: "?"` | `waiting: { glyph: "⏸"` |
| explains the Tracers | `plan-board/legends.js`, `tracerLegend` | `===` | `!==` |

**`component/boards/plan-board/read-run.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads each field of a run and of a visit | `plan-board/read-run.js`, `readResolved` | `!==` | `===` |
| takes a field left out as none | `plan-board/read-run.js`, `readRecon` | `?? NONE` | left out |
| refuses a value of another type or form | `plan-board/read-run.js`, `readResolved` | `typeof value === "boolean"` | `!(typeof value === "boolean")` |
| requires what names a thing | `plan-board/read-run.js`, `readQuestions` | `?? NONE` | left out |
| holds each entry once | `plan-board/read-run.js`, `byId` | `id === undefined` | `!(id === undefined)` |
| reads substages to 32 levels | `plan-board/read-run.js`, `substagesAt` | `` message: `must nest no deeper than ${MAX_LEVELS} levels` `` | left out |
| reads an issue's reference in its forms | `plan-board/read-run.js`, `namedIn` | `&&` | `\|\|` |

**`component/boards/plan-board/read.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads the smallest board | `plan-board/read.js`, `boardReader` | `?? NONE` | left out |
| reads each field of a board and of a Row | `plan-board/read.js`, `readStatement` | `paragraph: readText` | left out |
| takes the folder from the data, else from the slug | `plan-board/read.js`, `boardReader` | `"slug"` | `"slugx"` |
| reads the kind and the roadmap | `plan-board/read.js`, `boardReader` | `"tracking"` | `"trackingx"` |
| requires repo, issue and each thing's name | `plan-board/read.js`, `readRows` | `unit?.n === undefined` | `!(unit?.n === undefined)` |
| holds Rows, options, systems, a filed unit and a unit's number once | `plan-board/read.js`, `readRows` | `"on the board"` | `"on the boardx"` |
| reads the issues that landed together with one | `plan-board/read.js`, `readUnit` | `landedWith: landing.landedWith ?? NONE` | left out |
| reads a change's settled option in both forms | `plan-board/read.js`, `readSettles` | `isObject(value)` | `!(isObject(value))` |
| reads a dump with all its figures, else none | `plan-board/read.js`, `readDump` | `\|\|` | `&&` |
| reads a chain's figures in both halves, else none | `plan-board/read.js`, `readReading` | `landed === undefined \|\| total === undefined` | `landed === undefined` |
| reads past what it does not draw | `plan-board/read.js`, `readRow` | `"id"` | `"idx"` |
| reads the older forms | `plan-board/read.js`, `readLinks` | `?? NONE` | left out |
| refuses a fault in a unit's mirror at its place | `plan-board/read.js`, `readRow` | `"id"` | `"idx"` |
| gives every problem in the document's order | `reading.js`, `problemsOf` | `inDocumentOrder(document, problems)` | `problems.toReversed()` |

**`component/boards/plan-board/references.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws each form of reference | `plan-board/references.js`, `referenceOf` | `` `${key}/rest` `` | `` `x${key}/rest` `` |
| opens nothing outside the repository | `plan-board/references.js`, `referenceOf` | `===` | `!==` |
| reads a mirror's address from the unit's folder | `plan-board/references.js`, `unitReferences` | `address?.includes("/") === true` | `!(address?.includes("/") === true)` |
| keys a section | `plan-board/references.js`, `WHITE_SPACE` | `/\s/u` | `/(?!)/` |
| knows whose board an issue has | `plan-board/references.js`, `placeOf` | `model.parent` | left out |
| opens another repository's unit by its reading | `plan-board/references.js`, `boardElsewhere` | `page === undefined` | `!(page === undefined)` |
| keys a Row and an option | `plan-board/references.js`, `rowKey` | `?? {}` | left out |
| finds what a system's name opens | `plan-board/references.js`, `systemAction` | `links === undefined` | `!(links === undefined)` |
| nests files by their folders | `plan-board/references.js`, `HERE` | `/^(?:\.\/)+/u` | `/(?!)/` |

**`component/boards/plan-board/row-parts.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| names a Row's system | `plan-board/row-parts.js`, `systemLabel` | `?? "no system recorded"` | left out |
| shows a Row's state, and where it moved | `plan-board/row-parts.js`, `stateElement` | `` Text({ key: `${key}/to`, text: "→" }) `` | left out |
| labels a section by the first rule that holds | `plan-board/row-parts.js`, `headingLabel` | `""` | `"x"` |
| lists statements with their § Chips | `plan-board/row-parts.js`, `statementList` | `` text: `${index + 1}.` `` | left out |
| says a built Row in its statements, else in its summary | `plan-board/row-parts.js`, `builtWords` | `isUnderWay` | `true` |
| shows a unit's landing | `plan-board/row-parts.js`, `landingChips` | `href: commitUrl(repo, merge)` | left out |
| says what a unit's run or reading is | `plan-board/row-parts.js`, `needLine` | `", from"` | `", fromx"` |
| writes a dump in words | `plan-board/row-parts.js`, `dumpWords` | `dumps === 0` | `!(dumps === 0)` |
| draws an option as one line | `plan-board/row-parts.js`, `optionLine` | `` Text({ key: `${key}/name`, text: titleWords(option.name) ?? option.id… `` | left out |
| names a unit | `plan-board/row-parts.js`, `unitLine` | `issue === undefined` | `!(issue === undefined)` |
| says what a state means | `plan-board/row-parts.js`, `stateMeaning` | `===` | `!==` |

**`component/boards/plan-board/run-parts.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the scope of a unit at work | `plan-board/run-parts.js`, `unitScope` | `&&` | `\|\|` |
| draws questions and their count | `plan-board/run-parts.js`, `answerFact` | `` proseGroup(`${key}/text`, answer, place) `` | left out |
| draws a review's block | `plan-board/run-parts.js`, `reviewBlock` | `===` | `!==` |
| draws open points | `plan-board/run-parts.js`, `pointList` | `` `${counted(points.length, "open point")}${words}` `` | `` `x${counted(points.length, "open point")}${words}` `` |
| finds what a halt waits on | `plan-board/run-parts.js`, `waitingQuestions` | `"interview"` | `"interviewx"` |
| says what a run waits for | `plan-board/run-parts.js`, `waitLine` | `"warning"` | `"warningx"` |
| says nothing of a wait on a board that has landed or was stopped | `plan-board/standing.js`, `runStandingOf` | `!over && (` | `(` |
| says which issues landed together with one | `plan-board/run-parts.js`, `landedTogether` | `"landed together with"` | `"landed together withx"` |
| says a unit's run in a word | `plan-board/run-parts.js`, `runState` | `isWaiting` | `!(isWaiting)` |
| names a Row, and dates a fact, where the data does | `plan-board/run-parts.js`, `nameOfRow` | `unit === undefined ? row?.name : mirrored` | `row?.name` |

**`component/boards/plan-board/stages.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws a stage as a Disclosure that names it whole | `plan-board/stages.js`, `stageDisclosure` | `true` | `false` |
| closes every stage of a finished view | `plan-board/stages.js`, `stageDisclosure` | `state: "planned"` | left out |
| holds a stage's parts | `plan-board/stages.js`, `statusLine` | `` `${key}/finished` `` | `` `x${key}/finished` `` |
| says of a stage what its state allows | `plan-board/stages.js`, `touchWords` | `state === "current" ? "Touches" : "Will touch"` | `"Touches"` |
| says a stage's Rows' state once where they share it, whatever Row the board lacks | `plan-board/stages.js`, `rowsOf` | `others.length === 0 ? first : undefined` | `first` |
| draws a stage's substages by where they stand | `plan-board/stages.js`, `pathAtWork` | `...pathAtWork(first.steps)` | left out |
| names a unit's Rows from its mirror | `plan-board/stages.js`, `touchWords` | `"Touches"` | `"Touchesx"` |
| names a stage by its id where it has no name | `plan-board/stages.js`, `idWords` | `/[-_]+/gu` | `/(?!)/` |
| draws the plan and architecture stages | `plan-board/stages.js`, `planStageList` | `rounds.length === 0` | `!(rounds.length === 0)` |
| says that a round of a plan's stage was accepted | `plan-board/stages.js`, `resultLook` | `PLAN_STAGE_STATES.accepted` | `PLAN_STAGE_STATES["sent-back"]` |
| says of a plan's stage what its record allows | `plan-board/stages.js`, `planStageList` | `later.state === "done" \|\| later.state === "current"` | `later.state === "done"` |
| draws the stages of a fix and of the Document step | `plan-board/stages.js`, `roundsOf` | `ofPlan` | `!(ofPlan)` |
| draws nothing of no stage | `plan-board/stages.js` | `return stages.map` | an empty list given one stage to come |

**`component/boards/plan-board/standing.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| names how the board's head stands | `plan-board/standing.js`, `headOf` | `"landed"` | `"landedx"` |
| stands a waiting run where it resumes | `plan-board/standing.js`, `WAITING` | `"escalated"` | `"escalatedx"` |
| sees verdicts being written | `plan-board/standing.js`, `standingOf` | `!over` | `over` |
| lists what is at work, a foundation's columns among it | `plan-board/standing.js`, `columnsToFill` | `...(foundation.considered && rows.every(({ options }) => options.leng…` | left out |
| names the unit up next or says why none | `plan-board/standing.js`, `standingOf` | `&&` | `\|\|` |
| names the branch until it is merged | `plan-board/standing.js`, `hasPlanLanded` | `standing.landed \|\| !tracking` | `!(standing.landed \|\| !tracking)` |
| reads a unit's mirror's run | `plan-board/standing.js`, `runStandingOf` | `step === undefined` | `!(step === undefined)` |
| shows the review running now | `plan-board/standing.js`, `reviewsShown` | `!isRefused(last)` | `isRefused(last)` |
| shows the last review the run may have while it runs | `plan-board/standing.js`, `reviewsShown` | `pass <= most` | `pass < most` |
| shows a fix in place under way while the run waits to go back to it | `plan-board/standing.js`, `reviewsShown` | `stepAt(run) === "remediation"` | at `escalated`, and at `last`, not read |
| holds no run that is over | `plan-board/standing.js`, `runStandingOf` | `!over && (` | `(` |
| finds a review's route | `plan-board/standing.js`, `routeOf` | `===` | `!==` |
| gives each Row its state | `plan-board/standing.js`, `ADAPTATIONS` | `"deviated"` | `"deviatedx"` |
| reads a verdict, what is left and what is settled | `plan-board/standing.js`, `isLeftForLater` | `...SETTLED` | left out |
| knows what is at work | `plan-board/standing.js`, `mirrorOf` | `standing.tracking && isAtWork(row, standing)` | `!(standing.tracking && isAtWork(row, standing))` |
| knows a unit at work from elsewhere | `plan-board/standing.js`, `isUnitAtWork` | `&&` | `\|\|` |
| finds the unit a reference names | `plan-board/standing.js`, `nameOfUnit` | `unit === undefined` | `!(unit === undefined)` |
| keeps the blockers not landed, each once | `plan-board/standing.js`, `LANDED` | `...ADAPTATIONS` | left out |
| holds a roadmap's unit back | `plan-board/standing.js`, `heldBy` | `!isWaiting` | `isWaiting` |
| gives the least advanced research of a Row | `plan-board/standing.js`, `researchOf` | `standing.landed \|\| standing.stopped` | `!(standing.landed \|\| standing.stopped)` |

**`component/boards/plan-board/states.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| shows each state with its glyph, its word, its tone and its meaning | `plan-board/states.js`, `RESEARCH_STATES` | `"warning"` | `"warningx"` |
| gives an option the look of its verdict or of what settled it | `plan-board/states.js`, `optionLook` | `?? "declined"` | left out |
| gives a stage its look while its step runs and after | `plan-board/states.js`, `stageLook` | `state === "done"` | `!(state === "done")` |
| gives a plan stage its look | `plan-board/states.js`, `planStageLook` | `===` | `!==` |
| says whether a reading is going | `plan-board/states.js`, `BEFORE_UNITS` | `"merge"` | `"mergex"` |
| says where a unit read elsewhere stands | `plan-board/states.js`, `GOING` | `"escalated"` | `"escalatedx"` |
| keeps the looks of one display apart | `plan-board/states.js`, `STAGE_STATES` | `"in-progress"` | `"in-progressx"` |

**`component/boards/plan-board/step-bodies.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the body of the running steps before the plan | `plan-board/step-bodies.js`, `researchBody` | `"question"` | `"questionx"` |
| draws the body of the running architecture and plan | `plan-board/step-bodies.js`, `verdictLines` | `-` | `+` |
| says what a plan is passed again for | `plan-board/step-bodies.js`, `planBar` | `state === "writing"` | `!(state === "writing")` |
| draws the body of the running build and reviews | `plan-board/step-bodies.js`, `fixBody` | `words === undefined` | `!(words === undefined)` |
| draws the body of the running landing | `plan-board/step-bodies.js`, `documentBody` | `"then the Document commit that carries them."` | `"then the Document commit that carries them.x"` |
| names the review with the highest number as the last, whatever the order of the data | `plan-board/step-bodies.js`, `documentBody` | `reviewsInOrder(run)` | `run.qa` |
| draws the smallest record of a running review, fix and landing | `plan-board/step-bodies.js`, `reviewBody` | `run.qaMax === undefined ? "" :` | left out |
| draws the smallest record of a finished fix, landing and merge | `plan-board/step-bodies.js`, `FINISHED` | `route === undefined ? undefined :` | left out |
| draws the body of a step the board does not know | `plan-board/step-bodies.js`, `runningBody` | `text: "Nothing recorded for this step."` | left out |
| draws the body of each finished step | `plan-board/step-bodies.js`, `FINISHED` | `` said(`${key}/words`, isAccepted ? undefined : "The plan was not accep… `` | left out |
| says how a landing went | `plan-board/step-bodies.js`, `landedWords` | `===` | `!==` |
| counts the questions that are back, and says when nothing was to be researched | `plan-board/step-bodies.js`, `researchBody` | `isComplete ? " · research complete" : ""` | `""` |
| reads the research phase from the questions where none is named | `plan-board/step-bodies.js`, `researchBody` | `status: statusOf(index)` | left out |
| says the stages a fix takes while none is recorded | `plan-board/step-bodies.js`, `expectedStages` | `` `${reviewName(pass === undefined ? undefined : pass + 1)}${limit}` `` | `` `x${reviewName(pass === undefined ? undefined : pass + 1)}${limit}` `` |
| counts the units filed and with a board | `plan-board/step-bodies.js`, `unitsProgress` | `"boards"` | `"boardsx"` |

**`component/boards/plan-board/step-panel.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| heads the first Tab with where the run is | `plan-board/step-panel.js`, `nowWords` | `""` | `"x"` |
| gives one Tab per finished step in the StepBar's order | `plan-board/step-panel.js`, `stepTabs` | `` `${base}/steps` `` | `` `x${base}/steps` `` |
| draws one visit open with no head, more as Disclosures | `plan-board/step-panel.js`, `visitsOf` | `"Quality Review"` | `"Quality Reviewx"` |
| reads a step back | `plan-board/step-panel.js`, `recordedQuestions` | `` text: `${counted(questions.length, "question")} in the trail` `` | left out |
| reads a step of the units back | `plan-board/step-panel.js`, `recordedStages` | `"architecture"` | `"architecturex"` |
| says how a visit ended | `plan-board/step-panel.js`, `visitFacts` | `"by"` | `"byx"` |
| draws the parts of a visit | `plan-board/step-panel.js`, `visitParts` | `` `${key}/detail` `` | `` `x${key}/detail` `` |
| draws the parts of the first Tab | `plan-board/step-panel.js`, `nowTab` | `` `${key}/body` `` | `` `x${key}/body` `` |
| draws the facts a step has of its own | `plan-board/step-panel.js`, `nowFacts` | `` branch === undefined ? undefined : CodeLabel({ key: `${key}/branch/co… `` | left out |
| draws how the board landed | `plan-board/step-panel.js`, `landingFacts` | `standing.closed` | `!(standing.closed)` |
| draws no Tabs for a cancelled or unstarted run | `plan-board/step-panel.js`, `stepTabs` | `===` | `!==` |
| says what follows a step | `plan-board/step-panel.js`, `nowFacts` | `context.route === undefined ? {} : { route: context.route }` | `{}` |

**`component/boards/plan-board/steps.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| orders a run's steps, its own where it gives any | `plan-board/steps.js`, `STEP_ORDER` | `"branch"` | `"branchx"` |
| gives each step its kind of work | `plan-board/steps.js`, `FAMILIES` | `"landing"` | `"landingx"` |
| names a fix step by its route and its review | `plan-board/steps.js`, `stepTitle` | `step === "remediation"` | `!(step === "remediation")` |
| says a known route in words | `plan-board/steps.js`, `ROUTES` | `"a Correction, then the next review"` | `"a Correction, then the next reviewx"` |
| finds the step of each event | `plan-board/steps.js`, `EVENT_STEPS` | `"sizing"` | `"sizingx"` |
| says where a point was raised | `plan-board/steps.js`, `RAISED_IN_STAGE` | `/^implementation-stage(?:\s+(\S+))?$/iu` | `/(?!)/` |
| says what comes next | `plan-board/steps.js`, `nextStepWords` | `"the branch"` | `"the branchx"` |
| finds the step of a line of the trail | `plan-board/steps.js`, `STOPPED_WORDS` | `["qa", "qa"]` | left out |
| moves a step a board does not have | `plan-board/steps.js`, `stepOfTrail` | `"research"` | `"researchx"` |

**`component/boards/plan-board/tiles.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the five Tiles in their order | `plan-board/tiles.js`, `kpiTiles` | `?? {}` | left out |
| counts Rows and their groups | `plan-board/tiles.js`, `rowsTile` | `===` | `!==` |
| counts options by verdict and by what settled them | `plan-board/tiles.js`, `optionsTile` | `===` | `!==` |
| counts verdicts | `plan-board/tiles.js`, `verdictsTile` | `"none written yet"` | `"none written yetx"` |
| counts what is built | `plan-board/tiles.js`, `builtTile` | `!isLeftForLater(row, standing)` | `isLeftForLater(row, standing)` |
| counts reviews | `plan-board/tiles.js`, `SLOTS` | `3` | `4` |
| shows a review that runs, that has no verdict and that is fixed in place | `plan-board/tiles.js`, `reviewsTile` | `` `, ${IN_PLACE[inPlace].words}` `` | `` `x, ${IN_PLACE[inPlace].words}` `` |
| marks each Tile with its Tracer or says why none | `plan-board/tiles.js`, `kpiTiles` | `===` | `!==` |

**`component/boards/plan-board/timeline-tab.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the Tab's parts | `plan-board/timeline-tab.js`, `stepsNamed` | `...new Set(visits.map(({ step }) => step))` | left out |
| draws the Tab of a board with no step | `plan-board/timeline-tab.js`, `wordsUsed` | `""` | `"x"` |
| sums each kind of work, a fix by its route | `plan-board/timeline-tab.js`, `timelineTile` | `spans.filter(({ family }) => family === kind)` | `spans` |
| notes what is not summed and what is approximate | `plan-board/timeline-tab.js`, `noteOf` | `` end?.clamped === true ? `${label}'s end` : undefined `` | left out |
| draws a line per visit and explains its words | `plan-board/timeline-tab.js`, `boundOf` | `"merged"` | `"mergedx"` |

**`component/boards/plan-board/timeline.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| takes a recorded visit's bounds | `plan-board/timeline.js`, `readBackVisit` | `!isHeld && [trail, milestones, interview, questions, stages].every(({…` | `!(!isHeld && [trail, milestones, interview, questions, stages].every(…` |
| reads back a step with no visit | `plan-board/timeline.js`, `readBackVisits` | `...slots.filter(({ slot }) => slot === index).map(({ visit: before })…` | left out |
| runs the visit under way to the last update | `plan-board/timeline.js`, `visitUnderWay` | `"now"` | `"nowx"` |
| ends a waiting visit at its question | `plan-board/timeline.js`, `contextOf` | `!==` | `===` |
| draws the visit a wait cut short though an earlier wait ended as this one began | `plan-board/timeline.js`, `visitUnderWay` | `outages.some` | the waits that ended read too |
| numbers the review under way after those with a verdict it knows | `plan-board/timeline.js`, `visitUnderWay` | `verdictIn(review, false)` | `review.verdict` |
| names the fix under way by the review it answers | `plan-board/timeline.js`, `visitUnderWay` | `fix?.pass` | `undefined` |
| ends the visit under way at the last update, whatever merge the board names | `plan-board/timeline.js`, `endAtMerge` | `isLive \|\|` | left out |
| ends a landed run, and a stopped one, at its merge | `plan-board/timeline.js`, `endAtMerge` | `&&` | `\|\|` |
| takes a neighbour's bound, across a wait and an outage | `plan-board/timeline.js`, `handedOn` | `0` | `1` |
| starts a visit once the wait that began at the end before it is over | `plan-board/timeline.js`, `handedOn` | `gaps.find(({ since }) => since === at)?.ended ?? at` | `at` |
| fills an approximate bound, and clamps one past a recorded time | `plan-board/timeline.js`, `timeVisits` | `"approx"` | `"approxx"` |
| holds an approximate bound between the times of its own stretch alone | `plan-board/timeline.js`, `approximateBounds` | `2 * heads.lastIndexOf(true, own)` | `0` |
| says a step was under way by its first commit | `plan-board/timeline.js`, `firstCommits` | `!isAlone` | `isAlone` |
| takes no first commit for a step of several visits | `plan-board/timeline.js`, `firstCommits` | `!isAlone \|\|` | left out |
| takes no first commit from after the visit's end | `plan-board/timeline.js`, `firstCommits` | `&& (end === undefined \|\| at <= end.at)` | left out |
| puts a first commit in the place of a later approximate start alone | `plan-board/timeline.js`, `firstCommits` | `start.how === "approx" &&` | left out |
| names each visit | `plan-board/timeline.js`, `nameVisits` | `"remediation"` | `"remediationx"` |
| gives no time for bounds out of order | `plan-board/timeline.js`, `timeVisits` | `!==` | `===` |
| shades a family's steps in their order | `plan-board/timeline.js`, `timeVisits` | `-` | `+` |
| traces each Tile to its steps | `plan-board/timeline.js`, `tracingsOf` | `part === undefined` | `!(part === undefined)` |
| writes a time in words | `plan-board/timeline.js`, `timedWords` | `" so far"` | `" so farx"` |

**`component/boards/plan-board/wip.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the parts of an issue board's Panel | `plan-board/wip.js`, `wipPanel` | `waitLine("wip/wait", scope.run, scope.standing, place)` | left out |
| names a fix step bare in the StepBar and Closed on a closed board | `plan-board/wip.js`, `headLine` | `` `${key}/step` `` | `` `x${key}/step` `` |
| draws the facts of a run | `plan-board/wip.js`, `ownFacts` | `` reviewsFact(`${key}/reviews`, scope) `` | left out |
| draws a tracking board's Cards in their order | `plan-board/wip.js`, `unitCard` | `stepTabs(scope)` | left out |
| names a unit by what it has, and draws no Card of a Row that is none | `plan-board/wip.js`, `phaseCard` | `titleWords(row.name) ?? row.unit?.slug` | `titleWords(row.name)` |
| draws the facts of a unit while it has not landed | `plan-board/wip.js`, `unitCard` | `` reviewsFact(`${facts}/reviews`, scope) `` | left out |
| says how far the chain is | `plan-board/wip.js`, `phaseCard` | `"complete"` | `"completex"` |
| draws the Card up next where no mirror is drawn | `plan-board/wip.js`, `nextCard` | `"Not started: it starts once its blockers have landed."` | `"Not started: it starts once its blockers have landed.x"` |
| draws what waits, the tracking issue's first | `plan-board/wip.js`, `waitingGroup` | `"its run "` | `"its run x"` |
| draws no wait on a board that has landed | `plan-board/standing.js`, `runStandingOf` | `!over && (` | `(` |
| says that an escalated run waits | `plan-board/wip.js`, `phaseCard` | `` cardWait(`${base}/wait`, scope) `` | left out |
| says an unmirrored unit and a cancelled run | `plan-board/wip.js`, `unitCard` | `"Its run is not mirrored here: its board is not in this tree yet."` | `"Its run is not mirrored here: its board is not in this tree yet.x"` |
| says what the StepBars' looks mean | `plan-board/wip.js`, `notesOf` | `"units"` | `"unitsx"` |
| explains what it drew, and gives no key twice | `plan-board/wip.js`, `wipPanel` | `===` | `!==` |

**`deterministic/boards/dependencies.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `dependencies.js`, `blockersOf` | `` `${key}/${identityIn(blocker, place.repo)}` `` | `` `x${key}/${identityIn(blocker, place.repo)}` `` |

**`deterministic/boards/looks.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `looks.js`, `known` | `name !== undefined && Object.hasOwn(looks, name)` | `!(name !== undefined && Object.hasOwn(looks, name))` |

**`deterministic/boards/progress.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `progress.js`, `unitWords` | `words !== undefined` | `!(words !== undefined)` |

**`deterministic/boards/reading.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads issues, names and plain values alike each time, with another between, and changes nothing in them | `reading.js`, `namedOf` | `!==` | `===` |

**`deterministic/boards/reviews.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `reviews.js`, `VERDICTS` | `"✓"` | `"✓x"` |

**`deterministic/boards/systems.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `systems.js`, `systemEntries` | `` `${key}/${tone}` `` | `` `x${key}/${tone}` `` |

**`deterministic/boards/tiles.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `tiles.js`, `tileOf` | `` `tile/${name}` `` | `` `xtile/${name}` `` |

**`deterministic/boards/visits.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same result for the same arguments, with other calls between, and leaves them as they were | `visits.js`, `visitIdentity` | `` `${step}/${formatStamp(from)}` `` | `` `x${step}/${formatStamp(from)}` `` |

**`gating/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | the expected document of board 1 | `"Work in progress"` | `"Work in hand"` |
| refuses no document, another schema, a field at fault and substages nested too deep | `plan-board/read-run.js` | `level > MAX_LEVELS` | `level > MAX_LEVELS + 1` |
| has each expected document valid and in the writer's form | the expected document of board 1 | a Tab with no `tone` | `"tone": "neutral"` |
| names every board it opens by a document key | the expected document of board 1 | a board's key | a key with `..` |
| opens no file outside the board's repository | the expected document of board 1 | a file's path | `../` before it |
| shows every state its tables hold in one expected document or another | `plan-board/states.js` | `"minor findings only"` | `"few findings"` |
| explains in a Legend each look a display draws, and no other | the expected document of board 1 | `✓ done, a stage finished` | `✓ finished, a stage finished` |
| has an entry of the inspector for each key it chooses, and chooses each entry | the expected document of board 1 | a key a `select` holds | `x` after it |

**`deterministic/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the expected document of `<key>`, byte for byte, each time | the expected document of board 1 | `"Work in progress"` | `"Work in hand"` |
| gives the expected document of `<key>` from frozen data, and from data with its fields reversed | the expected document of board 1 | `"Work in progress"` | `"Work in hand"` |
| keeps every key when a list gains an entry, and when the run goes on | `plan-board/timeline.js` | `identities.at(-1) ?? "running"` | `"running"` |

**`nonfunctional/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives a valid document or problems for data damaged at any place | `plan-board/read.js` | `links.boards ?? NONE` | `links.boards` |
| makes an issue board of 200 Rows in a stated time | the test file | `LIMIT = 30_000` | `LIMIT = 0` |
| makes a tracking board of 100 units in a stated time | the test file | `LIMIT = 30_000` | `LIMIT = 0` |
| makes a run of 1,000 visits in a stated time | the test file | `LIMIT = 30_000` | `LIMIT = 0` |
| makes wide and deep substages in a stated time | the test file | `LIMIT = 30_000` | `LIMIT = 0` |

**`e2e/boards/plan-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| makes a fixture board's document through the package's name, and the command draws it | the test file | `"A unit at its second fix"` | `"A unit at its third fix"` |

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D1 to
D3 are what the modules give one another, what three functions take, and the types; D4 is what some data makes where the
plan does not say; D5 to D10 are the rules of where a run stands, of its times, and of what a unit and a merge are
called; D11 is an entry of a Legend and D12 the comments; D13 to D16 are the tests; D17 is where a repository's name is
compared.

### D1. Names the modules give one another

- **Plan:** [File-by-file changes](plan.md#file-by-file-changes), the exports and the imports of each module, by which a
  module "may export a further name to its neighbours where the build needs it" and the order the imports give "holds no
  circle".
- **Built:** every name the plan gives, and twenty more in eight modules, none of which the package's entry point
  exports:

  | Module | Exported beside the plan's list | What it gives | Taken by |
  |---|---|---|---|
  | `src/boards/systems.js` | `systemNames` | the names each colour stands for | `tiles.js`, for the bar of the Rows |
  | `states.js` | `isAnswered` | whether a question is answered | `run-parts.js`, `history.js` |
  | | `researchState` | the state of a research question | `standing.js`, `step-bodies.js` |
  | | `isReturned` | whether a research question's findings are back | `wip.js`, `step-bodies.js` |
  | `read-run.js` | `readMilestones`, `readTrail` | the readers of the two lists that a board and a step read back both hold | `read.js` |
  | `references.js` | `isCommit` | whether a text has the form of a commit's hash ([D10](#d10-a-merge-that-is-no-commits-hash)) | `header.js`, `step-panel.js`, `row-parts.js`, `inspector.js` |
  | `standing.js` | `columnsToFill` | the columns a foundation has still to fill | `design.js` |
  | | `reviewsInOrder` | the reviews a run records, in the order of their numbers | `step-bodies.js` |
  | | `isLandedState` | whether a state says that a unit has landed | `chain.js`, `design.js`, `inspector.js`, `tiles.js`, `wip.js` |
  | | `groupsOf` | the Rows by their groups, in the order the Tab Design draws them | `design.js`, `tiles.js` |
  | | `nameOfUnit` | what names a unit | `chain.js`, `inspector.js` |
  | | `unitsNamed` | the units that some references name, each once | `inspector.js` |
  | `stages.js` | `knownPlanStages` | the plan or the architecture stages the kind knows | `step-panel.js`, `step-bodies.js` |
  | | `planStageName` | the name of such a stage | `step-bodies.js` |
  | `run-parts.js` | `ownScope` | the scope of the board's own run | `wip.js`, and `models.js` of the tests |
  | | `momentFact` | a fact that is a moment | `wip.js`, `step-panel.js`, `inspector.js`, `stages.js`, `step-bodies.js` |
  | | `nameOfRow` | what a Row that a run names is called | `stages.js`, `step-bodies.js` |
  | | `workMarks` | the mark of what a run has at work | `design.js`, `stages.js`, `step-bodies.js` |
  | `row-parts.js` | `builtWords` | what was built of a Row, in words | `design.js`, `inspector.js` |

  Twelve modules of the kind import a neighbour that their list does not name, or do without one that it does. There is
  still no circle, and the kind imports nothing from `runs/` or from either work board.
- **Why:** each is one rule, one word or one part that several displays apply, and one function for each keeps them
  alike.
- **The plan's basis:** the functions behind the package's entry point are none of the surfaces that
  [§9](../architecture.md#9-extension-and-stability) promises.

### D2. What three shared functions take

- **Plan:** [What moves up from the boards of runs](plan.md#what-moves-up-from-the-boards-of-runs), by which `tileOf`
  takes `(name, text, figure, note, more?)`; and the entries for
  [`src/boards/parts.js`](plan.md#srcboardspartsjs-changed) and
  [`src/boards/reading.js`](plan.md#srcboardsreadingjs-changed), which name no change to `proseGroup` or to `made`.
- **Built:** `tileOf` takes a Tile's marks last. `proseGroup` takes a text role last, which the words of its sentence
  then have. `made` types its `make` as one that may give `undefined`, which leaves the value out; it behaves as before.
- **Why:** a Tile of the issue board carries its Tracer, which is a mark. The brief of a stage is a sentence with code
  and references in the role `caption` ([The stages a step draws](plan.md#the-stages-a-step-draws)), and the function
  gave its words no role. The new readers leave out an entry with no `text` in that way.
- **The plan's basis:** as D1's ([§9](../architecture.md#9-extension-and-stability)).

### D3. Types that differ from the plan's

- **Plan:** [`src/boards/types.js`](plan.md#srcboardstypesjs-new), which "imports `Moment` from `reading.js`"; and the
  kind's [`types.js`](plan.md#typesjs), where `Standing` has neither `tracking` nor `stages` and the `date` of a
  `RunReview` is a string.
- **Built:** no such import. `Standing` holds `tracking`, whether the issue has units, and `stages`, those of its run.
  The `date` of a `RunReview` is a `Moment`.
- **Why:** none of the nine shared types holds a moment. `rowState` and `mirrorOf` take a `Standing` alone, and their
  rules ask for both fields. [The data read](plan.md#the-data-read) reads the `date` of a review as a moment, like every
  other date of a run; of the plan's two statements the build takes that one.
- **The plan's basis:** a kind reads its data into a checked model
  ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D4. What some data makes

- **Plan:** [The data read](plan.md#the-data-read), [Where the board stands](plan.md#where-the-board-stands), [The
  header](plan.md#the-header), [The WIP Panel](plan.md#the-wip-panel), [Finished steps, and a step read back from the
  history](plan.md#finished-steps-and-a-step-read-back-from-the-history), [The KPI Tiles](plan.md#the-kpi-tiles) and
  [The inspector](plan.md#the-inspector), which do not say what the data of this table makes.
- **Built, and why:**

  | The data | What it makes | Why |
  |---|---|---|
  | a `slug` that makes no folder, such as `../x`, with no `folder` given | a `field-form` at `/slug` | The footer would otherwise name no file of the repository. The plan names the fault for `folder` alone |
  | one alone of a pair of counts: `units`, `verdicts`, the `chain` of a reading | the pair is left out | The types require both |
  | a list of substages one level too deep that holds no entry | no fault | It nests nothing |
  | a day with no time among the moments that tell when a step read back ended | it counts from the start of its day | A time of that day is then the later one |
  | an `asBuilt` with no branch, no sha, no date and no pull request | `—` in the header | A `baseline` with none of its three makes the same |
  | a tracking board that has landed into a branch, its `asBuilt.into` | the Card of its own phase says `Landed into <branch>`, as the Panel of an issue board does | One function draws the head line of both, and the words are as true of a tracking issue. The plan names an issue board alone |
  | an ABI dump that names no merge | its words without `read at its merge` | There is no merge to name |
  | a board whose `status` is `abandoned` and whose run has another step than `cancelled` | its run is drawn as a cancelled one | The plan calls such a board stopped, and gives the kind `cancelled` by the status for a unit's mirror alone |
  | a `qaMax` of 0 | no limit: the review under way is added whatever its number, and the Tile of the reviews names no most and has three slots, as where the run gives none | The boards of runs read a 0 so. Three texts write the 0 all the same ([known gaps](consequences.md#7-known-gaps)) |
- **The plan's basis:** the port of what the template reads and derives, from the data the skill's writers leave
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D5. A run that is over waits for nothing

- **Plan:** [Where the board stands](plan.md#where-the-board-stands), the table of `RunStanding`: `kind` is `halted` or
  `escalated` by the run's step, and `held` is "halted or escalated", with no word of a run that is over.
- **Built:** where `over` is true, `runStandingOf` gives neither `halted` nor `escalated` as the `kind`, and `held` is
  false.
- **Why:** the board's own `held` asks, in the same section, for a board "not landed or stopped". A board that has
  landed, whose file still has `halted` as its step, would otherwise draw its run as one that waits.
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D6. Where a run that waits stands, for its reviews

- **Plan:** [Where the board stands](plan.md#where-the-board-stands), "The reviews a run shows": the last review is
  `fixing` while the run is at `remediation` "or waits to resume there"; a review under way has the number that the
  current stage of the fix names, or at the step `qa` the next one, and there is "at any other step none".
- **Built:** `reviewsShown` reads the two by different steps. `fixing` goes by the step the run stands at: for a halted
  and for an escalated run its `resume`, else its `last`, the plan's one rule for a run that waits. A review under way
  goes by the run's own step: a run that waits adds none, whatever a stage of its fix names, neither to the facts of the
  WIP Panel nor to the Tile. The first Tab of a run that waits at its Quality Review says `Quality Review <n> running`
  all the same, as [its table](plan.md#what-each-steps-record-holds) has it for the step the run stands at.
- **Why:** nothing runs while a run waits, and the findings that a fix was answering are still being fixed when the run
  goes on.
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D7. The number of the review under way

- **Plan:** [The rule of times](plan.md#the-rule-of-times), step 4: a visit under way at `qa` has "the highest number of
  a review recorded with a verdict that is not `running`, plus 1, or 1".
- **Built:** a review with no verdict, or with one the board does not know, counts as running there too.
- **Why:** the shared `verdictIn` reads such a review so for every other display, and a board then gives the review
  under way one number throughout.
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D8. The route a visit to a fix keeps

- **Plan:** [The rule of times](plan.md#the-rule-of-times), step 9, which finds the route of a visit to `remediation`
  for its name alone: the visit's own, else that of the review it answers, else the run's.
- **Built:** the visit that `nameVisits` gives has that route as its own.
- **Why:** the Tracer's words and the Legend of the kinds of work name a fix by the route of its visits. They then name
  it as the visit's own line does.
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D9. How a unit that holds another up is named

- **Plan:** [A tracking board: its chain and its Cards](plan.md#a-tracking-board-its-chain-and-its-cards), `heldBy`: a
  need gives "the unit's name, `unit <n>` or its Chip", and `comes after` "each unit's name".
- **Built:** both by the rule the plan has for every name of a unit, `nameOf` of
  [`src/boards/dependencies.js`](plan.md#srcboardsdependenciesjs-new): the Chip of its issue, or its slug where it has
  no issue. `needs[].from` is an issue's reference alone, so a need names its unit by a Chip, and a unit's number there
  is a `field-form`. `after` may name a unit by its number, and one with no issue reads there as its slug. The words
  `unit <n>` arise in neither: a number that is no unit of the board is left out of `after`.
- **Why:** a unit has one name on the whole board.
- **The plan's basis:** as D4's ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D10. A merge that is no commit's hash

- **Plan:** [The Tabs under the StepBar](plan.md#the-tabs-under-the-stepbar), the landing's fact `merge`, "CodeLabel the
  sha, opening the commit"; and [The inspector](plan.md#the-inspector), the row `/dump`, "a CodeLabel of the merge's sha
  that opens the commit". Neither says what another text makes.
- **Built:** a text that has not the form of a hash, such as a branch's name, is written as it stands and opens nothing.
  `isCommit` of `references.js`, 7 to 40 characters of `0-9a-f`, is the one condition there, and in the two places where
  the plan asks for that form itself: the header's `baseline`, and the Chip of a unit's merge in [The Tab
  Design](plan.md#the-tab-design).
- **Why:** a link made of such a text leads to no commit.
- **The plan's basis:** an element carries at most one action, one of a closed list
  ([§6.1](../architecture.md#61-the-contract-contract)): a text that opens nothing carries none.

### D11. The words on a review's counted findings

- **Plan:** [The Legends and the footer](plan.md#the-legends-and-the-footer), the Legend `reviews`: "then the caption
  `FINDINGS_WORDS`".
- **Built:** an entry of words alone, the last of that Legend.
- **Why:** every child of a Legend is an entry, and by the same section one of words alone is an entry "with no sample".
- **The plan's basis:** the elements of the contract ([§6.1](../architecture.md#61-the-contract-contract)).

### D12. Comments

- **Plan:** [The documents](plan.md#the-documents), by which the comment of `src/kinds/shipped.js` changes "in the same
  way" as that of `src/index.js`, which counts the kinds; [File-by-file changes](plan.md#file-by-file-changes), which
  names the edits of each file; and [gating](plan.md#gating), by which `gating/boards/work-board/kind.test.js` "changes
  its import paths alone".
- **Built:** the comment of `shipped.js` names the three kinds without counting them, as it named the two. Comments of
  `links.js`, of `org-work-board/context.js` and of `clock.js`, `context.js`, `inspector.js`, `row.js`, `states.js`,
  `tiles.js` and `tree.js` in `runs/` are worded anew beyond those edits, and so are comments in five test files that
  otherwise change their import lines alone, that gating file among them. No code changes with them.
- **Why:** a comment gives every case of what it documents, and a count of the kinds in the registry's own comment goes
  stale with each kind.
- **The plan's basis:** the registry a kind is added to ([§6.2](../architecture.md#62-module-1-dashboards-js)); and, for
  the comments, the organization's documentation levels, which [File-by-file changes](plan.md#file-by-file-changes)
  names.

### D13. What the tests share, and where they stand

- **Plan:** [Test files](plan.md#test-files), five helpers in `component/boards/trees.js`; [The
  tests](plan.md#the-tests), by which `forest.test.js` imports `MAX_LEVELS` from `reading.js`; and
  [deterministic](plan.md#deterministic), "one case for each function the module gains".
- **Built:** `trees.js` exports `looks` too, which writes the looks of a table as strings. `forest.test.js` does not
  import `MAX_LEVELS`. `deterministic/boards/support.js` exports `assertSteady`: each of the seven new files there has
  one case, which checks each function of its module with it; the new functions of `links.js` and `parts.js` are rows of
  the case those files had; and `reading.test.js` has one case more.
- **Why:** the one case that used `looks` is split over four test files. What is left of the case in `forest.test.js`
  writes 32 and 33 levels out and names the constant nowhere. Every function of those modules is held to one sentence,
  so one case goes over them all.
- **The plan's basis:** one folder for each named test set ([§5](../architecture.md#5-the-repositorys-layout)).

### D14. The case of damaged data

- **Plan:** [nonfunctional](plan.md#nonfunctional): "a field of `Facts` once in `wip` and once in a visit of its
  history", and "well under 30 s".
- **Built:** the issue board of the case holds those fields in `wip`, and the tracking board in a visit of its history;
  each still stands once in each of the two forms. The case damages 697 places in 13 ways each, 9,061 documents in all,
  and takes 22 to 31 s on the host of the measurements. It sets no limit of its own.
- **Why:** one table of readers reads the fields in both places. Half of the case's time goes into
  `src/elements/build.js`; the copies that module makes of what an element holds, again at each level above it, take a
  third of the case's time by themselves ([follow-ups](consequences.md#6-follow-ups-this-unit-leaves)). The first kind's
  case takes 25 s on the same host and sets no limit either.
- **The plan's basis:** as D3's ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D15. Three cases over the expected documents

- **Plan:** [deterministic](plan.md#deterministic), the keys that may go when a run goes on; [gating](plan.md#gating),
  which asks for the glyph of a state in a slot too; and [The tests](plan.md#the-tests), by which each Tag of a state
  "has its entry in a Legend of that display".
- **Built:** two more keys go when a run goes on: `tile/built/tracer`, the words that no step had yet built what the
  Tile counts, which a Tracer replaces when the branch is cut; and `…/end/how` below the visit's line, the words on how
  its end was known while it ran. The visit of that case keeps its key when it ends, since its data gives its start. A
  slot is matched by its tone and its words alone. The Tag of an archived system in the Tab Design is explained by the
  board's own Legend, `legend/systems`.
- **Why:** each is what the plan's own tables draw. The contract gives a slot no glyph, and the archived mark is a
  system's, whose Legend is the board's.
- **The plan's basis:** as D11's ([§6.1](../architecture.md#61-the-contract-contract)).

### D16. Tests beyond the plan's tables

- **Plan:** [component: the kind](plan.md#component-the-kind), whose tables give 163 cases, and [component: the shared
  modules](plan.md#component-the-shared-modules).
- **Built:** every case of the tables. The kind has 69 more, 232 in all, in eighteen of its twenty-two component files:

  | Test file | Planned | Built |
  |---|---|---|
  | `chain.test.js` | 4 | 5 |
  | `design.test.js` | 5 | 14 |
  | `header.test.js` | 3 | 4 |
  | `history.test.js` | 7 | 8 |
  | `inspector.test.js` | 6 | 10 |
  | `kind.test.js` | 5 | 6 |
  | `legends.test.js` | 5 | 9 |
  | `read.test.js` | 13 | 14 |
  | `row-parts.test.js` | 10 | 11 |
  | `run-parts.test.js` | 8 | 10 |
  | `stages.test.js` | 7 | 13 |
  | `standing.test.js` | 17 | 20 |
  | `step-bodies.test.js` | 5 | 15 |
  | `step-panel.test.js` | 7 | 12 |
  | `tiles.test.js` | 6 | 8 |
  | `timeline.test.js` | 13 | 22 |
  | `timeline-tab.test.js` | 3 | 5 |
  | `wip.test.js` | 7 | 14 |

  Some rows of the tables are split over several cases, and many cases have a longer title than their row; all of them
  are in [Each new case seen failing](#each-new-case-seen-failing). The shared modules have one more,
  `reads the locality of a unit with no issue as an issue's` of `component/boards/dependencies.test.js`.
- **Why:** each holds by itself what a row names only among other things, or does not name: a condition of the rule of
  times or of where a run stands, what a display leaves out where its data says nothing, or the smallest record of a
  step.
- **The plan's basis:** one component test file for each module, at its path ([The tests](plan.md#the-tests)), within
  the design's one folder for each named test set ([§5](../architecture.md#5-the-repositorys-layout)).

### D17. Where a repository's name is compared

- **Plan:** [What moves up from the boards of runs](plan.md#what-moves-up-from-the-boards-of-runs) and [Risks & edge
  cases](plan.md#risks--edge-cases), on [issue 49](https://github.com/SpartanLaboratories/.dashboards/issues/49): the
  kind compares no repository's name itself, but reads through the shared `otherThan` and names through `issueIdentity`
  and `issueLabel`.
- **Built:** two of its functions compare one with the board's own, letter for letter as those three do: the reader
  that `namedReader` of `read-run.js` gives, for a reference to an issue such as `o/lib#7`, and `referenceOf` of
  `references.js`, for an address of that form.
- **Why:** such a reference is one text that holds the repository and the number, and each of the two takes it apart;
  `otherThan` reads a repository that has a field of its own. Nothing the kind makes differs for it. A repair of that
  issue changes these two with the shared three ([neighbouring issues](consequences.md#5-neighbouring-issues)).
- **The plan's basis:** as D3's ([§6.2](../architecture.md#62-module-1-dashboards-js)).
