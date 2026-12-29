# Contributing to .dashboards

.dashboards follows the organization's [contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md):
issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments. This file
adds what is specific to this repository.

## Layout

The repository is planned as four modules, of which only the first is present today:

| Module | Folders | Present |
|---|---|---|
| 1, the abstractions of dashboards in JavaScript | `dashboards-js/` | yes |
| 2, the Kotlin library | `dashboards-core/`, `dashboards-desktop/` | not yet |
| 3, the Compose applications for the desktop and the web | `app-compose/`, `app-compose-desktop/`, `app-compose-web/`, `app-compose-server/` | not yet |
| 4, the desktop application drawn with SpartanUI | `app-spartan-desktop/` | not yet |

- `contract/` is the data every module is held to. It has no build of its own.
- `docs/` holds the planning documents.
- `.github/workflows/ci.yml` is the repository's continuous integration.

Two toolchains build the repository: Node builds and tests `dashboards-js`, and Gradle builds the Kotlin modules from
their first unit on. Neither starts the other.

## Coding rules for `dashboards-js`

- The code is plain JavaScript in ES modules. A relative import carries its `.js` extension, which `nodenext`
  resolution requires.
- Types are written as JSDoc and checked by the type check, which emits nothing. No tool rewrites the source: the one
  file made from it, `dist/dashboards-js.cjs`, holds each module's text as it stands, save for three things: its
  imports and exports take the built file's form, each CRLF becomes a line feed, and a first line that begins with `#!`
  is left empty.
- In `src/` and `bin/` an import or an export takes one of three forms, each beginning its line:
  `import { … } from "…";`, on one line or several; `export const <name>` or `export function <name>`, one name to a
  declaration; and `export { … } from "…";`. In braces stand names alone, with an `as` where one is renamed: no comment
  and no `default`. A specifier stands in double quotes. A module of types alone, a `types.js`, ends in `export {};`,
  and only JSDoc names it. Nothing is imported dynamically, no modules import one another in a circle, no `import.meta`
  and no top-level `await` stands there, and no line of a comment or a template begins with `import` or `export`. The
  one built file is made from these forms: `scripts/built-file.js` refuses another form and a circle, and
  `test/gating/scripts/built-file.test.js` runs it on the source; an `import.meta` or a top-level `await` fails where
  the file is compiled as a script, before it is written, or where the end-to-end tests run it; and
  `test/gating/src.test.js` refuses a dynamic import. No check refuses a line of a comment or a template that is itself
  one of the three forms: the built file holds it changed, as it does a statement.
- The package has no dependency at run time. Its only dependencies are for development, each pinned to an exact
  version: the checker, the Node type definitions and the JSON Schema validator the tests use. The manifest's gating
  test fails a manifest that adds a dependency at run time, or a development dependency with a range.
- No file uses the JSDoc forms the checker no longer reads:
  - `@enum`;
  - `@class` and constructor functions;
  - the `?` type;
  - Closure function types, such as `function(string): void`;
  - a value's name used as a type;
  - `@overload` on an arrow function or a function expression, which the checker ignores without an error.
- Tests use `node:test` and `node:assert/strict`. A test imports Node's own modules, the package's own files, and, of
  what `npm ci` installs, only the JSON Schema validator, as `import { Ajv2020 } from "ajv/dist/2020.js";` (the default
  import and the path without `.js` fail the type check). So the test sets run after `npm ci`. Code under `src/`, `bin/`
  and `scripts/` imports no package; `test/gating/src.test.js` holds that.
- Code under `src/boards/`, `src/elements/`, `src/kinds/` and `src/preview/` is pure: it imports no package and no Node
  module, only files of `src/`, reads no file and no clock, and reaches nothing under `contract/`;
  `test/gating/src.test.js` holds it, with two allowances: `src/preview/script.js` imports `node:crypto`, for the hash
  in the page's policy, and `src/preview/page-script.js` names `Date`, which runs in the page. Only `src/cli/`, `bin/`
  and `scripts/` read and write files. What the package needs from the contract it holds as its own copies, which gating
  tests hold to the contract's files. `package.json`'s `exports` names `./src/index.js` alone.
- `scripts/` holds what makes the built file: `built-file.js`, its text from the source it is given, and `build.js`,
  which reads the source and writes the file. They are type checked as `src/` is, run with Node alone, and are no part
  of what the package exports or of the built file.
- A kind of board stands in `src/boards/<kind>/` and is added to the registry in `src/kinds/shipped.js`; what two kinds
  share stands in `src/boards/`, and what the boards of runs share, the repository work board and the org work board, in
  `src/boards/runs/`, which is no kind. `test/gating/folders.test.js` holds which of these folders may import from
  which. A kind checks every value of its data before a constructor sees it, returns a data fault as a rule problem and
  throws for none.
