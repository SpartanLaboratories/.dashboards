# Implementation plan: the org work board's JavaScript definition

Covers: `SpartanLaboratories/.dashboards#9`, "The org work board's JavaScript definition", unit `js-org-work-board` of
[`../architecture.md`](../architecture.md#11-decomposition), the sixth unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md#11-decomposition), unit `js-org-work-board`; it is binding:
sections [1](../architecture.md#1-requirements), [3](../architecture.md#3-assumptions),
[4](../architecture.md#4-non-goals), [5](../architecture.md#5-the-repositorys-layout),
[6.1](../architecture.md#61-the-contract-contract), [6.2](../architecture.md#62-module-1-dashboards-js),
[7](../architecture.md#7-interactions), [8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards),
[8.6](../architecture.md#86-the-org-work-board-and-organizationpage),
[8.8](../architecture.md#88-the-organizations-rules), [9](../architecture.md#9-extension-and-stability),
[11](../architecture.md#11-decomposition) (the row of unit 6 and the follow-up row F7) and
[12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-9-js-org-work-board`.

Research: none; the unit rests on the design, the contract, the package's code and the template the board is drawn by
today.

This plans the second kind of board of `dashboards-js`: the code that reads an organization's work board data file,
`board.json` (schema `org-work-board/2`, and `/1` alike), checks it, and makes its `board-elements/1` document; the
move of what both boards draw into a folder of its own; the two fixture boards the new kind is held to; and their
expected documents.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

The skill's files are cited by their path below the dashboards skill, as `templates/work/org-board.html:886`; a line
number alone, as `:887`, is of the file its sentence names. The lines are those of the skill's commit `0edc08d`.

## Requirements

`dashboards-js` gains its second kind of board, the org work board. Its code takes the org work board's data file
(`org-work-board/2`, and `/1` read alike) and makes the board's `board-elements/1` document: what the skill's template
draws of the same data, as elements that any renderer can draw. The kind joins `boardKinds`, so that every reader of the
registry finds it, and the `preview` command draws the document it makes. Each repository's runs are drawn by the parts
that draw them on the repository work board, and not by a second set.

**What the board shows**, from top to foot:

- a header: the title, what the board is, when its data was generated, how many repositories stand on it and how many
  of them have work-board data, the organizations; and six Tiles that count the runs of every repository together;
- the Tab `Repositories`: a Panel for each repository of the organization, then a Panel for each sub-organization with
  its repositories' Panels in it. A repository's Panel holds its name, its default branch, where its data was read
  from, the links to its own boards, its figures, the figure of its issues filed and landed day by day, its issues as
  a tree, and its Legend;
- the Tab `Run record`: every run of every repository on one clock, grouped by repository, and the runs landed in each
  repository by ISO week;
- the Tab `Blocking`: the open issues that something waits on, across the repositories, ranked;
- the inspector: an entry for each issue, for each day of each repository's figure, and for each repository's week;
- the Context: each repository's roadmap, its unscheduled issues, its boards and documents, and the repositories the
  board does not show, each with its reason; then the footer.

### Acceptance

1. `boardKinds` holds the kind `org-work-board`, whose schemas are `org-work-board/1` and `org-work-board/2`. The same
   data under either name gives the same document.
2. Two org work boards stand among the fixture boards, each named in the fixture boards' index and each with its
   expected `board-elements/1` document. The kind makes each expected document from its data, on Linux and on Windows.
   Every made document is valid, and every board it opens by a key is named by a valid document key.
3. Each repository's issues are drawn by the code the repository work board uses: a gating test holds each fixture
   repository's tree on the org work board equal to its tree on its own board, but for the names of the keys and for
   what one title opens. The folder `28-Reader-page` makes no key, so its own board opens the file and this one its page
   on GitHub ([Repositories, places and names](#repositories-places-and-names)). On other data the title of an issue of
   another repository differs too, since this board opens the boards of all its repositories.
4. The repository work board's three expected documents do not change by a byte, and its public behaviour does not
   change: the same data gives the same document and the same problems, in the same words and at the same places.
5. Data at fault gives every problem found, each by its rule and its place, and makes no document. Nothing throws, for
   any JSON value.
6. An issue's title opens its board by its key, in a live copy and in a committed one, whether or not the data says
   that the board stands on GitHub. A repository's state board and its `docs/plans/README.md` open their page on
   GitHub. So does an issue board whose folder makes no key, where GitHub holds it (`boards`); one that GitHub does not
   hold yet (`unlinked`) and whose folder makes no key has neither a key nor a page, and its title opens nothing.
   `openFile` names the board's own data file and nothing else.
7. A document's `ideas`, whatever they hold, change nothing and are no fault.
8. The copy of the skill's fixture differs from it only in the strings that
   [the mapping](#board-1-a-copy-with-every-name-and-sentence-made-up) lists.
9. A clean copy of the change passes every test set and the type check after `npm ci`, and continuous integration
   passes on Linux and Windows. Each new test case is seen to fail once, for the reason it names, before it passes.
10. The size of each expected document, the time the kind takes on each fixture board, and the time the large made-up
    board takes stand in `final-implementation.md`, with what was read of each expected document in the preview.
11. `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` and `contract/README.md` say what the change adds; every link and
    anchor in them resolves; no name of a private repository stands in anything that is committed.

## Current state

Baseline: commit `093237188bb73cf4c6864a5298682afb150df94f` (`main`, after the repository work board landed). At it
`dashboards-js` is private, at `0.1.0-SNAPSHOT`
(`dashboards-js/package.json:3`), has no runtime dependency, and holds one kind of board. Paths below are under
`dashboards-js/` unless they begin with `contract/` or `docs/`.

- **The registry.** `src/kinds/shipped.js:10` ships `boardKinds = addBoardKind(emptyBoardKinds, workBoard)`. A kind is
  `{ id, schemas, makeTree }` (`src/kinds/types.js:24-28`); `makeTree(documents)` returns an `Outcome`,
  `{ success: true, value }` or `{ success: false, problems }` (`src/kinds/outcome.js:43`, `:56`). A schema name belongs
  to one kind (`src/kinds/registry.js:109-111`), and `boardKindOfDocument` finds a data document's kind by the `schema`
  it names (`registry.js:141-151`). `org-work-board` is already one of the kinds' names in `src/kinds/ids.js:9` and in
  both contract schemas, and the registry's tests already use its two schema names: no schema of the contract changes.
- **The boards' shared code**, `src/boards/*.js`: `calendar.js` (days and times as whole numbers, UTC), `links.js`
  (names, keys, addresses, the actions that open them), `names.js` (steps, passes, findings, kinds of work),
  `parts.js` (lines, titles, Chips, captions, facts, Cells, Legends, and the `Place` a part is made for,
  `parts.js:13-22`), `prose.js`, `reading.js` (readers that check each value and give each fault as a rule problem at
  its place) and `words.js`.
- **The repository work board**, `src/boards/work-board/`: `types.js`, `read.js`, `states.js`, `forest.js`, `row.js`,
  `run.js`, `runs.js`, `flow.js`, `record.js`, `clock.js`, `waits.js`, `context.js`, `header.js`, `inspector.js` and
  `kind.js`. No module of `src/boards/` imports from it. Its Rows are built for a **place**,
  `{ prefix, repo, boardOf }` (`work-board/row.js:489-541`), made so that a second board can draw them; the board's own
  place is `placeOf` (`work-board/kind.js:30-41`). Its other displays take the model of one repository: the Tiles
  (`header.js:93`), the flow (`flow.js:51`, `:403`), the clock (`clock.js:90`, `:365`), the waits (`waits.js:75`,
  `:461`), the inspector (`inspector.js:378`) and the Context (`context.js:151`). `makeTree` (`kind.js:50-76`) reads
  the first document, makes the tree of issues and puts these together.
- **Purity.** `test/gating/src.test.js` walks `src/boards/`, `src/elements/`, `src/kinds/` and `src/preview/`
  (`src.test.js:14`, `:62-69`) recursively: no clock, no environment, no file, no network, no random number, every
  import relative and ending `.js`. A new folder below `src/boards/` is held without an edit.
- **The fixture boards.** `contract/fixtures/boards/index.json` names three repository work boards; each has its
  expected document at the same key below `contract/fixtures/expected/`. `test/gating/contract/fixtures.test.js`
  (`:805`, `:842`) holds the index, each revision (the SHA-256 of the file's bytes), and that `fixtures/boards/` holds
  only what the index names. Its own list of files with their SHA-256s covers `fixtures/<schema name>/` alone, so a new
  fixture board changes no line of it. `test/gating/boards/write-expected.js:15` writes the expected documents of every
  kind the registry ships, so it writes the new kind's with no edit.
- **What draws the board today.** The dashboards skill's `templates/work/org-board.html` draws it from `board.json`:
  the Tabs `Repositories` and `Source` (`:574-575`) with `Run record` and `Blocking` set before `Source` (`:730`), a
  repository's head (`:886-887`), the Context (`:916-931`) and the weeks (`:1541-1602`). Nothing makes
  `board-elements/1` of the data.
- **What the data holds.** The generator writes `docs/plans/org-work-board/board.json` (committed) and
  `docs/plans/.live/org-work-board/board.json` (live) with `schema` `org-work-board/2`: `{ schema, organization, url,
  generated, repositories, organizations: [{ owner, url, parent, repositories }], notShown: [{ repository, url, why }]
  }`; a live one adds `live: true` and may add `siblings`. A repository is `{ owner, name, url, defaultBranch, head,
  source, links, boards, unlinked, board }`. `source` is `{ file, view, generated, asOf }` or null, `view` being `live`
  or `committed`; `links` is `{ workBoard?, repoBoard?, readme? }`; `boards` holds, under an issue's number, `{ path,
  ref }`: the page of an issue's board and the branch or commit at which GitHub holds it; `unlinked` lists the issues
  whose board GitHub does not hold yet, `{ issue, path, branch, why }`; `board` is that repository's own `work-board/1`
  data, or null. `source` and `board` are null together. The skill's own check (`plan/scripts/check.js:1663`,
  `checkOrgBoard`) holds `/1` and `/2` to the same requirements.
- **`ideas`.** The generator writes none and the template draws none; a document written earlier may still hold some,
  and the skill's fixture does.
- **The architecture** settles this unit as unit 6 of [`../architecture.md`](../architecture.md#11-decomposition), with
  the notes dated 2026-12-26: no Ideas Panel is drawn; each repository's figure of issues filed and landed and the Tabs
  `Run record` and `Blocking` are part of the unit; the template's Tab `Source` is not
  ([8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards) and F7); how the board follows runs between two
  landings is left open, to be settled with unit 14
  ([8.6](../architecture.md#86-the-org-work-board-and-organizationpage)).

**What the code as built decides, where the architecture leaves it open**

- A key of a document is `<owner>/<name>/<path>`, at most 160 characters, lower case (`links.js:80-96`, `:180-182`;
  `src/elements/patterns.js:29-39`, `:107`); a folder such as `5-Shared-names` makes none.
- `openFile` names a file of the board's **own** repository (`contract/README.md:170`). The org work board stands in one
  repository and draws many, so for a file of another repository the contract has `openBoard` and `openLink`.
- A kind reads the documents that the index lists for the board, and the index names a document once
  (`document-key-once`, `contract/README.md`). A repository's `board.json` is named under its own board, so the org work
  board's kind reads its one document alone.
- An element has a tone and no strength (`contract/README.md`), so a figure that the template draws darker for more
  says its number and has no ramp.

The plan rests on no fact from outside the repository and the dashboards skill.

## Assumptions

Each states what would change if it turned out false.

- **A1. One repository's faulty data refuses the board.** A fault in one repository's nested data gives no document,
  as a fault in a repository work board's data does, and names its place, such as
  `/repositories/2/board/rows/4/status`. If a board with one faulty repository should still show the others, the
  reading would keep a repository's problems on its entry and its Panel would name them.
- **A2. Two fixture boards are enough:** the skill's own, with its names made up again, and one made up for what that
  one never shows. If a case of the data at large shows in neither, a third is added, with no code to change for it.
- **A3. A repository's name opens its GitHub page, and the words `repository work board` open that board** by its key.
  If the name should open the board, one action moves from one element to the other.
- **A4. The words of the template that speak of its page are left out** (that it follows the checkouts every few
  seconds, that a chosen Cell clears when it is chosen again); its words that say what the data holds stay. If an
  application needs words for how it follows a board, they are the application's own.
- **A5. An issue of a repository that is not on the board is shown by its label**, `<name>#<n>`, and opens its issue
  page on GitHub. If the data came to name such an issue's board, that board would open instead.
- **A6. A repository listed twice, or a nested board that names another repository than its entry, is a fault of the
  data.** Where no repository holds data, the Panels and the counts of zero stand and an empty Tab is left out. A
  landing with no date is counted and said, and stands in no week. If the generator came to write a repository in two
  places, the reading would have to say which one it keeps.
- **A7. A repository's day and a repository's week each have a form of selection key**, `day:<owner>/<name>:<date>`
  and `week:<owner>/<name>:<YYYY>-W<ww>`, named in `contract/README.md`. The schema holds a selection key only to a
  character that is not white space, so no schema changes. If a reader came to need a list of the forms, it would be
  the contract's to give.
- **A8. The repository work board's displays do not change.** Parts that both kinds need move out of its folder; its
  three expected documents prove that nothing it shows moved with them.
- **A9. The shapes above stand for the organization's own file.** They come from the generator, the skill's check and
  its made-up files, and not from a real `board.json` of the organization. If a real one holds a value of another
  form, the kind refuses it by its rule and place, and the reading is corrected.

## Non-goals

- **The same board in Kotlin.** `kotlin-org-work-board` (#19) makes it later, from the same documents, and is held to
  the expected documents this change adds.
- **The HTML board's own renderer.** The skill's template goes on drawing the org work board from its data; nothing in
  the skill changes.
- **The template's Tab `Source`**, which shows the board's data file as text: its form as elements is follow-up F7 of
  the architecture, for this board as for the repository work board.
- **The Ideas Panel.** The template draws none.
- **Following the runs.** Between two landings an application shows the board as its `board.json` was last written.
  How it follows the runs is settled with the registry and the Workspace source (#17).
- **An action that opens a file in another repository's checkout.** The contract has none, and this change adds none.
- **Any change to the contract's schemas, tokens or vocabulary, to `src/elements/`, `src/preview/` or `src/cli/`,** or
  to a dependency, a version or the continuous integration.
- **Two follow-ups of the repository work board stay where they are:** a Row with no title of its own named by its
  number alone in the run record, the clock, `Blocking`, the Context and a day's entry; and the reckoning and drawing
  of a loop of waits. This change moves and widens the code of those displays without changing what they show.

## Design

The org work board is a second kind of board beside the repository work board. What both draw moves to a folder both
import, is made to serve several repositories, and keeps the repository work board's documents to the byte; the new kind
reads its one data document and arranges the shared displays and its own.

### Modules

Four layers, each importing only from those before it:

| Layer | What stands there |
|---|---|
| `src/elements/`, `src/kinds/outcome.js` | as built, unchanged |
| `src/boards/*.js` | what any board uses: days and times, names and addresses, words, parts, reading |
| **`src/boards/runs/`** (new) | the runs of one repository or of several: their data, their states, and the displays made of them. It is no kind of board |
| `src/boards/<kind>/` | one kind of board: what only it reads, says and arranges |

No module of `src/boards/` imports from a folder below it, and none of `src/boards/runs/` imports from a kind. The
folder stands apart from `src/boards/*.js` because its modules know what a run, a Row and a review are, which the
others do not; it stands apart from `src/boards/work-board/` because two kinds use it. Moved files are moved with
`git mv`, so that their history follows them.

| File | From | What changes in it |
|---|---|---|
| `src/boards/runs/types.js` | `work-board/types.js` | `Moment` becomes an alias of `reading.js`'s |
| `src/boards/runs/states.js` | `work-board/states.js` | nothing but its place |
| `src/boards/runs/read.js` | `work-board/read.js` | the readers that no run needs move to `reading.js`; `workBoardReader` is given the repository whose board it reads |
| `src/boards/runs/forest.js` | `work-board/forest.js`, and `parentsOf` from `work-board/record.js` | nothing but the function that joins it |
| `src/boards/runs/row.js` | `work-board/row.js` | `issueIn(repo)` is added |
| `src/boards/runs/run.js` | `work-board/run.js` | nothing but its place |
| `src/boards/runs/tree.js` | the tree, its counts and its Legends, from `work-board/runs.js` | keys begin with the place's `prefix` |
| `src/boards/runs/tiles.js` | the Tiles, from `work-board/header.js` | they count over several boards |
| `src/boards/runs/systems.js` | the systems' Legend, from `work-board/context.js` | which systems it lists, and its words, are given |
| `src/boards/runs/context.js` | the lines of the Context's Cards, from `work-board/context.js` | each is given its key and its place |
| `src/boards/runs/flow.js` | `work-board/flow.js` | its frame, its axis, its words and its day's key are given |
| `src/boards/runs/clock.js` | `work-board/clock.js` | over several boards, with a heading for each repository |
| `src/boards/runs/waits.js` | `work-board/waits.js` | over several boards |
| `src/boards/runs/inspector.js` | `work-board/inspector.js` | over several boards |
| `src/boards/work-board/kind.js`, `header.js`, `runs.js`, `record.js`, `context.js` | the same files | what only the repository work board says and arranges |
| `src/boards/org-work-board/kind.js`, `types.js`, `read.js`, `places.js`, `header.js`, `repositories.js`, `weeks.js`, `record.js`, `context.js` | new | what only the org work board reads, says and arranges |

The layers, each arrow an import:

```mermaid
flowchart BT
    elements["src/elements/ and src/kinds/outcome.js"]
    shared["src/boards/*.js"]
    runs["src/boards/runs/"]
    work["src/boards/work-board/"]
    org["src/boards/org-work-board/"]
    shared --> elements
    runs --> shared
    work --> runs
    org --> runs
    work --> shared
    org --> shared
```

The data's way through the new kind:

```mermaid
flowchart LR
    data["board.json"] --> read["readFirst, readOrgBoard"]
    read --> model["model, with each repository's model and forest"]
    read -- "faults" --> failure["failure, with every problem"]
    model --> places["placeOf, boardsOf: the everywhere place,<br/>each repository's place and flow"]
    places --> displays["header, Repositories, Run record, Blocking,<br/>Context, footer, inspector"]
    displays --> tree["boardElements"]
```

### The rule that keeps the repository work board's bytes

Every shared display is given **the repository of each issue it draws**, and a **place** that says whose issues need
no name:

- `Place` stays `{ prefix, repo, boardOf }` (`src/boards/parts.js:13-22`). `repo` is the repository whose issues are
  written with their number alone, `#47`. **An empty string stands for a display of several repositories**: there
  every issue is written with its repository, `<name>#47`, and its part of a key is `<owner>/<name>#47`.
- `issueIdentity`, `issueLabel` and `selectionKey` (`src/boards/links.js:30-53`) already give the same key, label and
  selection key for an issue with no `repo` and for one whose `repo` is the place's own. So a shared display may give
  every issue its repository, `issue.repo ?? model.repo`, and the repository work board's bytes stay the same.
- A place whose `repo` is empty is never given an issue without a repository. `proseGroup`, `referenceLine` and the
  Rows of a tree, which read issues out of a repository's own text, are only given a repository's own place.
- `boardOf(number, repo)` answers for any issue: the action that opens its board, or `undefined`.

Two kinds of place follow on the org work board: **a repository's own place**, for its Panel, its Context lines and
its days (`prefix` `repository/<owner>/<name>/runs/`, `repo` that repository), and **the everywhere place**, for the
Tiles, the clock, the weeks, `Blocking` and the inspector (`repo` empty).

### What every board shares

**`reading.js`** (286 lines today, about 500 to 540 after the change) takes from `work-board/read.js:38-198` the
readers that no run needs, unchanged in what they accept and say: `isName`, `readRepository`, `readName`, `readStamp`,
`readMoment`, `made`, `withOneOf`, `onceBy` and `modelled`, all exported, and the typedef `Moment`, which
`runs/types.js` goes on naming as `import("../reading.js").Moment`. It then imports `calendar.js` and, for
`readDocument`, `../kinds/outcome.js`; no import goes back. New:

```js
/** Reads an object whose names are issue numbers, as pairs in the order of the numbers.
 *  @template T @param {Reader<T>} entry
 *  @returns {Reader<readonly (readonly [number, T])[]>} */
export function numberedOf(entry)

/** @template T
 *  @param {readonly unknown[]} documents  the board's documents, the first the one that names it
 *  @param {(document: unknown) => Outcome<T>} read
 *  @returns {Outcome<T>}  what `read` makes of the first document; a `data-document` problem where there is none */
export function readFirst(documents, read)

/** @template T
 *  @param {unknown} document
 *  @param {readonly string[]} schemas  the schema names it may carry, in the order the message names them
 *  @param {(document: Readonly<Record<string, unknown>>) => Reader<T>} readerOf
 *  @returns {Outcome<T>} */
export function readDocument(document, schemas, readerOf)
```

- `numberedOf`: a value that is no object is `field-type`. A name is a number where it matches
  `/^[1-9][0-9]*$/u` and is a safe integer; another is `field-form` at `[...path, name]`, made by
  `wrongForm("under an issue's number, a whole number of 1 or more", name, [...path, name], found)`. An entry its
  reader gives nothing for is left out. The list and its pairs are frozen and stand in the order of the numbers.
- `readFirst`: something that is no list, or an empty one, is `data-document` at `""`,
  `must be a list that holds the board's data. Received …`, as the repository work board says today.
- `readDocument`: a document that is no object, or that names no schema, is `data-document` at `""`,
  `must be an object that names its schema, <a> or <b>. Received …`; another schema is `data-document` at `/schema`,
  `must be "<a>" or "<b>". Received …`. With one schema name the messages are today's to the byte. A document it knows
  is read with `readerOf(document)(document, [], found)`, and `problemsOf(document, found)` gives the problems in the
  document's order.
- `checkOnce(entries, identity, identityPath, found, where = "in its list")` (`reading.js:256-273`): the message becomes
  `must stand once ${where}. …`, today's words for today's callers.

**`calendar.js`** takes the ISO week, by whole numbers alone, beside `weekdayOfDay` (`calendar.js:66-69`):

```js
/** The ISO 8601 week a day stands in: Monday to Sunday, numbered in the year its Thursday stands in.
 *  @param {number} days  days since 1970-01-01
 *  @returns {Readonly<{ year: number, week: number, monday: number }>} */
export function weekOfDay(days)

/** `2026-W53`: the year in four digits, `-` before them for a year below 0, and the week in two.
 *  @param {Readonly<{ year: number, week: number }>} week @returns {string} */
export function formatWeek({ year, week })
```

`monday = days - ((weekdayOfDay(days) + 6) % 7)`; `year` is the year of `monday + 3`;
`week = 1 + Math.floor((monday + 3 - dayNumber(year, 1, 1)) / 7)`. Values that a test holds: 2026-12-28 to 2027-01-03
are 2026-W53; 2027-01-04 is 2027-W01; 2020-12-31 and 2021-01-03 are 2020-W53; 2024-12-30 is 2025-W01; 1970-01-01 is
1970-W01; 9999-12-31 is 9999-W52; and 0000-01-01 is week 52 of the year before it, written `-0001-W52`, without a
throw.

**`links.js`** takes the addresses of GitHub and one way to open a board:

```js
/** @param {string} name  an owner, or `<owner>/<name>` @returns {string}  its page on GitHub */
export function githubUrl(name)

/** The page GitHub shows of a file at a branch or commit.
 *  @param {string} repo @param {string | undefined} ref @param {string | undefined} path
 *  @returns {string | undefined}  nothing where `ref` or `path` is not given or makes no address */
export function fileUrl(repo, ref, path)

/** @param {string} repo @param {string} path @returns {string | undefined}
 *  the document key of a file, or nothing where it makes none of the contract's form */
export function documentKey(repo, path)

/** The action that opens a board by its page: by the key of the data file beside the page, else its page on GitHub.
 *  @param {string} repo @param {Readonly<{ path?: string, ref?: string }>} page @param {string} [data="plan.json"]
 *  @returns {Action | undefined} */
export function boardLink(repo, { path, ref }, data = "plan.json")
```

- `fileUrl` gives `https://github.com/<repo>/blob/<ref>/<path>`, each segment of `ref` and of `path` written with
  `encodeURIComponent` and the `/` between them kept. `ref` and `path` must each match the contract's `path` form and
  be well-formed text (`isWellFormed()`), else there is no address. What `encodeURIComponent` leaves as it is,
  `A` to `Z`, `a` to `z`, `0` to `9` and `- _ . ! ~ * ' ( )`, and its UTF-8 for the rest, is part of the board's
  bytes, so the Kotlin kind writes the same.
- `documentKey` gives `${keyPrefix(repo)}/${path}` where that is a document key of at most 160 characters.
  `boardAction` (`links.js:175-186`) uses it, and gives what it gave.
- `boardLink` takes the folder of `path`, sets `data` beside it, and gives `openBoard` where that makes a key; else
  `openLink` of `fileUrl(repo, ref, path)` where that is an address; else nothing. A repository's own work board is
  `boardLink(repo, { path: "docs/plans/index.html", ref: defaultBranch }, "board.json")`. A path of another form opens
  nothing and is no fault: it says where a page is, and a reader of the board can still read the words beside it.

**`parts.js`** takes, from `work-board/context.js:165-178`, `footerLines(path)`, the two lines both kinds end with: the
board's own data file and what is authoritative over it, keys `footer/line`, `footer/line/words`, `footer/line/file` and
`footer/authority`, words as today. Its doc of `Place.repo` says what an empty string means ([the
rule](#the-rule-that-keeps-the-repository-work-boards-bytes)).

### What the boards of runs share

What the inspector is given of one repository's board, a typedef of `inspector.js`:

```js
/** @typedef {Readonly<{ model: WorkBoard, forest: Forest, place: Place, flow: Flow, setting: FlowSetting }>} Inspected */
```

The names are those of the typedefs as built: `WorkBoard` (`types.js`), `Forest` (`forest.js`), `Place` (`parts.js`),
`Flow` and `FlowDay` (`flow.js`).

**`read.js`** (`work-board/read.js:31`, `:216-461`, `:471-485`). `WORK_BOARD_SCHEMA` (`"work-board/1"`);
`workBoardReader(own)`, the reader of a repository's data for the repository `own`, which a nested board is read with at
its own path; `readWorkBoard(document)`, which is `readDocument(document, [WORK_BOARD_SCHEMA], …)` with `own` the
document's `repo` where that is text, else `""`. `readLocality`, `readAsBuilt` and `byIssue` stay here, since they read
a run's words. Everything it accepts and says stays as it is.

**`row.js`.** `asIssue(row)` (`work-board/row.js:61-63`) stays for a list drawn in a repository's own place. New
`issueIn(repo)` → `(row) => ({ number: row.issue, repo, title: row.title })`, for a display of several. It is a
function that gives a function because `rows.map(asIssue)` passes the index as a second argument: `asIssue` must not
take an optional second parameter.

**`forest.js`** gains `parentsOf(model)` from `record.js` (`work-board/record.js:56-60`), unchanged.

**`tree.js`** (from `work-board/runs.js:41-279`, `:292-304`). `runsOf(model, forest, place)` → the elements of one
repository's runs, in the order the repository work board draws them today: the Group of the tree, the caption that
counts its units, the Text `No runs recorded yet.` where there is no Row, then the Legends (states, reviews,
dependencies, marks, impact, each only where the board draws one of its marks). Keys are `${place.prefix}tree`,
`${place.prefix}units`, `${place.prefix}none`, `${place.prefix}group/…` and `${place.prefix}legend/…`; with the prefix
`runs/` they are today's.

**`tiles.js`** (from `work-board/header.js:41-154`). `tilesOf(models, note, place)` → the six Tiles, counted over every
model's Rows together, their keys as today. `note` is the caption of the first Tile: `n tracking issues` on the
repository work board, `n tracking issues in m repositories` on the org work board. Up next's issues are made with
`issueIn(model.repo)`, so that the place decides their label.

**`systems.js`** (from `work-board/context.js:181-224`). `TONES`, `systemEntries(key, model, slugs, { none, before = ""
})` → one Legend entry for each colour the systems of `slugs` have, in the order of `TONES`, keys `${key}/<tone>`, words
`before` and the names (`top`, else `name`, else the slug) joined with `, `, or `none` for what has no system;
`systemsLegend(key, model, slugs)` → the Legend `Systems` with those entries (`none` `no system colour`) and the
archived entry where a Row of the model is marked as of an archived system (`systemArchived`,
`work-board/context.js:220`), or `undefined` where there is no entry. The repository work board gives the key
`legend/systems` and the systems of its unarchived Rows, then of its unscheduled issues, as today.

**`context.js`** (from `work-board/context.js:25-139`). The lines of the Context's Cards, each kind arranging them in
its own Cards: `countLine(key, count, asOf)`; `roadmapLines(key, model, place, { entryStates })`, each tracking issue
with its items, an entry's own state word only where `entryStates` is set (off on the repository work board, which draws
none today); `unscheduledLines(key, model, place)`; `boardLines(key, rows, place)`, a line for each Row given, its title
and `issue board`; `documentLine(key, name, action, what)`.

**`flow.js`** (`work-board/flow.js:51-97`, `:403-427`). `flowModel(rows, boardDay)` → what it makes today, given the
Rows and the board's day. `flowOf(flow, setting, place)` → the figure, its Legend, its notes and its list of days. A
**setting**:

```js
/** @typedef {Readonly<{
 *    key: string,                          // what its elements' keys begin with
 *    about: string,                        // what its days' entries' keys begin with
 *    dayKey: (day: number) => string,      // a day's selection key
 *    frame: FlowFrame,
 *    span?: Readonly<{ first: number, last: number }>,   // the axis, where several figures share one
 *    lede: (flow: Flow) => string,
 *    none: string,                         // what stands where nothing can be drawn
 *    kicker: string,                       // the first line of a day's entry
 *  }>} FlowSetting */
/** @typedef {Readonly<{ width: number, height: number, right: number, foot: number, open: boolean }>} FlowFrame */
```

`LARGE_FRAME` is today's: 640 by 196, the lines from 32 to 554 and from 10 to 170, `open N` written at the end.
`SMALL_FRAME` is 640 by 118, from 32 to 570 and from 10 to 98, without `open N`. `labelledDays(first, count, x, width)`
takes the width of the lines, since what fits depends on it: up to `floor(width / 48)` days are all labelled, up to
`floor(width * 7 / 48)` have their Mondays labelled, and above that the first days of the months; the step to the next
label, `Math.max(1, Math.floor((47 * count) / width))`, uses the same width. (522 gives 10 and 76, today's; 538 gives 11
and 78.) With a `span` the axis runs over it, and the caption that says there is no projection names its last day; the
lines begin at the left edge at the foot and run level to the right edge, whatever part of the axis has days of this
board. A day selects its own key, then its issues'. `flowOf` gives `undefined` no more: a caller leaves the figure out
for a board with no Row. The day's entry in the inspector is made from the same setting: its key `${about}/<date>`, its
first line the kicker. The Legend's words, the notes, the list of days and the day's text stay as they are.
`dayKey(day)`, `day:<date>`, stays exported: it is the repository work board's.

**`clock.js`** (`work-board/clock.js:90-109`, `:365-401`). `clockRuns(models)` → each run with the repository it is of,
the runs of a model by their start and the models in the order given, `unplaced` and the peak counted over all.
`clockOf(models, place, { lede, none, opensOnMost, headingOf })` → the clock. `opensOnMost` sets the window `Most at
once` first where two runs or more were active at once; `headingOf(repo)`, where given, sets a Text of the role
`heading` before the first run of each repository in a window, key `clock/<window>/repository/<owner>/<name>`. A run's
Row has the key `clock/<window>/<identity>`, the identity `#n` or `<owner>/<name>#n` as the place decides, the subject
`<owner>/<name>#n`, and the text `#n title`, since its repository stands above it.

**`waits.js`** (`work-board/waits.js:75-110`, `:461-502`). `waitsGraph(models, place)` → every model's Rows first, then
what they wait on. Issues are ordered by the place of their repository among the models, times 1,000,000, and their
number; an issue of a repository that is none of the models' stands after them, so on one model the order is today's.
`blockingTab(models, graph, place, { lede, none })`. An issue is named by its label, and by its title's words after it
where a Row gives it one. The label is `<name>#n` everywhere, in the Orbit too, where the template writes two letters of
the name.

**`inspector.js`** (`work-board/inspector.js:378-402`). `inspectorOf(boards, graph, place)`, `boards` a list of
`Inspected`: every board's Rows first; then, each over all boards in turn, the issues of the trees with no Row, the
issues that only `Blocking` names, the roadmaps' items and the unscheduled issues, each issue once; then each board's
days. A Row's entry is made from its own board's model, so that its system, what it landed into, its place in the tree
and its parent are its own repository's. Its parent is what its own board says, else the first board whose roadmap lists
it. An issue that several boards name takes the first title given. A dependency's state is the Row's where some board
has one.

### The repository work board after the change

- `kind.js`: `placeOf(model)` (`kind.js:30-41`) and `makeTree` (`kind.js:50-76`), which reads with `readFirst(documents,
  readWorkBoard)`, makes the forest and the `tree-depth` problem as today, and then `flow = flowModel(model.rows,
  model.generated?.day ?? model.asOf?.day)`, `graph = waitsGraph([model], place)`, `runsTab(model, forest, flow,
  place)`, `recordTab(model, place)`, `blockingTab([model], graph, place, …)` and `inspectorOf([{ model, forest, place,
  flow, setting }], graph, place)`.
- `runs.js`: the Tab `Runs`: its heading, its lede (live or not), the flow, then `runsOf(…)`; and its exported
  `FLOW`, the setting of this board's figure: `key` `flow`, `about` `about`, `LARGE_FRAME`, `dayKey`, no `span`, its
  lede, its none line and its kicker, so that every key stays as it is.
- `header.js`: `headerOf` (`header.js:162-169`), with its function and facts, and the Tiles from `runs/tiles.js`.
- `record.js`: `landedRuns`, `recordOf` and `recordTab`, which gives the clock this board's words and no heading.
- `context.js`: `contextPanel`, with this board's Cards, counts, `none` lines and Legend.

Its words, which become what it gives to the shared displays, exactly as they are today:

| Where | Words |
|---|---|
| The figure's lede | `The issues on this board, filed and landed, day by day: the band between the two lines is the work still open.` |
| The figure's none line | `No issue on this board has a recorded filing date: there is nothing to draw yet.` |
| A day's kicker | `issues on this board · one day` |
| The clock's lede | `Every run on one clock, a bar each, a segment per visit; where no run was active the clock is cut for every bar alike.` |
| The clock's none line | `No run on this board has a step time or a landing date recorded: there is nothing to put on the clock yet.` |
| `Blocking`'s lede | `The open issues something waits on, ranked by how many wait on each, directly or through others.` |
| `Blocking`'s none line | `Nothing open on this board has anything waiting on it.` |

### The kind

`src/boards/org-work-board/kind.js` exports `orgWorkBoard`, frozen:
`{ id: "org-work-board", schemas: ["org-work-board/1", "org-work-board/2"], makeTree }`. `makeTree(documents)`:

1. `readFirst(documents, readOrgBoard)`; a failure is returned as it is. Documents after the first are not read.
2. `place = placeOf(model)`, the everywhere place; `boards = boardsOf(model, place)`, what each repository with data
   is drawn from; `models`, their models, in the order the board shows the repositories;
   `graph = waitsGraph(models, place)`; `weeks = weeksModel(model)`.
3. `boardElements({ kind: "org-work-board", title: "<organization> · org work board", header: headerOf(model, place),
   tabs: kept([repositoriesTab(model, boards), recordTab(model, boards, weeks, place), blockingTab(models, graph, place,
   WAITS_WORDS)]), inspector: [...inspectorOf([...boards.values()], graph, place), ...weekEntries(weeks,
   model.organization, place)], legends: [], footer: [contextPanel(model, boards), ...footerLines(path)] })`, `path`
   being `docs/plans/org-work-board/board.json`, or `docs/plans/.live/org-work-board/board.json` where the board is
   live.

The board has no Legend of its own (`legends` is empty): a colour stands for a system of one repository, so each
repository's Panel and the Context each carry the Legend of what they draw. `src/kinds/shipped.js` becomes
`addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard)`.

### The data read

`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:

```js
/** @typedef {{ organization, generated?: Moment, live: boolean, repositories: readonly Repository[],
 *    organizations: readonly Organization[], notShown: readonly NotShown[] }} OrgWorkBoard */
/** @typedef {{ owner: string, parent?: string, repositories: readonly Repository[] }} Organization */
/** @typedef {{ owner: string, name: string, repo: string, defaultBranch?: string, head?: string, source?: Source,
 *    links: { repoBoard?: string, readme?: string }, boards: readonly (readonly [number, Page])[],
 *    unlinked: readonly Unlinked[], board?: { model: WorkBoard, forest: Forest } }} Repository */
/** @typedef {{ file?: string, view?: string, generated?: Moment, asOf?: Moment }} Source */
/** @typedef {{ path?: string, ref?: string }} Page */
/** @typedef {{ issue: number, path?: string }} Unlinked */
/** @typedef {{ repository: string, why?: string }} NotShown */
```

`repo` is `<owner>/<name>`, made by the reading. `read.js` exports `SCHEMAS` and
`readOrgBoard(document)` → `Outcome<OrgWorkBoard>`, through `readDocument`. **A field is required only where the
board needs it to say which organization, repository or issue it speaks of**; any other may be missing, or null, and
then its words or its link are not drawn.

| At | Read as | When it is missing |
|---|---|---|
| `schema` | one of `SCHEMAS`, told apart no further | the document is refused (`data-document`) |
| `organization` | a name (`readName`: no white space, `/` or `#`) | `field-required` |
| `generated` | a moment | the fact and the figures' last day are not given by it |
| `live` | a flag | not live |
| `repositories`, `organizations`, `notShown` | lists | empty |
| `organizations[].owner` | a name; each owner once, whatever its case | `field-required` |
| `organizations[].parent` | text | the words `sub-organization of …` and `(sub-organization)` are left out |
| `organizations[].repositories` | a list | empty |
| a repository's `owner`, `name` | names; `<owner>/<name>` once on the board, whatever its case, the organization's own repositories and the sub-organizations' together | `field-required` |
| `defaultBranch`, `head` | text | the branch, or the commit beside it, is not shown |
| `source` | an object: `file`, `view` text; `generated`, `asOf` moments | its words are not shown |
| `links` | an object: `repoBoard`, `readme` text | no such line or link |
| `boards` | an object under issue numbers (`numberedOf`), each `{ path, ref }`, both text | no board under it |
| `unlinked` | a list of `{ issue, path }`, `issue` an issue number and required, each issue once; `path` text | none |
| `board` | the repository's own data, below | the repository has no work-board data |
| `notShown[].repository` | `<owner>/<name>` (`readRepository`), required, each once whatever its case | `field-required` |
| `notShown[].why` | text | the repository's name stands alone |

Read past, whatever they hold, and never a fault: `$comment`, `url` (of the document, an organization, a repository
or a repository not shown), `siblings`, `ideas`, `links.workBoard`, `unlinked[].branch`, `unlinked[].why`, and any
field not named here.

- **A repository once.** The two lists are read as one: the organization's own first, then each sub-organization's in
  the data's order. A second entry of one repository is `entry-once` at its `name`, `must stand once on the board. …`.
- **A repository's own data** (`board`) is read by the reader of the repository work board at its place in this
  document, with `workBoardReader("<owner>/<name>")`, so that every problem of it is what that board would give,
  its place below `/repositories/<i>/board` or `/organizations/<j>/repositories/<i>/board`. Before it is read:
  a value that is no object is `field-type` at `…/board`; one with no `schema` is `field-required` at `…/board`;
  one whose `schema` is not `work-board/1` is `field-form` at `…/board/schema`, and the rest of it is then not read.
  After it is read: a `repo` that names another repository than the entry, compared exactly, is `field-form` at
  `…/board/repo`; and where the reading of the nested data added no problem, `forestOf` makes its tree, and issues
  nested deeper than 32 levels are `tree-depth` at `…/board/rows`, `must nest no deeper than 32 levels`.
- The entry's reader takes `owner` and `name` from the raw entry first (`""` where one is not readable), since the
  nested reader needs them and the order of an entry's fields is the data's.
- Every problem is gathered and given in the document's order (`problemsOf`).

### Repositories, places and names

`places.js`:

- `repositoriesOf(model)` → the repositories in the board's order: the organization's own, then each
  sub-organization's.
- `shownName(repository, organization)` → `<name>`, or `<owner>/<name>` where the owner is not the board's
  organization. It heads the clock's groups and names the weeks' Rows, their notes and their entries.
- `placeOf(model)` → the everywhere place: `prefix` `""`, `repo` `""`, and `boardOf(number, repo)`, which looks the
  issue up in one table of all repositories' boards, under its selection key.
- `boardsOf(model, place)` → `ReadonlyMap<string, Inspected>`, by `<owner>/<name>`, for each repository with data, in
  the board's order: its model and forest; its own place, `prefix` `repository/<owner>/<name>/runs/`, `repo` itself,
  `boardOf(number, repo)` that asks the everywhere place with `repo ?? <owner>/<name>`; its flow, `flowModel(rows,
  model.generated?.day)`; and the flow's setting ([The Tab Repositories](#the-tab-repositories)). The dates every figure
  shares are the least first day and the greatest last day over the flows that have a day.

**What a board of the table opens.** Each repository's `unlinked` entries are put in first, then its `boards`, which
win where both name an issue:

| The data | The issue's title opens |
|---|---|
| under `boards` or `unlinked`, a `path` whose folder makes a key | that board, by the key `<owner>/<name>/<folder>/plan.json` (`openBoard`), in a live copy and in a committed one |
| under `boards`, a `path` whose folder makes no key | its page on GitHub at its `ref` (`openLink`), where that makes an address |
| under `unlinked`, a `path` whose folder makes no key | nothing: GitHub does not hold it, and the contract has no action for a file of another repository |
| neither | nothing |

The issue's number stays a Chip that opens the issue on GitHub, as on the repository work board. A Row's own `board`
is not read for this: it is an address relative to the repository work board's page.

**What else opens**

| Words | Open |
|---|---|
| a repository's `<owner>/<name>`, or its shown name in the weeks | its page on GitHub |
| a sub-organization's name | its page on GitHub |
| `repository work board`, for a repository with data | `boardLink(repo, { path: "docs/plans/index.html", ref: defaultBranch }, "board.json")`: by the key `<owner>/<name>/docs/plans/board.json` |
| `repository state board` and `docs/plans/README.md`, where `links` names them | their page on GitHub at the default branch: `fileUrl(repo, defaultBranch, path)` |
| a landed run's `PR #n` in a week's entry | the pull request on GitHub |
| the footer's data file | the file, `openFile`: it is a file of this board's own repository |

### Keys and selection

Every key is `<display>/<identity>/<part>`. On this board an issue's identity is `<owner>/<name>#<n>`, but in a
repository's own place, below its Panel or its Context lines, where it is `#<n>`. A name in a key holds no white
space, `/` or `#`, and only an issue's identity holds `#`, so no name can meet an issue's key.

| Keys | Of |
|---|---|
| `header/…`, `tile/…` | the header and its Tiles |
| `tab/repositories`, `repositories/…`, `organization/<owner>/…`, `repository/<owner>/<name>/…` | the first Tab |
| `repository/<owner>/<name>/runs/…` | a repository's tree and its Legends |
| `tab/record`, `clock/…`, `weeks/…` | the second Tab |
| `tab/blocking`, `waits/…` | the third |
| `context/<card>/…`, `context/<card>/repository/<owner>/<name>/…`, `context/legend/repository/<owner>/<name>/…` | the Context |
| `footer/…` | the footer |
| `about/<owner>/<name>#<n>/…`, `about/<owner>/<name>/<date>/…`, `about/<owner>/<name>/<YYYY>-W<ww>/…` | the inspector's entries |

Where a repository's name stands in a key below a display that has words of its own at that level, the segment
`repository` stands before it (`clock/<window>/repository/…`, `weeks/repository/…`, `context/<card>/repository/…`):
without it a repository named `count/words` would meet the key of a Card's own line of words.

**Selection keys:** an issue's `<owner>/<name>#<n>`, as on the repository work board; a repository's day
`day:<owner>/<name>:<date>`; a repository's week `week:<owner>/<name>:<YYYY>-W<ww>`. A day alone, `day:<date>`, would
be the same day of every repository's figure. `contract/README.md` gains the two forms.

### The header and its Tiles

`header.js`: `headerOf(model, place)`.

| Element | Key | What |
|---|---|---|
| Text | `header/function` | `Every planning and development run across the repositories of <organization>: where each is, what it depends on, what it blocks or enables.`; with sub-organizations, ` and of <owner>, <owner>` before the colon |
| fact | `header/facts/generated` | Label `generated`, the time `…/at`; left out where the data gives none |
| fact | `header/facts/live` | on a live board: Label `live view`, `…/from` `<k> of <n> repositories read from their live view`, n those with data, k those of them whose `source.view` is `live` |
| fact | `header/facts/repositories` | Label `repositories`, `…/count` `<N> · <k> with work-board data, <j> with none` |
| fact | `header/facts/organizations` | Label `organizations`, `…/names` the organization and each sub-organization, joined with ` · `, ` (sub-organization)` after one that has a `parent` |
| line | `header/tiles` | the six Tiles of `runs/tiles.js`, counted over every repository's Rows; the first one's caption is `<n> tracking issues in <m> repositories`, n the entries of every roadmap and m the repositories with data; `Up next` names each issue `<name>#<n>` |

The facts stand in the line `header/facts`, in this order. `1 tracking issue in 1 repository` where a count is one.

### The Tab Repositories

`repositories.js`: `repositoriesTab(model, boards)`. It always stands, at the key `tab/repositories`, its text
`Repositories`.

| Element | Key | What |
|---|---|---|
| Text, `heading` | `repositories/heading` | `Every run in every repository, each repository's issues as a tree of its sub-issue chain, then the rest by age` |
| Text | `repositories/lede` | live: `Each repository's runs are read from its checkout's live data; a run's own detail is on its own board.`; else: `Each repository's work-board data at the time stamped above; a run's live state is on its own board.` |
| caption | `repositories/count` | `<organization> · <n> repositories`, the organization's own |
| Panels | `repository/<owner>/<name>` | the organization's own repositories, in the data's order |
| Panel | `organization/<owner>` | for each sub-organization, its text the owner: the line `…/line`, with `…/line/owner`, the owner, opening its page on GitHub, and the caption `…/line/words`, `sub-organization of <parent> · <n> repositories` (the first part only where a parent is given); then its repositories' Panels |
| caption | `repositories/colours` | `Each repository Panel's colours are its own registry's: read a colour inside its Panel, by the Legend at its foot` |

**A repository's Panel**, its text the repository's name, its keys below `repository/<owner>/<name>`:

| Element | Key | What |
|---|---|---|
| line | `…/head` | Text `…/head/name` `<owner>/<name>`, opening GitHub; the fact `…/head/branch`, Label `default branch` and the CodeLabel `…/head/branch/name` `<branch> @ <first seven of head>`, or the branch alone; the fact is left out where no branch is given |
| line | `…/source` | where `source` is given: Text `…/source/words` `read from its live view` (`live`), `read from its committed repository work board` (`committed`) or `read from its work-board data` (any other or none); the CodeLabel `…/source/file`; the facts `…/source/generated`, Label `generated`, and `…/source/tracker`, Label `tracker as of`, each with its moment `…/at` |
| caption | `…/source/none` | `no work-board data yet`, where neither `source` nor `board` is given |
| line | `…/links` | Text `…/links/work-board` `repository work board`, where the repository has data; Text `…/links/state-board` `repository state board`, where `links.repoBoard` is given; each only where it has something to open, and the line only where one stands |
| line of Chips | `…/figures` | where the repository has data: `…/figures/runs` `<n> runs`; `…/figures/landed` `<n> landed` (shown as landed); `…/figures/active` `<n> active now`; `…/figures/waiting` `<n> waiting on you` (shown as halted); `…/figures/next` `<n> up next` (shown as next); `…/figures/unlinked` `<n> boards not on GitHub yet`. A Chip shown as a state has that state's tone, and its planned state where it has one (`ROW_STATES`, `work-board/states.js:37-78`), and no glyph. Each but the first only where its count is over 0; `1 run`, `1 board not on GitHub yet` |
| Group | `…/flow` | the figure of issues filed and landed, where the repository has a Row (below) |
| Disclosure, open | `…/runs` | where the repository has data, its text `<name>, <n> runs`: `runsOf(model, forest, place)`, then `systemsLegend("…/runs/legend/systems", model, slugs)`, slugs those of the Rows whose system is not archived |
| caption | `…/none` | `no runs recorded`, where it has none |

A repository with data and no Row shows its head, `0 runs`, and the Disclosure with `No runs recorded yet.`

**The figure.** `flowOf` with this setting: `key` `repository/<owner>/<name>/flow`; `about` `about/<owner>/<name>`;
`dayKey` `day:<owner>/<name>:<date>`; `SMALL_FRAME`; `span` the dates every figure shares; `lede` `Issues on this
repository's work board, filed and landed: opened <n>, landed <n>, open <n>; every Panel shares the dates.`; `none`
`No issue on this repository's work board has a recorded filing date: there is nothing to draw yet.`; `kicker`
`<name> · issues on its work board · one day`. The board's day is the org document's `generated` alone, for every
repository, as the template takes it: a repository's own `generated` and `asOf` say when it was read. Its Legend, its
notes, the caption of the last day and its list of days stand in every Panel, so that a Panel is read by itself.

### The Tab Run record

`record.js`: `recordTab(model, boards, weeks, place)`, `tab/record`. It stands where a Row that is no tracking issue
with units (`chain` not given) has a visit with a time, or a Row has landed: shown as landed, and not `closed`. It
holds the clock, then the weeks, each always there with its own line of words where it has nothing to draw.

**The clock.** `clockOf(models, place, …)` with these words and `opensOnMost`, so that `Most at once` is the first
Tab where two runs or more were active at once; `headingOf` is `shownName`:

| Where | Words |
|---|---|
| lede | `Every run of every repository on one clock, grouped by repository; where no run was active the clock is cut for every bar alike.` |
| none | `No repository's run has a step time or a landing date recorded: there is nothing to put on the clock yet.` |

In a window, each repository with a run in it has its heading, `clock/<window>/repository/<owner>/<name>`, then its
runs by their start, each with the text `#<n> <title>`.

**The weeks**, `weeks.js`. `weeksModel(model)` → what the display draws:

```js
/** @typedef {{ year: number, week: number, monday: number, written: string }} Week */
/** @typedef {{ repository: Repository, weeks: ReadonlyMap<string, readonly Landing[]>, placed: number,
 *    undated: readonly Row[] }} WeekRow */
/** @typedef {{ columns: readonly Week[], rows: readonly WeekRow[], most: number, skipped: number,
 *    without: readonly Repository[] }} Weeks */
```

- **A landing** is a Row shown as landed and not `closed`. Its day is the UTC day of its landing's time, or the day
  as written where the data gives a day alone; a landing with neither is counted and stands in no week. A figure counts
  it on the day its date begins with, as `flowModel` does today, so a time written with an offset can stand on
  neighbouring days in the two, as it does on the template's board.
- A repository's landings of one week stand by day, then number. `most` is the greatest number in one Cell.
- `columns` is every ISO week from the first landing's to the last's, those between them with no landing too, where
  they are 520 or fewer; else only the weeks with a landing, and `skipped` is how many the rest are, reckoned from the
  first and the last and never listed.
- `rows` holds each repository with data; `without` those with none.

`weeksOf(weeks, organization, place)` → the Group `weeks`:

| Element | Key | What |
|---|---|---|
| Text | `weeks/lede` | `Runs landed in each repository by ISO week, Monday to Sunday; a Cell marks its runs wherever this board draws them.` |
| Text | `weeks/none` | in its place, with no Row below it, where nothing has landed: `No run has landed in any repository on this board yet.` |
| Row | `weeks/repository/<owner>/<name>` | for each repository with data: its shown name, opening its page on GitHub, and a Cell for each week, then the total |
| Cell | `…/<YYYY>-W<ww>` | its text `W<w> · <Monday>`, such as `W44 · 26 Oct 2026`. With landings: the Text `…/count`, their number; the Cell's subject is the week's selection key, and it selects that key, then its issues' in the Cell's order. Without: the Text `…/none`, `·`, and neither |
| Cell | `…/total` | `Total`: the Text `…/total/count`, the landings its Cells hold, and the caption `…/total/undated`, `+<n> no date`, where there are some |
| line | `weeks/undated` | where some landing has no date: `…/words` `<n> landings with no recorded date, counted and placed in no week:`, then a Chip for each, `<name>#<n>` |
| line | `weeks/without` | where a repository has no data and another has: `…/words` `Not counted, as they have no work-board data:`, then for each a Text `…/repository/<owner>/<name>`, its shown name, opening its page on GitHub |
| caption | `weeks/left-out` | where `skipped` is over 0: `<n> weeks with no landing are left out between the first and the last` |
| Legend | `weeks/legend` | its entries below |

The Cells are made with the `Cell` constructor, since `cellOf` takes no subject and no action. The template's third
lede, for a board whose repositories all have no data, is not carried: the Tab does not stand then.

| Legend entry | Stands where | Words |
|---|---|---|
| `…/count` | a week is drawn | `runs landed in the week, the count in every Cell; the most in one Cell, <n> runs` |
| `…/none` | a drawn week of a repository is empty | `· no run landed that week` |
| `…/week` | something has landed | `a week is an ISO week, Monday to Sunday, of the date each landing records (a time by its UTC date): its number names its Cell, with its Monday beside it` |
| `…/select` | a week is drawn | `select a Cell to mark its runs wherever this board draws them and to list them in the inspector` |
| `…/total` | something has landed | `total: the runs placed in the Row's Cells`, and where some have no date `; "+n no date": runs landed with no recorded date, in no week` |

**A week's entry in the inspector**, `weekEntries(weeks, organization, place)`, one for each Cell with landings, in the
Rows' order and then the weeks': its subject the week's selection key; its text `<shown name> · week <w> of <year>`;
below `about/<owner>/<name>/<YYYY>-W<ww>`: the Text `…/span` `<Monday> to <Sunday> · <n> runs landed`, the Monday with
its year only where it is not the Sunday's; for each run the title line `…/<owner>/<name>#<n>`, made with the
everywhere place, and after it the caption `…/landed` `landed <day with its year>`, the Chip `…/pull` `PR #<n>` that
opens the pull request, and the caption `…/version`, each where the data gives it; then the caption `…/marked`
`Marked wherever this board draws them.`

### The Tab Blocking

`blockingTab(models, graph, place, WAITS_WORDS)`, `tab/blocking`, as the repository work board draws it, over every
repository: it stands where some issue waits on another, a roadmap's waits not counted. Its words:

| Where | Words |
|---|---|
| lede | `The open issues something waits on, across the repositories, ranked by how many wait on each.` |
| none | `Nothing open on this board has anything waiting on it, in any repository.` |

An issue is named `<name>#<n>` and, where a Row gives it a title, by the title after it; in an Orbit by `<name>#<n>`
alone. An issue that no repository of the board has a Row for is named `<owner>/<name>#<n>`, as on the repository
work board.

### The Context and the footer

`context.js`: `contextPanel(model, boards)` → the Panel `context`, `Context`, with the Group `context/cards`,
`grid({ columns: 4 })`, of four Cards, and the Context's Legend. In a Card, each repository with something to list has
a Group `context/<card>/repository/<owner>/<name>`: the Text `…/name`, role `label`, its name, then its lines, made
with the repository's own place, so that its issues read `#<n>`, their keys below the Group's:

| Card | Key | Its count | A repository's lines | Where it has none |
|---|---|---|---|---|
| `Roadmap` | `context/roadmap` | `<n> tracking issues` | each entry with its state, then its items with theirs, as `roadmapLines` writes them with `entryStates` | `No tracking issue is open.` |
| `Unscheduled issues` | `context/unscheduled` | `<n> open` | each issue: a sample of its system's colour, its title, its labels joined with ` · ` | `Every open issue sits on a roadmap item.` |
| `Boards and documents` | `context/documents` | none | `Repository work board`, `every run in the repository`; `Repository state board`, `the repository as built`, where `links.repoBoard` is given; `docs/plans/README.md`, `how to read an issue board`, where `links.readme` is given; then each Row whose board this board can open, its title and `issue board` | `No repository on this board has work-board data.` |
| `Not shown` | `context/not-shown` | `<n> entries` | no such Group: a line for each, `context/not-shown/repository/<owner>/<name>`: the Text `…/name`, `<owner>/<name>`, opening its page on GitHub, and the caption `…/why`, its reason, where one is given | `Every repository of the organization is shown.` |

`Boards and documents` lists every repository with data, so its line `Repository work board` always stands there. A
line whose address cannot be made, such as a state board of a repository with no default branch, stands as words
without an action.

**The Context's Legend**, `context/legend`: for each repository, in the board's order, and each colour of its
unscheduled issues' systems, `<name>: <system>, <system>`, and for issues of no system `<name>: no system recorded`,
its keys `context/legend/repository/<owner>/<name>/<tone>`: `systemEntries` of `runs/systems.js`.

**The footer** is the Context, then the two lines of `footerLines(path)`.

### The inspector

`inspectorOf` over every repository, then the weeks' entries. An issue's entry is the repository work board's, its
title `<name>#<n> <title>`: what it is, its state and its system, its place in its repository's tree, its run, what
waits on it and what it waits on, across the repositories. An issue that only another repository names, such as an item
of a roadmap that spans repositories, has the entry its own Row gives where its repository is on the board.

### What is left to a renderer, and what is left out

**Left to a renderer:** the choice in each list of Tabs, each Disclosure and Switch, what is selected, how wide the
Panels stand, and scrolling. A repository's Panel opens with its tree shown, as the template's does; whether a reader's
last choice is kept is the renderer's.

**Left out**, with what stands for it:

| The template draws | Here |
|---|---|
| the crumbs, with the organization's address | the header's facts and the title name the organization; how a reader came to the board is the application's |
| what the page does about its data: `followed live from each repository's checkout on this machine`, `on a machine with the checkouts its live view follows them`, `every few seconds`, the counts of checkouts followed, the word `snapshot` | the time the data was generated, and on a live board how many repositories were read from their live view |
| the week ramp's darkness | the count in each Cell, and the most in one Cell in the Legend |
| a Cell's and a Button's spoken words, and `chosen again, it clears` | a Cell's own text and count; a renderer that offers more says so itself |
| tooltips, `unlinked[].why` among them | the figure `<n> boards not on GitHub yet`; each such board opens by its key, where its folder makes one |
| two letters and a number for an issue in an Orbit, and the Legend that explains them | the label `<name>#<n>` |
| a landed pull request as a link in a Row's Cell `Now` | the same words without a link, as on the repository work board; the week's entry opens it |
| the link of a repository with no work-board data to its repository work board | nothing: there is no data file a reader could open it from |
| `no board linked yet` | nothing: a repository with data always has its own board to open |
| the Tab `Source` | nothing; follow-up F7 of the architecture |

### The fixture boards

#### The two boards and their index

| Board | Its key, below `contract/fixtures/boards/` and again below `contract/fixtures/expected/` | `organization` | From |
|---|---|---|---|
| 1 | `example-owner/example-org/docs/plans/org-work-board/board.json` | `example-owner` | the skill's `verify/fixtures/org-work-board.json` |
| 2 | `other-owner/example-org/docs/plans/org-work-board/board.json` | `other-owner` | made up |

`contract/fixtures/boards/index.json` gains two repositories at its end, `example-owner/example-org` and
`other-owner/example-org`, each with its one board: `kind` `org-work-board`; `title` the document's own,
`example-owner · org work board` and `other-owner · org work board`; one document, its `key`, its `revision` (the
SHA-256 of the file's bytes) and its `file`; and `html`. Board 1's URLs are
`file:///home/example/example-org/docs/plans/org-work-board/board.json` and `…/org-work-board/index.html`. Board 2 is
a live copy, `live: true`: its URLs are `board.json` and `index.html` below
`file:///home/example/example-org/docs/plans/.live/org-work-board/`, and its key is the committed path, since a key
holds no `.live` segment. Two repositories, because one repository holds one org work board, and the index names a
document once.

A data document is two-space JSON with a final line feed, as the other fixture boards are.

#### Board 1: a copy with every name and sentence made up

Field for field as the skill's file: every key, number, state, date, time, order and `null` as it is there, and every
list as long. Only these strings change:

| Place | In the skill's file | Here |
|---|---|---|
| the organization, in `organization`, `owner`, `parent`, `repo`, every `url`, `notShown[].repository` and `ideas` | `acme` | `example-owner` |
| the first repository's name, and wherever it is named | `widgets` | `example-repo` |
| the second's | `empty-repo` | `example-empty` |
| the sub-organization | `acme-games` | `example-games` |
| its repository | `engine` | `example-engine` |
| the systems (`slug`, `name`, `top`; a Row's `system`, `systemName`) | `widgets-core`, `widgets-cli` | `example-core`, `example-cli` |
| the title of 7, of 8, of 9 | | `Header: an empty one is refused`, `Answers kept for a while`, `Long answers sent in pieces` |
| the folder of 7, of 8, of 9, in `boards[].path`, `boards[].ref`, `unlinked[].path`, `branch` and `why`, and in a Row's `board`, `folder` and `branch` | `7-parser`, `8-cache`, `9-stream` | `7-empty-header`, `8-kept-answers`, `9-long-answers` |
| the `detail` of 9 | | `Waiting on you: how long a piece is to be.` |
| the first repository's `head` | | `0a1b2c3d4e5f60718293a4b5c6d7e8f901234567` |
| `landed.merge` of 7 | | `0a1b2c3` |
| `ideas[0].text`, `ideas[1].text` | | `One list of release steps for every library.`, `Check the form of every changelog in one way.` |
| `ideas[].concerns`, `ideas[1].issue` | | the same repositories under their new names; the part after `:` is `header` |

The words a board writes of itself stay: a step's and a visit's names, `Merged through PR #11.`, `Stage 2 of 4.`, `two
findings fixed`, and `the organization's .github repository`. Every string of the file is read, and each name or
sentence in it is one of these places. That the copy is faithful is checked once, by a throwaway script that compares
every path, type and value with the skill's file and lists the strings that differ; what it found goes in
`final-implementation.md`. No test can hold it, since the skill's repository is not beside a checkout in continuous
integration.

**What board 1 must show:** the Tabs `Repositories`, `Run record` and `Blocking`; Tiles 3 Rows, `0 tracking issues in 1
repository`, 1 active, 1 waiting on you, 1 landed, `merged`, `no unit named next`, `none` not started; `3 · 1 with
work-board data, 2 with none`; `example-owner · example-games (sub-organization)`. The Panel `example-repo` read from
its live view, `main @ 0a1b2c3`, both of its boards linked, `3 runs`, `1 landed`, `1 active now`, `1 waiting on you`,
`1 board not on GitHub yet`; the Panels `example-empty` and, in the Panel `example-games`, `example-engine`, each `no
work-board data yet` and `no runs recorded`. The figure of `example-repo` over 1 Oct to 8 Nov 2026: `opened 3, landed
1, open 2`. The clock with 2 runs under the one heading `example-repo`, no Tab `Most at once`, and `1 run with no step
times and no landing date, not drawn`. The weeks with one column, `W43 · 19 Oct 2026`, 1 run. `Blocking` with its two
lines of words, since what #9 waits on is closed. The titles of 7, 8 and 9 each open their board by its key, #9's
though the data lists it as not on GitHub. The Context's four Cards, the first two with their lines for nothing to
list, and no Legend. Nowhere anything of `ideas`.

#### Board 2: what the first never shows

A live board of `other-owner`, with `schema` `org-work-board/1`, generated `2027-01-20T09:00:00Z`. Its data, as a
value (the file is the same value as two-space JSON, 22,979 bytes with its final line feed):

<details><summary>Board 2's data</summary>

```json
{
  "$comment": "A made-up board that holds the cases the other organization board does not.",
  "schema": "org-work-board/1", "organization": "other-owner", "url": "https://github.com/other-owner",
  "generated": "2027-01-20T09:00:00Z", "live": true,
  "repositories": [
    {
      "owner": "other-owner", "name": ".example-boards", "url": "https://github.com/other-owner/.example-boards",
      "defaultBranch": "main", "head": "1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "source": {
        "file": "docs/plans/.live/board.json", "view": "live", "generated": "2027-01-20T08:59:00Z",
        "asOf": "2027-01-20"
      },
      "links": {
        "workBoard": "docs/plans/index.html", "repoBoard": "docs/dashboards/index.html",
        "readme": "docs/plans/README.md"
      },
      "boards": {
        "10": { "path": "docs/plans/10-vault/dashboard.html", "ref": "main" },
        "11": { "path": "docs/plans/10-vault/11-shelves/dashboard.html", "ref": "main" },
        "12": { "path": "docs/plans/10-vault/12-index/dashboard.html", "ref": "feat/12-index" }
      },
      "unlinked": [],
      "board": {
        "schema": "work-board/1", "repo": "other-owner/.example-boards", "generated": "2027-01-20T08:59:00Z",
        "asOf": "2027-01-20",
        "systems": [
          { "slug": "vault", "name": "Vault", "top": "Vault", "slot": 1, "status": "built" },
          { "slug": "reader", "name": "Reader", "top": "Reader", "slot": 2, "status": "built" }
        ],
        "groups": [{ "key": "vault", "title": "Vault: one place for every board", "issue": 10 }],
        "rows": [
          {
            "issue": 10, "title": "Vault: one place for every board", "state": "OPEN", "created": "2026-12-14",
            "spans": "three repositories",
            "waitsOn": [
              { "issue": 12, "state": "OPEN" },
              { "issue": 5, "repo": "other-owner/example-lib", "state": "OPEN" }
            ],
            "board": "10-vault/dashboard.html", "folder": "10-vault/", "system": "vault", "systemName": "Vault",
            "status": "building", "active": false, "group": "vault", "order": 1,
            "chain": {
              "total": 3, "landed": 1, "current": [{ "issue": 12, "slug": "index", "step": "implementation" }],
              "next": { "issue": 13, "slug": "reader-page" },
              "units": [
                { "n": 1, "issue": 11, "name": "Shelves", "state": "landed" },
                { "n": 2, "issue": 12, "name": "Index", "state": "current" },
                { "n": 3, "issue": 13, "name": "Reader page", "state": "next" }
              ]
            }
          },
          {
            "issue": 11, "title": "Shelves", "parent": 10, "state": "CLOSED", "stateReason": "COMPLETED",
            "created": "2026-12-15", "board": "10-vault/11-shelves/dashboard.html", "folder": "10-vault/11-shelves/",
            "system": "vault", "systemName": "Vault", "step": "landed", "detail": "Merged through PR #21.",
            "status": "landed", "group": "vault", "order": 2, "qa": [{ "pass": 1, "verdict": "approved" }],
            "qaMax": 3, "landed": { "pr": 21, "version": "0.2.0", "date": "2026-12-22" },
            "run": {
              "rows": 6, "asBuilt": { "as-planned": 5, "amended": 1 }, "qa": [{ "pass": 1, "verdict": "approved" }],
              "merged": "2026-12-22T15:00:00Z",
              "visits": [
                {
                  "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2026-12-21T09:00:00Z",
                  "to": "2026-12-21T10:00:00Z"
                },
                {
                  "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                  "from": "2026-12-22T09:00:00Z", "to": "2026-12-22T14:00:00Z"
                },
                {
                  "step": "qa", "label": "Quality Review 1", "family": "checking", "shade": 50,
                  "from": "2026-12-22T14:00:00Z", "to": "2026-12-22T14:40:00Z"
                }
              ]
            }
          },
          {
            "issue": 12, "title": "Index", "parent": 10, "state": "OPEN", "created": "2027-01-04",
            "blocks": [{ "issue": 13, "state": "OPEN", "hold": "blocks" }],
            "board": "10-vault/12-index/dashboard.html", "folder": "10-vault/12-index/", "branch": "feat/12-index",
            "system": "vault", "systemName": "Vault", "step": "implementation", "detail": "Stage 2 of 3.",
            "status": "building", "active": true, "group": "vault", "order": 3,
            "run": {
              "rows": 4, "asBuilt": { "as-planned": 1, "pending": 3 },
              "visits": [
                {
                  "step": "plan", "label": "Plan", "family": "planning", "shade": 100, "from": "2027-01-18T09:00:00Z",
                  "to": "2027-01-18T11:00:00Z"
                },
                {
                  "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                  "from": "2027-01-19T08:00:00Z", "to": "2027-01-19T12:00:00Z"
                }
              ]
            }
          },
          {
            "issue": 13, "title": "Reader page", "parent": 10, "state": "OPEN", "created": "2027-01-05",
            "waitsOn": [
              { "issue": 12, "state": "OPEN", "build": "blocking", "locality": "local-repository" },
              {
                "issue": 5, "repo": "other-owner/example-lib", "state": "OPEN", "build": "blocking",
                "locality": "local-organization"
              }
            ],
            "blocks": [{ "issue": 3, "repo": "example-games/example-game", "state": "OPEN", "hold": "blocks" }],
            "blockedBy": [{ "issue": 12 }], "system": "reader", "systemName": "Reader", "status": "next",
            "group": "vault", "order": 4
          }
        ],
        "roadmap": [
          {
            "issue": 10, "title": "Vault: one place for every board", "state": "OPEN", "spans": "three repositories",
            "items": [
              { "issue": 11, "title": "Shelves", "state": "CLOSED", "stateReason": "COMPLETED" },
              { "issue": 12, "title": "Index", "state": "OPEN" },
              { "issue": 5, "repo": "other-owner/example-lib", "title": "Shared names", "state": "OPEN" }
            ]
          }
        ],
        "unscheduled": [
          { "issue": 14, "title": "A darker night theme", "labels": ["enhancement"], "system": "reader" }
        ]
      }
    },
    {
      "owner": "other-owner", "name": "example-lib", "url": "https://github.com/other-owner/example-lib",
      "defaultBranch": "trunk", "head": "2222222bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
      "source": {
        "file": "docs/plans/board.json", "view": "committed", "generated": "2027-01-19T18:00:00Z",
        "asOf": "2027-01-19"
      },
      "links": { "workBoard": "docs/plans/index.html", "readme": "docs/plans/README.md" },
      "boards": {
        "5": { "path": "docs/plans/5-Shared-names/dashboard.html", "ref": "feat/5-shared-names" },
        "6": { "path": "docs/plans/6-parts/dashboard.html", "ref": "trunk" },
        "7": { "path": "docs/plans/7-marks/dashboard.html", "ref": "trunk" }
      },
      "unlinked": [
        {
          "issue": 9, "path": "docs/plans/9-levels/dashboard.html", "branch": "feat/9-levels",
          "why": "on feat/9-levels, not on GitHub yet"
        }
      ],
      "board": {
        "schema": "work-board/1", "repo": "other-owner/example-lib", "generated": "2027-01-19T18:00:00Z",
        "asOf": "2027-01-19",
        "systems": [
          { "slug": "names", "name": "Names", "top": "Names", "slot": 1, "status": "built" },
          { "slug": "old-parts", "name": "Old parts", "top": "Old parts", "slot": 2, "status": "archived" }
        ],
        "groups": [{ "key": "all", "title": "Runs" }],
        "rows": [
          {
            "issue": 5, "title": "Shared names", "state": "OPEN", "created": "2027-01-06",
            "blocks": [{ "issue": 13, "repo": "other-owner/.example-boards", "state": "OPEN", "hold": "blocks" }],
            "board": "5-Shared-names/dashboard.html", "folder": "5-Shared-names/", "branch": "feat/5-shared-names",
            "system": "names", "systemName": "Names", "step": "plan", "status": "planning", "active": true,
            "group": "all", "order": 1,
            "run": {
              "visits": [
                {
                  "step": "research", "label": "Research", "family": "planning", "shade": 50,
                  "from": "2027-01-19T09:00:00Z", "to": "2027-01-19T13:00:00Z"
                }
              ]
            }
          },
          {
            "issue": 6, "title": "Parts in one place", "state": "CLOSED", "stateReason": "COMPLETED",
            "created": "2026-12-20", "board": "6-parts/dashboard.html", "folder": "6-parts/", "system": "old-parts",
            "systemName": "Old parts", "systemArchived": true, "step": "landed", "status": "landed", "group": "all",
            "order": 2, "landed": { "pr": 31, "version": "1.4.0", "date": "2027-01-02" },
            "run": {
              "rows": 3, "asBuilt": { "as-planned": 3 }, "merged": "2027-01-02T11:00:00Z",
              "visits": [
                {
                  "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                  "from": "2027-01-02T08:00:00Z", "to": "2027-01-02T10:30:00Z"
                }
              ]
            }
          },
          {
            "issue": 7, "title": "Marks", "state": "CLOSED", "stateReason": "COMPLETED", "created": "2026-12-28",
            "board": "7-marks/dashboard.html", "folder": "7-marks/", "system": "names", "systemName": "Names",
            "step": "landed", "status": "landed", "group": "all", "order": 3,
            "landed": { "pr": 32, "date": "2027-01-03T23:30:00-02:00" }
          },
          {
            "issue": 8, "title": "A landing with no date", "state": "CLOSED", "stateReason": "COMPLETED",
            "created": "2026-12-30", "status": "landed", "group": "all", "order": 4, "landed": { "pr": 33 },
            "run": { "visits": [], "untimed": 2 }
          },
          {
            "issue": 9, "title": "Levels", "state": "OPEN", "created": "2027-01-08",
            "waitsOn": [
              { "issue": 3, "repo": "example-games/example-game", "state": "OPEN", "build": "blocking" },
              {
                "issue": 8, "repo": "outside-owner/example-tool", "state": "OPEN", "build": "blocking",
                "locality": "external-outside-owner"
              }
            ],
            "board": "9-levels/dashboard.html", "folder": "9-levels/", "branch": "feat/9-levels", "system": "names",
            "systemName": "Names", "step": "halted", "detail": "Waiting on you: how many levels to draw.",
            "status": "halted", "group": "all", "order": 5
          },
          {
            "issue": 10, "title": "Lines", "state": "CLOSED", "stateReason": "COMPLETED", "created": "2026-12-29",
            "status": "landed", "group": "all", "order": 6,
            "landed": { "pr": 34, "version": "1.4.1", "date": "2027-01-03" }
          }
        ],
        "roadmap": [], "unscheduled": []
      }
    },
    {
      "owner": "other-owner", "name": "example-docs", "url": "https://github.com/other-owner/example-docs",
      "defaultBranch": "main", "head": "3333333ccccccccccccccccccccccccccccccccc",
      "source": { "file": "docs/plans/board.json", "view": "committed", "generated": "2027-01-10T08:00:00Z" },
      "links": {}, "boards": {}, "unlinked": [],
      "board": {
        "schema": "work-board/1", "repo": "other-owner/example-docs", "generated": "2027-01-10T08:00:00Z",
        "systems": [{ "slug": "guides", "name": "Guides", "top": "Guides", "slot": 4, "status": "built" }],
        "groups": [], "rows": [], "roadmap": [],
        "unscheduled": [
          {
            "issue": 2, "title": "Guides: a page for each kind of board",
            "labels": ["documentation", "good first issue"], "system": "guides"
          },
          { "issue": 3, "title": "A shorter first page", "labels": [] }
        ]
      }
    },
    {
      "owner": "other-owner", "name": "example-new", "url": "https://github.com/other-owner/example-new",
      "defaultBranch": "main", "head": null, "source": null, "links": {}, "boards": {}, "unlinked": [], "board": null
    }
  ],
  "organizations": [
    {
      "owner": "example-games", "url": "https://github.com/example-games", "parent": "other-owner",
      "repositories": [
        {
          "owner": "example-games", "name": "example-game", "url": "https://github.com/example-games/example-game",
          "defaultBranch": "main", "head": "4444444ddddddddddddddddddddddddddddddddd",
          "source": {
            "file": "docs/plans/board.json", "view": "committed", "generated": "2027-01-15T08:00:00Z",
            "asOf": "2027-01-15"
          },
          "boards": {},
          "unlinked": [
            {
              "issue": 3, "path": "docs/plans/3-First-level/dashboard.html", "branch": null,
              "why": "in the checkout, not on GitHub yet"
            }
          ],
          "board": {
            "schema": "work-board/1", "repo": "example-games/example-game", "generated": "2027-01-15T08:00:00Z",
            "asOf": "2027-01-15", "systems": [], "groups": [{ "key": "all", "title": "Runs" }],
            "rows": [
              {
                "issue": 3, "title": "The first level", "state": "OPEN",
                "waitsOn": [
                  { "issue": 13, "repo": "other-owner/.example-boards", "state": "OPEN", "build": "blocking" }
                ],
                "board": "3-First-level/dashboard.html", "folder": "3-First-level/", "status": "not-started",
                "tracker": {}, "group": "all", "order": 1
              },
              {
                "issue": 4, "title": "A second level", "state": "CLOSED", "stateReason": "NOT_PLANNED",
                "status": "not-planned", "closed": true, "group": "all", "order": 2
              }
            ],
            "roadmap": [
              {
                "issue": 1, "title": "Levels", "state": "OPEN",
                "items": [
                  { "issue": 3, "title": "The first level", "state": "OPEN" },
                  { "issue": 6, "title": "A map of the levels", "state": "OPEN" }
                ]
              }
            ],
            "unscheduled": []
          }
        }
      ]
    },
    {
      "owner": "example-labs", "url": "https://github.com/example-labs", "parent": null,
      "repositories": [
        {
          "owner": "example-labs", "name": "example-lib", "url": "https://github.com/example-labs/example-lib",
          "head": "5555555eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
          "source": {
            "file": "docs/plans/.live/board.json", "view": "live", "generated": "2027-01-20T08:58:00Z",
            "asOf": "2027-01-20"
          },
          "links": { "workBoard": "docs/plans/index.html", "repoBoard": "docs/dashboards/index.html" },
          "boards": { "5": { "path": "docs/plans/5-trial/dashboard.html", "ref": "main" } }, "unlinked": [],
          "board": {
            "schema": "work-board/1", "repo": "example-labs/example-lib", "generated": "2027-01-20T08:58:00Z",
            "asOf": "2027-01-20",
            "systems": [{ "slug": "trial", "name": "Trial", "top": "Trial", "slot": 3, "status": "built" }],
            "groups": [{ "key": "all", "title": "Runs" }],
            "rows": [
              {
                "issue": 5, "title": "A trial of the parts", "state": "CLOSED", "stateReason": "COMPLETED",
                "created": "2027-01-12", "board": "5-trial/dashboard.html", "folder": "5-trial/", "system": "trial",
                "systemName": "Trial", "step": "landed", "status": "landed", "group": "all", "order": 1,
                "landed": { "pr": 6, "version": "0.1.0", "date": "2027-01-19" },
                "run": {
                  "merged": "2027-01-19T16:00:00Z",
                  "visits": [
                    {
                      "step": "implementation", "label": "Implementation", "family": "build", "shade": 100,
                      "from": "2027-01-19T10:00:00Z", "to": "2027-01-19T15:30:00Z"
                    }
                  ]
                }
              }
            ],
            "roadmap": [], "unscheduled": []
          }
        }
      ]
    }
  ],
  "notShown": [
    {
      "repository": "other-owner/example-old", "url": "https://github.com/other-owner/example-old", "why": "archived"
    },
    { "repository": "other-owner/.github" }
  ]
}
```

</details>

| Part of it | The case |
|---|---|
| `.example-boards` | read from its live view; every link; a tracking issue that spans repositories, with a chain; a roadmap item of another repository; a unit up next that waits on two issues; an unscheduled issue |
| `example-lib` of `other-owner` | a default branch that is not `main`; no state board; the folder `5-Shared-names`, which makes no key, under `boards`; an archived system; landings with a time, a day and no date; two of one ISO week and one in the next year's first; an issue halted, its board listed as not on GitHub; a wait on another organization's repository and on one that is not on the board |
| `example-docs` | data and no Row, no `asOf`; an unscheduled issue with a system and labels, and one with neither |
| `example-new` | no data, no commit |
| `example-games/example-game` | a sub-organization's; no `links`; no filing day on any Row; an issue closed as not planned; a tracking issue with no Row; a folder that makes no key under `unlinked` |
| `example-labs/example-lib` | an organization with no parent; no `defaultBranch`; a repository of the same name as another's; a landing in a later week |
| `notShown` | an entry with its reason and one with its name alone |

**What board 2 must show**, which its expected document is read against:

- **The header.** The function names `other-owner and of example-games, example-labs`. `2 of 5 repositories read from
  their live view`; `6 · 5 with work-board data, 1 with none`; `other-owner · example-games (sub-organization) ·
  example-labs`. Tiles: 13 Rows, `2 tracking issues in 5 repositories`; 2 active; 1 waiting on you; 6 landed, `1
  closed as not planned, not counted`; up next `.example-boards#13`; 1 not started, `1 other issue, from the tracker`.
- **The Panels.** `.example-boards`: `4 runs`, `1 landed`, `1 active now`, `1 up next`, both boards linked.
  `example-lib`: `trunk @ 2222222`, read from its committed repository work board, `6 runs`, `4 landed`, `1 active
  now`, `1 waiting on you`, `1 board not on GitHub yet`, the work board linked alone. `example-docs`: `0 runs`, no
  figure, `No runs recorded yet.`, no `tracker as of`. `example-new`: `main`, `no work-board data yet`, `no runs
  recorded`. The Panel `example-games`, `sub-organization of other-owner · 1 repository`, with `example-game`: `2
  runs`, `1 board not on GitHub yet`. The Panel `example-labs`, `1 repository`, with `example-lib`: no default branch,
  the work board linked alone, since its state board has no address without a branch.
- **The figures** share the days 14 Dec 2026 to 20 Jan 2027, 38, the Mondays labelled from `14 Dec`: `opened 4, landed
  1, open 3`; `opened 6, landed 3, open 3` with `1 landing with no recorded date, not drawn`; `opened 1, landed 1, open
  0`; and `example-game`'s line for no filing date, with 1 issue unfiled and 1 closed. #7 of `example-lib` lands on 3
  Jan, the day its date begins with.
- **The clock** opens on `Most at once (3, 19 Jan)`, then `Whole record` and `Last 14 days`; 7 runs: `.example-boards`
  #11, #12; `example-lib` #6, #10, #7, #5; `example-labs/example-lib` #5; 3 in each of the two short windows and `4
  runs outside this window`; `1 run with no step times and no landing date, not drawn`.
- **The weeks** are five, `W52 · 21 Dec 2026`, `W53 · 28 Dec 2026`, `W1 · 4 Jan 2027`, `W2 · 11 Jan 2027` and `W3 · 18
  Jan 2027`: `.example-boards` 1 in W52; `example-lib` 2 in W53 (#6 and #10) and 1 in W1 (#7, by its UTC date), a
  total of 3 and `+1 no date`; `example-docs` and `example-games/example-game` none; `example-labs/example-lib` 1 in
  W3. `1 landing with no recorded date, counted and placed in no week:` `example-lib#8`. `Not counted, as they have no
  work-board data:` `example-new`.
- **Blocking**, ranked: `.example-boards#12` and `example-lib#5` (3 issues, the longest chain 3), `.example-boards#13`
  (2 and 2), `example-game#3` (1), `outside-owner/example-tool#8` (1), with the caption on roadmaps.
- **The links.** `example-lib#5` opens
  `https://github.com/other-owner/example-lib/blob/feat/5-shared-names/docs/plans/5-Shared-names/dashboard.html`;
  `example-lib#9` opens by its key; `example-game#3` has a title that opens nothing.
- **The Context.** `2 tracking issues`; `3 open`, #14's label, #2's two and none on #3; `Boards and documents` for five
  repositories, the state board of `example-labs/example-lib` as words that open nothing; `2 entries` not shown, one
  with `archived` beside it. Its Legend: `.example-boards: Reader`, `example-docs: Guides`, `example-docs: no system
  recorded`.
- **The inspector** has 38 entries: 13 of Rows, 6 of issues with no Row, 15 of days, 4 of weeks.

Between them the two boards show each display that the tables from
[The header and its Tiles](#the-header-and-its-tiles) to [The inspector](#the-inspector) describe. What neither shows,
such as more than 520 weeks, a board where nothing has landed or one on which no repository has data, the component
tests hold.

### The expected documents

`node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them beside the three that stand; run
twice, the second run changes no byte, and neither run changes a byte of the repository work board's three. Each new
one is then drawn by `node bin/dashboards.js preview <document> --out <page>` and **read through in a browser before
it is committed**, Tab by Tab, against [The kind](#the-kind) through [The inspector](#the-inspector) and
[The fixture boards](#the-fixture-boards), board 1 beside the skill's own HTML board of its data. What was read, what
it corrected, and each file's size go in `final-implementation.md`.

The preview draws a Row as its title and its Cells in a wrapping line, so the weeks stand there as Cells that each
name their week, not as aligned columns; whether a renderer aligns them is its own.

### Errors and logging

- A fault of the data is a `failure` with rule problems, each with its rule, its place and a message that says what was
  received; nothing of the kind's code throws for any JSON value.
- The rules are those the repository work board gives: `data-document`, `field-required`, `field-type`, `field-form`,
  `entry-once` and `tree-depth`. None is added.
- A constructor throws a `TypeError` for a field that breaks its form; every value of the data is checked before it
  reaches one, so such a throw is a defect of the kind, which the nonfunctional cases on damaged data hold off.
- An address or a key that cannot be made is no fault: the words stand and open nothing.
- The code logs nothing: it is pure, and its caller has the outcome.

### The tests

The [Test plan](#test-plan) gives each case's values. The sets are the package's, as
[R-12](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md) defines them. Each case is a
sentence in the package's style. A moved module's test file moves with it, and its cases stay: only an import path or a
call's changed arguments differ, so that what they hold of the repository work board is held across the move.

**component**, one file per module at its path below `src/`:

- `boards/calendar.test.js`: `weekOfDay` and `formatWeek` over the values of [What every board
  shares](#what-every-board-shares), every day of a year with 53 weeks and of one with 52 in turn (each Monday begins a
  new week, and no week has another number of days than seven).
- `boards/links.test.js`: `githubUrl`; `fileUrl` for a plain path, a branch with `/`, a name that needs escaping, and
  no address for a `ref` or a `path` not given, with `..`, with a backslash or not well-formed; `documentKey` at 160
  characters and at 161 and for a capital letter; `boardLink` by key, by address and neither.
- `boards/parts.test.js`: `footerLines`; a Chip, a title line and a list of Chips in a place with no repository.
- `boards/reading.test.js`: the readers that moved, with the cases they had; `numberedOf` (order, an unsafe number, a
  name such as `07`, no object, a pair whose value is at fault); `readFirst`; `readDocument` with one name and with two;
  `checkOnce` with its other words.
- `boards/runs/*.test.js` and `boards/runs/models.js`: moved, and split as the modules are: `tree`, `tiles`, `systems`
  and `context` take the cases of what moved out of the repository work board's `runs`, `header` and `context`. New
  cases: a tree under another prefix; Tiles over two boards; `systemEntries` with words before; `labelledDays` at 538
  wide; the figure in the small frame with a `span` wider than its own days, and with its own words and day's key; the
  clock over two boards, with headings, `Most at once` first, and two runs of one number; the waits over two boards,
  their order, an issue that no board has, one repository's issue waited on by another's; the inspector over two boards:
  an issue once, a system of its own registry, a parent from its own board and from another's roadmap, a dependency's
  state from the other board's Row, the days of each.
- `boards/work-board/*.test.js`: `kind`, `header`, `runs`, `record`, `context` keep the cases of what stays.
- `boards/org-work-board/read.test.js`: each row of the table in [The data read](#the-data-read), given, missing, null
  and of another type, with the rule and the place; `ideas` of any form; both schema names giving equal models; a
  repository twice, in one list and across the two, and in another case; a nested board with no schema, another schema,
  another repository, faults of its own at their places, and 33 levels; problems in the document's order.
- `boards/org-work-board/places.test.js`: the repositories' order; shown names; each row of the first table in
  [Repositories, places and names](#repositories-places-and-names); `boards` over `unlinked`; a place's prefix; the
  dates the figures share, and none where no figure has a day.
- `boards/org-work-board/{header,repositories,weeks,record,context}.test.js`: each element of the tables, present and
  left out as they say, its key, its words and what it opens; for the weeks also the week across a year's end, an
  empty week between two, a landing by its UTC date, no date, nothing landed, the bound at 520 and at 521 weeks, a
  Cell's selection in order, and each Legend entry's condition.
- `boards/org-work-board/kind.test.js`: the kind is frozen; a valid document for the smallest board, `{ schema,
  organization }`; which Tabs stand; the documents after the first are not read; `/1` and `/2`; no data in any
  repository; live and not.
- `kinds/shipped.test.js`: `boardKinds.kinds` is `[workBoard, orgWorkBoard]`.

**gating**, `boards/org-work-board/kind.test.js`, on the fixture boards: the registry finds the kind for each board's
data and makes its expected document; what is refused, by rule and place; each expected document valid and in the
writer's form; every board it opens a document key; every `openFile` the board's own data file; and
**a repository's tree is the same on both boards**: from the three fixture repository work boards' own data the test
builds an org work board of `example-owner` (two of the repositories) with the sub-organization `other-owner` (the
third), `boards[n]` being `{ path, ref: "main" }` with the path that `repositoryPath(row.board, live)` gives, and
compares, for each repository, the tree, its caption and its Legends with those of its own board: the same elements,
the keys' beginning `runs/` against `repository/<owner>/<name>/runs/`, and one action that differs: the folder
`28-Reader-page` makes no key, so the repository's own board opens the file (`openFile`) and this one its page on
GitHub (`openLink`). The repository work board's own gating file changes only the path it imports the states from.

**deterministic**, `boards/org-work-board/kind.test.js`, in the form of the first kind's file: each fixture board's
expected document, byte for byte, once and again, from frozen data, and from data with its fields in reverse; and a
board that gains a repository, and a repository that gains an issue, keep every key they had. The files that stand for
the shared modules, `boards/{calendar,links,parts,reading}.test.js`, gain each function this change gives those modules,
held as theirs are: the same result for the same arguments with other calls between, and the arguments left as they
were. The modules of `src/boards/runs/` need no file there: both kinds' expected documents hold them.

**nonfunctional**, `boards/org-work-board/kind.test.js`, in the form of the first kind's file:

- board 2's data with each distinct place of the org document taken away and given each odd value in turn, a
  repository's `board` and the fields directly in it among them: a valid document, or problems whose rule is one of the
  six and whose place leads to a place of the document, and never a throw. A place within a repository's entry is
  damaged once, whichever of the two lists the repository stands in, since one reader reads both. What lies deeper in a
  repository's own data is damaged by the first kind's file, whose reader is the same; that case takes about 15 s, and
  this one stays below it;
- large boards, each made and validated inside the 30,000 ms the first kind's file allows: 40 repositories with 25 Rows
  each, each Row with visits and a landing; 60 issues in three repositories that each wait on every other; and landings
  that stand 60 years apart, whose weeks are more than the board draws.

The helpers both files need (`placesOf`, `changed`, `leads`, the odd values and the rules) move to
`test/nonfunctional/boards/support.js`; the two deterministic files share theirs (`frozen`, `reversed`, `keysOf`) from
`test/deterministic/boards/support.js`. A name that does not end in `.test.js` is run by no set.

**e2e**, `boards/org-work-board/kind.test.js`, in the form of the first kind's file: board 2's document, made through
the package's own name and written to a file, is drawn by the command in a process of its own, and the page holds its
title, its Tabs' names and a sub-organization's name.

**integration** gains no case: the kind reads no file and calls nothing outside the package.

### The documents

**`README.md`**, three edits and a section:

- In `## Status` (`README.md:13`): `and one kind of board, the repository work board:` becomes `and two kinds of board,
  the repository work board and the org work board:`.
- In the modules' table, row 1's state (`README.md:27`): `one kind of board, the repository work board` becomes `two
  kinds of board, the repository work board and the org work board`.
- In `## What dashboards-js holds` (`README.md:41-42`): `an immutable value shipped as boardKinds with one kind, the
  repository work board,` becomes `… with two kinds, the repository work board and the org work board,`. The example
  below it builds its own registry on `emptyBoardKinds` and prints `[ 'work-board' ]`: it stays true and as it is.
- A section `## The org work board` after `## The repository work board` (`README.md:117-142`), in that section's form:

  > The kind `org-work-board` reads an organization's work board data file, `board.json` (schema `org-work-board/2`,
  > and `/1` alike), which holds the work-board data of each of its repositories, and makes its `board-elements/1`
  > document: the header and its Tiles over every repository; a Panel for each repository, with its links, its figure of
  > issues filed and landed, and its runs drawn as the repository work board draws them; every run on one clock and the
  > runs landed in each repository week by week; what waits on an issue across the repositories; the Context; and an
  > inspector entry for each issue, day and week. From `dashboards-js/`, this module runs as written:

  the example of the section before it, on
  `../contract/fixtures/boards/example-owner/example-org/docs/plans/org-work-board/board.json`, printing
  `[ 'Repositories', 'Run record', 'Blocking' ]`; then:

  > A repository's own board and an issue's board open by their keys. A repository's state board and its
  > `docs/plans/README.md` open their page on GitHub, and so does an issue's board whose folder makes no key, where
  > GitHub holds it. The board shows the runs as its `board.json` was last written: the kind reads that document alone,
  > and no repository's own file.

- The README has no table of contents, so none gains the section.

**`CHANGELOG.md`**, `[Unreleased]`, `### Added`, after the first kind's entry (`CHANGELOG.md:44-48`):

> - The second kind of board in `dashboards-js`, the org work board, registered in `boardKinds`: it reads
>   `org-work-board/2`, and `/1` alike, checks it, and makes its `board-elements/1` document: a Panel for each
>   repository with its runs drawn as the repository work board draws them, every run on one clock, the runs landed week
>   by week, and what waits on what across the repositories. The contract gains two fixture boards, their index's
>   entries and their expected documents: the dashboards skill's one, copied with every name and sentence made up, and a
>   second for what that one never shows. It names two more forms of selection key, a repository's day and its week.

**`CONTRIBUTING.md`**, the paragraph on kinds of board (`CONTRIBUTING.md:50-52`): after `what two kinds share stands in
src/boards/` comes `, and what the boards of runs share, the repository work board and the org work board, in
src/boards/runs/, which is no kind`.

**`contract/README.md`**, the paragraph on selection keys (`contract/README.md:172-175`): `A selection key is an issue's
<owner>/<name>#<n>, a Row's row:<id> or a day's day:<date>` becomes `… a Row's row:<id>, a day's day:<date>, or, on a
board of several repositories, a repository's day day:<owner>/<name>:<date> or its week
week:<owner>/<name>:<YYYY>-W<ww>`; what follows stands. (Keep the code marks of the text as it is.) The schema's own
description of a selection key gives examples and does not list the forms: it stays.

**Header comments:** `src/index.js:6-9`, `an immutable value the package ships with one kind, the repository work
board,` becomes `… with two kinds, the repository work board and the org work board,`; `src/kinds/shipped.js:1-2`, `It
holds the repository work board;` becomes `It holds the repository work board and the org work board;`.

**Words.** Committed text says `expected board-elements/1 document`, `the kind's code` and `the fixture boards' index`,
and none of the names that the first paragraph of the architecture's [system
inventory](../architecture.md#6-system-inventory) gives its concepts: they are not yet in the organization's boards
document. A schema's id and a folder that bears it are code. The organization's document of boards' names (R-1117,
R-1118, R-10040, R-10041) has `org work board`, `repository work board`, `issue board` and `state board`: use those.

### Public surface

| Surface | Open or closed | Tier |
|---|---|---|
| `boardKinds` holding a second kind, `id` `org-work-board`, `schemas` `["org-work-board/1", "org-work-board/2"]` | Open: the registry takes further kinds | Experimental, as [the architecture](../architecture.md#9-extension-and-stability) has the registry |
| The document's keys, its words and its arrangement | Closed: a consumer draws it and reads no key's form | Experimental, with the contract |
| Two more forms of selection key, `day:<owner>/<name>:<date>` and `week:<owner>/<name>:<YYYY>-W<ww>` | Open: a board may add a form without a new major | Experimental, with the contract |
| The two fixture boards and their expected documents | Data the modules are held to | Experimental, with the contract |
| `src/boards/`, `src/boards/runs/` among it | Internal | Not reachable through the package's name |

No export is added to `src/index.js`. Nothing that a consumer reaches is renamed or taken away.

### Stages

The board's Rows: `data-read`, `board-made`, `repository-rows`, `kind-registered`, `fixture-board`, `tests`,
`documents`. (`kotlin-code` and `html-board` are left as they are: the non-goals say so.) S1 to S5 build on each other
in order, each leaves the type check and the tests passing, and all of them land in one change. The three expected
documents of the repository work board stay the same bytes after every step of S1.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Shared parts | The parts that draw a repository's runs moved out of the repository work board's folder and made to serve several repositories, that board's documents staying the same | work | moves: Moved as they are; base: Readers, weeks and links; tree: The tree, the Tiles and the lines; flow: The figure of issues filed and landed; clock: The clock; waits: What waits on an issue; inspector: The inspector |
| S2 | The data read | An organization's work board data checked into a model, each repository's own data by the repository work board's reader, and what each issue's title opens | work | read: The data read; places: Repositories and places |
| S3 | The first Tab | The header and its Tiles, and a Panel for each repository with its runs | work | header: Header and Tiles; repositories: The Panels |
| S4 | The other displays | Every run on one clock, the runs landed week by week, and the Context | work | weeks: The weeks; record: The Tab Run record; context: The Context |
| S5 | The kind | The kind of board made from the parts and registered | work | kind: The kind; registry: Registered |
| S6 | The fixture boards | Two fixture boards, their index's entries and their expected documents, read through in the preview | work | boards: The data; expected: The expected documents; reading: Read through; held: Held by the tests |
| S7 | The documents | What the change adds, said where a reader looks for it | work | readme: The README; changelog: The CHANGELOG; contributing: CONTRIBUTING.md; contract: The contract's README; notes: Notes in the earlier documents |
| S8 | The checks | The whole change shown to hold | check | clean: A clean copy; planted: Each case seen failing once; copy: The copy compared; measures: Sizes and times; diff: What must not change; links: Scans and links |

Which Rows each names: S1 `repository-rows`; S2 `data-read`; S3 `board-made`, `repository-rows`; S4 `board-made`; S5
`kind-registered`; S6 `fixture-board`, `tests`; S7 `documents`; S8 none, it checks all. A module's component test is
written in the step that writes the module.

- S1 `moves`: `git mv` of the ten modules, their tests and `models.js`, import paths alone changed; the whole suite
  passes and `write-expected.js` changes no byte. Then each later step generalises one display, runs the suite and
  `write-expected.js`, and moves on only with the three documents unchanged.
- S8 `clean`: from a clean copy, `npm ci`, then the runs. `planted`: each new case seen failing. `copy`: board 1 against
  the skill's file. `measures`: each expected document's size, the time the kind takes on each fixture board, the large
  boards' times, the time of the preview's tests before and after. `diff`: `git diff --stat` for the files that must not
  change, the three expected documents first. `links`: the wording scan and the word search of the names that [the
  documents](#the-documents) keep out, over every file the change writes, and every link and anchor. Continuous
  integration runs on the change's pull request and is read there; it is no step of a stage.

What is run in a step, and at the end, is in [Runs](#runs).

#### S1 — Shared parts

Rows: `repository-rows`. After every step the whole suite passes, `npm run typecheck` passes, and
`write-expected.js` changes no byte.

| Step | Files |
|---|---|
| `moves` | `git mv` of `src/boards/work-board/{types,states,read,forest,row,run,flow,clock,waits,inspector}.js` to `src/boards/runs/`, of their nine test files and of `models.js` to `test/component/boards/runs/`; import paths alone change, in them, in the five modules that stay, in their tests and in `test/gating/boards/work-board/kind.test.js` |
| `base` | `src/boards/{reading,calendar,links,parts}.js`; `runs/read.js`, `runs/types.js`; their component and deterministic tests (`calendar`, `links`, `parts`, `reading`); `work-board/kind.js` and `context.js` for `readFirst` and `footerLines` |
| `tree` | `runs/{tree,tiles,systems,context}.js`, `runs/row.js` (`issueIn`), `runs/forest.js` (`parentsOf`); `work-board/{header,runs,record,context,kind}.js`; the tests `runs/{tree,tiles,systems,context}.test.js` and `work-board/{header,runs,record,context,kind}.test.js` |
| `flow` | `runs/flow.js`; `work-board/{kind,runs}.js`; `runs/inspector.js` for the days; `runs/flow.test.js` |
| `clock` | `runs/clock.js`; `work-board/record.js`; `runs/clock.test.js` |
| `waits` | `runs/waits.js`; `work-board/kind.js`; `runs/waits.test.js` |
| `inspector` | `runs/inspector.js`; `work-board/kind.js`; `runs/inspector.test.js` |

The opening comments of the moved modules are reworded in the step that changes each, and those of `types.js`,
`states.js` and `run.js` in `moves`. From `moves` until `tree` moves `parentsOf`, `runs/inspector.js` imports it from
`../work-board/record.js`.

#### S2 — The data read

Rows: `data-read`.

| Step | Files |
|---|---|
| `read` | `src/boards/org-work-board/{types,read}.js`; `test/component/boards/org-work-board/{models.js,read.test.js}` |
| `places` | `src/boards/org-work-board/places.js`; `places.test.js`. The figure's setting in `boardsOf` is written here, with its words |

#### S3 — The first Tab

Rows: `board-made`, `repository-rows`.

| Step | Files |
|---|---|
| `header` | `org-work-board/header.js`; `header.test.js` |
| `repositories` | `org-work-board/repositories.js`; `repositories.test.js` |

#### S4 — The other displays

Rows: `board-made`.

| Step | Files |
|---|---|
| `weeks` | `org-work-board/weeks.js`; `weeks.test.js` |
| `record` | `org-work-board/record.js`; `record.test.js` |
| `context` | `org-work-board/context.js`; `context.test.js` |

#### S5 — The kind

Rows: `kind-registered`.

| Step | Files |
|---|---|
| `kind` | `org-work-board/kind.js`; `kind.test.js` |
| `registry` | `src/kinds/shipped.js`, the comment of `src/index.js`; `test/component/kinds/shipped.test.js` |

#### S6 — The fixture boards

Rows: `fixture-board`, `tests`.

| Step | Files |
|---|---|
| `boards` | the two `board.json` files below `contract/fixtures/boards/`, `index.json` |
| `expected` | the two expected documents below `contract/fixtures/expected/`, written by `write-expected.js` |
| `reading` | no file but what the reading corrects; what was read goes in `final-implementation.md` |
| `held` | `test/gating/boards/org-work-board/kind.test.js`; `test/deterministic/boards/{support.js,org-work-board/kind.test.js}`; `test/nonfunctional/boards/{support.js,org-work-board/kind.test.js}`; `test/e2e/boards/org-work-board/kind.test.js`; the two files of the first kind that give up their helpers |

#### S7 — The documents

Rows: `documents`.

| Step | Files |
|---|---|
| `readme` | `README.md` |
| `changelog` | `CHANGELOG.md` |
| `contributing` | `CONTRIBUTING.md` |
| `contract` | `contract/README.md` |
| `notes` | `consequences.md` of `5-contract`, `6-js-elements` and `8-js-work-board`, when the build is recorded |

#### S8 — The checks

Rows: none; it checks all.

| Step | Files |
|---|---|
| `clean` | none changed: a clean copy, `npm ci`, the runs |
| `planted` | a scratch copy; `final-implementation.md` |
| `copy` | a throwaway script over board 1 and the skill's file; `final-implementation.md` |
| `measures` | `final-implementation.md` |
| `diff` | none changed |
| `links` | none changed but what a scan or a link corrects |

## File-by-file changes

Every source file opens with a comment that says what the module is and what it guarantees (level 1 of
[R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)); longer files are
grouped with `//region`; each regular expression carries `//language=RegExp` and, above it, the reading of its parts;
every exported function and typedef has JSDoc with `@param`, `@returns` and `@throws` where they apply. A relative
import carries its `.js` extension. A field of a typedef is `readonly`, a list `readonly T[]`, an optional field `?:`
and never `| undefined`. Every returned object is frozen or built by a constructor, a list a reader or a model holds is
frozen, and every exported table is frozen. A list of elements that a display's function returns to its caller is a
plain array typed `readonly`, as today, which a constructor then copies. Every function is pure and keeps nothing
between calls. None takes or gives a `Result` but the data readers (`readDocument`, `readFirst`, `readWorkBoard`,
`readOrgBoard`) and each kind's `makeTree`, which give an `Outcome`; none throws for a value of the data, and a
`TypeError` of a constructor is a defect of the code. A `problems` list that a reader is given is the one mutable
argument, local to one reading. No file logs: a kind is pure and its caller has the outcome. A module of `src/boards/`
may export to its neighbours further names than are listed here; the package's entry point exports none of them. Paths
are under `dashboards-js/` unless they begin otherwise, and a line number is of the file at the baseline.

In the signatures, `Element` is `import("../elements/types.js").BoardElement` (the path as the file needs), `Outcome`
is `import("../kinds/types.js").Outcome`, `Action` and `Tone` are the contract's, `Path` is
`readonly (string | number)[]`, and `Inspected` is the typedef of
[What the boards of runs share](#what-the-boards-of-runs-share).

### Modules any board uses: `src/boards/`

#### `src/boards/reading.js` (changed)

Holds the checked reading of any data document: the readers of values, lists, objects and maps it has today, the readers
moved from `work-board/read.js`, and the reading of a document by its schema. Its opening comment (`:1-5`) says both.
It imports, new, `dayOfMoment`, `formatStamp` and `parseStamp` of `calendar.js` and `failure` and `success` of
`../kinds/outcome.js`.

| Name | From | Signature |
|---|---|---|
| `isName` and its expression `NO_NAME_CHARACTER` | `read.js:38-49` | `isName(text: string): boolean` |
| `readRepository` | `read.js:55-62` | `Reader<string>`: `<owner>/<name>` |
| `readName` | `read.js:68-74` | `Reader<string>` |
| `readStamp` | `read.js:80-86` | `Reader<number>`: whole seconds from 1970 |
| `readMoment` and the typedef `Moment` | `read.js:92-104`, `types.js:9-14` | `Reader<Moment>` |
| `made` | `read.js:142-147` | `made(reader, make: (read, path, found) => U): Reader<U>` |
| `withOneOf` | `read.js:156-164` | `withOneOf(reader, names: readonly string[]): Reader<T>` |
| `onceBy` | `read.js:174-186` | `onceBy(entry, identity: (entry: T) => readonly [string, string] \| undefined): Reader<readonly T[]>` |
| `modelled` | `read.js:195-197` | `modelled(fields: object): T`, frozen |

All nine are exported and behave as they do today. New and changed:

```js
export function numberedOf(entry);                  // Reader<readonly (readonly [number, T])[]>
export function readFirst(documents, read);         // Outcome<T>
export function readDocument(document, schemas, readerOf);   // Outcome<T>
export function checkOnce(entries, identity, identityPath, found, where = "in its list");  // void
```

- `numberedOf` and `readFirst` and `readDocument` are as [What every board shares](#what-every-board-shares) has them.
  `readFirst` is `kind.js:51-54` with the reading passed in. `readDocument` is `read.js:471-485` with the schema names
  and the reader passed in: a value that is no object, or an object whose `schema` is not given (`holds`), is
  `data-document` at `""`; a `schema` that is none of `schemas` is `data-document` at `/schema`.
- `checkOnce` (`:256-273`) gains `where`; before: `checkOnce(entries, identity, identityPath, found)`. Its callers
  today, `onceBy` alone, pass four arguments and get today's words.
- Throws: nothing, for any value. A failure's problems are frozen rule problems in the document's order.

#### `src/boards/calendar.js` (changed)

```js
export function weekOfDay(days);              // Readonly<{ year: number, week: number, monday: number }>
export function formatWeek({ year, week });   // string: "2026-W53", "-0001-W52"
```

`weekOfDay` stands after `weekdayOfDay` (`:66-69`) and uses it, `dateOfDay` (`:45`) and `dayNumber` (`:30`);
`formatWeek` stands in the writing region and uses `padded` (`:168`). Both are as
[What every board shares](#what-every-board-shares) has them, the frozen result of the first; neither throws for a safe
integer. The opening comment (`:1-4`) names the week.

#### `src/boards/links.js` (changed)

```js
export function githubUrl(name);                     // string
export function fileUrl(repo, ref, path);            // string | undefined
export function documentKey(repo, path);             // string | undefined
export function boardLink(repo, page, data = "plan.json");   // Action | undefined; page: { path?, ref? }
export function boardAction(address, repo, live);    // unchanged signature and result
```

`boardAction` (`:175-186`) becomes: the path of `repositoryPath`; else nothing; `documentKey(repo, <folder>plan.json)`
gives `openBoard`; else `openPath(path)`. It imports `openLink` beside `openBoard` and `openFile`. None throws for a
string; `fileUrl` asks `isWellFormed()` before `encodeURIComponent`, which would throw for a lone surrogate. The opening
comment (`:1-4`) names the addresses of GitHub. Callers of `boardAction`: `work-board/kind.js:38` alone.

#### `src/boards/parts.js` (changed)

```js
export function footerLines(path);   // readonly Element[]: the line on the board's data file, then the authority line
```

`footerLines` is `work-board/context.js:165-178` with the path passed in: before, `footerLine({ live })`; its one
caller, `work-board/kind.js:73`. The module imports `openFile` beside `openLink` (`:5`). The doc of `Place` (`:13-22`)
says what an empty `repo` means. The opening comment (`:1-4`) names the footer.

### What the boards of runs share: `src/boards/runs/`

Ten modules move with `git mv` from `src/boards/work-board/`, and four are new. Each moved module's opening comment
says that it serves the boards of runs and no longer that it is the repository work board's. No module here imports
from `work-board/` or `org-work-board/`. The imports of `../../elements/`, `../links.js`, `../parts.js`, `../names.js`,
`../words.js`, `../calendar.js` and `../reading.js` stand as they are, since the folder is as deep as the one they come
from.

| File | Moved from | Changes |
|---|---|---|
| `types.js` | `work-board/types.js` | opening comment (`:1-4`); `Moment` (`:9-14`) becomes `/** @typedef {import("../reading.js").Moment} Moment */` |
| `states.js` | `work-board/states.js` | opening comment alone; every export as it is |
| `run.js` | `work-board/run.js` | opening comment alone; every export as it is |
| `read.js`, `forest.js`, `row.js`, `flow.js`, `clock.js`, `waits.js`, `inspector.js` | the same names | below |
| `tree.js`, `tiles.js`, `systems.js`, `context.js` | new, from parts of `runs.js`, `header.js`, `context.js` | below |

#### `src/boards/runs/read.js`

```js
export const WORK_BOARD_SCHEMA = "work-board/1";      // was SCHEMA, :31, not exported
export function workBoardReader(own);                 // Reader<WorkBoard>; was boardReader(own), :216-461
export function readWorkBoard(document);              // Outcome<WorkBoard>, as today (:471-485)
```

`readWorkBoard` is `readDocument(document, [WORK_BOARD_SCHEMA], (data) => workBoardReader(own))`, `own` being the
data's `repo` where `Object.hasOwn` finds text that is `present`, else `""`. `own` is `""` or `<owner>/<name>`, and the
reader leaves out every repository equal to it. `readLocality` (`:111`), `readAsBuilt` (`:123`), `byIssue` (`:207`),
`NONE`, the count readers and the three map readers stay; the functions that moved to `reading.js` are removed here.
It returns the model, frozen at every depth, or every problem; it throws for no value. Callers: `work-board/kind.js:55`
and the tests; the org board's `read.js` calls `workBoardReader`.

#### `src/boards/runs/forest.js`

Gains `export function parentsOf(model)` from `work-board/record.js:51-60`, unchanged:
`(model: WorkBoard) => (number: number) => number | undefined`. Its callers, `record.js:70` (`landedRuns`) and
`inspector.js:379` (`inspectorOf`), import it from here. Nothing else changes: `forestOf` (`:278`) returns `undefined`
for a tree deeper than `MAX_LEVELS`.

#### `src/boards/runs/row.js`

Gains:

```js
export function issueIn(repo);   // (row: { issue: number, title?: string }) => { number, repo, title }
```

It returns a plain object, as `asIssue` (`:61-63`) does. `asIssue` goes on taking one argument alone, since `map` passes
an index as the second. Nothing else changes: `issueRow(node, model, place)` (`:489`) and `bareRow(node, place)`
(`:526`) already take their keys, repository and boards from the place.

#### `src/boards/runs/tree.js` (new)

```js
export function runsOf(model, forest, place);   // readonly Element[]
```

From `work-board/runs.js`: `branchOf` (`:49-70`), `treeOf` (`:79-90`), `stateEntry` (`:102-105`), `statesLegend`
(`:112-127`), `VERDICT_MEANINGS` (`:130-135`), `reviewsLegend` (`:142-169`), `hasFindings` (`:176-178`),
`dependenciesLegend` (`:185-215`), `marksLegend` (`:222-237`), `impactLegend` (`:244-254`), `legendsOf` (`:262-278`),
and from `runsTab` (`:288-307`) the caption's words and the elements after the flow, in their order: the Group
`${place.prefix}tree` where the tree holds one, the caption `${place.prefix}units` where a node has units, the Text
`${place.prefix}none` where `model.rows` is empty, then the Legends. Every key that begins with `runs/` today (`:86`,
`:113`, `:143`, `:165`, `:186`, `:223`, `:245`, `:301-303`) begins with `place.prefix`: `treeOf` reads it from its
place, and each Legend function takes it as its first argument. Undefined entries are left out. It throws nothing for a
model and forest the reader made.

#### `src/boards/runs/tiles.js` (new)

```js
export function tilesOf(models, note, place);   // readonly Element[]: the six Tiles
```

Before, `work-board/header.js:93`: `tilesOf({ rows, roadmap }, place)`. From `header.js:41-154`: the typedef `Share`,
`SHARES`, `tileOf` and `tilesOf`. `rows` is every model's Rows one after the other; the first Tile's caption is `note`;
the Rows up next are `models.flatMap((model) => model.rows.filter(<status next>).map(issueIn(model.repo)))`. With no
model, or no Row, the six Tiles count 0 with no bar, `merged`, `no unit named next` and `none`. Callers: the two
`header.js`.

#### `src/boards/runs/systems.js` (new)

```js
export const TONES;                                                  // frozen; context.js:181-197
export function systemEntries(key, model, slugs, { none, before = "" });   // readonly Element[], each a Group
export function systemsLegend(key, model, slugs);                    // Legend element | undefined
```

`slugs` is `readonly (string | undefined)[]`. Before, `work-board/context.js:204`: `systemsLegend(model)`, which chose
its own slugs (`:208`) and whose key was `legend/systems` (`:205`). The names of a tone stand in the order the slugs
give them, each once. The archived entry, `${key}/archived`, stands where
`model.rows.some(({ systemArchived }) => systemArchived)`, as `:220` has it. Callers: `work-board/kind.js` and
`org-work-board/repositories.js` (`systemsLegend`), `org-work-board/context.js` (`systemEntries`).

#### `src/boards/runs/context.js` (new)

```js
export function countLine(key, count, asOf);                  // Element | undefined; asOf?: Moment
export function roadmapLines(key, model, place, { entryStates = false } = {});   // readonly Element[]
export function unscheduledLines(key, model, place);          // readonly Element[]
export function boardLines(key, rows, place);                 // readonly Element[]
export function documentLine(key, name, action, what);        // Element | undefined; action?: Action
```

| Function | From `work-board/context.js` | What |
|---|---|---|
| `countLine` | `:25-31`; before, `countLine(key, count, { asOf })` | the line `${key}/count` |
| `roadmapLines` | `:39-54`, the entries of `roadmapCard` | for each entry its line `${key}/#<n>`, then its items' lines below that key, with their state. With `entryStates`, the entry's line carries after its title the caption `${line}/state`, `closedWord(state, stateReason) ?? state?.toLowerCase()` |
| `unscheduledLines` | `:72-83`, the lines of `unscheduledCard` | one line `${key}/#<n>` for each of `model.unscheduled` |
| `boardLines` | `:124-132`, the lines of `documentsCard` | one line `${key}/#<n>` for each Row given, in their order; the caller chooses the Rows |
| `documentLine` | `:99-104` | unchanged |

Each selection key is `selectionKey(repo ?? model.repo, number)`. The `none` words and the Cards stay with each kind.

#### `src/boards/runs/flow.js`

| Function | Before | After |
|---|---|---|
| `flowModel` (`:51`) | `flowModel({ rows, generated, asOf })` | `flowModel(rows, boardDay)`, `boardDay?: number`: `end = max(last, boardDay ?? last)` |
| `selectDay` (`:133`) | `(day, repo)` | `(day, repo, dayKey)` |
| `labelledDays` (`:171`) | `(first, count, x)` | `(first, count, x, width)` |
| `stepPoints` (`:212`) | `(days, total, x, y)` | `(days, total, x, y, frame)` |
| `drawingOf` (`:245`) | `(flow, repo)` | `(flow, setting, repo)` |
| `flowLegend` (`:342`) | `()` | `(key)` |
| `daysList` (`:372`) | `(days, place)` | `(days, setting, place)` |
| `flowOf` (`:403`) | `flowOf(model, place)`, `GroupElement \| undefined` | `flowOf(flow, setting, place)`, `GroupElement` |

Exports: the typedefs `FlowDay`, `Flow`, `FlowSetting` and `FlowFrame`; `LARGE_FRAME` and `SMALL_FRAME`, frozen;
`flowModel`, `flowOf`, `labelledDays` and `dayKey` (`:123-125`, unchanged). `WIDTH`, `HEIGHT`, `RIGHT` and `FOOT`
(`:142-147`) become the frames' fields; `LEFT`, `TOP`, `LABEL_WIDTH` and `CORNER` stay. Every key that begins with
`flow` (`:270-427`) begins with `setting.key`; a day's subject and the first key of its select come from
`setting.dayKey`. With `setting.span` the axis runs from `span.first` to `span.last`, the caption `${key}/until` names
`span.last`, and without it they are the flow's first day and `flow.end`. The lines `open` at the right are written
where `frame.open`. `flow.days` empty gives the Group with `setting.none` and the notes, as `:409-413`. The caller
leaves the figure out for a board with no Row (`:404-406` goes). Callers: `work-board/kind.js` (`flowModel`),
`work-board/runs.js` (`flowOf`), `org-work-board/places.js` (`flowModel`) and `repositories.js` (`flowOf`).
`inspector.js:401` calls `flowModel` no more: it is given each board's flow.

#### `src/boards/runs/clock.js`

```js
export function landedAt(row);                    // number | undefined; unchanged (:42-45)
export function clockRuns(models);                // { runs, unplaced, peak }; before clockRuns({ rows }), :90
export function clockOf(models, place, words);    // Element; before clockOf(model, place), :365
// words: { lede: string, none: string, opensOnMost: boolean, headingOf?: (repo: string) => string }
```

`ClockRun` (`:26-35`) gains `repo: string`, its model's. `runRow` (`:283`) keeps its signature and writes its key with
`issueIdentity(row.issue, run.repo, place.repo)` and its subject with `selectionKey(run.repo, row.issue)`.
`windowTab` (`:316`) gains `headingOf`. `peakOf`, `windowsOf`, `touches`, `cutTo`, `piecesOf`, `barParts`, `axisOf`
and `clockLegend` are unchanged. Where no run can be placed the result is the Group `clock` with `clock/none`, as
`:370-377`. Callers: the two `record.js`.

#### `src/boards/runs/waits.js`

| Function | Before | After |
|---|---|---|
| `waitsGraph` (`:75`) | `waitsGraph({ rows, repo })` | `waitsGraph(models, place)` |
| `blockingTab` (`:461`) | `blockingTab(model, place)` | `blockingTab(models, graph, place, { lede, none })`, `TabElement \| undefined` |

`reach(graph, centre)` (`:119`), `rankedWaits(graph)` (`:170`), `stateWord(said, row)` (`:191`) and
`waitingWords(reached, between)` (`:215`) are unchanged and exported. `Waiter` (`:34-47`) has `repo: string`, always the
issue's repository, `entry.repo ?? model.repo`; its `identity` and `label` are `issueIdentity` and `issueLabel` of it
against `place.repo`; its `order` is the place of its repository among `models`, or `models.length` for a repository
that is none of theirs, times `ELSEWHERE` (`:31`), plus its number. Every model's Rows are added first, then what
their waits name, the Rows that span others passed over (`:99`). `nameOf` (`:205-207`) gives the label and the title's
words for a Row with a title, the label alone for a Row without one, and the identity where there is no Row.
`blockingTab` is given the graph, and does not make it (`:462`); the roadmaps' caption stands where a Row of any model
spans others. The words of the Legend, of a loop and of `waits/none/why` stay. Callers: `work-board/kind.js`,
`org-work-board/kind.js`.

#### `src/boards/runs/inspector.js`

```js
/** @typedef {Readonly<{ model: WorkBoard, forest: Forest, place: Place, flow: Flow, setting: FlowSetting }>} Inspected */
export function inspectorOf(boards, graph, place);   // readonly InspectorEntry[]; boards: readonly Inspected[]
```

Before, `:378`: `inspectorOf(model, forest, graph, place)`. `Subject` (`:45-56`) has `repo: string` always and `board?:
Inspected`, the board of its repository where one of `boards` is of it.

| Function | Before | After |
|---|---|---|
| `stateLine` (`:201`) | `(key, subject, parent: number \| undefined, model, place)` | `(key, subject, parent: { number, repo } \| undefined, place)`: the system, what it landed into and the node are `subject.board`'s; the parent's Chip is of `parent.repo` |
| `waitsOf` (`:240`) | `(key, subject, graph, titleOf, model, place)` | `(key, subject, graph, titleOf, rows, place)`: `rows` maps each selection key to its Row, over all boards, so that a dependency's state is the Row's where some board has one; a dependency's repository is `dependency.repo ?? subject.board.model.repo` |
| `subjectsOf` (`:275`) | `(model, forest, graph)` | `(boards, graph)`: the order of [What the boards of runs share](#what-the-boards-of-runs-share) |
| `dayEntry` (`:342`) | `(day, place)` | `(day, board)`: the key `${board.setting.about}/<date>`, the subject `board.setting.dayKey(day)`, the kicker `board.setting.kicker`, the lines with `board.place` |

`landedLine`, `timesOf`, `asBuiltOf`, `reviewsOf` and `runOf` (`:65-188`) are unchanged. The entries of issues stand
first, then each board's days, `board.flow.days`, in the boards' order. A subject's parent is
`parentsOf(subject.board.model)(number)` with that board's repository, else the entry of the first board whose
`roadmapParents` lists its identity, with that board's repository. Callers: the two `kind.js`.

### `src/boards/work-board/`

Every other module of the folder has moved. The five that stay import what moved from `../runs/`.

#### `kind.js`

`placeOf(model)` (`:30-41`) is unchanged. `makeTree` (`:50-76`) becomes: `readFirst(documents, readWorkBoard)`;
`forestOf`, and the `tree-depth` failure as `:61-63`; `place`; `flow = flowModel(model.rows,
model.generated?.day ?? model.asOf?.day)`; `graph = waitsGraph([model], place)`; then `boardElements` with
`tabs: kept([runsTab(model, forest, flow, place), recordTab(model, place), blockingTab([model], graph, place,
WAITS_WORDS)])`, `inspector: inspectorOf([{ model, forest, place, flow, setting: FLOW }], graph, place)`,
`legends: kept([systemsLegend("legend/systems", model, slugs)])`, `slugs` being the `system` of each Row that is not
`systemArchived`, then of each unscheduled issue, and `footer: [contextPanel(model, place), ...footerLines(path)]`,
`path` being `docs/plans/board.json`, or `docs/plans/.live/board.json` where `model.live` is given. `WAITS_WORDS` is the
frozen `{ lede, none }` of `Blocking` in
[The repository work board after the change](#the-repository-work-board-after-the-change).

#### `header.js`

`headerOf(model, place)` (`:162-169`) keeps its signature. `factsOf` stays; the Tiles are
`tilesOf([model], counted(model.roadmap.length, "tracking issue"), place)` of `../runs/tiles.js`, and `:41-154` is
removed.

#### `runs.js`

```js
export const FLOW;                                    // FlowSetting, frozen
export function runsTab(model, forest, flow, place);  // TabElement; before runsTab(model, forest, place), :288
```

`FLOW` is `{ key: "flow", about: "about", dayKey, frame: LARGE_FRAME, lede: () => <the figure's lede>,
none: <the figure's none line>, kicker: "issues on this board · one day" }`, with no `span`. The Tab holds its heading,
its lede (`LEDE` or `LIVE_LEDE`, `:37-39`), `model.rows.length === 0 ? undefined : flowOf(flow, FLOW, place)`, then
`...runsOf(model, forest, place)`. Lines `:41-279` are removed.

#### `record.js`

`landedRuns(model)` (`:69`) and `recordTab(model, place)` (`:353`) keep their signatures; `parentsOf` (`:56-60`) is
removed. `recordTab` calls `clockOf([model], place, CLOCK_WORDS)`, `CLOCK_WORDS` being the frozen
`{ lede, none, opensOnMost: false }` with the clock's two lines of
[the table](#the-repository-work-board-after-the-change).

#### `context.js`

`contextPanel(model, place)` (`:151-158`) keeps its signature and result. `roadmapCard`, `unscheduledCard` and
`documentsCard` stay private and arrange the shared lines: `countLine(key, count, model.asOf)`;
`roadmapLines(key, model, place)`; `unscheduledLines(key, model, place)`; the two documents with `documentLine` and
their actions (`:112-123`), then `boardLines(key, model.rows.filter((row) => row.board !== undefined), place)`.
`footerLine` (`:165-178`), `TONES` and `systemsLegend` (`:181-224`) are removed.

### `src/boards/org-work-board/` (new)

#### `types.js`

Types alone, `export {}`: `OrgWorkBoard`, `Organization`, `Repository`, `Source`, `Page`, `Unlinked` and `NotShown`, as
[The data read](#the-data-read) writes them. `OrgWorkBoard.organization` is a `string`; `Repository.board` holds the
`WorkBoard` and `Forest` of `../runs/`.

#### `read.js`

```js
export const SCHEMAS;                    // frozen ["org-work-board/1", "org-work-board/2"]
export function readOrgBoard(document);  // Outcome<OrgWorkBoard>
```

`readOrgBoard` is `readDocument(document, SCHEMAS, () => orgBoard)`. The model is frozen at every depth; a list left
out is empty, `live` is false, `links` is `{}`, and a repository with no data has no `board`. It throws for no value.
The readers are private:

- **Objects** are `made(objectOf(fields, required), modelled)`, as `work-board/read.js:397-420` does, with the fields
  of [The data read](#the-data-read) alone, so that every other field is read past.
- **Entries once.** `organizations` is `onceBy` by the owner in lower case, the field `owner`; `unlinked` by
  `#<issue>`, the field `issue`; `notShown` by the repository in lower case, the field `repository`. The message
  names the identity as it is compared.
- **Repositories once.** The reader of the whole document keeps each repository with its path and calls
  `checkOnce(all, (repo in lower case), (path) => [...path, "name"], found, "on the board")` over the organization's
  own, then each sub-organization's. An entry whose owner or name could not be read has no identity.
- **A repository** takes `owner` and `name` from the raw entry first (`isName`, else `""`), so that its own `repo` is
  `<owner>/<name>`, or `""` where either is missing.
- **Its data** (`board`), where `present`: a value that is no object goes to `workBoardReader(repo)`, whose `objectOf`
  gives the `field-type` at `…/board`. An object that does not hold `schema` gives `field-required` at `…/board`,
  `must hold the field "schema"`; a `schema` that is not `work-board/1` gives `field-form` at `…/board/schema`,
  `wrongForm(JSON.stringify(WORK_BOARD_SCHEMA), …)`; in both nothing more of it is read. Else `found.length` is noted,
  `workBoardReader(repo)(value, path, found)` reads it, and where the length is as noted `forestOf` makes its tree, or
  gives `tree-depth` at `…/board/rows`. Where `repo` is not `""` and the nested model's `repo` is given and is not
  equal to it, `field-form` at `…/board/repo`, `wrongForm(JSON.stringify(repo), nested.repo, …)`.

#### `places.js`

```js
export function repositoriesOf(model);                   // readonly Repository[], frozen
export function shownName(repository, organization);     // string
export function placeOf(model);                          // Place: prefix "", repo ""
export function boardsOf(model, place);                  // ReadonlyMap<string, Inspected>, by "<owner>/<name>"
```

`placeOf` builds one table from selection key to action: for each repository in the board's order, first its
`unlinked` entries, `boardLink(repo, { path })`, then its `boards`, `boardLink(repo, page)`; an entry that gives no
action puts nothing into the table. `boardOf(number, repo)` answers `table.get(selectionKey(repo, number))`, and
nothing for no `repo`. `boardsOf` gives, for each repository with data, what
[Repositories, places and names](#repositories-places-and-names) lists: `flow` is
`flowModel(rows, model.generated?.day)`, `model` there being the org board's; `setting` is the figure's of
[The Tab Repositories](#the-tab-repositories), with `span` where a flow of the map has a day and without it where none
has.

#### `header.js`

`export function headerOf(model, place)`: `readonly Element[]`, the Text, the line of facts and the line of Tiles of
[The header and its Tiles](#the-header-and-its-tiles). The Tiles are
`tilesOf(<the models of the repositories with data>, <n> tracking issues in <m> repositories, place)`, the counts made
with `counted(n, "tracking issue")` and `counted(m, "repository", "repositories")`. It uses `lineOf`, `factGroup` and
`momentText` of `../parts.js`.

#### `repositories.js`

`export function repositoriesTab(model, boards)`: the `Tab` of [The Tab Repositories](#the-tab-repositories). It calls
`runsOf`, `systemsLegend`, `flowOf` and `boardLink`, `fileUrl` and `githubUrl`.

#### `weeks.js`

```js
export function weeksModel(model);                          // Weeks, frozen
export function weeksOf(weeks, organization, place);        // GroupElement, key "weeks"
export function weekEntries(weeks, organization, place);    // readonly InspectorEntry[]
```

The typedefs `Week`, `WeekRow` and `Weeks` are as [The Tab Run record](#the-tab-run-record) writes them; `Landing` is
`{ row: Row, day: number }`. A landing's day is that of `row.landed?.date`: `dayOfSecond(seconds)` where it has
`seconds`, else its `day`; with neither it is in `undated`. A Cell's runs stand by day, then number. A week entry's
line of a run is `titleLine` with the everywhere place, its caption, Chip and caption passed as its `after`, at the
keys `<line>/landed`, `<line>/pull` and `<line>/version`.

#### `record.js`

`export function recordTab(model, boards, weeks, place)`: `TabElement | undefined`, as
[The Tab Run record](#the-tab-run-record): `clockOf(<models>, place, { lede, none, opensOnMost: true, headingOf })`,
then `weeksOf(weeks, model.organization, place)`. `headingOf(repo)` is `shownName` of the repository of that name.

#### `context.js`

`export function contextPanel(model, boards)`: the `PanelElement` of
[The Context and the footer](#the-context-and-the-footer). Each repository's lines are made with
`boards.get(repo).place`: `roadmapLines(key, board.model, board.place, { entryStates: true })`, `unscheduledLines`,
and for `Boards and documents` the lines `<group>/work-board`, `<group>/state-board` and `<group>/readme` of
`documentLine`, then `boardLines(<group>, board.model.rows.filter((row) => board.place.boardOf(row.issue) !==
undefined), board.place)`. `<group>` is `context/<card>/repository/<owner>/<name>`. A Card's `none` line is
`context/<card>/none`; no `countLine` here is given an as-of. The Context's Legend is a `Legend` with no heading, left
out where it has no entry.

#### `kind.js`

```js
export const orgWorkBoard;   // BoardKind, frozen: { id: "org-work-board", schemas: SCHEMAS, makeTree }
```

`makeTree` is as [The kind](#the-kind) has it, `WAITS_WORDS` being the frozen `{ lede, none }` of
[The Tab Blocking](#the-tab-blocking). It returns a success or a failure and throws for no value.

### Outside `src/boards/`

| File | Change |
|---|---|
| `src/kinds/shipped.js` | imports `orgWorkBoard`; `boardKinds = addBoardKind(addBoardKind(emptyBoardKinds, workBoard), orgWorkBoard)` (`:10`); comment `:1-2` |
| `src/index.js` | the comment at `:6-9` alone; no export |
| `contract/fixtures/boards/example-owner/example-org/docs/plans/org-work-board/board.json` | new: board 1 |
| `contract/fixtures/boards/other-owner/example-org/docs/plans/org-work-board/board.json` | new: board 2 |
| `contract/fixtures/boards/index.json` | two repositories at its end ([The two boards and their index](#the-two-boards-and-their-index)); each `revision` the SHA-256 of its file's bytes |
| `contract/fixtures/expected/<the same two keys>` | new: written by `test/gating/boards/write-expected.js` |
| `contract/README.md`, `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` | [The documents](#the-documents) |
| `docs/plans/1-contract-and-dashboards-js/architecture.md` and the earlier records | [Documentation impact](#documentation-impact) |

### Test files

Paths below `dashboards-js/test/`. A `git mv` keeps each moved file's history.

| File | Change |
|---|---|
| `component/boards/work-board/{clock,flow,forest,inspector,read,row,run,states,waits}.test.js` | moved to `component/boards/runs/` |
| `component/boards/work-board/models.js` | moved to `component/boards/runs/models.js`; it goes on importing `placeOf` of `work-board/kind.js`, which gives its boards a place |
| `component/boards/runs/{tree,tiles,systems,context}.test.js` | new |
| `component/boards/work-board/{header,runs,record,context,kind}.test.js` | the cases of what stays; they import `../runs/models.js` |
| `component/boards/{calendar,links,parts,reading}.test.js` | new cases |
| `component/boards/org-work-board/models.js` and `{read,places,header,repositories,weeks,record,context,kind}.test.js` | new |
| `component/kinds/shipped.test.js` | the list of kinds (`:8-11`) |
| `gating/boards/org-work-board/kind.test.js` | new |
| `gating/boards/work-board/kind.test.js` | the path of `states.js` it imports (`:8-16`) |
| `deterministic/boards/support.js` | new: `frozen`, `reversed`, `keysOf`, from `deterministic/boards/work-board/kind.test.js:18-45`, which imports them |
| `deterministic/boards/org-work-board/kind.test.js` | new |
| `deterministic/boards/{calendar,links,parts,reading}.test.js` | new cases |
| `nonfunctional/boards/support.js` | new: `placesOf`, `changed`, `leads`, `ODD`, `RULES`, from `nonfunctional/boards/work-board/kind.test.js:13-93`, which imports them |
| `nonfunctional/boards/org-work-board/kind.test.js` | new |
| `e2e/boards/org-work-board/kind.test.js` | new |

The two `models.js` files hold no expected value: each test file states what it expects by hand.
`component/boards/org-work-board/models.js` exports `ORG` (`"o"`); `orgData(fields)`, a data document
`{ schema: "org-work-board/2", organization: ORG, ...fields }`; `repositoryData(name, fields, owner = ORG)`, an entry
`{ owner, name, ...fields }`; `boardData(repo, fields)`, a nested `{ schema: "work-board/1", repo, ...fields }`;
`modelOf(fields)`, the model of `orgData(fields)`, which fails the test where there is a problem; and `boardsFrom(
fields)`, giving `{ model, place, boards }` through `placeOf` and `boardsOf`. It takes `at`, `keys`, `lines`, `wordsOf`
and `elementsOf` from `../runs/models.js`.

### Not changed, and why

`package.json`, `package-lock.json` (no dependency, script or export); `tsconfig.json` (its includes cover the new
files); `.github/` (`npm test` runs new files by its globs); `src/elements/`, `src/kinds/registry.js`,
`src/kinds/ids.js`, `src/kinds/outcome.js` (the kind's name and its schemas are known already); `src/preview/`,
`src/cli/`, `bin/` (the preview draws the new documents as it stands); `contract/schema/`, `contract/tokens/`,
`contract/vocabulary/`; the three data documents of the repository work board and their expected documents;
`test/gating/contract/fixtures.test.js`, `test/gating/boards/support.js` and `write-expected.js` (they go by the
index and the registry); `test/gating/index.test.js`, `test/gating/elements/validate.test.js` and
`test/gating/preview/support.js` (they walk the expected documents).

## Documentation impact

**Levels**, as [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md) has them.
Level 1, in the code. Level 2: nothing generated. Level 3: the README, the CHANGELOG, `CONTRIBUTING.md` and
`contract/README.md`, with the texts of [The documents](#the-documents). Level 4: this plan, `consequences.md` and
`final-implementation.md`.

**Level 1 parts.** Each new module's opening comment; the opening comment of each moved module, which says that it
serves the boards of runs and no longer that it is the repository work board's; the JSDoc of every export and helper;
each regular expression's `//language=RegExp` comment and reading; each test file's opening comment.

**The architecture** carries four notes dated 2026-12-26, which belong to this change:
[section 8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards), the row `templates/work/org-board.html`
(the Source Tab is left out); [section 8.6](../architecture.md#86-the-org-work-board-and-organizationpage), its end
(how the org work board follows runs); [section 11](../architecture.md#11-decomposition), unit 6's scope (no Ideas
Panel; what else is part of the unit), and the follow-up row F7.

**Edits to the earlier records**, made when the build is recorded; `<date>` is the day they are made. Each note stands
where the table says. `[i9]` is defined already in the records of #6 and #8 and is added to #5's, with the other
definitions at its end: `[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9`.

| Where | Edit |
|---|---|
| [`../5-contract/consequences.md`, section 6](../5-contract/consequences.md#6-follow-ups-this-unit-leaves), the row "**Closed** ([issue 8][i8]): three fixture boards, … The first fixture board: …" | "**Noted `<date>` ([issue 9][i9]):** the org work board's two are added." at the head of its first cell |
| [the same file, section 7](../5-contract/consequences.md#7-known-gaps), the row that names "keys made from the data's own identities are the kinds' code's" | "**Noted `<date>` ([issue 9][i9]):** the org work board's keys are held in the same way." at the head of its first cell |
| [`../6-js-elements/consequences.md`, section 4](../6-js-elements/consequences.md#4-sibling-units), the bullet "**#9 to #11**, the other kinds: the same; …" | "**Noted `<date>` ([issue 9][i9]):** it does." at the end of the bullet |
| [`../8-js-work-board/consequences.md`, section 4](../8-js-work-board/consequences.md#4-sibling-units), the bullet "**#9 `js-org-work-board`:** …" | "**Noted `<date>` ([issue 9][i9]):** built so. What the two boards of runs share stands in `src/boards/runs/`; what any board uses stays in `src/boards/`." at the end of the bullet |
| [the same file, section 6](../8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row "Both runs of continuous integration on the change's pull request: …" | "**Closed** ([pull request 48](https://github.com/SpartanLaboratories/.dashboards/pull/48), [run 51874077696](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51874077696))." at the head of its first cell |
| the same table, the row "The repository's state boards, which say that no kind is shipped" | "**Closed**: they were refreshed when the first kind landed." at the head of its first cell |
| the same table, the row "The other kinds of board, each with its fixture board" | "**Noted `<date>` ([issue 9][i9]):** the org work board's is added." at the head of its first cell |
| the same table, the row "A Row with no title of its own, …", whose second cell names `src/boards/work-board/` | "**Noted `<date>` ([issue 9][i9]):** the clock, `Blocking`, the Context's lines and a day's entry are now in `src/boards/runs/`; the run record stays in `src/boards/work-board/`." at the head of its second cell |
| [the same file, section 7](../8-js-work-board/consequences.md#7-known-gaps), the row "A day is a day in UTC, where the HTML board takes the reader's: …" | "**Noted `<date>` ([issue 9][i9]):** the cumulative flow counts a landing on the day its date begins with, as the HTML board does; the days of the clock alone differ." at the head of its first cell |

`../7-js-preview/consequences.md` needs no note: its section 4 says of #9 to #11 that their expected documents are drawn
and read through in the preview as the first kind's is, which stays true of #10 and #11, and this change follows it;
none of its follow-ups is this unit's. The records of `4-repository-foundation` need none.

**README currency.** The change registers the second kind of board, so the README changes with it, as
[R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has it.

## Test plan

Frameworks: `node:test` and `node:assert/strict`; no mock library, since every module is pure and is given its data.
A new test file opens with a comment that says what it holds, and each case's title is its sentence. Component tests
build their data by hand and compare with values written out, never with what another module of the code gives. Paths
are under `dashboards-js/test/`. In a table, "places" of a problem are its rule and its JSON Pointer.

### component

#### The modules any board uses

`component/boards/calendar.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| numbers a week by its Thursday's year | 2026-12-28, 2027-01-03, 2027-01-04 | `{2026, 53, monday 2026-12-28}` twice; `{2027, 1, 2027-01-04}` |
| reads a week across a year's end and across 1970 | 2020-12-31, 2021-01-03, 2024-12-30, 1970-01-01 | 2020-W53 twice; 2025-W01; 1970-W01 with `monday` -3 |
| takes the first and the last day a stamp writes | 9999-12-31, 0000-01-01 | 9999-W52; year -1, week 52, written `-0001-W52`, no throw |
| moves to a new week on each Monday alone | every day of 2026 and of 2027 in turn | the week changes on each Monday and on no other day; each whole week has 7 days; 2026 has 53, 2027 has 52 |

`component/boards/links.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| gives the page of an owner and of a repository | `"o"`, `"o/r"` | `https://github.com/o`, `https://github.com/o/r` |
| gives a file's page at a branch | `"o/r"`, `"main"`, `"docs/plans/README.md"` | `https://github.com/o/r/blob/main/docs/plans/README.md` |
| escapes each segment and keeps each `/` | `"feat/a b#c?"`, `"docs/ü(1)!.md"` | `…/blob/feat/a%20b%23c%3F/docs/%C3%BC(1)!.md` |
| gives no address for what makes none | `ref` undefined; `path` undefined; `"../x"`; `"a\\b"`; `"a//b"`; `"/a"`; a lone surrogate `"\ud800"` in `ref` and in `path` | `undefined` each, no throw |
| gives a key at 160 characters and none at 161 | `"o/r"` and a `.json` path that makes a key of 160, then of 161 | the key; `undefined` |
| gives no key for a capital letter | `"o/r"`, `"docs/plans/5-Shared-names/plan.json"` | `undefined` |
| opens a board by the key beside its page | `boardLink("o/r", { path: "docs/plans/7-a/dashboard.html", ref: "main" })` | `openBoard` `o/r/docs/plans/7-a/plan.json` |
| puts `!` before a marked name, and takes another data file | `boardLink("o/.x", { path: "docs/plans/index.html" }, "board.json")` | `openBoard` `o/!.x/docs/plans/board.json` |
| opens the page where the folder makes no key | path `docs/plans/5-A/dashboard.html`, ref `feat/5-a` | `openLink` `https://github.com/o/r/blob/feat/5-a/docs/plans/5-A/dashboard.html` |
| opens nothing where neither can be made | that path with no `ref`; no `path`; `"https://example.com/x.html"`; `"../x/dashboard.html"` | `undefined` each |

`component/boards/parts.test.js`, new cases:

| Case | Gives | Expects |
|---|---|---|
| ends a board with its data file and what is authoritative | `footerLines("docs/plans/org-work-board/board.json")` | the line `Corresponds to docs/plans/org-work-board/board.json`, key `footer/line`, its CodeLabel `openFile` of that path; the Text `footer/authority` |
| names an issue with its repository where the place has none | `issueChip("k", 5, "o/lib", place)` with `repo: ""` and no board; `chipsOf("k", [{number: 5, repo: "o/lib"}], place)` | text `lib#5`, `openLink` `https://github.com/o/lib/issues/5`; key `k/o/lib#5` |
| writes a title line in such a place | `titleLine("k", { number: 5, repo: "o/lib", title: "T" }, place)`, `boardOf` answering an `openBoard` | Chip `lib#5` opening GitHub; title `T` carrying the board |

`component/boards/reading.test.js`: the cases that hold the moved readers in `read.test.js` stay there, since they read
through `readWorkBoard`. New cases:

| Case | Gives | Expects |
|---|---|---|
| reads a repository, a name, a stamp and a moment | `"o/r"`, `"a"`, `"2026-10-22T01:30:00+02:00"`, the same as a moment | `"o/r"`, `"a"`, 1792625400, `{ written, stamp: "2026-10-21T23:30:00Z", seconds: 1792625400, day: <2026-10-22> }` |
| refuses a repository, a name and a stamp of another form | `"o"`, `"a b"`, `"a#"`, `"2026-10-22"` | `field-form` each |
| requires one of some fields | `withOneOf` over an object with neither | `field-required` naming both |
| takes an entry once by what `onceBy` reads | two entries of one identity | `entry-once` at the second's field |
| reads numbered entries in the order of their numbers | `{ "10": "b", "2": "a", "9007199254740991": "c" }` | pairs 2, 10, 9007199254740991, frozen |
| refuses a name that is no issue number | names `"07"`, `"0"`, `"x"`, `"9007199254740993"` | `field-form` at each `/<name>`, `must be under an issue's number, a whole number of 1 or more. Received …` |
| leaves out an entry read as nothing, and takes no list | `{ "7": null }`; `[]` | `[]`, no problem; `field-type` |
| reads the first document, and takes nothing else | `[a, b]` with a reader that records its argument; `[]`; `"x"` | the outcome of `a`; `data-document` at `""`, `must be a list that holds the board's data. Received …` |
| names one schema as before and two in turn | a number, then `{ schema: "x/1" }`, with `["a/1"]` and with `["a/1", "a/2"]` | `must be an object that names its schema, a/1.` and `a/1 or a/2.` at `""`; `must be "a/1".` and `"a/1" or "a/2".` at `/schema` |
| refuses an object with no schema given | `{}`, `{ schema: "  " }` | `data-document` at `""` |
| gathers what a reader found in the document's order | a reader that gathers two faults out of order | the two problems, ordered |
| says where an entry stands once | `checkOnce` with `"on the board"`, and with no fifth argument | `must stand once on the board. …`; `must stand once in its list. …` |

#### The boards of runs

The moved files `component/boards/runs/{forest,row,run,states,read,flow,clock,waits,inspector}.test.js` keep every
case and every expected value. Only their import paths and these calls change: `flowModel(model.rows,
model.generated?.day ?? model.asOf?.day)`; `flowOf(flowModel(…), FLOW, place)` with the repository board's `FLOW`, the
case of no Row asserting through `runsTab` that no `flow` stands; `labelledDays(first, count, x, 522)`;
`clockRuns([model])`; `clockOf([model], place, <the board's words>)`; `waitsGraph([model], place)`;
`blockingTab([model], graph, place, <the board's words>)`; `inspectorOf([{ model, forest, place, flow, setting: FLOW
}], graph, place)`. `models.js` imports `forest.js` and `read.js` from `runs/`.

`component/boards/runs/tree.test.js`, from the cases of `work-board/runs.test.js` on the group's heading, on an issue's
Row, units and Disclosure, and on the four cases of the Legends, their expected keys unchanged (`runs/…`), and:

| Case | Gives | Expects |
|---|---|---|
| stands every element under its place's prefix | one Row `building`, a place with prefix `repository/o/r/runs/` | keys `repository/o/r/runs/tree` and `repository/o/r/runs/legend/states`; the Row `repository/o/r/runs/#1`; no key begins `runs/` |
| says so where no Row is recorded | a model with a roadmap and no Row | the tree, `…none` `No runs recorded yet.`, the states Legend, in that order |

`component/boards/runs/tiles.test.js`, from the four cases of `work-board/header.test.js` on the Tiles (counting a
board with no Row, by state, beside Landed, and up next), and:

| Case | Gives | Expects |
|---|---|---|
| counts the Rows of several boards together | `o/a` with #1 `next`, #2 `landed`; `o/b` with #1 `halted`, active; a place with `repo: ""` | Runs 3, Active now 1, Waiting on you 1, Landed 1, Up next 1, Not started 0; the note as given |
| names each unit up next by its repository | the same | the Chip `a#1`, key `tile/next/note/o/a#1` |
| counts nothing with no board | `[]` | six figures 0, no bar, `merged`, `no unit named next`, `none` |

`component/boards/runs/systems.test.js`: the case of `work-board/context.test.js` on the systems' colours, with the
slugs written out (those of the Rows that are not archived, then the unscheduled), its expected lines and keys as they
are; and:

| Case | Gives | Expects |
|---|---|---|
| writes words before each colour's names | systems `a` (`A`, slot 2); slugs `["a", undefined]`; `none` `no system recorded`, `before` `x: ` | keys `k/system-2`, `k/neutral`; words `x: A`, `x: no system recorded` |
| gives no Legend for nothing | no slug and no archived Row | `systemEntries` `[]`; `systemsLegend` `undefined` |
| explains the archived mark where a Row has it, whatever the slugs | one Row archived, slugs `[]` | the Legend with `k/archived` alone |

`component/boards/runs/context.test.js`, from the cases of `work-board/context.test.js` on the roadmap's items, the
unscheduled issues and the issue boards, called through the line functions with their keys `context/…`, and:

| Case | Gives | Expects |
|---|---|---|
| says an entry's own state where asked | entry 1 `OPEN` with item 2 `CLOSED`, `NOT_PLANNED`; `entryStates` true, then left out | `#1 One open` with key `k/#1/state`; `#1 One` |
| counts with or without a time | `countLine("k", "2 items", undefined)` and with a moment | `2 items`; the words and the time |
| lists the Rows it is given | two Rows | `k/#1`, `k/#2`, each ending `issue board` |
| names a document that opens nothing | `documentLine` with no action | the name as words with no action, then what it is |

New cases in the moved files:

| File | Case | Gives | Expects |
|---|---|---|---|
| `runs/flow` | names by the width of the lines | 11 days from 2026-12-14 at 538 and at 522; 78 days at 538; 79 days at 538 | all 11; places 0 and 7; places 0, 7, …, 77; places 18, 49, 77 (1 Jan, 1 Feb, 1 Mar) |
| `runs/flow` | draws the small frame over a span wider than its days | filed 2027-01-04, landed 2027-01-05; span 1 Jan to 10 Jan; `SMALL_FRAME` | canvas 640 by 118; no `flow…/end/open`; lines from x 32 to 570, foot at 98; `…/until` ends `10 Jan 2027` |
| `runs/flow` | takes its keys, its words and its day's key from the setting | `key` `k`, `about` `about/o/r`, `dayKey` `day:o/r:<date>` | every key begins `k`; a point's subject and a day's Row are `day:o/r:2027-01-04`; the select names it first |
| `runs/clock` | puts the runs of two boards under their repositories | `o/a` #1 and `o/b` #1 with one visit each, `o/b`'s the earlier; `headingOf` the name; `repo: ""` | rows `clock/all/o/a#1` then `clock/all/o/b#1`, subjects `o/a#1`, `o/b#1`, text `#1 <title>`; headings `clock/all/repository/o/a`, `…/o/b` |
| `runs/clock` | opens on the most at once where asked | two overlapping runs of two boards, `opensOnMost` true and false | Tabs `most`, `all`, `days14`; `all`, `days14`, `most` |
| `runs/waits` | orders issues by their repository, then their number | `o/a` #2 and `o/b` #1 each waited on by one; `o/x` #1 waited on | ranked `a#2`, `b#1`, then the issue no board has |
| `runs/waits` | follows a wait from one repository into another | `o/b` #1 waits on `o/a` #2, a Row titled `Two` | ranked Row `a#2 Two`, one issue waiting; key `waits/rank/o/a#2`; Orbit Chip `b#1` |
| `runs/waits` | names an issue no board has in full | a wait on `o/x#3` | the ranked Row's text `o/x#3`, its Tab's text `x#3` |
| `runs/inspector` | has one entry for an issue two boards name | `o/a` #1 as a Row; `o/b`'s roadmap lists `o/a#1` | one entry `o/a#1`, key `about/o/a#1`, from the Row |
| `runs/inspector` | takes a system from the issue's own registry | slug `s` in both, named `A` and `B` | each entry's Label is its board's |
| `runs/inspector` | takes a parent from its own board, else from another's roadmap | `o/a` #2 with `parent` 1; `o/a` #3 with none, listed by `o/b`'s entry #9 | `part of #1` as `a#1`; `part of b#9` |
| `runs/inspector` | takes a dependency's state from another board's Row | `o/b` #1 waits on `o/a` #2, landed | the caption `landed` |
| `runs/inspector` | files each board's days under its own keys | one filing day in each | entries `day:o/a:<date>` and `day:o/b:<date>`, keys below `about/o/a/<date>`, the kicker of each |

#### The repository work board's own modules

| File | What stays, and what is new |
|---|---|
| `work-board/header.test.js` | the cases on what the board is and on a fact left out; the Tiles' cases move to `runs/tiles` |
| `work-board/runs.test.js` | the cases on the Tab's heading, lede, flow, tree and Legends in order, on no run recorded, and on a key of its own for each element; a new one: no `flow` for a board with no Row |
| `work-board/record.test.js` | every case |
| `work-board/context.test.js` | the cases on three Cards and their none words, on the documents' addresses, on the file the board is made from (now `footerLines` through `workBoard.makeTree`'s footer); new: the Card `Plans and documents` lists the Rows that have a `board` alone |
| `work-board/kind.test.js` | every case; new: `gives the board's Legend the systems of its unarchived Rows, then of its unscheduled issues`: Rows of systems `a` and archived `b`, unscheduled `c`: entries of `a` and `c`, and `archived` |

#### The org work board's modules

`component/boards/org-work-board/read.test.js`:

| Case | Gives | Expects |
|---|---|---|
| reads the smallest board | `{ schema, organization: "o" }`, under each schema name | equal models: `live` false, three empty lists, no `generated` |
| reads every field, frozen, the data left as it was | one of each, with every field | the model written out by hand |
| refuses what is no org board data | `null`, `[]`, `{}`, `{ schema: "work-board/1" }` | `data-document` at `""` thrice, then at `/schema` |
| requires what names an organization, a repository and an issue | no `organization`; `owner`, `name` of a repository; `organizations[0].owner`; `unlinked[0].issue`; `notShown[0].repository`; each left out, `null` and `" "` | `field-required` at the object each |
| holds each field to its type | for each row of [The data read](#the-data-read), a number where text stands, text where a list or object stands, at its path | `field-type` there; `field-form` for a name with a space, `#` or `/`, a repository `"o"` and an issue 0; a moment takes any text |
| leaves out an optional field that is missing or null | each optional field | the model without it, no problem |
| reads past what the board never shows | `$comment`, `url`, `siblings`, `ideas` as a list, a number, `{}`, `links.workBoard`, `unlinked[].branch` and `why`, each of any type | the model as without them |
| takes a repository once, whatever its case | twice in the own list; once there and once in a sub-organization, as `O/A` | `entry-once` at the second's `name`, `must stand once on the board. …` |
| takes an owner, an unlinked issue and a repository not shown once | each twice, the owner and repository in another case | `entry-once` at the second's `owner`, `issue`, `repository` |
| reads boards under issue numbers | `{ "7": { path, ref }, "x": {} }` | `[7, …]`; `field-form` at `…/boards/x` |
| reads a repository's data at its place | `board` a number; with no `schema`; `schema` `work-board/2` with a faulty row | `field-type` at `…/board`; `field-required` at `…/board`; `field-form` at `…/board/schema` alone |
| holds a repository's data to its entry's repository | `repo` `o/b` under `o/a`; `O/a` | `field-form` at `…/board/repo` each |
| gives the data's own faults at their places | a Row whose `issue` is `"1"`, in the own list and in a sub-organization | `field-type` at `/repositories/0/board/rows/0/issue` and `/organizations/0/repositories/0/board/rows/0/issue` |
| refuses issues nested deeper than 32 levels | 32 and 33 levels | a model; `tree-depth` at `/repositories/0/board/rows` |
| gives every problem in the document's order | three faults, the later in the document found first | ordered |

`component/boards/org-work-board/places.test.js`:

| Case | Gives | Expects |
|---|---|---|
| orders the repositories | own `b`, `a`; sub-organizations `p` (`c`), `q` (`d`) | `b`, `a`, `c`, `d` |
| shows the owner of another organization's repository | `o/a`, `p/c` on `o` | `a`, `p/c` |
| opens a board by its key, whether listed or not | #7 under `boards`, #8 under `unlinked` | `openBoard` `o/a/docs/plans/7-a/plan.json`, `…/8-b/plan.json` |
| opens the page of a listed board whose folder makes no key | #5 `docs/plans/5-A/dashboard.html`, `ref` `feat/5-a` | the `openLink` of `links.test.js` |
| opens nothing for an unlinked board with no key, nor for an issue neither names | unlinked #3 `docs/plans/3-C/…`; #4 | `undefined` |
| lets `boards` win over `unlinked` | #7 in both with different folders | the `boards` one; where the `boards` entry opens nothing, the unlinked one |
| gives each repository its own place | `o/a` with data, `o/b` without | one entry `o/a`: prefix `repository/o/a/runs/`, `repo` `o/a`, `boardOf(7)` as the everywhere place's `boardOf(7, "o/a")` |
| shares the dates of the figures | days 4 to 5 Jan and 2 Jan to 3 Jan, `generated` 10 Jan | span 2 Jan to 10 Jan in both settings |
| shares none where no figure has a day | Rows with no `created` | settings with no `span` |
| takes the board's day from the organization's document alone | nested `generated` later than the org's | the span's end is the org's day or the last recorded |

`component/boards/org-work-board/header.test.js`:

| Case | Gives | Expects |
|---|---|---|
| says what the board is | `o`; with sub-organizations `p` (parent `o`), `q` | `…repositories of o: …`; `…repositories of o and of p, q: …` |
| states its facts in order | `generated`, live, three repositories of which two have data, one `view` `live` | `generated <time>`; `live view 1 of 2 repositories read from their live view`; `repositories 3 · 2 with work-board data, 1 with none`; `organizations o` |
| leaves out what the data does not give | no `generated`, not live | those two facts absent |
| marks a sub-organization that has a parent | `p` with a parent, `q` without | `o · p (sub-organization) · q` |
| counts the runs of every repository | one roadmap entry and one repository with data; two entries and two | first Tile's note `1 tracking issue in 1 repository`; `2 tracking issues in 2 repositories` |
| counts nothing where no repository has data | two without | `0 tracking issues in 0 repositories`, six zeros |

`component/boards/org-work-board/repositories.test.js`:

| Case | Gives | Expects |
|---|---|---|
| holds its heading, lede, count, Panels and caption in order | two own, one sub-organization | the keys of the first table of [The Tab Repositories](#the-tab-repositories) |
| says what a live board reads | live and not | the two ledes; `o · 1 repository` |
| heads a sub-organization | with a parent and without | `p sub-organization of o · 1 repository`; `p 2 repositories`; the owner opens `https://github.com/p` |
| names a repository, its branch and its commit | `head` of 40 characters; no `head`; no branch | `main @ 1111111`; `main`; no fact |
| says where its data was read from | `view` `live`, `committed`, other | the three words, the file, `generated`, `tracker as of` |
| says that there is no data | no `source`, no `board` | `no work-board data yet`, `no runs recorded`; no figures, no flow, no Disclosure |
| links its boards | data and `repoBoard` with a branch; with no branch; no data and no `repoBoard` | `openBoard` `o/a/docs/plans/board.json` and `openLink` `…/blob/main/docs/dashboards/index.html`; the work board's link alone; no line of links |
| counts its figures | one run; four, one landed, one active, one halted and one next; one and two boards under `unlinked` | `1 run`; each Chip under `…/figures/` with the state's tone, `next` planned; `1 board not on GitHub yet`, `2 boards …`; a count of 0 left out |
| draws the figure where there is a Row | a Row; none | the Group `…/flow` with its lede `…opened 1, landed 0, open 1; every Panel shares the dates.`; no `…/flow` |
| says so where no issue has a filing day | Rows with no `created` | `No issue on this repository's work board has a recorded filing date: …` and the notes |
| opens its runs under its own name | a repository with data; with data and no Row | a Disclosure, open, `a, 1 run`; `a, 0 runs`, `No runs recorded yet.` |
| explains its own systems | unarchived `a`, archived `b` | `…/runs/legend/systems` with `a` and `archived` |

`component/boards/org-work-board/weeks.test.js`:

| Case | Gives | Expects |
|---|---|---|
| takes a landing's day | `2026-12-28`; `2027-01-03T23:30:00-02:00`; no date | 2026-W53; 2027-W01; in `undated` |
| counts landed runs alone | landed, landed and `closed`, merged | 1 landing |
| draws every week between the first and the last | 2026-12-22, 2027-01-05 | columns `W52`, `W53`, `W1`; the middle one's Cells `·` |
| writes a Cell | one landing, `o/a`, 2026-10-27 | text `W44 · 26 Oct 2026`, `…/count` `1`, subject `week:o/a:2026-W44`, select `week:o/a:2026-W44`, `o/a#1` |
| selects a week's runs by day, then number | #5 on Tuesday, #3 on Tuesday, #9 on Monday | select: the week, #9, #3, #5 |
| totals a Row | two placed, one undated | `2` and `+1 no date` |
| draws 520 weeks and leaves the empty ones of 521 out | landings 2020-01-06 and 2029-12-17; 2020-01-06 and 2029-12-24 | 520 columns, no caption; 2 columns and `519 weeks with no landing are left out between the first and the last` |
| says where nothing has landed | data with no landing; another repository without data | `weeks/none` and `weeks/without`; no Row, no Legend |
| draws Rows with their totals where no landing is dated | one undated | lede, a Row with `…/total` alone, `weeks/undated` `1 landing with no recorded date, …` and `a#1`; Legend `week`, `total` |
| names the repositories not counted | one without data among two; none with data | the line; no line |
| shows each Legend entry where it stands | every week full; a week empty; no undated; undated | `count`, `week`, `select`, `total`; `none` added; `total`'s words with and without `"+n no date"`; `count` says `1 run` or `<n> runs` |
| lists a week in the inspector | two runs, one with `pr`, `version` | subject, `a · week 53 of 2026`, `28 Dec 2026 to 3 Jan 2027 · 2 runs landed`, each run's lines, `Marked wherever this board draws them.`; `p/c` heads its entry in full |

`component/boards/org-work-board/record.test.js`:

| Case | Gives | Expects |
|---|---|---|
| stands for a visit or a landing | a Row with a visit; a landed Row; a tracking issue with units and a visit; a closed landed Row; no Row | a Tab twice; `undefined` thrice |
| holds the clock, then the weeks | a visit and no landing; a landing and no time | each with its own words where it has nothing to draw |
| heads each repository's runs | two repositories, a run of each active at the same time | the lede, `Most at once` first, the headings by shown name |

`component/boards/org-work-board/context.test.js`:

| Case | Gives | Expects |
|---|---|---|
| holds four Cards, each with its words for none | the smallest board | the four none lines, `0 tracking issues`, `0 open`, `0 entries`, `Every repository of the organization is shown.`; no Legend |
| groups each Card's lines by repository | two with data, one with nothing to list | Groups for the repositories with something, keys `context/<card>/repository/o/a/…`, issues as `#n` |
| says an entry's state | a roadmap | `#1 One open` |
| lists each repository's documents and boards | `repoBoard`, `readme`, a board under `boards`, a Row with a `board` field alone; the same with no branch | the three documents and the one Row the table opens; the state board and the README as words with no action |
| lists the repositories not shown | one with `why`, one without | `other/x archived` and `other/y`, each opening GitHub; `2 entries`, `1 entry` |
| explains each repository's colours | systems in two, one unscheduled with none | `a: Reader`, `b: no system recorded`, keys `context/legend/repository/o/a/system-2`, `…/o/b/neutral` |

`component/boards/org-work-board/kind.test.js`:

| Case | Gives | Expects |
|---|---|---|
| is the frozen kind of the org work board | `orgWorkBoard` | frozen; `id` `org-work-board`; both schemas, frozen |
| makes a valid tree of the smallest board | `{ schema, organization: "o" }` | `validate` gives `[]`; title `o · org work board`; the Tab `Repositories` alone; `legends` `[]`; the footer's Context, then `docs/plans/org-work-board/board.json` |
| makes the same tree under both schema names | one board, `/1` and `/2` | equal trees |
| names the live file on a live board | `live: true` | `docs/plans/.live/org-work-board/board.json` |
| makes all three Tabs | a landed run and a wait | `Repositories`, `Run record`, `Blocking` |
| stands where no repository holds data | two without | Panels, zero counts, no other Tab |
| reads the first document alone, and refuses what is no list | a second faulty document; `[]` | the first's tree; `data-document` |
| gives the data's faults and no tree | a fault in one repository's data | a failure with its place |
| takes no ideas | `ideas` of any form | the tree without them |

`component/kinds/shipped.test.js`: `ships a frozen registry that holds the work board and the org work board`:
`boardKinds.kinds` deep-equals `[workBoard, orgWorkBoard]`.

### gating

`gating/boards/work-board/kind.test.js` changes one import path. `gating/boards/org-work-board/kind.test.js`, new:

| Case | Gives | Expects |
|---|---|---|
| is found by the registry for each board's data, and makes its expected document of it | `fixtureBoards("org-work-board")`, two | `kind.id` `org-work-board`; `validate` `[]`; `deepEqual` with the expected file |
| refuses no document, another schema, a field at fault and a tree nested too deep | `[]`; `org-work-board/3`; organization `o` with `repositories: [{ owner: 1 }]`; 33 levels | `data-document at ''`; `data-document at '/schema'`; `field-required` at `/repositories/0` for the missing name and `field-type` at `/repositories/0/owner`; `tree-depth at '/repositories/0/board/rows'` |
| has each expected document valid and in the writer's form | both | `validate` `[]`; `writerFaults` `[]` |
| names every board it opens by a document key | both | each `openBoard.board` matches `documentKey`, 160 at most, at least one |
| opens no file but the board's own data file | both | every `openFile.path` is `docs/plans/org-work-board/board.json` or `docs/plans/.live/…` as the board is |
| draws a repository's tree as its own board does | the org board built from the three fixture repository boards, as [The tests](#the-tests) has it | for each: the same elements once `repository/<owner>/<name>/runs/` is read as `runs/`, but for one action: the Row `#28` of `.example-boards` has `openFile` on its own board and `openLink` `https://github.com/other-owner/.example-boards/blob/main/docs/plans/28-Reader-page/dashboard.html` here |

In the built board `boards[n]` is `{ path: repositoryPath(row.board, live), ref: "main" }` for each Row whose address
gives a path; #27's `https:` address gives none, and opens nothing on either board. No issue of the three boards is
named by another of them, so no other action differs.

The other gating tests read the two new documents with no edit: the contract's fixtures test, the entry point's rebuild
case, the validation's and the preview's.

### deterministic

`deterministic/boards/org-work-board/kind.test.js`: for each fixture board `gives the expected document …, byte for
byte, each time` and `… from frozen data, and from data with its fields reversed`; `keeps every key when the board
gains a repository, and a repository an issue`: board 2's data with one more repository at the end of `repositories`,
its data one Row with neither a date nor a visit, and with a Row #99 `not-started` and no filing day in
`.example-boards`: every key of the first tree stands in each. A new date or visit is not given, since the figures'
axes and the clock's cuts are keyed by the days they show.

The shared modules' files gain one case for each new function, "the same result for the same arguments with other calls
between, the arguments left as they were": `calendar` (`weekOfDay`, `formatWeek`); `links` (`githubUrl`, `fileUrl`,
`documentKey`, `boardLink`); `parts` (`footerLines`); `reading` (`numberedOf`, `readFirst`, `readDocument`).

### nonfunctional

`nonfunctional/boards/org-work-board/kind.test.js`:

| Case | Gives | Expects |
|---|---|---|
| gives a valid tree or problems for data damaged at any place | board 2: each distinct place of the org document, a repository's `board` and the fields directly in it among them, taken away and given each odd value; a place in a repository's entry once for both lists | a valid tree, or problems whose rule is one of the six and whose `at` leads to a place of the damaged document; no throw; both outcomes occur |
| makes a board of 40 repositories in a stated time | 25 Rows each, with visits and a landing | valid, inside 30,000 ms; 1,000 issue entries |
| makes a board of 60 issues in three repositories that each wait on every other | all `OPEN` | valid, inside 30,000 ms, with `Blocking` |
| makes a board whose landings stand 60 years apart | landings in 1970 and 2030 | valid, inside 30,000 ms; the caption of weeks left out |

### e2e

`e2e/boards/org-work-board/kind.test.js`: `makes a fixture board's tree through the package's name, and the command
draws it`: board 2; exit 0, `wrote page.html`; the page holds the title, `Repositories`, `Run record`, `Blocking` and
`example-games`.

**integration** gains no case: the kind reads no file and calls nothing outside the package.

### Each case seen failing once

Each new case is run once with the one thing it guards taken away or changed, in a scratch copy, and seen to fail for
the reason it names, before it passes; what was planted for each is recorded in `final-implementation.md`, and nothing
planted is committed. A component case is failed by a fault in the module under test: a comparison turned round, a word
or a number changed, a freeze, a sort or a guard taken out. A gating or deterministic case is failed by an edit of a
fixture, of an expected document or of the kind; a nonfunctional one by a guard taken out of the reading (a throw) or a
limit set to 0; the e2e case by a word changed in what it looks for.

The three expected documents of the repository work board would catch a change in each moved display, shown by one
planted change in each, seen to fail its deterministic case and taken back:

| Module | Planted |
|---|---|
| `runs/tree.js` | the caption of the units, one letter changed |
| `runs/tiles.js` | a Tile's name changed |
| `runs/flow.js` | `LARGE_FRAME.foot` 171 |
| `runs/clock.js` | `JOIN_SECONDS` 60 minutes |
| `runs/waits.js` | the order of the ranking turned round |
| `runs/inspector.js` | `part of` changed |
| `runs/systems.js` | the archived entry's words changed |
| `runs/context.js` | a Card's line keyed by its number without `#` |

### Runs

While building: `npm run test:component`, `npm run test:gating` and `npm run typecheck`, from `dashboards-js/`, and a
single file by `node --test <path>`. At the end, from a clean copy: `npm ci`, `npm test`, `npm run typecheck`. The
change touches one module and the contract's files, which its tests read: every set here exercises the change, and
there is no other module's suite to run.

### What cannot be tested automatically

- That a board reads well: the read-through of [The expected documents](#the-expected-documents).
- That board 1 is a faithful copy of the skill's file: compared once by script, since the skill's repository is not
  beside a checkout in continuous integration.
- The organization's own file, which no test reads.
- What an application does with a key its index lacks.

## Risks & edge cases

- **The move could change what the repository work board shows.** Its three expected documents, 254,105, 351,718 and
  590,642 bytes, are compared after every step of S1, and its component cases move with their modules. What they do not
  show is what no fixture shows: a fault's words and place are held by `read.test.js` as it stands.
- **Size.** An org document holds every repository's tree, its figure, its Legends and an entry for each issue: with
  the repositories of an organization of some twenty it can pass several megabytes. Nothing in the contract bounds it.
  S8 records the sizes and times; what a renderer does with a large document is the renderer's.
- **Two repositories of one name under two owners** share the label `<name>#<n>`, and the Context heads both with one
  name, as the template does. Their keys and their selection keys stay apart, and the clock and the weeks name the
  second by its owner too.
- **A document that opens boards which no index holds.** A key says which board is meant; whether an application can
  open it is known only from its index. An issue's board that GitHub does not hold opens where the application has the
  repository's checkout, and nowhere else. What an application does with a key its index lacks is #16's to say.
- **The board is only as fresh as its last writing.** Between two landings it shows the runs as they were; its header
  says when its data was generated, and each Panel when its repository was read.
- **A repository's data at fault hides the others** ([assumption A1](#assumptions)). The problems name the repository's
  place, so the fault can be found; the generator refuses to write a nested document of another schema or repository.
- **A long span of landings.** At most 520 weeks are drawn as columns; beyond that the empty ones are left out and
  counted, so that one wrong date cannot make a document without end.
- **Numbers.** Weeks and days are reckoned in whole numbers; a year below 0 is written with its sign and does not
  throw. JavaScript's `%` keeps the sign of what it divides, so a day before 1970 is reckoned through
  `weekdayOfDay`, which gives 0 to 6 for every day.
- **The template moves.** The words and rules are ported from it at commit `0edc08d`; a later change to it does not
  reach the module.
- **An expected document is the code's own output**, so a wrong word would be held as right; the read-through and the
  component tests' hand-written values are what guard against it.
- **Names in fixtures.** The repository is public. Board 1 is made by the mapping and compared with the skill's file
  for any name or sentence of it; board 2 is made up from the first.
- **Words a pure file may not hold.** The gating test of the pure folders searches strings too, so no label or message
  of `src/boards/` holds `process`, `performance`, `fetch` or `Date` as a word of its own.
- **The time of the preview's tests** grows with the expected documents, which they draw; S8 measures it.

## Version control

The work stands on `feat/issue-9-js-org-work-board` and closes #9. One change holds it: the moved and new modules with
their tests, the registry, the fixture boards with their index's entries and expected documents, the documents, and
the architecture's four notes. These must land together: the registry without the fixtures leaves the kind unheld, and
the index names only boards that stand. Its type is `feat:`; the move in S1 and the notes in the earlier documents are
parts of it (`refactor:` and `docs:` where they stand apart in its history). Moved files are moved, not deleted and
written again, so that their history follows. No version moves: `dashboards-js` is private at `0.1.0-SNAPSHOT`. Nothing
is committed that names a private repository. The unit lands on the default branch by itself and leaves nothing broken:
no public name, schema or command changes.

## Interfaces with sibling units

**Taken from earlier units, as built:** `contract` (#5): `board-elements/1`, `board-index/1`, the fixture boards' index
and its rules, the forms of a key, a path and an address. `js-elements` (#6): the constructors, the actions, `success`,
`failure`, `ruleProblem`, `inDocumentOrder`, `matches`, `boardElements`, `validate`, the registry and the typedef
`BoardKind`; a schema name belongs to one kind. `js-preview` (#7): the `preview` command. `js-work-board` (#8): the
shared parts of `src/boards/`, its reader, its forest, its Rows and its displays, moved as [Modules](#modules) says.

**Given to later units:**

- `js-plan-board-core` (#10) and `js-plan-board-tabs` (#11): the readers that are now in `src/boards/reading.js`
  (names, moments, objects under issue numbers, `readFirst`, `readDocument`), `boardLink` and `fileUrl`; and the rule of
  where shared code stands: what any board uses in `src/boards/`, what the boards of runs use in `src/boards/runs/`.
- `js-tooling` (#12): a second kind its `elements` command can make a document with.
- `js-first-release` (#13): the second kind; `boardKinds`' order, the repository work board first.
- `kotlin-elements` (#15): two more `board-elements/1` documents that it reads and writes alike.
- `kotlin-view-state` (#16): two more forms of selection key, which it takes as it takes any; a week's Cell and a day's
  row select their own key first, then their issues'; and an `openBoard` whose key no index holds, which it must say
  what to do with.
- `kotlin-board-source` (#17): the kind reads one document, its first, and passes over any other, so how the board
  follows the runs can be settled there without changing a board made today. What it can rest on: the index names a
  document once, so a repository's `board.json` cannot be named under this board too; a document's bytes are given on
  as they stand; one kind reads a schema.
- `kotlin-org-work-board` (#19): the two data documents and their expected documents, which its tree equals element for
  element; and the rules they rest on: the escaping of `encodeURIComponent` in `fileUrl`, the ISO week in whole numbers,
  the day a landing counts on ([The Tab Run record](#the-tab-run-record)), the clock's days in UTC, the order of the
  repositories, of the issues of `Blocking` and of the inspector's entries, the stable sorts, and which data is refused
  at which place ([The data read](#the-data-read)), of which no document of the contract shows the refusals.
- `kotlin-desktop-workspace` (#22): an org work board whose titles open boards by their keys, which its index holds
  where it has the repository's checkout.

## Sequencing & follow-ups

S1 to S5 in order; S6 once the kind is registered; S7 after S6, its notes when the build is recorded; S8 last.

Left for later, each written in `consequences.md`: how the board follows the runs between two landings (#17, then #19
and #22); this board's Tab `Source` (F7); the skill's own boards made from the module's documents, ending the two
copies of the words (F2 to F4); the other kinds of board (#10, #11).

## Considerations

None.

[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
