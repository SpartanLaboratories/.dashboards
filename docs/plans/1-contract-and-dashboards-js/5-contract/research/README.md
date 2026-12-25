# Research: the contract

Research for [`SpartanLaboratories/.dashboards#5`](https://github.com/SpartanLaboratories/.dashboards/issues/5), "The
contract": unit 2, `contract`, of the repository's [systems design](../../architecture.md#11-decomposition). Each
question below bears on one decision of the unit's implementation plan, and its findings file holds the answer with its
sources. What the contract owns, and what it leaves to others, is the design's
[§6.1](../../architecture.md#61-the-contract-contract); how its element kinds are held to the vocabulary is
[§8.2](../../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd).

## Questions

### 1. The schemas' dialect, and how the tests check the schemas and the fixtures

Which JSON Schema dialect should `board-elements/1`, `board-index/1` and the schema of the token sets be written in, how
should each schema and each document name itself, and with which validator should the package's tests check that every
schema is valid in its dialect, that every valid fixture passes its schema and that every invalid one fails it?

**Options worth comparing.**

- The dialect: JSON Schema 2020-12, or draft-07; draft 2019-09 only where it serves better than both.
- How a schema names itself: `$schema`, and an `$id` that is an absolute URI (one that resolves to the file, or one that
  only names it) or a relative one.
- How a document names its schema: a top-level `schema` property holding the schema's name and major, such as
  `board-elements/1`, as the boards' data names `plan-board/1` today; `$schema`; or both.
- The validator: Ajv 8, through its build for 2020-12, or another JavaScript validator of the chosen dialect in wide
  use, pinned to one release as a development dependency.

**What an answer must meet.**

- The contract is data only. A JavaScript package and the Kotlin modules read it as files; each language writes its
  types of the documents by hand and is held to the same schemas and fixtures; nothing is generated from the schemas.
- The schemas state closed sets (the element kinds, which are the terms of SpartanUI's vocabulary, a Group's
  placements, the actions, the tones), a tree of elements nested to any depth, and documents that grow by optional
  fields and by new kinds under one major version.
- The tests run in `dashboards-js`'s test sets, on Node's own runner (`node:test`, `node:assert/strict`), on Node
  22.12.0 and later, on Linux and on Windows. One JSON Schema validator, pinned to one release as a development
  dependency and installed from the committed lock file by `npm ci` before the test sets run, is the one package a test
  imports. The package keeps no dependency at run time.
- The type check covers the tests: TypeScript 7.1.2 over the package's JSDoc, with `module` and `moduleResolution`
  `nodenext`, `strict`, the checks beside it, and `types` `["node"]`. The validator's import and its types check there.
- An invalid fixture names the rule it breaks, so that a test tells a document refused for that rule from one refused
  for another.
- The validator is maintained, has few dependencies of its own, and has a licence that fits an Apache-2.0 repository.

**Evidence that would settle it.** The specifications and meta-schemas of the dialects; what each validator supports of
each dialect (`unevaluatedProperties`, `$dynamicRef`, formats, the form of its errors), its release history, its
dependency tree and licence, and how an ES module imports it under TypeScript's `nodenext` resolution in code whose
JSDoc is checked; how projects that publish JSON Schemas name and version them; a run on this machine of the validator
recommended, on Node 22, under TypeScript 7.1.2.

**Findings:** [`schema-dialect-and-validation.md`](schema-dialect-and-validation.md).

### 2. The JSON form of an element

What JSON form should an element of `board-elements/1` take (its kind, key, text, children, tone, state, placement and
action), and how should the schema state the family of kinds, so that a reader that does not know a kind still keeps the
element and draws the boards' one-line fallback in its place, a reader ignores a field it does not know, and both a
JavaScript reader written by hand and a Kotlin reader built on kotlinx.serialization, on the `jvm` and `wasmJs` targets,
read and write it in their own idiom?

**Options worth comparing.**

- The kind as a property of the element that tells the kinds apart (`"kind": "Card"`), or the element as an object
  keyed by its kind.
- In the schema: one branch per kind under `oneOf`, each fixing the kind with `const`; one `if`/`then` per kind; or one
  element schema with the kind as an `enum` and the fields that differ by kind stated for each kind.
- Closed objects (`additionalProperties` or `unevaluatedProperties` set to `false`) or open ones, and where the rule
  that a reader ignores what it does not know is stated.
- Positions on a canvas as whole numbers, as fractions, or as either; a time as an ISO 8601 string in UTC.
- An action as an object told apart by its own kind.

**What an answer must meet.**

- The element kinds are the terms of SpartanUI's `docs/nomenclature/ui.md`, spelled exactly as the terms (one CamelCase
  word: `Box`, `ShareBar`), and nothing else. A kind is added only once its term is in that file.
- Each element carries a key that stays the same while the element does, its text, its children, a tone that is a
  token and never a colour, a state (planned or live), how a Group places its children (in a column, in a wrapping
  line, in a grid, or on a canvas at given positions), and at most one action from a closed list: select a key, show a
  Tab, open or close a Disclosure, set a Switch, open a board, open a link, open a file. What a Tab, a Disclosure or a
  Switch can show is all in the document, so an action never needs the board's data.
- The vocabulary's marks stand on other elements (a Ring, the Pulses) or between them (an Arrow, a Tracer); the form
  says how each is carried. A Legend is a Group of entries.
- A document names its schema. A reader accepts its major, ignores a field it does not know, and draws a kind it does
  not know as the boards' one-line fallback.
- In Kotlin the element types are one closed family of immutable values that compare by content, and decoding returns a
  `Result`. kotlinx.serialization's JSON library reads them on both targets where it fits.
- A JavaScript program writes the document; a program on the JVM and one in a browser read it. A large board's
  document is read again on each change of its data, so its form should be cheap to read.

**Evidence that would settle it.** kotlinx.serialization's documentation and source at its release for Kotlin 2.5 (class
discriminators, `@JsonClassDiscriminator`, a default deserializer for a subtype it does not know, `ignoreUnknownKeys`,
content-based polymorphic serializers, and their behaviour on `wasmJs`); JSON Schema 2020-12's applicators and what
validators report for each layout; JSON formats of typed elements that several renderers read (Adaptive Cards, with
its `fallback`, and others the evidence shows in wide use), and how they version and extend their elements.

