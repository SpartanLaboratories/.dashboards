# A value or its problems, in JavaScript

## Question

How should `dashboards-js` return what its code makes from data from outside, or the problems that kept it from
making it, and how should one problem be shaped, so that the form reads as JavaScript to a consumer, narrows as a union
under the package's type check, and maps one to one onto the Kotlin library's `Result`?

An answer has to meet these requirements:

- The package is plain JavaScript in ES modules with JSDoc types checked by TypeScript 7.1.2 (`strict`,
  `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `nodenext`), no dependency at run time, Node 22.12.0 and
  later. Values are plain and immutable; no class, and no `@class` or constructor function in its JSDoc.
- The validation of a `board-elements/1` tree never throws and returns a list of problems, empty when the tree is
  valid, in document order. Each problem names the schema keyword or the rule beyond the schema that the tree breaks,
  and its place as a JSON Pointer, as the records of the contract's invalid documents name them
  (`{file, keyword | rule, at, about}`), so a test holds each problem to its record.
- A kind of board holds code that takes a data document and gives a tree, or the problems of the data it cannot read.
  An expected failure is returned and a programmer error throws; a constructor of an element throws a `TypeError` that
  names the field it refuses.
- The Kotlin library's decoding returns Kotlin's `Result`; a JavaScript form that a reader of both languages maps one
  to one is preferred.

## Bottom line

- **Return a plain union tagged by a boolean `success`:
  `{ success: true, value } | { success: false, problems }`.** It is the discriminated-union form of the two
  validation libraries consumers know best (Zod's `safeParse`, Valibot's `safeParse`), it narrows by an ordinary
  `if (outcome.success)` with no optional property in it, so `exactOptionalPropertyTypes` has nothing to say about it,
  and it maps name for name onto Kotlin: `success` is `isSuccess`, `value` is what `getOrNull()` returns, and
  `problems` is what the library's one failure exception carries. The near-equal alternative is `ok` for `success`;
  nothing else in the form changes if the plan prefers it.
- **Do not take Standard Schema's `{ value } | { issues }`.** Its form is a standard for a schema object's
  `~standard.validate`, which this package does not publish, and its issue (`message`, `path` as an array of keys) has no
  place for a keyword or a rule. It would give interop with nothing and lose the tag. **Do not throw the problems**
  (an error that carries a list): data from outside that cannot be read is an expected failure, and an error that
  carries a list needs a class, which the package does not have.
- **One problem is `{ keyword, at, message }` or `{ rule, at, message }`**: the record's own field names, one of the
  pair and never both, `at` a JSON Pointer (`""` for the document), `message` the words. `keyword` is Ajv's name for
  the same thing, `at` is the value of Ajv's `instancePath` and of JSON Schema 2020-12's `instanceLocation`, and
  `message` is Ajv's `message`, 2020-12's `error` and Standard Schema's `message`. A test holds a problem to a record by
  `keyword`/`rule` and `at`, and never by `message`: the record's `about` describes the fixture document, not the
  problem, and Node itself documents that a message may change and a code may not. The same type serves the problems of
  a data document, which are always rule problems, because no schema states the form of a board's data.
- **A constructor's `TypeError` follows Node's `ERR_INVALID_ARG_TYPE` wording, with the constructor's name in front
  and the field as a JavaScript path**: `Card: the "text" field must be of type string. Received undefined`. It names
  the first field it refuses, quotes the name with `JSON.stringify`, renders what it received as Node does
  (`type number (5)`, `null`, `an instance of Array`) and cuts a long rendering at 128 characters, as Node does.
- **Everything is a frozen plain object**: the outcome, the `problems` array and each problem, so that
  `assert.deepStrictEqual(problem, { rule: "key-once", at: "/header/1/key", message })` compares them as data. A class
  or a wrapper with methods (`Ok`, `Err`, `map`, `andThen`) is the cargo-cult option and is rejected.

## Findings

### F1. The outcome forms in use, and who uses them

*Common practice (the libraries' own source and documentation), read 2026-12-22.*

| Form | Who | Narrowing | A class involved |
|---|---|---|---|
| `{ value } \| { issues }`, success marked by `issues` being absent | Standard Schema 1.1.0 (2025-12-15), the `StandardSchemaV1.Result` of every schema library that implements it | by the truthiness of `issues`, which works because the success member declares `issues?: undefined` | no |
| `{ success: true, data, error?: never } \| { success: false, data?: never, error, issues }` | Zod 4.6.7 (`SafeParseResult`) | by `success` | `error` is a `ZodError` instance |
| `{ typed, success: true, output, issues: undefined } \| { typed, success: false, output, issues: [Issue, ...Issue[]] }` | Valibot 1.6.0 (`SafeParseResult`) | by `success` (and `typed`) | no |
| the value, or an `ArkErrors` instance, told apart by `instanceof` | ArkType 3.0.0 | by `instanceof type.errors` | yes |
| a boolean, with the errors on the function (`validate.errors?: null \| ErrorObject[]`) | Ajv 8.20.0 | a type guard, `data is T` | no |
| a value with messages attached, plus a throwing `fail()` | `vfile` and `vfile-message` | none: the value is the file | `VFileMessage` is a class |
| an error thrown that carries a list | `AggregateError` (`errors` is the array), the form `Promise.any()` rejects with | `catch` | yes, `Error` |

Points that bear on the choice:

- **There is no standard for the result of a check that returns instead of throwing.** Zod and Valibot agree on the
  tag `success`; they differ on the payload (`data` against `output`) and on the failure (`error` against `issues`).
  Standard Schema is the one written standard, and it chose to have no tag.
- **Standard Schema's form is a standard for a schema object, not for a function's return.** Its
  `~standard.validate(value: unknown)` is the function a consumer calls on a schema object it was handed. The result
  form is specified as that function's return, and this package publishes no schema object. The result carries
  `message` and `path` only; neither the contract's keyword nor its rule fits, so a problem would be a superset of an
  issue in any case.
- **The success member of Standard Schema's form declares `readonly issues?: undefined`.** Without that line,
  `result.issues` does not exist on the success member and the union does not narrow by property access. The line is
  what makes the form compile under a consumer's `exactOptionalPropertyTypes`: an optional property that holds
  `undefined` has to say so.
- **Zod's `error?: never` and `data?: never`** exist so that either property can be read from the union before it is
  narrowed. With `exactOptionalPropertyTypes` such a property can only be absent, never present with `undefined`.
- **Valibot's failure holds a non-empty tuple**, `[Issue, ...Issue[]]`, so a failure has at least one issue by type.
- **Kotlin's `Result<T>` is "a discriminated union that encapsulates a successful outcome with a value of type T or a
  failure with an arbitrary Throwable exception."** It has no typed failure. A Kotlin decoding that fails therefore
  holds one exception type that carries the problems, and the JavaScript failure's `problems` is that exception's
  payload. The JavaScript form does not throw it: the exception is Kotlin's carrier, and a JavaScript failure is a
  returned value.
- **The organization's rule is the same in both languages:** "An expected failure returns a `Result`; a programmer
  error throws." So a returned failure in JavaScript is the same call as a returned `Result.failure` in Kotlin.

### F2. A thrown error that carries the problems

*Common practice, from the standard library and the organization's rule.*

JavaScript has a built-in for it: `AggregateError`, "an error when several errors need to be wrapped in a single
error", whose `errors` property is the list. It carries errors, and the problems here are plain values with a place in a
document, not errors. A thrown carrier also puts the expected failure of reading a board's data on the exception path,
which the organization's rule keeps for programmer errors, and a typed carrier would be an `Error` subclass, which is a
class. It is the form closest to Kotlin's failure payload and the furthest from the rule. It is rejected for the
outcome; `TypeError` is kept for the constructors, where the failure is a programmer error.

### F3. How the forms narrow under TypeScript 7.1.2

*Established consensus for the language rules (the handbook); the 7.1.2 compiler was not run (see Gaps).*

- A union "in which every type contains a common property with literal types" is a discriminated union and narrows on
  that property. `true` and `false` are literal types, so `success: true` and `success: false` are a discriminant;
  Zod's documentation relies on it.
- `exactOptionalPropertyTypes` makes `x?: T` accept an absent `x` and no explicit `undefined`. The form
  `{ success, value } | { success, problems }` has no optional property, so the flag does not touch it. The two
  problem shapes below use `?: never`, which under the flag means absent.
- `"keyword" in problem` narrows a union by a property that some members have as optional or required. With
  `keyword?: never` on the rule member, a test of `problem.keyword !== undefined` narrows too, since `undefined` is a
  unit type.
- A generic union written as a typedef is read by 7.1.2: its parser's reparser gives a `@typedef` the `@template` tags
  of its comment (`Parser.reparseTags`, which calls `gatherTypeParameters(jsDoc, true /*typedefOrCallback*/)` for
  `KindJSDocTypedefTag`). The handbook shows `@template` on functions only, so the form rests on the compiler's source;
  the first `typecheck` run settles it.
- The forms the earlier research found 7.x dropped (`@enum`, `@class`, the `?` type, Closure function types) are not
  used by any of these typedefs.

### F4. The shape of one problem: what consumers of a JSON-Schema-shaped contract expect

*Common practice, from Ajv and the specification, read 2026-12-22.*

| This package | Ajv 8.20.0 `ErrorObject` | JSON Schema 2020-12 output unit | Standard Schema `Issue` | Zod issue |
|---|---|---|---|---|
| `keyword` | `keyword` | (the last segment of `keywordLocation`) | none | `code` |
| `rule` | none | none | none | none |
| `at`, a JSON Pointer string | `instancePath`, a JSON Pointer string | `instanceLocation`, a JSON Pointer | `path`, an array of keys | `path`, an array of keys |
| `message` | `message?` | `error` | `message` | `message` |
| none | `schemaPath`, `params` | `keywordLocation`, `absoluteKeywordLocation`, `valid` | none | `input`, per-code fields |

- **Ajv is the de facto source of `keyword` and `instancePath`**, and the contract's own tests read exactly those two
  from it. A problem with `keyword` and `at` holds the same two facts, so a consumer of Ajv errors reads it without
  learning a second vocabulary beyond the name `at`. The contract's `record` files already use `keyword`, `rule` and
  `at`, so the names also match the fixtures and the Kotlin type that will be written to them.
- **2020-12's output format is a recommendation, not a requirement.** The spec says "Each sub-result SHOULD contain the
  information contained within this section at a minimum", and a "Basic" output is "a flat list of output units". The
  minimum is `keywordLocation`, `instanceLocation` and `error`. A list of `{ keyword, at, message }` is that list with
  the keyword named and not located: a validator written by hand has no schema path to report, and one it invented would
  be a field that is always wrong.
- **`schemaPath` and `params` are not carried.** The validation is hand-written and holds no schema to point into, the
  record has no field for either, and a test needs neither. `params` is the kind of field that grows into an undocumented
  second API.
- **The words are `message`, not `about`.** In the records, `about` says what the fixture document shows ("A Card has
  no text, its title."); it is a note on a file, not the words of a problem. The existing typedef of the contract's
  test support, `Problem`, already uses `message` for the words of a rule's break, and Ajv, 2020-12 (`error`), Standard
  Schema and Zod all have the same word.
- **A test and a consumer match on `keyword` or `rule` and `at`, never on `message`.** Node documents the reason for its
  own errors: "`error.code` is the most stable way to identify an error" and "The `error.message` property of errors
  raised by Node.js may be changed in any versions."
- **The order is the document's.** Ajv, with `allErrors`, reports in the order its compiled schema walks, which is not the
  order of the text; the contract's test support sorts a list of problems into the order of the places in the document
  (`inDocumentOrder`). The package's own validation has to do the same, since a test compares lists.

### F5. How libraries that build and check trees of plain values report what is wrong

*Common practice, read 2026-12-22. The three are examples of reporting, not of an outcome type.*

- **`vfile` and `vfile-message` (unified's, for unist trees).** A problem is a `VFileMessage` with `reason` (the words),
  `ruleId` (a stable id, such as `'my-rule'`), `source`, `place` (a line and column or a position in the text), `fatal`
  and `cause`; a check pushes each onto `file.messages`, and `file.fail(reason, options)` records the message and throws
  it. `ruleId` is this package's `rule`; `place` is a position in source text, which a JSON document read as data does not
  have, so a JSON Pointer takes its place. The model attaches messages to a value that survives, which a `Result`'s
  success cannot carry, and the plan should not copy it.
- **Adaptive Cards' JavaScript SDK (`adaptivecards` 3.0.6).** `CardObject.validateProperties()` returns a
  `ValidationResults` whose `validationEvents` list holds `{ phase, source, event, message }`, added by
  `addFailure(cardObject, event, message)`. It is the shape the validation here has: a function that never throws and
  returns a list. Its entries point at the live object (`source`) and not at a place, and the list sits in a class.
- **Vega-Lite 6.5.0.** It reports through a logger of `warn`, `info`, `debug` and `error`, with its messages written as
  strings by functions in `log.message`; its test logger turns `error` into a throw. It checks no tree against a schema
  at run time and returns no list, so it is evidence for the vocabulary of messages and for nothing in the outcome.
- **Node's `ERR_INVALID_ARG_TYPE` and `ERR_INVALID_ARG_VALUE`** are the model for the constructors' `TypeError`
  (F6).

### F6. How mature JavaScript APIs word a `TypeError` for a bad argument

*Common practice, Node 22.12.0 (`lib/internal/errors.js` at `v22.12.0`).*

Node builds the message of `ERR_INVALID_ARG_TYPE` as `The "<name>" argument must be of type <type>. Received <what>`,
with `property` in place of `argument` when the name contains a dot, so a field is named as a path
(`"options.encoding"`). `<what>` comes from `determineSpecificType`: `undefined`, `null`, `type number (5)`,
`type boolean (true)`, `function name`, `an instance of Array`. `ERR_INVALID_ARG_VALUE` reads
`The property 'options.x' is invalid. Received <inspected>`, with the inspected value cut at 128 characters and `...`
added. Both are `TypeError`s with a `code`. Node documents the codes: "An argument of the wrong type was passed to a
Node.js API" and "An invalid or unsupported value was passed for a given argument".

What this gives a constructor, whose single argument is an object of fields:

- A field is named the way the programmer wrote it, as a JavaScript path (`parts[1].value`), because the argument is an
  object literal in the programmer's own code. A problem of a document names its place as a JSON Pointer, because the
  document is data. Node makes the same split between a property path and the thing it reads.
- The constructor's name goes first. The stack of a constructor call deep inside a kind's code shows the call site, and
  the name in the message shows which of the 50 constructors refused.
- The five refusals of the form each get one wording from the same frame:

| Refusal | Message |
|---|---|
| a field missing | `Card: the "text" field must be of type string. Received undefined` |
| a field of the wrong type | `Card: the "text" field must be of type string. Received type number (5)` |
| a field the kind does not take | `Card: the "tittle" field is not a field of Card` |
| a `null` argument | `Card: the argument must be of type object. Received null` |
| a key that is no key | `Card: the "key" field must be a key (no white space, 1 to 160 characters). Received "a b"` |

- Name a field with `JSON.stringify`, so a name that holds a quote or a control character is unambiguous; cut a rendering
  of what was received at 128 characters.
- Throw at the first refusal. Node does; a programmer error is fixed one at a time.
- Node uses `RangeError` for a number out of its range. The form here has one error class, `TypeError`, for every refusal
  of a constructor, which is within what Node does for a wrong argument.

### F7. Plain values compare as data

*Established consensus (Node's documentation of `assert.deepStrictEqual`).*

`assert.deepStrictEqual` compares "`[[Prototype]]` of objects ... using the `===` operator." A problem, an outcome or
a tree that is a plain object compares with an object literal; an instance of a class does not. That is the reason, beside
the package's rule, for plain frozen objects. Also, `deepStrictEqual` tells `{ a: undefined }` from `{}`, so a problem
that carries `rule: undefined` beside `keyword` would not equal its record: the `?: never` members under
`exactOptionalPropertyTypes` make the checker refuse to write it.

## How comparable projects do it

- **Standard Schema 1.1.0**: `StandardSchemaV1.Result<Output> = SuccessResult<Output> | FailureResult`;
  `SuccessResult { readonly value: Output; readonly issues?: undefined }`; `FailureResult { readonly issues:
  ReadonlyArray<Issue> }`; `Issue { readonly message: string; readonly path?: ReadonlyArray<PropertyKey | PathSegment>
  | undefined }`
  ([`packages/spec/src/index.ts`](https://github.com/standard-schema/standard-schema/blob/main/packages/spec/src/index.ts),
  release v1.1.0, 2025-12-15).
- **Zod 4.6.7**: `SafeParseResult<T> = SafeParseSuccess<T> | SafeParseError<T>` with
  `SafeParseSuccess<T> = { success: true; data: T; error?: never; issues?: never }` and `SafeParseError<T> = { success:
  false; data?: never; issues: $ZodIssue[]; error: $ZodError<T> }`
  ([`packages/zod/src/v4/core/util.ts`](https://github.com/colinhacks/zod/blob/v4.6.7/packages/zod/src/v4/core/util.ts));
  the issue base is `{ code?, input?, path: PropertyKey[], message }`
  ([`errors.ts`](https://github.com/colinhacks/zod/blob/v4.6.7/packages/zod/src/v4/core/errors.ts)).
- **Valibot 1.6.0**: `SafeParseResult` of three members, with `success` and `issues: [Issue, ...Issue[]]` on a failure
  ([`library/src/methods/safeParse/types.ts`](https://github.com/open-circle/valibot/blob/v1.6.0/library/src/methods/safeParse/types.ts)).
- **ArkType 3.0.0**: the value or an `ArkErrors`, tested with `instanceof type.errors`, each error with `path`, `code`
  and `message` ([docs](https://arktype.io/docs/intro/your-first-type)).
- **Ajv 8.20.0**: `ErrorObject<K, P, S> { keyword; instancePath; schemaPath; params; propertyName?; message?; ... }` and
  `ValidateFunction { errors?: null | ErrorObject[] }`
  ([`lib/types/index.ts`](https://github.com/ajv-validator/ajv/blob/v8.20.0/lib/types/index.ts)).
- **vfile-message** and **Adaptive Cards `adaptivecards` 3.0.6**: F5.
- **This repository's own test support** (`dashboards-js/test/gating/contract/support.js`): `Problem { rule; at;
  message }`, returned as a `readonly Problem[]` by `elementProblems`, `indexProblems` and `tokenProblems`, and sorted by
  `inDocumentOrder`. The recommended problem is that typedef with the keyword member added.

## Pitfalls & regrets

- **A tag by absence** (`{ value } | { issues }`) works only while the success member declares `issues?: undefined`, and
  its failure test is a truthiness test: an `issues` of `[]` is truthy, so it reads as a failure with nothing to say, and
  the type does not prevent it. A literal tag leaves no such reading.
- **A failure with no problems.** Valibot types `issues` as a non-empty tuple for this reason. A plain
  `readonly Problem[]` lets a kind return `{ success: false, problems: [] }`. Hold the invariant in the code that builds a
  failure and in the tests; a non-empty tuple type is the stronger form, and building one from a filtered list needs a
  cast whose behaviour under 7.1.2 was not checked (Gaps).
- **Two names for one thing.** Zod's `data` and `error`, Valibot's `output` and `issues`, and Standard Schema's `value` and
  `issues` are three vocabularies; a form that picks `data` beside `problems` joins none of them. The form here takes
  `success` from the two libraries that agree, `value` from Standard Schema and Kotlin's `Result.success(value)`, and
  `problems` from the repository's own word.
- **Wrapper methods.** `map`, `andThen`, `unwrap` and `Ok`/`Err` constructors are Rust's `Result` carried into
  JavaScript. They need a class or a closure per value and break `deepStrictEqual` against a literal (F7), and a form
  that is plain data has no use for them. Cargo-culted here.
- **Messages as the contract.** A consumer that matches a message breaks when the words improve. Node warns of the same
  for its own messages (F4).
- **Carrying Ajv's `schemaPath` and `params` to look familiar.** A hand-written validation has no schema path to report;
  an invented one is wrong in a way no test notices.
- **Problems that stop at the first.** A validation that returns at its first problem hides the others; the contract's
  own checks (`elementProblems` and its siblings) return every problem, in document order, and the package's must.
- **Throwing for data from outside.** A document that is not what a kind expects is the common case, not the
  exceptional one. A kind's code that throws on it forces every caller into `try`/`catch` and makes a bug in the kind
  indistinguishable from bad data. A kind's code never throws for any JSON value; a throw out of it is a bug, and the
  registry does not catch it.

## Recommendation for this repo

Use `{ success: true, value } | { success: false, problems }` for what a kind's code returns, with the problems the
shape below, frozen plain values throughout. Reject Standard Schema's form (it standardises a schema object this package
does not have, and drops the tag), the thrown carrier (it needs a class and misplaces an expected failure), and Zod's
`{ success, data, error }` (its `error` is a class and its names are a third vocabulary beside Kotlin's). The
tree's validation returns the bare `readonly Problem[]`, not an outcome: it has no value to return, and an empty list is
the answer "valid".

The typedefs, in `src/elements/` or a module both Elements and Board kinds import with `@import`:

```js
/**
 * One thing wrong with a document, found by a keyword of its schema: its keyword, its place and words about it.
 * `rule` is absent.
 * @typedef {{
 *   readonly keyword: string;
 *   readonly at: string;
 *   readonly message: string;
 *   readonly rule?: never;
 * }} SchemaProblem
 */

/**
 * One thing wrong with a document, found by a rule beyond its schema, or by a kind's own rule when it reads a data
 * document: its rule id, its place and words about it. `keyword` is absent.
 * @typedef {{
 *   readonly rule: string;
 *   readonly at: string;
 *   readonly message: string;
 *   readonly keyword?: never;
 * }} RuleProblem
 */

/**
 * One thing wrong with a document. `at` is a JSON Pointer into the document the problem is about: "" for the document
 * itself. Match a problem on `keyword` or `rule` and `at`; `message` is words for a person and may change.
 * @typedef {SchemaProblem | RuleProblem} Problem
 */

/**
 * What code that makes a value from data from outside gives back: the value, or the problems that kept it from making
 * one. A failure holds at least one problem. An expected failure is returned and never thrown.
 * @template T
 * @typedef {{ readonly success: true; readonly value: T } |
 *           { readonly success: false; readonly problems: readonly Problem[] }} Outcome
 */
```

How the forms are used:

```js
const outcome = kind.makeTree(document);   // BoardKind: (document: unknown) => Outcome<Tree>; the name is the plan's
if (outcome.success) {
  render(outcome.value);                   // narrowed to Tree
} else {
  for (const problem of outcome.problems) {
    // narrowed by presence: problem.keyword !== undefined, or "keyword" in problem
  }
}
```

- **The kind's code takes `unknown`**, as Standard Schema's `validate` does, since the document is data from outside; it
  returns `Outcome<Tree>` and never throws for any JSON value. The problems of a data document are `RuleProblem`s, with
  rule ids the kind chooses, lower case with hyphens as the contract's are (`key-once`); no schema states the form of a
  board's data, so no `keyword` can name one. `at` is a JSON Pointer into the data document.
- **The tree's validation returns `readonly Problem[]`**, `SchemaProblem`s for what a reader of `board-elements/1` finds the
  schema refusing, with the keyword names of the contract's records (`const`, `required`, `type`, `pattern`,
  `discriminator`, `minimum`, `minItems`, `maxLength` and the others of `REFUSING_KEYWORDS`), and `RuleProblem`s for
  `key-once`, `key-target`, `target-kind`, `tabs-together`, `canvas-place`, `text-or-time`, `bar-bounds` and
  `subject-once`. It never throws, returns every problem, and sorts them into document order.
- **Typing the ids is an option that grows a closed set.** `keyword: "type" | "required" | ...` and `rule: "key-once" | ...`
  give an exhaustive `switch` to a consumer and break that consumer's `never` check when a rule is added. The kinds of
  board are open and their rule ids cannot be a closed union, so `rule` stays `string`; the plan may close the tree
  validation's ids in a narrower typedef if it wants the exhaustiveness.
- **Freeze** the outcome, its `problems` array and each problem: `Object.freeze` at the one place each is built. A
  failure holds at least one problem; the code that builds it throws a `TypeError` if it is given none, since that is a
  programmer error.
- **A constructor's `TypeError`** has the form of F6: `<Kind>: the "<path>" field must be of type <type>. Received
  <what>` for a missing or wrongly typed field; `<Kind>: the "<name>" field is not a field of <Kind>` for a field the kind
  does not take; `<Kind>: the argument must be of type object. Received null` for a `null`; `<Kind>: the "key" field must
  be a key (...). Received "<value>"` for a key that is no key. One private function of Elements builds the strings, so
  the 50 constructors word a refusal alike; the tests hold a constructor's refusal to its `name` and to the field in its
  `message`, as `assert.throws(fn, { name: "TypeError", message: /"text" field/ })`.
- **Mapping onto Kotlin.** `Outcome<T>` is `Result<T>`: `success: true` and `value` are `Result.success(value)`,
  `success: false` is `Result.failure(exception)` where the library's one exception type holds `problems: List<Problem>`.
  `Problem` is a sealed interface with two cases, `SchemaProblem(keyword, at, message)` and
  `RuleProblem(rule, at, message)`, one for each member. The Kotlin type of the exception is that library's call; the
  shape it must carry is the list.
- **An adapter to Standard Schema's issue** is `{ message: problem.message, path: pointerToKeys(problem.at) }`, three lines
  and a JSON Pointer split. It is a follow-up, not part of the surface: nothing consumes it today.

## Load-bearing claims

1. **Standard Schema's result form is `{ value } | { issues }` with `issues?: undefined` on the success member, and an issue
   has `message` and `path` only.** "A falsy value for `issues` indicates success." / `readonly issues?: undefined;` /
   "The path of the issue, if any." <https://github.com/standard-schema/standard-schema/blob/main/packages/spec/src/index.ts>,
   release v1.1.0, 2025-12-15. Also `/** Validates unknown input values. */` above `Props.validate` (same file).
2. **Zod's `safeParse` result is a `success`-tagged union whose failure carries a class instance.**
   `export type SafeParseSuccess<T> = { success: true; data: T; error?: never; issues?: never };`
   <https://github.com/colinhacks/zod/blob/v4.6.7/packages/zod/src/v4/core/util.ts>, v4.6.7. "The result type is a
   discriminated union, so you can handle both cases conveniently." <https://zod.dev/basics>, read 2026-12-22.
3. **Valibot's `safeParse` result has `success` and a non-empty `issues` tuple on failure.**
   `readonly issues: [InferIssue<TSchema>, ...InferIssue<TSchema>[]];`
   <https://github.com/open-circle/valibot/blob/v1.6.0/library/src/methods/safeParse/types.ts>, v1.6.0. "The returned value
   then contains the `.success` property, which is `true` if the input is valid or `false` otherwise."
   <https://valibot.dev/guides/parse-data/>, read 2026-12-22.
4. **ArkType returns the value or an `ArkErrors` instance.** "Each problem is in `out.issues`, with its `path`, `code` and
   `message`". <https://arktype.io/docs/intro/your-first-type>, read 2026-12-22 (ArkType 3.0.0, 2026-12-02). Only the page's
   own wording was available; see Gaps.
5. **Ajv's error object and validate function.** `keyword: K`, `instancePath: string`, `schemaPath: string`, `params: P`,
   `message?: string`, and `errors?: null | ErrorObject[]`.
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/lib/types/index.ts>, v8.20.0. `instancePath` is a "JSON Pointer to the
   location in the data instance." <https://ajv.js.org/api.html#error-objects>, read 2026-12-22.
6. **JSON Schema 2020-12's output units.** "Each sub-result SHOULD contain the information contained within this section at
   a minimum." / "The location of the JSON value within the instance being validated." / "The error or annotation that is
   produced by the validation." <https://json-schema.org/draft/2020-12/json-schema-core>, Section 12.3, read 2026-12-22.
   "The "Basic" structure is a flat list of output units." (Section 12.4.2, same page.)
7. **Kotlin's `Result`.** "A discriminated union that encapsulates a successful outcome with a value of type T or a failure
   with an arbitrary Throwable exception." <https://kotlinlang.org/api/core/kotlin-stdlib/kotlin/-result/>, read
   2026-12-22; members `isSuccess`, `getOrNull()`, `exceptionOrNull()`, `fold` ("Since Kotlin 1.3").
8. **The organization's rule.** "An expected failure returns a `Result`; a programmer error throws." and "Never throw a raw
   exception for an expected failure."
   <https://github.com/SpartanLaboratories/.github/blob/main/design/error-handling/README.md>, `main`, read 2026-12-22.
9. **TypeScript narrows a union on a common literal-typed property, and `exactOptionalPropertyTypes` forbids an explicit
   `undefined` in an optional property.** "When every type in a union contains a common property with literal types,
   TypeScript considers that to be a _discriminated union_, and can narrow out the members of the union."
   <https://www.typescriptlang.org/docs/handbook/2/narrowing.html>. "`colorThemeOverride: undefined` is not the same as
   `colorThemeOverride` not being defined." <https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html>. Both
   read 2026-12-22.
10. **The 7.1.2 compiler gives a `@typedef` the `@template` tags of its comment.** `tsc/internal/parser/reparser.go` at tag
    `v7.1.2`, in the case for `ast.KindJSDocTypedefTag`:
    `typeAlias.AsTypeAliasDeclaration().TypeParameters = p.gatherTypeParameters(jsDoc, true /*typedefOrCallback*/)`.
    <https://github.com/microsoft/TypeScript/blob/v7.1.2/tsc/internal/parser/reparser.go>.
11. **Node words an invalid argument as a `TypeError` that names the argument or property and what was received.**
    `msg += \`. Received ${determineSpecificType(actual)}\`;` and `const type = StringPrototypeIncludes(name, '.') ? 'property'
    : 'argument';` (`ERR_INVALID_ARG_TYPE`, `ERR_INVALID_ARG_VALUE`), and `if (inspected.length > 128) { inspected =
    \`${StringPrototypeSlice(inspected, 0, 128)}...\`; }`. <https://github.com/nodejs/node/blob/v22.12.0/lib/internal/errors.js>,
    tag `v22.12.0`. "An argument of the wrong type was passed to a Node.js API."
    <https://github.com/nodejs/node/blob/v22.12.0/doc/api/errors.md>.
12. **Node documents that a code is stable and a message is not.** "`error.code` is the most stable way to identify an error."
    and "The `error.message` property of errors raised by Node.js may be changed in any versions."
    <https://nodejs.org/docs/latest-v22.x/api/errors.html>, read 2026-12-22.
13. **`deepStrictEqual` compares prototypes.** "[`[[Prototype]]`][prototype-spec] of objects are compared using the [`===`
    operator]". <https://github.com/nodejs/node/blob/v22.12.0/doc/api/assert.md>, tag `v22.12.0`.
