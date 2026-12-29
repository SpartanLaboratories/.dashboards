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

Branch: `feat/issue-12-js-tooling`.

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
2. Data with a fault writes nothing, and every fault is printed at once.
3. The document is one line: `JSON.stringify` of what the kind's code makes, and a final line feed, UTF-8 with no byte
   order mark. It is validated before it is written.
4. `--out` names a new file, or one that begins exactly as this command's own files begin,
   `{"schema":"board-elements/1",`, which it replaces. Any other file is left as it is.
5. An option the command does not know is refused, as every command of the program refuses it.
6. `dashboards-js/dist/dashboards-js.cjs` carries all of module 1. It is made from the package's own source, on demand,
   with Node alone, with no bundler and no development dependency added. It is for Node only, and is not committed:
   `dist/` is ignored by git and stands outside the type check. The source's text and comments stand in it unchanged.
   `require` gives exactly the entry point's exports; run, it gives both commands. Its first line holds its version,
   taken from the manifest; there is no `--version` option.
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
4. No file but one of the command's own is replaced; data at fault writes nothing and prints every fault.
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
| Node gives a CommonJS file's exports to an `import` by name where its static analysis finds them, by "common syntax patterns"; `module.exports = { a, b };` written out is one | [Node 22, CommonJS namespaces](https://nodejs.org/docs/latest-v22.x/api/esm.html#commonjs-namespaces) |
| `require()` of an ES module works without a flag from Node 22.12.0 and prints an experimental warning until 22.13.0, so at the floor an ES module file would print one for each script that requires it; a CommonJS file prints none | [Node 22, loading ES modules with `require()`](https://nodejs.org/docs/latest-v22.x/api/modules.html#loading-ecmascript-modules-using-require) |
| A file that `bin` names must begin with `#!/usr/bin/env node`, or it is started without Node | [npm, `package.json`, `bin`](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#bin) |
| Taking the word `export` away and nothing else leaves a function's source text as it is; esbuild prints it anew and may add helpers, Rollup indents it | [the script from modules](../7-js-preview/research/script-from-modules.md#pitfalls-and-regrets) |

**Measured on Linux.** Made from the source at `b65e83a`, the built file is some 1.28 MB (0.32 MB compressed), some two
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
| `--help`, `-h` | 0 | `usage: dashboards elements <data> --out <document>`, then `makes a board's data into its board-elements/1 document`, then `--out <document>  the file to write: a new one, or a document this command wrote before, which it replaces` |
| the data cannot be read, or is no JSON in UTF-8 | 1 | `readJsonFile`'s message |
| no kind of the registry reads it | 1 | `<data> is no board's data: its schema is none of work-board/1, org-work-board/1, org-work-board/2, plan-board/1` |
| the data has faults | 1 | `<data> is no valid work-board data:` (the kind's id), then a line for each fault, `  <rule> at <place>: <words>`, such as `  field-required at the document: must hold the field "repo"` |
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
made by a program is read by a program; it is a little over half the size of the indented form; and it is what tells a
file of the command's own from one a person or a test wrote.

The check is `replaceFile`'s, with `DOCUMENT_START`, `{"schema":"board-elements/1",`. The start holds because
`boardElements` writes `schema` first and the command writes no white space.

| What stands at `--out` | What becomes of it |
|---|---|
| nothing | the document is made |
| a document this command wrote, longer or shorter | replaced whole |
| the data file itself, an expected or any other indented document, a page of `preview`, an empty file, any other text | left byte for byte; exit code 1 |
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
module's exports; the functions stand in the order Node runs the modules, each after every module it imports. An import
is a `const` of the same names on the same lines, taken from the module's returned object or from `require("node:…")`;
the word `export` before a declaration is gone; every other character is the source's, line ends and the program's
first line aside. At the end the entry point's exports are written out by name as `module.exports`, frozen, and the
program of `bin/` stands under `if (require.main === module)`. For an entry point that passes on one name of one module:

```js
// @x/y 1.2.3: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: Apache-2.0
// Node >=22.12.0. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
$modules["src/a.js"] = (function () {
const one = 1;

return { one };
})();
$modules["src/index.js"] = (function () {
const { one } = $modules["src/a.js"];

return { one };
})();

const { one } = $modules["src/index.js"];
module.exports = { one };
Object.freeze(module.exports);

if (require.main === module) {
// p
const done = 1;
}
```

Why this form:

- A function for each module keeps two modules' equal names apart.
- `"use strict"` and a plain call give the code what a module gives it: strict code and no `this`.
- Exports written out by name are what Node's analysis finds for an `import` by name.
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
| a form of import or export other than the three | `src/a.js, line 2: an import or an export of a form the built file is not made from` |
| a name that a file of the package does not export: an `import` would end the program there, a `const` would only be given `undefined` | `src/a.js imports c from src/b.js, where the built file finds no export of that name` |
| a package, or a file outside the package | `src/a.js imports ajv, which is no file of the package and no module of Node's own` |
| a circle | `src/index.js imports src/a.js imports src/b.js imports src/a.js: a circle of imports has no order to run in` |

What is left, such as an indented import or `import.meta`, is no script, and `new Script(…)` in `build.js` throws before
the file is written. A dynamic `import()` is a script's too and would be left to load a file that is not there, so
`test/gating/src.test.js` refuses one in `src/` and `bin/`. The names asked of one of Node's own modules are not checked
by the builder; the test sets run the source, where Node checks them.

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
| `scripts/`, `elementsCommandOf`, `DOCUMENT_START`, `problemLine`, `$modules` and the built file's inside | Internal | Not API |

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
deleted after.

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
`src/cli/elements.js`, `src/cli/run.js`, `src/cli/files.js` (its comment), `test/integration/cli/elements.test.js`,
`run.test.js` in `test/component/cli/` and `test/gating/cli/`. `program`: `package.json` (`bin`), `package-lock.json`,
`bin/dashboards.js`, the `bin` case of `test/gating/package.test.js`, `test/e2e/bin/dashboards.test.js`.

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
// that reads it, and written. It writes nothing for data with problems, and only over a document of its own.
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
  "--out <document>  the file to write: a new one, or a document this command wrote before, which it replaces",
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

The first group of `FROM` is `\w+` and not the two words: `STATEMENT` has found which of the two stands there, and the
guard of `src.test.js`, which reads a file's imports from its text, would read `(import|export) (…) from "` as an import
of a package.

```js
// The text of the package's one built file: all of module 1 as one CommonJS file for Node, which a program requires, or
// which runs as the package's own program does. It is made from the source alone. Each module's text goes in as it
// stands, in a function of its own, with nothing changed but its imports and its exports: no name of one module meets
// another's, and the source text of a function, which the preview puts in its page, stays what it is.
import { posix } from "node:path";

/**
 * The reading of the package's files: the text of one, by its path from the package's folder, with / between folders.
 * @typedef {(path: string) => string} ReadText
 */

/**
 * A module in the built file's form: its code, and the names it exports, in the order it does.
 * @typedef {{ readonly code: string; readonly names: readonly string[] }} BuiltModule
 */

// The package's entry point, whose exports the file gives, and its program, which runs where the file is run.
const ENTRY = "src/index.js";
const PROGRAM = "bin/dashboards.js";

// The start of an import or an export statement: either word at the start of a line, where the source has nothing else
// that begins so.
//language=RegExp
const STATEMENT = /^(?:import|export)\b/gmu;
// Names in braces, on one line or over several, imported or passed on from the module in double quotes. The first word
// is the statement's, which STATEMENT has found to be import or export.
//language=RegExp
const FROM = /(\w+) (\{[^{}]*\}) from "([^"\n]+)";/uy;
// The word export before the declaration of a const or a function, and the name declared.
//language=RegExp
const DECLARED = /export (?=(?:const|function) ([\w$]+))/uy;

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
      const [exported = "", local = exported] = entry.split(/\s+as\s+/u);
      return { exported, local };
    });
}

/**
 * A module in the built file's form. What it imports, or passes on, from another is a const of the same names on the
 * same lines, and the word export before a declaration goes; all else stands as it is. Pure but for what valueOf does.
 * @param {string} path  the module's path, for a refusal
 * @param {string} text  its text, its lines ended by line feeds
 * @param {(specifier: string, asked: readonly string[]) => string} valueOf  the code whose value is the module a
 *   specifier names, of which the names asked are taken
 * @returns {BuiltModule}
 * @throws {Error} for an import or an export of any other form, naming the file and the line, and whatever valueOf
 *   throws.
 */
function builtModule(path, text, valueOf) {
  /** @type {string[]} */
  const names = [];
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
      code += `const ${list.replaceAll(/\s+as\s+/gu, ": ")} = ${value};`;
      names.push(...(word === "export" ? taken.map(({ local }) => local) : []));
      end = index + whole.length;
    } else if (declared !== null) {
      const [whole, name = ""] = declared;
      names.push(name);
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
    // Lines end in a line feed whatever the checkout has, so that the file has the same bytes on every system; and a
    // first line that names the program's interpreter is for a file of its own alone.
    const text = read(path).replaceAll("\r\n", "\n").replace(/^#!.*\n/u, "");
    const built = builtModule(path, text, (specifier, asked) => {
      if (specifier.startsWith("node:")) {
        return `require(${JSON.stringify(specifier)})`;
      }
      const target = posix.join(posix.dirname(path), specifier);
      if (!specifier.startsWith(".") || target.startsWith("../")) {
        throw new Error(`${path} imports ${specifier}, which is no file of the package and no module of Node's own`);
      }
      add(target, [...above, path]);
      // A const would be given undefined for a name its module does not export, where an import ends the program.
      const missing = asked.find((name) => modules.get(target)?.names.includes(name) !== true);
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
  const names = /** @type {BuiltModule} */ (modules.get(ENTRY)).names.join(", ");
  const parts = [...modules]
    .filter(([path]) => path !== PROGRAM)
    .map(
      ([path, built]) => `$modules[${JSON.stringify(path)}] = (function () {
${built.code}
return { ${built.names.join(", ")} };
})();
`,
    );
  return `// ${name} ${version}: module 1 of the dashboards, whole, in one file.
// SPDX-License-Identifier: ${license}
// Node ${engines.node}. require() gives what the package's entry point exports; node dashboards-js.cjs --help prints
// the commands. Made from the source by dashboards-js/scripts/build.js: change the source, and make the file again.
"use strict";

const $modules = {};
${parts.join("")}
const { ${names} } = $modules[${JSON.stringify(ENTRY)}];
module.exports = { ${names} };
Object.freeze(module.exports);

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

- The opening comment and the case's name and message say `src/, bin/, scripts/ and test/`.
- The list of globs gains `scripts/**/*.js`.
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
every problem at once, each by its rule and its place. The document is one line of JSON, which
[`preview`](#looking-at-a-document) draws.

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
>   declaration; and `export { … } from "…";`. A specifier stands in double quotes. A module of types alone, a
>   `types.js`, ends in `export {};`, and only JSDoc names it. Nothing is imported dynamically, no modules import one
>   another in a circle, no `import.meta` and no top-level `await` stands there, and no line of a comment or a template
>   begins with `import` or `export`. The one built file is made from these forms: `scripts/built-file.js` refuses
>   another form and a circle, and `test/gating/scripts/built-file.test.js` runs it on the source; an `import.meta` or a
>   top-level `await` fails where the file is compiled as a script, before it is written, or where the end-to-end tests
>   run it; and `test/gating/src.test.js` refuses a dynamic import.

- In the rule on what a test imports (`:42-43`), "Code under `src/` and `bin/` imports no package" becomes "Code under
  `src/`, `bin/` and `scripts/` imports no package".
- In the rule on pure code (`:47-48`), "Only `src/cli/` and `bin/` read and write files." becomes "Only `src/cli/`,
  `bin/` and `scripts/` read and write files."
- A new rule after it:

> - `scripts/` holds what makes the built file: `built-file.js`, its text from the source it is given, and `build.js`,
>   which reads the source and writes the file. They are type checked as `src/` is, run with Node alone, and are no part
>   of what the package exports or of the built file.

- In the rule on `tsconfig.json` (`:83-90`), "of `src/`, `bin/` and `test/`" becomes "of `src/`, `bin/`, `scripts/` and
  `test/`", and "the three globs of `include`" becomes "the four globs of `include`".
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
>   into its `board-elements/1` document on one line, prints every problem of the data and writes nothing for data that
>   has one, and replaces only a document it wrote itself; the one built file, `dist/dashboards-js.cjs`, all of module 1
>   as one CommonJS file for Node, made from the source by `npm run build` with nothing installed, which runs as the
>   program does and can be required; the program's name `dashboards`, by the manifest's `bin`; and a step in both runs
>   of continuous integration that makes the file.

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
| gating, `test/gating/tsconfig.test.js` | `include` holds the four globs |
| gating, `test/gating/src.test.js` | No file of `src/`, `bin/` or `scripts/` imports a package; no file of `src/` or `bin/` imports dynamically |
| e2e, `test/e2e/bin/dashboards.test.js` | New: from the temporary folder, `elements` on the first fixture work board gives `wrote document.json\n` and code 0, the file is the expected document on one line, and `preview document.json --out board.html` writes a page that begins `PAGE_START`. New: the program run by its own first line, `spawnSync(PROGRAM, ["--help"])`, with the folder of `process.execPath` first on `PATH`, gives code 0 and the usage; skipped on `win32` with the reason "Windows reads no first line of a script: npm starts the program there by a command it writes". This case also shows the file's mode on Linux |

**New: `test/component/cli/problems.test.js`** (component). `problemLine` gives `  key-once at /header/1/key: <words>`
for a rule, `  required at /header/1: <words>` for a keyword, and `  field-required at the document: <words>` for
`at: ""`.

**New: `test/integration/cli/elements.test.js`** (integration). The fixture boards are
`boardKinds.kinds.flatMap((kind) => fixtureBoards(kind.id))`, asserted to be 23.

| Case | What it asserts |
|---|---|
| writes each fixture board's document | For all 23: `{ code: 0, out: "wrote <out>\n", err: "" }`; the file equals `` `${JSON.stringify(JSON.parse(expectedText()))}\n` ``, begins with `DOCUMENT_START`, and its first byte is `{`, so it has no byte order mark |
| replaces its own | One `--out`: the longest expected document's board, then the shortest's, then the longest's again; after each the file equals that document alone |
| leaves every other file | As `--out`: the data file itself (a copy), a copy of an expected document, a page `previewCommand` wrote, an empty file. Each: `{ code: 1, out: "", err: "<out> is there already and is no file this command wrote: it is left as it is\n" }` and the same bytes |
| leaves a folder | code 1, empty `out`, an `err` that begins with the folder's path; it is still an empty folder. The words after the path are the system's on Linux and the command's on Windows, so they are not held |
| prints every fault | A copy of the first fixture work board's data with `repo` removed and `rows` set to `5`: code 1 and `err` exactly `<data> is no valid work-board data:\n  field-required at the document: must hold the field "repo"\n  field-type at /rows: must be a list. Received type number (5)\n`; no file is made, and a document written before at the same `--out` stays byte for byte |
| refuses what is no board's data | `{"schema":"nothing/1"}` and a copy of an expected document: `<data> is no board's data: its schema is none of work-board/1, org-work-board/1, org-work-board/2, plan-board/1`. A file that is no JSON: begins `<data> is not JSON: `. A missing file: begins `<data> could not be read: ENOENT`. Each code 1, nothing written |
| says that a kind at fault is the program's | `elementsCommandOf(addBoardKind(emptyBoardKinds, { id: "work-board", schemas: ["work-board/1"], makeTree }))`, where `makeTree` returns `success` of `{ schema: "board-elements/1", kind: "work-board" }`, cast to a `Tree`: code 1, `err` begins `<data> makes no valid board-elements/1 document, a fault of this program and not of the data:\n  required at the document: `; nothing written |
| prints its help and refuses a line | `--help` and `-h`: code 0 and the three lines of [the answers](#the-elements-command). Each code 2 with the usage line and `(--help prints this)`, the data path naming no file: no argument (`received 0`), two (`received 2`), no `--out` and `--out ""` (`--out must be given, with a value`), `--out` twice (`--out must be given once`), `--out` with no value (begins `Option '--out <value>' argument missing`), `--look` (begins `Unknown option '--look'`) |

What `replaceFile` does with a device, a pipe, a symbolic link and a stream is held by its own tests in
`test/integration/cli/files.test.js`, which do not change.

**New: `test/component/scripts/built-file.test.js`** (component). Made-up modules are given through `read`, with a
manifest of name `@x/y`, version `1.2.3`, licence `Apache-2.0` and `engines.node` `>=22.12.0`, an entry point
`export { one } from "./a.js";`, `export const one = 1;` in `src/a.js` and a program. A helper runs the made text by
`new Function("module", "exports", "require", text)`, with `require.main` the module or `undefined`.

| Case | What it asserts |
|---|---|
| makes each of the three forms | Entry point with a passing-on over several lines and an `as`; `src/a.js` with an imported `as` and `join` from `node:path`; `src/b/shared.js`; `src/b/c.js`: the exports are `one` = 41, `deux()` = `join("a", "b")`, `sep` = `"other 40 41"`, frozen |
| orders the modules | The `$modules[…] =` lines name `src/b/shared.js`, `src/a.js`, `src/b/c.js`, `src/index.js`, each once |
| keeps two modules' equal names apart | `hidden` in two modules: `sep` holds both values |
| keeps a function's text | The text holds `function two() {\n  return join("a", "b");\n}` |
| reads CRLF as line feeds | `` export const one = `a\r\nb`;\r\n `` gives `"a\nb"`, and the text holds no `\r` |
| leaves out the program's first line | The text holds no `#!` |
| runs the program only where the file is run | A program that imports `one` and sets `module.ran = one`: `ran` is absent when required, 1 when run |
| writes the head from the manifest | The first four lines are exactly those of [the example](#the-built-file) |
| refuses another form | Each throws `<file>, line <n>: an import or an export of a form the built file is not made from`, with the file and line of the statement: a default export, a class, `export *`, `export { one };`, a default, a namespace, a bare and a single-quoted import, a destructured, an `async` and a `let` export, `export {};`, and a line of a template that begins `import` |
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
| the document indented | `integration/cli/elements.test.js`, `gating/cli/run.test.js` |
| the check of `made.success` skipped | `integration/cli/elements.test.js`, every fault |
| the validation skipped | `integration/cli/elements.test.js`, the kind at fault |
| `COMMANDS` in the other order | `component/cli/run.test.js` |
| `bin` taken out | `gating/package.test.js` |
| the program's first line taken out | `gating/package.test.js`, `e2e/bin/dashboards.test.js` on Linux |
| `scripts/**/*.js` taken out of `include` | `gating/tsconfig.test.js` |
| a package imported in `scripts/` | `gating/src.test.js` |
| a dynamic import in `src/cli/` | `gating/src.test.js` |
| the CRLF replacement taken out | `component/scripts/built-file.test.js` |
| the modules written in the reverse order | `component/scripts/built-file.test.js`, `gating/scripts/built-file.test.js` |
| the freeze taken out | `component/scripts/built-file.test.js`, `e2e/scripts/build.test.js` |
| `require.main === module` replaced by `true` | `component/scripts/built-file.test.js`, `e2e/scripts/build.test.js` |
| every module's text indented | `component/scripts/built-file.test.js`, `gating/scripts/built-file.test.js` |
| a date in the head | `deterministic/scripts/built-file.test.js` |
| the file written before it is compiled | `e2e/scripts/build.test.js`, the `import.meta` line |
| the check of an imported name taken out | `component/scripts/built-file.test.js` |

### What cannot be automated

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
  the known forms, changed. None does today; the comparison of pages and documents would show it.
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