**Findings:** [`element-json-form.md`](element-json-form.md).

### 3. The index and the documents under one address

Under what fixed name should the index stand, what form may a data document's key take, and what must each file and
path meet, so that one folder of these files is read the same way from a disk on Windows, Linux and macOS, from a static
host such as GitHub Pages published by GitHub Actions, and through a small HTTP server on the loopback address, with
nothing a reader has to list a folder for?

**Options worth comparing.**

- The index's name at the root of the address: `index.json`, `board-index.json`, or another.
- A key as a relative path of segments (drawn from the repository, the board and the document's own name) or as an
  opaque identifier; the characters, the case, the depth and the length a key may take; whether it ends in `.json`.
- What a path must avoid on a static host (a segment that begins with a dot or an underscore; names that differ only in
  case) and on Windows (reserved names, a trailing dot or space, the length of a path).
- The media type each file is served with.

**What an answer must meet.**

- The index lists, for each repository, each board's kind and title, the key of each data document the board is made
  from, where its data and its HTML board are on the machine, whether it follows a live run, and a revision that changes
  whenever its data does.
- Each data document stands under its key as the file its board's writer left, byte for byte, and is read whole.
- One layout serves a folder, a static host and an HTTP server on the machine that answers only reads, only for the
  documents the index names, each under its key, and takes no path from a request.
- A repository's name may begin with a dot, as `.github` and `.dashboards` do.
- The contract's own fixtures are laid out this way, and the project site serves them.

**Evidence that would settle it.** GitHub Pages' documentation on a site published by GitHub Actions (how Jekyll treats
names that begin with a dot or an underscore, whether the uploaded site keeps hidden files, case, and media types);
Microsoft's rules for naming files and paths on Windows; RFC 3986 on the characters of a path; layouts of JSON served
as plain files (package registries and APIs mirrored to static hosts) and the names they give their index.

**Findings:** [`index-name-and-keys.md`](index-name-and-keys.md).

## Verification

