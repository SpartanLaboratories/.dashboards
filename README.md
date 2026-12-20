# .dashboards

One repository for dashboards, apart from any one way of drawing them, in four modules: the abstractions of dashboards
in JavaScript; a Kotlin library that holds the same abstractions for Kotlin code; Compose applications for the desktop
and the web, a rewrite from the ground up in Kotlin with Compose Multiplatform; and a desktop application that displays
the dashboards locally, drawn with [SpartanUI](https://github.com/SpartanLaboratories/SpartanUI), which draws with
[SpartanGraphics](https://github.com/SpartanLaboratories/SpartanGraphics). One contract, in [`contract/`](contract/README.md),
is what every module is held to.

## Status

Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds no source yet: its test sets, its type check and
its continuous integration exist. The contract's schemas, token sets and the documents every module is tested against
are in [`contract/`](contract/README.md), with the tests that hold them. Modules 2 to 4 are planned, and each waits for
something:

- module 1 waits for nothing outside the repository;
- modules 2 and 3 wait for the organization's build framework,
  [SpartanLabsBuildFramework](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework);
- module 4 waits for the build framework and for SpartanUI and SpartanGraphics.

## The modules

| Module | Folders | What it is | State |
|---|---|---|---|
| 1 | `dashboards-js/` | a JavaScript module that holds the abstractions of dashboards: what a dashboard is, apart from any one way of drawing it | an empty package |
| 2 | `dashboards-core/`, `dashboards-desktop/` | a Kotlin library that holds the same abstractions for Kotlin code, and everything the Kotlin applications share that draws nothing | planned |
| 3 | `app-compose/`, `app-compose-desktop/`, `app-compose-web/`, `app-compose-server/` | a rewrite from the ground up, in Kotlin with Compose Multiplatform, for the web and the desktop | planned |
| 4 | `app-spartan-desktop/` | a desktop application that displays the dashboards locally, drawn with SpartanUI | planned |

Only `dashboards-js/` exists. The other folders are named as the design plans them.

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
