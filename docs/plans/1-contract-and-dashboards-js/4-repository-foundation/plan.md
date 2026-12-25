# Implementation plan: the repository and the JavaScript package

Covers: `SpartanLaboratories/.dashboards#4`, "The repository and the JavaScript package", a sub-issue of tracking
issue `SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md), unit `repository-foundation`
([section 11](../architecture.md#11-decomposition), unit 1).

Branch: `feat/issue-4-repository-foundation`.

This plans the repository's foundation: its root files and documents, `dashboards-js` as an empty npm package with its
test sets, its type check and its job in continuous integration, `contract/` and `docs/` with their READMEs, and the
repository settings to apply by hand.

Status: planning only. No version moves: `dashboards-js` starts its line at `0.1.0-SNAPSHOT`, and the unit releases
nothing.

## Requirements

The unit lays the repository's foundation as the first unit of the design. It lands on its own, leaves the repository
building with its tests passing, adds its part to the README and its entry to the CHANGELOG
([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)), and
consists of:

- **The root files.** The README's first account of the project, rewritten from its one-line title; the existing
  Apache-2.0 `LICENSE`, unchanged; `CHANGELOG.md` with its Unreleased section and this unit's entry;
  `CONTRIBUTING.md` (the four version lines, where each is set, which artifacts share one, the tags, the commands, and
  the repository settings); `.gitignore`, `.gitattributes`, `.editorconfig`.
- **`dashboards-js/`** as an empty npm package at `0.1.0-SNAPSHOT`, with one folder per named test set, its type check
  and its job in continuous integration.
- **`contract/` and `docs/`**, each with its README.
- **The repository settings**, named in `CONTRIBUTING.md` for applying by hand.

Two requirements fix the package's and the workflow's shape:

1. **Continuous integration runs every test set on Linux and on Windows, at Node 22: one job in two runs, which are two
   required checks. The type check runs in one of the two runs.**
2. **The package holds no source file yet. Its gating set, in `test/gating/`, checks the package's own files against
   what the design states for module 1: the manifest, the lock file and the type check's configuration, each in a
   test file of its own. The type check covers the test folder now, and `src/` once it exists.**

What the design states for module 1, which the manifest's gating test holds it to
([§6.2](../architecture.md#62-module-1-dashboards-js), [§5](../architecture.md#5-the-repositorys-layout),
[§4](../architecture.md#4-non-goals), [§8.8](../architecture.md#88-the-organizations-rules)):

- plain JavaScript in ES modules, `"type": "module"`;
- no dependency at run time: no `dependencies`, and none of `optionalDependencies`, `peerDependencies` or
  `bundleDependencies` (nor npm's other spelling of the last, `bundledDependencies`);
- the floor `engines.node` `>=22.12.0`: the oldest Node line still maintained when this unit is planned is 22, and from
  22.12.0 `require()` loads an ES module without a flag ([§2.7](../architecture.md#27-outside-facts-this-design-rests-on)),
  which unit 9's built file relies on;
- the name `@spartanlaboratories/dashboards`, the dot of the repository's name left out;
- `"private": true`: nothing goes to npm in the first releases;
- a version of the line's form: `X.Y.Z-SNAPSHOT` before the first release and `X.Y.Z` after, with no trailing letter.
  npm reads `0.1.1a` as the pre-release `0.1.1-a` and orders it below `0.1.1`, so a fix to module 1 moves MinorChange,
  which the organization's scheme allows
  ([R-1071](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md#the-scheme)),
  and never takes a letter.

The manifest's gating test also holds the type check's development dependencies to exact pins, each test set to the
script that runs it, and the type check's script to `tsc -p .`. The lock file's gating test holds it to every system's
compiler. The configuration's holds `tsconfig.json`, by name, to the settings that keep the check whole: every setting
in the file itself, in one `compilerOptions` object, every `.js` file of `src/`, `bin/` and `test/` read and checked,
strictly, with each of its checks on, nothing emitted and the Node type definitions loaded
([The test sets](#the-test-sets); [The type check](#the-type-check) names each setting the gating tests hold, and what
they do not hold). None of them reads a file of the repository outside the package ([Design](#design)).

**Acceptance.**

1. From a clean clone, with Node alone and nothing installed, every test set runs and passes.
2. After `npm ci` in `dashboards-js/`, the type check passes, and it fails on a type error: it is not vacuous.
3. Continuous integration runs every test set on Linux and on Windows, and the type check on Windows, on every push and
   pull request to `main`, reported as the two checks `dashboards-js (Linux)` and `dashboards-js (Windows)`.
4. The README describes only what exists, the four modules as planned, and module 1's commands.
5. `CHANGELOG.md` is in the Keep a Changelog layout, with this unit's entry under `## [Unreleased]`.
6. `CONTRIBUTING.md` supplements the organization's guide: it links it and restates nothing of it.
7. The commit scan finds nothing in any file the unit writes, and none of those files uses a name that the
   architecture's [section 6](../architecture.md#6-system-inventory) introduces and `boards.md` does not hold yet.
8. Nothing changes outside the repository.

These carry the design's acceptance 1, 6, 8 and 10 ([§1](../architecture.md#1-requirements)) as far as unit 1 reaches:
module 1's tests with Node alone (its built file is unit 9's), its release with nothing but Node (unit 10), its own
CHANGELOG sections and tags (named here, first used by unit 10), and a clean commit scan.

## Current state

**Baseline.** `main` at `3be708d`, the merge of #36, which brought the design. Read on 2026-12-20, with the GitHub
API on the same day.

- **The tree.** `LICENSE` (GitHub's Apache-2.0 text, from the initial commit `e29c155`, the same text SpartanGraphics
  has); `README.md`, one line, `# .dashboards`, with no final newline;
  `docs/plans/1-contract-and-dashboards-js/architecture.md`. Nothing else: no `.gitignore`, `.gitattributes`,
  `.editorconfig`, `CHANGELOG.md`, `CONTRIBUTING.md`, `contract/`, `dashboards-js/` or `.github/workflows/`. No
  tracked file has CRLF endings. The issue folder adds this plan's [research](research/README.md).
  `docs/plans/.live/` is ignored through `.git/info/exclude`, where the boards' tooling keeps it in every checkout; no
  `.gitignore` names it.
