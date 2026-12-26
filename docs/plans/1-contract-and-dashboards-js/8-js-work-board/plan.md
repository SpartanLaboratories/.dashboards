# Implementation plan: the repository work board's JavaScript definition

Covers: `SpartanLaboratories/.dashboards#8`, "The repository work board's JavaScript definition", unit `js-work-board`
of [`../architecture.md`](../architecture.md#11-decomposition), the fifth unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md#11-decomposition), unit `js-work-board`; it is binding: sections
[1](../architecture.md#1-requirements), [3](../architecture.md#3-assumptions) (A5, A6, A7 and A20),
[4](../architecture.md#4-non-goals), [5](../architecture.md#5-the-repositorys-layout),
[6.1](../architecture.md#61-the-contract-contract), [6.2](../architecture.md#62-module-1-dashboards-js),
[7](../architecture.md#7-interactions), [8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards),
[8.8](../architecture.md#88-the-organizations-rules), [9](../architecture.md#9-extension-and-stability),
[11](../architecture.md#11-decomposition) and [12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-8-js-work-board`.

Research: none; the unit rests on the design, the contract, the package's code and the template the board is
drawn by today.

This plans the first kind of board of `dashboards-js`: the code that reads a repository work board's data file,
`board.json` (schema `work-board/1`), checks it, and makes its `board-elements/1` document; the three fixture boards
it is held to; and their expected documents.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

The skill's files are cited by their path below the skill, as `templates/work/board.html:847`; a line number alone, as
`:842`, is of that file, or of the one its sentence names. The skill's repository is private; the lines are those of its
commit `0edc08d` (2026-12-25).

## Requirements

1. The registry the package ships, `boardKinds`, holds one kind, `work-board`, which reads `work-board/1`:
   `boardKindOfDocument(boardKinds, data)` finds it for the data of a repository work board.
2. Its `makeTree(documents)` takes the first document and gives either a success, a `board-elements/1` tree of `kind`
   `work-board` for which `validate` gives no problem, or a failure with every problem of the data, each a rule
   problem at a JSON Pointer into the data. It throws for no JSON value.
3. The tree holds every display of the board the skill draws today but its Source Tab: the header and the Tiles; the
   Tab Runs, with the cumulative flow and the tree of issues; the Tab Run record, with the landed runs side by side and
   the runs on one clock; the Tab Blocking, with what waits on an issue; the Context and the footer; the Legends; and
   the inspector's entries. Its words, glyphs and states are the template's.
4. The same data gives the same tree wherever it is made: no locale, no time zone, no clock and no randomness take
   part, and every number is a whole number rounded by a stated rule (architecture A20).
5. Every key is made from the data's own identities, stands once in the document, and stays the same in every tree
   made while its element is the same element.
6. The contract holds three fixture boards under its fixture boards' index, each with its expected document: the
   skill's two work-board fixtures, copied with every name and sentence made up, and a third, made up, that holds the
   cases those two never show.
7. Each expected document is exactly what the kind makes of its board's data, and was read through in the preview
   before it was committed.
8. Every module of the new code has its component tests; the kind has deterministic cases, a case that damages its
   data in every place, and cases that bound its time on large boards.
9. Every test that reads the expected documents finds them, several folders down as they stand.
10. The package gains no dependency, no exported name, no exported path and no script; `src/boards/` is pure, and the
    guard of the pure folders holds it.
11. The README, the CHANGELOG, `CONTRIBUTING.md` and `contract/README.md` say what the unit adds, and the design and
    the earlier units' records carry its notes.

**Acceptance.**

1. From a clean copy, after `npm ci`, every test set and the type check pass, and both runs of continuous integration
   on the change's pull request pass, each running every test set at Node 22.12.0.
2. `validate` gives no problem for any tree the kind makes of the three fixture boards and of the large boards of the
   tests; every `openBoard` in them names a document key. The kind makes a tree that `validate` accepts of every
   `work-board/1` file at hand on the machine that builds the change, this repository's own among them.
3. Each expected document equals the kind's tree of its data, and `final-implementation.md` records what was read in
   the preview, Tab by Tab, and what the reading corrected.
4. Each new or changed test case has been seen failing by a change to the code or the data that is then taken back.
5. The copies of the skill's two fixtures differ from them only in the strings the [mapping](#the-fixture-boards)
   names, as a comparison of every path, type and value shows; `final-implementation.md` records it.
6. The size of each expected document and the time the large boards take are recorded in `final-implementation.md`.
7. `git diff --stat` shows no change to `package.json`, `package-lock.json`, `tsconfig.json`, `.github/`,
   `src/elements/`, `src/preview/`, `src/cli/`, `bin/`, `contract/schema/`, `contract/tokens/`,
   `contract/vocabulary/` or the folders `contract/fixtures/board-elements/`, `board-index/` and `board-tokens/`.
8. The documents say what the unit adds; the wording scan and the word search of S8 find nothing; every link and anchor
   resolves.

## Current state

**Baseline.** `main` at `ac64cde`, the merge of pull request 47.

**What draws the board today.** `templates/work/board.html` of the skill (1,837 lines) holds the board's renderer and
styles and works straight from `board.json` ([architecture, 2.1](../architecture.md#21-the-dashboards-today)); the
generator `plan/scripts/board.js` writes that file. Nothing makes `board-elements/1` of it.

**What the unit plugs into.**

- The registry ships no kind: `boardKinds = emptyBoardKinds` (`dashboards-js/src/kinds/shipped.js:9`), and its header
  comment says so (`shipped.js:1-2`), as the entry point's does (`src/index.js:6-8`).
- A kind is `{ id, schemas, makeTree }` and nothing more (`src/kinds/registry.js:11`); `addBoardKind`
  (`registry.js:67`) gives a new frozen registry and throws a `TypeError` for a kind that is not of that form;
  `boardKindOfDocument` (`registry.js:141`) finds a data document's kind by the `schema` it names.
- `makeTree(documents)` returns an `Outcome`: `success(tree)` (`src/kinds/outcome.js:43`) or `failure(problems)`
  (`outcome.js:56`), which throws a `TypeError` for an empty list. A kind's problem is `ruleProblem(rule, at, message)`
  (`src/elements/problem.js:98`), `at` a JSON Pointer; `pointerTo` (`problem.js:38`) writes one from its segments.
- The trees are built by the constructors of `src/elements/` (`elements.js`, `marks.js`, `actions.js`,
  `placements.js`, `board.js:22` for the top level). Each returns a frozen plain value in the writer's form and throws a
  `TypeError` for a field that breaks its form. Each copies what it is given by a recursive function
  (`build.js:129`), so a tree's depth costs stack, and each level of nesting copies what is below it again.
- `validate` (`src/elements/validate.js:28`) reads a `board-elements/1` document as a reader of the contract does.
- `test/gating/src.test.js:14` lists the pure folders, `elements`, `kinds` and `preview`. In a file of one of them
  these are refused in code, **strings included**: `import.meta`, `require(`, `process`, any word that begins
  `readFile` or `readdir`, `Date`, `performance`, `Math.random`, `fetch`, `setTimeout` and `setInterval`.
- `contract/fixtures/boards/index.json` holds `"repositories": []` (`contract/README.md:344-349`).
  `test/gating/contract/fixtures.test.js` already holds what a fixture board must be: the index valid and breaking no
  rule, each data document at its key with the SHA-256 of its bytes as its `revision` (`:805`); no other file in the
  folder, and one expected document per board at `fixtures/expected/<key of its first data document>` (`:844`); each
  valid, breaking no rule and in the writer's form.
- `test/component/kinds/shipped.test.js` asserts `{ kinds: [] }`; `test/gating/kinds/shipped.test.js` holds whatever
  kind is added, as it stands.

**A defect in two landed tests.** `documents()` of `test/gating/index.test.js:134-139` and `documentsOf("expected")`
of `test/gating/elements/validate.test.js:40-44` list `contract/fixtures/expected/` with `listJson`
(`test/gating/contract/support.js:224`), which reads only the files directly in a folder. An expected document stands
at its board's key, several folders down, so both would hold none and still pass. `fixtures.test.js` has its own
recursive `walk` (`:137`) and is right. This unit fixes both.

**The data in practice**, counted on 2026-12-25 over the sixteen `work-board/1` files of the machine the boards are
made on: 263 Rows, at most 40 on a board; 1,973 visits, at most 107 in one run; the longest `detail` 829 characters;
no identity repeats in any list; no number has a fraction; every visit's `from` and `to` is a stamp; 71 visits have no
length and none ends before it begins. A review of a Row may carry `inPlace`, which the generator writes where the
findings were fixed on the spot (`plan/scripts/lib.js:2269-2274`).

The unit rests on no outside fact: it uses nothing beyond the language and the package.

## Assumptions

- **A1.** The template at commit `0edc08d` is the board this unit ports. If it changes before the unit lands, the
  change is carried into the kind's code by a later change; follow-ups F2 to F4 of the design end the two copies.
- **A2.** The data's fields have the forms the generator writes. A field of another form is a problem, so a board
  written otherwise makes no tree and says where; if such a board exists, the reading is widened for that field. The
  last stage runs the kind over every board at hand.
- **A3.** The skill's two fixtures, with every name and sentence made up, carry no name the organization's rule on
  internal names lists and no private repository's (architecture A6). Were one found, its string is reworded before the
  file is committed.
- **A4.** The expected documents are small enough to draw and read through in a browser. If one is not, it is read
  Tab by Tab with the browser's search, and the board that makes it is made smaller only where no case is lost.
- **A5.** Where the skill's HTML board of the same data can be made, the read-through compares the two. Where it
  cannot, and for the third board, the reading is against the tables of this plan alone.

## Non-goals

- The Source Tab, which shows the data file as text; its form as elements belongs to follow-up F7 of the design.
- A command that writes a data file's document: unit `js-tooling`
  ([#12](https://github.com/SpartanLaboratories/.dashboards/issues/12)).
- The same board in Kotlin: unit `kotlin-work-board`
  ([#18](https://github.com/SpartanLaboratories/.dashboards/issues/18)).
- The organization work board and the issue and tracking boards:
  [#9](https://github.com/SpartanLaboratories/.dashboards/issues/9) to
  [#11](https://github.com/SpartanLaboratories/.dashboards/issues/11).
- The skill's own renderer of the HTML board, which stays as it is.
- Following a live run, sound, the theme and what a browser remembers, which belong to the renderers and the
  applications.
- A schema of the data's shapes. The kind's code states what it reads.

## Design

The kind is one pure function from a data file to a tree. It reads and checks the data into a model of its own, derives
the issue tree from it, and builds each display from the model with the constructors of `src/elements/`.

```mermaid
flowchart LR
  A[documents 0<br/>board.json parsed] --> B{read and check}
  B -- problems --> F[failure: every problem]
  B -- model --> C[issue forest]
  C -- deeper than 32 --> G[failure: tree-depth]
  C --> D[header, Tabs, Context,<br/>footer, Legends, inspector]
  D --> E[boardElements<br/>success: the tree]
```

### Modules

`dashboards-js/src/boards/` is new and pure. Its own files are shared by the kinds that follow; what is the work board's
stands in `src/boards/work-board/`. No file of `src/boards/` keeps state between calls.

| Module | Holds |
|---|---|
| `src/boards/reading.js` | the checked reading of a JSON document's fields, its problems gathered |
| `src/boards/calendar.js` | days and times by whole-number arithmetic |
| `src/boards/words.js` | a count with its noun, parts joined, a span of time, a share in whole percent |
| `src/boards/names.js` | the names of the steps, of a fix step by its route, of a Quality Review and its findings; the kinds of work and their tones |
| `src/boards/links.js` | an issue's label, its GitHub address and its selection key; a pull request's address; where a board's path leads |
| `src/boards/prose.js` | a sentence that holds code and references, as pieces |
| `src/boards/parts.js` | the elements every display repeats: an issue's Chip, a title line, a labelled fact, a Cell, a Legend and its entries |
| `src/boards/work-board/types.js` | the types of the checked model; no value |
| `src/boards/work-board/read.js` | `board.json` into the model, or its problems |
| `src/boards/work-board/states.js` | the state of a Row, a dependency, a review, a hold, an impact and an as-built state: words, glyphs and tones |
| `src/boards/work-board/forest.js` | the issue tree, its order, its counts and each chain's units |
| `src/boards/work-board/header.js` | the header and the Tiles |
| `src/boards/work-board/row.js` | one issue's Row with its six Cells, and the Row of an issue the board has no Row for |
| `src/boards/work-board/runs.js` | the Tab Runs: heading, lede, the tree, its Legends |
| `src/boards/work-board/flow.js` | the cumulative flow |
| `src/boards/work-board/run.js` | what is read of one run and drawn in several places: visits as parts, time by kind of work, As built, the reviews' slots |
| `src/boards/work-board/record.js` | the landed runs side by side, and the Tab Run record |
| `src/boards/work-board/clock.js` | the runs on one clock |
| `src/boards/work-board/waits.js` | what waits on an issue, and the Tab Blocking |
| `src/boards/work-board/context.js` | the Context, the footer and the board's Legend |
| `src/boards/work-board/inspector.js` | the inspector's entries |
| `src/boards/work-board/kind.js` | `workBoard`, the kind: `{ id: "work-board", schemas: ["work-board/1"], makeTree }`, frozen |

`src/kinds/shipped.js` becomes `addBoardKind(emptyBoardKinds, workBoard)`. A file that would run past some 600 lines is
split, and one under some 60 lines may join its neighbour, the division between shared and own kept.

**The place of a Row.** A Row's builder takes a *place*, `{ prefix, repo, boardOf }`: the string its keys begin with,
the repository its numbers stand in, and a function that gives the action that opens an issue's board, or `undefined`.
Nothing in `row.js` reads a module-level key or repository, so the organization work board (#9) builds one repository's
Rows with a place of its own.

### What makes the board: `makeTree`

`makeTree(documents)`:

1. Reads and checks the first document into the model. Any problem: `failure` with every problem found, in the order of
   the document. Further documents are not read.
2. Makes the model into the issue tree. Deeper than 32 levels: `failure` with one problem.
3. Builds the top level with `boardElements`: `kind` `"work-board"`, `title` `<name> · repository work board` (`<name>`
   the repository's part of `repo`), `header`, `tabs`, `inspector`, `legends`, `footer`.

It makes the same tree for the same data wherever it runs (architecture A20): no locale, no time zone, no clock and no
randomness; whole numbers alone, rounded half up by integer arithmetic; strings ordered by their UTF-16 code units;
every sort stable, or over a total order. A moment is a Text's `time`, which each renderer shows as it shows times; the
board itself writes no hour of the day.

### The reading

`documents` that is not a list, an empty list, or a first document that is not an object or names no `schema`: one
problem, rule `data-document`, at `""`. A `schema` that is anything but `"work-board/1"`: the same rule, at `/schema`.

The rules for every field:

- **Left out.** `null`, an empty string and a string of white space alone each stand for a field left out. The one
  exception is a dependency's `locality`: left out, it is derived from the entry's repository, and `null` is none.
- **Not read.** A field the board does not read is ignored, whatever it holds: `$comment`, `base`, `level`,
  `systems[].board`, `systems[].page`, `systems[].plain`, `groups[].board`, `roadmap[].board`, a Row's `since`,
  `updated`, `next`, `stateReason`, `unassigned`, `tracker.branch` and `landed.merge`, a blocked or blocking issue's
  `closedAt`, a review's `date`, `at`, `note`, `report`, `reportCopy` and `startUnrecorded`, a visit's `ms`, a run's
  `activeMs` and `sized`, an unscheduled issue's `created` and `unassigned`, and every unknown name.
- **Type.** A read field of another type is a problem, rule `field-type`, at the value. A number is a whole number a
  JavaScript number holds exactly (`Number.isSafeInteger`); an issue's number, a review's `pass` and a pull request's
  number are 1 or more, every other number 0 or more.
- **Required.** A required field left out: rule `field-required`, at the object that lacks it, the message naming the
  field. Required: `repo`; `issue` on a Row, a roadmap entry, a roadmap item, an unscheduled issue, a dependency and a
  blocked issue; `pass` on a review; `step`, `from` and `to` on a visit; an identity on a chain's unit (`issue`, else
  `n`), on a unit at work and the unit up next (`issue`, else `slug`) and on a blocker (`issue`, else `unit`); `key`
  on a group; `slug` on a system. A list left out is empty.
- **Form.** A string of the wrong form: rule `field-form`, at the value. `repo`, wherever it stands, is
  `<owner>/<name>`, each part one character or more, none of them white space, `/` or `#`. A visit's `from` and `to`
  are stamps that name an instant, and `to` is not before `from` (at `to`). A name that enters a key (a group's `key`,
  a visit's `step`, the `slug` of a chain's unit, of a unit at work or of a blocker, a state's name in `asBuilt`) holds
  no white space, no `#` and no `/`.
- **The board's own repository.** A `repo` of a dependency, a blocked issue, a roadmap item, a chain's unit or a
  blocker that equals the board's is left out of the model, so one issue has one identity.
- **Once.** An identity that stands twice in one list: rule `entry-once`, at the second entry's identity. Rows by
  `issue`; systems by `slug`; groups by `key`; roadmap entries by `issue`, an entry's items by repository and issue;
  unscheduled issues by `issue`; a Row's `waitsOn` and `blocks` by repository and issue; reviews by `pass`, in a Row
  and in its run; a chain's units, units at work and blockers by identity; a run's visits by `step` and start, as
  read.
- **Open maps.** `findings`, `severity` and `asBuilt` map names to whole numbers from 0. A name the board does not know
  is kept, after those it knows, in the order of the names; a value that is not a count is a problem at it.
- **Unknown values** of a named set take what the template takes for them: a Row's `status`, `no-board`; a review's
  `verdict`, the reading of a verdict not known ([Quality Reviews](#quality-reviews)); a `route`, the default fix step;
  a visit's `family`, `other`; a `build`, a `hold` or a `reconciliation.state`, none (a `hold` is then derived); an
  `inPlace` other than `fixing`, `fixed`; an as-built state, kept with `?` and `neutral`.

**Stamps and days.** A stamp is a string of the template's `STAMP_RE` form (`templates/base.html:113`):
`YYYY-MM-DD`, `T` or a space, `hh:mm`, optional seconds with an optional fraction, and `Z` or an offset with or without
its colon. It must name an instant: a day its month has, an hour of 00 to 23, a minute and second of 00 to 59, an
offset's hours of 00 to 23 and minutes of 00 to 59, and a year of 0000 to 9999 once it is taken to UTC. It is read as
its whole-second UTC form, `YYYY-MM-DDTHH:MM:SSZ`, the fraction cut. A day is `YYYY-MM-DD` that exists.

`generated`, `asOf`, a Row's `created`, `landed.date` and `run.merged` are **moments**: any string. A stamp is shown as
a Text's `time`; anything else, a day alone among it, as the text written. Where the board needs the day of a moment
(the flow), it is the first ten characters of the string, trimmed, where they are a day
(`templates/work/board.html:1282`).

**Three rules the code must keep.** The readers never stop at the first problem. Problems are given in the order of the
document: by the place of each along its pointer, an object's fields in the order the object holds them, an object
before what it holds. And what is read is copied into a frozen model; the argument is left as it was.

The rule ids are `data-document`, `field-required`, `field-type`, `field-form`, `entry-once` and `tree-depth`.

### Days, spans, shares and names

- **Calendar.** Days are counted as whole numbers from 1970-01-01 by the civil-calendar arithmetic (no `Date`, which a
  pure file may not name); a weekday is `(day number + 4) mod 7`, 0 being Sunday.
- **A day in words** is `22 Oct 2026`; `22 Oct` on the flow's axis and in the clock's window. The month names are the
  English ones the template writes (`templates/work/board.html:1279`), the same for every reader.
- **A span of time** (`rrSpan`, `templates/work/board.html:1536`) is, everywhere: `under 1 min`, `12 min`, `3 h`,
  `3 h 5 min`, `1 day`, `2 days 4 h`. From whole seconds `s`: minutes `m = floor((s + 30) / 60)`; under 1, `under 1
  min`; under 60, `m min`; under 1440, `H h` or `H h R min`; else `d = floor(m / 1440)` days and
  `h = floor((m - 1440 d + 30) / 60)` hours, 24 hours carried into a day. The clock's own wording with decimals is not
  used.
- **A share** of a part in a total is `floor((200 × part + total) / (2 × total))` percent; 0 for a total of 0.
- **A count with its noun** is `1 unit`, `2 units`; the parts of a line are joined by ` · `.
- **Steps** have the names of `STEP_NAME` (`plan/scripts/passnames.js:38-40`): `sizing` Sizing, `interview` Interview,
  `research` Research, `architecture` Architecture, `sub-issues` Sub-issues, `boards` Boards, `plan` Plan, `branch`
  Branch, `implementation` Implementation, `qa` Quality Review, `document` Document, `landing` Landing, `state-boards`
  State boards, `merge` Merge, `landed` Landed, `halted` Waiting on you, `escalated` Escalated, `cancelled` Cancelled.
  The fix step `remediation` is named by a route: `Resolution` for `re-plan-then-remediation`, `Correction` for every
  other (`passnames.js:41-44`). An unknown step is its id. The template also reads two older route ids, written by
  boards from before the ids changed; no board on the machine holds one, and they read as any unknown route. A Row's
  step is named by the route of its last review that requested changes (`templates/work/board.html:736-737`).
- **A visit's words** are its `label`, else its step's id. **A visit's tone** is its kind of work's: `work-<kind>-a` for
  a shade under 50, `work-<kind>-b` from 50 up, 50 where none is given. The kinds are `planning`, `build`, `checking`
  and `landing`; anything else is `other`. Every shade in practice is 0, 50 or 100.
- **A review's findings** in words (`templates/work/board.html:1235-1262`): counted where `findings` or `severity` holds
  any count, zeros among them. The total is the kinds' sum where it is over 0, else the severities'. The line is `N
  finding` or `N findings`, then, where any count is over 0, ` (<severities>; <kinds>)`: severities `minor`, `other`,
  then others, each `<n> <name>`, joined by `, `; kinds `documentation`, `test`, `code`, then others, alike; a count of
  0 is left out. Such as `18 findings (2 minor, 16 other; 3 documentation, 15 code)`. A review not counted is `findings
  not recorded`; a review whose recorded verdict is `running` has no line.

### Keys and selection

- **An element's key** is `<display>/<identity>/<part>`: the display's own word, the identity of what it stands for,
  and the part's word. An identity is `#47` for an issue of the board's repository and `<owner>/<name>#5` for one of
  another; a chain's unit with no issue is `unit-<n>`, or `slug-<slug>` where only a slug names it; a visit is
  `<step>/<from>`; a day is its date; a review is its number; a state, a kind of work and a tone are their names. No
  fixed word and no name that enters a key holds `#` or `/`, only an issue's identity holds `#`, and none holds white
  space, so no two things share a key.
  The displays are `header/`, `tile/`, `tab/`, `runs/`, `flow/`, `record/`, `clock/`, `waits/`, `about/` (the
  inspector), `legend/`, `context/` and `footer/`.
- **The pieces of one sentence** (a `detail` with code and references) have no identity of their own: they are numbered
  from 1 under the sentence's key. `contract/README.md` gains a sentence that says so beside its rule that a key is
  never made from a position.
- **Selection keys**: an issue's `<owner>/<name>#<n>`, a day's `day:<date>`.
- **`subject`** stands on what stands for an issue or a day: a Row, a title line of the Context, an Orbit and its Chips,
  a point of the flow. A Chip that only refers to an issue carries none.
- **`select`** stands where the template lets a reader choose: the flow's points and days (the day's key, then its
  issues', those filed first, each once); a landed run's Row, a run's Row on the clock, an Orbit, its Chips and its
  list's Rows (the issue's key). The Rows of the Tab Runs choose nothing, since each opens its board.

### Shared parts, words and links

- **An issue's Chip** (`Chip`) has its label: `#47`, or `example-lib#5` for another repository's, by the name alone
  (`templates/work/board.html:673`). A lone reference opens the issue's board where the board has a Row for it with a
  `board`, else its GitHub issue, `https://github.com/<owner>/<name>/issues/<n>` (`openLink`). Beside a title it opens
  GitHub, and the title opens the board (`templates/work/board.html:680`). Only an issue of the board's own repository
  has a board to open (`:671`).
- **A title** is the issue's own words with their backticks taken out, in one Text or as a Row's `text`; an issue with
  no title is its label. **A title line** is a Group placed `wrap` of the issue's Chip and a Text of its title, the
  Text carrying the action that opens the board where there is one.
- **A Cell** names its column in `text` and holds its content in `children`. A Cell with nothing to hold is left out,
  so a reader matches Cells by their `text`, never by their place.
- **A Legend** is a `Legend` with its head in `text`; each entry is a Group placed `wrap` of its sample and one Text,
  `role` `label`. The sample is a Box in the tone and state drawn, with the mark on it where the entry is a mark's; the
  text is the glyph and the words. A Legend lists only what its display drew, and none is written where nothing was.
- **Hollow** (complete, not merged) has no form in the contract: it is `good`, with the glyph `☑` and its words.
  **Dashed** is `state: "planned"`.
- What the template says only in a tooltip is said beside the element or in the inspector's entry, or left out where the
  words are already there ([What is left to a renderer](#what-is-left-to-a-renderer-and-what-is-left-out)).

**Where a board's path leads.** `rows[].board` is an address relative to `docs/plans/`, or to `docs/plans/.live/` on a
live board (`live` present), or a `file:` URL. It is resolved to a path of the repository as follows:

1. A `file:` URL: the path from its last `/docs/plans/` on, `docs/plans/…`; none where the URL holds no
   `/docs/plans/` or what follows holds `%`.
2. Another scheme, or a value that begins `/` or `\`: none.
3. A relative address: joined to `docs/plans/.live/` on a live board, else `docs/plans/`, its `.` and `..` segments
   resolved; none where it leads out of the repository.
4. A path under `docs/plans/.live/view/` reads as under `docs/plans/`; then one under `docs/plans/.live/` likewise.

The action is then: the data document's key is the repository's key prefix, `<owner>/<name>` in lower case with `!`
before the name by the contract's rule, then the path with `plan.json` in place of its last segment. Where
`matches("documentKey", key)` and the key is at most `DOCUMENT_KEY_MAX_LENGTH` characters, the action is
`openBoard({ board: key })`. Else it is `openFile({ path })` with the HTML file's path, where `matches("path", path)`;
else there is none.

| `rows[].board`, `repo` `example-owner/example-repo` | Resolved path | Action |
|---|---|---|
| `55-client/dashboard.html` | `docs/plans/55-client/dashboard.html` | `openBoard` `example-owner/example-repo/docs/plans/55-client/plan.json` |
| `../55-client/dashboard.html`, live | `docs/plans/55-client/dashboard.html` | the same |
| `view/55-client/dashboard.html`, live | `docs/plans/55-client/dashboard.html` | the same |
| `file:///home/example/example-repo/docs/plans/55-client/dashboard.html` | `docs/plans/55-client/dashboard.html` | the same |
| `55-Client/dashboard.html` | `docs/plans/55-Client/dashboard.html` | `openFile`, since a segment with a capital letter makes no key |
| `../../../x/dashboard.html` | none: it leads out of the repository | none |

`links.repoBoard` (or `links.repoPage`, its older name, read where `repoBoard` is left out) and `links.readme` open
with `openFile` of the resolved path. As the template has it (`templates/work/board.html:827-831`), a link that is not
relative gives plain text; with no `links` object the old places are used, `docs/dashboards/index.html` and
`docs/plans/README.md`; with a `links` object that lacks a link, plain text.

**Prose.** A `detail` is split at its backticks; every second stretch is code, a `CodeLabel`. In every other stretch,
`PR #<n>`, `<owner>/<name>#<n>` and `#<n>` are references where one begins the stretch or follows white space or one of
`( ; , < > & "`, and no ASCII letter, digit or `_` follows the number; the template searches the escaped text
(`templates/work/board.html:682`), and this is what that comes to in the text itself. A `PR #<n>` is a Chip that opens
`https://github.com/<repo>/pull/<n>`; an issue's reference is its Chip. Everything else is Text, the white space at its
two ends taken off and an empty one not written; an empty stretch of code is not written either. One sentence is one
Group placed `wrap`, its pieces numbered from 1.

### The words, glyphs and tones of the states

`states.js` holds these tables, each frozen. "Planned" means the element or its sample is drawn `state: "planned"`.

**A Row's state** (`STATUS`, `templates/work/board.html:691-699`):

| `status` | Glyph | Word | Tone | Planned | What it means, in the Legend |
|---|---|---|---|---|---|
| `landed` | `✓` | `landed` | `good` | no | |
| `complete` | `☑` | `complete · not merged` | `good` | no | |
| `building` | `●` | `building` | `neutral` | no | |
| `planning` | `●` | `planning` | `neutral` | no | |
| `halted` | `⏸` | `waiting on you` | `warning` | no | |
| `escalated` | `⇧` | `escalated` | `serious` | no | |
| `abandoned` | `✕` | `cancelled` | `critical` | no | |
| `next` | `→` | `next · not started` | `neutral` | yes | |
| `not-started` | `…` | `not started` | `neutral` | yes | |
| `in-progress` | `▸` | `in progress` | `neutral` | no | `no board: a branch or an open pull request refers to it` |
| `merged` | `✓` | `merged · awaiting close` | `good` | no | `no board: its pull request merged, the issue still open` |
| `not-planned` | `⊖` | `closed · not planned` | `neutral` | no | `no board: closed on the tracker as not planned` |
| `duplicate` | `⊜` | `closed · duplicate` | `neutral` | no | `no board: closed on the tracker as a duplicate of another issue` |
| `closed` | `✓` | `closed` | `good` | no | `a tracking issue closed with every sub-issue of it closed: no merge of its own` |
| `no-board` | `–` | `no board` | `neutral` | yes | |

A Row's **status** is its `status` where that is one of these, else `no-board`. The **state shown** is `closed` for a
Row whose status is `landed` and whose `closed` is true, else its status (`:769-772`).

**The closed word** of a blocked or blocking issue, a roadmap item and a tree's bare issue (`:702`): for `state`
`CLOSED`, `closed · not planned` where `stateReason` is `NOT_PLANNED`, `closed · duplicate` where `DUPLICATE`, else
`closed`; for any other state, none.

### Quality Reviews

The verdicts (`templates/work/board.html:707-709`):

| Verdict as read | Glyph | Word | Tone | Planned |
|---|---|---|---|---|
| `approved` | `✓` | `approved` | `good` | no |
| `changes-requested` | `✕` | `changes requested` | `critical` | no |
| `running` | `…` | `in progress` | `neutral` | yes |
| `none` | `–` | `no verdict recorded` | `neutral` | no |

A review's verdict is read as its `verdict` where that is one of these four, but for a `running` one on a Row whose
status is `landed` or `abandoned`, which is read as `none`. A verdict left out or unknown is read as `running`.

**The reviews a Row shows** (`qaShown`, `:742-745`), from its `qa` in the data's order, `step` and `qaMax`:

1. Any of them with verdict `running`: the list as it is.
2. Else the last `approved`: the list as it is.
3. Else, at `step` `qa`: with `n` one more than the highest `pass`, or 1 with none, where `qaMax` is not given (0
   counts as not given) or `n <= qaMax`, the list and `{ pass: n, verdict: "running" }`. The template takes the last
   review's `pass`, the same for a list in the order of its passes, as the generator writes it; the highest cannot
   give two reviews one number.
4. Else, the last one `changes-requested` with route `on-the-spot` and no `inPlace`: the list, the last one carrying
   `inPlace` `fixing` at `step` `remediation`, else `fixed`.
5. Else the list as it is.

**In place** (`templates/work/base.html:30`, `:40`): a review with `inPlace` carries a Tag, `✎ fixed in place · no
additional review`, or `✎ fixing in place · no additional review` where it is `fixing`. Its meaning, for the Legend:
`the findings were fixed on the spot, and no additional review ran`; `the findings are being fixed on the spot; no
additional review will run`.

### Dependencies, holds and impacts

**A dependency's build state** (`DEP`, `templates/work/board.html:761`):

| `build` | Glyph | Word | Tone | What it means |
|---|---|---|---|---|
| `blocking` | `⊘` | `blocking` | `warning` | `its code is not merged yet` |
| `clear` | `✓` | `clear` | `good` | `its code is merged` |
| `pre-built` | `◼` | `pre-built` | `neutral` | `outside the plan, built before it started: the plan's outcome does not apply to it` |
| `dropped` | `✕` | `dropped` | `critical` | `closed as not planned: its code will never arrive, and the plan needs another look` |

**A dependency's locality** (`LOC`, `:762-763`). The locality is `locality` where the entry has one; `null` is none;
left out, it is `local-repository` where `repo` is left out or the board's own, `local-organization` where its owner is
the board's owner, else none. A locality that begins `external-` is `external`, named by the rest of it.

| Locality | Glyph | Word | Tone | What it means |
|---|---|---|---|---|
| `local-repository` | `⌂` | `repo` | `locality-repository` | `this repository` |
| `local-organization` | `◇` | `org` | `locality-organization` | `another repository of this organization` |
| `local-parent-org` | `△` | `parent org` | `locality-parent-organization` | `a repository of the parent organization` |
| `external` | `↗` | `external`, or `external · <name>` with a name | `locality-external` | `outside both organizations, named by its owner` |

**A hold** (`HOLD`, `:766-767`): the entry's `hold` where it is `blocks` or `enables`; else `enables` where the Row's
`state` is `CLOSED` or its status is `landed`, else `blocks`.

| Hold | Glyph | Word | Tone | What it means |
|---|---|---|---|---|
| `blocks` | `⊘` | `blocks` | `warning` | `this issue is still open: it holds these issues up` |
| `enables` | `→` | `enables` | `good` | `this issue is done: these issues can go ahead` |

**The blocked Pill** of the unit up next (`:705`): `⊘`, `blocked by`, `warning`.

**An impact's reconciliation** (`RECON`, `:810`), only for a known `reconciliation.state`:

| State | Glyph | Word | Tone | Planned | What it means |
|---|---|---|---|---|---|
| `planned` | `…` | `impact planned` | `neutral` | yes | `the plan's impact, nothing reconciled yet` |
| `partial` | `◐` | `impact partly reconciled`, then ` · <landed> of <total>` where `total` is over 0 | `warning` | no | `changes recorded as the work lands` |
| `as-built` | `✓` | `impact as built` | `good` | no | `reconciled with the build` |

**An as-built state** of a run's Rows (`RR_AB`, `:1528-1530`), in this order; a state not listed follows, in the order
of the names, with glyph `?`, its name as its word and tone `neutral`:

| State | Glyph | Word | Tone | Planned |
|---|---|---|---|---|
| `as-planned` | `✓` | `as planned` | `good` | no |
| `amended` | `+` | `amended` | `warning` | no |
| `deviated` | `≠` | `deviated` | `serious` | no |
| `dropped` | `✕` | `dropped` | `critical` | no |
| `landed` | `✓` | `landed` | `good` | no |
| `complete` | `☑` | `complete` | `good` | no |
| `partially-built` | `◑` | `partially built` | `plain` | no |
| `in-progress` | `▶` | `in progress` | `accent` | no |
| `deferred` | `→` | `deferred` | `neutral` | yes |
| `pending` | `…` | `pending` | `neutral` | yes |

**A system's tone** (`:686-689`), for a Row's or an issue's `system`, looked up by slug: no such system, or `status`
`archived`, `neutral`; its `top`, else its `name`, `Internal Tooling` in any case, `plain`; a `slot` from 1 to 12,
`system-<slot>`; else `neutral`.

### The tab Runs

The first Tab of `tabs`: `tab/runs`, `text` `Runs`. Its children, in order:

| Element | Key | What |
|---|---|---|
| Text, `heading` | `runs/heading` | `Every run, as a tree of its sub-issue chain in landing order, then the rest by age` (`templates/work/board.html:598`) |
| Text | `runs/lede` | `Regenerated at each landing, so it may lag; a run's live state is on its own board.` (`:599`), or where `live` is present `Each run read from its freshest board across the worktrees; regenerated at every event, never committed.` (`:912`) |
| Group | `flow` | [the cumulative flow](#the-cumulative-flow) |
| Group | `runs/tree` | the tree |
| Text, `caption` | `runs/units` | only where a StepBar was drawn: `Under a tracking issue, its units in landing order: landed; in progress, or complete and not merged; to come.` |
| Text | `runs/none` | only with no Row: `No runs recorded yet.` |
| Legends | `runs/legend/…` | [below](#the-legends-of-runs) |

**The issue tree** is the template's `issueForest` and what follows it (`:836-899`), with these rules:

- **The issues of the tree**: each Row's; each group's `issue`; each roadmap entry's, and each of its items' where the
  entry has no `spans`. An item whose `repo` is the board's own, which the generator never writes
  (`plan/scripts/board.js:441`), names the board's own issue. A title is the Row's, else the group's, else the
  roadmap's. The tracker's `state` and `stateReason` are the roadmap's: an entry's own, else the first item's that
  gives them.
- **Parents**, which a chain's units do not give: a Row's `parent`; else the first roadmap entry without `spans` that
  lists the issue; else, never for a Row with `fixOf`, the issue of the next-to-last numbered folder of its `folder`
  (`\` read as `/`, a numbered folder one that begins with digits and `-`), where that issue is in the tree and is not
  itself. A parent taken from the folder nests the issue, which is then no unit of it.
- **Loops**: an issue on a loop of parents hangs under none; an issue below a loop hangs under it. The loops are found
  in one walk over the links that marks each issue once, never by walking up from each.
- **The order of sub-issues**: by `order`, else the issue's place in its roadmap entry (from 1; the last entry that
  lists it gives it), else last; a Row before an issue with none; the issue's number; else the order the issues were
  met.
- **The roots**, in three runs: the groups' own issues, in the groups' order; then the other roots, by the place of a
  Row's group (after every group for none), then a Row by its order as the rule before this one reads it, and an issue
  with no Row by its number; then the Rows whose group has no `issue`, by that group's place, then by that same order.
  Equal ones stand in the order the issues were met.
- **Depth**: an issue at a root is level 1; a tree deeper than 32 levels is `tree-depth` at `/rows`, and nothing in the
  module recurses over the tree before that is known.

The tree is drawn depth first, up to three siblings for each issue: its Row, its StepBar, and its Disclosure, which
holds the same for each of its sub-issues. Before the first root of a group with no `issue`, its heading: Text
`runs/group/<key>`, `role` `heading`, the group's `title`, where it has one.

| Element | Key | What |
|---|---|---|
| Row | `runs/<id>` | `text` the title; `tone` its system's; `state` `planned` for a status of `next`, `not-started` or `no-board`; `subject`; `action` opening its board, where it has one; its Cells |
| StepBar | `runs/<id>/units` | a step per unit, key `runs/<id>/units/<unit>`, `text` its name, `status` `done`, `current` or `todo`; where it has units |
| Disclosure | `runs/<id>/below` | `text` the counts below it; `open` where anything at or below it is in flight |

**A tracking issue's units** (`chainUnits`, `:802-806`, and `treeChain`, `:871-877`) are the first of these that has
any:

1. Its Row's `chain.units`: the name is `name`, else `slug`, else `#<issue>`, else none; `done` for `done`, `current`
   for `current`, else `todo`.
2. For a Row with a `chain`: the Rows whose `parent` is its issue and whose `group` is its own, those of status
   `abandoned` left out, by `order`: the name is the title, else `#<n>`; `done` for `landed`; `current` for
   `building`, `complete`, `halted`, `escalated`, `planning` and `in-progress`; else `todo`.
3. Its sub-issues in the tree, those nested by folder left out: the name is the title, else `<name>#<n>` with the
   repository's name for another's. A sub-issue's state: none for a Row of status `abandoned`, `not-planned` or
   `duplicate`, and for an issue with no Row closed as not planned or a duplicate; `done` for a Row of status `landed`
   or `merged`, and for an issue with no Row that is `CLOSED`; `current` for a Row of status `building`, `planning`,
   `halted`, `escalated`, `complete` or `in-progress`, or with a unit of its own below that is not `todo`; else `todo`
   for a Row, an `OPEN` issue or one with units below; else none. A sub-issue with no state is left out.

A unit's key is its own identity, `#47`, `<owner>/<name>#5`, `unit-<n>` or `slug-<slug>`.

**In flight** (`:878`): a Row that is `active` or of status `building`, `planning`, `halted`, `escalated`, `complete`,
`in-progress` or `next`, or any sub-issue in flight.

**The Disclosure's text** (`:893-895`): `N sub-issues`, then those of `W at work`, `N waiting on you`, `N up next` and
`N landed` that are over 0, joined by ` · `. A count of a sub-issue with sub-issues of its own is the sum of theirs,
or, where that is 0, 1 where its Row counts; of one with none, 1 where its Row counts. A Row counts as at work while
`active`, as waiting when `halted` or `escalated`, as up next when `next`, and as landed when its state shown is
`landed`.

**A Row's six Cells**, matched by `text`: `Issue`, `State`, `Now`, `Quality Reviews`, `Depends on`, `Blocks · enables`
(`:931`). Their keys are `runs/<id>/issue`, `state`, `now`, `reviews`, `waits-on` and `blocks`. The elements below have
the keys given below `runs/<id>/`.

| Cell | Element | Key | What |
|---|---|---|---|
| Issue | Group, `wrap` | `issue/line` | Chip `issue/number`, which opens GitHub; Label `issue/system` in the system's tone, its `systemName` or `no system recorded`; where `systemArchived`, Tag `issue/archived`, `⊟ archived` |
| | Group, `wrap` | `issue/parent` | Text `part of`, the parent's Chip; only where the Row has a `parent` and hangs under nothing |
| | Group, `wrap` | `issue/fix` | Text `fix to`, the Chip of `fixOf` |
| State | Pill | `state/pill` | the glyph, word and tone of the state shown, or `landed into <branch>`; on a Row with a `chain` only where its status is `halted`, `escalated` or `abandoned` |
| | Group | `state/chain` | for a Row with a `chain` ([below](#a-tracking-issues-progress)) |
| | Group, `wrap` | `state/next` | only for a status of `next`: Tag `state/next/tag`, `UP NEXT`; where `blockedBy` has any, Pill `state/next/blocked`, `blocked by`, `⊘`, `warning`, then a Chip for each blocker with an issue, else a Text of its `slug`, or `unit <n>` |
| | Pill | `state/impact` | the impact's reconciliation |
| | Group, `wrap` | `state/pull-request` | where `tracker.pr` has a `number`: Chip `PR #<n>`, which opens `https://github.com/<repo>/pull/<n>`, and Text `merged` where its `state` is `MERGED`, else `open` |
| | Text, `caption` | `state/step` | `step Implementation` |
| | Group, `wrap` | `state/branch` | Text `branch`, CodeLabel of the branch |
| Now | Group, `wrap` | `now/detail` | the prose of `detail` |
| | Group, `wrap` | `now/landed` | where `landed`: captions `PR #<n>` (`landed.pr`), the version, the landing date as a time or a day, each where given |
| Quality Reviews | Group, `wrap` | `reviews/<pass>` | for each review shown: Pill `Quality Review <pass> · <word>`; the in-place Tag; its findings, a Text, `caption` |
| | Text, `caption` | `reviews/most` | `of at most <qaMax>`, where a review is shown and `qaMax` is over 0 |
| Depends on | Group, `wrap` | `waits-on/<dep>` | for each entry of `waitsOn`: its Chip; a DualStatePill where both the build state and the locality are known, first the build state, second the locality in its tone, else a Pill for the build state alone or a Tag (`<glyph> <word>`, in its tone) for the locality alone; a Text, `caption`, of `why`, else `a duplicate: the state of <via>`; a Text, `caption`, of the closed word, left out where it is `closed` beside `clear` (`:931`) |
| Blocks · enables | Group, `wrap` | `blocks/<dep>` | for each entry of `blocks`: its Chip; a Pill of its hold; the closed word, a Text, `caption` |

**The `landed into` words** (`:776-779`): for a Row of status `landed` whose `landed.into` is given and whose parent
Row, where the board has one, is not of status `landed`: `landed into <into>`.

**The state Pill's mark**: on a Row with no `chain`, `FullPulse`, tone `accent`, while `active`; else `Ring`, `accent`,
for a status of `next`. On any Row, `Ring`, `accent`, for a status of `halted` or `escalated` where the Row has a
`board` or a `parent`, unless the `FullPulse` stands. A tracking issue's progress carries no other mark: its unit at
work carries its own (`:793-794`, `:931`).

#### A tracking issue's progress

For a Row with a `chain` (`chainText`, `:785-792`), a Group `state/chain` of:

| Element | Key below `state/chain/` | What |
|---|---|---|
| Text | `total` | done: `closed · L of T` where `closed`, else `landed · L of T`. Planned: `planned · N units`, or `planned · no units yet` with `total` 0. Else `L of T landed` |
| Group, `wrap` | `current/<unit>` | only when neither done nor planned, one per `current`: its Chip, or a Text of its slug; a Text: `waiting on you` for `step` `halted`, `escalated`, `run cancelled` for `cancelled`, else `in progress (<step name>)`, the step named by its `route`, or `in progress` with no step |
| Group, `wrap` | `next` | only when neither, for `next`: its Chip, or a Text of its slug; a Text `up next`; where `blockedBy` has any, a Text `blocked by`, then a Chip or a Text per blocker, as above |
| Text, `caption` | `note` | those of `N dropped`, `N deferred`, `N left for later` that are over 0, joined by ` · ` |

#### A bare issue

An issue of the tree with no Row (`treeBare`, `:897-900`) is a Row `runs/<id>`, `text` its title or its label,
`state` `planned` where it is not started, `subject`, no action, with two Cells: `Issue`, its title line's Chip, and
`State`. Its state is `closed · not planned` or `closed · duplicate` for an issue closed so; `not started` for an
`OPEN` one with no sub-issue, each a Pill `state/pill` with its `STATUS` row's glyph, word and tone; else the closed
word, or the tracker's `state` in lower case, a Text, `caption`, `state/word`. Where neither gives a word, the Cell is
left out. It has a StepBar and a Disclosure as a Row does.

#### The Legends of Runs

After the tree, each a Legend with the entries of line 936 for what was drawn, and none written with no entry:

| Legend | Key, head | Entries, their keys below the Legend's |
|---|---|---|
| States | `runs/legend/states`, `States` | each state drawn in a Pill of the Tab, in `STATUS`'s order, `<status>`: `<glyph> <word>`, then `, <meaning>` where it has one, such as `▸ in progress, no board: a branch or an open pull request refers to it`; `landed-into`, sample `good`: `✓ landed into <branch>, a unit merged into its tracking issue's branch, which reaches the default branch in one merge at the end`; `dashed`, sample `neutral` planned: `dashed: not started`, where a state of `next`, `not-started` or `no-board` was drawn |
| Quality Reviews | `runs/legend/reviews`, `Quality Reviews` | each verdict drawn, `<verdict>`: `<glyph> <word>, <meaning>, by its Quality Review number`, the meaning `the review running now` for `running`, `a review recorded as running on a board that has landed or was cancelled: no verdict on record` for `none`, else `a review verdict`; `fixed` and `fixing`, where drawn: the Tag's words, then `, <meaning>` |
| Dependencies | `runs/legend/dependencies`, `Dependencies` | each build state drawn, `build-<k>`: `<glyph> <word>, a dependency's build state: <meaning>`; each locality drawn, `locality-<k>`: `<glyph> <word>, a dependency's locality: <meaning>`, `external`'s word `external · name`; `why`, where a `why` was written: `a dependency with no build state or locality drawn: no rule fits`; each hold drawn, `hold-<k>`: `<glyph> <word>, <meaning>`; `blocked`, where a blocked Pill was drawn: `⊘ blocked by #n, a blocker of the next unit has not landed` |
| Marks | `runs/legend/marks`, `Marks` | `active`, where a `FullPulse` was written: `FullPulse, breathing: being worked on now`; `held`, for a `Ring` of a waiting Row: `Ring alone, still: being worked on, paused while the run waits on you`; `next`, for that of a unit up next, or where `UP NEXT` was written: `UP NEXT still outer Ring: the next unit, not started` |
| Impact | `runs/legend/impact`, `Impact` | each state drawn, `<state>`: `<glyph> <word>, <meaning>`, the word without its counts |

After the reviews' Legend, where any review's findings were written, a Text, `caption`, `runs/legend/findings`: `n
findings (n severity; n kind) beside a review's Pill: the findings it returned, their count, then by severity (minor,
other), then by kind (documentation, test, code)` (`:1267-1268`). Left out of these Legends: the Button of a level and
what a browser keeps; what is said on hover; the StepBar's entries, which `runs/units` says; the systems, which have the
board's own Legend.

### The header and the Tiles

`header` holds three elements (`templates/work/board.html:911-925`):

| Element | Key | What |
|---|---|---|
| Text | `header/function` | `Every planning and development run in <repo>: where each is, what it depends on, what it blocks or enables.` |
| Group, `wrap` | `header/facts` | the facts, below; a fact with nothing to say is left out |
| Group, `wrap` | `header/tiles` | the six Tiles |

A fact is a Group placed `wrap`, `header/facts/<name>`, of a Label and its Texts:

| Fact | Label | Texts |
|---|---|---|
| `generated` | `generated` | `generated` as a time or as written; then, where `tree` has a `sha`, `from <ref> <sha>`, or `from <sha>` with no `ref` |
| `live`, where `live` is present | `live view` | `from N worktrees, each issue's freshest board` (`1 worktree`); `each issue's freshest board` where `worktrees` is left out |
| `tracker` | `tracker as of` | `asOf` as a time or as written |

A **Tile** has `text` its name, `figure` its count as a string, and in its `children` its caption, a Text `caption`,
`tile/<name>/note`. Counts are of Rows by their state shown unless said otherwise.

| Tile | Key | Figure | Caption |
|---|---|---|---|
| `Runs` | `tile/runs` | the Rows | `N tracking issues` (`1 tracking issue`), the roadmap's entries |
| `Active now` | `tile/active` | the Rows that are `active` | `in a FullPulse below` |
| `Waiting on you` | `tile/waiting` | `halted` | `halted runs` |
| `Landed` | `tile/landed` | `landed` | those of `N more complete, not merged`, `N merged, awaiting close`, `N closed as not planned, not counted`, `N closed as duplicates, not counted`, `N closed with no merge of its own, not counted` (`their own` for more than one) whose count is over 0, joined by ` · `; else `merged` |
| `Up next` | `tile/next` | the Rows of status `next` | in place of the Text, a Group `tile/next/note`, `wrap`, of those Rows' Chips (`tile/next/note/<id>`) and a Text `tile/next/note/words`, `not started`; with none, the Text `no unit named next` |
| `Not started` | `tile/not-started` | `not-started` and `no-board` together | of those Rows, `o` are those with `tracker` or of status `no-board`, `u` the rest: those of `u units of a tracking issue` (`1 unit`), `o other issues, from the tracker` (`1 other issue`) whose count is over 0, joined by ` · `; else `none` |

`Runs` and `Landed` also hold a ShareBar, `tile/<name>/bar`, and its Legend, `tile/<name>/legend`, with no head, both
only where a part has a count. The parts stand in this order (`:921`), one for each state with a count, key
`tile/<name>/bar/<status>`, `value` the count, `text` `<glyph> <word>` with the word of this table; the Legend has an
entry per part, keyed by the status, its sample a Box and its text that of the part.

| State shown | Word | Tone | Sample planned | In `Landed`'s bar |
|---|---|---|---|---|
| `landed` | `landed` | `good` | no | yes |
| `merged` | `merged · awaiting close` | `good` | no | yes |
| `complete` | `complete · not merged` | `good` | no | yes |
| `building` | `building` | `accent` | no | |
| `planning` | `planning` | `accent` | no | |
| `in-progress` | `in progress, no board` | `accent` | no | |
| `halted` | `waiting on you` | `warning` | no | |
| `escalated` | `escalated` | `serious` | no | |
| `next` | `next · not started` | `neutral` | yes | |
| `not-started` | `not started` | `neutral` | yes | |
| `no-board` | `no board` | `neutral` | yes | |
| `abandoned` | `cancelled` | `critical` | no | |
| `not-planned` | `closed · not planned` | `neutral` | no | yes |
| `duplicate` | `closed · duplicate` | `neutral` | no | yes |
| `closed` | `closed, no merge of its own` | `neutral` | no | yes |

### The cumulative flow

The issues on the board, filed and landed, day by day (`flowModel`, `templates/work/board.html:1288-1300`, over
`flowItems`, `:1360`). It is the Group `flow` in the Tab Runs.

**The model.** Each Row is an item. An item is **closed** where the Row's `closed` is true or its status is
`abandoned`, `not-planned` or `duplicate`; a closed item is counted and not drawn. An item with no day in `created` is
counted as not filed. Its landing day is that of `landed.date`, only for a status of `landed`; a landing with no day, or
with one before the filing day, is counted and not drawn, the issue staying filed and open. The days are those on which
something was filed or landed, in order, each with what was filed and landed on it and the totals to its end. The
drawing runs from the first day to the later of the last and the day of `generated`, else of `asOf`.

**What is written.** With no Row, nothing. With no item drawn, one Text `flow/none`, `No issue on this board has a
recorded filing date: there is nothing to draw yet.`, followed, where there are notes, by a space, the notes joined by
`; ` and a full stop. Else:

| Element | Key | What |
|---|---|---|
| Text | `flow/lede` | `The issues on this board, filed and landed, day by day: the band between the two lines is the work still open.` |
| Group, canvas 640 by 196 | `flow/drawing` | the drawing |
| Legend | `flow/legend` | below |
| Text, `caption` | `flow/notes/unfiled`, `/undated`, `/early`, `/closed` | the notes, each where its count is over 0 |
| Text, `caption` | `flow/until` | `no projection: the lines stop at the board's date, 22 Oct 2026` |
| Disclosure | `flow/days` | every day as a list |

The notes (`:1333-1335`, `:1362`): `N issues with no recorded filing date, not drawn`; `N landings with no recorded
date, not drawn`; `N landings dated before the issue's filing, not drawn`; `N issues closed without landing
(cancelled, not planned, a duplicate, or a tracking issue closed with no merge of its own), not drawn`; each noun
singular for 1.

**The drawing** is in whole numbers. With `n` days from the first to the last drawn, day `i` counted from 0 and `m`
the most filed (1 or more): `x(i) = 32 + floor(522 (2i + 1) / (2n))`, `y(v) = 10 + floor(160 (m - v) / m)`; the right
end is 554 and the foot 170. Every Line stands `at` `{0, 0}` with its points in the canvas's own numbers. The elements,
in this order:

| Element | Key | Where |
|---|---|---|
| Line, `neutral` | `flow/grid/<v>` | from `{32, y(v)}` to `{554, y(v)}`, for `v` = 0, `g`, `2g`, up to `m`; `g` is the first of 1, 2, 5, 10, 20, 50, 100, 200 and 500 with `m / g` at most 4, else 1000 |
| Text, `caption` | `flow/grid/<v>/count` | `v`, at `{0, max(0, y(v) - 8)}` |
| Line, `neutral` | `flow/axis/<date>` | from `{x, 170}` to `{x, 174}`, at each labelled day |
| Text, `caption` | `flow/axis/<date>/name` | `22 Oct`, at `{max(0, x - 20), 176}` |
| Box, `neutral` | `flow/band/<date>` | from a day's `x` to the next recorded day's, or 554, between the filed line and the landed one; only where it is 1 or more wide and high |
| Line, `strong-neutral` | `flow/filed` | the step line of the filed total: from `{32, 170}` to 554, with a corner only where the total changes, at that day's `x` |
| Line, `plain` | `flow/landed` | the step line of the landed total, alike |
| Text, `label` | `flow/end/filed` | `opened N` at `{560, a}`, `a = max(0, y(filed) - 8)` |
| Text, `label` | `flow/end/landed` | `landed N` at `{560, b}`, `b = max(y(landed) - 8, a + 14)` |
| Text, `label` | `flow/end/open` | `open N` at `{560, b + 14}` |
| Box, `round`, 8 by 8 | `flow/point/<date>/filed`, `/landed` | centred on the line at that day, `strong-neutral` and `plain`, only where something was filed, or landed, that day; `subject` the day; `select` |

**The labelled days** (`:1316-1321`): every day where `n` is at most 10, else the Mondays where `n` is at most 76, else
the first days of the months; where that gives none, the first day. A day is labelled only where its `x` is 48 or more
past the last one labelled. The days are walked by the day, the week or the month, and after a month's label the walk
goes on from the first day whose `x` is far enough, so it never does more than the labels need.

**`flow/legend`** has no head: `opened`, a Line sample `strong-neutral`, `opened: the issues on this board, by the day
each was filed`; `landed`, a Line `plain`, `landed: by the day each landed`; `band`, a Box `neutral`, `the band between
the lines: issues on this board still open`; `point`, a round Box, `a point: a day something was filed or landed;
select it for that day's issues`.

**`flow/days`**, `Every point as a list (N days)` (`1 day`): a Row per day, `flow/days/<date>`, `text` `22 Oct 2026`,
`subject`, `select`, with the Cells `Filed` and `Landed`, of Chips (`flow/days/<date>/filed/<id>`), and `Open`, the
count open at the day's end. Its `select`, and a point's, is `day:<date>` then the keys of that day's issues, those
filed first, each once.

### The tab Run record: the landed runs side by side

The second Tab, `tab/record`, `text` `Run record`, holds this display and then [the runs on one
clock](#the-runs-on-one-clock). **It stands** where a Row of status `landed` has a `run`, or a Row with no `chain` has
a run with a visit (`templates/work/board.html:1815`).

**The entries** (`rrWorkEntries` and `rrModel`, `:1631-1650`, `:1577-1583`): the Rows of status `landed` with a `run`.
Each is grouped by its parent, the Row's `parent`, else the first roadmap entry without `spans` that lists it; a Row
with neither is in the group `none`. A run's time is `run.merged`, else its `landed.date`; a moment that is no stamp but
begins with a day counts as that day's first second in UTC, any other as no time. The runs of a group stand by their
time, those with none last, then by the Row's `order` (else its place among the Rows), then by number. The groups stand
by the time of their first run, those with none last, then in the order their first Rows stand in the data.

With no entry, only `record/missing` is written, where there is one. Else:

| Element | Key | What |
|---|---|---|
| Text | `record/lede` | `N landed runs, a Row each: grouped by the issue each is part of, in the order they landed.` (`1 landed run`) |
| Switch | `record/scale` | `text` `Timelines in hours on one scale`; off at first; `offChildren` the groups under `record/shares/`, `onChildren` the same under `record/hours/` |
| Text, `caption` | `record/note` | `Off: each Timeline at its full width, its mix compared. On: hours on one scale, the longest run setting the width.` |
| Group, `wrap` | `record/missing` | the Rows of status `landed` with a `board`, no `chain` and no `run`: a Text `record/missing/words`, `N landed runs with no run record in this board's data:`, and their Chips `record/missing/<id>` |
| Legend | `record/legend` | below |

A **group** is a Group `record/<scale>/group/<id>`, or `…/group/none`:

- its heading: a title line `…/title`, its Text `role` `heading`, the parent's title being the Row's, else the roadmap
  entry's, else that of an item of the board's own repository, else the group's (`groups[].title` by `issue`), else the
  label alone; for `none`, a Text `heading`, `Not part of a tracking issue`;
- where the parent has a parent of its own, another issue than itself, a Group `…/part-of`, `wrap`, of `part of` and
  its Chip;
- a Text `…/count`, `caption`, `N landed runs`;
- its Rows.

A **Row** `record/<scale>/<id>` has `text` `#61 <title>`, `subject`, `select` of its issue, and these Cells; the keys
are below the Row's:

| Cell | Holds |
|---|---|
| `Rows` | Text `rows/count`: `run.rows`, or `—` |
| `Landed` | Text `landed/day`: `landed.date`, else `run.merged`, as a time or as written; with neither, `not recorded` |
| `Timeline · active time` | with visits, off: a Timeline `timeline/bar`, a part per visit in the order of their starts, then ends: key `timeline/bar/<visit>`, `value` its whole seconds, 0 kept, `text` `<words> (<kind>): <span>` such as `Implementation (build): 42 min`, its tone; on: a Bar of the same parts and, where the run's time is less than the longest, one of tone `background`, `timeline/bar/rest`, for the difference. Then a Text `timeline/span`, the sum; then, where `run.untimed` is over 0, `timeline/untimed`, `N visits with no time recorded, not summed`. With no visit: Text `timeline/none`, `no step times recorded` |
| `As built` | a ShareBar `as-built/bar`, a part per state with a count, key `as-built/bar/<state>`, `value` the count, `text` `<n> <word>`, its tone; a Text `as-built/counts`, `5 ✓ · 6 +`. With none: Text `as-built/none`, `no Rows recorded` |
| `Quality Reviews · findings` | a SlotBar `reviews/bar`, `max` the most reviews of any run in view, a slot per review in order, key `reviews/bar/<pass>`, `text` `Quality Review <pass>: <word>`, the verdict's tone; a Text `reviews/<pass>`, `caption`, per review: `Quality Review <pass>: <findings line>`, `…: findings not recorded`, or, for a verdict of `none`, `…: no verdict recorded`; where more than one is counted, a Text `reviews/by-pass`, `findings, pass by pass: 3 → 5`, `?` for one not recorded. With no review: Text `reviews/none`, `no review recorded` |

A run's reviews are its `run.qa`, each read as [a Row's](#quality-reviews) with the Row's status; the Tab Runs reads
the Row's own `qa`. In the skill's fixtures the two differ, which is why both are read. A run's active time is the sum
of its visits' own lengths, `to` less `from`; `ms` and `activeMs` are not read.

**`record/legend`**, no head; an entry has a sample where the table gives one, and is written only for what was drawn:

| Entry | Sample | Text |
|---|---|---|
| `kind-<kind>`, per kind of work drawn, in the order `planning`, `build`, `checking`, `landing`, `other` | a Box per tone of the kind drawn, `work-<kind>-a` and `-b` | the kind |
| `timeline` | | `a Timeline: the run's timed step visits in order, each in its kind of work's colour at its step's shade, as on its issue board's Timeline Tile; its figure their sum` |
| `no-times` | | `"no step times recorded": the run's board records no times for its steps, so no bar is drawn` |
| `untimed` | | `"with no time recorded, not summed": visits its board records without both times, left out of the bar and its figure` |
| `as-built-<state>` | a Box in the state's tone, planned for `deferred` and `pending` | `<glyph> <word>: the run's Rows in that as-built state, counted under the ShareBar` |
| `verdict-<verdict>` | a Box in the verdict's tone, planned for `running` | `<glyph> <word>: <meaning>`, the meaning `a review recorded as running on a landed run: no verdict on record` for `none`, `the review running now` for `running`, else `a review's verdict, by its Quality Review number` |
| `unused`, where a run has fewer reviews than the most | a Box `neutral`, planned | `a review not used: the run had fewer passes than the most in view` |
| `switch` | | `the Switch: shares, each Timeline full width and its mix compared, or hours on one scale, the longest run setting the width` |
| `grouped` | | `the Rows grouped by the issue each run is part of, in the order they landed; never sorted by a figure` |

### The runs on one clock

The Group `clock` in the Tab Run record (`lanesItems`, `lanesModel`, `lanesPeak`, `lanesWindows`,
`templates/work/board.html:1688-1717`, `:1809-1811`).

**The runs.** Every Row with no `chain` that has a `run`, or is of status `landed` or `merged` with a `landed.date`.
A run's visits stand by start, then end. A run with no visit counts at `run.merged`, else, for a Row of status `landed`
or `merged`, at its `landed.date`; a moment that is no stamp but begins with a day counts as that day's noon in UTC, any
other as none; a run with neither is counted and not drawn. The runs stand by their start (the first visit's, or that
moment), then by the Rows' order.

**The most at once** is found by sweeping every visit of some length: at each moment the ends before the starts, a run
whose own visits overlap counted once; the peak is the first moment the count is highest.

**The windows:** `all`, `Whole record`, from the earliest start to the latest end; `days14`, `Last 14 days`, the 14
days up to the latest end, or the whole record where shorter; and, where two runs or more were ever active at once,
`most`, `Most at once (N, D Mon)`, from noon UTC of the day before the peak's UTC day to noon UTC of the day after. A
run is in a window where a visit of it touches the window, or, with no visit, its moment is in it.

**The pieces of a window.** The visits of its runs that touch it, cut to it, are sorted and joined where 90 minutes or
less part them; each stretch gets 15 minutes on either side, kept within the years 0000 to 9999
(`:1720-1731`). The pieces laid end to end are the window's clock, the same for every bar.

With no run to place, one Text alone, `clock/none`, `No run on this board has a step time or a landing date recorded:
there is nothing to put on the clock yet.`, followed, where runs were not drawn, by a space, their note and a full stop
(`:1771`, `:1813`). Else:

| Element | Key | What |
|---|---|---|
| Text | `clock/lede` | `Every run on one clock, a bar each, a segment per visit; where no run was active the clock is cut for every bar alike.` (`:1812`) |
| Group | `clock/windows` | a tablist: a Tab `clock/<window>` per window, `text` its label, each holding the four rows below |
| Group | `clock/<w>/axis` | where the window has a piece: a Bar `clock/<w>/axis/bar`, a part per piece, key `clock/<w>/axis/<start>`, `text` its number from 1, `value` its seconds, tone `neutral` and `strong-neutral` in turn; and a Disclosure `clock/<w>/axis/pieces`, `When each piece begins and ends (N pieces)` (`1 piece`), with a Row per piece, `clock/<w>/axis/pieces/<start>`, `text` its number, its Cells `From` and `To` as times |
| Row | `clock/<w>/<id>` | per run in the window: `text` `#47 <title>`, `subject`, `select` of its issue, the Cells `Active` and `On the clock` |
| Text, `caption` | `clock/<w>/outside` | `N runs outside this window` (`1 run`) |
| Legend | `clock/legend` | below |
| Text, `caption` | `clock/unplaced` | `N runs with no step times and no landing date, not drawn` |

The Cell `Active` holds `3 h 5 min active`, with ` so far` for a status of `building`, `planning`, `halted`,
`escalated` or `in-progress`, the sum of all the run's visits, whatever the window. The Cell `On the clock` holds a
Bar `…/on-the-clock/bar`, whose parts are the run's visits in the window and the blanks between them, so that every
Bar of the window has one total, the clock's length:

- a visit, cut to the window and placed on the clock: key `…/bar/<visit>`, `value` its seconds there, `text`
  `<words>: <span>` with the visit's whole span, such as `Implementation: 42 min`, its tone;
- a blank of tone `background` and no text: `…/bar/before` before the first, `…/bar/<visit>/after` after a visit;
  no blank of 0;
- where visits of one run overlap, the later begins where those before it end, with the value 0 where it lies wholly
  inside them.

A run with no visit has no Cell `Active`, and its `On the clock` holds the Text `landed D Mon · no step times
recorded`. It gives the clock no place, having no time of day to stand at.

**`clock/legend`**, no head: `kind-<kind>`, per kind of work drawn, a Box per tone drawn and the kind's name,
`planning`, `building`, `checking`, `landing`, `other` (`:1665`, `:1766-1768`); `segment`, `a segment: one visit to a
step, at its step's shade within its kind of work`; `blank`, `a blank stretch within a bar: no visit of that run
active; nothing is drawn there`; `cut`, where a window has two pieces or more, `the clock cut where no run was active,
for every bar alike`; `no-times`, where a run with no visit is drawn, `a run with no step times: its landing day
only`.

### The tab Blocking: what waits on an issue

The third Tab, `tab/blocking`, `text` `Blocking`. **It stands** where a Row without `spans` waits on an issue. The
reading is `graph`, `reach`, `model`, `isOpen` and `ranked` (`templates/work/board.html:1391-1407`, `:1466-1483`).

**The issues and the waits.** Every Row, its order its issue's number; and every issue that a Row without `spans` names
in `waitsOn` and that is no Row, its order its number, with 1,000,000 added for another repository's. Such an issue is
read from the first entry that names it. A Row waits on each issue its `waitsOn` names, once, itself left out. Issues
are compared by order, then by key (`<owner>/<name>#<n>`), by UTF-16 code units. `up[d]` is the issues that wait on
`d`, in that order.

**The reach of a centre `c`**, how far out each issue that waits on it stands, by its longest chain of waits:

1. `seen` is `c` and then every issue found breadth first over `up`, each in `up`'s order.
2. `c` stands at 0.
3. In rounds: every issue `x` of `seen`, in order, that has a distance `k` gives each issue `w` of `up[x]` other than
   `c` the distance `k + 1`, and `x` as the one it waits through, where `w` has no distance or a smaller one. A distance
   given counts at once, for the issues that follow in the same round.
4. The rounds end with the first that changes nothing. At most `|seen| + 1` rounds are made; where one more is due, the
   waits form a loop, the distances stand as they are, and the reach says so.

`K` is the largest distance and `n` the issues at 1 or more. The order of the rounds decides where an issue of a loop
stands, so it is the template's exactly.

**Open issues.** A Row whose `state` is not `CLOSED` and whose status is none of `landed`, `merged`, `abandoned`,
`not-planned` and `duplicate`; an issue with no Row whose entry's `state` is `OPEN` and whose `build` is none of
`clear`, `dropped` and `pre-built`. **The ranking** is the open issues with `n` over 0, by `n`, the most first, then
`K`, the longest first, then the issues' order.

**Words.** An issue's label is `#47`, or `example-lib#5` for another repository's; its full name `#47`, or
`<owner>/<name>#5`. Its state word is its Row's state shown, else `no board here · ` with the closed word (`closed`
where the reason gives none) for a `CLOSED` entry, or `open`. Its tone and state follow the template's class
(`:1462-1463`):

| Class | Who | Tone | State | The Legend's words |
|---|---|---|---|---|
| `st-landed` | status `landed`, `merged` | `good` | live | `landed, or merged and awaiting close` |
| `st-complete` | `complete` | `good` | live | `complete · not merged` |
| `st-work` | `building`, `planning`, `in-progress`, `halted`, `escalated` | `accent` | live | `at work: planning, building, in progress, or waiting on you` |
| `st-next` | `next` | `accent` | planned | `up next · not started` |
| `st-pending` | `not-started` | `neutral` | planned | `not started` |
| `st-closed` | `abandoned`, `not-planned`, `duplicate` | `neutral` | live | `closed without landing: cancelled, not planned or a duplicate` |
| `st-none` | `no-board`, and an issue with no Row | `neutral` | live | `no board: by its number only` |

**What is written.** With nothing ranked, two Texts alone: `waits/none`, `Nothing open on this board has anything
waiting on it.`, and `waits/none/why`, `caption`, `Every issue something here waits on has landed, merged or closed.`
(`:1489`). Else:

| Element | Key | What |
|---|---|---|
| Text | `waits/lede` | `The open issues something waits on, ranked by how many wait on each, directly or through others.` |
| Group, `grid` of 2 | `waits/board` | the two Groups below |
| Group | `waits/rank` | a Row per ranked issue |
| Group | `waits/on` | a tablist: a Tab per ranked issue, in the same order, so the first ranked shows first |
| Legend | `waits/legend` | below |
| Text, `caption` | `waits/roadmaps` | where a Row has `spans`: `a roadmap waits on all its units, and is not counted as waiting on them` (`:1482`) |

- **A ranking Row** `waits/rank/<id>`: `text` `#47 <title>`, or the full name for an issue with no Row; `subject`;
  `action` `showTab` of `waits/on/<id>`; Cells `State`, the state word, and `Waiting on it`, `3 issues waiting · the
  longest chain 2 waits` (`1 issue`, `1 wait`).
- **A Tab** `waits/on/<c>`, `text` the label of `c`, holds, with keys below its own:
  - `line`, a Group `wrap`: a Text `What waits on`, the Chip of `c`, a Text of its title where it has a Row, and a Text
    `3 issues · the longest chain 2 waits`;
  - `orbit`, an Orbit, `text` the label, `subject`, `select` of `c`, with one Group `orbit/<k>` per distance `k` that
    holds an issue, the nearest first, of Chips `orbit/<x>`, each its label, the class's tone and state, `subject`,
    `select` of the issue. Within a distance the Chips stand by the place of the one each waits through in the distance
    before (at distance 1 all wait through `c`), then by the issues' order, as the template lays them left to right
    (`:1428-1430`);
  - `list/<x>`, a Row per waiting issue, nearest first then the issues' order: `text` `#62 <title>` or the full name,
    the class's tone and state, `subject`, `select`, Cells `State` and `Waits`: `waits on #47 directly`, or `2 waits
    from #47`, then ` · via #62` where the one it waits through is not `c`;
  - `loop`, a Text `caption`, only where the reach met a loop: `the waits recorded form a loop: an issue in it stands
    as far out as the loop allowed, not by a longest chain`.
- **Arrows.** For each issue `x` at distance 2 or more, the Chip of the issue it waits through carries an `Arrow` to
  the Chip `orbit/<x>`. The first distance needs none.

**`waits/legend`**, no head: `centre`, a round Box `neutral`, `at the centre: the issue whose waits are drawn`; `rings`,
`round it: what waits on it that many waits away, by its longest chain of waits; nearer first`; then each class drawn in
any Tab, in the order of the table, a Box in its tone and state with its words.

The size of this Tab grows with the waiting pairs, some 650 bytes each: 28 pairs for a chain of eight issues, 496 for
one of thirty-two.

### The Context, the footer and the board's Legend

`footer` holds three elements (`templates/work/board.html:937-949`):

| Element | Key | What |
|---|---|---|
| Panel | `context` | `text` `Context`, holding a Group `context/cards`, a `grid` of 3, of the three Cards |
| Group, `wrap` | `footer/line` | Text `footer/line/words`, `Corresponds to`; CodeLabel `footer/line/file`, `docs/plans/board.json`, or `docs/plans/.live/board.json` on a live board, with `openFile` of that path |
| Text | `footer/authority` | `Code and the Markdown beside this board are authoritative on any conflict.` |

- **The Card `context/roadmap`**, `Roadmap`: a Group `…/count`, `wrap`, of a Text `3 items` (`1 item`) and a Text of
  `asOf`, a time or as written, where given; then per roadmap entry its title line `context/roadmap/<m>`, with
  `subject`, and per item a Group `context/roadmap/<m>/<id>`, `wrap`, of the item's Chip, a Text of its title with the
  board's action where it has a title, and a Text `caption` of its closed word, else its `state` in lower case. With no
  entry: a Text `…/none`, `No tracking issue is open.`
- **The Card `context/unscheduled`**, `Unscheduled issues`: `…/count` of `2 open` and `asOf`; then per issue a Group
  `context/unscheduled/<id>`, `wrap`, `subject`, of a Box in its system's tone, its Chip, a Text of its title and,
  where it has labels, a Text `caption` of them joined by ` · `. With none: a Text `…/none`, `Every open issue sits on
  a roadmap item.`
- **The Card `context/documents`**, `Plans and documents`: a Group `…/state-board`, `wrap`, of a Text `Repository state
  board`, with the repository board's action, and a Text `the repository as built`; a Group `…/readme` of
  `docs/plans/README.md`, with the readme's action, and `how to read an issue board`; then per Row with a `board`, a
  Group `context/documents/<id>`, `wrap`, `subject`, of its Chip, its title with the board's action and a Text `issue
  board`.

**The board's Legend**, `legends`, is one Legend `legend/systems`, `Systems`, of the colours the Rows and the Cards
drew. Its entries stand in the order of the tones, `system-1` to `system-12`, then `plain`, then `neutral`: a Box in the
tone and a Text of the names of the systems of that tone (`top`, else `name`), each once, in the order first drawn,
joined by `, `; for `neutral`, `no system colour`. A Row whose `systemArchived` is true gives no name. Where any Row's
is, an entry `legend/systems/archived` follows, a Box `neutral`: `⊟ archived, its system is archived: no longer
developed, no colour of its own` (`:936`). With no entry, no Legend.

### The inspector

One entry per selection key that stands on the board as a `subject`, in this order: the Rows, in the data's order; the
tree's issues with no Row, in the tree's order; the issues only Blocking names, in its order; the issues only the
Context names, in the order of its Cards; then the days, in order. Everything the board says of an issue is in its one
entry, where the template has one per display (`templates/work/board.html:1508-1511`, `:1609-1617`, `:1783-1788`).

An entry's `subject` is the issue's or the day's key, its `text` `#47 <title>` (the full name or the date where there is
no title), and its `children` the following, keys below `about/<id>/`, each only where it has something to say:

| Element | Key | What |
|---|---|---|
| Group, `wrap` | `title` | the title line |
| Group, `wrap` | `state` | the state Pill (for a bare issue its Pill or word; for an issue with no Row, the state word), the system's Label, and `part of` with the parent's Chip |
| Group, `wrap` | `landed` | for a run with a landing moment: `landed`, the moment, and `N Rows` (`1 Row`) where `run.rows` is given; for a `landed` one with none, `its landing day not recorded` |
| Text | `active` | for a run with visits: `3 h 5 min active over 11 timed visits (1 visit without times, not counted).`, ` so far` after `active` while it is open, the bracket only where `untimed` is over 0 |
| Timeline | `timeline` | the run's visits as parts, as in the record |
| Text | `kinds` | the time by kind of work, `planning 1 h (20 %), building 3 h (60 %)`, the names and order of the clock's Legend; the shares left out where the sum is 0 |
| Row per visit | `visits/<visit>` | `text` the visit's words, its tone; Cells `From` and `To` as times and `Time` as a span |
| ShareBar, Text | `as-built`, `as-built/counts` | as in the record; the Text `5 as planned · 6 amended` |
| SlotBar, Texts | `reviews`, `reviews/<pass>` | the run's reviews, `max` their count; a Text each, `Quality Review 1: <word>`, then ` · <findings line>` or ` · findings not recorded`, nothing for a `running` verdict |
| Text | `no-times` | for a run with no visit: `no step times recorded`; for a landed Row on the clock with no `run`: `No step times recorded on its board; it landed D Mon.` |
| Text | `waiting` | where the board records a wait of the issue either way: `Waiting on it: 3 issues, directly or through others; the longest chain 2 waits`, or `Waiting on it: nothing on this board` |
| Group | `waits-on` | where it waits on any: a Text `It waits on`, then per issue a title line with its state word |

A **day's entry**, subject `day:<date>`, `text` `22 Oct 2026`, has below `about/<date>/`: a Text `kicker`, `caption`,
`issues on this board · one day`; a Text `counts`, `1 filed · 2 landed; open on this board at the day's end: 3 of 9
filed by then.` (`:1346-1348`), a part left out where its count is 0; then, where any, a Text `filed`, `Filed that
day`, and a title line per issue (`filed/<id>`), and likewise `Landed that day` (`landed`, `landed/<id>`).

### What is left to a renderer, and what is left out

**Left to the renderer or the applications**, each with its place in the template:

| What | Template |
|---|---|
| The selection and what stays open, and what a browser keeps of them | `:878-879`, `:903-906` |
| The theme, and the Switch of it | the Theme in `templates/base.html` |
| The live following and its indicator, and sound | lines 955 to 1216 |
| The zone a time is shown in, and `times in your time zone` | `templates/base.html:113-119`, `templates/work/board.html:1768` |
| The drawing of a Pulse, sizes, spacing, and the places of a step's name inside a segment | `:1755-1758` |

**Left out**, since the data does not give it or a kind's code cannot read it:

- the Source Tab (follow-up F7) and the crumbs (`:910`);
- the line that names the live board on this machine, and the links to the newest boards and to the rendered copies of
  Markdown (`:823-834`, `:941`), which are read from files beside the board;
- the clock's hour marks, midnights and day names (`:1733-1747`), since an hour of the day depends on the reader's
  zone; each piece's start and end stand as times under the axis;
- the sliver a visit of no length keeps (`:1545-1550`);
- the line for a window of the clock with no run (`:1781`): each window is made from the time of a run, so it holds
  one;
- the two radii and the picked chain of Blocking (`:1415-1443`), and the ranking's selection beside its change of Tab,
  since an element carries one action;
- what is said only on hover: a run Row's `open in the inspector`, a visit's tooltip, the Switch's explanations; a
  dependency's `why` stands as a caption instead.

### The fixture boards

#### The three boards and their index

| Board | Its key, below `contract/fixtures/boards/` and again below `contract/fixtures/expected/` | `repo` | From |
|---|---|---|---|
| 1 | `example-owner/example-repo/docs/plans/board.json` | `example-owner/example-repo` | the skill's `verify/fixtures/work-board.json` |
| 2 | `example-owner/example-app/docs/plans/board.json` | `example-owner/example-app` | the skill's `verify/fixtures/work-board-live.json` |
| 3 | `other-owner/!.example-boards/docs/plans/board.json` | `other-owner/.example-boards` | made up |

`contract/fixtures/boards/index.json` gains three repositories in this order, each with its one board: `kind`
`work-board`; `title` the board's own, such as `example-repo · repository work board`; one document, its `key`, its
`revision` (the SHA-256 of the file's bytes) and its `file`; and `html`. The `file:` URLs are of the made-up machine
the contract's documents use: `file:///home/example/example-repo/docs/plans/board.json` and `…/docs/plans/index.html`.
Boards 2 and 3 are live copies, `live: true`, their URLs `board.json` and `index.html` below
`file:///home/example/example-app/docs/plans/.live/` and `file:///home/example/.example-boards/docs/plans/.live/`. A key
holds no `.live` segment, so a live copy's key is its repository's committed path, and board 2 stands in a repository of
its own.

A data document is written as the skill's files are, two-space JSON with a final line feed; `.gitattributes` keeps its
line ends the same on every checkout, so its revision is the same.

#### Boards 1 and 2: copies with every name and sentence made up

Field for field as the skill's two files: every key, number, state, date, time, order and `null` as it is there, and
every list as long. Only the strings in this table change, board 2's repository name `example-app` where board 1 has
`example-repo`.

| Place | Value |
|---|---|
| `repo` | `example-owner/example-repo`; `example-owner/example-app` |
| A dependency's `repo` | by its sense: `example-owner/example-lib` for the pre-built one; `outside-owner/example-tool` for the external one, whose `locality` becomes `external-outside-owner`; `other-owner/example-game` for the one with no locality |
| A dependency's `why` | a made-up sentence of the same sense |
| `systems[0..9]`, `slug` and `name` | `build` Build; `client-core` client core; `client-fixtures` client test fixtures; `client-addresses` address rules; `client-transport` transport; `client-cache` answer cache; `client-limits` request limits; `client-calls` call helpers; `feeds` feeds; `example-repo` example-repo (`example-app` in board 2) |
| `systems[].top` | `example-client` for the seven whose slug begins `client-`; else the system's name |
| `systems[].page` | where it is a path, that of the new slug; `docs/dashboards/index.html` as it is |
| Every Row's `system` and `systemName` | the slug and name of its new system; issue 55's `systemName`, the tops joined, `Build, example-client, feeds, example-repo` (`example-app`) |
| The titles of issue 55, its group and its roadmap entry | `Client: one way to call a service, with its address rules, its cache and its tests` |
| The titles of the other issues, in Rows and roadmap items | 61 `` Build: move the shared settings into an included `build-rules` build ``; 47 `Raise the floor to version 11 (#47)`; 62 `Client core`; 63 `Shared test fixtures`; 64 `Address rules`; 65 `Transport`; 66 `Answer cache`; 67 `Request limits`; 68 `Call helpers`; 69 `Feeds`; 70 `Client documentation`; 80 to 86 `Docs: an issue with no board that nothing refers to`, `Build: an issue with no board, with a branch`, `Build: an issue with no board, with an open pull request`, `Docs: an issue with no board, merged and awaiting close`, `Docs: an issue with no board, closed`, `Docs: an issue with no board, closed as not planned`, `Docs: an issue with no board, closed as a duplicate of another` |
| Folders and boards (`rows[].folder`, `board`, `groups[].board`, `roadmap[].board`) | `55-client/`, `55-client/61-build-rules/`, `55-client/47-version-floor/`, each `board` its folder's `dashboard.html`, with the same relative prefix as the file's own |
| The slugs of the chain's units (`chain.current[].slug`, `chain.next.slug`) | `version-floor`, `client-core` |
| `rows[].branch`, `tracker.branch` | `fix/81-example`, `docs/issue-82-example` |
| `rows[].detail`, `qa[].note`, `landed.version` | a made-up sentence or version of the same form: 61's `detail` keeps a `PR #74` and an abbreviated commit, `0a1b2c3`; 55's and 47's keep a `#47` |
| `landed.merge` | `0a1b2c3` |

A step's and a visit's own words (`Research`, `Quality Review 1`, `Correction`) stay, and so do the number of every
issue and pull request. Every string of the two files is read, and each name or sentence in it is one of these places.
That the copies are faithful is checked once, by a throwaway script that compares every path, type and value with the
skill's files and lists the strings that differ; what it found goes in `final-implementation.md`. No test can hold it,
since the skill's repository is not beside a checkout in continuous integration.

#### Board 3: what the two never show

A board of `other-owner/.example-boards`, live, made so that every field the reading takes stands in it (but
`links.repoBoard`, whose older name it carries), every state the tables hold is drawn by the three boards together, and
the cases below are seen. A field not named is left out, and a list not named is empty. A field given as `null` reads as
left out: it stands there so that the case that damages the data in every place reaches it.

**Top level:** `$comment` `A made-up board that holds the cases the other fixture boards do not.`; `schema`
`work-board/1`; `repo` `other-owner/.example-boards`; `generated` `2027-03-12T10:30:00+02:00`; `asOf`
`2027-03-12T08:15:00Z`; `tree` `{ "ref": "main", "sha": "0a1b2c3" }`; `live` `{ "worktrees": 1 }`; `links`
`{ "repoPage": "../../dashboards/index.html", "readme": "../README.md" }`.

| `systems[]`: `slug` | `name` | `top` | `slot` | `status` | Shows |
|---|---|---|---|---|---|
| `vault` | `Vault` | `Vault` | 1 | `built` | `system-1` |
| `vault-index` | `index` | `Vault` | 1 | `built` | a second name under one top |
| `reader` | `Reader` | `Reader` | 2 | `built` | `system-2` |
| `old-importer` | `Old importer` | `Old importer` | 3 | `archived` | `neutral`, and the archived entry |
| `tools` | `Internal Tooling` | `Internal Tooling` | 0 | `built` | `plain` |
| `site` | `Site` | `Site` | 14 | `built` | a slot out of range, `neutral` |

`groups`: `{ "key": "10", "issue": 10, "title": "Vault: keep every record once" }` and `{ "key": "other", "title":
"Everything else, by age" }`.

`roadmap[0]`: `issue` 10, `title` `Vault: keep every record once`, `state` `OPEN`, `stateReason` `null`, and these
`items`, in this order:

| `issue` | `repo` | `title` | `state` | `stateReason` |
|---|---|---|---|---|
| 11 to 16 | | their Rows' titles | `OPEN`; `CLOSED` for 11 and 16 | `COMPLETED` for 11, `NOT_PLANNED` for 16 |
| 32 | | `Document the vault` | `OPEN` | |
| 33 | | `A second index` | `CLOSED` | `NOT_PLANNED` |
| 34 | | `Name the record's parts` | `CLOSED` | `COMPLETED` |
| 5 | `other-owner/example-lib` | `Give the record a checksum` | `OPEN` | |

`roadmap[1]`: `issue` 20, `title` `Reader: read from two places`, `state` `OPEN`, `spans` `repositories`, `items`
`{ "issue": 12, "title": "Vault: the index", "state": "OPEN" }` and `{ "issue": 7, "repo": "other-owner/example-app",
"title": "Read a second source", "state": "OPEN" }`.

`unscheduled`: `{ "issue": 40, "title": "Reader: an empty page for a missing record", "labels": ["bug", "good first
issue"], "system": "reader" }` and `{ "issue": 41, "title": "Site: a page of examples" }`.

**The Rows**, in the data's order, which is their `order`, 1 to 21. Each has `issue`, `title`, `status`, `state`
(`OPEN`, or `CLOSED` for 11, 16, 18, 25 to 28 and 30), `group` and `order`; its `system` and that system's `systemName`
(none for 17); and `created` (none for 24). `group` is `10` for 10 to 16 and 30, else `other`; `parent` is 10 for 11 to
16. The other fields:

| Row | `status`, `system`, `created`; title | Other fields | Shows |
|---|---|---|---|
| 10 | `building`, `vault`, `2027-01-20`; `Vault: keep every record once` | `board` `../10-vault/dashboard.html`, `folder` `10-vault`, `branch` `feat/issue-10-vault`, `chain` (below), `reconciliation` `{ "state": "partial", "landed": 1, "total": 6 }`, `blocks` 20 (`OPEN`, `hold` `blocks`) | a tracking issue with units, two at work and one up next |
| 11 | `landed`, `vault-index`, `2027-01-22`; `Vault: the record's form` | `board` `../10-vault/11-record-form/dashboard.html`, `folder` `10-vault/11-record-form`, `landed` `{ "pr": 51, "version": "0.2.0", "date": "2027-02-26T15:40:00Z", "into": "feat/issue-10-vault" }`, `reconciliation` `{ "state": "as-built" }`, `blocks` 12 (`OPEN`) and `other-owner/example-app` 6 (`CLOSED`, `COMPLETED`), neither with a `hold`, `qa` and `qaMax` 3 (below), `run` (below) | landed into the tracking branch; every as-built state; findings; a hold read from the Row's own state, and a blocked issue of another repository |
| 12 | `building`, `vault-index`, `2027-01-25`; `Vault: the index` | `active` `true`, `step` `remediation`, `board` `view/10-vault/12-index/dashboard.html`, `folder` `10-vault/12-index`, `branch` `feat/issue-12-index`, `tracker` `{ "pr": { "number": 52, "state": "OPEN" } }`, `detail`, `qa`, `qaMax` 3, `waitsOn`, `blocks` 14 (`OPEN`), `run` (below) | at a Resolution; a `detail` with every kind of piece |
| 13 | `halted`, `vault`, `2027-01-25`; `Vault: writing` | `step` `halted`, `board` `../10-vault/13-writing/dashboard.html`, `folder` `10-vault/13-writing`, `detail` `Waiting on you: which of two record orders to keep.`, `qa` 1 `changes-requested`, `route` `on-the-spot`, `inPlace` `fixing`; `waitsOn` 12 (`OPEN`, `blocking`, `local-repository`); `run` (below) | a held Ring; fixing in place |
| 14 | `next`, `old-importer`, `2027-01-25`; `Vault: compaction` | `systemArchived` `true`, `blockedBy` `[{ "issue": 12, "repo": null }, { "unit": 5, "slug": null }]`, `waitsOn` 12 (`OPEN`, `blocking`, no `locality`) | up next and blocked; a locality read from the repository |
| 15 | `escalated`, `site`, `2027-01-28`; `Vault: export` | `step` `escalated`, `board` `file:///home/example/.example-boards/docs/plans/10-vault/15-export/dashboard.html`, `folder` `10-vault/15-export` | a `file:` board |
| 16 | `abandoned`, `old-importer`, `2027-01-28`; `Vault: the old importer's format` | `systemArchived` `true`, `step` `cancelled`, `board` `../10-vault/16-old-format/dashboard.html`, `qa` 1 `running`; `run` (below) | a review left running; a run older than 14 days |
| 30 | `landed`, `vault`, `2027-02-04`; `Vault: a checksum for the record` | no `parent`; `folder` `10-vault/11-record-form/30-record-checksum`, `board` `../10-vault/11-record-form/30-record-checksum/dashboard.html`, `landed` `{ "pr": 60, "date": "2027-02-18T09:00:00Z" }` | nested by its folder, the third level |
| 17 | `planning`, none, `2027-03-01`; `Fix: a record read twice` | `active` `true`, `step` `plan`, `fixOf` 11, `folder` `10-vault/11-record-form/17-read-twice`, `board` `../17-read-twice/dashboard.html` | a fix, not nested; no system |
| 18 | `landed`, `reader`, `2027-01-19`; `Reader: a first cache, replaced` | `closed` `true`, `landed` `{ "date": "2027-02-05" }`, `reconciliation` `{ "state": "as-built" }`, `chain` `{ "total": 2, "landed": 2, "done": true, "closed": true, "units": [{ "n": 1, "issue": 35, "name": "The cache", "state": "done" }, { "n": 2, "issue": 36, "repo": "other-owner/example-lib", "name": "Its limits", "state": "done" }] }` | a tracking issue closed with no merge of its own |
| 19 | `paused`, `reader`, `2027-02-01`; `Reader: paging` | `tracker` `{ "branch": null, "pr": null }` | a status the board does not know |
| 20 | `planning`, `reader`, `2027-02-01`; `Reader: read from two places` | `spans` `repositories`, `chain` `{ "total": 0, "landed": 0, "planned": true }`, `reconciliation` `{ "state": "planned" }`, `waitsOn` 12 (`OPEN`, `blocking`) and `other-owner/example-app` 7 (`OPEN`, `blocking`) | a roadmap |
| 21 | `building`, `reader`, `2027-02-02`; `Reader: a queue of requests` | `step` `qa`, `qaMax` 2, `waitsOn` 22 and 42 (each `OPEN`, `blocking`) | a review appended as running; a loop of waits and what it waits on |
| 22 | `in-progress`, `reader`, `2027-02-02`; `Reader: retries` | `tracker` `{ "branch": "feat/issue-22-retries" }`, `waitsOn` 23 (`OPEN`, `blocking`), `run` `{ "untimed": 1 }` | the loop; a run that cannot be placed |
| 23 | `not-started`, `reader`, `2027-02-02`; `Reader: a time limit` | `waitsOn` 21 (`OPEN`, `blocking`) | the loop |
| 24 | `merged`, `reader`, none; `Reader: its error words` | `tracker` `{ "pr": { "number": 57, "state": "MERGED" } }`, `waitsOn` 21 (`OPEN`, `blocking`) | a fourth issue that waits on the loop; no filing day |
| 25 | `landed`, `reader`, `2027-02-03`; `Reader: one record per page` | `landed` `{ "pr": 55 }` | landed with no date |
| 26 | `landed`, `tools`, `2027-02-20`; `Tools: a check of the vault's files` | `landed` `{ "date": "2027-02-10" }` | landed before it was filed |
| 27 | `landed`, `site`, `2027-01-21`; `Site: the first page` | `board` `https://example.com/27/dashboard.html`, `run` `{ "untimed": 3, "merged": "2027-02-01T10:00:00Z" }` | a run with no visit; a board with no action |
| 28 | `landed`, `reader`, `2027-01-21`; `Reader: a page for a record` | `board` `../28-Reader-page/dashboard.html`, `folder` `28-Reader-page`, `landed` `{ "pr": 58, "date": "2027-02-12" }` | landed with a board and no run; a board that makes no key |
| 29 | `complete`, `reader`, `2027-02-08`; `Reader: the second source` | `waitsOn` (below), `blocks` 20 (`OPEN`, `hold` `enables`) | every other dependency case |

Row 10's `chain`: `total` 6, `landed` 1, `dropped` 1, `deferred` 1, `left` 1;

- `units`: `{ n: 1, issue: 11, name: "The record's form", state: "done" }`, `{ n: 2, issue: 12, name: "The index",
  state: "current" }`, `{ n: 3, issue: 13, name: "Writing", state: "current" }`, `{ n: 4, issue: 14, name:
  "Compaction", state: "todo" }`, `{ n: 5, name: "Export", slug: "export", state: "todo" }` and `{ n: 6, slug:
  "import-again", state: "todo" }`;
- `current`: `{ issue: 12, repo: null, slug: "index", step: "remediation", route: "re-plan-then-remediation" }` and
  `{ issue: 13, slug: "writing", step: "halted" }`;
- `next`: `{ issue: 14, repo: null, slug: "compaction", blockedBy: [{ issue: 12, repo: null }, { unit: 5, slug:
  "export" }] }`.

Row 11's `qa`: `{ pass: 1, verdict: "changes-requested", route: "on-the-spot", inPlace: "fixed", findings:
{ documentation: 1, code: 2, "build script": 1 }, severity: { minor: 3, other: 1, security: 0 } }` and `{ pass: 2,
verdict: "approved", findings: { code: 0 } }`. Its `run`: `rows` 14, `untimed` 0, `merged` `2027-02-26T15:40:00Z`,
`qa` the same two, but `inPlace` `null` on the first, `asBuilt` `{ "as-planned": 3, "amended": 1, "deviated": 1,
"dropped": 1, "landed": 1, "complete": 1, "partially-built": 1, "in-progress": 1, "deferred": 1, "pending": 1,
"reworked": 2 }`, and these visits:

| `step`, `label` | `family`, `shade` | `from` | `to` |
|---|---|---|---|
| `plan`, `Plan` | `planning`, 0 | `2027-02-24T22:10:00Z` | `2027-02-25T00:20:00Z` |
| `implementation`, `Implementation` | `build`, 50 | `2027-02-26T09:00:00Z` | `2027-02-26T12:00:00Z` |
| `qa`, `Quality Review 1` | `checking`, 0 | `2027-02-26T12:00:00Z` | `2027-02-26T13:00:00Z` |
| `landing`, `Landing` | `landing`, 100 | `2027-02-26T15:00:00Z` | `2027-02-26T15:00:00Z` |
| `tidy`, `Tidying` | `housekeeping`, none | `2027-02-26T15:00:00Z` | `2027-02-26T15:40:00Z` |

Row 12's other fields: `detail` `` Resolution of the findings in `index.rebuild()`, after PR #52; the key form follows
#11 and other-owner/example-lib#5. ``; `qa` `[{ pass: 1, verdict: "changes-requested", route:
"re-plan-then-remediation" }]`; `waitsOn` `{ issue: 11, state: "CLOSED", stateReason: "COMPLETED", build: "clear",
locality: "local-repository" }`, `{ issue: 5, repo: "other-owner/example-lib", state: "OPEN", build: "blocking",
locality: "local-organization" }` and `{ issue: 3, repo: "parent-owner/example-base", state: "OPEN", build:
"blocking", locality: "local-parent-org" }`; `run` `rows` 5, `untimed` 1, `asBuilt` `{ "in-progress": 2, "pending":
3 }`, `qa` as the Row's, and the visits `plan` (`planning`, 0) `2027-02-25T09:00:00Z` to `11:00:00Z`;
`implementation` (`build`, 50) `2027-02-26T09:30:00Z` to `11:00:00Z`; `qa`, `Quality Review 1` (`checking`, 0)
`2027-03-12T07:00:00Z` to `07:40:00Z`; `remediation`, `Resolution` (`build`, 100) `07:40:00Z` to `08:00:00Z` that day.
Each visit has its `label`.

Row 13's `run`: `rows` 4, `untimed` 0, `asBuilt` `{ "in-progress": 4 }`, `qa` `[{ pass: 1, verdict:
"changes-requested", route: "on-the-spot" }]` and one visit, `implementation`, `Implementation` (`build`, 50),
`2027-02-26T10:00:00Z` to `10:30:00Z`. Row 16's: `rows` 2, `asBuilt` `{ "dropped": 2 }`, `qa` `[{ pass: 1, verdict:
"running" }]` and one visit, `implementation` (`build`, 50), `2027-01-29T10:00:00Z` to `11:00:00Z`.

Row 29's `waitsOn`:

| `issue`, `repo` | `state`, `stateReason` | `build`, `locality` | Also | Shows |
|---|---|---|---|---|
| 8, `outside-owner/example-tool` | `CLOSED`, `NOT_PLANNED` | `dropped`, `external-outside-owner` | `why` `the tool's authors closed the request: the reader works without it` | external, dropped, a reason |
| 9 | `CLOSED`, `DUPLICATE` | `clear`, `local-repository` | `via` `#11` | a duplicate's state |
| 2, `other-owner/example-lib` | `CLOSED`, `COMPLETED` | `pre-built`, `local-organization` | | a closed word beside a Pill |
| 4, `other-owner/example-game` | `OPEN` | `blocking`, `null` | | a build state alone |
| 6, `parent-owner/example-base` | `OPEN` | none, `local-parent-org` | | a locality alone |

**What board 3 must show**, which its expected document is read against:

- Tiles: 21 Rows and `2 tracking issues`; 2 active; 1 waiting on you; 6 landed, with `1 more complete, not merged ·
  1 merged, awaiting close · 1 closed with no merge of its own, not counted`; up next #14; 2 not started, `1 unit of a
  tracking issue · 1 other issue, from the tracker`.
- The tree: #10 first, with its six units with Rows, then #32, #33, #34 and `example-lib#5`, #16 before #32; #30
  under #11; then `Everything else, by age` and #17 to #29. #10's Disclosure is open and reads `10 sub-issues · 1 at
  work · 2 waiting on you · 1 up next · 1 landed`; #11's is closed and reads `1 sub-issue · 1 landed`.
- The flow: 52 days, the Mondays labelled from `25 Jan`; `opened 18`, `landed 3`, `open 15`; `Every point as a list
  (15 days)`; the four notes for 1 unfiled, 2 undated, 1 early and 2 closed.
- The record: the group `none` with #27 first, then #10's with #11; `2 landed runs with no run record in this board's
  data:` #30, then #28.
- The clock: `Whole record`, `Last 14 days`, `Most at once (3, 26 Feb)`, of 6, 3 and 2 pieces; 8 runs, in the order 16,
  27, 26, 28, 30, 11, 12, 13; 5 outside each of the two short windows; `1 run with no step times and no landing date,
  not drawn`; #11 `6 h 50 min active`, #12 `4 h 30 min active so far`.
- Blocking: ranked `#42`, `#23`, `#21`, `#22`, `example-base#3`, `example-lib#5`, `#12`, `example-game#4`,
  `example-base#6`; on #42, whose waits the loop is part of, #23 and #24 at 17 waits, #22 at 18 and #21 at 19, `4 issues
  · the longest chain 19 waits`; the loop's caption there alone; the roadmap's caption.
- The Context: `2 items`, `2 open`; and the inspector's entries for #40, #41 and `other-owner/example-app#7`, which
  only the Context names.

On boards 1 and 2 the reading compares each display with the skill's HTML board of the same data, and on board 2 sees
the flow's none line, since it has no filing day.

### The expected documents

`contract/fixtures/expected/<key>`, one per board: what the kind makes of its data, as JSON of two-space indent with a
final line feed, the fields of each object in the order the constructors give them, `kind` first in an element, a mark,
an action and a placement. A module no set runs, `dashboards-js/test/gating/boards/write-expected.js`, writes them: from
`dashboards-js/`, `node test/gating/boards/write-expected.js` prints each path, its size and whether its bytes changed.
It is run twice, and the second run must change none ([Risks](#risks--edge-cases)).

Each is then drawn by `node bin/dashboards.js preview <document> --out <page>` and **read through in a browser before
it is committed**, Tab by Tab, both sides of the Switch and every Tab of a tablist, against the tables of this plan,
and beside the skill's HTML board of the same data where there is one. What was read, what it corrected and each
file's size go in `final-implementation.md`. The reading checks that:

- the header, its facts and its six Tiles hold the figures of the data, and the two ShareBars their parts;
- the tree nests and orders the issues as the sub-issue chain, each Row's six Cells hold their words, glyphs and tones,
  and the Legends list exactly what is drawn;
- the flow's lines, band, labels and points stand where their counts say;
- the record's Timelines, As built bars and SlotBars match each run, on both scales;
- each window of the clock holds its runs, the pieces of its axis and each Bar of one length;
- Blocking ranks as the data's waits say, each Tab's Orbit and list agree, and the Arrows point outward;
- the Context's Cards, the footer and the board's Legend hold their words;
- every inspector entry says what the displays say of its issue.

An expected document is therefore the definition's output, read by a person: the tests hold that it does not change
unseen, and the component tests hold each part against values written by hand.

### Error handling and logging

- A fault of the data is a `failure` with rule problems; nothing of the kind's code throws for any JSON value.
- A constructor throws a `TypeError` for a field that breaks its form; every value of the data is checked before it
  reaches one, so such a throw is a defect of the kind, which the damaging test holds off.
- `success` and `failure` are the only outcomes; a caller of the registry unwraps them.
- The code logs nothing: it is pure, and its caller has the outcome.

### The tests

The tests stand in the package's sets as
[R-12](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md) defines them, one component
file per module at its path below `src/`. Each case is a sentence in the package's style; [the Test plan](#test-plan)
gives each with what it gives and what it expects. **gating** holds the guard of the pure folders over `src/boards/`,
the fixture boards as the contract holds them, and every state the tables hold; **component** holds each module against
values written by hand; **deterministic** holds that the same data makes the same tree, the expected document;
**nonfunctional** holds damaged data and large boards. **integration** has none, since the kind reads no file and calls
nothing outside the package; **e2e** has none, since the command is unchanged and its own cases stand.

### The README, the CHANGELOG and CONTRIBUTING.md

`README.md`, four edits:

1. In **Status**, the sentence that begins `` `dashboards-js` is at `` and ends `continuous integration exist.`
   becomes:

   > `dashboards-js` is at `0.1.0-SNAPSHOT` and holds the Elements, Board kinds and Preview systems, the `preview`
   > command and one kind of board, the repository work board: its test sets, its type check and its continuous
   > integration exist.

2. In **The modules**, module 1's state becomes `Elements, Board kinds and Preview built; one kind of board, the
   repository work board`.
3. In **What `dashboards-js` holds**, the words "shipped as `boardKinds` with no kind" become "shipped as
   `boardKinds` with one kind, the repository work board". The example below them stands as it is: it adds its kind to
   the empty registry.
4. After **Looking at a document**, a section:

   ````markdown
   ## The repository work board

   The kind `work-board` reads a repository work board's data file, `board.json` (schema `work-board/1`), and makes its
   `board-elements/1` document: the header and its Tiles, the runs as the tree of their sub-issue chain with the
   cumulative flow, the landed runs side by side, the runs on one clock, what waits on an issue, the Context and an
   inspector entry for each issue. From `dashboards-js/`, this module runs as written:

   ```js
   import { readFileSync } from "node:fs";
   import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";

   const file = "../contract/fixtures/boards/example-owner/example-repo/docs/plans/board.json";
   const data = JSON.parse(readFileSync(file, "utf8"));
   const outcome = boardKindOfDocument(boardKinds, data)?.makeTree([data]);
   if (outcome?.success) {
     console.log(outcome.value.tabs?.map((tab) => tab.text)); // [ 'Runs', 'Run record', 'Blocking' ]
   } else {
     console.log(outcome?.problems ?? "no kind of board reads this document");
   }
   ```

   The same tree stands as a file, at the same path under `contract/fixtures/expected/`, and
   [the preview](#looking-at-a-document) draws it.

   A kind's code is pure and reads no file: what it is given is the parsed document, and what it gives is the tree, or
   every problem of the data, each by its rule and its place.
   ````

`CHANGELOG.md`, under `[Unreleased]`, `Added`, one entry:

> - The first kind of board in `dashboards-js`, the repository work board, registered in `boardKinds`: it reads
>   `work-board/1`, checks it, and makes its `board-elements/1` document, the same for the same data wherever it runs.
>   The contract gains three fixture boards, their index's entries and their expected documents: the dashboards skill's
>   two, copied with every name and sentence made up, and a third for what those never show. The tests that list the
>   expected documents now find them in their folders.

`CONTRIBUTING.md`:

- in **Coding rules for `dashboards-js`**, the bullet on pure code names `src/boards/` beside `src/elements/`,
  `src/kinds/` and `src/preview/`;
- a new bullet: `A kind of board stands in src/boards/<kind>/ and is added to the registry in src/kinds/shipped.js; what
  two kinds share stands in src/boards/. A kind checks every value of its data before a constructor sees it, returns a
  data fault as a rule problem and throws for none.`;
- a new bullet: `The tests of the fixture boards read them once, in test/gating/boards/support.js. An expected document
  is written by node test/gating/boards/write-expected.js, run from dashboards-js/, then drawn with the preview and read
  through in a browser before it is committed.`;
- the bullet on the contract's tests names `listJsonBelow` for the documents that stand in folders.

`contract/README.md`, three edits:

1. In the folder table, the cell beside `fixtures/` becomes:

   > the documents every module is tested against: valid, invalid and newer documents for each schema, and the fixture
   > boards, in `boards/`, with each one's expected document, in `expected/`

2. The bullet that says the fixture boards' index lists no board becomes:

   > The fixture boards' index, [`fixtures/boards/index.json`](../../../../contract/fixtures/boards/index.json), names
   > each fixture board's data documents, which stand under their keys beside it with their revisions. Each board has
   > one expected `board-elements/1` document under `fixtures/expected/`, at the key of its first data document, the one
   > that names the board, held as a valid document is.

   There the link's address is `fixtures/boards/index.json`, as the file stands beside it.
3. The bullet on the key gains: "The pieces of one sentence that have no identity of their own, such as those of a text
   with code and references in it, are numbered from 1 under the sentence's key."

No schema changes, so nothing of the contract's version does.

The header comments of `src/index.js` (lines 6 to 8, the registry `an immutable value the package ships with no kind`
becomes `with one kind, the repository work board`) and `src/kinds/shipped.js` change with the code.

**Words.** The names that the first paragraph of [the design's section 6](../architecture.md#6-system-inventory) gives
its concepts are not yet in the organization's boards document, so no committed text uses them: the README, the
CHANGELOG, `CONTRIBUTING.md`, `contract/README.md`, comments, test titles and data say `expected board-elements/1
document`, `the kind's code` and `the fixture boards' index`. A schema's id and a folder that bears it, such as
`board-index/1`, are code.

### Public surface

| Surface | Open or closed | Tier |
|---|---|---|
| `boardKinds` holding the work board, `id` `work-board`, `schemas` `["work-board/1"]` | Open: the registry takes further kinds | Experimental, as [the design's section 9](../architecture.md#9-extension-and-stability) has the registry, at module 1's first release too |
| The tree's keys, its words and its arrangement | Closed: a consumer draws it and does not read its keys' forms | Experimental, with the contract |
| The problems' rule ids (`data-document`, `field-required`, `field-type`, `field-form`, `entry-once`, `tree-depth`) | Closed set; a later rule is added beside them | Experimental |
| The three fixture boards and their expected documents | Data the modules are held to | Experimental, with the contract |
| `src/boards/` | Internal | Not reachable through the package's name |

No export is added to `src/index.js`. The place `{ prefix, repo, boardOf }` and the builders of `src/boards/` are for
the package's own later kinds; they are internal.

### Stages

(Rows `data-read`, `board-made`, `names-ported`, `kind-registered`, `fixture-boards`, `tests`, `documents`.) Each work
stage carries its modules with their tests and leaves the type check passing. S1 to S5 build on each other in order, and
all of them land in one change.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Shared parts | What every board's code shares: the reading of data, days, words, names, links, prose and the elements every display repeats | work | reading: Checked reading; calendar: Days and times; words: Words and names; links: Links and prose; parts: Shared elements |
| S2 | The data read | A repository work board's data checked into a model, and the state words and the issue tree derived from it | work | read: The data read; states: The states; forest: The issue tree |
| S3 | The first Tab | The header, the Tiles, the tree of runs with its Rows, and the cumulative flow | work | header: Header and Tiles; rows: Rows; runs: The tree and its Legends; flow: The flow |
| S4 | The other displays | The landed runs, the runs on one clock, what waits on an issue, the Context and the inspector | work | record: The landed runs; clock: The clock; waits: Blocking; context: Context and footer; inspector: The inspector |
| S5 | The kind | The kind of board made from the parts, registered, and held pure | work | kind: The kind; registry: Registered; guard: The pure folder |
| S6 | The fixture boards | Three fixture boards, their index and their expected documents, read through in the preview | work | boards: The data; expected: The expected documents; reading: Read through; held: Held by the tests; preview: Drawn by the preview's tests |
| S7 | The documents | What the unit adds, said where a reader looks for it | work | readme: The README; changelog: The CHANGELOG; contributing: CONTRIBUTING.md; contract: The contract's README; notes: Notes in the earlier documents |
| S8 | The checks | The whole change shown to hold | check | clean: A clean copy; planted: Each case seen failing once; copies: The copies compared; boards: The boards at hand; measures: Sizes and times; diff: What must not change; links: Scans and links |

#### S1 — Shared parts

Rows: `names-ported`, `board-made`.

`reading`: `boards/reading.js`, `component/boards/reading.test.js`. `calendar`: `boards/calendar.js`,
`component/boards/calendar.test.js`, `deterministic/boards/calendar.test.js`. `words`: `boards/words.js`,
`boards/names.js` and their component tests. `links`: `boards/links.js`, `boards/prose.js` and their component tests.
`parts`: `boards/parts.js`, `component/boards/parts.test.js`.

#### S2 — The data read

Rows: `data-read`, `names-ported`.

`read`: `work-board/types.js`, `work-board/read.js`, its component test. `states`: `work-board/states.js`, its
component test. `forest`: `work-board/forest.js`, its component test.

#### S3 — The first Tab

Rows: `board-made`.

`header`: `work-board/header.js`, its test. `rows`: `work-board/row.js`, its test. `runs`: `work-board/runs.js`, its
test. `flow`: `work-board/flow.js`, its test.

#### S4 — The other displays

Rows: `board-made`.

`record`: `work-board/run.js`, `work-board/record.js`, their tests. `clock`: `work-board/clock.js`, its test. `waits`:
`work-board/waits.js`, its test. `context`: `work-board/context.js`, its test. `inspector`: `work-board/inspector.js`,
its test.

#### S5 — The kind

Rows: `kind-registered`.

`kind`: `work-board/kind.js`, its component test. `registry`: `kinds/shipped.js`, `component/kinds/shipped.test.js`,
the header of `index.js`. `guard`: `gating/src.test.js`.

#### S6 — The fixture boards

Rows: `fixture-boards`, `tests`.

`boards`: the three data documents under `contract/fixtures/boards/` and `index.json`. `expected`:
`gating/boards/write-expected.js`, `gating/boards/support.js`, the three expected documents, written twice with the same
bytes. `reading`: the [read-through](#the-expected-documents). `held`: `gating/contract/support.js`,
`gating/index.test.js` and `gating/elements/validate.test.js`, which list the expected documents, and
`boards/work-board/kind.test.js` of the gating, deterministic and nonfunctional sets. `preview`:
`gating/preview/support.js`, with the time the preview's tests take before and after ([Risks](#risks--edge-cases)).

#### S7 — The documents

Rows: `documents`.

`readme`, `changelog`, `contributing` and `contract`: the words of [The README, the CHANGELOG and
CONTRIBUTING.md](#the-readme-the-changelog-and-contributingmd). `notes`: the edits of [Documentation
impact](#documentation-impact), made when the build is recorded, with `final-implementation.md` and `consequences.md`.

#### S8 — The checks

Rows: none; it checks all.

`clean`: from a clean copy, `npm ci`, then the [Runs](#runs). `planted`: [each case seen
failing](#each-case-seen-failing-once). `copies`: the comparison of the two copies with the skill's files. `boards`: the
kind over every `work-board/1` file of the checkouts beside this one, this repository's own among them, by a throwaway
script; each makes a tree that `validate` accepts, and `final-implementation.md` records how many there were and which
field, if any, the reading was widened for, and names no other repository. `measures`:
each expected document's size, the time of the preview's tests before and after, and the large boards' times. `diff`:
`git diff --stat` for the files that must not change. `links`: the wording scan over every file the change writes, with
each of its lists, and a word search of those files, case ignored, for the names that the design's section 6 gives its
concepts, each finding nothing; and every link and anchor. Continuous integration runs on the change's pull request and
is read there; it is no step of a stage.

## File-by-file changes

Every source file opens with a comment that says what the module is and what it guarantees (level 1 of
[R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)); longer files are
grouped with `//region`; each regular expression carries `//language=RegExp` and, above it, the reading of its parts;
every exported function and typedef has JSDoc with `@param`, `@returns` and `@throws` where they apply. A relative
import carries its `.js` extension. A field of a typedef is `readonly`, a list `readonly T[]`, an optional field `?:`
and never `| undefined`. Every returned object and list is frozen or built by a constructor, and every exported table
is frozen. Every function is pure and keeps nothing between calls; none takes or gives a `Result` but `readWorkBoard`
and the kind's `makeTree`, which give an `Outcome`, and none throws for a value of the data. A `problems` list that a
reader is given is the one mutable argument, local to one call of `readWorkBoard`. Paths are under `dashboards-js/`
unless they begin otherwise. No file logs.

In the signatures, `Element` is `import("../elements/types.js").BoardElement`, `Tone` the contract's tone, `Action` and
`Mark` the unions of `types.js`, and `Path` is `readonly (string | number)[]`.

### `src/boards/reading.js`

```js
/** @typedef {{ readonly rule: string; readonly path: Path; readonly message: string }} Gathered */
/** @template T @typedef {(value: unknown, path: Path, found: Gathered[]) => T | undefined} Reader */

/** @returns {boolean}  false for undefined, null and a string of white space alone */
export function present(value);
/** @type {Reader<string>} */ export function readText(value, path, found);
/** @type {Reader<boolean>} */ export function readFlag(value, path, found);
/** @returns {Reader<number>}  a safe integer of least or more */
export function countFrom(least);
/** @returns {Reader<readonly T[]>}  an entry that reads as undefined is left out */
export function listOf(entry);
/**
 * An object's known fields, read in the order the object holds them; a required field that is not present is a
 * field-required at the object.
 * @returns {Reader<{ readonly [K in keyof F]?: ... }>}
 */
export function objectOf(fields, required);
/** @returns {Reader<readonly (readonly [string, number])[]>}  the known names first, in their order, then by name */
export function countsOf(known);
/** Gathers entry-once for each entry after the first of one identity, at the path identityPath gives. */
export function checkOnce(entries, identity, identityPath, found);
/** @returns {readonly RuleProblem[]}  in the order of the document's text, as inDocumentOrder gives it */
export function problemsOf(document, found);
```

Each reader gathers `field-type` (or `field-form`, for a value of the right type and the wrong form) and returns
`undefined`; a value that is not present returns `undefined` and gathers nothing. `objectOf` reads only the names of its
`fields`, by `Object.keys` of the object and `Object.hasOwn` on the table, so that a data key such as `__proto__` or
`constructor` reads as unknown. `problemsOf` writes each with `ruleProblem`, its place with `pointerTo`, and orders them
with `inDocumentOrder` of `src/elements/order.js`, the order `validate` gives.

### `src/boards/calendar.js`

```js
export const MIN_SECOND;  // -62167219200, 0000-01-01T00:00:00Z
export const MAX_SECOND;  // 253402300799, 9999-12-31T23:59:59Z
export function dayNumber(year, month, day);       // number: days from 1970-01-01
export function dateOfDay(days);                   // { year, month, day }
export function weekdayOfDay(days);                // 0 (Sunday) to 6
export function parseDay(text);                    // number | undefined: an existing YYYY-MM-DD, nothing around it
export function dayOfMoment(text);                 // number | undefined: the first ten characters, trimmed
export function parseStamp(text);                  // number | undefined: whole seconds from 1970, the fraction cut
export function formatStamp(seconds);              // "YYYY-MM-DDTHH:MM:SSZ", for MIN_SECOND to MAX_SECOND
export function formatDay(days);                   // "YYYY-MM-DD"
export function dayWords(days);                    // "22 Oct 2026"
export function shortDayWords(days);               // "22 Oct"
```

### `src/boards/words.js` and `src/boards/names.js`

```js
export function counted(count, one, many);         // "1 unit", "2 units"; many defaults to one + "s"
export function joined(parts);                     // the non-empty strings, by " · "
export function spanWords(seconds);                // "under 1 min" ... "2 days 4 h"
export function percentOf(part, total);            // whole, half up; 0 where total is 0

export const STEP_NAMES;                           // frozen: id to name
export function stepName(step, route);             // an unknown step: its id
export function passName(pass);                    // "Quality Review 2"
export const FINDING_KINDS;                        // ["documentation", "test", "code"]
export const FINDING_SEVERITIES;                   // ["minor", "other"]
export function findingsOf(findings, severity);    // { counted: boolean, total: number, line: string }
export const WORK_KINDS;                           // ["planning", "build", "checking", "landing", "other"]
export function workKind(family);                  // one of WORK_KINDS
export function workTone(family, shade);           // "work-<kind>-a" | "work-<kind>-b"
export function workLabel(kind);                   // "building" for build, else the kind
```

### `src/boards/links.js` and `src/boards/prose.js`

```js
export function repoName(repo);                    // the part after "/"
export function issueIdentity(number, repo, own);  // "#47" | "<owner>/<name>#5"
export function issueLabel(number, repo, own);     // "#47" | "<name>#5"
export function selectionKey(repo, number);        // "<owner>/<name>#<n>"
export function issueUrl(repo, number);            // https://github.com/<owner>/<name>/issues/<n>
export function pullUrl(repo, number);             // https://github.com/<owner>/<name>/pull/<n>
export function keyPrefix(repo);                   // "<owner>/<name>" lower case, "!" by the contract's rule
export function repositoryPath(address, live);     // string | undefined: the four steps of the Design
export function boardAction(address, repo, live);  // openBoard | openFile | undefined
export function fileAction(address, live);         // openFile | undefined, for a relative link alone

/** @typedef {{ kind: "text" | "code"; text: string } | { kind: "pull"; number: number } |
 *   { kind: "issue"; repo?: string; number: number }} Piece */
export function piecesOf(text);                    // readonly Piece[], empty ones left out
```

`boardAction` checks `matches("documentKey", key)`, the key's length against `DOCUMENT_KEY_MAX_LENGTH`, and
`matches("path", path)` before it calls a constructor. `piecesOf` reads a number too long for a safe integer as text.

### `src/boards/parts.js`

```js
/** @typedef {{ readonly prefix: string; readonly repo: string;
 *   readonly boardOf: (number: number, repo?: string) => Action | undefined }} Place */
export function issueChip(key, number, repo, place, options);  // { lone?, subject?, tone?, state?, marks? }
export function titleLine(key, issue, place, options);         // issue { number, repo?, title? }; { role?, subject? }
export function factGroup(key, label, texts);                  // Group | undefined where texts is empty
export function cellOf(key, column, children);                 // Cell | undefined where children is empty
export function momentText(key, moment, role);                 // Text with time, or text
export function proseGroup(key, text, place);                  // Group | undefined
export function legendEntry(key, samples, words);              // Group of the samples and a Text, role label
export function legendOf(key, head, entries);                  // Legend | undefined where entries is empty
export function sampleBox(key, tone, options);                 // Box; { state?, marks?, corners? }
```

### `src/boards/work-board/types.js`

Typedefs alone, all fields `readonly`:

```js
/** @typedef {{ written: string; stamp?: string; seconds?: number; day?: number }} Moment
 *  stamp and seconds for a stamp; day for a string whose first ten characters are a day. */
/** @typedef {{ repo: string; generated?: Moment; asOf?: Moment; tree?: { ref?: string; sha?: string };
 *   live?: { worktrees?: number }; links?: { repoBoard?: string; readme?: string };
 *   systems: readonly System[]; groups: readonly Group[]; rows: readonly Row[];
 *   roadmap: readonly Entry[]; unscheduled: readonly Unscheduled[] }} WorkBoard */
/** @typedef {{ slug: string; name?: string; top?: string; slot?: number; status?: string }} System */
/** @typedef {{ key: string; issue?: number; title?: string }} Group */
/** @typedef {{ issue: number; title?: string; parent?: number; status?: string; state?: string;
 *   created?: Moment; spans: boolean; waitsOn: readonly Dependency[]; blocks: readonly Blocked[];
 *   board?: string; folder?: string; branch?: string; system?: string; systemName?: string;
 *   systemArchived: boolean; step?: string; detail?: string; tracker?: { pr?: { number?: number; state?: string } };
 *   qa: readonly Review[]; qaMax?: number; fixOf?: number; closed: boolean; landed?: Landing;
 *   reconciliation?: { state?: string; landed?: number; total?: number }; active: boolean; chain?: Chain;
 *   blockedBy: readonly Blocker[]; group?: string; order?: number; run?: Run }} Row */
/** @typedef {{ issue: number; repo?: string; state?: string; stateReason?: string; build?: string;
 *   locality?: string | null; via?: string; why?: string }} Dependency */
/** @typedef {{ issue: number; repo?: string; state?: string; stateReason?: string; hold?: string }} Blocked */
/** @typedef {{ pass: number; verdict?: string; route?: string; inPlace?: string;
 *   findings: Counts; severity: Counts }} Review */
/** @typedef {{ pr?: number; version?: string; date?: Moment; into?: string }} Landing */
/** @typedef {{ total: number; landed: number; dropped: number; deferred: number; left: number; planned: boolean;
 *   done: boolean; closed: boolean; current: readonly Unit[]; next?: Unit; units: readonly Unit[] }} Chain */
/** @typedef {{ n?: number; issue?: number; repo?: string; slug?: string; name?: string; state?: string;
 *   step?: string; route?: string; blockedBy?: readonly Blocker[] }} Unit */
/** @typedef {{ issue?: number; repo?: string; unit?: number; slug?: string }} Blocker */
/** @typedef {{ visits: readonly Visit[]; untimed: number; rows?: number; asBuilt: Counts; qa: readonly Review[];
 *   merged?: Moment }} Run */
/** @typedef {{ step: string; label?: string; family?: string; shade?: number; from: number; to: number }} Visit
 *  from and to in whole seconds, to not before from. */
/** @typedef {{ issue: number; title?: string; state?: string; stateReason?: string; spans: boolean;
 *   items: readonly Item[] }} Entry */
/** @typedef {{ issue: number; repo?: string; title?: string; state?: string; stateReason?: string }} Item */
/** @typedef {{ issue: number; title?: string; labels: readonly string[]; system?: string }} Unscheduled */
/** @typedef {readonly (readonly [string, number])[]} Counts */
```

A list left out is `[]`, a flag left out `false`, a count of a chain or a run's `untimed` left out 0. `spans` is true
where the field is present. `locality` is `null` where the data says `null`, and absent where it is left out.

### `src/boards/work-board/read.js`

`export function readWorkBoard(document)`: `Outcome<WorkBoard>`, by the rules of [the reading](#the-reading). The
`data-document` cases give a `failure` of that one problem. Otherwise every field is read with the readers, the
`entry-once` checks run on each list, and the outcome is `failure(problemsOf(document, found))` where anything was
gathered, else `success(model)`, the model frozen at every level. It never changes its argument.

### `src/boards/work-board/states.js`

The tables `ROW_STATES`, `VERDICTS`, `BUILDS`, `LOCALITIES`, `HOLDS`, `IMPACTS` and `AS_BUILT`, frozen, each entry
`{ glyph, word, tone, planned?, meaning? }` as the Design's tables give it, and:

```js
export function rowStatus(row);                    // a key of ROW_STATES, "no-board" for any other
export function shownState(row);                   // rowStatus, or "closed"
export function closedWord(state, stateReason);    // string | undefined
export function verdictOf(row, review);            // a key of VERDICTS
export function reviewsShown(row);                 // readonly Review[], qaShown
export function localityOf(dependency, repo);      // { key, name? } | undefined
export function holdOf(blocked, row);              // "blocks" | "enables"
export function landedInto(row, rows);             // string | undefined
export function asBuiltParts(counts);              // readonly { state, count, glyph, word, tone, planned }[]
export function systemTone(system);                // Tone, "neutral" for undefined
```

### `src/boards/work-board/forest.js`

```js
/** @typedef {{ identity: string; number: number; repo?: string; row?: Row; title?: string; state?: string;
 *   stateReason?: string; kids: readonly Node[]; up?: Node; byFolder: boolean; heading?: Group }} Node */
export const MAX_LEVELS = 32;
export function forestOf(model);                   // { nodes: readonly Node[], roots: readonly Node[] } | undefined
export function unitsOf(node, model);              // readonly { identity, name?, status }[]
export function inFlight(node);                    // boolean
export function belowWords(node);                  // "4 sub-issues · 1 at work ..."
```

`forestOf` gives `undefined` for a tree deeper than `MAX_LEVELS`; it measures the depth by a stack of its own before any
function recurses. Nodes are built in the order of the Rows, then the groups, then the roadmap.

### The displays of `src/boards/work-board/`

Each takes the model, and what it derives, and gives elements or `undefined` where the Design writes nothing:

```js
export function headerOf(model, place);                  // header.js: readonly Element[]
export function issueRow(node, model, place);            // row.js: Row element
export function bareRow(node, place);                    // row.js: Row element
export function runsTab(model, forest, place);           // runs.js: Tab element
export function flowOf(model, place);                    // flow.js: Group | undefined
export function visitParts(visits, key);                 // run.js: Timeline and Bar parts
export function activeSeconds(run);                      // run.js
export function timeByKind(run);                         // run.js: readonly [kind, seconds][]
export function asBuiltBar(run, key);                    // run.js: readonly Element[]
export function reviewSlots(run, row, key, slots);       // run.js: readonly Element[]
export function landedRuns(model);                       // record.js: { groups, missing }
export function recordTab(model, place);                 // record.js: Tab | undefined, the clock in it
export function clockRuns(model);                        // clock.js: { runs, unplaced, peak }
export function clockOf(model, place);                   // clock.js: Group
export function waitsGraph(model);                       // waits.js: { nodes, up, compare }
export function reach(graph, key);                       // waits.js: { dist, via, deepest, count, loop }
export function rankedWaits(graph);                      // waits.js
export function blockingTab(model, place);               // waits.js: Tab | undefined
export function contextPanel(model, place);              // context.js: Panel
export function footerLine(model);                       // context.js: the line and the authority
export function systemsLegend(model);                    // context.js: Legend | undefined
export function inspectorOf(model, forest, graph, place); // inspector.js: readonly InspectorEntry[]
```

`blockingTab` gives `undefined` where no Row without `spans` waits on an issue, `recordTab` where the Tab does not
stand. `row.js` takes its keys, its repository and its boards from `place` alone.

### `src/boards/work-board/kind.js`

```js
/** @type {import("../../kinds/types.js").BoardKind} */
export const workBoard = Object.freeze({ id: "work-board", schemas: Object.freeze(["work-board/1"]), makeTree });
```

`makeTree(documents)`: `failure` with `data-document` for an argument that is not a list, or an empty one; else
`readWorkBoard(documents[0])`, its failure passed on; then `forestOf(model)`, `failure` with `tree-depth` at `/rows`
where it gives nothing; then `success(boardElements({ kind: "work-board", title, header, tabs, inspector, legends,
footer }))`. It builds the `Place` of the board: `prefix` `runs/`, the model's `repo`, and a `boardOf` that gives
`boardAction` of a Row's `board` for an issue of the board's repository.

### `src/kinds/shipped.js`, `src/index.js`

`boardKinds` becomes `addBoardKind(emptyBoardKinds, workBoard)`, typed `BoardKinds` as now; the header of `shipped.js`
says it holds the work board. In `src/index.js` only the header's lines 6 to 8 change.

### `contract/`

- `fixtures/boards/example-owner/example-repo/docs/plans/board.json`,
  `…/example-owner/example-app/docs/plans/board.json` and `…/other-owner/!.example-boards/docs/plans/board.json`: new,
  as [the fixture boards](#the-fixture-boards).
- `fixtures/boards/index.json`: the three repositories, each `{ "owner", "name", "boards": [{ "kind", "title",
  "documents": [{ "key", "revision", "file" }], "html", "live"? }] }`, in the writer's form, `live` left out where
  false.
- `fixtures/expected/<key>`, three files: new, written by the writer module.
- `README.md`: as [above](#the-readme-the-changelog-and-contributingmd).

### The test files

`test/gating/contract/support.js` gains, beside `listJson`:

```js
/** @returns {readonly string[]}  each .json file below a folder of the contract: its path from it with '/', sorted */
export function listJsonBelow(folder);
```

`test/gating/index.test.js` and `test/gating/elements/validate.test.js` list the expected documents with it.
`test/gating/preview/support.js` adds to `drawnDocuments` each expected document, named `expected/<path>`.
`test/gating/src.test.js` adds `"boards"` to `PURE_FOLDERS`. `test/component/kinds/shipped.test.js` is rewritten for one
kind. New test files are those of [the Test plan](#test-plan); `test/gating/boards/support.js` and
`write-expected.js`, whose names do not end in `.test.js`, are run by no set.

### `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`

As [above](#the-readme-the-changelog-and-contributingmd).

### Not changed, and why

`package.json`, `package-lock.json` (no dependency, no script, no export); `tsconfig.json` (its includes cover the new
files); `.github/` (`npm test` runs new files by its globs); `src/elements/` (the constructors and `validate` do what
the kind needs); `src/preview/`, `src/cli/`, `bin/` (the preview draws the expected documents as it stands);
`contract/schema/`, `tokens/`, `vocabulary/` and the documents of the three schemas (no kind, field or value is added);
`test/gating/contract/fixtures.test.js` (its cases on fixture boards already hold what these must be, with their own
recursive listing).

## Documentation impact

**Levels.** Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md`, the CHANGELOG and
`contract/README.md`. Level 4: this plan, `consequences.md` and `final-implementation.md`.

**Level 1 parts.** Each new module's opening comment; the JSDoc of every export and helper (what it does, its parameters
and what it returns, that it throws nothing for data, and what a caller can rely on); each regular expression's
`//language=RegExp` comment and explanation; each test file's opening comment. A comment states what the code does and
guarantees, never its history.

**Edits to the design and to the earlier `consequences.md` files**, made when the build is recorded; `<date>` is the day
they are made. Each of the three `consequences.md` files already defines `[i8]`.

| Where | Edit |
|---|---|
| [`../architecture.md`, section 8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards), the row `templates/work/board.html` | "**Noted `<date>` ([issue 8](https://github.com/SpartanLaboratories/.dashboards/issues/8)):** this board's Source Tab, its data file as text, is left out; its form as elements is part of F7." at the head of its last cell |
| [`../architecture.md`, section 11](../architecture.md#11-decomposition), the follow-up row `F7` | "**Noted `<date>` ([issue 8](https://github.com/SpartanLaboratories/.dashboards/issues/8)):** it covers the repository work board's Source Tab too." at the head of its second cell |
| [`../5-contract/consequences.md`, section 6](../5-contract/consequences.md#6-follow-ups-this-unit-leaves), the row "The first fixture board: …" | "**Closed** ([issue 8][i8]): three fixture boards, their index's entries and their expected documents." at the head of its first cell |
| [the same file, section 7](../5-contract/consequences.md#7-known-gaps), the row that names "keys made from the data's own identities are the kinds' code's, [#8][i8] to [#11][i11]" | "**Noted `<date>` ([issue 8][i8]):** the work board's keys are made from the data's identities, held by its component tests and its expected documents; the other kinds' are #9 to #11's." at the head of its first cell |
| [`../6-js-elements/consequences.md`, section 6](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves), the row "The first kind of board registered: …" | "**Closed** ([issue 8][i8])." at the head of its first cell |
| [`../7-js-preview/consequences.md`, section 6](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves), the row "The first expected document read through in the preview" | "**Closed** ([issue 8][i8]): the three expected documents, read through in the preview." at the head of its first cell |
| the same table, the row "Both runs of continuous integration on the change's pull request: …" | "**Closed** ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46); section 8)." at the head of its first cell |
| [the same file, section 8](../7-js-preview/consequences.md#8-the-plans-assumptions-and-follow-ups-as-built) | a note after the section's first paragraph: "**Settled `<date>` ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46)):** A4 held. On the pull request ([run 51820853505](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51820853505)) and again on `main` after it merged as `796226e` ([run 51821007540](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51821007540)), `dashboards-js (Linux)` and `dashboards-js (Windows)` both passed at Node 22.12.0: each installed nine packages from the lock file and ran 520 tests, 518 passing and two skipped on Linux, 519 passing and one skipped on Windows, and the Windows run's type check passed. What this section says of A4, in the paragraph above and in its bullet below, and that the follow-ups are all open, is no longer current: section 6 marks what is closed."; and "**Closed** ([pull request 46](https://github.com/SpartanLaboratories/.dashboards/pull/46); the note above)." at the head of the bullet on A4 |

The `4-repository-foundation` records need no edit.

**README currency.** The change registers the first kind of board, so the README changes with it, as
[R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has it.

## Test plan

Frameworks: `node:test` and `node:assert/strict`; no mock library, since every module is pure and is given its data. A
new test file opens with a comment that says what it holds, and each case's title is its sentence. Component tests build
their data by hand, a model or a data document of a few fields, and compare with values written out, never with what
another module of the code gives. Paths are under `dashboards-js/test/`.

### component

`component/boards/reading.test.js`:

| Case | Gives | Expects |
|---|---|---|
| reads a value of its type as it stands | `"a"`, `true`, `0`, `7` to their readers | the value, no problem |
| takes null and white space as left out | `null`, `""`, `"  \n"`, `undefined` | `undefined`, no problem |
| gathers field-type at each depth | a number for a string, a string for a list, a list for an object, at the root, in a list's entry and three objects down | one `field-type` each, at its path |
| gathers field-form for a count of the wrong form | `-1`, `1.5`, `2 ** 53`; `0` for an identity | one `field-form` each |
| gathers field-required at the object | an object with its required field `""` | one `field-required` at the object's path |
| leaves unknown fields unread | a fault under an unknown field, and data keys `__proto__` and `constructor` | no problem |
| reads an open map with its known names first | `{ "zeta": 1, "code": 2, "alpha": 0, "test": 3 }` | test, code, alpha, zeta |
| gathers entry-once for each repeat after the first | three entries of one identity | two problems, at the second and third |
| orders problems as the document's fields stand | three faults found out of order | ordered, each path a JSON Pointer with `~` and `/` escaped |

`component/boards/calendar.test.js`:

| Case | Gives | Expects |
|---|---|---|
| numbers days from 1970 | 1969-12-31, 1970-01-01, 2000-03-01, 2024-02-29, 2026-10-22, 9999-12-31 | -1, 0, 11017, 19782, 20748, 2932896, and each back to its date |
| knows a month's and a leap year's last day | `2026-04-30`, `2026-04-31`, `2024-02-29`, `2026-02-29`, `1900-02-29`, `2000-02-29` | a day or `undefined` accordingly |
| takes the years 0000 and 9999 | `0000-01-01T00:00:00Z`, `9999-12-31T23:59:59Z` | `MIN_SECOND`, `MAX_SECOND` |
| refuses a moment outside them | `0000-01-01T00:00:00+01:00`, `9999-12-31T23:59:59-00:01` | `undefined` |
| reads a zone and cuts a fraction | `2026-10-22T01:30:00.999+02:00` | the stamp `2026-10-21T23:30:00Z`: an offset across midnight |
| reads each form of a stamp | `2026-10-22 01:30+0200`, `2026-10-22T01:30:00+02:00`, `2026-10-21T23:30Z` | one stamp, `2026-10-21T23:30:00Z` |
| refuses what is no stamp | hour 24, minute 60, second 60, no zone, an offset of 24 hours, a space after it | `undefined` |
| reads a day at the head of a string | `" 2026-10-22 and more "`, `"22-10-2026"` | 2026-10-22; `undefined` |
| names weekdays | 1969-12-28, 1970-01-01, 2026-10-22 | 0, 4, 4 |
| writes a day in words | 2026-10-05, 0000-01-09 | `5 Oct 2026` and `5 Oct`; `9 Jan 0` |

`component/boards/words.test.js`: counts with one and several and a given plural (`1 unit`, `0 units`, `2 entries`);
`joined` leaves out `undefined` and `""`; `spanWords` for 0, 59, 60, 3599, 3600, 3660, 86399, 86400 (`1 day`), 90000
(`1 day 1 h`), 172800 and a span whose hours round to 24 (`2 days`, carried into a day, never `1 day 24 h`);
`percentOf` rounds a half up (1 of 8 is 13, 1 of 200 is 1) and gives 0 of a total of 0.

`component/boards/names.test.js`: each step id of the table gives its name, and an unknown one itself; the fix step is
`Resolution` for its one route and `Correction` for another, an unknown one and none; `passName(1)`; `findingsOf` with
no count (`counted: false`), with zeros alone (`0 findings`), with one of each in the fixed order then the rest by name,
with the severities' sum where no kind is given, and with a count of 0 left out of the bracket; `workKind` and
`workTone` for each known family at shades 0, 49, 50, 100 and none, and for an unknown family, read as `other`.

`component/boards/links.test.js`: identities, labels and keys for the board's repository and another, with a repository
whose name begins with a dot; `keyPrefix` puts `!` as the contract has it; `repositoryPath` for `../a.html`,
`../../dashboards/index.html`, `view/x.html`, `./x.html` under a live board, a `.` segment, a path leading out of the
repository, a `file:` URL with `/docs/plans/`, with none and with a `%` after it, `https:`, a leading `/` and a
backslash; `boardAction` gives `openBoard` with the board's key, its `!` where the repository's name begins with a dot,
`openFile` where a segment of the path makes no key or the key is too long, and nothing for an address with no path;
`fileAction` for a relative link, and nothing for a `file:` one.

`component/boards/prose.test.js`: `piecesOf` for `""`; text alone; code between backticks; an odd backtick (text);
two backticks together (nothing); `#47`; `PR #52`, a `pull`; `owner/name#5`; a `detail` that opens with a reference and
one that ends with one; two references side by side; a reference inside code (code); `#` with no digits; a number past
`2 ** 53` (text); a long string of backticks and `#` read in one pass.

`component/boards/parts.test.js`: an `issueChip` alone, in a line, with a tone, a state, marks and no board (no
action); `titleLine` with and without a title, as heading; `factGroup` and `legendOf` give nothing for none;
`momentText` writes `time` for a stamp and `text` for another string; `proseGroup` numbers its pieces' keys from 1 and
links pulls and issues; `legendEntry` wraps its samples and its words; `sampleBox` with its corners.

`component/boards/work-board/read.test.js`: a data document with every field reads to the model written out; one with
`schema` and `repo` alone reads with every list empty; a document that is no object, names no `schema` or names another
is the one problem `data-document`, at its place; a `repo` left out is `field-required`, one of one part `field-form`,
and a name that begins with `.` is taken; `repo` equal to the board's on a dependency, a unit and an item is left out;
each moment's `stamp`, `day` or neither; `locality: null` kept apart from a left out one; `links.repoBoard` read before
`links.repoPage`, which stands in for it where it is left out, and a `field-type` where it is no string; no `links` kept
apart from one with no link; `waitsOn` and `blocks` entries without `issue` are a `field-required`; a `to` before its
`from`, and a step, a slug, a group's key and an as-built state that hold white space, `#` or `/`, are each
`field-form`; two Rows of one issue, two passes of one number, two units of one identity, two visits of one step and
start, and two items of one repository and number are each `entry-once`; the problems of a document with faults at four
depths in their order; a frozen result; an argument left unchanged.

`component/boards/work-board/states.test.js`: every known status with its glyph, word and tone, an unknown and a missing
one as `no-board`; a closed Row's shown state; `closedWord` for each reason, for none and for an open issue; `verdictOf`
for each verdict, an unknown one and none, and for a `running` one of a landed and of a cancelled Row (`none`);
`reviewsShown` by each of its five rules: one already `running`; the last `approved`; at `step` `qa`, one appended after
the highest number, 1 with none, and none past `qaMax`, a `qaMax` of 0 being none given; the last to be fixed in place,
`fixing` at `step` `remediation`, else `fixed`; and else the list as it is; `localityOf` read from the repository where
left out, none where `null`, and an `external-` one with its name; `holdOf` with `hold`, and without it from the Row's
state and status; `landedInto` with the parent open, landed and not on the board, and with no `into`; `asBuiltParts` in
the table's order, unknown states last by name; `systemTone` for slots 0, 1, 12, 13 and none, an archived system,
Internal Tooling and no system.

`component/boards/work-board/forest.test.js`: parents from `parent`, from the roadmap and from the folder, in that order
of precedence, and none from a chain's units; a `spans` entry gives no parents; a loop of two and of three parents is
broken where the Design says, each issue standing once; 32 levels build, 33 give `undefined`; `unitsOf` by each of its
three sources; `inFlight` for a Row at work, for one with a sub-issue at work below it and for one with none;
`belowWords` with every count, one of each noun and none.

`component/boards/work-board/header.test.js`: the three facts, each left out where it has nothing to say; `generated`
with a `ref` and a `sha`, with a `sha` alone and with no `tree`; `live` with several worktrees, one and none given; the
six Tiles of a board with no Row (zeros, no bar, no Legend, each caption's word for none) and of one with each state;
the `Landed` Tile's caption with each of its five clauses alone and all together; the `Up next` Tile with none, one and
three.

`component/boards/work-board/row.test.js`: a Row's six Cells in order, each empty one left out; each state Pill with its
mark, and a tracking Row's held Ring and no other; a tracking issue's progress done, closed, planned and at work, with
its units at work, its next unit, that unit's blockers and its note; a dependency with both states, with its build state
alone and with its locality alone, with a reason, with a duplicate's words, and its closed word left out beside `clear`;
a Row waiting on you; a bare Row, open, closed and of another repository; a Row without a system, and one of an archived
system; every key under the place it is given.

`component/boards/work-board/runs.test.js`: a group's heading before its first root alone, and none for a group with an
issue, with no title or with no root; each issue's Row, StepBar and Disclosure in that order, the last two only where
they hold something; the Disclosure open where in flight and closed where not, its text; the lede on a board and on a
live one; no Row, `runs/none`; each Legend lists what is drawn alone, and one with nothing drawn is left out; the
findings' caption only where a count stands.

`component/boards/work-board/flow.test.js`: the days from the first recorded to that of `generated`, else of `asOf`, and
to the last recorded where neither gives a later one; a span of 1, 7, 10, 11, 76 and 77 days and the labels of each; the
lines, the band and the labels' numbers written out for three days of counts; a point only where something was filed, or
landed, that day, and its `select` in its order; each note alone and none; no Row, which writes nothing, and no item
drawn, which writes one Text alone, with notes and with none; a landing with no day and one before the filing, the issue
staying open; the Legend.

`component/boards/work-board/run.test.js`: a run's parts over two days, one past midnight, one of no length; the sum of
its active time; `timeByKind` in the fixed order; `asBuiltBar` with each state, with one it does not know and with none;
`reviewSlots` against a larger count of slots, its Text of the findings pass by pass, and with no review.

`component/boards/work-board/record.test.js`: the Tab stands for a landed Row with a run, even one with no visit, and
for another whose run has a visit, and for neither a landed Row with no run nor an open Row with a `chain`; the order of
the groups and of the runs in each, by a stamp, by a day alone and by none; a group's heading and its `part of`, the
group `none` among them; a Row's five Cells, each with what it holds and with its words for none; both scales of the
Switch written out, every Bar of the hours of one total; the missing list, alone and beside the groups; the record's
Legend.

`component/boards/work-board/clock.test.js`: the runs in the order of their starts, one with no visit among them; the
peak of two runs that touch (one ends as another starts: not at once), of three at once and of a run whose own visits
overlap, counted once; `Whole record` and `Last 14 days` always, the second the whole of a shorter record, and `Most at
once` only where two runs were ever at work at once, from noon to noon in UTC; a run cut by a window's edge; the pieces
of an axis, visits 90 minutes apart joined and 91 apart not, their values the clock's length; each Bar of a window of
that same length, with a blank before, between and after, a visit that overlaps the one before it and one wholly inside
another, of value 0; no run to place, one Text alone, with the note and without; the lines for the runs not drawn and
outside.

`component/boards/work-board/waits.test.js`: the reach of a chain of three; of a diamond with one way longer (each issue
at its longest, and the one it waits through); and of an issue that four others wait on, three of them in a loop, as
board 3's #42 (17, 17, 18 and 19, `loop: true`, the issue itself not counted); which issues are open, by a Row's state
and status and by an entry's; the ranking by count, then depth, then the board's own repository, then number; the Tab
absent with no wait and for a `spans` Row alone; nothing ranked, two Texts alone; each class's tone and state; the
Orbit's tracks, the order of the Chips in each and the Arrows from the second on; the list's Rows, one waiting directly
and one through another; the captions of a loop and of a roadmap; the Legend, with the classes drawn alone.

`component/boards/work-board/context.test.js`: the three Cards, with what each lists and with its words for none; an
item's closed word and its state in lower case; the two links of the third Card with `links`, with `links` that lack
one, and with no `links`; the footer's line on a board and on a live one, and the authority line; the systems' Legend in
the order of the tones, the names of one tone in the order first drawn, with the archived entry, and none where no
system is drawn.

`component/boards/work-board/inspector.test.js`: the order of entries and one per issue, an issue named by a Row, a
roadmap and a wait; each part of a Row's entry and of a bare issue's; the day entries; no empty Group.

`component/boards/work-board/kind.test.js`: the kind is frozen, `work-board`, `["work-board/1"]`; `makeTree` of a data
document of one Row gives a success that `validate` accepts, with the Tab `Runs` alone, and of one with a landed run and
a wait all three Tabs, in their order; no list, an empty one and a document of another schema give `data-document`;
faults give their problems; a tree of 33 levels gives `tree-depth` at `/rows`; a second document is not read.

`component/kinds/shipped.test.js`, rewritten: `ships a frozen registry that holds the work board`.

### gating

`gating/src.test.js`: its existing cases run over `src/boards/`, the folder added to `PURE_FOLDERS`.

`gating/index.test.js` and `gating/elements/validate.test.js`: their cases over documents take the expected ones through
`listJsonBelow("fixtures/expected")`, with no allowance for a folder that is missing, and each gains `finds the expected
documents below their folders`, which expects at least one.

`gating/kinds/shipped.test.js`: unchanged; its case over the kinds the package ships has its first one to hold.

`gating/preview/page.test.js`: unchanged; its cases that hold every drawn document now include the expected ones, as
`shows every string of a valid document` does.

`gating/boards/work-board/kind.test.js`:

| Case | Expects |
|---|---|
| each fixture board's kind is found by the registry and makes a tree | `boardKindOfDocument(boardKinds, data)` gives the work board; a success |
| each expected document is a valid board-elements/1 document | `validate` gives no problem |
| each expected document is in the writer's form | `writerFaults` of the contract's test support gives none |
| every openBoard names a document key of the form | each holds the contract's key pattern and length |
| the three show every state the tables hold | each entry of `ROW_STATES`, `VERDICTS`, `BUILDS`, `LOCALITIES`, `HOLDS`, `IMPACTS` and `AS_BUILT` has its word in at least one expected document |

The index's cases in `gating/contract/fixtures.test.js` are not changed and hold the new boards: the index is valid and
names its documents as they stand, holds no other name, and each board has one expected document.

### deterministic

`deterministic/boards/work-board/kind.test.js`: each fixture board's data gives exactly its expected document, the
bytes of the written form equal, twice in one run; a deeply frozen argument gives the same and no throw; the data with
the fields of every object in reverse order gives the same document. `keeps every key when the data gains an issue`:
board 3's data with one more Row, `not-started` with no filing day, after the last, makes a tree that holds every key of
the first.

`deterministic/boards/calendar.test.js`: every day of the 400 years from 1800-01-01 round-trips through `dayNumber` and
`dateOfDay`, one day after the other, and agrees with the language's `Date` on the date and the weekday (the test file,
not the pure code, names `Date`).

### nonfunctional

`nonfunctional/boards/work-board/kind.test.js`:

1. `gives a valid tree or problems for data damaged at any place`: for each place of a distinct form in board 3's data
   (a list's index counted as one place), the field left out, and replaced by each of `null`, a boolean, a number, a
   string, a list, an object, `""`, and an odd string (backticks, `#`, a very long one, `../`, `file:`, a surrogate
   alone). Each outcome is a success whose tree `validate` accepts, or a failure whose problems each have one of the
   kind's rules and an `at` that leads to a place of the document, the object itself where it lacks a field. Nothing
   throws.
2. `makes a large board in a stated time`: 1,000 Rows of ordinary shape with a chain of sub-issues 32 levels deep among
   them; and 100 issues each waiting on the one before it, once as a chain and once with the second waiting on the last,
   a loop behind the first. Each is made and validated within a limit of 30 seconds, generous against the measured time,
   which `final-implementation.md` records.

### Each case seen failing once

Before the work is done, each new or changed case is made to fail once, by a planted fault in the code or in the data
of a scratch copy (a wrong word in a table, a comparison reversed, a fixture field changed, an expected document edited,
`Date` named in a pure file, an expected folder emptied), and the failure read; the fault is taken back. Nothing planted
is committed. `final-implementation.md` records it.

### Runs

While building: `npm run test:component`, `npm run test:gating` and `npm run typecheck`, from `dashboards-js/`, and a
single file by `node --test <path>`. At the end, from a clean copy: `npm ci`, `npm test`, `npm run typecheck`. The
change touches one module, `dashboards-js`, and the contract's files, which its tests read: every set here exercises
the change, and there is no other module's suite to run.

On the machine whose processor gives wrong values ([Risks](#risks--edge-cases)), each run starts in a PowerShell that is
first held off the processor's first core, which all it starts takes over:
`(Get-Process -Id $PID).ProcessorAffinity = [IntPtr]4294967292`, every one of its 32 logical processors but 0 and 1.

**integration** and **e2e** gain no test: the kind reads no file, calls nothing outside the package, and the command is
unchanged.

### What cannot be tested automatically

- That the display reads well and says what the skill's HTML board says: the
  [read-through](#the-expected-documents).
- That boards 1 and 2 stay the skill's structures and hold none of its names: the comparison of
  [the copies](#boards-1-and-2-copies-with-every-name-and-sentence-made-up), run once, since the skill's repository is
  not beside a checkout in continuous integration.
- That the kind reads what the generator writes today: the boards at hand are other repositories' files and change with
  every event of their work, so they are read once, in S8, and none is copied.
- That a key for an `openBoard` names a board a renderer holds: only an index of real boards can say.

## Risks & edge cases

- **Nothing breaks.** No public export, schema, token or command changes; `boardKinds` gains its first entry, which the
  registry's functions already allow for. The empty registry remains `emptyBoardKinds`.
- **Size.** A board of 263 Rows and 1,973 visits, the sum of the sixteen real boards read, gives a document many times
  its data's size; Blocking adds an Orbit and a list per issue waited on, so it grows with the square of a long chain of
  waits. The large boards' case holds the time, and each fixture's size is recorded.
- **The time the preview's tests take.** They draw the expected documents too, and `shows every string of a valid
  document` looks for each string of a document in its whole page, so its time grows with both: on made-up documents of
  this shape it took 0.8 s for 3,056 elements and 4 s for 7,711, all else that reads them under 0.2 s. S6 measures it on
  the three documents, and `final-implementation.md` records it. Where that case takes more than 5 s on them, it looks
  for each distinct string once, which holds as much.
- **A processor that gives wrong values now and then.** On the Windows machine these measurements were made on, the
  landed `test/nonfunctional/preview/page.test.js` goes wrong in some of its runs with the package unchanged, 20 of 558
  of its case on 200,000 tracks: the process dies, the case reads a wrong value in place of the one that is there, or
  the process never ends. The core a run stands on decides it: with the engine in its deterministic mode and held to one
  core at a time, 30 of 67 runs went wrong on the processor's first core and none of 318 on the seven others of its
  kind. So the cause is the processor, and no code. Runs there are held off that core ([Runs](#runs)), which left 1 of
  329 wrong. The code here is deterministic: a failure that the same run, made again, does not repeat is the machine's,
  and one that it repeats is the code's. A value can also be lost while a document is written; the writer's second run,
  and continuous integration's comparison of every byte on two other systems, hold that off. What is left to do about
  the machine is in [`consequences.md`, section 6](consequences.md#6-follow-ups-this-unit-leaves).
- **Cost of loops.** `reach` settles in at most `|seen| + 1` rounds of a pass each, and the ranking calls it for every
  open issue, so a board of one long loop costs at most about the cube of its length. Real boards hold a few waits; the
  large boards' case holds 100.
- **The template moves.** The words and rules are ported from the skill's template at commit `0edc08d`; a later change
  to it does not reach the module. Two copies of the words exist until the skill's own boards are made from the
  module's tree (F2 to F4 of the design).
- **An expected document is the code's own output.** A wrong word would be held as right; the read-through and the
  component tests' hand-written values are what guard against it.
- **Names in fixtures.** The repository is public. The copies are made by the mapping, compared with the skill's files
  for any string of a name or a sentence, and searched.
- **Depth and loops.** A loop of waits or of parents ends; a tree of 32 levels is drawn, a deeper one refused. No
  function recurses over the data before its depth is measured.
- **A long record on the clock.** The whole record of months draws short visits as slivers; the two other windows and
  each Bar's words say what the picture cannot.
- **A day in UTC.** The data's stamps give days in UTC where the template used the reader's zone, so a visit near
  midnight can stand on the neighbouring day. A pure function has no reader's zone; the hour of the day is left to a
  renderer, which holds each `time`.
- **One subject in several places.** A select for an issue names it everywhere it stands; the one inspector entry
  answers for all.
- **Words a pure file may not hold.** `src.test.js` searches strings too, so no label or message of `src/boards/` holds
  `process`, `performance`, `fetch` or `Date` as a word of its own. The template's labels do not.
- **The floor.** The package runs at Node 22.12.0: no method of a later release is used; continuous integration
  shows it.
- **The size of the change.** About 5,000 lines of code and tests, and large generated documents. The stages order the
  reading of it: a module with its test, then the fixtures, whose expected documents are read in the preview rather than
  line by line.

## Version control

The work stands on `feat/issue-8-js-work-board` and closes #8. One change holds it: the modules and their tests, the
registry, the fixture boards with their index and expected documents, the two tests' listing, and the documents. These
must land together, since the registry without the fixtures leaves the kind unheld, and the expected documents without
the listing are not read by the tests that list them. Its type is `feat:`; a documentation-only part of it, the notes in
the earlier documents, is `docs:`. No version moves: `dashboards-js` is private at `0.1.0-SNAPSHOT`.

Keep out of the work's commits the board files under `docs/plans/` that stand modified in the working tree and are not
this change's.

## Interfaces with sibling units

**Taken from earlier units, as built:**

- `js-elements` (#6): the constructors of `src/elements/`, the marks, actions and placements, `success`, `failure`,
  `pointerTo`, `ruleProblem`, `inDocumentOrder`, `matches`, `DOCUMENT_KEY_MAX_LENGTH`, `boardElements` and `validate`;
  the registry `addBoardKind`, `emptyBoardKinds`, `boardKindById`, `boardKindOfDocument` and the typedef `BoardKind`.
- `contract` (#5): `board-elements/1`, `board-index/1`, the fixture boards' index and its rules, and the writer's form.
- `js-preview` (#7): the `preview` command and how it draws each element; an Orbit's Group child is a track.

**Given to later units:**

- `js-org-work-board` (#9): the shared parts of `src/boards/`; a Row's builder that takes a
  [place](#modules), so that a repository's Rows stand under the organization board's own keys; Cells matched by their
  `text`, since an empty one is left out.
- `js-plan-board-core` (#10) and `js-plan-board-tabs` (#11): the shared parts: the checked reading, days and spans, the
  names of steps and reviews, links and prose.
- `js-tooling` (#12): a kind its `elements` command can make a document with, and three data documents to make it of.
- `js-first-release` (#13): the first kind of board.
- `kotlin-elements` (#15): three more `board-elements/1` documents that it reads and writes alike.
- `kotlin-view-state` (#16): a day's `select` lists the day first, then its issues, and each key a `select` lists has
  one inspector entry.
- `kotlin-work-board` (#18): the three data documents and their expected documents, which its tree equals element for
  element, and the rules they rest on: whole numbers, the order of strings and of sorts, days in UTC; and which data is
  refused ([The reading](#the-reading)), which no document of the contract shows.
- `compose-web-app` (#29): a fixture boards' index with three boards to show.
- F7: this board's Source Tab.

## Sequencing & follow-ups

S1 to S5 in order; S6 once the kind is registered; S7 after S6, its notes when the build is recorded; S8 last.

Left for later, each written in `consequences.md`: this board's Source Tab (F7); the skill's own boards made from the
module's tree, ending the two copies of the words (F2 to F4); the hour of a visit of the day in a renderer's zone; the
other kinds of board (#9 to #11).

## Considerations

None.

[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
