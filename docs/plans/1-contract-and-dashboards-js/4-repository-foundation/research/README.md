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
