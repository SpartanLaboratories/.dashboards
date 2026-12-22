# A stamp that names an instant, stated as a pattern

Findings for question 2 of the [research plan](README.md#2-a-stamp-that-names-an-instant-stated-as-a-pattern) of
[`SpartanLaboratories/.dashboards#6`](https://github.com/SpartanLaboratories/.dashboards/issues/6). Checks run
2026-12-22 on this machine: Node v24.19.0, JDK 23.0.2 (`jshell`), Ajv 8.20.0 read at its tag, Kotlin read at v2.2.0
and v2.5.0.

## 1. Question

How should the pattern of `board-elements/1`'s `$defs/stamp` be written so that it accepts exactly the whole-second UTC
stamps `YYYY-MM-DDTHH:MM:SSZ` that name an instant, and a JSON Schema validator, the JavaScript reader (`RegExp`) and a
Kotlin reader on the `jvm` and `wasmJs` targets (`Regex`) accept and refuse the same strings?

An answer must meet these requirements.

- The calendar is stated by the schema's `pattern` alone.
- The form stays a capital `T`, a capital `Z`, whole seconds and no offset. The pattern refuses a month outside 01-12, a
  day its month does not have (29 February of a common year among them), an hour outside 00-23 and a minute or second
  outside 00-59, and accepts every other stamp of the form, 29 February of every leap year included. No leap second.
- Years run 0000-9999, with 0000 counted as the calendar counts it.
- The syntax reads alike in ECMA-262 with and without `u`, in `java.util.regex` and in Kotlin/Wasm's `Regex`.

## 2. Bottom line

- **Year 0000 is a leap year** in every calendar the stamp is read in: ISO 8601's proleptic Gregorian calendar (year
  0000 is 1 BC), ECMA-262 (`Date` takes 29 February 0000), RFC 3339 Appendix C's `leap_year(0)` and `java.time`'s
  `IsoChronology.isLeapYear(0)` all say so, because 0 is divisible by 400. The pattern lists it.
- **Recommended pattern**, 248 characters, a positive calendar by month length, a leap-day branch told by the last two
  digits and, for a century, by its first two, and an end anchor that every engine reads alike:

  ```json
  "pattern": "^(?:[0-9]{4}-(?:(?:0[1-9]|1[0-2])-(?:0[1-9]|1[0-9]|2[0-8])|(?:0[13-9]|1[0-2])-(?:29|30)|(?:0[13578]|1[02])-31)|(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29)T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z(?![\\s\\S])"
  ```

  Checked on this machine against all 100,000,000 strings `YYYY-MM-DD` with year 0000-9999, month 00-99 and day 00-99
  at 12:34:56 (3,652,425 accepted, which is the number of days from 0000-01-01 to 9999-12-31, 10,000 x 365 + 2,425 leap
  days), and all 16,000,000 hour/minute/second triples 00-99 on four dates, with and without `u`: no mismatch with a
  calendar computed apart from the pattern. The same pattern ran on `java.util.regex` over 4,620,000 year/month/day
  strings against `LocalDate.of`: no mismatch.
- **Second candidate**, 240 characters, written as "the form, except": a leap day, or any day that is not 29 or 30
  February, 31 February or the 31st of a 30-day month. It accepts and refuses the same strings (same exhaustive checks)
  and is shorter by eight characters, at the price of a negative lookahead in the middle of the pattern:

  ```json
  "pattern": "^(?:(?:[0-9]{2}(?:0[48]|[2468][048]|[13579][26])|(?:[02468][048]|[13579][26])00)-02-29|(?![0-9]{4}-(?:02-(?:29|3)|(?:0[469]|11)-31))[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01]))T(?:[01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]Z(?![\\s\\S])"
  ```
- **The end anchor `$` does not read alike.** In ECMA-262 without the `m` flag `$` is the end of the input; in
  `java.util.regex` and in Kotlin/Wasm's engine it also matches before a final line terminator, so
  `2026-12-20T14:07:00Z` followed by `\n`, `\r\n`, `\r`, U+0085, U+2028 or U+2029 is accepted by `Regex.containsMatchIn`
  on the JVM and refused by `RegExp`. `(?![\s\S])` (nothing follows) is the same thing in every engine, costs nine
  characters and keeps the calendar in the pattern whichever Kotlin call a reader or a validator makes. With a plain
  `$` the pattern is 239 characters and the Kotlin reader must match the whole input (`Regex.matches`).
- **Ajv 8.20.0 compiles `pattern` with the `u` flag by default** (`unicodeRegExp` is `true`), so the contract's tests
  compile this pattern as `new RegExp(pattern, "u")`. The pattern holds no escape other than `\s` and `\S`, which `u`
  accepts, and no lone brace or `\-`, which `u` rejects.
- **Kotlin/Wasm's `Regex` is not JavaScript's `RegExp`.** `wasmJs` shares the Kotlin implementation of the
  `java.util.regex` dialect that Kotlin/Native uses (source set `nativeWasmMain`); the JVM target uses
  `java.util.regex` itself. Both dialects read the pattern's syntax (character classes of ranges, `(?:`, `(?!`, `{4}`,
  `|`, `^`) as ECMA-262 does. That the Wasm engine reads it so is established by source only (see Gaps).
