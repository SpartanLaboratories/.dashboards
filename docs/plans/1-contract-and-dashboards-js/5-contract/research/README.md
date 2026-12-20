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
