# Changelog

All notable changes to this repository are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
organization's [versioning rule](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md):
`Major.Feature.MinorChange`. Its modules carry versions of their own, and a release of one has a section of its own,
`## [<artifactId> <version>] - <date>`.

## [Unreleased]

### Added

- `.github/workflows/post-footer.yml`, through which the organization's shared workflow removes the Claude Code footer
  from the descriptions of this repository's issues and pull requests.

## [dashboards-js 0.1.0] - 2026-12-29

The first version of module 1: the abstractions of dashboards in JavaScript, three kinds of board, two commands, and one
file that carries all of it. A release of it is that file, `dashboards-js.cjs`, made by `npm run build`; it needs Node
22.12.0 or a later release and nothing beside it, and nothing goes to npm. It reads and writes `board-elements/1`
documents, and its kinds of board read `work-board/1`, `org-work-board/1` and `/2`, and `plan-board/1`. All of it is
Experimental, as the contract is: before `1.0.0`, a breaking change is a feature release.

### Added

- The repository's foundation: the README, `CONTRIBUTING.md` with the four version lines, the commands and the
  repository settings to apply, `.gitignore`, `.gitattributes` and `.editorconfig`; `dashboards-js` as a private
  package with no dependency at run time, its six test-set folders run by Node's test runner, and gating tests of its
  manifest, its lock file and its type check's configuration; its type check, TypeScript 7.1.2 with `@types/node`
  22.20.8 over the package's JSDoc; continuous integration, `.github/workflows/ci.yml`, with the job `dashboards-js`
  in two runs, Linux and Windows, at Node 22.12.0; `contract/` and `docs/` with their READMEs.
- The contract, in `contract/`: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, in JSON
  Schema 2020-12; the boards' tones, text roles and states as `contract/tokens/tokens.json`; valid, invalid and newer
  documents for each schema, each held to its record, and the fixture boards' index; a pinned copy of SpartanUI's
  vocabulary for the check of the element kinds; and the tests that hold them, in the gating set and, against a
  SpartanUI checkout beside this repository's, in the integration set. Its stamp refuses a time that names no instant:
  a month or a day that does not exist, 29 February of a year that is not a leap year, an hour of 24, and a minute or a
  second of 60. `dashboards-js` gains Ajv 8.20.0, pinned exactly, as the development dependency its tests import, and
  continuous integration installs from the lock file before the test sets in both runs.
- Elements and Board kinds in `dashboards-js`: one constructor for each of the 31 kinds of element, the 7 marks, the 7
  actions and the 4 placements and one for the top level, each returning a frozen plain value in the writer's form;
  `validate`, which reads a `board-elements/1` document as a reader of the contract reads it and returns every problem,
  each by its keyword or rule and its place; the registry of board kinds, an immutable value, which finds a data
  document's kind by the schema it names; the package's one entry point, which also exports the JSDoc types of a tree,
  of a problem and of the registry; and tests of them on the contract's documents. A string too long for the
  JavaScript engine to test against one of the schema's patterns is refused as one the pattern does not take. The
  contract gains twelve invalid documents: six for a time that names no instant, one for a tone that is no string, and
  five for an element of a kind a reader does not know with no usable key.
- The preview in `dashboards-js`: any valid `board-elements/1` document drawn as one self-contained HTML file to look
  at, each kind of element by its kind alone, in the boards' tones for a light and a dark theme, an Arrow and a Tracer
  as a line between two elements, an Orbit's items on circles and a Pulse that stands still where reduced motion is
  asked for; a newer document drawn by the contract's rule for versions; the kind, key, tone, state and subject of
  every element shown on request; and its command, `node bin/dashboards.js preview <document> --out <page>`, the
  package's first, which replaces a file only when it wrote it itself, prints a document's problems and refuses an
  option it does not know. The test of the package's pure folders holds the preview too, and holds that no file of
  `src/` or `bin/` imports a package.
