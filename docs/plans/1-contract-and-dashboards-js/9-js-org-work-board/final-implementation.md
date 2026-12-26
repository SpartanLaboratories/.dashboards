# Final implementation: the org work board's kind

The as-built record of
[`SpartanLaboratories/.dashboards#9`](https://github.com/SpartanLaboratories/.dashboards/issues/9), unit 6
(`js-org-work-board`) of the repository's [design](../architecture.md#11-decomposition), built from
[`plan.md`](plan.md). It states what was built, what was measured, and where the build departs from the plan and why.
What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-9-js-org-work-board`, from `main` at `0932371`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **Host of the measurements:** Linux, Node 22.24.0, four cores.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, words, keys and cases the plan
gives, save what [Deviations](#deviations) names.

- **`dashboards-js/src/boards/runs/`**: what the boards of runs share, ten modules moved from `work-board/` and four new
  ones, the tree, the Tiles, the systems' Legend and the Context's lines.
- **`dashboards-js/src/boards/org-work-board/`**, nine modules: the types, the reading of the data, the repositories'
  places and names, the header, the Tab `Repositories`, the weeks, the Tab `Run record`, the Context and the kind,
  registered in `src/kinds/shipped.js`. The Tab `Blocking` is made by `runs/waits.js`, with this board's words.
- **`dashboards-js/src/boards/`**: more in `reading.js`, `calendar.js`, `links.js` and `parts.js`.
- **`contract/fixtures/`**: two fixture boards under `boards/`, their index's entries, and an expected document of each
  under `expected/`, at the same key.
- **Tests:** a component test file for each new module that holds more than types, and cases in every set but the
  integration set; [`consequences.md`](consequences.md#2-blast-radius-in-this-repository) gives the files by set.
- **Documents:** the README, the CHANGELOG, `CONTRIBUTING.md` and `contract/README.md` hold the plan's words; the
  [design](../architecture.md) and the records of [#5](../5-contract/consequences.md),
  [#6](../6-js-elements/consequences.md) and [#8](../8-js-work-board/consequences.md) hold the notes of
  [Documentation impact](plan.md#documentation-impact).

## Acceptance

The eleven items of [Acceptance](plan.md#acceptance):

1. **The kind is in `boardKinds`, and its two schemas give one document.** Met.
2. **Two fixture boards, each with its expected document.** Met on Linux; Windows is left to continuous integration.
3. **A repository's tree is the tree of its own board.** Met, by the gating case.
4. **The repository work board's three expected documents.** Unchanged by a byte after every step of the move, and at
   the end.
5. **Data at fault gives every problem and nothing throws.** Met.
6. **What a title opens.** Met.
7. **A document's `ideas` change nothing.** Met.
8. **Board 1 differs from the skill's fixture only in the mapped strings.** Met.
9. **From a clean copy, after `npm ci`, every set and the type check pass; each new case seen failing.** Met on Linux at
   Node 22.24.0. Node 22.12.0, the package's floor, and Windows are left to the two runs of continuous integration on
   the change's pull request.
10. **Sizes, times and what was read.** Recorded below.
11. **The documents, the links and the names.** Met.

## Measurements

| Check | Result |
|---|---|
| `npm ci`, in a copy of the working tree with no `node_modules` | exit 0 |
| `npm test`, in the same copy | 896 tests: 895 passing, and one skipped, `writes to a path in Windows' long form, whose drive has a colon` of `test/integration/cli/files.test.js`, which only Windows runs. The integration set's comparison with a SpartanUI checkout ran and passed |
| `npm run typecheck`, in the same copy | exit 0 |
| The sets, in the same copy | gating 166, component 616, deterministic 54, nonfunctional 36, integration 17, e2e 7; before the change they were 745 in all |
| Board 1 against the skill's fixture, every path, type and value | 365 values, 187 of them strings: 55 strings differ, each at a place of [the mapping](plan.md#board-1-a-copy-with-every-name-and-sentence-made-up); no key, number, date, order or length differs |
| The two boards' data files | 13,066 and 22,979 bytes |
| The expected documents, written twice | the second run changed no byte |
| Their sizes | board 1: 185,656 bytes, 575 elements; board 2: 553,623 bytes, 1,673 elements |
| The kind on each fixture board, the median of 21 runs, and `validate` of what it makes | board 1: 7 ms, the first run 10 ms, and 3 ms; board 2: 20 ms, the first run 22 ms, and 5 ms |
| The large boards, each made and validated | 40 repositories with 25 Rows each, 1.1 s; 60 issues in three repositories that each wait on every other, 1.8 s; landings 60 years apart, 3 ms. The limit is 30 s |
| Board 2's data damaged at each distinct place | 10.3 s, below the first kind's case, 26.3 s on the same host |
| The preview's gating tests of a page, before and with the two documents | 532 ms and 775 ms in all; `shows every string of a valid document` 472 ms and 697 ms |
| What must not change | `git diff --stat` is empty for every path of [Not changed, and why](plan.md#not-changed-and-why), and no file is added there |
| The README's example | prints `[ 'Repositories', 'Run record', 'Blocking' ]` |
| The wording scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over the files the change writes, the generated ones left out | one name found, the type `Page` of `src/boards/org-work-board/types.js`, which [the plan names](plan.md#typesjs) and which means a page on GitHub, not a board |
| A word search of the same files for the names that the design's section 6 gives its concepts | none in what the change adds |
| Relative links and anchors of the Markdown files among them | each to a file that is there and a heading it holds |

## The read-through

Each new expected document was drawn by the `preview` command and its page read in a browser from top to foot: the
header and its Tiles, the Tabs `Repositories`, `Run record` and `Blocking`, the inspector, the Context and the footer.
Each was also read as text, every element of it in order.

| Expected document, below `contract/fixtures/expected/` | Size | Inspector entries read |
|---|---|---|
| `example-owner/example-org/docs/plans/org-work-board/board.json` (board 1) | 185,656 bytes | 8 |
| `other-owner/example-org/docs/plans/org-work-board/board.json` (board 2) | 553,623 bytes | 38: 13 issues with a Row, 6 with none, 15 days, 4 weeks |

- **Against the plan's lists.** Everything that [board 1](plan.md#board-1-a-copy-with-every-name-and-sentence-made-up)
  and [board 2](plan.md#board-2-what-the-first-never-shows) must show stands in its document, and no text of board 1
  comes from a document's `ideas`.
- **Beside the HTML board.** Each board was read beside the HTML board that the skill's template draws of the same data:
  the header, the three Tabs, the Context and the footer in full. In the inspector, board 1's entries for #7, #8 and
  week 43 were compared; the HTML board's entry for #9 and its four entries for a day were not opened, nor was any of
  board 2's. The figures, the orders and the marks agree. What differs is what
  [the plan leaves out](plan.md#what-is-left-to-a-renderer-and-what-is-left-out) or words otherwise: a duration reads
  `9 h 16 min` where the HTML board has `9.3 h`, as on the repository work board, and a repository with no default
  branch shows its name alone.
- **What the reading corrected:** nothing.
- **The preview's own drawing**, which is not the document's: a page of board 2 is wider than a window of 1,500 pixels
  (1,719), as the page of the repository work board's third fixture is (1,630), and the ranked list of `Blocking` is a
  narrow column.

## Each new case seen failing

Each new case was run in a scratch copy with one fault planted, seen to fail, and the fault taken back; the copy was in
the end the same as the checkout. For most component cases many faults were planted, one at a time, in the module under
test, and one of those that failed the case is given here. `In` is a module below `dashboards-js/src/boards/`, or a
fixture file, or the case's own file.

**`component/boards/calendar.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| numbers a week by its Thursday's year | `calendar.js` | `monday + 3` | `monday` |
| moves to a new week on each Monday alone | `calendar.js` | `ERA_YEARS + (month <= 2 ? 1 : 0);` | `ERA_YEARS + (month <= 3 ? 1 : 0);` |
| reads a week across a year's end and across 1970 | `calendar.js` | `- dayNumber(year, 1, 1)) / 7), monday` | `- dayNumber(year, 1, 2)) / 7), monday` |
| takes the first and the last day a stamp writes | `calendar.js` | `` return `${year < 0 ? "-" : ""}${padded `` | `` return `${year < 0 ? "-~" : ""}${padded `` |

**`component/boards/links.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| escapes each segment and keeps each '/' | `links.js` | `return path.split("/").map(encodeURIComponent` | `return path.split("/~").map(encodeURIComponent` |
| gives a file's page at a branch | `links.js` | `return path.split("/").map(encodeURIComponent` | `return path.split("/~").map(encodeURIComponent` |
| gives a key at 160 characters and none at 161 | `links.js` | `return key.length <= DOCUMENT_KEY_MAX_LENGTH` | `return key.length < DOCUMENT_KEY_MAX_LENGTH` |
| gives no address for what makes none | `links.js` | `matches("path", text) && text.isWellFormed` | `matches("path", text) \|\| text.isWellFormed` |
| gives no key for a capital letter | `links.js` | `DOCUMENT_KEY_MAX_LENGTH && matches("documentKey` | `DOCUMENT_KEY_MAX_LENGTH \|\| matches("documentKey` |
| gives the page of an owner and of a repository | `links.js` | `` https://github.com/${name}`; `` | `` https://github.com/${name}~`; `` |
| opens a board by the key beside its page | `links.js` | `ref }, data = "plan.json") {` | `ref }, data = "plan.json~") {` |
| opens nothing where neither can be made | `links.js` | `matches("path", text) && text.isWellFormed` | `matches("path", text) \|\| text.isWellFormed` |
| opens the page where the folder makes no key | `links.js` | `return href === undefined` | `return href !== undefined` |
| puts '!' before a marked name, and takes another data file | `links.js` | `` folderOf(path)}${data}`); `` | `` folderOf(path)}${data}~`); `` |

