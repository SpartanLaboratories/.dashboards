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
- **`contract/fixtures/`**: three fixture boards under `boards/`, their index's entries, and an expected document of each
  under `expected/`, at the same key.
- **Tests:** 32 new test files, and three files no set runs: the two of `test/gating/boards/` and the component tests'
  shared models. The contract's, the entry point's, the validation's and the preview's tests read the expected documents.
- **Documents:** the README, the CHANGELOG, `CONTRIBUTING.md` and `contract/README.md` hold the plan's words; the design
  and the records of [#5](../5-contract/consequences.md), [#6](../6-js-elements/consequences.md) and
  [#7](../7-js-preview/consequences.md) hold the edits of [Documentation impact](plan.md#documentation-impact), save the
  one that [Deviations](#deviations) names.

## Acceptance

The eight items of [Requirements](plan.md#requirements), "Acceptance":

1. **From a clean copy, after `npm ci`, every set and the type check pass.** Met on Windows at Node 24.19.0. The two
   runs of continuous integration are left to the change's pull request
   ([follow-ups](consequences.md#6-follow-ups-this-unit-leaves)).
2. **Valid trees, and every board at hand read.** Met.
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
| The kind over every `work-board/1` file of the checkouts beside this one, this repository's own among them | 16 files with 269 Rows in all, 40 at most in one: each makes a tree that `validate` accepts, the slowest in 63 ms. The reading was widened for no field |
| The expected documents, written twice | the second run changed no byte |
| Their sizes | `example-repo` 351,718 bytes, 1,212 elements; `example-app` 254,105 bytes, 874 elements; `.example-boards` 590,642 bytes, 1,994 elements |
| The preview's gating tests of a page, before and with the three documents | 11 ms and 335 ms in all; `shows every string of a valid document` 2 ms and 305 ms, so it keeps its form |
| The large boards, each made and validated | 1,000 Rows with sub-issues 32 levels deep, 0.9 s; 100 issues in a chain of waits, 0.3 s; the same with a loop behind the first, 0.6 s; 100 issues that each wait on every one before them, 0.5 s; 60 that each wait on every other, 1.0 s. The limit is 30 s |
| Board 3's data damaged at each distinct place | 14.5 s in all |
| The reviews | the findings of Quality Review 3 are fixed, each code fix with a case seen failing before it; no review has read the build since |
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
clock's times and the ranks and chains of `Blocking` agree. The flow's lines, band and points stand at their counts, and
board 2's line for the issues with no recorded filing date is the HTML board's. One line was read as text alone: "part of
#10", in the inspector's entry of `other-owner/example-lib#5`.

On board 3, whose waits form a loop, two of the four Arrows round #42 point inward, those from #21 to #23 and to #24: in
a loop not every Arrow can point outward. The Tab there says "4 issues · the longest chain 19 waits". That is the
template's own reckoning of a loop, which this kind ports exactly
([`consequences.md`](consequences.md#6-follow-ups-this-unit-leaves)).

## Deviations

- **An issue chip with no board.** `issueChip` (`src/boards/parts.js`), where the board names none for the issue, opens
  the issue on GitHub, as the plan's Design says. The test plan's entry for `component/boards/parts.test.js` lists "no
  board (no action)"; that is held for the title of `titleLine` instead, which has no action there. The two parts of
  the plan contradict each other on the chip alone.
- **An odd backtick.** `piecesOf` (`src/boards/prose.js`) reads every second stretch between backticks as code, as the
  plan's Design says, so an odd backtick with text after it gives code and one with nothing after it gives text alone.
  The test plan's entry for `component/boards/prose.test.js` says "odd backtick (text)"; the test holds both forms.
- **Functions exported beside the plan's list.** The modules of `src/boards/` export some helpers to each other that
  the plan's signatures do not list: `placeOf` in `kind.js`, `asIssue`, `issueWords` and `systemOf` in `row.js`, those
  of `run.js`, `landedAt` in `clock.js`, `parentsOf` and `landedRuns` in `record.js`, `rankedWaits`, `stateWord` and
  `waitingWords` in `waits.js`. None is reachable from outside the package.
- **A module for the tests.** `test/component/boards/work-board/models.js` holds what the component tests of the board
  share; the plan names no such file. Its name does not end in `.test.js`, so no set runs it.
- **Tests beyond the plan's list.** The plan gives the end-to-end set no new case and the deterministic set two files.
  `test/e2e/boards/work-board/kind.test.js` makes a fixture board's tree through the package's own name and has the
  command draw it, and `test/deterministic/boards/` has a file each for `links.js`, `names.js`, `parts.js`,
  `prose.js`, `reading.js` and `words.js`, which hold that each gives the same for the same arguments and leaves them as they were. The
  nonfunctional set makes two boards more, in which every issue waits on every one before it, and on every other.
- **The time limit of the large boards' cases** is held by a measure inside each case
  (`test/nonfunctional/boards/work-board/kind.test.js`), not by the test runner's `timeout`, which a case that never
  gives way does not meet. A run that never ended would hang there, and not fail.
- **The samples of the two entries for a fix made in place.** In the Legend `Quality Reviews` (`runsTab` in
  `src/boards/work-board/runs.js`), the entries for `fixed in place` and `fixing in place` stand beside a neutral Box, as
  their Tag has no tone. The plan names the entries and gives them no sample.