- **What the three stamps do in the readers' own date code** (observed): `Date` rolls `2026-02-30` into March and reads
  hour 24 as the next midnight, and refuses second 60; `Instant.parse` refuses the first, and reads the other two as
  `2026-12-21T00:00:00Z` and `2026-12-31T23:59:59Z`; `OffsetDateTime.parse` refuses all three. The pattern refuses all
  three, so no reader meets them.

## 3. Findings

### F1. The calendar and the leap years (established consensus)

- RFC 3339 profiles ISO 8601 on the Gregorian calendar and assumes years "between 0000AD and 9999AD"; its ABNF has
  `date-fullyear = 4DIGIT`, `date-mday ... ; 01-28, 01-29, 01-30, 01-31 based on month/year`, `time-hour ... ; 00-23`,
  `time-minute ... ; 00-59`. Its Appendix C gives the rule as
  `return (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0));`. RFC 3339 (July 2002), sections 1, 5.6 and 5.7,
  Appendix C: <https://www.rfc-editor.org/rfc/rfc3339.txt>.
- ECMA-262 (the living specification, titled ECMAScript 2027) counts the same way: "In the proleptic Gregorian calendar,
  leap years are precisely those which are both divisible by 4 and either divisible by 400 or not divisible by 100."
  <https://tc39.es/ecma262/multipage/numbers-and-dates.html>, read 2026-12-22. The current text states the rule in a
  note rather than as a named `DaysInYear` operation; the rule is the same one. Observed in Node v24.19.0: for every
  year 0-9999, `setUTCFullYear(y, 1, 29)` stays on 29 February exactly when the rule holds, and the number of days from
  1 January of `y` to 1 January of `y + 1` is 366 exactly then, including `y = 0`.
- `java.time`: `IsoChronology.isLeapYear` "applies the current rules for leap years across the whole time-line ... years
  divisible by 100, are not leap years, with the exception of years divisible by 400 which are ... The calculation is
  proleptic". Observed on JDK 23.0.2: `isLeapYear(0)` is `true`, `isLeapYear(1900)` is `false`, `isLeapYear(2000)` is
  `true`. <https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/time/chrono/IsoChronology.html>.
- ISO 8601 counts year 0000 as 1 BC in astronomical numbering ("year 0000 being equal to 1 BC and all others AD").
  The standard itself is paywalled; this is its reading as summarised on
  <https://en.wikipedia.org/wiki/ISO_8601> (a secondary source, read 2026-12-22). The three other sources agree.

So the leap years of 0000-9999 are the years divisible by 4 that are not centuries, and the centuries divisible by 400:
2,500 - 100 + 25 = 2,425 of them, 0000 among them.

### F2. Hour 24 and second 60 (established consensus: refused here; the standards differ among themselves)

- RFC 3339: "Although ISO 8601 permits the hour to be "24", this profile of ISO 8601 only allows values between "00" and
  "23" for the hour in order to reduce confusion." Its `time-second` may be 60 "at the end of months in which a leap
  second occurs", with the ABNF comment `00-58, 00-59, 00-60 based on leap second rules`.
- ECMA-262's date-time string format allows hour `00` to `24` ("the two notations 00:00 and 24:00 are available to
  distinguish the two midnights"), takes minute and second `00` to `59`, and says "A string containing out-of-bounds or
  nonconforming elements is not a valid instance of this format." It also says "Time values do not account for UTC leap
  seconds".
- ISO 8601-1:2019 removed `24:00:00` and its 2022 amendment brought it back (secondary source above).