**`component/boards/org-work-board/context.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| explains each repository's colours | `org-work-board/context.js` | `` repository/${repository.repo}`, `` | `` repository/${repository.repo}~`, `` |
| groups each Card's lines by repository | `org-work-board/context.js` | `sum, { board }) => sum + listOf(board` | `sum, { board }) => sum - listOf(board` |
| holds four Cards, each with its words for none | `org-work-board/context.js` | `organization is shown." });` | `organization is shown.~" });` |
| lists each repository's documents and boards | `org-work-board/context.js` | `return href === undefined` | `return href !== undefined` |
| lists each repository's documents and boards: a repository that makes no key | `org-work-board/context.js` | `{ path: "docs/plans/index.html", ...(defaultBranch === undefined ? {} : { ref: defaultBranch }) }` | `{ path: "docs/plans/index.html" }` |
| lists the repositories not shown | `org-work-board/context.js` | `` repository/${repository}`; `` | `` repository/${repository}~`; `` |
| says an entry's state | `org-work-board/context.js` | `place, { entryStates: true }),` | `place, { entryStates: false }),` |

**`component/boards/org-work-board/header.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| counts nothing where no repository has data | `org-work-board/header.js` | `sum + roadmap.length, 0);` | `sum + roadmap.length, 1);` |
| counts the runs of every repository | `org-work-board/header.js` | `, { roadmap }) => sum + roadmap.length` | `, { roadmap }) => sum - roadmap.length` |
| leaves out what the data does not give | `org-work-board/header.js` | `` repositories`, "repositories", [ `` | `` repositories`, "repositories~", [ `` |
| marks a sub-organization that has a parent | `org-work-board/header.js` | `` owner} (sub-organization)`, `` | `` owner} (sub-organization)~`, `` |
| says what the board is | `org-work-board/header.js` | `organizations.length === 0 ? "" :` | `organizations.length !== 0 ? "" :` |
| states its facts in order | `org-work-board/header.js` | `const key = "header/facts";` | `const key = "header/facts~";` |

