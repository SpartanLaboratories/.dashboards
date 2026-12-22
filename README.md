# .dashboards

One repository for dashboards, apart from any one way of drawing them, in four modules: the abstractions of dashboards
in JavaScript; a Kotlin library that holds the same abstractions for Kotlin code; Compose applications for the desktop
and the web, a rewrite from the ground up in Kotlin with Compose Multiplatform; and a desktop application that displays
the dashboards locally, drawn with [SpartanUI](https://github.com/SpartanLaboratories/SpartanUI), which draws with
[SpartanGraphics](https://github.com/SpartanLaboratories/SpartanGraphics). One contract, in [`contract/`](contract/README.md),
is what every module is held to.

## Status

Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds the Elements and Board kinds systems and no kind
of board: its test sets, its type check and its continuous integration exist. The contract's schemas, token sets and the
documents every module is tested against are in [`contract/`](contract/README.md), with the tests that hold them.
Modules 2 to 4 are planned, and each waits for something:

- module 1 waits for nothing outside the repository;
- modules 2 and 3 wait for the organization's build framework,
  [SpartanLabsBuildFramework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework);
- module 4 waits for the build framework and for SpartanUI and SpartanGraphics.

## The modules

| Module | Folders | What it is | State |
|---|---|---|---|
| 1 | `dashboards-js/` | a JavaScript module that holds the abstractions of dashboards: what a dashboard is, apart from any one way of drawing it | Elements and Board kinds built; no kind of board registered |
| 2 | `dashboards-core/`, `dashboards-desktop/` | a Kotlin library that holds the same abstractions for Kotlin code, and everything the Kotlin applications share that draws nothing | planned |
| 3 | `app-compose/`, `app-compose-desktop/`, `app-compose-web/`, `app-compose-server/` | a rewrite from the ground up, in Kotlin with Compose Multiplatform, for the web and the desktop | planned |
| 4 | `app-spartan-desktop/` | a desktop application that displays the dashboards locally, drawn with SpartanUI | planned |

Only `dashboards-js/` exists. The other folders are named as the design plans them.

## What `dashboards-js` holds

`dashboards-js` holds the Elements and Board kinds systems, under one entry point, `@spartanlaboratories/dashboards`
(`src/index.js`); no other path of the package can be imported. It exports one constructor for each of the 31 kinds of
element, the 7 marks, the 7 actions and the 4 placements, and `boardElements` for the top level of a `board-elements/1`
document, each returning a frozen plain value in the form a writer of the contract writes; `validate`, which reads a
`board-elements/1` document as a reader of the contract reads it; and the registry of board kinds, an immutable value
shipped as `boardKinds` with no kind, with `addBoardKind`, `boardKindById`, `boardKindOfDocument` and the builders
`success`, `failure` and `ruleProblem` for a kind's code. It also exports, as JSDoc types, the forms a consumer names:
`Tree`, `BoardElement` and one type for each kind of element, mark, action and placement, the named values such as
`Tone`, the forms of a part such as `Part`, `Problem` with `SchemaProblem` and `RuleProblem`, and `BoardKindId`,
`BoardKind`, `BoardKinds` and `Outcome`. Everything it exports is pure. From `dashboards-js/`, this module runs as
written:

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

The package is private, at `0.1.0-SNAPSHOT`, and not yet released; the contract it writes is Experimental.

## Building and testing `dashboards-js`

The package needs Node 22.12.0 or a later release. From `dashboards-js/`:

- `npm ci` installs the package's development dependencies from the lock file (the checker, the Node type
  definitions and the JSON Schema validator the tests use), and comes first;
- `npm test` then runs every test set;
- `npm run test:<set>` runs one set: `gating`, `component`, `integration`, `deterministic`, `e2e` or `nonfunctional`;
- `npm run typecheck` runs the type check: TypeScript over the package's JSDoc.

[`CONTRIBUTING.md`](CONTRIBUTING.md#build-and-test-commands) has the commands as a table, and
[the lock file's rules](CONTRIBUTING.md#the-lock-file).

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) installs from the lock file and runs the test sets on Linux and
on Windows at Node 22.12.0, and the type check on Windows, on every push and pull request to `main`.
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