- The first kind of board in `dashboards-js`, the repository work board, registered in `boardKinds`: it reads
  `work-board/1`, checks it, and makes its `board-elements/1` document, the same for the same data wherever it runs.
  The contract gains three fixture boards, their index's entries and their expected documents: the dashboards skill's
  two, copied with every name and sentence made up, and a third for what those never show. The tests that list the
  expected documents now find them in their folders.
- The second kind of board in `dashboards-js`, the org work board, registered in `boardKinds`: it reads
  `org-work-board/2`, and `/1` alike, checks it, and makes its `board-elements/1` document: a Panel for each
  repository with its runs drawn as the repository work board draws them, every run on one clock, the runs landed week
  by week, and what waits on what across the repositories. The contract gains two fixture boards, their index's
  entries and their expected documents: the dashboards skill's one, copied with every name and sentence made up, and a
  second for what that one never shows. It names two more forms of selection key, a repository's day and its week.
- The third kind of board in `dashboards-js`, the issue board, a tracking issue's and a roadmap's among it, registered
  in `boardKinds`: it reads `plan-board/1`, checks it, and makes its `board-elements/1` document: the header; the run
  with its StepBar, the step it is at and each finished step in a Tab of its own; the Tab Design, a Row for each part of
  the change; the Tab Timeline with the time each step took and five Tiles; a tracking issue's units and their chain;
  and the inspector's entries of Rows, options and sections. The contract gains sixteen
  fixture boards, their index's entries and their expected documents: the dashboards skill's four, copied with every
  name made up, and twelve for what those never show. It names two more forms of selection key, an option and a section
  of a document.
- The other Tabs of the issue board in `dashboards-js`: Decisions; As built, with Final state, Who feels it,
  Consequences and How it was built; Tests; and on a tracking issue's board Landing Order and Run record, its units'
  landed runs side by side, their runs on one clock, and the units filed and landed. The board's Context stands at its
  foot, and the inspector has an entry for everything these choose. The contract gains two fixture boards, their index's
  entries and their expected documents, for cases that real boards hold; the expected documents of the other sixteen
  show the new Tabs. It names nine more forms of selection key: an as-built state's statements, a stage, a Row at a
  stage, the test classes of one set linked to a Row, a test class, an entry of the consequences, a new interface or
  abstract class of an ABI dump, a folder and a file.
- The Tooling of `dashboards-js`, whole: the command `elements <data> --out <document>`, which makes one board's data
  into its `board-elements/1` document on one line, prints all the problems the board's kind finds and writes nothing
  for data that has any, and replaces only a file that begins as its own documents do; the one built file,
  `dist/dashboards-js.cjs`, all of module 1 as one CommonJS file for Node, made from the source by `npm run build` with
  nothing installed, which runs as the program does and can be required; the program's name `dashboards`, by the
  manifest's `bin`; and a step in both runs of continuous integration that makes the file.
- How `dashboards-js` is released, in `CONTRIBUTING.md`: by hand, from a commit on `main`, as the one built file with
  its size and its SHA-256 in the release's notes. The manifest's gating test refuses a version with `-SNAPSHOT`, and
  the lock file's holds both its copies of the version to the manifest's.

### Fixed

- Words of the issue boards' documents that said what their data does not. A part of a Bar that is what stayed of the
  base reads `kept from the base`, not `at the base`. A Tile with no visit of its steps reads `not recorded`, not
  `not yet`, once the run is past them or over, or has none of them. A review that came to minor findings, or that is
  fixed on the spot, reads `minor findings only, or an on-the-spot fix`. A unit that was dropped is no longer listed as
  blocking the next one, its own entry draws no `blocks`, and it is not said to record its dumps when it lands; the
  Landing Order still draws what depends on it as recorded. On the runs' clock, of every kind of board that draws one,
  a visit that a window cuts says how much of it stands in the window.
