# Issue #6 — Elements and the board-kind registry, in JavaScript (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#6][i6], unit `js-elements` of
  [`../architecture.md`](../architecture.md#11-decomposition), the third unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves for the units after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `405e6ac`.
- **Related:** [`plan.md`](plan.md) ([Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for the
  values fixed at each seam, [What cannot be automated](plan.md#what-cannot-be-automated), which section 7 records,
  [Documentation impact](plan.md#documentation-impact) for the edits to the contract's record, and
  [Sequencing & follow-ups](plan.md#sequencing--follow-ups) for the order); [`research/README.md`](research/README.md);
  [`final-implementation.md`](final-implementation.md), the build as made, its measurements and where it departs from
  the plan.

## 1. Published artifacts

None. `dashboards-js` stays `"private": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag
or release is made. The package gains its entry point, `"exports": { ".": "./src/index.js" }`, which names the surface
module 1 releases first ([#13][i13]): the 50 constructors and `validate`, closed, Stable Core from module 1's `1.0.0`
and Experimental until then; the registry of board kinds and the builders of an outcome, open and Experimental
([`plan.md`, Public surface](plan.md#public-surface)); and 74 types, those of a tree, of a problem and of the
registry, each at the tier of the form it belongs to
([`final-implementation.md`, D7](final-implementation.md#d7-the-types-the-entry-point-exports)). No other path of the
package is reachable through its name. The
contract, Experimental, changes in place under its major: its stamp refuses a time that names no instant (section 2).

## 2. Blast radius in this repository

- **New in `dashboards-js/src/`**, which held nothing: `elements/`, sixteen modules (`types.js`, `names.js`,
  `patterns.js`, `forms.js`, `problem.js`, `refusal.js`, `build.js`, the constructors' `elements.js`, `marks.js`,
  `actions.js`, `placements.js` and `board.js`, then `reading.js`, `rules.js`, `order.js` and `validate.js`); `kinds/`,
  five (`ids.js`, `types.js`, `outcome.js`, `registry.js` and `shipped.js`); and `index.js`, the entry point.
- **New in `dashboards-js/test/`:** 42 files, each at the path below `src/` of the module it holds: in the gating set,
  fourteen, twelve under `elements/` and `kinds/` with `index.test.js` and `src.test.js`; the component set's first
  sixteen, under `test/component/elements/` and `test/component/kinds/`; the deterministic set's first ten; and the
  nonfunctional set's first two, `elements/build.test.js` and `elements/validate.test.js`
  ([`final-implementation.md`, D10](final-implementation.md#d10-test-files-beyond-the-test-plan), for the files beyond
  the plan's). `test/component/.gitkeep`, `test/deterministic/.gitkeep` and `test/nonfunctional/.gitkeep` are taken
  out; `test/e2e/` keeps its own.
- **Changed in `contract/`:** `schema/board-elements/1.schema.json`, the `pattern` and the `description` of
  `$defs/stamp` alone; `fixtures/board-elements/invalid/`, twelve new documents, with their twelve entries in
  `invalid.json`; and `README.md`, its paragraph on numbers and times, the bullets of its rule for versions on a named
  value, on an element of a kind a reader does not know and on a list of Tabs or of Legends, its rule on an element of
  a kind the reader does not know, and its list of what the documents show. The key rule, both `documentKey` patterns
  and every other file of the contract stay as they are.
- **Changed in `dashboards-js/`:** `package.json`, which gains `exports`, and `test/gating/package.test.js`, one case;
  the contract's tests, `test/gating/contract/support.js`, whose `elementsOf` reads an entry with a string `kind` as an
  element whatever its key, `schema.test.js`, the stamp's lists, and `fixtures.test.js`, the lines of the twelve
  documents and of `invalid.json` and one case on the helper's reading. The lock file does not change: no dependency
  moves.
- **Changed elsewhere:** `README.md` (its status, module 1's row, and a section on what `dashboards-js` holds, with an
  example); `CHANGELOG.md` (an Added and a Changed bullet under `## [Unreleased]`); `CONTRIBUTING.md` (the coding rule
  on the package's pure code, which `src.test.js` holds, and the entry point named alone in `exports`); and the
  contract's [`consequences.md`](../5-contract/consequences.md), its closed marks and dated notes (section 5).
- **The commands** do not change: `npm ci`, then `npm test` or `npm run test:<set>`, and `npm run typecheck`, which now
  has files of `src/` to check. The component, deterministic and nonfunctional sets run tests for the first time.
- **Continuous integration:** the workflow does not change; both runs keep their check names and run the new tests.
- **The stamp is narrower.** A document whose stamp met the old pattern and names no instant, `2026-02-30T14:07:00Z`
  among them, was valid and is invalid. No document of the contract is one, and no reader of the documents exists but
  this unit's, so none reads a stamp out of step; the Kotlin reader ([#15][i15]) is held to the same lists from its
  first test.
- **What goes stale:** the state boards under `docs/dashboards/` say that `dashboards-js` holds no source until they
  are refreshed at the landing (section 6). The boards' files under `docs/plans/1-contract-and-dashboards-js/` are
  generated, and committed with the documents.
- **What refers to the new files:** the design ([§6.2](../architecture.md#62-module-1-dashboards-js)), the README and
  `CONTRIBUTING.md`. The architecture needs no change.

## 3. Adoption

Nothing to adopt. No code in the repository builds or reads a `board-elements/1` document, and no file in it uses a
mechanism this unit replaces. The HTML boards keep drawing from their templates, which are the dashboards skill's and
whose verdicts are the architecture's, unit by unit ([§8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards)).
The contract's tests keep their own check of the documents: `elementProblems` in `test/gating/contract/support.js`
is not rewritten onto `validate`, since it is the contract's statement of the eight rules apart from the package, and
the package's validation is held to it document by document; only its reading of an entry with a kind and no key
changes.

## 4. Sibling units

Two siblings have landed, [#4][i4] and [#5][i5], and this unit is pinned to their files as built; every later unit is
pinned to the architecture's slice. The values fixed at each seam are given in full in
[`plan.md`](plan.md#interfaces-with-sibling-units); what binds each later unit:

- **Every unit that adds to `dashboards-js`, [#7][i7] to [#13][i13]:** code under `src/elements/`, `src/kinds/` and
  the kinds' code is pure: it imports only files of `src/`, no package and no Node module, reads no file and no clock,
  and reaches nothing under `contract/`; `test/gating/src.test.js` holds each folder its list names, and a unit that
  adds such a folder adds it to the list. `exports` names `./src/index.js` alone, and a module of the package reaches
  another by its relative path. A value a constructor builds is frozen plain data. A value is tested against a
  pattern of the contract through `matches` of `src/elements/patterns.js`, which reads a value the engine cannot test
  as no match, and a length the schema bounds is counted in code points
  ([`final-implementation.md`, D3](final-implementation.md#d3-a-value-the-engine-cannot-test-against-a-pattern) and
  [D6](final-implementation.md#d6-a-length-counted-by-code-point)). A test file holds one module, at its path below
  `src/`, in the set its cases belong to.
- **Every unit that changes `board-elements/1`:** the package's copies change in the same change, the names in
  `src/elements/names.js`, the patterns in `src/elements/patterns.js` and the forms in `src/elements/forms.js`, which
  the gating tests under `test/gating/elements/` hold equal to the schema; a kind of element, mark, action or
  placement added comes with its constructor, exported from `src/index.js`, whose names `index.test.js` holds; a rule
  beyond the schema added comes with its check in `src/elements/rules.js`, held document by document to the helper's.
- **[#7][i7] `js-preview`:** a tree is plain data in the writer's form, and every valid tree draws; an element of a
  kind it does not know holds a `kind` and a key that is a string without white space and nothing else it may rely on,
  and draws as the one-line fallback; a parsed valid document may hold any string as a tone, a text role, a state,
  `corners`, `heads` or `status`, for which the drawing takes the default, the closed lists being
  `src/elements/names.js`'s; a field a kind does not take is ignored; defaults are left out of a tree the constructors
  build and may stand in a parsed one.
- **[#8][i8] `js-work-board`, the first kind registered:** its kind, `id` `"work-board"`, `schemas`
  `["work-board/1"]` and its `makeTree`, added to the registry `src/kinds/shipped.js` exports as `boardKinds`, with the
  case of `test/component/kinds/shipped.test.js` revised; its tree built by the constructors, and its expected document
  under `contract/fixtures/expected/` in the writer's form, which the entry point's rebuild case and the contract's
  fixtures test hold; `validate` giving no problem for what it makes; `success`, `failure` and `ruleProblem` for its
  outcome, with `pointerTo` of `src/elements/problem.js`, which no module of `src/` uses yet, to write a problem's
  place from its segments, and no throw for any JSON value; `src/boards/` added to the list of `src.test.js`.
- **[#9][i9] to [#11][i11]**, the other kinds: the same; the org work board's kind names `org-work-board/1` and
  `org-work-board/2`, a schema name belonging to one kind; a kind's code returns a failure for an empty list of
  documents. **Noted 2026-12-26 ([issue 9][i9]):** it does. **Noted 2026-12-27 ([issue 10][i10]):** so does the issue
  board's.
  **Noted 2026-12-28 ([issue 11][i11]):** the issue board's other Tabs join that kind and register none of their own.
- **[#12][i12] `js-tooling`:** `boardKindOfDocument` finds a data file's kind by the schema it names; `JSON.stringify`
  of a tree the constructors build writes a document in the writer's form, which the command writes as UTF-8 with no
  byte order mark and a final line feed; `validate` checks what it writes, and its problems (`keyword` or `rule`, `at`,
  `message`) are what it prints.
- **[#13][i13] `js-first-release`:** the exports of `src/index.js`, its 74 types among them, released as module 1's
  public surface, at the tiers of [`plan.md`, Public surface](plan.md#public-surface); `validate` documented with no
  promise that it reads own fields only (section 7); the README's account of module 1 starts from this unit's
  section.
- **[#15][i15] `kotlin-elements`:** the problem's shape, `keyword` or `rule`, `at` and `message`, its ids strings; the
  keywords the reading reports and where ([`plan.md`](plan.md#the-reading-of-a-newer-document)); the eight rules and the
  order of problems, by their places in the document, the schema's before the rules' at one place; every pattern of the
  contract applied with ECMA-262's meaning, `$` the end of the input and `\S` as ECMA-262 has it, so that a stamp
  followed by a line feed is refused as in JavaScript, and so is every other refused value of the patterns' lists; the
  twelve new invalid documents refused for their records' keyword at their records' place; an element of a kind it does
  not know with no key, a key that is no string, an empty key or one with white space refused at the element; a named
  value that is no string refused, and a string outside its set read as the default; a document of another major
  refused whole; a length the schema bounds counted in code points, as Ajv counts it, where Kotlin's `String.length`
  counts UTF-16 units ([`final-implementation.md`, D6](final-implementation.md#d6-a-length-counted-by-code-point)); a
  value refused by its pattern where this engine cannot test it, which only a value of millions of characters meets
  ([D3](final-implementation.md#d3-a-value-the-engine-cannot-test-against-a-pattern)); and, of an object, the fields
  named as an array index ordered first, as JavaScript enumerates them, which leaves the order of the text unchanged
  for every list of problems, since the validation reads no field so named
  ([D1](final-implementation.md#d1-the-order-of-problems)).
- **[#17][i17] `kotlin-board-source`:** the registry's shape, `{ kinds: [{ id, schemas, makeTree }] }`, with a kind
  added, found by its id, and found for a data document by the schema the document names; a kind's code taking the
  board's data documents in the index's order, the first the one that names the board, and returning a value or its
  problems, never throwing for data; an add refused for an id outside the three, an id or a schema name already held,
  or a schema name that `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\/[1-9][0-9]*$` does not take
  ([`final-implementation.md`, D4](final-implementation.md#d4-the-registrys-schema-names)).
- **[#22][i22] `kotlin-desktop-workspace`:** the key rule as it stands, read against Microsoft's page on 2026-12-22;
  Git for Windows refuses a segment `lpt0`, which the rule lets through (section 7).

## 5. Neighbouring issues

- **[#5][i5]**, closed: the contract this unit builds on and changes. This change records in its `consequences.md` the
  outcome of its runs of continuous integration on [pull request 38][pr38], closes the follow-ups on those runs, on an
  element of a kind a reader does not know and on Microsoft's page, and the known gaps on a stamp that names no instant
  and on an element of a kind a reader does not know with no usable key, and adds dated notes to the known gaps this
  unit's tests now partly hold, as a landed document takes them
  ([`plan.md`, Documentation impact](plan.md#documentation-impact)).
- **[#7][i7], [#8][i8] and [#13][i13]**, open, are blocked by #6; #7 and #8 can start once it lands.
- **[#15][i15]**, open, is held to the same documents and lists; it waits on [#14][i14], not on #6.
- **[#1][i1]**, the tracking issue: #6 is the third of its units, #4 to #13, which land in that order.
- **Outside this repository:** nothing changes, and no file there refers to this unit's. The names the architecture's
  section 6 introduces are not in `.github`'s `boards.md` yet, and every committed file of this unit words around them.

## 6. Follow-ups this unit leaves

| Follow-up | Where it lands | What it brings |
|---|---|---|
| **Closed** ([pull request 39][pr39]; section 8). Both runs of continuous integration on the change's pull request: every test set at Node 22.12.0 and on Windows, and the Windows run's type check over `src/` | The change's pull request, before it merges | The package shown on its floor and on Windows ([`plan.md`, Assumptions](plan.md#assumptions), A7) |
| The repository's state boards, which say that `dashboards-js` holds no source | The landing, which refreshes them | The state boards show module 1's two systems |
| **Closed** ([issue 8][i8]). The first kind of board registered: `work-board/1`'s code, its fixture board and its expected document under `contract/fixtures/expected/`, and `src/boards/` in the list of `src.test.js` | [#8][i8], then [#9][i9] to [#11][i11] | The shipped registry holds a kind |
| **Closed** ([issue 7][i7]). The plain HTML preview, which draws any tree | [#7][i7] | A tree seen |
| **Closed** ([issue 12][i12]). The `elements` command and the built file | [#12][i12] | A data file's tree written |
| The first release of module 1 | [#13][i13] | The exports a released surface |
| The Kotlin reader held to the same documents and lists, every pattern of the contract read with ECMA-262's meaning | [#15][i15] | The two languages read one document alike |
| An adapter of a problem to Standard Schema's issue (`{ message, path }`) | A change of its own, if a consumer asks for one | The problems read by tools built on Standard Schema |
| The key rule, should Microsoft's page come to list `COM0` or `LPT0` | A change of its own, before [#22][i22] writes the first index | The key rule, both `documentKey` patterns and a refused key for each read again ([`plan.md`, Assumptions](plan.md#assumptions), A6) |

## 7. Known gaps

The package's tests hold the package against the contract's documents
([`plan.md`, What cannot be automated](plan.md#what-cannot-be-automated)). The first five parts of the change below are
held by no test of this unit; the last three are what the package does as built and leaves as it is.

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| A Kotlin reader reading the documents, the stamp and every pattern as this package does | [#15][i15]'s conformance over the same documents and the same lists, on `jvm` and on `wasmJs` | A Kotlin reader that matches `$` before a final line feed accepts a stamp, a key or an address the package refuses, and only #15's tests show it |
| A consumer's editor reading the types; the quality of the JSDoc and of a refusal's words; the README's example | The type check over the typedefs and the narrowing lines of `test/component/kinds/outcome.test.js`; the example run once, as written, from a clean copy before the change lands; a person's reading | A typedef that reads one way to the compiler and another in an editor, a word that misleads, or an example a later change breaks, each passing every test |
| The pure modules running in a browser | `test/gating/src.test.js`, which holds that they import and read nothing of Node's | A module that uses a global Node has and a browser lacks, other than those the test looks for, passes here and fails in a board's own script |
| A key with a segment `lpt0`, which the key rule and both `documentKey` patterns let through and Git for Windows refuses to check out | No key of the contract's documents holds one; the Windows run of continuous integration checks the repository out | A set of boards committed under such a key fails to check out on Windows, the Windows run first |
| **Noted 2026-12-23 ([issue 7][i7]):** `test/gating/src.test.js` now holds every import of `src/` and `bin/` to a relative one or one of Node's own modules, so a package imported by the entry point fails; that it imports no Node module is still as read. What `src/index.js` imports: the entry point stands outside the folders `test/gating/src.test.js` holds | It imports only files of `src/elements/` and `src/kinds/`, as read ([`final-implementation.md`, Acceptance](final-implementation.md#acceptance), item 7); `index.test.js` imports it in the gating set | An import of a Node module or of a package added to the entry point passes every test, and fails in a browser or where the package is installed without its development dependencies |
| Groups nested one in another whose keys are all one: the validation gives a `key-once` for every Group but the first, each at a place as long as its depth, so the problems' places alone hold a number of characters that grows with the square of the depth, and so do its time and its memory: 14 s and 835 MB at 10,000 deep, 52 s and 2.7 GB at 20,000 ([`final-implementation.md`, Measurements](final-implementation.md#measurements)) | The nonfunctional set, which holds 200,000 problems at one level, a chain of 200,000 Groups with one problem, and one problem under 4,000 elements 2,000 deep, each in seconds | A document so nested, from a writer gone wrong, takes the validation minutes and gigabytes, or runs it out of memory, where its problems would be read in seconds |
| The rules within one element, `text-or-time` and `bar-bounds`, read an element's fields as JavaScript gives them, inherited ones included, in `validate` and in the constructors, while the reading and the rules across elements read own fields only; so `validate` is not documented as reading own fields only | Nothing: no test sets a field on `Object.prototype` | With `Object.prototype.time` a stamp, a valid Text is refused, by `validate` and by `Text`; with `Object.prototype.slots` a list of two slots, so is a valid SlotBar of `max` 1 that holds no `slots` ([`final-implementation.md`, Measurements](final-implementation.md#measurements)) |
| A file's path with a drive segment, such as `C:/x`, `C:` or `c:/Windows/x`, or a segment such as `NUL`: `openFile` and `validate` take it, as the contract's pattern does, whose gap the contract's record holds ([`../5-contract/consequences.md`, section 7](../5-contract/consequences.md#7-known-gaps)). Closing it is a change to that pattern, with the package's copy in `src/elements/patterns.js` and the pattern's lists, under the contract's major, which is Experimental and moves no version before the first release | As the contract's record says: the Opener of [#22][i22] | As the contract's record says |

## 8. The plan's assumptions and follow-ups, as built

No assumption of [`plan.md`](plan.md#assumptions) has failed. A7 is still to be shown, by continuous integration on the
change's pull request (section 6); A8 is the Kotlin reader's.

> **Settled 2026-12-23 ([pull request 39][pr39]):** A7 held. On the pull request ([run
> 51147300987](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147300987)) and again on `main` after
> it merged as `58e74a6` ([run
> 51147463161](https://github.com/SpartanLaboratories/.dashboards/actions/runs/51147463161)), `dashboards-js (Linux)`
> and `dashboards-js (Windows)` both passed at Node 22.12.0: each installed nine packages from the lock file and ran 238
> tests, 237 passing and the integration set's one case skipped, and the Windows run's type check passed. What this
> section says of A7, in the paragraph above and in its bullet below, and that the follow-ups are all open, is no longer
> current: section 6 marks what is closed.

- **A1, TypeScript 7.1.2's narrowing, `@template` and casts: held.** The type check passes over `src/` and `test/`, with
  `Outcome`'s `@template`, the constructors' casts of the builder's frozen result, and the narrowing lines of
  `test/component/kinds/outcome.test.js`, under each of whose two `@ts-expect-error` comments the compiler finds the
  error it expects.
- **A2, Ajv 8.20.0's error for each of the twelve new documents: held.** Ajv gives one error for each, the record's
  keyword at the record's place ([`final-implementation.md`, Measurements](final-implementation.md#measurements)).
- **A3, the classes of the mutation case: held.** For each form of the valid documents, Ajv gives each class's keyword
  at its place: `required` at the object, and `type`, `pattern`, `minimum` and `minItems` at the field. A named value
  has no change of the wrong type in the case, since its value of the wrong type is refused by `enum`, as the case's
  helper says.
- **A4, two readings of a document give the same problems: held**, by the deterministic set's ten files.
- **A5, the three board kind ids: held.** `test/gating/kinds/ids.test.js` holds `src/kinds/ids.js` to the `enum` of
  `board-elements/1` and of `board-index/1`.
- **A6, Microsoft's page as read on 2026-12-22: held at that reading.** The follow-up on the key rule stays (section 6).
- **Closed** ([pull request 39][pr39]; the note above). **A7, Node 22.12.0 runs everything `src/` and the tests use: to
  be shown** by both runs of continuous integration on the change's pull request (section 6). The tree's runs are on
  Node 24.19.0, with the type check's `lib` as the guard.
- **A8, values reach the validation as `JSON.parse` makes them: the Kotlin reader's to prove**, with the contract's P4
  ([#15][i15]).

The follow-ups of [`plan.md`](plan.md#sequencing--follow-ups) are all open, in section 6. Three follow-ups of the
contract's record were taken into this unit, and its record closes them
([`../5-contract/consequences.md`, section 8](../5-contract/consequences.md#8-the-plans-assumptions-as-built)):

- the contract's runs of continuous integration on [pull request 38][pr38], which passed;
- an element of a kind a reader does not know with no usable key: five invalid documents, `tone-not-a-string.json`
  beside them for a named value that is no string, the contract's words on such an element and the helper's one
  reading of it;
- Microsoft's page on the names Windows reserves, read again on 2026-12-22: it lists neither `COM0` nor `LPT0`, so the
  key rule stays as it is ([`research/windows-reserved-names.md`](research/windows-reserved-names.md)); that Git for
  Windows refuses a segment `lpt0` is a known gap (section 7).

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
[i17]: https://github.com/SpartanLaboratories/.dashboards/issues/17
[i22]: https://github.com/SpartanLaboratories/.dashboards/issues/22
[pr38]: https://github.com/SpartanLaboratories/.dashboards/pull/38
[pr39]: https://github.com/SpartanLaboratories/.dashboards/pull/39
