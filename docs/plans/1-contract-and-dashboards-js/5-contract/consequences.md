# Issue #5 — The contract (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#5][i5], unit `contract` of
  [`../architecture.md`](../architecture.md#11-decomposition), the second unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `0b137e8`.
- **Related:** [`plan.md`](plan.md) ([Assumptions](plan.md#assumptions), whose outcome is section 8,
  [Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for the values fixed at each seam,
  [What the tests do not hold](plan.md#what-the-tests-do-not-hold), which section 7 records with what the build leaves
  besides, and [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order);
  [`final-implementation.md`](final-implementation.md) for what was built, its measurements and its deviations from the
  plan; [`research/README.md`](research/README.md).

## 1. Published artifacts

None. The contract is data in `contract/`, read as files by the modules' tests; it has no package, no build module and
no version line of its own. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version
moves, and no tag or release is made. The contract's first content is released with module 1 ([#13][i13]). Each
schema's `$id` is an address under the project site that nothing serves until [#23][i23] (section 6).

## 2. Blast radius in this repository

- **New in `contract/`:** the three schemas, `schema/board-elements/1.schema.json`, `schema/board-index/1.schema.json`
  and `schema/board-tokens/1.schema.json`; the token document, `tokens/tokens.json`; for each schema, the folders
  `fixtures/<schema name>/valid/`, `invalid/` and `newer/` with their records `valid.json`, `invalid.json` and
  `newer.json`; the fixture boards' index, `fixtures/boards/index.json`, which lists no board; and the pinned copy of
  SpartanUI's vocabulary, `vocabulary/ui.md`, with its record, `vocabulary/source.json`. `fixtures/expected/` is named
  in `contract/README.md` and created by the first fixture board (section 6).
- **New in `dashboards-js/`:** the contract's gating tests, `test/gating/contract/schema.test.js`, `tokens.test.js`,
  `fixtures.test.js` and `vocabulary.test.js`, and their helper module, `test/gating/contract/support.js`, which no set
  runs as a test; and the integration set's first test, `test/integration/contract/vocabulary.test.js`, which imports
  that helper, reads a SpartanUI checkout beside this repository's, or the one `SPARTAN_CHECKOUT_SPARTANUI` names, is
  skipped, with its reason, where none stands and the variable names none, and fails where the variable names a folder
  that holds no `ui.md`. `test/integration/.gitkeep` is taken out.
- **Changed:** `dashboards-js/package.json`, whose `devDependencies` gain `ajv` at `8.20.0`, and `package-lock.json`,
  which gains Ajv and its four packages; `.github/workflows/ci.yml`, which installs before the test sets in both runs;
  `README.md` (its status, its commands, its line on continuous integration and its line on `contract/`);
  `CONTRIBUTING.md` (the coding rules on development dependencies, on what a test imports and on where a test of the
  contract sits; the commands; continuous integration); `contract/README.md`, rewritten; `CHANGELOG.md`, a second
  bullet under `## [Unreleased]`; and the repository foundation's
  [`consequences.md`](../4-repository-foundation/consequences.md), three additions that record its first runs.
- **The commands change.** `npm test` and `npm run test:<set>` now need `npm ci` first, since the contract's tests
  import Ajv: in a clone with no `node_modules`, `npm test` fails at that import. `npm ci` installs nine packages from
  the lock file and reaches the npm registry.
- **Continuous integration** installs in both runs before the test sets, under the same two check names. An outage of
  the npm registry now fails both runs at the install, before any test runs.
- **The test sets.** The gating set grows from three test files to seven, and the integration set from none to one;
  both run on every `npm test`, the integration set's case skipped in continuous integration, which has no SpartanUI
  checkout.
- **Line endings.** Each revision in the fixture boards' index and the pinned copy's SHA-256 are taken over a file's
  bytes, so both rest on `.gitattributes`, which checks every text file out with LF, on Windows too.
- **What goes stale:** the repository's state boards under `docs/dashboards/` say that the test sets run with nothing
  installed until they are refreshed at the landing (section 6). The issue's own board files are generated and no part
  of the change.
- **What refers to the new files:** the design ([§5](../architecture.md#5-the-repositorys-layout),
  [§6.1](../architecture.md#61-the-contract-contract)), the README and `contract/README.md`. The architecture needs no
  change.

## 3. Adoption

Nothing to adopt. The repository held no reader or writer of the documents, and no file in it uses a mechanism this
unit replaces. Two sources outside the repository are followed by hand and neither changes: the boards' colour coding,
as `GUIDANCE.md` §1, `palette.js` and the templates of the dashboards skill hold it, which the token document takes and
the tokens' test ports (`palette.js` is not edited); and SpartanUI's `docs/nomenclature/ui.md`, copied byte for byte
at `721762d`. The HTML boards keep drawing from their templates; the documents' first readers are [#6][i6] and
[#15][i15].

## 4. Sibling units

One sibling has landed, [#4][i4], and this unit is pinned to its files as built; every later unit is pinned to the
architecture's slice. The values fixed at each seam are given in full in
[`plan.md`](plan.md#interfaces-with-sibling-units), and the build departs from none of them
([`final-implementation.md`](final-implementation.md#deviations)); what binds each later unit, as built:

- **Every unit that adds to `dashboards-js` or tests in it, [#6][i6] to [#13][i13]:** a test imports Node's own
  modules, the package's own files and, of what `npm ci` installs, only Ajv, as
  `import { Ajv2020 } from "ajv/dist/2020.js"`; code under `src/` and `bin/` imports no package; both runs install
  before the test sets; a test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it
  tests below `contract/`, and shares the helper module of `test/gating/contract/support.js`, a test of another set
  importing it from there; a test that reads another repository's checkout is an integration test, skipped with its
  reason where that checkout is not there and no variable names one, and failing where a variable names a folder that
  does not hold the file it reads. The gating set holds the contract on every `npm test`.
- **Every unit that adds to `contract/`:** a document or a record added to, changed in or taken out of
  `contract/fixtures/<schema name>/` changes its line of the list of case 10 of `fixtures.test.js`, the path and the
  SHA-256 of its bytes, in the same change; a document comes with its record entry (case 1), a valid one in the
  writer's form (case 9), and the coverage stays whole: every field of every form of the three schemas written in a
  valid document (case 5), every refusing keyword refused (case 6); a schema changed stays strict and within the core
  of 2020-12 (cases 1 and 3 of `schema.test.js`), a keyword outside the core entering only with a change to the
  helper's `SCHEMA_KEYWORDS` or `REFUSING_KEYWORDS` and a document it refuses, with its unions as case 4 holds them and
  each form whole, each type one type (case 8); a required name, a bound, a named value, a reference or a pattern
  added, dropped or changed updates the lists of cases 9 and 10 in the same change, a pattern with the values it
  accepts and refuses; a default added, dropped or moved updates the list of case 7; a rule beyond a schema added or
  changed comes with an invalid document for each of its branches; a kind or a field added later names a key that
  stands only inside it from inside it alone, and the tests' helper reads which lists and parts each kind takes from
  the schema, by `majorOf`, with no list of kinds of its own; a kind added waits for its term in SpartanUI's `ui.md`,
  and the pinned copy and its record are refreshed in the same change (the gating set's `vocabulary.test.js`); a field
  named `default`, `enum` or `const` comes with a change to the helper's `defaultsIn`, which reads a field so named as
  that keyword (section 7).
- **[#6][i6] `js-elements`:** builds and validates `board-elements/1` documents in its own code under `src/elements/`:
  the form as the plan's tables give it; the eight rules beyond the schema by id; a refusal that names the same rule or
  schema keyword at the same place, a JSON Pointer; the newer group accepted; the defaults as the schema's `default`
  and, where they depend on the element, its prose; `kind` first and every default left out in what it writes; the
  order of keys, by which a refusal of `key-once` names one place whatever order a document writes its fields in, and
  the invalid documents of each rule's branches; `at` and `size` ignored on a child of a Group whose placement it does
  not know; an element of a kind it does not know read for its kind and its key alone, and of every element only the
  fields its kind takes, so that the six invalid documents that carry `newer` places are refused for their rule at their
  place and `unknown-kind.json`, whose Gauge holds an action, a mark and children, is accepted; a stamp that meets the
  pattern and names no instant as written read as #15 reads it; and, with its documents, the reading of an element of a
  kind it does not know that carries no key, or a key that is no string or holds white space, or that stands in the
  top level's `tabs` or `legends` (section 6). The tests' helper is no surface.
- **[#7][i7] `js-preview`:** every valid document drawn; the one-line fallback for a kind it does not know; the newer
  group drawn with what is newer left out or as the fallback.
- **[#8][i8] to [#11][i11]** (the four boards in JavaScript): each fixture board's data documents under
  `contract/fixtures/boards/` at their keys, listed in its `index.json` with their revisions; its one expected
  `board-elements/1` document under `contract/fixtures/expected/` at the key of its first data document, in the
  writer's form; the keys made from the data's own identities. #8 creates `expected/`, and the fixtures' test holds
  each as it arrives (cases 2, 7, 8 and 9), case 8 failing a board with no expected document or with one at another
  key.
- **[#12][i12] `js-tooling`:** a document as its command writes it: UTF-8 with no byte order mark, `kind` first,
  defaults left out, whole numbers, whole-second stamps.
- **[#13][i13] `js-first-release`:** the contract stays Experimental; the README's account of module 1 starts from this
  unit's lines on `contract/` and on `npm ci`.
- **[#15][i15] `kotlin-elements`:** one type per term, closed, under one sealed root with the elements and the marks as
  two sealed branches, a mark never a child; actions and placements as closed families of their own; decoding that
  returns a `Result`, with `Json { classDiscriminator = "kind"; ignoreUnknownKeys = true; explicitNulls = false;
  coerceInputValues = true }`, a default deserializer per family and every serializer passed explicitly on `wasmJs`;
  each default of the schemas as its types' default, left out when it writes; conformance over every document of
  `contract/fixtures/`; each `pattern` read with ECMA-262's meaning of `\s` and `\S`, which `java.util.regex` does not
  give, with or without its Unicode class, so that the keys holding a no-break space and U+FEFF are refused as in
  JavaScript; the order of keys and the documents of each rule's branches, as for #6; an element of a kind it does not
  know decoded as its kind and its key by the elements' default deserializer, and a field its type lacks dropped, so
  that the rules read a document as #6 reads it, the documents that carry `newer` places among them; a stamp that
  meets the pattern and names no instant as written read as #6 reads it, and an element of a kind it does not know with
  no key or another key read as the documents #6 adds say (section 6); the palette's names and values from
  `contract/tokens/tokens.json`. P2 and P4 are its to prove (section 8).
- **[#16][i16] `kotlin-view-state`:** what is open on a board rebinds by the elements' keys; the selection by `subject`
  and the `select` action's `keys`.
- **[#17][i17] `kotlin-board-source`:** the board kind ids; a data document's kind by the schema it names.
- **[#18][i18] to [#21][i21]** (the four boards in Kotlin): each board's document, on `jvm` and on `wasmJs`, equal to
  its fixture board's expected `board-elements/1` document; its keys made from the data's own identities, as the
  JavaScript code makes them.
- **[#22][i22] `kotlin-desktop-workspace`:** writes the index by the key rule, each revision the SHA-256 of a document's
  bytes, each place a `file:` URL from `Path.toUri()`, and a board whose key breaks the rule or is taken left out and
  named. Its Opener joins an `openFile` path under the repository's root and opens it only if the result, its links
  followed, stays inside the root (section 7). The names Windows reserves are read again before it writes the first
  index (section 6).
- **[#23][i23] `project-site`:** publishes `contract/fixtures/boards/` with the Pages workflow's defaults, no segment
  under it beginning with a dot; may serve `contract/schema/` at the `$id` addresses; observes GitHub Pages' headers and
  cache lifetime (P6).
- **[#24][i24] `compose-theme`:** the token document's tones, text roles and values; one set of neutrals (P8).
- **[#25][i25] and [#26][i26]** (the Compose renderer): one renderer per kind and per mark; the four placements; the
  canvas, with `at` and `size` on its children.
- **[#29][i29], the Compose application for the browser:** reads `index.json` and each document by its key, relative
  to the address; reads again what changed; a static host's cache may delay a revision.
- **[#30][i30], the HTTP server on the machine:** answers `index.json` and the keyed documents only, as
  `application/json`, and takes no path from a request.
- **[#31][i31] and [#32][i32]** (the first releases of modules 2 and 3): the contract stays Experimental at each.
- **[#33][i33] `spartan-layout`:** the four placements, and the canvas with `at` and `size` on its children.
- **[#34][i34] `spartan-window`:** each kind and each mark mapped onto SpartanUI's element of the same name.

## 5. Neighbouring issues

- **[#4][i4]**, closed: the repository foundation this unit builds on. This change records the outcome of its first
  runs in its `consequences.md`, by a closed mark and a dated note, as a landed document takes them.
- **[#6][i6]** and **[#15][i15]**, open, are blocked by #5 and can start once it lands.
- **[#1][i1]**, the tracking issue: #5 is the second of its units, #4 to #13, which land in that order.
- **Outside this repository:** nothing changes. The names the architecture's section 6 introduces are not in
  `.github`'s `boards.md` yet, and every committed file of this unit words around them. A term the contract needs is
  added to SpartanUI's `ui.md` first, and a board kind to `boards.md` first.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **Closed** ([pull request 38][pr38]; section 8). Both runs of continuous integration on the change's pull request, each installing nine packages before the test sets, the tests at Node 22.12.0, and the Windows run's type check; in the Windows run, case 10 of `fixtures.test.js` and the pinned copy's case, which hold the 106 listed files and the copy to their SHA-256 on a checkout made on Windows | The change's pull request, before it merges | Acceptance 6 of [`plan.md`](plan.md#requirements) shown (item 6 of [`final-implementation.md`](final-implementation.md#acceptance)), P1 settled (section 8), and the line endings of section 2 shown on Windows |
| The repository's state boards, whose text on the test sets running with nothing installed goes stale with this change | The landing, which refreshes them | The state boards say that the test sets run after `npm ci` |
| **Noted 2026-12-28 ([issue 11][i11]):** two more issue and tracking boards are added, and the sixteen show their other Tabs. **Noted 2026-12-27 ([issue 10][i10]):** the issue and tracking boards' sixteen are added. **Noted 2026-12-26 ([issue 9][i9]):** the org work board's two are added. **Closed** ([issue 8][i8]): three fixture boards, their index's entries and their expected documents. The first fixture board: its data documents under their keys, its entry in the fixture boards' index and its expected `board-elements/1` document; `contract/fixtures/expected/` created | [#8][i8], then #9 to #11 | The fixture boards' index lists a board, and both languages are held to one expected document per board |
| The project site serves `contract/schema/` at the `$id` addresses, and its first deployment shows GitHub Pages' headers and cache lifetime | [#23][i23] | The `$id`s resolve; P6 settled |
| A new term in the contract: added to `ui.md` in SpartanUI first, then the pinned copy and its record refreshed with the kind | The change that needs the term | The vocabulary check keeps holding |
| The state boards' colours (the visibility ramp, a system board's sides) as tones | The design's follow-up F1 | The state boards drawn from the contract |
| A release of Ajv, or of one of its four packages, after 8.20.0 | A change of its own, the manifest and the lock file together, from a tree with no `node_modules` | The validator kept current |
| **Closed** ([issue 6][i6]; section 8). How a reader takes an element of a kind it does not know that carries no key, or a key that is no string or holds white space, or that stands in the top level's `tabs` or `legends`: documents for each, recorded as invalid, by the keyword and the place the schema refuses them at, or as newer, as the rule for versions then says; and one reading in the helper of an entry with a kind and no key (section 7) | [#6][i6], the first reader of the documents, with [#15][i15] held to the same documents | The rule for versions stated for these cases, and both languages held to one reading of them |
| **Closed** ([issue 6][i6]; section 8). Microsoft's page on the names Windows reserves, read again from a machine that can reach it: whether it lists `COM0` and `LPT0`, which the plan's dated reading of it ([Current state](plan.md#current-state)) says it does not, and which the key's rule lets through | A change of its own, before [#22][i22] writes the first index | If the page lists them: the key's rule in `contract/README.md`, the pattern of both schemas' `documentKey` (`com[0-9]` and `lpt[0-9]`) and a refused key for each, in that one change; if not, nothing changes |

## 7. Known gaps

The contract's tests hold the contract's files: the schemas, the token document, the documents to test against and the
pinned copy ([`plan.md`, What the tests do not hold](plan.md#what-the-tests-do-not-hold)). These parts of the change
are held by no test of this unit.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| **Noted 2026-12-22 ([issue 6][i6]):** the first reader is `validate` of `dashboards-js`, held to every valid, newer and invalid document by `test/gating/elements/validate.test.js`; the Kotlin reader's tests are [#15][i15]'s. What a reader does with the documents: each newer one accepted, with what is newer ignored, defaulted, handed off or drawn as the fallback, and each invalid one refused for its rule at its place | The readers' own tests over these documents, [#6][i6] and [#15][i15]; the rule for versions in `contract/README.md` and in each schema's `description` | A reader that refuses a newer document, or accepts an invalid one, passes every test here; until #6 and #15 land, no reader exists to fail |
| **Noted 2026-12-28 ([issue 11][i11]):** the keys of the issue and tracking boards' other Tabs are held in the same way. **Noted 2026-12-27 ([issue 10][i10]):** the issue and tracking boards' keys are held in the same way. **Noted 2026-12-26 ([issue 9][i9]):** the org work board's keys are held in the same way. **Noted 2026-12-25 ([issue 8][i8]):** the work board's keys are made from the data's identities, held by its component tests and its expected documents; the other kinds' are #9 to #11's. **Noted 2026-12-22 ([issue 6][i6]):** the constructors of `dashboards-js` write `kind` first and leave every default out, held by their component tests and the rebuild case of `test/gating/index.test.js`, and refuse a stamp with a fraction of a second; keys made from the data's own identities are the kinds' code's, [#8][i8] to [#11][i11], and the index's writer's, [#22][i22]. What a writer does: keys made from the data's own identities and kept while an element is the same, stamps cut to the second, the writer's form; the index's writer taking each key from a checkout and leaving out, and naming, a board whose key breaks the rule | The writers' own tests ([#6][i6], [#8][i8] to [#12][i12], [#22][i22]); here the hand-written documents keep the form (cases 2 and 9 of `fixtures.test.js`) | A writer that writes a default or puts `kind` later still writes a valid document; a key that changes across a rewrite closes what was open on a board; a Kotlin document read and written back comes back unequal |
| **Noted 2026-12-23 ([issue 7][i7]):** the first drawing of the documents is the preview of `dashboards-js`; `test/gating/preview/page.test.js` holds what it shows of every valid and every newer document. The renderers of the boards are still to come. What a renderer draws: the meaning of each kind, field, mark, action and placement | The renderers' tests ([#7][i7], [#25][i25], [#26][i26], [#34][i34]) and `contract/README.md`'s account of the form | Two renderers draw one document differently, which only their own tests show |
| No test reads `.github/workflows/ci.yml`: the install before the test sets in both runs, with no condition on it or on the step that runs the test sets, and the type check's condition | The workflow's comments and `CONTRIBUTING.md`'s section on continuous integration, against which each change to the workflow is checked by hand; the runs on the change's pull request | A condition that skips the install fails the test sets at the import; one that skips the test step reports success with no test run, which only the run's log shows |
| **Noted 2026-12-23 ([issue 7][i7]):** the same test now holds every file of `src/` and `bin/` to import no package; a test's imports are still checked by hand. **Noted 2026-12-22 ([issue 6][i6]):** `test/gating/src.test.js` now holds every file of `dashboards-js/src/elements/` and `src/kinds/` to import only files of `src/`; what the entry point, `src/index.js`, imports is a [known gap of issue 6](../6-js-elements/consequences.md#7-known-gaps), and a test's imports are still checked by hand. No test reads what a file imports: a test imports, of what `npm ci` installs, only Ajv, and code under `src/` and `bin/` imports no package | The coding rule of `CONTRIBUTING.md`, checked by hand in each change | A test that imports another installed package passes in both runs; a module of `src/` that imports Ajv passes every test and the type check, and fails where the package is used without its development dependencies |
| The token document against the templates: the neutrals, the statuses, the accent and the kinds of work follow the templates of the dashboards skill by hand; only the slots, held to `GUIDANCE.md`'s table, and the ramps, held to their shares of the document's own ink and surface, are tested | The token document's `From` column in [`plan.md`](plan.md#contracttokenstokensjson), against which a change to a template is checked by hand | A template changes a colour, the token document keeps the old one, and the HTML boards and the Compose applications draw one tone in two colours |
| The pinned copy against SpartanUI's head: the copy is held to its recorded SHA-256 on every machine, not to `ui.md` as it moves | `source.json`, which names the commit; the integration set's case, which holds every kind to a SpartanUI checkout beside this one, or to the one `SPARTAN_CHECKOUT_SPARTANUI` names, where there is one, and is skipped where there is none and the variable names none | A term renamed or removed in SpartanUI: the gating set and continuous integration pass on the copy, and a machine with a SpartanUI checkout beside this one fails the integration case |
| A whole number written with a fraction, `12.0`, which `JSON.parse` reads as `12`, so no test here sees one (P4); a number that is not whole, `2.5`, is refused here | No writer writes one; [#15][i15]'s reading of every document | A hand-written document with `12.0` passes here and is refused by the Kotlin reader |
| **Noted 2026-12-22 ([issue 6][i6]):** the validation of `dashboards-js` is held to Ajv for each required field, type, pattern, minimum and shortest list of every form in the valid documents, by the case of `test/gating/elements/validate.test.js` that changes a valid document in one place. That a reader refuses each requirement a schema states, past the kinds of requirement the invalid documents show one by one | The schemas' statement of each, held to the plan's lists by cases 7 to 10 of `schema.test.js`; the readers' own tests, [#6][i6] and [#15][i15] | A reader that skips a requirement no invalid document shows, such as a bound or a pattern, passes every test here |
| **Closed** ([issue 6][i6]; section 8). A stamp that meets the pattern and names no instant as written: `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z`, `2026-12-31T23:59:60Z` | The readers' own tests, [#6][i6] and [#15][i15], which treat each such stamp alike | JavaScript's `Date` rolls the first into March and reads the second as the next midnight, while `java.time`'s `Instant.parse` refuses the first and its `OffsetDateTime.parse` all three: one document reads as two times, or as a time in one language and as invalid in the other |
| A file's path with a segment that another system reads otherwise, such as `C:` or one that holds NUL, which the `openFile` pattern lets through | The Opener of [#22][i22], which joins the path under the repository's root and opens it only if the result, its links followed, stays inside it, and its tests | An Opener that resolves the path as written opens `C:\notes.md` on Windows, outside the repository |
| The tests' own checks: `readRecord`'s faults, `refusalFaults` and `newerFaults`, `writerFaults`, `termsOf` over CRLF, the status-hue rule and the contrast threshold; and `defaultsIn`, which reads a field named `default` under `properties` as a stated default and does not look inside a field named `enum` or `const`; no field of the three schemas has one of these names | Each seen failing by a planted file ([`plan.md`, Each case seen failing once](plan.md#each-case-seen-failing-once)); reading each change to them; for `defaultsIn`, the rule of section 4 for a field so named | A change to one of them that no file of the tree depends on passes every case, and a later document it should refuse passes with it; a field so named, added with no change to `defaultsIn`, puts a default that is none into case 7's reading of the schema, or keeps one out of it |
| **Noted 2026-12-22 ([issue 6][i6]):** a reader that gets an edge of `board-elements/1` wrong no longer passes: the validation of `dashboards-js` is held on each edge the row lists for it, and on the order of a document's problems, by `test/component/elements/rules.test.js` and `order.test.js`. A change to the helper's check of an edge still passes every case, and the edges of `board-index/1`'s `repository-once` and of `board-tokens/1`'s `names-once` stay as they were. Edges of the rules beyond the schemas that no document shows: `canvas-place` for a child of a Group placed by `wrap` or `grid`; `key-target` for an action whose `target` is a bar's part; a key among the `parts`, `slots` or `steps` of an element of a kind the reader does not know, and `offChildren`, `onChildren`, `slots` or `steps` in a field an element's kind does not take; `repository-once` for two repositories whose names differ only in the case of the repository's name; `names-once` for a text role twice or missing, and for a name the major lacks, twice; a key a third time, and a third inspector entry for one key; a SlotBar with an empty `slots`; the order in which the helper gives one document's problems | The helper's check of each, read with each change to it; [the branches the plan lists](plan.md#the-board-elements1-schema), each broken by an invalid document at its place; the readers' own tests, [#6][i6] and [#15][i15] | A change to the helper's check of one of these edges passes every case, and so does a reader that gets one wrong |
| **Noted 2026-12-22 ([issue 6][i6]):** the `$` of the stamp's pattern is now held: `2026-12-20T14:07:00Zjunk` and the stamp followed by a line feed are among its refused values in `schema.test.js` and in the package's copy of the lists. The `^` of `openLink`'s `href` and of `board-tokens/1`'s `colour` stay as they were. Three anchors that no listed value holds: the `^` of `openLink`'s `href` pattern, the `^` of `board-tokens/1`'s `colour` pattern and the `$` of the stamp's pattern | Each pattern as written, which refuses `javascript:alert(1)//https://example.com/`, `x#2a78d6` and `2026-12-20T14:07:00Zjunk`; reading each change to a pattern. One refused value more in each of the three lists of case 10 of `schema.test.js` would hold them | A pattern without one of the three anchors passes every case, and accepts an address after another scheme, a colour after another character, or a stamp with text after its `Z` |
| A document recorded by a schema keyword is not asked to break no rule beyond the schema: its case holds that its errors lie at its record's place. None of the tree's 31 breaks a rule | Each document's record and its `about`, read with each document added | A document refused by its keyword that also breaks a rule passes, and a reader that refuses it for the rule refuses it at a place other than its record's |
| **Closed** ([issue 6][i6]; section 8). An element of a kind the reader does not know that carries no key, or a key that is no string or holds white space, or that stands in the top level's `tabs` or `legends`, which no document shows; and the helper's two readings of an entry with a kind and no key, which `elementsOf` skips and the check of `tabs-together` counts as an element of another kind | The rule for versions in `contract/README.md`, in words: a reader reads of such an element its kind and its key, and refuses a list of Tabs or of Legends that holds another kind; the documents of the follow-up in section 6 | A record that names such an element's place as newer passes, since the schema's errors lie there, though a typed reader cannot decode an element with no key, and the rule for versions refuses a list of Tabs or of Legends that holds a later kind; no verdict of the tree rests on the helper's two readings, since the schema refuses an entry with no key at a place that is not newer |
| A change to a list and to what it lists together: each list in a test (the schemas' requirements, bounds, named values, references, patterns and defaults, and the files of the folders of documents with their SHA-256) changes in the same change as what it lists | Reading the change, where the list's line goes or changes beside the schema or the file it lists | A change that weakens a schema, or takes out or changes a document, and changes the list the same way passes every case |
| The words of the schemas: each schema's `title` and `description`, and each form's; and the order of each union's branches, which the plan gives for the elements as `ui.md`'s | `contract/README.md`, against which a change to them is checked by hand; case 4 of `schema.test.js`, which holds each branch but not their order | A description that says otherwise than `contract/README.md`, or two branches exchanged, passes every case, though nothing a document is checked against changes |
| The documents under one address behind a host: a static host or the HTTP server on the machine, and a key resolved against the address there | The key's rule and the fixture boards' index, held here; [#23][i23], [#29][i29] and [#30][i30], which read and serve them | A host that leaves out a file or sends a stale revision; the key rule keeps every segment that begins with a dot out of a key |
| An outside link not requested: one into another of the organization's repositories is held to a checkout of that repository's `main`, and one to a site the machine that builds the change cannot reach (keepachangelog.com, which the CHANGELOG links to) is named in `final-implementation.md` ([`plan.md`, S7](plan.md#s7--the-checks)) | The checkouts beside this one, which S7 reads; a reader who follows the link | A file or heading that the checkout holds and the web no longer serves (a repository made private, a heading renamed since the checkout was taken), or a moved page of the other site, passes S7 |

## 8. The plan's assumptions, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed, and none is settled by this unit's build alone: P1 rests
on continuous integration's runs on the change's pull request (section 6), and each of the others on a later unit, as
its bullet says. The table there says what changes if one is false.

> **Settled 2026-12-22 ([pull request 38][pr38]; [issue 6][i6]):** P1 held. On the pull request (its head `3c89fa4`,
> [run 50691850374](https://github.com/SpartanLaboratories/.dashboards/actions/runs/50691850374)) and again on `main`
> after it merged as `405e6ac`
> ([run 50692095220](https://github.com/SpartanLaboratories/.dashboards/actions/runs/50692095220)),
> `dashboards-js (Linux)` and `dashboards-js (Windows)` both passed at Node 22.12.0: each installed nine packages from
> the lock file and ran 59 tests, 58 passing and the integration set's one case skipped. The Windows run's type check
> passed, and so did case 10 of `fixtures.test.js` and the pinned copy's case on its checkout, so acceptance 6 of
> [`plan.md`](plan.md#requirements) is shown and the line endings of section 2 hold on Windows: the first follow-up of
> section 6 is closed. The two other follow-ups of section 6 that [issue 6][i6] took up are closed too: an element of
> a kind a reader does not know with no usable key, whose five documents, the contract's words and the helper's one
> reading of an entry with a kind and no key are in place; and Microsoft's page, read again on 2026-12-22, which lists
> neither `COM0` nor `LPT0`, so the key's rule, both `documentKey` patterns and the refused keys stay as they are. So
> are the two known gaps of section 7 on a stamp that names no instant, which the stamp's pattern now refuses, the
> package's tests holding the same lists, and on an element of a kind a reader does not know with no usable key. P1's
> bullet below, which reads "to be confirmed", and item 6 of
> [`final-implementation.md`](final-implementation.md#acceptance), which reads "Not shown yet", are no longer current:
> P1 held, and that item is shown.

- **Closed** ([pull request 38][pr38]; the note above).
  **P1, Ajv's named import runs on Node 22.12.0, the floor: to be confirmed** by both runs of continuous integration on
  the change's pull request, which run the tests at 22.12.0 (section 6). It runs on 22.24.0
  ([`final-implementation.md`, Measurements](final-implementation.md#measurements)). If it fails, the import takes the
  form that runs at the floor, and the coding rule names it.
- **P2, the Kotlin reader reads the form as the schema states it, on `jvm` and on `wasmJs`: to be confirmed** by
  [#15][i15]'s conformance over the contract's documents. It rests on kotlinx.serialization's source and tests at
  1.13.0; nothing was compiled. If it is false, the form changes under the same major, since the contract is
  Experimental.
- **P3, kotlinx.serialization 1.13.0 pairs with the build framework's Kotlin: to be confirmed** by the Gradle build
  ([#14][i14]), as the design's A11 has it. If it does not, the Kotlin reader of the documents is written by hand.
- **P4, `12.0` is valid in the schema and refused by the Kotlin reader of integers: to be confirmed** by [#15][i15]. If
  it is false, a rule beyond the schema refuses a number written with a fraction, read from the document's text, with
  its invalid document.
- **P5, a key on every element costs a large board's document little: to be measured** with the design's A7, once each
  kind is made in Kotlin ([#18][i18], #20). Keys stay on every element; a later major may shorten them.
- **P6, GitHub Pages' headers for `.json` and its cache lifetime: to be observed** by the project site's first
  deployment ([#23][i23]). A reader on the site may see a new revision later; the layout does not change.
- **P7, GitHub's owner and repository names are unique whatever their case: rests on GitHub's rule.** If two differ
  only in case, they give one key, and the writer of the index ([#22][i22]) leaves the second out and names it.
- **P8, one set of neutrals, the cool set, serves every board: to be confirmed** once the Compose applications draw
  the issue and tracking boards in it, which their first release ([#32][i32]) checks on all four boards. If not, the
  palette gains a set of neutrals per group of boards, and the Palette's seam takes the group with the theme.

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
[pr38]: https://github.com/SpartanLaboratories/.dashboards/pull/38