**`component/boards/org-work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| takes no ideas | `org-work-board/kind.js` | `` title: `${model.organization} · org work board` `` | `` title: `${model.organization} · org work board${Object(documents[0]).ideas ? "~" : ""}` `` |
| reads the first document alone, and refuses what is no list | `reading.js` | `read(documents[0])` | `read(documents.at(-1))` |
| stands where no repository holds data | `org-work-board/places.js` | `return board === undefined` | `return board !== undefined` |
| gives the data's faults and no tree | `org-work-board/read.js` | `if (found.length === before &&` | `if (found.length !== before &&` |
| is the frozen kind of the org work board | `org-work-board/read.js` | `export const SCHEMAS = Object.freeze(["org-work-` | `export const SCHEMAS = (["org-work-` |
| makes a valid tree of the smallest board | `org-work-board/kind.js` | `` organization} · org work board`, `` | `` organization} · org work board~`, `` |
| makes all three Tabs | `org-work-board/record.js` | `text: "Run record",` | `text: "Run record~",` |
| makes the same tree under both schema names | `org-work-board/read.js` | `freeze(["org-work-board/1", "org-work` | `freeze(["org-work-board/1~", "org-work` |
| names the live file on a live board | `org-work-board/kind.js` | `${model.live ? ".live/" : ""}org-work` | `${model.live ? ".live/~" : ""}org-work` |

**`component/boards/org-work-board/places.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| orders the repositories | `org-work-board/places.js` | `...model.repositories, ...model.organizations.flatMap((organization) => organization.repositories),` | `...model.organizations.flatMap((organization) => organization.repositories), ...model.repositories,` |
| opens nothing for an unlinked board with no key, nor for an issue neither names | `org-work-board/places.js` | `path === undefined ? {} : { path }` | `path === undefined ? {} : { path, ref: "main" }` |
| lets a board GitHub holds win over one it does not | `org-work-board/places.js` | `[...local, ...boards]` | `[...boards, ...local]` |
| takes the board's day from the organization's document alone | `org-work-board/places.js` | `model.generated?.day` | `board.model.generated?.day` |
| gives each repository its own place | `org-work-board/places.js` | `` repository/${repo}/runs/`, `` | `` repository/${repo}/runs/~`, `` |
| opens a board by its key, whether listed or not | `org-work-board/places.js` | `const} */ ([issue, path === undefined` | `const} */ ([issue, path !== undefined` |
| opens the page of a listed board whose folder makes no key | `org-work-board/places.js` | `if (action !== undefined` | `if (action === undefined` |
| shares none where no figure has a day | `org-work-board/places.js` | `days }) => days.length > 0);` | `days }) => days.length >= 0);` |
| shares the dates of the figures | `org-work-board/places.js` | `` repository/${repo}/flow`, `` | `` repository/${repo}/flow~`, `` |
| shows the owner of another organization's repository | `org-work-board/places.js` | `return owner === organization` | `return owner !== organization` |

**`component/boards/org-work-board/read.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| refuses what is no org board data | `org-work-board/read.js` | `"org-work-board/1", "org-work-board/2"` | `"org-work-board/1", "org-work-board/2", "work-board/1"` |
| gives every problem in the document's order | `reading.js` | `(inDocumentOrder(document, problems))` | `(problems)` |
| gives the data's own faults at their places | `org-work-board/read.js` | `if (found.length === before &&` | `if (found.length !== before &&` |
| holds a repository's data to its entry's repository | `org-work-board/read.js` | `if (repo !== "" && model` | `if (repo === "" && model` |
| holds each field to its type and its form | `org-work-board/read.js` | `path: readText }, ["issue"]),` | `path: readText }, ["issue~"]),` |
| leaves out an optional field that is missing or null | `org-work-board/read.js` | `path: readText }, ["issue"]),` | `path: readText }, ["issue~"]),` |
| reads a repository's data at its place | `org-work-board/read.js` | `rule: "field-required", path, message` | `rule: "field-required~", path, message` |
| reads boards under issue numbers | `org-work-board/read.js` | `return read === undefined` | `return read !== undefined` |
| reads every field, frozen, the data left as it was | `org-work-board/read.js` | `const NONE = Object.freeze([]);` | `const NONE = ([]);` |
| reads past what the board never shows | `org-work-board/read.js` | `objectOf({ issue: countFrom(1), path: readText` | `objectOf({ issue: countFrom(2), path: readText` |
| reads the smallest board, under each schema name | `org-work-board/read.js` | `live: false,` | `live: true,` |
| refuses issues nested deeper than 32 levels | `org-work-board/read.js` | `` than ${MAX_LEVELS} levels`; `` | `` than ${MAX_LEVELS} levels~`; `` |
| requires what names an organization, a repository and an issue | `org-work-board/read.js` | `path: readText }, ["issue"]),` | `path: readText }, ["issue~"]),` |
| requires a nameless entry's name alone, whatever its data and however many there are: an entry with a `board` | `org-work-board/read.js` | `if (repo !== "" && model.repo !== undefined` | `if (model.repo !== undefined` |
| requires a nameless entry's name alone, whatever its data and however many there are: two entries | `org-work-board/read.js` | `repo === "" ? undefined : repo.toLowerCase()` | `repo.toLowerCase()` |
| takes a repository once, whatever its case | `org-work-board/read.js` | `"on the board",` | `"on the board~",` |
| takes an owner, an unlinked issue and a repository not shown once | `org-work-board/read.js` | `({ issue }) => (issue === undefined` | `({ issue }) => (issue !== undefined` |

**`component/boards/org-work-board/record.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| heads each repository's runs | `org-work-board/record.js` | `the clock is cut for " +` | `the clock is cut for ~" +` |
| holds the clock, then the weeks | `org-work-board/record.js` | `put on the clock yet.";` | `put on the clock yet.~";` |
| stands for a visit or a landing | `org-work-board/record.js` | `.visits.length ?? 0) > 0));` | `.visits.length ?? 0) >= 0));` |

**`component/boards/org-work-board/repositories.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| counts its figures | `org-work-board/repositories.js` | `` line = `${key}/figures`; `` | `` line = `${key}/figures~`; `` |
| draws the figure where there is a Row | `org-work-board/repositories.js` | `model.rows.length === 0 ? undefined` | `model.rows.length !== 0 ? undefined` |
| explains its own systems | `org-work-board/repositories.js` | `systemArchived }) => !systemArchived` | `systemArchived }) => systemArchived` |
| heads a sub-organization | `org-work-board/repositories.js` | `repository", "repositories");` | `repository", "repositories~");` |
| holds its heading, lede, count, Panels and caption in order | `org-work-board/repositories.js` | `, then the rest by age";` | `, then the rest by age~";` |
| links its boards | `org-work-board/repositories.js` | `` const line = `${key}/links`; `` | `` const line = `${key}/links~`; `` |
| links its boards: a repository that makes no key | `org-work-board/repositories.js` | `{ path: "docs/plans/index.html", ...(defaultBranch === undefined ? {} : { ref: defaultBranch }) }` | `{ path: "docs/plans/index.html" }` |
| names a repository, its branch and its commit | `org-work-board/repositories.js` | `const COMMIT_LENGTH = 7;` | `const COMMIT_LENGTH = 8;` |
| names a repository, its branch and its commit: a pair across the seventh place | `org-work-board/repositories.js` | `[...head].slice(0, COMMIT_LENGTH).join("")` | `head.slice(0, COMMIT_LENGTH)` |
| opens its runs under its own name | `org-work-board/repositories.js` | `` model.rows.length, "run")}`, `` | `` model.rows.length, "run")}~`, `` |
| says so where no issue has a filing day | `org-work-board/repositories.js` | `model.rows.length === 0 ? undefined` | `model.rows.length !== 0 ? undefined` |
| says that there is no data | `org-work-board/repositories.js` | `no work-board data yet") : undefined` | `no work-board data yet~") : undefined` |
| says what a live board reads | `org-work-board/repositories.js` | `state is on its own board.";` | `state is on its own board.~";` |
| says where its data was read from | `org-work-board/repositories.js` | `from its work-board data";` | `from its work-board data~";` |
| says where its data was read from: data with no `source` | `org-work-board/repositories.js` | `` board === undefined ? captionOf(`${line}/none`, "no work-board data yet") : undefined `` | `` captionOf(`${line}/none`, "no work-board data yet") `` |

**`component/boards/org-work-board/weeks.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| selects a week's runs by day, then number | `org-work-board/weeks.js` | `a.day - b.day \|\| a.row` | `a.row` |
| counts landed runs alone | `org-work-board/weeks.js` | `shownState(one) === "landed")) {` | `shownState(one) === "landed~")) {` |
| draws 520 weeks and leaves the empty ones of 521 out | `org-work-board/weeks.js` | `const MOST_WEEKS = 520;` | `const MOST_WEEKS = 521;` |
| says that one week is left out | `org-work-board/weeks.js` | `skipped === 1 ? "is" : "are"` | `"are"` |
| draws Rows with their totals where no landing is dated | `org-work-board/weeks.js` | `.freeze([]), skipped: 0 };` | `.freeze([]), skipped: 1 };` |
| draws every week between the first and the last | `org-work-board/weeks.js` | `> weekAt(first.monday + WEEK_DAYS *` | `> weekAt(first.monday - WEEK_DAYS *` |
| lists a week in the inspector | `org-work-board/weeks.js` | `monday + WEEK_DAYS - 1;` | `monday + WEEK_DAYS - 2;` |
| names the repositories not counted | `org-work-board/weeks.js` | `` repository/${repository.repo}`, `` | `` repository/${repository.repo}~`, `` |
| says where nothing has landed | `org-work-board/weeks.js` | `Text({ key: "weeks/none", text: none` | `Text({ key: "weeks/none~", text: none` |
| shows each Legend entry where it stands | `org-work-board/weeks.js` | `isDrawn = columns.length > 0;` | `isDrawn = columns.length > 1;` |
| takes a landing's day | `org-work-board/weeks.js` | `shownState(one) === "landed")) {` | `shownState(one) === "landed~")) {` |
| totals a Row | `org-work-board/weeks.js` | `` { key: `${total}/count`, text: String `` | `` { key: `${total}/count~`, text: String `` |
| writes a Cell | `org-work-board/weeks.js` | `` Text({ key: `${key}/count`, text: String `` | `` Text({ key: `${key}/count~`, text: String `` |

**`component/boards/parts.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| ends a board with its data file and what is authoritative | `parts.js` | `const key = "footer/line";` | `const key = "footer/line~";` |
| names an issue with its repository where the place has none | `parts.js` | `` number, repo, place.repo)}`, number, repo `` | `` number, repo, place.repo)}~`, number, repo `` |
| writes a title line in such a place | `parts.js` | `return words === undefined` | `return words !== undefined` |

**`component/boards/reading.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads numbered entries in the order of their numbers | `reading.js` | `first - second` | `second - first` |
| gathers what a reader found in the document's order | `reading.js` | `(inDocumentOrder(document, problems))` | `(problems)` |
| reads the first document, and takes nothing else | `reading.js` | `read(documents[0])` | `read(documents.at(-1))` |
| leaves out an entry read as nothing, and takes no list | `reading.js` | `if (read !== undefined` | `if (read === undefined` |
| names one schema as before and two in turn | `reading.js` | `` , ${schemas.join(" or ")}`; `` | `` , ${schemas.join(" or ~")}`; `` |
| reads a repository, a name, a stamp and a moment | `reading.js` | `return text !== "" && !NO_NAME_CHARACTER` | `return text === "" && !NO_NAME_CHARACTER` |
| refuses a name that is no issue number | `reading.js` | `` describeReceived(value)}` }); `` | `` describeReceived(value)}~` }); `` |
| refuses a repository, a name and a stamp of another form | `reading.js` | `return text !== "" && !NO_NAME_CHARACTER` | `return text !== "" \|\| !NO_NAME_CHARACTER` |
| refuses an object with no schema given | `reading.js` | `(!isObject(document) \|\| !holds(document` | `(!isObject(document) && !holds(document` |
| requires one of some fields | `reading.js` | `if (isObject(value) && !names.some` | `if (isObject(value) \|\| !names.some` |
| says where an entry stands once | `reading.js` | `, where = "in its list") {` | `, where = "in its list~") {` |
| takes an entry once by what onceBy reads | `reading.js` | `return read === undefined` | `return read !== undefined` |

**`component/boards/runs/clock.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| opens on the most at once where asked | `runs/clock.js` | `> opensOnMost && name === "most";` | `> opensOnMost && name !== "most";` |
| puts the runs of two boards under their repositories | `runs/clock.js` | `undefined \|\| run.repo === inside[index` | `undefined \|\| run.repo !== inside[index` |

**`component/boards/runs/context.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| counts with or without a time | `runs/context.js` | `` const line = `${key}/count`; `` | `` const line = `${key}/count~`; `` |
| lists the Rows it is given | `runs/context.js` | `` `${key}/#${row.issue}`; `` | `` `${key}/#${row.issue}~`; `` |
| lists the issues on no roadmap with their system's colour and their labels | `runs/context.js` | `` ${key}/#${issue.issue}`; `` | `` ${key}/#${issue.issue}~`; `` |
| lists the roadmap with each item's state | `runs/context.js` | `subject: selectionKey(repo ?? own, issue)` | `subject: selectionKey(repo && own, issue)` |
| names a document that opens nothing | `runs/context.js` | `` Text({ key: `${key}/name`, ...(action `` | `` Text({ key: `${key}/name~`, ...(action `` |
| says an entry's own state where asked | `runs/context.js` | `` captionOf(`${key}/state`, closedWord `` | `` captionOf(`${key}/state~`, closedWord `` |

**`component/boards/runs/flow.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws the small frame over a span wider than its days | `runs/flow.js` | `Object.freeze({ width: 640, height: 118` | `Object.freeze({ width: 641, height: 118` |
| names by the width of the lines | `runs/flow.js` | `12 ? dayNumber(year + 1, 1, 1) : dayNumber` | `12 ? dayNumber(year + 2, 1, 1) : dayNumber` |
| takes its keys, its words and its day's key from the setting | `runs/flow.js` | `text = notes.length === 0 ? setting.none` | `text = notes.length === 1 ? setting.none` |

**`component/boards/runs/inspector.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| has one entry for an issue two boards name | `runs/inspector.js` | `if (!subjects.has(subject)) {` | `if (subject !== "") {` |
| takes a parent from its own board, else from another's roadmap | `runs/inspector.js` | `board.repo === repo)?.own(number)` | `board.repo === repo)?.own(-1)` |
| files each board's days under its own keys | `runs/inspector.js` | `` about}/${formatDay(day)}`; `` | `` about}/${formatDay(day)}~`; `` |
| takes a dependency's state from another board's Row | `runs/inspector.js` | `if (row !== undefined` | `if (row === undefined` |
| takes a system from the issue's own registry | `runs/inspector.js` | `` ({ key: `${key}/system`, tone: systemTone `` | `` ({ key: `${key}/system~`, tone: systemTone `` |

**`component/boards/runs/systems.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives no Legend for nothing | `runs/systems.js` | `model.rows.some(({ systemArchived }) => systemArchived)` | `!model.rows.some(({ systemArchived }) => systemArchived)` |
| explains the archived mark where a Row has it, whatever the slugs | `runs/systems.js` | `` boxEntry(`${key}/archived`, { tone: " `` | `` boxEntry(`${key}/archived~`, { tone: " `` |
| explains the systems' colours, the names of one in the order they were drawn | `runs/systems.js` | `"system-1",` | `"system-1~",` |
| writes words before each colour's names | `runs/systems.js` | `"system-2",` | `"system-2~",` |

**`component/boards/runs/tiles.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| counts a board with no Row as nothing, with no bar | `runs/tiles.js` | `}) => count(status) > 0);` | `}) => count(status) >= 0);` |
| counts nothing with no board | `runs/tiles.js` | `}) => count(status) > 0);` | `}) => count(status) >= 0);` |
| counts the Rows by their state, each with a part of the bar and an entry | `runs/tiles.js` | `{ status: "landed", word: "landed` | `{ status: "landed~", word: "landed` |
| counts the Rows of several boards together | `runs/tiles.js` | `tileOf("runs", "Runs", rows` | `tileOf("runs~", "Runs", rows` |
| names each unit up next by its repository | `runs/tiles.js` | `nextNote = "tile/next/note";` | `nextNote = "tile/next/note~";` |
| names the units up next, and tells the units not started from the tracker's issues | `runs/tiles.js` | `(row) => ["not-started", "no-board` | `(row) => ["not-started~", "no-board` |
| says beside Landed what else is done, and what is closed and not counted | `runs/tiles.js` | `` count(state)} ${words}` : undefined `` | `` count(state)} ${words}~` : undefined `` |

**`component/boards/runs/tree.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws an issue as its Row, its units and what stands below it | `runs/tree.js` | `` place.prefix}${identity}`; `` | `` place.prefix}${identity}~`; `` |
| explains the dependencies, the holds and what blocks the unit up next | `runs/tree.js` | `` prefix}legend/dependencies`; `` | `` prefix}legend/dependencies~`; `` |
| explains the marks and the impacts drawn | `runs/tree.js` | `` `${prefix}legend/marks`; `` | `` `${prefix}legend/marks~`; `` |
| explains the reviews, and their findings only where a count stands | `runs/tree.js` | `approved: "a review verdict",` | `approved: "a review verdict~",` |
| explains the states its Pills show | `runs/tree.js` | `planned: look.planned === true }, words` | `planned: look.planned !== true }, words` |
| puts a group's heading before its first root alone, for a group with a title, no issue and a root | `runs/tree.js` | `const starts = heading !== undefined` | `const starts = heading === undefined` |
| says so where no Row is recorded | `runs/tree.js` | `` ({ key: `${prefix}none`, text: "No `` | `` ({ key: `${prefix}none~`, text: "No `` |
| stands every element under its place's prefix | `runs/tree.js` | `row) => rowStatus(row) === "next") ?` | `row) => rowStatus(row) !== "next") ?` |

**`component/boards/runs/waits.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| orders issues by their repository, then their number | `runs/waits.js` | `(places.get(repo) ?? models.length) * ELSEWHERE + number` | `number` |
| follows a wait from one repository into another | `runs/waits.js` | `entry.repo ?? repo` | `repo` |
| names an issue no board has in full | `runs/waits.js` | `label: issueLabel(number, repo, place.repo)` | `label: issueLabel(number, repo, repo)` |

**`component/boards/work-board/context.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| lists the issue boards of the Rows that have a board alone | `work-board/context.js` | `filter((row) => row.board !== undefined` | `filter((row) => row.board === undefined` |

**`component/boards/work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the board's Legend the systems of its unarchived Rows, then of its unscheduled issues | `work-board/kind.js` | `model.rows.filter((row) => !row.systemArchived)` | `model.rows` |
| ends the flow on the tracker's day where the data was generated on none | `work-board/kind.js` | `model.generated?.day ?? model.asOf?.day` | `model.generated?.day` |

**`component/boards/work-board/runs.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| draws no flow for a board with no Row | `work-board/runs.js` | `key: "flow",` | `key: "flow~",` |

**`component/kinds/shipped.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| ships a frozen registry that holds the work board and the org work board | `src/kinds/shipped.js` | `addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard)` | `addBoardKind(addBoardKind(emptyBoardKinds, orgWorkBoard), workBoard)` |

**`gating/boards/org-work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | `src/kinds/shipped.js` | `addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard)` | `addBoardKind(emptyBoardKinds, workBoard)` |
| is found by the registry for each board's data, and makes its expected document of it | `expected/example-owner/…/board.json` | `"text": "Repositories"` | `"text": "Repositorie"` |
| refuses no document, another schema, a field at fault and a tree nested too deep | `org-work-board/read.js` | `"org-work-board/2"` | `"org-work-board/2", "org-work-board/3"` |
| refuses no document, another schema, a field at fault and a tree nested too deep | `runs/forest.js` | `MAX_LEVELS = 32` | `MAX_LEVELS = 33` |
| has each expected document valid and in the writer's form | `expected/example-owner/…/board.json` | `/\{\s*"kind": "Text",\s*"key": "([^"]*)",/` | `{ "key": "$1", "kind": "Text",` |
| names every board it opens by a document key | `expected/other-owner/…/board.json` | `/("kind": "openBoard",\s*"board": ")o/` | `$1O` |
| opens no file but the board's own data file | `expected/example-owner/…/board.json` | `"path": "docs/plans/org-work-board/board.json"` | `"path": "docs/plans/board.json"` |
| draws a repository's tree as its own board does | `org-work-board/places.js` | `other ?? repo` | `other` |

**`deterministic/boards/calendar.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the same week for the same day, and the same words for the same week, with others between | `calendar.js` | `export function formatWeek({ year, week }) {` | `let made = 0; export function formatWeek({ year, week }) { week += made++ % 2;` |

**`deterministic/boards/links.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives what it should for the same arguments each time, with calls for others between | `links.js` | `export function fileUrl(repo, ref, path) {` | `let made = 0; export function fileUrl(repo, ref, path) { if ((made += 1) > 1) return "";` |

**`deterministic/boards/org-work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the expected document of `<key>`, byte for byte, each time | `expected/example-owner/…/board.json` | `"text": "Repositories"` | `"text": "Repositorie"` |
| gives the expected document of `<key>`, byte for byte, each time | `expected/other-owner/…/board.json` | `"text": "Repositories"` | `"text": "Repositorie"` |
| gives the expected document of `<key>`, byte for byte, each time | `org-work-board/kind.js` | `function makeTree(documents) {` | `let made = 0; function makeTree(documents) { if ((made += 1) % 2 === 0) documents = [{ .../** @type {object} */ (documents[0]), organization: "x" }];` |
| gives the expected document of `<key>` from frozen data, and from data with its fields reversed | `org-work-board/kind.js` | `const model = read.value;` | `const model = read.value; documents[0].seen = true;` |
| gives the expected document of `<key>` from frozen data, and from data with its fields reversed | `org-work-board/kind.js` | `` title: `${model.organization} `` | `` title: `${Object.keys(documents[0])[0] === "schema" ? "" : "~"}${model.organization} `` |
| keeps every key when the board gains a repository, and a repository an issue | `org-work-board/places.js` | `` prefix: `repository/${repo}/runs/` `` | `` prefix: `repository/${repo}/runs/${own.rows.length}/` `` |
| keeps every key when the board gains a repository, and a repository an issue | `org-work-board/places.js` | `` prefix: `repository/${repo}/runs/` `` | `` prefix: `repository/${repo}/runs/${read.length}/` `` |

**`deterministic/boards/parts.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives the elements it should for the same frozen arguments each time, never the same object | `parts.js` | `export function footerLines(path) {` | `let made = 0; export function footerLines(path) { if ((made += 1) > 1) return [];` |

**`deterministic/boards/reading.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| reads entries under issue numbers alike each time and in any order, and changes nothing in them | `reading.js` | `first - second` | `second - first` |
| reads a list's first document and a document of a schema alike each time, and changes nothing in them | `reading.js` | `read(documents[0])` | `read(documents.at(-1))` |

**`nonfunctional/boards/org-work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| gives a valid tree or problems for data damaged at any place | `org-work-board/read.js` | `isObject(value) && Object.hasOwn(value, field)` | `Object.hasOwn(value, field)` |
| makes a board of 40 repositories in a stated time | `the case's file` | `LIMIT = 30_000` | `LIMIT = 0` |
| makes a board of 60 issues in three repositories that each wait on every other, in a stated time | `the case's file` | `LIMIT = 30_000` | `LIMIT = 0` |
| makes a board whose landings stand 60 years apart, in a stated time | `the case's file` | `LIMIT = 30_000` | `LIMIT = 0` |
| makes a board whose landings stand 60 years apart, in a stated time | `org-work-board/weeks.js` | `MOST_WEEKS = 520` | `MOST_WEEKS = 52000` |

**`e2e/boards/org-work-board/kind.test.js`**

| Case | In | As it is | As planted |
|---|---|---|---|
| makes a fixture board's tree through the package's name, and the command draws it | `the case's file` | `"example-games"]` | `"example-gamez"]` |
| makes a fixture board's tree through the package's name, and the command draws it | `boards/other-owner/…/board.json` | `/example-games/g` | `example-gam` |

**The moved displays.** One fault in each, each failing the case of `deterministic/boards/work-board/kind.test.js` that
holds the three expected documents of the repository work board:

| Module | Planted |
|---|---|
| `runs/tree.js` | the caption of the units, `landed;` as `lande;` |
| `runs/tiles.js` | the Tile `Landed` named `Merged` |
| `runs/flow.js` | `LARGE_FRAME.foot` 171 |
| `runs/clock.js` | `JOIN_SECONDS` 60 minutes |
| `runs/waits.js` | the ranking by the fewest waiting first |
| `runs/inspector.js` | `part of` as `within` |
| `runs/systems.js` | the archived entry's words, a colon for its comma |
| `runs/context.js` | a Card's line keyed by its number without `#` |

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D1
and D2 are the places of two tests, and D4 is what the tests hold beyond the plan's tables; D3 is the words of one
caption; D5 is what one function is given.

### D1. No figure for a board with no Row

- **Plan:** [The boards of runs](plan.md#the-boards-of-runs), the entry for `runs/flow.test.js`: the case on no filing
  day also asserts, through `runsTab`, that a board with no Row has no `flow`.
- **Built:** that case of `test/component/boards/runs/flow.test.js`, `says so where no issue has a filing day`, asserts
  the words for no filing day alone. That a board with no Row has no figure is held by `draws no flow for a board with
  no Row` in `test/component/boards/work-board/runs.test.js`, which the plan gives too.
- **Why:** `runsTab` stands in `src/boards/work-board/runs.js` and leaves the figure out itself, so its own test file
  holds it, once.
- **The plan's basis:** one component test file for each module, at its path ([The tests](plan.md#the-tests)), within
  the design's one folder for each named test set ([§5](../architecture.md#5-the-repositorys-layout)).

### D2. The file a board is made from

- **Plan:** [The repository work board's own modules](plan.md#the-repository-work-boards-own-modules), the entry for
  `work-board/context.test.js`: the case on the file the board is made from stands there.
- **Built:** the case, `names the file the board is made from, and what is right where the two differ`, stands in
  `test/component/boards/work-board/kind.test.js`. It takes the footer from the document of `workBoard.makeTree`, and
  the words and the address it expects are those it held before.
- **Why:** `makeTree` of `src/boards/work-board/kind.js` makes the footer now, and `context.js` no longer does.
- **The plan's basis:** as D1's ([The tests](plan.md#the-tests), [§5](../architecture.md#5-the-repositorys-layout)).

### D3. The words for one week left out

- **Plan:** [The Tab Run record](plan.md#the-tab-run-record), the caption `weeks/left-out`: "`<n>` weeks with no landing
  are left out between the first and the last", for any number over 0.
- **Built:** `weeksOf` of `src/boards/org-work-board/weeks.js` writes `1 week with no landing is left out between the
  first and the last` for one, and the plan's words for more. The case `says that one week is left out` of
  `test/component/boards/org-work-board/weeks.test.js` holds it; no expected document has the caption.
- **Why:** 521 weeks with a landing in all but one of them leave one week out, and the plan's words name more than one.
- **The plan's basis:** the port of the template
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)), which draws every week from the first landing
  to the last and so has no words for one left out. The bound of 520 weeks and its caption are the plan's own
  ([Risks & edge cases](plan.md#risks--edge-cases)).

### D4. Tests beyond the plan's tables

- **Plan:** [component](plan.md#component) and [nonfunctional](plan.md#nonfunctional), whose tables give the cases and
  their titles; and [Test files](plan.md#test-files), by which `component/boards/org-work-board/models.js` takes the
  finders of `../runs/models.js`.
- **Built:** every case of the tables, and three more in the component set:

  | Case | What it holds |
  |---|---|
  | `requires a nameless entry's name alone, whatever its data and however many there are`, in `org-work-board/read.test.js` | An entry with an owner and no name gives `field-required` at the entry and no other problem, whatever repository its data names; two such entries are not taken for one repository listed twice |
  | `says that one week is left out`, in `org-work-board/weeks.test.js` | [D3](#d3-the-words-for-one-week-left-out) |
  | `ends the flow on the tracker's day where the data was generated on none`, in `work-board/kind.test.js` | The cumulative flow ends on the day of `asOf` where `generated` is missing or names no day |

  Some of the tables' cases hold more than their row gives: a key that would pass 160 characters, a commit whose
  seventh character is two code units, data with no `source`, and a closed landing with no date. Five have other
  titles, each for what its row gives; those five are in [Each new case seen failing](#each-new-case-seen-failing).
  A test file that needs the finders imports them from `../runs/models.js` itself.
- **Why:** where the code is wrong in what one of the three holds, no other case fails.
- **The plan's basis:** a board's definition is pure and makes its document from the data alone
  ([§6.2](../architecture.md#62-module-1-dashboards-js)), so made-up data reaches all three in the component set.

### D5. What the inspector's order is made from

- **Plan:** [`src/boards/runs/inspector.js`](plan.md#srcboardsrunsinspectorjs), the table of its functions:
  `subjectsOf(boards, graph)`.
- **Built:** `subjectsOf(boards, graph, place)`, which that module alone calls.
- **Why:** each subject carries the identity that its entry's keys are made of, `#<n>` on a repository's own board and
  `<owner>/<name>#<n>` on this one, and the place says which.
- **The plan's basis:** the functions behind the package's entry point are none of the surfaces that
  [§9](../architecture.md#9-extension-and-stability) promises.
