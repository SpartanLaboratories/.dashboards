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
