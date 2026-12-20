# Checking the JSDoc types of `dashboards-js`

## Question

Which checker, at which version, with which compiler options and which Node type definitions, checks the JSDoc
types of `dashboards-js` strictly, with no build step, and holds the code to the Node 22 floor?

An answer has to meet these requirements:

- The package is plain JavaScript in ES modules (`"type": "module"`), typed with JSDoc. Nothing is compiled or
  emitted. It has no dependency at run time. The checker and the type definitions are pinned development
  dependencies, recorded in a committed `package-lock.json` and installed with `npm ci`.
- One lock file serves Windows and Linux. A lock file written on either system installs the checker on the other.
  The check runs through one npm script on developers' machines and in continuous integration. Node 22 bundles
  npm 10.9.x.
- The floor is the Node 22 line (`engines` `>=22.12.0`). The check fails code that calls a Node API the 22 line
  does not have.
- The tests use `node:test` and `node:assert/strict`, one folder per named test set under `test/`, and need
  nothing installed to run. The check covers them as it covers the source.
- The code will need discriminated unions over closed sets of element kinds, immutable plain values, generic
  helpers, types imported across modules, overloads, and an interface that other code implements with shipped
  implementations beside it.
- The checker must stay maintained for the package's life: fixes, and `@types/node` releases for the Node lines to
  come.
- The check must still run before the package holds any source.

## Bottom line

- **Use TypeScript 7.x and pin `typescript` exactly at `7.1.2`.** Run it with `allowJs`, `checkJs` and `noEmit`
  through one npm script, `tsc -p .`.
  - 7.x is the line that gets releases. The `release-6.0` branch has had no commit since 6.0.3 (2026-04-16), and
    6.0 was announced as "the last release based on the current JavaScript codebase".
  - The JSDoc support that 7.x removed is the Closure and legacy part: `@enum`, `@class` constructor functions, the
    `?` type, Closure function types, and values used as types. This package needs none of it. Every form it does
    need is still parsed and checked: `@typedef`, `@import`, `@template`, `@overload` on function declarations,
    `@implements`, `@readonly`, `@satisfies` and `/** @type {const} */`.
- **Pin `@types/node` exactly at the newest release of the 22 line, `22.20.8` (2026-12-10), and set
  `"types": ["node"]`.** TypeScript 6.0 and 7.0 default `types` to `[]`, so without that setting no Node types load.
  - DefinitelyTyped tests every package on each TypeScript release less than two years old. Its list of shipped
    releases includes 6.0 and 7.0, and its list of supported releases adds 7.1.
  - The 22 types describe the API up to 22.20. A few APIs added after 22.12.0 therefore pass the check (for
    example, `module.registerHooks` arrived in 22.15.0). Running the test sets on Node 22.12.0 itself in
    continuous integration closes that gap. Pinning `@types/node@22.12.0` would not: that release came out in
    January 2025, before TypeScript 6 and 7.
