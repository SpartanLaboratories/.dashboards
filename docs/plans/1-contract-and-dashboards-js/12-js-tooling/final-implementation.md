# Final implementation: the tooling and the built file

The as-built record of
[`SpartanLaboratories/.dashboards#12`](https://github.com/SpartanLaboratories/.dashboards/issues/12), unit 9
(`js-tooling`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md). It
states what was built, how it meets the plan's [acceptance](plan.md#requirements), what was measured, and where the
build departs from the plan and why. What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-12-js-tooling`, from `main` at `b65e83a`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **The built file:** 1,284,327 bytes, SHA-256
  `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`.
- **Host of the measurements:** Linux, four cores, with Node 22.24.0, and with Node 22.12.0, the package's floor, where
  that is said. Nothing was run on Windows.

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the code, words and cases the plan gives, save
what [Deviations](#deviations) names.

- **`dashboards-js/src/cli/`**: `elements.js`, the command `elements` over the kinds of board the package ships, and
  `problems.js`, the line of a problem, with which `preview` prints too. `run.js` holds the two commands, `elements`
  first.
- **`dashboards-js/scripts/`**: `built-file.js`, which makes the text of the built file from the package's modules, and
  `build.js`, which compiles that text as a script, writes it to `dist/dashboards-js.cjs` and prints its size and its
  SHA-256.
- **The program's name:** `bin/dashboards.js` begins with `#!/usr/bin/env node` and has the mode 100755, and `bin` of
  `package.json` names it `dashboards`.
- **Around the build:** the script `build` of `package.json`, a fourth glob in `tsconfig.json`, a line for
  `dashboards-js/dist/` in `.gitignore`, and the step `Built file` in both runs of `.github/workflows/ci.yml`.
- **Tests:** 50 new cases, component 22, integration 11, e2e 9, gating 6 and deterministic 2;
  [`consequences.md`](consequences.md#2-blast-radius-in-this-repository) gives the files by set.
- **Documents:** `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the words of
  [Documentation impact](plan.md#documentation-impact), save one sentence of `CONTRIBUTING.md`
  ([D2](#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault)).

## Acceptance

The seven items of [Requirements](plan.md#requirements), "Acceptance":

1. **Node 22.12.0 alone makes the built file from a copy with nothing installed, twice with the same bytes.** Met, and
   Node 22.24.0 makes the same bytes.
2. **Every fixture board's expected document on one line, from the source and from the built file.** Met for all 23. The
   integration set holds the command of the source to it, and the e2e set what a program that requires the built file
   gets; the command of the built file was run on the 23 by hand ([Measurements](#measurements)).
3. **The built file, alone in a folder, gives the documents, pages, exports and exit codes of the source, with nothing
   on standard error.** Met: `test/e2e/scripts/build.test.js` holds it, the pages for a board of each kind, and the run
   by hand shows the pages of all 23.
4. **No file replaced but one that begins as the command's own documents do; data at fault writes nothing, and its
   faults are printed together.** Met, by the cases of `elements.test.js` and `files.test.js` in
   `test/integration/cli/`.
5. **Both runs of continuous integration pass, each making the file.** Left to the change's pull request
   ([follow-ups](consequences.md#6-follow-ups)).
6. **The real boards at hand run and recorded, with nothing private in the record.** Met
   ([The run over real boards](#the-run-over-real-boards)).
7. **The documents, their wording and links, and what must not change.** Met, save that a comment of
   `src/cli/command.js` changes, which the plan has among the files that do not
   ([D1](#d1-the-comments-on-what-a-command-throws-and-that-it-blocks)).

## Measurements

| Check | Result |
|---|---|
| `node scripts/build.js`, in a copy with nothing installed, twice at Node 22.12.0 and twice at 22.24.0 | the file above each time, byte for byte |
| `npm ci`, in a copy of the tree with no `node_modules` | nine packages, exit 0 |
| `npm test`, in the same copy | 1,486 cases: 1,485 passing and one skipped, the one that only Windows runs. The integration set's comparison with a SpartanUI checkout ran and passed |
| The sets, each by itself, in the same copy | gating 186, component 1,099, integration 28, deterministic 112, nonfunctional 44, e2e 17; before the change 180, 1,077, 17, 110, 44 and 8 |
| The plan's [runs](plan.md#runs), at Node 22.24.0 and at 22.12.0 | 119 cases each time: 118 passing, and the same one skipped |
| `npm run typecheck`, in the same copy | exit 0 |
| [Each case seen failing once](plan.md#each-case-seen-failing-once) | each of the 29 rows, in 48 changes planted one at a time, fails in every test file the row names, and was undone; the copy was in the end the same as the checkout |
| The 23 fixture boards through `elements` and `preview`, by the source and by the built file alone in a folder, at Node 22.24.0 and at 22.12.0 | the same documents, pages and answers, byte for byte, and nothing on standard error |
| Time | the build, 0.07 s; `test/gating/src.test.js`, the guard of the imports, by itself 6.6 s, and 20.5 s before the change |
| What must not change | of the paths that [S4](plan.md#s4--the-checks) lists, `git diff --stat` against the baseline shows `src/cli/command.js` alone, by a comment |
| What git ignores | `git check-ignore` names `dashboards-js/dist/dashboards-js.cjs`, and no file of `bin/` or `scripts/` |
| The scan for names and words that committed content never holds, over every file the change writes | nothing found |
| Relative links and anchors of the Markdown files among them | each to a file that is there and a heading it holds |

## The run over real boards

[The run the plan asks for](plan.md#the-run-over-real-boards), made on 2026-12-29 on Linux with Node 22.24.0, by the
built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a
temporary folder outside every checkout, which is deleted since.

Sixty files, as many as at the baseline: 58 give a document, and `preview` writes the page of each of the 58 with exit
code 0 and nothing on standard error. The other two are refused with exit code 1 and nothing written. The pages are
still to be looked at in a browser ([follow-ups](consequences.md#6-follow-ups)).

**This repository's own boards**, at `b03fe97`. The two codes are those of `elements` and of `preview`; sizes are in
bytes, and each time is that of a whole process.

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/1-contract-and-dashboards-js/plan.json` | `plan-board/1` | 0, 0 | 516,408 | 5,330,801 | 9,445,150 | 431 ms, 416 ms |
| `docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json` | `plan-board/1` | 0, 0 | 193,288 | 1,601,075 | 3,397,543 | 267 ms, 211 ms |
| `docs/plans/1-contract-and-dashboards-js/5-contract/plan.json` | `plan-board/1` | 0, 0 | 287,285 | 2,376,344 | 4,832,746 | 332 ms, 327 ms |
| `docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.json` | `plan-board/1` | 0, 0 | 243,037 | 2,393,338 | 4,918,332 | 335 ms, 271 ms |
| `docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.json` | `plan-board/1` | 0, 0 | 216,464 | 1,738,395 | 3,589,874 | 264 ms, 216 ms |
| `docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.json` | `plan-board/1` | 0, 0 | 198,290 | 1,961,217 | 3,922,816 | 292 ms, 226 ms |
| `docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.json` | `plan-board/1` | 0, 0 | 179,696 | 1,707,026 | 3,384,418 | 236 ms, 202 ms |
| `docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.json` | `plan-board/1` | 0, 0 | 284,782 | 2,838,321 | 5,497,569 | 350 ms, 311 ms |
| `docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.json` | `plan-board/1` | 0, 0 | 405,145 | 2,962,321 | 5,824,026 | 357 ms, 332 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 91,240 | 441,618 | 1,140,528 | 121 ms, 108 ms |

**The organization's rules repository**, `SpartanLaboratories/.github`, at `c8f64ca`:

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/36-release-process/plan.json` | `plan-board/1` | 0, 0 | 44,111 | 306,109 | 718,946 | 123 ms, 89 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 10,881 | 54,880 | 167,013 | 71 ms, 57 ms |

**The dashboards skill's repository**, which is private, by counts alone:

| Schema | Files | Made | Refused | Rules that refused |
|---|---|---|---|---|
| `plan-board/1` | 32 | 31 | 1 | `field-form`, `entry-once` |
| `work-board/1` | 11 | 10 | 1 | `field-form` |
| `org-work-board/2` | 5 | 5 | 0 | |

The two refused are as many as at the baseline, by the same two rules; the plan's [Current state](plan.md#current-state)
says what such files hold. No document made broke the contract, so the run found no defect in a kind of board.

**Not run:** the organization's own org work board and the boards of its other repositories, whose checkouts are not at
hand. They stay a [follow-up](consequences.md#6-follow-ups).

## The other runs by hand

[What no test runs](plan.md#what-cannot-be-automated), save the workflow, made with the same built file on the same day
and host, Node 22.24.0 with npm 10.9.9:

- **The README's commands** of [Making a board's document](../../../../README.md#making-a-boards-document), [Looking at
  a document](../../../../README.md#looking-at-a-document) and [The one built
  file](../../../../README.md#the-one-built-file), each run as written from `dashboards-js/`, every `--out` in a
  temporary folder: `elements` writes the document of the example board, `preview` draws it and the README's own
  example, `node scripts/build.js` and `npm run build` print the size and the SHA-256 above, `--help` of the built file
  prints both commands, and the script that requires it prints `[ 'work-board', 'org-work-board', 'plan-board' ]`.
- **The command `dashboards`**, the package installed by its path into a temporary prefix: `dashboards --help` prints
  the usage with exit code 0, and `dashboards elements --help` the help of `elements`. The checkout is unchanged after
  it, the mode of the program's file among it.

**Not run:** the workflow, whose two runs, on Linux and on Windows, are read on the change's pull request
([follow-ups](consequences.md#6-follow-ups)).

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. All
four are of comments or follow from them: the code, the manifest, the tests' cases and, save one sentence that says what
a comment of D2 says, the documents' words are the plan's.

### D1. The comments on what a command throws, and that it blocks

- **Plan:** [File-by-file changes](plan.md#file-by-file-changes), which gives the comments of `src/cli/elements.js` and
  names the edits of `run.js` and `preview.js`; and [S4](plan.md#s4--the-checks), by which `src/cli/command.js` does not
  change.
- **Built:** four comments of `dashboards-js/src/cli/` say more, and no code changes with them.
  - In `command.js`, of the type `Command`: "run throws for a defect of the program, and for a text to write that is
    longer than the longest string." In `run.js`, of `run`: "for a defect of the program, and for a document or a page
    longer than the longest string." Each had "for a defect of the program alone."
  - In `elements.js`, of `elementsCommandOf`, and in `preview.js`, of `previewCommand`: "It blocks until the files are
    read and written."
- **Why:** a text longer than the longest string ends either command in a `RangeError` and is no defect of the program.
  [Error handling and logging](plan.md#error-handling-and-logging) says so of `elements`, and the comment of
  `previewCommand` said so before this change, so "alone" was untrue. And a function that reads and writes files
  documents the thread its work runs on, by level 1 of
  [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md).
- **The plan's basis:** the Tooling, which runs the module's systems from the command line and touches the machine
  ([§6.2](../architecture.md#62-module-1-dashboards-js)).

### D2. The builder's comments, and its errors for a manifest at fault

- **Plan:** [`scripts/built-file.js`, new](plan.md#scriptsbuilt-filejs-new), whose opening comment has each module's
  text go in "in a function of its own, with nothing changed but its imports and its exports"; and the comment of
  `builtFile` there, with [Error handling and logging](plan.md#error-handling-and-logging), by which it throws an
  `Error` that names the file.
- **Built:** the plan's code with other comments.
  - The opening comment gives each module "a scope of its own, a function's or, for the program, a block's", and names
    three things that are changed in its text: its imports and its exports; each CRLF, which becomes a line feed; and a
    first line that begins `#!`, which is left empty.
  - The comment of `builtFile` has an `Error` for a module the file cannot be made from, naming the module's file, and
    whatever `read` throws; and, for the manifest, a `SyntaxError` where it is not JSON and a `TypeError` where it is
    null or has no `engines`, neither of which names it.
  - Two regions, `One module` and `The whole file`, group the functions, and three lines more say why the two
    expressions are given a `lastIndex`, why the line feeds of a statement stay, and what the colon in a list stands
    for.
  - `CONTRIBUTING.md`, whose sentence on the built file has "its imports and exports aside" in the plan, names the same
    three things as the opening comment.
- **Why:** by [The built file](plan.md#the-built-file) itself the program stands in a block, line ends become line feeds
  and the program's first line is left empty, which the plan's comment leaves out. The manifest is no module, and Node's
  own errors for one at fault name no file. A long file is grouped by regions, by level 1 of
  [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md).
- **The plan's basis:** one file made from the package's own source
  ([§6.2](../architecture.md#62-module-1-dashboards-js)), and that a function's source text stays what it is where
  nothing but the word `export` goes ([the script from
  modules](../7-js-preview/research/script-from-modules.md#pitfalls-and-regrets)).

### D3. The comments of seven tests and of the workflow

- **Plan:** [Documentation impact](plan.md#documentation-impact), "Level 1 parts", which names the comments the change
  brings; and [`.github/workflows/ci.yml`](plan.md#githubworkflowsciyml), which gives the step `Built file` and its
  comment.
- **Built:**
  - In the workflow, the comment above `strategy` begins: "A failure of one run does not cancel the other, so both
    checks report, save where a newer push cancels the whole workflow run." It began: "Both runs always finish, so both
    checks always report."
  - Seven files under `dashboards-js/test/` have further comments, of what an expression, a number or a limit is for, or
    the hint `//language=` on an expression, a script or JSON that is written out in them:
    `component/scripts/built-file.test.js`, `integration/cli/elements.test.js`, `e2e/bin/dashboards.test.js`,
    `e2e/scripts/build.test.js` and, in `gating/`, `package.test.js`, `src.test.js` and `tsconfig.test.js`.
    `src.test.js` has four regions as well.
- **Why:** the workflow's `concurrency` cancels a pull request's run where a newer push comes, so its two checks do not
  always report. The comments of the tests are those that level 1 of
  [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md) asks of a regular
  expression, of a number whose reason does not show, of a text in another language and of a long file.
- **The plan's basis:** continuous integration makes the file beside the tests ([acceptance 1 of the
  design](../architecture.md#1-requirements)).

### D4. The built file's size and SHA-256

- **Plan:** [Edits to the code at `3706632`](plan.md#edits-to-the-code-at-3706632), "After them": the build prints
  1284109 bytes and the SHA-256 `d5fc5b4a9977526c43138631c2261fc241c5e7b9c3b74b909737dc66daf5146c`, and another size or
  hash means that the source is not the one those edits leave.
- **Built:** 218 bytes more, and the SHA-256 at the head of this record.
- **Why:** the file holds the comments of `src/` and `bin/`, and the four of D1 are 218 bytes longer: 61 in
  `command.js`, 55 in `run.js`, and 51 each in `elements.js` and `preview.js`. The source as the plan's edits leave it
  still gives the plan's size and hash, and the plan speaks of that source alone.
- **The plan's basis:** [The built file](plan.md#the-built-file), in which every character but those it names is the
  source's; and one file made from the package's own source ([§6.2](../architecture.md#62-module-1-dashboards-js)).