A stamp of hour 24 or second 60 is therefore valid in one standard or another, and the readers' date code reads it
two ways (F3). The contract refuses both: the hour as RFC 3339's profile does, the second where RFC 3339 would allow it,
because a stamp is a UTC clock reading and JavaScript's `Date` represents no leap second.

### F3. What the readers' date code does with the three stamps (observed, 2026-12-22)

| Stamp | Node `new Date(s)` | `Instant.parse` (JDK 23.0.2) | `OffsetDateTime.parse` (JDK 23.0.2) |
|---|---|---|---|
| `2026-02-30T14:07:00Z` | `2026-03-02T14:07:00.000Z` | refused | refused: `Invalid date 'FEBRUARY 30'` |
| `2026-12-20T24:00:00Z` | `2026-12-21T00:00:00.000Z` | `2026-12-21T00:00:00Z` | refused: `HourOfDay (valid values 0 - 23): 24` |
| `2026-12-31T23:59:60Z` | `Invalid Date` | `2026-12-31T23:59:59Z` | refused: `SecondOfMinute (valid values 0 - 59): 60` |

`Instant.parse` smooths a leap second by design: `DateTimeFormatter.parsedLeapSecond()` says "If the time '23:59:60'
is received, then a simple conversion is applied, replacing the second-of-minute of 60 with 59", and its parse of hour
24 rolls to the next day. The contract's account of this gap says `Instant.parse` refuses the first stamp and
`OffsetDateTime.parse` all three; on JDK 23.0.2 `Instant.parse` refuses the first only. This changes no recommendation:
the pattern refuses all three, so one document no longer reads as two times.

### F4. How regular expressions read the pattern (mixed: consensus on the syntax, a real divergence on `$`)

- **JSON Schema** says a `pattern` "SHOULD be a valid regular expression, according to the ECMA-262 regular expression
  dialect" and that "regular expressions are not implicitly anchored" (2020-12, 6.3.3).
  <https://json-schema.org/draft/2020-12/json-schema-validation#name-pattern>. A validator searches, so the pattern
  anchors itself.
- **Ajv 8.20.0** (`lib/vocabularies/validation/pattern.ts`, `usePattern` in `lib/vocabularies/code.ts`, and
  `lib/core.ts` at tag `v8.20.0`): `const u = it.opts.unicodeRegExp ? "u" : ""`, defaulted by `unicodeRegExp: o.unicodeRegExp
  ?? true`, and the check is `regExp.test(data)` with `regExp = new RegExp(pattern, u)`. Its options document says "By
  default Ajv uses unicode flag "u" with "pattern" and "patternProperties", as per JSON Schema spec." Every character
  of the recommended pattern is valid under `u`; the checks above were run with and without it.
- **`java.util.regex`** (JDK 23 `Pattern`, Line terminators): "The regular expression `$` matches at the end of the
  entire input sequence, but also matches just before the last line terminator if this is not followed by any other
  input character." Line terminators are `\n`, `\r\n`, `\r`, U+0085, U+2028 and U+2029. Observed with the 248-character
  pattern ending in `$` in place of `(?![\s\S])`: `find()` accepts all six tails after the `Z`, `matches()` accepts
  none. With `(?![\s\S])` neither does. In JavaScript, with or without `u`, neither anchor accepts any of them.
- **Kotlin on the JVM** wraps `java.util.regex`: `Regex.containsMatchIn` is
  `nativePattern.matcher(input).find()` and `Regex.matches` is `nativePattern.matcher(input).matches()`
  (`libraries/stdlib/jvm/src/kotlin/text/regex/Regex.kt` at `v2.2.0`).
- **Kotlin on `wasmJs`** does not use JavaScript's `RegExp`. In `libraries/stdlib/build.gradle.kts` (`v2.5.0`),
  `wasmJsMain` depends on `wasmCommonMain`, which depends on `nativeWasmMain`, whose sources are `native-wasm/src`; that
  directory holds `kotlin/text/Regex.kt` and the engine (`kotlin/text/regex/Lexer.kt`, `Pattern.kt` and the
  `sets/` of nodes, among them `LookAheadSets.kt`), derived from Apache's `java.util.regex` code (the files carry the Apache Software Foundation licence header). Its `$` node,
  `EOLSet`, is described as "Represents a node for a '$' sign" and accepts the end of input, one final line terminator
  or a final `\r\n`, so it shows the same trailing-terminator behaviour as the JVM. The engine's `Regex.containsMatchIn`
  is `find(input) != null` and `Regex.matches` is `doMatch(input, Mode.MATCH) != null`.