- **The repository on GitHub.** Public (`"private": false`, `"visibility": "public"`), as the design has it
  ([§3](../architecture.md#3-assumptions), A10). Default branch `main`; merge commits only (`allow_merge_commit`
  true, squash and rebase off), as the organization's merge strategy requires
  ([R-1067](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#merge-strategy));
  `delete_branch_on_merge` false; `allow_update_branch` false; issues on; GitHub Pages off; licence detected as
  Apache-2.0. No ruleset, and `main` is not protected. No workflow exists. Whether Actions is enabled is readable only
  with administrator access; a public repository has it on unless it was turned off.
- **The issue's links.** #4 is blocked by nothing and blocks #5 (`contract`) and #14 (`gradle-build`). Tracking issue
  #1's sub-issues #4 to #13 are all open: no sibling has landed, so every seam below is pinned to the architecture.
- **The repositories the design read** have not moved since its baselines (`.github` `e35ab25`, the dashboards skill's
  repository `3dacf87`, `SpartanLabsBuildFramework` `007976c`, `SpartanUI` `721762d`, `SpartanGraphics` `d90f9e4`,
  `OrganizationPage` `3219603`), and the citations the unit rests on hold:
  `.github/policy/public-surface/versioning.md:8-9` and `:21-22` (a repository's `CONTRIBUTING.md` says where a
  version is set and which artifacts share it); `.github/policy/documentation/readme-changelog.md:20-25` (a section
  per module version); `.github/policy/testing/README.md:47`; `.github/CONTRIBUTING.md:41` and `:49-51`; the build
  framework's design `:185-188` (one tag per module, `<artifactId>-<version>`).
- **`boards.md` does not hold the names section 6 of the architecture introduces**
  (`.github/policy/nomenclature/boards.md` at `e35ab25`). Every file this unit writes words around them, as the
  architecture's [§1](../architecture.md#1-requirements) "What is built" words the modules.

**Outside facts the unit rests on.**

| Fact | Source, and when it was read |
|---|---|
| Node 22 is in maintenance until 2027-04-30, the oldest line still maintained; 24 is in maintenance from 2026-10-20 to 2028-04-30; 26 is the active LTS line since 2026-10-28 | <https://raw.githubusercontent.com/nodejs/Release/main/schedule.json>, 2026-12-20 |
| On Node 22.24.0, `node --test` with a quoted glob that matches no file runs 0 tests and exits 0; a folder path given to `--test` is taken as a module and fails (`MODULE_NOT_FOUND`, exit 1); a bare `node --test` takes every `.js` under any `test/` folder, helpers included | runs on Node 22.24.0, 2026-12-20 |
| Node 22.12.0's runner reports "Could not find" only when no pattern has glob magic, and sets a failing exit code only for a run that does not succeed, so a glob that matches nothing is an empty, passing run there too | Node's source at tag `v22.12.0`: `lib/internal/test_runner/runner.js` (`createTestFileList`), `lib/internal/main/test_runner.js` |
| TypeScript with no file to check stops with TS18003 and exit status 2 | 6.0.2 run, 2026-12-20; 7.1.2 by its source ([F8](research/jsdoc-type-check.md#f8-when-the-configuration-matches-no-file)) |
| npm 10.9.9 accepts `0.1.0-SNAPSHOT` and orders it below `0.1.0`; it reads `0.1.0a` as `0.1.0-a`, below `0.1.0` | runs with npm 10.9.9, 2026-12-20 |
| TypeScript's maintained line is 7.x; 6.0 gets no further release. 7.x checks JSDoc as TypeScript syntax, reads every form the package's later code needs, and dropped the Closure and legacy forms | [F1](research/jsdoc-type-check.md#f1-the-7x-line-is-typescripts-maintained-line-and-the-6x-line-gets-no-further-work), [F2](research/jsdoc-type-check.md#f2-what-7x-reads-in-javascript-and-what-it-dropped), [F3](research/jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it) |
| 7.x's compiler comes from 21 optional dependencies, one per system and processor. npm 10, which Node 22 bundles, can lose the other systems' entries when the lock file is regenerated over an existing `node_modules` (npm/cli#4828, fixed in npm 11.3.0 and not in 10) | [F4](research/jsdoc-type-check.md#f4-how-7x-is-installed-and-what-happens-when-its-binary-is-missing), [F5](research/jsdoc-type-check.md#f5-how-npm-records-platform-specific-optional-dependencies-and-the-known-failure) |
| `@types/node` 22.20.8 describes the API up to 22.20, ahead of the floor (`registerHooks`, from 22.15.0, is one such API); `types` must name `node`, since its default is `[]` | [F6](research/jsdoc-type-check.md#f6-typesnode-for-the-node-22-floor) |
| `tsc` 7.x refuses file paths on its command line when a `tsconfig.json` is present | [F7](research/jsdoc-type-check.md#f7-compiler-options) |
| `actions/checkout` `v7.0.1` is commit `3d3c42e5aac5ba805825da76410c181273ba90b1` (the build framework's pin too); `actions/setup-node` `v7.2.0` is commit `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`. Both are lightweight tags, so the hashes are the commits | `git ls-remote --tags`, 2026-12-20T02:46Z |
| `actions/setup-node` `v7.2.0` has the input `package-manager-cache`, default `true`, which turns on npm caching by itself when `package.json` names npm as its package manager; it caches npm's download cache, never `node_modules`; `package-manager-cache: false` turns the automatic caching off | the action's `action.yml` and `README.md` at that commit, 2026-12-20 |
| A workflow that a path filter leaves out keeps its required checks pending; a job that an `if:` skips reports success; a run started by hand satisfies no required check | the build framework's research on its workflow, `docs/plans/1-jvm-build-framework/5-ci/research/README.md`, "What the questions take as given" and "The workflow, its required checks and the ruleset", at `007976c`, read 2026-12-20 |
| TypeScript 7.1.2 takes a `tsconfig.json` with a line comment and checks as before (exit 0); `JSON.parse` refuses the same file with a `SyntaxError`. `readdirSync` with `withFileTypes` tells a folder from a file, and a `.DS_Store` beside the set folders is a file | runs with TypeScript 7.1.2 and Node 22.24.0, 2026-12-20 |
| Of the checks TypeScript 7.1.2 has on by default, a configuration can turn off the eight that `strict` turns on (`noImplicitAny`, `noImplicitThis`, `strictBindCallApply`, `strictBuiltinIteratorReturn`, `strictFunctionTypes`, `strictNullChecks`, `strictPropertyInitialization`, `useUnknownInCatchVariables`), `forceConsistentCasingInFileNames` and `noUncheckedSideEffectImports`, each by `false` alone; it refuses `alwaysStrict`, `esModuleInterop` and `allowSyntheticDefaultImports` set to `false` (TS5108) and the options it removed (TS5023). `noCheck` set to `true`, in `tsconfig.json` or as `--noCheck` on the command line, lets a planted type error through with exit 0. An `extends` field brings in the other file's `exclude` and options, as `tsc --showConfig` shows. `skipLibCheck`, `allowUnreachableCode` or `allowUnusedLabels` set to `false` checks more | `tsc --all`, and runs with TypeScript 7.1.2, 2026-12-20 |
| TypeScript 7.1.2 merges two `compilerOptions` objects of one `tsconfig.json`, with no diagnostic, the later object's value winning where both set one, and reads a key spelt with an escape sequence, such as `"compiler\u004fptions"`, as the same key. `JSON.parse` keeps only the last of a key given twice, so a setting in an earlier object, such as `noCheck` set to `true`, is in force for the compiler and absent from what `JSON.parse` returns | runs with TypeScript 7.1.2 (`tsc --showConfig`, a planted type error) and Node 22.24.0, 2026-12-20 |

The research behind the checker is [`research/README.md`](research/README.md) (its
[Verification](research/README.md#verification) and [Summary](research/README.md#summary)) and the findings
[`research/jsdoc-type-check.md`](research/jsdoc-type-check.md).

**Precedent the unit follows.** The build framework (`SpartanLabsBuildFramework`) is the organization's newest
repository of the same form:

- its workflow (`.github/workflows/ci.yml`): push and pull request to `main` and `workflow_dispatch`, no path filter
  and no job-level `if:`, `concurrency` that cancels a pull request's older run, `permissions: contents: read`,
  `persist-credentials: false` on every checkout, every action pinned to a release's commit with the release in a
  comment, a `timeout-minutes` on every job, and the jobs' names as the ruleset's contract, said in its
  `CONTRIBUTING.md` ("Continuous integration");
- its README (a purpose paragraph; Status; the modules; Building; Testing; Continuous integration; Documentation;
  Licence) and its `CONTRIBUTING.md` (it links the organization's guide and adds Coding rules, the commands as a table,
  Continuous integration, Commit scopes, Versioning);
- its `CHANGELOG.md` (Keep a Changelog 1.1.0, `## [Unreleased]` / `### Added`), whose header links the versioning rule
  at a path `.github` no longer has;
- its `.gitattributes` (`* text=auto`, `gradlew` LF, `*.bat` CRLF, jars and PNGs binary) beside the dashboards skill's
  (`* text=auto eol=lf`), and its `.gitignore` (build outputs, IDE and editor files, `.DS_Store`, swap files), whose
  `bin/` line would hide `dashboards-js/bin/`.

None of the organization's repositories read has an `.editorconfig`.

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| P1 | TypeScript 7.1.2 reads the package's JSDoc, the `lib` names `es2025.collection` and `es2025.iterator`, and every option of the [type check](#the-type-check), as its source, tests and change list say. 7.1.2 was not run before this plan: the source shows that the tags are parsed, not how each is checked ([Verification](research/README.md#verification), claim 6). The first `npm run typecheck` confirms it. | Where a `lib` name or an option is refused, the check takes the nearest setting 7.1.2 accepts that still refuses `Promise.try`, `RegExp.escape` and `Float16Array`, and the issue's deviation record says so. |
| P2 | `npm ci` with npm 10 installs the matching compiler from a complete lock file written on another system. It follows from the lock file's format and esbuild's practice ([F5](research/jsdoc-type-check.md#f5-how-npm-records-platform-specific-optional-dependencies-and-the-known-failure)); no source states it. The Windows run's install, from a lock file written on Linux, is the proof. | The type check moves to the run of the system the lock file is written on, and `CONTRIBUTING.md` says so. |
| P3 | The 7.x line suits a JSDoc-typed package installed with npm. The one comparable project seen on 7.x, SvelteKit, checks with a 7.1 pre-release installed through pnpm, which shows nothing about npm's lock files, so the choice of 7.x rests on its maintenance and on what it reads ([Summary](research/README.md#summary)), not on adoption. | If 7.1.2 cannot check the package for a reason of its own, the type check is planned again, and the deviation record says so. |
| P4 | On Node 22.12.0 a quoted glob that matches no file is an empty, passing run, as its source says, and on Windows, through `cmd.exe`, the quoted globs reach Node whole and Node expands them. The runs at 22.12.0, and the Windows run in particular, confirm both. | The sets' scripts take another form that runs on both systems with an empty folder, and the deviation record says so. |
| P5 | GitHub reports each run of a matrix job as a check named by the job's `name` with the matrix values put in: `dashboards-js (Linux)` and `dashboards-js (Windows)`. The first run of the workflow shows the names. | `CONTRIBUTING.md` and the ruleset take the names the first run reports. |
| P6 | Actions is enabled on the repository, as it is on a public repository unless turned off. | The workflow runs only once it is enabled, which the [repository settings](#the-repository-settings) then name. |

## Non-goals

- **Nothing on npm, and no installer.** The package is `"private": true`
  ([§4](../architecture.md#4-non-goals), [§8.8](../architecture.md#88-the-organizations-rules)).
- **No source.** No `src/`, `bin/`, `exports`, `main` or `bin` field: units 3 to 9 add the source and its entry points.
- **No README inside the package.** The root README holds module 1's account; unit 10's scope is "the README's account
  of module 1".
- **No Gradle, no Kotlin.** No wrapper, settings, catalog, Kotlin module or Gradle job; `.gitignore` names none of
  Gradle's or Kotlin's outputs. All of it is unit 11's.
- **No change to `LICENSE`, and no `NOTICE`.** The organization's Apache-2.0 repositories have none.
- **No linter or formatter, no Dependabot configuration, no `CODEOWNERS` and no community files.** None of the
  organization's repositories of this form has them; module 1's checks are its test sets and its type check, and a pin
  moves in a change of its own, by hand.
- **No test of the repository's own files.** The workflow, `.gitignore` and `.gitattributes` are no part of module 1's
  test sets ([Design](#design), "What the test sets hold"); their rules stand in their own comments and in
  `CONTRIBUTING.md`. What that leaves open is in [`consequences.md`](consequences.md#7-known-gaps).
- **No setting applied by the change.** The repository settings are named in `CONTRIBUTING.md` and applied by hand;
  the Pages source is unit 20's to add.
- **No dependency cache in continuous integration.** Four packages install in seconds (`typescript`, the compiler
  package of the run's system, `@types/node` and `undici-types`), and a cache that carried `node_modules` from one
  system to another would install the wrong compiler
  ([Pitfalls](research/jsdoc-type-check.md#pitfalls--regrets)).
- **No run on a newer Node line, and none on macOS.** The tests run on the floor itself, which is what catches an API
  of a later 22.x release; the tests the unit adds only read the package's own files, so nothing in them can pass on
  the floor and fail on a newer line. A later unit may add a run on a newer line as a further matrix entry, which
  leaves the two checks' names as they are. macOS is no system the design builds module 1 on.
- **No board of the repository.** The repository's state and work boards are made by the dashboards skill, as for any
  repository; the issue's and the tracking issue's boards are generated files and no part of the change.
- **Nothing outside the repository.** `boards.md`'s new names, the CHANGELOG rule's words for a module released and
  not published, and the org work board's list of repositories are changes in other repositories that the design
  places before later units ([§12](../architecture.md#12-risks-at-the-systems-level), "Cross-repository").

## Design

The unit is the repository's first content, and every part of it is new. It sets the repository's conventions in its
documents, makes `dashboards-js` a package that runs its tests with Node alone and checks its types with a pinned
compiler, and runs both in one job of continuous integration on the two systems the design builds on.

**Two toolchains.** Node builds and tests `dashboards-js`; Gradle, from unit 11, builds the Kotlin modules. Neither
starts the other, and continuous integration runs them apart ([§5](../architecture.md#5-the-repositorys-layout),
[§12](../architecture.md#12-risks-at-the-systems-level)). This unit's job is the Node side's, and the Gradle jobs join
the same workflow beside it.

**The package.** `dashboards-js/` holds the manifest, the lock file, `tsconfig.json` and `test/` with one folder per
named test set. It has no source yet, so its first files are the gating tests of its own manifest, lock file and
`tsconfig.json`: the type check's first inputs, which keep the check from stopping with TS18003
([F8](research/jsdoc-type-check.md#f8-when-the-configuration-matches-no-file)).

**The test sets.** Node's own runner (`node:test`, `node:assert/strict`) runs them, with nothing installed. Six
folders under `dashboards-js/test/`: `gating`, `component`, `integration`, `deterministic`, `e2e` and
`nonfunctional`. uat is an assessment, not a test the runner runs, and has no folder, as in the build framework. A set
runs through one double-quoted glob, `node --test "test/<set>/**/*.test.js"`: never a folder path, which Node takes as
a module and fails on, and never a bare `node --test`, which takes every `.js` under any `test/` folder, helpers
included. The double quotes make `sh` and `cmd.exe` both leave the `**` to Node. A folder with no test yet is an empty,
passing run. So that an empty run never hides a test left out of every run, the manifest's gating test holds the
binding: the folders of `test/` are the six sets and no other, no test file sits directly in `test/`, each set has its
own script, and `npm test` runs all six. A test imports Node's own modules and the package's own files, and nothing that
`npm ci` installs, so the sets need nothing installed.

This is the organization's rule of one folder per set
([R-12](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md)) in JavaScript's terms. The
rule's `testing`-rooted package segment is a JVM package, and JavaScript has none: a set's folder is
`test/<set>/`, and below it a test mirrors the path of the module it tests under `src/`. A test of one of the
package's own files sits at that file's path below the package root, one test file to each file under test, as the
rule's one test class to a file asks: `package.test.js`, `package-lock.test.js` and `tsconfig.test.js`.

**What the test sets hold.** Module 1's test sets hold module 1: the package's own files now, and the code later units
add, on the contract's fixtures where that code reads them, since both toolchains read the contract as files
([§5](../architecture.md#5-the-repositorys-layout)). The repository's own files are no part of them. The workflow,
`.gitignore` and `.gitattributes` belong to neither toolchain, and the Gradle build adds its jobs and its lines to
the same files (unit 11): a test of them in module 1's sets would hold the Kotlin side's part as well, and a change on
that side could fail module 1's tests. The build framework holds its own workflow and root files in the gating set of
its build logic, which builds that whole repository and holds the names its workflow runs; this repository has no
build of the whole and no build logic of its own ([§5](../architecture.md#5-the-repositorys-layout)). The rules of
the workflow and the root files stand where a change to them is made: the workflow's comments and
`CONTRIBUTING.md`'s section on continuous integration, and the root files' own comments.

**The type check.** TypeScript 7.1.2 checks the JSDoc of every `.js` file under `src/`, `bin/` and `test/` with
`tsc -p .`, emitting nothing. It is the maintained line, and it reads every JSDoc form the later units need
([F1](research/jsdoc-type-check.md#f1-the-7x-line-is-typescripts-maintained-line-and-the-6x-line-gets-no-further-work),
[F3](research/jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it)). It and
`@types/node` 22.20.8 are the package's only development dependencies, each pinned exactly, because a 7.x minor release
can add errors to a check that passed; the manifest's gating test fails a pin with a range. The compiler is a binary
for each system, in optional dependencies, so the committed lock file must list every system's: the lock file's gating
test holds it to that on every run, with nothing installed, and `CONTRIBUTING.md`'s rules on the lock file keep it
whole ([F5](research/jsdoc-type-check.md#f5-how-npm-records-platform-specific-optional-dependencies-and-the-known-failure)).
The gating test of `tsconfig.json` holds, by name, the settings that keep the check whole, and the manifest's gating
test holds the `typecheck` script to `tsc -p .`, so that a configuration that drops one of those settings fails a test
set instead of passing the check. A setting they do not name is checked by hand ([The type check](#the-type-check)).

**The floor, tested on itself.** Both runs use Node 22.12.0 exactly. `@types/node` 22.20.8 lets through APIs of later
22.x releases; a test that calls one fails on 22.12.0.

**Which run type-checks: the Windows run.** In both runs the test sets run first, with nothing installed. The Windows
run then runs `npm ci` and the type check, whatever the tests' outcome, so a failing test and a type error both
report. Windows is the one desktop the design builds, tests and runs in full
([§6.4](../architecture.md#64-module-3-the-compose-applications), "The desktops"; unit 11, "Windows builds and
tests"); the compiler is a binary for each system, and the install there proves on Windows that the committed lock
file installs it; the type check's verdict is the same on either system; and the Linux run, with nothing installed at
all, is acceptance 1 on the other system.

```mermaid
flowchart TB
  trigger["push or pull request to main, or a run by hand"]
  subgraph linux["dashboards-js (Linux): ubuntu-latest"]
    l1["checkout, without credentials"]
    l2["Node 22.12.0, no cache"]
    l3["npm test: every set, nothing installed"]
    l1 --> l2 --> l3
  end
  subgraph windows["dashboards-js (Windows): windows-latest"]
    w1["checkout, without credentials"]
    w2["Node 22.12.0, no cache"]
    w3["npm test: every set, nothing installed"]
    w4["npm ci, unless the run was cancelled"]
    w5["npm run typecheck, if the install succeeded"]
    w1 --> w2 --> w3 --> w4 --> w5
  end
  trigger --> linux
  trigger --> windows
  ruleset["the ruleset on main requires both checks"]
  linux -.-> ruleset
  windows -.-> ruleset
```

**The documents.** The README is the project's first account: what is built, what exists, and module 1's commands.
`CONTRIBUTING.md` supplements the organization's guide with what is this repository's own: its layout, module 1's
coding rules and commands, the lock file's rules, continuous integration, commit scopes, the four version lines and
the repository settings. The CHANGELOG starts in Keep a Changelog's layout. `contract/README.md` and `docs/README.md`
say what their folders are for. Each describes as existing only what exists
([R-1099](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-readme)),
names no private repository, and words around the names `boards.md` does not hold yet.

**Error handling and logging.** The unit has no code that runs in production, so it logs nothing
([R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md) has no event to name) and
returns no `Result` ([R-29](https://github.com/SpartanLaboratories/.github/blob/main/design/error-handling/README.md)
has no expected failure to encode). Its only failure paths are the tests' and the check's: an assertion of a gating
test fails with a message that names the field, the setting, the script or the package at fault and what the design
asks of it (each message is given in [The test sets](#the-test-sets) and [The type check](#the-type-check)); a file a
test cannot read or parse is a defect of the tree, a programmer error, and fails with Node's own error; and the type
check fails with the compiler's diagnostics and a non-zero exit status.

**Public surface** ([R-132](https://github.com/SpartanLaboratories/.github/blob/main/design/architecture/api.md)):
none yet. The package is private and has no entry point. The tiers of
[§9](../architecture.md#9-extension-and-stability) apply to the surfaces later units add. The one contract this unit
makes is with a setting, not a consumer: the two checks' names, which the ruleset requires.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `S1` | The root files | Line endings, ignored files and editor settings that every later file follows | `work` | gitattributes: .gitattributes; gitignore: .gitignore; editorconfig: .editorconfig |
| `S2` | The package and its test sets | An empty, private package whose six test sets run with Node alone, its manifest held to module 1's design | `work` | manifest: the package's manifest; sets: the six set folders; gating: the gating test's manifest cases; scripts: the test scripts and the gating case that binds each set to its script |
| `S3` | The type check | A pinned compiler that checks the package's JSDoc, from a lock file that installs it on every system | `work` | pins: the checker and the Node type definitions, pinned exactly; lock: the lock file, from a clean tree; config: tsconfig.json, the typecheck script, the gating test of tsconfig.json and the manifest's case on the typecheck script; lock-case: the gating cases for exact pins and the lock file, the lock file's in a test file of its own |
| `S4` | Continuous integration | One job in two runs, on Linux and on Windows at the Node floor, named as the two checks the ruleset on main requires | `work` | workflow: the workflow and its two runs; pins: the actions pinned to release commits |
| `S5` | The documents | The README, the CHANGELOG, the contributing guide with the version lines and settings, and the two folder READMEs | `work` | readme: README.md; changelog: CHANGELOG.md; contributing: CONTRIBUTING.md, with the settings to apply; folders: contract/README.md and docs/README.md |
| `S6` | The checks | The test sets pass from a clean copy with Node alone, the type check passes and fails on a planted error, and the scan and the links are clean | `check` | clean-clone: the test sets from a clean copy of the tree, with Node alone; install: npm ci from the lock file; typecheck: the type check passes, and fails on a planted error; scan: the commit scan and the word search; links: every link resolves |

#### S1 — The root files

Rows: `root-files`

`.gitattributes`, `.gitignore` and `.editorconfig` at the root, with the content of [The root files](#the-root-files).
They come first, so that every file after them is written with LF endings and the editor settings, and no
`node_modules/` is ever staged.

#### S2 — The package and its test sets

Rows: `js-package`, `test-sets`

- `manifest`: `dashboards-js/package.json` as [The package's manifest](#the-packages-manifest) gives it, without
  `devDependencies` and without the `typecheck` script, which S3 adds.
- `sets`: the six folders under `dashboards-js/test/`, each of the five without a test holding a `.gitkeep`.
- `gating`: `dashboards-js/test/gating/package.test.js` with its manifest cases ([The test sets](#the-test-sets)).
- `scripts`: `test` and the six `test:<set>` scripts, and the case of `package.test.js` that binds each set to its
  script ([The test sets](#the-test-sets)). `npm test` in `dashboards-js/` then passes with nothing installed.

#### S3 — The type check

Rows: `type-check`, `js-package`, `test-sets`

- `pins`: in `dashboards-js/`, with no `node_modules` present, `npm install --save-exact --save-dev typescript@7.1.2
  @types/node@22.20.8`. It writes the two exact pins into the manifest and creates the lock file.
- `lock`: the `package-lock.json` that install wrote, committed. It lists the 21 compiler packages, each with its `os`
  and `cpu`.
- `config`: `dashboards-js/tsconfig.json`, the `typecheck` script, the gating test of the configuration,
  `dashboards-js/test/gating/tsconfig.test.js` ([The type check](#the-type-check)), and the case of `package.test.js`
  that holds the `typecheck` script ([The test sets](#the-test-sets)).
- `lock-case`: the gating cases on what this stage adds to the manifest and the lock file
  ([The test sets](#the-test-sets)): the manifest's case that pins each development dependency exactly, added to
  `package.test.js`, and the lock-file case, in `dashboards-js/test/gating/package-lock.test.js`.

The manifest, the lock file and `tsconfig.json` change together here and are one coherent part of the change.

#### S4 — Continuous integration

Rows: `ci-job`

- `workflow`: `.github/workflows/ci.yml` as [The workflow](#the-workflow) gives it.
- `pins`: `actions/checkout` at `v7.0.1` and `actions/setup-node` at `v7.2.0`, each pinned to its release's commit
  as [Current state](#current-state) gives it, with the release in a comment. Before it is written,
  `git ls-remote --tags` confirms that each tag still names that commit; a tag that names another commit is not
  taken, and the pin stays on the commit read here.

#### S5 — The documents

Rows: `readme`, `changelog`, `contributing`, `contract-docs-folders`, `repository-settings`

- `readme`: [`README.md`](#readmemd).
- `changelog`: [`CHANGELOG.md`](#changelogmd).
- `contributing`: [`CONTRIBUTING.md`](#contributingmd), with [the repository settings](#the-repository-settings).
- `folders`: [`contract/README.md` and `docs/README.md`](#contract-and-docs).

The documents come after the files they describe, so that every command and name in them is the one the tree has.

#### S6 — The checks

Rows: none

- `clean-clone`: a copy of the tree as the change commits it, into an empty folder outside the checkout: the files
  that `git ls-files --cached --others --exclude-standard` lists from the repository's root, so that no ignored file
  and no `node_modules` comes with it. In the copy's `dashboards-js/`, `npm test` and each `npm run test:<set>` pass,
  the gating set running its fifteen cases, in three files, and the other five running none. This runs on the Node
  of the machine that builds the change; the runs on 22.12.0 are continuous integration's.
- `install`: in that copy, `npm ci` installs from the lock file and installs exactly one of the compiler packages,
  the one for the machine's system.
- `typecheck`: `npm run typecheck` exits 0, and `npm run typecheck -- --listFilesOnly` lists the three gating test
  files among its inputs; and, once, by hand and not committed, a planted error in `package.test.js` (for example
  `/** @type {number} */ const planted = "text";`) makes `npm run typecheck` fail, with TS2322 among its errors; the
  file is then restored.
- `scan`: the commit scan over every file the unit writes, with every list
  (`internal-names`, `vocabulary`, `boards`, `ui`), finds nothing; and a word search of those files for each name that
  the architecture's [section 6](../architecture.md#6-system-inventory) introduces in its first paragraph, and that
  [§8.8](../architecture.md#88-the-organizations-rules) lists for `boards.md`, finds none.
- `links`: every relative link in the files the unit writes resolves, anchors included, and every outside link
  answers.

S6 passes when these five pass. The workflow's first two runs, on the change's pull request, then pass as well, the
Windows run's install and type check among them: they are the first proof of P2, P4 and P5
([Test plan](#test-plan)).

## File-by-file changes

Every file below is new except `README.md`, which is rewritten. `LICENSE` stays as it is.

### `README.md`

Rewritten from its one line. It ends with a newline. Its sections, in order:

1. **`# .dashboards`**, then a purpose paragraph: one repository for dashboards, apart from any one way of drawing
   them, in four modules: the abstractions of dashboards in JavaScript; a Kotlin library that holds the same
   abstractions for Kotlin code; Compose applications for the desktop and the web, a rewrite from the ground up in
   Kotlin with Compose Multiplatform; and a desktop application that displays the dashboards locally, drawn with
   SpartanUI, which draws with SpartanGraphics. One contract, in `contract/`, which every module is held to.
2. **Status.** Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds no source yet: its test sets,
   its type check and its continuous integration exist. Modules 2 to 4 are planned, with what each waits for:
   module 1 waits for nothing outside the repository; modules 2 and 3 wait for the organization's build framework
   (`SpartanLabsBuildFramework`); module 4 waits for the build framework and for SpartanUI and SpartanGraphics.
3. **The modules.** A table of the four modules as planned: the module, its folder or folders as the design names
   them (`dashboards-js/`; `dashboards-core/` and `dashboards-desktop/`; `app-compose/`, `app-compose-desktop/`,
   `app-compose-web/`, `app-compose-server/`; `app-spartan-desktop/`), what it is in a line (in the words of the
   architecture's [§1](../architecture.md#1-requirements), "What is built"), and whether it exists ("an empty
   package" for module 1, "planned" for the others).
4. **Building and testing `dashboards-js`.** Node 22.12.0 or a later release, from `dashboards-js/`:
   - `npm test`: every test set, with nothing installed;
   - `npm run test:<set>`: one set, `gating`, `component`, `integration`, `deterministic`, `e2e` or `nonfunctional`;
   - `npm ci`, then `npm run typecheck`: the type check, TypeScript over the package's JSDoc.
   A link to `CONTRIBUTING.md`'s commands for the lock file's rules.
5. **Continuous integration.** `.github/workflows/ci.yml` runs the test sets on Linux and on Windows at Node 22.12.0,
   and the type check on Windows, on every push and pull request to `main`; a link to `CONTRIBUTING.md`'s section.
6. **Documentation.** `docs/plans/`: each issue's planning documents, among them the repository's design,
   [`docs/plans/1-contract-and-dashboards-js/architecture.md`](../architecture.md) (linked from the README by its
   path from the root). `contract/` and what it will hold, in a line.
7. **Contributing.** A link to `CONTRIBUTING.md`.
8. **Licence.** "Apache 2.0: see `LICENSE`", the file linked.

It names no private repository and uses none of the names `boards.md` does not hold yet. Modules 2 to 4 are named
"planned" and nothing about them is described as existing.

### `CHANGELOG.md`

    # Changelog

    All notable changes to this repository are documented in this file.

    The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
    organization's [versioning rule](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md):
    `Major.Feature.MinorChange`. Its modules carry versions of their own, and a release of one has a section of its own,
    `## [<artifactId> <version>] - <date>`.

    ## [Unreleased]

    ### Added

    - <this unit's entry>

The entry, in one bullet: the repository's foundation: the README, `CONTRIBUTING.md` with the four version lines, the
commands and the repository settings to apply, `.gitignore`, `.gitattributes` and `.editorconfig`; `dashboards-js` as
an empty, private package at `0.1.0-SNAPSHOT`, its six test-set folders run by Node's test runner, and gating tests of
its manifest, its lock file and its type check's configuration; its type check, TypeScript 7.1.2 with `@types/node`
22.20.8 over the package's JSDoc; continuous integration, `.github/workflows/ci.yml`, with the job `dashboards-js` in
two runs, Linux and Windows, at Node 22.12.0; `contract/` and `docs/` with their READMEs.

Released sections later take the per-module form
([R-1100](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-changelog)):
module 1's first is `## [dashboards-js 0.1.0] - <date>`, unit 10's. No version moves in this unit, so the entry stays
under `## [Unreleased]`.

### `CONTRIBUTING.md`

Its first paragraph links the organization's guide
(<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits,
pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific
to this repository. It restates nothing of the guide. Its sections, in order:

1. **Layout.** The four modules and their folders, as the README's table has them, with only `dashboards-js/` present
   today; `contract/`, the data every module is held to, with no build of its own; `docs/`; and
   `.github/workflows/ci.yml`. Two toolchains: Node for `dashboards-js`, Gradle for the Kotlin modules from their first
   unit on; neither starts the other.
2. **Coding rules for `dashboards-js`.**
   - Plain JavaScript in ES modules; relative imports carry their `.js` extension, which `nodenext` resolution requires.
   - Types are written as JSDoc and checked by the type check; nothing is compiled or emitted.
   - No dependency at run time: the package's dependencies are the checker and the Node type definitions, for
     development only, each pinned to an exact version. The manifest's gating test fails a manifest that adds a
     dependency at run time, or a development dependency with a range.
   - The JSDoc forms the checker no longer reads, which no file uses: `@enum`; `@class` and constructor functions; the
     `?` type; Closure function types (`function(string): void`); a value's name used as a type; and `@overload` on an
     arrow function or a function expression, which the checker ignores without an error
     ([F2](research/jsdoc-type-check.md#f2-what-7x-reads-in-javascript-and-what-it-dropped) gives the reasons; the
     file itself states the rule and links nothing of the issue folder).
   - Tests use `node:test` and `node:assert/strict`, and import nothing that `npm ci` installs, so that they run with
     nothing installed. A test file is named `*.test.js` and sits in `test/<set>/`, at the path of the module it
     tests below `src/`, one test file per module under test; a test of the package's own files sits at the path of
     the file below the package root. The sets are `gating`, `component`, `integration`, `deterministic`, `e2e` and
     `nonfunctional`; uat is an assessment, not a test the runner runs, and has no folder.
   - `test/` holds the six set folders and no other folder, and no test file outside them; each set runs through its
     own script, `test:<set>`, and `npm test` runs all six. The manifest's gating test fails a folder, a test file or
     a script that breaks this.
   - `tsconfig.json` is plain JSON, with no comment, and holds every setting itself, in one `compilerOptions` object,
     with no `extends`. It checks every `.js` file of `src/`, `bin/` and `test/`, strictly, with none of its checks
     turned off, and emits nothing. Its gating test holds these settings by name, and no other: no `extends` and no
     `exclude` field; the key `compilerOptions` named once in the file, since the compiler merges two such objects;
     the three globs of `include`; `allowJs`, `checkJs`, `noEmit`, `strict` and the seven checks set beside `strict`,
     each `true`; none of the checks that `strict` or the compiler turns on by default set to `false`; `noCheck` not
     `true`; and `types` `["node"]`. A change to any other setting is checked against this rule by hand.
   - The `typecheck` script is `tsc -p .`, with no option of its own: an option on its command line would override
     `tsconfig.json`. The manifest's gating test fails any other script.
3. **Build and test commands.** A table, all run from `dashboards-js/`:

   | Command | What it does |
   |---|---|
   | `npm test` | every test set, with nothing installed |
   | `npm run test:<set>` | one test set |
   | `npm ci` | installs the checker and the Node type definitions from the lock file |
   | `npm run typecheck` | the type check, `tsc -p .`; needs `npm ci` first |

   Node 22.12.0 is the floor; a later release runs them too. The commands of later modules arrive with them.
4. **The lock file.** `package-lock.json` holds the checker's compiler for every system, and its gating test fails
   when it does not. So:
   - regenerate it only from a tree with no `node_modules`: delete `node_modules` first;
   - never install with optional dependencies left out (`--omit=optional`, `--no-optional`, `optional=false` in an
     `.npmrc`): the compiler is an optional dependency;
   - move a pin with an exact version (`npm install --save-exact --save-dev <package>@<version>` from a tree with no
     `node_modules`), in a change of its own, the manifest and the lock file together.
5. **Continuous integration.** `.github/workflows/ci.yml` runs one job, `dashboards-js`, in two runs:
   `dashboards-js (Linux)` on `ubuntu-latest` and `dashboards-js (Windows)` on `windows-latest`, both at Node 22.12.0.
   Each runs every test set with nothing installed; the Windows run then installs from the lock file and runs the type
   check. No test reads the workflow: a change to it keeps the rules below by hand.
   - **The runs' names are a contract.** They are the checks the ruleset on `main` requires; the ruleset is a
     repository setting outside the tree, so a run is renamed only together with it.
   - **No path filter, no job-level `if:`, and no condition on the step that runs the test sets**: a workflow a filter
     skips leaves its required checks pending, and a job or a step an `if:` skips reports success.
   - **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a
     pin, read the release's commit with `git ls-remote --tags https://github.com/<owner>/<repository>` (for an
     annotated tag, the line whose name ends in `^{}`), or with
     `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha`, and change both, and check that the new release of
     `actions/setup-node` still caches nothing with the workflow's inputs.
   - **No dependency cache**, for the reason in the workflow's comment.
6. **Commit scopes.** `build`, `ci`, `docs`, `dashboards-js` and `contract`, and the scopes later modules add as they
   arrive.
7. **Versioning.**
   - Four version lines, each with where it is set and which artifacts share it:
     - `dashboards-js`: `version` in `dashboards-js/package.json`;
     - the Kotlin library: the scripts of `dashboards-core` and `dashboards-desktop`, one value in both, until the build
       framework holds the values a library's modules share (follow-up F13 of the design);
     - the Compose applications: the scripts of `app-compose`, `app-compose-desktop`, `app-compose-web` and
       `app-compose-server`, one value in all four;
     - the desktop application drawn with SpartanUI: `app-spartan-desktop`'s script.
     The modules of the last three lines are named as their units will create them. The lines are worded as the
     README words the modules, with none of the names `boards.md` does not hold yet.
   - Each line is at `0.1.0-SNAPSHOT` until its first release, as `0.1.0`. Before `1.0.0`, a breaking change is a
     feature release, as SpartanGraphics reads 0.x, until a deliberate `1.0.0`.
   - Tags: `dashboards-js-<version>`, `dashboards-core-<version>`, `dashboards-desktop-<version>`,
     `app-compose-<version>`, `app-spartan-desktop-<version>`.
   - A fix to `dashboards-js` moves MinorChange and never takes a trailing letter, which npm would read as a
     pre-release ordered below the plain version; the manifest's gating test refuses one.
   - A `build:`, `ci:`, `docs:` or `test:` change moves no version.
   - The contract has no line of its own: a schema's major is its version. A change to it moves the version of each
     module whose consumer would see a difference.
   - Each module version has its own section of `CHANGELOG.md`.
8. **Repository settings.** The settings of [The repository settings](#the-repository-settings), in three lists: in
   place, to apply, and later.

### The root files

**`.gitattributes`**:

    # Every text file has LF endings in the repository and in every checkout, on Windows too.
    * text=auto eol=lf
    # Windows command scripts keep CRLF; the Gradle wrapper's shell script keeps LF.
    *.bat text eol=crlf
    *.cmd text eol=crlf
    gradlew text eol=lf
    # Never converted: jars, images and fonts.
    *.jar binary
    *.png binary
    *.jpg binary
    *.jpeg binary
    *.gif binary
    *.ico binary
    *.webp binary
    *.ttf binary
    *.otf binary
    *.woff binary
    *.woff2 binary

Every text file is checked out with LF on every system, the Windows run included, save the Windows command scripts a
later unit may add; images, fonts and jars are never converted.

**`.gitignore`**:

    # Dependencies
    node_modules/
    # npm's debug logs
    npm-debug.log*
    # Operating system files
    .DS_Store
    Thumbs.db
    desktop.ini
    # Editor and IDE files
    .idea/
    *.iml
    .vscode/
    .fleet/
    *.swp
    *.swo
    *~
    # No bin/, build/ or out/ is ignored: dashboards-js/bin/ is source. The Gradle build adds its own outputs, by lines
    # that do not catch dashboards-js/bin/.

It does not name `docs/plans/.live/`, which each checkout ignores in `.git/info/exclude`.

**`.editorconfig`**:

```editorconfig
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2
max_line_length = 120

[*.{kt,kts}]
indent_size = 4

[*.{bat,cmd}]
end_of_line = crlf

[*.json]
max_line_length = off

[*.md]
trim_trailing_whitespace = false
```

Two spaces for JavaScript, JSON and YAML (the dashboards skill's JavaScript is indented by two, and npm writes its
files so); four for Kotlin and Gradle scripts; 120 columns, the limit the build framework's detekt holds Kotlin to,
save JSON, which npm and the boards' writers lay out themselves (the manifest's `test` script is one long line);
Markdown keeps trailing whitespace, a hard break; the Windows command scripts keep their CRLF, as `.gitattributes`
has them.

### The package's manifest

`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`;
S3's install adds `devDependencies`, and S3 adds `typecheck`):

```json
{
  "name": "@spartanlaboratories/dashboards",
  "version": "0.1.0-SNAPSHOT",
  "description": "The abstractions of dashboards, apart from any one way of drawing them, in JavaScript",
  "license": "Apache-2.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "test": "node --test \"test/gating/**/*.test.js\" \"test/component/**/*.test.js\" \"test/integration/**/*.test.js\" \"test/deterministic/**/*.test.js\" \"test/e2e/**/*.test.js\" \"test/nonfunctional/**/*.test.js\"",
    "test:gating": "node --test \"test/gating/**/*.test.js\"",
    "test:component": "node --test \"test/component/**/*.test.js\"",
    "test:integration": "node --test \"test/integration/**/*.test.js\"",
    "test:deterministic": "node --test \"test/deterministic/**/*.test.js\"",
    "test:e2e": "node --test \"test/e2e/**/*.test.js\"",
    "test:nonfunctional": "node --test \"test/nonfunctional/**/*.test.js\"",
    "typecheck": "tsc -p ."
  },
  "devDependencies": {
    "@types/node": "22.20.8",
    "typescript": "7.1.2"
  }
}
```

- No `dependencies`, `optionalDependencies`, `peerDependencies`, `bundleDependencies` or `bundledDependencies`; no
  `main`, `exports` or `bin`; no `files`; no `packageManager` field.
- `test` runs every set in one run of Node's runner, so a failing set does not stop the others from reporting.
- `typecheck` names the project, never files: 7.x refuses file paths when a `tsconfig.json` is present.

`dashboards-js/package-lock.json`: written by the install of S3, `lockfileVersion` 3, committed. It holds
`typescript` 7.1.2 with its 21 optional dependencies and an entry `node_modules/@typescript/typescript-<os>-<arch>` for
each, with its `os` and `cpu`, and `@types/node` 22.20.8 with its own dependencies.

### The test sets

**The folders.** `dashboards-js/test/gating/`, holding the three gating test files below; and `component/`,
`integration/`, `deterministic/`, `e2e/` and `nonfunctional/`, each holding an empty `.gitkeep` and nothing else.
`test/` holds no other folder. A later unit adds its first test to a folder and leaves the `.gitkeep` or removes it;
nothing else changes for the test to run.

**The gating test files.** One test file, set `gating`, to each of the package's own files it reads, at that file's
path below the package root: `package.test.js` for the manifest, `package-lock.test.js` for the lock file, and
`tsconfig.test.js` for the type check's configuration ([The type check](#the-type-check)). Each imports `node:test`
(`describe`, `it`), `node:assert/strict` and `node:fs`, and nothing else: it reads each file relative to itself,
`new URL("../../package.json", import.meta.url)`, so it needs no `node:path` or `node:url`. Each opens with a line
comment saying what it guards, and that it reads the files as they are in the tree, so it runs with nothing installed.

The JSON a file reads is typed with JSDoc, so that the type check checks the tests themselves. Every index read
(`lock.packages[...]`, `manifest.engines?.node`, `manifest.scripts?.[...]`) is `undefined`-checked before use, as
`noUncheckedIndexedAccess` requires; `assert.ok` narrows. The files use only the JSDoc forms the coding rules allow.
Each regular expression has a line comment directly above it saying what it accepts and what it refuses. A case that
checks several things collects what it finds at fault and compares the list with `[]`, so that a failure names each.

**`dashboards-js/test/gating/package.test.js`** guards the manifest against module 1's design, each test set's
binding to its script, and the type check's script. It imports `readFileSync` and `readdirSync` from `node:fs`, and
reads the manifest once, at the top of the file, into `/** @type {Manifest} */ const manifest`:

```js
/**
 * The fields of package.json the cases read.
 * @typedef {object} Manifest
 * @property {string} [name]
 * @property {string} [version]
 * @property {string} [type]
 * @property {boolean} [private]
 * @property {Readonly<Record<string, string>>} [engines]
 * @property {Readonly<Record<string, string>>} [scripts]
 * @property {Readonly<Record<string, string>>} [devDependencies]
 */
```

`describe("package.json")`, the manifest cases S2 writes, each an `it` with its message:

| Case | Asserts | Message on failure |
|---|---|---|
| is named `@spartanlaboratories/dashboards` | `manifest.name === "@spartanlaboratories/dashboards"` | the name module 1 has, the repository's dot left out |
| is an ES module package | `manifest.type === "module"` | module 1 is plain JavaScript in ES modules |
| is private | `manifest.private === true` | nothing of module 1 goes to npm |
| has the Node floor | `manifest.engines?.node === ">=22.12.0"` | the floor is Node 22.12.0, from which `require()` loads an ES module |
| has no dependency at run time | none of `dependencies`, `optionalDependencies`, `peerDependencies`, `bundleDependencies`, `bundledDependencies` is an own field of the manifest (`Object.hasOwn`); the failure lists those present | module 1 has no dependency at run time; the fields found |
| has a version of the line's form | `manifest.version` matches `/^(0\|[1-9]\d*)\.(0\|[1-9]\d*)\.(0\|[1-9]\d*)(-SNAPSHOT)?$/` | `X.Y.Z-SNAPSHOT` before the first release, `X.Y.Z` after, and no trailing letter, which npm would order below the plain version; the version found |

The case S2 adds to `describe("package.json")` with the scripts:

| Case | Asserts | Message on failure |
|---|---|---|
| runs every test set, each through its own script | the folders directly under `test/`, read with `readdirSync(new URL("../", import.meta.url), { withFileTypes: true })`, are the six sets, `gating`, `component`, `integration`, `deterministic`, `e2e` and `nonfunctional`, and no other; no file directly under `test/` is named `*.test.js`; each `test:<set>` script is exactly `node --test "test/<set>/**/*.test.js"`; and `test` is exactly `node --test` and the six sets' globs, in that order, each once. A file that is no test, such as a system's `.DS_Store`, is left alone | each of the six test sets has its folder under `test/` and its own script, `test:<set>`, and `npm test` runs all six; the folders, test files and scripts found at fault |

The cases S3 adds to `describe("package.json")`, once the manifest has its development dependencies (`lock-case`) and
its `typecheck` script (`config`):

| Case | Asserts | Message on failure |
|---|---|---|
| pins each development dependency exactly | every value of `manifest.devDependencies`, when the field is there, matches `/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/`: one release, with no range, tag, path or address; the failure lists the entries that do not | a development dependency is pinned to one release, so that a new release cannot change a check that passed; the entries found |
| runs the type check as tsconfig.json sets it | `manifest.scripts?.["typecheck"]` is exactly `tsc -p .` | the type check runs as `tsconfig.json` sets it, with no option on its command line, which would override the file; the script found, or that there is none |

**`dashboards-js/test/gating/package-lock.test.js`** (S3) guards the lock file against a lost compiler package. It
imports `readFileSync` from `node:fs`, and reads the lock file inside its case, so that a missing lock file fails that
case alone:

```js
/**
 * An entry of the packages of package-lock.json.
 * @typedef {object} LockEntry
 * @property {string} [version]
 * @property {Readonly<Record<string, string>>} [optionalDependencies]
 */

/**
 * The part of package-lock.json the case reads.
 * @typedef {object} LockFile
 * @property {Readonly<Record<string, LockEntry>>} packages
 */
```

`describe("package-lock.json")`:

| Case | Asserts | Message on failure |
|---|---|---|
| lists the TypeScript compiler of every system | the entry `node_modules/typescript` exists; it lists at least one optional dependency; and every `[name, version]` of its `optionalDependencies` has an entry `node_modules/<name>` whose `version` equals `version`. The missing ones are collected and compared with `[]`, so a failure names every one | the entry is missing, or the compiler packages missing from the lock file, each as `<name>@<version>`, and that the lock file is to be regenerated from a tree with no `node_modules` and with optional dependencies included (`CONTRIBUTING.md`) |

### The type check

`dashboards-js/tsconfig.json`, exactly ([Recommendation](research/jsdoc-type-check.md#recommendation-for-this-repo),
with each option's reason in [F7](research/jsdoc-type-check.md#f7-compiler-options)):

```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "noEmit": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "target": "es2024",
    "lib": ["es2024", "es2025.collection", "es2025.iterator"],
    "types": ["node"],
    "skipLibCheck": true
  },
  "include": ["src/**/*.js", "bin/**/*.js", "test/**/*.js"]
}
```

- `lib` is what Node 22's V8 12.4 has: the Set methods and the iterator helpers pass, while `Promise.try`,
  `RegExp.escape` and `Float16Array` fail.
- `types` names `node`, since the default is `[]`; it loads `@types/node` 22.20.8, with `node:test` and
  `node:assert/strict`.
- `include` covers `src/` and `bin/`, which do not exist yet, and every test set. Today its inputs are the three
  gating test files, so the check never stops with TS18003. The first source file of unit 3 and the first file under
  `bin/` of unit 9 are checked with no change to this file.
- The file is plain JSON, with no comment and no trailing comma, though TypeScript would read both: its gating test
  reads it with `JSON.parse`. It names `compilerOptions` once: TypeScript merges two `compilerOptions` objects, while
  `JSON.parse` keeps only the last ([Current state](#current-state)).

The script is `"typecheck": "tsc -p ."`, in the manifest above, with no option of its own: an option on its command
line, such as `--noCheck`, would override the file. The manifest's case "runs the type check as tsconfig.json sets it"
holds it ([The test sets](#the-test-sets)). The development dependencies are the two exact pins above and nothing else.

**`dashboards-js/test/gating/tsconfig.test.js`** (S3) guards, by name, the settings that keep the check whole: every
setting in the file itself, in one `compilerOptions` object, every `.js` file of `src/`, `bin/` and `test/` read and
checked, strictly, with each of its checks on, nothing emitted and the Node type definitions loaded. Its opening
comment says so, and that it holds those settings by name and no other. It imports `readFileSync` from `node:fs`,
reads the file's text once, at the top of the file, into `const text`, and parses that text into
`/** @type {TsConfig} */ const config`:

```js
/**
 * The parts of tsconfig.json the cases read.
 * @typedef {object} TsConfig
 * @property {string | readonly string[]} [extends]
 * @property {Readonly<Record<string, unknown>>} [compilerOptions]
 * @property {readonly string[]} [include]
 * @property {readonly string[]} [exclude]
 */
```

`describe("tsconfig.json")`, each an `it` with its message:

| Case | Asserts | Message on failure |
|---|---|---|
| holds every setting itself | there is no `extends` field (`Object.hasOwn`); and the file names the key `compilerOptions` once: in `text`, with each string written again as `JSON.stringify` spells it, `"compilerOptions"` followed by a colon, after optional white space, is found exactly once. Each fault is listed: `an extends field, which brings in the settings of another file` or `the key compilerOptions <n> times` | every setting of the type check is in `tsconfig.json` itself, in one `compilerOptions` object, where its gating test reads it; the faults found |
| checks the JavaScript of src/, bin/ and test/ | `allowJs` and `checkJs` are `true`; `include` holds `src/**/*.js`, `bin/**/*.js` and `test/**/*.js`; and there is no `exclude` field | the type check reads and checks every `.js` file of `src/`, `bin/` and `test/`; the settings found at fault |
| checks strictly and turns none of its checks off | `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUnusedLocals` and `noUnusedParameters` are each `true`, a line left out failing as a `false` does; none of `noImplicitAny`, `noImplicitThis`, `strictBindCallApply`, `strictBuiltinIteratorReturn`, `strictFunctionTypes`, `strictNullChecks`, `strictPropertyInitialization`, `useUnknownInCatchVariables`, `forceConsistentCasingInFileNames` and `noUncheckedSideEffectImports` is `false`; and `noCheck` is not `true`. Each fault is listed once: `<option> is not true`, `<option> is false` or `noCheck is true` | the type check is strict and turns none of its checks off; the settings found at fault |
| emits nothing | `noEmit` is `true` | nothing of module 1 is compiled or emitted: the check is the only output |
| loads the Node type definitions | `types` deep-equals `["node"]` | the check loads `@types/node`, which describes `node:test` and `node:assert/strict`; the value found |

The case "checks strictly and turns none of its checks off" keeps its two lists in the order above, each under a line
comment: the first says that `strict` and the seven checks the file sets beside it are `true`, so that a line left out
fails as a `false` does; the second, that the eight checks `strict` turns on and the two TypeScript 7.1.2 has on by
default are on unless set to `false`.

The case "holds every setting itself" reads the key `compilerOptions` in the file's text, since TypeScript merges two
`compilerOptions` objects and `JSON.parse` keeps only the last. One regular expression takes each string of the text,
escapes included, and the case writes each again as `JSON.stringify` spells it, so that a name spelt with an escape
sequence, such as `"compiler\u004fptions"`, reads as the compiler reads it; a second counts `"compilerOptions"`
followed by a colon in what results. No colon follows a string value, and inside a longer string the name's quotes are
escaped, so neither is counted. Each expression has its line comment: the first says why the strings are written
again, and that it accepts a string, escapes included, and refuses to end one at a quote that a backslash escapes; the
second, that it accepts the name in quotes followed by a colon, a key at any depth, and refuses it as a value and
inside another string. The count takes the key at any depth: a nested object of that name, such as another tool's
section of `tsconfig.json` holding its own `compilerOptions`, counts as a second, and the change that adds one revises
the case with it.

**What the gating tests hold of the type check, and what they do not.** The cases above and the manifest's case on
the `typecheck` script hold these settings, by name, and no other:

- every setting in `tsconfig.json` itself: no `extends` field, which would bring in another file's `exclude` and
  options where no case reads them; and the key `compilerOptions` named once in the file, at any depth and however
  its name is spelt, since a setting in a second `compilerOptions` object would be in force for the compiler, which
  merges the two, and unseen by the cases, which read the file with `JSON.parse`;
- the inputs: `allowJs` and `checkJs` `true`, the three globs in `include`, and no `exclude` field;
- the configuration's checks, those it sets and those it has without naming them: `strict` and the seven checks set
  beside it `true`; none of the eight checks `strict` turns on, and neither of the two TypeScript 7.1.2 has on by
  default, `forceConsistentCasingInFileNames` and `noUncheckedSideEffectImports`, set to `false`, the one value that
  turns each off ([Current state](#current-state)); and `noCheck`, which turns every check off, not `true`;
- the output: `noEmit` `true`;
- the type definitions: `types` `["node"]`;
- the command line: the `typecheck` script exactly `tsc -p .`.

A setting they do not name passes every case, whatever its value: `skipLibCheck`, whose `true` leaves the declaration
files of TypeScript and `@types/node` unchecked on purpose
([F7](research/jsdoc-type-check.md#f7-compiler-options)), and whose `false` checks more; the environment the check
describes and how imports resolve (`target`, `lib`, `module`, `moduleResolution`, `paths`, `typeRoots` and the like);
an option whose `true` loosens one rule, such as `allowUmdGlobalAccess`, `allowImportingTsExtensions` or
`allowArbitraryExtensions`; and an option whose `false` checks more (`allowUnreachableCode`, `allowUnusedLabels`).
Nor do they read the checked files, so a `// @ts-nocheck` line in one is no part of them. A
change to a setting they do not name is checked by hand against the rule in `CONTRIBUTING.md`: every `.js` file of
`src/`, `bin/` and `test/` checked strictly, with none of the configuration's checks turned off
([`consequences.md`](consequences.md#7-known-gaps)). The case's two lists are TypeScript 7.1.2's: the change that moves
the compiler's pin compares them with the new release's `tsc --all` and revises the case with them.

### The workflow

`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit,
#23, adds the Pages workflow beside it):

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:

concurrency:
  group: ci-${{ github.event.pull_request.number || github.run_id }}
  cancel-in-progress: true

permissions:
  contents: read

jobs:
  dashboards-js:
    name: dashboards-js (${{ matrix.system }})
    runs-on: ${{ matrix.runner }}
    timeout-minutes: 15
    strategy:
      fail-fast: false
      matrix:
        include:
          - system: Linux
            runner: ubuntu-latest
            typecheck: false
          - system: Windows
            runner: windows-latest
            typecheck: true
    defaults:
      run:
        working-directory: dashboards-js
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: "22.12.0"
          package-manager-cache: false
      - name: Test sets
        run: npm test
      - name: Install
        id: install
        if: ${{ !cancelled() && matrix.typecheck }}
        run: npm ci
      - name: Type check
        if: ${{ !cancelled() && matrix.typecheck && steps.install.outcome == 'success' }}
        run: npm run typecheck
```

Its line comments (level 1), each above what it explains, as the build framework's workflow has them:

- above `on`: the two runs' names are the checks the ruleset on `main` requires; the ruleset is a setting outside the
  tree, so a run is renamed only together with it; the triggers have no path filter, the job has no `if:` and the
  step that runs the test sets has no condition, because a workflow that a filter skips leaves its required checks
  pending, and a job or a step that an `if:` skips reports success; `workflow_dispatch` is a run of a branch with no
  pull request, which satisfies no required check;
- above `concurrency`: a newer push to a pull request cancels the run before it; every other run is alone in its
  group, so every push to `main` runs to its end;
- above `permissions`: the token may only read the repository;
- above `jobs`: every action is pinned to the commit of the release named beside it; every checkout leaves no
  credentials behind; the limit ends only a job that hangs;
- above `strategy`: both runs always finish (`fail-fast: false`), so both checks always report; the tests run on Linux
  and on Windows, and the type check on Windows, the desktop the design builds in full, where the install also proves
  that the committed lock file installs the compiler;
- above `setup-node`: Node is the floor itself, so a call to an API of a later 22.x release fails here; nothing is
  cached, because four packages install in seconds and a cache that carried `node_modules` from one system to another
  would install the wrong compiler;
- above the install: the install and the type check run whatever the tests' outcome, so a failing test and a type
  error both report; the type check runs only after an install that succeeded.

Every command runs in `dashboards-js/`. No step sets a shell: `npm` runs its scripts through `cmd.exe` on Windows and
`sh` elsewhere, and the double-quoted globs reach Node whole through both.

### `contract/` and `docs/`

**`contract/README.md`.** What the contract is for: the form of the documents the modules exchange or are held to,
data only, read as files by both toolchains, with no build module and no version line of its own. Its planned layout:
`schema/` (the JSON Schemas, among them `board-elements/1` and `board-index/1`), `tokens/` (the token sets and the
palette) and `fixtures/`, as the architecture's [§5](../architecture.md#5-the-repositorys-layout) and
[§6.1](../architecture.md#61-the-contract-contract) give them, empty until the contract's own unit (#5). The rule for
versions in one line: a document names its schema, and a schema's major is its version. It uses none of the names
`boards.md` does not hold yet.

**`docs/README.md`**, beside `docs/plans/`. What `docs/` holds now: `plans/`, each issue's planning documents, one
folder per issue under its tracking issue's folder, with the repository's design in
`plans/1-contract-and-dashboards-js/`. What arrives with later work: `dashboards/` (the repository's state boards),
`brand/` (the organization's logo) and `dokka/styles/` (the API reference's stylesheet), as the organization's other
repositories hold them.

### The repository settings

Named in `CONTRIBUTING.md`, applied by hand outside the tree.

- **In place:** the repository is public; merge commits only, with squash and rebase merging off
  ([R-1067](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#merge-strategy)).
- **To apply:**
  - a ruleset on `main` (the default branch): changes only through a pull request; the two status checks
    `dashboards-js (Linux)` and `dashboards-js (Windows)` required, from GitHub Actions; the branch up to date with
    `main` before merging; no force push; no deletion;
  - "Automatically delete head branches" on;
  - "Always suggest updating pull request branches" on, for the branch-update button and its "Update with rebase"
    ([R-1066](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#pull-requests));
  - Actions enabled, if it has been turned off.
- **Later:** a second approving review becomes required once a second person is on the repository (R-1066); the Pages
  source is the project site's unit (#23) to add; the Gradle build's unit (#14) adds its checks to the ruleset's list.
- The ruleset can name its two checks once the workflow has reported them, so it is applied after the workflow's first
  run. Until the settings are applied, continuous integration runs and gates nothing
  ([§12](../architecture.md#12-risks-at-the-systems-level), "Repository settings outside the tree").

## Documentation impact

- **Level 3** ([R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)): the
  README (rewritten: the project's first account,
  [R-1099](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-readme)
  requires it, since the change adds a module, its commands and its build), `CHANGELOG.md` (created, with the entry),
  `CONTRIBUTING.md` (created), `contract/README.md` and `docs/README.md` (created), and this plan with
  [`consequences.md`](consequences.md).
- **Level 1:** the line comments of `.github/workflows/ci.yml` (listed in [The workflow](#the-workflow)) and of the
  three gating test files under `test/gating/` (each one's opening comment and its JSDoc `@typedef`s), and the comment
  lines of `.gitattributes` and `.gitignore`; `.editorconfig` has none. Test code takes no more than line comments.
- **Level 2:** none. There is no Kotlin, so no KDoc and no API reference.
- **Level 4:** the issue's and the tracking issue's boards, generated from their data and no part of the change.
- **The architecture** needs no change: the unit builds what its unit 1 row names.

## Test plan

Every test the unit adds is in the gating set, and the unit's runs are of those tests and the type check alone
([R-1025](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md#run-only-the-tests-that-exercise-the-change)):
there is no other module whose tests could run.

| Set | Path | Behaviours locked down |
|---|---|---|
| gating | `dashboards-js/test/gating/package.test.js`, `describe("package.json")` | the name `@spartanlaboratories/dashboards`; `"type": "module"`; `"private": true`; `engines.node` `>=22.12.0`; no run-time dependency field of any of the five; a version of the form `X.Y.Z` or `X.Y.Z-SNAPSHOT`, no trailing letter; each development dependency pinned to one release; the six set folders under `test/` and no other, no test file directly in `test/`, each set's own script, and `npm test` running all six; the `typecheck` script exactly `tsc -p .` |
| gating | `dashboards-js/test/gating/package-lock.test.js`, `describe("package-lock.json")` | the lock file lists every compiler package that `typescript` names, at the version it names; it names at least one |
| gating | `dashboards-js/test/gating/tsconfig.test.js`, `describe("tsconfig.json")` | no `extends`, and the key `compilerOptions` named once in the file; `allowJs` and `checkJs` on, `include` covering `src/`, `bin/` and `test/`, and no `exclude`; `strict` and the seven checks set beside it on, none of the eight checks `strict` turns on or the two on by default set to `false`, and `noCheck` not on; `noEmit` on; `types` `["node"]` |
| component, integration, deterministic, e2e, nonfunctional | `dashboards-js/test/<set>/`, `.gitkeep` only | each set's script runs and passes with no test: the folder exists, and its glob is an empty run |

**The runs.**

- On the machine that builds the change (S6): `npm test` and each `npm run test:<set>` from a clean copy of the
  tree, with nothing installed; `npm ci`; `npm run typecheck`, passing, and failing on the planted error.
- In continuous integration, on the change's pull request: `dashboards-js (Linux)` and `dashboards-js (Windows)`, both
  passing, the Windows run's install and type check among its steps.

**Each case seen failing once,** by hand and not committed, one change at a time, so that none is vacuous: in the
manifest, another name, `"type"` removed, `"private"` removed, the floor `>=22.0.0`, a `dependencies` field, a version
with a trailing letter (`0.1.0a`), a development dependency with a range (`^7.1.2`), `e2e`'s glob left out of `test`,
and the `typecheck` script `tsc -p . --noCheck`; under `test/`, a folder `unit/`; in the lock file, one compiler
package's entry removed; in `tsconfig.json`, an `extends` field, a second `compilerOptions` object above the first
(`"compilerOptions": { "noCheck": true },`), the same with its key spelt `"compiler\u004fptions"`, `test/**/*.js`
removed from `include`, `noUncheckedIndexedAccess` removed, `strictNullChecks` set to `false`, `noCheck` set to `true`,
`noEmit` removed, and `types` set to `[]`. Each fails its own case, with its message, and the file is then restored.
Once, the other way: `skipLibCheck` set to `false`, which checks more, passes every case.

**What cannot be automated.**

- The workflow's first runs on GitHub: that the two checks appear under the names the ruleset requires (P5), that the
  quoted globs expand on Windows (P4), and that `npm ci` on Windows installs the compiler from a lock file written on
  another system (P2).
- The settings, applied by hand, and the ruleset's requirement of the two checks, seen on a later pull request.
- The documents' accuracy: that the README and `CONTRIBUTING.md` describe only what exists and that every command in
  them runs as written.
- The proof that the type check is live: the planted error of S6, made once by hand and not committed.

**What the test sets do not hold.** The workflow, `.gitignore` and `.gitattributes`
([Design](#design), "What the test sets hold"). A change to one of them is checked by hand against its comments and
`CONTRIBUTING.md`: in the workflow, the two runs' names, no path filter and no condition on the job or on its test
step, the read-only token, the pinned actions, the checkout that keeps no credentials, and Node at the floor; in
`.gitignore`, that no line catches `dashboards-js/bin/`, which `git check-ignore -v dashboards-js/bin/<file>` shows
by naming the line that would. Nor do they hold a setting of `tsconfig.json` that its gating test does not name
([The type check](#the-type-check)): a change to one is checked by hand against the rule in `CONTRIBUTING.md`.

## Risks & edge cases

- **A lock file regenerated over `node_modules`.** npm 10 can then write a lock file that lists only the writing
  system's compiler (npm/cli#4828). It passes on that system and fails on the other with "Unable to resolve
  @typescript/typescript-…". The lock file's gating test fails it in both runs, with nothing installed, and
  `CONTRIBUTING.md`'s rules keep it from being written; a newer npm does not repair a lock file already missing
  entries.
- **A 7.x release that adds errors.** The exact pin keeps a passing check passing; a new release is taken in a change
  of its own, with whatever its new errors ask.
- **Node 22 leaves maintenance on 2027-04-30.** Then the floor moves to the Node 24 line: `engines.node` and the
  manifest's gating test's floor to a 24.x release, `@types/node` to the 24 line, and both runs to that floor, in a
  change of its own. If unit 10 lands after that date, module 1's first release would carry a floor on a line no
  longer maintained; whether the move comes before that release is unit 10's to plan.
- **A check renamed apart from the ruleset.** The required check then never reports and every pull request waits.
  The workflow's comment and `CONTRIBUTING.md` both say a run is renamed only together with the ruleset; the Gradle
  build's jobs join beside this one and leave its two names as they are. No test reads the workflow
  ([Design](#design)): those two, and the check by hand of the change that renames a run, are what hold it.
- **A condition or a filter added to the workflow.** A job or a test step that an `if:` skips reports success with no
  test run, and a workflow that a path filter skips leaves its required checks pending. No test reads the workflow;
  its comment and `CONTRIBUTING.md` say it has neither, and a change to it is checked against them by hand
  ([Test plan](#test-plan)).
- **Drift of the `-latest` runners.** `ubuntu-latest` and `windows-latest` move to new images over time, as the build
  framework's runners do. Node is pinned by the setup step, not taken from the image; a change of image that breaks a
  run shows as a failed check, and the runner is then pinned to a named image.
- **A set's glob that matches nothing.** It is an empty, passing run on 22.12.0 by Node's source and on 22.24.0 by a
  run (P4). The manifest's gating test fails a folder under `test/` that is not a set, a test file directly in
  `test/`, and a script that leaves a set out, so no test falls out of every run that way. A test misnamed inside its
  set's folder (`*.spec.js`), or a `*.test.js` outside `test/`, would still not run: the coding rules name the form
  and the place, and a test that appears in no run's output is the sign.
- **A `.gitignore` line that catches `dashboards-js/bin/`.** The files of `bin/` would then not be committed. No test
  reads `.gitignore` ([Design](#design)); its comment states the rule, the Gradle build's unit, which adds the next
  lines, keeps it ([Interfaces with sibling units](#interfaces-with-sibling-units)), and
  `git check-ignore -v dashboards-js/bin/<file>` names any line that breaks it.
- **Where TypeScript and `JSON.parse` read `tsconfig.json` apart.** TypeScript reads a comment; the configuration's
  gating test reads the file as JSON and fails on it with the parser's error, so the file stays plain JSON, as
  `CONTRIBUTING.md` says. TypeScript merges two `compilerOptions` objects, while `JSON.parse` keeps the last, so a
  setting in an earlier object would be in force and unseen; the case "holds every setting itself" fails a file that
  names the key more than once, however its name is spelt ([The type check](#the-type-check)).
- **What the gating test of `tsconfig.json` does not name.** Another `module` and `moduleResolution`, a wider `lib`, an
  option whose `true` loosens one rule, or a `// @ts-nocheck` line in a checked file passes every test set and the type
  check, and the check finds less than it did. The rule in `CONTRIBUTING.md` and the check by hand of each change to the
  file hold them ([The type check](#the-type-check)); a call to an API that a wider `lib` lets through still fails a
  test that makes it, since both runs use Node 22.12.0.
- **A compiler release with a new check on by default.** The lists of the case "checks strictly and turns none of its
  checks off" are TypeScript 7.1.2's, so such a check set to `false` would pass it. The change that moves the pin
  compares the lists with the new release's `tsc --all` and revises the case in the same change.
- **The names `boards.md` does not hold yet.** A README or comment that uses one breaks the rule that `boards.md` gains
  them first. Every file of the unit words around them, and S6's word search checks it.
- **The settings applied late.** Until the ruleset is applied, continuous integration gates nothing: a pull request can
  be merged with a failing check. The settings are applied once the workflow has first reported, and the change's own
  pull request is merged only on two passing checks, ruleset or not.
- **Line endings on Windows.** `* text=auto eol=lf` checks every text file out with LF on Windows too, so nothing a test
  reads differs by system. No test reads `.gitattributes`; its comment states the rule.
- **The registry and the Node download.** Each run downloads Node 22.12.0, and the Windows run installs from the npm
  registry. An outage of either fails a run; rerunning it is the remedy.
- **Cross-repository.** None: the unit changes nothing in another repository.

## Version control

- **Branch:** `feat/issue-4-repository-foundation`, cut from `main` at `3be708d`. It already carries the unit's
  research.
- **One change.** Everything in this plan lands together, as one change on that branch, split into commits by the
  repository's process. The pull request implements #4 and closes it.
- **Types.** Nothing is published and no version moves, since `0.1.0-SNAPSHOT` is where the line starts, so every part
  takes a type that moves no version, the one that fits it
  ([R-1124](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md#when-a-version-moves)),
  never `feat` or `fix`:
  - `build` for the root files (`.gitattributes`, `.gitignore`, `.editorconfig`);
  - `build(dashboards-js)` for the manifest, the set folders, the lock file and `tsconfig.json`;
  - `test(dashboards-js)` for the three gating test files under `test/gating/`;
  - `ci` for `.github/workflows/ci.yml`;
  - `docs` for the README, `CHANGELOG.md`, `CONTRIBUTING.md` and `docs/README.md`, and `docs(contract)` for
    `contract/README.md`.
  The CHANGELOG entry still goes under `## [Unreleased]`
  ([R-1100](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-changelog)).
- **What must land together.**
  - The manifest's `devDependencies` and `typecheck`, `package-lock.json` and `tsconfig.json`: neither works without the
    others.
  - The gating cases of S3 and what they read: the manifest's pins and `typecheck` script, the lock file and
    `tsconfig.json`.
  - The manifest's case on the test sets and what it reads: the set folders and the test scripts.
  - The workflow and the check names `CONTRIBUTING.md` gives: the ruleset reads those names.
  - The README's and `CONTRIBUTING.md`'s commands and the scripts they name.
- **Kept out** of the work's commits, and left for a separate commit: the board files in the working tree, which are
  generated, `docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json`, `plan.js` and
  `dashboard.html`, and `docs/plans/1-contract-and-dashboards-js/plan.json`, `plan.js` and `dashboard.html`.
  `docs/plans/.live/` stays ignored through `.git/info/exclude`. No `node_modules/` is committed.
- **No attribution trailer** in any commit or pull request.

## Interfaces with sibling units

None of the siblings has landed; each seam is pinned to the architecture.

- **Every later unit that adds to `dashboards-js`, or tests in it (units 2 to 10, #5 to #13),** writes its tests with
  Node's own modules and the package's own files, so that they run with nothing installed in both runs; adds no
  dependency at run time; pins each development dependency it adds to one release, by the lock file's rules in
  `CONTRIBUTING.md`; and uses only the JSDoc forms the coding rules allow. The gating set fails a run-time dependency,
  a pin with a range, a folder under `test/` that is not one of the six sets, a test file directly in `test/`, a set
  script or `npm test` that leaves a set out, a `typecheck` script other than `tsc -p .`, and a `tsconfig.json` that
  departs from one of the settings its gating test names or names `compilerOptions` more than once
  ([The type check](#the-type-check)); a unit that changes one of these on purpose revises its case in the same
  change, and a unit that changes a setting the test does not name checks it by hand against the rule in
  `CONTRIBUTING.md`. A unit whose tests, or whose built file, need an installed tool moves the install before the test
  sets in both runs, keeping the two check names, and revises the coding rule on tests in the same change.
- **`contract` (unit 2, #5)** gets `contract/` and its README. It adds the schemas, the layout its documents take on
  disk ([§6.1](../architecture.md#61-the-contract-contract)), the token sets and the palette, the fixtures, the rule
  for versions, and the check of the element kinds against `ui.md`
  ([§8.2](../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd)).
  From this unit it can rely on: any `*.test.js` in a set folder of `dashboards-js/test/` runs in both runs with Node
  alone, with no change to a script or to the workflow; a test reaches the contract at `../contract/` from the package
  folder, which every checkout and both runs have; the type check covers every test. It rewrites the README's line on
  `contract/` and `contract/README.md` to describe what it adds.
- **`js-elements` (unit 3, #6)** gets the package (`"type": "module"`, `engines`, the set folders and their scripts,
  the type check, whose `include` already covers `src/**/*.js`, and the workflow) and adds `src/elements/`,
  `src/kinds/` and their tests, in the JSDoc forms `CONTRIBUTING.md` allows. No configuration changes for its first
  source file.
- **`js-preview` (unit 4, #7) and the board kinds' definitions in JavaScript (units 5 to 8, #8 to #11)** add
  `src/preview/` and `src/boards/<kind>/` the same way.
- **`js-tooling` (unit 9, #12)** relies on `engines.node` `>=22.12.0` (`require()` of an ES module without a flag) and
  on `bin/` being neither ignored nor outside the check (`include` has `bin/**/*.js`). It adds `src/cli/`, `bin/`, the
  manifest's `bin` field and the built file. Where the built file is written, and whether it is ignored, is its own
  call; a built file under `src/` or `bin/` falls inside the type check's `include`, and leaving it out of the check
  takes an `exclude`, which revises the gating test of `tsconfig.json` in the same change.
- **`js-first-release` (unit 10, #13)** relies on `CONTRIBUTING.md`'s line (`version` in `dashboards-js/package.json`),
  the tag `dashboards-js-<version>`, the CHANGELOG's layout and its section `## [dashboards-js 0.1.0] - <date>`, and
  `"private": true` (nothing on npm). It moves the version to `0.1.0`, which the manifest's gating test's version form
  accepts.
- **`gradle-build` (unit 11, #14)** extends `.gitignore` with Gradle's and Kotlin's outputs without catching
  `dashboards-js/bin/`; relies on `.gitattributes` (`gradlew` LF, `*.bat` CRLF, jars binary) and `.editorconfig`
  (Kotlin and Gradle scripts, four spaces, 120 columns); sets the library's version where `CONTRIBUTING.md` says; adds
  its jobs to `ci.yml` beside this unit's job, whose two check names stay as they are; and adds its commands to
  `CONTRIBUTING.md` and the README and its checks to the ruleset's list. No test holds the workflow, `.gitignore` or
  `.gitattributes`, its own additions included: it checks by hand, as [Test plan](#test-plan) says, that its lines
  leave `dashboards-js/bin/` unignored and that its jobs leave this job's two names and steps as they are.
- **`project-site` (unit 20, #23)** adds the Pages source to `CONTRIBUTING.md`'s settings.
- **`compose-theme` (unit 21, #24) and `spartan-layout` (unit 30, #33)** set their lines where `CONTRIBUTING.md` says:
  the scripts of the four Compose projects, one value, and `app-spartan-desktop`'s script.

This unit expects nothing from a sibling: it is the first unit, and blocked by none.

## Sequencing & follow-ups

**Order of operations.** S1, then S2, then S3, then S4, then S5, then S6, as the stage table has them. S2's tests pass
before S3 adds the type check; S4 names the scripts S2 and S3 made; S5 describes what S1 to S4 built; S6 checks the
whole. After the change is pushed, its pull request's two runs pass; once the change has landed and the workflow has
reported on `main`, the settings of [The repository settings](#the-repository-settings) are applied by hand.

**Left for later.**

- Every later unit's part of the README, `CONTRIBUTING.md` and the CHANGELOG, each with its unit.
- The root script and the values the Kotlin modules' scripts repeat give way to the build framework's own (follow-up
  F13 of the design, [§11](../architecture.md#11-decomposition)); `CONTRIBUTING.md`'s line for the Kotlin library says
  so.
- The move of the floor to Node 24 once Node 22 leaves maintenance on 2027-04-30, in a change of its own; how it stands
  to module 1's first release is unit 10's to plan ([Risks](#risks--edge-cases)).
- A run of the tests on a newer Node line, if a later unit's code wants one ([Non-goals](#non-goals)).
- The changes in other repositories that the design places before later units: `boards.md`'s new names, before any
  committed text of this repository uses them; the CHANGELOG rule's words for a module released and not published,
  before unit 10; the org work board's list of repositories.

## Considerations

No call is open: nothing in this plan waits for a decision.
