# Final implementation: the repository work board's kind

The as-built record of
[`SpartanLaboratories/.dashboards#8`](https://github.com/SpartanLaboratories/.dashboards/issues/8), unit 5
(`js-work-board`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md). It
states what was built, what was measured, and where the build departs from the plan and why. What the unit leaves behind
is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-8-js-work-board`, from `main` at `ac64cde`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **Host of the measurements:** Windows 11, Node 24.19.0, every run held off the processor's first core
  ([Runs](plan.md#runs)). Nothing was run on Node 22.12.0 or on Linux: those runs are continuous integration's.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, words, keys and cases the plan
gives, save what [Deviations](#deviations) names.

- **`dashboards-js/src/boards/`**, seven modules that the later kinds share, and **`work-board/`** below it, fifteen:
  the reading of the data, the states, the issue tree, the header, the three Tabs, the Context, the inspector and the
  kind itself, registered in `src/kinds/shipped.js`.
- **`contract/fixtures/`**: three fixture boards under `boards/`, their index's entries, and an expected document of
  each under `expected/`, at the same key.
- **Tests:** a component test file for each module that holds more than types, and cases in every set but the
  integration set; [`consequences.md`](consequences.md#2-blast-radius-in-this-repository) lists the files by set. The
  contract's, the entry point's, the validation's and the preview's tests read the expected documents.
- **Documents:** the README, the CHANGELOG, `CONTRIBUTING.md` and `contract/README.md` hold the plan's words; the design
  and the records of [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md) and
  [#7](../7-js-preview/consequences.md) hold the edits of [Documentation impact](plan.md#documentation-impact).

## Acceptance

The eight items of [Requirements](plan.md#requirements), "Acceptance":

1. **From a clean copy, after `npm ci`, every set and the type check pass.** Met on Windows at Node 24.19.0. The two
   runs of continuous integration are left to the change's pull request
   ([follow-ups](consequences.md#6-follow-ups-this-unit-leaves)).
2. **Valid trees, and every board at hand read.** Met. One file at hand that names the schema stands for no board, the
   one the skill starts a new board from, and is refused ([Measurements](#measurements)).
3. **Each expected document equals the kind's tree, and is read in the preview.** Met
   ([The read-through](#the-read-through)).
4. **Each case seen failing.** Met ([Measurements](#measurements)).
5. **The copies differ from the skill's fixtures only in the mapped strings.** Met.
6. **The sizes and the large boards' times.** Recorded below.
7. **What must not change.** Met: `git diff --stat` is empty for every path the plan names, and no file is added there.
8. **The documents, the scans and the links.** Met.

## Measurements

| Check | Result |
|---|---|
| `npm ci`, in a copy of the working tree with no `node_modules` | exit 0 |
| `npm test`, in the same copy | 745 tests: 744 passing, and one skipped, the integration set's comparison with a SpartanUI checkout, since none stands beside the copy. In the checkout itself, which has one beside it, all 745 pass |
| `npm run typecheck`, in the same copy | exit 0 |
| The sets, in the same copy | gating 160, component 484, deterministic 46, nonfunctional 32, integration 17, e2e 6 |
| [Each case seen failing once](plan.md#each-case-seen-failing-once) | each new or changed case failed on a planted fault. For the component cases and the calendar's 400 years, faults were planted one at a time in the module under test as it was loaded (a comparison turned round, a word or a number changed, a freeze or a sort taken out) until each case had failed on one; for the others, a named fault in the code, in a fixture or in an expected document of the copy, then undone. The copy's `src/`, `test/` and `contract/` were in the end the same as the checkout's |
| The reading of every field, by faults planted in `src/boards/work-board/read.js` in a copy: each reader of a field made to drop what it finds, each form exchanged for a neighbouring one, free text held to a name's form, each guard and each source of an entry's identity taken out | 247 faults: 245 fail a case of `test/component/boards/work-board/read.test.js`. The two others take the guard from a system's `slug` and from a group's `key`; they change nothing the code does, since `checkOnce` passes over an identity that is undefined |
| The two copies against the skill's fixtures, every path, type and value | board 1: 954 places, 127 strings that differ; board 2: 715 places, 97 that differ. Each is a place of [the mapping](plan.md#boards-1-and-2-copies-with-every-name-and-sentence-made-up); no key, number, date, order or length differs, and no name of the originals is left |
| The kind over every `work-board/1` file at hand: the checkouts beside this one, this repository's own among them | 16 boards with 271 Rows in all, 41 at most in one: each makes a tree that `validate` accepts, in under 0.1 s. The reading was widened for no field |
| The kind over the file the skill starts a new board from, `templates/work/board.json`, which stands for no board | refused with 13 problems, each a `field-form` at the place of a placeholder, such as an issue's number 0 |
| The expected documents, written twice | the second run changed no byte |
| Their sizes | `example-repo` 351,718 bytes, 1,212 elements; `example-app` 254,105 bytes, 874 elements; `.example-boards` 590,642 bytes, 1,994 elements |
| The preview's gating tests of a page, before and with the three documents | 11 ms and 335 ms in all; `shows every string of a valid document` 2 ms and 305 ms, so it keeps its form |
| The large boards, each made and validated | 1,000 Rows with sub-issues 32 levels deep, 0.9 s; 100 issues in a chain of waits, 0.3 s; the same with a loop behind the first, 0.6 s; 100 issues that each wait on every one before them, 0.5 s; 60 that each wait on every other, 1.0 s. The limit is 30 s |
| Board 3's data damaged at each distinct place | 14.5 s in all |
| The README's example | prints `[ 'Runs', 'Run record', 'Blocking' ]` |
| The wording scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over the files the change writes, the boards' generated ones left out | no find |
| A word search of the same files for the names that the design's section 6 gives its concepts | none in what the change adds |
| Relative links and anchors of the Markdown files among them | each to a file that is there and a heading it holds |

## The read-through

Each expected document was read as text, every element of it in order, with its words, tones, marks and parts, against
its data and the plan's tables, and board 3 against [what it must show](plan.md#board-3-what-the-two-never-show). Every
figure, order, window, distance and caption of that list stands in the document. The reading corrected nothing.

The pages the preview draws of the three documents were then read in a browser, and boards 1 and 2 compared with the
skill's HTML board of the same data. The header's Tiles, the flow's lines and notes, the figures of `Run record`, the
clock's times and the ranks and chains of `Blocking` agree. The flow's lines, band and points stand at their counts,
and board 2's line for the issues with no recorded filing date is the HTML board's. One line was read as text alone:
"part of #10", in the inspector's entry of `other-owner/example-lib#5`.

On board 3, whose waits form a loop, not every Arrow round #42 points outward, as
[the reading](plan.md#the-expected-documents) asks: in a loop they cannot all. The longest chain and the Arrows are the
template's own reckoning of a loop, which this kind ports exactly; what it gives there, and what is to become of it, is
in [`consequences.md`](consequences.md#6-follow-ups-this-unit-leaves).

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D1,
D2 and D7 are places where two statements of the plan meet and the build takes the one the template holds; D3 is what
the modules share; D4 and D5 are the tests; D6 is a sample the plan does not name; D8 is the place of one line.

### D1. The Chip of an issue that has no board

- **Plan:** [component](plan.md#component), the entry for `component/boards/parts.test.js`: an `issueChip` with "no
  board (no action)". [Shared parts, words and links](plan.md#shared-parts-words-and-links) says otherwise: a lone
  reference opens the issue's board where the board has one, "else its GitHub issue".
- **Built:** `issueChip` of `src/boards/parts.js` gives every Chip an action, the issue's page on GitHub where there is
  no board to open. What has no action there is the title beside it, in `titleLine`. Two cases of
  `test/component/boards/parts.test.js` hold the two.
- **Why:** the two statements contradict each other on this Chip alone, and the second is the rule of every display: a
  number always leads to its issue.
- **The plan's basis:** a definition is a port of what its template's renderer reads and derives
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)), and the template links such a number to GitHub.

### D2. An odd backtick

- **Plan:** [component](plan.md#component), the entry for `component/boards/prose.test.js`: "an odd backtick (text)".
  "Prose", in [Shared parts, words and links](plan.md#shared-parts-words-and-links), says that every second stretch
  between the backticks is code.
- **Built:** `piecesOf` of `src/boards/prose.js` takes every second stretch as code, whether a backtick closes it or
  not. The words after an odd backtick are code, and one that ends the sentence leaves text alone. The cases of
  `test/component/boards/prose.test.js` hold both.
- **Why:** it is the template's rule, so the HTML board and the tree read one sentence alike.
- **The plan's basis:** the port of the template's reading
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).

### D3. What the modules export to each other

- **Plan:** [File-by-file changes](plan.md#file-by-file-changes), the signatures of each module of `src/boards/`.
- **Built:** every signature the plan gives, and 51 names more in twelve of the modules, which the table lists. The
  options of `titleLine` also take `before` and `after`, what stands on the line before the issue and after it.

  | Module | Exported beside the plan's list |
  |---|---|
  | `reading.js` | `wrongForm`, `isObject`, `holds`, `byCodeUnits`, `knownFirst` |
  | `calendar.js` | `DAY_SECONDS`, `dayOfSecond` |
  | `parts.js` | `kept`, `lineOf`, `titleWords`, `chipsOf`, `captionOf`, `boxEntry` |
  | `work-board/states.js` | `IN_PLACE`, `BLOCKED`, `namesOf`, `reviewWords`, `inPlaceOf`, `buildOf`, `impactOf` |
  | `work-board/forest.js` | `byNumber`, `roadmapParents`, `depthFirst` |
  | `work-board/row.js` | `NOT_STARTED`, `isNotStarted`, `asIssue`, `issueWords`, `pillOf`, `rowPill`, `marksOf`, `bareState`, `bareStateElement`, `systemLabel`, `systemOf`, `referenceLine` |
  | `work-board/flow.js` | `flowModel`, `dayKey`, `labelledDays` |
  | `work-board/run.js` | `visitsOf`, `visitIdentity`, `visitWords`, `kindEntries`, `timeOf`, `activeWords`, `asBuiltShares`, `slotsOf` |
  | `work-board/record.js` | `parentsOf` |
  | `work-board/clock.js` | `landedAt` |
  | `work-board/waits.js` | `stateWord`, `waitingWords` |
  | `work-board/kind.js` | `placeOf` |

- **Why:** one word, key or figure stands in several displays, in the inspector's entries above all, and one function
  for each keeps them alike. Of the 51, 47 are taken by another module of `src/boards/`, `labelledDays` and `placeOf`
  by the tests alone, and `NOT_STARTED` and `marksOf` by no other file.
- **The plan's basis:** the package's surface is its entry point, and the functions behind it are none of the surfaces
  that [§9](../architecture.md#9-extension-and-stability) promises; no consumer reaches any of these.

### D4. A module that the component tests share

- **Plan:** [The test files](plan.md#the-test-files), which names two files that no set runs, `support.js` and
  `write-expected.js` of `test/gating/boards/`.
- **Built:** a third, `test/component/boards/work-board/models.js`. It makes a board's model, its tree of issues and its
  place from a data document of a few fields, and finds the elements, the words and the keys of a made tree. It holds no
  expected value.
- **Why:** 13 of the 14 test files beside it need the same two things, and each still states what it expects by hand.
- **The plan's basis:** one folder per named test set ([§5](../architecture.md#5-the-repositorys-layout)): the module
  stands in the folder of the set that uses it.

### D5. Tests beyond the plan's list

- **Plan:** [The tests](plan.md#the-tests), by which the end-to-end set gains none;
  [deterministic](plan.md#deterministic), which lists two files; and [nonfunctional](plan.md#nonfunctional), which lists
  three large boards.
- **Built:**
  - `test/e2e/boards/work-board/kind.test.js`: a fixture board's tree, made through the package's own name and written
    to a file, is drawn by the command in a process of its own.
  - `test/deterministic/boards/`, a file each for `links.js`, `names.js`, `parts.js`, `prose.js`, `reading.js` and
    `words.js`: each function gives the same for the same arguments, with other calls between, and leaves what it is
    given as it was.
  - `test/nonfunctional/boards/work-board/kind.test.js`, two large boards more: 100 issues that each wait on every one
    before them, and 60 that each wait on every other.
- **Why:** a consumer comes to the kind by the package's name and to its picture by the command, and no case of the
  plan takes that way from end to end. The six modules are the later kinds' as well, whose boards no expected document
  holds yet. And the reckoning of waits costs the most where an issue waits on many, which a chain and a loop do not
  show.
- **The plan's basis:** the definitions are pure, so that the same code can later run in a board's own script
  ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D6. The samples of a fix made in place

- **Plan:** [The Legends of Runs](plan.md#the-legends-of-runs), the entries `fixed` and `fixing` of the Legend
  `Quality Reviews`: the Tag's words and their meaning, with no sample named.
- **Built:** `runsTab` of `src/boards/work-board/runs.js` sets a neutral Box before each.
- **Why:** an entry of a Legend is its sample and its words
  ([Shared parts, words and links](plan.md#shared-parts-words-and-links)), and the Tag it explains has no tone of its
  own.
- **The plan's basis:** the port of the template
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)), whose Legend shows the mark itself there.

### D7. The Legend's entry for a review not used

- **Plan:** [The landed runs side by side](plan.md#the-tab-run-record-the-landed-runs-side-by-side), `record/legend`:
  the entry `unused` stands "where a run has fewer reviews than the most", in a Legend whose entries are each "written
  only for what was drawn".
- **Built:** `recordLegend` of `src/boards/work-board/record.js` writes it where a run that has a review has fewer than
  the most, since its SlotBar then draws an empty slot. A run with no review draws no SlotBar and asks for no entry. A
  case of `test/component/boards/work-board/record.test.js` holds the first; board 3's expected document holds the
  second, by #27, and no expected document has the entry.
- **Why:** the two statements meet on a run with no review, and the Legend explains what is drawn.
- **The plan's basis:** the port of the template
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)), which writes the entry for such a run alone.

### D8. The line of a run with no recorded times

- **Plan:** [The inspector](plan.md#the-inspector), whose table lists the parts of an issue's entry in their order: the
  Text `no-times` stands after the ShareBar `as-built` and the reviews.
- **Built:** `runOf` of `src/boards/work-board/inspector.js` puts it straight after the landing, in the place where a
  run with visits has its active time, its Timeline and its visits; the bar and the reviews follow. A case of
  `test/component/boards/work-board/inspector.test.js` holds the order. No expected document shows it: no run of the
  fixture boards that lacks visits has a bar or a review.
- **Why:** an entry tells a run's times before what it built, and the words that say there are none stand where the
  times would.
- **The plan's basis:** the port of the template
  ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)), which has the words in that place.