The outside-world claims the three recommendations rest on, 92 in all, were re-opened at their sources on 2026-12-20:
27 of [`schema-dialect-and-validation.md`](schema-dialect-and-validation.md#load-bearing-claims), 40 of
[`element-json-form.md`](element-json-form.md#load-bearing-claims) and 25 of
[`index-name-and-keys.md`](index-name-and-keys.md#load-bearing-claims), each file's own list of load-bearing claims
with the outside facts its findings add. The sources were the specifications, Ajv's documentation, source and test
file at the tag `v8.20.0`, kotlinx.serialization's source and tests at `v1.13.0`, the npm registry and Maven Central,
GitHub's and Microsoft's documentation, the RFCs, and the other projects' files at the commits the claims cite. 84
hold, five fail and three were unclear; one of the three holds in a run of the repository's own compiler (below). The
findings files stand as written: this section says where a claim failed and what holds in its place.

**What fails, and what holds instead.**

| Claim | What holds instead | What it changes |
|---|---|---|
| Ajv's run of the 2020-12 test suite skips nothing but the named cases and four formats ([F1](schema-dialect-and-validation.md#f1-ajv-implements-2020-12-in-its-own-build-with-a-short-list-of-known-departures-from-the-test-suite)) | The run also skips four whole files of the suite: `unknownKeyword`, `optional/content`, `optional/float-overflow` and `optional/format-assertion` | Nothing. None of them touches a construction the schemas use, and strict compilation refuses an unknown keyword in any case |
| A `required` in one `allOf` branch over `properties` in another fails strict compilation ([F2](schema-dialect-and-validation.md#f2-strict-mode-is-what-catches-a-typo-in-a-schema-the-meta-schema-does-not)) | It depends on the order. With `strict: true`, `allOf: [{properties: {a}}, {required: ["a"]}]` compiles and `allOf: [{required: ["a"]}, {properties: {a}}]` throws, since Ajv also counts the properties it has already met | How the schemas are written: a `required` lists only names its own `properties` define |
| The multiplatform Kotlin validator `io.github.optimumcode:json-schema-validator` does not yet promise references by `$id` ([F8](schema-dialect-and-validation.md#f8-the-dialect-on-the-jvm)) | Its README now shows 0.5.5, with "proper `$id` support" done: an `$id` in a sub-schema "can be used in $ref" | One argument for few references between the schemas falls away. The schemas still refer to none of the others, for the reason in the summary |
| Ajv merges the chosen branch's evaluated properties into the union, so an `unevaluatedProperties` still works beside `discriminator` ([2](element-json-form.md#2-how-the-schema-states-the-family)) | In a run of Ajv 8.20.0, an `unevaluatedProperties: false` in the same schema object as `discriminator` refuses every valid element and reports each of its properties as unevaluated, for inline and `$ref` branches alike; without `discriminator` the same schema accepts them. Inside each kind's own definition it works, and an unknown field gives one error that names it | Where an element is closed: inside its kind's definition, never beside `discriminator` |
| A reader that fetches with `cache: "no-cache"` keeps any host's caching from hiding a new revision ([Pitfalls](index-name-and-keys.md#pitfalls--regrets)) | `no-cache` makes the browser revalidate its own HTTP cache. A shared cache between the browser and the origin, such as one in front of a GitHub Pages site, may answer from its own copy until its lifetime runs out | When a reader sees a new revision on a static host (summary, topic 3). The layout does not change |

**Unclear.**

| Claim | What is known | How it is used |
|---|---|---|
| Under `nodenext`, only the named import of `ajv/dist/2020.js` type-checks ([F4](schema-dialect-and-validation.md#f4-how-ajv-8200-is-imported-from-an-es-module-under-nodenext-and-how-it-type-checks)) | TypeScript could not be run where the sources were re-opened. A run on 2026-12-20 of the repository's TypeScript 7.1.2, with a copy of `dashboards-js/tsconfig.json`, over a sample test and the published `ajv@8.20.0` with its four dependencies, gives what the findings say: `import { Ajv2020 } from "ajv/dist/2020.js"` checks clean, the default import fails with TS2351, and the path without `.js` with TS2307. The same run shows that a misspelt option (`discriminatr`) fails with TS2561 and that `validateSchema` returns `boolean \| Promise<unknown>` | It holds |
| A Kotlin 2.5 build pairs the 2.5 serialization plugin with kotlinx.serialization 1.13.0 ([5](element-json-form.md#5-kotlinxserialization-for-this-family-at-1130)) | 1.13.0 is documented for Kotlin and its plugin at 2.4.10. Kotlin 2.5.0's serialization plugin is released, and no kotlinx.serialization release names Kotlin 2.5 | An assumption of the Kotlin side, which the Gradle build proves on the build framework's Kotlin ([A11](../../architecture.md#3-assumptions)) |
| GitHub Pages' paths are case-sensitive ([3](index-name-and-keys.md#3-github-pages-takes-a-files-media-type-from-its-extension-and-its-paths-are-case-sensitive)) | GitHub's documentation says only that the name of `index.html` is case-sensitive | Nothing rests on it: keys in lower case read the same either way |

**Holding, with something to know.**

- Ajv's own documentation shows the default import, `import Ajv2020 from "ajv/dist/2020"`, for TypeScript: the form
  that fails under `nodenext`, so the import is not copied from it.
- With `strict: true`, a `type: "object"` once in a parent schema object covers the inline branches of its `oneOf`, but
  not a `$defs` entry reached by `$ref`, which needs its own.
- In strict mode Ajv refuses the `discriminator` keyword unless it is built with the option `discriminator: true`.
- mime-db records `charset: UTF-8` for `application/json`, so GitHub Pages may serve the documents as
  `application/json; charset=utf-8`.
- Go refuses a leading dot in a module path only; in every path it refuses a trailing dot and a reserved name. The key
  rule's leading-dot check rests on what the Pages workflow's archive leaves out
  ([1](index-name-and-keys.md#1-the-pages-workflow-drops-every-name-that-begins-with-a-dot)), not on Go.
- The archive trial kept `!dashboards`; GNU tar starts a match only at the start of a component, so `!.dashboards` is
  kept too.
- `@hyperjump/json-schema` 1.18.2 was published under a secondary tag after the findings were read; its `latest` is
  still 1.18.1.

**Runs beside the sources.** Ajv 8.20.0, installed with its four dependencies from the npm registry, was run on Node
22.24.0:

- the named and the default import both give the class at run time;
- with `strict: true`, a misspelt keyword passes `validateSchema` and fails `compile`; so do `format: "date-time"`
  without a format package, a `$defs` entry that holds `required` but no `type` of its own, reached by `$ref`, and a
  `type` list;
- a recursive tree closed with `unevaluatedProperties` over `allOf` and `$ref` compiles;
- with the schema of [the element's form](element-json-form.md#recommendation-for-this-repo), built with
  `discriminator: true`, a valid tree passes; an unknown kind gives one `discriminator` error at its element, its
  `params.error` `"mapping"`; an unknown field one `unevaluatedProperties` error that names it; a stamp with
  milliseconds one `pattern` error; and a missing `kind` a `discriminator` error, its `params.error` `"tag"`, beside the
  union's own `required` error;
- the same schema with a plain `oneOf` and no `discriminator` gives 993 errors for one invalid element, and up to 1,953
  with `allErrors`;
- `{"type": "integer"}` accepts `12.0`.

`@cfworker/json-schema` 4.1.9 builds a schema with a misspelt keyword and passes `{}` against it; `@exodus/schemasafe`
1.3.0 refuses that schema.

**Claims about this repository and the organization's.** They were checked against the tree at `0b137e8` and against
`SpartanUI` at `721762d`, `.github` at `e35ab25` and the dashboards skill's repository at `3dacf87`, each up to date with its remote
on 2026-12-20. They hold: `ui.md`'s 38 terms, each one CamelCase word, with "type word" for the last word of a compound
name; the compiler options of `dashboards-js/tsconfig.json`, `exactOptionalPropertyTypes` among them; the gating tests'
reading of their files with `readFileSync` and `JSON.parse`; `CONTRIBUTING.md`'s rules on what a test imports and on
moving a pin; the boards' data naming its schema (`"schema": "plan-board/1"`, `"schema": "work-board/1"`) and its kind
(`"kind": "issue"`); the largest boards' data, 127,897 and 192,856 bytes; the dashboards skill's times kept as UTC stamps,
its one-line fallback and its selection keys (`GUIDANCE.md:300-304`, `:573-576`); and the file URLs of its live marker
(`plan/scripts/board.js`). One does not:

- **The longest key today.** The [findings' gap on the cap](index-name-and-keys.md#gaps) sizes the 160-character cap
  from "the 93 characters of this repository's longest plan key today". 93 is the key of this issue's own `plan.json`.
  The longest key in the repository is 106 characters,
  `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json`, and the
  longest among the organization's boards checked out here is 109, a sub-issue's `plan.json` in
  `SpartanLabsBuildFramework`. The cap stands: it leaves 51 characters above the longest key, and 98 for the folder
  that holds the documents on Windows.

## Summary

### 1. The schemas' dialect, and how the tests check them

**What was found.**

- 2020-12 is the dialect's current release, and Ajv implements it in a class of its own, `Ajv2020`. Its run of the
  specification's test suite departs only where a schema uses `$dynamicRef`, `unevaluatedProperties` beside
  `if`/`then`/`else`, `unevaluatedItems` with `contains`, relative references with an `$id` nested in `$defs`, or the
  suite's optional files ([F1](schema-dialect-and-validation.md#f1-ajv-implements-2020-12-in-its-own-build-with-a-short-list-of-known-departures-from-the-test-suite),
  Verification).
- An unknown keyword is no error in the dialect, and the meta-schema accepts `"requird"`. Ajv's strict mode refuses it
  when the schema is compiled, as it refuses an unknown format, a `properties` or `required` with no `type: "object"` in
  its schema object or an inline parent, and a `required` name that no `properties` met before it defines
  ([F2](schema-dialect-and-validation.md#f2-strict-mode-is-what-catches-a-typo-in-a-schema-the-meta-schema-does-not),
  Verification).
- `format` is an annotation in 2020-12, Ajv ships no formats, and in strict mode an unknown format fails compilation; a
  `pattern` asserts on every validator ([F3](schema-dialect-and-validation.md#f3-format-needs-a-second-package-or-stays-an-annotation-a-pattern-says-the-same-portably)).
- `ajv` is a CommonJS package with no `exports` map, and under `nodenext` only the named import of `ajv/dist/2020.js`
  type-checks ([F4](schema-dialect-and-validation.md#f4-how-ajv-8200-is-imported-from-an-es-module-under-nodenext-and-how-it-type-checks),
  Verification).
- Ajv 8.20.0, of 2026-04-24, is the current release: MIT, with four dependencies under MIT and BSD-3-Clause, none with
  an install script or native code. Releases before 8.18.0 carry CVE-2025-69873
  ([F5](schema-dialect-and-validation.md#f5-ajvs-maintenance-dependencies-and-licence)).
- Of the JavaScript validators of 2020-12, only Ajv refuses a misspelt keyword and gives each error's keyword and place,
  synchronously and on a stable API ([F6](schema-dialect-and-validation.md#f6-the-other-javascript-validators-of-2020-12)).
- The specification wants an absolute `$id` that need not resolve, defines `$schema` for schemas alone, and links an
  instance to its schema by the HTTP link relation `describedby`, not by a property
  ([F7](schema-dialect-and-validation.md#f7-how-a-schema-and-a-document-name-themselves-in-the-specification)).
- The JVM reads 2020-12 with maintained validators ([F8](schema-dialect-and-validation.md#f8-the-dialect-on-the-jvm),
  Verification).

**The approach.**

- **The dialect.** Every schema of the contract is JSON Schema 2020-12 and uses its core alone: `type`, `properties`,
  `required`, `additionalProperties`, `unevaluatedProperties`, `$defs` and `$ref` to a place in the same schema, `enum`,
  `const`, `oneOf`, `items`, `minItems`, `pattern`, `maxLength`, the numeric bounds and the annotations. None uses
  `$dynamicRef`, `format`, `if`/`then`/`else`, `unevaluatedItems`, or an `$id` inside `$defs`.
- **How a schema names itself.** `"$schema": "https://json-schema.org/draft/2020-12/schema"`, and an `$id` that is the
  address GitHub gives the project site followed by the schema file's path in the repository: the file
  `contract/schema/board-elements/1.schema.json` has the `$id`
  `https://spartanlaboratories.github.io/.dashboards/contract/schema/board-elements/1.schema.json`. The `$id` is an
  identifier, and nothing fetches it.
- **No schema refers to another.** Each schema is whole: a document is checked with its one schema, and one schema's
  major moves without another's. Where two schemas must agree, as `board-elements/1` and the token sets do on the names
  of the tones, a test holds them equal.
- **How a document names its schema.** A required top-level `schema` property, `"schema": "board-elements/1"`, fixed by
  `const`, as the boards' data names `plan-board/1` today. A document carries no `$schema`, a keyword the specification
  defines for schemas alone.
- **The validator.** Ajv 8.20.0, pinned exactly as a development dependency of `dashboards-js`, installed from the lock
  file by `npm ci` before the test sets run, and imported by tests alone:
  `import { Ajv2020 } from "ajv/dist/2020.js";`, built as `new Ajv2020({ strict: true, allErrors: true,
  discriminator: true })`.
- **How a schema is written for strict compilation.** Every schema object that holds `properties` or `required` states
  `"type": "object"` itself; a `required` lists only names its own `properties` define; `unevaluatedProperties: false`
  closes an element inside its kind's own definition and never stands beside `discriminator`; and each kind's
  definition holds its `kind`, as a `const`, in its own `properties` and its own `required`, where `discriminator`
  reads it.
- **What the tests check.** Each schema twice: `ajv.validateSchema(schema) === true` against the meta-schema, then
  `ajv.compile(schema)`, which throws on any strict violation. Each valid document passes its schema. Each invalid
  document is paired with the rule it breaks and the place it breaks it, as a JSON Pointer: either a schema keyword,
  which an error of Ajv's carries at that `instancePath`, every error lying at that place or below it; or a rule of the
  contract that the schema cannot state, which the schema accepts and the test's own check of that rule finds there.

**Where the sources disagree.**

- SchemaStore recommends draft-07 until editors catch up. Its reason is editors that read hand-written files by their
  schema's address; the contract's documents are written by programs and checked by tests, so the reason does not
  apply here.
- Ajv's documentation shows the default import for TypeScript and calls `discriminator` no change to what is valid.
  Under `nodenext` the default import fails the type check, and an `unevaluatedProperties` beside `discriminator`
  changes what is valid (Verification).

**What does not fit, and why.**

- **Draft-07:** the fields every element shares could not be stated once with each kind still closed. Draft 2019-09
  adds nothing over 2020-12 here.
- **`@hyperjump/json-schema`:** only valid or not is a stable result, and `validate` returns a Promise.
  **`@cfworker/json-schema`:** a misspelt keyword passes. **`@exodus/schemasafe`:** no release since August 2023.
- **`format`:** a second package, or nothing checked.
- **`$dynamicRef`:** Ajv's run skips its cases, the specification's own pattern for a closed recursive schema among
  them.

**Taken as an assumption.** Ajv's named import runs on Node 22.12.0, the floor. It ran on 22.24.0, and continuous
integration runs the tests at the floor.

### 2. The JSON form of an element

**What was found.**

- Formats of typed elements carry the kind as a property of the object. An object keyed by its kind cannot tell a kind
  it does not know from a field it does not know, and kotlinx.serialization reads it only through a serializer written
  by hand ([1](element-json-form.md#1-the-property-that-tells-the-kinds-apart)).
- kotlinx.serialization reads a polymorphic object in one pass only when the property that tells the kinds apart is
  its first key, and otherwise reads the object into a tree first. `JSON.stringify` writes properties in the order they
  were made ([1](element-json-form.md#1-the-property-that-tells-the-kinds-apart)).
- An object closed while its shared fields come from a definition of their own needs `unevaluatedProperties`, and
  Ajv's `discriminator` turns the hundreds of errors of a 31-way `oneOf` into one at the element
  ([2](element-json-form.md#2-how-the-schema-states-the-family), Verification).
- Adaptive Cards keeps a closed schema for each version and states the reader's rule apart: a renderer ignores an
  element type it does not know and draws the rest ([2](element-json-form.md#2-how-the-schema-states-the-family),
  [3](element-json-form.md#3-the-reader-rule-and-where-it-lives)).
- A fraction prints differently in JavaScript, on the JVM and on Wasm, and `toISOString` writes milliseconds where
  Kotlin's `Instant` writes none for a whole second ([4](element-json-form.md#4-numbers-and-times)).
- For a sealed family, kotlinx.serialization 1.13.0 hands a kind it does not know, a missing one included, to the
  module's default deserializer, on every target. `classDiscriminator`, `ignoreUnknownKeys`, `explicitNulls` and
  `coerceInputValues` are stable settings; `@JsonClassDiscriminator` is still experimental. On `wasmJs`, a serializer
  looked up from a class goes through a path that is uncached and experimental
  ([5](element-json-form.md#5-kotlinxserialization-for-this-family-at-1130)).
- TypeScript narrows a union on a property every member holds as a literal, and checks a `switch` over it for
  exhaustiveness ([6](element-json-form.md#6-javascript-and-typescript)).

**The form.**

- **The kind.** Every object of the form names its kind in a `kind` property, written first: an element, a mark, an
  action and a placement alike. "Kind" is the design's word for an element's term and the word the boards' data already
  uses (`"kind": "issue"`).
- **An element** is its `kind` and its `key`, then, where they differ from their defaults, `text` (`time` on a Text
  that holds a time), `tone`, `state`, `subject`, `place`, `at` and `size`, `marks`, `action` and `children`, and the
  fields its own kind adds. A field at its default is left out, never written as `null`.
- **Its key.** Every element carries one: a non-empty string, used once in its document, and the same in every document
  written while the element is the same element, so that what is open on a board outlives a rewrite and a renderer
  leaves alone what did not change. A key is made from the data's own identities, never from a position.
- **Its marks.** The vocabulary's Ring, Pulse, RingPulse, FillPulse and FullPulse are entries of the `marks` of the
  element they mark; an Arrow and a Tracer are entries of the `marks` of the element they start from, each naming the
  key of the element it ends at. A reader that does not know a mark draws the element without it. A mark that wrapped
  its element would be drawn as the fallback line in that element's place by such a reader. The Legend, which `ui.md`
  lists among the marks, overlays nothing and takes a place of its own, so it stands in the tree: an element whose
  children are its entries. Of the vocabulary's 38 terms, 31 are kinds of element and 7 are kinds of mark.
- **The design's "one sealed family, one type per term".** With the marks apart from the children, the Kotlin types
  stay one per term, closed, under one sealed root with two sealed branches, the elements and the marks, and a mark is
  never a child. How the Kotlin element model arranges them is its own.
- **What a selection marks.** An element may name one selection key, its `subject`, in the boards' forms
  (`<owner>/<name>#<n>`, `row:<id>`, `day:<date>`), and it is marked while the selection holds that key. A `select`
  action names the keys it chooses, one or more, since a day chooses its issues; choosing replaces the selection. What an
  element shows and what choosing it selects are two fields, so an element can be marked by a selection it does not
  make.
- **An action** is one object: `select`, with its keys; `showTab`, `toggle` and `setSwitch`, each naming the key of its
  Tab, Disclosure or Switch, the last with the position it sets; `openBoard`, `openLink` and `openFile`. A reader treats
  an action it does not know as none.
- **A placement**, on a Group alone, is one object: a column, the default; a wrapping line; a grid of a number of
  columns; or a canvas of a width and a height, whose children carry `at` and may carry `size`. A reader that does not
  know a placement uses a column.
- **Numbers and times.** Every number is a whole number. A time is a whole-second UTC stamp, `YYYY-MM-DDTHH:MM:SSZ`,
  checked by a `pattern`.
- **The schema** states what a writer of the major writes and nothing more: the kinds of element as a `oneOf` of one
  `$ref` per kind under `discriminator` on `kind`, the shared fields in one definition each kind refers to, each kind
  closed by `unevaluatedProperties: false`; the marks, the actions and the placements as unions of the same form, each
  closed. The reader's rule, which accepts its major, ignores a field, a mark, an action or a placement it does not know
  and draws a kind it does not know as the boards' one-line fallback while keeping the rest, is stated in the contract's
  words and held by documents of its own.
- **Four groups of hand-written documents.** Valid documents, which the schema and every reader accept. Invalid
  documents the schema refuses, each paired with its keyword and place. Invalid documents that break a rule of the
  contract the schema cannot state, such as a key used twice or a key named by an action or a mark that no element of
  the right kind carries: the schema accepts them, every reader refuses them, and each is paired with its rule and place.
  And documents written as a later writer of the same major may write them, with a kind, a field, a mark, an action, a
  placement, a tone or a state this major does not hold: the schema refuses them, and every reader accepts them. Without
  that last group, a reader that refused all that the schema refuses would refuse a newer document.

**What does not fit, and why.**

- **A keyed object, `{"Card": {…}}`:** a kind it does not know reads as a field it does not know.
- **A mark as an element:** wrapping the element it marks, it would leave that element as a fallback line for a reader
  that does not know the mark; as an element of the tree, an Arrow or a Tracer would take a place in its parent's
  layout.
- **An `if`/`then` per kind, or one element schema with an `enum` of kinds:** each element is tried against every kind,
  and the errors do not point at the element clearly. It is the layout to fall back on only for a validator with no
  `discriminator`.
- **Fractions:** three runtimes print them three ways, so a document read and written again would change.
- **A version, or a `fallback`, on each element:** the schema's name carries the major, and the boards' fallback is one
  fixed line.
- **A key only on the elements something names:** smaller documents, but the design gives every element a key, which
  carries what is open on a board across a rewrite and lets a renderer leave alone what did not change.

**Taken as assumptions.**

- The Kotlin reader reads the form as described on `jvm` and on `wasmJs`, with a default deserializer for each family,
  the stable settings above, and every serializer passed explicitly. It rests on the library's source and tests at
  1.13.0; nothing was compiled. The Kotlin element model's conformance over the contract's documents proves it.
- A whole number written with a fraction, `12.0`, is valid in the schema and refused by kotlinx.serialization's reader
  of integers. JavaScript never writes one, and no document of the contract holds one.
- What a key on every element costs a large board's document was not measured. The time to make a large board again is
  the design's [A7](../../architecture.md#3-assumptions), measured once each kind of board is made in Kotlin.

### 3. The index and the documents under one address

**What was found.**

- `actions/upload-pages-artifact` leaves every file and folder whose name begins with a dot out of a Pages site's
  archive by default, from v4.0.0 to v5.0.1, and the deployment succeeds. A Jekyll build leaves out names that begin
  with `.`, `_`, `#` or `~` ([1](index-name-and-keys.md#1-the-pages-workflow-drops-every-name-that-begins-with-a-dot),
  [2](index-name-and-keys.md#2-a-site-built-by-jekyll-drops-names-that-begin-with--_--or-)).
- GitHub Pages takes a file's media type from its extension, `.json` as `application/json`. Windows and macOS ignore
  case by default ([3](index-name-and-keys.md#3-github-pages-takes-a-files-media-type-from-its-extension-and-its-paths-are-case-sensitive),
  Verification).
- Windows reserves `CON`, `PRN`, `AUX`, `NUL`, `COM1` to `COM9` and `LPT1` to `LPT9`, also with an extension after
  them, refuses a name that ends with a dot or a space, and limits a path to 260 characters with its terminating null
  unless both the registry and the program opt in ([4](index-name-and-keys.md#4-windows-rules-for-a-name-and-a-path)).
- `!` may stand unencoded in a URL path. A repository's name holds ASCII letters, digits, `.`, `-` and `_`, and an
  owner's letters, digits and single hyphens, so neither holds a `!`
  ([5](index-name-and-keys.md#5-what-a-url-path-may-hold-without-percent-encoding),
  [6](index-name-and-keys.md#6-githubs-names-the-alphabet-of-a-repository-and-an-owner)).
- JSON's media type has no `charset`, networked JSON is UTF-8 with no byte order mark, and the JDK's own HTTP server
  sends no media type of its own ([7](index-name-and-keys.md#7-jsons-media-type-has-no-charset),
  [8](index-name-and-keys.md#8-the-jdks-http-server-sets-no-media-type)).
- A place on a machine is written portably as a `file:` URL, by Node's `url.pathToFileURL` and the JVM's
  `Path.toUri()`, and the dashboards skill's live marker already names a board that way
  ([9](index-name-and-keys.md#9-file-urls-are-the-portable-way-to-name-a-place-on-a-machine)).
- Go's module proxy, Cargo's sparse registry and Helm's chart repositories serve plain files under one well-known name
  at the root, derive every other path from a name the protocol already holds, list no folder, and write paths in lower
  case or escape case ([comparable projects](index-name-and-keys.md#how-comparable-projects-do-it)).

**The layout.**

- **The index** is `index.json` at the root of the address, and the address always ends in `/`, so that a key
  resolved against it keeps every segment.
- **A key** is `<owner>/<repository>/<path>`: the owner's login and the repository's name in lower case, then the data
  file's path in its repository, unchanged, ending in the file's own name, as in
  `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`. A `!` stands before a
  repository's name that begins with `.`, `_` or `-`, or whose part before its first dot is a name Windows reserves. No
  GitHub name holds a `!`, and Go's module proxy escapes with it the same way.
- **Every segment** holds only ASCII lower-case letters, digits, `.`, `_` and `-`, and the repository segment's one
  leading `!`; begins with none of `.`, `_` and `-`; does not end with `.`; and has no part before its first dot that
  Windows reserves. A key has three segments or more, none empty, no `/` at either end, ends in `.json`, and is at most
  160 characters long. The schema states the rule as a `pattern` and a `maxLength`. 160 leaves 51 characters above the
  longest key the organization's boards have today, 109, and 98 for the folder that holds the documents on Windows.
- **Readers** never make or parse a key: they resolve it against the index's address, and take a repository's own name
  from the index's fields. A writer leaves out, and names, a board whose key would break the rule or is another
  board's.
- **Where a board is on the machine:** absolute `file:` URLs, written and read back through the runtime, for each of
  its data documents and for its HTML board. The contract's own documents carry those of a made-up machine.
- **A revision** for each data document: the lowercase hexadecimal SHA-256 of its bytes. It is the same from every
  copy and every host, and a test can check the contract's own documents against their files. A reader reads again each
  document whose revision changed.
- **Media type:** `application/json`, in UTF-8 with no byte order mark. A reader ignores a `charset` parameter.

**Where the sources disagree.**

- A reader's `cache: "no-cache"` reaches the browser's own cache alone (Verification). Behind an HTTP server on the
  machine, which sends `Cache-Control: no-cache` with no cache in between, a reader sees each new revision at its next
  read; on a static host, once the host's own cache lets the new index through. The contract's own documents on the
  project site change only with a deployment, so the delay matters only to a site that would show boards as they
  change.

**What does not fit, and why.**

- **`board-index.json`:** the document's schema name already says what it is.
- **An opaque key, a counter or a hash:** not the same across copies unless it is kept somewhere, and unreadable in the
  contract's documents and in a log.
- **`<repository>/<path>` with no owner:** two owners' repositories of one name, a fork and its upstream among them,
  would share keys.
- **Dropping a leading dot rather than escaping it:** `.github` and `github` would share keys.
- **`include-hidden-files` in the Pages workflow:** new in v5.0.0, and of no help to a Jekyll build or to tools that
  skip hidden folders. The rule keeps dots off the start of a segment instead.

**Taken as assumptions.**

- GitHub Pages' headers for `.json` and its cache lifetime were not observed: no `github.io` host is reachable from
  where the sources were read. The project site's first deployment shows them.
- GitHub's owner and repository names are unique whatever their case. If two differed only in case, the second would
  be left out and named, by the rule above.
- Whether GitHub accepts a repository name that ends in `.` is not established. Such a repository's boards would be left
  out and named.
- A checkout with no GitHub remote has no owner for a key; what the reader of a machine's checkouts does with one is
  its own work.
