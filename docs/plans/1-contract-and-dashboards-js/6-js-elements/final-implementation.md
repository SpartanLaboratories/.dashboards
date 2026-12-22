# Final implementation: elements and the board-kind registry, in JavaScript

The as-built record of
[`SpartanLaboratories/.dashboards#6`](https://github.com/SpartanLaboratories/.dashboards/issues/6), unit 3
(`js-elements`) of the repository's [design](../architecture.md#11-decomposition). It states what was built, how it
meets the acceptance of [`plan.md`](plan.md#requirements), what was measured, and where the build departs from the plan
and why. What the unit leaves behind, its follow-ups, the outcome of the plan's assumptions, the seams of the later
units and the known gaps, is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-6-js-elements`, from `main` at `405e6ac`, which has not moved.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, the contract has no version line of its
  own, and nothing is released.
- **The design:** [`../architecture.md`](../architecture.md) needs no change. The unit builds the Elements and Board
  kinds systems of [§6.2](../architecture.md#62-module-1-dashboards-js), pure, at `src/elements/` and `src/kinds/`,
  with the surfaces [§9](../architecture.md#9-extension-and-stability) gives them: the functions that build and
  validate a tree closed, and the registry of board kinds open, shipped with no kind.
- **Host of the measurements:** Windows 11, Node 24.19.0, npm 11.17.0, with the tree's TypeScript 7.1.2. Nothing was
  run on Node 22.12.0 or on Linux: those runs are continuous integration's (acceptance 1).

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the exports, values, documents, cases,
messages and texts the plan gives, save what [Deviations](#deviations) names.

- **The contract's stamp and its documents** ([S1](plan.md#s1--the-contracts-stamp-and-its-documents)).
  - `contract/schema/board-elements/1.schema.json`: the `pattern` of `$defs/stamp`, the 239 characters of
    [The stamp](plan.md#the-stamp), and its `description`, the plan's text. Nothing else in the file changed.
  - Under `contract/fixtures/board-elements/invalid/`, the twelve documents of
    [the plan's table](plan.md#contractfixturesboard-elements), each with its entry in `invalid.json`: six stamps that
    name no instant, `tone-not-a-string.json`, and five for an element of a kind a reader does not know with no usable
    key. Each is `JSON.stringify(…, null, 2)` and a line feed, UTF-8 with no byte order mark.
  - `contract/README.md` holds the words of [its list in the plan](plan.md#contractreadmemd); the key rule is
    unchanged.
  - In `dashboards-js/test/gating/contract/`: `support.js`'s `elementsOf` reads an entry that is an object with a
    string `kind` as an element, and its key only when it is a string, with the JSDoc the plan gives;
    `schema.test.js` holds the stamp's 13 accepted and 25 refused values; `fixtures.test.js` holds the lines of the
    twelve documents and of `invalid.json`, and the case on the helper's reading.
- **The forms the package holds** ([S2](plan.md#s2--the-forms-the-package-holds)). In `dashboards-js/src/elements/`:
  `names.js`, `patterns.js`, `forms.js`, whose table holds 57 forms (the 50 that write a value and the seven of the
  parts), `problem.js`, `refusal.js` and `types.js`, with the exports of
  [their rows](plan.md#dashboards-jssrcelements), save `patterns.js`'s `matches` ([D3](#d3-a-value-the-engine-cannot-test-against-a-pattern)).
  With them, `src/kinds/ids.js` and `src/kinds/types.js`
  ([D8](#d8-the-board-kind-ids-with-the-forms-and-the-modules-imports)).
- **The constructors** ([S3](plan.md#s3--the-constructors)). `build.js`, with `build` and `copyFrozen`, and the five
  modules of constructors, `elements.js`, `marks.js`, `actions.js`, `placements.js` and `board.js`: the 50
  constructors, each one line over `build`, each function's `name` the kind it writes, and `boardElements` for the top
  level. Each refusal of [the plan's table](plan.md#the-constructors) has the table's words.
- **The validation** ([S4](plan.md#s4--the-validation)). `reading.js` (`readDocument`, iterative, reading own
  properties only), `rules.js` (`inOneElement` and `acrossElements`), `order.js`
  ([D1](#d1-the-order-of-problems)) and `validate.js` ([D2](#d2-the-rules-within-one-element-applied-by-the-validation)).
  The validation gives the nine keywords of [The validation](plan.md#the-validation) at the places of
  [The reading of a newer document](plan.md#the-reading-of-a-newer-document), and the eight rules.
- **The registry of board kinds** ([S5](plan.md#s5--the-registry-of-board-kinds)). `src/kinds/outcome.js` (`success`
  and `failure`), `registry.js` (`emptyBoardKinds`, `addBoardKind`, `boardKindById` and `boardKindOfDocument`;
  [D4](#d4-the-registrys-schema-names) and [D5](#d5-a-registry-that-is-no-registry)) and `shipped.js`
  (`boardKinds`, which is `emptyBoardKinds`).
- **The entry point** ([S6](plan.md#s6--the-entry-point)).
  - `src/index.js` re-exports the 50 constructors, `validate`, `ruleProblem`, `emptyBoardKinds`, `addBoardKind`,
    `boardKindById`, `boardKindOfDocument`, `boardKinds`, `success` and `failure`, with no default export, and the
    types of [D7](#d7-the-types-the-entry-point-exports).
  - `dashboards-js/package.json` gains `"exports": { ".": "./src/index.js" }` after `"type"`, and nothing else; the
    lock file is unchanged.
  - `test/gating/src.test.js` holds `src/elements/` and `src/kinds/`, `test/gating/index.test.js` the entry point's
    surface and the rebuild of the valid documents, and `test/gating/package.test.js` gains its case.
- **The tests.** 42 new test files, one per module under test, at the module's path below `src/`: 14 in the gating set,
  16 in the component set, 10 in the deterministic set and 2 in the nonfunctional set
  ([D9](#d9-the-nonfunctional-cases) to [D11](#d11-the-top-levels-constructor-held-to-the-minimal-document-as-the-test-writes-it)).
  `test/component/.gitkeep`, `test/deterministic/.gitkeep` and `test/nonfunctional/.gitkeep` are taken out, and
  `test/e2e/.gitkeep` stays.
- **The documents** ([S7](plan.md#s7--the-documents)).
  - `README.md` holds the status and module 1's row the plan gives, word for word, and the section "What
    `dashboards-js` holds" with the entry point, the example, the three ways to fail and the package's status.
  - `CHANGELOG.md` holds the `Added` and `Changed` bullets, and `CONTRIBUTING.md` the coding rule, word for word.
  - The contract's [`consequences.md`](../5-contract/consequences.md) holds the closed marks and dated notes of
    [Documentation impact](plan.md#documentation-impact) ([D12](#d12-the-rule-names-once-in-the-contracts-record)), the
    `[pr38]` link line, and no other edit.

## Acceptance

The eleven items of [Requirements](plan.md#requirements), "Acceptance":

1. **From a clean copy, `npm ci` and then the tests that exercise the change pass, and `npm run typecheck` passes over
   `src/` and `test/`; both runs of continuous integration on the change's pull request pass at Node 22.12.0.** Met
   but for the runs of continuous integration ([Measurements](#measurements)). From a clean copy, `npm ci` installs
   nine packages, `npm test` runs 238 cases, 237 passing and the integration case skipped with its reason, and the
   type check exits 0 with every file of `src/` and of `test/` among its inputs. The runs of continuous integration are
   not shown yet: the workflow has not run on this change, and its two runs on the change's pull request show it
   ([`consequences.md`, section 6](consequences.md#6-follow-ups-this-unit-leaves)).
2. **The constructors.** Met. The component tests of the five modules of constructors and of `build.js` hold each of
   the 50 to a frozen plain value equal to the document it writes, `kind` first and no field at its default, and each
   refusal to a `TypeError` that names the constructor and the field. The rebuild case of `index.test.js` rebuilds
   every valid `board-elements/1` document of `contract/fixtures/` into a value equal to it, frozen at every depth.
3. **The validation.** Met. Cases 1 to 5 of the gating `validate.test.js` hold an empty list for every valid and every
   newer document; for each invalid document, its keyword or rule at its place, a rule's document giving that one
   problem alone; the rule problems equal to the helper's `elementProblems` for every document; and every list in
   document order and frozen. The component `validate.test.js` holds that it throws for none of a table of JSON values.
4. **A stamp that names no instant.** Met. The 13 accepted and 25 refused stamps hold in the schema, under Ajv (the
   patterns' lists of `schema.test.js`), and in the package's copy, through which both the validation and the constructors test a
   stamp (the component `patterns.test.js`, with the `u` flag and without it). Ajv and `validate` refuse each of the six
   documents at `/footer/0/time`, a constructor refuses `2026-02-30T14:07:00Z` in the plan's words, and the
   CHANGELOG's `Changed` bullet says so.
5. **The five documents of an unknown kind with no usable key.** Met. Ajv refuses each at its record's place, with one
   error, and `validate` gives that one problem ([Measurements](#measurements)); the new case of `fixtures.test.js`
   holds the helper's reading.
6. **The registry.** Met: the component `registry.test.js` and `shipped.test.js`, and the gating files of
   `registry.js` and `shipped.js`. The deterministic `registry.test.js` holds that nothing is changed in place.
7. **`src/` is pure, and the package's copies equal the schema's.** Met. `src.test.js` holds every file of
   `src/elements/` and `src/kinds/`; `src/index.js`, outside those folders, imports only files of them, as read.
   `names.test.js`, `patterns.test.js` and `forms.test.js` hold the copies.
8. **`exports` names the entry point alone; no version moves; the package stays private.** Met. The new case of
   `package.test.js` holds `exports`, and `index.test.js` resolves the package's own name to the entry point and
   refuses a deeper path with `ERR_PACKAGE_PATH_NOT_EXPORTED`. `package.json` keeps `"private": true` and
   `0.1.0-SNAPSHOT`.
9. **The documents.** Met. The README describes only what exists, and its example runs as written
   ([Measurements](#measurements)); the CHANGELOG has the unit's two bullets under `## [Unreleased]`;
   `contract/README.md` states the stamp and the cases of an unknown kind; the contract's `consequences.md` carries the
   marks and notes [Documentation impact](plan.md#documentation-impact) lists.
10. **The commit scan finds nothing, and no file uses a name the committed-text rule leaves out of `boards.md`'s
    vocabulary.** Met ([Measurements](#measurements)). The one find of the word search in what the change adds is a
    word of Microsoft's own, in the verbatim quote of its page in
    [`research/windows-reserved-names.md`](research/windows-reserved-names.md), where it names Windows programs.
11. **Nothing changes outside the repository.** Met: every file the change adds or changes is in the repository.

## Measurements

| Check | Result |
|---|---|
| `npm ci --offline`, in `dashboards-js/` of a copy of the files `git ls-files --cached --others --exclude-standard` lists, with no `node_modules` | exit 0; nine packages from the lock file, out of the machine's npm cache: `typescript`, `@typescript/typescript-win32-x64`, `@types/node`, `undici-types`, `ajv`, `fast-deep-equal`, `fast-uri`, `json-schema-traverse` and `require-from-string` |
| `npm test`, in the same copy, with no SpartanUI checkout beside it and `SPARTAN_CHECKOUT_SPARTANUI` not set | exit 0; 238 tests in 57 suites: 237 pass and 1 is skipped, the integration set's, its reason "no SpartanUI checkout holds" and the address it looked at; 1.7 s of test time |
| `npm run test:<set>`, in the same copy | `gating`: 105 tests in 28 suites; `component`: 103 in 16; `deterministic`: 20 in 10; `nonfunctional`: 9 in 2, in 1.3 s; all passing. `integration`: 1, skipped with its reason; `e2e`: no test. Exit 0 each |
| The integration set in the tree, a SpartanUI checkout beside it | its case passes |
| `npm run typecheck`, in the same copy | exit 0; with `--listFilesOnly`, its inputs hold the 22 files of `src/` and the 51 of `test/` |
| The README's example, saved as a module in the copy's `dashboards-js/` and run with Node | runs as written and prints `[]`, then `[ 'required at /header/1', 'key-once at /header/1/key', 'enum at /header/1/tone' ]`, then `[ 'work-board' ]`, as the README says |
| Each refusal of the constructors' [table](plan.md#the-constructors), made | a `TypeError` with the table's message, word for word |
| Ajv and `validate` over each of the twelve new invalid documents | Ajv gives one error and `validate` one problem, each the record's keyword at the record's place |
| Groups nested one in another, each holding the next and all with the key `g`, at depths of 1,000 to 20,000 | `validate` gives a `key-once` for every Group but the first. 1,000 deep: 0.11 s; 2,000: 0.45 s; 4,000: 1.8 s; 10,000: 14.4 s, with 835 MB resident; 20,000: 52 s, with 2.7 GB resident. The places of the problems alone hold 5.5, 22.0 and 88.0 million characters at 1,000, 2,000 and 4,000 |
| The schema's patterns against long strings, on Node 24.19.0 | the `path` pattern throws a `RangeError` for `"a/"` repeated 4,000,000 times and `"a"`; `documentKey` for a key of 16.8 million characters; `elementKey` for 8.4 million characters outside the Basic Multilingual Plane, 16.8 million UTF-16 units. `matches` reads each as no match. A path of a million characters is tested, and matches |
| Ajv's `maxLength` of 2 | takes two characters outside the Basic Multilingual Plane, four UTF-16 units, and refuses three |
| An inherited field | with `Object.prototype.time` a stamp, `validate` of a header that holds `{ "kind": "Text", "key": "a", "text": "x" }` gives `text-or-time` at `/header/0`, and `Text({ key: "a", text: "x" })` throws its refusal of a Text that holds both; with `Object.prototype.slots` a list of two slots, a SlotBar of `max` 1 that holds no `slots` gives `bar-bounds` at its `slots`, and `SlotBar` refuses it. A StatBar's `value` and `total` are required and its own, and an inherited `total` changes nothing |
| `openFile`'s path | `C:/x`, `C:`, `c:/Windows/x` and `a/NUL` are each taken, as the contract's pattern takes them |
| The commit scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over the 98 files the change adds or changes but the boards' generated files | exit 0, no find: 83 files read, and 15 JSON files skipped, of which the scan reads no comments |
| A word search of the same files, JSON included, case ignored and across line breaks, for each name the design's [section 6](../architecture.md#6-system-inventory) introduces that `boards.md` does not hold yet, in its plural and possessive forms | in the lines the change adds, no find but the word of Microsoft's quote (acceptance 10); each find in a line the change keeps stands in `main` already |
| Relative links and anchors of the Markdown files among them | each resolves to a file, and each anchor to a heading of that file |
| Outside links of the same Markdown files | each link to an issue or a pull request of this repository answers through `gh`; the two runs of continuous integration that the contract's record links answer through `gh`, both passing; each link into another repository of the organization names a file, with its heading where it names one, that the repository's checkout holds at `origin/main`. Not requested: the sources of the research's findings, whose load-bearing claims its [verification](research/README.md#verification) re-opened; the project site's address of the schema, which [#23](https://github.com/SpartanLaboratories/.dashboards/issues/23) serves; keepachangelog.com and the JSON Schema test suite |

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan was based on.
None changes the verdict on a document of the contract or on a value of the patterns' lists:

- D1, D3 and D6 are how the validation and the constructors keep what the plan asks of them on documents and values of
  a size the plan did not measure;
- D2 and D8 are where code stands among the modules, and D7 the types the entry point exports;
- D4 and D5 are the registry's refusals;
- D9 to D11 are the tests, and D12 a note of the contract's record.

### D1. The order of problems

- **Departs from:** [The validation](plan.md#the-validation), "The order": "The places of the document's values are
  numbered in the order the document holds them (an object's fields in the order its text writes them), and a problem
  takes the number of its `at`." Also the `order.js` row of
  [`dashboards-js/src/elements/`](plan.md#dashboards-jssrcelements), which exports
  `placesOf(document: unknown): ReadonlyMap<string, number>` beside `inDocumentOrder`, and the row of
  `test/component/elements/order.test.js` in [Cases](plan.md#cases), "`placesOf` numbers values …".
- **As built:** `order.js` exports `inDocumentOrder(document, problems)` alone.
  - It gathers the problems' places into a tree of their segments and walks the document along that tree only, with a
    work list: a value's problems before those of what it holds; of an object, the fields named as an array index (0,
    or a whole number below 4294967295 with no leading 0) first, in ascending order, then the others in the order its
    text writes them; a list's entries from the first.
  - Problems at one place keep their order, and a problem at a place the document lacks stands after every other.
  - `order.js` imports nothing, and `pointerTo` of `problem.js` is used by no module of `src/`: its tests use it.
  - The component `order.test.js` holds `inDocumentOrder` in four cases, a document 100,000 deep among them.

  What the order still costs for many problems at deep places is a [known gap](consequences.md#7-known-gaps).
- **Why:** a number for each place of the document keys a JSON Pointer for every value, and a pointer is as long as its
  place is deep. For the plan's own chain of 100,000 Groups, the Groups' pointers alone hold about 5.5 × 10^10
  characters. A walk along the problems' places alone costs what those places hold. And JavaScript enumerates an
  object's fields named as an array index first, in ascending order, whatever order the text writes them in, so the
  order the plan states is not one a reader of a parsed object can see for such fields. No problem of the validation
  stands below one: every field the validation reads is named by a word.
- **Based on:** the research's [summary on a value or its problems](research/README.md#a-value-or-its-problems): the
  validation returns every problem in the order of their places in the document. And the contract's test helper, whose
  `inDocumentOrder` sorts the problems by the number of their place (`dashboards-js/test/gating/contract/support.js`),
  read against the repository in [the research's verification](research/README.md#verification).

### D2. The rules within one element, applied by the validation

- **Departs from:** the `validate.js` row of [`dashboards-js/src/elements/`](plan.md#dashboards-jssrcelements):
  "`readDocument`, then, unless the document names another schema, `acrossElements`, then `inDocumentOrder`"; and
  [The validation](plan.md#the-validation), "Three steps, no state": "`rules.js` applies the eight rules to what was
  read". Also [Risks & edge cases](plan.md#risks--edge-cases), "A field named `__proto__`": "the validation reads own
  properties only".
- **As built:** `acrossElements` gives the six rules that stand across elements, as its row says. `validate` then hands
  `inOneElement` each element the reading has placed, and turns each break into a rule problem through `ruleProblem`:
  `text-or-time` at the element's place, `bar-bounds` at its `value` or its `slots`. So `validate.js` imports
  `problem.js` beside `reading.js`, `rules.js` and `order.js`. The reading and `acrossElements` read own properties
  only; `inOneElement` reads an element's fields as JavaScript gives them, inherited ones included, a
  [known gap](consequences.md#7-known-gaps). A field named `__proto__` stays an own field, which none of the eight
  rules reads.
- **Why:** the `rules.js` row shares `inOneElement` between `build.js`, which throws on the first break, and the
  validation, which reports each at the element's place or at `/value` or `/slots`. A break names its field and not its
  place; `validate` holds each element with its place, from the reading, and puts the two together.
- **Based on:** the `rules.js` row of the same table, and [§6.2](../architecture.md#62-module-1-dashboards-js), the
  Elements row: the validation that returns a list of problems.

### D3. A value the engine cannot test against a pattern

- **Departs from:** the `patterns.js` row of [`dashboards-js/src/elements/`](plan.md#dashboards-jssrcelements), which
  exports `PATTERN_SOURCES`, `PATTERNS` and `DOCUMENT_KEY_MAX_LENGTH`; and [The stamp](plan.md#the-stamp): "The
  validation and the constructors apply the same pattern, with `RegExp` and the `u` flag as Ajv does".
- **As built:** `patterns.js` also exports `matches(name, value)`: true where the pattern takes the string; false where
  it does not, or where the engine throws a `RangeError` testing it; any other error is thrown again. `build.js` and
  `reading.js` test every pattern through it, so a value the engine cannot test is refused by its pattern: a
  constructor throws its refusal of the field, and `validate` gives `pattern` at the field. An element of a kind the
  reader does not know, whose key the engine cannot test, has no usable key, and gives `discriminator` at the element.
- **Why:** V8 runs out of stack testing some of the patterns against a long enough string: the `path` pattern for a
  path of 8 million characters, `documentKey` and `elementKey` for strings of 16.8 million UTF-16 units
  ([Measurements](#measurements)). A throw out of `validate` would break its promise of no throw for any JSON value,
  and a throw out of a constructor would name no field. A value the pattern cannot be shown to take is one it does not
  take.
- **Based on:** [The validation](plan.md#the-validation): it never throws for a JSON value. And the research's
  [summary on the stamp's pattern](research/README.md#the-stamps-pattern), by which every reader reads the pattern
  alike, as Ajv compiles it with the `u` flag.

### D4. The registry's schema names

- **Departs from:** [The registry of board kinds](plan.md#the-registry-of-board-kinds): each schema name "of the form
  `<name>/<major>`", with no more said of the form.
- **As built:** a schema name is what `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*\/[1-9][0-9]*$` takes: lower-case letters and
  digits in words joined by one hyphen, beginning with a letter, then `/` and the major, a whole number from 1 with no
  leading 0. `addBoardKind` refuses `Plan/1`, `plan-board/0`, `plan--board/1` and `1plan/1`, as in
  `addBoardKind: the "schemas[0]" field must be a schema name, <name>/<major>. Received "Plan/1"`. A private
  `isSchemaName` reads a string the engine cannot test as no schema name, as [D3](#d3-a-value-the-engine-cannot-test-against-a-pattern)
  reads a pattern.
- **Why:** the contract's schema names and those of the boards' data documents are all of this form:
  `board-elements/1`, `board-index/1`, `board-tokens/1`, `plan-board/1`, `work-board/1`, `org-work-board/1` and
  `org-work-board/2`. The gating `registry.test.js` takes each of the contract's and refuses a name with no major.
- **Based on:** [A data document's kind](plan.md#a-data-documents-kind): a kind is found by the `schema` a data
  document names, as `plan-board/1` is the `schema` of a plan board's `plan.json`. And
  [§6.2](../architecture.md#62-module-1-dashboards-js), the Board kinds row: which kind a data document belongs to.

### D5. A registry that is no registry

- **Departs from:** [The registry of board kinds](plan.md#the-registry-of-board-kinds): "`addBoardKind` throws a
  `TypeError`, naming the field, for a registry that is no registry, a kind that is not of the kind's form …". Also the
  `registry.js` row of [`dashboards-js/src/kinds/`](plan.md#dashboards-jssrckinds): "`addBoardKind: the "<field>" field
  …`, in `refusal.js`'s words, for each of its programmer errors", and "The two lookups never throw."
- **As built:**
  - a registry that is no plain object, or whose `kinds` is no array, is refused at its `kinds` field:
    `addBoardKind: the "registry.kinds" field must be of type array. Received null` for `null`, `Received undefined`
    for `{}`, and `Received type number (5)` for `{ kinds: 5 }`;
  - a kind that is no plain object is refused as a constructor refuses an argument that is no object:
    `addBoardKind: the argument must be of type object. Received null`;
  - every other refusal names its field: `id`, `schemas`, `schemas[<n>]`, `makeTree`, or the field a kind does not
    have;
  - the entries of a registry's `kinds` are not checked, and neither lookup checks the registry it is given: each
    reads what it is given, so a registry that is no registry, or whose entries are not kinds, can make a call throw
    the engine's own `TypeError`, as `addBoardKind({ kinds: [5] }, kind)`, `boardKindById(undefined, "work-board")`
    and `boardKindOfDocument({ kinds: [5] }, document)` do. Given a registry, the lookups answer a kind or `undefined`
    for any id and any document, and never throw.
- **Why:** a registry is made only by `emptyBoardKinds` and `addBoardKind`, frozen, and the type check holds each
  argument to `BoardKinds`. `addBoardKind`, which builds a registry out of one, refuses one it cannot read as one at
  the field it reads; the lookups read the registry they are given. The kind is a whole argument, refused in the words
  the constructors give one.
- **Based on:** [Error handling and logging](plan.md#error-handling-and-logging): a throw out of `addBoardKind` is a
  programmer error of the wiring, which fails at start-up, where the registry is built.

### D6. A length counted by code point

- **Departs from:** [The reading of a newer document](plan.md#the-reading-of-a-newer-document): "a data document's key
  also `maxLength`". And the constructors' refusal of a value that breaks "a bound"
  ([The constructors](plan.md#the-constructors)), with `openBoard`'s key taken at 160 characters and refused at 161
  ([Cases](plan.md#cases)). Neither says how a length is counted.
- **As built:** a length is counted in code points, and only when the string's length in UTF-16 units is at most twice
  the maximum: a longer string is too long by its units alone, and its characters are not walked. The comment of
  `DOCUMENT_KEY_MAX_LENGTH` says "by code point". A constructor refuses such a key with `must be 160 characters long
  or less`, and the validation gives `maxLength` at the field.
- **Why:** JSON Schema's `maxLength` counts a string's characters, and Ajv counts them as code points
  ([Measurements](#measurements)); counted so, the validation gives `maxLength` where Ajv gives it, for a key of
  characters outside the Basic Multilingual Plane too. A code point is one or two UTF-16 units, so a string of more
  than twice the maximum in units holds more code points than the maximum. Counting them walks the string into a list
  of its characters, which for a long enough string would exhaust the memory; the nonfunctional tests of `build.js`
  and `validate.js` count no walk of such a key.
- **Based on:** the schema's `$defs/documentKey`, whose `maxLength` is 160, which
  [The reading of a newer document](plan.md#the-reading-of-a-newer-document) reports as the schema does.

### D7. The types the entry point exports

- **Departs from:** [`dashboards-js/src/index.js`](plan.md#dashboards-jssrcindexjs): "one
  `@typedef {import("./elements/types.js").Tree} Tree` line for each type a consumer names". And
  [Public surface](plan.md#public-surface), which names among the types the form of a tree and of a problem, and
  `BoardKind`, `BoardKinds` and `Outcome`.
- **As built:** 74 typedef lines:
  - `Tree`, `BoardElement`, `Mark`, `Action` and `Placement`;
  - the named values, `Tone`, `TextRole`, `State`, `Corners`, `Heads` and `StepStatus`;
  - the forms of a part, `Point`, `Extent`, `Part`, `Slot`, `Step`, `PillSide` and `InspectorEntry`;
  - the 31 `<Kind>Element`, the 7 `<Kind>Mark`, the 7 `<Kind>Action` and the 4 `<Kind>Placement`;
  - `Problem`, `SchemaProblem` and `RuleProblem`;
  - `BoardKindId`, `BoardKind`, `BoardKinds` and `Outcome`.

  `Json`, `CommonFields` and `ChildrenField` are not exported.
- **Why:** `exports` names the entry point alone, so a type is reachable from outside the package only through it. A
  consumer that types what it builds or reads, a constructor's argument, a part, one kind's element or a problem, names
  that type there. Each of the 74 is part of the form of a tree, of a problem or of the registry, at the tier
  [Public surface](plan.md#public-surface) gives that form.
- **Based on:** [The package's entry point](plan.md#the-packages-entry-point): no module of the package is reachable by
  a deeper path. And [§9](../architecture.md#9-extension-and-stability), the rows of the functions that build and
  validate a tree and of the registry.

### D8. The board kind ids with the forms, and the modules' imports

- **Departs from:** [Stages](plan.md#stages), whose S5 holds `src/kinds/ids.js` and `src/kinds/types.js`; and
  [Design](plan.md#design): its diagram's `ctors --> ids` and `order --> problem`, and "The one value Elements takes
  from Board kinds is the list of board kind ids, for the top level's constructor".
- **As built:**
  - `src/kinds/ids.js` and `src/kinds/types.js` stand with S2's forms. `forms.js` writes the top level's `kind` field
    as one of `BOARD_KIND_IDS`, which it imports, and `elements/types.js` types the `kind` of `Tree` as `BoardKindId`;
    `board.js` imports `build.js` alone.
  - The other imports that differ from the diagram: `order.js` imports nothing ([D1](#d1-the-order-of-problems));
    `validate.js` imports `problem.js` ([D2](#d2-the-rules-within-one-element-applied-by-the-validation));
    `problem.js` imports `refusal.js`, for the words of its refusals; and `outcome.js` imports `refusal.js` beside
    `problem.js`.
  - No module imports in a cycle at run time. `elements/types.js` and `kinds/types.js` import each other's types,
    which only the type check reads.
- **Why:** the forms table holds every form's fields, the top level's `kind` among them, and the constructors and the
  reading read their fields from it. The ids are taken where the table is written, so that no constructor holds a list
  of its own, and S2's forms need them.
- **Based on:** [§6.2](../architecture.md#62-module-1-dashboards-js), the Board kinds row: the kind ids, which are
  `boards.md`'s.

### D9. The nonfunctional cases

- **Departs from:** [Cases](plan.md#cases), its nonfunctional row, and [The tests](plan.md#the-tests): a header of
  100,000 Chips with distinct keys, and a chain of 100,000 Groups read without throwing, a repeated key found at the
  bottom.
- **As built:** `test/nonfunctional/elements/validate.test.js` holds six cases:
  - a header of 200,000 Chips with distinct keys gives no problem;
  - a Group of 200,000 Chips that share one key gives a `key-once` for each but the first;
  - a chain of 200,000 Groups is read without throwing, and its repeated key is found at the bottom;
  - Groups nested 2,000 deep, the last holding 4,000 Chips and one more that repeats a key, give that `key-once` at its
    place in under 10 seconds;
  - a value the engine cannot test gives `pattern`, and values a million characters long are tested in under 10
    seconds;
  - a key of a data document more than twice too long is refused with no walk of its characters.

  `test/nonfunctional/elements/build.test.js` holds the constructors to the last two in three cases.
- **Why:** the plan's two cases hold a document's depth and breadth with one problem at most, while what the reading
  and the order cost grows with the problems and the length of their places
  ([D1](#d1-the-order-of-problems)). The new cases hold many problems at one level and many elements at deep places;
  the long values hold [D3](#d3-a-value-the-engine-cannot-test-against-a-pattern) and
  [D6](#d6-a-length-counted-by-code-point). The counts are twice the plan's, so that its bound holds with room to
  spare, and the set runs in 1.3 s.
- **Based on:** [Risks & edge cases](plan.md#risks--edge-cases), "Copy cost": the validation's walks are iterative and
  have no limit of depth.

### D10. Test files beyond the test plan

- **Departs from:** [Cases](plan.md#cases), which lists each test file of each set.
- **As built:** sixteen files more, each holding the module at its path below `src/`:
  - gating, seven: `elements/build.test.js`, each constructor's refusals of what the schema refuses;
    `elements/placements.test.js`, `column()` as the schema's column placement; `elements/problem.test.js`,
    `ruleProblem` and `pointerTo` over the places the invalid documents record; `elements/refusal.test.js`, the words
    for each value the schema's `elementKey` pattern refuses; `kinds/outcome.test.js`, `success` over every valid
    document and `failure` over the problems of every invalid one; `kinds/registry.test.js`, the contract's board kind
    ids and schema names; and `kinds/shipped.test.js`, the shipped registry's kinds;
  - deterministic, eight: `elements/order.test.js`, `patterns.test.js`, `problem.test.js`, `reading.test.js`,
    `refusal.test.js` and `rules.test.js`, and `kinds/outcome.test.js` and `registry.test.js`, each holding that its
    module gives equal results for equal arguments, with other calls between, and changes nothing it is given;
  - nonfunctional, one: `elements/build.test.js` ([D9](#d9-the-nonfunctional-cases)).
- **Why:** a test file holds one module, at the module's path below `src/`, and a set holds what its name says: a case
  that holds a module to the contract's documents or its schema is gating, one that holds it pure is deterministic, and
  one that holds its bounds is nonfunctional. Each module with cases of a set has its own file in that set.
- **Based on:** [The tests](plan.md#the-tests), and the opening of the [Test plan](plan.md#test-plan).

### D11. The top level's constructor held to the minimal document as the test writes it

- **Departs from:** [Cases](plan.md#cases), the row of `test/component/elements/board.test.js`:
  "`boardElements({ kind: "work-board", title })` equals `valid/minimal.json`".
- **As built:** its first case, "writes schema, kind and title first, and equals the minimal document", writes the
  document in the test, `{ schema: "board-elements/1", kind: "work-board", title: "An empty repository work board" }`,
  the value `valid/minimal.json` holds, and reads no file.
- **Why:** no test of the component set reads a file: each holds its module on values the test writes. The gating
  `index.test.js` rebuilds every valid document of the contract through the constructors, `minimal.json` among them,
  and holds each equal to its file.
- **Based on:** [The tests](plan.md#the-tests): the component set holds each module on its own.

### D12. The rule `names-once` in the contract's record

- **Departs from:** [Documentation impact](plan.md#documentation-impact), the row of the contract's record on edges of
  the rules beyond the schemas: "the edges of `board-index/1` (`repository-once`, `names-once`) stay as they were".
- **As built:** the note in the contract's record names `repository-once` as the rule of `board-index/1` and
  `names-once` as the rule of `board-tokens/1`, both staying as they were.
- **Why:** `names-once` is a rule of `board-tokens/1`, as `contract/README.md`'s table of the rules beyond the schemas
  has it, and the row it notes lists it for a text role and a name of the major.
- **Based on:** the row itself, in the contract's [`consequences.md`, section 7](../5-contract/consequences.md#7-known-gaps).