- `src/preview/page-script.js` holds one function, which the preview's file carries as its own source text. The module
  imports nothing and holds nothing beside the function and its types; the function names nothing outside itself but the
  language's globals and the page it is given; and its text holds no `<!--`, `<script` or `</script`.
  `test/gating/preview/page-script.test.js` holds the module, and `test/component/preview/script.test.js` runs the text.
- A test file is named `*.test.js` and sits in `test/<set>/`, at the path of the module it tests below `src/`, with one
  test file per module under test. A test of the package's own files sits at the path of the file below the package
  root.
- A test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it tests below `contract/`
  (`test/gating/contract/schema.test.js` for `contract/schema/`), and reaches the contract by
  `new URL("../../../../contract/…", import.meta.url)` from its own place. What the contract's tests share sits in
  `test/gating/contract/support.js`, beside the gating tests, a module whose name does not end in `.test.js`, which no
  set runs; a test of another set imports it from there. Its `listJson` lists the documents that stand directly in a
  folder of the contract, and its `listJsonBelow` those that stand in folders below it, as the expected documents do.
  What the preview's tests share sits beside its gating tests in the same way, in `test/gating/preview/support.js`, with
  `browser-check.json`, a document that shows what only a browser can check. A test that reads another repository's
  checkout, such as SpartanUI's beside this one, is an integration test: it is skipped, with its reason, where that
  checkout is not there and no variable names one, and it fails where a variable names a folder that does not hold the
  file it reads.
