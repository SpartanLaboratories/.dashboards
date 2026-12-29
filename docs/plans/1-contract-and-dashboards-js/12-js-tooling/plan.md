# Implementation plan: the tooling and the built file

Covers: `SpartanLaboratories/.dashboards#12`, "The tooling and the built file", unit `js-tooling` of
[`../architecture.md`](../architecture.md#11-decomposition), the ninth unit of tracking issue
`SpartanLaboratories/.dashboards#1`.

Architecture: [`../architecture.md`](../architecture.md), unit `js-tooling`; it is binding: sections
[1](../architecture.md#1-requirements), [4](../architecture.md#4-non-goals),
[6.2](../architecture.md#62-module-1-dashboards-js),
[8.1](../architecture.md#81-the-dashboards-skill-skillsdashboards),
[8.8](../architecture.md#88-the-organizations-rules), [9](../architecture.md#9-extension-and-stability),
[11](../architecture.md#11-decomposition) and [12](../architecture.md#12-risks-at-the-systems-level).

Branch: `feat/issue-12-js-tooling`. At `3706632` it holds this unit's code as [an earlier form of this
plan](superseded/plan-2026-12-29-2.md) has it; [Edits to the code at `3706632`](#edits-to-the-code-at-3706632) brings it
to this one.

Research: none. The unit rests on the design, the package's code and what [Current state](#current-state) gives; the one
finding it reuses is #7's,
[the script from modules](../7-js-preview/research/script-from-modules.md#pitfalls-and-regrets), "For the built file".

This plans the `elements` command, which makes a board's data into its `board-elements/1` document, the program's name,
and the one file that carries all of module 1.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`.

## Requirements

1. `node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind
   of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data
   file. On success it prints `wrote <document>`.
2. Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show
   every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a
   repository's data that has no other fault.
3. The document is one line: `JSON.stringify` of what the kind's code makes, and a final line feed, UTF-8 with no byte
   order mark. It is validated before it is written.
4. `--out` names a new file, or one that begins exactly as this command's own files begin,
   `{"schema":"board-elements/1",`, which it replaces. Any other file is left as it is.
5. An option the command does not know is refused, as every command of the program refuses it.
6. `dashboards-js/dist/dashboards-js.cjs` carries all of module 1. It is made from the package's own source, on demand,
   with Node alone, with no bundler and no development dependency added. It is for Node only, and is not committed:
   `dist/` is ignored by git and stands outside the type check. The source's text and comments stand in it unchanged,
   and a name means there what it means in the source. `require` gives exactly the entry point's exports; run, it gives
   both commands. Its first line holds its version, taken from the manifest; there is no `--version` option.
7. `package.json` gains `bin`, so that an installed package gives a command `dashboards`. The package stays private at
   `0.1.0-SNAPSHOT`.
8. Continuous integration makes the file inside its two existing checks, whose names do not change.
9. `test/gating/boards/write-expected.js` and the expected documents' indented form stay as they are.
10. Both commands are run over every real data file that can be reached. A defect found in a kind of board is recorded
    and gets an issue of its own; no kind of board changes here.
11. The README, the CHANGELOG and `CONTRIBUTING.md` say what the unit adds.

**Acceptance.**

1. From a copy with nothing installed, Node 22.12.0 alone makes `dist/dashboards-js.cjs`, twice with the same bytes
   (acceptance 1 of [the design](../architecture.md#1-requirements); the tests run after `npm ci`, since they import
   the JSON Schema validator).
2. For every fixture board `elements` writes the expected document on one line, from the source and from the built
   file.
3. The built file, alone in a folder, gives the same documents, pages, exports and exit codes as the source, with
   nothing on standard error.
4. No file is replaced but one that begins as the command's own documents do; data at fault writes nothing, and the
   faults its kind finds are printed together.
5. Both runs of continuous integration pass on the change's pull request, each making the file.
6. The real boards at hand are run and recorded, and nothing private is in the record.
7. The documents say what the unit adds; the wording checks find nothing; every link and anchor resolves; what must not
   change has not.

## Current state

**Baseline.** `main` at `b65e83a`, the merge of pull request 58, which landed #11; the topic branch starts there. `main`
has since moved by one merge that changes the repository work board's files alone. Continuous integration passed at the
baseline ([run 52435554538](https://github.com/SpartanLaboratories/.dashboards/actions/runs/52435554538)): one job in
two runs, Linux and Windows, at Node 22.12.0. Paths below are under `dashboards-js/` unless they begin otherwise, and
line numbers are those of the baseline.

- **The command line.** `src/cli/run.js:12` holds `COMMANDS`, frozen, with `previewCommand` alone; `run(args)` is at
  `run.js:22`. `src/cli/command.js` has the typedefs `CommandResult` and `Command` and the builders `done` (`:37`,
  exit code 0), `fileRefused` (`:47`, 1) and `lineRefused` (`:58`, 2), each of which writes every text through
  `plainText`. `readArguments(args, form)` (`src/cli/arguments.js:33`) refuses an unknown option, one with no value, one
  given twice and too few or too many arguments, and answers `--help` and `-h`. `readJsonFile(path)`
  (`src/cli/files.js:32`) reads a file as JSON in UTF-8. `replaceFile(path, text, start)` (`files.js:109`) makes a new
  file or replaces one that begins with `start`, by the handle it checked, and answers `undefined` or why not.
  `src/cli/preview.js` is the model of a command; `problemLine` is private to it (`:20-27`).
- **The kinds.** `boardKindOfDocument(registry, document)` (`src/kinds/registry.js:141`), `addBoardKind` (`:67`) and
  `emptyBoardKinds` (`:53`); `boardKinds` (`src/kinds/shipped.js:12`) holds three kinds, which read `work-board/1`,
  `org-work-board/1` and `/2`, and `plan-board/1`. `kind.makeTree(documents)` gives `{ success: true, value }` or
  `{ success: false, problems }`, is pure and throws for no JSON value. `validate(document)`
  (`src/elements/validate.js:28`) returns `readonly Problem[]`. `boardElements` writes `schema`, then `kind`, then
  `title`.
- **The program.** `bin/dashboards.js`, mode 100644, with no first line that names an interpreter.
- **The imports.** 134 files under `src/` and `bin/`. Their imports and exports have three forms, each at the start of a
  line: `import { … } from "…";` (one line or several), `export const <name>` or `export function <name>`, and, in
  `src/index.js` alone, `export { … } from "…";`. There is no default, namespace, bare or dynamic import, no
  `import.meta`, no top-level `await`, no top-level `let` and no circle of imports. Six `types.js` files end in
  `export {};`, and only JSDoc names them, so no code reaches them. Node's own modules used: `node:util`, `node:fs`,
  `node:path`, `node:crypto`. No line inside a template or a comment begins with `import` or `export`.
- **The manifest** has no `bin` field and no `build` script; the package has no `scripts/` folder.
- **The guards:** `test/gating/package.test.js`, `tsconfig.test.js` (three globs of `include`), `src.test.js` (pure
  folders; no package imported in `src/` or `bin/`; the program sets `process.exitCode` and never ends the process),
  `package-lock.test.js` and `folders.test.js`. `src.test.js` reads a file's imports from its text, comments aside, so
  the two words `import` and `from` in one statement of a string or a regular expression read as an import.
- **The fixture boards:** 23, each of one data file at `contract/fixtures/boards/<key>` and its expected document at
  `contract/fixtures/expected/<key>`: 3 repository work boards, 2 org work boards, 18 issue and tracking boards.
  `fixtureBoards(kind)` of `test/gating/boards/support.js` gives each as
  `{ key, documents(), expected, expectedText() }`.
- **Documents in the repository.** The 106 tracked `board-elements/1` documents all stand over many lines; none begins
  as this command's do.
- **Real data at hand.** 60 files: 42 of `plan-board/1`, 13 of `work-board/1` and 5 of `org-work-board/2`. The kinds
  make a valid document of 58, all 10 of this repository and both of the organization's rules repository among them. The
  two refused are in the dashboards skill's repository, which is private, and hold placeholders where values belong, by
  the rules `field-form` and `entry-once`.
- **On record from earlier units:** what a written document holds ([#5][i5], [#6][i6]); the refusal of an unknown option
  is `readArguments`', the built file keeps the text of the page's script, and what `elements` may replace is this
  unit's to settle ([#7][i7]); a built file under `src/` or `bin/` would fall inside the type check, and leaving it out
  would take an `exclude` that the guard of `tsconfig.json` refuses ([#4][i4]).
  [The design's adoption table](../architecture.md#81-the-dashboards-skill-skillsdashboards) has, by its note, no port
  made of the skill's strict parser: the tooling refuses an unknown option through `readArguments`, and `elements` with
  it.

**Outside facts the unit rests on.**

| Fact | Source |
|---|---|
| Node gives a CommonJS file's exports to an `import` by name where its static analysis finds them, by "common syntax patterns"; `exports.name = …;` is the one its example shows | [Node 22, CommonJS namespaces](https://nodejs.org/docs/latest-v22.x/api/esm.html#commonjs-namespaces) |
| `require()` of an ES module works without a flag from Node 22.12.0 and prints an experimental warning until 22.13.0, so at the floor an ES module file would print one for each script that requires it; a CommonJS file prints none | [Node 22, loading ES modules with `require()`](https://nodejs.org/docs/latest-v22.x/api/modules.html#loading-ecmascript-modules-using-require) |
| A file that `bin` names must begin with `#!/usr/bin/env node`, or it is started without Node | [npm, `package.json`, `bin`](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#bin) |
| Taking the word `export` away and nothing else leaves a function's source text as it is; esbuild prints it anew and may add helpers, Rollup indents it | [the script from modules](../7-js-preview/research/script-from-modules.md#pitfalls-and-regrets) |

**Measured on Linux.** Made from the branch's source, the built file is some 1.28 MB (0.32 MB compressed), some two
fifths of it comments; it gives 59 names; it is made in under a tenth of a second; and it has the same bytes made with
Node 22.12.0 and with 22.24.0. At both, alone in a folder of its own, it gives for all 23 fixture boards the document
and the page the source gives, byte for byte, and prints nothing on standard error. `npm install` of the
package by its path sets the program's file executable in the checkout, so a file committed without that mode would show
as changed. The largest data file at hand, 516 kB, makes a document of 5.3 MB on one line (9.1 MB indented) in a third
of a second.

## Assumptions

| # | The plan relies on | If it is false |
|---|---|---|
| A1 | The source keeps to the three forms of import and export | The build and its gating test fail, naming the file and the line; the builder learns the form, or the module is written in one it knows |
| A2 | No other program's file that a person names as `--out` begins as this command's files do | That file is replaced. What is lost is a document that can be made again from its data |
| A3 | Windows behaves as Linux does for the build, the program's first line and the paths | Continuous integration's Windows run shows it, and not before; the builder or a test changes in this unit |
| A4 | The program's name `dashboards` meets no other command on a machine that installs it | The other command or this one is shadowed on that machine; the name in `bin` changes before the first release |

## Non-goals

- Reading from standard input or writing to standard output.
- Several data files, or a board's folder, in one run.
- Finding, watching or serving boards.
- A `--version` option, a way to write over any file, and making the folder of `--out`.
- TypeScript declarations for the built file; a minified file, or one for a browser.
- Committing the built file or releasing it (#13); publishing to npm.
- Changing `write-expected.js` or the expected documents' form.
- Any repair in a kind of board or in the preview.
- The state boards, which the landing brings up to date.

## Design

The unit is two things. The Tooling system gains its second command, `elements`, on the parts `preview` stands on. A
builder, `scripts/`, joins the package's modules into one CommonJS file.

```mermaid
flowchart TD
    bin["bin/dashboards.js"] --> run["cli/run"]
    run --> elements["cli/elements"]
    run --> preview["cli/preview"]
    elements --> args["cli/arguments"]
    elements --> files["cli/files"]
    elements --> command["cli/command"]
    elements --> problems["cli/problems"]
    preview --> problems
    elements --> registry["kinds/registry"]
    elements --> shipped["kinds/shipped"]
    elements --> validate["elements/validate"]
    build["scripts/build.js"] --> builtFile["scripts/built-file.js"]
    build --> dist["dist/dashboards-js.cjs"]
    builtFile -. "reads as text" .-> bin
    builtFile -. "reads as text" .-> index["src/index.js"]
```

### The elements command

(Row `elements-command`.)

`elementsCommandOf(registry)` makes the command over a registry of kinds, and `elementsCommand` is it over `boardKinds`.
The registry is a parameter because the command depends on it, and so that a test can hand it a kind whose code is at
fault. `DOCUMENT_START` is exported for the tests. `src/index.js` exports none of them.

`problemLine(problem)` moves out of `preview.js` into `src/cli/problems.js`, its body unchanged, and both commands print
a problem with it.

```mermaid
flowchart TD
    line["read the command line"] -->|refused| two["exit 2"]
    line -->|"--help"| zero0["exit 0"]
    line --> read["read the data as JSON"]
    read -->|no| one["exit 1, nothing written"]
    read --> kind["find the kind by the data's schema"]
    kind -->|none| one
    kind --> make["kind.makeTree"]
    make -->|problems| one
    make --> valid["validate the document"]
    valid -->|problems| one
    valid --> write["replaceFile"]
    write -->|refused| one
    write --> zero["exit 0: wrote the document"]
```

Nothing is written before all of it has passed. `COMMANDS` is `[elementsCommand, previewCommand]`, the order a person
uses them in. The answers, word for word (`<data>` and `<document>` as given on the line):

| What happens | Code | Output |
|---|---|---|
| written | 0 | `wrote <document>` on standard output |
| `--help`, `-h` | 0 | `usage: dashboards elements <data> --out <document>`, then `makes a board's data into its board-elements/1 document`, then `--out <document>  the file to write: a new one, or one that begins as the command's documents do, which it replaces` |
| the data cannot be read, or is no JSON in UTF-8 | 1 | `readJsonFile`'s message |
| no kind of the registry reads it | 1 | `<data> is no board's data: its schema is none of work-board/1, org-work-board/1, org-work-board/2, plan-board/1` |
| the data has faults | 1 | `<data> is no valid work-board data:` (the kind's id), then a line for each fault the kind finds, `  <rule> at <place>: <words>`, such as `  field-required at the document: must hold the field "repo"` |
| the document made breaks the contract | 1 | `<data> makes no valid board-elements/1 document, a fault of this program and not of the data:`, then its problems |
| the file cannot be written, or is another's | 1 | `replaceFile`'s message, such as `<document> is there already and is no file this command wrote: it is left as it is` |
| the line is not taken | 2 | the reason, the usage line and `(--help prints this)` on standard error |

The program's usage becomes:

```text
usage: dashboards <command>
  elements <data> --out <document>  makes a board's data into its board-elements/1 document
  preview <document> --out <page>  draws a board-elements/1 document as one HTML file to look at
```

A document that fails the validation is a fault of the program: the command says so, prints the problems and writes
nothing, since a renderer would be given what the contract refuses. No fixture board and no real board reaches it.

### The document written, and which files it may replace

(Row `document-written`.)

The document is `` `${JSON.stringify(document)}\n` `` in UTF-8 with no byte order mark. One line, because a document
made by a program is read by a program; it is a little over half the size of the indented form; and its start tells it
from a document written over several lines, as every one in the repository is.

The check is `replaceFile`'s, with `DOCUMENT_START`, `{"schema":"board-elements/1",`. The start holds because
`boardElements` writes `schema` first and the command writes no white space. It is compared whole, the schema's major
and the comma with it: a board's data on one line, a document of another major and an object that holds the schema alone
each begin otherwise.

| What stands at `--out` | What becomes of it |
|---|---|
| nothing | the document is made |
| a file that begins as this command's documents do, longer or shorter | replaced whole |
| the data file itself, on one line or several; an expected or any other indented document; a document of another major; a page of `preview`; an empty file; any other text | left byte for byte; exit code 1 |
| a folder, a device or a pipe | left; exit code 1. For a folder the message differs between Linux and Windows |
| on Windows, a name that stands for a stream inside a file | refused; exit code 1 |
| a path in a folder that is not there | exit code 1; no folder is made |
| a symbolic link | as `preview` has it: followed where its file is there, and that file held to the same rule |

The comment of `replaceFile` (`src/cli/files.js:101-102`) says "the rest of the page that was there"; with two commands
on it, it says "the rest of the file that was there". Its code does not change.

### The command line refused

(Row `option-refusal`.)

`elements` reads its line with `readArguments(args, { positionals: ["data"], options: ["out"] })`, which refuses an
unknown option, `--out` missing, empty, with no value or given twice, and too few or too many arguments. The refusal is
one function's, so both commands give the same words, and so does the built file. Exit code 2, nothing read and nothing
written.

### The program and its name

(Row `elements-command`.)

`package.json` gains `"bin": { "dashboards": "bin/dashboards.js" }`; the program's file gains the first line
`#!/usr/bin/env node` and is committed executable (mode 100755, as `git ls-files -s` shows). The usage already says
`dashboards <command>`; the name is what it promises. Only an install of this package gives it: no document recommends
`npx dashboards`, which outside an install would fetch whatever package of that name the public registry has.

### The built file

(Row `built-file`.)

The file is one CommonJS script. Each module stands in a function of its own that is called once and returns the
module's exports; the functions stand in the order Node runs the modules, each after every module it imports. In a
module's function:

- an import is a `const` of the same names on the same lines, taken from the object the other module returned, or from
  `$require("node:…")` for one of Node's own;
- a name passed on is declared nowhere, as in the source: the function returns it straight from the other module's
  object, and an empty statement stands on the same lines, whose semicolon keeps a statement above that ends in none
  apart from the one below;
- the word `export` before a declaration is gone;
- every other character is the source's, line ends aside and the program's first line, which is left empty.

At the end each export of the entry point is set on `exports`, on a line of its own, `exports` is frozen, and the
program of `bin/` stands under `if (require.main === module)`. For an entry point that passes on the one name of a
module with an import and a comment of each kind:

```js
// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: Apache-2.0
// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
const $require = require;
$modules["src/a.js"] = (function () {
// A module.
const { sep } = $require("node:path");

/** One. */
const one = sep;

return { one };
})();
$modules["src/index.js"] = (function () {
;

return { one: $modules["src/a.js"].one };
})();

exports.one = $modules["src/index.js"].one;
Object.freeze(exports);

if (require.main === module) {
// p
const done = 1;
}
```

Why this form:

- A function for each module keeps two modules' equal names apart.
- A name means what it means in the source, because a module's function declares nothing that the module does not, and
  at its top level the file declares only `$modules` and `$require`. A `const` for each of the entry point's names there
  would take the place of a global of the same name, such as `Number` or `Map`, in every module, and a `const` for a
  name passed on would do so in its own; the build would say nothing.
- Statements that the source keeps apart stay apart, also where no semicolon ends the first. The empty statement sees to
  it for a name passed on. Everywhere else the build leaves `const`, `function`, `return` or a closing brace after
  code, none of which continues a statement, and an import ends in its semicolon.
- `$require` is Node's `require` by a name that no module has, so that a module may have a `require` of its own.
- `"use strict"` and a plain call give the code what a module gives it: strict code and no `this`.
- `exports.<name> = …;` is what Node's analysis finds for an `import` by name. It declares nothing, so an entry point
  may give a name such as `module` or `exports` too.
- The exports are frozen, because what an ES module exports cannot be reassigned either.
- The name ends in `.cjs`, because the package is `"type": "module"`.
- It is CommonJS and no ES module, because a script of the dashboards skill requires it, and at the floor `require` of
  an ES module prints a warning.
- No bundler is used, because one prints the source anew, and because the source's three forms need none.

What does not change with the machine: line ends become line feeds, paths are written with `/`, and no date, path or
Node version of the machine that builds stands in what the builder adds. The same source gives the same bytes
everywhere, which is what makes its SHA-256 worth printing.

### Making the built file

(Row `built-file`.)

`scripts/built-file.js` makes the text and `scripts/build.js` writes it. `builtFile(read)` takes the reading of files as
a parameter, so that it is pure but for that and is tested on made-up modules.

The build refuses the following, each by throwing, with nothing written:

| The source | The error |
|---|---|
| a form of import or export other than the three; a list in braces with a comment, a quoted name or `default` in it is another form too, `default` because `require` of one of Node's own modules gives no such name; so is a name written with an escape | `src/a.js, line 2: an import or an export of a form the built file is not made from` |
| a name that a file of the package does not export: an `import` would end the program there, a `const` would only be given `undefined` | `src/a.js imports c from src/b.js, where the built file finds no export of that name` |
| a package, or a file outside the package | `src/a.js imports ajv, which is no file of the package and no module of Node's own` |
| a circle | `src/index.js imports src/a.js imports src/b.js imports src/a.js: a circle of imports has no order to run in` |

The line named is the source's own, in the program too, whose first line is left empty and not taken out.

What is left, such as an indented import or `import.meta`, is no script, and `new Script(…)` in `build.js` throws before
the file is written. A dynamic `import()` is a script's too and would be left to load a file that is not there, so
`test/gating/src.test.js` refuses one in `src/` and `bin/`. The names asked of one of Node's own modules are not checked
by the builder; the test sets run the source, where Node checks them. And a line of a comment or a template that is
itself one of the three forms is taken for a statement and changed: no line of the source is one, and `CONTRIBUTING.md`
says that no check refuses it.

`build.js` writes `dist/dashboards-js.cjs`, making `dist/`, and prints
`wrote dist/dashboards-js.cjs: <n> bytes, SHA-256 <hash>`. The manifest's `"build": "node scripts/build.js"` runs it. It
works from any working folder. A failure is an exception with its stack and exit code 1, which is what a build needs.

`scripts/` is part of the package's source: type checked (the fourth glob of `include`), importing no package, held by
the guard; it is no part of what the package exports and is not in the built file. The repository's `.gitignore` gains
`dashboards-js/dist/`. Continuous integration makes the file after the test sets in both runs: that it can be made on
both systems is shown there, and what it does is held by the test sets.

### The page's script kept

(Row `page-script-kept`.)

`preview` puts the source text of `pageScript` in its page (`Function.prototype.toString`). The build changes nothing
inside a function, so the text is the source's. Two tests show it: the text stands whole in the built file, and a page
the built file writes is, byte for byte, the page the source writes for the same document. That settles assumption
[A3 of #7's plan](../7-js-preview/plan.md#assumptions) for the built file.

### Error handling and logging

(Rows `elements-command`, `built-file`.)

| Signature | On failure | Kind | Where it is read |
|---|---|---|---|
| `elementsCommandOf(registry: BoardKinds): Command` | total | none | nowhere |
| `Command.run(args: readonly string[]): CommandResult` of `elements` | code 1 or 2; throws for a defect of the program, and `RangeError` for a document longer than the longest string, before the file is opened | the codes: expected; the throw: programmer error or a limit | `run`, then `bin/dashboards.js`, which writes it and sets the exit code |
| `problemLine(problem: Problem): string` | total | none | nowhere |
| `readArguments`, `readJsonFile`, `replaceFile`, `boardKindOfDocument`, `kind.makeTree`, `validate` | as built: a value that says so | expected | the command's `run` |
| `builtFile(read: ReadText): string` | throws an `Error` that names the file; throws what `read` throws | a defect of the source | `build.js`, which lets it end the process |
| `build.js` | the exception with its stack, exit code 1; nothing written for a source it refuses | a defect of the source, or of the system | npm, and continuous integration |

No function returns a new `Result` type: the command's answers are its `CommandResult`, and the builder's failures are
faults of the source that a build ends on, so they are thrown.

**Logging:** nothing is logged. A command's result is its output, and the build prints the one line of what it wrote, so
[R-30](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md) has no event here.

**Mutability:** every value a function takes or gives is read-only; a list or a `Map` grows only inside the function
that makes it. **Concurrency:** none, everything is synchronous. Two runs that write one file at the same moment may
leave a mix of both, as with `preview`; running again mends it.

### Public surface

(Rows `elements-command`, `built-file`.)

| Surface | Open or closed | Tier |
|---|---|---|
| `elements <data> --out <document>`, its exit codes, and the program's name `dashboards` | Closed | Experimental until something outside the repository runs it, as [section 9 of the design](../architecture.md#9-extension-and-stability) has the command line |
| The built file: its name and place, that it runs and can be required, its frozen exports | Closed | Experimental with the command line, whose file it is |
| The functions it gives, which are the entry point's | unchanged | unchanged: Stable Core at module 1's `1.0.0`; the registry Experimental |
| `scripts/`, `elementsCommandOf`, `DOCUMENT_START`, `problemLine`, `$modules`, `$require` and the built file's inside | Internal | Not API |

No export is added to `src/index.js`. No breaking change.

### The run over real boards

(Row `real-boards`.)

**Run:** every file that is tracked JSON whose `schema` a shipped kind reads, of three places:

1. this repository's own boards at the change's head, `docs/plans/board.json` and every `docs/plans/**/plan.json` (its
   fixture boards are held by the tests);
2. the organization's rules repository, `SpartanLaboratories/.github`, which is public;
3. the dashboards skill's repository, which is private: its samples, its templates and the data of its own checks.

**How:** with the built file, alone in a temporary folder outside any checkout: `elements <data> --out <document>`, then
`preview <document> --out <page>` on each document made. A throwaway script counts, for each file, the exit code, the
ids of the rules in the problems, the sizes and the time. The script is not committed, and the temporary folder is
deleted after. The record names the built file by its size and its SHA-256, and it is the file the change lands: once
the file's bytes are others, the run is made again.

**Recorded** in `final-implementation.md`: for the first two places one row for each file, by its path; for the third,
counts by schema alone, made and refused, with the ids of the rules that refused, and no path, no name and no word of a
file. The counts of [Current state](#current-state) may have moved by then.

**Left:** the organization's own org work board and the boards of its other repositories, whose checkouts are not at
hand. They stay a follow-up of this unit, to be run on a machine that has them, before module 1's first release (#13) at
the latest.

**A finding** (a real board refused, a document `validate` refuses, a page that is wrong) is recorded there and gets an
issue of its own.

### Stages

(Rows `elements-command`, `document-written`, `option-refusal`, `built-file`, `page-script-kept`, `real-boards`,
`tests`, `documents`.) Each work stage carries its modules with their tests and leaves the package's tests and type
check passing; all of them land in one change.

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | The elements command | A board's data made into its document from the command line, written to a new file or over one of the command's own, and the program given a name to be installed under | work | problems: The line that prints a problem; elements: The command and its tests; program: The program's name and first line |
| S2 | The one built file | All of module 1 in one file, made from the source with Node alone, shown to give what the source gives, and made in continuous integration | work | text: The text of the file; build: The file made and compared with the source; guards: The manifest, the type check and the rule on imports; integration: The step in continuous integration |
| S3 | The documents | What the change adds, said where a reader looks for it | work | readme: The README; contributing: CONTRIBUTING.md; changelog: The CHANGELOG; landed: Notes in the earlier records |
| S4 | The checks | The whole change shown to hold | check | clean: A clean copy; planted: Each case seen failing once; wording: Words, links and what must not change |
| S5 | The boards at hand | Both commands run over every board's data file that can be reached, and what is found recorded | check | public: The boards of the public repositories; private: The data a private repository keeps; record: What was found |

#### S1 — The elements command

Rows: `elements-command`, `document-written`, `option-refusal`, `tests`.

`problems`: `src/cli/problems.js`, `src/cli/preview.js`, `test/component/cli/problems.test.js`. `elements`:
`src/cli/elements.js`, `src/cli/run.js`, `src/cli/files.js` (its comment), `elements.test.js` and `files.test.js` in
`test/integration/cli/`, `run.test.js` in `test/component/cli/` and `test/gating/cli/`. `program`: `package.json`
(`bin`), `package-lock.json`, `bin/dashboards.js`, the `bin` case of `test/gating/package.test.js`,
`test/e2e/bin/dashboards.test.js`.

#### S2 — The one built file

Rows: `built-file`, `page-script-kept`, `tests`.

`text`: `scripts/built-file.js`, `built-file.test.js` in `test/component/scripts/`, `test/gating/scripts/` and
`test/deterministic/scripts/`. `build`: `scripts/build.js`, `test/e2e/scripts/build.test.js`. `guards`: `package.json`
(`build`), `tsconfig.json`, the repository's `.gitignore`, the `build` case of `test/gating/package.test.js`,
`test/gating/tsconfig.test.js`, `test/gating/src.test.js`. `integration`: `.github/workflows/ci.yml`.

The `text` and `build` steps add files under `scripts/` that the type check reads only once `guards` has added its glob;
the stage passes the type check as a whole.

#### S3 — The documents

Rows: `documents`.

`readme`, `contributing` and `changelog`: the words of [Documentation impact](#documentation-impact). `landed`: its
table of notes, made when the build is recorded, with `final-implementation.md` and `consequences.md`.

#### S4 — The checks

Rows: none; it checks all.

`clean`: from a copy with nothing installed, `node scripts/build.js` first, then `npm ci` and the [Runs](#runs).
`planted`: [each case seen failing](#each-case-seen-failing-once). `wording`: the scan for names that committed content
never holds, the search for the name of a private repository, every link and anchor, `git check-ignore -v` on
`dashboards-js/dist/dashboards-js.cjs` and on each file of `dashboards-js/bin/` and `dashboards-js/scripts/`, of which
the first alone is ignored, and `git diff --stat` for what must not change: `src/index.js`, `src/elements/`,
`src/kinds/`, `src/boards/`, `src/preview/`, `src/cli/arguments.js`, `src/cli/command.js`, `src/cli/errors.js`,
`test/gating/boards/` and `contract/`.

#### S5 — The boards at hand

Rows: `real-boards`.

`public`, `private`: [the run](#the-run-over-real-boards). `record`: its outcome in `final-implementation.md`.

## File-by-file changes

Paths are under `dashboards-js/` unless they begin otherwise.

### `src/cli/problems.js`, new

```js
// A problem of a document as a command prints it.

/** @import { Problem } from "../elements/types.js" */

/**
 * A problem of a document, as one line under the line that names the document: its rule or the schema's keyword, its
 * place and its words. Pure.
 * @param {Problem} problem
 * @returns {string}
 */
export function problemLine({ keyword, rule, at, message }) {
  return `  ${keyword ?? rule} at ${at === "" ? "the document" : at}: ${message}`;
}
```

### `src/cli/elements.js`, new

```js
// The elements command: a board's data read from a file, made into its board-elements/1 document by the kind of board
// that reads it, and written. It writes nothing for data with problems, and over a file that is there only where that
// begins as its own documents do.
import { validate } from "../elements/validate.js";
import { boardKindOfDocument } from "../kinds/registry.js";
import { boardKinds } from "../kinds/shipped.js";
import { readArguments } from "./arguments.js";
import { done, fileRefused, lineRefused } from "./command.js";
import { readJsonFile, replaceFile } from "./files.js";
import { problemLine } from "./problems.js";

/** @import { BoardKinds } from "../kinds/types.js" */
/** @import { Command, CommandResult } from "./command.js" */

/**
 * What every document this command writes begins with, and by which it knows one of its own: a document on one line,
 * its schema first. A document written over several lines, as a person or another program writes one, begins otherwise.
 */
export const DOCUMENT_START = '{"schema":"board-elements/1",';

// The usage after the program's name, the line that states it, and what the help says after that line.
const USAGE = "elements <data> --out <document>";
const USAGE_LINE = `usage: dashboards ${USAGE}`;
const ABOUT = Object.freeze([
  "makes a board's data into its board-elements/1 document",
  "--out <document>  the file to write: a new one, or one that begins as the command's documents do, which it replaces",
]);

/**
 * Reads the data, makes its document, validates it and writes it.
 * @param {BoardKinds} registry
 * @param {readonly string[]} args  the command line after the command's name
 * @returns {CommandResult}
 */
function run(registry, args) {
  const asked = readArguments(args, { positionals: ["data"], options: ["out"] });
  if (asked.kind === "help") {
    return done([USAGE_LINE, ...ABOUT]);
  }
  if (asked.kind === "refused") {
    return lineRefused(asked.message, [USAGE_LINE]);
  }
  const path = /** @type {string} */ (asked.positionals[0]);
  const out = /** @type {string} */ (asked.options.get("out"));
  const read = readJsonFile(path);
  if (!read.success) {
    return fileRefused([read.message]);
  }
  const kind = boardKindOfDocument(registry, read.value);
  if (kind === undefined) {
    const schemas = registry.kinds.flatMap((one) => one.schemas).join(", ");
    return fileRefused([`${path} is no board's data: its schema is none of ${schemas}`]);
  }
  const made = kind.makeTree([read.value]);
  if (!made.success) {
    return fileRefused([`${path} is no valid ${kind.id} data:`, ...made.problems.map(problemLine)]);
  }
  const problems = validate(made.value);
  if (problems.length > 0) {
    return fileRefused([
      `${path} makes no valid board-elements/1 document, a fault of this program and not of the data:`,
      ...problems.map(problemLine),
    ]);
  }
  const refusal = replaceFile(out, `${JSON.stringify(made.value)}\n`, DOCUMENT_START);
  return refusal === undefined ? done([`wrote ${out}`]) : fileRefused([refusal]);
}

/**
 * The elements command over a registry of board kinds: its exit codes are 0 when the document is written, or for help;
 * 1 for data that cannot be read, names no schema of the registry or has problems, for a document made that breaks the
 * contract, or for a file that cannot be written or is another's; 2 for a command line it does not take. It throws for
 * a defect of the program, and for a document longer than the longest string.
 * @param {BoardKinds} registry
 * @returns {Command}
 */
export function elementsCommandOf(registry) {
  return Object.freeze({
    name: "elements",
    usage: USAGE,
    about: ABOUT,
    run: (/** @type {readonly string[]} */ args) => run(registry, args),
  });
}

/**
 * The elements command over the kinds of board the package ships.
 * @type {Command}
 */
export const elementsCommand = elementsCommandOf(boardKinds);
```

### `src/cli/preview.js`

- Its own `problemLine` and that function's comment go (`:20-27`).
- It gains `import { problemLine } from "./problems.js";` after the import of `files.js`.
- `/** @import { Problem, Tree } from "../elements/types.js" */` becomes
  `/** @import { Tree } from "../elements/types.js" */`.

### `src/cli/run.js`

It gains `import { elementsCommand } from "./elements.js";` before the import of `preview.js`, and line 12 becomes:

```js
export const COMMANDS = Object.freeze([elementsCommand, previewCommand]);
```

### `src/cli/files.js`

In the comment of `replaceFile` (`:101`), "with the rest of the page that was there" becomes "with the rest of the file
that was there". No code changes.

### `bin/dashboards.js`

The line `#!/usr/bin/env node` is added as its first line, and the file's mode becomes 100755
(`git update-index --chmod=+x` records it on a system that keeps no such bit). Nothing else changes.

### `scripts/built-file.js`, new

The guard of `src.test.js` reads a file's imports from its text, and two places here allow for it. The first group of
`FROM` is `\w+` and not the two words, since `(import|export) (…) from "` would be read as an import of a package;
`STATEMENT` has found which of the two stands there. And `builtModule` asks whether the word is `export`, since the word
`import` before a quotation mark would be read as an import too.

```js
// The text of the package's one built file: all of module 1 as one CommonJS file for Node, which a program requires, or
// which runs as the package's own program does. It is made from the source alone. Each module's text goes in as it
// stands, in a function of its own, with nothing changed but its imports and its exports: no name of one module meets
// another's, and the source text of a function, which the preview puts in its page, stays what it is. A name means what
// it means in the source: a module's function declares nothing that the module does not, and at its top level the file
// declares only $modules and $require.
import { posix } from "node:path";

/**
 * The reading of the package's files: the text of one, by its path from the package's folder, with / between folders.
 * @typedef {(path: string) => string} ReadText
 */

/**
 * A module in the built file's form: its code, and the names it exports, in the order it does, each with the code that
 * gives its value.
 * @typedef {{ readonly code: string; readonly names: ReadonlyMap<string, string> }} BuiltModule
 */

// The package's entry point, whose exports the file gives, and its program, which runs where the file is run.
const ENTRY = "src/index.js";
const PROGRAM = "bin/dashboards.js";

// The start of an import or an export statement: either word at the start of a line, where the source has nothing else
// that begins so.
//language=RegExp
const STATEMENT = /^(?:import|export)\b/gmu;
// Names in braces, on one line or over several, imported or passed on from the module in double quotes: names alone,
// with no comment among them, and none of them default, which require() does not give. The first word is the
// statement's, which STATEMENT has found to be import or export.
//language=RegExp
const FROM = /(\w+) (\{(?![^}]*\bdefault\b)[\p{ID_Continue}$,\s]*\}) from "([^"\n]+)";/uy;
// The word export before the declaration of a const or a function, and the whole name declared.
//language=RegExp
const DECLARED = /export (?=(?:const|function) ([\p{ID_Continue}$]+)[\s=(])/uy;
// The word as between a name of a list, which may be as itself, and the name the list gives it.
//language=RegExp
const AS = /(?<=[\p{ID_Continue}$])\s+as\s+/gu;
// The first line of a program that names its interpreter.
//language=RegExp
const INTERPRETER = /^#!.*/u;

/**
 * The names of a list in braces, in its order: each as its own module exports it, and as the list has it, which an as
 * renames.
 * @param {string} list
 * @returns {readonly { readonly exported: string; readonly local: string }[]}
 */
function namesIn(list) {
  return list
    .slice(1, -1)
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry !== "")
    .map((entry) => {
      const [exported = "", local = exported] = entry.split(AS);
      return { exported, local };
    });
}

/**
 * A module in the built file's form. What it imports from another is a const of the same names on the same lines. What
 * it passes on from another it does not declare, as in the source: an empty statement stands on the same lines. The
 * word export before a declaration goes. All else stands as it is, on the line it had. Pure but for what valueOf does.
 * @param {string} path  the module's path, for a refusal
 * @param {string} text  its text, its lines ended by line feeds
 * @param {(specifier: string, asked: readonly string[]) => string} valueOf  the code whose value is the module a
 *   specifier names, of which the names asked are taken
 * @returns {BuiltModule}
 * @throws {Error} for an import or an export of any other form, naming the file and the line, and whatever valueOf
 *   throws.
 */
function builtModule(path, text, valueOf) {
  /** @type {Map<string, string>} */
  const names = new Map();
  let code = "";
  let end = 0;
  for (const { index } of text.matchAll(STATEMENT)) {
    FROM.lastIndex = index;
    DECLARED.lastIndex = index;
    const from = FROM.exec(text);
    const declared = DECLARED.exec(text);
    code += text.slice(end, index);
    if (from !== null) {
      const [whole, word, list = "", specifier = ""] = from;
      const taken = namesIn(list);
      const value = valueOf(specifier, taken.map(({ exported }) => exported));
      if (word === "export") {
        // The semicolon stays: without it, a statement above that ends in none would join the one below.
        code += `;${"\n".repeat(whole.split("\n").length - 1)}`;
        for (const { exported, local } of taken) {
          names.set(local, `${value}.${exported}`);
        }
      } else {
        code += `const ${list.replaceAll(AS, ": ")} = ${value};`;
      }
      end = index + whole.length;
    } else if (declared !== null) {
      const [whole, name = ""] = declared;
      names.set(name, name);
      end = index + whole.length;
    } else {
      const line = text.slice(0, index).split("\n").length;
      throw new Error(`${path}, line ${line}: an import or an export of a form the built file is not made from`);
    }
  }
  return { code: code + text.slice(end), names };
}

/**
 * The modules that some modules reach by their imports, those among them, in the order Node runs them: each once,
 * after every module it imports.
 * @param {ReadText} read
 * @param {readonly string[]} paths
 * @returns {ReadonlyMap<string, BuiltModule>}  by path
 * @throws {Error} naming the file, for an import of a package, of a file outside the package or of a name its module
 *   does not export, for modules that import one another in a circle and for a form builtModule refuses, and whatever
 *   read throws.
 */
function modulesOf(read, paths) {
  /** @type {Map<string, BuiltModule>} */
  const modules = new Map();
  /**
   * @param {string} path
   * @param {readonly string[]} above  the modules whose imports lead here, the first of them first
   */
  const add = (path, above) => {
    if (above.includes(path)) {
      throw new Error(`${[...above, path].join(" imports ")}: a circle of imports has no order to run in`);
    }
    if (modules.has(path)) {
      return;
    }
    // Lines end in a line feed whatever the checkout has, so that the file has the same bytes on every system. The
    // interpreter's line is for a file of its own alone, and is left empty, so that a refusal names the source's line.
    const text = read(path).replaceAll("\r\n", "\n").replace(INTERPRETER, "");
    const built = builtModule(path, text, (specifier, asked) => {
      if (specifier.startsWith("node:")) {
        return `$require(${JSON.stringify(specifier)})`;
      }
      const target = posix.join(posix.dirname(path), specifier);
      if (!specifier.startsWith(".") || target.startsWith("../")) {
        throw new Error(`${path} imports ${specifier}, which is no file of the package and no module of Node's own`);
      }
      add(target, [...above, path]);
      // A const would be given undefined for a name its module does not export, where an import ends the program.
      const missing = asked.find((name) => modules.get(target)?.names.has(name) !== true);
      if (missing !== undefined) {
        throw new Error(`${path} imports ${missing} from ${target}, where the built file finds no export of that name`);
      }
      return `$modules[${JSON.stringify(target)}]`;
    });
    modules.set(path, built);
  };
  for (const path of paths) {
    add(path, []);
  }
  return modules;
}

/**
 * The text of the built file: its head, with the package's name and version from the manifest; every module the entry
 * point and the program reach, each run once; the entry point's exports as the file's own, frozen; and the program,
 * where the file is run and not required. The same source gives the same text on every system. Pure but for what read
 * does.
 * @param {ReadText} read
 * @returns {string}
 * @throws {Error} for a source the file cannot be made from, naming the file, and whatever read throws.
 */
export function builtFile(read) {
  const { name, version, license, engines } = JSON.parse(read("package.json"));
  const modules = modulesOf(read, [ENTRY, PROGRAM]);
  const parts = [...modules]
    .filter(([path]) => path !== PROGRAM)
    .map(
      ([path, { code, names }]) => `$modules[${JSON.stringify(path)}] = (function () {
${code}
return { ${[...names].map(([given, value]) => (given === value ? given : `${given}: ${value}`)).join(", ")} };
})();
`,
    );
  // Each name is set on a line of its own, a form in which Node finds the names for an import by name, and none is made
  // a const, which would stand in every module for a global of the same name.
  const exported = [.../** @type {BuiltModule} */ (modules.get(ENTRY)).names.keys()].map(
    (given) => `exports.${given} = $modules[${JSON.stringify(ENTRY)}].${given};\n`,
  );
  return `// ${name} ${version}: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: ${license}
// Node ${engines.node}. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
const $require = require;
${parts.join("")}
${exported.join("")}Object.freeze(exports);

if (require.main === module) {
${/** @type {BuiltModule} */ (modules.get(PROGRAM)).code}}
`;
}
```

### `scripts/build.js`, new

```js
// Makes the package's one built file, dist/dashboards-js.cjs, from the source, with Node alone and nothing installed:
//
//   node scripts/build.js
//
// It writes the file anew each time, once its text is known to compile, and says its size and its SHA-256.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";
import { builtFile } from "./built-file.js";

const PACKAGE = new URL("../", import.meta.url);
const PATH = "dist/dashboards-js.cjs";
const out = new URL(PATH, PACKAGE);

const text = builtFile((path) => readFileSync(new URL(path, PACKAGE), "utf8"));
// Compiled and not run: a text that is no script, as one with an import left in it, throws here, before anything is
// written.
new Script(text, { filename: fileURLToPath(out) });
mkdirSync(new URL("./", out), { recursive: true });
writeFileSync(out, text);
const hash = createHash("sha256").update(text).digest("hex");
console.log(`wrote ${PATH}: ${Buffer.byteLength(text)} bytes, SHA-256 ${hash}`);
```

### `package.json` and `package-lock.json`

`package.json` gains, after `exports`:

```json
"bin": {
  "dashboards": "bin/dashboards.js"
},
```

and, as the last entry of `scripts`, `"build": "node scripts/build.js"`. The lock file's root entry (`packages[""]`)
gains the same `bin` object after `license`, as npm writes it, and nothing else. No dependency changes.

### `tsconfig.json`

```json
"include": ["src/**/*.js", "bin/**/*.js", "scripts/**/*.js", "test/**/*.js"]
```

### `.gitignore` (the repository's)

Before the closing comment on `bin/`, which stays:

```text
# The built file of dashboards-js, made on demand by dashboards-js/scripts/build.js.
dashboards-js/dist/
```

### `.github/workflows/ci.yml`

Right after the step `Test sets`, with no condition:

```yaml
      # The built file is made on both systems: that it can be is shown here, and what it does is held by the test sets.
      - name: Built file
        run: npm run build
```

With no condition the step is skipped where the test sets fail, and such a run has failed already. No run is renamed.

### `test/gating/src.test.js`

- It gains `const SCRIPTS = new URL("../../scripts/", import.meta.url);`.
- The case "imports no package, in any file of src/ or bin/" becomes "imports no package, in any file of src/, bin/ or
  scripts/", reads `[SRC, BIN, SCRIPTS]`, and also asserts that a file under `SCRIPTS` is among those read.
- A new case, "imports nothing dynamically, in any file of src/ or bin/: the built file holds what is imported
  statically": for each file of the two, `specifiersOf(codeOf(file)).dynamic` is empty.
- `codeOf(file)`, new and private to the test, gives a file's code with its comments taken out and keeps it in a `Map`
  by the file's address; every case that reads a file reads it so. Taking out the comments of all the files takes some
  seven seconds, and three cases do it today, each for itself: the new case would be the fourth, and the file would take
  27 seconds where it takes 20. Read once, it takes 7.
- The opening comment and the JSDoc of `packageFaults` name the three folders for the rule on packages, and the opening
  comment the rule on dynamic imports.

### `test/gating/tsconfig.test.js`

- The opening comment and the case's name and message say `src/, bin/, scripts/ and test/`, and the comment that no file
  beside them is read.
- The globs are four, `scripts/**/*.js` with them, and `include` is held to them and no other: a glob less is the fault
  `include lacks <glob>`, a glob more `include also holds <glob>`. The message says "by those four globs alone".
- The message of "emits nothing" becomes "the type check emits nothing: the built file is made from the source by
  scripts/build.js, and noEmit is true".

### `test/gating/package.test.js`

- The typedef `Manifest` gains `@property {Readonly<Record<string, string>>} [bin]`, and the opening comment names the
  program's name and the build's script.
- The new cases are in the [Test plan](#cases).

The other test files are those of the [Test plan](#test-plan). `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` take
the words of [Documentation impact](#documentation-impact).

**Not changed:** `src/index.js`, `src/elements/`, `src/kinds/`, `src/boards/`, `src/preview/`, `src/cli/arguments.js`,
`command.js` and `errors.js`, `test/gating/boards/`, `contract/`.

## Edits to the code as it stands

(Rows `elements-command`, `document-written`, `built-file`, `tests`, `documents`.)

At `9c68b05` the branch held this unit's code, tests and words as [an earlier form of this
plan](superseded/plan-2026-12-29.md) has them. The edits below, to nine files, brought them to [the form after
it](superseded/plan-2026-12-29-2.md), which the branch holds at `3706632`; the edits from there are in [the next
section](#edits-to-the-code-at-3706632). No exit code changed, and of what the commands print only the help of
`elements`. Paths in this section are from the repository's root.

| What the edits bring | Where |
|---|---|
| A name in the built file means what it means in the source: the entry point's names are set on `exports` and declared nowhere, a name passed on is declared nowhere, and Node's modules are taken by `$require` | `dashboards-js/scripts/built-file.js` and its component test |
| A list in braces with a comment, a quoted name or `default` in it is refused, by its file and its line; a name of any letters is taken whole, and one that is the word `as` itself; a refusal in the program names the source's own line | the same two |
| One whole built text is compared, its comments and `"use strict"` with it | the component test |
| Which file `elements` replaces is said as it is, by how the file begins, and is held against files on one line | `dashboards-js/src/cli/elements.js`, its integration test, `CHANGELOG.md` |
| What is said of a board's faults is what a kind gives, the ones it finds | the integration test, `README.md` in two places, `CHANGELOG.md` |
| `replaceFile` is held on a pipe and through a symbolic link | `dashboards-js/test/integration/cli/files.test.js` |
| `include` is held to the four globs and no other | `dashboards-js/test/gating/tsconfig.test.js`, `CONTRIBUTING.md` |
| The rule on imports and exports says what may stand in braces, and what no check refuses | `CONTRIBUTING.md` |

`dashboards-js/scripts/built-file.js` becomes [the text the later form
has](superseded/plan-2026-12-29-2.md#scriptsbuilt-filejs-new), whole. Each other file takes one of the changes below,
which `git apply` takes as they stand.

```diff
--- a/dashboards-js/src/cli/elements.js
+++ b/dashboards-js/src/cli/elements.js
@@ -1,5 +1,6 @@
 // The elements command: a board's data read from a file, made into its board-elements/1 document by the kind of board
-// that reads it, and written. It writes nothing for data with problems, and only over a document of its own.
+// that reads it, and written. It writes nothing for data with problems, and over a file that is there only where that
+// begins as its own documents do.
 import { validate } from "../elements/validate.js";
 import { boardKindOfDocument } from "../kinds/registry.js";
 import { boardKinds } from "../kinds/shipped.js";
@@ -22,7 +23,7 @@
 const USAGE_LINE = `usage: dashboards ${USAGE}`;
 const ABOUT = Object.freeze([
   "makes a board's data into its board-elements/1 document",
-  "--out <document>  the file to write: a new one, or a document this command wrote before, which it replaces",
+  "--out <document>  the file to write: a new one, or one that begins as the command's documents do, which it replaces",
 ]);

 /**
```

```diff
--- a/dashboards-js/test/component/scripts/built-file.test.js
+++ b/dashboards-js/test/component/scripts/built-file.test.js
@@ -1,8 +1,9 @@
-// Holds scripts/built-file.js on made-up modules: each form of import and export made into the built file's, the order
-// of the modules, what is left as it stands, the file run and required, and each source it refuses.
+// Holds scripts/built-file.js on made-up modules: one whole text, each form of import and export made into the built
+// file's, the order of the modules, what is left as it stands, the meaning each name keeps, the file run and required,
+// and each source it refuses.
 import assert from "node:assert/strict";
 import { createRequire } from "node:module";
-import { join } from "node:path";
+import { join, sep } from "node:path";
 import { describe, it } from "node:test";
 import { Script } from "node:vm";
 import { builtFile } from "../../../scripts/built-file.js";
@@ -26,6 +27,39 @@
   "bin/dashboards.js": "// p\nconst done = 1;\n",
 });

+// The text made of LEAST with an src/a.js that has a comment of each kind and an import.
+const WHOLE = `// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.
+// SPDX-License-Identifier: Apache-2.0
+// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
+// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
+"use strict";
+
+const $modules = {};
+const $require = require;
+$modules["src/a.js"] = (function () {
+// A module.
+const { sep } = $require("node:path");
+
+/** One. */
+const one = sep;
+
+return { one };
+})();
+$modules["src/index.js"] = (function () {
+
+
+return { one: $modules["src/a.js"].one };
+})();
+
+exports.one = $modules["src/index.js"].one;
+Object.freeze(exports);
+
+if (require.main === module) {
+// p
+const done = 1;
+}
+`;
+
 // Every form at once, two modules with a name of their own, hidden, that is the same, and a module that two others
 // import.
 /** @type {Files} */
@@ -75,6 +109,11 @@
 }

 describe("scripts/built-file.js", () => {
+  it("makes the whole text: the head from the manifest, and each module as it stands, its comments with it", () => {
+    const text = '// A module.\nimport { sep } from "node:path";\n\n/** One. */\nexport const one = sep;\n';
+    assert.equal(builtOf({ ...LEAST, "src/a.js": text }), WHOLE);
+  });
+
   it("makes each of the three forms of import and export, and freezes what the file gives", () => {
     const { exports } = moduleOf(builtOf(FORMS));
     assert.deepEqual(Object.keys(exports), ["one", "deux", "sep"]);
@@ -97,16 +136,62 @@
     assert.ok(builtOf(FORMS).includes('function two() {\n  return join("a", "b");\n}'));
   });

+  it("keeps what a global, or a name Node gives the file, means, whatever the entry point exports", () => {
+    const files = {
+      ...LEAST,
+      "src/index.js": 'export { one } from "./a.js";\nexport { Number, exports, module, require } from "./b.js";\n',
+      "src/a.js": 'export const one = Number("1");\n',
+      "src/b.js":
+        'export const Number = "N";\nexport const exports = "e";\n' +
+        'export const module = "m";\nexport const require = "r";\n',
+    };
+    const given = { one: 1, Number: "N", exports: "e", module: "m", require: "r" };
+    assert.deepEqual({ ...moduleOf(builtOf(files)).exports }, given);
+  });
+
+  it("declares nothing for a name passed on, which may be a global's or be imported beside it", () => {
+    const text = builtOf({
+      ...LEAST,
+      "src/index.js": 'export { Number, base, one, start } from "./a.js";\n',
+      "src/a.js":
+        'import { base } from "./b.js";\nexport {\n  Number,\n  base,\n  base as start,\n} from "./b.js";\n' +
+        'export const one = Number("1") + base;\n',
+      "src/b.js": 'export const Number = "own";\nexport const base = 40;\n',
+    });
+    assert.deepEqual({ ...moduleOf(text).exports }, { Number: "own", base: 40, one: 41, start: 40 });
+    // The five lines of the statement stay, empty.
+    assert.ok(text.includes('const { base } = $modules["src/b.js"];\n\n\n\n\n\nconst one ='), text);
+  });
+
+  it("takes a name of any letters, and one that is the word as itself", () => {
+    const files = {
+      ...LEAST,
+      "src/a.js": 'import { as, as as b, café, café as é } from "./b.js";\nexport const one = [as, b, café, é];\n',
+      "src/b.js": "export const as = 1;\nexport const café = 2;\n",
+    };
+    assert.deepEqual(moduleOf(builtOf(files)).exports["one"], [1, 1, 2, 2]);
+  });
+
+  it("takes a module of Node's own by Node's require, whatever a module calls require", () => {
+    const files = {
+      ...LEAST,
+      "src/index.js": 'export { one, sep } from "./a.js";\n',
+      "src/a.js":
+        'import { join } from "node:path";\nexport { sep } from "node:path";\n' +
+        'function require() {\n  return "own";\n}\nexport const one = join("a", require());\n',
+    };
+    assert.deepEqual({ ...moduleOf(builtOf(files)).exports }, { one: join("a", "own"), sep });
+  });
+
   it("reads a line end of two characters as a line feed", () => {
     const text = builtOf({ ...LEAST, "src/a.js": "export const one = `a\r\nb`;\r\n" });
     assert.equal(moduleOf(text).exports["one"], "a\nb");
     assert.ok(!text.includes("\r"));
   });

-  it("leaves out the first line of the program that names its interpreter", () => {
+  it("leaves the first line of the program empty where it names an interpreter", () => {
     const text = builtOf({ ...LEAST, "bin/dashboards.js": "#!/usr/bin/env node\n// p\nconst done = 1;\n" });
-    assert.ok(!text.includes("#!"));
-    assert.equal(text, builtOf(LEAST));
+    assert.equal(text, builtOf({ ...LEAST, "bin/dashboards.js": "\n// p\nconst done = 1;\n" }));
   });

   it("runs the program where the file is run, and not where it is required", () => {
@@ -116,17 +201,6 @@
     assert.equal(moduleOf(text, true).ran, 1);
   });

-  it("writes the head from the manifest", () => {
-    const head =
-      "// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.\n" +
-      "// SPDX-License-Identifier: Apache-2.0\n" +
-      "// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help " +
-      "prints\n" +
-      "// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the " +
-      "file again.\n";
-    assert.equal(builtOf(LEAST).slice(0, head.length), head);
-  });
-
   it("refuses any other form of import or export, by its file and its line", () => {
     for (const statement of [
       "export default 1;",
@@ -140,7 +214,13 @@
       "export const { b } = { b: 1 };",
       "export async function b() {}",
       "export let b = 1;",
+      "export const n\\u0061me = 1;",
       "export {};",
+      'import { default as b } from "./b.js";',
+      'import { default as path } from "node:path";',
+      'export { b as default } from "./b.js";',
+      'import {\n  b, // the b\n} from "./b.js";',
+      'import { "b" as b } from "./b.js";',
       "const b = `\nimport it`;",
     ]) {
       const line = statement.startsWith("const") ? 3 : 2;
@@ -152,7 +232,7 @@
       const message = `src/a.js, line ${line}: an import or an export of a form the built file is not made from`;
       assert.throws(() => builtOf(files), { message }, statement);
     }
-    const program = { ...LEAST, "bin/dashboards.js": "// p\n\nexport default 1;\n" };
+    const program = { ...LEAST, "bin/dashboards.js": "#!/usr/bin/env node\n\nexport default 1;\n" };
     assert.throws(() => builtOf(program), {
       message: "bin/dashboards.js, line 3: an import or an export of a form the built file is not made from",
     });
```

```diff
--- a/dashboards-js/test/integration/cli/elements.test.js
+++ b/dashboards-js/test/integration/cli/elements.test.js
@@ -1,6 +1,6 @@
 // Holds src/cli/elements.js on the contract's fixture boards and on files of a new temporary folder: the document
-// written on one line, every fault of a board's data printed and nothing written, and no file but a document of its own
-// replaced.
+// written on one line, the faults its kind finds in a board's data printed together and nothing written, and no file
+// replaced but one that begins as its own documents do.
 import assert from "node:assert/strict";
 import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
 import { tmpdir } from "node:os";
@@ -82,7 +82,12 @@
     const page = join(folder, "page.html");
     assert.deepEqual(previewCommand.run([expected, "--out", page]), wrote(page));
     const empty = fileOf("empty.json", "");
-    for (const out of [data, expected, page, empty]) {
+    // On one line, as the command's own are: the data, a document of another major, and one that ends with its schema.
+    const { schema, ...rest } = /** @type {{ readonly [name: string]: unknown }} */ (board.documents()[0]);
+    const dataLine = fileOf("data-line.json", JSON.stringify({ schema, ...rest }));
+    const later = fileOf("later.json", oneLineOf(board).replace("board-elements/1", "board-elements/2"));
+    const bare = fileOf("bare.json", '{"schema":"board-elements/1"}\n');
+    for (const out of [data, expected, page, empty, dataLine, later, bare]) {
       const before = readFileSync(out);
       assert.deepEqual(elementsCommand.run([data, "--out", out]), {
         code: 1,
@@ -103,7 +108,7 @@
     assert.deepEqual(readdirSync(path), []);
   });

-  it("prints every fault of the data at once, and writes nothing", () => {
+  it("prints together the faults the kind finds in the data, and writes nothing", () => {
     const board = firstWorkBoard();
     const { repo, ...rest } = /** @type {{ readonly [name: string]: unknown }} */ (board.documents()[0]);
     assert.ok(repo !== undefined);
@@ -168,7 +173,7 @@
         code: 0,
         out:
           `${USAGE_LINE}makes a board's data into its board-elements/1 document\n` +
-          "--out <document>  the file to write: a new one, or a document this command wrote before, " +
+          "--out <document>  the file to write: a new one, or one that begins as the command's documents do, " +
           "which it replaces\n",
         err: "",
       });
```

```diff
--- a/dashboards-js/test/integration/cli/files.test.js
+++ b/dashboards-js/test/integration/cli/files.test.js
@@ -1,20 +1,24 @@
 // Holds src/cli/files.js on the machine's own files, in a new temporary folder: a JSON file read strictly, and a file
 // written only where there is none or over one of the command's own, and never into a stream of another.
 import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
 import {
   chmodSync,
   closeSync,
+  lstatSync,
   mkdirSync,
   mkdtempSync,
   openSync,
   readFileSync,
   rmSync,
   statSync,
+  symlinkSync,
   writeFileSync,
 } from "node:fs";
 import { devNull, tmpdir } from "node:os";
 import { join } from "node:path";
 import { after, describe, it } from "node:test";
+import { codeOf } from "../../../src/cli/errors.js";
 import { readJsonFile, replaceFile } from "../../../src/cli/files.js";

 const folder = mkdtempSync(join(tmpdir(), "dashboards-files-"));
@@ -127,6 +131,33 @@
     assert.equal(replaceFile(devNull, `${START}x`, START), left(devNull));
   });

+  const unpiped = process.platform === "win32" ? "Windows has no pipe among the files of a folder" : false;
+  it("refuses a pipe, which is still there", { skip: unpiped }, () => {
+    const path = join(folder, "pipe");
+    assert.equal(spawnSync("mkfifo", [path]).status, 0);
+    assert.equal(replaceFile(path, `${START}x`, START), left(path));
+    assert.ok(statSync(path).isFIFO());
+  });
+
+  it("follows a symbolic link to the file it names, and holds that file to the same rule", (context) => {
+    const own = fileOf("linked.html", `${START}old, and longer`);
+    const other = fileOf("linked.txt", "another file, longer than the start is");
+    const [toOwn, toOther] = [join(folder, "to-own.html"), join(folder, "to-other.txt")];
+    try {
+      symlinkSync(own, toOwn);
+      symlinkSync(other, toOther);
+    } catch (error) {
+      assert.equal(codeOf(error), "EPERM");
+      context.skip("this system lets the program make no link: on Windows that takes a right of its own");
+      return;
+    }
+    assert.equal(replaceFile(toOwn, `${START}new`, START), undefined);
+    assert.ok(lstatSync(toOwn).isSymbolicLink());
+    assert.equal(readFileSync(own, "utf8"), `${START}new`);
+    assert.equal(replaceFile(toOther, `${START}x`, START), left(toOther));
+    assert.equal(readFileSync(other, "utf8"), "another file, longer than the start is");
+  });
+
   it("refuses a folder, which is still there, and a file in a folder that is not", () => {
     const inner = join(folder, "inner");
     mkdirSync(inner);
```

```diff
--- a/dashboards-js/test/gating/tsconfig.test.js
+++ b/dashboards-js/test/gating/tsconfig.test.js
@@ -1,8 +1,8 @@
 // Guards the settings of tsconfig.json that keep the type check whole: every setting in the file itself, in one
-// compilerOptions object, every .js file of src/, bin/, scripts/ and test/ read and checked, strictly, with each of its
-// checks on, nothing emitted and the Node type definitions loaded. It holds those settings by name and no other. It
-// reads the file as it is in the tree, so it runs with nothing installed.
+// compilerOptions object, every .js file of src/, bin/, scripts/ and test/, and none beside them, read and checked,
+// strictly, with each of its checks on, nothing emitted and the Node type definitions loaded. It holds those settings
+// by name and no other. It reads the file as it is in the tree, so it runs with nothing installed.
 import assert from "node:assert/strict";
 import { readFileSync } from "node:fs";
 import { describe, it } from "node:test";

@@ -56,22 +56,20 @@
       if (options[option] !== true) {
         faults.push(`${option} is not true`);
       }
     }
-    const include = config.include ?? [];
-    for (const glob of ["src/**/*.js", "bin/**/*.js", "scripts/**/*.js", "test/**/*.js"]) {
-      if (!include.includes(glob)) {
-        faults.push(`include lacks ${glob}`);
-      }
+    const globs = new Set(["src/**/*.js", "bin/**/*.js", "scripts/**/*.js", "test/**/*.js"]);
+    for (const glob of globs.symmetricDifference(new Set(config.include))) {
+      faults.push(`include ${globs.has(glob) ? "lacks" : "also holds"} ${glob}`);
     }
     if (Object.hasOwn(config, "exclude")) {
       faults.push("there is an exclude field");
     }
     assert.deepEqual(
       faults,
       [],
-      "the type check reads and checks every .js file of src/, bin/, scripts/ and test/, and tsconfig.json has: " +
-        faults.join("; "),
+      "the type check reads and checks every .js file of src/, bin/, scripts/ and test/, by those four globs alone, " +
+        `and tsconfig.json has: ${faults.join("; ")}`,
     );
   });

   it("checks strictly and turns none of its checks off", () => {
```

````diff
--- a/README.md
+++ b/README.md
@@ -107,10 +107,10 @@
 node bin/dashboards.js elements ../contract/fixtures/boards/example-owner/example-repo/docs/plans/board.json --out <document>
 ```

 The schema the data names says which kind of board reads it. Data with problems writes nothing, and the command prints
-every problem at once, each by its rule and its place. The document is one line of JSON, which
-[`preview`](#looking-at-a-document) draws.
+all the problems the kind finds, each by its rule and its place; another may show once those are mended. The document is
+one line of JSON, which [`preview`](#looking-at-a-document) draws.

 `--out` names a new file, or one that begins as this command's own documents do, `{"schema":"board-elements/1",`, which
 it replaces; any other file is left as it is. The command exits with 0 when the document is written, 1 for a file (data
 that cannot be read or has problems, or a document that cannot be written or is another's file) and 2 for a command line
@@ -179,10 +179,10 @@

 The same tree stands as a file, at the same path under `contract/fixtures/expected/`, and
 [the preview](#looking-at-a-document) draws it.

-A kind's code is pure and reads no file: what it is given is the parsed document, and what it gives is the tree, or
-every problem of the data, each by its rule and its place.
+A kind's code is pure and reads no file: what it is given is the parsed document, and what it gives is the tree, or the
+problems it finds in the data, each by its rule and its place.

 ## The org work board

 The kind `org-work-board` reads an organization's work board data file, `board.json` (schema `org-work-board/2`, and
````

````diff
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -29,15 +29,17 @@
 - Types are written as JSDoc and checked by the type check, which emits nothing. No tool rewrites the source: the one
   file made from it, `dist/dashboards-js.cjs`, holds each module's text as it stands, its imports and exports aside.
 - In `src/` and `bin/` an import or an export takes one of three forms, each beginning its line:
   `import { … } from "…";`, on one line or several; `export const <name>` or `export function <name>`, one name to a
-  declaration; and `export { … } from "…";`. A specifier stands in double quotes. A module of types alone, a
-  `types.js`, ends in `export {};`, and only JSDoc names it. Nothing is imported dynamically, no modules import one
-  another in a circle, no `import.meta` and no top-level `await` stands there, and no line of a comment or a template
-  begins with `import` or `export`. The one built file is made from these forms: `scripts/built-file.js` refuses
-  another form and a circle, and `test/gating/scripts/built-file.test.js` runs it on the source; an `import.meta` or a
-  top-level `await` fails where the file is compiled as a script, before it is written, or where the end-to-end tests
-  run it; and `test/gating/src.test.js` refuses a dynamic import.
+  declaration; and `export { … } from "…";`. In braces stand names alone, with an `as` where one is renamed: no comment
+  and no `default`. A specifier stands in double quotes. A module of types alone, a `types.js`, ends in `export {};`,
+  and only JSDoc names it. Nothing is imported dynamically, no modules import one another in a circle, no `import.meta`
+  and no top-level `await` stands there, and no line of a comment or a template begins with `import` or `export`. The
+  one built file is made from these forms: `scripts/built-file.js` refuses another form and a circle, and
+  `test/gating/scripts/built-file.test.js` runs it on the source; an `import.meta` or a top-level `await` fails where
+  the file is compiled as a script, before it is written, or where the end-to-end tests run it; and
+  `test/gating/src.test.js` refuses a dynamic import. No check refuses a line of a comment or a template that is itself
+  one of the three forms: the built file holds it changed, as it does a statement.
 - The package has no dependency at run time. Its only dependencies are for development, each pinned to an exact
   version: the checker, the Node type definitions and the JSON Schema validator the tests use. The manifest's gating
   test fails a manifest that adds a dependency at run time, or a development dependency with a range.
 - No file uses the JSDoc forms the checker no longer reads:
@@ -96,12 +98,12 @@
 - `tsconfig.json` is plain JSON, with no comment, and holds every setting itself, in one `compilerOptions` object, with
   no `extends`. It checks every `.js` file of `src/`, `bin/`, `scripts/` and `test/`, strictly, with none of its checks
   turned off, and emits nothing. Its gating test holds these settings by name, and no other: no `extends` and no
   `exclude` field; the key `compilerOptions` named once in the file, since the compiler merges two such objects; the
-  four globs of `include`; `allowJs`, `checkJs`, `noEmit`, `strict` and the seven checks set beside `strict`, each
-  `true`; none of the checks that `strict` or the compiler turns on by default set to `false`, save `alwaysStrict`,
-  which the compiler itself refuses set to `false`; `noCheck` not `true`; and `types` `["node"]`. A change to any other
-  setting is checked against this rule by hand.
+  four globs of `include`, and no other; `allowJs`, `checkJs`, `noEmit`, `strict` and the seven checks set beside
+  `strict`, each `true`; none of the checks that `strict` or the compiler turns on by default set to `false`, save
+  `alwaysStrict`, which the compiler itself refuses set to `false`; `noCheck` not `true`; and `types` `["node"]`. A
+  change to any other setting is checked against this rule by hand.
 - The `typecheck` script is `tsc -p .`, with no option of its own: an option on its command line would override
   `tsconfig.json`. The manifest's gating test fails any other script.

 ## Build and test commands
````

````diff
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -70,13 +70,13 @@
   show the new Tabs. It names nine more forms of selection key: an as-built state's statements, a stage, a Row at a
   stage, the test classes of one set linked to a Row, a test class, an entry of the consequences, a new interface or
   abstract class of an ABI dump, a folder and a file.
 - The Tooling of `dashboards-js`, whole: the command `elements <data> --out <document>`, which makes one board's data
-  into its `board-elements/1` document on one line, prints every problem of the data and writes nothing for data that
-  has one, and replaces only a document it wrote itself; the one built file, `dist/dashboards-js.cjs`, all of module 1
-  as one CommonJS file for Node, made from the source by `npm run build` with nothing installed, which runs as the
-  program does and can be required; the program's name `dashboards`, by the manifest's `bin`; and a step in both runs
-  of continuous integration that makes the file.
+  into its `board-elements/1` document on one line, prints all the problems the board's kind finds and writes nothing
+  for data that has any, and replaces only a file that begins as its own documents do; the one built file,
+  `dist/dashboards-js.cjs`, all of module 1 as one CommonJS file for Node, made from the source by `npm run build` with
+  nothing installed, which runs as the program does and can be required; the program's name `dashboards`, by the
+  manifest's `bin`; and a step in both runs of continuous integration that makes the file.

 ### Changed

 - The contract's stamp now refuses a time that names no instant: a month or a day that does not exist, 29 February of
````

**After them**, at `3706632`, from `dashboards-js/`:

1. `npm run build` prints the line below. The same source gives the same bytes on every system, so another size or hash
   means that the source is not as above.

   ```text
   wrote dist/dashboards-js.cjs: 1284099 bytes, SHA-256 b2b37b6f4c3eb9b16da6b45ef7ceadb5acb6eca8f956b6d2252d375f0ed2d0f2
   ```

2. The [Runs](#runs) pass, and each planted change that [Each case seen failing once](#each-case-seen-failing-once) has
   for these files is seen to fail.
3. What is [run by hand](#what-cannot-be-automated) is run again: both commands over every real board, the README's
   commands and the installed command `dashboards`. `final-implementation.md` then holds this file's size, hash and run
   in place of the former's.

## Edits to the code at `3706632`

(Rows `built-file`, `tests`.)

At `3706632` the branch holds this unit's code, tests and words as [an earlier form of this
plan](superseded/plan-2026-12-29-2.md) has them. The two edits below bring them to this plan; no other file changes.
Paths in this section are from the repository's root.

Where the source passes a name on, that form of the built file has nothing but the statement's line feeds, without the
semicolon that ended it. Code above that ends in no semicolon then joins code below that begins with `(`, `[` or a
template:

```js
export const one = Number
export { b } from "./b.js";
("1")
```

Here `one` is `Number` in the source and `Number("1")` in the built file, and the build says nothing. With the edits [an
empty statement](#the-built-file) keeps the two apart. No line of the source is of that kind, so the file does what it
did; its bytes change by one semicolon for each of the ten statements by which `src/index.js` passes names on.

Each file takes its change below, which `git apply` takes as it stands.

```diff
--- a/dashboards-js/scripts/built-file.js
+++ b/dashboards-js/scripts/built-file.js
@@ -60,8 +60,8 @@

 /**
  * A module in the built file's form. What it imports from another is a const of the same names on the same lines. What
- * it passes on from another it does not declare, as in the source, and the statement leaves its lines empty. The word
- * export before a declaration goes. All else stands as it is, on the line it had. Pure but for what valueOf does.
+ * it passes on from another it does not declare, as in the source: an empty statement stands on the same lines. The
+ * word export before a declaration goes. All else stands as it is, on the line it had. Pure but for what valueOf does.
  * @param {string} path  the module's path, for a refusal
  * @param {string} text  its text, its lines ended by line feeds
  * @param {(specifier: string, asked: readonly string[]) => string} valueOf  the code whose value is the module a
@@ -86,7 +86,8 @@
       const taken = namesIn(list);
       const value = valueOf(specifier, taken.map(({ exported }) => exported));
       if (word === "export") {
-        code += "\n".repeat(whole.split("\n").length - 1);
+        // The semicolon stays: without it, a statement above that ends in none would join the one below.
+        code += `;${"\n".repeat(whole.split("\n").length - 1)}`;
         for (const { exported, local } of taken) {
           names.set(local, `${value}.${exported}`);
         }
```

```diff
--- a/dashboards-js/test/component/scripts/built-file.test.js
+++ b/dashboards-js/test/component/scripts/built-file.test.js
@@ -46,7 +46,7 @@
 return { one };
 })();
 $modules["src/index.js"] = (function () {
-
+;

 return { one: $modules["src/a.js"].one };
 })();
@@ -159,8 +159,18 @@
       "src/b.js": 'export const Number = "own";\nexport const base = 40;\n',
     });
     assert.deepEqual({ ...moduleOf(text).exports }, { Number: "own", base: 40, one: 41, start: 40 });
-    // The five lines of the statement stay, empty.
-    assert.ok(text.includes('const { base } = $modules["src/b.js"];\n\n\n\n\n\nconst one ='), text);
+    // An empty statement stands on the five lines.
+    assert.ok(text.includes('const { base } = $modules["src/b.js"];\n;\n\n\n\n\nconst one ='), text);
+  });
+
+  it("keeps the statements above and below a name passed on apart, where no semicolon ends the first", () => {
+    const files = {
+      ...LEAST,
+      "src/a.js": 'export const one = Number\nexport { b } from "./b.js";\n("1")\n',
+      "src/b.js": "export const b = 2;\n",
+    };
+    // The two joined would call it: Number("1").
+    assert.equal(moduleOf(builtOf(files)).exports["one"], Number);
   });

   it("takes a name of any letters, and one that is the word as itself", () => {
```

**After them**, from `dashboards-js/`:

1. `npm run build` prints the line below; another size or hash means that the source is not as above.

   ```text
   wrote dist/dashboards-js.cjs: 1284109 bytes, SHA-256 d5fc5b4a9977526c43138631c2261fc241c5e7b9c3b74b909737dc66daf5146c
   ```

2. The [Runs](#runs) pass, and the planted changes that [Each case seen failing once](#each-case-seen-failing-once) has
   for a name passed on are seen to fail.
3. What is [run by hand](#what-cannot-be-automated) is run again, since the file's bytes change: both commands over
   every real board, the README's commands and the installed command `dashboards`. `final-implementation.md` then holds
   this file's size, hash and run in place of the former's.

## Documentation impact

(Row `documents`.)

**Levels.** Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md`, the CHANGELOG,
this plan, `consequences.md`, `final-implementation.md` and the notes in the earlier records. Level 4: no change in this
change's code; the landing brings the state boards up to date.

**Level 1 parts.** The opening comments of `problems.js`, `elements.js`, `built-file.js` and `build.js`, and of each new
test file; the JSDoc of `DOCUMENT_START`, `elementsCommandOf`, `elementsCommand`, `problemLine`, `builtFile`,
`ReadText`, `BuiltModule` and the private functions; the explanation and `//language=RegExp` comment of each new regular
expression; the corrected comment of `replaceFile`; the changed opening comments of the guards.

**README currency.** The change adds a command and a build step, so `README.md` changes with it
([R-135](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md)).

### `README.md`

In `## Status`, the second sentence of the first paragraph becomes:

> `dashboards-js` is at `0.1.0-SNAPSHOT` and holds the Elements, Board kinds, Preview and Tooling systems, the
> `elements` and `preview` commands, the build of the one file that carries all of it, and three kinds of board, the
> repository work board, the org work board and the issue board, which a tracking issue's board is too: its test sets,
> its type check and its continuous integration exist.

In the modules table, the last cell of row 1 becomes:

> Elements, Board kinds, Preview and Tooling built, with the commands `elements` and `preview` and the build of the one
> file that carries the module; three kinds of board, the repository work board, the org work board and the issue board,
> all but its Tab Source

In `## What dashboards-js holds`, the first two sentences become:

> `dashboards-js` holds the Elements, Board kinds, Preview and Tooling systems. Elements and Board kinds stand under one
> entry point, `@spartanlaboratories/dashboards` (`src/index.js`); no other path of the package can be imported. Two
> commands stand over the systems: `elements` makes a board's data into its document, and `preview` draws a document;
> the preview is reached by its command alone.

A new section before `## Looking at a document`:

````markdown
## Making a board's document

The `elements` command reads one board's data file, such as a `board.json` or a `plan.json`, and writes the board's
`board-elements/1` document. From `dashboards-js/`, with Node alone:

```sh
node bin/dashboards.js elements ../contract/fixtures/boards/example-owner/example-repo/docs/plans/board.json --out <document>
```

The schema the data names says which kind of board reads it. Data with problems writes nothing, and the command prints
all the problems the kind finds, each by its rule and its place; another may show once those are mended. The document is
one line of JSON, which [`preview`](#looking-at-a-document) draws.

`--out` names a new file, or one that begins as this command's own documents do, `{"schema":"board-elements/1",`, which
it replaces; any other file is left as it is. The command exits with 0 when the document is written, 1 for a file (data
that cannot be read or has problems, or a document that cannot be written or is another's file) and 2 for a command line
it does not take. The command line is Experimental.
````

A new section after `## Looking at a document`:

````markdown
## The one built file

All of `dashboards-js` can be made into one file, `dashboards-js/dist/dashboards-js.cjs`, with Node alone and nothing
installed. From `dashboards-js/`:

```sh
node scripts/build.js
```

`npm run build` does the same. The file is not in the repository. It needs Node 22.12.0 or a later release, and nothing
beside it. Run, it is the same program: `node dist/dashboards-js.cjs --help` prints the commands. Required, it gives
what the package's entry point exports:

```sh
node -e "const { boardKinds } = require('./dist/dashboards-js.cjs'); console.log(boardKinds.kinds.map((kind) => kind.id))"
```

Its first line names the version it was made of, and the build prints its size and its SHA-256, by which a copy is
checked. The file is Experimental.

An install of the package from a checkout, by its path, gives the program the name `dashboards`.
````

In `## The repository work board`, the last paragraph becomes:

> A kind's code is pure and reads no file: what it is given is the parsed document, and what it gives is the tree, or the
> problems it finds in the data, each by its rule and its place.

In `## Building and testing dashboards-js`, "and comes first;" of the `npm ci` item becomes "and comes first for the
tests and the type check;", the `npm run typecheck` item ends in a semicolon, and after it:

```markdown
- `npm run build` makes [the one built file](#the-one-built-file), and needs Node alone.
```

In `## Continuous integration`, the first sentence becomes:

```markdown
[`.github/workflows/ci.yml`](.github/workflows/ci.yml) installs from the lock file and runs the test sets on Linux and
on Windows at Node 22.12.0, then makes the built file on both, and runs the type check on Windows, on every push and
pull request to `main`.
```

### `CONTRIBUTING.md`

The rule on types (`:29`) becomes, followed by a new rule:

> - Types are written as JSDoc and checked by the type check, which emits nothing. No tool rewrites the source: the one
>   file made from it, `dist/dashboards-js.cjs`, holds each module's text as it stands, its imports and exports aside.
> - In `src/` and `bin/` an import or an export takes one of three forms, each beginning its line:
>   `import { … } from "…";`, on one line or several; `export const <name>` or `export function <name>`, one name to a
>   declaration; and `export { … } from "…";`. In braces stand names alone, with an `as` where one is renamed: no comment
>   and no `default`. A specifier stands in double quotes. A module of types alone, a `types.js`, ends in `export {};`,
>   and only JSDoc names it. Nothing is imported dynamically, no modules import one another in a circle, no `import.meta`
>   and no top-level `await` stands there, and no line of a comment or a template begins with `import` or `export`. The
>   one built file is made from these forms: `scripts/built-file.js` refuses another form and a circle, and
>   `test/gating/scripts/built-file.test.js` runs it on the source; an `import.meta` or a top-level `await` fails where
>   the file is compiled as a script, before it is written, or where the end-to-end tests run it; and
>   `test/gating/src.test.js` refuses a dynamic import. No check refuses a line of a comment or a template that is itself
>   one of the three forms: the built file holds it changed, as it does a statement.

- In the rule on what a test imports (`:42-43`), "Code under `src/` and `bin/` imports no package" becomes "Code under
  `src/`, `bin/` and `scripts/` imports no package".
- In the rule on pure code (`:47-48`), "Only `src/cli/` and `bin/` read and write files." becomes "Only `src/cli/`,
  `bin/` and `scripts/` read and write files."
- A new rule after it:

> - `scripts/` holds what makes the built file: `built-file.js`, its text from the source it is given, and `build.js`,
>   which reads the source and writes the file. They are type checked as `src/` is, run with Node alone, and are no part
>   of what the package exports or of the built file.

- In the rule on `tsconfig.json` (`:83-90`), "of `src/`, `bin/` and `test/`" becomes "of `src/`, `bin/`, `scripts/` and
  `test/`", and "the three globs of `include`" becomes "the four globs of `include`, and no other".
- The table of commands (`:98-103`) gains:

> | `npm run build` | makes the one built file, `dist/dashboards-js.cjs`; needs Node alone |

- In `## Continuous integration` (`:161-166`), "Each installs from the lock file, then runs every test set; the Windows
  run then runs the type check, after an install that succeeded and whatever the tests' outcome." becomes:

> Each installs from the lock file, runs every test set and then makes the built file; the Windows run then runs the
> type check, after an install that succeeded and whatever the tests' outcome. No condition stands on the step that
> makes the file: a run whose tests fail skips it, and has failed already.

### `CHANGELOG.md`

A new bullet, the last under `### Added` of `## [Unreleased]`:

> - The Tooling of `dashboards-js`, whole: the command `elements <data> --out <document>`, which makes one board's data
>   into its `board-elements/1` document on one line, prints all the problems the board's kind finds and writes nothing
>   for data that has any, and replaces only a file that begins as its own documents do; the one built file,
>   `dist/dashboards-js.cjs`, all of module 1 as one CommonJS file for Node, made from the source by `npm run build` with
>   nothing installed, which runs as the program does and can be required; the program's name `dashboards`, by the
>   manifest's `bin`; and a step in both runs of continuous integration that makes the file.

`contract/README.md` does not change. What the design says of the Tooling holds as built, and `../architecture.md`
takes one note, on what its first acceptance asks of the tests.

### Notes in the earlier records

Made when the build is recorded; `<date>` is the day they are made. Each file is under
`docs/plans/1-contract-and-dashboards-js/`. Each `consequences.md` has the link `[i12]` already; the design writes its
links in full.

| Where | Edit |
|---|---|
| [`architecture.md`, section 1](../architecture.md#1-requirements), acceptance 1 | A callout under it: "**Noted `<date>` ([issue 12](https://github.com/SpartanLaboratories/.dashboards/issues/12)):** as built, Node alone makes the one built file, with nothing installed, and both runs of continuous integration make it after the tests; the tests run after `npm ci`, since they import the JSON Schema validator." |
| [`6-js-elements/consequences.md`, section 6](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves), the row "The `elements` command and the built file" | "**Closed** ([issue 12][i12])." at the head of its first cell |
| [`7-js-preview/consequences.md`, section 6](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves), the row "The `elements` command beside `preview`, and the one built file with the page's script unchanged" | "**Closed** ([issue 12][i12])." at the head of its first cell |
| [the same file, section 4](../7-js-preview/consequences.md#4-sibling-units), the bullet that begins "`replaceFile` replaces a file that begins with a given text" | "**Noted `<date>` ([issue 12][i12]):** a document of the command's own is known by its start, `{"schema":"board-elements/1",`, since the command writes it on one line with `schema` first." at its head |
| [the same file, section 8](../7-js-preview/consequences.md#8-the-plans-assumptions-and-follow-ups-as-built), the bullet A3 | "**Noted `<date>` ([issue 12][i12]):** the built file keeps the text: `test/gating/scripts/built-file.test.js` finds it whole in the file, and `test/e2e/scripts/build.test.js` compares a page the file writes with the source's." at its head |
| [`8-js-work-board/consequences.md`, section 4](../8-js-work-board/consequences.md#4-sibling-units), the bullet under #12 | "**Noted `<date>` ([issue 12][i12]):** `elements` writes one line and the expected documents keep their indented form, so `write-expected.js` keeps its place." at its end |
| [`9-js-org-work-board/consequences.md`, section 6](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves), the row "The kind run on the organization's own `board.json`" | "**Noted `<date>` ([issue 12][i12]):** run on the org work board data at hand; the organization's own is not among it, and this stays open." at the head of its first cell |
| [`10-js-plan-board-core/consequences.md`, section 6](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves), the row "The kind run on the issue boards of the organization's other repositories" | "**Noted `<date>` ([issue 12][i12]):** run on the boards at hand; the rest stays open." at the head of its first cell |
| [`11-js-plan-board-tabs/consequences.md`, section 6](../11-js-plan-board-tabs/consequences.md#6-follow-ups), the same row | the same note |

This folder also gains `final-implementation.md` and `consequences.md`.

## Test plan

(Row `tests`.)

Tests use `node:test` and `node:assert/strict`, with no new dependency and no mock beyond a function or a registry
handed in. They import from `src/`, `scripts/`, Node and the support files, never from `dist/`. Every file written goes
into a temporary folder that the test removes; a repository file is never given as `--out`, so a case that must leave a
data file or an expected document works on a copy.

### Cases

**Changed.**

| Set and path | What it asserts |
|---|---|
| component, `test/component/cli/run.test.js` | `USAGE` holds the three lines of the program's usage. `COMMANDS` names are `["elements", "preview"]`, frozen. `run(["elements", "--help"]).out` begins `usage: dashboards elements <data> --out <document>\n`; `run(["elements", "a", "b", "--out", "c"])` is code 2 with `<data> must be given, and nothing more; received 2`, the usage line and `(--help prints this)` |
| gating, `test/gating/cli/run.test.js` | The usage holds `  elements <data> --out <document>  ` and `  preview <document> --out <page>  `. New: `run(["elements", <a fixture board's data>, "--out", out])` is `{ code: 0, out: "wrote <out>\n", err: "" }`, the file begins with `DOCUMENT_START`, and `validate(JSON.parse(text))` is empty. The refused lines gain `["elements", "a"]`: code 2, `--out must be given, with a value\nusage: dashboards elements <data> --out <document>\n` |
| gating, `test/gating/package.test.js` | New "names the program dashboards": `manifest.bin` deep-equals `{ dashboards: "bin/dashboards.js" }`, and that file begins with `#!/usr/bin/env node\n`. New "builds the one file with Node alone": `manifest.scripts.build` is `node scripts/build.js` |
| gating, `test/gating/tsconfig.test.js` | `include` holds the four globs and no other |
| gating, `test/gating/src.test.js` | No file of `src/`, `bin/` or `scripts/` imports a package; no file of `src/` or `bin/` imports dynamically |
| e2e, `test/e2e/bin/dashboards.test.js` | New: from the temporary folder, `elements` on the first fixture work board gives `wrote document.json\n` and code 0, the file is the expected document on one line, and `preview document.json --out board.html` writes a page that begins `PAGE_START`. New: the program run by its own first line, `spawnSync(PROGRAM, ["--help"])`, with the folder of `process.execPath` first on `PATH`, gives code 0 and the usage; skipped on `win32` with the reason "Windows reads no first line of a script: npm starts the program there by a command it writes". This case also shows the file's mode on Linux |
| integration, `test/integration/cli/files.test.js` | New "refuses a pipe, which is still there": over a pipe made with `mkfifo`, `replaceFile` gives `<path> is there already and is no file this command wrote: it is left as it is`, and a pipe still stands there; skipped on `win32` with the reason "Windows has no pipe among the files of a folder". New "follows a symbolic link to the file it names, and holds that file to the same rule": through a link, a file that begins with the start is replaced, the link still a link, and another file is left; skipped where the system refuses to make a link, by `EPERM` |

**New: `test/component/cli/problems.test.js`** (component). `problemLine` gives `  key-once at /header/1/key: <words>`
for a rule, `  required at /header/1: <words>` for a keyword, and `  field-required at the document: <words>` for
`at: ""`.

**New: `test/integration/cli/elements.test.js`** (integration). The fixture boards are
`boardKinds.kinds.flatMap((kind) => fixtureBoards(kind.id))`, asserted to be 23.

| Case | What it asserts |
|---|---|
| writes each fixture board's document | For all 23: `{ code: 0, out: "wrote <out>\n", err: "" }`; the file equals `` `${JSON.stringify(JSON.parse(expectedText()))}\n` ``, begins with `DOCUMENT_START`, and its first byte is `{`, so it has no byte order mark |
| replaces its own | One `--out`: the longest expected document's board, then the shortest's, then the longest's again; after each the file equals that document alone |
| leaves every other file | As `--out`: the data file itself (a copy), a copy of an expected document, a page `previewCommand` wrote, an empty file, and, each on one line, the data with its schema first, the board's document with `board-elements/2` for its schema, and `{"schema":"board-elements/1"}`. Each: `{ code: 1, out: "", err: "<out> is there already and is no file this command wrote: it is left as it is\n" }` and the same bytes |
| leaves a folder | code 1, empty `out`, an `err` that begins with the folder's path; it is still an empty folder. The words after the path are the system's on Linux and the command's on Windows, so they are not held |
| prints the faults together | A copy of the first fixture work board's data with `repo` removed and `rows` set to `5`: code 1 and `err` exactly `<data> is no valid work-board data:\n  field-required at the document: must hold the field "repo"\n  field-type at /rows: must be a list. Received type number (5)\n`; no file is made, and a document written before at the same `--out` stays byte for byte |
| refuses what is no board's data | `{"schema":"nothing/1"}` and a copy of an expected document: `<data> is no board's data: its schema is none of work-board/1, org-work-board/1, org-work-board/2, plan-board/1`. A file that is no JSON: begins `<data> is not JSON: `. A missing file: begins `<data> could not be read: ENOENT`. Each code 1, nothing written |
| says that a kind at fault is the program's | `elementsCommandOf(addBoardKind(emptyBoardKinds, { id: "work-board", schemas: ["work-board/1"], makeTree }))`, where `makeTree` returns `success` of `{ schema: "board-elements/1", kind: "work-board" }`, cast to a `Tree`: code 1, `err` begins `<data> makes no valid board-elements/1 document, a fault of this program and not of the data:\n  required at the document: `; nothing written |
| prints its help and refuses a line | `--help` and `-h`: code 0 and the three lines of [the answers](#the-elements-command). Each code 2 with the usage line and `(--help prints this)`, the data path naming no file: no argument (`received 0`), two (`received 2`), no `--out` and `--out ""` (`--out must be given, with a value`), `--out` twice (`--out must be given once`), `--out` with no value (begins `Option '--out <value>' argument missing`), `--look` (begins `Unknown option '--look'`) |

What `replaceFile` does with a device, a pipe, a symbolic link and a stream is held by its own tests in
`test/integration/cli/files.test.js`, the pipe and the link from here on.

**New: `test/component/scripts/built-file.test.js`** (component). Made-up modules are given through `read`, with a
manifest of name `@x/y`, version `1.2.3`, licence `Apache-2.0` and `engines.node` `>=22.12.0`, an entry point
`export { one } from "./a.js";`, `export const one = 1;` in `src/a.js` and a program. A helper runs the made text by
`new Function("module", "exports", "require", text)`, with `require.main` the module or `undefined`.

| Case | What it asserts |
|---|---|
| makes the whole text | For `src/a.js` with a `//` comment, an import, a `/** */` comment and an export, the text is, character for character, [the example](#the-built-file): the head from the manifest, `"use strict"`, each module as it stands with its comments, the exports and the program |
| makes each of the three forms | Entry point with a passing-on over several lines and an `as`; `src/a.js` with an imported `as` and `join` from `node:path`; `src/b/shared.js`; `src/b/c.js`: the exports are `one` = 41, `deux()` = `join("a", "b")`, `sep` = `"other 40 41"`, frozen |
| orders the modules | The `$modules[…] =` lines name `src/b/shared.js`, `src/a.js`, `src/b/c.js`, `src/index.js`, each once |
| keeps two modules' equal names apart | `hidden` in two modules: `sep` holds both values |
| keeps a function's text | The text holds `function two() {\n  return join("a", "b");\n}` |
| keeps what a name means | An entry point that gives `Number`, `exports`, `module` and `require`, each a constant of `src/b.js`, beside `one`, which `src/a.js` makes by `Number("1")`: `one` is 1, and the four are what `src/b.js` has |
| declares nothing for a name passed on | `src/a.js` imports `base` from `src/b.js`, passes on `Number`, `base` and `base as start` from it over five lines, and calls `Number("1")`: the exports are `Number` = `"own"`, `base` = 40, `one` = 41 and `start` = 40, and an empty statement stands on the five lines |
| keeps the statements above and below a name passed on apart | `src/a.js` has `export const one = Number` with no semicolon, a line that passes on `b` from `src/b.js`, and `("1")`: `one` is `Number` itself, not the 1 that the two joined would give |
| takes a name of any letters, and one that is `as` itself | `import { as, as as b, café, café as é } from "./b.js";`: each has its value |
| takes Node's modules by Node's `require` | `src/a.js` has a function `require` of its own, imports `join` and passes on `sep` from `node:path`: `one` = `join("a", "own")`, and `sep` is Node's |
| reads CRLF as line feeds | `` export const one = `a\r\nb`;\r\n `` gives `"a\nb"`, and the text holds no `\r` |
| leaves the interpreter's line empty | A program that begins `#!/usr/bin/env node` gives the text of one that begins with an empty line |
| runs the program only where the file is run | A program that imports `one` and sets `module.ran = one`: `ran` is absent when required, 1 when run |
| refuses another form | Each throws `<file>, line <n>: an import or an export of a form the built file is not made from`, with the file and line of the statement: a default export, a class, `export *`, `export { one };`, a default, a namespace, a bare and a single-quoted import, a destructured, an `async` and a `let` export, `export {};`, `default` on either side of an `as` in a list, from a file and from one of Node's modules, a comment and a quoted name in a list, a name written with an escape (`n\u0061me`), and a line of a template that begins `import`. In a program that begins with the interpreter's line, that line is counted |
| refuses a name not exported | `export const b = 1, c = 2;` and an import of `c`: `src/a.js imports c from src/b.js, where the built file finds no export of that name` |
| refuses a package and a file outside | `src/a.js imports ajv, which is no file of the package and no module of Node's own`; the same words for `../../contract/x.js` |
| passes on what `read` throws | A missing file: the reader's own error |
| refuses a circle | `src/index.js imports src/a.js imports src/b.js imports src/a.js: a circle of imports has no order to run in`, and for a module that imports itself `src/index.js imports src/a.js imports src/a.js: …` |
| leaves what is no script to the compiler | An indented import: `builtFile` returns, and `new Script` of its text throws a `SyntaxError` |

**New: `test/gating/scripts/built-file.test.js`** (gating), on the package's own source: it is made and compiles; the
names it gives, sorted, are exactly those of `import * as entry from "../../../src/index.js"`; `String(pageScript)`
stands in the text whole.

**New: `test/deterministic/scripts/built-file.test.js`** (deterministic): two calls on the same source give the same
text; the text holds neither the package folder's path, with either separator, nor its `file:` address; the head, the
text before `const $modules`, holds no four digits in a row, so no date. The source's own comments hold dates, so the
whole text is not held to that.

**New: `test/e2e/scripts/build.test.js`** (e2e), in temporary folders. Every child process gets an environment with no
variable whose name begins `NODE_`, in any case of letters, so that a warning shows and no package outside is reachable,
and the `maxBuffer` of 64 MB that `test/e2e/bin/dashboards.test.js` gives its own: the 23 documents are some 8 MB of
output, and Node ends a child at 1 MB unless it is told otherwise.

| Case | What it asserts |
|---|---|
| makes the file from a copy with nothing installed | A copy of `package.json`, `bin/`, `scripts/` and `src/` alone; `node <copy>/scripts/build.js`, run from another folder, gives code 0, nothing on standard error, and `wrote dist/dashboards-js.cjs: <n> bytes, SHA-256 <hash>\n` with the file's own size and hash |
| makes the same bytes again | A second run: the same bytes |
| runs alone in a folder | The file alone: `--help` prints the program's usage, code 0; `elements` of a missing file, code 1; an unknown command, code 2 |
| gives what the source gives | For one board of each kind: `elements` writes the expected document on one line, and `preview` of it the page `previewPage` gives, byte for byte |
| gives every board's document to a program that requires it | A `node -e` script requires the file and prints `JSON.stringify` of each of the 23 documents: each equals the expected one |
| is required as the entry point is | `require` gives the entry point's names, `Object.isFrozen` is true, nothing is run or printed; an `--input-type=module -e` script that imports every one of those names by `import { … } from "./dashboards-js.cjs"` runs |
| refuses a source and leaves the former file | With `export default 1;` added to the copy's `src/cli/errors.js`: code 1, standard error names `src/cli/errors.js, line <n>`, the file's bytes are as before. With the line `const here = import.meta.url;` added instead, which the builder takes and the compiler refuses: code 1, `SyntaxError` on standard error, the same bytes |

Every run of these cases, the refusals aside, prints nothing on standard error.

**No nonfunctional case:** the time of a run is the kind's, the validation's and the page's, each with a bound of its
own in that set; the command adds one `JSON.stringify` and one write, and the build takes under a tenth of a second.

### Runs

Only what exercises the change runs, from `dashboards-js/`, after `npm ci`
([R-1025](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md)):

```sh
node --test "test/gating/package.test.js" "test/gating/package-lock.test.js" "test/gating/tsconfig.test.js"
node --test "test/gating/src.test.js" "test/gating/cli/*.test.js" "test/gating/scripts/*.test.js"
node --test "test/component/cli/*.test.js" "test/component/scripts/*.test.js"
node --test "test/integration/cli/*.test.js" "test/deterministic/scripts/*.test.js"
node --test "test/e2e/bin/*.test.js" "test/e2e/scripts/*.test.js" "test/e2e/boards/**/*.test.js"
npm run typecheck
npm run build
```

`test/e2e/boards/` runs because its three files run the changed program as a process. The other suites of `src/boards/`,
`src/elements/`, `src/kinds/`, `src/preview/` and the contract are not run: nothing of theirs changes, which
`git diff --stat` shows. Continuous integration runs every set.

### Each case seen failing once

Each change is planted, seen to fail, and undone; none is committed. A path is under `test/`.

| Planted change | Fails |
|---|---|
| `DOCUMENT_START` weakened to `{` | `integration/cli/elements.test.js`, the expected document given as `--out` |
| `DOCUMENT_START` weakened to `{"schema":"`, to `{"schema":"board-elements/`, or by its comma | `integration/cli/elements.test.js`, the files on one line |
| in `replaceFile`, the check for a plain file taken out; a link not followed | `integration/cli/files.test.js` |
| the document indented | `integration/cli/elements.test.js`, `gating/cli/run.test.js` |
| the check of `made.success` skipped | `integration/cli/elements.test.js`, the faults together |
| the validation skipped | `integration/cli/elements.test.js`, the kind at fault |
| `COMMANDS` in the other order | `component/cli/run.test.js` |
| `bin` taken out | `gating/package.test.js` |
| the program's first line taken out | `gating/package.test.js`, `e2e/bin/dashboards.test.js` on Linux |
| `scripts/**/*.js` taken out of `include`, or a fifth glob put in | `gating/tsconfig.test.js` |
| a package imported in `scripts/` | `gating/src.test.js` |
| a dynamic import in `src/cli/` | `gating/src.test.js` |
| the CRLF replacement taken out | `component/scripts/built-file.test.js` |
| a `//` comment, a `/** */` comment or `"use strict"` taken out of the built text | `component/scripts/built-file.test.js` |
| the entry point's names made `const`s at the file's top level, or in a block there | `component/scripts/built-file.test.js` |
| the exports set by `Object.assign` | `component/scripts/built-file.test.js`, `e2e/scripts/build.test.js`, the import by name |
| a name passed on made a `const` of its module, or the semicolon or the lines of its statement left out | `component/scripts/built-file.test.js` |
| one of Node's modules taken by `require` | `component/scripts/built-file.test.js` |
| `default`, or anything but names, let into a list | `component/scripts/built-file.test.js` |
| the look-behind of `AS` taken out | `component/scripts/built-file.test.js` |
| a name held to ASCII letters, or the end of a declared name not looked at | `component/scripts/built-file.test.js` |
| the interpreter's line left in, or taken out whole | `component/scripts/built-file.test.js` |
| the modules written in the reverse order | `component/scripts/built-file.test.js`, `gating/scripts/built-file.test.js` |
| the freeze taken out | `component/scripts/built-file.test.js`, `e2e/scripts/build.test.js` |
| `require.main === module` replaced by `true` | `component/scripts/built-file.test.js`, `e2e/scripts/build.test.js` |
| every module's text indented | `component/scripts/built-file.test.js`, `gating/scripts/built-file.test.js` |
| a date in the head | `deterministic/scripts/built-file.test.js` |
| the file written before it is compiled | `e2e/scripts/build.test.js`, the `import.meta` line |
| the check of an imported name taken out | `component/scripts/built-file.test.js` |

### What cannot be automated

Each is done on the code as it lands, and done again where that changes the built file or a word a command prints.

- **The workflow:** its two runs are read on the change's pull request.
- **The run over real boards**, which reads repositories no test reaches.
- **The README's commands**, run once as written.
- **The command `dashboards` after an install:** run once by hand on Linux, the package installed by its path into a
  temporary prefix, `dashboards --help` run, and the checkout unchanged after it.

## Risks & edge cases

- **A document of an earlier major** of the contract is not recognised as the command's own after the contract moves,
  and is deleted by hand.
- **A write that fails part-way** leaves what it wrote, which still begins as the command's own and is replaced by the
  next run, unless not even the start was written.
- **A line of a template that begins with `import` or `export`** would be read as a statement, and refused or, in one of
  the known forms, changed. None does today. No check refuses one in a known form; the comparison of pages and documents
  would show it where its text is drawn.
- **CommonJS's own names.** `exports`, `require`, `module`, `__filename` and `__dirname` have a value in the built file
  and none in an ES module, so code that asks whether one of them is there gets another answer. No file of `src/` or
  `bin/` does; one that declares such a name, as some declare `module`, means its own in both.
- **A top-level `await (…)`** compiles in a script as a call and fails when the file is run, which the tests do.
- **The file renamed to `.js`** inside an ES module package no longer loads.
- **What a private file holds can appear in a problem's words**, which is why only rule ids are recorded of the private
  repository's files.
- **A document longer than the longest string** is a `RangeError`, before the file is opened, so what stood there
  stands.
- **Concurrency:** two runs that write one file at the same moment may leave a mix.
- **Performance:** the largest data file at hand is made in a third of a second.
- **Compatibility:** no breaking change. No export changes, the contract does not change, and no other repository is
  touched.

## Version control

- **The branch** is `feat/issue-12-js-tooling`, which exists.
- **One unit lands together:** one `feat(dashboards-js)` unit, S1 and S2 with their tests, the workflow's step and
  `.gitignore` with them; and the documents (`docs`) in the same change.
- **The program's file** is committed with mode 100755.
- **No version moves.** `dashboards-js` stays private at `0.1.0-SNAPSHOT`.
- **The boards' files** under `docs/plans/` and `docs/dashboards/` are committed as they are made, never with the code.
- **Unrelated working-tree changes:** none at planning; one that appears goes into a commit of its own.
- **Trailers:** the organization's rule for commit trailers applies to every commit.

## Interfaces with sibling units

Unit `k` of [section 11](../architecture.md#11-decomposition) is issue `#(k+3)`.

- **From [#4][i4] `repository-foundation`:** Node's floor `>=22.12.0`, the six sets, the guards of the manifest and of
  `tsconfig.json`, the workflow's two run names `dashboards-js (Linux)` and `dashboards-js (Windows)`, and `bin/`
  neither ignored nor outside the type check.
- **From [#5][i5] `contract`:** the form of a written document; the 23 fixture boards, their index and their expected
  documents.
- **From [#6][i6] `js-elements`:** `validate(document: unknown): readonly Problem[]`; `Problem` with `keyword` or
  `rule`, `at` and `message`; `boardKindOfDocument(registry: BoardKinds, document: unknown): BoardKind | undefined`;
  `addBoardKind` and `emptyBoardKinds`; the entry point's exports, which the built file gives by the same names; and
  `boardElements` writing `schema` first, which the check of a document's start relies on.
- **From [#7][i7] `js-preview`:** `Command`, `CommandResult`, `done`, `fileRefused`, `lineRefused`,
  `readArguments(args: readonly string[], form: ArgumentForm): Arguments`, `readJsonFile(path: string): JsonRead`,
  `replaceFile(path: string, text: string, start: string): string | undefined`, `COMMANDS` and
  `run(args: readonly string[]): CommandResult`, each as built; `pageScript`, whose text the page carries.
- **From [#8][i8] to [#11][i11]**, the kinds of board: `boardKinds` with three kinds; `makeTree([data])` gives an
  `Outcome` and never throws for a JSON value; each kind reads one data file.
- **To [#13][i13] `js-first-release`:** `npm run build` needs no install and makes the file of the version the manifest
  holds, so the release sets the version, then makes the file and attaches it; the printed size and SHA-256 go into its
  record; the README's two new sections and the CHANGELOG's bullet are part of the first release's account; the command
  line and the file are Experimental there; the boards not at hand are run by then.
- **To the dashboards skill, when it takes the library** (follow-up F2 of the design): one file, copied at a named
  version and checked by its hash; run with Node 22.12.0 or later, or required; exit codes 0, 1 and 2; frozen exports,
  the entry point's; nothing beside it is needed.
- **To [#14][i14] `gradle-build`:** `dashboards-js/scripts/` is source and no output; `.gitignore`'s closing comment is
  still that unit's to reword; the workflow's job gains a step and keeps its names.
- **To [#15][i15] and later, the Kotlin units:** nothing in code; a document `elements` writes is a writer's document on
  one line.

## Sequencing & follow-ups

**Order.** S1, S2, then S3, S4 and S5.

**Follow-ups this unit leaves**, each its own work:

| Follow-up | Where it lands | What it brings |
|---|---|---|
| Both runs of continuous integration on the change's pull request | The change's pull request, before it merges | A3 shown, and the floor |
| The state boards, which show the `elements` command and the built file as planned | The landing, which brings them up to date | The state boards as the code is |
| The organization's own org work board and the boards of its other repositories, run through both commands | A machine that has their checkouts; [#13][i13] at the latest | The forms of the data shown on every real board |
| The built file attached to a release | [#13][i13] | The file a consumer takes |
| The dashboards skill takes the file (F2 of the design) | The skill's repository | One source for the boards' data rules |

## Considerations

None: every call this unit needs is made above.

[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i5]: https://github.com/SpartanLaboratories/.dashboards/issues/5
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i8]: https://github.com/SpartanLaboratories/.dashboards/issues/8
[i11]: https://github.com/SpartanLaboratories/.dashboards/issues/11
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i14]: https://github.com/SpartanLaboratories/.dashboards/issues/14
[i15]: https://github.com/SpartanLaboratories/.dashboards/issues/15
