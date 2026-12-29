# Issue #4 — The repository and the JavaScript package (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#4][i4], unit `repository-foundation` of
  [`../architecture.md`](../architecture.md#11-decomposition), the first unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `3be708d`.
- **Related:** [`plan.md`](plan.md) ([Assumptions](plan.md#assumptions), whose outcome is section 8,
  [Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for the values fixed at each seam,
  [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order);
  [`final-implementation.md`](final-implementation.md) for what was built, its measurements and its deviations from the
  plan; [`research/README.md`](research/README.md).

## 1. Published artifacts

None. `dashboards-js` is `"private": true` at `0.1.0-SNAPSHOT`, where its line starts: nothing goes to npm, no version
moves, and no tag or release is made. Module 1's first release, as `0.1.0`, is [#13][i13]'s.

## 2. Blast radius in this repository

Everything is new except `README.md`, which is rewritten from its one-line title. `LICENSE` and the design are
unchanged.

- **New at the root:** `.gitattributes`, `.gitignore`, `.editorconfig`, `CHANGELOG.md`, `CONTRIBUTING.md`, and
  `.github/workflows/ci.yml`, the repository's first workflow.
- **New in `dashboards-js/`:** `package.json`, `package-lock.json`, `tsconfig.json`, the gating tests of those three
  files, `test/gating/package.test.js`, `test/gating/package-lock.test.js` and `test/gating/tsconfig.test.js`, and a
  `.gitkeep` in each of `test/component/`, `test/integration/`, `test/deterministic/`, `test/e2e/` and
  `test/nonfunctional/`.
- **New elsewhere:** `contract/README.md` and `docs/README.md`.
- **The commands the repository gains,** from `dashboards-js/`: `npm test` and `npm run test:<set>`, which need Node
  22.12.0 or later and nothing installed; `npm ci`, which reaches the npm registry; and `npm run typecheck`, after it.
- **Line endings.** `.gitattributes` checks every text file out with LF, on Windows too, save the Windows command
  scripts, which the repository does not have yet. Every file the repository already tracks is LF in the index and in
  the working tree, so the attributes change none of them.
- **Ignored paths:** `node_modules/`, npm's debug logs, and the operating systems' and editors' own files. No `bin/`,
  `build/` or `out/` is ignored, so `dashboards-js/bin/` stays source.
- **Continuous integration** runs on every push and pull request to `main`, as the two checks `dashboards-js (Linux)`
  and `dashboards-js (Windows)`. It gates nothing until the repository settings are applied (section 6).
- **What refers to the new files:** nothing that exists. The design names them, and the architecture needs no change.

## 3. Adoption

Nothing to adopt. The repository held no code, and no file in it uses a mechanism this unit replaces. The build
framework's workflow, README, `CONTRIBUTING.md` and `CHANGELOG.md` are followed as a pattern, and nothing in that or any
other repository changes.

## 4. Sibling units

No sibling unit has landed, so every seam is pinned to the architecture. The values fixed at each seam are given in
full in [`plan.md`](plan.md#interfaces-with-sibling-units), and the build holds each as given there; what binds each
later unit, as built:

- **Every unit that adds to `dashboards-js` or tests in it, [#5][i5] to [#13][i13]:** its tests import Node's own
  modules and the package's own files and nothing that `npm ci` installs, so they run with nothing installed in both
  runs; it adds no dependency at run time and pins each development dependency to one release, which the manifest's
  gating test checks; it keeps the lock file's rules of `CONTRIBUTING.md`; it writes JSDoc only in the forms the coding
  rules allow; and a test file is `*.test.js` in `test/<set>/`, at the path of the module it tests below `src/`. The
  gating set also fails a folder under `test/` that is not one of the six sets, a test file directly in `test/`, a set
  script or `npm test` that leaves a set out, a `typecheck` script other than `tsc -p .`, and a `tsconfig.json` that
  departs from one of the settings its gating test names or names `compilerOptions` more than once
  ([`plan.md`, The type check](plan.md#the-type-check)); a unit that changes one of these on purpose revises its case
  in the same change, and checks a change to a setting the test does not name by hand against the rule in
  `CONTRIBUTING.md` (section 7). A unit whose tests or built file need an installed tool moves the install before the
  test sets in both runs, keeping the two check names, and revises the coding rule on tests in the same change. The
  workflow's comment above the step that runs the test sets says that the tests import only Node's own modules: the
  first unit whose tests import a file of the package's own, or of the contract, rewords it in the same change.
- **[#5][i5] `contract`:** its tests run in the package's set folders and reach the contract at `../contract/` from
  `dashboards-js/`; it rewrites the README's line on `contract/` and `contract/README.md`.
- **[#6][i6] `js-elements`:** the type check's `include` already covers `src/**/*.js`, so its first source file needs
  no change to the configuration.
- **[#7][i7] to [#11][i11]:** `src/preview/` and `src/boards/<kind>/`, added the same way.
- **[#12][i12] `js-tooling`:** `engines.node` `>=22.12.0`, from which `require()` loads an ES module without a flag;
  `bin/` neither ignored nor outside the check. A built file it writes under `src/` or `bin/` falls inside the type
  check; leaving it out takes an `exclude`, which revises the gating test of `tsconfig.json` in the same change.
- **[#13][i13] `js-first-release`:** the version line in `dashboards-js/package.json`, the tag
  `dashboards-js-<version>`, the CHANGELOG's section `## [dashboards-js 0.1.0] - <date>`, and `"private": true`. The
  gating test's version form accepts `0.1.0`. Node 22 leaves maintenance on 2027-04-30 (section 6).
  **Noted 2026-12-29 ([issue 13][i13]):** the form takes plain versions alone from this change on, and the lock
  file's gating test holds its two copies to the manifest's.
- **[#14][i14] `gradle-build`:** extends `.gitignore` with Gradle's and Kotlin's outputs by lines that do not catch
  `dashboards-js/bin/`, and rewords the file's closing comment, which names the change that adds the Gradle build, once
  those lines are there; takes `.gitattributes` (`gradlew` with LF, and the Windows command scripts stored with LF and
  checked out with CRLF; jars binary) and `.editorconfig` (four spaces for Kotlin and Gradle scripts, 120 columns); sets
  the library's version in both of its modules' scripts, as `CONTRIBUTING.md` says; adds its jobs to `ci.yml` beside
  `dashboards-js`, whose two check names stay as they are, and extends to its own checks the workflow's opening
  comment, which names those two; and adds its commands to `CONTRIBUTING.md` and the README and its checks to the
  ruleset's list. No test holds `ci.yml`, `.gitignore` or `.gitattributes`, its additions included (section 7): it
  checks those by hand.
- **[#23][i23] `project-site`:** adds the Pages source to `CONTRIBUTING.md`'s settings, and its Pages workflow beside
  `ci.yml`.
- **[#24][i24] `compose-theme` and [#33][i33] `spartan-layout`:** set their version lines where `CONTRIBUTING.md`
  says: one value in the scripts of the four Compose projects, and `app-spartan-desktop`'s script.

## 5. Neighbouring issues

- **[#5][i5]** and **[#14][i14]**, open, are blocked by #4 and can start once it lands; #14 also waits for the build
  framework's first release and its multiplatform library plugin.
- **[#1][i1]**, the tracking issue: #4 is the first of its units, #4 to #13, which land in that order.
- **Outside this repository**, the design places three changes before later units, none of them this unit's: the names
  of the architecture's section 6 in `.github`'s `boards.md`, before any committed text here uses them; the CHANGELOG
  rule's words for a module that is released and not published, in `.github`, before [#13][i13]; and this repository
  in the org work board's list of repositories, in the dashboards skill's repository.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **Closed** ([pull request 37][pr37]; section 8). The workflow's first two runs, `dashboards-js (Linux)` and `dashboards-js (Windows)`, both passing, the Windows run's install and type check among their steps | The change's pull request, before it merges | Acceptance 3 of [`plan.md`](plan.md#requirements) shown, and assumptions P2, P4, P5 and P6 settled; what a failed run, another check name or no run at all calls for is in section 8 |
| The repository settings `CONTRIBUTING.md` names to apply: the ruleset on `main` requiring the two checks, branches up to date, no force push and no deletion; head branches deleted on merge; the branch-update button; Actions, if it was turned off | The repository's settings, by hand, once the workflow has reported its two checks | Continuous integration that gates every merge to `main` |
| **Noted 2026-12-29 ([issue 13][i13]):** module 1's first version keeps the floor 22.12.0; the move is a change with a version of its own after it, before 2027-04-30. Node 22 leaves maintenance on 2027-04-30: the floor moves to the Node 24 line, `engines.node` and the manifest's gating test's floor with it, `@types/node` to the 24 line, and both runs to that floor | A change of its own; [#13][i13] plans how it stands to module 1's first release if that lands later | Module 1 on a maintained Node line |
| A TypeScript release after 7.1.2, or another `@types/node` | A change of its own, the manifest and the lock file together, from a tree with no `node_modules`; for a TypeScript release, the two lists of checks in the gating test of `tsconfig.json`, and the comment above the second, which names 7.1.2 and `alwaysStrict`, compared with the release's `tsc --all` in the same change | The check on the newer compiler, with whatever its new errors ask, and its new checks held as the present ones are |
| A run of the test sets on a newer Node line | A later unit whose code wants one, as a further matrix entry | The newer line covered, with the two check names unchanged |
| `CONTRIBUTING.md`'s line for the Kotlin library gives way to the build framework's own values | The design's follow-up F13, after the framework's issues 17 and 21 | One place for the library's version |

## 7. Known gaps

Module 1's test sets hold module 1 and none of the repository's own files ([`plan.md`, Design](plan.md#design)), so
two parts of the repository are held by no test. Of module 1's own files, `tsconfig.json` is held only in what its
gating test names: its settings by name, and the key `compilerOptions` named once
([`plan.md`, The type check](plan.md#the-type-check)).

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| No test reads `.github/workflows/ci.yml`: the two runs' names, which the ruleset requires once it is applied; the triggers, with no path filter; no condition on the job or on the step that runs the test sets; the read-only token; the actions pinned to release commits; the checkout that keeps no token in the clone's git configuration; Node at the floor | The workflow's comments and `CONTRIBUTING.md`'s section on continuous integration, against which each change to the workflow is checked by hand | A renamed run or a path filter leaves the required checks pending, and every pull request waits; a condition that skips the job or the test step reports success with no test run, which only the run's log shows |
| No test reads `.gitignore` or `.gitattributes`: no line may ignore `dashboards-js/bin/`, and every text file is checked out with LF | The two files' comments; the Gradle build ([#14][i14]), which adds the next lines, keeps the rule (section 4); `git check-ignore -v dashboards-js/bin/<file>` names a line that breaks it | Files under `dashboards-js/bin/` left out of the commits; text files checked out with CRLF on Windows |
| No test holds what the gating test of `tsconfig.json` does not name: of the file, `skipLibCheck`, the environment and how imports resolve (`target`, `lib`, `module`, `moduleResolution`, `paths` and the like), and an option whose `true` loosens one rule, such as `allowUmdGlobalAccess`; and, in a checked file, a `// @ts-nocheck` line | The rule in `CONTRIBUTING.md` that the file checks every `.js` file of `src/`, `bin/` and `test/` strictly, with none of its checks turned off, against which each change to the file is checked by hand; for a wider `lib`, the runs on Node 22.12.0, where a test that calls a later API fails | The test sets and the type check pass, and the check finds less than it did, which only a reading of the change shows |

A test that held the first two would sit outside module 1's test sets, and none is planned. Holding every setting of
`tsconfig.json` would take each option the compiler has, or the file's whole text, so its gating test holds by name
the settings that keep the check whole.

## 8. The plan's assumptions, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed. P1 and P3 hold in the build. P2, P4, P5 and P6 rest on
what only continuous integration runs, and the workflow's first two runs, on the change's pull request, settle them
(section 6).

> **Settled 2026-12-20 ([pull request 37][pr37]):** the workflow's first two runs passed. On the pull request (its
> head `41f7945`), `dashboards-js (Linux)` and `dashboards-js (Windows)` both passed at Node 22.12.0, and both passed
> again on `main` after it merged as `0b137e8`, so P5 and P6 hold. In both runs `npm test` ran the gating set's
> fifteen cases, all passing, beside the five sets' globs that match no file, the Windows run's through `cmd.exe`, so
> P4 holds; a set's own script for a set with no test, run alone, is in neither run, as P4 says. Each time, the
> Windows run installed four packages from the lock file written on Linux and the type check after the install
> passed, so P2 holds. The bullets of P2, P4, P5 and P6 below, which read "to be confirmed", and acceptance item 3 of
> [`final-implementation.md`](final-implementation.md#acceptance), which reads "Not shown yet", are no longer
> current: that item is shown.

- **P1, TypeScript 7.1.2 reads the package's JSDoc, the `lib` names and every option of the type check: held.** 7.1.2
  takes every option and both `lib` names of `tsconfig.json` and checks the three gating test files
  ([`final-implementation.md`, Measurements](final-implementation.md#measurements)). Those files use `@typedef`,
  `@property` and `@type`. The other forms the coding rules allow were checked on 2026-12-20 with the tree's 7.1.2
  and `tsconfig.json`, in a sample outside the tree: a union of `Readonly` object types narrowed to `never`,
  `@template` with and without a constraint, `@import`, `@overload` on a function declaration, `@implements` with a
  `@readonly` field, `@type {const}` and `@satisfies` pass, and their negative cases fail as
  [F3](research/jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it) says;
  `@overload` on an arrow function is ignored without an error, and an `@enum` is no type.
- **P2, `npm ci` with npm 10 installs the matching compiler from a lock file written on another system: to be
  confirmed** by the Windows run's install, from the lock file written on Linux, and the type check after it. If it
  fails, the type check moves to the run of the system the lock file is written on, and `CONTRIBUTING.md` says so.
- **P3, the 7.x line suits the package: held.** 7.1.2 installs from the lock file and checks the package with its
  configuration as planned ([`final-implementation.md`, Acceptance](final-implementation.md#acceptance), item 2).
- **P4, a glob that matches no file is an empty, passing run on Node 22.12.0, and the quoted globs reach Node whole
  through `cmd.exe`: to be confirmed** by both runs, whose `npm test`, on 22.12.0, hands Node the five sets' globs
  that match no file beside the gating set's, and by the Windows run, whose gating set must run its fifteen cases
  through `cmd.exe`. A set's own script for a set with no test, run alone, is in neither run: on 22.12.0 it rests on
  Node's source ([`plan.md`, Current state](plan.md#current-state)), and on 22.24.0 it passes. If either fails, the
  sets' scripts take another form that runs on both systems with an empty folder, and the manifest's case on the
  scripts changes with them.
- **P5, the two checks are named `dashboards-js (Linux)` and `dashboards-js (Windows)`: to be confirmed** by the names
  the first run reports. If they differ, `CONTRIBUTING.md`, the workflow's opening comment and the ruleset take the
  reported names.
- **P6, Actions is enabled: to be confirmed** by the workflow's first run. If it does not run, Actions is enabled with
  the settings of section 6.

[i1]: https://github.com/SpartanLaboratories/.dashboards/issues/1
[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i14]: https://github.com/SpartanLaboratories/.dashboards/issues/14
[i23]: https://github.com/SpartanLaboratories/.dashboards/issues/23
[i24]: https://github.com/SpartanLaboratories/.dashboards/issues/24
[i33]: https://github.com/SpartanLaboratories/.dashboards/issues/33
[pr37]: https://github.com/SpartanLaboratories/.dashboards/pull/37