- **The one real risk of 7.x is the lock file.** The compiler comes from 21 per-platform optional dependencies.
  npm writes each of them into the lock file, with its `os` and `cpu`, and installs only the matching one. If the
  matching one is missing, `tsc` stops with "Unable to resolve @typescript/typescript-…".
  - npm before 11.3.0 can drop other platforms' entries when the lock file is regenerated while `node_modules`
    exists (npm/cli#4828). The fix was not backported to npm 10, which is what Node 22 bundles.
  - Guard against it in three ways:
    - Regenerate the lock file only from a clean tree.
    - Never install with `--omit=optional`.
    - Add a gating test that reads `package-lock.json` and fails when any package that `typescript` lists under
      `optionalDependencies` is missing from it. The test needs nothing installed.
- **Compiler options:**
  - `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`, `noImplicitReturns`,
    `noFallthroughCasesInSwitch`, `noUnusedLocals` and `noUnusedParameters`.
  - `module` and `moduleResolution` set to `nodenext`, which rejects a relative import without its `.js`
    extension.
  - `target` `es2024`, and `lib` set to `["es2024", "es2025.collection", "es2025.iterator"]`. That is what Node 22's
    V8 12.4 has: the Set methods and iterator helpers pass, while `Promise.try`, `RegExp.escape` and
    `Float16Array` fail.
  - `include` set to `["src/**/*.js", "bin/**/*.js", "test/**/*.js"]`.
- **When the package holds no source yet,** 7.x does what 6.x does: TS18003 with exit status 2. Both shapes of the
  package's first file give the check one input, so the error does not arise.
- **There is no other checker to compare.** Every comparable JSDoc-typed package checked runs `tsc` (Svelte,
  SvelteKit, webpack, ESLint). Closure Compiler reads a different JSDoc dialect, and that dialect is exactly what
  7.x dropped. Linters that read JSDoc tags do not check types.

## Findings

### F1. The 7.x line is TypeScript's maintained line, and the 6.x line gets no further work

*Established consensus (the project's own announcements and repository), read 2026-12-20.*

- TypeScript 6.0 (2026-03-23) was announced as "the last release based on the current JavaScript codebase"
  ([announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)).
- The npm registry lists 6.0.2 (2026-03-23) and 6.0.3 (2026-04-16), and then 7.0.2 (2026-07-08) and 7.1.2
  (2026-12-17). `latest` is 7.1.2, and `next` is 7.2.0-dev.20261217.1.
- In `microsoft/TypeScript`, the head of the `release-6.0` branch is the commit tagged `v6.0.3` (`050880c`). That
  means nothing has landed on the 6.0 line since April 2026, while `release-7.0` and `release-7.1` carry cherry-picks
  (`git ls-remote`, 2026-12-20).
- The repository's `main` is now the Go compiler (`tsc/internal`) and the npm package (`packages/typescript`).
- Neither the 7.0 nor the 7.1 announcement promises any further 6.x release. The 7.0 announcement tells projects
  that embed the compiler, such as Vue, Svelte and Astro tooling, to stay on 6.0 "for now", because 7.0 shipped no
  API. It also publishes `@typescript/typescript6`, which installs a `tsc6` executable, so that 6.0 and 7.x can
  live side by side
  ([7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)).
- 7.1 (2026-12-17) ships the new API
  ([7.1 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)).
- The package's security fixes and its compatibility with future Node type definitions therefore come from the 7.x
  line. Choosing 6.0.3 today means a migration to 7.x later, inside the package's life, and that migration means
  rewriting every JSDoc form that 7.x reads differently.

### F2. What 7.x reads in JavaScript, and what it dropped

*Established consensus (the compiler's own change list and source at tag `v7.1.2`).*

Corsa is the 7.x compiler, written in Go. Strada is the 6.x compiler, written in JavaScript. The file
[`tsc/CHANGES.md` at `v7.1.2`](https://github.com/microsoft/TypeScript/blob/v7.1.2/tsc/CHANGES.md) states the
intent: "JavaScript support in Corsa is intended to expose TypeScript features in a .js file, working exactly as they
do in TypeScript with different syntax", for "people writing modern JavaScript, using things like ES modules,
classes, destructuring". The things it removed or changed are these:

- **Closure and legacy JSDoc.**
  - The `?` type, module namepaths, Closure `function(string): void` types, and `@enum`.
  - `@class` and `@constructor`: constructor functions are no longer supported. Use `class`.
  - Identifier-named typedefs.
  - Automatic `typeof` insertion. In the file's words, "Values are no longer resolved as types in JSDoc type
    positions"; write `typeof X`.
- **`@overload` on an arrow function or a function expression is ignored.** "Corsa ignores `@overload` annotations
  on those constructs". It still works on a function declaration and on a method. For a `const`, the substitute is a
  `@type` holding a call-signature object type, which "works with both TS6 and TS7".
- **Variadic types.** `@param {...T}` no longer makes a parameter rest; the parameter must use `...` syntax.
- **`@param` placement.** A `@param` tag applies to at most one function. Under `strict`, other functions it seemed
  to cover get `noImplicitAny` errors.
- **Type assertions** written `/** @type {X} */ (e)` no longer narrow the expression, as in TypeScript.
- **Annotated `this.x;` in a constructor** no longer declares a property. Declare it in the class body.
- **`@typedef` inside a class body** is hoisted out of the class.

The 7.x parser at the same tag (`tsc/internal/parser/jsdoc.go`, `Parser.parseTag`) still has dedicated cases for
`implements`, `augments`/`extends`, `readonly`, `override`, `template`, `type`, `typedef`, `callback`, `overload`,
`satisfies` and `import`. The reparser (`tsc/internal/parser/reparser.go`, `Parser.reparseTags`) turns them into
synthetic TypeScript declarations, so they are checked by the same rules as `.ts` code. The compiler's 818
test cases that set `checkJs` confirm that this is a tested path, not a side feature.

The [7.0 RC announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0-rc/) said "some of
our JS support is in flux". The 7.1 announcement lists no JavaScript changes.

### F3. How each JSDoc need of the package is written, and which line checks it

*Common practice, from TypeScript's [JSDoc reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
and the change list above. The 6.x column was reproduced locally with TypeScript 6.0.2 on 2026-12-20. The 7.x
column comes from the source and the change list; it was not run.*

| Need | How the JSDoc is written | 6.0.x | 7.1.x |
|---|---|---|---|
| Closed set of element kinds, told apart by one field | `/** @typedef {Readonly<{ kind: "Text", key: string, text: string }>} TextElement */` and one per kind, then `/** @typedef {TextElement \| GroupElement} Element */`. Narrow by `switch (e.kind)` and end with `/** @type {never} */ const x = e;` so a new kind fails the check | yes | yes (object and union types are TypeScript syntax) |
| Immutable plain values | `Readonly<{…}>` or `@property` tags with `readonly` in an object type, `readonly T[]` for arrays, and `Object.freeze` at run time. Class fields use `/** @readonly */` | yes | yes (`readonly` is a dedicated tag case) |
| Generic helpers | `/** @template T @param {readonly T[]} xs @returns {T \| undefined} */`, and `@template {string} K` for a constraint | yes | yes |
| Types from another module | `/** @import { Element, BoardKind } from "./types.js" */` at the top of the file, or `import("./types.js").Element` inline | yes | yes (`@import` is a dedicated tag case) |
| Overloads | One `@overload` block per shape above a **function declaration** or a method, then the implementation's own `@param` and `@returns`. Never on an arrow function or a function expression | yes | yes on declarations; ignored on arrows and function expressions |
| An interface others implement, with shipped implementations | `/** @typedef {object} BoardKind … @property … */` (or a `@typedef` of an object type), and `/** @implements {BoardKind<"work-board">} */ class WorkBoard { … }` | yes | yes (`implements` is a dedicated tag case) |
| Literal constants | `/** @type {const} */ ("work-board")` | yes | yes |
| Things to avoid | `@enum` (use a union of string literals), constructor functions, `@class`, `?`, Closure function types, a value name used as a type | accepted, Closure-flavoured | errors |

The JSDoc form that expresses a closed family of immutable values most directly is a union of `Readonly` object
types with one literal `kind` each. It is the counterpart of a sealed family of immutable classes:

- The checker knows the set is closed, so a `never` check is exhaustive.
- `readonly` holds every field.
- `Object.freeze` in the one constructor function per kind holds the value at run time.

Classes with private fields fit the registry interface and its implementations, not the element values. The
elements are plain data that has to serialise to the contract's JSON unchanged.

With the option set in F7, all of these forms passed TypeScript 6.0.2 with exit status 0. The negative cases failed
as expected:

- Writing a readonly field failed.
- Indexing an array without a check failed under `noUncheckedIndexedAccess`.
- Assigning `undefined` to an optional property failed under `exactOptionalPropertyTypes`.
- An extensionless relative import failed with TS2835.
- `Promise.try` and `RegExp.escape` failed with TS2550 under `lib` `es2024`.

### F4. How 7.x is installed, and what happens when its binary is missing

*Established consensus (registry metadata and the package's source at `v7.1.2`), read 2026-12-20.*

- **The package and its binaries.**
  - `typescript@7.1.2` is 383 files, about 4.3 MB unpacked.
  - Its `bin` is `tsc` and its `engines` is `node >=16.20.0`.
  - Its `optionalDependencies` are 21 packages, `@typescript/typescript-<os>-<arch>`, all at `7.1.2`.
    `@typescript/typescript-win32-x64` declares `"os": ["win32"], "cpu": ["x64"]`, and
    `@typescript/typescript-linux-x64` declares `"os": ["linux"], "cpu": ["x64"]`. Each is about 31 MB unpacked.
  - Neither the main package nor the platform packages has an install script, so `--ignore-scripts` does not break
    it.
- **How `tsc` finds its binary.**
  - `bin/tsc.js` imports `lib/tsc.js`.
  - `lib/tsc.js` calls `getExePath`, which looks for `@typescript/typescript-${process.platform}-${process.arch}`
    and throws "Unable to resolve … Either your platform is unsupported, or you are missing the package on disk."
    when it is absent.
  - It then runs the binary. On POSIX with Node above 22.15.0 it uses `process.execve`, and otherwise
    `execFileSync`. The binary's exit status becomes the script's.
- **No JavaScript fallback in the CLI.** 7.1 adds an experimental `@typescript/typescript-wasip1-wasm` package, but
  the CLI launcher does not fall back to it.
- **The same pattern as esbuild.** esbuild's documentation states the same constraint for its native binaries:
  "You cannot install esbuild on one OS, copy the `node_modules` directory to another OS without reinstalling"
  ([esbuild, Getting started](https://esbuild.github.io/getting-started/)).

TypeScript 6.0.3 is one package of plain JavaScript (about 24 MB unpacked), with no optional dependencies and
`engines` `node >=14.17`. Its lock file is the same on every system.

### F5. How npm records platform-specific optional dependencies, and the known failure

*Established consensus (npm's source, documentation and issue tracker).*

- **What npm 10 writes.** npm 10's lock-file writer copies each package's `os` and `cpu` into its lock entry
  (`workspaces/arborist/lib/shrinkwrap.js`, `pkgMetaKeys`, on the `release/v10` branch at 10.9.11, 2026-11-19).
  npm 12's documentation states it: "os: An array of operating systems this package is compatible with, as
  specified in `package.json`. This field is included when the package specifies OS restrictions."
  A complete lock file therefore lists all 21 platform packages, and `npm ci` on each system installs only the one
  that matches.
- **The known failure.** npm/cli#4828, "Platform-specific optional dependencies not being included in
  `package-lock.json` when reinstalling with `node_modules` present"
  ([issue](https://github.com/npm/cli/issues/4828)).
  - When a lock file is regenerated while `node_modules` holds this system's platform package, npm can write a
    lock file that lists only that platform. `npm ci` on the other system then installs no binary, and `tsc` fails
    as in F4.
  - The fix is PR #8184, "arborist: omit failed optional dependencies from installed deps". It shipped in
    `@npmcli/arborist` 9.0.2 with npm 11.3.0 (2025-04-08).
  - A maintainer wrote on the PR: "This is not going to be backported." Neither the changelog nor the arborist
    changelog of the `release/v10` branch (npm 10.9.11) lists it.
  - A maintainer also noted on the issue that "the fix for this cannot retroactively fix broken lockfiles that are
    missing platforms."
- **Later reports.** Some users report the symptom on npm 11.6 and 11.11. A related `npm ci` fix for optional
  dependencies in the lock file (#9083) is in npm 11.11.1, and an open report (#9846) concerns optional packages
  that were never published, which does not apply to `typescript`.
- **What follows for this package.**
  - With npm 10.9.x, a lock file written correctly installs on both systems.
  - The risk is a lock file rewritten on top of an existing `node_modules`, which is the everyday
    `npm install <x>` in a working copy.
  - A check in the repository, not a newer npm on every machine, is the dependable guard.

### F6. `@types/node` for the Node 22 floor

*Established consensus (DefinitelyTyped's README and tooling, the registry), read 2026-12-19 and 2026-12-20.*

- **Versions follow Node's.** "only the major and minor release numbers are aligned between library packages and
  type declaration packages" (DefinitelyTyped `README.md`). The newest release for the 22 line is `22.20.8`,
  published 2026-12-10, from `types/node/v22/package.json` at version `22.20.9999`. Its `typeScriptVersion` is 5.6,
  and it carries a `typesVersions` folder only for TypeScript up to 5.6. `latest` is `26.6.12`, and the dist-tags
  `ts6.0`, `ts7.0` and `ts7.1` all point at it.
- **TypeScript releases tested.** "Definitely Typed only tests packages on versions of TypeScript that are less than
  2 years old." Its tooling (`microsoft/DefinitelyTyped-tools`,
  `packages/typescript-versions/src/index.ts`, 2026-12-17) lists `shipped = ["5.6", "5.7", "5.8", "5.9", "6.0",
  "7.0"]` and `supported = [...shipped, "7.1"]`. So the 22 line's types are tested on 7.x, and on 6.0 until
  about March 2028.
- **The types run ahead of 22.12.0.** `types/node/v22/module.d.ts` declares `registerHooks` with `@since v22.15.0`.
  The v22 files also carry APIs marked `@since` v22.13 to v22.19. Pinning to the 22 line therefore stops every API
  of Node 23 and later that was not backported, but not those added in later 22.x minors. Only a run on 22.12.0
  catches those.
- **Default `types`.** TypeScript 6.0 changed the default `types` to `[]`, and 7.0 keeps it. Projects "will likely
  need to add `"types": ["node"]`"
  ([6.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)).
- **When the floor moves.** Node 22 leaves maintenance on 2027-04-30. Then the floor moves to 24 and the pin to the
  24 line, whose newest release on 2026-12-20 is `24.19.5`.

### F7. Compiler options

*Common practice (comparable projects' configuration) and the compiler's documented defaults. Each option's
reason argues from this package.*

| Option | Value | Reason |
|---|---|---|
| `allowJs`, `checkJs` | `true` | The sources are `.js`; without `checkJs` they are read but not checked |
| `noEmit` | `true` | Nothing is compiled; the check is the only output |
| `strict` | `true` | Already the default since 6.0, written out so the file states it. Brings `strictNullChecks`, `noImplicitAny`, `useUnknownInCatchVariables` and the rest |
| `noUncheckedIndexedAccess` | `true` | Board data is read from documents by key and by index; an absent entry must be handled, not assumed |
| `exactOptionalPropertyTypes` | `true` | The contract tells "field absent" apart from "field present"; an optional property must not silently accept `undefined` when serialised |
| `noImplicitOverride` | `true` | Shipped implementations of the registry interface, and any class hierarchy, state what they override |
| `noImplicitReturns`, `noFallthroughCasesInSwitch` | `true` | Definitions are switches over closed kinds; a missing branch must fail |
| `noUnusedLocals`, `noUnusedParameters` | `true` | As in SvelteKit's configuration; dead code in JSDoc-typed JavaScript is otherwise invisible. Parameters required by an interface but unused are named with a leading `_` |
| `module`, `moduleResolution` | `nodenext` | Node's own ES module rules: package `exports`, `"type": "module"`, and an error (TS2835) on a relative import without its `.js` extension. SvelteKit uses the same pair |
| `target` | `es2024` | With `noEmit` it only sets the default `lib`; stated so it matches the floor |
| `lib` | `["es2024", "es2025.collection", "es2025.iterator"]` | Node 22 runs V8 12.4, which has `Array.fromAsync`, the Set methods and the iterator helpers, but not `Promise.try`, `RegExp.escape` or `Float16Array` (all ES2025). Observed on Node 22.24.0 (V8 12.4.254) on 2026-12-20 |
| `types` | `["node"]` | The default is `[]` since 6.0; this loads `@types/node`, including `node:test` and `node:assert/strict` |
| `skipLibCheck` | `true` | The only declaration files are TypeScript's own and `@types/node`; a defect in them must not fail the package's check |
| `include` | `["src/**/*.js", "bin/**/*.js", "test/**/*.js"]` | Source, the command-line entry and every test set are checked alike |

Left out, with reasons:

- `verbatimModuleSyntax` and `isolatedModules` concern emitting and type-only imports, which JavaScript has none of.
- `paths` and `baseUrl` are not needed, and `baseUrl` is an error in 7.0.
- `checkers` and other 7.x performance flags do not matter at this size.

The npm script is `"typecheck": "tsc -p ."`. The 7.0 announcement says: "Command line builds cannot take file paths
when the current directory contains a `tsconfig.json` file". The script must therefore name the project, never
files.

### F8. When the configuration matches no file

*Established consensus (the 7.x source at `v7.1.2`), with the 6.x behaviour observed on this machine.*

- 7.x reports `No_inputs_were_found_in_config_file` (TS18003) from `tsc/internal/tsoptions/tsconfigparsing.go`
  when no file matches.
- The compiler's own baseline
  `tsc/testdata/baselines/reference/tsc/typeAcquisition/parse-tsconfig-with-typeAcquisition.js` records
  `ExitStatus:: DiagnosticsPresent_OutputsGenerated` with "error TS18003: No inputs were found in config file".
  That status is `2` in `tsc/internal/execute/tsc/compile.go`.
- The report is skipped only when the configuration sets `files` or `references`
  (`canJsonReportNoInputFiles`). This is the same behaviour as 6.0.2, which stopped with TS18003 and exit code 2.
- The first commit of the package holds either one gating test or a placeholder module with its smoke test.
  Both are `.js` under `include`, so the check has an input from the start. An empty test-set folder kept by a
  `.gitkeep` adds no input and causes no error.

### F9. Other checkers

*Common practice (registry metadata of comparable packages, 2026-12-20).*

- No JSDoc-typed package examined uses anything but `tsc` (section below).
- Closure Compiler (`google-closure-compiler` 20261216.0.0) is maintained. However, its JSDoc is the Closure
  dialect: `@enum`, constructor functions, namepaths and `function(…)` types, which 7.x removed (F2). It does not
  read `@import` or TypeScript's type syntax. It also ships per-platform optional dependencies, so the lock-file
  risk of F5 would not go away.
- Linters that read JSDoc tags check comment shape, not types.

## How comparable projects do it

All read 2026-12-20.

- **Svelte 5.62.0** (`svelte` on npm; [`packages/svelte/tsconfig.json` at tag `svelte@5.62.0`](https://github.com/sveltejs/svelte/blob/svelte%405.62.0/packages/svelte/tsconfig.json)):
  - It depends on `typescript` `^6.0.0`, and its `check` script runs `tsc` over several configurations.
  - Its configuration sets `allowJs`, `checkJs`, `noEmit`, `strict` and `"types": ["node"]`, with
    `moduleResolution` `bundler`.
  - A second configuration, `tsconfig.runtime.json`, narrows `target` and `lib` to `es2021` and sets `"types": []`
    for the runtime code. That is the same technique as F7: hold code to a platform floor through `lib`.
- **SvelteKit 3.5.3** (`@sveltejs/kit`; [`packages/kit/tsconfig.json` and `package.json` at tag `@sveltejs/kit@3.5.3`](https://github.com/sveltejs/kit/tree/%40sveltejs/kit%403.5.3/packages/kit)):
  - Configuration: `allowJs`, `checkJs`, `noEmit`, `module` and `moduleResolution` `nodenext`,
    `noUnusedLocals`, `noUnusedParameters` and `"types": ["node"]`.
  - Its `check` script runs `tsc-native`, which is `node node_modules/@typescript/native/bin/tsc`, where
    `@typescript/native` is an npm alias of `typescript@7.1.0-dev.20261202.1`.
  - It keeps `typescript` `~6.0.3` beside it for code that uses the compiler's API.
  - It uses pnpm, not npm, so its lock file says nothing about npm 10's behaviour.
  - This is the first comparable JSDoc-typed project seen checking with 7.x.
- **webpack 5.114.1:** `typescript` `^6.0.3` and `@types/node` `^26.2.0`. Its `lint:types` runs
  `tooling/tsc-incremental.js`, which drives the compiler through its JavaScript API, which 7.0 lacked.
- **ESLint 10.17.0:** `typescript` `^6.0.3` and `@types/node` `^22.13.14`.

Two patterns stand out:

- Projects that use the compiler only as a checker are free to move to 7.x.
- Projects that drive it through its API stayed on 6.0, because 7.0 had none and 7.1's API is new and different.

`dashboards-js` uses the compiler only as a checker.

## Pitfalls & regrets

- **A lock file missing platforms.** This is F5. It looks fine on the machine that wrote it and fails on the other
  system with "Unable to resolve @typescript/typescript-…". It recurs whenever someone runs `npm install` on top of
  an existing `node_modules` with npm 10. It cannot be repaired by upgrading npm afterwards. The lock file has to
  be regenerated from a clean tree.
- **Turning off optional dependencies.** `npm ci --omit=optional`, `--no-optional` or `optional=false` in `.npmrc`
  leaves 7.x without a compiler. esbuild documents the same breakage.
- **Copying `node_modules` between systems.** Copying it between Windows and Linux, as a cache keyed without the
  operating system would do in continuous integration, brings the wrong binary. A dependency cache must be keyed
  on the system.
- **Writing JSDoc that only 6.x accepts.** `@enum`, `@class`, values as types and `@overload` on `const f = () =>`
  are checked by 6.x and rejected or ignored by 7.x. A package that starts on 6.0.3 accumulates exactly the forms
  that its forced move to 7.x then has to rewrite.
- **Trusting `@types/node@22` alone for the floor.** It describes 22.20, not 22.12.0 (F6).
- **Leaving `types` unset.** Since 6.0 the default is `[]`. `node:test` and `process` then fail to resolve, and
  the usual "fix" of `types: ["*"]` loads whatever happens to be installed.
- **Passing files to `tsc`.** `tsc src/a.js` with a `tsconfig.json` present is an error in 7.x. The script must use
  `-p`.
- **Using a range for the checker.** Each 7.x minor release can add errors. An exact pin, moved deliberately in
  its own change, keeps a passing check passing.

## Recommendation for this repo

**Dependencies.** In `dashboards-js/package.json`, use exact versions and nothing else under
`devDependencies`:

```json
"devDependencies": {
  "@types/node": "22.20.8",
  "typescript": "7.1.2"
},
"scripts": {
  "typecheck": "tsc -p ."
}
```

**Configuration.** `dashboards-js/tsconfig.json` holds the options of F7:

```json
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "noEmit": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "target": "es2024",
    "lib": ["es2024", "es2025.collection", "es2025.iterator"],
    "types": ["node"],
    "skipLibCheck": true
  },
  "include": ["src/**/*.js", "bin/**/*.js", "test/**/*.js"]
}
```

**Keeping the lock file whole.**

- `CONTRIBUTING.md` says to regenerate `package-lock.json` only after deleting `node_modules`, and never to install
  with optional dependencies omitted.
- A gating test reads `package-lock.json` with `node:fs`. It finds the `node_modules/typescript` entry and asserts
  that every name in that entry's `optionalDependencies` has its own `node_modules/<name>` entry at the same
  version. It runs with nothing installed, so it fails on the system where the broken lock file would have passed
  unnoticed.

**Continuous integration.**

- On whichever systems it runs, it runs `npm ci` and `npm run typecheck`.
- It runs the test sets on Node 22.12.0 exactly, which catches any API of a later 22.x minor that the type
  definitions let through.
- A further job on a newer Node line, if there is one, runs the tests again. It does not need the type check
  again, because the check does not depend on which Node runs it.

**JSDoc style for later units.**

- Element kinds are `Readonly` object `@typedef`s joined in a union on `kind`, built by frozen constructor
  functions.
- Cross-module types use `@import`.
- Overloads go on function declarations only.
- The registry is a `@typedef` of an object type that `@implements` names on each shipped class.
- None of the forms 7.x removed are used.

**Why.** 7.x is the maintained line. It reads every JSDoc form this package needs, and every comparable project that uses the compiler only to check is free to adopt it. Its one cost is
the per-platform binary, which a test in the repository guards. TypeScript 6.0.3 is rejected because it gets no
further releases, and because the JSDoc it accepts and 7.x does not would become a migration debt across all nine
later units.

## Load-bearing claims

1. **6.0 is the last JavaScript-based release.** "we intend for it to be the last release based on the current
   JavaScript codebase". <https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/>, 2026-03-23.
2. **No commit on the 6.0 line since 6.0.3.** `git ls-remote https://github.com/microsoft/TypeScript`, 2026-12-20:
   "050880ce59e30b356b686bd3144efe24f875ebc8	refs/heads/release-6.0" and
   "050880ce59e30b356b686bd3144efe24f875ebc8	refs/tags/v6.0.3".
3. **Registry dates and tags.** `npm view typescript time` and `dist-tags`, 2026-12-20: `"6.0.3":
   "2026-04-16T23:38:27.905Z"`, `"7.0.2": "2026-07-08T15:55:18.431Z"`, `"7.1.2": "2026-12-17T21:07:07.951Z"` and
   `"latest": "7.1.2"`.
4. **What 7.x changed in JavaScript.** "In TypeScript 7.0, we have reworked our JavaScript support to be more
   consistent with how we analyze TypeScript files." … "`@enum` is not specially recognized anymore" … "`@class`
   does not make a function a constructor – use a `class` declaration instead." …
   "Closure-style function syntax (e.g. `function(string): void`) is no longer supported".
   <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>, 2026-07-08.
5. **The intent of 7.x JavaScript support.** "At a high level, JavaScript support in Corsa is intended to expose
   TypeScript features in a .js file, working exactly as they do in TypeScript with different syntax." … "Values
   are no longer resolved as types in JSDoc type positions." … "Corsa ignores `@overload` annotations on those
   constructs." <https://github.com/microsoft/TypeScript/blob/v7.1.2/tsc/CHANGES.md>, tag `v7.1.2`.
6. **7.x still parses the needed tags.** `tsc/internal/parser/jsdoc.go`, `Parser.parseTag`, tag `v7.1.2`:
   `case "implements":` … `case "readonly":` … `case "template":` … `case "typedef":` … `case "overload":` …
   `case "satisfies":` … `case "import":`. <https://github.com/microsoft/TypeScript/blob/v7.1.2/tsc/internal/parser/jsdoc.go>.
7. **The compiler API.** "While TypeScript 7.0 is here, it does not ship with an API." (7.0 announcement) and "TypeScript 7.1 ships a new API
   that allows building powerful tools and utilities using our syntactic and semantic analyses."
   <https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/>, 2026-12-17.
8. **Running 6.0 beside 7.x.** "we've published a new compatibility package, `@typescript/typescript6`." … "This
   package provides an executable named `tsc6`". <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>.
9. **The per-platform packages.** `npm view typescript@7.1.2 optionalDependencies`, 2026-12-20, lists
   `"@typescript/typescript-win32-x64": "7.1.2"` and `"@typescript/typescript-linux-x64": "7.1.2"` among 21
   entries. `npm view @typescript/typescript-win32-x64@7.1.2 os cpu` gives `"os": ["win32"], "cpu": ["x64"]`.
10. **The error when the binary is missing.** `packages/typescript/lib/getExePath.js`, `getExePath`, tag `v7.1.2`:
    `throw new Error("Unable to resolve " + platformPackageName + ". Either your platform is unsupported, or you are missing the package on disk.");`
    <https://github.com/microsoft/TypeScript/blob/v7.1.2/packages/typescript/lib/getExePath.js>.
11. **npm 10 records `os` and `cpu`.** `workspaces/arborist/lib/shrinkwrap.js`, `pkgMetaKeys`, npm `release/v10`
    branch (10.9.11, commit `3475294`, 2026-11-19): `'engines',` `'os',` `'cpu',`.
    <https://github.com/npm/cli/blob/release/v10/workspaces/arborist/lib/shrinkwrap.js>.
12. **The lock-file bug.** "[BUG] Platform-specific optional dependencies not being included in
    `package-lock.json` when reinstalling with `node_modules` present". The maintainer's comment: "the fix for this
    cannot retroactively fix broken lockfiles that are missing platforms." <https://github.com/npm/cli/issues/4828>,
    read 2026-12-20.
13. **The fix, and that npm 10 lacks it.** The arborist changelog on npm's `latest` branch, under 9.0.2
    (2025-04-08, shipped with npm 11.3.0 on the same date): "[#8184](https://github.com/npm/cli/pull/8184)
    arborist: omit failed optional dependencies from installed deps". On the PR: "This is not going to be
    backported." <https://github.com/npm/cli/pull/8184>. The `release/v10` changelogs (10.9.11) have no entry for
    #8184.
14. **esbuild documents the same constraint.** "You cannot install esbuild on one OS, copy the `node_modules`
    directory to another OS without reinstalling". <https://esbuild.github.io/getting-started/>, read 2026-12-20.
15. **`@types/node` follows Node's major and minor.** "only the major and minor release numbers are aligned
    between library packages and type declaration packages." DefinitelyTyped `README.md` at `309cf62`
    (2026-12-19). <https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/README.md>.
16. **Which TypeScript releases DefinitelyTyped tests.** "Definitely Typed only tests packages on versions of
    TypeScript that are less than 2 years old." (same README). `export const shipped = ["5.6", "5.7", "5.8",
    "5.9", "6.0", "7.0"] as const;` and `export const supported = [...shipped, "7.1"] as const;`, from
    `packages/typescript-versions/src/index.ts` at `b53c8e5` (2026-12-17).
    <https://github.com/microsoft/DefinitelyTyped-tools/blob/main/packages/typescript-versions/src/index.ts>.
17. **The newest 22-line release.** `npm view @types/node time`, 2026-12-20: `"22.20.8":
    "2026-12-10T11:36:52.552Z"`. `npm view @types/node@22.20.8 typeScriptVersion`: `"5.6"`.
18. **The 22 types include later-minor APIs.** `types/node/v22/module.d.ts` at DefinitelyTyped `309cf62`:
    `* @since v22.15.0` directly above `function registerHooks(options: RegisterHooksOptions): ModuleHooks;`.
19. **`types` must be set.** "In TypeScript 6.0, the default `types` value will be `[]` (an empty array)." …
    "You will likely need to add `"types": ["node"]`".
    <https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/>. The 7.0 announcement: "`types` now
    defaults to `[]`".
20. **Script form.** "Command line builds cannot take file paths when the current directory contains a
    `tsconfig.json` file". <https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/>.
21. **Node 22's JavaScript features.** "The V8 release 12.4 includes new features like WebAssembly Garbage
    Collection, Array.fromAsync, Set methods and iterator helpers."
    <https://nodejs.org/en/blog/announcements/v22-release-announce>.
22. **TS18003 in 7.x.** `tsc/testdata/baselines/reference/tsc/typeAcquisition/parse-tsconfig-with-typeAcquisition.js`
    at `v7.1.2`: "ExitStatus:: DiagnosticsPresent_OutputsGenerated" and "error TS18003: No inputs were found in
    config file". `tsc/internal/execute/tsc/compile.go`:
    `ExitStatusDiagnosticsPresent_OutputsGenerated  ExitStatus = 2`.
23. **A comparable project already checks with 7.x.** SvelteKit `packages/kit/package.json` at
    `@sveltejs/kit@3.5.3`: `"tsc-native": "node node_modules/@typescript/native/bin/tsc"` and `"typescript":
    "~6.0.3"`. `npm view @sveltejs/kit devDependencies.@typescript/native`:
    `"npm:typescript@7.1.0-dev.20261202.1"`.

## Gaps

- **7.1.2 was not run here.** Installing it was out of bounds for this work. The JSDoc table's 7.x column and
  every 7.x behaviour above come from the compiler's source, tests and change list at `v7.1.2`, not from a run. The
  6.x column was run with TypeScript 6.0.2, without `@types/node` (the machine has only `@types/node` 26.1.2).
  - The first `npm run typecheck` of the package on Windows and on Linux is the confirmation.
  - A sample covering each row of the table is the cheapest way to settle the 7.x column.
- **npm 10.9.x and a correctly written lock file.** No source states outright that `npm ci` with 10.9.x installs
  the matching platform package from a complete lock file written on the other system. It follows from the
  lock-file format (F5), and the cross-platform use of esbuild with npm 10 relies on it. The reports collected
  against #4828 are all about lock files that were missing entries. One report says the symptom persists on
  npm 11.6 and 11.11, which this file could not reproduce.
- **No announced end for 6.x.** No source gives an end of support for 6.x, nor a promise of security releases on
  either line. "No further 6.x work" rests on the release branch's state on 2026-12-20, not on a stated policy.
- **When DefinitelyTyped stops testing 6.0.** "About March 2028" is inferred from the two-year rule and 6.0's
  release date. DefinitelyTyped does not publish the date.
- **How long the 22 types are published.** Whether DefinitelyTyped keeps publishing `types/node/v22` after Node 22
  leaves maintenance on 2027-04-30 was not checked. The floor moves to 24 then.
- **`nodenext` or `node20`.** `nodenext` is chosen because it is what TypeScript names for Node packages and what
  SvelteKit uses. `node20`, a fixed mode that 7.x also accepts, was not compared on evidence.
- **Windows on ARM and Linux on ARM.** `win32-arm64` and `linux-arm64` packages exist, but none was checked on a
  machine. The lock-file test covers them by checking for every listed platform, not only x64.