- The tests of the fixture boards read them once, in `test/gating/boards/support.js`. An expected document is written by
  `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, then drawn with the preview and read through
  in a browser before it is committed. Only where no browser is at hand may that reading wait, until before the
  package's next release at the latest: the document is then read through as text before it is committed, and the
  record of the change names it among the readings still owed.
- The test sets are `gating`, `component`, `integration`, `deterministic`, `e2e` and `nonfunctional`. uat is an
  assessment, not a test the runner runs, and has no folder.
- `test/` holds the six set folders and no other folder, and no test file outside them. Each set runs through its own
  script, `test:<set>`, and `npm test` runs all six. The manifest's gating test fails a folder, a test file or a
  script that breaks this.
- `tsconfig.json` is plain JSON, with no comment, and holds every setting itself, in one `compilerOptions` object, with
  no `extends`. It checks every `.js` file of `src/`, `bin/`, `scripts/` and `test/`, strictly, with none of its checks
  turned off, and emits nothing. Its gating test holds these settings by name, and no other: no `extends` and no
  `exclude` field; the key `compilerOptions` named once in the file, since the compiler merges two such objects; the
  four globs of `include`, and no other; `allowJs`, `checkJs`, `noEmit`, `strict` and the seven checks set beside
  `strict`, each `true`; none of the checks that `strict` or the compiler turns on by default set to `false`, save
  `alwaysStrict`, which the compiler itself refuses set to `false`; `noCheck` not `true`; and `types` `["node"]`. A
  change to any other setting is checked against this rule by hand.
- The `typecheck` script is `tsc -p .`, with no option of its own: an option on its command line would override
  `tsconfig.json`. The manifest's gating test fails any other script.

## Build and test commands

All of them run from `dashboards-js/`:

| Command | What it does |
|---|---|
| `npm ci` | installs the checker, the Node type definitions and the JSON Schema validator from the lock file; first |
| `npm test` | every test set; needs `npm ci` first |
| `npm run test:<set>` | one test set; needs `npm ci` first |
| `npm run typecheck` | the type check, `tsc -p .`; needs `npm ci` first |
| `npm run build` | makes the one built file, `dist/dashboards-js.cjs`; needs Node alone |

Node 22.12.0 is the floor; a later release runs them too. The commands of later modules arrive with them.

## Checking the preview in a browser

No browser runs in the test sets. Make this check for every change to the styles, the script or the markup of
`dashboards-js/src/preview/`, in each browser at hand among Chrome, Edge, Firefox and Safari, noting its name and
version with the outcome. The paths are from `dashboards-js/`.

1. Write the page of each of `../contract/fixtures/board-elements/valid/containers.json`, `bars-and-marks.json`,
   `labels-and-controls.json` and `actions-and-selection.json` of the same folder, and
   `test/gating/preview/browser-check.json`, into a folder outside the repository, and open each from disk with the
   browser's console open.
2. The console stays empty. Each time is in the viewer's own zone, and its tooltip holds the stamp.
3. Every Arrow and Tracer runs whole from its element to what its words link to, also where that stands past its
   canvas's edge. Each of its ends is on what is drawn there, however many join the two: on the curve of a round Box or
   a Pill, in the notch of a step or at its point, on a Line, on the side of any other box. A Group, a Text or a Tag
   with no edge of its own has a faint one where a line joins it, that of a Group close round what it holds. An Arrow's
   head touches its end with its tip alone; a Tracer's text is beside that end. An Orbit's items stand on circles round
   its centre; none lies on another. An Image and a Box of the same stated size are equally large.
4. The same holds after each of: the window narrowed to about 400 px and widened again; the checkbox ticked, which
   shows every element's facts, and unticked; the page zoomed to 200 % and back; the browser's text size made larger;
   the page reloaded with the checkbox left ticked.
5. In the print preview, from a dark theme too: dark words on a light ground, no connector, every Orbit a list, each
   Arrow and Tracer in words, and what a line joins with neither its faint edge nor its narrower width.
6. With reduced motion asked for, no Pulse moves, and each still shows. In a light and in a dark theme the words are
   easy to read; in forced colours every line, head, ring and chevron shows.
7. With JavaScript off: no connector, every Orbit a list, each Arrow and Tracer in words, each time its stamp in UTC,
   and what a line joins with neither its faint edge nor its narrower width.
8. The link in the words of an Arrow or a Tracer goes to its other end, which is then outlined; the browser's Back
   returns, and no connector moves. Then make a document nested deeper than a page draws in place, by this command,
   `<folder>` being the one of step 1, and write and open its page:

   ```sh
   node -e "
     let nested = { kind: 'Chip', key: 'deep', text: 'deep' };
     for (let level = 64; level > 0; level -= 1) nested = { kind: 'Group', key: 'g' + level, children: [nested] };
     const top = { kind: 'Chip', key: 'top', text: 'top', marks: [{ kind: 'Arrow', to: 'deep' }] };
     const document = { schema: 'board-elements/1', kind: 'plan-board', title: 'Deep', header: [top, nested] };
     require('node:fs').writeFileSync(process.argv[1], JSON.stringify(document));
   " <folder>/deep.json
   ```

   Where its Chip `deep` would stand a line says that it is drawn apart, below. The line's link goes to the Chip, in
   the section "Drawn apart", where the Arrow of the Chip `top` ends; "Where it stands", over the Chip, goes back.

## The lock file

`dashboards-js/package-lock.json` holds the checker's compiler for every system, and its gating test fails when it does
not. So:

- regenerate it only from a tree with no `node_modules`: delete `node_modules` first;
- never install with optional dependencies left out (`--omit=optional`, `--no-optional`, or `optional=false` in an
  `.npmrc`): the compiler is an optional dependency;
- move a pin with an exact version, `npm install --save-exact --save-dev <package>@<version>` from a tree with no
  `node_modules`, in a change of its own, the manifest and the lock file together.

## Continuous integration

`.github/workflows/ci.yml` runs one job, `dashboards-js`, in two runs: `dashboards-js (Linux)` on `ubuntu-latest` and
`dashboards-js (Windows)` on `windows-latest`, both at Node 22.12.0. Each installs from the lock file, runs every test
set and then makes the built file; the Windows run then runs the type check, after an install that succeeded and
whatever the tests' outcome. No condition stands on the step that makes the file: a run whose tests fail skips it, and
has failed already. No test reads the workflow: a change to it keeps the rules below by hand.

- **The runs' names are a contract.** They are the names under which the ruleset on `main` requires the two checks,
  once it is applied after the workflow's first run (Repository settings, below). The ruleset is a repository setting
  outside the tree, so a run is renamed only together with it.
- **No path filter, no job-level `if:`, and no condition on the step that runs the test sets.** A workflow that a
  filter skips leaves its required checks pending, and a job or a step that an `if:` skips reports success.
- **Every action is pinned** to the commit of a release, with the release in a comment on the same line. To move a
  pin, read the release's commit with `git ls-remote --tags https://github.com/<owner>/<repository>` (for an annotated
  tag, the line whose name ends in `^{}`), or with `gh api repos/<owner>/<repository>/commits/<tag> --jq .sha`, and
  change both. Check as well that the new release of `actions/setup-node` still caches nothing with the workflow's
  inputs.
- **No dependency cache**, for the reason in the workflow's comment.

## Commit scopes

`build`, `ci`, `docs`, `dashboards-js` and `contract`, and the scopes later modules add as they arrive.

## Versioning

The repository has four version lines. Each is set where the table says, and the artifacts of a line share its version:

| Line | Where it is set | Shared by |
|---|---|---|
| `dashboards-js` | `version` in `dashboards-js/package.json`, which `dashboards-js/package-lock.json` repeats in two places | `dashboards-js` alone |
| the Kotlin library | the build scripts of `dashboards-core` and `dashboards-desktop`, one value in both, until the organization's build framework holds the values a library's modules share (follow-up F13 of the design) | `dashboards-core` and `dashboards-desktop` |
| the Compose applications | the build scripts of `app-compose`, `app-compose-desktop`, `app-compose-web` and `app-compose-server`, one value in all four | those four projects |
| the desktop application drawn with SpartanUI | the build script of `app-spartan-desktop` | `app-spartan-desktop` alone |

The modules of the last three lines are named as their own work will create them: none exists yet.

- Each line is at `0.1.0-SNAPSHOT` until the change that prepares its first release sets `0.1.0`. Before `1.0.0`, a
  breaking change is a feature release, as SpartanGraphics reads 0.x, until a deliberate `1.0.0`.
- `npm version <version> --no-git-tag-version`, run from `dashboards-js/`, sets the version of `dashboards-js` in all
  three places. `npm ci` says nothing where they differ; the lock file's gating test fails.
- The version of `dashboards-js` moves with the change that a consumer sees, as it lands, and never carries `-SNAPSHOT`
  again. Whether a change that lands while the version set is not released yet moves it or is released with it is not
  decided. Until it is, the entry of one that moves no version goes under `## [Unreleased]` in `CHANGELOG.md`.
- A release is tagged `dashboards-js-<version>`, `dashboards-core-<version>`, `dashboards-desktop-<version>`,
  `app-compose-<version>` or `app-spartan-desktop-<version>`.
- A fix to `dashboards-js` moves MinorChange and never takes a trailing letter, which npm would read as a pre-release
  ordered below the plain version, as it reads `-SNAPSHOT`. The manifest's gating test refuses both.
- A `build:`, `ci:`, `docs:` or `test:` change moves no version.
- The contract has no line of its own: a schema's major is its version. A change to it moves the version of each
  module whose consumer would see a difference.
- Each module version has its own section of `CHANGELOG.md`.

## Releasing `dashboards-js`

No workflow makes a release, and landing a change makes none: the maintainer makes it by hand, with an account that may
push a tag and make a release. It is made from the merge commit on `main` of the last change to `dashboards-js/`, once
both runs of continuous integration have passed on that commit. Each of them prints the size and the SHA-256 of the file
in its step `Built file`.

1. Check that commit out clean, and from its `dashboards-js/` run `npm ci`, `npm test`, `npm run typecheck` and
   `npm run build`, which prints the same size and SHA-256. Where one differs, stop.
2. Tag the commit with an annotated tag, and push the tag alone:

   ```sh
   git tag -a dashboards-js-<version> <commit> -m "dashboards-js-<version>"
   git push origin dashboards-js-<version>
   ```

3. From the same folder, make the release. Its notes are the version's section of `CHANGELOG.md`, then the file's size
   and SHA-256, the commit and the defects known at the release:

   ```sh
   gh release create dashboards-js-<version> dist/dashboards-js.cjs --verify-tag --title "dashboards-js-<version>" --notes-file <file>
   ```

4. Download the file into an empty folder and compare its size and its SHA-256 with the notes:

   ```sh
   gh release download dashboards-js-<version> --pattern dashboards-js.cjs --dir <folder>
   ```

   Where one differs, delete the release, keep the tag and do step 3 again. Once the repository's releases are
   immutable, the tag of a deleted one cannot be used again: the next version is released instead.

A tag that is pushed is never moved, and a file that step 4 has found right is never replaced: what a release has wrong,
the next version mends.

## Repository settings

The settings are outside the tree and are applied by hand.

**In place:**

- the repository is public;
- merge commits only, with squash and rebase merging off, as the organization's
  [merge strategy](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#merge-strategy) requires.

**To apply:**

- a ruleset on `main`, the default branch:
  - changes only through a pull request;
  - the two status checks `dashboards-js (Linux)` and `dashboards-js (Windows)` required, from GitHub Actions;
  - the branch up to date with `main` before merging;
  - no force push;
  - no deletion;
- "Automatically delete head branches" on;
- "Always suggest updating pull request branches" on, for the branch-update button and its "Update with rebase", which
  the organization's [pull requests](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#pull-requests)
  section asks for;
- Actions enabled, if it has been turned off.

The ruleset can name its two checks once the workflow has reported them, so it is applied after the workflow's first
run. Until the settings are applied, continuous integration runs and gates nothing.

**Later:**

- a second approving review becomes required once a second person is on the repository, as the same section of the
  organization's guide has it;
- the Pages source arrives with the project site
  ([#23](https://github.com/SpartanLaboratories/.dashboards/issues/23));
- the Gradle build ([#14](https://github.com/SpartanLaboratories/.dashboards/issues/14)) adds its checks to the
  ruleset's list.