### F5. Calendar-valid date-times as patterns, in mature libraries (common practice, one source on the limit)

- `ajv-formats` (the validators for `format: date-time` that go with Ajv) does not put the calendar in a regular
  expression. Its `fast` mode is a shape only, `^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)...$`
  with the `i` flag; its `full` mode parses and checks the day against a `DAYS` table and
  `isLeapYear(year) { return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) }` in code
  (`src/formats.ts` of `ajv-formats`, default branch read 2026-12-22,
  <https://github.com/ajv-validator/ajv-formats/blob/master/src/formats.ts>). Its `date-time` is RFC 3339's, so it
  accepts an offset, a lower-case `t` and `z`, a fraction and `23:59:60`: it cannot serve as the stamp.
- The regular-expression references say the same: "excluding February 29th when the year is not a leap year is far
  easier to do in a scripting language"
  (<https://www.regular-expressions.info/dates.html>, read 2026-12-22; one source's opinion). That is a statement of
  cost, not of impossibility: the pattern above is the cost of the requirement that the schema alone state the calendar
  (about 250 characters against 55 for the shape alone).
- No source found writes a leap-day branch by the century rule in a shorter way than the two forms here. The leap years
  have no simpler description in digits: four-digit years divisible by 4 need the last two digits told in pairs
  (`0[48]`, `[2468][048]`, `[13579][26]`: the 24 non-zero multiples of 4 below 100) and the centuries need the same
  pairs on the first two digits.

## 4. How comparable projects do it

| Project, version | How it states a calendar-valid date | Link |
|---|---|---|
| `ajv-formats`, default branch 2026-12-22 | `fast`: shape regex with `[0-1]\d-[0-3]\d`; `full`: code with `DAYS` and `isLeapYear` | `date`, `getDateTime` and `isLeapYear` in `src/formats.ts` |
| RFC 3339, 2002 | ABNF with the day "based on month/year" and a C `leap_year` in Appendix C: no regular expression | Appendix C of the RFC |
| `java.time` JDK 23 | `ISO_LOCAL_DATE` with the `STRICT` resolver checks the calendar in code (`2026-02-30` refused) | `DateTimeFormatter.ISO_INSTANT`, `IsoChronology.isLeapYear` |
| Kotlin 2.5.0 | no stamp; its `Regex` is the JVM's on `jvm`, a Kotlin port of the same dialect on `wasmJs` and Native, and the JavaScript `RegExp` on `js` | `libraries/stdlib/build.gradle.kts` |

None of them states the calendar in a pattern alone: the requirement here is stricter than their practice, which is why
the pattern is long and why it is held by an exhaustive check rather than by reading.

## 5. Pitfalls and regrets

- **`$` and `^` are not the same in every engine.** `^` is safe (without a multiline flag it is the start of the input in
  all of them); `$` accepts one trailing line terminator in `java.util.regex` and in Kotlin/Wasm's engine and none in
  ECMA-262. Any pattern of the contract that ends in `$` (`documentKey` ends `\\.json$`, for one) has the same
  difference under `find`. This unit's pattern avoids it; the others are not part of this question.
- **A regular expression that only looks right.** A leap-year branch told by the last two digits alone accepts
  29 February of 1900, 2100 and every non-400 century (`00` is a multiple of 4); a branch without the century rule
  mistakes 0000. The centuries' branch is separate for this reason. The exhaustive check is what shows a miss: a few
  well-known years pass most near-misses.
- **Digit classes of the leap pairs.** The pair `[2468][048]` is the multiples of 4 whose tens digit is even, and
  `[13579][26]` those whose tens digit is odd; `0[48]` is the same set for tens digit 0 without `00`. A pair written
  `[02468][048]` in the non-century branch would accept `00` and let 1900 through.
- **`\d`, a case-insensitive flag and `\S`-style classes.** The pattern holds `[0-9]` only: `\d` is ASCII in
  JavaScript and in Java's default mode, but a Kotlin reader built with `UNICODE_CHARACTER_CLASS`, or a validator with
  an `i` flag as `ajv-formats` uses, reads the form more widely. The stamp's `T` and `Z` are literals, so the `i` flag
  would accept `t` and `z`; no reader may add it.
- **`Date` is not a check.** Node's `Date` rolls 30 February into March; a reader that "validates" by parsing with
  `Date` and comparing `toISOString()` is code beyond the schema and gives other answers in other engines.
- **The Node on this machine crashed intermittently** (`Fatal error ... Check failed: (location_) != nullptr`,
  `Segmentation fault`) when one process compiled several patterns and ran 100,000,000 matches each. Each pattern and
  flag combination was run in its own process, and a crashed run was run again; no run that completed gave a mismatch.

## 6. Recommendation for this repository

Use the 248-character pattern of the bottom line as `$defs/stamp`'s `pattern` (it is the JSON string above, exactly).
Reasons: it states each of the contract's refusals in the form of the calendar, so a validator, `RegExp` with and
without `u`, `java.util.regex` and the Kotlin/Wasm engine read the same syntax; it has no branch whose fault the
exhaustive check does not exercise; and its end anchor does not depend on which Kotlin call a reader makes. The second
candidate is equivalent and eight characters shorter, but states the calendar as exceptions to the form, which reads
less plainly than month lengths in a schema; choose it only if length matters more than reading.

The plain `$` form (239 characters) is the alternative to the anchor `(?![\s\S])`. It is the same string with `Z$` at the
end and is held by the same checks under whole-input matching; use it only if the Kotlin reader and every Kotlin-side
validator are required to match the whole input (`Regex.matches`), a rule that lives outside the schema and that
`containsMatchIn` silently breaks.

**Words for the schema and for `contract/README.md`.** The `description` of `$defs/stamp` becomes:

> A whole-second UTC stamp, written YYYY-MM-DDTHH:MM:SSZ, such as 2026-12-20T14:07:00Z: a capital T and a capital Z, with
> no fraction of a second and no offset. It names an instant: the year is 0000 to 9999, the month 01 to 12, the day one
> its month has (29 February only in a leap year: a year divisible by 4, a century only if divisible by 400, so 0000 and
> 2000 are leap years and 1900 and 2100 are not), the hour 00 to 23 and the minute and the second 00 to 59, so neither
> 24:00:00 nor a leap second 23:59:60 is a stamp.

and the paragraph "Numbers and times" of `contract/README.md` adds, after "a whole-second UTC stamp, such as
`2026-12-20T14:07:00Z`": "that names an instant, a day of the Gregorian calendar (29 February only in a leap year, 0000
among them), an hour from 00 to 23 and a minute and a second from 00 to 59: `2026-02-30T14:07:00Z`,
`2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z` are refused".

**Values for the contract's tests** (each checked on this machine; the `pattern` list of case 10 and the files of
`invalid.json` take them).

- Accepted: `2026-12-20T14:07:00Z`, `0000-01-01T00:00:00Z`, `0000-02-29T00:00:00Z`, `2000-02-29T00:00:00Z`,
  `2400-02-29T00:00:00Z`, `2024-02-29T23:59:59Z`, `2096-02-29T00:00:00Z`, `2026-02-28T00:00:00Z`,
  `2026-04-30T00:00:00Z`, `2026-12-31T23:59:59Z`, `9996-02-29T00:00:00Z`, `9999-12-31T23:59:59Z`.
- Refused, one value per branch of the pattern: `2026-02-30T14:07:00Z` (day after the last of February),
  `2026-02-29T00:00:00Z` (29 February, year not a multiple of 4), `2002-02-29T00:00:00Z` and `2010-02-29T00:00:00Z` (the
  last two digits not a multiple of 4), `1900-02-29T00:00:00Z`, `2100-02-29T00:00:00Z` and `9900-02-29T00:00:00Z`
  (centuries not divisible by 400), `2026-04-31T00:00:00Z` (31st of a 30-day month), `2026-12-32T00:00:00Z`,
  `2026-12-00T00:00:00Z`, `2026-00-10T00:00:00Z`, `2026-13-10T00:00:00Z`, `2026-12-20T24:00:00Z`,
  `2026-12-20T23:60:00Z`, `2026-12-31T23:59:60Z`, `2026-12-20T14:07:00Zjunk` and `2026-12-20T14:07:00Z` followed by a
  line feed (one more value for the anchor's list: it is what a plain `$` lets through on the JVM).
- Invalid documents that show the breaks, in the manner of `stamp-with-milliseconds.json` (`keyword` `pattern`, `at`
  `/footer/0/time`): one each for a day its month does not have (`2026-02-30T14:07:00Z`), 29 February of a common year
  (`1900-02-29T00:00:00Z`, which breaks the century branch), an hour of 24 and a second of 60.

**How a reader applies it.** The JavaScript reader compiles the string with `new RegExp(pattern)` (the same string
with or without `u` accepts and refuses alike) and the Kotlin reader with `Regex(pattern)`; neither adds date code and
neither needs `matches` over `containsMatchIn`. The reader's own tests run the two lists above and the three stamps of
F3, so that a reader that parses with `Date` or `Instant.parse` first fails them.

## 7. Load-bearing claims

1. **Year 0000 is a leap year in the Gregorian calendar the stamp is read in.** RFC 3339 Appendix C: "`return (year % 4 == 0
   && (year % 100 != 0 || year % 400 == 0));`", and section 1: "All dates and times are assumed to be in the "current
   era", somewhere between 0000AD and 9999AD." <https://www.rfc-editor.org/rfc/rfc3339.txt> (July 2002).
2. **ECMA-262 counts leap years by the same rule over the proleptic calendar.** "In the proleptic Gregorian calendar,
   leap years are precisely those which are both divisible by 4 and either divisible by 400 or not divisible by 100."
   <https://tc39.es/ecma262/multipage/numbers-and-dates.html> (ECMAScript 2027 draft, read 2026-12-22). And of the
   format: "YYYY is the year in the proleptic Gregorian calendar as four decimal digits from 0000 to 9999".
3. **`java.time` counts 0000 the same way.** "In general, a year is a leap year if it is divisible by four without
   remainder. However, years divisible by 100, are not leap years, with the exception of years divisible by 400 which
   are." <https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/time/chrono/IsoChronology.html> (Java SE 23).
4. **ISO 8601 numbers year 0000.** "year 0000 being equal to 1 BC and all others AD, similar to astronomical year
   numbering." <https://en.wikipedia.org/wiki/ISO_8601> (read 2026-12-22; secondary source for a paywalled standard).
5. **The standards disagree on hour 24 and second 60, so the pattern refuses both.** RFC 3339 section 5.7: "Although ISO
   8601 permits the hour to be "24", this profile of ISO 8601 only allows values between "00" and "23" for the hour in
   order to reduce confusion." and "The grammar element time-second may have the value "60" at the end of months in
   which a leap second occurs". ECMA-262: "Time values do not account for UTC leap seconds" and "the two notations 00:00
   and 24:00 are available to distinguish the two midnights that can be associated with one date".
6. **Ajv 8.20.0 compiles `pattern` with `u` by default.** `lib/core.ts` at tag `v8.20.0`: `unicodeRegExp: o.unicodeRegExp
   ?? true`; `lib/vocabularies/validation/pattern.ts`: `const u = it.opts.unicodeRegExp ? "u" : ""`; docs/options.md:
   "By default Ajv uses unicode flag "u" with "pattern" and "patternProperties", as per JSON Schema spec."
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/lib/core.ts>,
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/lib/vocabularies/validation/pattern.ts>,
   <https://github.com/ajv-validator/ajv/blob/v8.20.0/docs/options.md>.
7. **A JSON Schema `pattern` is an unanchored ECMA-262 expression.** "SHOULD be a valid regular expression, according to
   the ECMA-262 regular expression dialect" and "Recall: regular expressions are not implicitly anchored."
   <https://json-schema.org/draft/2020-12/json-schema-validation#name-pattern> (2020-12).
8. **`$` in `java.util.regex` also matches before a final line terminator.** "The regular expression `$` matches at the end
   of the entire input sequence, but also matches just before the last line terminator if this is not followed by any
   other input character." <https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/util/regex/Pattern.html>
   (Java SE 23).
9. **Kotlin/JVM `Regex.containsMatchIn` searches, `matches` matches the whole input.**
   `public actual fun containsMatchIn(input: CharSequence): Boolean = nativePattern.matcher(input).find()` and
   `public actual infix fun matches(input: CharSequence): Boolean = nativePattern.matcher(input).matches()`.
   <https://github.com/JetBrains/kotlin/blob/v2.2.0/libraries/stdlib/jvm/src/kotlin/text/regex/Regex.kt>.
10. **Kotlin/Wasm's `Regex` is a Kotlin engine shared with Native, not JavaScript's `RegExp`.** In
    `libraries/stdlib/build.gradle.kts`: `val nativeWasmMain = create("nativeWasmMain") { dependsOn(commonNonJvmMain)
    kotlin.srcDir("native-wasm/src") }` and `val wasmCommonMain = create("wasmCommonMain") { dependsOn(nativeWasmMain)`.
    <https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/build.gradle.kts> (v2.5.0, released 2026-12-02).
11. **Kotlin/Wasm's `$` also takes a final line terminator.** `EOLSet`: "Represents a node for a '$' sign." with the match
    on `startIndex >= rightBound || remainingChars == 1 && lt.isLineTerminator(testString[startIndex]) || remainingChars
    == 2 && lt.isLineTerminatorPair(...)`.
    <https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/native-wasm/src/kotlin/text/regex/sets/EOLSet.kt>.
12. **`Instant.parse` smooths a leap second.** `DateTimeFormatter.parsedLeapSecond()`: "If the time '23:59:60' is received,
    then a simple conversion is applied, replacing the second-of-minute of 60 with 59."
    <https://docs.oracle.com/en/java/javase/23/docs/api/java.base/java/time/format/DateTimeFormatter.html> (Java SE 23).
13. **The reference implementations of `date-time` validation check the calendar in code.**
    `ajv-formats` `src/formats.ts`: "function isLeapYear(year: number): boolean { // https://tools.ietf.org/html/rfc3339#appendix-C
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) }" and the `fast` `date-time`
    `/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i`.
    <https://github.com/ajv-validator/ajv-formats/blob/master/src/formats.ts> (default branch, read 2026-12-22).
14. **A regular expression is the costly place for the leap rule.** "excluding February 29th when the year is not a leap
    year is far easier to do in a scripting language." <https://www.regular-expressions.info/dates.html> (read
    2026-12-22; one source's opinion, used only for the pitfall).

## 8. Gaps

- **The Kotlin/Wasm engine was not run.** No Kotlin toolchain was used here. That it reads `(?:`, `(?!`, `[0-9]`,
  `[13-9]`, `{4}`, `|`, `^` and `[\s\S]` as `java.util.regex` does rests on its sources (a port of that dialect, with
  lookahead nodes) and on the JVM run, not on a run of `wasmJs`. The Kotlin reader's tests must run the lists of
  section 6 on `jvm` and on `wasmJs`; if `[\s\S]` inside a lookahead misreads there, `$` with whole-input matching is
  the fallback.
- **The pattern was not run through Ajv itself.** `node_modules` is not installed here and installing is outside this
  research; the check used `new RegExp(pattern, "u")`, which is what Ajv 8.20.0's source does. A run of the repository's
  case 10 with the new lists settles it.
- **ISO 8601 was read secondarily.** The standard is paywalled; its year 0000 and its 24:00:00 history come from a
  summary. RFC 3339 (a profile of it), ECMA-262 and `java.time` agree on every point the pattern depends on.
- **The exhaustive check compares the pattern with an arithmetic calendar written for the check** (month lengths and the
  rule of RFC 3339 Appendix C), cross-checked against `Date` for the leap years and, on the JVM, against
  `LocalDate.of`. It covers year 0000-9999 in full and month and day 00-99 on the JavaScript side (13 and 32 on the JVM
  side), the hour, minute and second 00-99 on four dates, and 3,000,000 random one- and two-character mutations of
  valid stamps against a hand-written strict parser (no mismatch). It does not cover every combination of a bad time and
  a bad date together; the pattern's date and time parts do not interact.
- **Other `$` patterns of the contract** (`documentKey`, `openFile` and the rest) carry the same trailing line terminator
  difference; this question did not examine them.
- **Reproduction.** The checks were run as inline `node` and `jshell` programs and left no file. The core of the
  JavaScript check, for a pattern string `P` and flags `f`, is: for `y` in 0..9999, `m` in 0..99, `d` in 0..99, build
  `` `${String(y).padStart(4,"0")}-${pad2(m)}-${pad2(d)}T12:34:56Z` `` and require `new RegExp(P, f).test(s)` to equal
  `d >= 1 && d <= (m === 2 && leap(y) ? 29 : [31,28,31,30,31,30,31,31,30,31,30,31][m-1])` for `1 <= m <= 12` and false
  otherwise, with `leap(y) = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)`; run one pattern and flag per process.
