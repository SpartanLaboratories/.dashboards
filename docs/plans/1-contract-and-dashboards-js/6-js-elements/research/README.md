# Research: elements and the board-kind registry, in JavaScript

Research for [`SpartanLaboratories/.dashboards#6`](https://github.com/SpartanLaboratories/.dashboards/issues/6),
"Elements and the board-kind registry, in JavaScript": unit 3, `js-elements`, of the repository's
[systems design](../../architecture.md#11-decomposition). Each question below bears on one decision of the unit's
implementation plan, and its findings file holds the answer with its sources. What the unit owns is the design's
[§6.2](../../architecture.md#62-module-1-dashboards-js), the Elements and Board kinds systems; the tier of each surface
is [§9](../../architecture.md#9-extension-and-stability).

## Questions

### 1. The names Windows reserves, and the key rule

Does Microsoft's documentation of the file names Windows reserves list `COM0` and `LPT0`, so that the key rule of
`contract/README.md` and the `documentKey` pattern of `board-elements/1` and `board-index/1` must refuse them too?

**Options worth comparing.**

- The documentation lists them. Then the key rule, the pattern of both schemas' `documentKey` (`com[0-9]` and
  `lpt[0-9]` in place of `com[1-9]` and `lpt[1-9]`) and a refused key for each change together, in this unit's change.
- It does not list them. Then the rule and both patterns stay as they are.

**What an answer must meet.**

- The source is Microsoft's own documentation of Win32 file naming, "Naming Files, Paths, and Namespaces" on
  learn.microsoft.com, read as it stands now, with the date it gives; and any other page of Microsoft's that states the
  reserved device names otherwise.
- A key is lower case ASCII, so the superscript digits the page lists (`COM¹` and the others) cannot stand in one. The
  key rule today puts a `!` before a repository's name whose part before its first dot is `con`, `prn`, `aux`, `nul`,
  `com1` to `com9` or `lpt1` to `lpt9`, and refuses such a part anywhere else in a key
  ([`contract/README.md`](../../../../../contract/README.md#the-documents-under-one-address)).
- The contract's own reading of the page, dated 2026-12-20, found no `COM0` and no `LPT0` on it
  ([`5-contract/plan.md`, Current state](../../5-contract/plan.md#current-state)).

**Evidence that would settle it.** The page's text on reserved names, verbatim, with its date; whether `COM0` or `LPT0`
appears anywhere on it, and in what sense; what other Microsoft documentation of the device names (the `CreateFile`
reference, the device namespace) says of them.

**Findings:** [`windows-reserved-names.md`](windows-reserved-names.md).

### 2. A stamp that names an instant, stated as a pattern

How should the pattern of `board-elements/1`'s stamp be written so that it accepts exactly the whole-second UTC times
that name an instant, and so that a JSON Schema validator, the JavaScript reader and a Kotlin reader on the `jvm` and
`wasmJs` targets accept and refuse the same strings?

**Options worth comparing.**

- One regular expression whose day of the month depends on the month, with a branch for 29 February of a leap year, the
  leap years told by the last two digits of the year and, for a century, by its first two.
- The same calendar written another way, such as a branch per month length, or the leap years listed by another
  grouping of the digits, where one is shorter or easier to read and refuses and accepts the same strings.
- For comparison only: ranges in the pattern, and the day of the month checked in code. It does not meet the first
  requirement below.

**What an answer must meet.**

- The stamp's form is stated by the schema alone, so that every validator of the schema refuses what the readers refuse.
- A stamp is `YYYY-MM-DDTHH:MM:SSZ`: a capital `T`, a capital `Z`, whole seconds and no offset. The pattern today,
  `^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$`, holds the form alone, and Text's `time` is the one field
  that takes a stamp.
- The new pattern refuses a month outside `01` to `12`, a day its month does not have (29 February of a common year
  among them), an hour outside `00` to `23`, and a minute or a second outside `00` to `59`:
  `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z` among the refused. It accepts every other
  stamp of the form, 29 February of every leap year included.
- It holds no leap second: the contract's times are UTC as a clock reads it, and JavaScript's `Date` represents none.
- The years run from `0000` to `9999`. Whether `0000` is a leap year is read from the calendar the stamps are in, as
  ISO 8601, ECMA-262's date algorithms and `java.time` count it.
- A schema's `pattern` is an ECMA-262 regular expression. The contract's tests compile it with Ajv 8.20.0 (`Ajv2020`,
  `strict: true`); the JavaScript reader applies the same expression with `RegExp`; the Kotlin reader of a later unit
  applies it with Kotlin's `Regex` on the JVM and on `wasmJs`. The expression uses only syntax all of these read alike,
  with and without the `u` flag.

**Evidence that would settle it.** ISO 8601 and RFC 3339 on the calendar and its leap years (RFC 3339's Appendix C), and
on an hour of 24 and a second of 60; ECMA-262's `DaysInYear` and its date-time string format; `java.time`'s
`IsoChronology.isLeapYear` and how `OffsetDateTime.parse` and `Instant.parse` read the three stamps above; the syntax of
regular expressions in ECMA-262, `java.util.regex` and Kotlin/Wasm's `Regex`; a check run on this machine of the
recommended pattern against every date from `0000-01-01` to `9999-12-31` and the edge times of a day, compared with a
calendar computed apart from it.

**Findings:** [`calendar-stamp-pattern.md`](calendar-stamp-pattern.md).

### 3. A value or its problems, in JavaScript

How should the package return what its code makes from data from outside, or the problems that kept it from making it,
and how should one problem be shaped, so that the form reads as JavaScript to a consumer, narrows as a union under the
package's type check, and maps one to one onto the Kotlin library's `Result`?

**Options worth comparing.**

- For the outcome: `{ value } | { issues }`, as the Standard Schema specification shapes a validation's result;
  `{ ok: true, value } | { ok: false, problems }`; `{ success: true, data } | { success: false, error }`, as Zod's
  `safeParse` and the libraries like it do; or an error thrown that carries the problems.
- For a problem: the contract's records (`keyword` or `rule`, `at` as a JSON Pointer, and words about it); Ajv's error
  object (`instancePath`, `keyword`, `params`, `message`); the output units of JSON Schema 2020-12 (`instanceLocation`,
  `keywordLocation`, `error`); Standard Schema's issue (`message`, `path`).

**What an answer must meet.**

- The validation of a `board-elements/1` tree returns a list of problems, empty when the tree is valid. Each problem
  names the schema keyword or the rule beyond the schema that the tree breaks, and its place as a JSON Pointer, as the
  records of the contract's invalid documents name them (`{file, keyword | rule, at, about}` in
  [`invalid.json`](../../../../../contract/fixtures/board-elements/invalid.json)), so that a test holds each problem to
  its record.
- A kind of board is open: an interface, with the shipped definitions as its implementations. A kind holds its id, the
  schema names of its data documents and the code that makes its tree; that code takes a data document and gives a
  tree, or the problems of the data it cannot read.
- An expected failure is returned, and a programmer error throws
  ([error handling](https://github.com/SpartanLaboratories/.github/blob/main/design/error-handling/README.md)). An
  element built with an argument that breaks its kind's form is a programmer error: its constructor throws a
  `TypeError` that names the field.
- Values are plain and immutable, with no class. The package has no dependency at run time. Its types are JSDoc,
  checked by TypeScript 7.1.2 with `strict` and `exactOptionalPropertyTypes`, so the outcome is a union that narrows on
  one property.
- The Kotlin library's decoding returns Kotlin's `Result`; a form that a reader of both languages maps one to one is
  preferred.

**Evidence that would settle it.** The Standard Schema specification and the libraries that implement it; the result
forms of Zod, Valibot and ArkType; Ajv's error objects; the output formats of JSON Schema 2020-12; how such unions narrow
in JSDoc under TypeScript; how libraries that build and check trees of plain values in JavaScript report what is wrong
(the unist utilities, Vega-Lite, Adaptive Cards' JavaScript SDK).

**Findings:** [`value-or-problems.md`](value-or-problems.md).

### Answered by earlier research

- **The JSDoc form of the element values.** A union of `Readonly` object types told apart by `kind`, `Object.freeze` in
  the constructor of each kind, `@import` across modules, and what `exactOptionalPropertyTypes` does to an optional
  field: [`4-repository-foundation/research/jsdoc-type-check.md`](../../4-repository-foundation/research/jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it),
  current for TypeScript 7.1.2, the release the package pins.
- **What Ajv reports for an element of a kind outside the union.** One `discriminator` error at the element, its
  `params.error` `"mapping"`, the branch of no kind evaluated, so that a key that is missing, no string or holds white
  space adds no error of its own; and for a missing `kind`, a `discriminator` error, `"tag"`, beside the union's
  `required`: [`5-contract/research/element-json-form.md`](../../5-contract/research/element-json-form.md) and the
  runs in [`5-contract/research/README.md`](../../5-contract/research/README.md#verification), for Ajv 8.20.0, the
  release the package pins. An entry of another kind in the top level's `tabs` or `legends` meets the `const` of a
  Tab's or a Legend's `kind`, as the record of `tabs-hold-a-card.json` shows.

## Verification

Each load-bearing claim at the end of the three findings files was read again at its source on 2026-12-22, and so was
the one claim the summary adds to them, the last row below.

| Claims | Standing |
|---|---|
| [`windows-reserved-names.md`](windows-reserved-names.md#7-load-bearing-claims), 1 to 9 | hold |
| [`windows-reserved-names.md`](windows-reserved-names.md#7-load-bearing-claims), 10 | fails for `LPT0` |
| [`calendar-stamp-pattern.md`](calendar-stamp-pattern.md#7-load-bearing-claims), 1 to 14 | hold |
| [`value-or-problems.md`](value-or-problems.md#load-bearing-claims), 1 and 3 to 16 | hold |
| [`value-or-problems.md`](value-or-problems.md#load-bearing-claims), 2 | fails as quoted; its substance holds |
| The JSON Schema test suite's case of ECMA-262's `$` | holds |

- **Git for Windows also refuses `LPT0`.** At `v2.47.0.windows.1`, the `COM` branch of `compat/mingw.c` refuses `1` to
  `9` only, as quoted, but its `LPT` branch tests `isdigit`, so `LPT0` is refused; neither branch refuses the
  superscript digits, and `main` has the same checks. Git for Windows agrees with Go and CPython on `COM0` alone. The
  answer to question 1 rests on Microsoft's documentation, not on it.
- **Zod 4.6.7's success member has no `issues?: never`.** At `v4.6.7`, `packages/zod/src/v4/core/util.ts` holds
  `export type SafeParseSuccess<T> = { success: true; data: T; error?: never };`. The quoted form with
  `issues?: never` is on `main` only, unreleased. Zod's result is still a union tagged by `success` whose failure
  carries a `ZodError` instance, which is all the findings take from it.
- **`ajv-formats`' `fast` date-time holds the shape alone**; only its `full` mode checks the calendar, in code
  (`calendar-stamp-pattern.md`, claim 13, which holds).
- **The JSON Schema test suite holds a validator to ECMA-262's `$`.** Its optional case "ECMA 262 regex $ does not match
  trailing newline", in
  [`validation/tests/optional/ecmascript-regex.json`](https://github.com/json-schema-org/JSON-Schema-Test-Suite/blob/main/validation/tests/optional/ecmascript-regex.json)
  on `main` (last changed 2026-12-10), has the schema `{"type": "string", "pattern": "^abc$"}` and gives `"abc\n"` as
  invalid, in a test named "matches in Python, but not in ECMA 262".

The findings' statements about this repository hold against it: the key rule's list in `contract/README.md`, the record
of `stamp-with-milliseconds.json`, the pattern lists of `schema.test.js`, and the test support's `Problem`,
`elementProblems`, `indexProblems`, `tokenProblems` and `inDocumentOrder`. One needs correcting: an element's key has no
length limit. `$defs/elementKey` is a string of one character or more, none of them white space; the limit of 160
characters is `$defs/documentKey`'s. The words of a constructor that refuses a key name the first, not the second.

## Summary

### The names Windows reserves

Microsoft's "Naming Files, Paths, and Namespaces" lists, as names a file may not take, `CON`, `PRN`, `AUX`, `NUL`,
`COM1` to `COM9`, `LPT1` to `LPT9` and the forms with a superscript digit, and neither `COM0` nor `LPT0`. The date it
shows is 2024-08-28; its text last changed on 2025-04-11, when the two names, put in by an outside contribution on
2022-11-23, were taken out as incorrectly listed. The one `COM0` left on the page is an example of a device link in the
NT namespace, and no other Microsoft page lists either name ([findings](windows-reserved-names.md)).

**The key rule, both `documentKey` patterns and the refused keys stay as they are.** Go and CPython refuse the same
names the rule does. Git for Windows refuses `LPT0` too, by a check of its own that is wider than Windows': the
contract's address is a folder, a static host or a server, which Windows' names govern, and only a set of boards
committed to a repository and checked out by Git for Windows would meet the wider check, for a key that holds a segment
`lpt0`.

### The stamp's pattern

**The pattern states the calendar by month length, with 29 February in a branch of its own, and ends in `$`:**

```json
"pattern": "^(?:[0-9]{4}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1[0-9]|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29)T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z$"
```

- **The calendar.** The leap years are those divisible by 4 that are not centuries, and the centuries divisible by 400,
  so year 0000 is one: RFC 3339's Appendix C, ECMA-262 and `java.time` count it so, and ISO 8601 numbers it 1 BC
  ([F1](calendar-stamp-pattern.md#f1-the-calendar-and-the-leap-years-established-consensus)). The standards differ on
  an hour of 24 (ISO 8601 and ECMA-262 allow it, RFC 3339 does not) and a second of 60 (RFC 3339 allows it, ECMA-262
  represents none); the stamp refuses both, as a UTC clock reading that every reader represents alike
  ([F2](calendar-stamp-pattern.md#f2-hour-24-and-second-60-established-consensus-refused-here-the-standards-differ-among-themselves)).
- **It is right for every date.** With the end anchor `(?![\s\S])` in place of `$`, the pattern was run with and without
  the `u` flag against a calendar computed apart from it, over all 100,000,000 strings of years 0000 to 9999, months 00
  to 99 and days 00 to 99, and every hour, minute and second from 00 to 99 on four dates, and on the JVM against
  `LocalDate.of`: it accepts the 3,652,425 days from 0000-01-01 to 9999-12-31 and nothing else
  ([bottom line](calendar-stamp-pattern.md#2-bottom-line)). With `$`, run on Node v24.19.0 with and without `u`, it
  accepts the same days among the years 0000 to 9999, months 00 to 13 and days 00 to 32; of every hour, minute and
  second from 00 to 99 on 2024-02-29, exactly those a day's clock shows; and no stamp followed by `\n`, `\r\n`, `\r`,
  U+0085, U+2028, U+2029, a space or other text.
- **It ends in `$`, as every other pattern of the contract does.** A schema's pattern is ECMA-262, where `$` without
  the `m` flag is the end of the input, and the JSON Schema test suite holds a validator to that (Verification, above).
  `java.util.regex` and Kotlin/Wasm's engine also match `$` before a final line terminator
  ([F4](calendar-stamp-pattern.md#f4-how-regular-expressions-read-the-pattern-mixed-consensus-on-the-syntax-a-real-divergence-on-)),
  and that bears on the contract's nine other patterns anchored by `$` (`elementKey`, `documentKey`, a link's `href`,
  a file's `path`, `board-index/1`'s `owner`, `name` and `revision`, the tokens' `colour`) exactly as on the stamp's.
  It is met once, where a Kotlin reader applies a pattern of the contract, and not by an anchor that the stamp alone
  would carry and that leaves the other nine as they are. The stamp's refused values hold a stamp followed by a line
  feed, so a reader that matches `$` otherwise fails them.
- **The patterns that do not fit.** The second candidate of the findings, a negative lookahead for the days a month
  lacks, accepts and refuses the same strings in eight characters fewer, and states the calendar as exceptions to the
  form, which reads less plainly in a schema than month lengths. Ranges in the pattern with the day checked in code
  leave the calendar outside the schema, so that a validator of the schema alone accepts `2026-02-30T14:07:00Z`.
- **Every reader reads it alike.** Ajv 8.20.0 compiles a pattern with the `u` flag by default, and the pattern holds no
  syntax that `u` reads otherwise. Kotlin/Wasm's `Regex` is not JavaScript's `RegExp` but a Kotlin port of
  `java.util.regex`'s dialect shared with Kotlin/Native; it reads the pattern's syntax as the JVM does, which its source
  establishes and a Kotlin reader's tests on both targets confirm.
- **No reader parses a stamp to check it.** JavaScript's `Date` rolls `2026-02-30T14:07:00Z` into March and reads
  `2026-12-20T24:00:00Z` as the next midnight; `java.time`'s `Instant.parse` refuses the first and reads the other two,
  `2026-12-31T23:59:60Z` as 23:59:59; `OffsetDateTime.parse` refuses all three
  ([F3](calendar-stamp-pattern.md#f3-what-the-readers-date-code-does-with-the-three-stamps-observed-2026-12-22)). The
  pattern refuses all three, so the same document no longer reads as two times.
- **The values that show it** are the findings' accepted and refused lists, each refused value breaking one branch of
  the pattern, and invalid documents for a day its month lacks, 29 February of a century not divisible by 400, an hour of
  24 and a second of 60 ([section 6](calendar-stamp-pattern.md#6-recommendation-for-this-repository)).

### A value or its problems

**What a kind's code returns is `{ success: true, value } | { success: false, problems }`, and one problem is
`{ keyword, at, message }` or `{ rule, at, message }`**, all of them frozen plain objects
([findings](value-or-problems.md#recommendation-for-this-repo)).

- **The outcome.** A union tagged by a literal `success` narrows with an ordinary `if`, holds no optional property for
  `exactOptionalPropertyTypes` to read, and is the tag Zod and Valibot share; `value` is Kotlin's `Result.success(value)`
  and `problems` what the Kotlin library's failure carries, since Kotlin's `Result` holds a `Throwable` and no typed
  failure. `ok` would serve as well, and no source ranks the two; `success` is the word of Kotlin's `Result`
  (`isSuccess`, `Result.success`) and of the two libraries. A failure holds one problem or more, held by the code that
  builds it and by its tests.
- **A problem.** `keyword` or `rule`, never both, the other declared `?: never` so that none is written as `undefined`;
  `at`, a JSON Pointer, `""` for the document; `message`, words for a person. These are the records' own names:
  `keyword` is Ajv's `keyword`, and `at` holds what Ajv's `instancePath` and JSON Schema 2020-12's `instanceLocation`
  hold. `about` describes a fixture document, not a problem, so it is not a field of one. A test and a consumer match a
  problem by `keyword` or `rule` and `at`, never by `message`.
- **The ids are strings.** A kind's code names the rules of its own data, so `rule` cannot be a closed set. The tree's
  validation is a stable surface while the contract it reads adds a rule within its major; a closed union of its ids
  would make each added rule a break of a consumer's exhaustive check, so its ids are listed in its documentation, not
  in its type.
- **The validation** returns `readonly Problem[]`, every problem, in the order of their places in the document, empty
  for a valid tree; it never throws. **A kind's code** takes `unknown`, since its document is data from outside, and
  returns its outcome for every JSON value; a throw out of it is a bug, which the registry does not catch.
- **A constructor's `TypeError`** follows the wording of Node's `ERR_INVALID_ARG_TYPE`, with the constructor's name first
  and the field named as a JavaScript path, as in `Card: the "text" field must be of type string. Received undefined`.
  It names the first field it refuses and renders what it received as Node does
  ([F6](value-or-problems.md#f6-how-mature-javascript-apis-word-a-typeerror-for-a-bad-argument)).
- **The forms that do not fit.** Standard Schema's `{ value } | { issues }` standardises the result of a schema object's
  `~standard.validate`, which the package does not publish, has no tag, and gives an issue no place for a keyword or a
  rule. A thrown error carrying the problems needs a class and puts an expected failure on the path kept for programmer
  errors. Zod's `{ success, data, error }` carries a class instance and a third vocabulary beside the records' and
  Kotlin's. `Ok` and `Err` wrappers with methods need a class or a closure per value and do not compare as data.
- **Not run.** TypeScript 7.1.2 was not run on these forms. That a union narrows on `success` and on `keyword`, and that
  a `@template` applies to a `@typedef`, rest on the language's rules and the 7.1.2 compiler's source; the first type
  check of the package's typedefs settles them.
