# Final implementation: the contract

The as-built record of
[`SpartanLaboratories/.dashboards#5`](https://github.com/SpartanLaboratories/.dashboards/issues/5), unit 2
(`contract`) of the repository's [design](../architecture.md#11-decomposition). It states what was built, how it meets
the acceptance of [`plan.md`](plan.md#requirements), what was measured, and where the build departs from the plan and
why. What the unit leaves behind, its follow-ups, the outcome of the plan's assumptions, the seams of the later units
and the known gaps, is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-5-contract`, from `main` at `0b137e8`, which has not moved.
- **Versions moved:** none. `dashboards-js` stays at `0.1.0-SNAPSHOT`, the contract has no version line of its own,
  and nothing is released.
- **The design:** [`../architecture.md`](../architecture.md) needs no change. The unit builds what its unit 2 row
  names, and the check of
  [§8.2](../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd) reads
  a SpartanUI checkout where one stands beside the repository, in the integration set, and the copy pinned by commit
  on every machine, in the gating set.
- **Host of the measurements:** Linux, Node 22.24.0, npm 10.9.9, with the tree's TypeScript 7.1.2. Nothing was run on
  Windows or on Node 22.12.0: those runs are continuous integration's (acceptance 6).

## What was built

Every file of [File-by-file changes](plan.md#file-by-file-changes), with the fields, values, documents, cases,
messages and texts the plan gives, save what [Deviations](#deviations) names. `.gitattributes`, `.editorconfig`,
`.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.

- **The validator** ([S1](plan.md#s1--the-validator)).
  - `dashboards-js/package.json` gains `"ajv": "8.20.0"` under `devDependencies`, and nothing else.
  - `dashboards-js/package-lock.json` gains Ajv 8.20.0 and its four packages at the versions
    [The package's manifest and lock file](plan.md#the-packages-manifest-and-lock-file) names: `fast-deep-equal`
    3.1.3, `fast-uri` 3.1.9, `json-schema-traverse` 1.0.0 and `require-from-string` 2.0.2. Each is `dev`, with its
    `resolved` and `integrity`, and no entry has an install script. The file keeps `typescript` 7.1.2 with its 21
    compiler packages, `@types/node` 22.20.8 and `undici-types` 6.21.0: 30 entries in all.
  - `.github/workflows/ci.yml` holds the steps and the comments of [The workflow](plan.md#the-workflow) word for word:
    `Install` (`id: install`, `npm ci`) in both runs, then `Test sets`, then `Type check` with its condition. Nothing
    else in the workflow changed.
- **The schemas** ([S2](plan.md#s2--the-schemas)). `contract/schema/board-elements/1.schema.json`,
  `contract/schema/board-index/1.schema.json` and `contract/schema/board-tokens/1.schema.json`, with the keywords
  their sections of File-by-file changes give. `board-elements/1` holds the 31 kinds of element, the 7 marks, the 7
  actions and the 4 placements, each closed in its own definition, in four unions on `kind`. Each root
  `description`, and the `description` of `common`'s `at` and `size`, is the plan's text, save the words of D3. Each
  `$defs` entry has a `title`, and all but seven a `description`, in words the plan leaves open.
- **The token sets** ([S3](plan.md#s3--the-token-sets-and-the-palette)). `contract/tokens/tokens.json`: the 43 tones
  of [the plan's table](plan.md#contracttokenstokensjson), each with its name, title, light and dark value, and the
  seven text roles and the two states, with their titles.
- **The documents to test against** ([S4](plan.md#s4--the-documents-to-test-against)).
  - Under `contract/fixtures/`: 71 `board-elements/1` documents (5 valid, 55 invalid, 11 newer), 17 `board-index/1`
    documents (3, 12 and 2) and 9 `board-tokens/1` documents (1, 6 and 2), as the plan's tables give them, with the
    nine records; and `boards/index.json`, the index that lists no board.
  - All 107 files are UTF-8 with no byte order mark, with LF endings and a final newline. Each is written as
    `JSON.stringify(…, null, 2)` and a line feed, save the two invalid documents whose keys are written with their
    `\u` escapes, as the plan has them.
  - `other-values.json` holds what D4 says.
- **The vocabulary check** ([S5](plan.md#s5--the-vocabulary-check)). `contract/vocabulary/ui.md` is byte for byte
  SpartanUI's `docs/nomenclature/ui.md` at `721762d9d63ef8e3af59831b3da5c09042fc002f`, with the SHA-256
  `66ff105dd8e314424cdb9d181be410ec083747cb8e91f998a9dd93a89417529c`; `contract/vocabulary/source.json` records the
  repository, the path, the commit and the SHA-256. `dashboards-js/test/integration/.gitkeep` is taken out.
- **The tests** (S2 to S5).
  - `dashboards-js/test/gating/contract/support.js` holds the functions of
    [the plan's table](plan.md#the-tests-helper-module), each export with its JSDoc. The two lists of keywords are
    typed `readonly string[]`.
  - Four gating test files hold 43 cases:
    - `schema.test.js`, 24 cases in eight suites: the plan's cases 1 to 3 and 8 to 10 in one suite for each schema,
      cases 4 and 5 in one, case 6 in one, and case 7 in one suite for each schema;
    - `tokens.test.js`, 6 cases;
    - `fixtures.test.js`, 10 cases;
    - `vocabulary.test.js`, 3 cases.
  - `dashboards-js/test/integration/contract/vocabulary.test.js` holds one case.
  - Their names, assertions, messages and lists are the plan's. Their comments are the plan's, save those of D5 and
    D7. The helper's functions do what the plan's table says, save the faults and failures of D6.
- **The documents** ([S6](plan.md#s6--the-documents)).
  - `contract/README.md` is rewritten with the title and the ten sections of
    [its list in the plan](plan.md#contractreadmemd), in their order, with the sentences of D2.
  - `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the texts the plan gives word for word.
  - The repository foundation's [`consequences.md`](../4-repository-foundation/consequences.md) holds the three
    additions of [its section of the plan](plan.md#4-repository-foundationconsequencesmd) and no other edit: the closed
    mark on its section 6's first row, the dated note in its section 8, and the `[pr37]` link line.

## Acceptance

The nine items of [Requirements](plan.md#requirements), "Acceptance":

1. **From a clean copy, `npm ci` and then `npm test` pass, the integration case skipped with its reason where no
   checkout stands; `npm run typecheck` passes.** Met ([Measurements](#measurements)). `npm ci` installs nine
   packages, and `npm test` runs 59 cases: 58 pass, and the integration set's case is skipped, its reason naming the
   address it looked at. The type check exits 0, with the six files of the contract's tests among its inputs.
2. **Each schema is valid 2020-12, compiles strictly, keeps to the core and states exactly what the plan lists.** Met:
   the 24 cases of `schema.test.js` pass, cases 1 to 3 and 7 to 10 for each of the three schemas.
3. **Every valid, invalid and newer document behaves as its record says, every branch of each rule is broken, and each
   folder holds exactly the listed files.** Met: the ten cases of `fixtures.test.js` pass.
   - Each of the 73 invalid documents is refused as its record says.
   - Each of the 15 newer documents fails its schema only where its record says, and breaks no rule.
   - The eight valid `board-elements/1` and `board-index/1` documents and the fixture boards' index are in the
     writer's form; `board-tokens/1` states no default and holds no element.
   - The 106 files of the three folders stand with the SHA-256 the list gives, and no other file stands there.
4. **Every kind is a term of the pinned copy, and every term a kind; a checkout's `ui.md` holds every kind; each term
   stands in a valid document.** Met.
   - The three cases of the gating `vocabulary.test.js` pass, and case 5 of `fixtures.test.js` finds each term in a
     valid document.
   - With the SpartanUI checkout at `721762d`, whose `ui.md` has the recorded SHA-256, the integration case passes,
     both standing beside the copy and named by `SPARTAN_CHECKOUT_SPARTANUI`.
   - With the variable naming an empty folder, the case fails, naming the folder and the address of the file it
     looked for.
5. **The token document holds the slots, the status-hue rule, 3:1, the ramps and the names.** Met: the six cases of
   `tokens.test.js` pass. The lowest slot stands at 3.030:1 against the light `surface` and at 3.172:1 against the
   dark one.
6. **Continuous integration installs before the test sets in both runs, under the same two check names, and both
   pass.** Not shown yet: the workflow has not run on this change. It holds both installs and both names (What was
   built), and its first two runs, on the change's pull request, show it
   ([`consequences.md`, section 6](consequences.md#6-follow-ups-this-unit-leaves)).
7. **The README describes what exists; `contract/README.md` describes the contract as it lands; the CHANGELOG has the
   unit's entry under `## [Unreleased]`.** Met. The entry is the second bullet under `### Added`.
8. **The commit scan finds nothing, and no file uses a name of the committed-text rule, save the issue board's one
   Row id, in the plan.** Met ([Measurements](#measurements)). The one name found is that Row id, in code form, in
   `plan.md`'s five places and five times in each of its two versions under `superseded/`.
9. **Nothing changes outside the repository.** Met. Every file the change adds, changes or takes out is in the
   repository, and no setting of the repository changed. `palette.js`, `GUIDANCE.md` and SpartanUI's `ui.md` are
   read, not edited.

The repository foundation's first runs are recorded, as the third of the plan's requirements on the change's shape
asks. What the record states is borne out by GitHub's REST API and by the four jobs' logs
([Measurements](#measurements)).

## Measurements

| Check | Result |
|---|---|
| `npm ci`, in `dashboards-js/` of a copy of the files `git ls-files --cached --others --exclude-standard` lists, with no `node_modules` | exit 0; nine packages: `typescript`, `@typescript/typescript-linux-x64`, `@types/node`, `undici-types`, `ajv`, `fast-deep-equal`, `fast-uri`, `json-schema-traverse` and `require-from-string` |
| `npm test`, in the same copy, with no SpartanUI checkout beside it and `SPARTAN_CHECKOUT_SPARTANUI` not set | exit 0; 59 tests in 15 suites: 58 pass and 1 is skipped, its reason "no SpartanUI checkout holds" and the address it looked at; 0.63 s of test time, 0.8 s in all |
| `npm run test:<set>`, in the same copy | `gating`: 58 pass; `integration`: 1, skipped with its reason; `component`, `deterministic`, `e2e` and `nonfunctional`: no test, exit 0 each |
| The integration set with the SpartanUI checkout at `721762d`, its `ui.md` at the recorded SHA-256 | named by `SPARTAN_CHECKOUT_SPARTANUI`: the case passes, and `npm test` runs 59, all passing; standing beside the copy, with the variable not set: the case passes |
| `npm run test:integration` with the variable naming an empty folder | exit 1; the case fails with "SPARTAN_CHECKOUT_SPARTANUI names" the folder's address "and no file stands at" the file's |
| `npm run typecheck` | exit 0, in 0.3 s; with `-- --listFilesOnly`, its inputs hold the foundation's three gating tests, the five files of `test/gating/contract/` and `test/integration/contract/vocabulary.test.js` |
| `/** @type {number} */` over `const planted = "text";`, added at the end of the integration set's test | `npm run typecheck` exits 2, with TS2322 and TS6133 (the unused name); with the file restored, 0 |
| Each case seen failing once: the 73 changes of [the plan's table](plan.md#each-case-seen-failing-once), each made alone in a copy of the tree, a document's line of case 10's list changed with the document | each fails the case its row is for and the cases the row names beside it, and no other; with every change undone, 58 pass and 1 is skipped |
| Beside them, in the same copy | the foundation's eleven planted changes each fail their case. The validator imported by its default export fails the type check (TS2709), and so does its path without `.js` (TS2307). `npm test` with nothing installed fails at the import. Two changes that must pass do: a fixture board as it should stand, and the variable naming the checkout |
| The lock file | 30 entries; `typescript` 7.1.2 and its 21 compiler packages, each at `7.1.2` with its `os` and `cpu`; Ajv and its four at the versions above; no install script |
| The files under `contract/` | 114, each UTF-8 with no byte order mark, LF endings and a final newline; each JSON file is `JSON.stringify(…, null, 2)` and a line feed, save the two invalid documents whose keys are written with `\u` escapes |
| The token document | 43 tones, 7 text roles, 2 states. The lowest slot is `system-6` at 3.030:1 against the light `surface` and `system-2` at 3.172:1 against the dark one. `good`, `warning`, `serious` and `critical` hold one value in both themes |
| The commit scan, lists `internal-names`, `vocabulary`, `boards` and `ui`, over every file the unit writes | 136 files: 22 read, the 114 JSON files not read, since they hold no comment; 0 finds |
| A word search of the same files, JSON included, case ignored and across line breaks, for each name of the plan's committed-text rule in its plural and possessive forms, and for the word that rule names for the person in front of an application | none, save the issue board's Row id that the rule excepts, in code form, in `plan.md` (five places) and in its two versions under `superseded/` |
| Relative links and anchors of the files [S7](plan.md#s7--the-checks) reads, this record and `consequences.md` among them | every one resolves |
| Outside links of the files [S7](plan.md#s7--the-checks) reads | the 27 to this repository's issues and pull request 37 answer; the 15 into `.github` resolve, file and heading, in a checkout of its `main`; SpartanUI, SpartanGraphics and SpartanLabsBuildFramework, linked by the README alone, each have a checkout of `main`; keepachangelog.com, below |
| The foundation's first runs, against GitHub's REST API and the four jobs' logs | pull request 37 (head `41f7945`) merged at 2026-12-20T14:07:29Z as `0b137e8`. The workflow's two runs, on that head and on `main` after the merge, are its only runs, and each passed both checks at Node v22.12.0, running the gating set's 15 cases, all passing. In each, the Windows run's install added four packages and its type check passed |

## Deviations

Each states the plan section the build departs from, what was built, why, and what that part of the plan was based on.
None changes what a schema accepts or refuses, a document's verdict, a case or a step of the workflow:

- D1 and D2 state in the contract's words what the validator does and what the plan's own tables give;
- D3 and D5 are words the plan gives verbatim;
- D4 is the values one document holds;
- D6 is the faults and failures of four functions of the tests' helper;
- D7 is comment lines.

### D1. How many errors the validator gives for an invalid element

- **Departs from:** [The validator and continuous integration](plan.md#the-validator-and-continuous-integration):
  "`discriminator` turns the union of 31 kinds into one error at the element". Also
  [The `board-elements/1` schema](plan.md#the-board-elements1-schema), its paragraph on how the schema is written
  for strict compilation: "an invalid element then gives one error at its place: … and a field of the wrong form one
  error at that field alone".
- **As built:** the helper's `createAjv` says that the discriminator "checks an element, a mark, an action or a
  placement against the one definition its kind names, not against every branch of its union. So a kind outside the
  union, or no kind, gives one discriminator error at the object's place, and a fault of a known kind gives that
  kind's own errors alone: one at the object's place for each required field that is missing and for each field its
  kind does not take, and, for a field of the wrong form, errors at that field alone, one for each keyword it breaks
  (a value of -1.5 where a whole number from 0 stands gives a type error and a minimum error)."
- **Why:** these are the validator's errors as built.
  - A StatBar whose `value` is -1.5 gives `type` and `minimum` at the field.
  - A Card with an unknown tone, no `text` and a field its kind does not take gives three errors.
  - A DualStatePill without its two sides and with two fields its kind does not take gives four.

  The plan's one error holds for a kind outside the union, for a missing `kind`, and for a fault that breaks one
  keyword once. No case rests on the count: an invalid document's record names a keyword and a place, and its case
  holds that an error carries that keyword at that place and that every error lies at that place or below it.
- **Based on:** the research's [Summary, topic 2](research/README.md#2-the-json-form-of-an-element-1): "Ajv's
  `discriminator` turns the hundreds of errors of a 31-way `oneOf` into one at the element". The runs it rests on, in
  [Verification](research/README.md#verification), each gave an element one fault.

### D2. What an action's values are, and which surface the slots were checked against

- **Departs from:** [The `board-elements/1` schema](plan.md#the-board-elements1-schema): "An action is one object, at
  most one per element. Each value is a key or an address in the document, so an action never needs the board's
  data." Also [The token sets and the palette](plan.md#the-token-sets-and-the-palette), its list of the tones: "the
  two surfaces the slots were checked against, `background` and `surface`".
- **As built:** `contract/README.md`: "Each value an action carries is written in the document (a key, an address, a
  file's path or, for `setSwitch`, a position), so an action never needs the board's data." The `description` of
  `board-elements/1`'s `$defs/action` says the same in the same words. And `contract/README.md`'s list of the tones:
  "the two surfaces, `background` and `surface`; the system slots were checked against `surface`."
- **Why:** in the plan's own table of actions, `setSwitch`'s `on` is a boolean, and `openFile`'s `path` is a file's
  path; neither is a key or an address. The slots are held at 3:1 against `surface` alone, as acceptance 5 and case 4
  of `tokens.test.js` say. Against `background`'s light value, the lowest slot reaches 2.845:1.
- **Based on:** the plan's table of actions, and its section on
  [`contract/tokens/tokens.json`](plan.md#contracttokenstokensjson). Also [Current state](plan.md#current-state),
  whose row on the boards' colours says that `palette.js` names `#fcfcfd` and `#171c25`, the `surface` values, as the
  Card surfaces the slots were checked against.

### D3. The words of two schemas that the plan gives

- **Departs from:**
  - [`contract/schema/board-elements/1.schema.json`](plan.md#contractschemaboard-elements1schemajson): the root's
    `properties`, whose `kind` and `title` carry no `description`;
  - [`contract/schema/board-tokens/1.schema.json`](plan.md#contractschemaboard-tokens1schemajson): its `description`,
    which ends "A reader accepts this major, ignores a name or a field it does not know, and refuses a document that
    lacks a name of this major or holds one twice."
- **As built:**
  - the top level's `kind` has the `description` "The kind of board. The top level is no element, mark, action or
    placement, so its kind names the board's.", and its `title` has "The board's title.";
  - `board-tokens/1`'s `description` ends "A reader accepts this major and refuses any other; it ignores a name or a
    field it does not know, and refuses a document that lacks a name of this major or holds one twice."

  Every keyword but `description` is the plan's.
- **Why:** `board-index/1` describes a board's `kind` and `title` as "The kind of board." and "The board's title.";
  the top level's `kind` adds why it names a kind of board where every other `kind` names a kind of element, mark,
  action or placement. A reader refuses another major of each schema, as the descriptions of `board-elements/1` and
  `board-index/1` say.
- **Based on:** [The `board-elements/1` schema](plan.md#the-board-elements1-schema): "A top-level object is no family,
  so `kind` there names the kind of board." And [The rule for versions](plan.md#the-rule-for-versions): "A reader
  accepts its major and refuses a document of another schema or another major whole."

### D4. `other-values.json`: four tones keep their values

- **Departs from:** [`contract/fixtures/board-tokens/`](plan.md#contractfixturesboard-tokens): "`other-values.json`,
  every name of the major with other values".
- **As built:** each tone's light and dark values are exchanged. 39 of the 43 tones hold other values. `good`,
  `warning`, `serious` and `critical` hold one value in both themes, and keep it. The record's `about` says so.
- **Why:** the document is made by exchanging each tone's two values, and the four statuses have one value in both
  themes. The document still shows what it is for: the schema, and every reader, accept a token document whose values
  are not the token document's.
- **Based on:** [Current state](plan.md#current-state), its row on the boards' colours: the status tokens are "the
  same in both themes". And [The token sets and the palette](plan.md#the-token-sets-and-the-palette): "Their names
  are promised and closed; … the values follow the boards' colour coding and are not."

### D5. The helper's opening comment and two of its types

- **Departs from:** [The tests' helper module](plan.md#the-tests-helper-module): the opening comment it gives word for
  word, and its JSDoc types, whose `FixtureRecord` and `Placed` carry `@property` tags with no words.
- **As built:**
  - the opening comment gains, after "it writes nothing and fetches nothing.", the sentence "Each function keeps no
    state between calls, and each list or map one returns is new and is not changed after it is returned; an element
    or a value given in one is the caller's own.";
  - `FixtureRecord`'s six fields each say what they hold: `keyword`, `rule` and `at` those of an invalid document,
    `at` as a JSON Pointer, and `newer` the places of what a document holds that the major does not;
  - `Placed`'s three fields each say what they hold: `at` a JSON Pointer, and `parent` `undefined` for an element of
    the top level's header, tabs, legends or footer, or of an inspector entry's children, which no element holds.
- **Why:** five test files share the helper, and its comment and types are where a reader of the helper finds what it
  may rely on. The plan says the same of the functions: each is "pure but for the reads, with no state between
  calls", and "every list it returns is a new array and is not changed after it is returned". It gives each field's
  meaning: a record's in the records' shape, and a placed element's in `elementsOf`'s row.
- **Based on:** the same section of the plan, its table and the paragraph after it; and
  [The documents to test against](plan.md#the-documents-to-test-against), the records' shape.

### D6. Four functions of the helper: their faults and failures

- **Departs from:** [The tests' helper module](plan.md#the-tests-helper-module), four rows of its table:
  - `readRecord`, the faults it lists;
  - `refusalFaults`: "one fault per error out of place, or one that names the missing refusal";
  - `kindsOf`: "throws when a branch is not a `$ref` to a definition with that `const`", and `majorOf`, "as
    `kindsOf`";
  - `writerFaults`, whose failure is "none".
- **As built**, each as its JSDoc says:
  - `readRecord` also faults an entry that is no object, a `file` or `about` that is empty or no string, and a
    `keyword`, `rule` or `at` that is no string. For a record that is no array, it gives one fault and no entry.
  - `refusalFaults` gives the faults of the errors out of place and the fault for the missing refusal together.
  - `kindsOf`, and so `majorOf`, also throws a `TypeError` for a union with no `oneOf`.
  - `writerFaults` reads every schema other than `board-index/1` as `board-elements/1`. So for a document that is an
    object, beside a third schema such as `board-tokens/1`, it throws `majorOf`'s `TypeError`, "board-tokens/1:
    $defs/element has no oneOf".
- **Why:** each is what the code does with an input the plan's rows leave out. Both throws come from a defect of a
  schema or a mistaken call, which is where the plan has a helper throw. No case gives `writerFaults` or `kindsOf` a
  schema without the unions, and every record of the tree has the plan's shape, so no verdict rests on them.
- **Based on:** [Error handling and logging](plan.md#error-handling-and-logging): "a helper throws only on a
  programming error or a defect of the tree".

### D7. Region markers in the three long files of the tests

- **Departs from:** [Documentation impact](plan.md#documentation-impact), level 1: "The tests' line comments stay
  where the logic is not obvious (the pattern's lists, the colour mixing, the record's shape)."
- **As built:** `//region <name>` and `//endregion` lines group three files. `support.js` has eight regions: Types;
  The lists the checks read; Values and places; Reading the contract, and the validator; The folders' records, and the
  schemas' refusals; What a schema, a document and a vocabulary file hold; The rules beyond the schemas; Defaults, and
  a writer's form. `schema.test.js` has five regions and `fixtures.test.js` three. The markers are comment lines
  alone.
- **Why:** the organization's rule on inline documentation groups a long file with region markers, and the three
  files are 1,017, 953 and 929 lines long. A region marker is a line comment, so the rule's exemption of test code
  from more than line comments does not cover it.
- **Based on:** [R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md), which
  [Documentation impact](plan.md#documentation-impact) cites.

## Links not requested

- **keepachangelog.com**, which `CHANGELOG.md` links to: the build's machine cannot request the site, so the link
  stands unrequested, as [S7](plan.md#s7--the-checks) provides. Every other outside link is checked as S7 gives it, and
  every relative link resolves, anchors included ([Measurements](#measurements)).