14. **`vfile-message`'s fields.** `reason` ("reason for message"), `ruleId` ("`string` or `undefined`, example: `'my-rule'`"),
    `place`, `fatal`, `cause`; `VFile#fail(reason[, options])` adds the message to `messages` and throws.
    <https://github.com/vfile/vfile-message/blob/main/readme.md>, <https://github.com/vfile/vfile/blob/main/readme.md>
    (`vfile-message` 4.0.4), read 2026-12-22.
15. **Adaptive Cards' `validateProperties`.** `export class ValidationResults {` ... `readonly validationEvents:
    IValidationEvent[] = [];` ... `addFailure(cardObject: CardObject, event: Enums.ValidationEvent, message: string) {` ...
    `validateProperties(): ValidationResults {`.
    <https://github.com/microsoft/AdaptiveCards/blob/main/source/nodejs/adaptivecards/src/card-object.ts>, package
    `adaptivecards` 3.0.6, read 2026-12-22.
16. **`AggregateError`.** "The **`AggregateError`** object represents an error when several errors need to be wrapped in a
    single error." <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError>, read
    2026-12-22.

## Gaps

- **TypeScript 7.1.2 was not run.** Installing it was out of bounds. That narrowing by `success`, by `"keyword" in problem` and
  by `problem.keyword !== undefined` works, and that a `@template` `@typedef` of a union is accepted, follows from the
  language's rules and the compiler's source (claims 9 and 10) and from the earlier finding that object and union typedefs
  are TypeScript syntax in 7.x. The first `npm run typecheck` of a file that holds these typedefs, with one use of each
  narrowing, settles it. Whether a non-empty tuple can be built from a filtered list without a cast that 7.1.2 honours
  was not checked; the recommendation does not depend on it.
- **ArkType and Vega-Lite.** ArkType's result form rests on its documentation page's wording; the source of `ArkErrors`
  was only searched, not read through, so its `instanceof` form is stated at documentation level. Vega-Lite's reporting
  rests on its logger module; no source of its own states that `compile` throws on an invalid specification, and none is
  claimed.
- **`success` against `ok`.** Both are defensible: `success` has the lexical match with Zod, Valibot and Kotlin's
  `Result.success`; `ok` is shorter and is the name of `Response.ok` and `assert.ok`. No source ranks them. The form is
  otherwise identical, so the choice does not change any other part of this answer.
- **How Kotlin will carry the problems.** The Kotlin library's exception type, its name and whether it extends
  `Exception`, belong to its own design and were not researched. The recommendation states only the payload it must carry.
- **Whether the tree validation's ids are a closed union** is a trade-off left to the plan (exhaustive `switch` for a
  consumer against a break when a rule is added); no source settles it.
- **Whether a failure's list is typed non-empty.** Valibot does; no JavaScript convention requires it; the recommendation
  holds the invariant in code and tests.
- **Where the typedefs live** (which module) and the name of the kind's function are the plan's, not researched.
