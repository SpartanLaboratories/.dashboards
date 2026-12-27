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

Each string that differs is one the mapping changes, and each of the sixteen files has the size and the SHA-256 the
plan gives. **The skill's template** at the tip of its default branch is the commit the plan read, `8fd3dc6`: it has
gained nothing that these Tabs or the header draw.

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
| writes the entries of the marks drawn | `looks.js`, `MARK_WORDS` | `"Ring alone, still: being worked on, paused while the run waits on yo…` | `"Ring alone, still: being worked on, paused while the run waits on yo…` |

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

- **`src/boards/types.js` imports no `Moment`** ([the module](plan.md#srcboardstypesjs-new)). None of its nine types
  holds a moment, so the import would name nothing.
- **`test/component/boards/trees.js` exports `looks`** beside its five helpers ([Test files](plan.md#test-files)). The
  function writes a table's looks as strings. The one case that used it is split over four test files, and each needs
  it.
- **`test/component/boards/runs/forest.test.js` does not import `MAX_LEVELS`** ([The tests](plan.md#the-tests)). What is
  left of its case writes 32 and 33 levels out and names the constant nowhere.
- **`test/deterministic/boards/support.js` exports `assertSteady`** ([deterministic](plan.md#deterministic)): the one
  check the seven new files of the shared modules make, written once.
- **`made` of `src/boards/reading.js` types its `make` as one that may give `undefined`**
  ([The data read](plan.md#the-data-read)), which leaves the value out, as every reader already may. Its behaviour is
  the same. The new readers leave out an entry with no `text` this way.
- **`src/boards/plan-board/read-run.js` exports `readTrail` and `readMilestones`** beside its two readers
  ([`read-run.js`](plan.md#read-runjs)). A mirror's steps read back and the board itself hold the same two lists, so
  `read.js` reads them by the same tables.
- **A `slug` that makes no folder is a `field-form` at `/slug`** where the data gives no `folder`
  ([The data read](plan.md#the-data-read)). The plan names the fault for `folder` alone; a slug such as `../x` would
  otherwise make a footer that names no file of the repository.
- **A pair of counts stands whole or not at all**: `units`, `verdicts` and a reading's `chain`
  ([The data read](plan.md#the-data-read)). The types give both counts as required, and the plan does not say what
  one alone means.
- **A list of substages one level too deep is a `tree-depth` where it holds an entry**
  ([The data read](plan.md#the-data-read)). An empty list there nests nothing.
- **`Standing` holds `tracking` and `stages` too** ([`types.js`](plan.md#typesjs)): whether the issue has units, and the
  stages of its run. `rowState` and `mirrorOf` take a `Standing` alone, and their rules ask for both.
- **`states.js` exports `researchState`, `standing.js` exports `isLandedState`, `nameOfUnit`, `unitsNamed` and
  `columnsToFill`** ([`states.js`](plan.md#statesjs), [`standing.js`](plan.md#standingjs)): a question's state, whether
  a state says a unit landed, what names a unit, the units some references name each once, and the columns a foundation
  has still to fill. Each is one rule of the plan that several modules apply.
- **`run-parts.js` exports `ownScope`** beside `unitScope` ([`run-parts.js`](plan.md#run-partsjs)): the scope of the
  board's own run, which several displays and the tests take. A board whose status says it was abandoned makes its run a
  cancelled one there.
- **`states.js` exports `isAnswered` and `isReturned`** ([`states.js`](plan.md#statesjs)): whether a question is answered,
  and whether the findings of a research question are back. Several displays read each.
- **A review's `date` is a `Moment`** ([`types.js`](plan.md#typesjs)), as every other date of a run is, and not a string.
- **A visit of a fix step keeps the route its name was made with** ([The rule of times](plan.md#the-rule-of-times)): its
  own, else that of the review it answers, else the run's. The Tracer's words for the step then name the same fix as the
  visit does.
- **`run-parts.js` exports `momentFact` and `workMarks`** ([`run-parts.js`](plan.md#run-partsjs)): a fact that is a
  moment, and the mark of what a run has at work. Every display of a run draws both.
- **`references.js` exports `isCommit`** ([`references.js`](plan.md#referencesjs)): whether an address has the form of a
  commit's hash, which the header and a unit's landing ask too.
- **What a unit is held up by is always written as an issue's Chip** ([A tracking
  board](plan.md#a-tracking-board-its-chain-and-its-cards)). The data gives `needs[].from` and `after` as issues alone,
  so the words `unit <n>` never arise there.
- **`proseGroup` of `src/boards/parts.js` takes a text role** ([The stages a step
  draws](plan.md#the-stages-a-step-draws)): a stage's brief is a sentence with code and references in the role
  `caption`, and the function gave its words no role.
- **`stages.js` exports `knownPlanStages` and `planStageName`** ([`stages.js`](plan.md#stagesjs)): the line above the
  stages counts the same stages and names the current one as its Disclosure does.
- **`run-parts.js` exports `nameOfRow`** ([`run-parts.js`](plan.md#run-partsjs)): what a Row a run names is called, the
  board's own or a mirror's. A stage and a research question both name Rows.
- **The words on a review's counted findings are an entry of words alone** in the Legend `reviews`
  ([The Legends and the footer](plan.md#the-legends-and-the-footer)), where the plan calls them a caption: every child of
  a Legend is an entry.
- **`row-parts.js` exports `builtWords`** ([`row-parts.js`](plan.md#row-partsjs)): what was built of a Row in words, its
  `/lead`, `/statements` and `/text`, which the As built Cell and the inspector draw alike.
- **`standing.js` exports `groupsOf`** ([`standing.js`](plan.md#standingjs)): the Rows by their groups, in the order the
  Tab Design draws them, which the Tile of the Rows has too.
- **`src/boards/systems.js` exports `systemNames`** ([What moves up from the boards of
  runs](plan.md#what-moves-up-from-the-boards-of-runs)): the names each colour stands for, which `systemEntries` writes
  its entries from and the bar of the Rows its parts.
- **`tileOf` of `src/boards/tiles.js` takes `marks` last** ([What moves up from the boards of
  runs](plan.md#what-moves-up-from-the-boards-of-runs)): a Tile of the issue board carries its Tracer.
- **The time of the case of damaged data** ([nonfunctional](plan.md#nonfunctional)): it takes 29 to 31 s on the host of
  the measurements, where the plan expects well under 30 s, and it sets no limit of its own. The case damages 697 places
  in 13 ways each, and a constructor copies the values it is given at every level of a tree. The first kind's case takes
  25 s on the same host and sets no limit either.
- **The two documents of that case share the fields of a run** ([nonfunctional](plan.md#nonfunctional)): the issue
  board holds them in `wip`, the tracking board in a visit of its history. Each still stands once in each of the two
  forms.
- **When a run goes on, two more keys go than the plan names** ([deterministic](plan.md#deterministic)):
  `tile/built/tracer`, the words that no step had yet built what the Tile counts, which a Tracer replaces when the
  branch is cut; and `…/end/how` below the visit's line, the words on how its end was known while it ran. The visit of
  the case keeps its key when it ends, since its data gives its start, so no key `running` is lost there.
- **A slot is matched by its tone and its words alone** in the gating case on the states ([gating](plan.md#gating)): the
  contract gives a slot no glyph.
- **The comment of `src/kinds/shipped.js`** ([The documents](plan.md#the-documents)) names the three kinds without
  counting them, as it named the two.
- **`test/gating/boards/plan-board/kind.test.js` reads the archived mark of a system as explained by the board's own
  Legend** ([The tests](plan.md#the-tests)): its Tag stands in the Tab Design, and `legend/systems` explains it, not a
  Legend of that Tab.
- **A run that is over waits for nothing** in `runStandingOf` ([Where the board
  stands](plan.md#where-the-board-stands)): with `over` true, `kind` is neither `halted` nor `escalated` and `held` is
  false, as the board's own `held` has it. The table of the plan gives those two fields without that condition.
- **The number of the review under way** in `timelineOf` counts a review with no verdict, or with one the board does not
  know, as running ([The rule of times](plan.md#the-rule-of-times)), as `verdictIn` reads it for every other display.
  The plan names the verdict `running` alone.
- **`standing.js` exports `reviewsInOrder`** ([`standing.js`](plan.md#standingjs)): the reviews a run records in the
  order of their numbers, which the bodies of the Document step and of the landing take the last of.
- **Eighteen component files of the kind hold 69 cases more than the plan lists**, 232 against the 163 of its tables
  ([The tests](plan.md#the-tests)): those of `chain.js`, `design.js`, `header.js`, `history.js`, `inspector.js`,
  `kind.js`, `legends.js`, `read.js`, `row-parts.js`, `run-parts.js`, `stages.js`, `standing.js`, `step-bodies.js`,
  `step-panel.js`, `tiles.js`, `timeline.js`, `timeline-tab.js` and `wip.js`. Some of them hold a part of what one case
  of the plan names, and most hold a condition of the rules of times and of standing, what a display leaves out
  where its data says nothing, or the smallest record of a step. [Each new case seen
  failing](#each-new-case-seen-failing) has them among the others.
