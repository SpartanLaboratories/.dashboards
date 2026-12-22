# Implementation plan: elements and the board-kind registry, in JavaScript

Covers: `SpartanLaboratories/.dashboards#6`, "Elements and the board-kind registry, in JavaScript", a sub-issue of
tracking issue `SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md), unit `js-elements`
([section 11](../architecture.md#11-decomposition), unit 3): the Elements and Board kinds systems of
[section 6.2](../architecture.md#62-module-1-dashboards-js), at `dashboards-js/src/elements/` and
`dashboards-js/src/kinds/`.

Branch: `feat/issue-6-js-elements`.

This plans the first code of module 1: the constructors that build a board's elements as plain immutable values, the
validation that checks a tree or a parsed `board-elements/1` document against the contract and returns its problems, the
immutable registry that board kinds are added to (shipped with none), the package's one entry point, and the tests that
hold them on the contract's documents. With them it takes up three follow-ups the contract left, which touch the
contract's own files: a stamp that names an instant, documents for an element of a kind the reader does not know that
has no usable key, and the tests' one reading of an entry with a kind and no key; and it records the outcome of the
contract's runs of continuous integration and of a second reading of the names Windows reserves.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

## Requirements

The unit adds the Elements and Board kinds systems with no kind of board registered. It lands on its own after #5,
leaves the repository building with its tests passing, and adds its part to the README and its entry to the CHANGELOG
([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)). It
consists of:

1. **The constructors.** One constructor for each form that carries a `kind`: the 31 kinds of element, the 7 marks, the
   7 actions and the 4 placements, 49 in all, each named exactly as the `kind` it writes (the elements and the marks in
   PascalCase, such as `Text` and `Arrow`; the actions and the placements by their kind values, such as `showTab`,
   `openFile`, `column` and `canvas`); and one more, `boardElements`, that writes the top level. 50 in all.
2. **The writer's form.** Each returns a plain immutable value: `kind` first, every field at its default left out,
   copied and deeply frozen. A tree is plain data: a parsed `board-elements/1` document that passes the validation is a
   tree, and no other representation exists.
3. **The validation.** `validate(document)` takes any JSON value, reads it as a reader of the contract reads it, never
   throws, and returns `readonly Problem[]`: every problem, in the order of their places in the document, empty for a
   valid tree. A named value that is no string is a field of the wrong type, refused, and a document of the contract
   shows it.
4. **The registry of board kinds.** An immutable value with no class. Adding a kind returns a new registry; the registry
   the package ships is exported, empty. A kind holds its id, the exact schema names of the data documents it reads and
   the code that makes its tree from them; a data document's kind is found by the schema it names.
5. **The package's entry point**, `"exports": { ".": "./src/index.js" }`, which re-exports the constructors, `validate`
   and the registry, and no deep path.
6. **A stamp that names an instant.** `board-elements/1`'s stamp refuses a month or a day that does not exist, 29
   February of a year that is not a leap year, an hour of 24 and a minute or a second of 60, in the schema's own
   pattern, so that every validator of the schema and every reader refuses what the others refuse.
7. **Documents for an element of a kind the reader does not know that has no usable key**, and one reading in the
   tests' helper of an entry with a kind and no key.
8. **The record of the contract's runs of continuous integration**, and of a second reading of Microsoft's page on the
   names Windows reserves, in #5's landed `consequences.md`.
9. **This unit's part of the documents:** the README, `contract/README.md`, the CHANGELOG, and the JSDoc of every
   exported symbol.

**Acceptance.**

1. From a clean copy of the tree, `npm ci` and then the tests that exercise the change pass in `dashboards-js/`
   ([Runs](#runs)); `npm run typecheck` passes over `src/` and `test/`. Both runs of continuous integration on the
   change's pull request pass, each running every test set at Node 22.12.0.
2. The constructors: each of the 50 returns a frozen plain value that compares equal to the document it writes, `kind`
   first, with no field at its default; each refuses an argument that breaks its form with a `TypeError` that names the
   constructor and the field; and rebuilding every valid `board-elements/1` document of `contract/fixtures/` through
   the constructors gives a value equal to the document.
3. The validation returns an empty list for every valid and every newer document of the contract, and for each invalid
   document a list that holds its record's keyword or rule at its record's place, a rule's document giving that one
   problem and nothing else; every list is in document order; it throws for no JSON value.
4. A stamp that names no instant is refused by the schema's pattern, by the validation and by the constructors alike:
   the lists of accepted and refused stamps hold in all three, six invalid documents show the refusal, one for each
   part of the stamp the pattern holds to the calendar or the clock, and the CHANGELOG says so.
5. The five invalid documents of an unknown kind with no usable key are refused by Ajv at their records' places and by
   the validation at the same places; the helper reads an entry whose kind is a string as an element, its key only when
   it is a string.
6. The registry: an empty registry ships; `addBoardKind` returns a new registry and throws a `TypeError` for a kind that
   is not of the kind's form, a repeated id and a repeated schema name; a data document's kind is found by the schema
   it names, `undefined` for a document that names none or one no kind declares; nothing is changed in place.
7. `src/` imports no package and no Node module, reads no file and no clock, and reaches nothing under `contract/`; the
   package's copies of the contract's patterns, names and forms equal the schema's, held by gating tests.
8. `package.json` exports the entry point and nothing else; no version moves; the package stays private.
9. The README describes only what exists; the CHANGELOG has the unit's entries under `## [Unreleased]`;
   `contract/README.md` states the stamp and the unknown-kind cases; #5's `consequences.md` carries the closed marks and
   dated notes listed in [Documentation impact](#documentation-impact).
10. The commit scan finds nothing in any file the unit writes, and none of them uses a name the committed-text rule
    leaves out of `boards.md`'s vocabulary ([The README and the CHANGELOG](#the-readme-and-the-changelog)).
11. Nothing changes outside the repository.

These carry the design's acceptance 1, 2 and 4 as far as unit 3 reaches: module 1's code is built and tested in its own
test sets, and the documents both languages' readers are later held to hold one more set of refusals.

## Current state

**Baseline.** `main` at `405e6ac`, the merge of pull request 38, which landed #5; the topic branch adds this issue's
[research](research/README.md) above it. Read on 2026-12-22, with the GitHub API on the same day.

- **`dashboards-js` as built** ([`../4-repository-foundation/final-implementation.md`](../4-repository-foundation/final-implementation.md),
  [`../5-contract/final-implementation.md`](../5-contract/final-implementation.md), `CONTRIBUTING.md`, the tree): private,
  `0.1.0-SNAPSHOT`, ES modules, `engines.node` `>=22.12.0`, no run-time dependency; `ajv` 8.20.0, `typescript` 7.1.2 and
  `@types/node` 22.20.8 pinned exactly under `devDependencies`; no `exports` field, no `src/` and no `bin/`; six set
  folders under `test/`, the component, deterministic, e2e and nonfunctional ones empty (`.gitkeep`); the gating set
  holding the foundation's three tests and the contract's four (`test/gating/contract/`, with the helper
  `support.js`), the integration set the vocabulary test; the type check `tsc -p .` over `src/**/*.js`, `bin/**/*.js`
  and `test/**/*.js`, `strict` with `exactOptionalPropertyTypes` and `noUncheckedIndexedAccess` among its seven further
  checks, `lib` `es2024`, `types` `["node"]`. No `node_modules` stands in the working tree, so no run of Ajv or of the
  compiler was made for this plan; where a document's Ajv errors are stated below, they are read from #5's runs and are
  confirmed by the first run of the contract's tests ([Assumptions](#assumptions), A2).
- **The contract as landed.** `board-elements/1` has 31 kinds of element, 7 marks, 7 actions and 4 placements, each
  closed in its own definition, in four unions told apart by `kind` with the `discriminator` keyword
  (`contract/schema/board-elements/1.schema.json`); the shared fields are in `$defs/common` (`key` required, `tone`,
  `state`, `subject`, `at`, `size`, `marks`, `action`). The stamp's pattern is
  `^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$` (`1.schema.json:74-79`): it holds the form alone. The folders
  `contract/fixtures/board-elements/{valid,invalid,newer}/` hold 5, 55 and 11 documents with their records
  (`valid.json`, `invalid.json`, `newer.json`); the fixture boards' index lists no board, and `fixtures/expected/` does
  not exist yet.
- **What a reader of `board-elements/1` reads**, as the contract states it (`contract/README.md`, "The rule for
  versions" and "The rules beyond the schemas"): a reader accepts its major; ignores a field, a mark, an action or a
  placement it does not know and the `at` and `size` of a child of a Group whose placement it does not know; takes the
  default for a tone, a text role, a state or another named value it does not know; draws an element of a kind it does
  not know as one line, reading of it its kind and its key alone; and refuses a document that breaks a requirement the
  schema states of what the reader knows or one of the eight rules beyond the schema (`key-once`, `key-target`,
  `target-kind`, `tabs-together`, `canvas-place`, `text-or-time`, `bar-bounds`, `subject-once`).
- **The tests' helper reads the same contract as code**: `support.js` has `elementsOf` (`:489-522`), which skips an entry
  with no string `key` (`:502`), `tabProblems` (`:553-566`), which counts any entry whose `kind` is a string, and
  `elementProblems` (`:580-745`), the eight rules. That is the root of the two readings of an entry with a kind and no
  key that `../5-contract/consequences.md` section 7 names. The helper is no surface: this unit's validation is its own
  code under `src/elements/`.
- **The package's types**: JSDoc, checked by TypeScript 7.1.2. A closed family is a union of `Readonly` object types told
  apart by `kind`; `@import` and `@template` are read; `@enum`, `@class`, constructor functions, the `?` type, Closure
  function types and a value's name used as a type are not (`CONTRIBUTING.md`, "Coding rules";
  [`jsdoc-type-check.md`, F3](../4-repository-foundation/research/jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it)).
  A function whose name is also a typedef's would be read as a constructor of that type, so the typedefs of this unit
  never share a name with an exported function: `TextElement` for the value `Text` writes.
- **Continuous integration.** Pull request 38 merged on 2026-12-20T23:02:04Z (head `3c89fa4`, merge `405e6ac`). Run
  [50691850374](https://github.com/SpartanLaboratories/.dashboards/actions/runs/50691850374) (pull request, on `3c89fa4`)
  and run [50692095220](https://github.com/SpartanLaboratories/.dashboards/actions/runs/50692095220) (push to `main`, on
  `405e6ac`) both succeeded in `dashboards-js (Linux)` and `dashboards-js (Windows)`: Node 22.12.0, "added 9 packages, and
  audited 10 packages", 59 tests in 15 suites, 58 passing, none failing, 1 skipped (the integration case that reads a
  SpartanUI checkout); the Windows run's type check passed, and on Windows case 10 of `fixtures.test.js` and the pinned
  copy's case passed.

**Outside facts the unit rests on.**

| Fact | Source, and when it was read |
|---|---|
| Microsoft's "Naming Files, Paths, and Namespaces" lists `CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9`, `LPT1` to `LPT9` and the forms with a superscript digit, and neither `COM0` nor `LPT0`; its text last changed on 2025-04-11, when the two names, put in by an outside contribution on 2022-11-23, were taken out as incorrectly listed; its one `COM0` is an example of a device link in the NT namespace | [`research/windows-reserved-names.md`](research/windows-reserved-names.md), read 2026-12-22 |
| A stamp pattern of month lengths with a leap-day branch accepts exactly the 3,652,425 days of `0000-01-01` to `9999-12-31` and the clock times `00:00:00` to `23:59:59`, with and without the `u` flag; it is 239 characters; with `$` it refuses a stamp followed by `\n`, `\r\n`, `\r`, U+0085, U+2028, U+2029, a space or other text on Node 24.19.0 | [`research/calendar-stamp-pattern.md`](research/calendar-stamp-pattern.md) and the [summary](research/README.md#the-stamps-pattern); its accepted and refused lists were run again for this plan on this machine, with and without `u`: all hold |
| JavaScript's `Date` rolls `2026-02-30T14:07:00Z` into March and reads `2026-12-20T24:00:00Z` as the next midnight; `Instant.parse` refuses the first and reads the others; `OffsetDateTime.parse` refuses all three: no reader parses a stamp to check it | [`calendar-stamp-pattern.md`, F3](research/calendar-stamp-pattern.md#f3-what-the-readers-date-code-does-with-the-three-stamps-observed-2026-12-22) |
| ECMA-262's `$` without the `m` flag is the end of the input; `java.util.regex` and Kotlin/Wasm's engine also match it before a final line terminator, which bears on every pattern of the contract that ends in `$` | [`calendar-stamp-pattern.md`, F4](research/calendar-stamp-pattern.md#f4-how-regular-expressions-read-the-pattern-mixed-consensus-on-the-syntax-a-real-divergence-on-) and the JSON Schema test suite's case of ECMA-262's `$` ([Verification](research/README.md#verification)) |
| Ajv 8.20.0 compiles a `pattern` with the `u` flag by default | `lib/core.ts` at `v8.20.0` ([claim 6](research/calendar-stamp-pattern.md#7-load-bearing-claims)) |
| Under `allErrors` and `discriminator`, an element of a kind outside the union gives one `discriminator` error at the element (`params.error` `"mapping"`), the branch of no kind evaluated; a missing `kind` gives one with `"tag"`; a field of the wrong form gives errors at that field alone | [`../5-contract/research/README.md`](../5-contract/research/README.md#verification) and `support.js`'s `createAjv` comment |
| Node words a bad argument as `The "<name>" argument must be of type <type>. Received <what>`, with `property` for a dotted name, and `The property '<name>' is invalid. Received <inspected>` cut at 128 characters, both `TypeError`s | [`research/value-or-problems.md`, F6](research/value-or-problems.md#f6-how-mature-javascript-apis-word-a-typeerror-for-a-bad-argument) |
| The outcome `{ success, value } \| { success, problems }` is the tag Zod and Valibot share and maps onto Kotlin's `Result`; Standard Schema's `{ value } \| { issues }` has no tag and no place for a keyword or a rule | [`research/value-or-problems.md`](research/value-or-problems.md#bottom-line) |
| Pull request 38's two runs, and the line endings on Windows | the runs above, read with `gh run view` on 2026-12-22 |

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| A1 | TypeScript 7.1.2 narrows the union `Problem` on `keyword` and the outcome on `success`, accepts `@template` on a `@typedef`, and accepts a cast of the builder's frozen result to a kind's type. The research read the compiler's source and did not run it. | The typedef takes no template and each use writes its own union; a cast the compiler refuses is written with `@satisfies` or through one narrowing helper. No run-time behaviour changes. |
| A2 | Ajv 8.20.0 gives for each of the twelve documents of [S1](#s1--the-contracts-stamp-and-its-documents) what [The stamp](#the-stamp), [A named value that is no string](#a-named-value-that-is-no-string) and [An unknown kind with no usable key](#an-unknown-kind-with-no-usable-key) say: one `pattern` error at the time for each stamp document, one `enum` error at the tone for the named value's, one `discriminator` error at the element for each of the three key cases, one `const` error at the entry's `kind` for each of `tabs` and `legends`. It is read from #5's runs and from the structure of `stamp-with-milliseconds.json`, `tabs-hold-a-card.json`, `key-not-string.json` (a shared field of the wrong type refused at the field alone) and the newer `unknown-tone.json` (`enum` at the tone), which pass today; nothing was run. | A record names what Ajv gives: the first run of the contract's tests settles it, and the validation's reading follows the record, not Ajv. |
| A3 | In the mutation case of [The tests](#the-tests), Ajv's errors for a required field taken out, a field of the wrong type, a refused pattern, a value below its minimum and a list that is too short are the ones #5 measured: one error per missing field at the object, one per broken keyword at the field. | A class whose Ajv errors differ is left out of the case with a line that says why, and its refusal is held by the component tests alone. |
| A4 | Two readings of a document by the same code give the same problems: the validation holds no state, so a Kotlin reader's tests over the same documents can be held to the same lists. | None expected: a counter-example is a bug. |
| A5 | The set of board kind ids is the three of `boards.md` (`plan-board`, `work-board`, `org-work-board`), the schema's `enum` in both `board-elements/1` and `board-index/1`. | A fourth kind is a change to both schemas and to `src/kinds/ids.js` in one commit, as the contract's rule for growth says; no other file moves. |
| A6 | Microsoft's page stays as read on 2026-12-22. | The key rule, both `documentKey` patterns and a refused key for each name are changed in one change of their own, before #22 writes the first index. |
| A7 | Node 22.12.0 runs everything `src/` and the tests use: `Object.freeze`, `Array.prototype.toSorted`, `Object.hasOwn`, `RegExp` with the `u` flag. The type check's `lib` (`es2024`) is the guard for the API; the two runs of continuous integration are the proof on the floor. | A call that the floor lacks fails in the run on 22.12.0 and is written with an older form. |
| A8 | JSON values reach the validation as `JSON.parse` makes them, so a whole number written `12.0` is already `12` ([`../5-contract/plan.md`](../5-contract/plan.md#assumptions), P4); the package never sees the text. | None here: P4 is the Kotlin reader's to prove. |

## Non-goals

- **The kinds' own code, registered by #8 to #11.** No kind of board has code that turns its data into its elements in
  this unit: the repository work board's kind is #8's, the organization work board's #9's, the plan board's #10's and
  #11's. The registry ships empty; the shipped registry is exported under the name `boardKinds`, and #8 is the first to
  make it hold a kind. `src/boards/` does not exist after this unit. (Row `no-kind-registered`.)
- **No reader of a board's data.** A kind's code reads its data documents; this unit fixes only what it returns and
  what the registry holds.
- **No drawing and no markup.** The Preview system, the preview command and the fallback line are #7's; the `elements`
  command and the built file are #12's.
- **No class and no mutable state.** There is no `class`, no `new`, no registry that changes in place.
- **No change to the schemas but the stamp.** The key rule, both `documentKey` patterns and the refused keys stay
  (Row `reserved-names`, [The names Windows reserves](#the-names-windows-reserves)); no field, kind or default moves.
- **No `format`, no Date handling, no leap second**: a stamp is a string the pattern accepts, and a constructor or the
  validation never parses it.
- **No version move and no release**: the package stays private at `0.1.0-SNAPSHOT`; its first release is #13.
- **No change outside the repository.** `boards.md` gains none of the design's section 6 names here, so every committed
  text of the unit words around them.

## Design

The unit adds two folders of source and the tests that hold them, and edits the contract's files for three follow-ups.
The two systems are pure: nothing under `src/` reads a file or a clock, imports a package or a Node module, or reaches
`contract/`, so that the same code can later run in a board's own script. What the package needs from the contract (its
patterns, its names, the fields of its forms) it holds as its own copies, and gating tests hold each copy to the schema.

```mermaid
flowchart LR
  subgraph kinds["src/kinds/"]
    ids["ids.js"]
    outcome["outcome.js"]
    registry["registry.js"]
    shipped["shipped.js"]
  end
  subgraph elements["src/elements/"]
    copies["names.js, patterns.js, forms.js"]
    problem["problem.js"]
    refusal["refusal.js"]
    build["build.js"]
    ctors["elements.js, marks.js, actions.js,<br/>placements.js, board.js"]
    reading["reading.js"]
    rules["rules.js"]
    order["order.js"]
    validate["validate.js"]
  end
  index["index.js"]
  schema[("contract/schema<br/>board-elements/1")]
  fixtures[("contract/fixtures")]
  ctors --> build
  ctors --> ids
  build --> copies
  build --> refusal
  build --> rules
  validate --> reading
  validate --> rules
  validate --> order
  reading --> copies
  reading --> problem
  rules --> copies
  rules --> problem
  order --> problem
  registry --> ids
  registry --> refusal
  outcome --> problem
  shipped --> registry
  index --> ctors
  index --> validate
  index --> registry
  index --> shipped
  index --> outcome
  copies -. "tests hold equal" .-> schema
  fixtures -. "tests rebuild and validate" .-> index
```

The one value Elements takes from Board kinds is the list of board kind ids, for the top level's constructor; Board kinds
takes two small modules from Elements, the words of a refusal (`refusal.js`) and the form of a problem (`problem.js`),
and the types. Nothing imports in a cycle at run time.

### The constructors

(Row `constructors`.)

- **The 50 names.** The 31 elements: `Box`, `Text`, `Image`, `Line`, `Group`, `Panel`, `Card`, `TextBoard`, `Cell`,
  `Row`, `Orbit`, `Tab`, `Disclosure`, `Tile`, `CodeBlock`, `Label`, `Pill`, `Chip`, `Badge`, `Tag`, `CodeLabel`,
  `DualStatePill`, `Bar`, `ShareBar`, `SlotBar`, `StatBar`, `StepBar`, `Timeline`, `Legend`, `Switch` and `Button`. The
  7 marks: `Ring`, `Pulse`, `RingPulse`, `FillPulse`, `FullPulse`, `Arrow` and `Tracer`. The 7 actions: `select`,
  `showTab`, `toggle`, `setSwitch`, `openBoard`, `openLink` and `openFile`. The 4 placements: `column`, `wrap`,
  `grid` and `canvas`. The top level: **`boardElements`**.
- **The name of the top level's constructor.** It is the camel-case form of the schema it writes, `board-elements/1`, so
  that the name says what the value is a document of; it is no kind's name, and it avoids every term the design's
  section 6 introduces. `board` would be taken for a kind of board; `tree` and `boardTree` would name the value by a
  word the design reserves for what a kind's code returns. `Text`, `Image` and `Tag` shadow no global in Node, and the
  module scope owns them wherever they are imported.
- **One argument.** Each takes one object holding the form's fields as the document writes them, `kind` aside: `Card({
  key: "c", text: "Summary" })`. A form with no required field takes its argument as optional (`column()`, `Ring()`).
  The top level's argument holds the board's `kind` (a board kind id), `title` and the lists, and no `schema`: the
  constructor writes `"board-elements/1"` itself.
- **The forms that carry no `kind`** (a bar's parts, slots and steps, a pill's sides, a canvas position and size, an
  inspector entry) are plain objects inside the owner's argument, and the owner's constructor puts them into the
  writer's form. A mark, an action or a placement carries a `kind`, so it is the value its own constructor returns.
  Text's `time` takes a stamp string alone.
- **What a constructor refuses**, with a `TypeError` that names the constructor and the field and throws at the first
  refusal: a field missing or of the wrong type; a field the kind does not take, a `kind` among them; a `null` or
  another non-object argument; a key that is no key; a named value outside its set; a string, an address or a path
  that breaks its pattern; a whole number below its minimum or not whole; a list below its `minItems`; `time` that is no
  stamp; an entry of `children` that is no element, an entry of `marks` that is no mark, an `action` that is no action,
  a `place` that is no placement; and the two rules that stand within one element, `text-or-time` and `bar-bounds`. A
  field whose value is `undefined` is left out. A constructor does not check what stands across elements (`key-once`,
  `key-target`, `target-kind`, `tabs-together`, `canvas-place`, `subject-once`): that is the validation's.
- **A constructor is a writer, the validation a reader.** The schema is stricter than a reader of a major must be: a
  reader takes the default for a tone it does not know and ignores a field its kind does not take, because a later
  writer of the major may write them. A constructor writes what the schema states, so it refuses both, as the static
  type of its argument does (`Tone` is a union of the 43 names). The check of one element is the same in both, the
  schema's own; the leniency of the rule for versions is the validation's alone.
- **The words** follow Node's `ERR_INVALID_ARG_TYPE`, with the constructor's name first and the field named as a
  JavaScript path, as the argument is an object literal in the programmer's own code (`parts[1].value`, `at.x`):

| Refusal | Message |
|---|---|
| a field missing | `Card: the "text" field must be of type string. Received undefined` |
| a field of the wrong type | `Card: the "text" field must be of type string. Received type number (5)` |
| a field the kind does not take | `Card: the "tittle" field is not a field of Card` |
| a `null` or other non-object argument | `Card: the argument must be of type object. Received null` |
| a key that is no key | `Card: the "key" field must be a key (one character or more, none of them white space). Received "a b"` |
| a named value outside its set | `Box: the "corners" field must be one of "square", "rounded" or "round". Received "bevelled"` |
| a value that breaks a pattern, a bound or a list's length | `Text: the "time" field must be a whole-second UTC stamp that names an instant. Received "2026-02-30T14:07:00Z"`, `StatBar: the "total" field must be a whole number of 1 or more. Received 0`, `Bar: the "parts" field must hold 1 entry or more. Received an instance of Array` |
| a rule within one element | `Text: the argument must hold exactly one of "text" and "time"`, `StatBar: the "value" field must not be above "total"` |

  What was received is rendered as Node renders it: `undefined`, `null`, `type number (5)`, `type string ("x")`,
  `function f`, `an instance of Array`, cut at 128 characters. An element's key is one character or more, none of them
  white space, with no length limit (`$defs/elementKey`); the limit of 160 is a data document's key.
- **Expected failure and programmer error.** A refusal of a constructor is a programmer error: it throws, and nothing
  returns a `Result`. The static types (JSDoc) make most of them a compile error; the run-time check holds the rest and
  a caller that is not type checked.

### The writer's form

(Row `writer-form`.)

- **One builder.** The 50 constructors are one-line wrappers of `build(name, fields)` in `src/elements/build.js`, which
  reads the form `name` from the table in `src/elements/forms.js` and builds the value. The table is the package's copy
  of the contract's kinds and their fields, in the schema's order; each constructor's JSDoc gives its own argument and
  return types, and the builder's frozen result is cast to the kind's type.
- **The order of fields.** `kind`; then, for an element, `key`, `tone`, `state`, `subject`, `at`, `size`, `marks`,
  `action` (the shared fields, in `$defs/common`'s order), then the kind's own fields in the order of its definition; for
  the top level, `schema`, `kind`, `title`, `header`, `tabs`, `inspector`, `legends`, `footer`. This is the order of the
  contract's valid documents. The contract leaves the order of an object's fields open and holds only `kind` first; a
  consumer relies on `kind` first alone.
- **What is left out.** A field at the default the schema states, and the defaults that depend on the element:

| Left out | When |
|---|---|
| `tone` | `"neutral"` (an element) |
| `state` | `"live"` |
| `corners` | `"square"` (Box) |
| `role` | `"body"` (Text) |
| `heads`, `curved` | `"none"`, `false` (Line) |
| `place` | `{ "kind": "column" }`, which is what `column()` returns (Group) |
| `background`, `scroll` | `false` (Group) |
| `open` | `false` (Disclosure) |
| `on` | `false` (Switch) |
| `status` | `"todo"` (a step) |
| the `tone` of a mark, a part, a slot and a side of a DualStatePill | equal to the tone of the element that holds it: its own `tone`, or `"neutral"` where it writes none (the test helper's `writerFaults` reads the same) |
| a field whose value is `undefined` | always |

  A list with no entries is not a default: `children: []` is written as given. Nothing written is `null`.
- **Copied and deeply frozen.** The returned value shares nothing with its argument: each list and each object is
  copied, then frozen, so that changing the argument afterwards changes no tree, and no tree can be changed. A list or
  an object that is not plain JSON (a function, a symbol, a `NaN`, an instance of another class, a cycle) is a
  `TypeError` naming its path. Copying is a cost of the nesting depth; a board's trees are a few levels deep
  ([Risks](#risks--edge-cases)).
- **A tree is plain data.** A frozen value built by a constructor, a parsed document that passes `validate`, and a value
  a test writes by hand are the one representation. Nothing marks a value as made by a constructor, so a value made by
  one copy of the package is a child of another's.
- **Children are taken as they are.** A constructor checks that an entry of `children` is a plain object whose `kind` is
  an element's, and copies and freezes it; it does not run the entry's own constructor again, so a hand-written child is
  in the writer's form only if its writer made it so, and `validate` is what refuses an invalid one.

### The validation

(Row `validation`.)

- **The signature.** `validate(document: unknown): readonly Problem[]`, in `src/elements/validate.js`. It never throws for
  a JSON value: what a document breaks is an expected failure, and it is returned. It holds no state; it is pure.
- **A problem** is `{ keyword, at, message }` or `{ rule, at, message }`, the other member declared `?: never` so that
  none is written as `undefined`: `keyword` the schema keyword that refuses the value, `rule` one of the eight rules
  beyond the schema, `at` a JSON Pointer (`""` for the document), `message` words for a person. A test and a consumer
  match on `keyword` or `rule` and `at`, never on `message`. The ids are typed `string`, not closed unions: a kind's code
  chooses rule ids for its data, and a union of the tree's own would make every rule the contract adds a break of a
  consumer's exhaustive check; the ids are listed in the JSDoc of `Problem` instead. Every problem is a frozen plain
  object, in a frozen array.
- **The keywords it reports**: `const`, `type`, `required`, `pattern`, `maxLength`, `minimum`, `minItems`, `discriminator`
  and `enum`, at the places [The reading of a newer document](#the-reading-of-a-newer-document) gives; never
  `additionalProperties` or `unevaluatedProperties`, since a reader ignores a field it does not know.
- **Three steps, no state.** `reading.js` walks the document once and reports what the schema refuses that a reader
  refuses, collecting the elements it reads, each with its place and its parent; `rules.js` applies the eight rules to
  what was read; `order.js` sorts every problem by the place of its `at` in the document. The walks are iterative, with an
  explicit work list, so that a document's depth costs heap and not stack.
- **The order.** The places of the document's values are numbered in the order the document holds them (an object's
  fields in the order its text writes them), and a problem takes the number of its `at`. Problems at one place keep the
  order they were found in: the schema's before the rules'. The order of keys the rules count in
  (`contract/README.md`, "The order of keys") is the order of the walk.
- **The eight rules** are the contract's, as `elementProblems` in the test helper applies them: `key-once` over the keys
  of the elements and of the parts, slots and steps they take, in the order of keys; `key-target` and `target-kind` over
  an action's `target` and an Arrow's or a Tracer's `to`; `tabs-together` over `header`, `footer`, an element's
  `children`, `offChildren` and `onChildren` and an inspector entry's `children`; `canvas-place`; `text-or-time` and
  `bar-bounds`, which `build.js` shares through `inOneElement` in `rules.js`; and `subject-once`.
- **What it does not check**: the form of an element's writer's form (a default written out is valid), and a stamp's
  meaning beyond the pattern: it never parses a stamp.

### The reading of a newer document

(Row `reading-newer`.)

The validation reads as a reader of the major reads, the way `contract/README.md` states it. Where the reader accepts
and the schema refuses (a newer document), the validation reports nothing; where both refuse, it reports the schema's
keyword at the schema's place.

| Form | Refused, by | Accepted, as newer or default |
|---|---|---|
| the document | not an object: `type` at `""`; `schema` missing: `required` at `""`; `schema` not `"board-elements/1"`: `const` at `/schema`, and nothing below is read (a document of another major is refused whole); `kind` missing: `required` at `""`; `title` missing: `required` at `""`, or no string: `type` at `/title` | a top-level field it does not know; a board kind it does not know (any string; a `kind` that is no string: `enum` at `/kind`); `title` and the lists with their own forms below |
| `header`, `footer`, `children`, `offChildren`, `onChildren` | not an array: `type` | |
| an element | not an object: `type` at the entry; no `kind` or a `kind` that is no string: `discriminator` at the entry | a field its kind does not take; an `at` and a `size` on a child of a Group whose placement it does not know |
| an element of a known kind | each required field missing: `required` at the element (one problem per missing field); each field by its form below | the default for a tone, a role, a state or a named value that is a string outside its set |
| an element of a kind it does not know | no key, a key that is no string, or a key that holds white space or is empty: `discriminator` at the element | everything else: only its kind and its key are read, and nothing it holds |
| `tabs` | not an array: `type`; an entry of another kind: `const` at the entry's `kind`; an entry with no `kind`: `required` at the entry | an entry of kind `Tab` is read as an element |
| `legends` | the same, with `Legend` | |
| `inspector` | an entry that is no object: `type`; `subject` missing: `required`; `subject` no string: `type`, or with no character but white space: `pattern` | `text` and `children` read as above |
| `marks` | not an array: `type`; an entry that is no object: `type`; no `kind` or a `kind` that is no string: `discriminator`; a known mark with a required field missing or a field of the wrong form | a mark of a kind it does not know; a field a known mark does not take |
| `action` | no object: `type`; no `kind`, or no string: `discriminator`; a known action by its fields (`keys` at least one entry: `minItems`; `board`: `pattern` and `maxLength` 160; `href` and `path`: `pattern`) | an action of a kind it does not know, treated as none |
| `place` | no object: `type`; no `kind`, or no string: `discriminator`; `grid` and `canvas` by their whole numbers | a placement of a kind it does not know, read as a column |
| `parts`, `slots`, `steps` | not an array: `type`; `parts` and `steps` empty: `minItems`; an entry that is no object: `type`; `key` and `value` by their forms | a step's `status` or a part's `tone` that is a string outside its set |
| a whole number (`value`, `total`, `max`, `columns`, `width`, `height`, `x`, `y`) | not an integer: `type`; below its minimum: `minimum` (a number such as -1.5 gives both) | |
| a named value (`tone`, `state`, `role`, `corners`, `heads`, `status`) | a value that is no string: `enum` at the field ([A named value that is no string](#a-named-value-that-is-no-string)) | a string outside the set |
| `time` | no string: `type`; a string that breaks the stamp's pattern: `pattern` | |
| a key, a selection key, an address, a path | `pattern` at the field; a data document's key also `maxLength` | |

- **An element of a kind the reader does not know, with a usable key**, is counted by `key-once`, found by
  `key-target`, and is no Tab, Disclosure or Switch for `tabs-together` and `target-kind`; nothing else of it is read,
  so no key inside it is counted or found, and no rule is checked inside it. A key among the `parts`, `slots` or `steps`
  of such an element, and `offChildren`, `onChildren`, `slots` and `steps` in a field an element's kind does not take,
  are not read.
- **The newer documents** of the contract are the proof: each is read as an empty list, and the six invalid documents
  that carry `newer` places are refused for their rule at their place, which only this reading of the newer part finds
  or misses.

### A named value that is no string

(Row `reading-newer`.)

A reader takes the default for a tone, a text role, a state or another named value it does not know, which a later
writer of the major may write, and refuses a field of the wrong type (`contract/README.md`, "The rule for versions"). A
named value is a name, so a value that is no string is of the wrong type: `"tone": 5` is refused, where `"tone":
"sunset"` is read as the default, as the newer `unknown-tone.json` shows. The schema states a named value by `enum`
alone, so Ajv refuses both with one `enum` error at the field, and the validation names that keyword for the one it
refuses. One invalid document shows it, so that both languages' readers are held to the refusal:
`tone-not-a-string.json`, a Box whose `tone` is `5`, recorded `enum` at `/header/0/tone` (A2). `contract/README.md`'s
rule for versions says it in words.

### The stamp

(Row `stamps`.)

- **The pattern**, in `$defs/stamp` of `board-elements/1` and as the package's own copy in
  `src/elements/patterns.js`, 239 characters, states the calendar by month length with 29 February in a branch of its
  own, and ends in `$`:

  ```
  ^(?:[0-9]{4}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1[0-9]|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29)T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z$
  ```

  The leap years are those divisible by 4 that are not centuries, and the centuries divisible by 400, so `0000` is
  one, as RFC 3339's Appendix C, ECMA-262 and `java.time` count it. The stamp refuses an hour of 24 and a second of 60:
  the standards differ on both, and no reader represents them alike. With `$` it is held to ECMA-262's meaning, the end
  of the input: the nine other patterns of the contract that end in `$` are met the same way, once, where a Kotlin
  reader applies them, and not by an anchor the stamp alone would carry.
- **The schema's description** becomes: "A whole-second UTC stamp, written YYYY-MM-DDTHH:MM:SSZ, such as
  2026-12-20T14:07:00Z: a capital T and a capital Z, with no fraction of a second and no offset. It names an instant:
  the year is 0000 to 9999, the month 01 to 12, the day one its month has (29 February only in a leap year: a year
  divisible by 4, a century only if divisible by 400, so 0000 and 2000 are leap years and 1900 and 2100 are not), the
  hour 00 to 23 and the minute and the second 00 to 59, so neither 24:00:00 nor a leap second 23:59:60 is a stamp."
- **`contract/README.md`'s "Numbers and times" paragraph** says the same in its words: after "a whole-second UTC stamp,
  such as `2026-12-20T14:07:00Z`", "that names an instant, a day of the Gregorian calendar (29 February only in a leap
  year, 0000 among them), an hour from 00 to 23 and a minute and a second from 00 to 59: `2026-02-30T14:07:00Z`,
  `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z` are refused".
- **Case 10 of `schema.test.js`** takes these lists for `/$defs/stamp`. Accepted (the two it has, and eleven more):
  `2026-12-20T14:07:00Z`, `1970-01-01T00:00:00Z`, `0000-01-01T00:00:00Z`, `0000-02-29T00:00:00Z`,
  `2000-02-29T00:00:00Z`, `2400-02-29T00:00:00Z`, `2024-02-29T23:59:59Z`, `2096-02-29T00:00:00Z`,
  `2026-02-28T00:00:00Z`, `2026-04-30T00:00:00Z`, `2026-12-31T23:59:59Z`, `9996-02-29T00:00:00Z`,
  `9999-12-31T23:59:59Z`. Refused (the eight it has, which keep their values, and one value per branch more):
  `2026-02-30T14:07:00Z` (the day after the last of February), `2026-02-29T00:00:00Z` (a year that is no multiple of
  4), `2002-02-29T00:00:00Z` and `2010-02-29T00:00:00Z` (the last two digits no multiple of 4), `1900-02-29T00:00:00Z`,
  `2100-02-29T00:00:00Z` and `9900-02-29T00:00:00Z` (centuries not divisible by 400), `2026-04-31T00:00:00Z` (the 31st of a
  30-day month), `2026-12-32T00:00:00Z`, `2026-12-00T00:00:00Z`, `2026-00-10T00:00:00Z`, `2026-13-10T00:00:00Z`,
  `2026-12-20T24:00:00Z`, `2026-12-20T23:60:00Z`, `2026-12-31T23:59:60Z`, `2026-12-20T14:07:00Zjunk` and the stamp
  `2026-12-20T14:07:00Z` followed by a line feed. All were run against the pattern, with and without the `u` flag, for
  this plan: they hold.
- **Six invalid documents**, one for each part of the stamp the pattern now holds to the calendar or the clock, each
  `keyword` `pattern` at `/footer/0/time`, in the manner of `stamp-with-milliseconds.json`: a month that does not exist
  (`2026-13-10T00:00:00Z`), a day its month lacks (`2026-02-30T14:07:00Z`), 29 February of a century not divisible by
  400 (`1900-02-29T00:00:00Z`), an hour of 24 (`2026-12-20T24:00:00Z`), a minute of 60 (`2026-12-20T23:60:00Z`) and a
  second of 60 (`2026-12-31T23:59:60Z`). The stamp's present pattern accepts each of them. Their lines are in case 10
  of `fixtures.test.js`.
- **The validation and the constructors apply the same pattern**, with `RegExp` and the `u` flag as Ajv does, and add no
  date code: a reader that parsed a stamp first, with `Date` or `Instant.parse`, would read one document as two times.
  The Kotlin reader (#15) is held to the same documents and the same two lists.
- **The CHANGELOG says** the contract's stamp now refuses a time that names no instant.

### An unknown kind with no usable key

(Row `unkeyed-unknown-kind`.)

`contract/README.md` says in words how a reader takes an element of a kind it does not know that carries no key, or a
key that is no string or holds white space, or that stands in the top level's `tabs` or `legends`. Five invalid
documents, each `otherwise valid`, show it; each record's `at` is the place Ajv refuses at.

| File | The document | Record: keyword, `at` | What Ajv gives (A2) |
|---|---|---|---|
| `unknown-kind-no-key.json` | the header holds `{ "kind": "Gauge" }` | `discriminator`, `/header/0` | one `discriminator` error at the element, `params.error` `"mapping"` |
| `unknown-kind-key-not-string.json` | the header holds `{ "kind": "Gauge", "key": 7 }` | `discriminator`, `/header/0` | the same: the branch of no kind is evaluated, so the key adds none |
| `unknown-kind-key-with-space.json` | the header holds `{ "kind": "Gauge", "key": "header gauge" }` | `discriminator`, `/header/0` | the same |
| `tabs-hold-an-unknown-kind.json` | `tabs` holds `{ "kind": "Gauge", "key": "tab-gauge", "text": "Gauge" }` | `const`, `/tabs/0/kind` | one `const` error at the entry's `kind`: the entry carries only the fields a Tab takes, so no error falls elsewhere, as for `tabs-hold-a-card.json` |
| `legends-hold-an-unknown-kind.json` | `legends` holds `{ "kind": "Gauge", "key": "legend-gauge", "text": "Gauge" }` | `const`, `/legends/0/kind` | one `const` error at the entry's `kind`, as for `legends-hold-a-card.json` |

- **The validation reads them so**: an element of an unknown kind whose key is missing, no string, empty or holding
  white space gives `discriminator` at the element, never a problem at the key; an entry of `tabs` or `legends` of
  another kind gives `const` at its `kind`, and is then read as the element of the kind it names.
- **`contract/README.md`** adds the sentences of [Documentation impact](#documentation-impact).
- **The tests' helper reads them as one** (`support.js`): an entry whose `kind` is a string is an element, and its key is
  read only when it is a string. `elementsOf` stops skipping an entry with no string key; `elementProblems` reads a key
  where it counts or finds one only when it is a string (it already does); `tabProblems` keeps counting any entry with a
  string kind. The helper's JSDoc says "an entry that is no object with a string kind is skipped". The validation reads
  the same way, so the helper and the package agree on every entry.

### The names Windows reserves

(Row `reserved-names`.)

Microsoft's page, read again on 2026-12-22, lists neither `COM0` nor `LPT0`: it lists `CON`, `PRN`, `AUX`, `NUL`,
`COM1` to `COM9`, `LPT1` to `LPT9` and the forms with a superscript digit. It listed the two for two and a half years
and took them out as incorrectly listed in a change merged 2025-04-11; its one remaining `COM0` is an example of a
device link in the NT namespace; no other page of Microsoft's lists either. **The key rule in `contract/README.md`, the
`documentKey` pattern of both `board-elements/1` and `board-index/1`, and the refused keys stay as they are.** Go and
CPython refuse the same names the rule does. Git for Windows also refuses `LPT0` by a check wider than Windows'; the
contract's address is a folder, a static host or a server, which Windows' names govern, so only a set of boards
committed to a repository and checked out by Git for Windows would meet it, for a key that holds a segment `lpt0`.
The outcome is recorded in #5's `consequences.md` ([Documentation impact](#documentation-impact)) and changes no
other file.

### The registry of board kinds

(Row `kind-registry`.)

- **Data and functions, no class.** A registry is a frozen plain object `{ kinds }`, and the operations are functions:

  ```js
  /** @typedef {{ readonly id: BoardKindId; readonly schemas: readonly string[];
   *   readonly makeTree: (documents: readonly unknown[]) => Outcome<Tree> }} BoardKind */
  /** @typedef {{ readonly kinds: readonly BoardKind[] }} BoardKinds */
  ```

  `emptyBoardKinds` is the registry with no kind; `addBoardKind(registry, kind)` returns a new registry that holds the
  kinds of the first and the kind, frozen, and leaves the first as it was; `boardKinds` is the registry the package
  ships, which holds no kind in this unit and is the value #8 first adds a kind to; `boardKindById(registry, id)` and
  `boardKindOfDocument(registry, document)` find a kind or answer `undefined`.
- **A kind holds** its `id`, one of the board kind ids of `boards.md` (the same three as the top level's `kind`);
  `schemas`, the exact schema names of the data documents it reads, each of the form `<name>/<major>` (the org work
  board's holds `org-work-board/1` and `org-work-board/2`); and `makeTree`.
- **A kind's code** takes the board's data documents, in the order the index lists them, the first the one that names the
  board (`board-index/1`'s `documents`), each `unknown`, and returns `{ success: true, value } | { success: false,
  problems }`: both frozen, `value` a tree, `problems` a frozen non-empty list of rule problems with rule ids the kind
  chooses (lower case with hyphens, as the contract's are), `at` a JSON Pointer into the document that is wrong. It never
  throws for any JSON value, an empty list or one shorter than the kind reads among them: those are failures it
  returns. A throw out of it is a bug, which the registry does not catch.
- **An expected failure is returned, a programmer error throws.** A data document that cannot be read is an expected
  failure and an `Outcome`, as the form is the Kotlin library's `Result` one to one (`success` is `isSuccess`, `value`
  is `getOrNull()`, `problems` is what the library's one failure exception carries). `addBoardKind` throws a
  `TypeError`, naming the field, for a registry that is no registry, a kind that is not of the kind's form (an id outside
  the three, a `schemas` that is empty or holds a string that is no schema name or one twice, a `makeTree` that is no
  function, a field the form does not have), an id already in the registry and a schema name that another kind already
  names. `boardKindById` and `boardKindOfDocument` throw for no value.
- **The form of an outcome and of a problem is `{ success: true, value }` and `{ success: false, problems }`**, not the
  `ok` spelling and not Standard Schema's or Zod's: `success` is the word of Kotlin's `Result` and of the two libraries
  consumers know, the union narrows on one property with no optional member, and a thrown error that carries the list
  would need a class. `success(value)` and `failure(problems)`, in `src/kinds/outcome.js`, build the two frozen forms;
  `failure` throws a `TypeError` for an empty list, a programmer error.
- **The tier.** The registry is Open and Experimental: an interface with the shipped kinds as its examples, and no kind
  outside this repository is built on it.

### A data document's kind

(Row `document-kind`.)

`boardKindOfDocument(registry, document)` finds the kind whose `schemas` holds the document's top-level `schema`
string, as `plan-board/1` is the `schema` of a plan board's `plan.json`. A document that is no object, that names no
`schema` or one that is no string, or that names a schema no kind declares, finds none: `undefined`. A schema name
belongs to one kind, which `addBoardKind` holds. The caller (the Workspace source of a later unit) reads the board's
kind from the index and calls the kind's code with the board's documents; this lookup is for a caller that has a data
document and no index entry, such as the `elements` command (#12).

### The package's entry point

`dashboards-js/package.json` gains `"exports": { ".": "./src/index.js" }`. `src/index.js` re-exports the 50
constructors, `validate`, `emptyBoardKinds`, `boardKinds`, `addBoardKind`, `boardKindById`, `boardKindOfDocument`,
`success`, `failure` and `ruleProblem`, and the types by `@typedef {import(...)}` lines; no module of `src/elements/` or
`src/kinds/` is reachable by a deep path, so the forms table, the builder and the words of a refusal are internal. A
module of the package that needs another (#7, #8 to #11) imports it by its relative path. The package stays private at
`0.1.0-SNAPSHOT`; its first release is #13.

### Error handling and logging

([R-29](https://github.com/SpartanLaboratories/.github/blob/main/design/error-handling/README.md),
[R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md))

| Signature | On failure | Expected or a programmer error | Where a failure is unwrapped |
|---|---|---|---|
| the 50 constructors | throw `TypeError`, naming the constructor and the field, at the first refusal | programmer error: the argument is the caller's own code | nowhere: the type check prevents most, a test or the caller's top level sees the rest |
| `validate` | returns a non-empty `readonly Problem[]` | expected: a document from outside | the caller reads the list: the `elements` command (#12) prints it, a Workspace source keeps the board last shown |
| a kind's `makeTree` | returns `{ success: false, problems }` | expected: data from outside | the caller, with `if (outcome.success)` |
| `addBoardKind` | throws `TypeError` | programmer error: wiring | nowhere: it fails at start-up, where the registry is built |
| `boardKindById`, `boardKindOfDocument` | return `undefined` | expected: no such kind | the caller |
| `failure`, `ruleProblem`, `schemaProblem` | throw `TypeError` for an argument that breaks their form (an empty `problems`, an `at` that is no JSON Pointer); `success` takes any value and never throws | programmer error | nowhere |

The package is pure and has no dependency, so it logs nothing and ships no logging backend: R-30's rules are for Kotlin
code. The events a caller should log are the caller's: a `validate` that returns problems, and a kind's code that
returns a failure, at warning level with the count and the first problem's `keyword` or `rule` and `at`; a
`TypeError` out of a constructor or of `addBoardKind`, which is a defect, at error level where it is caught last.

### The tests

(Row `tests`.)

The tests are in the named sets, one test file per module under test, at the module's path below `src/`; a set holds
what its name says ([Test plan](#test-plan) lists each file and its cases). In short:

- **gating** holds the package to the contract on every `npm test`: the copies of the names, patterns and forms equal
  the schema's; `validate` over every document of `contract/fixtures/` against its record; a generated case that takes
  each required field out of each form of the valid documents, and sets each typed field to a wrong value, one at a
  time, and holds `validate` to Ajv's errors for the same document; the rebuild of every valid document through the
  constructors; the guard that `src/` imports and reads nothing; the entry point's surface; the manifest's `exports`;
  and the contract's own tests as the stamp and the twelve documents change them.
- **component** holds each module on its own: the constructors, the writer's form, the words of a refusal, the reading,
  the rules and their edges that no document shows, the order, the registry.
- **deterministic** holds that the constructors and the validation are pure: equal arguments give equal values, and
  nothing in an argument is changed.
- **nonfunctional** holds that the validation takes a document nested 100,000 levels deep and one with 100,000 elements
  without throwing.
- **integration, e2e** hold nothing new: the unit touches no boundary of the machine.

The edges `../5-contract/consequences.md` section 7 lists as shown by no document are the component set's: `canvas-place`
for a child of a Group placed by `wrap` or `grid`, `key-target` for an action whose `target` is a bar's part, a key among
the `parts`, `slots` or `steps` of an element of a kind the reader does not know, `offChildren`, `onChildren`, `slots` and
`steps` in a field an element's kind does not take, a key a third time and a third inspector entry for one key, a SlotBar
with an empty `slots`, and the order of one document's problems.

### The README and the CHANGELOG

(Row `documents`.)

The README says what exists after the unit: `dashboards-js` builds and validates a `board-elements/1` document and holds
a registry of board kinds with none registered; module 1's row of the table is "Elements and Board kinds built; no kind
of board registered"; a short example uses the constructors, `validate` and the registry. The CHANGELOG has an `Added`
bullet for Elements and Board kinds and a `Changed` bullet for the stamp. Neither names the design's section 6 terms
`.github`'s `boards.md` does not yet hold: the text says "a board's elements", "a `board-elements/1` document", "a
kind's code", "the expected document", "the index", "a set of boards". The files are in
[File-by-file changes](#file-by-file-changes).

### The contract's runs of continuous integration, recorded

(Row `contract-ci`.)

#5's landed `consequences.md` gets its closed marks and dated notes with this change's documents, when the build is
recorded, never in the code's commits. The runs are those of [Current state](#current-state): both succeeded on pull
request 38, so P1 (Ajv's named import runs on Node 22.12.0) is settled, acceptance 6 of #5 is shown, and the line
endings hold on Windows. The edits are listed in [Documentation impact](#documentation-impact).

### Public surface

([R-132](https://github.com/SpartanLaboratories/.github/blob/main/design/architecture/api.md),
[R-131](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/stability-tiers.md))

| Surface | Open or closed | Tier |
|---|---|---|
| the 50 constructors, `validate`, the form of a tree and of a problem | Closed: plain immutable values in and out; no class, no hook | Stable Core at module 1's `1.0.0`; until then Experimental, as the contract it writes is |
| `emptyBoardKinds`, `boardKinds`, `addBoardKind`, `boardKindById`, `boardKindOfDocument`, `success`, `failure`, `ruleProblem`, and the forms `BoardKind`, `BoardKinds`, `Outcome` | Open: an interface a consumer adds a kind to, the shipped kinds written to be read as examples | Experimental: no kind outside this repository is built on it |
| the forms table, the builder, the words of a refusal, the reading, the rules and the order | Internal: no exported path | Not API |

A consumer can reach nothing but the entry point's names. It can add a kind and cannot replace the validation or a
constructor; a new element kind is a change to the contract and to the forms table in one commit.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| `S1` | The contract's stamp and its documents | The contract's stamp refuses a time that names no instant, and twelve more invalid documents are held to their records | `work` | stamp: the stamp's pattern and words; stamp-docs: the six invalid documents of a time that names no instant; named-doc: the invalid document of a named value that is no string; unknown-docs: the five invalid documents of an unknown kind with no usable key; helper: one reading of an entry with a kind and no key; contract-readme: the contract's README for the three |
| `S2` | The forms the package holds | The package holds its own copies of the contract's names, patterns and forms, with the problem and its words, each held to the schema | `work` | names: the lists of names; patterns: the patterns; forms: the forms table; problem: the problem and its builders; refusal: the words of a refusal; types: the typedefs; copies-test: the tests that hold the copies |
| `S3` | The constructors | Each of the 50 constructors returns a frozen plain value in the writer's form and refuses what breaks its form | `work` | build: the builder and its copying; one-element: the rules within one element; elements: the 31 elements; marks: the 7 marks; actions: the 7 actions; placements: the 4 placements; board: the top level's constructor; ctor-tests: the constructors' tests |
| `S4` | The validation | validate reads a document as a reader of the major reads it and returns every problem in document order | `work` | reading: the schema's refusals a reader keeps; rules: the eight rules; order: the order of problems; validate: the function; validate-tests: the validation's tests |
| `S5` | The registry of board kinds | An immutable registry that a kind is added to, shipped empty, which finds a data document's kind by the schema it names | `work` | ids: the board kind ids; outcome: the outcome and its builders; registry: the registry and its operations; shipped: the shipped registry; kinds-tests: the registry's tests |
| `S6` | The entry point | The package's one entry point re-exports the constructors, the validation and the registry, and a test holds `src/` to its own files | `work` | index: src/index.js; exports: the manifest's exports; guard: the guard on src; surface-test: the entry point's surface and the rebuild of the valid documents |
| `S7` | The documents | The README, the CHANGELOG, the contributing guide and the contract's landed record state what the unit built | `work` | readme: README.md; changelog: CHANGELOG.md; contributing: CONTRIBUTING.md; landed: #5's consequences.md |
| `S8` | The checks | From a clean copy the install, the tests that exercise the change and the type check pass, each case is seen failing once, and the scans and links are clean | `check` | clean-copy: the install, the tests and the type check from a clean copy; failing: each case seen failing once; scan: the commit scan and the word search; links: every link checked; ci: both runs on the pull request |

#### S1 — The contract's stamp and its documents

Rows: `stamps`, `reading-newer`, `unkeyed-unknown-kind`, `reserved-names`

- `stamp`: `contract/schema/board-elements/1.schema.json`, `$defs/stamp`: the pattern and the description of
  [The stamp](#the-stamp). Case 10 of `schema.test.js` takes the lists.
- `stamp-docs`: the six invalid documents of [The stamp](#the-stamp), their entries in `invalid.json`, their lines (and
  the changed `invalid.json`'s) in case 10 of `fixtures.test.js`.
- `named-doc`: the document of [A named value that is no string](#a-named-value-that-is-no-string), its entry and its
  line.
- `unknown-docs`: the five documents of [An unknown kind with no usable key](#an-unknown-kind-with-no-usable-key), their
  entries and lines. Each new document is written as `JSON.stringify(document, null, 2)` and a line feed, UTF-8, no
  byte order mark, as the contract's other files are.
- `helper`: `support.js`'s one reading, and a case of `fixtures.test.js` that holds it.
- `contract-readme`: the words of the stamp, the named value and the unknown-kind cases in `contract/README.md`.

The key rule, both `documentKey` patterns and the refused keys are read again and stay ([The names Windows
reserves](#the-names-windows-reserves)); S1 changes none of them. S1 lands before any test of the validation, which
holds the twelve documents to their records.

#### S2 — The forms the package holds

Rows: `writer-form`, `validation`

- `names`, `patterns`, `forms`: `src/elements/names.js`, `patterns.js` and `forms.js`, the package's copies of the
  contract's lists, patterns and forms, in the schema's order.
- `problem`, `refusal`, `types`: `src/elements/problem.js`, `refusal.js` and `types.js`.
- `copies-test`: the gating tests of the names, the patterns and the forms against the schema, and the component tests of
  `problem.js`, `refusal.js` and `patterns.js`.

#### S3 — The constructors

Rows: `constructors`, `writer-form`

- `build`, `one-element`: `src/elements/build.js` and the `inOneElement` part of `src/elements/rules.js`.
- `elements`, `marks`, `actions`, `placements`, `board`: the five modules of constructors.
- `ctor-tests`: the component tests of each module, the deterministic test of `build.js`.

#### S4 — The validation

Rows: `validation`, `reading-newer`, `stamps`, `unkeyed-unknown-kind`, `tests`

- `reading`, `rules`, `order`, `validate`: the four modules.
- `validate-tests`: the component tests of `reading.js`, `rules.js`, `order.js` and `validate.js`, the gating test of
  `validate.js` over the contract's documents with the mutation case, the deterministic and nonfunctional tests.

#### S5 — The registry of board kinds

Rows: `kind-registry`, `document-kind`

- `ids`, `outcome`, `registry`, `shipped`: `src/kinds/ids.js`, `types.js`, `outcome.js`, `registry.js` and
  `shipped.js`.
- `kinds-tests`: the gating test of `ids.js` against both schemas' `enum`, and the component tests of `outcome.js`,
  `registry.js` and `shipped.js`.

#### S6 — The entry point

Rows: `constructors`, `tests`

- `index`, `exports`: `src/index.js` and the manifest's `exports`.
- `guard`: `test/gating/src.test.js`, the test of the folder `src/`, at its path below the package root as
  `CONTRIBUTING.md` places a test of the package's own files.
- `surface-test`: `test/gating/index.test.js` and the new case of `package.test.js`.

#### S7 — The documents

Rows: `documents`, `contract-ci`, `reserved-names`

- `readme`, `changelog`, `contributing`: the files of [File-by-file changes](#file-by-file-changes).
- `landed`: the closed marks and dated notes in #5's `consequences.md`, written with this unit's own `consequences.md` and
  `final-implementation.md` when the build is recorded.

The documents come after the files they describe, so that every path and name in them is the one the tree has.

#### S8 — The checks

Rows: none

- `clean-copy`: a copy of the tree as the change commits it, into an empty folder outside the checkout (the files
  `git ls-files --cached --others --exclude-standard` lists). In its `dashboards-js/`: `npm ci`, then the tests of
  [Runs](#runs), then `npm run typecheck`, which exits 0 and, with `--listFilesOnly`, lists every file of `src/` and of
  the new tests; and the README's example, saved as a module inside the copy's `dashboards-js/` and run with Node, runs
  as written and gives what the README says.
- `failing`: each new case is seen failing once, by the change [Each case seen failing once](#each-case-seen-failing-once)
  gives it, and passing again once the change is undone. None of these changes is committed.
- `scan`: the commit scan, with every list, over every file the unit writes, finds nothing; and a word search of those
  files, case ignored, for each name the design's [section 6](../architecture.md#6-system-inventory) introduces in its
  first paragraph, each also in its plural and possessive forms, finds none.
- `links`: every relative link of the files the unit writes resolves, anchors included; an outside link to this
  repository's own pages answers; one into another of the organization's repositories resolves in a checkout of its
  `main`.
- `ci`: both runs of continuous integration on the pull request pass, `dashboards-js (Linux)` and
  `dashboards-js (Windows)`, each installing nine packages, running every test set at Node 22.12.0, and the Windows run's
  type check.

## File-by-file changes

Every source file opens with a comment that says what the module is and what it guarantees (level 1 of
[R-11](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)); longer
files are grouped with `//region`; each regular expression carries `//language=RegExp` and, above it, the reading of its
parts; every exported function and typedef has JSDoc with `@param`, `@returns` and `@throws` where they apply, stating
purity, immutability and what it guarantees, never how. A relative import carries its `.js` extension. A field of a
typedef is `readonly`, a list `readonly T[]`, an optional field `?:` and never `| undefined`, since the type check sets
`exactOptionalPropertyTypes`.

### `contract/schema/board-elements/1.schema.json`

`$defs/stamp`: the `description` and the `pattern` of [The stamp](#the-stamp), nothing else. The file stays strict and
within the core of 2020-12; the pattern uses `(?:`, `[0-9]`, `[13-9]`, `{4}`, `|`, `^` and `$` only, which Ajv, the
JavaScript reader and a Kotlin reader read alike.

### `contract/fixtures/board-elements/`

Twelve new documents under `invalid/`, each `{ "schema": "board-elements/1", "kind": "work-board", "title": …, … }`
with nothing else wrong, and twelve entries in `invalid.json`, each beside its family:

| File | Holds | Entry: `keyword`, `at` |
|---|---|---|
| `stamp-month-13.json` | `footer`: a Text `updated-at` whose `time` is `2026-13-10T00:00:00Z` | `pattern`, `/footer/0/time` |
| `stamp-day-not-in-month.json` | the same, `time` `2026-02-30T14:07:00Z` | `pattern`, `/footer/0/time` |
| `stamp-leap-day-of-a-century.json` | the same, `time` `1900-02-29T00:00:00Z` | `pattern`, `/footer/0/time` |
| `stamp-hour-24.json` | the same, `time` `2026-12-20T24:00:00Z` | `pattern`, `/footer/0/time` |
| `stamp-minute-60.json` | the same, `time` `2026-12-20T23:60:00Z` | `pattern`, `/footer/0/time` |
| `stamp-second-60.json` | the same, `time` `2026-12-31T23:59:60Z` | `pattern`, `/footer/0/time` |
| `tone-not-a-string.json` | `header`: `{ "kind": "Box", "key": "swatch", "tone": 5 }` | `enum`, `/header/0/tone` |
| `unknown-kind-no-key.json` | `header`: `{ "kind": "Gauge" }` | `discriminator`, `/header/0` |
| `unknown-kind-key-not-string.json` | `header`: `{ "kind": "Gauge", "key": 7 }` | `discriminator`, `/header/0` |
| `unknown-kind-key-with-space.json` | `header`: `{ "kind": "Gauge", "key": "header gauge" }` | `discriminator`, `/header/0` |
| `tabs-hold-an-unknown-kind.json` | `tabs`: `{ "kind": "Gauge", "key": "tab-gauge", "text": "Gauge" }` | `const`, `/tabs/0/kind` |
| `legends-hold-an-unknown-kind.json` | `legends`: `{ "kind": "Gauge", "key": "legend-gauge", "text": "Gauge" }` | `const`, `/legends/0/kind` |

Each entry's `about` says in one sentence what is wrong and why a reader refuses it (for the stamps, which day or time
the stamp names and that the stamp does not take it; for the tone, that a reader takes the default for a tone it does
not know and refuses one that is no string; for the three key cases, that a reader reads of an element of a
kind it does not know its kind and its key alone, and refuses one whose key is missing, no string or holds white
space; for the other two, that a list of Tabs or of Legends holds another kind). A key case holds no other field a kind
it does not know could carry, and none holds a `newer` place: the schema refuses each where the rule for versions
refuses it. Each is `JSON.stringify(document, null, 2)` and a line feed, UTF-8, no byte order mark, LF endings. The first
run of the contract's tests checks each record against Ajv (A2).

### `contract/README.md`

- "Numbers and times": the sentence of [The stamp](#the-stamp).
- "The rule for versions", the bullet on the default for a named value a reader does not know: a value that is no
  string is no name and is refused, as a field of the wrong type.
- "The rule for versions", the bullet on an element of a kind a reader does not know: it reads its kind and its key alone
  and **refuses one whose key is missing, is no string or holds white space, at the element**, as it refuses an element
  of a kind it knows with such a key; and the bullet that refuses "a list of Tabs or of Legends that holds another kind"
  names the top level's `tabs` and `legends` and the entry's `kind`.
- "An element of a kind the reader does not know" (under the rules beyond the schemas): the same two sentences, with the
  places they name: the element, and `/tabs/<n>/kind`, `/legends/<n>/kind`.
- "The documents to test against": the invalid documents also show a time that names no instant, a named value that is
  no string, and an element of a kind the reader does not know with no usable key.
- The key rule (`contract/README.md`, "The documents under one address"): unchanged.

### `dashboards-js/test/gating/contract/`

- `support.js`: `elementsOf` pushes every entry that is an object with a string `kind`, and reads its `key` only where a
  caller needs one and finds a string, so that an entry with a kind and no string key is an element of its kind; the
  JSDoc of `elementsOf` says so ("an entry that is no object with a string kind is skipped"); `elementProblems` already
  guards each read of a key, and `tabProblems` already counts any entry with a string kind, so neither changes. No
  export is added.
- `schema.test.js`: the lists of case 10 for `/$defs/stamp` ([The stamp](#the-stamp)).
- `fixtures.test.js`: twelve new lines in the list of case 10, the path and the SHA-256 of each new document's bytes, and a
  new line for `invalid.json` (the test names the SHA-256 a changed file has, so none is written by guess); and one new
  case, "the helper reads an entry whose kind is a string as an element, and its key only when it is a string", on small
  documents written in the test: an entry with a kind and no key is among `elementsOf`'s elements; a duplicate key
  inside it is found by `key-once`; a key that is a number is no key in the count; a Gauge with no key in a list that
  holds a Tab is the first element that is not a Tab for `tabs-together`.

### `dashboards-js/package.json` and `dashboards-js/test/gating/package.test.js`

`package.json` gains `"exports": { ".": "./src/index.js" }` after `"type"`, and nothing else. `package.test.js` gains the
`exports` field in its `Manifest` typedef and a case, "exports the entry point and no deep path": `manifest.exports`
deep-equals `{ ".": "./src/index.js" }`. The lock file does not change (no dependency moves); `package-lock.test.js` and
`tsconfig.test.js` are not run ([Runs](#runs)).

### `dashboards-js/src/elements/`

All values are frozen plain data; no module keeps state between calls.

| Module | Exports and their failure path |
|---|---|
| `types.js` | typedefs alone (`export {}`): `Json`; `SchemaProblem`, `RuleProblem`, `Problem`; `Tone` (43 literals), `TextRole`, `State`, `Corners`, `Heads`, `StepStatus`; `Point`, `Extent`, `Part`, `Slot`, `Step`, `PillSide`, `InspectorEntry`; `CommonFields`; the 31 `<Kind>Element` and the union `BoardElement`; the 7 `<Kind>Mark` and `Mark`; the 7 `<Kind>Action` and `Action`; the 4 `<Kind>Placement` and `Placement`; `Tree`. No value, so no failure path; the type check holds it |
| `names.js` | `ELEMENT_KINDS` (31), `MARK_KINDS` (7), `ACTION_KINDS` (7), `PLACEMENT_KINDS` (4), `TONES` (43), `TEXT_ROLES` (7), `STATES` (2), `CORNERS` (3), `HEADS` (4), `STEP_STATUSES` (3): frozen lists of the schema's names, in the schema's order. No function |
| `patterns.js` | `PATTERN_SOURCES`: `{ elementKey, selectionKey, documentKey, stamp, href, path }`, each the schema's string; `PATTERNS`: the same names, each `new RegExp(source, "u")`, never global, so `test` holds no state; `DOCUMENT_KEY_MAX_LENGTH` (160). Each source carries `//language=RegExp` and, for the stamp, a comment that reads its three parts (the forms, the month lengths with the leap-day branch, the clock) |
| `forms.js` | `FORMS`: `ReadonlyMap<string, Form>` of the 50 forms that write a value and the seven forms of the parts (`point`, `extent`, `part`, `slot`, `step`, `pillSide`, `inspectorEntry`); `UNIONS`: the four name lists by union; `formOf(name): Form`, which throws a `TypeError` for a name no form has (a defect, never a caller's data). A `Form` is `{ name, group, fields: readonly Field[] }` and a `Field` `{ name, type, required?, default?, holderTone? }` with the field types of [The writer's form](#the-writers-form): `string`, `boolean`, `integer` (`min`), `named` (`values`), `pattern` (`pattern`, `maxLength?`), `object` (`form`), `union` (`of`, `only?`), `list` (`of`, `minItems?`). An element form is the shared fields, then its own, in the schema's order |
| `problem.js` | `schemaProblem(keyword, at, message): SchemaProblem` and `ruleProblem(rule, at, message): RuleProblem`: frozen, the other member absent; each throws a `TypeError` naming the argument for one that is no string, an empty `keyword` or `rule`, or an `at` that is no JSON Pointer (`""`, or `/` and segments whose `~` is `~0` or `~1`). `isPointer(text): boolean`; `pointerTo(at, ...segments): string`, which escapes `~` as `~0` and `/` as `~1`. `ruleProblem` is public |
| `refusal.js` | `describeReceived(value): string`; `argumentRefusal`, `typeRefusal`, `notAFieldRefusal`, `keyRefusal`, `valueRefusal` and `ruleRefusal`, each `(constructorName, …): TypeError` that **returns** the error, so that the caller throws it at the first refusal. The strings of [The constructors](#the-constructors), in one place, so that the 50 constructors word a refusal alike |
| `build.js` | `build(name: string, fields: unknown): Readonly<Record<string, Json>>`: reads the form `name`, refuses by `refusal.js`, runs `inOneElement`, and returns the value in the writer's form. Throws a `TypeError` for a refusal of the form; throws a `TypeError` from `formOf` for a `name` that names no form (a defect). `copyFrozen(value, path, name): Json`: a deep copy of plain JSON, frozen, with an own `__proto__` field kept as an own field (built through `Object.fromEntries`), a `TypeError` naming the path for a function, a symbol, a `bigint`, a `NaN` or an infinity, an instance of another class, an entry that is `undefined` in a list, or a cycle |
| `elements.js` | the 31 element constructors, each `(fields: Omit<<Kind>Element, "kind">) => <Kind>Element`, one line, `build("<Kind>", fields)`, cast to the kind's type; each `.name` is the kind |
| `marks.js` | `Ring`, `Pulse`, `RingPulse`, `FillPulse`, `FullPulse` (`fields` optional: `{ tone? }`), `Arrow({ to, tone? })`, `Tracer({ to, text, tone? })` |
| `actions.js` | `select({ keys })`, `showTab({ target })`, `toggle({ target })`, `setSwitch({ target, on })`, `openBoard({ board })`, `openLink({ href })`, `openFile({ path })` |
| `placements.js` | `column()`, `wrap()` (an argument, if given, must be `{}`), `grid({ columns })`, `canvas({ width, height })` |
| `board.js` | `boardElements(fields: Omit<Tree, "schema">): Tree`: `schema` first, then `kind` (one of `BOARD_KIND_IDS`), `title`, the lists in the schema's order; `tabs` entries are Tabs and `legends` entries Legends; an inspector entry is `{ subject, text?, children? }` |
| `reading.js` | `readDocument(document: unknown): { problems: readonly SchemaProblem[]; placed: readonly Placed[] }`, never throws for a JSON value. `Placed` is `{ element, at, parent }` as the helper's. Own properties only (`Object.hasOwn`), iterative |
| `rules.js` | `inOneElement(kind: string, fields: Readonly<Record<string, unknown>>): readonly OneElementBreak[]`, with `OneElementBreak` `{ rule: "text-or-time" \| "bar-bounds"; field: string; message: string }`, shared by `build.js` (which throws on the first) and the validation (which reports each at the element's place or at `/value`, `/slots`); `acrossElements(document: unknown, placed: readonly Placed[]): readonly RuleProblem[]`: `key-once`, `key-target`, `target-kind`, `tabs-together`, `canvas-place`, `subject-once`. Neither throws |
| `order.js` | `placesOf(document: unknown): ReadonlyMap<string, number>` (iterative) and `inDocumentOrder(document, problems): readonly Problem[]`: a stable sort by the number of the problem's place; a place the document lacks sorts after every other |
| `validate.js` | `validate(document: unknown): readonly Problem[]`: `readDocument`, then, unless the document names another schema, `acrossElements`, then `inDocumentOrder`, frozen; the empty list is one shared frozen array |

The constructors' return types are `<Kind>Element` and the others, never `any`; the builder's result is cast once, inside
each one-line wrapper, with a JSDoc cast. A change of a kind's fields is a change of its form, its typedef and its
wrapper's JSDoc in one commit (the gating test of the forms holds the first to the schema; the type check holds the
others to each other).

### `dashboards-js/src/kinds/`

| Module | Exports and their failure path |
|---|---|
| `ids.js` | `BOARD_KIND_IDS`: `["plan-board", "work-board", "org-work-board"]`, frozen; the one value Elements takes from Board kinds |
| `types.js` | typedefs alone: `BoardKindId`, `BoardKind`, `BoardKinds`, `Outcome<T>` (a union of two `Readonly` object types told apart by the literal `success`) |
| `outcome.js` | `success<T>(value: T): Outcome<T>` and `failure(problems: readonly Problem[]): Outcome<never>`: frozen; `failure` copies and freezes the list, and throws a `TypeError` for an empty list, a non-list or an entry that is neither a schema problem nor a rule problem |
| `registry.js` | `emptyBoardKinds: BoardKinds`; `addBoardKind(registry: BoardKinds, kind: BoardKind): BoardKinds`; `boardKindById(registry: BoardKinds, id: string): BoardKind \| undefined`; `boardKindOfDocument(registry: BoardKinds, document: unknown): BoardKind \| undefined`. `addBoardKind` throws a `TypeError`, `addBoardKind: the "<field>" field …`, in `refusal.js`'s words, for each of its programmer errors; it copies the kind (`id`, a frozen copy of `schemas`, the same `makeTree` function) and freezes it and the new registry. The two lookups never throw |
| `shipped.js` | `boardKinds: BoardKinds`: the registry the package ships, `emptyBoardKinds` in this unit; #8 changes this module alone to add its kind |

### `dashboards-js/src/index.js`

A module overview (the entry point of module 1: what it exports, that it is pure, the tiers) and
`export { … } from "./elements/…"` for the 50 constructors, `validate`, `ruleProblem`, and `./kinds/…` for the registry
and the outcome builders, with one `@typedef {import("./elements/types.js").Tree} Tree` line for each type a consumer
names. No default export. Nothing else of `src/` is exported.

### `CONTRIBUTING.md`

The coding rules gain: "Code under `src/elements/` and `src/kinds/`, and the kinds' code that follows them, is pure: it
imports no package and no Node module, only files of `src/`, reads no file and no clock, and reaches nothing under
`contract/`; `test/gating/src.test.js` holds it. What the package needs from the contract it holds as its own copies,
which gating tests hold to the schema. `package.json`'s `exports` names `./src/index.js` alone." The rule "Code under
`src/` and `bin/` imports no package" stays. The "Commit scopes" line keeps its scopes. No other section changes.

### `README.md`

- The status paragraph: "`dashboards-js` holds the Elements and Board kinds systems and no kind of board" in place of "holds no
  source yet"; the contract's sentence stays.
- Module 1's row: state "Elements and Board kinds built; no kind of board registered".
- A section "What `dashboards-js` holds", with the entry point and a short example (build a Card with `Card`, check a
  parsed document with `validate`, add a kind with `addBoardKind`) that runs as written, the three failure paths in a
  sentence each, and the package's status (private, `0.1.0-SNAPSHOT`, not yet released; the contract Experimental).
- "Only `dashboards-js/` exists" stays.

### `CHANGELOG.md`

Under `## [Unreleased]`:

- `### Added`: "Elements and Board kinds in `dashboards-js`: one constructor for each of the 31 kinds of element, the 7
  marks, the 7 actions and the 4 placements and one for the top level, each returning a frozen plain value in the
  writer's form; `validate`, which reads a `board-elements/1` document as a reader of the contract reads it and returns
  every problem, each by its keyword or rule and its place; the registry of board kinds, an immutable value shipped with
  none, which finds a data document's kind by the schema it names; the package's one entry point; and tests of them on
  the contract's documents. The contract gains twelve invalid documents: six for a time that names no instant, one for
  a tone that is no string, and five for an element of a kind a reader does not know with no usable key."
- `### Changed`: "The contract's stamp now refuses a time that names no instant: a month or a day that does not exist,
  29 February of a year that is not a leap year, an hour of 24, and a minute or a second of 60."

### `docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md`

Closed marks and dated notes, written with this change's documents when the build is recorded, in the form of
`../4-repository-foundation/consequences.md` (see [Documentation impact](#documentation-impact)).

## Documentation impact

**Levels.** Level 1 (inline documentation): every exported function and typedef of `src/`, the module overviews, the
`//language=RegExp` comments and the explanation of the stamp's pattern; no level-2 reference is generated, since the
package's reference is its JSDoc and R-104's Dokka is for Kotlin. Level 3: the README, the CHANGELOG, `CONTRIBUTING.md`,
`contract/README.md`, this plan, this unit's `final-implementation.md` and `consequences.md`, and #5's landed
`consequences.md`. Level 4: the issue's board and the tracking issue's, kept by the run; the state boards under
`docs/dashboards/` say that `dashboards-js` holds no source, and are refreshed at the landing, not by this change's
commits.

**Level 1 parts.** The API contracts of the 50 constructors, `validate`, the registry and the outcome builders (what they
do and guarantee, nullability, immutability, purity, what they throw); the protocols (the form of a tree and of a
problem, which cross the Kotlin boundary as shared documents); each regular expression (a comment above it).

**Edits to #5's landed `consequences.md`**, closed marks and dated notes only, after `../4-repository-foundation/consequences.md`'s
form (`**Closed** ([pull request 37][pr37]; section 8).` in the row, `> **Settled 2026-12-20 ([pull request 37][pr37]):** …`
in section 8), with the link line `[pr38]: https://github.com/SpartanLaboratories/.dashboards/pull/38`:

| Where | Edit |
|---|---|
| section 6, the row on both runs of continuous integration | `**Closed** ([pull request 38][pr38]; section 8).` before its first cell's text |
| section 6, the row on an element of a kind a reader does not know | `**Closed** ([issue 6][i6]; section 8).`: the five documents, the helper's one reading and the contract's words are in place |
| section 6, the row on Microsoft's page | `**Closed** ([issue 6][i6]; section 8).`: the page, read again 2026-12-22, lists neither `COM0` nor `LPT0`; the key rule, both `documentKey` patterns and the refused keys stay |
| section 7, the row on a stamp that meets the pattern and names no instant | `**Closed** ([issue 6][i6]; section 8).`: the contract's pattern now refuses it, and the readers' tests hold the same lists |
| section 7, the row on three anchors that no listed value holds | a dated note: the `$` of the stamp's pattern is now held (`2026-12-20T14:07:00Zjunk` and the stamp followed by a line feed are in its lists); the `^` of `openLink`'s `href` and of the token `colour` stay as they were |
| section 7, the row on an element of a kind a reader does not know with no usable key | `**Closed** ([issue 6][i6]; section 8).` |
| section 7, the row on what a test reads of a file's imports | a dated note: the package's own `src/elements/` and `src/kinds/` are now held by `test/gating/src.test.js` to import only files of `src/`; a test's imports are still checked by hand |
| section 7, the row on what a reader does with the documents | a dated note: the package's `validate` is the first reader of them, held to every valid, newer and invalid document by `test/gating/elements/validate.test.js`; the Kotlin reader's tests are #15's |
| section 7, the row on a reader refusing each requirement a schema states | a dated note: the package's validation is held to Ajv for each required field, type, pattern, minimum and shortest list of every form in the valid documents by the mutation case of `test/gating/elements/validate.test.js` |
| section 7, the row on what a writer does | a dated note: the package's constructors write `kind` first and leave every default out, held by their component tests and the rebuild case of `index.test.js`, and refuse a stamp with a fraction of a second; keys made from the data's own identities are the kinds' code's, #8 to #11, and the index's writer's, #22 |
| section 7, the row on edges of the rules beyond the schemas that no document shows | a dated note: the package's validation is held on each edge of `board-elements/1` the row lists by `test/component/elements/rules.test.js` and `order.test.js`; the edges of `board-index/1` (`repository-once`, `names-once`) stay as they were |
| section 8, a blockquote under the section's first paragraph | `> **Settled 2026-12-22 ([pull request 38][pr38]; [issue 6][i6]):**`: P1 held: both runs on pull request 38 (head `3c89fa4`) and on `main` after it merged as `405e6ac` installed nine packages at Node 22.12.0 and ran 59 tests, 58 passing and the integration set's one skipped, the Windows run's type check passed, and case 10 of `fixtures.test.js` and the pinned copy's case passed on Windows, so acceptance 6 of #5 is shown and the line endings hold; and the three follow-ups above are closed |
| section 8, P1's bullet | `**Closed** ([pull request 38][pr38]; the note above).` at its head |
| the link lines | `[pr38]` added |

The last row of section 6 is the repository's state boards, unchanged here.

**README currency.** The change alters what lands on `main` (the first source of module 1), so the README is updated in
the same change, as [R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)
asks: [`README.md`](#readmemd) above. The CHANGELOG entry is under `## [Unreleased]`; no version moves, so no section of
`dashboards-js` is opened.

## Test plan

Tests use `node:test` and `node:assert/strict`; a test imports Node's own modules, the package's own files and, of what
`npm ci` installs, Ajv alone, as `import { Ajv2020 } from "ajv/dist/2020.js"`; the contract's tests' helper is
imported from `test/gating/contract/support.js`. Each test file holds one module, at its path below `src/`.
`test/component/`, `test/deterministic/` and `test/nonfunctional/` each lose their `.gitkeep` with the first test they
hold, as `test/integration/` did with its first; `test/e2e/` keeps its own.

### Cases

**Gating** (holds the package to the contract; every `npm test`):

| Path | Cases |
|---|---|
| `test/gating/contract/schema.test.js` (changed) | case 10: `/$defs/stamp` accepts its 13 values and refuses its 25 under Ajv |
| `test/gating/contract/fixtures.test.js` (changed) | the list of case 10 holds the twelve new files and the changed `invalid.json`; case 3 holds the twelve documents to their records under Ajv, one error at each record's place; the new case on the helper's one reading |
| `test/gating/package.test.js` (changed) | `exports` is `{ ".": "./src/index.js" }` |
| `test/gating/elements/names.test.js` | each list of `names.js` equals the schema's, in order: the four unions by `kindsOf`, the tones, text roles and states by `enumOf`, `corners`, `heads` and a step's `status` by their `enum`; the counts 31, 7, 7, 4, 43, 7, 2 |
| `test/gating/elements/patterns.test.js` | each of the six sources equals the schema's `pattern` string (`elementKey`, `selectionKey`, `documentKey`, `stamp`, `openLink`'s `href`, `openFile`'s `path`), `documentKey`'s maximum is the schema's `maxLength`, and each compiles with the `u` flag |
| `test/gating/elements/forms.test.js` | for each of the 49 forms of a kind and the top level and the seven forms of the parts: its fields, in order, are the definition's `properties` (an element's, after `$defs/common`'s); its required fields equal the schema's `required`; each field's type agrees (string, boolean, integer and its `minimum`, named values equal the `enum`, the pattern's name equals the `$ref`, a list's `minItems`, an object's or a union's form equals the `$ref`); each `default` equals the schema's `default` (`defaultsOf`); `holderTone` stands on exactly the `tone` of a mark, a part, a slot and a side |
| `test/gating/elements/validate.test.js` | (1) every valid document, and each fixture board's expected document as it arrives, gives `[]`; (2) every newer document gives `[]`; (3) every invalid document: for a keyword's record, a problem with the keyword at the place and every problem at or below it; for a rule's record, exactly one problem, that rule at that place; (4) the rule problems of `validate` equal the helper's `elementProblems` for every document of the three groups (`wrong-schema.json` aside, which `validate` reads no further); (5) every list is in document order and frozen; (6) the mutation case: in each valid document, for each object that is a form's instance, each required field taken out gives `required` at the object, each typed field set to a value of the wrong type gives `type` at the field, each pattern field set to a refused string gives `pattern`, each whole number set below its minimum gives `minimum`, each list with a `minItems` emptied gives `minItems`, and Ajv gives the same keyword at the same place for the same mutated document (A3) |
| `test/gating/kinds/ids.test.js` | `BOARD_KIND_IDS` equals the `enum` of the top level's `kind` in `board-elements/1` and of a board's `kind` in `board-index/1`, in order |
| `test/gating/index.test.js` | the entry point exports exactly the 50 constructors (each function's `name` is its export), `validate`, the registry's five, `success`, `failure` and `ruleProblem`, and nothing else; the package's own name resolves to the entry point and `@spartanlaboratories/dashboards/src/elements/build.js` is refused with `ERR_PACKAGE_PATH_NOT_EXPORTED`; every valid document, and each expected document as it arrives, rebuilt through the constructors by walking it (elements by `kind`, marks, actions, placements, the top level), equals the document with `deepStrictEqual`, is frozen at every depth, writes `kind` first in every element, mark, action and placement, and passes `validate`; rebuilt from its own JSON text it is the same |
| `test/gating/src.test.js` | each `.js` file under `src/elements/` and `src/kinds/`, the folders of `src/` its list names as pure: every import and re-export specifier is relative, ends in `.js` and resolves to a file inside `src/`; no `node:` or bare specifier, no dynamic `import(` of a non-relative one; after comments are stripped, none of `import.meta`, `require(`, `process`, `readFile`, `readdir`, `Date`, `performance`, `Math.random`, `fetch`, `setTimeout`, `setInterval`, each found as a whole word or call, so that `validate` or `update` is no find |

**Component** (each module on its own):

| Path | Cases |
|---|---|
| `test/component/elements/problem.test.js` | the two builders return frozen objects of the stated shape, the other member absent; they throw `TypeError` for a non-string, an empty id and an `at` that is no pointer (`"a"`, `"/a~"`, `"/a~2"`); `isPointer` and `pointerTo` over a table (`""`, `/a/0`, `a/b`, a name with `~` and `/`) |
| `test/component/elements/refusal.test.js` | `describeReceived` for `undefined`, `null`, `5`, `"x"`, `true`, `10n`, a symbol, a named function, an anonymous function, `[]`, `{}`, a `Date`, a null-prototype object, a string of 200 characters (cut at 128 with `...`); each builder returns a `TypeError` whose `message` is exactly the row of [The constructors](#the-constructors) |
| `test/component/elements/patterns.test.js` | the 13 accepted and 25 refused stamps, with and without the `u` flag; the three stamps of `calendar-stamp-pattern.md` F3; an element key holds no U+00A0, U+FEFF or U+2028 and does hold U+200B; a data document's key: the layout's accepted keys, refused `con`, `com1` and `lpt9` before an extension, and **accepted `com0` and `lpt0`**, which is Microsoft's page as read on 2026-12-22; an address that is not `https:` or `http:`; a path that climbs or holds a backslash, and `C:/notes.md`, which the pattern lets through |
| `test/component/elements/build.test.js` | the writer's form (kind first; the order of fields; each default of the table left out, the tone of a mark, part, slot and side equal to its holder's left out and a different one kept; `place` `column()` left out; `undefined` leaves a field out; `[]` is kept); the refusals of the table, each by constructor name, field path and exact message, at the first refusal (a field the form lacks before a missing one); the copy (a changed argument changes no tree; no list or object is shared) and the freeze at every depth, in strict mode a write throws; a child that is no plain object, holds a function, a `NaN`, a cycle or an own `__proto__` (kept as an own field); `text-or-time` and `bar-bounds` as `TypeError`s |
| `test/component/elements/elements.test.js` | over a table of the 31 kinds with their minimal fields: the value is `{ kind, key, … }`; each required field missing is refused, naming constructor and field; a field of another kind is refused; and the cases of each kind's own fields: Text's `time`, `text` and `time` together or neither, Line's `points` (two at least, copied), Group's `place`, `children`, `background` and `scroll`, Disclosure's `open`, Switch's `on`, `offChildren` and `onChildren`, Tile's `figure`, Bar's, ShareBar's and Timeline's `parts` (one at least, each part's key and whole `value`), SlotBar's `max` and `slots` (empty allowed), StatBar's `value` and `total`, StepBar's `steps` and a step's `status`, DualStatePill's two sides, the shared `at` and `size` |
| `test/component/elements/marks.test.js` | `Ring()` and the others write `{ kind }`; `tone`; `Arrow` needs `to`; `Tracer` needs `to` and `text`; a mark keeps a `tone` it is given (the owner leaves out one equal to its own) |
| `test/component/elements/actions.test.js` | the required fields of each; `select({ keys: [] })` refused; a selection key of white space only refused; `openBoard`'s key at 160 characters accepted and at 161 refused; `openLink`'s and `openFile`'s patterns; `setSwitch`'s `on` a boolean |
| `test/component/elements/placements.test.js` | `column()` is `{ kind: "column" }`; `wrap()`; `grid` and `canvas` need their whole numbers, each at least 1; a field a placement lacks is refused |
| `test/component/elements/board.test.js` | the value begins `schema`, `kind`, `title`; `boardElements({ kind: "work-board", title })` equals `valid/minimal.json`; a kind outside the three, a missing `title`, a `schema` in the argument, a `tabs` entry that is no Tab and a `legends` entry that is no Legend are refused; an inspector entry needs a `subject` |
| `test/component/elements/reading.test.js` | one case for each row of [The reading of a newer document](#the-reading-of-a-newer-document), each as a small document and the problems it gives, by `keyword` and `at`; and the five documents of an unknown kind, the three stamps, a non-string named value (`enum`) and a document of another major (`const` only, nothing below it read) |
| `test/component/elements/rules.test.js` | `inOneElement` and `acrossElements` over small documents, one case for each branch of each rule, and for the edges no contract document shows: `canvas-place` for a child of a Group placed by `wrap` or `grid`; `key-target` for an action whose `target` is a bar's part; a key among the `parts`, `slots` or `steps` of an element of a kind the reader does not know, and `offChildren`, `onChildren`, `slots` or `steps` in a field the kind does not take, none counted; a key a third time (two problems), a third inspector entry for one key (two problems); a SlotBar with an empty `slots`; an element with a kind and no key read for the rules inside it |
| `test/component/elements/order.test.js` | `placesOf` numbers values in the order an object writes its fields, escaping `~` and `/`; `inDocumentOrder` is stable for one place, puts a place the document lacks last, and does not change a list that is in order |
| `test/component/elements/validate.test.js` | the schema's problems before the rules' at one place; every problem frozen; `validate` throws for none of a table of JSON values (`null`, `true`, `0`, `""`, `[]`, `{}`, a list where an object stands, an object where a list stands, `kind` an object, a very long string, a nested garbage document) |
| `test/component/kinds/outcome.test.js` | `success` and `failure` shapes, frozen; `failure` throws for `[]`, a non-list and an entry that is no problem, and copies its list; the types narrow: a line `// @ts-expect-error` for `value` read without narrowing and `problems` read after `if (outcome.success)` fails the type check if the union does not narrow (A1) |
| `test/component/kinds/registry.test.js` | `emptyBoardKinds` holds none; `addBoardKind` returns a new frozen registry and leaves the first as it was; the kind is copied and frozen, `makeTree` is the function given and is never called by the registry; every throw (a registry that is no registry, a kind that is no plain object, an `id` outside the three, a missing or empty `schemas`, a schema name that is malformed or twice in one kind, a `makeTree` that is no function, an extra field, a repeated id, a schema name another kind names) as a `TypeError` naming the field; `boardKindById`; `boardKindOfDocument` for a document that names a schema of the first kind, of the second, of two schemas of one kind (`org-work-board/1` and `/2`), and for `null`, a number, `[]`, `{}`, `{ schema: 5 }`, `{ schema: "unknown/1" }` (`undefined`) |
| `test/component/kinds/shipped.test.js` | the shipped registry holds no kind; #8 revises this case with the kind it registers |

**Deterministic** (pure functions):

| Path | Cases |
|---|---|
| `test/deterministic/elements/build.test.js` | the same fields twice give values that are deep equal and not the same object; an argument frozen beforehand is accepted and read; nothing in an argument is changed (a JSON snapshot before and after) |
| `test/deterministic/elements/validate.test.js` | every document of the contract validated twice, with another document validated between, gives equal lists; no document is changed (a JSON snapshot before and after) |

**Nonfunctional** (robustness):

| Path | Cases |
|---|---|
| `test/nonfunctional/elements/validate.test.js` | a header holding 100,000 Chips with distinct keys gives no problem; a chain of 100,000 Groups, each the single child of the one before, built in a loop and not by `JSON.parse`, is read without throwing, a repeated key at the bottom found at its place |

**Integration, e2e, uat:** none. The package touches no boundary of the machine, and uat is an assessment.

### Runs

Only the tests that exercise the change run, by path, from `dashboards-js/` after `npm ci` (R-1025):

1. `node --test "test/gating/elements/*.test.js" "test/gating/kinds/*.test.js" test/gating/index.test.js test/gating/src.test.js test/gating/package.test.js test/gating/contract/schema.test.js test/gating/contract/fixtures.test.js test/gating/contract/vocabulary.test.js`
   (`vocabulary.test.js` imports the helper's `elementsOf`, which changes);
2. `node --test "test/component/**/*.test.js" "test/deterministic/**/*.test.js" "test/nonfunctional/**/*.test.js"`;
3. `npm run typecheck`.

Not run: `test/gating/package-lock.test.js` and `tsconfig.test.js` (the lock file and `tsconfig.json` are not changed, which
`git diff --stat` on them shows empty, and the type check compiles under the same configuration), `tokens.test.js` (the
token document and the helper functions it calls are unchanged), and the integration set's `vocabulary.test.js` (the helper
functions it calls and the pinned copy are unchanged). No baseline is taken. Continuous integration's two runs run
`npm test`, every set, as the workflow fixes; that is the pull request's, not a run of this plan's.

### Each case seen failing once

Each new case is seen failing by a planted change, undone after, none committed:

| Planted change | Fails |
|---|---|
| the stamp's pattern with `$` taken out of `patterns.js` only, then of the schema only | `patterns.test.js` (gating: the sources differ; component: the junk and line-feed values), then `schema.test.js` case 10 |
| a month length wrong in the schema's pattern (`(?:0[13578]\|1[02])-31` to `(?:0[1-9]\|1[02])-31`, which accepts the refused `2026-04-31T00:00:00Z`), then the same in `patterns.js` | `schema.test.js` case 10, by that value; then the stamp lists of `patterns.test.js` (component) and the sources' equality (gating) |
| `reading.js` taking a named value that is no string as the default | `reading.test.js`, `validate.test.js` (gating, `tone-not-a-string.json`) |
| `elementsOf` back to skipping an entry with no string key | the new case of `fixtures.test.js` |
| a default dropped from, or added to, one form of `forms.js` | `forms.test.js` and `index.test.js`'s rebuild |
| a field moved out of its place in `forms.js` | `forms.test.js` (order) |
| `build.js` not copying, not freezing the lists, or not leaving out a default | `build.test.js`, `deterministic/build.test.js`, `index.test.js` |
| a constructor wrapper built on another kind's form | `elements.test.js` (the kind) |
| `validate` not stopping at another major, or not ordering by place, or reading a field its kind does not take | `reading.test.js`, `order.test.js`, `validate.test.js` (gating) |
| `reading.js` giving a problem at the key of an unknown kind in place of at the element | `reading.test.js`, the five documents in `validate.test.js` (gating) |
| `rules.js` counting a key among the parts of an unknown kind | `rules.test.js`, `validate.test.js` (gating, document by document against the helper) |
| `addBoardKind` mutating the registry, or accepting a repeated schema name | `registry.test.js` |
| `outcome.js` building an unfrozen outcome | `outcome.test.js` |
| a `node:` import, a `Date` or a path into `contract/` in a module of `src/elements/` | `src.test.js` |
| a field of `exports` added or taken out | `package.test.js` |
| the 161-character key accepted by `documentKey`'s copy | `patterns.test.js`, `actions.test.js` |

### What cannot be automated

- **That a Kotlin reader reads the documents and the stamp as this package does**: #15's conformance over the same
  documents, with the same two lists, on `jvm` and on `wasmJs`.
- **That the package runs on Node 22.12.0 and on Windows**: the two runs of continuous integration on the pull request.
  The local machine runs a later Node.
- **That a consumer's editor reads the types**: the type check holds the typedefs and the narrowing lines of
  `outcome.test.js`; the README's example is run once, as written, from the clean copy of S8; the quality of the JSDoc
  and of the words of a refusal is read by a person.
- **Ajv's output for the twelve documents** before the first run: read from #5's runs (A2).
- **That the pure modules run in a browser**: `src.test.js` holds that they import and read nothing of Node's;
  nothing runs them in a browser here.

## Risks & edge cases

- **The stamp is an incompatible change of an Experimental contract**, made under the same major, in one commit with what
  reads it. A document with a stamp that names no instant was valid and is invalid; none of the contract's documents is
  one (the only stamps in `contract/fixtures/` are `2026-12-20T14:07:00Z` and the refused `…00.000Z`). The Kotlin reader
  does not exist yet, so no module reads the stamp out of step: the package's copy is introduced with the schema's change
  and held equal to it.
- **`$` and a trailing line feed.** The stamp refuses a stamp followed by a line feed under ECMA-262; `java.util.regex`
  and Kotlin/Wasm's engine accept it under `$` and a search. The refused list holds the value, and #15 must apply every
  pattern of the contract with ECMA-262's meaning (or `matches` of the whole input); the nine other patterns that end in
  `$` carry the same difference.
- **Copy cost.** A constructor copies and freezes its children, so building a tree costs the sum over elements of the size
  of their subtree, a few levels for the boards' trees; a chain built in a loop 100,000 deep would cost quadratically and
  recurse. The validation's walks are iterative and have no such limit; the constructors' recursion is the nesting of the
  caller's own code. If a kind's code measures a cost (the design's A7), the builder can take a child that is already
  frozen as it stands.
- **`Text` and `Image` are the names of DOM globals in a browser.** An import binding shadows them in its module, which is
  legal; the names are the vocabulary's, and the package's JSDoc says so.
- **A field named `__proto__`** in a document: `copyFrozen` builds objects with `Object.fromEntries`, so it stays an own
  field, and the validation reads own properties only.
- **Hand-written children are not re-normalised.** A child that is not built by a constructor is copied as it is and may
  hold a default written out; `validate` accepts it, since a reader does. A writer that wants the writer's form uses
  constructors all the way down.
- **Strict constructors, lenient validation.** A tree built by a constructor passes the schema; a tree that passes
  `validate` may still be refused by the schema (a newer document). Both are as the contract's rule for versions has it.
- **Name clashes at the entry point.** Every constructor, the registry and `validate` share one namespace; the 50 names
  and the nine others are distinct, held by `index.test.js`.
- **The type check on a table-driven builder** may need a cast the compiler reads differently (A1); no run-time effect.
- **Concurrency.** None: every value is frozen plain data and every function is pure, so they are safe to share between
  tasks and, if the code later runs in a worker, between threads by copy.
- **Cross-repository.** None: no file outside this repository changes.

## Version control

- **The branch** is `feat/issue-6-js-elements`, which exists. The change is split into commits by the repository's
  process, this plan and the issue's documents riding with the work; what the plan fixes is what lands together, and
  in which order.
- **What must land together, in this order:**
  1. the contract's stamp, its twelve documents, their records and lines, the helper's reading, the changed tests and
     `contract/README.md`'s words for them (`feat(contract)`): the schema change, its words and the lists that hold it
     are one commit, and no commit of the package's code comes before it, since the package's copy of the pattern is
     held equal to the schema's;
  2. the Elements system: forms, problem, refusal, builder, constructors, the validation and their tests
     (`feat(dashboards-js)`), the gating tests of the copies landing with the copies, and the `.gitkeep` of each set's
     folder that gets its first test taken out with that test;
  3. the Board kinds system and its tests (`feat(dashboards-js)`);
  4. the entry point, the manifest's `exports`, the entry point's test and `src.test.js` (`feat(dashboards-js)`);
  5. the documents (`docs`): the README, the CHANGELOG, `CONTRIBUTING.md`, and #5's landed `consequences.md` with this
     unit's `consequences.md` and `final-implementation.md`, written when the build is recorded.
- **No version moves.** `dashboards-js` stays private at `0.1.0-SNAPSHOT`; the contract has no line of its own; a `docs`
  or `test` change moves none, and the first release is #13's. The `feat(dashboards-js)` commits add a package nobody
  consumes, so no consumer sees a difference.
- **The boards' files** under `docs/plans/1-contract-and-dashboards-js/` (this issue's and the tracking issue's
  `plan.json`, `plan.js` and `dashboard.html`) change as the work goes and are committed with the documents, never with
  the code.
- **Trailers:** the organization's rule for commit trailers applies to every commit; this plan names none.

## Interfaces with sibling units

Unit `k` of [§11](../architecture.md#11-decomposition) is issue `#(k+3)`. Two siblings have landed, #4 and #5, and this
unit is pinned to their files as built; the others are pinned to the design's slice, as precisely as this unit's side
needs.

- **From [#4][i4] `repository-foundation`, as built:** the six set folders and their quoted globs, which now reach
  `test/component/`, `test/deterministic/` and `test/nonfunctional/`; the manifest's gating test, whose layout case allows a
  folder inside a set's folder and which this unit extends by one case; the type check over `src/**/*.js` and `test/**/*.js`,
  strict, with `exactOptionalPropertyTypes`; the two check names; the lock file, which this unit leaves as it is.
- **From [#5][i5] `contract`, as built:** `board-elements/1` as `1.schema.json` has it; the eight rules by id and the order
  of keys; the four groups of documents with their records (`{file, keyword | rule, at, about}`, `newer`); the newer group,
  which the validation accepts; the defaults as the schema's `default` and, where they depend on the element, its prose;
  the test helper `support.js` (`readSchema`, `readContractJson`, `readRecord`, `listJson`, `createAjv`, `majorOf`,
  `kindsOf`, `enumOf`, `defaultsOf`, `elementProblems`, `elementsOf`), which this unit's tests import and whose one reading it
  changes; the list of case 10 of `fixtures.test.js`, which a document added or changed updates in the same change; the
  coding rules on tests (Ajv alone, `.js` extensions, a test of the contract at its path).
- **Provides to [#7][i7] `js-preview`:** a tree is plain data of the forms of [The writer's form](#the-writers-form): every
  valid tree draws, with `kind` a string in every element; an element of a kind it does not know has a `kind` and a key that
  is a string without white space and nothing else it may rely on, and is drawn as the one-line fallback; a parsed valid
  document may hold a tone, a text role, a state, a `corners`, `heads` or `status` that is any string, for which the
  drawing takes the default (the closed lists are `src/elements/names.js`, which #7 imports by its relative path); a field a
  kind does not take is to be ignored; defaults are left out of a tree built by a constructor and present or absent in a
  parsed one.
- **Provides to [#8][i8] `js-work-board` (the first kind registered):** the constructors, imported by relative path from
  `src/elements/` or by the entry point, and `success`, `failure` and `ruleProblem` for the outcome; `BoardKind`'s form
  (`id` `"work-board"`, `schemas` `["work-board/1"]`, `makeTree(documents)` over the board's data documents in the index's
  order, the first the one that names the board); the registry shipped as `boardKinds` from `src/kinds/shipped.js`, which #8
  changes alone to add its kind, revising the case of `test/component/kinds/shipped.test.js`; its expected document under
  `contract/fixtures/expected/`, in the writer's form, which the entry point's rebuild case and case 2 of `fixtures.test.js`
  hold; `validate` returning `[]` for what its kind makes, which its tests assert; and `src/boards/` added to the list of
  pure folders in `test/gating/src.test.js`, as `CONTRIBUTING.md`'s rule on the kinds' code has it.
- **Provides to [#9][i9] to [#11][i11]** (the other kinds): the same; the org work board's `schemas` hold `org-work-board/1`
  and `org-work-board/2` (a schema name belongs to one kind); a kind's code returns a failure, never throws, for an empty list
  of documents.
- **Provides to [#12][i12] `js-tooling`:** `boardKindOfDocument(registry, document)` finds a data file's kind by the schema
  it names; a tree built by constructors writes, with `JSON.stringify`, a document in the writer's form (`kind` first, no
  default, whole numbers, whole-second stamps that name instants, no `undefined`), which the command writes as UTF-8 with no
  byte order mark and a final line feed; `validate` for the command's check of what it writes and the problems it prints
  (`keyword` or `rule`, `at`, `message`).
- **Provides to [#13][i13] `js-first-release`:** the exports of `src/index.js` as module 1's public surface, with the tiers of
  [Public surface](#public-surface): the 50 constructors and `validate` Closed, Stable Core at `1.0.0`; the registry Open and
  Experimental; the form of a problem and an outcome; `exports` naming the entry point alone. The README's account of module 1
  starts from this unit's section.
- **Provides to [#15][i15] `kotlin-elements`:** the problem's shape (`keyword` or `rule`, `at`, `message`; ids as strings);
  the keywords the reading uses and where (the table of [The reading of a newer document](#the-reading-of-a-newer-document)):
  `const`, `type`, `required`, `pattern`, `maxLength`, `minimum`, `minItems`, `discriminator`, `enum`; the eight rules; the
  order of problems (document order, the schema's before the rules' at one place); every pattern of the contract applied with
  ECMA-262's meaning, `$` as the end of the input and `\S` as ECMA-262's, the stamp's included, held to the same two lists; the
  twelve new documents, for which the Kotlin reader gives the records' keyword or rule at the records' places, and an element
  of a kind it does not know with a missing, non-string, empty or white-space key refused at the element; a non-string named
  value refused and a string outside the set taken as the default; a document of another major refused whole.
- **Provides to [#17][i17] `kotlin-board-source`:** the registry's shape, `{ kinds: [{ id, schemas, makeTree }] }`, with
  `addBoardKind`, `boardKindById` and `boardKindOfDocument`; a kind's code taking the board's data documents in the index's
  order, the first the one that names the board, and returning `Result<Tree>` whose failure carries the problems (rule
  problems, ids of the kind's choosing, `at` a JSON Pointer into the document that is wrong); an add that throws a programmer
  error for an id outside the three, a repeated id or a repeated schema name; a data document's kind found by the schema its
  `schema` names, none for a document that names none.

## Sequencing & follow-ups

**Order.** S1, then S2, then S3 and S5 (independent, after S2's problem and refusal modules), then S4 (after S3's
`inOneElement`), then S6 (after S3, S4 and S5), then S7, then S8. S1 comes first so that the twelve documents and the stamp
are in place before the validation is held to them; S6 comes after the systems it re-exports; S7 comes after the files it
describes.

**Follow-ups this unit leaves**, each its own work:

| Follow-up | Where it lands | What it brings |
|---|---|---|
| The first kind of board registered, `work-board/1`'s code and its expected document under `contract/fixtures/expected/` | [#8][i8], then #9 to #11 | The shipped registry holds a kind; the kinds' own code (Row `no-kind-registered`) |
| The plain HTML preview, which draws any tree | [#7][i7] | A tree seen |
| The `elements` command and the built file | [#12][i12] | A data file's tree written |
| The first release of module 1 | [#13][i13] | The exports as a released surface |
| The Kotlin reader held to the same documents and lists | [#15][i15] | The two languages agree |
| A Standard Schema adapter of a problem (`{ message, path }`) | a change of its own, if a consumer wants one | Interop, three lines |
| The key rule, if Microsoft's page lists `COM0` or `LPT0` again | a change of its own, before #22 writes the first index | The plan's A6 no longer holds, and the key rule is read again |

## Considerations

None. Every call this unit needs is made above, with its reason.

[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i15]: https://github.com/SpartanLaboratories/.dashboards/issues/15
[i17]: https://github.com/SpartanLaboratories/.dashboards/issues/17
