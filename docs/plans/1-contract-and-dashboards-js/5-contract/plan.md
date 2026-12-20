# Implementation plan: the contract

Covers: `SpartanLaboratories/.dashboards#5`, "The contract", a sub-issue of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md), unit `contract`
([section 11](../architecture.md#11-decomposition), unit 2).

Branch: `feat/issue-5-contract`.

This plans the contract: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`; the layout of the
documents under one address; the token sets and the palette as data; the documents every module is tested against; the
rule for versions; the check of the element kinds against SpartanUI's vocabulary; the validator that the package's
tests run the schemas with; and this unit's part of the README, `CONTRIBUTING.md`, `contract/README.md` and the
CHANGELOG. The change also records the outcome of the repository foundation's first runs of continuous integration.

Status: planning only. No version moves: `dashboards-js` stays at `0.1.0-SNAPSHOT`, and the contract has no version line
of its own.

## Requirements

The unit adds the contract: data only, in `contract/`, read by both toolchains as files, held to by every module
([§5](../architecture.md#5-the-repositorys-layout), [§6.1](../architecture.md#61-the-contract-contract)). It lands on
its own, leaves the repository building with its tests passing, and adds its part to the README and its entry to the
CHANGELOG ([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)).
It consists of:

- **The schemas.** `board-elements/1` and `board-index/1` as JSON Schema, and a third schema of the same form for the
  token sets and the palette, `board-tokens/1`.
- **The layout of the documents under one address.** The index under one fixed name, each data document under its key,
  as the file its board's writer left, and nothing a reader has to list a folder for.
- **The token sets and the palette as data.**
- **Hand-written documents to test against.** Valid ones; invalid ones, each naming the rule it breaks; and documents a
  later writer of the same major may write. Every one of the vocabulary's 38 terms stands in at least one valid
  document, and every branch of each rule beyond the schemas is broken by an invalid document. The fixture boards'
  index lists no board until the repository work board's JavaScript unit adds the first.
- **The rule for versions.**
- **The check of the kinds against `ui.md`.**
- **Its part of the documents:** the README, `contract/README.md` rewritten for what lands, `CONTRIBUTING.md`, and its
  entry in the CHANGELOG.

Three requirements fix the change's shape beyond the contract's own files:

1. **The validator runs inside the test sets.** One widely used JSON Schema validator, Ajv, is pinned exactly as a
   development dependency of `dashboards-js` and imported by the tests alone. `npm ci` runs before the test sets in
   both runs of continuous integration, which keep their two check names, `dashboards-js (Linux)` and
   `dashboards-js (Windows)`. The coding rule on tests in `CONTRIBUTING.md`, and every line that says the tests run
   with nothing installed, are revised in the same change.
2. **The committed text words around the names the design's section 6 introduces.** `.github`'s
   `policy/nomenclature/boards.md` does not hold them yet. Every committed file of the unit, this plan included,
   names the documents by their schema ids in code form (`board-elements/1`, `board-index/1`, `board-tokens/1`) and
   says the rest in plain words: a `board-elements/1` document, the index, the documents under one address, each
   fixture board's expected `board-elements/1` document, the code that makes a kind of board's elements from its data,
   an HTTP server on the machine. One identifier stays as the issue board has it: the id it gives the layout's Row,
   `store-layout`. This plan alone names it, in code form: in its stages' `Rows:` lines, so that the board ties that Row
   to the stages that build it, and where it states this exception.
3. **The repository foundation's first runs are recorded.** The workflow's two runs passed on pull request 37 and again
   on `main`. The foundation's `consequences.md` takes a closed mark, with its link, on the follow-up those runs close
   (its section 6), and a dated note, in its section 8, that its assumptions P2, P4, P5 and P6 held in those runs and
   that its acceptance item 3 is shown
   ([The repository foundation's first runs](#the-repository-foundations-first-runs)).

**Acceptance.**

1. From a clean copy of the tree, `npm ci` and then `npm test` in `dashboards-js/` pass, with the contract's tests
   among them, the integration set's case that reads a SpartanUI checkout skipped, with its reason, where none stands
   beside the copy and `SPARTAN_CHECKOUT_SPARTANUI` names none; `npm run typecheck` passes over them.
2. Each schema of `contract/schema/` is valid JSON Schema 2020-12, compiles under Ajv's strict mode and keeps to the
   core's keywords. It closes each object form, states each field's form and each type as one type, and makes every
   number whole. It states exactly the required fields, bounds, named values and references this plan lists, and the
   defaults it lists, each at the value the list gives, a value its field accepts; each of its patterns accepts and
   refuses the values this plan lists.
3. Every valid document passes its schema, breaks no rule beyond it, and is written as a writer of its major writes:
   `kind` first in every element, mark, action and placement, and no field at its default. Every invalid one fails
   its schema, or the rule beyond the schema it names, exactly as its record says. Every document of the newer group
   fails its schema only where its record says it is newer, and breaks no rule beyond it. Every branch of each rule
   beyond the schemas is broken by an invalid document, at the place the branch names. Each schema's folder of
   documents holds the files of the list in [`fixtures.test.js`](#fixturestestjs), each with the SHA-256 the list
   gives, and no other.
4. Every kind of the contract is a term of the pinned copy of `ui.md`, and every term of the copy is a kind, on every
   machine; where a SpartanUI checkout stands beside this one, or `SPARTAN_CHECKOUT_SPARTANUI` names one, every kind
   is a term of its `ui.md` as well, and a folder the variable names that holds no `ui.md` fails. Each term stands in
   at least one valid document.
5. The token document holds GUIDANCE's twelve slots at their values, no slot in a status spectrum, each slot at least
   3:1 against its theme's surface, each ramp at its share of the ink mixed into the surface, and the tone, text role
   and state names `board-elements/1` uses.
6. Continuous integration installs before the test sets in both runs, under the same two check names, and both pass.
7. The README describes only what exists; `contract/README.md` describes the contract as it lands; the CHANGELOG has
   the unit's entry under `## [Unreleased]`.
8. The commit scan finds nothing in any file the unit writes, and none of them uses a name of the committed-text rule
   above, save the issue board's Row id `store-layout`, in code form, in this plan alone.
9. Nothing changes outside the repository.

These carry the design's acceptance 1, 2, 4 and 10 ([§1](../architecture.md#1-requirements)) as far as unit 2
reaches: the contract's tests run in module 1's test sets with Node and the packages its lock file installs; the
documents that both languages' readers are later held to exist, valid, invalid and newer; the fixture boards' layout,
which the project site later serves, is in place with its index; and a clean commit scan.

## Current state

**Baseline.** `main` at `0b137e8`, the merge of pull request 37, which landed #4. The topic branch adds this issue's
[research](research/README.md) and the boards' own files above it. Read on 2026-12-20, with the GitHub API on the same
day.

- **The checkouts the design read have not moved where it reads them.** This repository's `origin/main` is `0b137e8`;
  `.github` is at `e35ab25` and SpartanUI at `721762d`, each up to date with its remote; the settings mirror that holds
  the dashboards skill is at `3dacf87`, and the commits its remote has gained since change no file of the skill. Each
  is the design's own baseline, so every line the design and this plan cite still points where it did.
- **The issue's links.** #5 is blocked by #4, which is closed, and blocks #6 (`js-elements`) and #15
  (`kotlin-elements`).
- **`dashboards-js` as built** ([`../4-repository-foundation/consequences.md`, section 4](../4-repository-foundation/consequences.md#4-sibling-units),
  [`final-implementation.md`](../4-repository-foundation/final-implementation.md), `CONTRIBUTING.md`, the tree):
  private, `0.1.0-SNAPSHOT`, ES modules, no run-time dependency; `typescript` 7.1.2 and `@types/node` 22.20.8 pinned
  exactly under `devDependencies`; six set folders under `test/`, each with its `test:<set>` script of one quoted glob,
  `node --test "test/<set>/**/*.test.js"`, and `npm test` running all six; the gating tests of `package.json` (nine
  cases, among them no run-time dependency, exact pins, the six folders and their scripts, `typecheck` as `tsc -p .`),
  of `package-lock.json` (one: the compiler for every system) and of `tsconfig.json` (five); the type check `tsc -p .`
  over `src/**/*.js`, `bin/**/*.js` and `test/**/*.js`, `strict` with seven checks beside it,
  `exactOptionalPropertyTypes` among them, `module` and `moduleResolution` `nodenext`, `types: ["node"]`,
  `skipLibCheck`.
- **What this unit plugs into in the package.** The manifest's gating test reads only the top of `test/` for the six
  set folders (`dashboards-js/test/gating/package.test.js:83-99`), so a folder inside a set's folder, such as
  `test/gating/contract/`, is allowed; the quoted globs already reach it; and a module there whose name does not end
  in `.test.js` is run by no set. The manifest's case on exact pins (`package.test.js:123-136`) already holds any new
  development dependency to one release. The type check's `include` already holds `test/**/*.js`. None of these
  changes.
- **Continuous integration as built** (`.github/workflows/ci.yml`): one job, `dashboards-js`, in two runs at Node
  22.12.0, `dashboards-js (Linux)` on `ubuntu-latest` and `dashboards-js (Windows)` on `windows-latest`. Both run the
  test sets with nothing installed (`ci.yml:67-70`); the Windows run then runs `npm ci` (step `id: install`) and the type
  check, whatever the tests' outcome (`ci.yml:71-79`). Three comments say what this unit changes: that the Windows run
  installs four packages and the Linux run none (`ci.yml:56-62`), that no install comes before the test sets and the
  tests import only Node's own modules (`ci.yml:67-68`), and that the install runs whatever the tests' outcome
  (`ci.yml:71-72`).
- **The lines that say the tests run with nothing installed**: `CONTRIBUTING.md:40-41` (the coding rule),
  `CONTRIBUTING.md:67` (the commands table), `CONTRIBUTING.md:88-89` (continuous integration) and `README.md:35`. The
  opening comments of the three gating tests say that each reads its files as they are in the tree, so that it runs
  with nothing installed (`package.test.js:1-3`, `package-lock.test.js:1-2`, `tsconfig.test.js:1-4`): each of those
  files imports Node's own modules alone, so the comments stay true and stay as they are. The state boards under
  `docs/dashboards/` say that the test sets run with nothing installed; they are made by the dashboards skill and
  refreshed at the landing.
- **`contract/`** holds only its README (`contract/README.md`), which describes the content to come; the README calls
  the folder "empty until the contract's own work" (`README.md:52-53`).
- **SpartanUI's `ui.md`** at `721762d` has 38 terms, 5 basic (Box, Text, Image, Line, Group) and 33 specific, each the
  bold first cell of a table row (`| **Box** | … |`), some of the rows indented under a list item. Its section "Marks, by
  what they overlay" lists Ring, Pulse, Arrow, Tracer and Legend, with RingPulse, FillPulse and FullPulse as kinds of
  Pulse (`SpartanUI/docs/nomenclature/ui.md:145-161`).
- **`boards.md`** (`.github` at `e35ab25`) holds none of the names the design's section 6 introduces. Its kind ids are
  `plan-board`, `work-board` and `org-work-board` (`.github/policy/nomenclature/boards.md:36-38`); the boards' data names
  its schema as `plan-board/1`, `work-board/1` and `org-work-board/1` (the org work board's generator now writes `/2`;
  [§2.1](../architecture.md#21-the-dashboards-today)).
- **The boards' colours, as the templates and `palette.js` hold them** (in the dashboards skill):
  - the twelve system slots, light and dark, in `GUIDANCE.md:44-57` and `system/scripts/palette.js:15-19`, the same
    values in every template's `--sys-1` to `--sys-12`;
  - the repository and org work boards' templates set cool neutrals (`templates/work/board.html:27-37`,
    `templates/work/org-board.html:25-35`): `--bg` `#f3f5f8` / `#10141b`, `--surface` `#fcfcfd` / `#171c25`,
    `--ink` `#0e1420` / `#eef1f6`, `--ink-2` `#4a5468` / `#b8c0ce`, `--muted` `#7d879a` / `#8a93a5`; `palette.js:12-14`
    names `#fcfcfd` and `#171c25` as the Card surfaces the slots were checked against, and the accent `#6d47e0` /
    `#a58bff`. The issue and tracking boards' template sets warmer ones (`templates/work/dashboard.html:39-54`:
    `--ink` `#111110` / `#f4f4ef`, `--surface` `#ffffff` / `#17181a`);
  - the status tokens `--good` `#0ca30c`, `--warning` `#fab219`, `--serious` `#ec835a`, `--critical` `#d03b3b`, the same
    in both themes: no template sets them again for the dark theme;
  - the kinds of work's two ends, `--wk-planning-a` to `--wk-landing-b` (`templates/work/board.html:481-483`,
    `dashboard.html:46`, `:53-54`), and `--wk-other-a` as 40 % of the ink mixed into the surface, `--wk-other-b` the ink;
  - two neutral ramps, each as a share of the ink mixed into the surface in sRGB: a dependency's locality, 22 %, 45 %,
    70 % and the ink (`board.html:188`, `dashboard.html:614`), and a test set, 20 % for gating, 34 % component, 48 %
    integration, 60 % deterministic, 70 % e2e, 80 % nonfunctional and the ink for uat (`dashboard.html:983-985`,
    `:3529-3530`). The visibility ramp is a state board's ([§4](../architecture.md#4-non-goals), follow-up F1), and the
    work boards' templates give it no value;
  - the status-hue rule: a colour is in a status spectrum when its HSL saturation is 0.15 or more and its hue is outside
    175° to 295° (`palette.js:22-25`, `:43-51`; `GUIDANCE.md:61-62`).
- **The boards' one-line fallback and selection keys**: "This part could not be drawn from the board's data; the rest of
  the board is unaffected." (`GUIDANCE.md:300`); an issue's key `<owner>/<name>#<n>`, a day's `day:<date>`, a Row's
  `row:<id>`, and a selection of one key or a list of keys (`GUIDANCE.md:301-303`). A Switch on the repository work
  board shows the same Timelines two ways (`plan/RULES.md:2663-2665`).
- **The machine:** Node 22.24.0 and npm 10.9.9; the checkout's TypeScript 7.1.2.

**Outside facts the unit rests on.**

| Fact | Source, and when it was read |
|---|---|
| Ajv 8.20.0 is npm's `latest` (2026-04-24), MIT, with four dependencies (`fast-deep-equal` 3.1.3, `fast-uri` 3.1.9, `json-schema-traverse` 1.0.0, `require-from-string` 2.0.2, MIT and BSD-3-Clause), none with an install script or native code; releases before 8.18.0 carry CVE-2025-69873 | the npm registry, 2026-12-20; [F5](research/schema-dialect-and-validation.md#f5-ajvs-maintenance-dependencies-and-licence) |
| The named import `import { Ajv2020 } from "ajv/dist/2020.js"` type-checks under the repository's configuration; the default import fails with TS2351 and the path without `.js` with TS2307; a misspelt option fails with TS2561; `validateSchema` returns `boolean \| Promise<unknown>` | a run of the checkout's TypeScript 7.1.2 with a copy of `dashboards-js/tsconfig.json`, 2026-12-20 ([Verification](research/README.md#verification)) |
| With `strict: true`, Ajv refuses at compilation a misspelt keyword (which the meta-schema accepts), an unknown format, a schema object that holds `properties` or `required` with no `type` of its own where it is reached by `$ref`, and a `required` name that no `properties` met before it defines; it refuses `discriminator` unless built with `discriminator: true`; an `unevaluatedProperties: false` beside `discriminator` refuses every valid element; `{"type": "integer"}` accepts `12.0` | runs of Ajv 8.20.0 on Node 22.24.0 ([Verification](research/README.md#verification); [F2](research/schema-dialect-and-validation.md#f2-strict-mode-is-what-catches-a-typo-in-a-schema-the-meta-schema-does-not)) |
| Under `allErrors`, with `discriminator`, an element of a kind outside the union gives one `discriminator` error at its place (`params.error` `"mapping"`), a missing `kind` one with `params.error` `"tag"`, an unknown field one `unevaluatedProperties` error that names it; a plain `oneOf` of the same kinds gives up to 1,953 errors for one invalid element | the same runs ([Summary, topic 2](research/README.md#2-the-json-form-of-an-element-1)) |
| On pull request 37 (head `41f7945`, event `pull_request`) and on `main` after the merge as `0b137e8` (event `push`), the workflow's two runs, `dashboards-js (Linux)` and `dashboards-js (Windows)`, each passed at Node 22.12.0, each running the gating set's 15 cases, all passing; each time the Windows run's install added four packages and its type check passed | GitHub's REST API (`pulls/37`, the check runs of `41f7945`, `actions/runs/50635136433/jobs`, `actions/runs/50635292597/jobs`, the jobs' logs), 2026-12-20 |
| The longest key of this repository's boards is 106 characters; of the organization's boards checked out here, 109 | the tree and the checkouts of the organization's repositories, 2026-12-20 ([Verification](research/README.md#verification)) |
| SpartanUI's `ui.md` at `721762d9d63ef8e3af59831b3da5c09042fc002f` has the SHA-256 `66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c` and 38 terms | the checkout, 2026-12-20 |
| Windows reserves as the name of a file, also before an extension, `CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9`, `COM¹`, `COM²`, `COM³`, `LPT1` to `LPT9`, `LPT¹`, `LPT²` and `LPT³`; it names no `COM0` and no `LPT0` | Microsoft's "Naming Files, Paths, and Namespaces" on learn.microsoft.com (last updated 2024-08-28), read 2026-12-20 |
| Compiled by Ajv as `$defs/documentKey`, the key's pattern with its `maxLength`, the rule of [The layout under one address](#the-layout-under-one-address) accepts the 15 keys and refuses the 31 keys that [the schemas' test](#schematestjs) lists: the 106- and the 160-character key among the first, the 161-character key that meets the pattern among the second; the patterns of a file in a repository, a link and an owner accept and refuse as their sections say | runs of Ajv 8.20.0 on Node 22.24.0, outside the repository, 2026-12-20 |
| The three schemas written as [File-by-file changes](#file-by-file-changes) gives them, every stated default among them, pass `validateSchema` and compile under `strict`, `board-elements/1` in under a tenth of a second; each invalid and each newer document of the tables there, written to its row, gives one error, at its recorded place, of its record's keyword for an invalid one; each stated default is accepted by its field, compiled as a `$ref` to its place; of the planted changes of [Each case seen failing once](#each-case-seen-failing-once), a kind's definition without its `type` and a misspelt keyword fail strict compilation, also when only a `$ref` to one place of that schema is compiled, while `unevaluatedItems` beside `children`'s items, a kind without its `unevaluatedProperties`, an `unevaluatedProperties` beside `discriminator` (which then refuses every valid element) and a default outside its field's `enum` compile; and a union with a `required` of its own fails strict compilation | runs of Ajv 8.20.0, with its four dependencies, on Node 22.24.0, over schemas and documents written to this plan outside the repository, 2026-12-20 |
| The helper module and the five test files as [File-by-file changes](#file-by-file-changes) gives them, with the named import, the JSDoc types `SchemaObject`, `ErrorObject`, `ValidateFunction`, `Major` and a recursive `Json` type, a schema compiled and a `$ref` compiled to a place in it, and `isDeepStrictEqual` from `node:util`, type-check under the repository's configuration; a type error planted in the integration set's test fails the check, and so does the validator imported by its default export (TS2351, TS2709) or from a path without `.js` (TS2307) | runs of the checkout's TypeScript 7.1.2 over a copy of the tree outside the repository, 2026-12-20 |
| The twelve slots are each at least 3:1 against their theme's Card surface (lowest 3.03 light, 3.17 dark) and none is in a status spectrum; the ramp values of [`contract/tokens/tokens.json`](#contracttokenstokensjson) are the cool set's ink mixed into its surface at their shares by the formula of [The token sets and the palette](#the-token-sets-and-the-palette), two dark channels landing on a half (173.5, rounded up) | a computation of WCAG's contrast ratio, of `palette.js`'s rule over `GUIDANCE.md`'s table and of the mixes, 2026-12-20 |
| Written into a copy of the tree with every file as [File-by-file changes](#file-by-file-changes) gives it: `npm test` runs 59 cases, 58 passing and the integration set's one skipped, and passes it with `SPARTAN_CHECKOUT_SPARTANUI` naming the checkout at `721762d`; each of the 55 invalid documents of [`contract/fixtures/board-elements/`](#contractfixturesboard-elements) gives one error of its record's keyword, or breaks its record's rule once, at its record's place, those with `newer` places refused by the schema there alone; the lists of [`schema.test.js`](#schematestjs) match the schemas; each of 901 single changes of the three schemas fails a case: a required name dropped (127), a closing taken out (65), a type widened to take `null` too (151) or changed to another (151), an optional field added (66), a value added to a set of names (11), a plain field's type taken out (39), a default added (46) or moved to another value its field accepts (64), a `$ref` loosened to a bare type (79), an array's `items` emptied (18), a list of Tabs or Legends opened to any element (2), a `$ref` turned to another key's form (12), a pattern taken out (13), a bound taken out (23) or loosened (23), a whole number made any number (11); each of 87 single changes to the helper's reading, its checks of the rules and the places they name fails a case, save one that reads `offChildren` before `children`, an order no document can show, since no kind takes both; each of the 97 documents taken out with its record entry fails a case; each planted change of [Each case seen failing once](#each-case-seen-failing-once) fails the cases its row names, and nothing else; the type check passes over the helper, the four gating tests and the integration set's test | runs of Ajv 8.20.0 and TypeScript 7.1.2 on Node 22.24.0, over a copy of the tree outside the repository, 2026-12-20 |
| The pattern `^\S+$` gives another answer on the JVM than under ECMA-262: `java.util.regex` accepts in a key the no-break space, U+3000, U+FEFF, U+0085 and U+2028 by default, of which ECMA-262 refuses all but U+0085; with its Unicode class it accepts U+FEFF and refuses U+0085, where ECMA-262 does the opposite | runs of OpenJDK 21.0.13 and of Node 22.24.0 over the same keys, 2026-12-20 |
| The stamp's pattern accepts `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z`. JavaScript's `Date` reads the first as 2 March and the second as the next midnight, and refuses the third; `java.time`'s `Instant.parse` refuses the first, reads the second as the next midnight and the third as the second before it; its `OffsetDateTime.parse` refuses all three. `path.win32.resolve` reads a path whose first segment is `C:` as that drive, outside the folder it resolves against, and the `openFile` path's pattern accepts `C:/notes.md` | runs of Node 22.24.0 and of OpenJDK 21.0.13, 2026-12-20 |
| The outside links of the files the unit writes, by [S7](#s7--the-checks)'s `links`: the 27 to this repository's own pages answer (its issues and pull request 37); the 15 into `.github` resolve, file and heading, in its checkout of `main` at `e35ab25`; SpartanUI, SpartanGraphics and SpartanLabsBuildFramework, linked by the README alone, each have a checkout of `main`; keepachangelog.com, linked by the CHANGELOG, cannot be requested from the machine that builds the change | requests through GitHub's REST API, and the checkouts of the organization's repositories beside this one, 2026-12-20 |

The research behind the dialect, the form of a `board-elements/1` document and the layout is
[`research/README.md`](research/README.md) (its [Verification](research/README.md#verification) and
[Summary](research/README.md#summary)) and the three findings files beside it.

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| P1 | Ajv's named import, `import { Ajv2020 } from "ajv/dist/2020.js"`, runs on Node 22.12.0, the floor. It ran on 22.24.0; both runs of continuous integration run the tests at 22.12.0 and show it. | The import takes the form that runs at the floor, and the coding rule names it. |
| P2 | The Kotlin reader reads the form as [The `board-elements/1` schema](#the-board-elements1-schema) states it, on `jvm` and on `wasmJs`: a `kind` first, a default deserializer for each family, `ignoreUnknownKeys`, `explicitNulls = false`, `coerceInputValues`, every serializer passed explicitly. It rests on kotlinx.serialization's source and tests at 1.13.0 ([Summary, topic 2](research/README.md#2-the-json-form-of-an-element-1)); nothing was compiled. The Kotlin element model's conformance over the contract's documents (#15) proves it. | The contract is Experimental ([§9](../architecture.md#9-extension-and-stability)): the form changes under the same major, in one commit with both languages' types and the documents. |
| P3 | kotlinx.serialization 1.13.0 pairs with the build framework's Kotlin ([Verification, Unclear](research/README.md#verification)). The Gradle build (#14) proves it, as the design's A11 has it. | As the design's A11: the Kotlin reader of the documents is written by hand. |
| P4 | A whole number written with a fraction, `12.0`, is valid in the schema (`integer` accepts it) and refused by kotlinx.serialization's reader of integers. No writer writes one, and none of the contract's documents is written with one; no test of this unit can see one, since `JSON.parse` reads `12.0` as `12` ([What the tests do not hold](#what-the-tests-do-not-hold)). | A rule beyond the schema refuses a number written with a fraction, read from the document's text, with its invalid document. |
| P5 | What a key on every element costs a large board's document was not measured. The time to make a large board's elements again is the design's A7, measured once each kind is made in Kotlin (#18, #20). | Keys stay on every element (they carry what is open on a board across a rewrite); a later major may shorten them. |
| P6 | GitHub Pages' headers for `.json` and its cache lifetime were not observed. The project site's first deployment (#23) shows them. | A reader on the project site sees a new revision later; the layout does not change. |
| P7 | GitHub's owner and repository names are unique whatever their case. | Two names that differ only in case give one key; the writer of the index leaves the second out and names it, by the rule. |
| P8 | One set of neutrals, the cool set of the repository and org work boards, serves every board: a tone has one colour in a theme. | The palette gains a set of neutrals per group of boards, and the Palette's seam ([§6.3](../architecture.md#63-module-2-the-kotlin-library-dashboards-core-and-dashboards-desktop)) takes the group with the theme. |

## Non-goals

- **No reader or writer of the documents.** The JavaScript Elements system, which builds and validates a
  `board-elements/1` document in the package's own code, is #6; the Kotlin element model and palette are #15. This
  unit's code is its tests.
- **No fixture board's data, and no expected `board-elements/1` document.** They come with the code that makes each kind
  of board's elements from its data (#8 to #11); the fixture boards' index lists no board until then.
- **No schema of the boards' data.** `plan.json` and `board.json` keep the dashboards skill's shapes
  ([§10](../architecture.md#10-alternatives-considered)).
- **No serving of the schemas at their `$id` addresses.** Whether the project site serves `contract/schema/` is #23's.
- **No `format`.** A time and an address are checked by a `pattern`, which every validator applies
  ([F3](research/schema-dialect-and-validation.md#f3-format-needs-a-second-package-or-stays-an-annotation-a-pattern-says-the-same-portably)).
- **No tone for what the work boards do not draw.** The state boards' colours (the visibility ramp, a system board's
  sides) wait for follow-up F1; the focus ring, links and hairlines are each renderer's look.
- **No change outside the repository.** `palette.js` is ported, not edited, and its `colourSlots()` stays with the
  boards' data; `ui.md` is copied, not edited; `boards.md` gains nothing here.
- **No version move**, and no release.

## Design

The contract is three schemas, one token document, a pinned copy of the vocabulary and the documents every module is
tested against, all JSON or Markdown under `contract/`. Nothing builds it: `dashboards-js`'s tests read it as files,
as the Kotlin modules' tests will. Each language writes its types of the documents by hand and is held to the
same schemas and documents; nothing is generated from the schemas ([§6.1](../architecture.md#61-the-contract-contract)).

```mermaid
flowchart LR
  subgraph contract["contract/"]
    schema["schema/: board-elements/1, board-index/1, board-tokens/1"]
    tokens["tokens/tokens.json"]
    fixtures["fixtures/: valid, invalid, newer; boards/; expected/"]
    vocab["vocabulary/ui.md, pinned"]
  end
  subgraph js["dashboards-js, test/gating/contract/ and test/integration/contract/"]
    st["schema.test.js"]
    tt["tokens.test.js"]
    ft["fixtures.test.js"]
    vt["vocabulary.test.js, gating"]
    it["vocabulary.test.js, integration"]
    sup["support.js: Ajv, the core's keywords, the rules beyond the schemas"]
  end
  sibling["SpartanUI checkout beside this one, when present"]
  later["later: #6 Elements, #15 the Kotlin element model and palette, #24 the Theme, renderers"]
  st --> sup
  tt --> sup
  ft --> sup
  vt --> sup
  it --> sup
  sup -. "reads" .-> schema
  tt -. "reads" .-> tokens
  ft -. "reads" .-> fixtures
  vt -. "reads" .-> vocab
  it -. "reads, skipped when absent" .-> sibling
  later -. "held to" .-> contract
```

### The validator and continuous integration

**The validator.** Ajv 8.20.0, pinned exactly as a development dependency of `dashboards-js`, is the one package a test
imports. It is the one JavaScript validator of 2020-12 that refuses a misspelt keyword and reports each error's keyword
and place, synchronously and on a stable API
([F6](research/schema-dialect-and-validation.md#f6-the-other-javascript-validators-of-2020-12)). It is installed from
the committed lock file with the checker and the Node type definitions, and imported by tests alone, as
`import { Ajv2020 } from "ajv/dist/2020.js";`: `ajv` is a CommonJS package with no `exports` map, and under
`nodenext` only that form type-checks
([F4](research/schema-dialect-and-validation.md#f4-how-ajv-8200-is-imported-from-an-es-module-under-nodenext-and-how-it-type-checks)).
One instance is built as `new Ajv2020({ strict: true, allErrors: true, discriminator: true })`: `strict` catches what
the meta-schema lets through, `allErrors` gives every error of a document so that a record's place can be checked
against all of them, and `discriminator` turns the union of 31 kinds into one error at the element. No `loadSchema`
is set, so nothing is fetched. Code under `src/` and `bin/` imports no package: the package keeps no dependency at run
time ([§6.2](../architecture.md#62-module-1-dashboards-js)).

**The install comes first.** A test that imports the validator fails with nothing installed, so `npm ci` runs before
the test sets in both runs. Each run installs nine packages from the lock file: the checker and its compiler for the
machine's system, the Node type definitions and theirs, Ajv and its four. They install in seconds, still with no cache,
since a cache that carried `node_modules` from one system to another would bring the wrong compiler. The two runs keep
their names, which the ruleset on `main` requires; the step that runs the test sets keeps no condition, so it never
reports success unrun; the type check stays in the Windows run alone, after the tests, whatever their outcome, and only
after an install that succeeded. When the install fails, the test sets do not run and the run fails, which reports the
fault where it is.

```mermaid
flowchart TB
  trigger["push or pull request to main, or a run by hand"]
  subgraph linux["dashboards-js (Linux): ubuntu-latest"]
    l1["checkout, without credentials"]
    l2["Node 22.12.0, no cache"]
    l3["npm ci: nine packages from the lock file"]
    l4["npm test: every set"]
    l1 --> l2 --> l3 --> l4
  end
  subgraph windows["dashboards-js (Windows): windows-latest"]
    w1["checkout, without credentials"]
    w2["Node 22.12.0, no cache"]
    w3["npm ci: nine packages from the lock file"]
    w4["npm test: every set"]
    w5["npm run typecheck, if the install succeeded, whatever the tests' outcome"]
    w1 --> w2 --> w3 --> w4 --> w5
  end
  trigger --> linux
  trigger --> windows
```

**What the tests check of each schema.** `ajv.validateSchema(schema) === true`, against the 2020-12 meta-schema, with
`ajv.errorsText(ajv.errors ?? [])` as the message (it returns `boolean | Promise<unknown>`, so the comparison is with
`true`); then `ajv.compile(schema)`, which throws on any strict violation. Ajv checks no `default` against its field
when it compiles, so each default a schema states is checked apart: the schema is compiled on an instance, which also
adds it under its `$id`, and the default must pass `ajv.compile({ $ref: "<the schema's $id>#<its place>" })`. Every
schema is read with `readFileSync` and `JSON.parse` from a `new URL(…, import.meta.url)`, as the gating tests read
their files.

### The `board-elements/1` schema

A `board-elements/1` document is one board as elements of the vocabulary, with no look
([§6.1](../architecture.md#61-the-contract-contract)). The form below is the research's
([findings, recommendation](research/element-json-form.md#recommendation-for-this-repo)); the field names are this
plan's.

**The dialect, and how a schema and a document name themselves**
([Summary, topic 1](research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them)). Every schema of the
contract is JSON Schema 2020-12 and uses its core alone, a closed list of keywords: `$schema` and `$id`, at the root
alone; `$defs` and `$ref` to a place in the same schema; the annotations `title`, `description`, `$comment` and
`default`; the applicators `properties`, `items` and `oneOf`, a `oneOf` only beside Ajv's `discriminator`, so that a
union refuses only through it; and the keywords that refuse a document, `type`, `required`, `additionalProperties`,
`unevaluatedProperties`, `enum`, `const`, `discriminator`, `pattern`, `maxLength`, `minimum` and `minItems`.
`discriminator` is Ajv's, which the specification lets a validator add and Ajv applies only when it is built with it.
`default` changes no validation: it states a field's default where the reader takes it, so that the tests and both
languages read each default from one place. A keyword outside the list, such as `$dynamicRef`, `format`,
`if`/`then`/`else`, `unevaluatedItems` or another bound, enters the contract only by a change to the list, with a
document refused by it where it refuses. **A pattern** is an ECMA-262 regular expression, as 2020-12 defines it: `\s`
is ECMA-262's white space and line terminators (tab, line tab, form feed, space, no-break space, U+FEFF, every space
separator of Unicode, line feed, carriage return, and the line and paragraph separators), and `\S` any other
character. A reader on another engine applies that meaning: on the JVM, `java.util.regex` reads `\s` otherwise, with
or without its Unicode class ([Current state](#current-state)), and two invalid documents hold the difference, a key
that holds a no-break space and one that holds U+FEFF. One folder per schema name
and one file per major: `contract/schema/board-elements/1.schema.json`, `contract/schema/board-index/1.schema.json`,
`contract/schema/board-tokens/1.schema.json`. Each has `"$schema": "https://json-schema.org/draft/2020-12/schema"` and an
`$id` that is the address GitHub gives the project site followed by the file's path in the repository:
`https://spartanlaboratories.github.io/.dashboards/contract/schema/board-elements/1.schema.json`, and so on. The `$id`
is an identifier; nothing fetches it. **No schema refers to another**: a document is checked with its one schema, and
one schema's major moves without another's; where two must agree, a test holds them equal. **A document names its
schema** by a required top-level `schema` property holding the name and the major, `"schema": "board-elements/1"`,
fixed by `const`, as the boards' data names `plan-board/1` and `work-board/1` today. No document carries `$schema`, a
keyword the specification defines for schemas alone.

**The top level** is a closed object (`additionalProperties: false`):

| Field | Form | Required | What it holds |
|---|---|---|---|
| `schema` | `const` `"board-elements/1"` | yes | the schema it is written to |
| `kind` | one of `plan-board`, `work-board`, `org-work-board` | yes | the kind of board, `boards.md`'s kind id |
| `title` | a string | yes | the board's title |
| `header` | an array of elements | no | the header's facts |
| `tabs` | an array of Tab elements | no | the board's Tabs, each Tab's elements in it |
| `inspector` | an array of entries | no | the inspector's entry for each selection key: `subject` (required), `text` (its heading) and `children` |
| `legends` | an array of Legend elements | no | the board's Legends |
| `footer` | an array of elements | no | the footer |

A top-level object is no family, so `kind` there names the kind of board.

**The kind.** Every object of a family (an element, a mark, an action, a placement) names its kind in a `kind`
property, written first. A JavaScript writer creates `kind` first, and `JSON.stringify` keeps that order;
kotlinx.serialization then reads the object in one pass, where a `kind` elsewhere makes it read the object into a tree
first ([findings, 1](research/element-json-form.md#1-the-property-that-tells-the-kinds-apart)).

**An element** is its `kind` and its `key`, then, only where they differ from their defaults, the shared fields, and the
fields its own kind adds. A field at its default is left out, never written as `null`. The shared fields mean the same
wherever they stand:

| Field | Form | Default | Taken by |
|---|---|---|---|
| `key` | a string with no white space (`^\S+$`) | none: required | every element |
| `tone` | a tone name of the token sets | `neutral` | every element |
| `state` | `planned` or `live` | `live` | every element |
| `subject` | a selection key, a string that holds a character other than white space | none | every element |
| `at` | `{x, y}`, whole numbers, `minimum` 0 | none | every element; required on a child of a canvas Group |
| `size` | `{width, height}`, whole numbers, `minimum` 1 | the element's own measure | every element, on a canvas |
| `marks` | an array of marks | none | every element |
| `action` | one action | none | every element |
| `text` | a string | none | the kinds whose row names it |
| `time` | a whole-second UTC stamp | none | Text |
| `place` | one placement | the column, `{"kind": "column"}` | Group |
| `children` | an array of elements | none | the kinds whose row names it |

`key`, `tone`, `state`, `subject`, `at`, `size`, `marks` and `action` stand in one definition every kind refers to,
since every kind takes them. `text`, `children`, `time` and `place` mean the same wherever they stand but are taken by
some kinds only, so each kind that takes one names it, with its one form, in its own definition, and a kind that does
not take it refuses it: a Text holds no children, a Group no text.

**The defaults.** A default that is one value stands in the schema as that field's `default`: `neutral` for `tone`,
`live` for `state`, `{"kind": "column"}` for `place`, and the kinds' own in the table below (a Text's `body` role, a
Box's `square` corners, a Line's `none` heads, a step's `todo` status, and `false` for each boolean a kind adds). A
default that depends on the element is stated in words alone, and the field is left out to take it: a `size` is the
element's own measure, a Line's `points` a short horizontal Line, and the tone of a mark, a part, a slot or a pill's
side is the tone of the element that holds it. A writer leaves out every field at its default, so a document read and
written again by a reader that does the same comes back equal.

**The key.** Every element carries one ([§6.1](../architecture.md#61-the-contract-contract)): a non-empty string, used
once in its document, and the same in every document written while the element is the same element, so that what is
open on a board survives a rewrite and a renderer leaves alone what did not change
([§6.3](../architecture.md#63-module-2-the-kotlin-library-dashboards-core-and-dashboards-desktop), View state;
[§7](../architecture.md#7-interactions)). The code that writes a document makes a key from the data's own identities,
never from a position. The parts of a bar (its parts, slots and steps) carry keys of the same form, counted with the
elements' keys, so that a Tracer can name the part it was drawn from.

**Each kind's own fields.** What `ui.md`'s "Built from" says the kind holds, and what the four boards' templates draw
with it today, in the contract's terms: no size in pixels, no font, no colour (a tone instead), every figure a whole
number. A field marked † is required.

| Kind | Its own fields |
|---|---|
| Box | `corners`: `square`, `rounded` or `round`, default `square` |
| Text | `text` or `time`, exactly one (rule `text-or-time`); `role`, a text role, default `body` |
| Image | `text`†, what the picture shows, said to assistive technology and drawn where the picture cannot be |
| Line | `points`, at least two `{x, y}`, relative to the Line's own place, left out for a short horizontal Line; `heads`: `none`, `start`, `end` or `both`, default `none`; `curved`, a boolean, default `false` |
| Group | `place`, default a column; `children`; `background`, a boolean, default `false` (a Box behind the children, in the Group's tone); `scroll`, a boolean, default `false` |
| Panel | `text`, its heading's title (absent where its first child is its heading, such as the Card at its head); `children` |
| Card | `text`†, its title; `children`, its body and the Labels it carries |
| TextBoard | `text`† |
| Cell | `text`; `children` |
| Row | `text`†, its subject's name; `children`, its Cells |
| Orbit | `text`; `children`, one Group per track, the innermost first, each Group's children the items on that track |
| Tab | `text`†, its heading; `children`, its body |
| Disclosure | `text`†, its heading; `open`, a boolean, default `false`; `children`, its body |
| Tile | `text`†, its title; `figure`†, the figure as written; `children`, its Legend's entries or the Bar that draws the figure's parts |
| CodeBlock | `text`†, the code, verbatim |
| Label | `text`† |
| Pill | `text`†, the state word; `glyph` |
| Chip | `text`† |
| Badge | `text`† |
| Tag | `text`† |
| CodeLabel | `text`† |
| DualStatePill | `first`† and `second`†, each `{text†, glyph, tone}`, closed |
| Bar | `parts`†, at least one part |
| ShareBar | `parts`†, at least one part; a renderer works out each part's share of the total |
| SlotBar | `max`†, a whole number, `minimum` 1; `slots`, the outcomes in order, each `{key†, text, tone}`; the slots past them up to `max` are empty (rule `bar-bounds`) |
| StatBar | `value`†, `minimum` 0; `total`†, `minimum` 1 (rule `bar-bounds`) |
| StepBar | `steps`†, at least one, each `{key†, text, status}`, `status` `done`, `current` or `todo`, default `todo` |
| Timeline | `parts`†, at least one part, each part's `value` in whole seconds |
| Legend | `text`, its heading; `children`, its entries, each a Group of a swatch Box, or a short Line, and a Text |
| Switch | `text`†, its label; `on`, its starting position, a boolean, default `false`; `offChildren` and `onChildren`, what it shows in each position |
| Button | `text`† |

A part (of a Bar, a ShareBar or a Timeline) is `{key†, value†, text, tone}`, `value` a whole number, `minimum` 0. Mixed
text, such as a sentence holding code, is a Group placed as a wrapping line of Text and CodeLabel children, so that the
CodeLabel stays an element of the vocabulary. No board draws an Image today: no template holds one, so the kind carries
its description alone, and the picture's source is a field a later writer of the major adds.

**The marks.** Of the vocabulary's 38 terms, 31 are kinds of element and 7 are kinds of mark. A mark is an entry of the
`marks` of an element, never a child: a reader that does not know a mark draws the element without it, where a mark
that wrapped its element would leave that element as the fallback line
([findings, pitfalls](research/element-json-form.md#pitfalls--regrets)).

| Mark | Stands on | Its fields |
|---|---|---|
| Ring | the element it marks | `tone` |
| Pulse | the element it marks | `tone` |
| RingPulse | the element it marks | `tone` |
| FillPulse | the element it marks | `tone` |
| FullPulse | the element it marks | `tone` |
| Arrow | the element it starts from | `to`†, the key of the element it ends at; `tone` |
| Tracer | the element it starts from, the summary figure | `to`†, the key of the element, part, slot or step it was drawn from; `text`†, the value it carries; `tone` |

A mark's tone defaults to the tone of the element it stands on. The Legend, which `ui.md` lists among the marks,
overlays nothing and takes a place of its own, so it is an element.

**What the form leaves to the Kotlin element model.** The design's element types are "one sealed family, one type per
term" ([§9](../architecture.md#9-extension-and-stability)). With the marks apart from the children, the Kotlin types
stay one per term and closed under one sealed root with two sealed branches, the elements and the marks, a mark never a
child; actions and placements are closed families of their own. How the Kotlin element model arranges its types is its
own (#15).

**What a selection marks.** An element may name one selection key, its `subject`, in the boards' forms
(`<owner>/<name>#<n>`, `row:<id>`, `day:<date>`; `GUIDANCE.md:301-303`), and it is marked while the selection holds that
key. A `select` action names the keys it chooses, one or more (a day chooses its issues); choosing replaces the
selection. Nothing is implied between the two: an element that both shows a key and chooses it carries both. The
schema holds a selection key to a string with a character other than white space, so that a board may add a form of
key without a new major.

**An action** is one object, at most one per element. Each value is a key or an address in the document, so an action
never needs the board's data.

| Action | Its fields | What it does |
|---|---|---|
| `select` | `keys`†, at least one selection key | replaces the selection with these keys |
| `showTab` | `target`†, a Tab's key | shows that Tab in its place, in place of the one shown |
| `toggle` | `target`†, a Disclosure's key | shows or hides that Disclosure's body |
| `setSwitch` | `target`†, a Switch's key; `on`†, a boolean | sets that Switch to the position |
| `openBoard` | `board`†, the key of a board's first data document in the index | opens that board |
| `openLink` | `href`†, an absolute `https:` or `http:` address (`^https?://\S+$`) | opens the address |
| `openFile` | `path`†, a file of the board's own repository, by its path there with `/` between its segments | opens or names the file |

The `openFile` path is held by
`"^(?!(?:[^/]*/)*\\.{1,2}(?:/|$))[^/\\\\]+(?:/[^/\\\\]+)*$"`: segments of anything but `/` and `\`, none empty, none
`.` or `..`, no `/` at either end. A reader treats an action it does not know as none.

**What a Tab, a Disclosure and a Switch show is in the document** ([§6.1](../architecture.md#61-the-contract-contract)).
A tablist is a parent whose children are Tabs (rule `tabs-together`), the first shown until a `showTab` shows another;
the top level's `tabs` is the board's tablist. A Disclosure has its heading, its body and whether it starts open. A
Switch has its label, its starting position and what it shows in each position: the repository work board's Switch that
sets its Timelines' scale shows the same Timelines in its `offChildren` and in its `onChildren`, each with its own keys.

**A placement**, on a Group alone, is one object:

| Placement | Its fields |
|---|---|
| `column` | none: the default |
| `wrap` | none: a wrapping line |
| `grid` | `columns`†, a whole number, `minimum` 1 |
| `canvas` | `width`† and `height`†, whole numbers, `minimum` 1; each child carries `at` and may carry `size` (rule `canvas-place`) |

A reader that does not know a placement uses a column.

**Numbers and times.** Every number in the contract is a whole number (`integer`, with `minimum` where it counts or
measures): a fraction prints three ways in JavaScript, on the JVM and on Wasm, so a document read and written again
would change ([findings, 4](research/element-json-form.md#4-numbers-and-times)). A time is a whole-second UTC stamp,
checked by `"pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$"`; a JavaScript writer cuts the
milliseconds `toISOString` writes. Each renderer shows a time in its reader's zone, as the boards do
(`GUIDANCE.md:573-576`).

**The schema's layout.** `$defs` holds:

- `element`: the union of the 31 kinds,
  `{"type": "object", "discriminator": {"propertyName": "kind"}, "oneOf": [{"$ref": "#/$defs/Box"}, …]}`, in the
  order of `ui.md`'s rows;
- `common`: the fields every kind takes, `{"type": "object", "properties": {"key": …, "tone": …, "state": …,
  "subject": …, "at": …, "size": …, "marks": …, "action": …}, "required": ["key"]}`, its `tone` and `state` each a
  `$ref` with its `default` beside it;
- one definition per kind, named by its term: `{"type": "object", "$ref": "#/$defs/common", "properties": {"kind":
  {"const": "Card"}, …its own…}, "required": ["kind", …its own required…], "unevaluatedProperties": false}`;
- `children`: `{"type": "array", "items": {"$ref": "#/$defs/element"}}`, which the kinds that take children refer to;
- `mark`, `action` and `placement`: unions of the same form, over one definition per mark (named by its term), per
  action (`select`, `showTab`, …, prefixed `action-`) and per placement (prefixed `placement-`), each closed by
  `additionalProperties: false`, since none of them refers to a shared definition;
- the forms: `elementKey`, `selectionKey`, `documentKey` (the key of [the layout](#the-layout-under-one-address), the
  same `pattern` and `maxLength` as `board-index/1`'s, which a test holds equal), `stamp`, `tone`, `textRole`, `state`
  (each an `enum` of the token sets' names, which a test holds equal to the token document's), `point`, `extent`,
  `part`, `slot`, `step`, `pillSide`, `inspectorEntry`.

How it is written for strict compilation ([Verification](research/README.md#verification)): every schema object
states the type its keywords apply to, `"type": "object"` beside `properties` or `required` in every `$defs` entry
(a `type` in a parent covers inline `oneOf` branches only, not a `$defs` entry reached by `$ref`), `"type": "string"`
beside `pattern`, `"type": "integer"` beside `minimum`, `"type": "array"` beside `items` and `minItems`; a `required`
lists only names its own `properties` define, since across `allOf` Ajv's check depends on the order;
`unevaluatedProperties: false` closes an element only inside its kind's own definition, never in the same schema object
as `discriminator`, where it refuses every valid element; each kind's definition holds its `kind` as a `const` in its
own `properties` and its own `required`, which is where Ajv's `discriminator` reads it, so the union holds no
`required` of its own (strict compilation refuses one, since the union defines no `properties`). Under `allErrors`, an
invalid element then gives one error at its place: a kind outside the union a `discriminator` error with
`params.error` `"mapping"`, a missing `kind` one with `params.error` `"tag"`, an unknown field an
`unevaluatedProperties` error that names it, and a field of the wrong form one error at that field alone, the fields
of `common` still counted as evaluated.

**The schema states what a writer of the major writes**: closed kinds, fields, placements, actions, marks, tones, text
roles and states. The reader's rule, which accepts more, is stated in the contract's own words, in the schema's
`description` in one paragraph and in `contract/README.md` in full ([The rule for versions](#the-rule-for-versions)).

**The rules beyond the schema.** JSON Schema cannot state these. Each is a named rule of the contract that both
languages' readers apply and refuse alike, stated in `contract/README.md`, checked by the tests' helper, and broken in
each of its branches by an invalid document:

| Rule | A document breaks it when | The place it names |
|---|---|---|
| `key-once` | a key stands more than once among the keys of the elements and of the bars' parts, slots and steps | each place of the key after its first, in the order of keys below |
| `key-target` | a `showTab`, `toggle` or `setSwitch` action, or an Arrow, names a key that no element of the document carries; or a Tracer names a key that no element, part, slot or step of the document carries | the action's `target`, or the mark's `to` |
| `target-kind` | a `showTab` names an element that is not a Tab, a `toggle` one that is not a Disclosure, a `setSwitch` one that is not a Switch | the action's `target` |
| `tabs-together` | a list of elements (`header`, `footer`, an element's `children`, `offChildren` or `onChildren`, an inspector entry's `children`) holds a Tab and an element of another kind | the first element that is not a Tab |
| `canvas-place` | a child of a Group placed on a canvas carries no `at`; or an element that is no such child carries `at` or `size`, unless it is a child of a Group whose placement the reader does not know | the child, or its `at` or `size` |
| `text-or-time` | a Text holds both `text` and `time`, or neither | the Text |
| `bar-bounds` | a StatBar's `value` is above its `total`, or a SlotBar holds more slots than its `max` | the `value`, or the `slots` |
| `subject-once` | the inspector holds two entries for one selection key | the second entry's `subject` |

**The order of keys.** Where `key-once` names a key's later places, the places are taken in this order, whatever
order a document writes an object's fields in: the top level's `header`, `tabs`, `inspector` (each entry's
`children`), `legends` and `footer`, in that order; the entries of a list in their order; each element before what
it holds; and in an element, its own `key`, then what its kind takes: the keys of a bar's `parts`, `slots` or
`steps`, or the elements of its `children`, or of its `offChildren` and then its `onChildren`. No kind takes more than
one of these, a Switch's two lists aside. JSON leaves the order of an object's fields open, and the writer's form
fixes `kind`'s alone, so the place a rule names does not depend on it: a document and the same document with its
fields in another order are refused alike. A reader that walks a typed model of the document meets the keys in this
order; one that counts keys as it reads the text compares the two places in it. Seven invalid documents write the
fields in another order and name the place this order gives: the inspector before the Tabs, the Legends before the
inspector, the footer before the Legends, the footer before the inspector, an element's children before its own key,
a bar's parts before its own key, and `onChildren` before `offChildren`; and three name a part, a slot and a step of
a Tab's bar after a header element's key, since the header comes before the Tabs.

**A placement the reader does not know.** A child of a Group whose placement the reader does not know may carry `at`
and `size`, which the reader ignores with the placement, placing the children in a column. So a later placement whose
children carry a place or a size grows the major additively, as [The rule for versions](#the-rule-for-versions) says
of a placement; the newer document `unknown-placement.json` holds it.

**An element of a kind the reader does not know** is drawn as the one-line fallback, and the rules read of it its
kind and its key alone. Its key is counted by `key-once`, at its place in the order of keys, and found by
`key-target`, so an action, an Arrow or a Tracer may name it; it is no Tab, no Disclosure and no Switch, so
`tabs-together` and `target-kind` read it as an element of another kind. Nothing else of it is read: not its other
fields, its marks or its action, and nothing it holds, so no key inside it is counted or found and no rule is checked
inside it. **A field the reader does not know** is read the same way: a reader reads of an element the fields its kind
takes and no other, so a list of elements or of parts in a field its kind does not take is not read, and no key in it
is counted or found. A typed model, which keeps an element of a kind it does not know as its kind and its key and
drops a field its type lacks, and a reader that reads the text once, which skips what it does not know, both read the
document this way. So a later writer of the major that adds a kind or a field names a key that stands only inside it
from inside it alone, as [The rule for versions](#the-rule-for-versions) says: a reader of this major then finds every
key the rules look for, and the kind or the field grows the major additively. The newer document `unknown-kind.json`
holds an element read this way, and six invalid documents what the rules read of such an element or field: its key
counted, a key inside it found by no action, its kind no Disclosure and no Tab, and a key in a field its kind does
not take found by no action and no Tracer
([`contract/fixtures/board-elements/`](#contractfixturesboard-elements)).

**Every branch of each rule is broken by an invalid document**, at the place the branch names, since each branch
names its own place and only `contract/README.md` states it: for `key-once`, an element's key again on a part, a slot
and a step, the seven documents of the order of keys, and a key again after an element of a kind the reader does not
know; for `key-target`, a `toggle` to a key nothing carries, an Arrow to a part's key, which no element carries, a
Tracer to a key nothing carries, a `toggle` to a key inside an element of a kind the reader does not know, a `toggle`
to a key in a field its element's kind does not take, and a Tracer to a part in such a field; for `target-kind`, a
`showTab`, a `toggle` and a `setSwitch` each naming an element of another kind, and a `toggle` naming an element of a
kind the reader does not know; for `tabs-together`, each list it names (a Group's `children`, `header`, `footer`, an
inspector entry's `children`, `offChildren` and `onChildren`), with the element that is not a Tab both before a Tab
and after one, a header that holds one such element before its Tab and another after it, and an element of a kind the
reader does not know after a Tab; for `canvas-place`, a canvas child with no `at`, `at` on an element inside a canvas
that is no child of it, and `size` off a canvas; for `text-or-time`, both and neither; for `bar-bounds`, a StatBar and
a SlotBar, with a valid StatBar at its `total` and a valid SlotBar holding as many slots as its `max` to hold each
bound's edge; for `subject-once`, a second entry for one selection key.

### The `board-index/1` schema

The index lists the boards of a set of checkouts ([§6.1](../architecture.md#61-the-contract-contract)). Its form is
closed at every level (`additionalProperties: false`):

| Object | Field | Form | Required |
|---|---|---|---|
| the index | `schema` | `const` `"board-index/1"` | yes |
| | `repositories` | an array of repositories, possibly empty | yes |
| a repository | `owner` | its owner's login as GitHub has it, `^[A-Za-z0-9](?:[A-Za-z0-9]\|-(?=[A-Za-z0-9]))*$`, `maxLength` 39 | yes |
| | `name` | its name as GitHub has it, `^[A-Za-z0-9._-]+$`, `maxLength` 100 | yes |
| | `boards` | an array of boards, at least one | yes |
| a board | `kind` | one of `plan-board`, `work-board`, `org-work-board` | yes |
| | `title` | a string | yes |
| | `documents` | an array of the data documents it is made from, at least one, the first the one that names it | yes |
| | `html` | where its HTML board is on the machine: an absolute `file:` URL, `^file://` | yes |
| | `live` | whether it follows a live run, a boolean, its `default` `false` | no |
| a data document | `key` | its key ([the layout](#the-layout-under-one-address)) | yes |
| | `revision` | the lowercase hexadecimal SHA-256 of the document's bytes, `^[0-9a-f]{64}$` | yes |
| | `file` | where it is on the machine: an absolute `file:` URL, `^file://` | yes |

- **The revision** is the same from every copy and every host, so that a test can check the fixture boards' index
  against their files; a reader reads again each document whose revision changed
  ([§7](../architecture.md#7-interactions), "A live change").
- **Where a board is on the machine** is an absolute `file:` URL, as Node's `url.pathToFileURL(…).href` and the JVM's
  `Path.toUri()` write it, read back through the runtime and never compared as a string: `file:/x` and `file:///x` name
  the same file ([findings, 9](research/index-name-and-keys.md#9-file-urls-are-the-portable-way-to-name-a-place-on-a-machine)).
  The contract's own documents carry those of a made-up machine.
- **The board kinds are a closed set** in the schema; a reader that meets a kind it does not know hands the board off.
- **Rules beyond the schema:**

  | Rule | A document breaks it when | The place it names |
  |---|---|---|
  | `document-key-once` | a data document's key stands twice in the index, in one repository or in two | the second `key` |
  | `repository-once` | a repository stands twice: its owner and its name compared together, whatever their case, so that one name under two owners is two repositories | the second repository |

### The layout under one address

([Summary, topic 3](research/README.md#3-the-index-and-the-documents-under-one-address-1);
[findings, recommendation](research/index-name-and-keys.md#recommendation-for-this-repo))

- **The index** is `index.json` at the root of the address, and the address always ends in `/`, so that a key resolved
  against it keeps every segment (`new URL("a/b.json", "https://host/fixtures")` drops `fixtures`).
- **Each data document** stands under its key, relative to the address, as the file its board's writer left, byte for
  byte, and is read whole. Nothing a reader needs is found by listing a folder. The same files are read the same way
  from a folder on Windows, Linux or macOS, from a static host such as the project site, and from an HTTP server on the
  machine that answers only reads, only for the index and the documents it names.
- **A key** is `<owner>/<repository>/<path>`: the owner's login and the repository's name in lower case, then the data
  file's path in its repository, unchanged, ending in the file's own name, as in
  `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`. A `!` stands before a
  repository's name that begins with `.`, `_` or `-`, or whose part before its first dot is a name Windows reserves
  (`con`, `prn`, `aux`, `nul`, `com1` to `com9`, `lpt1` to `lpt9`; the forms with a superscript digit that Windows
  also reserves hold a character outside ASCII, which no segment holds): `.dashboards` gives `!.dashboards`, `aux`
  gives `!aux`. Every segment holds only ASCII lower-case letters, digits, `.`, `_` and `-` (and the repository
  segment's one leading `!`), begins with none of `.`, `_` and `-`, does not end with `.`, and has no part before its
  first dot that Windows reserves. A key has three segments or more, none empty, no `/` at either end, ends in
  `.json`, and is at most 160 characters long. The reasons: GitHub's Pages workflow leaves every dot-led name out of
  the site's archive (`actions/upload-pages-artifact` from v4.0.0 to v5.0.1;
  [findings, 1](research/index-name-and-keys.md#1-the-pages-workflow-drops-every-name-that-begins-with-a-dot));
  Windows reserves those names, extension and all, and refuses a trailing dot
  ([findings, 4](research/index-name-and-keys.md#4-windows-rules-for-a-name-and-a-path)); Windows, macOS, Linux and
  GitHub Pages read case differently; `!` is in no GitHub name and stands unencoded in a URL path, and Go's module proxy
  escapes with it the same way ([findings, 5](research/index-name-and-keys.md#5-what-a-url-path-may-hold-without-percent-encoding),
  [6](research/index-name-and-keys.md#6-githubs-names-the-alphabet-of-a-repository-and-an-owner)); 160 leaves 51
  characters above the longest key of the organization's boards today (109) and 98 for the folder that holds the
  documents on Windows (260 with the terminating null).
- **The key's pattern**, with `R` standing for `(?:con|prn|aux|nul|com[1-9]|lpt[1-9])`: an owner segment
  `(?!R[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?`; a repository segment that is either such a segment or
  `!(?=[._-]|R[./])[a-z0-9._-]*[a-z0-9_-]`, so that `!` stands only before a name that needs it; any number of path
  segments of the owner's form; and a last segment `(?!R\.)[a-z0-9][a-z0-9._-]*\.json`. In the schema, written out
  whole as a JSON string with no lookbehind, so that any ECMA-262 engine reads it:

  ```json
  "^(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?/(?:(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?|!(?=[._-]|(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9._-]*[a-z0-9_-])(?:/(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])[./])[a-z0-9](?:[a-z0-9._-]*[a-z0-9_-])?)*/(?!(?:con|prn|aux|nul|com[1-9]|lpt[1-9])\\.)[a-z0-9][a-z0-9._-]*\\.json$"
  ```

  with `"maxLength": 160` beside it, in `$defs/documentKey` of both `board-index/1` and `board-elements/1`.
- **Readers never make or parse a key**: they resolve it against the index's address and take a repository's own name
  from the index's fields. The writer of an index (the desktop's reader of the machine's checkouts, #22) takes the owner
  and the repository from the checkout's GitHub remote and the path from the data file's place in the checkout, and
  leaves out, and names, a board whose key would break the rule or is another board's; it never renames a board by an
  escape. Copies of one board in several worktrees share its key, and the index names the newest.
- **Media type:** `application/json`, in UTF-8 with no byte order mark; a reader ignores a `charset` parameter (GitHub
  Pages may add one). On a static host, a reader sees a new revision once the host's own cache lets the new index
  through; behind an HTTP server on the machine that sends `Cache-Control: no-cache`, at its next read. The layout does
  not depend on either.

### The token sets and the palette

One document, `contract/tokens/tokens.json`, naming `"schema": "board-tokens/1"`, holds the tones (each with its light
and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed
([§9](../architecture.md#9-extension-and-stability)); the values follow the boards' colour coding and are not.

- **The tones** name every colour encoding of `GUIDANCE.md` §1 that the first four boards draw, 43 in all: the twelve
  system slots, `system-1` to `system-12`, with the slot names of §1 as their titles; `plain`, the theme's ink, which the
  Internal Tooling system and its parts are drawn in; `neutral` (no outcome yet, counts and facts); `strong-neutral`
  (partly done, no outcome yet); the four statuses, `good`, `warning`, `serious` and `critical`; `accent` (being worked
  on); the kinds of work with their two ends, `work-planning-a` and `-b`, `work-build-a` and `-b`, `work-checking-a` and
  `-b`, `work-landing-a` and `-b`, and `work-other-a` and `-b`; the locality ramp, `locality-repository`,
  `locality-organization`, `locality-parent-organization` and `locality-external`; the test-set ramp, `test-set-gating`
  to `test-set-uat` in the order of the seven sets; and the two surfaces the slots were checked against, `background`
  and `surface`. The values are in [`contract/tokens/tokens.json`](#contracttokenstokensjson).
- **One set of neutrals.** The repository and org work boards' templates use cool neutrals, which `palette.js` names
  as the surfaces the slots were chosen against; the issue and tracking boards' template uses warmer ones. The palette
  holds the cool set, one value per tone and theme, so that a tone has one colour in a theme, which is the Palette's
  seam ([§6.3](../architecture.md#63-module-2-the-kotlin-library-dashboards-core-and-dashboards-desktop)). P8 says what
  changes if every board must keep its own.
- **The ramps as values.** The templates give a ramp step, and `--wk-other-a`, as a share of the ink mixed into the
  surface. The token document holds each as the colour that mix makes from the cool set in each theme, so that a
  reader needs no mixing of its own: for a share of n %, each sRGB channel is `(ink × n + surface × (100 − n)) / 100`
  over the channels' whole values, rounded to the nearest whole and a half up. Two dark channels land on a half
  (173.5, the red of the 70 % steps), so the formula is fixed here, in whole numbers until the division. A ramp step at
  100 % is the ink. A test holds each to its share by the same formula.
- **The text roles** are the roles the templates set text in: `title` (a board's title), `heading` (a Panel's, a Tab's,
  a Card's), `body` (running text, the default), `label` (a Label's, a Legend's, a Chip's short text), `caption` (the
  small capitals over a fact), `figure` (a Tile's figure) and `code` (monospace, a CodeLabel's and a CodeBlock's).
- **The states** are `planned` (not there yet, drawn dashed) and `live` (the default).
- **`board-tokens/1`** is a closed object: `schema` (`const` `"board-tokens/1"`), `tones`, `textRoles` and `states`, each
  an array of `{name, title, …}` objects, a tone with `light` and `dark` (`^#[0-9a-f]{6}$`), every field required and
  each object closed. Each name is an `enum` of the major's names, the same lists as `board-elements/1`'s `tone`,
  `textRole` and `state`, which a test holds equal. A rule beyond the schema:

  | Rule | A document breaks it when | The place it names |
  |---|---|---|
  | `names-once` | a tone, text role or state name of the major stands twice, or not at all | the second name, or the array that lacks one |

  A name the major does not hold is newer, not a break of the rule.
- **The tests hold** the twelve slots to `GUIDANCE.md` §1's table, light and dark; no slot in a status spectrum, as
  `palette.js` states it; each slot at least 3:1 against its theme's `surface`, as §1 says; and the names of
  `board-elements/1` equal to the document's. `palette.js` is ported into the test, not edited, and `colourSlots()`
  stays with the boards' data: which system holds which slot is the data's, and a `board-elements/1` document carries
  the tone that results.

### The documents to test against

- **Layout.** `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and
  beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON
  array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one
  address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's
  data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected
  `board-elements/1` document, under the key of the board's first data document, the one that names the board, which
  the work board units add; it holds no file yet,
  and git keeps no empty folder, so `contract/README.md` names it and the first of #8 to #11 creates it. No folder name
  under `contract/fixtures/` begins with a dot, and keys resolve under `boards/` alone.
- **Four groups.**
  - **Valid documents**, in `valid/`, which the schema and every reader accept, each written as a writer of its major
    writes it: `kind` first in every element, mark, action and placement, and no field at its default. A record entry
    is `{"file": "<name>.json", "about": "<what it holds>"}`.
  - **Invalid documents**, in `invalid/`, which every reader refuses, each recorded with the rule it breaks and the
    place it breaks it, a JSON Pointer (RFC 6901): `{"file", "keyword", "at", "about"}` for a schema keyword, the test
    passing when an error of Ajv's carries that `keyword` at that `instancePath` and every error lies at that place or
    below it; or `{"file", "rule", "at", "about"}` for a rule beyond the schema, which the schema accepts and the test's
    own check of that rule finds at that place, and nothing else. A rule's entry may also carry `"newer":
    ["<pointer>", …]`, for a document that holds, beside its break, what this major does not (an element of a kind it
    does not know, a field its kind does not take): the schema then refuses the document at or below those places and
    nowhere else, and the check of the rule still finds the one break.
  - **Newer documents**, in `newer/`, written as a later writer of the same major may write them (a kind, a field, a
    mark, an action, a placement, a tone, a text role, a state or a board kind this major does not hold), which the
    schema refuses and every reader accepts. A record entry is `{"file", "newer": ["<pointer>", …], "about"}`, the
    places of what is newer: the test passes when the schema refuses the document, every error lies at or below one of
    those places, and no rule beyond the schema is broken. The kinds a newer document invents, and the kind an invalid
    document holds beside its break, are no term of the vocabulary and are left out of the vocabulary check, which
    reads the schema and the valid documents. Without this group, a reader that refused all the schema refuses would
    refuse a newer document ([Summary, topic 2](research/README.md#2-the-json-form-of-an-element-1)).
  - **The fixture boards' index**, `contract/fixtures/boards/index.json`: valid, and each document it names stands under
    `boards/` at its key with its revision. Each board it names has its expected `board-elements/1` document, at the
    key of its first data document under `expected/`, held as a valid document is: it passes its schema, breaks no
    rule beyond it and is written as a writer writes. A board with more than one data document has one expected
    document, since it is one board.
- **Coverage.** What the documents show, every reader is held to; what they do not show one by one, the schemas' test
  holds as each schema states it: each form closed, each type one type, and each reference, requirement, bound, named
  value, pattern and default against the lists of this plan. Each item below names the case that holds it.
  - Every one of the 38 terms in at least one valid `board-elements/1` document (the 31 kinds as elements, the 7 marks
    as marks); every shared field, every action and every board kind at least once; every placement, the column by a
    Group that leaves `place` out, since a writer never writes a default; and every field of every form of the three
    schemas, each kind of element and of mark, an action, a placement, a part, a slot, a step, a side of a
    DualStatePill, an inspector entry, a repository, a board, a data document, a tone, a text role and a state among
    them, written in a valid document of its schema, the column placement's `kind` alone excepted, so that each field
    reaches the readers' round trip (case 5 of [`fixtures.test.js`](#fixturestestjs)).
  - Each refusing keyword of the core that a schema uses (`type`, `required`, `additionalProperties`,
    `unevaluatedProperties`, `enum`, `const`, `discriminator`, `pattern`, `maxLength`, `minimum`, `minItems`) refused
    at least once among its invalid and newer documents (case 6).
  - Each kind of requirement the rule for versions names a reader refuses, by an invalid document: a missing key; a
    field of the wrong type, and a number that is not whole; a stamp of the wrong form; an address of the wrong form,
    a link's, a board's key and a file's path among them; a list of Tabs and one of Legends that holds a Card; and a
    key that holds white space outside ASCII, a no-break space and U+FEFF (cases 3 and 10: each refused as its record
    says, and each in the list of files).
  - Each branch of each rule beyond the schemas broken by an invalid document, at the place the branch names
    ([The `board-elements/1` schema](#the-board-elements1-schema); cases 3 and 10).
  - Each file of the three folders of documents, documents and records alike, with the SHA-256 of its bytes, in the
    list of case 10 of `fixtures.test.js`, so that a document taken out with its record entry, or changed, fails a case
    until the list changes with it.
  - Each required field, bound, named value, reference, pattern, default, type and closed form of the three schemas
    held by the schemas' test against the lists of this plan (cases 7 to 10 of [`schema.test.js`](#schematestjs)), so
    that a requirement dropped, a bound loosened, a reference loosened to a bare type or a default moved fails a case
    where no document shows it.
- **Made-up names.** The documents' owners, repositories, keys and file URLs are made up and name no real private
  repository: `example-owner`, `.example-boards`, `example-repo`, `file:///home/example/…`. Their text words around the
  names of the committed-text rule like every committed file.

### The rule for versions

- **A document names its schema**, `"schema": "<name>/<major>"`. The contract has no version line: a schema's major is
  its version, and each module's release says which majors it reads and writes
  ([§6.1](../architecture.md#61-the-contract-contract)).
- **A writer** writes only what its major's schema states, `kind` first in every element, mark, action and placement,
  and leaves out every field at its default.
- **A reader** accepts its major and refuses a document of another schema or another major whole. Within its major it
  ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a
  state, or another value of a field that takes one of a set of names (a Box's `corners`, a Line's `heads`, a step's
  `status`), that it does not know; hands off a board of a kind it does not know in the index, and draws a
  `board-elements/1` document of a board kind it does not know as it draws any other; and draws an element of a kind
  it does not know as the boards' one-line fallback, "This part could not be drawn from the board's data; the rest of
  the board is unaffected." (`GUIDANCE.md:300`), keeping the rest of the document; of such an element the rules read
  its kind and its key alone, and of every element only the fields its kind takes
  ([An element of a kind the reader does not know](#the-board-elements1-schema)). It refuses a document that breaks a
  rule beyond the schema, or a requirement the schema states of what the reader knows (a missing key, a field of the
  wrong type, a number that is not whole among them, a stamp or an address of the wrong form, a list of Tabs or of
  Legends that holds another kind). It ignores `at` and `size` on a child of a Group whose placement it does not
  know. The newer documents are the cases of the first half and the invalid documents those of the second: this
  unit's tests hold what the schemas and the rules say of each, and the readers of #6 and #15 are held to them in their
  own tests.
- **Growth within a major is additive** ([§9](../architecture.md#9-extension-and-stability)): an optional field, a mark,
  an action, a placement, a tone, a text role, a state, a value of a field that takes one of a set of names or a board
  kind, and a kind once its term is in `ui.md`, each of which an older reader ignores, takes the default for, hands off
  or draws as the fallback. A writer that adds a kind or a field names a key that stands only inside it from inside it
  alone, so that an older reader, which reads neither, finds every key the rules look for. An incompatible change (a
  field removed, renamed or made required, a meaning changed) is a new major: a new file,
  `contract/schema/<name>/2.schema.json`, beside the first, whose documents stay until no module reads that major.
- **While the contract is Experimental**, through the first releases, an incompatible change is made under the same
  major instead, in one commit with both languages' types, the documents of `contract/fixtures/` and each fixture board's
  expected `board-elements/1` document ([§9](../architecture.md#9-extension-and-stability)). It graduates once the Compose
  applications have drawn every kind on the organization's own boards, and binds as Stable Core from the `1.0.0` of
  modules 1 and 2.
- **One contract, four lines.** A change to the contract lands in one commit with every module that reads or writes it,
  and moves the version of each module whose consumer would see a difference.

### The kinds held to the vocabulary

([§8.2](../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd))

- **What it reads.** Two files. A verbatim copy committed at `contract/vocabulary/ui.md`, with a record beside it,
  `contract/vocabulary/source.json`, of where it was copied from: `SpartanLaboratories/SpartanUI`,
  `docs/nomenclature/ui.md`, commit `721762d9d63ef8e3af59831b3da5c09042fc002f`, and its SHA-256,
  `66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c`, read on every machine. And `ui.md` from a
  checkout of SpartanUI beside the repository's checkout, when one stands there: the folder `SpartanUI` in the
  repository's parent folder, the variable `SPARTAN_CHECKOUT_SPARTANUI` overriding where that checkout is, as the
  organization reads another repository's file
  ([R-1010](https://github.com/SpartanLaboratories/.github/blob/main/Structure.md#the-checker)) and its finding tool's
  `lists.js` finds `ui.md`. Continuous integration has no sibling checkout and reads the copy alone. A verbatim copy
  draws no find from the commit scan.
- **What it checks.** The terms are the bold first cells of `ui.md`'s table rows, indented or not
  (`^\s*\|\s*\*\*([A-Za-z]+)\*\*\s*\|`, over lines split at `\r?\n`, so that a sibling checked out with CRLF reads the
  same), 38 at that commit. On every machine, in the gating set: every kind of the contract (the `const` of each
  element and mark definition of `board-elements/1`, and each kind a valid document uses) is a term of the pinned
  copy; every term of the copy is a kind of the contract; and the copy's bytes have the recorded SHA-256, so that the
  copy stays verbatim. So a machine with a SpartanUI checkout beside this one fails, as continuous integration does,
  a kind whose term the copy lacks. Where that checkout stands, the integration set also holds every kind of the
  contract to its `ui.md`, which shows a term renamed or removed in SpartanUI before the copy is refreshed. Where the
  variable names a folder that holds no `docs/nomenclature/ui.md`, that case fails, naming the folder; where the
  variable names none and no checkout stands beside this one, it is skipped, its reason naming the place it looked. A
  kind is added to the contract only after its term is in `ui.md` (`ui.md:37-39`): when the contract takes a new term,
  the copy and its record are refreshed by hand in the same change, as `contract/README.md` says.
- **Line endings.** `.gitattributes` checks every text file out with LF, on Windows too, so the copy's bytes, and each
  fixture board's, are the same on every system the tests run on.

### The tests

- **Set: gating**, for every test of the contract but one: as the repository foundation holds the package's own files
  in gating, these hold the files every later unit is tested against, so that a broken schema or document fails the
  set that validates a change before it is integrated
  ([R-12](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md)).
  **Set: integration**, for the one case that reads a SpartanUI checkout beside this one: it reads another
  repository's working tree, a boundary of this one, which R-12's integration set holds, so the gating set's verdict
  never depends on what stands outside the repository.
- **Paths.** A test of the contract's files sits in `dashboards-js/test/<set>/contract/`, at the path of the folder it
  tests below `contract/`: `test/gating/contract/schema.test.js` (`contract/schema/`), `tokens.test.js`
  (`contract/tokens/`), `fixtures.test.js` (`contract/fixtures/`) and `vocabulary.test.js` (`contract/vocabulary/`),
  and `test/integration/contract/vocabulary.test.js` (`contract/vocabulary/`, against a SpartanUI checkout). What they
  share (reading a file of the contract, one way to build the validator, the core's keywords, the folders' records,
  the checks of the rules beyond the schemas, the defaults the schemas state, the check of a writer's form and the
  terms of a vocabulary file) sits in `test/gating/contract/support.js`, beside the gating tests, named without
  `.test`, so that no set runs it as a test; the integration set's test imports it from there. Each reaches the
  contract by `new URL("../../../../contract/…", import.meta.url)` from its own place. The type check covers them all.
  `CONTRIBUTING.md` gains the path rule. `test/integration/` loses its `.gitkeep`, since it holds a test now.
- **What stays as it is.** The gating test of the manifest already holds Ajv's pin to one release; the test of
  `test/`'s layout already allows a folder inside a set's folder; the six scripts' quoted globs already reach
  `test/gating/contract/` and `test/integration/contract/`.
- **Each case is seen failing once**, by one planted change ([Test plan](#test-plan)).

### The README, `contract/README.md` and the CHANGELOG

- **`README.md`** ([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-readme)):
  the change adds a dependency, a build step before the tests and the contract's content, so the README changes in the
  same change: its status, its commands (`npm ci` first), its line on `contract/` in Documentation, and its line on
  continuous integration. It describes only what exists.
- **`contract/README.md`** is rewritten for what lands, in full ([File-by-file changes](#contractreadmemd)).
- **`CONTRIBUTING.md`**: the coding rule on tests, the line on the package's development dependencies, the path rule for
  the contract's tests, the commands table and the section on continuous integration.
- **`CHANGELOG.md`**: one bullet under `## [Unreleased]`, `### Added`. No version moves, so the entry stays there.
- **The state boards** under `docs/dashboards/` say that the test sets run with nothing installed. They are made by the
  dashboards skill and refreshed by the repository's process at the landing; this change edits none of them.

### The repository foundation's first runs

The repository foundation's [`consequences.md`](../4-repository-foundation/consequences.md) left its acceptance item 3
and its assumptions P2, P4, P5 and P6 to the workflow's first runs. Those runs passed on pull request 37 and on `main`
after its merge ([Current state](#current-state)), so this change records the outcome there in the two forms a landed
document takes ([R-138](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/planning-documents.md#a-fix-to-an-earlier-plans-work)):
a closed mark, with its link, on the follow-up the runs close (its section 6), and a note of what the runs made no
longer current, with its link (its section 8): the four assumptions that read "to be confirmed", and the "Not shown
yet" of its `final-implementation.md`'s acceptance item 3, which links to section 6. The landed text stays as it was
written, as the record of what was known then, and nothing else in that folder changes. The text is in
[File-by-file changes](#4-repository-foundationconsequencesmd).

### Error handling and logging

The unit has no code that runs in production, so it logs nothing
([R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md) names no event for tests) and
returns no `Result` ([R-29](https://github.com/SpartanLaboratories/.github/blob/main/design/error-handling/README.md)
applies to the code that reads the documents, #6 and #15). Its tests' failure paths are designed all the same: a helper
that checks a document returns a list of problems, each with its rule and its place, and an empty list for a document
that breaks nothing; a helper throws only on a programming error or a defect of the tree, such as a file it cannot read
or parse, with Node's own error; each assertion's message names the file, the rule or keyword, the place and what was
found ([File-by-file changes](#the-tests-helper-module)).

### Public surface

([R-132](https://github.com/SpartanLaboratories/.github/blob/main/design/architecture/api.md))

The contract is the surface: the three schemas, the layout and the token sets, each closed, as the design's
[§9](../architecture.md#9-extension-and-stability) has them, and each Experimental through the first releases. It grows
additively ([The rule for versions](#the-rule-for-versions)). The package gains no entry point and stays private; its
tests and their helper are no surface.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `S1` | The validator | Ajv pinned for the tests, installed before the test sets in both runs, and the rules on installs revised | `work` | pin: Ajv 8.20.0, the manifest and the lock file together; ci: the install before the test sets in both runs, and the workflow's comments; rules: the coding rule on tests, the commands and the lines on installs |
| `S2` | The schemas | The three schemas of the contract, valid 2020-12 that compiles strictly, with the layout's key rule and each field's default | `work` | elements: board-elements/1; index: board-index/1 and the key rule; tokens-schema: board-tokens/1; support: the tests' helper module; schema-test: the schemas' test |
| `S3` | The token sets and the palette | The boards' tones, text roles and states as one document, held to the colour coding | `work` | tokens: contract/tokens/tokens.json; tokens-test: the tokens' test |
| `S4` | The documents to test against | Valid, invalid and newer documents for each schema, and the fixture boards' empty index, each held to its record | `work` | elements-docs: the board-elements/1 documents and records; index-docs: the board-index/1 documents and records; tokens-docs: the board-tokens/1 documents and records; boards: the fixture boards' index; fixtures-test: the documents' test |
| `S5` | The vocabulary check | Every kind of the contract a term of SpartanUI's vocabulary, and every term a kind | `work` | copy: the pinned copy of ui.md and its record; vocabulary-test: the vocabulary's tests, in the gating set and the integration set |
| `S6` | The documents | The contract's README, the README, the contributing guide's path rule, the CHANGELOG and the foundation's first runs recorded | `work` | contract-readme: contract/README.md; readme: README.md; contributing: the path rule in CONTRIBUTING.md; changelog: CHANGELOG.md; foundation: the foundation's consequences.md |
| `S7` | The checks | From a clean copy the install, the test sets and the type check pass, each case is seen failing once, and the scans and links are clean | `check` | clean-copy: npm ci, npm test and npm run typecheck from a clean copy; failing: each case seen failing once; scan: the commit scan and the word search; links: every relative and outside link checked |

#### S1 — The validator

Rows: `fixtures`, `documents`

- `pin`: in `dashboards-js/`, with no `node_modules` present, `npm install --save-exact --save-dev ajv@8.20.0`. It writes
  `"ajv": "8.20.0"` into `devDependencies` and the five packages into the lock file, as `CONTRIBUTING.md`'s section on
  the lock file moves any pin ([The package's manifest and lock file](#the-packages-manifest-and-lock-file)).
- `ci`: `.github/workflows/ci.yml` as [The workflow](#the-workflow) gives it.
- `rules`: the lines of `CONTRIBUTING.md` and `README.md` on installs, as their sections below give them: the coding
  rule on tests, the line on development dependencies, the commands table, the section on continuous integration, the
  README's commands and its line on continuous integration.

S1 lands before any test that imports the validator: after it, `npm ci` and then `npm test` pass with the three gating
tests the tree already has, in both runs.

#### S2 — The schemas

Rows: `element-schema`, `index-schema`, `store-layout`, `versions`

- `elements`: `contract/schema/board-elements/1.schema.json`.
- `index`: `contract/schema/board-index/1.schema.json`, with the key's pattern and `maxLength`.
- `tokens-schema`: `contract/schema/board-tokens/1.schema.json`.
- `support`: `dashboards-js/test/gating/contract/support.js`.
- `schema-test`: `dashboards-js/test/gating/contract/schema.test.js`.

#### S3 — The token sets and the palette

Rows: `tokens`

- `tokens`: `contract/tokens/tokens.json`.
- `tokens-test`: `dashboards-js/test/gating/contract/tokens.test.js`.

#### S4 — The documents to test against

Rows: `fixtures`, `versions`, `store-layout`

- `elements-docs`, `index-docs`, `tokens-docs`: the folders `valid/`, `invalid/` and `newer/` of each schema under
  `contract/fixtures/`, and their records.
- `boards`: `contract/fixtures/boards/index.json`.
- `fixtures-test`: `dashboards-js/test/gating/contract/fixtures.test.js`.

#### S5 — The vocabulary check

Rows: `vocabulary-check`

- `copy`: `contract/vocabulary/ui.md`, a byte-for-byte copy of SpartanUI's `docs/nomenclature/ui.md` at
  `721762d9d63ef8e3af59831b3da5c09042fc002f`, and `contract/vocabulary/source.json`. Before it is written, the copy's
  SHA-256 is computed and compared with the one recorded here.
- `vocabulary-test`: `dashboards-js/test/gating/contract/vocabulary.test.js` and
  `dashboards-js/test/integration/contract/vocabulary.test.js`, with `dashboards-js/test/integration/.gitkeep` taken
  out.

#### S6 — The documents

Rows: `documents`, `versions`

- `contract-readme`: [`contract/README.md`](#contractreadmemd).
- `readme`: the README's status and its line on `contract/` ([`README.md`](#readmemd)); its lines on installs came
  with S1.
- `contributing`: the path rule for the contract's tests ([`CONTRIBUTING.md`](#contributingmd)); the rest came with S1.
- `changelog`: [`CHANGELOG.md`](#changelogmd).
- `foundation`: the repository foundation's [`consequences.md`](#4-repository-foundationconsequencesmd): the record of
  its first runs, a documents-only part of this change.

The documents come after the files they describe, so that every path and name in them is the one the tree has.

#### S7 — The checks

Rows: none

- `clean-copy`: a copy of the tree as the change commits it, into an empty folder outside the checkout: the files that
  `git ls-files --cached --others --exclude-standard` lists from the repository's root, so that no ignored file and no
  `node_modules` comes with it. In the copy's `dashboards-js/`: `npm ci` installs nine packages from the lock file;
  `npm test` passes, the gating set running the foundation's fifteen cases and the contract's, and the integration set
  its one case, skipped with its reason where no SpartanUI checkout stands beside the copy and
  `SPARTAN_CHECKOUT_SPARTANUI` is not set; each `npm run test:<set>`
  passes; `npm run typecheck` exits 0, and `npm run typecheck -- --listFilesOnly` lists the five files of
  `test/gating/contract/` and `test/integration/contract/vocabulary.test.js` among its inputs. Then
  `npm run test:integration` with `SPARTAN_CHECKOUT_SPARTANUI` naming a SpartanUI checkout at
  `721762d9d63ef8e3af59831b3da5c09042fc002f` runs that case and passes, and with the variable naming an empty folder
  fails it, naming that folder. This runs on the Node of the machine that
  builds the change; the runs on 22.12.0 are continuous integration's.
- `failing`: each case of the five test files is seen failing once, by the change the [Test plan](#each-case-seen-failing-once)
  gives it, and passing again once the change is undone. None of these changes is committed.
- `scan`: the commit scan over every file the unit writes, with every list (`internal-names`, `vocabulary`, `boards`,
  `ui`), finds nothing; and a word search of those files, case ignored, for each name that the architecture's
  [section 6](../architecture.md#6-system-inventory) introduces in its first paragraph and
  [§8.8](../architecture.md#88-the-organizations-rules) lists for `boards.md`, each also in its plural and possessive
  forms, and for the word that paragraph uses for the person in front of an application, finds none, save the issue
  board's Row id `store-layout`, the board's own identifier, in code form, in this plan alone: in its stages' `Rows:`
  lines and where it states this exception. The pinned copy of `ui.md` is among the files searched and scanned: at its
  commit it holds none of the names and draws no find.
- `links`: every relative link in the files the unit writes resolves, anchors included: the files of
  [File-by-file changes](#file-by-file-changes), this plan, `consequences.md`, `final-implementation.md` and the plans
  under `superseded/`. An outside link among them to this repository's own pages answers. One into another of the
  organization's repositories resolves in a checkout of that repository's `main`: the file it names is there, and the
  heading where it names one; one to the repository alone needs the checkout. One to another site answers where the
  machine that builds the change can request it, and a site that machine cannot reach is named in
  `final-implementation.md`, its links unrequested ([`consequences.md`, Known gaps](consequences.md#7-known-gaps)). An
  address in code, such as a schema's `$id` or a test's example, is no link.

S7 passes when these four pass. The workflow's two runs on the change's pull request then pass as well, each installing
before its test sets: they are the proof of P1 and of acceptance 6.

## File-by-file changes

Every file under `contract/schema/`, `contract/tokens/`, `contract/fixtures/` and `contract/vocabulary/`, and every
file under `dashboards-js/test/gating/contract/` and `dashboards-js/test/integration/contract/`, is new.
`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `contract/README.md`, `dashboards-js/package.json`,
`dashboards-js/package-lock.json`, `.github/workflows/ci.yml` and the repository foundation's `consequences.md` change,
and `dashboards-js/test/integration/.gitkeep` is taken out. Every JSON file is UTF-8 with no byte order mark, LF
endings and a final newline, indented by two spaces, as `.editorconfig` has it; a character that a document holds to
be seen, such as a no-break space in a key, is written as its `\u` escape.

### The package's manifest and lock file

`dashboards-js/package.json`: `devDependencies` gains one entry, in the alphabetical order npm writes:

```json
  "devDependencies": {
    "@types/node": "22.20.8",
    "ajv": "8.20.0",
    "typescript": "7.1.2"
  }
```

Nothing else in the manifest changes: no `dependencies`, no new script, `typecheck` still `tsc -p .`.

`dashboards-js/package-lock.json`: written by the install of S1 from a tree with no `node_modules`, the manifest and the
lock file together. It gains the entries `node_modules/ajv` (8.20.0, `"dev": true`), `node_modules/fast-deep-equal`
(3.1.3), `node_modules/fast-uri` (3.1.9), `node_modules/json-schema-traverse` (1.0.0) and
`node_modules/require-from-string` (2.0.2), each with its `resolved` and `integrity`, and keeps `typescript` 7.1.2 with
its 21 compiler entries, each with its `os` and `cpu`, which the lock file's gating test holds. The four are ranges in
Ajv's own manifest; if the install resolves another version of one of them than these, which it resolved on
2026-12-20, the lock file records what it resolved, and the record of the build names it.

### The workflow

`.github/workflows/ci.yml`. The steps of the job, after `actions/setup-node`, become:

```yaml
      # Node is the floor itself, so a call to an API of a later 22.x release fails here. Nothing is cached: each run
      # installs nine packages from the lock file in seconds (the checker and its compiler for the run's system, the
      # Node type definitions and theirs, the JSON Schema validator and its four). setup-node caches npm's downloads by
      # itself once the package.json at the repository's root, the only one it reads for this, names npm under
      # devEngines.packageManager or packageManager; dashboards-js/package.json does not count.
      # package-manager-cache is false so that it never does, should such a file come, and no run depends on a
      # cache's state. No step caches node_modules either: carried from one system to another, it would bring the
      # wrong compiler.
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with:
          node-version: "22.12.0"
          package-manager-cache: false
      # The install comes first in both runs: the contract's tests import the JSON Schema validator, the one package a
      # test may import, and npm ci installs it from the lock file. If the install fails, the test sets do not run and
      # the run fails.
      - name: Install
        id: install
        run: npm ci
      - name: Test sets
        run: npm test
      # The type check runs whatever the tests' outcome, so a failing test and a type error both report, and only after
      # an install that succeeded.
      - name: Type check
        if: ${{ !cancelled() && matrix.typecheck && steps.install.outcome == 'success' }}
        run: npm run typecheck
```

- The `Install` step keeps `id: install` and has no condition of its own; the `Test sets` step keeps no condition; the
  `Type check` step keeps its condition, word for word.
- The comment above `actions/setup-node` changes only in its sentence on what each run installs; the comments above the
  install and the type check are reworded because each described the install's old place.
- The two runs' names, the triggers, the matrix (with `typecheck` on Windows alone), `concurrency`, `permissions`, the
  pinned actions, `persist-credentials: false`, `timeout-minutes`, the opening comment and the comment above the
  matrix are unchanged. The opening comment's sentence on the step that runs the test sets stays true: it has no
  condition. So does the matrix comment's, that the Windows run's install proves that the committed lock file installs
  the compiler; the Linux run's install now proves the same for Linux.

### `contract/schema/board-elements/1.schema.json`

The root:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://spartanlaboratories.github.io/.dashboards/contract/schema/board-elements/1.schema.json",
  "title": "board-elements/1",
  "description": "<the paragraph below>",
  "type": "object",
  "properties": {
    "schema": { "const": "board-elements/1" },
    "kind": { "enum": ["plan-board", "work-board", "org-work-board"] },
    "title": { "type": "string" },
    "header": { "$ref": "#/$defs/children" },
    "tabs": { "type": "array", "items": { "$ref": "#/$defs/Tab" } },
    "inspector": { "type": "array", "items": { "$ref": "#/$defs/inspectorEntry" } },
    "legends": { "type": "array", "items": { "$ref": "#/$defs/Legend" } },
    "footer": { "$ref": "#/$defs/children" }
  },
  "required": ["schema", "kind", "title"],
  "additionalProperties": false,
  "$defs": { "…": "below" }
}
```

The `description`, one paragraph: "One board as elements of SpartanUI's vocabulary, with no look. A writer of this
major writes only what this schema states, 'kind' first in every element, mark, action and placement, and every field
at its default left out. A reader accepts this major and refuses any other. It ignores a field, a mark, an action or a
placement it does not know, a field that an element's kind does not take among them, and the at and size of a child
of a Group whose placement it does not know; takes the default for a tone, a text role, a state or another named
value it does not know; draws a board of a kind it does not know as any other; and draws an element of a kind it does
not know as one line, 'This part could not be drawn from the board's data; the rest of the board is unaffected.',
reading of it its kind and its key alone and keeping the rest of the document. It refuses a document that breaks a
rule of contract/README.md that this schema cannot state. The contract's README states the rule for versions in
full."

`$defs`, each entry with a `title` and, where its meaning is not its name, a `description`:

- **Forms.**
  - `elementKey`: `{"type": "string", "pattern": "^\\S+$"}`.
  - `selectionKey`: `{"type": "string", "pattern": "\\S"}`.
  - `documentKey`: `{"type": "string", "pattern": "<the key's pattern>", "maxLength": 160}`, as
    [The layout under one address](#the-layout-under-one-address) writes it.
  - `stamp`: `{"type": "string", "pattern": "^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$"}`.
  - `tone`: `{"enum": [the 43 tone names, in the token document's order]}`; `textRole`: `{"enum": ["title", "heading",
    "body", "label", "caption", "figure", "code"]}`; `state`: `{"enum": ["planned", "live"]}`.
  - `point`: `{"type": "object", "properties": {"x": {"type": "integer", "minimum": 0}, "y": {…the same…}},
    "required": ["x", "y"], "additionalProperties": false}`; `extent`: the same with `width` and `height`, `minimum` 1.
  - `part`: `{"type": "object", "properties": {"key": {"$ref": "#/$defs/elementKey"}, "value": {"type": "integer",
    "minimum": 0}, "text": {"type": "string"}, "tone": {"$ref": "#/$defs/tone"}}, "required": ["key", "value"],
    "additionalProperties": false}`; `slot`: `key`, `text`, `tone`, `key` required; `step`: `key`, `text`, `status`
    (`{"enum": ["done", "current", "todo"], "default": "todo"}`), `key` required; `pillSide`: `text` and `glyph`, each
    `{"type": "string"}`, and `tone`, `text` required; each closed by `additionalProperties: false`.
  - `inspectorEntry`: `{"type": "object", "properties": {"subject": {"$ref": "#/$defs/selectionKey"}, "text":
    {"type": "string"}, "children": {"$ref": "#/$defs/children"}}, "required": ["subject"], "additionalProperties":
    false}`.
  - `children`: `{"type": "array", "items": {"$ref": "#/$defs/element"}}`.
- **`common`**: `{"type": "object", "properties": {"key": {"$ref": "#/$defs/elementKey"}, "tone": {"$ref":
  "#/$defs/tone", "default": "neutral"}, "state": {"$ref": "#/$defs/state", "default": "live"}, "subject": {"$ref":
  "#/$defs/selectionKey"}, "at": {"$ref": "#/$defs/point"}, "size": {"$ref": "#/$defs/extent"}, "marks": {"type":
  "array", "items": {"$ref": "#/$defs/mark"}}, "action": {"$ref": "#/$defs/action"}}, "required": ["key"]}`. Its `at`
  has the `description` "Its place on a canvas: on a child of a Group placed as a canvas, and on no other element (rule
  canvas-place). A reader ignores it on a child of a Group whose placement it does not know.", and its `size` "Its
  size on a canvas, on such a child alone (rule canvas-place); a reader ignores it where it ignores at. Left out, it is
  the element's own measure."
- **`element`**: the union over the 31 kinds, in `ui.md`'s order: Box, Text, Image, Line, Group, Panel, Card, TextBoard,
  Cell, Row, Orbit, Tab, Disclosure, Tile, CodeBlock, Label, Pill, Chip, Badge, Tag, CodeLabel, DualStatePill, Bar,
  ShareBar, SlotBar, StatBar, StepBar, Timeline, Legend, Switch, Button.
- **One definition per kind**, named by its term, of the form of [the schema's layout](#the-board-elements1-schema),
  with the fields of [the kinds' table](#the-board-elements1-schema): `text`, a Tile's `figure` and a Pill's `glyph` as
  `{"type": "string"}` (`ui.md` makes a glyph Text), `time` as
  `{"$ref": "#/$defs/stamp"}`, `children`, `offChildren` and `onChildren` as `{"$ref": "#/$defs/children"}`, `place`
  as `{"$ref": "#/$defs/placement", "default": {"kind": "column"}}`, `role` as `{"$ref": "#/$defs/textRole",
  "default": "body"}`, booleans as `{"type": "boolean", "default": false}` (`curved`, `background`, `scroll`, `open`,
  `on`), `corners` and `heads` as `enum`s with their `default`, `points` as `{"type": "array", "items": {"$ref":
  "#/$defs/point"}, "minItems": 2}`, `parts` and `steps` with `minItems` 1, `max`, `total` with `minimum` 1 and `value`
  with `minimum` 0. Each kind's `required` holds `kind` and the fields marked † in its row.
- **`mark`**: the union over `Ring`, `Pulse`, `RingPulse`, `FillPulse`, `FullPulse`, `Arrow` and `Tracer`, one
  definition each named by its term, `{"type": "object", "properties": {"kind": {"const": "Ring"}, "tone": {"$ref":
  "#/$defs/tone"}}, "required": ["kind"], "additionalProperties": false}`; `Arrow` adds `to` (`elementKey`), required;
  `Tracer` adds `to` and `text`, both required.
- **`action`**: the union over `action-select` (`keys`: `{"type": "array", "items": {"$ref": "#/$defs/selectionKey"},
  "minItems": 1}`), `action-showTab`, `action-toggle` (`target`: `elementKey`), `action-setSwitch` (`target`, and `on`,
  a boolean), `action-openBoard` (`board`: `documentKey`), `action-openLink` (`href`: `{"type": "string", "pattern":
  "^https?://\\S+$"}`) and `action-openFile` (`path`: `{"type": "string", "pattern": "<the path's pattern>"}`), each
  with its `kind` `const` (`"select"`, `"showTab"`, …) and every field required, closed.
- **`placement`**: the union over `placement-column`, `placement-wrap`, `placement-grid` (`columns`) and
  `placement-canvas` (`width`, `height`), each with its `kind` `const` and closed.

### `contract/schema/board-index/1.schema.json`

The root has the `$schema`, the `$id`
`https://spartanlaboratories.github.io/.dashboards/contract/schema/board-index/1.schema.json`, the `title`
`board-index/1`, and a `description`: "The boards of a set of checkouts, and where each of their data documents stands
under the address of this index. A reader resolves each key against the index's own address, which ends in '/', and
never makes or parses a key. A writer leaves out a field at its default. A reader accepts this major and refuses any
other; it ignores a field it does not know and hands off a board of a kind it does not know. It refuses an index that
names one data document's key or one repository twice." Then `type` `object`, `properties` `schema` (`const`) and
`repositories` (`{"type": "array", "items": {"$ref": "#/$defs/repository"}}`), `required` both,
`additionalProperties: false`.

`$defs`: `owner`, `name`, `documentKey` (the same as `board-elements/1`'s), `revision` (`{"type": "string", "pattern":
"^[0-9a-f]{64}$"}`), `fileUrl` (`{"type": "string", "pattern": "^file://"}`), `repository`, `board` and `document`,
each object as [The `board-index/1` schema](#the-board-index1-schema) gives it, with `type: "object"` and
`additionalProperties: false`, the board's `live` as `{"type": "boolean", "default": false}`.

### `contract/schema/board-tokens/1.schema.json`

The root has the `$schema`, the `$id`
`https://spartanlaboratories.github.io/.dashboards/contract/schema/board-tokens/1.schema.json`, the `title`
`board-tokens/1`, and a `description`: "The boards' tones, each with its colour in the light and the dark theme, their
text roles and their states. The names are promised by this major; the values follow the boards' colour coding and are
not. A reader accepts this major, ignores a name or a field it does not know, and refuses a document that lacks a name
of this major or holds one twice." Then `type` `object`, `properties` `schema` (`const`), `tones`, `textRoles` and
`states`, each array `{"type": "array", "items": {"$ref": "#/$defs/<entry>"}}`, all four `required`,
`additionalProperties: false`. It states no default.

`$defs`: `colour` (`{"type": "string", "pattern": "^#[0-9a-f]{6}$"}`), `title` (`{"type": "string", "pattern":
"\\S"}`), `toneName`, `textRoleName` and `stateName` (each an `enum`, the same lists as `board-elements/1`'s `tone`,
`textRole` and `state`), `tone` (`name`, `title`, `light`, `dark`, all required), `textRole` and `state` (`name`,
`title`, both required), each with `type: "object"` and `additionalProperties: false`.

### `contract/tokens/tokens.json`

`{"schema": "board-tokens/1", "tones": […], "textRoles": […], "states": […]}`, the tones in this order, each
`{"name", "title", "light", "dark"}`:

| Name | Title | Light | Dark | From |
|---|---|---|---|---|
| `system-1` | blue | `#2a78d6` | `#3987e5` | `GUIDANCE.md` §1's table |
| `system-2` | purple | `#653184` | `#8a44d8` | the same |
| `system-3` | teal | `#0d7680` | `#1f8089` | the same |
| `system-4` | indigo | `#1d2660` | `#b4bef5` | the same |
| `system-5` | orchid | `#9656aa` | `#a86fb8` | the same |
| `system-6` | sky | `#1a9ec7` | `#31b5f4` | the same |
| `system-7` | harbour | `#203d4b` | `#9ae2f4` | the same |
| `system-8` | violet | `#7700c7` | `#c790d0` | the same |
| `system-9` | lagoon | `#008a81` | `#11978e` | the same |
| `system-10` | cobalt | `#7780f8` | `#245eff` | the same |
| `system-11` | iris | `#271ea9` | `#8365bd` | the same |
| `system-12` | fjord | `#09534e` | `#00c7ba` | the same |
| `plain` | plain ink | `#0e1420` | `#eef1f6` | `--ink` |
| `neutral` | neutral | `#7d879a` | `#8a93a5` | `--muted` |
| `strong-neutral` | strong neutral | `#4a5468` | `#b8c0ce` | `--ink-2` |
| `good` | good | `#0ca30c` | `#0ca30c` | `--good` |
| `warning` | warning | `#fab219` | `#fab219` | `--warning` |
| `serious` | serious | `#ec835a` | `#ec835a` | `--serious` |
| `critical` | critical | `#d03b3b` | `#d03b3b` | `--critical` |
| `accent` | accent | `#6d47e0` | `#a58bff` | `--accent` |
| `work-planning-a` | planning, first end | `#5596de` | `#3a7fd0` | `--wk-planning-a` |
| `work-planning-b` | planning, second end | `#1d5cab` | `#80b6f0` | `--wk-planning-b` |
| `work-build-a` | build, first end | `#1f9294` | `#1a8a8c` | `--wk-build-a` |
| `work-build-b` | build, second end | `#0c5c61` | `#4cc4c2` | `--wk-build-b` |
| `work-checking-a` | checking, first end | `#b67ad0` | `#a35cbd` | `--wk-checking-a` |
| `work-checking-b` | checking, second end | `#84409f` | `#d095e6` | `--wk-checking-b` |
| `work-landing-a` | landing, first end | `#2e3d99` | `#b8c4fa` | `--wk-landing-a` |
| `work-landing-b` | landing, second end | `#1d2870` | `#d4dcfd` | `--wk-landing-b` |
| `work-other-a` | other work, first end | `#9d9fa5` | `#6d7179` | `--wk-other-a`, 40 % |
| `work-other-b` | other work, second end | `#0e1420` | `#eef1f6` | `--wk-other-b`, the ink |
| `locality-repository` | this repository | `#c8c9cc` | `#464b53` | 22 % |
| `locality-organization` | this organization | `#91949a` | `#787c83` | 45 % |
| `locality-parent-organization` | the parent organization | `#555a62` | `#aeb1b7` | 70 % |
| `locality-external` | external | `#0e1420` | `#eef1f6` | the ink |
| `test-set-gating` | gating | `#ccced1` | `#42474f` | 20 % |
| `test-set-component` | component | `#abadb2` | `#60646c` | 34 % |
| `test-set-integration` | integration | `#8a8d93` | `#7e8289` | 48 % |
| `test-set-deterministic` | deterministic | `#6d7178` | `#989ca2` | 60 % |
| `test-set-e2e` | e2e | `#555a62` | `#aeb1b7` | 70 % |
| `test-set-nonfunctional` | nonfunctional | `#3e424c` | `#c3c6cc` | 80 % |
| `test-set-uat` | uat | `#0e1420` | `#eef1f6` | the ink |
| `background` | background | `#f3f5f8` | `#10141b` | `--bg` |
| `surface` | Card surface | `#fcfcfd` | `#171c25` | `--surface` |

A percentage is the share of `plain` mixed into `surface` in the same theme, by the formula of
[The token sets and the palette](#the-token-sets-and-the-palette): for n %, each sRGB channel
`(plain × n + surface × (100 − n)) / 100`, a half rounded up. The text
roles, in this order, each `{"name", "title"}`: `title` ("a board's title"), `heading` ("a Panel's, a Tab's or a Card's
heading"), `body` ("running text"), `label` ("a short text that names or states one thing"), `caption` ("the small
capitals over a fact"), `figure` ("a Tile's figure"), `code` ("code, in monospace"). The states: `planned` ("not there
yet, drawn dashed"), `live` ("there").

### `contract/fixtures/board-elements/`

**`valid/`**, each with its entry in `valid.json`:

| File | Board kind | What it holds |
|---|---|---|
| `minimal.json` | `work-board` | `schema`, `kind` and `title` alone |
| `containers.json` | `plan-board` | a header of a Chip and a Label; two Tabs; in the first, a Panel holding a Card with a Badge, a TextBoard, a CodeBlock, a Disclosure that starts open, a Group placed as a grid of three columns with a Box behind its children (`background`) holding Tiles (one holding a ShareBar), a Row of Cells and an Orbit of two tracks; in the second, a Panel holding a Group that leaves `place` out (a column), scrolls (`scroll`) and holds a Cell with text; a footer Text |
| `labels-and-controls.json` | `org-work-board` | a Group placed as a wrapping line of Text (one in the default role, others in the roles `caption`, `code` and `title`) and a CodeLabel; a Label, a Pill with its glyph, a Chip, a Tag, a DualStatePill, a Box with rounded corners, an Image; a Text holding a time; a Switch with what it shows off and on, and a Button that sets it |
| `bars-and-marks.json` | `work-board` | a Bar, a ShareBar, a SlotBar with two outcomes of five, a StatBar, a StepBar of three steps (done, current, and one that leaves `status` out, at `todo`), a Timeline; a Group placed as a canvas of 640 by 480 holding two Boxes at their places, one with a size, and a curved Line with a head at its end; every mark, each with a tone of its own: a Ring, a Pulse, a RingPulse, a FillPulse and a FullPulse, each on its own element, an Arrow from one Box to the other, and a Tracer from a Tile's figure to a Timeline's part; a SlotBar holding as many slots as its `max` and a StatBar at its `total`; two Legends, one of swatch Boxes, one of a short Line |
| `actions-and-selection.json` | `plan-board` | every action: `select` of one key and of several (a day choosing its issues), `showTab`, `toggle`, `setSwitch`, `openBoard`, `openLink`, `openFile`; elements naming a `subject`; the inspector with two entries; elements in the `planned` state; tones of each family (a system slot, a status, the accent, a kind of work, a ramp step) |

Every term stands in at least one of them; together they carry every shared field, every placement (the column by
the Group that leaves `place` out), every action, every board kind, and every field of each kind of element and of
mark and of the forms an element holds ([The documents to test against](#the-documents-to-test-against)). Each is
written as a writer writes it: `kind` first in every element, mark, action and placement, and no field at its default,
a tone of a mark, a part, a slot or a side among them, which differs from the tone of the element that holds it.

What makes the fields whole: in `containers.json`, `"background": true` on the Group `overview-tiles`, after its
`key`, and `"scroll": true` on the Group `consequences-column`, after its `key`; in `bars-and-marks.json`, a `tone` as
the last field of the Pulse (`"warning"`), the RingPulse (`"good"`), the FillPulse (`"accent"`), the Tracer
(`"system-1"`) and the Arrow (`"strong-neutral"`), and at the end of the first Tab's `children` the SlotBar
`{"kind": "SlotBar", "key": "slots-checks", "max": 2, "slots": [{"key": "slots-checks-1", "text": "passed", "tone": "good"}, {"key": "slots-checks-2", "text": "passed", "tone": "good"}]}`
and the StatBar `{"kind": "StatBar", "key": "stat-reviews", "value": 3, "total": 3}`. The two documents' entries in
`valid.json` name these in their `about`, as the table does.

**`invalid/`**, each with its entry in `invalid.json`:

| File | Breaks | At |
|---|---|---|
| `wrong-schema.json` | `const`: `"schema": "board-elements/2"` | `/schema` |
| `no-title.json` | `required`: no `title` | `` (the root) |
| `key-not-string.json` | `type`: a Tab's `key` is a number | `/tabs/0/key` |
| `blank-key.json` | `pattern`: a Card's `key` is `""` | `/tabs/0/children/0/key` |
| `no-kind.json` | `discriminator` (its `params.error` `"tag"`): a header element has no `kind` | `/header/0` |
| `card-without-title.json` | `required`: a Card with no `text` | `/tabs/0/children/0` |
| `stamp-with-milliseconds.json` | `pattern`: a Text's `time` is `2026-12-20T14:07:00.000Z` | `/footer/0/time` |
| `negative-value.json` | `minimum`: a ShareBar part's `value` is `-1` | `/tabs/0/children/0/parts/1/value` |
| `select-no-keys.json` | `minItems`: a `select` with no key | `/header/0/action/keys` |
| `link-not-http.json` | `pattern`: an `openLink` to `javascript:void(0)` | `/header/0/action/href` |
| `board-key-too-long.json` | `maxLength`: an `openBoard` key of 161 characters that meets the pattern | `/header/0/action/board` |
| `no-key.json` | `required`: a header Chip with no `key` | `/header/0` |
| `key-with-no-break-space.json` | `pattern`: a Chip's `key` holds a no-break space, `"header\u00a0fact"` | `/header/0/key` |
| `key-with-byte-order-mark.json` | `pattern`: a Chip's `key` holds U+FEFF, `"header\ufefffact"` | `/header/0/key` |
| `value-not-whole.json` | `type`: a StatBar's `value` is `2.5` | `/tabs/0/children/0/value` |
| `tabs-hold-a-card.json` | `const`: the top level's `tabs` hold a Card | `/tabs/0/kind` |
| `legends-hold-a-card.json` | `const`: the top level's `legends` hold a Card | `/legends/0/kind` |
| `path-climbs.json` | `pattern`: an `openFile` to `docs/../../notes.md` | `/header/0/action/path` |
| `key-twice.json` | rule `key-once` | the second key |
| `key-twice-part.json` | rule `key-once`: a header Chip's key again on a Bar's part | `/tabs/0/children/0/parts/0/key` |
| `key-twice-slot.json` | rule `key-once`: a header Chip's key again on a SlotBar's slot | `/tabs/0/children/0/slots/0/key` |
| `key-twice-step.json` | rule `key-once`: a header Chip's key again on a StepBar's step | `/tabs/0/children/0/steps/0/key` |
| `key-twice-across-lists.json` | rule `key-once`: one key in an inspector entry's Text and the footer's, the footer written first | `/footer/0/key` |
| `key-twice-own-and-child.json` | rule `key-once`: one key on a Group and its Chip, the Group's `children` written before its `key` | `/header/0/children/0/key` |
| `key-twice-on-and-off.json` | rule `key-once`: one key on a Label in a Switch's `offChildren` and one in its `onChildren`, `onChildren` written first | `/header/0/onChildren/0/key` |
| `key-twice-tabs-and-inspector.json` | rule `key-once`: one key on a Tab's Text and on an inspector entry's Text, the inspector written first | `/inspector/0/children/0/key` |
| `key-twice-inspector-and-legends.json` | rule `key-once`: one key on an inspector entry's Text and on a Legend, the Legends written first | `/legends/0/key` |
| `key-twice-legends-and-footer.json` | rule `key-once`: one key on a Legend and on the footer's Text, the footer written first | `/footer/0/key` |
| `key-twice-own-and-part.json` | rule `key-once`: one key on a header Bar and on its part, the Bar's `parts` written before its `key` | `/header/0/parts/0/key` |
| `key-twice-unknown-kind.json` | rule `key-once`: one key, `dial`, on a header element of the kind `Gauge` and on the Chip after it; newer at `/header/0` | `/header/1/key` |
| `target-missing.json` | rule `key-target`: a `toggle` names no element | the action's `target` |
| `arrow-to-part.json` | rule `key-target`: an Arrow names a Bar's part, which no element carries | `/tabs/0/children/1/marks/0/to` |
| `tracer-to-nothing.json` | rule `key-target`: a Tracer names a key that nothing carries | `/tabs/0/children/0/marks/0/to` |
| `target-in-unknown-kind.json` | rule `key-target`: a Button's `toggle` names a Disclosure held by a header element of the kind `Gauge`; newer at `/header/0` | `/header/1/action/target` |
| `target-in-unknown-field.json` | rule `key-target`: a Button's `toggle` names a Disclosure in the `children` of a header Text, a field a Text does not take; newer at `/header/0` | `/header/1/action/target` |
| `tracer-to-unknown-field.json` | rule `key-target`: a Tile's Tracer names a part in the `parts` of a Card, a field a Card does not take; newer at `/tabs/0/children/0` | `/tabs/0/children/1/marks/0/to` |
| `target-wrong-kind.json` | rule `target-kind`: a `showTab` names a Disclosure | the action's `target` |
| `toggle-wrong-kind.json` | rule `target-kind`: a `toggle` names a Tab | `/header/0/action/target` |
| `set-switch-wrong-kind.json` | rule `target-kind`: a `setSwitch` names a Disclosure | `/header/0/action/target` |
| `toggle-unknown-kind.json` | rule `target-kind`: a Button's `toggle` names `dial`, a header element of the kind `Gauge`; newer at `/header/0` | `/header/1/action/target` |
| `tab-among-others.json` | rule `tabs-together`: a Group's children hold a Tab and a Card | the Card |
| `tabs-together-header.json` | rule `tabs-together`: the header holds a Chip, a Tab and a Label; the Chip is the first element that is not a Tab | `/header/0` |
| `tabs-together-footer.json` | rule `tabs-together`: the footer holds a Tab, then a Text | `/footer/1` |
| `tabs-together-inspector.json` | rule `tabs-together`: an inspector entry's children hold a Tab, then a Label | `/inspector/0/children/1` |
| `tabs-together-off.json` | rule `tabs-together`: a Switch's `offChildren` hold a Tab, then a Label | `/header/0/offChildren/1` |
| `tabs-together-on.json` | rule `tabs-together`: a Switch's `onChildren` hold a Label, then a Tab | `/header/0/onChildren/0` |
| `tabs-together-unknown-kind.json` | rule `tabs-together`: the header holds a Tab, then an element of the kind `Gauge`; newer at `/header/1` | `/header/1` |
| `canvas-child-unplaced.json` | rule `canvas-place`: a child of a canvas Group with no `at` | the child |
| `at-off-canvas.json` | rule `canvas-place`: a Box carries `at` inside a column Group that stands on a canvas | `/tabs/0/children/0/children/0/children/0/at` |
| `size-off-canvas.json` | rule `canvas-place`: a header Box carries `size` | `/header/0/size` |
| `text-and-time.json` | rule `text-or-time`: a Text with both | the Text |
| `text-without-text-or-time.json` | rule `text-or-time`: a Text with neither | `/footer/0` |
| `stat-over-total.json` | rule `bar-bounds`: a StatBar of 9 out of 8 | its `value` |
| `slots-over-max.json` | rule `bar-bounds`: a SlotBar of 3 slots and `max` 2 | `/tabs/0/children/0/slots` |
| `subject-twice.json` | rule `subject-once` | the second entry's `subject` |

Each is a `board-elements/1` document otherwise valid, so that it breaks the one thing its record names; the records
give each place as the full JSON Pointer. A document recorded for a rule may write its fields in any order, since no
reader may depend on it; the seven of the order of keys do so on purpose. The six whose row names a place where they
are newer hold, beside the break of their rule, an element of a kind or a field this major does not hold: their record
entries carry `"newer"` with that place, the schema refuses each there and nowhere else, and the rule's check finds
the one break, reading of that element its kind and its key alone and nothing of that field
([An element of a kind the reader does not know](#the-board-elements1-schema)). Each entry's `about` says what its
row says. The value of `value-not-whole.json`'s StatBar, `2.5`, is a number that is not whole, and its `title` says
so: "A number that is not whole".

**`newer/`**, each with its entry in `newer.json`:

| File | What is newer | Newer at |
|---|---|---|
| `unknown-kind.json` | a header element of the kind `Gauge`, no term of the vocabulary, with the key `header-gauge`, a `value`, an Arrow to `gauge-needle`, a `toggle` of `gauge-details`, and as `children` the Disclosure `gauge-details` and the Box `gauge-needle` at `{x: 12, y: 4}`; after it, a Chip whose Arrow names `header-gauge`. A reader reads of the Gauge its kind and its key alone, so none of what the Gauge holds breaks a rule, and the Chip's Arrow finds it | the element |
| `unknown-element-field.json` | a Card with a field `emphasis` | the Card |
| `unknown-top-field.json` | a top-level field `theme` | `` (the root) |
| `unknown-mark.json` | a mark of the kind `Halo` | the mark |
| `unknown-action.json` | an action of the kind `copyText` | the action |
| `unknown-placement.json` | a placement of the kind `stack`, whose child carries `at` and `size`, which a reader ignores with the placement | the placement |
| `unknown-tone.json` | the tone `sunset` | the `tone` |
| `unknown-text-role.json` | the text role `display` | the `role` |
| `unknown-state.json` | the state `archived` | the `state` |
| `unknown-named-value.json` | a Box's `corners` `bevelled` | the `corners` |
| `unknown-board-kind.json` | the board kind `system-board` | `/kind` |

### `contract/fixtures/board-index/`

- **`valid/`**: `empty.json` (no repository); `every-board-kind.json` (three repositories of `example-owner`:
  `.example-boards`, whose keys take the `!`, with a `plan-board` that follows a live run; `example-repo` with a
  `work-board`; `example-org` with an `org-work-board` made of two data documents), with made-up `file:` URLs and
  64-digit revisions; `one-name-two-owners.json` (two repositories of one name, `example-repo`, under the owners
  `example-owner` and `other-owner`, each with a `work-board` of one data document: two repositories, since a
  repository is its owner and its name together).
- **`invalid/`**:

  | File | Breaks | At |
  |---|---|---|
  | `wrong-schema.json` | `const` | `/schema` |
  | `no-revision.json` | `required` | the document |
  | `upper-case-revision.json` | `pattern` | the `revision` |
  | `dot-led-repository-key.json` | `pattern`: `example-owner/.example-boards/docs/plans/board.json` | the `key` |
  | `key-too-long.json` | `maxLength`: a key of 161 characters that meets the pattern | the `key` |
  | `owner-too-long.json` | `maxLength`: an owner of 40 characters | the `owner` |
  | `no-documents.json` | `minItems`: a board with no document | the `documents` |
  | `live-not-boolean.json` | `type`: `"live": "yes"` | the `live` |
  | `relative-file.json` | `pattern`: `"file": "docs/plans/board.json"` | the `file` |
  | `key-twice.json` | rule `document-key-once` | the second `key` |
  | `key-twice-across-repositories.json` | rule `document-key-once`: a board of each of two repositories names one data document's key | `/repositories/1/boards/0/documents/0/key` |
  | `repository-twice.json` | rule `repository-once`: `Example-Owner/example-repo` after `example-owner/example-repo` | the second repository |

  Each is a `board-index/1` document otherwise valid, so that it breaks the one thing its record names, at the full
  JSON Pointer the record gives: in `repository-twice.json` the second repository's board names a data document of
  another path, so that no key stands twice.
- **`newer/`**: `unknown-board-kind.json` (a board of the kind `system-board`); `unknown-field.json` (a board with a
  field `pinned`).

### `contract/fixtures/board-tokens/`

- **`valid/`**: `other-values.json`, every name of the major with other values, since the values are not promised.
- **`invalid/`**: `wrong-schema.json` (`const`, `/schema`); `upper-case-colour.json` (`pattern`, a tone's `light`
  `#2A78D6`); `no-dark.json` (`required`, a tone); `title-not-string.json` (`type`, a tone's `title`);
  `name-twice.json` (rule `names-once`, the second `system-3`); `name-missing.json` (rule `names-once`, `/states`, which
  lacks `live`). Each is otherwise valid and holds every name of the major once, save what its record names, at the
  full JSON Pointer the record gives.
- **`newer/`**: `unknown-tone.json` (a tone `system-13`); `unknown-field.json` (a tone with a field `contrast`), each
  holding every name of the major once.

### `contract/fixtures/boards/index.json`

```json
{
  "schema": "board-index/1",
  "repositories": []
}
```

The repository work board's JavaScript unit (#8) adds the first fixture board: its data documents under their keys
beside this file, its entry here with their revisions, and its expected `board-elements/1` document under
`contract/fixtures/expected/`.

### `contract/vocabulary/`

- `ui.md`: SpartanUI's `docs/nomenclature/ui.md` at `721762d9d63ef8e3af59831b3da5c09042fc002f`, byte for byte.
- `source.json`:

  ```json
  {
    "repository": "SpartanLaboratories/SpartanUI",
    "path": "docs/nomenclature/ui.md",
    "commit": "721762d9d63ef8e3af59831b3da5c09042fc002f",
    "sha256": "66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c"
  }
  ```

### The tests' helper module

`dashboards-js/test/gating/contract/support.js`, imported by the four test files beside it and by
`test/integration/contract/vocabulary.test.js`. It opens with this line comment: "What the tests of the contract
share: reading a file of the contract, one way to build the validator, the keywords of the schemas' core, the folders'
records, the checks of the rules beyond the schemas, the defaults the schemas state, the check of a writer's form and
the terms of a vocabulary file. It reads files only: it writes nothing and fetches nothing. Its name does not end in
.test.js, so no test set runs it as a test." It imports `node:crypto` (`createHash`), `node:fs` (`readFileSync` and
`readdirSync`), `node:util` (`isDeepStrictEqual`) and `Ajv2020` from `"ajv/dist/2020.js"`, and nothing else; the
fixtures' test, which looks for `contract/fixtures/expected/` before it walks it, imports `existsSync` itself. Its
JSDoc types:

```js
/** @typedef {import("ajv/dist/2020.js").SchemaObject} SchemaObject */
/** @typedef {import("ajv/dist/2020.js").ErrorObject} ErrorObject */
/** @typedef {import("ajv/dist/2020.js").ValidateFunction} ValidateFunction */
/** @typedef {"board-elements" | "board-index" | "board-tokens"} SchemaName */
/** @typedef {"valid" | "invalid" | "newer"} Group */
/** @typedef {null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json }} Json */
/**
 * One break of a rule beyond a schema.
 * @typedef {object} Problem
 * @property {string} rule  the rule's id, such as key-once
 * @property {string} at  the place, a JSON Pointer
 * @property {string} message  what was found there
 */
/**
 * An entry of a folder's record.
 * @typedef {object} FixtureRecord
 * @property {string} file
 * @property {string} about
 * @property {string} [keyword]
 * @property {string} [rule]
 * @property {string} [at]
 * @property {readonly string[]} [newer]
 */
/**
 * An element of a board-elements/1 document, with its place and its parent.
 * @typedef {object} Placed
 * @property {{ readonly [key: string]: Json }} element
 * @property {string} at
 * @property {{ readonly [key: string]: Json } | undefined} parent
 */
/**
 * What a reader of a major reads of a board-elements/1 document: for each kind of element of the major, the fields of
 * its definition that hold elements and those that hold parts, slots or steps; and the kinds of placement of the major.
 * @typedef {object} Major
 * @property {ReadonlyMap<string, { readonly lists: readonly string[]; readonly keyed: readonly string[] }>} kinds
 * @property {readonly string[]} placements
 */
```

It exports two lists, which the schemas' test and the fixtures' test share: `SCHEMA_KEYWORDS`, the keywords of the
contract's core that never refuse a document by themselves, `$schema`, `$id`, `$defs`, `$ref`, `$comment`, `title`,
`description`, `default`, `properties`, `items` and `oneOf`, in that order; and `REFUSING_KEYWORDS`, those by which a
schema refuses one, `type`, `required`, `additionalProperties`, `unevaluatedProperties`, `enum`, `const`,
`discriminator`, `pattern`, `maxLength`, `minimum` and `minItems`, in that order. Together they are
[the contract's core](#the-board-elements1-schema). Its functions, each pure but for the reads, with no
state between calls:

| Function | Returns | On failure |
|---|---|---|
| `contractUrl(path: string): URL` | `new URL(\`../../../../contract/${path}\`, import.meta.url)` | none |
| `readContractJson(path: string): Json` | the file parsed | throws Node's error for a file it cannot read, and `JSON.parse`'s `SyntaxError` for one that is not JSON: a defect of the tree |
| `readContractBytes(path: string): Buffer` | the file's bytes | throws for a file it cannot read |
| `sha256(bytes: Uint8Array): string` | the lowercase hexadecimal SHA-256 | none |
| `listJson(folder: string): readonly string[]` | the names of the `.json` files directly in the folder, sorted | throws for a folder that is missing |
| `createAjv(): Ajv2020` | `new Ajv2020({ strict: true, allErrors: true, discriminator: true })`, one per call | none |
| `readSchema(name: SchemaName): SchemaObject` | `contract/schema/<name>/1.schema.json` parsed | as `readContractJson`, and a `TypeError` that names the file for a file that holds no JSON object |
| `readRecord(name: SchemaName, group: Group): { readonly entries: readonly FixtureRecord[]; readonly faults: readonly string[] }` | the record's entries in their shape, and a fault for each entry out of it (a missing `file` or `about`; an invalid entry with neither or both of `keyword` and `rule`, with no `at`, or with `newer` beside a `keyword`; a `newer` that is no array of strings; a newer entry, or an invalid one that carries `newer`, with no place in it) | throws only for a record it cannot read or parse |
| `refusalFaults(errors: readonly ErrorObject[], keyword: string, at: string): readonly string[]` | empty when an error carries `keyword` at `at` and every error lies at `at` or below it; otherwise one fault per error out of place, or one that names the missing refusal | none |
| `newerFaults(errors: readonly ErrorObject[], places: readonly string[]): readonly string[]` | empty when there is at least one error and every error lies at or below one of the places | none |
| `enumOf(schema: SchemaObject, def: string): readonly string[]` | the `enum` of `$defs/<def>` | throws when the schema has no such `enum`: a defect of the schema |
| `kindsOf(schema: SchemaObject, union: "element" \| "mark" \| "action" \| "placement"): readonly string[]` | the `const` of `properties.kind` of each definition the union's `oneOf` refers to, in order | throws when a branch is not a `$ref` to a definition with that `const` |
| `majorOf(schema: SchemaObject): Major` | for each kind of `kindsOf(schema, "element")`, the fields of its definition's `properties` among `children`, `offChildren` and `onChildren` (its lists) and among `parts`, `slots` and `steps` (its keyed parts), each in that order; and `kindsOf(schema, "placement")` | as `kindsOf` |
| `elementsOf(document: Json, major: Major): readonly Placed[]` | every element of a `board-elements/1` document that a reader of the major reads, with its place and the element that holds it, in the order of keys of [the schema](#the-board-elements1-schema), whatever order the document writes an object's fields in: the top level's `header`, `tabs`, each inspector entry's `children`, `legends` and `footer`, in that order; each list from its first entry; each element before what it holds, which is the elements of the lists its kind takes in `major`, in their order; an element of a kind `major` does not hold given for its kind and its key, and nothing it holds; no field read that an element's kind does not take | none: an object without `kind` and `key` is skipped |
| `termsOf(text: string): readonly string[]` | the terms of a vocabulary file, in order: the one bold word that is the first cell of a table row (`\| **Box** \| …`), indented under a list item or not, the lines split at LF or CRLF; a first cell that is not bold, a bold phrase of several words and bold text outside a table give none | none |
| `elementProblems(document: Json, major: Major): readonly Problem[]` | the breaks of `key-once`, `key-target`, `target-kind`, `tabs-together`, `canvas-place`, `text-or-time`, `bar-bounds` and `subject-once`, as a reader of the major finds them, in the order their places stand in the document's text; keys counted in the order `elementsOf(document, major)` gives the elements, each element's own key before the keys of the `parts`, `slots` or `steps` its kind takes; an element of a kind `major` does not hold reached by its kind and its key alone (its key counted and found, it no Tab, Disclosure or Switch, nothing else of it read); `major.placements` telling a child of a Group whose placement is none of them, which may carry `at` and `size` | none: what it cannot read as a document gives no problem, which the schema refuses |
| `indexProblems(document: Json): readonly Problem[]` | the breaks of `document-key-once` and `repository-once`, in the order their places stand in the document's text | the same |
| `tokenProblems(document: Json, names: { readonly tones: readonly string[]; readonly textRoles: readonly string[]; readonly states: readonly string[] }): readonly Problem[]` | the breaks of `names-once`, a name the major does not hold being no problem, in the order their places stand in the document's text | the same |
| `defaultsIn(schema: SchemaObject): readonly { readonly at: string; readonly value: Json }[]` | every place in the schema that states a `default`, as a JSON Pointer into the schema, with the default, in document order | none |
| `defaultsOf(schema: SchemaObject, def: string): ReadonlyMap<string, Json>` | the fields of `$defs/<def>`'s `properties` that state a `default`, each with it | none: a definition that states none, or that the schema lacks, gives an empty map |
| `writerFaults(document: Json, schema: SchemaObject): readonly string[]` | for a `board-elements/1` document, one fault for each element, mark, action and placement whose first key is not `kind`, for each field of an element written at the default `common` or its kind's definition states, or of a step at the default `step` states, and for each mark, part, slot and side of a DualStatePill whose `tone` is the tone of the element that holds it (the element's own `tone`, or `common`'s default where it writes none), which is that tone's default; for a `board-index/1` document, one for each field of a board written at the default `board` states; each fault names the place and the field, a field comparing equal to its default by `isDeepStrictEqual` | none: what it cannot read as a document gives no fault |

Every list it returns is a new array and is not changed after it is returned. A problem's `at` is the place the rules'
tables give. `elementProblems` reads keys from elements and from the `parts`, `slots` and `steps` of the bars, in the
order of keys, so that a document refused for a key is refused at one place whatever order it writes its fields in.
Above `CHILD_LISTS` and `KEYED_PARTS`, the lists `["children", "offChildren", "onChildren"]` and `["parts", "slots",
"steps"]` that `majorOf` filters, a line comment: "The fields that hold elements, and those that hold what carries a
key of its own, in the order of keys. Each is read on the kinds whose definition names it, and on no other."

### `schema.test.js`

`dashboards-js/test/gating/contract/schema.test.js`. Its opening comment: "Holds each schema of contract/schema/ to
JSON Schema 2020-12, to the validator's strict compilation and to the contract's own rules for a schema: how a schema
names itself, the core of 2020-12 it keeps to, each form stated whole, the requirements, bounds, named values and
references the contract lists, what each pattern accepts and refuses, the form of the unions of board-elements/1, what
board-elements/1 and board-index/1 hold alike, the one rule for a data document's key, and each default the contract
lists." It imports `node:assert/strict`, `node:test` (`describe`, `it`), `node:util` (`isDeepStrictEqual`), and
`createAjv`, `defaultsIn`, `readSchema`, `REFUSING_KEYWORDS` and `SCHEMA_KEYWORDS` from `./support.js`. Its cases,
cases 1 to 3 and 8 to 10 for each of the three schemas, in one loop over them, 8 to 10 after 3, and case 7 for each
of the three in a loop of its own, after case 6:

1. **"`<name>/1` is valid JSON Schema 2020-12 and compiles strictly."** `validateSchema` is `true`, with
   `ajv.errorsText(ajv.errors ?? [])` as the message; then `ajv.compile` does not throw, the message naming the
   compiler's own error.
2. **"`<name>/1` names itself."** `$schema` is the 2020-12 address; `$id` is
   `https://spartanlaboratories.github.io/.dashboards/contract/schema/<name>/1.schema.json`; `properties.schema.const` is
   `<name>/1`, and `required` holds `schema`.
3. **"`<name>/1` keeps to the contract's core of 2020-12 and refers to nothing outside itself."** A walk of the schema,
   which reads the members of `properties` and `$defs` as forms and does not enter `default`, `enum`, `const` or
   `discriminator`, finds every keyword among `SCHEMA_KEYWORDS` and `REFUSING_KEYWORDS`, `$schema` and `$id` at the root
   alone, a `oneOf` only in an object that also holds `discriminator`, and no `$ref` that does not begin with
   `#/$defs/`; the message names each keyword and place found.
4. **"`board-elements/1`'s unions are open beside the discriminator, and each kind closes itself."** Each of the four
   unions has `discriminator` on `kind`, `type` `object`, a `oneOf` of `$ref`s only and no `unevaluatedProperties`;
   each element definition has `type` `object`, `$ref` to `common`, `properties.kind.const`, `kind` in its own
   `required` and `unevaluatedProperties` `false`; each mark, action and placement definition has `type` `object`, its
   `kind` `const`, `kind` in `required` and `additionalProperties` `false`.
5. **"`board-elements/1` and `board-index/1` hold one key of a board and one list of board kinds."** The two
   `$defs/documentKey` are equal as JSON values, and so are `board-elements/1`'s `properties.kind.enum` and
   `board-index/1`'s `$defs/board/properties/kind/enum`.
6. **"`board-index/1`'s key accepts the keys of the layout and refuses the others."** `ajv.compile` of
   `$defs/documentKey` alone, against two lists in the test, each case's message naming the key:
   - accepted: `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`;
     `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json` (106
     characters); `spartanlaboratories/!.github/docs/plans/board.json`;
     `spartanlaboratories/spartanui/docs/plans/board.json`; `example-owner/!aux/plan.json`;
     `example-owner/!aux.boards/plan.json`; `example-owner/!_private/plan.json`; `example-owner/!-dash/plan.json`;
     `example-owner/com10/plan.json`; `example-owner/auxiliary/docs/aux_notes/plan.json`; `a/b/c.json`;
     `example-owner/repo/docs/plans/board.json`; `example-owner/repo/con1/plan.json`;
     `example-owner/repo/v1.2/plan.json`; and a key of exactly 160 characters;
   - refused: `spartanlaboratories/.dashboards/docs/plans/board.json`; `SpartanLaboratories/repo/plan.json`;
     `example-owner/repo/Plan.json`; `example-owner/aux/plan.json`; `example-owner/aux.boards/plan.json`;
     `example-owner/repo/aux.json`; `example-owner/repo/nul/plan.json`; `example-owner/repo/docs./plan.json`;
     `example-owner/repo/.live/plan.json`; `example-owner/repo/_drafts/plan.json`; `example-owner/repo/-x/plan.json`;
     `example-owner/repo/plan.json/`; `/example-owner/repo/plan.json`; `example-owner//repo/plan.json`;
     `example-owner/repo/plan.yaml`; `example-owner/plan.json`; `example-owner/!github/plan.json`;
     `example-owner/!!.x/plan.json`; `example-owner/!./plan.json`; `example-owner/repo/docs/pl an.json`;
     `example-owner/repo/docs/%2e/plan.json`; `example-owner/repo/a/../plan.json`; `example-owner/repo/con.json`;
     `example-owner/repo/lpt9.txt.json`; `example-owner/repo/docs/com1/plan.json`; `exa!mple/repo/plan.json`;
     `example-owner/re!po/plan.json`; `example-owner/repo/docs/plän.json`; `example-owner/repo./plan.json`;
     `example-owner/!.repo./plan.json`; and a key of 161 characters that meets the pattern.
7. **"`<name>/1` states each default the contract lists, as a value its field accepts."** For each of the three
   schemas, the places and values `defaultsIn` gives are exactly those of a list in the test, `DEFAULTS`, a `Map` from
   each schema's name to its places, each a pointer into the schema, with the value, compared by `isDeepStrictEqual`:
   for `board-elements/1`, `/$defs/step/properties/status` `"todo"`, `/$defs/common/properties/tone` `"neutral"`,
   `/$defs/common/properties/state` `"live"`, `/$defs/Box/properties/corners` `"square"`,
   `/$defs/Text/properties/role` `"body"`, `/$defs/Line/properties/heads` `"none"`, `/$defs/Line/properties/curved`
   `false`, `/$defs/Group/properties/place` `{"kind": "column"}`, `/$defs/Group/properties/background` `false`,
   `/$defs/Group/properties/scroll` `false`, `/$defs/Disclosure/properties/open` `false` and
   `/$defs/Switch/properties/on` `false`; for `board-index/1`, `/$defs/board/properties/live` `false`; for
   `board-tokens/1`, none. A default dropped, added or moved to another value fails the case, the message naming the
   place, what the schema states there and what the list gives. Then the schema is compiled on a new instance, which
   also adds it under its `$id`, and asserts that it compiles, the message naming the compiler's error; and for each
   place, its default passes `ajv.compile({ $ref: "<the schema's $id>#<the place>" })`, the message naming the place,
   the value and Ajv's errors.
8. **"`<name>/1` states each form whole: each object closed, each field's form stated, each number whole."** A walk of
   the schema, as case 3's but entering no `required` either, finds: every form that holds `properties` closed by
   `additionalProperties: false` or `unevaluatedProperties: false`, save `board-elements/1`'s `$defs/common`, which
   each kind closes over; every member of `properties` stating `type`, `$ref`, `const` or `enum`; every `type` a
   single string, one type; no form of `type` `number`; and every form of `type` `array` stating `items`. The message
   names each place found; for a `type` that is no string, "<place> states its type as <the JSON of it>, not as one
   type".
9. **"`<name>/1` states exactly the requirements and the references the contract lists."** The same walk gathers
   each `required` by its place, each `minimum`, `minItems` and `maxLength` with its place and value, each `enum` by
   its place, save those of the names the token sets hold (`board-elements/1`'s `$defs/tone`, `$defs/textRole` and
   `$defs/state`, `board-tokens/1`'s `$defs/toneName`, `$defs/textRoleName` and `$defs/stateName`), which case 5 of
   `tokens.test.js` holds, and each `$ref` by its place, save those of a union's branches (a place ending in
   `/oneOf/<n>`) and each kind's `$ref` to `#/$defs/common`, which case 4 holds. Each `required` holds the names of the
   list at its place, in any order, and no place requires what the list does not give; the bounds are exactly the
   list's; each `enum` holds the list's values in the list's order, and no other place names values; each `$ref`
   names, after `#/$defs/`, the definition the list gives at its place, and no other place holds a `$ref`. The message
   names each place that differs, and what the schema and the list hold there: "<place> refers to <definition>, and
   the list gives it <definition>", "nothing" on the side that lacks the place. The case's message: "`<name>/1`
   requires at each place the fields the contract lists there, states the bounds it lists, names the values it lists,
   in their order, and refers at each place to the definition it lists, and no others, and it has: <the faults>".
10. **"Each pattern of `<name>/1` accepts and refuses as the contract says."** The places of the schema that hold a
    `pattern`, save `$defs/documentKey`, which cases 5 and 6 hold, are exactly those of the list. The schema is
    compiled on a new instance, which also adds it under its `$id`, and the case asserts that it compiles, the message
    naming the compiler's error; then at each place `ajv.compile({ $ref: "<the schema's $id>#<the place>" })` accepts
    each value of the list's accepted ones and refuses each of its refused ones; the message names the place and each
    value taken wrongly.

**The lists of cases 9 and 10**, in the test as one constant, `HELD`, a `Map` from each schema's name to its lists,
each place a JSON Pointer into the schema, `""` the root, a reference given as the name of the definition it names.
For `board-elements/1`:

- **Requirements.** The root: `schema`, `kind`, `title`. `/$defs/common`: `key`. `/$defs/point`: `x`, `y`.
  `/$defs/extent`: `width`, `height`. `/$defs/part`: `key`, `value`. `/$defs/slot` and `/$defs/step`: `key`.
  `/$defs/pillSide`: `text`. `/$defs/inspectorEntry`: `subject`. `kind` alone at `/$defs/<kind>` for Box, Text, Line,
  Group, Panel, Cell, Orbit, Legend, Ring, Pulse, RingPulse, FillPulse and FullPulse, and at
  `/$defs/placement-column` and `/$defs/placement-wrap`. `kind` and `text` at `/$defs/<kind>` for Image, Card,
  TextBoard, Row, Tab, Disclosure, CodeBlock, Label, Pill, Chip, Badge, Tag, CodeLabel, Switch and Button. `kind` and
  `parts` for Bar, ShareBar and Timeline. Tile: `kind`, `text`, `figure`. DualStatePill: `kind`, `first`, `second`.
  SlotBar: `kind`, `max`. StatBar: `kind`, `value`, `total`. StepBar: `kind`, `steps`. Arrow: `kind`, `to`. Tracer:
  `kind`, `to`, `text`. `/$defs/action-select`: `kind`, `keys`. `/$defs/action-showTab` and `/$defs/action-toggle`:
  `kind`, `target`. `/$defs/action-setSwitch`: `kind`, `target`, `on`. `/$defs/action-openBoard`: `kind`, `board`.
  `/$defs/action-openLink`: `kind`, `href`. `/$defs/action-openFile`: `kind`, `path`. `/$defs/placement-grid`:
  `kind`, `columns`. `/$defs/placement-canvas`: `kind`, `width`, `height`.
- **Bounds**, eighteen: `/$defs/documentKey` `maxLength` 160; `minimum` 0 at `/$defs/point/properties/x` and `/y`,
  `/$defs/part/properties/value` and `/$defs/StatBar/properties/value`; `minimum` 1 at
  `/$defs/extent/properties/width` and `/height`, `/$defs/SlotBar/properties/max`, `/$defs/StatBar/properties/total`,
  `/$defs/placement-grid/properties/columns` and `/$defs/placement-canvas/properties/width` and `/height`; `minItems`
  2 at `/$defs/Line/properties/points`; `minItems` 1 at `/$defs/Bar/properties/parts`,
  `/$defs/ShareBar/properties/parts`, `/$defs/Timeline/properties/parts`, `/$defs/StepBar/properties/steps` and
  `/$defs/action-select/properties/keys`.
- **Named values.** `/properties/kind`: `plan-board`, `work-board`, `org-work-board`.
  `/$defs/step/properties/status`: `done`, `current`, `todo`. `/$defs/Box/properties/corners`: `square`, `rounded`,
  `round`. `/$defs/Line/properties/heads`: `none`, `start`, `end`, `both`.
- **References**, fifty-nine, each place with the definition it names:
  - `children` at `/properties/header`, `/properties/footer`, `/$defs/inspectorEntry/properties/children`, the
    `children` of Group, Panel, Card, Cell, Row, Orbit, Tab, Disclosure, Tile and Legend
    (`/$defs/<kind>/properties/children`), and `/$defs/Switch/properties/offChildren` and `/onChildren`;
  - `Tab` at `/properties/tabs/items`; `inspectorEntry` at `/properties/inspector/items`; `Legend` at
    `/properties/legends/items`; `element` at `/$defs/children/items`;
  - `elementKey` at the `key` of `/$defs/part`, `/$defs/slot`, `/$defs/step` and `/$defs/common`
    (`…/properties/key`), the `to` of `/$defs/Arrow` and `/$defs/Tracer`, and the `target` of
    `/$defs/action-showTab`, `/$defs/action-toggle` and `/$defs/action-setSwitch`;
  - `tone` at the `tone` of `/$defs/part`, `/$defs/slot`, `/$defs/pillSide`, `/$defs/common` and of each mark, Ring,
    Pulse, RingPulse, FillPulse, FullPulse, Arrow and Tracer (`…/properties/tone`);
  - `selectionKey` at `/$defs/inspectorEntry/properties/subject`, `/$defs/common/properties/subject` and
    `/$defs/action-select/properties/keys/items`;
  - `state` at `/$defs/common/properties/state`; `point` at `/$defs/common/properties/at` and
    `/$defs/Line/properties/points/items`; `extent` at `/$defs/common/properties/size`; `mark` at
    `/$defs/common/properties/marks/items`; `action` at `/$defs/common/properties/action`;
  - `stamp` at `/$defs/Text/properties/time`; `textRole` at `/$defs/Text/properties/role`; `placement` at
    `/$defs/Group/properties/place`; `pillSide` at `/$defs/DualStatePill/properties/first` and `/second`; `part` at
    `/$defs/Bar/properties/parts/items`, `/$defs/ShareBar/properties/parts/items` and
    `/$defs/Timeline/properties/parts/items`; `slot` at `/$defs/SlotBar/properties/slots/items`; `step` at
    `/$defs/StepBar/properties/steps/items`; `documentKey` at `/$defs/action-openBoard/properties/board`.
- **Patterns**, as JSON strings:
  - `/$defs/elementKey` accepts `"a"`, `"tab-plan"`, `"row:element-schema"`, `"day:2026-12-20"`,
    `"example-owner/example-repo#12"`, `"überblick"`, `"a\u0085b"` and `"a\u200bb"`, which ECMA-262 does not count as
    white space; it refuses `""`, `"a b"`, `" a"`, `"a "`, `"a\tb"`, `"a\nb"`, `"a\u00a0b"`, `"a\u3000b"`,
    `"a\ufeffb"` and `"a\u2028b"`.
  - `/$defs/selectionKey` accepts `"row:gating"`, `"day:2026-12-20"`, `"example-owner/example-repo#12"`, `" a "` and
    `"a b"`; it refuses `""`, `" "`, `"\t\n"`, `"\u00a0"` and `"\u3000\ufeff"`.
  - `/$defs/stamp` accepts `"2026-12-20T14:07:00Z"` and `"1970-01-01T00:00:00Z"`; it refuses
    `"2026-12-20T14:07:00.000Z"`, `"2026-12-20T14:07:00"`, `"2026-12-20T14:07:00+00:00"`, `"2026-12-20 14:07:00Z"`,
    `"2026-12-20T14:07Z"`, `"2026-12-20t14:07:00z"`, `"26-12-20T14:07:00Z"` and `" 2026-12-20T14:07:00Z"`.
  - `/$defs/action-openLink/properties/href` accepts `"https://example.com/"`, `"http://example.com/a?b=c#d"` and
    `"https://github.com/SpartanLaboratories/.dashboards/pull/37"`; it refuses `"javascript:void(0)"`, `"https://"`,
    `"https:// x"`, `"https://exa mple.com/"`, `"ftp://example.com/"`, `"HTTPS://example.com/"`,
    `"mailto:someone@example.com"`, `"//example.com/"` and `"file:///home/example/plan.json"`.
  - `/$defs/action-openFile/properties/path` accepts `"README.md"`, `"docs/plans/board.json"`,
    `".github/workflows/ci.yml"`, `"a/..b/c.md"` and `"docs/plans/1-contract-and-dashboards-js/5-contract/plan.md"`; it
    refuses `""`, `"."`, `".."`, `"./a"`, `"../notes.md"`, `"a/../b"`, `"a/./b"`, `"a/.."`, `"docs/../../notes.md"`,
    `"/etc/passwd"`, `"a//b"`, `"a/"`, `"a\\b"` and `"\\a"`.

For `board-index/1`:

- **Requirements.** The root: `schema`, `repositories`. `/$defs/repository`: `owner`, `name`, `boards`.
  `/$defs/board`: `kind`, `title`, `documents`, `html`. `/$defs/document`: `key`, `revision`, `file`.
- **Bounds**, five: `maxLength` 39 at `/$defs/owner`, 100 at `/$defs/name` and 160 at `/$defs/documentKey`;
  `minItems` 1 at `/$defs/repository/properties/boards` and `/$defs/board/properties/documents`.
- **Named values.** `/$defs/board/properties/kind`: `plan-board`, `work-board`, `org-work-board`.
- **References**, nine: `repository` at `/properties/repositories/items`; `owner` at
  `/$defs/repository/properties/owner`; `name` at `/$defs/repository/properties/name`; `board` at
  `/$defs/repository/properties/boards/items`; `document` at `/$defs/board/properties/documents/items`; `fileUrl` at
  `/$defs/board/properties/html` and `/$defs/document/properties/file`; `documentKey` at
  `/$defs/document/properties/key`; `revision` at `/$defs/document/properties/revision`.
- **Patterns:**
  - `/$defs/owner` accepts `"a"`, `"0"`, `"example-owner"`, `"SpartanLaboratories"`, `"a1-b2-c3"` and an `a` followed
    by 38 `b`s (39 characters); it refuses `""`, `"-a"`, `"a-"`, `"a--b"`, `"a_b"`, `"a.b"`, `"a b"`, `"ä"` and an `a`
    followed by 39 `b`s.
  - `/$defs/name` accepts `".dashboards"`, `".github"`, `"SpartanUI"`, `"example_repo-2.0"`, `"-x"`, `"a"` and 100
    `n`s; it refuses `""`, `"a b"`, `"a/b"`, `"a:b"`, `"ä"` and 101 `n`s.
  - `/$defs/revision` accepts `"66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c"` and 64 `0`s; it
    refuses that digest without its first digit, with a `0` after its last, in capitals, with its first digit
    written `g`, and `""`.
  - `/$defs/fileUrl` accepts `"file:///home/example/example-repo/docs/plans/board.json"`,
    `"file:///C:/Users/example/plan.json"` and `"file://server/share/plan.json"`; it refuses
    `"docs/plans/board.json"`, `"file:/home/example/plan.json"`, `"FILE:///home/example/plan.json"`,
    `"https://example.com/plan.json"`, `""` and `" file:///x"`.

For `board-tokens/1`:

- **Requirements.** The root: `schema`, `tones`, `textRoles`, `states`. `/$defs/tone`: `name`, `title`, `light`,
  `dark`. `/$defs/textRole` and `/$defs/state`: `name`, `title`.
- **Bounds:** none. **Named values:** none beyond the names the token sets hold.
- **References**, eleven: `tone` at `/properties/tones/items`; `textRole` at `/properties/textRoles/items`; `state` at
  `/properties/states/items`; `toneName` at `/$defs/tone/properties/name`; `textRoleName` at
  `/$defs/textRole/properties/name`; `stateName` at `/$defs/state/properties/name`; `title` at the `title` of
  `/$defs/tone`, `/$defs/textRole` and `/$defs/state` (`…/properties/title`); `colour` at
  `/$defs/tone/properties/light` and `/dark`.
- **Patterns:**
  - `/$defs/colour` accepts `"#2a78d6"`, `"#000000"` and `"#ffffff"`; it refuses `"#2A78D6"`, `"#fff"`,
    `"#2a78d6ff"`, `"2a78d6"`, `"#2a78dg"` and `""`.
  - `/$defs/title` accepts `"blue"`, `"a"` and `" a "`; it refuses `""`, `" "` and `"\t"`.

A change to a schema's requirements, bounds, named values, references, patterns or defaults changes these lists, or
`DEFAULTS`, in the same change, so the test names, in its own words, every requirement the contract states, and a
schema that loses one, loosens a reference to a bare type or moves a default fails.

### `tokens.test.js`

`dashboards-js/test/gating/contract/tokens.test.js`. Its opening comment: it holds the token document to its schema,
to the boards' colour coding (`GUIDANCE.md` §1 and the skill's `palette.js`, ported here) and to the names
`board-elements/1` uses. It holds, as constants, the twelve slots' names and values from `GUIDANCE.md`'s table, the
shares of the ramps, and the status-hue rule (`hsl` and `inStatusHue(hex): string | null`, returning a reason or
`null`, as `palette.js:35-51` has them, for six-digit colours), WCAG's `contrastRatio(a, b): number`, and
`mix(ink, surface, share): string`, the formula of [The token sets and the palette](#the-token-sets-and-the-palette).
Its cases:

1. **"`tokens.json` is a valid `board-tokens/1` document and holds each name once."** No schema error;
   `tokenProblems` returns none.
2. **"The twelve system slots stand at `GUIDANCE.md`'s values, light and dark, under their names."**
3. **"No system slot is in a status spectrum."** The message names the slot, its theme and its hue.
4. **"Each system slot is at least 3:1 against its theme's surface."** Against the document's `surface`, light and
   dark; the message names the slot and its ratio.
5. **"`board-elements/1` names the tones, text roles and states the token sets hold, in the same order."**
   `board-elements/1`'s `tone`, `textRole` and `state` enums, `board-tokens/1`'s `toneName`, `textRoleName` and
   `stateName`, and the document's names, all three equal per set.
6. **"The ramps are the plain ink mixed into the surface at their shares."** Each ramp tone, and `work-other-a` and
   `-b`, equal to `mix` of the document's `plain` into its `surface` at its share, per theme.

That the defaults of `tone`, `textRole` and `state` are names of the token sets follows from case 5 and from case 7
of `schema.test.js`, which holds each default at the value its list gives, a value its field accepts.

### `fixtures.test.js`

`dashboards-js/test/gating/contract/fixtures.test.js`. Its opening comment: it holds the documents of
`contract/fixtures/` to their schemas, to the rules beyond the schemas, to their records and to the list of their
files, and the fixture boards to their index. One Ajv instance compiles each schema once, in a `before` hook, so a schema that fails to compile fails
every case of the file. It takes the refusing keywords from the helper's `REFUSING_KEYWORDS`, holding no list of its
own, and reads what a reader of `board-elements/1` reads once, `const major = majorOf(schemas["board-elements"])`,
with a line comment, "What a reader of board-elements/1 reads: the lists and keyed parts each kind takes, and the
placements of the major.", which it gives `elementsOf` and `elementProblems` wherever it reads a `board-elements/1`
document. Its cases:

1. **"Each folder's record lists its documents, each once, in the record's shape"**, for each schema and group: the
   names of `listJson` equal the record's `file`s, with no repeat; `readRecord`'s faults are empty.
2. **"Every valid document passes its schema and breaks no rule beyond it"**, for each schema, and for each file a
   walk finds under `expected/`, a fixture board's expected `board-elements/1` document, once that folder exists: the
   message names the file and Ajv's errors as `ajv.errorsText` writes them, or the problems.
3. **"Every invalid document is refused exactly as its record says"**, for each schema: for a `keyword` entry,
   `refusalFaults` is empty; for a `rule` entry, the schema accepts the document, or, where the entry carries `newer`,
   `newerFaults` over its errors and those places is empty, and the schema's rule check returns exactly one problem,
   of that rule, at that place. The case's message: "an invalid document fails its schema by its record's keyword at
   its record's place, or breaks its record's rule beyond the schema at that place and nothing else, failing its
   schema only where its record says it is newer, and the tree has: <the faults>".
4. **"Every newer document fails its schema only where its record says it is newer, and breaks no rule beyond it"**,
   for each schema: `newerFaults` is empty and the rule check returns none.
5. **"Every term, shared field, placement, action and board kind, and every field of every form of the three
   schemas, stands in a valid document."** Over the valid `board-elements/1` documents, by `elementsOf(document,
   major)`: each kind of `kindsOf(schema, "element")` used by an element, each of `kindsOf(schema, "mark")` by a
   mark, each of `kindsOf(schema, "action")` by an action and each of `major.placements` by a Group (the column
   counted by a Group that leaves `place` out), each shared field of
   [the shared fields' table](#the-board-elements1-schema), and each board kind. And for each of the three schemas,
   each field that the `properties` of the root or of a definition name, written in at least one object of that form
   in a valid document of the schema, the column placement's `kind` alone excepted, which a writer never writes: of
   `board-elements/1`, the top level (`""`), an element by its kind, `common` by every element, a mark by its kind, an
   action and a placement by their definition's name (`action-<kind>`, `placement-<kind>`), `point` by an element's
   `at` and a Line's `points`, `extent` by an element's `size`, `part`, `slot` and `step` by a bar's `parts`, `slots`
   and `steps`, `pillSide` by a DualStatePill's `first` and `second`, and `inspectorEntry` by the top level's
   `inspector`; of `board-index/1`, the top level, `repository`, `board` and `document` where they stand; of
   `board-tokens/1`, the top level, `tone`, `textRole` and `state` in `tones`, `textRoles` and `states`. A helper of
   the file, `unwritten(schema, written, name)`, walks the root and each definition that names `properties` and gives
   each field not written, as "<name>/1's field <field> of <the top level or the definition's name>"; another,
   `noteIn(written, form, object)`, notes the fields an object writes. The message: "every kind of element, mark,
   action, placement, shared field and board kind of board-elements/1, and every field of every form of the three
   schemas, save the column placement's kind, which a writer never writes, stands in at least one valid document, and
   none holds: <what is missing>". The file reads each union's kinds by `kindsOf` alone.
6. **"Every refusal keyword and every rule beyond the schema is refused at least once"**, for each schema: the keywords
   of `REFUSING_KEYWORDS` that a walk finds in the schema, each among the keywords of the errors Ajv gives for the
   invalid and newer documents; and each rule id of the schema's rule check among the invalid records' rules.
7. **"The fixture boards' index is valid and names its documents as they stand."** `boards/index.json` passes
   `board-index/1` and `indexProblems` returns none; each document it names stands at `boards/<key>`, and its revision
   is the SHA-256 of that file's bytes.
8. **"Under `contract/fixtures/`, no name begins with a dot, the fixture boards hold only what their index names, and
   each has its one expected document."** A walk finds no file or folder whose name begins with `.`; every file under
   `boards/` is its `index.json` or a document the index names; every file under `expected/`, once it exists, stands
   under the key of the first data document of a board the index names; and each board the index names has a file
   under `expected/` at its first data document's key. The message names each file and each board out of place.
9. **"Every valid document is written as a writer of its major writes it."** Over the valid `board-elements/1` and
   `board-index/1` documents, the fixture boards' `index.json`, and each file under `expected/` once that folder
   exists, `writerFaults` returns none: `kind` first in every element, mark, action and placement, no field at the
   default its schema states, and no tone of a mark, a part, a slot or a side at the tone of the element that holds
   it. The message names the file and each fault.
10. **"Each schema's folder of documents holds exactly the files the contract lists, byte for byte."** A constant of
    the file, `MANIFEST`, a `Map` from each schema's name to its files, each a pair of the file's path below
    `contract/fixtures/<name>/`, with `/` between the segments, and the lowercase hexadecimal SHA-256 of its bytes:
    every document of `valid/`, `invalid/` and `newer/` and the three records, 106 files in all (71 and three records
    for `board-elements/1`, 17 and three for `board-index/1`, 9 and three for `board-tokens/1`). Its JSDoc: "Every file
    of each schema's folder of documents, by its path below contract/fixtures/<schema name>/, with the SHA-256 of its
    bytes: the documents every module is tested against and their records. A document or a record changes, comes or
    goes only with its line here, in the same change." For each schema, every file a walk finds under
    `contract/fixtures/<name>/` is in the list, with the list's SHA-256, and every file of the list stands there; the
    faults read "contract/fixtures/<name>/<file> is not in the list", "contract/fixtures/<name>/<file> has the SHA-256
    <its digest>, and the list gives <the list's>" and "the list gives contract/fixtures/<name>/<file>, which is
    missing". The message: "each folder of documents under contract/fixtures/ holds the files the list gives, each
    with the SHA-256 the list gives, and no other, and the tree has: <the faults>". The fixture boards under `boards/`
    and `expected/` are held by cases 7 and 8, not by the list.

### `vocabulary.test.js`

`dashboards-js/test/gating/contract/vocabulary.test.js`. Its opening comment: "Holds the contract's kinds to
SpartanUI's vocabulary, its docs/nomenclature/ui.md, as the pinned copy, contract/vocabulary/ui.md, holds it: the copy
is verbatim, every kind of the contract is a term of it, and every term of it is a kind. A SpartanUI checkout beside
this repository's is read by the integration set's test of the same folder." It reads the pinned copy alone, on every
machine, and takes its terms by the helper's `termsOf`. Its cases:

1. **"The pinned copy of `ui.md` is verbatim."** `source.json` names `SpartanLaboratories/SpartanUI`,
   `docs/nomenclature/ui.md`, a 40-digit commit and a 64-digit SHA-256, and the copy's bytes have that SHA-256.
2. **"Every kind of the contract is a term of the pinned copy."** The kinds of `kindsOf(schema, "element")` and
   `kindsOf(schema, "mark")`, and each kind a valid document uses, each a term of the copy; the message names the copy
   and each kind it lacks.
3. **"Every term of the pinned copy is a kind of the contract."** The message names each term that is neither an
   element's nor a mark's kind.

### `test/integration/contract/vocabulary.test.js`

`dashboards-js/test/integration/contract/vocabulary.test.js`, the integration set's first test. Its opening comment:
"Holds the contract's kinds to SpartanUI's vocabulary as a SpartanUI checkout beside this repository's holds it: the
folder SpartanUI in this repository's parent folder, or the folder the variable SPARTAN_CHECKOUT_SPARTANUI names.
Where the variable is not set and no checkout stands beside this one, as in continuous integration, the case is
skipped; the gating set holds the pinned copy. A folder the variable names that holds no ui.md fails the case." It
imports
`node:assert/strict`, `node:fs` (`readFileSync`, `statSync`), `node:test`, `node:url` (`pathToFileURL`), and
`kindsOf`, `readSchema` and `termsOf` from `../../gating/contract/support.js`. The checkout is
`` pathToFileURL(`${place}/`) `` where `process.env["SPARTAN_CHECKOUT_SPARTANUI"]` gives a `place` that is not empty
(`const named = place !== undefined && place !== "";`), and `new URL("../../../../../SpartanUI/", import.meta.url)`
otherwise; the file is `docs/nomenclature/ui.md` there, read when `statSync(file, { throwIfNoEntry: false })` gives a
file. Its one case:

1. **"Every kind of the contract is a term of the SpartanUI checkout's `ui.md`."** The kinds of `kindsOf(schema,
   "element")` and `kindsOf(schema, "mark")`, each a term of that file; the message names the file's address and each
   kind it lacks. Where no file stands there and the variable names no folder, the case is skipped, its reason "no
   SpartanUI checkout holds" and the address it looked at. Where the variable names a folder and no file stands there,
   the case runs and fails, its first assertion's message "SPARTAN_CHECKOUT_SPARTANUI names <the folder's address>,
   and no file stands at <the file's address>". It does not ask the reverse: a checkout may hold terms the contract has
   yet to take.

`dashboards-js/test/integration/.gitkeep` is removed, since the folder holds a test.

### `README.md`

- **Status** (`README.md:12-13`): "Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds no source yet:
  its test sets, its type check and its continuous integration exist. The contract's schemas, token sets and the
  documents every module is tested against are in `contract/`, with the tests that hold them. Modules 2 to 4 are
  planned, and each waits for something:", `contract/` linked to `contract/README.md`. The list under it, the
  modules' table and the rest of the section are unchanged.
- **Building and testing `dashboards-js`** (`README.md:33-37`), its sentence and its list:

  ```markdown
  The package needs Node 22.12.0 or a later release. From `dashboards-js/`:

  - `npm ci` installs the package's development dependencies from the lock file (the checker, the Node type
    definitions and the JSON Schema validator the tests use), and comes first;
  - `npm test` then runs every test set;
  - `npm run test:<set>` runs one set: `gating`, `component`, `integration`, `deterministic`, `e2e` or `nonfunctional`;
  - `npm run typecheck` runs the type check: TypeScript over the package's JSDoc.
  ```

  The lines after the list, on `CONTRIBUTING.md`'s table and the lock file's rules, are unchanged.
- **Continuous integration** (`README.md:44-45`): "`.github/workflows/ci.yml` installs from the lock file and runs the
  test sets on Linux and on Windows at Node 22.12.0, and the type check on Windows, on every push and pull request to
  `main`.", the workflow linked as it is now.
- **Documentation** (`README.md:52-53`): "`contract/` holds the form of the documents the modules exchange or are held
  to, as data: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, the token sets and the
  palette, and the documents every module is tested against.", `contract/` linked to `contract/README.md` as it is
  now.

### `CONTRIBUTING.md`

- **Coding rules, development dependencies** (`CONTRIBUTING.md:30-32`): "The package has no dependency at run time. Its
  only dependencies are for development, each pinned to an exact version: the checker, the Node type definitions and
  the JSON Schema validator the tests use. The manifest's gating test fails a manifest that adds a dependency at run
  time, or a development dependency with a range."
- **Coding rules, what a test imports** (`CONTRIBUTING.md:40-41`): "Tests use `node:test` and `node:assert/strict`. A
  test imports Node's own modules, the package's own files, and, of what `npm ci` installs, only the JSON Schema
  validator, as `import { Ajv2020 } from "ajv/dist/2020.js";` (the default import and the path without `.js` fail the
  type check). So the test sets run after `npm ci`. Code under `src/` and `bin/` imports no package."
- **Coding rules, where a test sits** (after `CONTRIBUTING.md:42-44`), a new item: "A test of the contract's files sits
  in `test/<set>/contract/`, at the path of the folder it tests below `contract/` (`test/gating/contract/schema.test.js`
  for `contract/schema/`), and reaches the contract by `new URL("../../../../contract/…", import.meta.url)` from its own
  place. What the contract's tests share sits in `test/gating/contract/support.js`, beside the gating tests, a module
  whose name does not end in `.test.js`, which no set runs; a test of another set imports it from there. A test that
  reads another repository's checkout, such as SpartanUI's beside this one, is an integration test: it is skipped,
  with its reason, where that checkout is not there and no variable names one, and it fails where a variable names a
  folder that does not hold the file it reads."
- **Build and test commands** (`CONTRIBUTING.md:65-70`):

  | Command | What it does |
  |---|---|
  | `npm ci` | installs the checker, the Node type definitions and the JSON Schema validator from the lock file; first |
  | `npm test` | every test set; needs `npm ci` first |
  | `npm run test:<set>` | one test set; needs `npm ci` first |
  | `npm run typecheck` | the type check, `tsc -p .`; needs `npm ci` first |

- **Continuous integration** (`CONTRIBUTING.md:87-90`): "`.github/workflows/ci.yml` runs one job, `dashboards-js`, in
  two runs: `dashboards-js (Linux)` on `ubuntu-latest` and `dashboards-js (Windows)` on `windows-latest`, both at Node
  22.12.0. Each installs from the lock file, then runs every test set; the Windows run then runs the type check, after
  an install that succeeded and whatever the tests' outcome. No test reads the workflow: a change to it keeps the rules
  below by hand." The list under it is unchanged.

The lock file's section is unchanged: it already moves any pin the way S1 moves Ajv's.

### `contract/README.md`

Rewritten for what lands. Its sections, in order:

1. **`# The contract`**, then: `contract/` states the form of the documents the modules exchange or are held to. It is
   data only: both toolchains read it as files, it has no build module and no version line of its own, and each
   language writes its types of the documents by hand and is held to the same schemas and documents. It names its tier:
   Experimental through the first releases, as the design's §9 says.
2. **The folders.** A table: `schema/` (one folder per schema, one file per major: `board-elements/1.schema.json`,
   `board-index/1.schema.json`, `board-tokens/1.schema.json`), `tokens/` (`tokens.json`), `fixtures/` (the four
   groups and the fixture boards, `boards/` and `expected/`), `vocabulary/` (the pinned copy of `ui.md` and
   `source.json`).
3. **The schemas.** JSON Schema 2020-12, its core alone, the closed list of keywords of
   [The `board-elements/1` schema](#the-board-elements1-schema), a keyword outside it entering only by a change to
   the list; a pattern's meaning, ECMA-262's, with what `\s` and `\S` match, which a reader on another engine
   applies; each `$id` an identifier under the project site's address, which nothing fetches; each default that is
   one value stated as its field's `default`; no schema refers to another, and a test holds equal what two must agree
   on, the key of a data document, the board kinds and the names of the token sets; and what the schemas' test holds of
   each: its forms closed, each type one type, its requirements, bounds, named values, references, patterns and
   defaults against lists of its own.
4. **The rule for versions**, in full, as [The rule for versions](#the-rule-for-versions) states it, with the
   writer's rule and the reader's: the reader's refusals name a number that is not whole and a list of Tabs or of
   Legends that holds another kind, and the reader ignores `at` and `size` on a child of a Group whose placement it
   does not know, reads of an element of a kind it does not know its kind and its key alone, and reads of an element
   only the fields its kind takes; a writer that adds a kind or a field names a key that stands only inside it from
   inside it alone.
5. **A `board-elements/1` document**, in short: the top level; an element's `kind` first, its key, the shared fields
   and their defaults, the defaults that depend on the element among them; the marks; the actions; the placements;
   numbers and times; a link to the schema for each kind's fields.
6. **The rules beyond the schemas**, each by its id, as the three tables above state them, with the order of keys, a
   placement the reader does not know, an element of a kind the reader does not know, a field the reader does not
   know, and that an invalid document breaks each branch of each rule.
7. **The documents under one address**: `index.json`, the address ending in `/`, the rule for a key with its examples,
   the revision, `file:` URLs, the media type, and that readers never make or parse a key.
8. **The token sets**: the tones by family, the text roles, the states, the one set of neutrals, the ramps as values.
9. **The documents to test against**: the four groups, the records' shape, where each is, what they cover as
   [Coverage](#the-documents-to-test-against) states it, the list of files in `fixtures.test.js` that a document or a
   record changes, comes or goes with, and that the fixture boards' index lists no board until the first fixture board
   arrives, with its one expected `board-elements/1` document under `fixtures/expected/`, at the key of its first data
   document.
10. **The vocabulary check**: in the gating set, against the pinned copy, on every machine; in the integration set,
    against a SpartanUI checkout beside this repository's, skipped where there is none and the variable names none,
    failing where the variable names a folder that holds no `ui.md`; and how the copy is refreshed:
    copy SpartanUI's `docs/nomenclature/ui.md` byte for byte at the commit that holds the new term, write that commit
    and the copy's SHA-256 into `source.json`, and add the kind to `board-elements/1` in the same change, after the
    term has landed in SpartanUI.
11. **Links** to the design's [§5](../architecture.md#5-the-repositorys-layout) and
    [§6.1](../architecture.md#61-the-contract-contract), as the README has them now, and to the tests, in
    `test/gating/contract/` and `test/integration/contract/`.

It names no private repository and words around the names of the committed-text rule.

### `CHANGELOG.md`

A second bullet under `## [Unreleased]`, `### Added`:

- The contract, in `contract/`: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, in JSON
  Schema 2020-12; the boards' tones, text roles and states as `contract/tokens/tokens.json`; valid, invalid and newer
  documents for each schema, each held to its record, and the fixture boards' index, which lists no board yet; a pinned
  copy of SpartanUI's vocabulary for the check of the element kinds; and the tests that hold them, in the gating set
  and, against a SpartanUI checkout beside this repository's, in the integration set. `dashboards-js` gains Ajv
  8.20.0, pinned exactly, as the development dependency its tests import, and continuous integration installs from
  the lock file before the test sets in both runs.

### `4-repository-foundation/consequences.md`

`docs/plans/1-contract-and-dashboards-js/4-repository-foundation/consequences.md`, these three additions and no other
edit; every line it holds stays as it is.

- **Section 6**, the first cell of the table's first row gains the closed mark at its start, before "The workflow's
  first two runs":

  ```markdown
  **Closed** ([pull request 37][pr37]; section 8).
  ```

  followed by one space, the rest of the row as it is.
- **Section 8**, a dated note after its opening paragraph, before the bullet of P1:

  ```markdown
  > **Settled 2026-12-20 ([pull request 37][pr37]):** the workflow's first two runs passed. On the pull request (its
  > head `41f7945`), `dashboards-js (Linux)` and `dashboards-js (Windows)` both passed at Node 22.12.0, and both passed
  > again on `main` after it merged as `0b137e8`, so P5 and P6 hold. In both runs `npm test` ran the gating set's
  > fifteen cases, all passing, beside the five sets' globs that match no file, the Windows run's through `cmd.exe`, so
  > P4 holds; a set's own script for a set with no test, run alone, is in neither run, as P4 says. Each time, the
  > Windows run installed four packages from the lock file written on Linux and the type check after the install
  > passed, so P2 holds. The bullets of P2, P4, P5 and P6 below, which read "to be confirmed", and acceptance item 3 of
  > [`final-implementation.md`](final-implementation.md#acceptance), which reads "Not shown yet", are no longer
  > current: that item is shown.
  ```

- **The link list** at the end of the file gains, after its last line, `[i33]: …`, the line
  `[pr37]: https://github.com/SpartanLaboratories/.dashboards/pull/37`.

## Documentation impact

The change touches these documentation levels
([R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)):

- **Level 1.** The test files' and the helper's opening comments, and the helper's JSDoc on each export, with its
  failure; the schemas' own `title` and `description`, which state each schema's reader rule in one paragraph, and the
  `default` each field states; the workflow's reworded comments. The tests' line comments stay where the logic is not obvious (the pattern's lists, the
  colour mixing, the record's shape).
- **Level 2.** None: the package has no API reference, and module 2's is the Kotlin modules'.
- **Level 3.** `README.md` (its status, commands, continuous integration and its line on `contract/`, which R-135's
  README rule calls for in this change); `CONTRIBUTING.md` (the coding rules, the commands, continuous integration);
  `contract/README.md`, rewritten; `CHANGELOG.md`, the unit's entry
  ([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md#the-changelog));
  the repository foundation's `consequences.md`, its record of the first runs; this plan.
- **Level 4.** The repository's state boards under `docs/dashboards/`, whose text on the test sets running with nothing
  installed goes stale with this change; the dashboards skill makes them, and the repository's process refreshes them
  at the landing. The issue's own board files are generated and are no part of the change.
- **The architecture** needs no change: the unit realises [§6.1](../architecture.md#61-the-contract-contract) as it
  stands, words around its names, and adds `contract/vocabulary/` inside `contract/`, which §8.2's "a copy pinned by
  commit" places there.

## Test plan

**Sets, package and paths.** Every test but one is `gating`, in `dashboards-js/test/gating/contract/`:
`schema.test.js`, `tokens.test.js`, `fixtures.test.js` and `vocabulary.test.js`, with `support.js` beside them. The
one that reads a SpartanUI checkout beside this repository's is `integration`,
`dashboards-js/test/integration/contract/vocabulary.test.js`, skipped with its reason where no checkout stands and
`SPARTAN_CHECKOUT_SPARTANUI` names none, as in continuous integration. They run through `npm run test:gating`,
`npm run test:integration` and `npm test`, with the foundation's three gating tests, after `npm ci`; the type check
covers all six files. The cases and what each locks
down are in [File-by-file changes](#schematestjs). No test of any other module exists or runs; the foundation's gating
tests run with the rest of `npm test`, since the manifest and the lock file change
([R-1025](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md#run-only-the-tests-that-exercise-the-change)).

### Each case seen failing once

Each change is made by hand in a working copy, seen to fail its case with that case's message, and undone; with
every change undone, every case passes. The last column names every other case the same change fails: a change that
breaks a schema's compilation fails each case that compiles that schema, by design, the cases of `fixtures.test.js`
among them through its `before` hook, and a change to a colour fails each case that reads it. A change to the
helper's code is made and undone the same way; it shows that a document of the tree depends on the check it weakens.
A change to a file under `contract/fixtures/<schema name>/` is made with that file's line of case 10's list in
`fixtures.test.js` changed with it (its SHA-256, or the line taken out or added with the file), as a change to a
document is made, so that the row's case is the one that fails; made without, case 10 of `fixtures.test.js` fails
too. A change to the helper's reading or to a document names the document that then fails, after a colon.

| File | Case | The change | Fails too |
|---|---|---|---|
| `schema.test.js` | 1, valid and compiles | `"type": "object"` taken out of the `Card` definition | cases 4, 7 and 10 of this file for `board-elements/1`, and every case of `fixtures.test.js` |
| | 1 | `"requird": ["owner"]` added to `board-index/1`'s `$defs/repository` | cases 3, 7 and 10 of this file for `board-index/1`, and every case of `fixtures.test.js` |
| | 2, names itself | `board-tokens/1`'s `$id` ending in `1.json` | none |
| | 3, the core alone | `"maxItems": 500` beside `children`'s `items`, a bound outside the core | none |
| | 3 | `"unevaluatedItems": false` beside `children`'s `items` | none |
| | 4, unions and kinds | `unevaluatedProperties` taken out of the `Tile` definition | case 8 |
| | 4 | `"unevaluatedProperties": false` put beside `element`'s `discriminator` | cases 2, 3 and 4 of `fixtures.test.js`, since it refuses every valid element |
| | 5, one key rule and one list of board kinds | `lpt[1-9]` taken out of `board-elements/1`'s `documentKey` | none |
| | 5 | the board kind `system-board` added to `board-index/1`'s board `kind`, and to case 9's list for it | cases 4 and 6 of `fixtures.test.js`, whose newer index of that kind the schema then accepts |
| | 6, the key's lists | the lookahead after `!` taken out of `board-index/1`'s key | case 5 |
| | 7, each default listed and accepted | a Box's `corners` given the `default` `bevelled` | none |
| | 7 | a Text's `role` given the `default` `heading`, a value its field accepts | none |
| | 7 | a `default` of `"untitled"` added to the `title` of `board-tokens/1`'s `$defs/tone` | none |
| | 8, each form whole | `additionalProperties` taken out of `point` | none |
| | 8 | `point`'s `x` of `type` `number` | none |
| | 8 | `type` taken out of a Tile's `figure` | none |
| | 8 | `point`'s `x` of `type` `["integer", "null"]` | none |
| | 9, the listed requirements and references | `figure` taken out of the Tile's `required` | none |
| | 9 | the `grid` placement's `columns` at `minimum` 0 | none |
| | 9 | `bevelled` added to a Box's `corners` | case 4 of `fixtures.test.js`, whose newer document of that value the schema then accepts |
| | 9 | a part's `tone` stated as `{"type": "string"}` in place of its `$ref` to `tone` | none |
| | 9 | the `items` of the top level's `tabs` made a `$ref` to `element` | case 3 of `fixtures.test.js`, whose `tabs-hold-a-card.json` the schema then accepts |
| | 10, the patterns | `board-index/1`'s `owner` pattern made `^[A-Za-z0-9][A-Za-z0-9-]*$`, which lets a hyphen end it | none |
| `tokens.test.js` | 1, valid, names once | a tone given the field `contrast` | none |
| | 1 | the state `planned` written a second time, at the end of the states | case 5 |
| | 2, the slots' values | `system-5`'s light value `#9656ab` | none |
| | 3, no status spectrum | `system-3`'s light value `#0d8040` | case 2 |
| | 4, 3:1 | the dark `surface` `#5a6170` | case 6 |
| | 5, the same names | the tone `glow` added to `board-elements/1`'s `tone` alone | none |
| | 5 | the document's first two states exchanged | none |
| | 6, the ramps | `locality-organization`'s light value `#91949b` | none |
| `fixtures.test.js` | 1, records | a copy of `minimal.json` added as `valid/extra.json`, with no record entry | none |
| | 2, valid documents | a key used twice in `containers.json`: its last element given its first's key | none |
| | 2 | `indexProblems` comparing a repository by its name alone | none: `one-name-two-owners.json` then breaks `repository-once` |
| | 2 | a fixture board added whose expected document uses a key twice | none |
| | 3, invalid as recorded | `stamp-with-milliseconds.json`'s record naming `/footer/1/time` | none |
| | 3 | `elementsOf` reading the top level's `footer` before its `inspector` | none: `key-twice-across-lists.json` is then refused at its inspector entry's key |
| | 3 | `elementsOf` reading the `inspector` before the `tabs` | none: `key-twice-tabs-and-inspector.json` is then refused at its Tab's Text |
| | 3 | `elementsOf` reading the `legends` before the `inspector` | none: `key-twice-inspector-and-legends.json` is then refused at its inspector entry's Text |
| | 3 | `elementsOf` reading the `footer` before the `legends` | none: `key-twice-legends-and-footer.json` is then refused at its Legend |
| | 3 | `elementProblems` counting an element's own key after its parts' keys | none: `key-twice-own-and-part.json` is then refused at its Bar's key |
| | 3 | `elementProblems` counting no slot's key | none: `key-twice-slot.json` then breaks nothing |
| | 3 | `elementProblems` leaving `size` off a canvas alone | none: `size-off-canvas.json` then breaks nothing |
| | 3 | `tabs-together` naming the last element that is not a Tab | none: `tabs-together-header.json` is then refused at its Label |
| | 3 | `elementsOf` reading every list of an element of a kind the major does not hold | case 4: `target-in-unknown-kind.json` then breaks nothing, and the Box inside `unknown-kind.json`'s Gauge breaks `canvas-place` |
| | 3 | `elementsOf` reading `children`, `offChildren` and `onChildren` on every kind the major holds | none: `target-in-unknown-field.json` then breaks nothing |
| | 3 | `elementProblems` leaving out the key of an element of a kind the major does not hold | case 4: `key-twice-unknown-kind.json` then breaks nothing, and the Chip's Arrow in `unknown-kind.json` names no element |
| | 3 | `key-twice-unknown-kind.json`'s record entry without its `newer` | none |
| | 3 | `indexProblems` counting keys within one repository alone | none: `key-twice-across-repositories.json` then breaks nothing |
| | 3 | `negative-value.json` given a field at its top level, a second fault | none |
| | 3 | `key-twice.json` given a field at its top level, which its schema refuses | none |
| | 4, newer as recorded | `unknown-kind.json`'s `Gauge` made a Card of the same key, which the schema accepts | none |
| | 4 | `elementProblems` holding a child of a Group whose placement the major does not hold to `canvas-place` | none: `unknown-placement.json` then breaks a rule |
| | 4 | `elementProblems` reading the action and the marks of an element of a kind the major does not hold | none: `unknown-kind.json`'s Gauge then breaks `key-target` |
| | 5, coverage of the form | the Orbit taken out of `containers.json` | none |
| | 5 | `scroll` taken out of `containers.json`'s Group `consequences-column` | none |
| | 5 | `live` taken out of `every-board-kind.json` | none |
| | 6, coverage of refusals | `negative-value.json` and its record entry taken out | none |
| | 7, the fixture boards' index | a board added to `boards/index.json` whose document is missing | case 8, that board having no expected document |
| | 7 | a board added to `boards/index.json` with its document and its expected document, its revision wrong | none |
| | 8, names under fixtures | `boards/example-owner/stray.json` added | none |
| | 8 | a fixture board added, its data document under `boards/` and in the index, with no expected document | none |
| | 8 | a fixture board of two data documents, with an expected document at each one's key | none |
| | 9, the writer's form | `"state": "live"` written on a Card of `containers.json` | none |
| | 9 | the Pulse of `bars-and-marks.json` given the `tone` of the element it stands on | none |
| | 9 | a fixture board added whose expected document writes `"state": "live"` | none |
| | 10, the files byte for byte | `key-twice.json` and its record entry taken out, the list left as it is | none |
| | 10 | the value of `unknown-kind.json`'s Gauge made 41, the list left as it is | none |
| `vocabulary.test.js` | 1, the copy is verbatim | one word of a paragraph of the copy edited | none |
| | 2, every kind a term of the copy | a kind `Dial` added to `element` with its definition, and a Dial element to `containers.json` (not `Gauge`, the newer document's kind, which the schema would then accept) | case 9 of `schema.test.js`, whose list has no Dial |
| | 3, every term a kind | the `Badge` definition and its union entry taken out, and the Badge taken out of the valid documents | case 9 of `schema.test.js` |
| `test/integration/contract/vocabulary.test.js` | 1, every kind a term of the checkout's | `SPARTAN_CHECKOUT_SPARTANUI` naming a copy of the SpartanUI checkout whose `ui.md` lacks the Badge's row | none: the gating set passes |
| | 1 | `SPARTAN_CHECKOUT_SPARTANUI` naming a folder that holds no `docs/nomenclature/ui.md` | none: the gating set passes |

### What cannot be automated

- **Continuous integration's two runs** on the pull request: the install of nine packages on both systems, the test sets
  at Node 22.12.0, the floor (P1), the Windows run's install of the compiler and its type check, and the two check
  names. They are seen on the pull request's checks.
- **The word search** for the names of the committed-text rule, which the commit scan does not find, run by hand in S7.
- **The links**, checked by hand in S7: the relative ones against the tree, and the outside ones against this
  repository's pages and the checkouts of the organization's repositories, as its `links` gives them.
- **The vocabulary check against a SpartanUI checkout beside this one**: continuous integration has none, so the
  integration case is skipped there, with its reason. It is seen passing on a machine with a checkout at the pinned
  commit, `SPARTAN_CHECKOUT_SPARTANUI` set to it, and failing as the table above says, also with the variable set to
  a folder that holds no `ui.md`.
- **The documents' accuracy**: that the README, `CONTRIBUTING.md` and `contract/README.md` describe what exists and
  that every command in them runs as written, as the clean copy of S7 runs them.

### What the tests do not hold

The contract's tests hold the contract's files: the schemas, the token document, the documents to test against and
the pinned copy, as their cases above say. These parts of the change are held by no test of this unit, each by what
the list names instead; [`consequences.md`](consequences.md#7-known-gaps) records them as known gaps.

- **What a reader does.** That every reader accepts each newer document, ignores, defaults, hands off and draws the
  fallback as the rule for versions says, and refuses each invalid one for its rule at its place, is held by the
  readers of #6 and #15 on these documents; here the schemas' refusals and the rules' checks are held. That a reader
  refuses each requirement a schema states, past the kinds of requirement the invalid documents show one by one, is
  held by the schema's statement of it, which cases 7 to 10 of `schema.test.js` hold to this plan's lists, and by the
  readers' own tests.
- **What a writer does.** That a writer makes each key from the data's own identities and keeps it while the element is
  the same, cuts a stamp to the second, and writes the writer's form, and that the index's writer takes the key from a
  checkout and leaves out and names a board whose key breaks the rule, are held by the writers' own tests (#6, #8 to
  #12, #22); here the hand-written documents keep the form (cases 2 and 9 of `fixtures.test.js`).
- **What a renderer draws.** The meaning of each kind, field, mark, action and placement (a ShareBar's shares, a time in
  the reader's zone, a canvas's places, what an action does) is held by the renderers' tests (#7, #25, #26, #34); here
  the form that carries it is held.
- **The workflow.** No test reads `ci.yml`: the install before the test sets in both runs, with no condition on it or
  on the step that runs the test sets, and the type check's condition. Its comments and `CONTRIBUTING.md` state them,
  a change to it is checked against them by hand, and the runs on the change's pull request show them.
- **What a file imports.** No test reads the imports: that a test imports, of what `npm ci` installs, only Ajv, and
  that code under `src/` and `bin/` imports no package, are the coding rule of `CONTRIBUTING.md`, checked by hand in
  each change.
- **The token document against the templates.** The tests hold the slots to `GUIDANCE.md`'s table, the ramps to their
  shares of the document's own `plain` and `surface`, and the names to the schemas; they read no template, so the
  neutrals, the statuses, the accent and the kinds of work follow the templates by hand.
- **The pinned copy against SpartanUI's head.** The copy is held to its recorded SHA-256 on every machine, not to
  SpartanUI's `ui.md` as it moves; where a SpartanUI checkout stands beside this one, or the variable names one, the
  integration set's case holds every kind to it, and where none stands and the variable names none, as in continuous
  integration, that case is skipped.
- **Whole numbers written with a fraction.** `JSON.parse` reads `12.0` as `12`, so no test sees a document that
  writes one (P4); #15's reading of every document refuses one. A number that is not whole, `2.5`, is refused by
  `value-not-whole.json`.
- **A stamp that names no instant as written.** The stamp's pattern holds its form and not the calendar:
  `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z` meet it, and the platforms read them three
  ways ([Current state](#current-state)): JavaScript's `Date` rolls the first into March, `java.time`'s
  `Instant.parse` refuses it, and its `OffsetDateTime.parse` refuses all three. The readers of #6 and #15 treat each
  such stamp alike, which their own tests hold.
- **A file's path read on another system.** The `openFile` pattern holds segments split at `/`, none `.` or `..`, and
  no `\`; it does not refuse a segment such as `C:` or one that holds NUL, which Windows and C read otherwise:
  `path.win32.resolve("C:\\repo", "C:/notes.md")` gives `C:\notes.md`. The Opener of #22 joins the path under the
  repository's root and checks that the result, its links followed, stays inside it, which its tests hold.
- **The tests' own checks.** The checks the tests make of the records, of the refusals' places and of the documents'
  form (`readRecord`'s faults, `refusalFaults` and `newerFaults`, `writerFaults`, `termsOf` over CRLF, the status-hue
  rule and the contrast threshold) are each seen failing by a planted file, not by a change to their own code: a change
  to one of them that no file of the tree depends on passes every case, and is seen only by reading the change. The
  helper's reading of the major and its checks of the rules (`majorOf`, `elementsOf`, `elementProblems`,
  `indexProblems`, `tokenProblems`) are held the other way, by the documents that depend on each branch and each place
  they name; an order between two lists that no kind takes together, such as `children` and `offChildren`, no document
  can show, and the contract states none.
- **A change to a list and to what it lists together.** Each list in a test (the schemas' requirements, bounds, named
  values, references, patterns and defaults, and the files of the folders of documents with their SHA-256) changes in
  the same change as what it lists. A change that weakens a schema, or takes out or changes a document, and changes the
  list the same way passes every case; it is seen by reading the change, where the list's line goes or changes beside
  the file.
- **The words of the schemas.** Each schema's `title` and `description`, and each form's, are its account in words, as
  `contract/README.md` is; no test reads them. A change to them changes nothing a document is checked against, and is
  checked against `contract/README.md` by hand.
- **The layout behind a host.** Reading the documents under one address from a static host or from an HTTP server on
  the machine, and a key resolved against the address there, are #23's, #29's and #30's; here the key's rule and the
  fixture boards' index are held.

## Risks & edge cases

- **An incompatible change to the contract under the same major.** While the contract is Experimental
  ([§9](../architecture.md#9-extension-and-stability)), a change that breaks a reader is made under `/1`, in one commit
  with both languages' types, the documents of `contract/fixtures/` and each fixture board's expected
  `board-elements/1` document. Before #6 and #15 land, only this unit's tests read the contract; after them, such a
  commit touches every reader at once, which the newer and invalid groups then hold alike.
- **A contract shaped before any renderer** ([§12](../architecture.md#12-risks-at-the-systems-level)). The kinds' fields
  are read from the templates and `ui.md`; the preview (#7) and the Compose renderer (#25, #26) may each ask for a field.
  An optional field is additive; anything else is the change above.
- **`ui.md` changing beside a checkout.** On a machine with a SpartanUI checkout beside this one, the integration
  set's case reads that checkout's `ui.md`: a term renamed or removed there fails it locally, while the gating set and
  continuous integration, which read the pinned copy, pass. Its message names the file read; the copy is refreshed only
  with a change to the contract, and the gating set's verdict never depends on what stands outside the repository.
- **Two vocabularies in two other repositories.** A term the contract needs is added in SpartanUI first, then copied
  here; a board kind is added in `.github`'s `boards.md` first.
- **A key rule that shuts out a real board.** A repository or path that breaks the rule (an upper-case path segment, a
  segment that begins with `_`, a name Windows reserves) leaves that board out of an index, named. Every board of the
  organization checked out here meets it today, the longest key at 109 of 160 characters. Lower-casing the owner and the
  repository, which GitHub reads whatever their case, takes no path's case: a data file's path is the skill's, in lower
  case today.
- **The install reaches the npm registry in both runs now.** A registry outage fails both runs at the install, before
  the tests, and the run says so. Nine packages from the lock file, with their integrity, and no cache: a release of
  any of them changes nothing until a pin moves.
- **Ajv's own risk.** A security release of Ajv or of one of its four moves the pin in a change of its own; releases
  before 8.18.0 carry CVE-2025-69873. Ajv runs only in the tests, on the contract's own files.
- **The state boards' text goes stale** until the landing refreshes them: between the change and its landing, they
  still say the tests run with nothing installed.
- **Line endings and revisions.** A revision is the SHA-256 of a file's bytes, and so is the pinned copy's check: a
  checkout that converted LF to CRLF would fail both. `.gitattributes` keeps every text file LF on every system, which
  is what makes the two hold on Windows.
- **The `!` in a key in a shell.** Unquoted, bash reads `!.dashboards` as a history reference; a person typing a key
  quotes it. No script of the change runs a key through a shell.
- **The ramps as values.** A template that changes a share or a neutral changes what a board draws in its HTML and not
  in the token document; the token document follows only by hand. The test holds the ramps to their shares, not to
  the templates.
- **Compatibility, concurrency, performance.** Every surface is new, nothing reads it yet, no code runs at the same
  time as another, and the tests read under two hundred small files.
- **Cross-repository.** Nothing changes in another repository. The pinned copy follows SpartanUI's `ui.md`, and the
  token document follows the dashboards skill's colours, each by hand.

## Version control

- **The branch** is `feat/issue-5-contract`, cut from `main` at `0b137e8`. The change is split into commits by the
  repository's process, this plan and the issue's documents riding with the work. No commit sequence is proposed
  here.
- **What must land together, in this order:**
  1. the validator's pin, the manifest and the lock file together, as `CONTRIBUTING.md` moves any pin
     (`build(dashboards-js)`); the workflow's install moved before the test sets (`ci`); and the revised lines on
     installs, the coding rule, the commands and the README's (`docs`). None of these may follow a test that imports the
     validator, so that no commit leaves such a test without the install before it;
  2. the contract's files and their tests (`feat(contract)`): the schemas, the token document, the documents to test
     against, the pinned copy and its record, the four gating test files with their helper, and the integration
     set's test of the vocabulary in place of `test/integration/.gitkeep`, each test with the files it holds;
  3. the documents (`docs`): `contract/README.md`, the README's status and its line on `contract/`, `CONTRIBUTING.md`'s
     path rule, the CHANGELOG's entry, and the repository foundation's record of its first runs.
- **No version moves.** `dashboards-js` stays at `0.1.0-SNAPSHOT`; the contract has no line of its own. A `build`,
  `ci`, `docs` or `test` change moves none, and the contract's first content is module 1's to release with #13.
- **Kept out of the work's commits:** the uncommitted board files in the working tree, which are not this change's:
  every `plan.json`, `plan.js` and `dashboard.html` under `docs/plans/1-contract-and-dashboards-js/` (this issue's and
  the tracking issue's), and `docs/plans/board.*` and `docs/plans/index.html`.
- **Trailers:** the organization's rule for commit trailers applies to every commit; this plan names none.

## Interfaces with sibling units

Unit `k` of [§11](../architecture.md#11-decomposition) is issue `#(k+3)`. One sibling has landed, #4, and this unit is
pinned to its files as built; the others are pinned to the architecture's slice, as precisely as this unit's side needs.

- **From [#4][i4] `repository-foundation`, as built:** the six set folders and their quoted globs, which reach
  `test/gating/contract/`; the manifest's gating test, whose case on exact pins holds Ajv's and whose layout case allows
  a folder inside a set's folder; the lock file's gating test, which still holds the compiler of every system; the type
  check over `test/**/*.js`; the two check names; `CONTRIBUTING.md`'s rules on the lock file; and the seams of its
  `consequences.md` §4, which this unit keeps: its tests run in the package's set folders and reach the contract at
  `../contract/` from `dashboards-js/`; it rewrites the README's line on `contract/` and `contract/README.md`; as the
  first unit whose tests import a file of the contract, it rewords the workflow's comment above the test step; and as a
  unit whose tests need an installed tool, it moves the install before the test sets in both runs, keeping the two
  check names, and revises the coding rule on tests in the same change.
- **Provides to [#6][i6] `js-elements`:** the form of `board-elements/1` as this plan's tables give it; the rules beyond
  the schema by id (`key-once`, `key-target`, `target-kind`, `tabs-together`, `canvas-place`, `text-or-time`,
  `bar-bounds`, `subject-once`); the four groups of documents with their records, which its validation must match, a
  refusal naming the same rule, a schema keyword or a rule id, at the same place, a JSON Pointer; the newer group, which
  it accepts; the defaults, as the schema's `default` and, for those that depend on the element, its prose; `kind`
  first and every default left out in what its constructors write, the writer's form the valid documents keep; the
  order of keys, by which a refusal of `key-once` names one place whatever order a document writes its fields in; the
  invalid documents that break each branch of each rule, and those of a number that is not whole and of a key that
  holds white space outside ASCII; `at` and `size` ignored on a child of a Group whose placement it does not know; an
  element of a kind it does not know read for its kind and its key alone, and of every element only the fields its
  kind takes, so that the six invalid documents that carry `newer` places are refused for their rule at their place,
  where its reading of the newer part is what finds or misses the key, and the newer `unknown-kind.json`, whose Gauge
  holds an action, a mark and children, is accepted; and Ajv available to its tests by the coding rule. The tests'
  helper is no surface: #6's validation is its own code under `src/elements/`.
- **[#7][i7] `js-preview`:** every valid document drawable; the one-line fallback for a kind it does not know; the
  newer group, drawn with what is newer left out or drawn as the fallback.
- **[#8][i8] to [#11][i11]** (the four boards in JavaScript): a fixture board's data documents go under
  `contract/fixtures/boards/`, at their keys, listed in its `index.json` with their revisions, the SHA-256 of their
  bytes; its one expected `board-elements/1` document goes under `contract/fixtures/expected/`, at the key of the
  board's first data document, in the writer's form; keys made from the data's own identities. The fixtures' test holds
  both as they arrive: the index and the revisions (case 7), the names under `boards/` and `expected/` and each board's
  one expected document (case 8), each expected document valid with no rule broken (case 2) and in the writer's form
  (case 9). #8 creates `expected/`, with its first board.
- **[#12][i12] `js-tooling`:** a `board-elements/1` document as its command writes it: UTF-8, no byte order mark, `kind`
  first, defaults left out, whole numbers, whole-second stamps.
- **[#13][i13] `js-first-release`:** the contract stays Experimental; the README's account of module 1 starts from this
  unit's lines on `contract/` and on `npm ci`.
- **[#15][i15] `kotlin-elements`:** the Kotlin types one per term, closed, under one sealed root with the elements and
  the marks as two sealed branches, a mark never a child; actions and placements as closed families of their own;
  decoding that returns a `Result`; `Json { classDiscriminator = "kind"; ignoreUnknownKeys = true; explicitNulls =
  false; coerceInputValues = true }` with a default deserializer per family and every serializer passed explicitly on
  `wasmJs`; each default of the schemas as its types' default, left out when it writes (the valid documents leave
  every default out, so one read and written back comes back equal); conformance over every document of
  `contract/fixtures/` (each valid one read and written back equal as a JSON value, each invalid one refused for its
  rule at its place, each newer one accepted with its newer part dropped, defaulted or drawn as the fallback); each
  `pattern` read with ECMA-262's meaning, which `java.util.regex` does not give for `\s` and `\S`, with or without
  its Unicode class, so that the keys holding a no-break space and U+FEFF are refused as in JavaScript; the order of
  keys and the documents of each rule's branches, as for #6; an element of a kind it does not know decoded as its kind
  and its key, by the default deserializer of the elements' family, and a field its type lacks dropped, so that the
  rules read the document as #6 reads it, the documents that carry `newer` places among them; a stamp that meets the
  pattern and names no instant as written read as #6 reads it; the palette's values and names from
  `contract/tokens/tokens.json`. P2 and P4 are its to prove.
- **[#16][i16] `kotlin-view-state`:** what is open on a board (the shown Tab of each tablist, the open Disclosures, each
  Switch's position) rebinds by the elements' keys; the selection by `subject` and the `select` action's `keys`.
- **[#17][i17] `kotlin-board-source`:** the board kind ids; which kind a data document belongs to, by the schema it
  names.
- **[#18][i18] to [#21][i21]** (the four boards in Kotlin): each board's document, on `jvm` and on `wasmJs`, equal to
  its fixture board's expected `board-elements/1` document, which #8 to #11 commit under `contract/fixtures/expected/`;
  its keys made from the data's own identities, as the JavaScript code makes them.
- **[#22][i22] `kotlin-desktop-workspace`:** writes the index: the key rule (owner and repository from the checkout's
  GitHub remote), the revision as the SHA-256 of the document's bytes, the `file:` URLs from `Path.toUri()`, a board whose
  key breaks the rule or is taken left out and named. Its Opener joins an `openFile` path under the repository's root
  and opens it only if the result, its links followed, stays inside the root, since the path's pattern lets a segment
  such as `C:` or one that holds NUL through.
- **[#23][i23] `project-site`:** publishes `contract/fixtures/boards/` with the Pages workflow's defaults, no dot-led
  segment being under it; may serve `contract/schema/` at the `$id` addresses; observes GitHub Pages' headers and cache
  lifetime (P6).
- **[#24][i24] `compose-theme`:** the token document's tones, text roles and values; one set of neutrals (P8).
- **[#25][i25] and [#26][i26]** (the Compose renderer): one renderer per kind and per mark; the four placements; the
  canvas, with `at` and `size` on its children.
- **[#29][i29], the Compose application for the browser:** reads `index.json` and each document by its key relative to
  the address; reads again what changed; a static host's cache may delay a revision.
- **[#30][i30], the HTTP server on the machine:** answers `index.json` and the keyed documents only, as
  `application/json` with no `charset`, with `X-Content-Type-Options: nosniff` and `Cache-Control: no-cache`, and takes
  no path from a request.
- **[#31][i31] and [#32][i32]** (the first releases of modules 2 and 3): the contract stays Experimental at each; it
  graduates once the Compose applications have drawn every kind on the organization's own boards
  ([The rule for versions](#the-rule-for-versions)).
- **[#33][i33] `spartan-layout`:** the four placements, and the canvas with `at` and `size` on its children.
- **[#34][i34] `spartan-window`:** each kind and each mark mapped onto SpartanUI's element of the same name.

## Sequencing & follow-ups

**Order.** S1, then S2 to S5, then S6, then S7. S1 comes first so that no test imports the validator before it is
installed in both runs. S2 comes before S3 to S5, whose tests compile its schemas; S3, S4 and S5 depend only on S2 and
may be built in any order among them. S6 comes after the files it describes, and S7 last.

**Follow-ups this unit leaves**, each its own work:

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The first fixture board, its data documents under their keys, its entry in the fixture boards' index and its expected `board-elements/1` document; `contract/fixtures/expected/` created | [#8][i8], then #9 to #11 | The fixture boards' index lists a board, and both languages are held to one expected document per board |
| The project site serves `contract/schema/` at the `$id` addresses, and its first deployment shows GitHub Pages' headers and cache lifetime | [#23][i23] | The `$id`s resolve; P6 settled |
| A new term in the contract: added to `ui.md` in SpartanUI first, then the copy and its record refreshed with the kind | the change that needs the term | The vocabulary check keeps holding |
| The state boards' colours (the visibility ramp, a system board's sides) as tones | the design's follow-up F1 | The state boards drawn from the contract |
| A new release of Ajv or of one of its four | a change of its own, the manifest and the lock file together | The validator kept current |

## Considerations

None. Every call this unit needs is made above, with its reason.

[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i15]: https://github.com/SpartanLaboratories/.dashboards/issues/15
[i16]: https://github.com/SpartanLaboratories/.dashboards/issues/16
[i17]: https://github.com/SpartanLaboratories/.dashboards/issues/17
[i18]: https://github.com/SpartanLaboratories/.dashboards/issues/18
[i21]: https://github.com/SpartanLaboratories/.dashboards/issues/21
[i22]: https://github.com/SpartanLaboratories/.dashboards/issues/22
[i23]: https://github.com/SpartanLaboratories/.dashboards/issues/23
[i24]: https://github.com/SpartanLaboratories/.dashboards/issues/24
[i25]: https://github.com/SpartanLaboratories/.dashboards/issues/25
[i26]: https://github.com/SpartanLaboratories/.dashboards/issues/26
[i29]: https://github.com/SpartanLaboratories/.dashboards/issues/29
[i30]: https://github.com/SpartanLaboratories/.dashboards/issues/30
[i31]: https://github.com/SpartanLaboratories/.dashboards/issues/31
[i32]: https://github.com/SpartanLaboratories/.dashboards/issues/32
[i33]: https://github.com/SpartanLaboratories/.dashboards/issues/33
[i34]: https://github.com/SpartanLaboratories/.dashboards/issues/34
