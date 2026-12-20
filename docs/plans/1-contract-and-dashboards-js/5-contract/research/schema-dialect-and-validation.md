# The schemas' dialect, their names, and the validator the tests use

## Question

In which JSON Schema dialect are `board-elements/1`, `board-index/1` and the schema of the token sets written, how
does each schema and each document name itself, and with which validator do the tests of `dashboards-js` check that
every schema is valid in its dialect, that every valid fixture passes its schema and that every invalid one fails it?

An answer has to meet these requirements:

- The contract is data only. `dashboards-js` (plain JavaScript in ES modules, types as JSDoc) and the Kotlin modules
  read it as files. Each language writes its types of the documents by hand and is held to the same schemas and
  fixtures. Nothing is generated from the schemas, in either direction.
- The schemas state closed sets: the element kinds (the 38 terms of SpartanUI's `ui.md`, each spelled as its term),
  a Group's placements, the actions, the tones. They state a tree of elements nested to any depth. A document grows
  by optional fields and new kinds under one major version, and a reader accepts its major, ignores a field it does
  not know, and draws a kind it does not know as the boards' one-line fallback.
- One JSON Schema validator, pinned to one exact release as a development dependency of `dashboards-js` and installed
  from the committed `package-lock.json` by `npm ci` before the test sets run, is the one package a test imports. The
  package keeps no dependency at run time.
- The tests run on `node:test` and `node:assert/strict`, on Node 22.12.0 and later, on Linux and on Windows.
- The type check covers the tests: TypeScript 7.1.2 with `allowJs`, `checkJs`, `noEmit`, `strict` and seven checks
  beside it, `module` and `moduleResolution` `nodenext`, `target` `es2024`, `types` `["node"]`, `skipLibCheck`.
- Each invalid fixture names the rule it breaks, so that a test tells a document refused for that rule from one
  refused for another.
- Every schema is itself checked against its dialect's meta-schema, strictly enough that an unknown keyword or a typo
  in a schema fails.
- The validator is maintained, has few dependencies of its own and a licence that fits an Apache-2.0 repository, and
  one lock file installs it on Windows and on Linux.

## Bottom line

- **Write every schema in JSON Schema 2020-12** (`"$schema": "https://json-schema.org/draft/2020-12/schema"`), and use
  only its core: `type`, `properties`, `required`, `additionalProperties` / `unevaluatedProperties`, `$defs` and
  `$ref` (the tree recurses through `{"$ref": "#/$defs/element"}`), `enum`, `const`, `oneOf` / `anyOf`, `items`,
  `pattern`, the numeric bounds, and the annotations. Leave out `$dynamicRef`, `format`, and `unevaluatedProperties`
  beside `if`/`then`/`else`: they are where the validator below departs from the specification's own test suite, or,
  for `format`, need a second package. 2020-12 costs nothing over draft-07 with this validator, lets the shared fields
  of an element be stated once and still closed, and is read on the JVM by maintained validators. Draft 2019-09 has
  no advantage over 2020-12 here.
- **A schema names itself by `$schema` and by an absolute `https` `$id` formed from its name and major**, such as
  `<base>/schema/board-elements/1.schema.json`, mirroring the file's path under `contract/`. The `$id` is an
  identifier the tests never fetch; whether the project site also serves it is a follow-up. A reference from one
  schema to another is relative, so the base is written once in each `$id`.
- **A document names its schema by a required top-level `schema` property** holding the name and major
  (`"schema": "board-elements/1"`), fixed by `const` in the schema, as the boards' data names `plan-board/1` and
  `work-board/1` today. It carries no `$schema`: in a document that keyword has no meaning the specification defines,
  and an editor would try to fetch it.
- **Validate with Ajv 8.20.0** (MIT; four dependencies, MIT and BSD-3-Clause; no install script; pure JavaScript, so one
  lock file serves both systems), pinned as `"ajv": "8.20.0"` in `devDependencies`, imported as
  `import { Ajv2020 } from "ajv/dist/2020.js";` and built as `new Ajv2020({ strict: true, allErrors: true })`. The
  default import (`import Ajv2020 from "ajv/dist/2020.js"`) fails the type check under `nodenext` with "This
  expression is not constructable", and the path without `.js` fails with "Cannot find module"; the named import
  checks clean under the checkout's own TypeScript 7.1.2 and `tsconfig.json`.
- **The tests check each schema twice and each invalid fixture by its rule.** `ajv.validateSchema(schema) === true`
  checks the schema against the 2020-12 meta-schema; compiling it under `strict: true` refuses an unknown keyword or an
  unknown format, which the meta-schema alone lets through. An invalid fixture is paired with the rule it breaks as a
  JSON Schema keyword and a JSON Pointer to the place in the document (`{"keyword": "enum", "instancePath":
  "/tabs/0/elements/2/kind"}`); the test passes when an error of Ajv carries that `keyword` and `instancePath` and
  every error lies at or below that place.
- **The schema is strict for what a writer of the major writes; the reader's rule is held by documents of its own.**
  Objects are closed and the kinds are an `enum`, so a document from a later writer (an unknown field, an unknown
  kind) fails the schema of an earlier one. Such documents are kept apart from the invalid fixtures, as documents every
  reader must accept and draw, and the schema must refuse.

## Findings

### F1. Ajv implements 2020-12 in its own build, with a short list of known departures from the test suite

*Established consensus (the project's own documentation and test code at tag `v8.20.0`), read 2026-12-20.*

- Ajv's default export is the draft-07 validator; 2020-12 is a separate class, `Ajv2020`, in `ajv/dist/2020`, and one
  instance cannot mix 2020-12 with earlier drafts
  ([`docs/json-schema.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/json-schema.md)).
- Ajv says of 2019-09 and 2020-12 that their main advantage over draft-07 is closing an object whose properties are
  spread across several schemas (`unevaluatedProperties`), and that a schema that does not need it "might be better
  off with draft-07" ([`docs/guide/schema-language.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/guide/schema-language.md)).
- Ajv runs the JSON Schema Test Suite. Its 2020-12 run skips named cases
  ([`spec/json-schema.spec.ts`](https://github.com/ajv-validator/ajv/blob/v8.20.0/spec/json-schema.spec.ts)):
  - most of the `dynamicRef` cases, among them "strict-tree schema, guards against misspelled properties", the
    specification's own pattern for extending a closed recursive schema;
  - two cases of relative references combined with `$defs` ("refs with relative uris and defs", "relative refs with
    absolute uris and defs");
  - `unevaluatedItems` combined with `contains`;
  - one `unevaluatedProperties` case: "unevaluatedProperties with if/then/else, then not defined".
  The run is made with `strict: false` and with four `format`s skipped. Nothing else of the 2020-12 suite is skipped.
- For this contract the departures matter only if a schema uses those constructions. A tree written with plain
  `$ref` into `$defs`, closed with `additionalProperties` or with `unevaluatedProperties` over `allOf` / `$ref` /
  `oneOf`, and dispatched on its kind with `const` or `enum`, stays inside the part of the dialect Ajv passes.

### F2. Strict mode is what catches a typo in a schema; the meta-schema does not

*Established consensus (Ajv's documentation at `v8.20.0`; the 2020-12 core specification), read 2026-12-20.*

- JSON Schema requires a validator to ignore an unknown keyword, and the 2020-12 meta-schema accepts one, so
  `"requird": ["kind"]` is a valid 2020-12 schema that checks nothing. Ajv's strict mode exists for this: "By default
  Ajv fails schema compilation when unknown keywords are used"
  ([`docs/strict-mode.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/strict-mode.md)).
- `strict: true` turns every strict check into an exception: `strictSchema` (unknown keywords, ignored keywords,
  unknown formats), `strictNumbers`, `strictTypes` (`"log"` by default), `strictTuples` and `strictRequired` (off by
  default) ([`docs/options.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/options.md)).
  - `strictTypes` wants a `type` in every subschema that applies `properties` or `required` ("Both "properties" and
    "required" need `type: "object"`"), and refuses a `type` list such as `["string", "number"]` unless
    `allowUnionTypes` is set. A schema written for it states `"type": "object"` in each branch of a `oneOf`.
  - `strictRequired` wants each name in `required` defined in `properties` "in the same or some parent schema
    relating to the same object", so a `required` in one `allOf` branch over `properties` in another fails it.
- Strict mode "does not change any validation results" (`docs/options.md`, `strict`): it only refuses schemas.
- `ajv.validateSchema(schema)` checks a schema against the meta-schema its `$schema` names and leaves the errors on
  `ajv.errors` ([`docs/api.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/api.md)). `addSchema` and
  `compile` also validate against the meta-schema by default (`validateSchema: true`) and throw. The strict checks run
  when a schema is compiled, not when it is checked against the meta-schema, so a test needs both steps.

### F3. `format` needs a second package or stays an annotation; a pattern says the same portably

*Established consensus (2020-12 validation specification; Ajv's documentation), read 2026-12-20.*

- In 2020-12, `format` is an annotation by default: evaluating it as an assertion "MUST be disabled by default"
  ([validation §7.2.1](https://json-schema.org/draft/2020-12/json-schema-validation)).
- Ajv ships no formats: "From version 7 Ajv does not include formats defined by JSON Schema specification - these and
  several other formats are provided by ajv-formats plugin"
  ([`docs/guide/formats.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/guide/formats.md)), and in strict
  mode an unknown format throws when the schema is compiled (`docs/options.md`, `validateFormats`).
- So `"format": "date-time"` would either bring a second package into the tests or be refused. A time carried as its
  UTC stamp is stated with a `pattern` instead, which every validator of the dialect asserts the same way.

### F4. How Ajv 8.20.0 is imported from an ES module under `nodenext`, and how it type-checks

*Established by running the checkout's TypeScript 7.1.2 over samples on this machine, 2026-12-20, against the published
`ajv@8.20.0` tarball and its four dependencies' tarballs, with a copy of `dashboards-js/tsconfig.json`; the package was
not executed.*

- `ajv` is a CommonJS package: its `package.json` has no `"type"` and no `"exports"`, `"main": "dist/ajv.js"`,
  `"types": "dist/ajv.d.ts"`. `dist/2020.js` ends with `module.exports = exports = Ajv2020;`,
  `module.exports.Ajv2020 = Ajv2020;` and `exports.default = Ajv2020;`, and `dist/2020.d.ts` declares
  `export declare class Ajv2020 extends AjvCore` and `export default Ajv2020;`.
- Results of `tsc -p .` (7.1.2) with the checkout's options:

  | Import | Result |
  |---|---|
  | `import Ajv2020 from "ajv/dist/2020.js"; new Ajv2020()` | error TS2351: "This expression is not constructable. Type 'typeof import(".../ajv/dist/2020")' has no construct signatures." |
  | `import { Ajv2020 } from "ajv/dist/2020"` | error TS2307: "Cannot find module 'ajv/dist/2020' or its corresponding type declarations." |
  | `import Ajv from "ajv"; new Ajv()` | error TS2351, as above |
  | `import { Ajv } from "ajv"` (draft-07) | clean |
  | `import { Ajv2020 } from "ajv/dist/2020.js"` | clean |

  Under `nodenext`, a default import of a CommonJS module is its whole `module.exports`, typed as the module
  namespace, so `export default` in the declaration file is not the class. The path needs its `.js`, since the
  package has no `exports` map to resolve it.
- The named exports were added in 8.13.0 ("add named exports",
  [releases](https://github.com/ajv-validator/ajv/releases)). At run time the named import reads the `Ajv2020`
  property that `dist/2020.js` sets on `module.exports`.
- A sample test with the named import checked clean, with and without `skipLibCheck`:
  - `/** @typedef {import("ajv/dist/2020.js").SchemaObject} SchemaObject */` for a schema read with `JSON.parse`;
    `ErrorObject` for an error; `ValidateFunction` for a compiled schema;
  - `ajv.compile(schema)` returns `ValidateFunction<unknown>`, a type guard on `unknown`, with
    `errors?: ErrorObject[] | null`;
  - `ajv.validateSchema(schema)` returns `boolean | Promise<unknown>`, so a test compares it with `=== true`;
  - `ajv.getSchema(id)` returns `AnyValidateFunction | undefined`, which may be asynchronous, so a call of its result
    does not type as `boolean`; compiling each schema with `compile` avoids it;
  - `ajv.errorsText(errors)` takes a mutable `ErrorObject[]`; an array typed `readonly ErrorObject[]` fails TS4104.
- `ErrorObject` is `{ keyword, instancePath, schemaPath, params, propertyName?, message?, ... }`: `instancePath` is a
  JSON Pointer into the document, `schemaPath` a pointer into the schema ([`docs/api.md`](https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/api.md),
  "Error objects"). `params` names the offending part: `additionalProperty` for `additionalProperties`,
  `missingProperty` for `required`, `pattern` for `pattern`.

### F5. Ajv's maintenance, dependencies and licence

*Established consensus (npm registry and GitHub releases), read 2026-12-20.*

- `npm view ajv dist-tags`: `"latest": "8.20.0"`, published 2026-04-24. Recent releases: 8.17.1 (2024-07-12), 8.18.0
  (2026-02-14), 8.20.0 (2026-04-24); the 6.x line also took fixes (6.14.0, 6.15.0).
- Security fixes: 8.18.0 fixed CVE-2025-69873, a ReDoS through `pattern` with the `$data` option; 8.19.0, tagged on
  GitHub the same day as 8.20.0 but not published to npm, fixed "prototype pollution via format keyword using $data
  ref"; 8.20.0 carries both and adds "support for node 22/24"
  ([releases](https://github.com/ajv-validator/ajv/releases); [OSV](https://osv.dev/vulnerability/CVE-2025-69873)).
  Both flaws need the `$data` option, which the tests do not turn on.
- Licence MIT. Dependencies at run time, resolved today: `fast-deep-equal` 3.1.3 (MIT), `fast-uri` 3.1.9 (BSD-3-Clause,
  from the range `^3.0.1`), `json-schema-traverse` 1.0.0 (MIT), `require-from-string` 2.0.2 (MIT). None has an
  `install`, `preinstall` or `postinstall` script or an optional dependency, and none is native, so the lock file
  holds the same five packages on every system.
- MIT and BSD-3-Clause are in the Apache Software Foundation's Category A, licences "similar in terms to the Apache
  License 2.0" ([ASF third-party licence policy](https://www.apache.org/legal/resolved.html)). Development dependencies
  are not shipped in any case.

### F6. The other JavaScript validators of 2020-12

*Common practice (each project's published README and registry metadata), read 2026-12-20.*

| Validator | Release | Licence, dependencies | Strict about the schema | Errors a test can match | Fit |
|---|---|---|---|---|---|
| `ajv` | 8.20.0 (2026-04) | MIT, 4 | Yes, strict mode | `keyword`, `instancePath`, `schemaPath`, `params` | Meets every requirement |
| `@hyperjump/json-schema` | 1.18.1 (2026-12) | MIT, 7 | Meta-validation; unknown keywords are collected as annotations, and refusing them takes a custom meta-schema | "Only the `FLAG` output format is part of the Stable API"; detailed output is experimental | Full compliance, but `validate` returns a Promise and the only stable result is valid or not |
| `@cfworker/json-schema` | 4.1.9 (2026-12) | MIT, 0 | No strict mode | `keyword`, `keywordLocation`, `instanceLocation` | Interpreted, no code generation; unknown keywords ignored, so a typo in a schema passes |
| `@exodus/schemasafe` | 1.3.0 (2023-08) | MIT, 0 | Throws on keywords it does not understand | `keywordLocation`, `instanceLocation`, no keyword name | No release since August 2023 |

Sources: the READMEs of [`@hyperjump/json-schema`](https://github.com/hyperjump-io/json-schema) (published 1.18.1),
`@cfworker/json-schema` and `@exodus/schemasafe` (`npm view <package> readme`), and `npm view <package> version
license dependencies time`. The criterion that settles it is the error output: an invalid fixture is matched by its
rule, and only Ajv gives that rule as a keyword and a place on a stable API, synchronously, with a strict check of
the schema.

### F7. How a schema and a document name themselves, in the specification

*Established consensus (2020-12 core specification), read 2026-12-20.*

- `$schema` "MUST be a URI (containing a scheme) and this URI MUST be normalized"; it "SHOULD be used in the document
  root schema object" (core §8.1.1).
- The root schema "SHOULD contain an "$id" keyword with an absolute-URI (containing a scheme, but no fragment)"
  (§8.2.1.1), and "this URI is an identifier and not necessarily a network locator" (§8.2.1); "The use of URIs to
  identify remote schemas does not necessarily mean anything is downloaded" (§9.1.2)
  ([core](https://json-schema.org/draft/2020-12/json-schema-core)).
- A relative `$id` therefore goes against a SHOULD, and an absolute one need not resolve.
- The specification defines `$schema` in schemas only. For linking an instance to its schema it recommends the HTTP
  link relation `describedby` (§9.5.1.1), not a property of the instance.

### F8. The dialect on the JVM

*Common practice (the projects' READMEs), read 2026-12-20.*

- `networknt/json-schema-validator`, Apache-2.0, "supports draft V4, V6, V7, V2019-09 and V2020-12", with release
  lines 3.0.x (Jackson 3, Java 17) and 2.0.x (Jackson 2, Java 8)
  ([README](https://github.com/networknt/json-schema-validator)).
- `io.github.optimumcode:json-schema-validator` 0.5.2, Kotlin Multiplatform (among its targets `jvm`, `js`,
  `wasmJs`), supports Draft 7, 2019-09 and 2020-12, and lists "Add proper $id support (for nested schemas and for
  referencing)" among its plans ([README](https://github.com/OptimumCode/json-schema-validator)).
- So a JVM tool can read 2020-12 schemas if one is ever wanted. A schema that references another by `$id` is the part
  the multiplatform one does not yet promise, which argues for few references between the contract's schemas.

## How comparable projects do it

- **SchemaStore** (the catalogue editors read schemas from) tests every schema with Ajv against positive and
  negative documents: "All schemas must correctly validate against their positive and negative tests using Ajv", the
  negative ones in `src/negative_test`. It recommends draft-07, because "Later versions of JSON Schema are not yet
  recommended for use in SchemaStore until IDE and language support improves"
  ([`CONTRIBUTING.md`](https://raw.githubusercontent.com/SchemaStore/schemastore/master/CONTRIBUTING.md), read
  2026-12-20). Its argument is editor support for hand-written files that name a schema by URL; the contract's
  documents are written by programs, and its fixtures are checked by the tests rather than by an editor.
- **CycloneDX** (`CycloneDX/specification`, commit `52dc6af`, 2026-12-10): `schema/bom-1.7.schema.json` is draft-07,
  `"$id": "http://cyclonedx.org/schema/bom-1.7.schema.json"`, a name and version in the `$id` and the file name, one
  file per version, `"additionalProperties": false` at the root. A document names its format by its own fields,
  `bomFormat` (`enum: ["CycloneDX"]`) and `specVersion`, and may also carry `$schema` (`"type": "string"`).
- **Vega-Lite** (`vega/vega-lite`, commit `4ef2b30`, 2026-12-20, version 6.5.0): `build/vega-lite-schema.json` is
  draft-07; a specification names its schema by `$schema` with the major in the URL
  (`"https://vega.github.io/schema/vega-lite/v6.json"`), which the schema allows as a `uri` string so that editors
  validate and complete it.
- **The MCP TypeScript SDK** (`modelcontextprotocol/typescript-sdk`, commit `be37b5c`, 2026-12-18), an ES module
  package, imports Ajv by its named exports, `import { Ajv as Draft7Ajv } from 'ajv'` and
  `import { Ajv2020 } from 'ajv/dist/2020.js'` (`packages/core-internal/src/validators/ajvProvider.ts`,
  `createDefaultAjvInstance`), and wraps the default export of `ajv-formats` "through the CJS/ESM interop wrapper".
- **The boards' own data** names its form by a top-level `schema` property holding a name and a major:
  `"schema": "plan-board/1"` (`templates/work/plan.json`) and `"schema": "work-board/1"` (`templates/work/board.json`)
  of the dashboards skill.

## Pitfalls & regrets

- **The default import under `nodenext`.** It runs, since Node hands back `module.exports`, which is the class, but it
  fails the type check (F4). The named import is the one form that does both.
- **The meta-schema check alone passes a typo.** Without strict compilation, a misspelt keyword is silently ignored
  (F2). SchemaStore's account of strict mode is the same: it only refuses schemas and changes no result.
- **`format` without a format package.** In strict mode it throws at compile time; with `strict: false` it is quietly
  ignored. A `pattern` asserts on every validator (F3). Patterns are ECMA-262 regular expressions in the
  specification and Java's on most JVM validators, so they stay within the plain ASCII subset both read alike.
- **Errors from a `oneOf`.** When the kinds are told apart by `oneOf` with a `const` in each branch, a document with
  an unknown or misspelt kind produces an error from every branch and one from the `oneOf` itself. A test that matches
  the whole list or a `schemaPath` breaks whenever the schema is rearranged; one that matches a `keyword` and an
  `instancePath` does not. How the schema tells the kinds apart is the element form's own question; an `if`/`then` per
  kind or an `enum` checked before the branches gives one clear error.
- **Ajv's `discriminator` option** shortens those errors, but it reads the OpenAPI `discriminator` keyword, which is not
  JSON Schema: another validator ignores it, and Ajv in strict mode refuses it unless the option is on.
- **Closing a recursive schema to extend it later.** The 2020-12 way, `$dynamicRef`, is among Ajv's skipped cases
  (F1). Closing each object with `additionalProperties` or `unevaluatedProperties` and recursing with plain `$ref`
  avoids it.
- **Old Ajv releases.** Releases before 8.18.0 carry CVE-2025-69873; the pin is 8.20.0, and a later move of the pin is
  read against the release notes.

## Recommendation for this repo

**The dialect.** JSON Schema 2020-12 for every schema of the contract. It is the current release, Ajv implements it in
the same package, `unevaluatedProperties` lets the fields every element shares be written once in `$defs` and every
kind still be closed, and the JVM reads it. Draft-07 is not rejected for want of anything this contract needs today,
if the element's form turns out to need no composition, but it would close a door 2020-12 leaves open at no cost;
SchemaStore's reason for it, editors, does not apply to documents written by programs. 2019-09 is a step between the
two with nothing of its own. Keep to the constructions of F1's last point.

**Naming.**

- Each schema: `"$schema": "https://json-schema.org/draft/2020-12/schema"` and an absolute `https` `$id` whose path is
  the schema's file under `contract/`, named for the schema and its major: `schema/board-elements/1.schema.json`,
  `schema/board-index/1.schema.json`, and the token sets' schema beside them. The base is one address the project
  serves from (the address the contract's fixtures are published under), and the `$id` stays an identifier until the
  project site serves the schemas too. A schema refers to another by a relative `$ref`.
- Each document: a required top-level `schema` property, `{"const": "board-elements/1"}` in its schema, and no
  `$schema`. A reader splits the value at `/` and accepts its own name and major. The token sets' data names its
  schema the same way.

**The validator and how a test uses it.**

- `dashboards-js/package.json`: `"ajv": "8.20.0"` under `devDependencies`, moved in a change of its own with the lock
  file, as `CONTRIBUTING.md` moves any pin.
- In a test file:

  ```js
  import { Ajv2020 } from "ajv/dist/2020.js";

  /** @typedef {import("ajv/dist/2020.js").SchemaObject} SchemaObject */
  /** @typedef {import("ajv/dist/2020.js").ErrorObject} ErrorObject */

  const ajv = new Ajv2020({ strict: true, allErrors: true });
  ```

  Every schema of `contract/schema/` is read with `readFileSync` and `JSON.parse` (as the gating tests read their
  files), checked with `assert.equal(ajv.validateSchema(schema), true, ajv.errorsText(ajv.errors))`, added with
  `ajv.addSchema(schema)`, and compiled with `ajv.compile(schema)`, which throws on any strict violation. No
  `loadSchema` is set, so a reference that names no schema the test added fails at compile time and nothing is
  fetched.
- Each valid fixture: `validate(document)` is `true`, with `ajv.errorsText(validate.errors)` as the message.
- Each invalid fixture is paired with the rule it breaks as `{keyword, instancePath}`, the JSON Schema keyword and the
  JSON Pointer of the place it breaks. Both are terms of the specification and of RFC 6901, not of Ajv, so the same
  pair can tell a Kotlin decoder where its refusal must point. The test asserts that `validate` is `false`, that some
  error has that `keyword` and `instancePath`, and that every error's `instancePath` is that place or below it; a
  document refused for another rule elsewhere then fails the test.
- `CONTRIBUTING.md`'s rule that tests import nothing `npm ci` installs is revised to name Ajv, imported only from the
  contract's tests.

**Strict for writers, open for readers.** The schema states what a writer of the major writes: closed objects, the
kinds as an `enum` of the vocabulary's terms, placements, actions and tones as `enum`s. It does not state the reader's
rule, which JSON Schema cannot express for the same document at once. Documents that show the rule (a field no
schema of this major has, a kind not yet among the terms) are kept as their own kind of fixture, which the schema
must refuse and every reader must accept, and are never mixed with the invalid ones.

**Kotlin.** No Kotlin code reads the schemas. The Kotlin types are written by hand and held to the same fixtures; if
a JVM test ever validates the fixtures against the schemas, `networknt/json-schema-validator` (Apache-2.0) reads
2020-12 on the JVM. Nothing in the dialect choice bears on the Kotlin idioms of the element types.

## Load-bearing claims

1. **Ajv's latest release.** `npm view ajv dist-tags`, 2026-12-20: `"latest": "8.20.0"`; `npm view ajv time`:
   `"8.20.0": "2026-04-24T15:22:16.529Z"`, `"8.18.0": "2026-02-14T15:41:17.656Z"`.
2. **Ajv's licence and dependencies.** `npm view ajv@8.20.0 license dependencies`, 2026-12-20: `"license": "MIT"`,
   `"fast-deep-equal": "^3.1.3"`, `"fast-uri": "^3.0.1"`, `"json-schema-traverse": "^1.0.0"`,
   `"require-from-string": "^2.0.2"`; `npm view fast-uri@3.1.9 license`: `BSD-3-Clause`.
3. **2020-12 is a separate class.** "You cannot use draft-2020-12 and previous JSON Schema versions in the same Ajv
   instance." … "Ajv supports all keywords of JSON Schema draft-2020-12" … "To use draft-2020-12 schemas you need to
   import a different Ajv class".
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/json-schema.md>, tag `v8.20.0`.
4. **What 2019-09 and 2020-12 add.** "The main advantage of this JSON Schema version over draft-07 is the ability to
   spread the definition of records that do not allow additional properties across multiple schemas. If you do not
   need it, you might be better off with draft-07."
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/guide/schema-language.md>, tag `v8.20.0`.
5. **Ajv's skipped 2020-12 cases.** `spec/json-schema.spec.ts`, the `draft: 2020` entry of the test run:
   `"strict-tree schema, guards against misspelled properties": [`, `"refs with relative uris and defs": [`,
   `"unevaluatedProperties with if/then/else, then not defined": [`.
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/spec/json-schema.spec.ts>, tag `v8.20.0`.
6. **Strict mode and unknown keywords.** "By default Ajv fails schema compilation when unknown keywords are used." …
   "Both "properties" and "required" need `type: "object"` to satisfy `strictTypes`".
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/strict-mode.md>, tag `v8.20.0`.
7. **`strict: true`.** "`true` - throw an exception when any strict mode restriction is violated." … "It does not
   change any validation results, but it makes some schemas invalid that would be otherwise valid according to JSON
   Schema specification." <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/options.md>, tag `v8.20.0`.
8. **Formats.** "From version 7 Ajv does not include formats defined by JSON Schema specification - these and several
   other formats are provided by ajv-formats plugin." <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/guide/formats.md>;
   "In strict mode unknown formats will throw exception during schema compilation"
   (`docs/options.md`, `validateFormats`), tag `v8.20.0`.
9. **`format` is an annotation by default in 2020-12.** "The implementation MUST provide options to enable and disable
   such evaluation and MUST be disabled by default." <https://json-schema.org/draft/2020-12/json-schema-validation>,
   §7.2.1.
10. **Error objects.** "keyword: string // validation keyword." … "instancePath: string // JSON Pointer to the location
    in the data instance" … "schemaPath: string // JSON Pointer to the location of the failing keyword in the schema".
    <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/api.md>, tag `v8.20.0`.
11. **The named exports of `ajv/dist/2020`.** `dist/2020.js` of the published `ajv@8.20.0`: `module.exports = exports =
    Ajv2020;` … `module.exports.Ajv2020 = Ajv2020;` … `exports.default = Ajv2020;`; `dist/2020.d.ts`:
    `export declare class Ajv2020 extends AjvCore {` … `export default Ajv2020;`. Release 8.13.0: "add named
    exports". <https://github.com/ajv-validator/ajv/releases>.
12. **The security fixes.** "fix(pattern): use configured RegExp engine with $data keyword to mitigate ReDoS
    attacks" (8.18.0); "fix prototype pollution via format keyword using $data ref" (8.19.0); "fix: add support for
    node 22/24, drop node 16/21" (8.20.0). <https://github.com/ajv-validator/ajv/releases>, read 2026-12-20. "ajv
    (Another JSON Schema Validator) before 8.18.0 is vulnerable to Regular Expression Denial of Service (ReDoS)".
    <https://osv.dev/vulnerability/CVE-2025-69873>, published 2026-02-11.
13. **`$id` and `$schema` in 2020-12.** "SHOULD contain an "$id" keyword with an absolute-URI (containing a scheme, but
    no fragment)" (§8.2.1.1); "Note that this URI is an identifier and not necessarily a network locator" (§8.2.1);
    "MUST be a URI (containing a scheme) and this URI MUST be normalized" (§8.1.1).
    <https://json-schema.org/draft/2020-12/json-schema-core>.
14. **Hyperjump's stable output.** "Only the `FLAG` output format is part of the Stable API. Additional [output
    formats](#output-formats) are included as part of the Experimental API." README of `@hyperjump/json-schema` 1.18.1, from its published
    tarball; <https://github.com/hyperjump-io/json-schema>.
15. **cfworker's background and errors.** "Cloudflare workers do not have APIs required by [Ajv](https://ajv.js.org/)
    schema compilation (`eval` or `new Function(code)`)." `dist/esm/types.d.ts`: `export interface OutputUnit {`
    `keyword: string;` `keywordLocation: string;` `instanceLocation: string;` `error: string;`. README of `@cfworker/json-schema` 4.1.9 (`npm view @cfworker/json-schema readme`).
16. **schemasafe's last release.** `npm view @exodus/schemasafe time`, 2026-12-20: `"1.3.0": "2023-08-29T17:21:12.598Z"`
    as the newest entry.
17. **SchemaStore.** "We recommend using the `draft-07` JSON schema version." … "All schemas must correctly validate
    against their positive and negative tests using Ajv."
    <https://raw.githubusercontent.com/SchemaStore/schemastore/master/CONTRIBUTING.md>, read 2026-12-20.
18. **The JVM.** "A fast Java JSON schema validator that supports draft V4, V6, V7, V2019-09 and V2020-12", Apache-2.0.
    <https://github.com/networknt/json-schema-validator>, read 2026-12-20.
19. **Licences that fit Apache-2.0.** Category A: "we consider the following licenses to be similar in terms to the
    Apache License 2.0", listing "MIT/X11" and "BSD (without advertising clause)".
    <https://www.apache.org/legal/resolved.html>, read 2026-12-20.
20. **The MCP SDK's import.** `import { Ajv2020 } from 'ajv/dist/2020.js';` in
    `packages/core-internal/src/validators/ajvProvider.ts` of `modelcontextprotocol/typescript-sdk` at commit
    `be37b5cdb5842d3ba256162956489f1fdc06ab3a`.
21. **CycloneDX and Vega-Lite.** `schema/bom-1.7.schema.json` of `CycloneDX/specification` at commit `52dc6af`:
    `"$schema": "http://json-schema.org/draft-07/schema#"`, `"$id": "http://cyclonedx.org/schema/bom-1.7.schema.json"`.
    `build/vega-lite-schema.json` of `vega/vega-lite` at commit `4ef2b30`: `"$schema":
    "http://json-schema.org/draft-07/schema#"`; its `$schema` property: "Unless you have a reason to change this, use
    `https://vega.github.io/schema/vega-lite/v6.json`."

## Gaps

- **Ajv was not run here.** Its import and types were checked with the checkout's TypeScript 7.1.2; no Node process
  loaded the package. That the named import of `ajv/dist/2020.js` runs on Node 22.12.0 rests on the package's source
  (F4) and on its use in another ES module package (the MCP SDK), not on a run. The first test the build writes
  settles it, on Linux and on Windows.
- **The base of the `$id`.** Which address the project site will have, whether a path under a repository whose name
  begins with a dot is served there, and whether the site will serve the schemas as well as the fixtures were not
  established here; they belong with the layout of the documents under one address. The recommendation fixes the
  `$id`'s form, not its base.
- **Editors.** Whether common editors validate a 2020-12 schema as fully as a draft-07 one was not checked. It matters
  only if hand editing of the fixtures leans on an editor.
- **Usage figures.** The npm download counts could not be read from this machine; "in wide use" for the validators of
  F6 rests on their maintenance and published compliance, not on counts.
- **Independent compliance figures** (Bowtie's reports) were not read; Ajv's departures are taken from its own skip
  list, which is the narrower and more direct evidence.
- **The CVE's fixed version.** OSV's record states "before 8.18.0" in its description but lists an unresolved range
  fixed at 8.17.2; the pin, 8.20.0, is past both.
- **The element's form** (how the kinds are told apart, which closes objects) is outside this question; the
  constructions recommended here fit each of the forms it weighs, and the clarity of the errors depends on which one
  it picks.
