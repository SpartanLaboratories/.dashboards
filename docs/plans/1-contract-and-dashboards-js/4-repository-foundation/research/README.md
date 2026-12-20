# Research: the repository and the JavaScript package

Research for [`SpartanLaboratories/.dashboards#4`](https://github.com/SpartanLaboratories/.dashboards/issues/4), "The
repository and the JavaScript package": unit 1, `repository-foundation`, of the repository's
[systems design](../../architecture.md#11-decomposition). Each question below bears on one decision of the unit's
implementation plan, and its findings file holds the answer with its sources.

## Questions

### 1. Checking the JSDoc types of `dashboards-js`

How should `dashboards-js` check its JSDoc types (with which TypeScript release, which compiler options and which Node
type definitions) so that the check is strict, needs no build step and holds the code to its Node 22 floor, now that
TypeScript's current release line, 7.x, ships its compiler as a native binary and the newest release of the 6.x line,
whose compiler is JavaScript run by Node, is 6.0.3?

**Options worth comparing.**

- TypeScript 7.x: `typescript` 7.1.2, its `latest` release on 2026-12-17, which ships the compiler as a binary for each
  operating system and processor, in optional dependencies. It checks the JavaScript with `allowJs` and `checkJs` and
  emits nothing.
- TypeScript 6.0.x (6.0.3, 2026-04-16), used the same way.
- Any other checker of JSDoc types that the evidence shows in wide use for a package of this kind.

**What an answer must meet.**

- `dashboards-js` is plain JavaScript in ES modules, its types written as JSDoc. Nothing is compiled or emitted, and the
  package has no dependency at run time: the checker and the type definitions are development dependencies, pinned in a
  committed `package-lock.json` and installed with `npm ci`.
- A lock file written on one operating system installs the checker on the others: the package is checked on Windows
  and on Linux, on developers' machines and in continuous integration, from one npm script.
- Its floor is the Node 22 line, the oldest Node line still maintained. The check fails code that uses a Node API the
  floor line does not have.
- Its tests run on Node's own test runner (`node:test`, `node:assert`) with nothing installed, and the check covers them
  as it covers the source.
- The code the package will hold needs, from its types: closed sets of element kinds told apart by one field
  (discriminated unions), immutable plain values, generic helpers, types imported from one module into another, and an
  interface that other code implements, with its own implementations shipped beside it.
- The checker is maintained for the package's life: fixes, and type definitions for the Node releases to come.

**Evidence that would settle it.** TypeScript's release notes for 6.0, 7.0 and 7.1 on JavaScript and JSDoc: which JSDoc
tags and patterns each line checks, and what the 7.x line changed or no longer reads; what support the 6.x line still
gets; how `@types/node` versions follow Node's release lines and which TypeScript releases each supports; how npm
records a package's optional dependencies for each operating system in a lock file, and whether `npm ci` on Windows
installs from a lock file written on Linux and the other way round; the configuration of comparable packages written in
JavaScript with JSDoc types, and whether they have moved to the 7.x line; known problems with `checkJs` on the 7.x line.

**Findings:** [`jsdoc-type-check.md`](jsdoc-type-check.md).

## Verification

The findings end with 23 [load-bearing claims](jsdoc-type-check.md#load-bearing-claims). Each was re-opened at its
source on 2026-12-20: the announcements and documentation pages, the npm registry, the git refs, and the source files
at the tags and branches the claims cite. All 23 hold; none fails and none is unclear. Four hold with something to
know:

| Claim | What to know |
|---|---|
| 6. 7.x still parses the needed tags | The source shows that 7.1.2 parses each tag, not how it checks each one, and 7.1.2 was not run. The 7.x column of the findings' [table of JSDoc forms](jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it) rests on the compiler's source, tests and change list until the package is first checked on 7.1.2. |
| 12. The lock-file bug | The quoted sentence stands as written. That its writer is one of npm's maintainers is not shown on the page. |
| 18. The 22 types include later-minor APIs | `registerHooks` is also marked experimental, and its `@since v22.15.0` stands two lines above the declaration, not directly above it. |
| 23. A comparable project already checks with 7.x | SvelteKit checks with a 7.1 pre-release (`7.1.0-dev.20261202.1`), installed under an alias beside `typescript` `~6.0.3`, and installs with pnpm. It shows a JSDoc-typed project checking on the 7.x line; it shows nothing about npm's lock files. |

The claims the findings make from runs of their own were run again on 2026-12-20, on Linux with Node 22.24.0:

- Node 22.24.0 runs V8 12.4.254. `Array.fromAsync`, the Set methods and the iterator helpers are there; `Promise.try`,
  `RegExp.escape` and `Float16Array` are not.
- With the [compiler options](jsdoc-type-check.md#f7-compiler-options) of the findings, on TypeScript 6.0.2 and with no
  Node type definitions loaded, a sample of the JSDoc forms of the findings' table (a union on `kind` narrowed to
  `never`, `Readonly` object types, a constrained `@template`, `@import`, `@overload` on a function declaration,
  `@implements` on a class with a `@readonly` field, `@type {const}`, `@satisfies`) passes with exit status 0. The
  negative cases fail as the findings say: an extensionless relative import (TS2835), a write to a readonly field
  (TS2540), `undefined` given to an optional property (TS2375), an index read without a check (TS18048), and
  `Promise.try` and `RegExp.escape` (TS2550).
- That machine's npm is 10.9.9 and its only Node type definitions are 26.1.2, so the findings' runs on 6.0.2 checked
  without the 22 line's definitions.

## Summary

### 1. Checking the JSDoc types of `dashboards-js`

**What was found.**

- **TypeScript's maintained line is 7.x.** 6.0 was announced as the last release built on the JavaScript codebase,
  and its release branch has had no commit since 6.0.3 (2026-04-16), while the 7.0 and 7.1 branches take fixes
  ([F1](jsdoc-type-check.md#f1-the-7x-line-is-typescripts-maintained-line-and-the-6x-line-gets-no-further-work)).
- **7.x checks JSDoc as TypeScript syntax.** It dropped the Closure and legacy forms: `@enum`, `@class` and
  constructor functions, the `?` type, Closure function types, and values read as types. It ignores `@overload` on an
  arrow function or a function expression, without an error. Every form the package's later code needs is still
  parsed: object and union types, `Readonly`, `@template`, `@import`, `@overload` on a function declaration or a
  method, `@implements`, `@readonly`, `@satisfies` and `@type {const}`
  ([F2](jsdoc-type-check.md#f2-what-7x-reads-in-javascript-and-what-it-dropped),
  [F3](jsdoc-type-check.md#f3-how-each-jsdoc-need-of-the-package-is-written-and-which-line-checks-it)).
- **7.x's compiler is a binary for each system,** in 21 optional dependencies. npm 10 records each in the lock file
  with its `os` and `cpu` and installs only the matching one; without it, `tsc` stops with "Unable to resolve …". A
  lock file regenerated over an existing `node_modules` can lose the other systems' entries (npm/cli#4828). The fix is
  in npm 11.3.0 and not in npm 10, which Node 22 bundles, and it does not repair a lock file already missing entries
  ([F4](jsdoc-type-check.md#f4-how-7x-is-installed-and-what-happens-when-its-binary-is-missing),
  [F5](jsdoc-type-check.md#f5-how-npm-records-platform-specific-optional-dependencies-and-the-known-failure)).
- **`@types/node` follows Node's major and minor.** The 22 line's newest release is 22.20.8 (2026-12-10), tested on
  TypeScript 6.0, 7.0 and 7.1. It describes the API up to 22.20, so an API added after 22.12.0 passes the check. Since
  6.0, `types` defaults to `[]`, and no Node types load unless it names them
  ([F6](jsdoc-type-check.md#f6-typesnode-for-the-node-22-floor)).
- **With no file to check,** 7.x stops with TS18003 and exit status 2, as 6.x does
  ([F8](jsdoc-type-check.md#f8-when-the-configuration-matches-no-file)).
- **No other checker is in use** for a JSDoc-typed package: Svelte, SvelteKit, webpack and ESLint all run `tsc`
  ([F9](jsdoc-type-check.md#f9-other-checkers),
  [comparable projects](jsdoc-type-check.md#how-comparable-projects-do-it)).

**The recommended approach.**

- **The checker and the definitions.** `typescript` pinned exactly at `7.1.2` and `@types/node` exactly at `22.20.8`,
  the package's only development dependencies, recorded in a committed `package-lock.json`. The check is `tsc -p .`,
  with `allowJs`, `checkJs`, `noEmit`, `strict` and the stricter options the findings list, `module` and
  `moduleResolution` `nodenext`, `target` `es2024`, `lib` `es2024`, `es2025.collection` and `es2025.iterator`, `types`
  `["node"]` and `skipLibCheck`, over `src`, `bin` and `test`
  ([recommendation](jsdoc-type-check.md#recommendation-for-this-repo)). An exact pin keeps a passing check passing; a
  new 7.x release is taken in a change of its own.
- **A lock file that holds every system's compiler.** A gating test reads `package-lock.json` with nothing installed
  and fails when a package that `typescript` lists under `optionalDependencies` has no entry of its own at the same
  version. The lock file is regenerated only from a tree with no `node_modules`, and never with optional dependencies
  left out, and no cache carries `node_modules` from one system to another.
- **The floor is tested on itself.** The test sets run on Node 22.12.0, the floor, so an API of a later 22.x release
  that the definitions let through fails there.
- **One type check.** The check's verdict does not depend on the system or on the Node that runs it, so continuous
  integration runs it in one of its two runs, while the test sets run in both. Whether the compiler installs does
  depend on the system, and the lock-file test checks that for every system, in both runs.
- **The first checked file.** Before the package has source, its gating test is the check's input, so TS18003 does
  not arise.
- **Only the forms 7.x reads.** No `@enum`, `@class`, constructor function, `?` type, Closure function type, value
  used as a type, or `@overload` on an arrow function or a function expression.

**Where the sources disagree.**

- The findings' recommendation runs `npm ci` and the type check on every system continuous integration uses, and its
  own next point says the check does not depend on the Node that runs it. The second holds: the check reads the same
  files with the same pinned compiler everywhere, and the one part that differs by system, the compiler's binary, is
  what the lock-file test guards on every run. So the check runs once.
- Comparable projects split between the two lines. Svelte, webpack and ESLint stay on 6.0: webpack drives the
  compiler through its JavaScript API, which 7.0 lacked and 7.1 has only now, and the 7.0 announcement told tools
  that embed the compiler, Svelte's among them, to stay on 6.0 for now. SvelteKit checks with a 7.1 pre-release. The
  package uses the compiler only to check, so that reason does not apply to it.

**What does not fit, and why.**

- **TypeScript 6.0.3.** It gets no further release, and the JSDoc it accepts that 7.x does not would have to be
  rewritten when the package moves to 7.x, within its life.
- **Closure Compiler.** It reads the Closure dialect that 7.x dropped, not `@import` or TypeScript's type syntax, and
  it ships a binary for each system as well.
- **`@types/node` at 22.12.0.** That release predates TypeScript 6 and 7; a run of the tests on 22.12.0 catches what
  a newer 22-line release of the definitions lets through.
- **A version range for the checker.** A 7.x minor release can add errors to a check that passed.
- **`node20` in place of `nodenext`.** Not compared on evidence. `nodenext` is TypeScript's setting for a package that
  Node runs, and the one SvelteKit uses.

**What stays uncertain.**

- 7.1.2 was not run, and its reading of the JSDoc forms rests on its source, tests and change list. The package's
  first type check on 7.1.2 confirms it.
- That `npm ci` with npm 10.9 installs the matching compiler from a complete lock file written on another system
  follows from the lock file's format and from esbuild's practice; no source states it. The first install on the
  other system confirms it.
- Node 22 leaves maintenance on 2027-04-30. The floor then moves to Node 24, and the definitions to the 24 line.
