# Issue #12 — The tooling and the built file (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#12][i12], unit `js-tooling` of
  [`../architecture.md`](../architecture.md#11-decomposition), the ninth unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `b65e83a`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what is
  taken from and given to each unit, [What cannot be automated](plan.md#what-cannot-be-automated) for what is run by
  hand, [Documentation impact](plan.md#documentation-impact) for what the documents and the earlier records are to say,
  and [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order); and
  [`final-implementation.md`](final-implementation.md), for what was built, what was measured and where the build
  departs from the plan.

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag or
release is made. The package gains no exported name, no exported path and no dependency. Its manifest gains the script
`build` and a `bin` field, by which an install of the package gives the command `dashboards`.

Two surfaces are new, both Experimental ([`plan.md`, Public surface](plan.md#public-surface)):

- **on the command line**, the command `elements` beside `preview`, with its exit codes, and the program's name,
  `dashboards`;
- **the one built file**, `dashboards-js/dist/dashboards-js.cjs`, which runs as the program does and gives a script that
  requires it the entry point's exports. A checkout makes it on demand; no commit and no release holds it. The first
  release, [#13][i13], is the first to carry it, and from then on its name and what it gives are what a consumer holds.

The contract does not change: no schema, no colour, no fixture and no word of its README.

## 2. Blast radius in this repository

- **New in `dashboards-js/src/cli/`:** `elements.js`, the command, and `problems.js`, the line that prints a problem of
  a document, taken out of `preview.js`.
- **New: `dashboards-js/scripts/`**, a folder of source: `built-file.js` makes the text of the built file from the
  package's modules, and `build.js` writes it. It is type checked and held to import no package, as `src/` and `bin/`
  are; it is no part of what the package exports, and it is not in the built file.
- **New and not in the repository: `dashboards-js/dist/`**, where the built file stands once it is made. A line of
  `.gitignore` leaves it out, and no glob of the type check reads it.
- **Changed in `dashboards-js/`:** `src/cli/run.js`, which has a second command, so the program's usage has one more
  line; `src/cli/preview.js`, which takes the line of a problem from its new place; `src/cli/files.js`, by a word of a
  comment; `src/cli/command.js`, by its comment on what a command throws
  ([D1](final-implementation.md#d1-the-comments-on-what-a-command-throws-and-that-it-blocks)); `bin/dashboards.js`, by
  the first line that names its interpreter and by its mode, 100755; `package.json` and `package-lock.json`; and
  `tsconfig.json`, by a fourth glob.
- **In `dashboards-js/test/`:** six test files are new, two in the component set and one each in the integration,
  gating, deterministic and e2e sets; seven are changed, the two tests of `run.js`, that of `files.js`, the guards of
  the manifest, of `tsconfig.json` and of the imports, and the program's own test
  ([`plan.md`, Cases](plan.md#cases)). `test/<set>/scripts/` is a new folder in four sets.
- **Changed elsewhere:** `.github/workflows/ci.yml`, by one step and a comment; `.gitignore`; and `README.md`,
  `CONTRIBUTING.md` and `CHANGELOG.md`.
- **What the change settles in the earlier documents:** the design's first acceptance, and places in the records of
  [#6](../6-js-elements/consequences.md), [#7](../7-js-preview/consequences.md),
  [#8](../8-js-work-board/consequences.md), [#9](../9-js-org-work-board/consequences.md),
  [#10](../10-js-plan-board-core/consequences.md) and [#11](../11-js-plan-board-tabs/consequences.md). The plan's [Notes
  in the earlier records](plan.md#notes-in-the-earlier-records) names each place and what holds there now (sections 5
  and 6).
- **Not changed:** `src/index.js`, `src/elements/`, `src/kinds/`, `src/boards/`, `src/preview/`, `src/cli/arguments.js`
  and `src/cli/errors.js`; `test/gating/boards/`, `write-expected.js` among it; and `contract/`.
- **The commands:** `npm run build` is new, and needs Node alone; every other command stays as it is.
- **Time:** the guard of the imports is the faster for the change, since each file's comments are taken out once, and
  the build adds next to nothing to a run ([`final-implementation.md`,
  Measurements](final-implementation.md#measurements)).
- **Continuous integration:** the two runs keep their check names, and each makes the built file after its test sets.
- **What goes stale:** the state boards under `docs/dashboards/`, which show the `elements` command and the built file
  as planned, until the landing refreshes them (section 6). A built file in a checkout is as old as the last build
  there: nothing makes it anew when the source changes (section 7).
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js) and
  [§11](../architecture.md#11-decomposition)), the README, `CONTRIBUTING.md` and the workflow.

**What a later change must do.**

- **Imports and exports in `src/` and `bin/`** keep to three forms, each at the start of its line, with the specifier in
  double quotes: `import { … } from "…";`, `export const` or `export function` with one name, and
  `export { … } from "…";`. In braces stand names alone, with an `as` where one is renamed: no comment and no
  `default`. There is no dynamic import, no circle of imports, no `import.meta` and no top-level `await`. Every module
  holds to this already, though nothing asked for it. From here on another form fails the build and its tests, which
  name the file and the line of a statement they cannot take. A module that needs one brings it to
  `scripts/built-file.js` and that file's tests in the same change.
- **A module of `src/` or `bin/` reads no file that stands beside it.** The built file is one file, alone in its folder:
  what the package needs of the contract it holds in its code, as the preview's colours stand in
  `src/preview/palette.js`.
- **A new command** joins `COMMANDS` and is in the built file with no other edit.
- **A new kind of board** in `boardKinds` is run by `elements` and is in the built file with no other edit. The answer
  to data that no kind reads lists its schemas too, and the integration test of `elements` holds that answer word for
  word.
- **A kind whose board has more than one data file** needs a second form of the command line, since `elements` reads
  one, as each kind of today does.
- **A new fixture board** raises the count of 23 that the integration test of `elements` asserts, so that no board is
  left out unseen.
- **The order of a document's fields** is now relied on: `boardElements` writes `schema` first, and the command knows a
  file of its own by that. A change of the order, or a new major of `board-elements`, changes `DOCUMENT_START` in
  `src/cli/elements.js` with it.
- **Node's floor** stands in the README's section on the built file as well, and moves there with `engines.node`. The
  file's own head takes it from the manifest.

## 3. Adoption

- **`preview`** takes `problemLine` from `src/cli/problems.js` in this change; no copy stays in `preview.js`.
- **`test/gating/boards/write-expected.js`** stays as it is. It writes the expected documents over many lines, so that a
  change of one is read line by line; `elements` writes one line, for a program to read.
- **The end-to-end tests of the three kinds** (`test/e2e/boards/`) stay as they are: each goes as a consumer of the
  package goes, by its exported name, and only then runs the program on what it made. The same way by the program alone
  is a case of the program's own test.
- **The README's examples** of the three kinds stay as they are: they show the library, and the command has a section of
  its own before them.
- **The skill's strict option parser** stays in the skill, and no port of it is made: `elements` reads its line with
  `readArguments`, as `preview` does.
- **The scripts of the dashboards skill** take the built file with the design's follow-up F2, and none does before
  (section 4).

## 4. Sibling units

Eight siblings have landed, [#4][i4] to [#11][i11], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. What passes at each seam is in [`plan.md`](plan.md#interfaces-with-sibling-units);
what binds each later unit:

- **[#13][i13] `js-first-release`:**
  - The release sets the version in `dashboards-js/package.json` first and makes the file after it, by `npm run build`,
    since the file's first line gives the manifest's version. The file it attaches is
    `dashboards-js/dist/dashboards-js.cjs`, and its record holds the size and the SHA-256 that the build prints: the
    same source gives the same bytes on every system, so the file can be made again from the tag and compared.
  - The README's sections on the command and on the built file, and the CHANGELOG's bullet, are part of its account of
    the tooling. The command line and the built file are Experimental at that release.
  - Acceptance 1 of the design, for module 1, holds in two parts: Node alone makes the built file, and the tests run
    after `npm ci`, since they import the JSON Schema validator.
  - The boards that are not at hand here are run by then, and the pages of real boards looked at (section 6).
- **[#14][i14] `gradle-build`:** `dashboards-js/scripts/` is source, and `dashboards-js/dist/` the module's only output.
  `.gitignore`'s closing comment, which names the change that adds the Gradle build, is still that unit's to reword. The
  job `dashboards-js` has one more step and the same two names.
- **[#18][i18] to [#21][i21]**, the kinds of board in Kotlin: nothing binds them. A comparison of the two languages on a
  real board, which no fixture board can stand for, has its JavaScript side in one command.
- **[#22][i22] `kotlin-desktop-workspace`:** nothing binds it, and nothing of module 1 does its work. To find a
  checkout's boards is that unit's: by the [design's non-goals](../architecture.md#4-non-goals) and [the
  plan's](plan.md#non-goals) no JavaScript finds, watches or serves boards, and `elements` reads the one data file it is
  given. A script that wants the documents of all the boards of a checkout runs the command once for each data file.
- **[#15][i15] and every other later unit:** nothing. A document `elements` writes is one a writer of the contract
  writes, on one line with a final line feed, and any reader of the contract reads it.
- **The design's follow-up F1**, the state boards: their data stands in several files, `state.json`, the registry
  `systems.json` and a `workspace.dsl`, so a kind of theirs may need the second form of the command line (section 2).
- **The design's follow-up F2**, by which the dashboards skill takes the library: one file with nothing beside it,
  copied at a named version and checked by its SHA-256; run with Node 22.12.0 or a later release, or required by a
  script, with no warning at that floor; exit code 0 for a file written or for help, 1 for a file and 2 for the command
  line; and exports that are frozen, the entry point's and no others.

## 5. Neighbouring issues

- **[#1][i1]**, the tracking issue: #12 is the ninth of its units, #4 to #13, which land in that order, and the last
  before the module's first release.
- **[#4][i4] and [#5][i5]**, closed: the foundation and the contract. Their records need no note.
- **[#6][i6]**, closed: the elements and the registry. Its follow-up on this unit is closed (section 6).
- **[#7][i7]**, closed: the preview. Its follow-up on this unit is closed (section 6), and two points that its record
  leaves to this unit are settled: `elements` replaces a file that begins as its own documents do, and no other; and the
  built file keeps the text of the page's script, on which assumption A3 of [its
  plan](../7-js-preview/plan.md#assumptions) rests.
- **[#8][i8]**, closed: the repository work board. By its record `elements` can take the place of `write-expected.js`
  once it writes the same form. It writes another, so `write-expected.js` keeps its place (section 3).
- **[#9][i9], [#10][i10] and [#11][i11]**, closed: the org work board and the issue board. Each left the run over real
  boards to this unit, which runs those at hand; the rest stays open (section 6).
- **[#40][i40]**, open, a file's path that names a drive: `elements` writes what a kind makes and `validate` takes. The
  repair is the pattern's and reaches the command with no edit.
- **[#41][i41] and [#42][i42]**, open, `validate`'s reading of inherited fields and its time on deeply nested elements
  that share a key: `elements` calls `validate` on every document it makes. It does so in a process of its own, where
  nothing gives an object a field to inherit, and each document of a kind holds a key once, so it meets neither.
- **[#43][i43]**, open, an addition to the design: a repository keeps its boards' data, and a released version of this
  library draws them. How a repository obtains that version is one of the questions it has to answer; the built file is
  a form of it that needs Node alone.
- **[#49][i49], [#50][i50], [#52][i52], [#53][i53] and [#54][i54]**, open, defects of the kinds of board, the two work
  boards' above all: a document `elements` writes has each until it is repaired in the kind, and nothing here changes
  with the repair.
- **[#55][i55]**, open, the work outside a tracking board that a unit waits for. For a roadmap that names such work,
  `elements` prints the kind's problem, by its rule and its place, and writes nothing; and in the document of a tracking
  board, an outside issue that is closed still holds its unit up.
- **Outside this repository**, nothing changes, and nothing holds the unit up. The dashboards skill does not know the
  built file until F2.

## 6. Follow-ups

**Closed by this change:**

| Follow-up of | What it was | How |
|---|---|---|
| [#6](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves) | The `elements` command and the built file | Both built |
| [#7](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves) | The `elements` command beside `preview`, and the one built file with the page's script unchanged | Both built; the script's text is found whole in the file, and a page the file writes is compared with the source's, byte for byte |

**Met in part:** the kinds run on real boards, which
[#9](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves),
[#10](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) and
[#11](../11-js-plan-board-tabs/consequences.md#6-follow-ups) left to this unit. Every board at hand is run
([`final-implementation.md`, The run over real boards](final-implementation.md#the-run-over-real-boards)), and the rest
is the third follow-up below.

**Left by this unit**, each still open:

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **Closed** ([issue 13][i13]): both runs of [pull request 60][pr60] passed. Both runs of continuous integration on the change's pull request, on Linux and on Windows, and the Windows run's type check | The change's pull request, before it merges | The first run of this change on Windows: the build, the paths, and the file's bytes, whose SHA-256 each run prints |
| **Closed** ([issue 13][i13]): they show the Tooling as built. The repository's state boards, which show the `elements` command and the built file as planned | The landing, which refreshes them | The state boards show the Tooling whole |
| **Closed** ([issue 13][i13]) for the public repositories, whose boards are all run ([the run](../13-js-first-release/final-implementation.md#the-real-boards-through-both-commands)). The private repositories' boards are [#13's follow-up](../13-js-first-release/consequences.md#6-follow-ups). The organization's own org work board and the issue boards and work boards of its other repositories, run through both commands | A machine that has their checkouts, before module 1's first release, [#13][i13], at the latest. A board refused in a form that no issue names yet, or a page that is wrong, gets an issue of its own | The forms of the data shown on every real board, and not on the boards of three repositories alone (section 7) |
| **Closed** ([issue 13][i13]) for the public repositories: all 108 pages opened in two browsers, and of each the first screen of its head and of its main Tabs looked at ([what was seen and what was not](../13-js-first-release/final-implementation.md#the-real-boards-through-both-commands)); what was wrong has issues of its own. The rest of the pages, and the private repositories', are [#13's follow-ups](../13-js-first-release/consequences.md#6-follow-ups). The pages that `preview` writes of real boards, looked at in a browser | By hand, before module 1's first release, [#13][i13], at the latest, with the reading of the expected documents that [#11](../11-js-plan-board-tabs/consequences.md#6-follow-ups) leaves. A page that is wrong gets an issue of its own | The pages of real boards seen to look right, and not only written with no fault found |
| The built file attached to a release | [#13][i13] | The file a consumer takes, at a version and with a hash |
| The dashboards skill takes the file: its scripts' rules on the boards' data become calls into it | The design's follow-up F2, in the skill's repository, after the first release | One source for the boards' data rules |

## 7. Known gaps

What the plan accepts as limits is in its [Risks & edge cases](plan.md#risks--edge-cases). These are the ones that a
later change or a user can run into:

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| **Noted 2026-12-29 ([issue 13][i13]):** the first line says `0.1.0` from this change on, released or not. The built file in a checkout is as old as its last build: `dist/` is ignored and nothing makes the file anew. Between releases its first line gives one version, `0.1.0-SNAPSHOT`, whatever the source was | The build is quick and prints the SHA-256, which tells two files apart; continuous integration makes its own | A person runs last week's file, and a board is drawn as the kinds had it then |
| **Noted 2026-12-29 ([issue 13][i13]):** the public repositories' are run, the private ones' are not. The boards of the organization's other repositories, and its own org work board, are not run through the kinds | The boards at hand, of three repositories, and the fixture boards; a refusal names the rule and the place (section 6) | A real board holds a form that no board at hand has, and `elements` refuses it |
| Of the real boards in a private repository only counts and the rules that refused are on record | Whoever has that repository can run them again | A board there is refused for a reason its rule alone does not tell, and the record does not say so |
| The command `dashboards` after an install is started once, by hand, on Linux. No test installs the package, and none starts it by that name on Windows, where npm writes the command that starts it | The gating test of the manifest, for `bin` and the file's first line; on Linux the program started by its own first line | An install on Windows gives a command that does not start, and every test passes |
| One run does not always print every fault of a work board's data: issues nested deeper than 32 levels are looked for only in a repository's data that has no other fault ([the plan's requirement 2](plan.md#requirements)) | The other faults are printed together, and the run after they are mended prints the nesting. Nothing is written until none is left | A person mends all that was printed, and the next run prints one fault more |
| The builder does not check a name imported from one of Node's own modules: in the built file such a name is `undefined`, where an import would end the program | The test sets, which run the source, where Node checks it | A build of a source that was never run gives a file that fails only where the name is used |
| The builder refuses a list in braces that has a name with `default` as a part set off by `$` or by a letter beyond ASCII, such as `$default` or `édefault`, as it does the word itself | The refusal names the file and the line; no name of the source has such a part | A source that Node runs is not built until the name is changed, or `FROM` in `dashboards-js/scripts/built-file.js` looks for a whole name |
| A program whose last line is a `//` comment with no line feed after it cannot be built: the brace that closes its block falls into the comment, and the build ends in `SyntaxError: Unexpected end of input`, which names no line of the source | `insert_final_newline` in `.editorconfig`. Nothing is written, and the former file stands | The source runs and its build fails, until a line feed ends `dashboards-js/bin/dashboards.js` |
| A line of a template or of a comment that is, word for word, one of the three forms would be changed in the built file, and the build says nothing | The rule in `CONTRIBUTING.md`, which no line of the source breaks; the documents and pages of the built file compared with the source's | A text the program prints or writes differs between the built file and the source |
| Code that asks whether `module`, `exports`, `require`, `__filename` or `__dirname` is there gets another answer in the built file, a CommonJS script, than in the source, whose files are ES modules | No file of `src/` or `bin/` asks; the documents, the pages and the exports of the built file compared with the source's | A module takes one way in the source and another in the built file |
| A document this command wrote for an earlier major of `board-elements` is not known as its own | The answer says that the file is left as it is; it is deleted by hand | The command refuses to replace a document that it wrote itself, before the contract moved |
| No test reads the workflow, its new step among it | The rules in `CONTRIBUTING.md`; the two runs read on the pull request | The step goes with a later change, the built file is made by no run, and both checks pass |
| The README's commands, which no test reads | Their run once as written | An option is renamed, the README still gives the old name, and every test passes |

## 8. The plan's assumptions and follow-ups, as built

How each of [`plan.md`'s assumptions](plan.md#assumptions) stands with the build. **None has failed.** A3 is still to be
shown.

- **A1, the source keeps to the three forms of import and export: holds.** The build and its gating test take every
  module. Should one be written in another form, both fail, by the file and the line; the module is then written in one
  of the three, or the builder learns the form with a case for it.
- **A2, no other program's file that a person names as `--out` begins as this command's files do: stands.** No such file
  is known, and no file of this repository begins so. It fails if another writer of `board-elements/1` documents writes
  them on one line with `schema` first and a person names such a file as `--out`: it is replaced. What it held is made
  again from its data; a mark that tells whose a document is would be the contract's to add.
- **A3, Windows behaves as Linux does for the build, the program's first line and the paths: not shown yet.** The
  Windows run on the change's pull request is the first to show it (section 6). If that run fails, the builder or the
  test changes before the change lands. **Noted 2026-12-29 ([issue 13][i13]):** it holds: both runs of [pull request
  60][pr60] passed, and the Windows run printed the same bytes as the Linux run.
- **A4, the program's name `dashboards` meets no other command on a machine that installs it: stands.** It met none in
  the one install made ([`final-implementation.md`, The other runs by
  hand](final-implementation.md#the-other-runs-by-hand)). Of two commands of one name the first on the path runs. Should
  one be met, the name in `bin` changes before the first release; after it, that is a breaking change of an Experimental
  surface.

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) stand in section 6, each still open. The build adds one to
them: the look at the pages of real boards in a browser.

[i1]: https://github.com/SpartanLaboratories/.dashboards/issues/1
[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i10]: https://github.com/SpartanLaboratories/.dashboards/issues/10
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i14]: https://github.com/SpartanLaboratories/.dashboards/issues/14
[i15]: https://github.com/SpartanLaboratories/.dashboards/issues/15
[i18]: https://github.com/SpartanLaboratories/.dashboards/issues/18
[i21]: https://github.com/SpartanLaboratories/.dashboards/issues/21
[i22]: https://github.com/SpartanLaboratories/.dashboards/issues/22
[i40]: https://github.com/SpartanLaboratories/.dashboards/issues/40
[i41]: https://github.com/SpartanLaboratories/.dashboards/issues/41
[i42]: https://github.com/SpartanLaboratories/.dashboards/issues/42
[i43]: https://github.com/SpartanLaboratories/.dashboards/issues/43
[i49]: https://github.com/SpartanLaboratories/.dashboards/issues/49
[i50]: https://github.com/SpartanLaboratories/.dashboards/issues/50
[i52]: https://github.com/SpartanLaboratories/.dashboards/issues/52
[i53]: https://github.com/SpartanLaboratories/.dashboards/issues/53
[i54]: https://github.com/SpartanLaboratories/.dashboards/issues/54
[i55]: https://github.com/SpartanLaboratories/.dashboards/issues/55
[pr60]: https://github.com/SpartanLaboratories/.dashboards/pull/60
