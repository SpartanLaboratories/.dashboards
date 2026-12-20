# Final implementation: the repository and the JavaScript package

The as-built record of
[`SpartanLaboratories/.dashboards#4`](https://github.com/SpartanLaboratories/.dashboards/issues/4), unit 1
(`repository-foundation`) of the repository's [design](../architecture.md#11-decomposition). It states what was
built, how it meets the acceptance of [`plan.md`](plan.md#requirements), what was measured, and where the build departs
from the plan and why. What the unit leaves behind, its follow-ups, the outcome of the plan's assumptions, the seams of
the later units and the known gaps, is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-4-repository-foundation`, from `main` at `3be708d`, which has not moved.
- **Versions moved:** none. `dashboards-js` stays at `0.1.0-SNAPSHOT`, where its line starts, and nothing is released.
- **The design:** [`../architecture.md`](../architecture.md) needs no change: the unit builds what its unit 1 row
  names.
- **Host of the measurements:** Linux, Node 22.24.0, npm 10.9.9, with the tree's TypeScript 7.1.2. Nothing was run on
  Windows or on Node 22.12.0: those runs are continuous integration's (acceptance 3).

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the settings, scripts, cases, messages and
texts the plan gives, and with the line comments and links of [Deviations](#deviations). `LICENSE` and the design are
unchanged.

- **The root files** ([S1](plan.md#s1--the-root-files)). `.gitattributes`, `.gitignore` and `.editorconfig`, each with
  every line of [The root files](plan.md#the-root-files) other than the comments of D1 to D3.
- **The package** ([S2](plan.md#s2--the-package-and-its-test-sets), [S3](plan.md#s3--the-type-check)).
  - `dashboards-js/package.json`, exactly as [The package's manifest](plan.md#the-packages-manifest) gives it, field
    for field and in its order: the scripts `test`, the six `test:<set>` and `typecheck`, and the two development
    dependencies, `typescript` 7.1.2 and `@types/node` 22.20.8, each pinned exactly.
  - `dashboards-js/package-lock.json`, `lockfileVersion` 3, written by `npm install --save-exact --save-dev
    typescript@7.1.2 @types/node@22.20.8` from a tree with no `node_modules`. It has 25 entries: the package,
    `typescript`, its 21 compiler packages, each with its `os`, `cpu` and `optional`, `@types/node` 22.20.8 and
    `undici-types` 6.21.0.
  - `dashboards-js/tsconfig.json`, exactly as [The type check](plan.md#the-type-check) gives it.
- **The test sets** ([S2](plan.md#s2--the-package-and-its-test-sets)). Six folders under `dashboards-js/test/`:
  `gating`, with the three gating test files, and `component`, `integration`, `deterministic`, `e2e` and
  `nonfunctional`, each holding an empty `.gitkeep` and nothing else.
- **The gating tests** ([S2](plan.md#s2--the-package-and-its-test-sets), [S3](plan.md#s3--the-type-check)). Fifteen
  cases in three files, each with the assertion and the message that [The test sets](plan.md#the-test-sets) and
  [The type check](plan.md#the-type-check) give it:
  - `test/gating/package.test.js`, nine cases in `describe("package.json")`: the six on the manifest, the binding of
    each set to its folder and its script, the exact pins and the `typecheck` script;
  - `test/gating/package-lock.test.js`, one case in `describe("package-lock.json")`;
  - `test/gating/tsconfig.test.js`, five cases in `describe("tsconfig.json")`, the first of which counts the key
    `compilerOptions` in the file's text, each string written again as `JSON.stringify` spells it.

  Each file imports `node:test`, `node:assert/strict` and `node:fs` and nothing else, and reads the files relative to
  itself, so it runs with nothing installed. Their typedefs are the plan's, and their comments are the plan's save
  those of D4 to D6.
- **Continuous integration** ([S4](plan.md#s4--continuous-integration)). `.github/workflows/ci.yml`, key for key the
  YAML of [The workflow](plan.md#the-workflow): the job `dashboards-js` in the two runs `dashboards-js (Linux)` and
  `dashboards-js (Windows)`, at Node 22.12.0, the test sets in both and the install and the type check on Windows.
  `actions/checkout` is pinned to `3d3c42e5aac5ba805825da76410c181273ba90b1` (`v7.0.1`) and `actions/setup-node` to
  `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` (`v7.2.0`), which `git ls-remote --tags` gives as those releases'
  commits. Its comments are the plan's save the five of D7.
- **The documents** ([S5](plan.md#s5--the-documents)). `README.md`, rewritten from its one line, `CHANGELOG.md`,
  `CONTRIBUTING.md`, `contract/README.md` and `docs/README.md`, with the sections, in their order, that
  [`README.md`](plan.md#readmemd), [`CHANGELOG.md`](plan.md#changelogmd), [`CONTRIBUTING.md`](plan.md#contributingmd)
  and [`contract/` and `docs/`](plan.md#contract-and-docs) give, and with the links of D8. `CHANGELOG.md`'s header and
  entry, and the bullets of `CONTRIBUTING.md` that the plan gives word for word, are the plan's, save the sentences of
  D10.

## Acceptance

The eight items of [Requirements](plan.md#requirements), "Acceptance":

1. **From a clean clone, with Node alone and nothing installed, every test set runs and passes.** Met on Linux: from a
   copy of the tree with no `node_modules`, `npm test` passes its fifteen cases, and each `npm run test:<set>` exits
   0, the gating set with fifteen cases and the other five with none ([Measurements](#measurements)). On Node 22.12.0
   and on Windows it is continuous integration's, item 3.
2. **After `npm ci` in `dashboards-js/`, the type check passes, and it fails on a type error.** Met: `npm ci` installs
   four packages, one compiler package among them; `npm run typecheck` exits 0, with the three gating test files as
   its inputs, and exits 2 with TS2322 on a planted error.
3. **Continuous integration runs every test set on Linux and on Windows, and the type check on Windows, on every push
   and pull request to `main`, as the two checks.** Not shown yet: the workflow has not run. Its first two runs, on
   the change's pull request, show it ([`consequences.md`, section 6](consequences.md#6-follow-ups-this-unit-leaves)).
4. **The README describes only what exists, the four modules as planned, and module 1's commands.** Met. Its status
   and its table give `dashboards-js` as an empty package and modules 2 to 4 as planned, each with what it waits for;
   it says that only `dashboards-js/` exists; and its three commands run as written.
5. **`CHANGELOG.md` is in the Keep a Changelog layout, with this unit's entry under `## [Unreleased]`.** Met: the entry
   is the one bullet under `### Added`.
6. **`CONTRIBUTING.md` supplements the organization's guide: it links it and restates nothing of it.** Met. Its first
   paragraph links the guide and names what the guide covers, and its sections are this repository's own: its layout,
   the coding rules and the commands of `dashboards-js`, the lock file, continuous integration, commit scopes, the four
   version lines and the repository settings.
7. **The commit scan finds nothing in any file the unit writes, and none of them uses a name of the architecture's
   section 6 that `boards.md` does not hold yet.** Met ([Measurements](#measurements)).
8. **Nothing changes outside the repository.** Met: every file the change adds or rewrites is in the repository, and
   no setting of the repository changed. Its settings are applied by hand later
   ([`consequences.md`, section 6](consequences.md#6-follow-ups-this-unit-leaves)).

## Measurements

| Check | Result |
|---|---|
| `npm test`, in `dashboards-js/` of a copy of the files `git ls-files --cached --others --exclude-standard` lists, with no `node_modules` | exit 0; 15 tests in 3 suites, 15 pass; 0.09 s of test time, 0.25 s in all |
| `npm run test:<set>`, in the same copy | `gating`: 15 pass; `component`, `integration`, `deterministic`, `e2e` and `nonfunctional`: no test, exit 0 each |
| `npm ci`, in such a copy | exit 0; four packages: `typescript`, `@typescript/typescript-linux-x64`, `@types/node` and `undici-types` |
| `npm run typecheck` | exit 0, in 0.3 s; `npm run typecheck -- --listFilesOnly` lists the three gating test files among its inputs |
| `/** @type {number} */ const planted = "text";` added at the end of `package.test.js` | `npm run typecheck` exits 2, with TS2322 and TS6133 (the unused name); with the file restored, 0 |
| Each case seen failing: the 20 changes of [Test plan](plan.md#test-plan), "Each case seen failing once", each made alone | each fails the case it is for, and that case alone, with its message; with every change undone, 15 pass. `skipLibCheck` set to `false` passes all 15 |
| The lock file | `typescript` 7.1.2 lists 21 compiler packages under `optionalDependencies`, each at `7.1.2`, and each has its own entry at `7.1.2` |
| The commit scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over every file the unit writes | 12 files read, 0 finds; the three JSON files are not read, since they hold no comment |
| A word search of those files for the ten names of the architecture's section 6 that [§8.8](../architecture.md#88-the-organizations-rules) lists for `boards.md`, and for "viewer" | none found |
| Relative links and anchors of the five documents | 14, all resolve |
| Outside links of the five documents | 11: see D9 |

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan was based on.
D1 to D7 are line comments: the plan gives the comments of the root files, of the gating tests and of the workflow word
for word or as a list, and in each of these the comment as built states its rule more exactly than the plan's text, or
gives a reason the plan gives elsewhere. No setting, step, script, assertion or message differs from the plan's. D8 and
D9 concern the documents' links, and D10 `CONTRIBUTING.md`'s wording.

### D1. `.gitattributes`: where the Windows command scripts have CRLF

- **Departs from:** [The root files](plan.md#the-root-files), the exact text of `.gitattributes`, whose third line is
  "# Windows command scripts keep CRLF; the Gradle wrapper's shell script keeps LF."
- **As built:** "# Windows command scripts are stored with LF in the repository too, and every checkout gets them with
  CRLF; the" / "# Gradle wrapper's shell script has LF in both." Every attribute is the plan's.
- **Why:** `text eol=crlf` stores a file with LF, as for every text file, and writes CRLF only in a checkout, so "keep
  CRLF" would say that the repository holds them with CRLF. `gradlew text eol=lf` has LF in both.
- **Based on:** the build framework's `.gitattributes`, `*.bat` with CRLF, the precedent
  [Current state](plan.md#current-state) gives.

### D2. `.gitignore`: the closing comment names the change that adds the Gradle build

- **Departs from:** [The root files](plan.md#the-root-files), the exact text of `.gitignore`, whose closing comment's
  second sentence is "The Gradle build adds its own outputs, by lines that do not catch dashboards-js/bin/."
- **As built:** "The change that adds the Gradle build adds the lines for its outputs here, written so that none
  catches dashboards-js/bin/." The first sentence and every pattern are the plan's.
- **Why:** the tree has no Gradle build, and Gradle writes no line of the file: the sentence states what the change
  that brings the build does to the file, where that change makes it.
- **Based on:** the seam with the Gradle build's unit,
  [#14](https://github.com/SpartanLaboratories/.dashboards/issues/14), in
  [Interfaces with sibling units](plan.md#interfaces-with-sibling-units).

### D3. `.editorconfig`: its two exceptions carry their reasons

- **Departs from:** [The root files](plan.md#the-root-files), the exact text of `.editorconfig`, which has no comment,
  and [Documentation impact](plan.md#documentation-impact), level 1: "`.editorconfig` has none".
- **As built:** above `[*.json]`, "# JSON cannot break a string across lines, and npm writes its files itself: the
  manifest's test script and the lock" / "# file's package addresses run past the limit."; above `[*.md]`, "# Markdown
  keeps trailing white space: two spaces at the end of a line are a hard line break." Every setting is the plan's.
- **Why:** each of the two sections sets aside a rule the file states for every file, the 120 columns and the
  trimming of trailing white space, and the file is where a reader of its settings meets the exception. The
  manifest's `test` script is 219 columns long, and six `resolved` addresses of the lock file are 121 to 123.
- **Based on:** the paragraph under the file's text in [The root files](plan.md#the-root-files), which gives both
  reasons: JSON, which npm lays out itself, and Markdown's hard break.

### D4. `package.test.js`: its opening comment names the layout of `test/`, and two comments give reasons

- **Departs from:** [The test sets](plan.md#the-test-sets), which gives the file as guarding "the manifest against
  module 1's design, each test set's binding to its script, and the type check's script", and whose comments in the
  cases are the two above its regular expressions; and [Documentation impact](plan.md#documentation-impact), level 1,
  which names a gating test's opening comment and typedefs.
- **As built:**
  - the opening comment: "Guards the package's manifest against what the design states for module 1, the layout of
    test/ (the six sets' folders, no other folder, and no test file directly in test/), each set's script, the script
    that runs all six, and the type check's script. It reads the files as they are in the tree, so it runs with
    nothing installed.";
  - above the five fields of "has no dependency at run time": "npm reads bundledDependencies as another spelling of
    bundleDependencies, so the case refuses both.";
  - above the loop that fixes each set's script, in "runs every test set, each through its own script": "Each glob is
    in double quotes so that it reaches Node whole and Node expands its ** itself, through sh on Linux and through
    cmd.exe on Windows, the shells npm runs a script in. Unquoted, sh would expand a glob that matches a file by itself,
    reading ** as *."
- **Why:** the binding case fails the tree as well as the manifest (a set's folder missing, any other folder, a test
  file directly in `test/`), which "each test set's binding to its script" does not say. The second spelling reads as
  a slip without its reason. The scripts' quotes are the one part of their form that `package.json` cannot explain,
  since JSON holds no comment: through `sh` (dash), an unquoted `test/<set>/**/*.test.js` hands Node only the files
  one folder down, and a quoted one reaches Node whole.
- **Based on:** [Requirements](plan.md#requirements), which names npm's other spelling, and [Design](plan.md#design),
  "The test sets": "The double quotes make `sh` and `cmd.exe` both leave the `**` to Node". What `cmd.exe` does with
  them is assumption [P4](plan.md#assumptions).

### D5. `package-lock.test.js`: why the versions compare exactly

- **Departs from:** [The test sets](plan.md#the-test-sets), the case "lists the TypeScript compiler of every system",
  which has no comment there, and [Documentation impact](plan.md#documentation-impact), level 1, which names a gating
  test's opening comment and typedefs.
- **As built:** above the comparison, "typescript's entry names each compiler package under optionalDependencies at
  one exact version, not a range, so the entry of that name must carry that very version; a missing entry reads as
  undefined and fails as a different version does."
- **Why:** the case compares an entry's version with what `typescript` lists for it, which in another package could be
  a range. The equality holds because `typescript` 7.1.2 names each of its 21 compiler packages at `7.1.2`, as the lock
  file shows.
- **Based on:** [F4](research/jsdoc-type-check.md#f4-how-7x-is-installed-and-what-happens-when-its-binary-is-missing):
  the 21 optional dependencies are all at `7.1.2`.

### D6. `tsconfig.test.js`: the plain JSON the file is read as, and the checks on by default

- **Departs from:** [The type check](plan.md#the-type-check), which gives the file's comments as its opening comment,
  one above each of the two regular expressions, and one above each list of the case "checks strictly and turns none of
  its checks off", the second saying that "the eight checks `strict` turns on and the two TypeScript 7.1.2 has on by
  default are on unless set to `false`". That section's "What the gating tests hold of the type check" and the
  `tsconfig.test.js` row of [Test plan](plan.md#test-plan) count "the two" the same way.
- **As built:**
  - above the read of the file, "JSON.parse reads the file, so the file stays plain JSON, with no comment and no
    trailing comma, though the compiler accepts both: either one fails this file as it loads, with a SyntaxError,
    before any case runs. The count of the key compilerOptions below relies on it.";
  - above the second list, "The eight checks strict turns on, and the two others TypeScript 7.1.2 has on by default that
    a file can turn off, are on unless set to false. alwaysStrict is on by default too, and 7.1.2 refuses it set to
    false, so it is not listed."

  The two lists are the plan's.
- **Why:** a comment or a trailing comma in `tsconfig.json` fails this file with a bare `SyntaxError` that names no
  rule, so the rule stands where the file is read, and the count of the key respells strings and finds keys only in
  text that is JSON. Besides `strict` and the eight checks it turns on, TypeScript 7.1.2 has three checks on by default,
  `alwaysStrict`, `forceConsistentCasingInFileNames` and `noUncheckedSideEffectImports` (`tsc --all`), and refuses
  `alwaysStrict` set to `false` (TS5108), so the list holds the two that a configuration can turn off: the plan's "the
  two" counts those alone.
- **Based on:** [Current state](plan.md#current-state), its rows on what TypeScript 7.1.2 takes in a `tsconfig.json`
  that `JSON.parse` refuses, and on the checks a configuration can turn off and the one it cannot, which hold as
  written.

### D7. `ci.yml`: five comments

- **Departs from:** [The workflow](plan.md#the-workflow), its list of the workflow's line comments, and
  [Documentation impact](plan.md#documentation-impact), level 1, which names those comments.
- **As built:**
  1. Above `on`, its first sentences: "The names of the job's two runs, "dashboards-js (Linux)" and "dashboards-js
     (Windows)", are the names under which the ruleset on main requires the two checks. The ruleset is a repository
     setting outside the tree, applied by hand once the workflow has first run and reported the names, and nothing
     requires the checks before it is applied; so rename a run only together with it." The plan's: "the two runs'
     names are the checks the ruleset on `main` requires; the ruleset is a setting outside the tree, so a run is
     renamed only together with it". The rest of the comment is the plan's.
  2. Above `jobs`: "Every action is pinned to the commit of the release named beside it. Every checkout sets
     persist-credentials to false, so the clone's git configuration keeps no token for npm, its scripts or the
     compiler to read in the steps after it. setup-node is still handed the workflow's token, by the default of its
     own token input, to download Node." The plan's: "every action is pinned to the commit of the release named
     beside it; every checkout leaves no credentials behind; the limit ends only a job that hangs".
  3. Above `timeout-minutes`, which the plan's list does not have: "The limit only ends a job that hangs."
  4. Above `actions/setup-node`: "Node is the floor itself, so a call to an API of a later 22.x release fails here.
     Nothing is cached: the Windows run installs four packages in seconds and the Linux run installs none. setup-node
     caches npm's downloads by itself once the package.json at the repository's root, the only one it reads for this,
     names npm under devEngines.packageManager or packageManager; dashboards-js/package.json does not count.
     package-manager-cache is false so that it never does, should such a file come, and no run depends on a cache's
     state. No step caches node_modules either: carried from one system to another, it would bring the wrong
     compiler." The plan's: "Node is the floor itself, so a call to an API of a later 22.x release fails here; nothing
     is cached, because four packages install in seconds and a cache that carried `node_modules` from one system to
     another would install the wrong compiler".
  5. Above the step "Test sets", which the plan's list does not have: "No install comes before the test sets, and the
     Linux run never installs: the tests import only Node's own modules, so a test that imports a package fails
     here."

  No key, value or step of the workflow differs from the plan's.
- **Why:**
  1. The repository has no ruleset until its settings are applied, after the workflow's first run
     ([The repository settings](plan.md#the-repository-settings)); in the present tense alone, the comment would name
     a requirement that does not exist yet.
  2. `persist-credentials: false` keeps the token out of the clone's git configuration, not out of every later step:
     `actions/setup-node` at the pinned commit declares the input `token`, whose default is the workflow's token, and
     uses it to download Node (its `action.yml`). The comment says where the token is and where it is not.
  3. A comment stands directly above what it explains, and the limit is the job's `timeout-minutes`, not a setting of
     `jobs`.
  4. `package-manager-cache: false` turns off the action's own cache of npm's downloads, which never holds
     `node_modules`. At the pinned commit the action reads, for that cache, only the `package.json` at the repository's
     root, under `devEngines.packageManager` or `packageManager` (its `src/main.ts` and `action.yml`), and the tree has
     none. The plan's reason, a cache that carried `node_modules`, is a reason for no step to cache `node_modules`, and
     stays as that; and only the Windows run installs.
  5. A test step with no install before it reads as one missing. The reason is the design's: a test imports nothing
     that `npm ci` installs ([Design](plan.md#design), "The test sets").
- **Based on:** [Current state](plan.md#current-state), its rows on `actions/setup-node` `v7.2.0`, whose row on
  `package-manager-cache` names no `package.json`, and on the two pins; the findings'
  [Pitfalls](research/jsdoc-type-check.md#pitfalls--regrets), on `node_modules` carried from one system to another;
  and the design's [§12](../architecture.md#12-risks-at-the-systems-level), "Repository settings outside the tree".

### D8. Links where the plan gives names

- **Departs from:** [`README.md`](plan.md#readmemd), [`CONTRIBUTING.md`](plan.md#contributingmd) and
  [`contract/` and `docs/`](plan.md#contract-and-docs), which give these as names, with no link.
- **As built:** `README.md` links SpartanUI, SpartanGraphics and SpartanLabsBuildFramework where it names them,
  `.github/workflows/ci.yml` where it describes it, `contract/` to `contract/README.md` in its first paragraph and
  under Documentation, and `docs/plans/` to `docs/README.md`. `docs/README.md` links `plans/`, and the design's
  folder, `plans/1-contract-and-dashboards-js/`, to its `architecture.md`. `contract/README.md` links the contract's
  issue, #5, and the two sections of the design that give its layout. `CONTRIBUTING.md` links the two issues its later
  settings wait for, #23 and #14.
- **Why:** each name leads to what it names. No link goes to a private repository or into this issue's folder.

### D9. The outside links

- **Departs from:** [S6](plan.md#s6--the-checks), `links`: "every outside link answers".
- **As built:** the five documents hold eleven outside links. The three to this repository's issues, #5, #14 and
  #23, answer. The seven to the organization's other repositories (SpartanUI, SpartanGraphics and
  SpartanLabsBuildFramework, and in `.github` its contributing guide, twice with a heading, and its versioning rule)
  cannot be requested from the host of the measurements, and neither can Keep a Changelog 1.1.0. Each repository, file
  and heading the seven name exists in checkouts of those repositories at the commits
  [Current state](plan.md#current-state) names, and the Keep a Changelog address is the one the build framework's
  `CHANGELOG.md` gives at `007976c`.
- **Why:** the host's network refuses those addresses. The checkouts are the repositories at the commits the plan was
  read at.

### D10. `CONTRIBUTING.md`: the ruleset once it is applied, and `alwaysStrict`

- **Departs from:** [`CONTRIBUTING.md`](plan.md#contributingmd), section 5, "They are the checks the ruleset on
  `main` requires", and section 2's bullet on `tsconfig.json`, "none of the checks that `strict` or the compiler turns
  on by default set to `false`".
- **As built:** "They are the names under which the ruleset on `main` requires the two checks, once it is applied
  after the workflow's first run (Repository settings, below)."; and "none of the checks that `strict` or the compiler
  turns on by default set to `false`, save `alwaysStrict`, which the compiler itself refuses set to `false`".
- **Why:** as D7's first comment, the repository has no ruleset until its settings are applied; as D6's second, the
  gating test does not name `alwaysStrict`, which TypeScript 7.1.2 refuses set to `false` (TS5108).
- **Based on:** [The repository settings](plan.md#the-repository-settings) and [Current state](plan.md#current-state).
