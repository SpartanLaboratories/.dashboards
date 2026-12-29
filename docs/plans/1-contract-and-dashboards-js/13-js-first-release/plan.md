# Implementation plan: module 1's first release

Covers: `SpartanLaboratories/.dashboards#13`, "Module 1's first release", unit `js-first-release` of tracking issue
`SpartanLaboratories/.dashboards#1`, the tenth and last of its units. Architecture:
[`../architecture.md`](../architecture.md#11-decomposition), unit `js-first-release`; binding: sections
[1](../architecture.md#1-requirements) (acceptance 1 and 2), [4](../architecture.md#4-non-goals),
[8.8](../architecture.md#88-the-organizations-rules), [9](../architecture.md#9-extension-and-stability) and 11. Branch:
`feat/issue-13-js-first-release`. Research: none. This plans the version `0.1.0` of `dashboards-js`, what the documents
say of it, the checks before it is released and how it is released. Status: planning only.

## Requirements

1. `dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing
   letter.
2. The README gives an account of module 1 and its tooling that is true the day the change lands and every day after,
   released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is
   found, how a copy is checked.
3. The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of
   that version. `## [Unreleased]` keeps the one entry that is no module's, on `post-footer.yml`.
4. `CONTRIBUTING.md` says how the version is set, when it moves and how a release is made.
5. The eighteen expected documents of the issue board, and the one of a repository work board that was not held against
   its HTML board when it was written (`other-owner/!.example-boards`), are read whole in a browser, each beside the
   HTML board of the same data.
6. Every board of the organization's public repositories, its own org work board among them, is run through both
   commands, and every page they make is opened in a browser. A defect has an issue of its own; none is mended in this
   change. The boards of its private repositories stay open.
7. The preview's eight steps ([Checking the preview in a
   browser](../../../../CONTRIBUTING.md#checking-the-preview-in-a-browser)) are made in Firefox and in WebKit, the
   engine of Safari. Safari itself stays open.
8. The size and SHA-256 of the built file, from the change's last source, are on record, and both runs of continuous
   integration print the same.
9. The landed units' records say what this change settles.
10. The release `dashboards-js-0.1.0` carries the one built file. It is made by hand after the landing, when the
    maintainer says so. Landing releases nothing.
11. Nothing else moves: one comment in `src/`; nothing in `bin/`, `scripts/`, `contract/` (the expected documents with
    it), the workflow, `tsconfig.json` or the development dependencies.
12. The release of `0.1.0` waits for [issue 69][i69], fixed in a change of its own, none of it in this one: five
    wordings that the data does not bear out, four of the kind `plan-board` and one of the clock that all three kinds
    draw. No other defect open at the baseline holds the release.

**Acceptance.**

1. ([The design's](../architecture.md#1-requirements) acceptance 1, for module 1) From a clean copy at Node 22.12.0 or
   later, `npm run build` makes the file with nothing installed, twice with the same bytes; after `npm ci` the six test
   sets and the type check pass; both runs of continuous integration pass, each making the file.
2. (The JavaScript half of its acceptance 2) Each of the 23 fixture boards' data is made into its expected document by
   the kind the registry finds for it; every expected document is valid; the contract's invalid documents are refused.
   Held by `test/gating/boards/{work-board,org-work-board,plan-board}/kind.test.js`,
   `test/gating/elements/validate.test.js` and `test/gating/contract/fixtures.test.js`.
3. The three places hold `0.1.0`; both gating cases pass, and each was seen to fail once.
4. The README's commands run as written from a clean copy; every link and anchor of the changed documents resolves.
   Outside `docs/plans` and the state boards, `SNAPSHOT` stands only where a text or test speaks of the mark itself:
   `CONTRIBUTING.md`, the CHANGELOG's last bullet, the manifest's gating test.
5. The record holds the size and SHA-256 that both runs print.
6. The record names each check made before the release with its outcome, and each defect's issue.
7. After the release, `dashboards-js-0.1.0` holds one file, whose download has the recorded size and SHA-256.

## Current state

The branch starts at `1d84956`, the merge of pull request 64. `main` is then one merge ahead, `a2e0643`, in the three
files of the repository's work board alone.

- **The version.** `dashboards-js/package.json:3` and `package-lock.json:3` and `:9` hold `0.1.0-SNAPSHOT`. Nothing
  compares them, and `npm ci` reports nothing where they differ. `test/gating/package.test.js:91-104` takes `X.Y.Z` with
  or without `-SNAPSHOT`.
- **The words.** `src/index.js:11-14` calls everything experimental until the first release, where [section
  9](../architecture.md#9-extension-and-stability) has the functions that build and validate a tree as Stable Core from
  `1.0.0` and the registry and the command line as Experimental, the built file [with the command
  line](../12-js-tooling/plan.md#public-surface). `README.md:12-20` and `:99` say that nothing is released,
  `CHANGELOG.md:10-83` stands under `## [Unreleased]`, and `CONTRIBUTING.md:93`, `:209` and `:216-223` speak of a first
  release still to come. `contract/README.md:7` stays true.
- **The built file.** `scripts/build.js` prints its size and SHA-256. Its first line holds the version, and it carries
  the text of every module of `src/` and `bin/` that code reaches, comments included; the six `types.js` files, which
  JSDoc alone names, are not in it. Both runs of continuous integration print the figures (`ci.yml:77-78`). At
  `0.1.0-SNAPSHOT`, [run 52485542895](https://github.com/SpartanLaboratories/.dashboards/actions/runs/52485542895) on
  `1e91d67` printed 1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`, alike
  on Linux and Windows.
- **Releases.** No tag and no release exists, and a pushed tag starts no workflow (`ci.yml:10-15`). Immutable releases
  are off. Switched on, they cover [later releases
  alone](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/preventing-changes-to-your-releases),
  and a deleted immutable release's tag name [cannot be used
  again](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/immutable-releases).
  GitHub keeps a run's log for [90 days by
  default](https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization).
  Node 22 leaves maintenance on [2027-04-30](https://github.com/nodejs/Release/blob/main/schedule.json).
- **Read in a browser.** All 23 expected documents and the public repositories' boards, in Chromium 159, with an empty
  console, no request and no broken in-page link, the longest in part, none of these beside an HTML board. When written,
  the work boards' five expected documents were read, four of them beside their HTML boards (inspectors in part), the
  third repository work board's [not](../8-js-work-board/final-implementation.md#the-read-through). Sixteen of the issue
  board's eighteen were read beside theirs before #11 added its Tabs and the Context.
- **The preview's steps** passed in Edge 159 and Chrome 159, save [three parts not
  seen](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves); `src/preview/` is unchanged.
- **Real boards.** The public repositories have 109 boards, the organization's org work board among them, and both
  commands take 107. Two are refused: a tracking board, by the form [issue 62][i62] names, and the org work board, whose
  data names blockers twice, a defect of what writes that data; a copy trimmed of the repeats passes. The 131 pages of
  [issue 65][i65] are those of the 107, of the 23 expected documents and of that copy. Of the private repositories, the
  boards of one, the dashboards skill's, were run [with issue
  12's change](../12-js-tooling/final-implementation.md#the-run-over-real-boards), and none here.
- **Of #11's assumptions,** A7 holds: no reader needs all folder levels at once, so no PartitionBar comes before the
  release. A5 does not hold as the preview draws it ([issue 67][i67]; the drawing stands in the expected document of
  `other-owner/example-books/docs/plans/2-page-reader`): the figures tell the growth, the Bars do not. Equal widths come
  first, a drawing on a canvas only if the growth still cannot be seen.
- **Open defects of module 1** at the baseline: #40 to #42, #49, #50, #52 to #55, #62, #63 and #65 to #69. The repair of
  none changes an export; that of #40 narrows a pattern of the contract.
- **Issue 69** asks for corrected words, component cases and the expected documents that change. Its fifth wording, the
  length of a visit that the clock's window cuts, is in `barParts` of `src/boards/clock.js:229`, which the clocks of all
  three kinds use. Of the 23 fixture boards only `other-owner/example-books/docs/plans/2-page-reader` has such a visit,
  so with the data of today no work board's document changes.

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| A1 | The organization's [CHANGELOG rule](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) comes, before this lands, to allow what [section 8.8](../architecture.md#88-the-organizations-rules) asks for, a section for each version of a module that is released and not published, and an entry that joins the section of a version still to be released. As it reads now, a module that publishes nothing gets no section, and the entry of a landing that moves no version goes under `## [Unreleased]` | The heading, and what `CONTRIBUTING.md` says of such an entry, follow the rule first, and the landing waits |
| A2 | `0.1.0` is the first version released | The version, the CHANGELOG's heading and the tag take the next free number |
| A3 | The maintainer's computer makes the same bytes as both runs of continuous integration | The release stops before the tag, and the difference is an issue of its own |
| A4 | An account that may push a tag and make a release is at hand | The release waits for one |

## Non-goals

A file that a web page can load; the contract leaving Experimental; mending a defect, issue 69 among them; npm, an
installer or a release workflow; the Node 24 line; the dashboards skill taking the file; repository settings.

## Design

### The version

`npm version 0.1.0 --no-git-tag-version`, run from `dashboards-js/`, changes exactly those three lines and makes no
commit or tag. It is set as the change lands, since the file's first line, the CHANGELOG's heading and the tag take it
from there; the release then changes no file. From then on no version carries `-SNAPSHOT`, which npm [orders
below](https://semver.org/#spec-item-11) the plain version. The version moves with the change a consumer sees, as it
lands, save while the version set is not released yet: such a change is released with it, and its entry goes in that
version's section. `0.1.0` keeps the floor 22.12.0, since nothing in it needs more; the move to the Node 24 line changes
what a consumer must have, so it is a change with a version of its own, before 2027-04-30.

### Between the landing and the release

No document says that `0.1.0` is released, or that it is not. The README says which version stands, that a version is
released once the releases page has it, and that the SHA-256 tells a released copy from one made of a checkout, whose
first line says `0.1.0` all the same. The CHANGELOG's date is the day the version landed. So no document changes on the
day of the release.

```mermaid
flowchart LR
    fix["issue 69's change lands"] --> main["main taken in"] --> stages["S1 to S4"] --> land["this change lands"]
    rule["the CHANGELOG rule allows it"] --> land
    land -->|"the maintainer says so"| before["checks before"] --> tag["tag and release"] --> after["download compared"]
    after --> record["record"]
```

### The release

The maintainer makes it by hand in a POSIX shell (Git Bash on Windows), with git, Node 22.12.0 or later, gh and an
account that may push a tag and make a release. `<commit>` is the merge commit on `main` of the last change to
`dashboards-js/` by then (this change's own merge while nothing else changes that folder); `<figures>` are the size and
SHA-256 that both runs of continuous integration print for it, the same as this change's record holds when the merge is
its own.

**Before:**

```sh
git fetch origin --tags
git log -1 --first-parent --format='%H %s' origin/main -- dashboards-js  # <commit>
gh api repos/SpartanLaboratories/.dashboards/commits/<commit>/check-runs \
  --jq '.check_runs[] | .name + " " + (.conclusion // "running")'        # 1: both passed
gh run list --commit <commit>                                            # 1: gives <run>
gh run view <run> --log | grep SHA-256                                   # 1: two lines, both <figures>
git ls-remote --tags origin dashboards-js-0.1.0                          # 2: nothing
gh api repos/SpartanLaboratories/.dashboards/issues/69 --jq .state       # 4: closed
git merge-base --is-ancestor <merge of 69's change> <commit> && echo held  # 4: held
gh api 'repos/SpartanLaboratories/.dashboards/issues?state=open&per_page=100' \
  --jq '.[] | select(.pull_request | not) | "\(.number) \(.title)"'      # 5: the open issues
gh api repos/SpartanLaboratories/.dashboards/immutable-releases          # 6: read and noted
git worktree add --detach <folder> <commit>                              # 7
```

1. Both checks of `<commit>` passed, and its run printed one size and SHA-256 twice.
2. The tag does not exist.
3. The record holds the outcome of every check of S2 and S4.
4. [Issue 69][i69] is closed by a landed change, which `<commit>` holds.
5. The open issues are listed: the defects of module 1 still open go into the notes, issue 69 not among them.
6. Nothing is switched: immutability is the maintainer's setting, and protects only releases made after it is on.
7. `<folder>` is outside the repository, with no SpartanUI checkout beside it and `SPARTAN_CHECKOUT_SPARTANUI` not set.
   In `<folder>/dashboards-js`: `npm ci`, `npm test`, `npm run typecheck`, `npm run build`. The build prints
   `<figures>`, the file's first line names `0.1.0`, and `node dist/dashboards-js.cjs --help` prints both commands. A
   figure that differs ends the release here.

**Make,** from `<folder>/dashboards-js`:

```sh
git show <commit>:CHANGELOG.md \
  | awk '/^## \[/{on=/^## \[dashboards-js 0\.1\.0\]/} on' > <notes>   # <notes> is outside the repository
git tag -a dashboards-js-0.1.0 <commit> -m "dashboards-js-0.1.0"
git show --no-patch dashboards-js-0.1.0          # names <commit>
git push origin dashboards-js-0.1.0
gh release create dashboards-js-0.1.0 dist/dashboards-js.cjs --verify-tag \
  --title "dashboards-js-0.1.0" --notes-file <notes>          # a normal release, not a pre-release
```

Before the last command the notes gain, by hand: `### The file` (its name, size, SHA-256 and commit, and the README's
line that prints a copy's), `### Known defects` (a line and link for each) and a link to issue 13.

**After:**

```sh
gh release download dashboards-js-0.1.0 --pattern dashboards-js.cjs --dir <empty folder>
git ls-remote --tags origin 'dashboards-js-0.1.0*'     # the line ending in ^{} holds <commit>
gh api repos/SpartanLaboratories/.dashboards/releases/tags/dashboards-js-0.1.0 \
  --jq '{draft, prerelease, immutable, assets: [.assets[] | {name, size, digest}]}'    # no draft, one file
git worktree remove <folder>
```

In the download's folder the README's line prints `<figures>`, `--help` answers, `elements` makes the document of one
fixture board and `preview` its page. Then a documents change, which moves no version, fills the record's section on the
release, closes the two [notes on the release](#notes-in-the-earlier-records), brings the state boards up to date and
closes the issue; then the tracking issue closes.

**If it stops part-way:** before the push, the local tag is deleted. After the push, the release is made again for the
same tag, a draft left behind deleted first. If the downloaded file differs, the release is deleted, the tag kept, and
the release made again from the same build.

### The checks and their record

**The expected documents.** For each of the eighteen (the `plan.json` entries of the [fixture boards'
index](../../../../contract/fixtures/boards/index.json)): its page by `preview` from its expected document; the HTML
board of the same data by a copy of [`../12-js-tooling/dashboard.html`](../12-js-tooling/dashboard.html) with its `plan`
data block replaced by that data and its `plandoc` block, which holds another issue's documents, emptied to `{}`; both
outside the repository. By script, every text a Tab of the HTML board shows (Source aside) is looked up in the expected
document. What is not found is held against #11's plan, ["What is left to a renderer, what is left out, and what is said
otherwise"][left-out]. By eye, each page whole, Tab by Tab, beside the board. A difference that list does not name gets
an issue, unless an open one names it, it comes of a later change to the template, or it is a wording that the change
for issue 69 made; the last two are recorded.

The work board's document of `other-owner/!.example-boards/docs/plans/board.json` is read in the same way: its HTML
board is a copy of [`docs/plans/index.html`](../../index.html) with the `board` data block replaced, and its list is
[that of #8's plan][left-out-8]. Any other work board's document that the change for issue 69 rewrites is read again so
too, unless that change's record says it was.

**The preview.** The eight steps in Firefox and in WebKit, the pages served in both by a local HTTP server that sends no
policy of its own: WebKit opens a large page from such a server and fails on it, with an internal error, at a `file:`
address. What a driven browser cannot show (its own page zoom, the print preview's window, a contrast theme of the
system) is recorded as not seen.

**The record.** `final-implementation.md` holds: What was built; Acceptance; Measurements (test counts, size, SHA-256);
The readings in a browser (table: what, browser and version, whole or in part, held against, outcome, issue), with A5
and A7 of #11 in it; The real boards through both commands (the public repositories' alone, and that the private ones'
were not run); The preview in Firefox and WebKit; The release (filled after it); Deviations.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | The version | `dashboards-js` set to 0.1.0 in the three places that hold it, with tests that keep them one and refuse a snapshot | work | version: The version in its three places; guards: The tests of the manifest and of the lock file; tiers: The entry point's words on what is stable |
| S2 | The readings | The pages of the boards read in a browser and the real boards run through both commands, with what was found | check | reading: The expected documents beside their HTML boards; browsers: The preview in Firefox and WebKit; boards: The real boards through both commands |
| S3 | The documents | What the first version holds, where a release is found, how one is made, and what the earlier records say of it | work | readme: The README; changelog: The CHANGELOG's section; contributing: CONTRIBUTING.md; landed: Notes in the earlier records |
| S4 | The checks | The whole change shown to hold, and the file's size and SHA-256 written down | check | planted: Each case seen failing once; clean: A clean copy; figures: The file's size and SHA-256; wording: Words, links and what must not change |

S2 needs nothing of S1 and may run beside it, on the source with the change for issue 69. S3's notes need S2's outcomes.
S4 comes after the last change to `dashboards-js/`. The landing and the release come after the stages.

## File-by-file changes

Each diff is against `1d84956`, and `git apply` takes it as it stands, save the CHANGELOG's date. No signature, export
or failure path changes, and nothing is logged.

**The manifest and the lock file:** the three version lines, by the command of [The version](#the-version).
````diff
--- a/dashboards-js/package.json
+++ b/dashboards-js/package.json
@@ -1,6 +1,6 @@
 {
   "name": "@spartanlaboratories/dashboards",
-  "version": "0.1.0-SNAPSHOT",
+  "version": "0.1.0",
   "description": "The abstractions of dashboards, apart from any one way of drawing them, in JavaScript",
   "license": "Apache-2.0",
   "private": true,
--- a/dashboards-js/package-lock.json
+++ b/dashboards-js/package-lock.json
@@ -1,12 +1,12 @@
 {
   "name": "@spartanlaboratories/dashboards",
-  "version": "0.1.0-SNAPSHOT",
+  "version": "0.1.0",
   "lockfileVersion": 3,
   "requires": true,
   "packages": {
     "": {
       "name": "@spartanlaboratories/dashboards",
-      "version": "0.1.0-SNAPSHOT",
+      "version": "0.1.0",
       "license": "Apache-2.0",
       "bin": {
         "dashboards": "bin/dashboards.js"
````
**The manifest's test:** a version is plain `X.Y.Z`.
````diff
--- a/dashboards-js/test/gating/package.test.js
+++ b/dashboards-js/test/gating/package.test.js
@@ -91,15 +91,15 @@
   it("has a version of the line's form", () => {
     const version = manifest.version;
     assert.ok(version !== undefined, "package.json has no version");
-    // Accepts three numbers with no leading zero, alone or followed by -SNAPSHOT: 0.1.0-SNAPSHOT, 0.1.0, 1.12.3.
-    // Refuses everything else, a trailing letter among it: 0.1.0a, 0.1.0-a, 0.1, 01.0.0, v0.1.0.
+    // Accepts three numbers with no leading zero: 0.1.0, 1.12.3. Refuses everything else, -SNAPSHOT and a trailing
+    // letter among it: 0.1.0-SNAPSHOT, 0.1.0a, 0.1.0-a, 0.1, 01.0.0, v0.1.0.
     //language=RegExp
-    const lineForm = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-SNAPSHOT)?$/;
+    const lineForm = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
     assert.match(
       version,
       lineForm,
-      "a version is X.Y.Z-SNAPSHOT before the first release and X.Y.Z after, with no trailing letter, " +
-        `which npm would order below the plain version, and package.json has: ${version}`,
+      "a version is X.Y.Z, with no -SNAPSHOT and no trailing letter, either of which npm would order below the " +
+        `plain version, and package.json has: ${version}`,
     );
   });
 
````
**The lock file's test:** a new case holds its two copies to the manifest's; the lock file is read once.
````diff
--- a/dashboards-js/test/gating/package-lock.test.js
+++ b/dashboards-js/test/gating/package-lock.test.js
@@ -1,5 +1,5 @@
-// Guards the package's lock file against a lost compiler package. It reads the file as it is in the tree, so it runs
-// with nothing installed.
+// Guards the package's lock file against a lost compiler package and against a version that is not the manifest's. It
+// reads the files as they are in the tree, so it runs with nothing installed.
 import assert from "node:assert/strict";
 import { readFileSync } from "node:fs";
 import { describe, it } from "node:test";
@@ -12,15 +12,28 @@
  */
 
 /**
- * The part of package-lock.json the case reads.
+ * The part of package-lock.json the cases read.
  * @typedef {object} LockFile
+ * @property {string} [version]
  * @property {Readonly<Record<string, LockEntry>>} packages
  */
 
+/** @type {LockFile} */
+const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"));
+
 describe("package-lock.json", () => {
+  it("carries the manifest's version in both its places", () => {
+    /** @type {{ version?: string }} */
+    const manifest = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
+    assert.deepEqual(
+      [lock.version, lock.packages[""]?.version],
+      [manifest.version, manifest.version],
+      "package-lock.json repeats the package's version in two places, and npm ci says nothing where they differ from " +
+        "package.json: set all three with npm version <version> --no-git-tag-version (CONTRIBUTING.md, Versioning)",
+    );
+  });
+
   it("lists the TypeScript compiler of every system", () => {
-    /** @type {LockFile} */
-    const lock = JSON.parse(readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"));
     const remedy =
       "regenerate package-lock.json from a tree with no node_modules and with optional dependencies included " +
       "(CONTRIBUTING.md, the lock file)";
````
**The entry point:** the tiers. The comment is in the built file, so this changes its bytes.
````diff
--- a/dashboards-js/src/index.js
+++ b/dashboards-js/src/index.js
@@ -9,9 +9,10 @@
 // code returns and of a rule problem it reports.
 //
 // Every export is pure: none reads a file, the clock or the network, and none keeps state between calls. The
-// constructors, validate and the forms of a tree and of a problem are closed: plain immutable values in and out. The
-// registry is open: a kind of board is added to it. All of it is experimental until module 1's first release, as the
-// contract it writes is. Nothing else of src/ is reachable from outside the package.
+// constructors, validate and the forms of a tree and of a problem are closed: plain immutable values in and out,
+// Stable Core from this module's 1.0.0 and Experimental until then. The registry is open: a kind of board is added to
+// it. It is Experimental, as the contract this module writes is. Before 1.0.0 a breaking change is a feature release.
+// Nothing else of src/ is reachable from outside the package.
 
 export {
   Badge,
````
**The README:** Status; the closing line of "What `dashboards-js` holds"; what a release is and how a copy is checked.
The table of modules names no version and stays.
````diff
--- a/README.md
+++ b/README.md
@@ -9,14 +9,14 @@
 
 ## Status
 
-Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds the Elements, Board kinds, Preview and Tooling
-systems, the `elements` and `preview` commands, the build of the one file that carries all of it, and three kinds of
-board, the repository work board, the org work board and the issue board, which a tracking issue's board is too: its
-test sets, its type check and its continuous integration exist. The contract's schemas, token sets and the documents
-every module is tested against are in [`contract/`](contract/README.md), with the tests that hold them. Modules 2 to 4
-are planned, and each waits for something:
+`dashboards-js` is at `0.1.0`, its first version. It holds the Elements, Board kinds, Preview and Tooling systems, the
+`elements` and `preview` commands, the build of the one file that carries all of it, and three kinds of board: the
+repository work board, the org work board and the issue board, which a tracking issue's board is too. A version is
+released once the repository's [releases page](https://github.com/SpartanLaboratories/.dashboards/releases) has it
+([The one built file](#the-one-built-file)). The contract's schemas, token sets and the documents every module is tested
+against are in [`contract/`](contract/README.md), with the tests that hold them. Modules 2 to 4 are planned, and each
+waits for something:
 
-- module 1 waits for nothing outside the repository;
 - modules 2 and 3 wait for the organization's build framework,
   [SpartanLabsBuildFramework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework);
 - module 4 waits for the build framework and for SpartanUI and SpartanGraphics.
@@ -96,7 +96,10 @@
 is not of a kind's form, an id the registry already holds or a schema name another kind already reads; `boardKindById`
 and `boardKindOfDocument` answer `undefined` where they find no kind.
 
-The package is private, at `0.1.0-SNAPSHOT`, and not yet released; the contract it writes is Experimental.
+The package is private: it stands on no package registry, and a release of it is
+[its one built file](#the-one-built-file). It reads and writes `board-elements/1` documents, and its kinds of board read
+`work-board/1`, `org-work-board/1` and `/2`, and `plan-board/1`. All of it is Experimental, as the contract is: before
+`1.0.0`, a breaking change is a feature release.
 
 ## Making a board's document
 
@@ -154,6 +157,17 @@
 Its first line names the version it was made of, and the build prints its size and its SHA-256, by which a copy is
 checked. The file is Experimental.
 
+A release of `dashboards-js` is this file, attached to the release `dashboards-js-<version>` on the repository's
+[releases page](https://github.com/SpartanLaboratories/.dashboards/releases), whose notes give its size and its SHA-256.
+Nothing goes to npm. In the folder a copy was saved to, this prints the copy's:
+
+```sh
+node -e "const file = require('node:fs').readFileSync('dashboards-js.cjs'); console.log(file.length, require('node:crypto').createHash('sha256').update(file).digest('hex'))"
+```
+
+A version that the page does not have is not released. A file made from a checkout names the version of its
+`package.json` all the same, released or not, so it is the SHA-256 that tells the two apart.
+
 An install of the package from a checkout, by its path, gives the program the name `dashboards`.
 
 ## The repository work board
````
**The CHANGELOG:** the section and its opening paragraph; the entries mended so that each is true of `0.1.0`; the
Changed bullet folded into the contract's; a last bullet on how a release is made. The entry on `post-footer.yml`, a
workflow that is no module's, stays under `## [Unreleased]`; one that issue 69's change left there moves into the
section.
````diff
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -11,25 +11,39 @@
 
 ### Added
 
+- `.github/workflows/post-footer.yml`, through which the organization's shared workflow removes the Claude Code footer
+  from the descriptions of this repository's issues and pull requests.
+
+## [dashboards-js 0.1.0] - <the day it lands>
+
+The first version of module 1: the abstractions of dashboards in JavaScript, three kinds of board, two commands, and one
+file that carries all of it. A release of it is that file, `dashboards-js.cjs`, made by `npm run build`; it needs Node
+22.12.0 or a later release and nothing beside it, and nothing goes to npm. It reads and writes `board-elements/1`
+documents, and its kinds of board read `work-board/1`, `org-work-board/1` and `/2`, and `plan-board/1`. All of it is
+Experimental, as the contract is: before `1.0.0`, a breaking change is a feature release.
+
+### Added
+
 - The repository's foundation: the README, `CONTRIBUTING.md` with the four version lines, the commands and the
-  repository settings to apply, `.gitignore`, `.gitattributes` and `.editorconfig`; `dashboards-js` as an empty,
-  private package at `0.1.0-SNAPSHOT`, its six test-set folders run by Node's test runner, and gating tests of its
+  repository settings to apply, `.gitignore`, `.gitattributes` and `.editorconfig`; `dashboards-js` as a private
+  package with no dependency at run time, its six test-set folders run by Node's test runner, and gating tests of its
   manifest, its lock file and its type check's configuration; its type check, TypeScript 7.1.2 with `@types/node`
   22.20.8 over the package's JSDoc; continuous integration, `.github/workflows/ci.yml`, with the job `dashboards-js`
   in two runs, Linux and Windows, at Node 22.12.0; `contract/` and `docs/` with their READMEs.
 - The contract, in `contract/`: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, in JSON
   Schema 2020-12; the boards' tones, text roles and states as `contract/tokens/tokens.json`; valid, invalid and newer
-  documents for each schema, each held to its record, and the fixture boards' index, which lists no board yet; a pinned
-  copy of SpartanUI's vocabulary for the check of the element kinds; and the tests that hold them, in the gating set
-  and, against a SpartanUI checkout beside this repository's, in the integration set. `dashboards-js` gains Ajv
-  8.20.0, pinned exactly, as the development dependency its tests import, and continuous integration installs from
-  the lock file before the test sets in both runs.
+  documents for each schema, each held to its record, and the fixture boards' index; a pinned copy of SpartanUI's
+  vocabulary for the check of the element kinds; and the tests that hold them, in the gating set and, against a
+  SpartanUI checkout beside this repository's, in the integration set. Its stamp refuses a time that names no instant:
+  a month or a day that does not exist, 29 February of a year that is not a leap year, an hour of 24, and a minute or a
+  second of 60. `dashboards-js` gains Ajv 8.20.0, pinned exactly, as the development dependency its tests import, and
+  continuous integration installs from the lock file before the test sets in both runs.
 - Elements and Board kinds in `dashboards-js`: one constructor for each of the 31 kinds of element, the 7 marks, the 7
   actions and the 4 placements and one for the top level, each returning a frozen plain value in the writer's form;
   `validate`, which reads a `board-elements/1` document as a reader of the contract reads it and returns every problem,
-  each by its keyword or rule and its place; the registry of board kinds, an immutable value shipped with none, which
-  finds a data document's kind by the schema it names; the package's one entry point, which also exports the JSDoc types
-  of a tree, of a problem and of the registry; and tests of them on the contract's documents. A string too long for the
+  each by its keyword or rule and its place; the registry of board kinds, an immutable value, which finds a data
+  document's kind by the schema it names; the package's one entry point, which also exports the JSDoc types of a tree,
+  of a problem and of the registry; and tests of them on the contract's documents. A string too long for the
   JavaScript engine to test against one of the schema's patterns is refused as one the pattern does not take. The
   contract gains twelve invalid documents: six for a time that names no instant, one for a tone that is no string, and
   five for an element of a kind a reader does not know with no usable key.
@@ -60,8 +74,6 @@
   fixture boards, their index's entries and their expected documents: the dashboards skill's four, copied with every
   name made up, and twelve for what those never show. It names two more forms of selection key, an option and a section
   of a document.
-- `.github/workflows/post-footer.yml`, through which the organization's shared workflow removes the Claude Code footer
-  from the descriptions of this repository's issues and pull requests.
 - The other Tabs of the issue board in `dashboards-js`: Decisions; As built, with Final state, Who feels it,
   Consequences and How it was built; Tests; and on a tracking issue's board Landing Order and Run record, its units'
   landed runs side by side, their runs on one clock, and the units filed and landed. The board's Context stands at its
@@ -76,8 +88,6 @@
   `dist/dashboards-js.cjs`, all of module 1 as one CommonJS file for Node, made from the source by `npm run build` with
   nothing installed, which runs as the program does and can be required; the program's name `dashboards`, by the
   manifest's `bin`; and a step in both runs of continuous integration that makes the file.
-
-### Changed
-
-- The contract's stamp now refuses a time that names no instant: a month or a day that does not exist, 29 February of
-  a year that is not a leap year, an hour of 24, and a minute or a second of 60.
+- How `dashboards-js` is released, in `CONTRIBUTING.md`: by hand, from a commit on `main`, as the one built file with
+  its size and its SHA-256 in the release's notes. The manifest's gating test refuses a version with `-SNAPSHOT`, and
+  the lock file's holds both its copies of the version to the manifest's.
````
**CONTRIBUTING:** the next release in place of the first; the sentence, the row and the bullets of Versioning; a section
on a release.
````diff
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -90,7 +90,7 @@
 - The tests of the fixture boards read them once, in `test/gating/boards/support.js`. An expected document is written by
   `node test/gating/boards/write-expected.js`, run from `dashboards-js/`, then drawn with the preview and read through
   in a browser before it is committed. Only where no browser is at hand may that reading wait, until before the
-  package's first release at the latest: the document is then read through as text before it is committed, and the
+  package's next release at the latest: the document is then read through as text before it is committed, and the
   record of the change names it among the readings still owed.
 - The test sets are `gating`, `component`, `integration`, `deterministic`, `e2e` and `nonfunctional`. uat is an
   assessment, not a test the runner runs, and has no folder.
@@ -202,28 +202,68 @@
 
 ## Versioning
 
-The repository has four version lines. Each is set in one place, and the artifacts of a line share its version:
+The repository has four version lines. Each is set where the table says, and the artifacts of a line share its version:
 
 | Line | Where it is set | Shared by |
 |---|---|---|
-| `dashboards-js` | `version` in `dashboards-js/package.json` | `dashboards-js` alone |
+| `dashboards-js` | `version` in `dashboards-js/package.json`, which `dashboards-js/package-lock.json` repeats in two places | `dashboards-js` alone |
 | the Kotlin library | the build scripts of `dashboards-core` and `dashboards-desktop`, one value in both, until the organization's build framework holds the values a library's modules share (follow-up F13 of the design) | `dashboards-core` and `dashboards-desktop` |
 | the Compose applications | the build scripts of `app-compose`, `app-compose-desktop`, `app-compose-web` and `app-compose-server`, one value in all four | those four projects |
 | the desktop application drawn with SpartanUI | the build script of `app-spartan-desktop` | `app-spartan-desktop` alone |
 
 The modules of the last three lines are named as their own work will create them: none exists yet.
 
-- Each line is at `0.1.0-SNAPSHOT` until its first release, as `0.1.0`. Before `1.0.0`, a breaking change is a feature
-  release, as SpartanGraphics reads 0.x, until a deliberate `1.0.0`.
+- Each line is at `0.1.0-SNAPSHOT` until the change that prepares its first release sets `0.1.0`. Before `1.0.0`, a
+  breaking change is a feature release, as SpartanGraphics reads 0.x, until a deliberate `1.0.0`.
+- `npm version <version> --no-git-tag-version`, run from `dashboards-js/`, sets the version of `dashboards-js` in all
+  three places. `npm ci` says nothing where they differ; the lock file's gating test fails.
+- The version of `dashboards-js` moves with the change that a consumer sees, as it lands, and never carries `-SNAPSHOT`
+  again. A change that lands while the version set is not released yet moves none: it is released with that version, and
+  its entry goes into that version's section of `CHANGELOG.md`.
 - A release is tagged `dashboards-js-<version>`, `dashboards-core-<version>`, `dashboards-desktop-<version>`,
   `app-compose-<version>` or `app-spartan-desktop-<version>`.
 - A fix to `dashboards-js` moves MinorChange and never takes a trailing letter, which npm would read as a pre-release
-  ordered below the plain version. The manifest's gating test refuses one.
+  ordered below the plain version, as it reads `-SNAPSHOT`. The manifest's gating test refuses both.
 - A `build:`, `ci:`, `docs:` or `test:` change moves no version.
 - The contract has no line of its own: a schema's major is its version. A change to it moves the version of each
   module whose consumer would see a difference.
 - Each module version has its own section of `CHANGELOG.md`.
 
+## Releasing `dashboards-js`
+
+No workflow makes a release, and landing a change makes none: the maintainer makes it by hand, with an account that may
+push a tag and make a release. It is made from the merge commit on `main` of the last change to `dashboards-js/`, once
+both runs of continuous integration have passed on that commit. Each of them prints the size and the SHA-256 of the file
+in its step `Built file`.
+
+1. Check that commit out clean, and from its `dashboards-js/` run `npm ci`, `npm test`, `npm run typecheck` and
+   `npm run build`, which prints the same size and SHA-256. Where one differs, stop.
+2. Tag the commit with an annotated tag, and push the tag alone:
+
+   ```sh
+   git tag -a dashboards-js-<version> <commit> -m "dashboards-js-<version>"
+   git push origin dashboards-js-<version>
+   ```
+
+3. From the same folder, make the release. Its notes are the version's section of `CHANGELOG.md`, then the file's size
+   and SHA-256, the commit and the defects known at the release:
+
+   ```sh
+   gh release create dashboards-js-<version> dist/dashboards-js.cjs --verify-tag --title "dashboards-js-<version>" --notes-file <file>
+   ```
+
+4. Download the file into an empty folder and compare its size and its SHA-256 with the notes:
+
+   ```sh
+   gh release download dashboards-js-<version> --pattern dashboards-js.cjs --dir <folder>
+   ```
+
+   Where one differs, delete the release, keep the tag and do step 3 again. Once the repository's releases are
+   immutable, the tag of a deleted one cannot be used again: the next version is released instead.
+
+A tag that is pushed is never moved, and a file that step 4 has found right is never replaced: what a release has wrong,
+the next version mends.
+
 ## Repository settings
 
 The settings are outside the tree and are applied by hand.
````

## Documentation impact

**Levels.** Level 1: the comment of `src/index.js`, the comments and the `LockFile` typedef of the two gating tests.
Level 2: nothing generated. Level 3: the README
([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)),
`CONTRIBUTING.md`, the CHANGELOG, this plan, `consequences.md`, `final-implementation.md` and the notes below. Level 4:
the state boards, which name `0.1.0-SNAPSHOT` and say that it is unreleased, are brought up to date with the landing and
again after the release.

### Notes in the earlier records

Each file is `../<folder>/consequences.md`; lines are those at `1d84956`, and a row that a later change moved is found
by its words. A table row gets **Closed** ([issue 13][i13]). or **Noted `<date>` ([issue 13][i13]):** … at the head of
its first cell; a bullet gets it at its end. `[i13]` is defined in each; a new link needs its definition.

| Record | Place | What the note says |
|---|---|---|
| [`4-repository-foundation`](../4-repository-foundation/consequences.md#4-sibling-units) | §4, the bullet on #13 (77-79) | the version's form takes plain versions alone from this change on; the lock file's gating test holds its two copies |
| the same | §6, the row on Node 22 (110) | module 1's first version keeps the floor 22.12.0; the move is a change with a version of its own after it, before 2027-04-30 |
| [`7-js-preview`](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves) | §6 rows (152, 153), §7 row (163), §8 A1 (186) | the outcome in each browser; Safari itself stays open |
| the same | §8 A6 (202-203) | the pages were served by a local server in Firefox and WebKit, with the outcome |
| [`9-js-org-work-board`](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves) | §4, the bullet on #13 (116); §6 row (190) | three kinds ship; closed: the organization's own board is refused, since the data names blockers twice, and a copy without the repeats passes |
| [`10-js-plan-board-core`](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves) | §6 row (235) | closed for the public repositories, whose issue boards are run; the one form refused is issue 62. The private repositories' boards are [this unit's follow-up](consequences.md#6-follow-ups), which the note links |
| [`11-js-plan-board-tabs`](../11-js-plan-board-tabs/consequences.md#4-sibling-units) | §4, the bullet on #13 (113-116); §6 rows (219, 220, 221) | the reading is done; closed: as #10's; both runs of pull request 58 passed; the reading |
| the same | §7 rows (241, 244); §8 (256-257), A5 (272), A7 (277) | the reading is no longer owed; A5 does not hold as the preview draws it, issue 67; A7 holds |
| [`12-js-tooling`](../12-js-tooling/consequences.md#6-follow-ups) | §6 rows (198 to 201) | closed: both runs of pull request 60 passed; the state boards show the Tooling; for the public repositories, the other boards are run and their pages looked at, the private ones' as #10's |
| the same | §7 rows (212, 213); §8 A3 (238) | the first line says `0.1.0` from this change on, released or not; the public repositories' boards are run, the private ones' are not; A3 holds, the Windows run printed the same bytes |

After the release, and closed with its record: the row "The first release of module 1"
([`6-js-elements`](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves), 173) and the row "The built file
attached to a release" ([`12-js-tooling`](../12-js-tooling/consequences.md#6-follow-ups), 202).

## Test plan

| Set | Path | Case | What it locks down |
|---|---|---|---|
| gating | `test/gating/package.test.js` | "has a version of the line's form", changed | the version is plain `X.Y.Z`: `-SNAPSHOT` and a trailing letter are refused |
| gating | `test/gating/package-lock.test.js` | "carries the manifest's version in both its places", new | the lock file's two copies are the manifest's version |

The gating set grows by one case, from 186 to 187 at `1d84956`. **Each case seen failing once,** then restored: all
three places at `0.1.0-SNAPSHOT`, then at `0.1.0a`, fail the first; the lock file's first place, then its second, at
another version, fail the second. **Runs,** from `dashboards-js/`
([R-1025](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md)): while building, `node
--test test/gating/package.test.js test/gating/package-lock.test.js` and `npm run typecheck`; at the end, from a clean
copy, `npm run build` with nothing installed, then `npm ci`, `npm test` (all six sets, once, since acceptance 1 asks for
the module's tests), `npm run typecheck` and `npm run build` again. **Not automatable:** the readings, the look of a
page, the release.

## Risks & edge cases

- **Figures recorded too early.** A change to the built file's source makes them false; S4 comes last.
- **Another change to `dashboards-js/` lands before the release,** issue 69's or any other: the release is made from the
  newer commit, with the figures that its runs print and the clean build repeats.
- **The run's log is gone** after its retention time: the workflow, started by hand on `main`, prints the figures again,
  since `<commit>` is the last to change that folder.
- **A checkout's file also says `0.1.0`:** the SHA-256 tells it from another source's file.
- **A wrong commit under the tag:** it is looked at before the push; a pushed tag never moves.
- **A release can still be changed** while immutability is off; the record keeps the SHA-256. With it on, a release
  whose download differs is not made again under the same tag, and the version moves on.
- **npm writes more than three lines:** the diff of the two files is read.
- **Issue 69's CHANGELOG entry** lands under `## [Unreleased]` and may keep this change's hunks from applying: the entry
  is moved into the section by hand.
- **Compatibility:** no export, command, schema or expected document changes in this change, and no other repository is
  touched.

## Version control

The branch is `feat/issue-13-js-first-release`, which exists; it takes `main` in once issue 69's change has landed.
Everything lands together: `build:` for the version's three places, a change of their own; `test:` for the gating cases;
`docs:` for the rest, the comment in `src/index.js` among it. The pull request refers to the issue and does not close it
(`Refs #13`): the issue is done when the release is made and recorded. The landing moves the version no further. No
unrelated working-tree change stands at the baseline. The organization's rule for commit trailers applies.

## Interfaces with sibling units

Unit `k` of [section 11](../architecture.md#11-decomposition) is issue `#(k+3)`.

| From | It asks of this unit | Where it is met |
|---|---|---|
| #4 `repository-foundation` | the version line, the tag, the CHANGELOG's section, `private: true`, the Node line | The version; CHANGELOG; CONTRIBUTING; the manifest's case on `private` stands |
| #5 `contract` | the contract stays Experimental | README, CHANGELOG |
| #6 `js-elements` | the exports at their tiers; `validate` not said to read own fields only | `src/index.js`; no text says it |
| #7 `js-preview` | the preview is no export, its command line is Experimental; the two browsers | README unchanged there; S2 |
| #8 to #10, the kinds | three kinds in the registry's order; their keys, words and rule ids Experimental; their README sections | CHANGELOG ("All of it is Experimental"), README |
| #11 `js-plan-board-tabs` | the board complete but for its Tab Source; the reading | README unchanged there; S2 |
| #12 `js-tooling` | the version first, then the file; its figures on record; acceptance 1 in two parts; the other boards | The release; S4; S2 |

**From the change for [issue 69][i69]:** corrected words, their component cases and the expected documents that change,
read in a browser in that change. **To later units:** no code binds them; `CONTRIBUTING.md`'s rules on when the version
moves and how a release is made do.

## Sequencing & follow-ups

Issue 69's change should land before S2, since it changes expected documents that S2 reads whole. This branch then takes
`main` in, and the readings, the CHANGELOG's section, the size and the SHA-256 are of the source with it. If it lands
after this change instead, its entry goes in the `0.1.0` section, the documents it changes are read again in a browser
beside their HTML boards, and the release is made from its merge commit, with the figures of that commit. The landing
also waits for the organization's CHANGELOG rule ([A1](#assumptions)).

| Follow-up | Where it lands |
|---|---|
| The file for a web page, asked for by `SpartanLaboratories/OrganizationPage#131` | A version of its own after `0.1.0` |
| The Node 24 line | A change with a version of its own, before 2027-04-30 |
| Safari itself | The next change to the preview on a machine that has it |
| The boards of the organization's private repositories, run through both commands and their pages looked at | By hand, on a machine that has their checkouts. A form refused or a page that is wrong gets an issue here that names no private repository |
| The open defects, issue 69 apart | Each its own change |
| The repeated blockers in the org work board's data | What writes that data, under an issue of its own |
| The dashboards skill taking the file (design follow-up F2) | The skill's repository, which is private |
| Immutable releases and the rules for `main` | Repository settings, by hand |
| The release's record | The documents change after the release |

## Considerations

None. When the release is made is the maintainer's to say ([The release](#the-release)), and nothing before the landing
waits for it.

[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i62]: https://github.com/SpartanLaboratories/.dashboards/issues/62
[i65]: https://github.com/SpartanLaboratories/.dashboards/issues/65
[i67]: https://github.com/SpartanLaboratories/.dashboards/issues/67
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[left-out]: ../11-js-plan-board-tabs/plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise
[left-out-8]: ../8-js-work-board/plan.md#what-is-left-to-a-renderer-and-what-is-left-out
