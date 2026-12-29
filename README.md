# .dashboards

One repository for dashboards, apart from any one way of drawing them, in four modules: the abstractions of dashboards
in JavaScript; a Kotlin library that holds the same abstractions for Kotlin code; Compose applications for the desktop
and the web, a rewrite from the ground up in Kotlin with Compose Multiplatform; and a desktop application that displays
the dashboards locally, drawn with [SpartanUI](https://github.com/SpartanLaboratories/SpartanUI), which draws with
[SpartanGraphics](https://github.com/SpartanLaboratories/SpartanGraphics). One contract, in [`contract/`](contract/README.md),
is what every module is held to.

## Status

`dashboards-js` is at `0.1.0`, its first version. It holds the Elements, Board kinds, Preview and Tooling systems, the
`elements` and `preview` commands, the build of the one file that carries all of it, and three kinds of board: the
repository work board, the org work board and the issue board, which a tracking issue's board is too. A version is
released once the repository's [releases page](https://github.com/SpartanLaboratories/.dashboards/releases) has it
([The one built file](#the-one-built-file)). The contract's schemas, token sets and the documents every module is tested
against are in [`contract/`](contract/README.md), with the tests that hold them. Modules 2 to 4 are planned, and each
waits for something:

- modules 2 and 3 wait for the organization's build framework,
  [SpartanLabsBuildFramework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework);
- module 4 waits for the build framework and for SpartanUI and SpartanGraphics.

## The modules

| Module | Folders | What it is | State |
|---|---|---|---|
| 1 | `dashboards-js/` | a JavaScript module that holds the abstractions of dashboards: what a dashboard is, apart from any one way of drawing it | Elements, Board kinds, Preview and Tooling built, with the commands `elements` and `preview` and the build of the one file that carries the module; three kinds of board, the repository work board, the org work board and the issue board, all but its Tab Source |
| 2 | `dashboards-core/`, `dashboards-desktop/` | a Kotlin library that holds the same abstractions for Kotlin code, and everything the Kotlin applications share that draws nothing | planned |
| 3 | `app-compose/`, `app-compose-desktop/`, `app-compose-web/`, `app-compose-server/` | a rewrite from the ground up, in Kotlin with Compose Multiplatform, for the web and the desktop | planned |
| 4 | `app-spartan-desktop/` | a desktop application that displays the dashboards locally, drawn with SpartanUI | planned |

Only `dashboards-js/` exists. The other folders are named as the design plans them.

## What `dashboards-js` holds

`dashboards-js` holds the Elements, Board kinds, Preview and Tooling systems. Elements and Board kinds stand under one
entry point, `@spartanlaboratories/dashboards` (`src/index.js`); no other path of the package can be imported. Two
commands stand over the systems: `elements` makes a board's data into its document, and `preview` draws a document; the
preview is reached by its command alone. The entry point exports one constructor for each of the 31 kinds of element,
the 7 marks, the 7 actions and the 4 placements, and `boardElements` for the top level of a `board-elements/1` document,
each returning a frozen plain value in the form a writer of the contract writes; `validate`, which reads a
`board-elements/1` document as a reader of the contract reads it; and the registry of board kinds, an immutable value
shipped as `boardKinds` with three kinds, the repository work board, the org work board and the issue board, with
`addBoardKind`, `boardKindById`, `boardKindOfDocument` and the builders `success`, `failure` and `ruleProblem` for a
kind's code. It also exports, as JSDoc types, the forms a consumer names: `Tree`, `BoardElement` and one type for each
kind of element, mark, action and placement, the named values such as `Tone`, the forms of a part such as `Part`,
`Problem` with `SchemaProblem` and `RuleProblem`, and `BoardKindId`, `BoardKind`, `BoardKinds` and `Outcome`. Everything
it exports is pure. From `dashboards-js/`, this module runs as written:

```js
import {
  addBoardKind,
  boardElements,
  Card,
  Chip,
  emptyBoardKinds,
  failure,
  ruleProblem,
  success,
  validate,
} from "@spartanlaboratories/dashboards";

// Build a tree with the constructors: each returns a frozen plain value, kind first, defaults left out.
const card = Card({ key: "summary", text: "Summary", children: [Chip({ key: "open", text: "3 open" })] });
const tree = boardElements({ kind: "work-board", title: "An example", header: [card] });
console.log(validate(tree)); // []

// Check a parsed document: every problem, by its keyword or rule and its place, in document order.
const parsed = JSON.parse(`{
  "schema": "board-elements/1",
  "kind": "work-board",
  "title": "An example",
  "header": [{ "kind": "Chip", "key": "open", "text": "3 open" }, { "kind": "Chip", "key": "open", "tone": 5 }]
}`);
console.log(validate(parsed).map((problem) => `${problem.keyword ?? problem.rule} at ${problem.at}`));
// [ 'required at /header/1', 'key-once at /header/1/key', 'enum at /header/1/tone' ]

// Add a kind of board to a registry: a new registry, the first left as it was.
const registry = addBoardKind(emptyBoardKinds, {
  id: "work-board",
  schemas: ["work-board/1"],
  makeTree: (documents) =>
    documents.length === 0
      ? failure([ruleProblem("no-document", "", "the board has no data document")])
      : success(tree),
});
console.log(registry.kinds.map((kind) => kind.id)); // [ 'work-board' ]
```

There are three ways for these to fail. A constructor throws a `TypeError` that names the constructor and the field, for
an argument that breaks the form of what it builds: that is a defect of the calling code. `validate` never throws for a
JSON value: it returns the document's problems, an empty list for a valid document. A string too long for the JavaScript
engine to test against one of the schema's patterns is read as one the pattern does not take: a constructor refuses the
field, and `validate` gives `pattern` at it. `addBoardKind` throws a `TypeError` that names the field, for a kind that
is not of a kind's form, an id the registry already holds or a schema name another kind already reads; `boardKindById`
and `boardKindOfDocument` answer `undefined` where they find no kind.

The package is private: it stands on no package registry, and a release of it is
[its one built file](#the-one-built-file). It reads and writes `board-elements/1` documents, and its kinds of board read
`work-board/1`, `org-work-board/1` and `/2`, and `plan-board/1`. All of it is Experimental, as the contract is: before
`1.0.0`, a breaking change is a feature release.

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

## Looking at a document

The preview draws any valid `board-elements/1` document as one HTML file to look at. From `dashboards-js/`, with Node
alone:

```sh
node bin/dashboards.js preview ../contract/fixtures/board-elements/valid/containers.json --out <page>
```

The file holds everything the document holds at once, each element drawn by its kind alone, in its tone's colour, light
or dark. It is not how the boards look, and no control of a board works in it: only its links do, and the checkbox at
its head, which shows the kind, key, tone, state and subject of every element. It needs nothing else and fetches
nothing.

`--out` names a new file, or one this command wrote before, which it replaces; any other file is left as it is. The
command exits with 0 when the file is written, 1 for a file (a document that cannot be read or has problems, or a file
that cannot be written) and 2 for a command line it does not take. The command line is Experimental.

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

A release of `dashboards-js` is this file, attached to the release `dashboards-js-<version>` on the repository's
[releases page](https://github.com/SpartanLaboratories/.dashboards/releases), whose notes give its size and its SHA-256.
Nothing goes to npm. In the folder a copy was saved to, this prints the copy's:

```sh
node -e "const file = require('node:fs').readFileSync('dashboards-js.cjs'); console.log(file.length, require('node:crypto').createHash('sha256').update(file).digest('hex'))"
```

A version that the page does not have is not released. A file made from a checkout names the version of its
`package.json` all the same, released or not, so it is the SHA-256 that tells the two apart.

An install of the package from a checkout, by its path, gives the program the name `dashboards`.

## The repository work board

The kind `work-board` reads a repository work board's data file, `board.json` (schema `work-board/1`), and makes its
`board-elements/1` document: the header and its Tiles, the runs as the tree of their sub-issue chain with the
cumulative flow, the landed runs side by side, the runs on one clock, what waits on an issue, the Context and an
inspector entry for each issue. From `dashboards-js/`, this module runs as written:

```js
import { readFileSync } from "node:fs";
import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";

const file = "../contract/fixtures/boards/example-owner/example-repo/docs/plans/board.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const outcome = boardKindOfDocument(boardKinds, data)?.makeTree([data]);
if (outcome?.success) {
  console.log(outcome.value.tabs?.map((tab) => tab.text)); // [ 'Runs', 'Run record', 'Blocking' ]
} else {
  console.log(outcome?.problems ?? "no kind of board reads this document");
}
```

The same tree stands as a file, at the same path under `contract/fixtures/expected/`, and
[the preview](#looking-at-a-document) draws it.

A kind's code is pure and reads no file: what it is given is the parsed document, and what it gives is the tree, or the
problems it finds in the data, each by its rule and its place.

## The org work board

The kind `org-work-board` reads an organization's work board data file, `board.json` (schema `org-work-board/2`, and
`/1` alike), which holds the work-board data of each of its repositories, and makes its `board-elements/1` document: the
header and its Tiles over every repository; a Panel for each repository, with its links, its figure of issues filed and
landed, and its runs drawn as the repository work board draws them; every run on one clock and the runs landed in each
repository week by week; what waits on an issue across the repositories; the Context; and an inspector entry for each
issue, day and week. From `dashboards-js/`, this module runs as written:

```js
import { readFileSync } from "node:fs";
import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";

const file = "../contract/fixtures/boards/example-owner/example-org/docs/plans/org-work-board/board.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const outcome = boardKindOfDocument(boardKinds, data)?.makeTree([data]);
if (outcome?.success) {
  console.log(outcome.value.tabs?.map((tab) => tab.text)); // [ 'Repositories', 'Run record', 'Blocking' ]
} else {
  console.log(outcome?.problems ?? "no kind of board reads this document");
}
```

A repository's own board and an issue's board open by their keys. A repository's state board and its
`docs/plans/README.md` open their page on GitHub, and so does an issue's board whose folder makes no key, where GitHub
holds it. The board shows the runs as its `board.json` was last written: the kind reads that document alone, and no
repository's own file.

## The issue board

The kind `plan-board` reads an issue board's data file, `plan.json` (schema `plan-board/1`), of an issue, of a tracking
issue or of a roadmap, and makes its `board-elements/1` document: the header; the run, with its StepBar, the step it is
at and each finished step in a Tab of its own; the Tab `Design`, a Row for each part of the change with its gap, what
was weighed, the verdict and what was built; the Tab `Timeline`, with the time each step took and five Tiles; the Tab
`Decisions`, every option by the verdict it got; the Tab `As built`, with what was built and every difference from the
plan, who feels it, its consequences, and how it was built, stage by stage and folder by folder; and the Tab `Tests`,
the test classes by what the change did to them and by Row. A tracking issue's board has a Row for each unit, their
chain, a Card for each unit at work, the Tab `Landing Order` and, once a landed run is recorded, a run has a timed
visit or a unit that counts has a filing day, the Tab `Run record`. The board's Context stands at its foot, with the
roadmap, the follow-ups, the trail, the documents and the notes, and the inspector has an entry for everything that can
be chosen. The HTML board's Tab `Source` has no counterpart here. From `dashboards-js/`, this module runs as written:

```js
import { readFileSync } from "node:fs";
import { boardKindOfDocument, boardKinds } from "@spartanlaboratories/dashboards";

const file = "../contract/fixtures/boards/example-owner/example-repo/docs/plans/55-client/plan.json";
const data = JSON.parse(readFileSync(file, "utf8"));
const outcome = boardKindOfDocument(boardKinds, data)?.makeTree([data]);
if (outcome?.success) {
  console.log(outcome.value.tabs?.map((tab) => tab.text)); // [ 'Design', 'Timeline', 'Decisions', 'As built',
  // 'Tests', 'Landing Order', 'Run record' ]
} else {
  console.log(outcome?.problems ?? "no kind of board reads this document");
}
```

Another issue's board opens by the key of its data, by its page where the folder makes no key, and an issue with no
board opens on GitHub. A reference to a section of a document opens the file, its words name the section, and the
inspector quotes it. The board shows the run as its `plan.json` was last written: the kind reads that document alone,
and no clock.

## Building and testing `dashboards-js`

The package needs Node 22.12.0 or a later release. From `dashboards-js/`:

- `npm ci` installs the package's development dependencies from the lock file (the checker, the Node type
  definitions and the JSON Schema validator the tests use), and comes first for the tests and the type check;
- `npm test` then runs every test set;
- `npm run test:<set>` runs one set: `gating`, `component`, `integration`, `deterministic`, `e2e` or `nonfunctional`;
- `npm run typecheck` runs the type check: TypeScript over the package's JSDoc;
- `npm run build` makes [the one built file](#the-one-built-file), and needs Node alone.

[`CONTRIBUTING.md`](CONTRIBUTING.md#build-and-test-commands) has the commands as a table, and
[the lock file's rules](CONTRIBUTING.md#the-lock-file).

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) installs from the lock file and runs the test sets on Linux and
on Windows at Node 22.12.0, then makes the built file on both, and runs the type check on Windows, on every push and
pull request to `main`.
[`CONTRIBUTING.md`](CONTRIBUTING.md#continuous-integration) says what its checks are.

## Documentation

- [`docs/plans/`](docs/README.md) holds each issue's planning documents, among them the repository's design,
  [`docs/plans/1-contract-and-dashboards-js/architecture.md`](docs/plans/1-contract-and-dashboards-js/architecture.md).
- [`contract/`](contract/README.md) holds the form of the documents the modules exchange or are held to, as data: the
  JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, the token sets and the palette, and the
  documents every module is tested against.
- State boards: [`docs/dashboards/`](docs/dashboards/index.html) shows the repository's systems as built at a named commit,
  with planned systems drawn dashed.
- Work boards: [`docs/plans/`](docs/plans/index.html) holds the plans, one folder per issue, and the boards that show how
  each issue's planning and development is going.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Licence

Apache 2.0: see [`LICENSE`](LICENSE).
