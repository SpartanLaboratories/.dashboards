# Changelog

All notable changes to this repository are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). This repository follows the
organization's [versioning rule](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md):
`Major.Feature.MinorChange`. Its modules carry versions of their own, and a release of one has a section of its own,
`## [<artifactId> <version>] - <date>`.

## [Unreleased]

### Added

- The repository's foundation: the README, `CONTRIBUTING.md` with the four version lines, the commands and the
  repository settings to apply, `.gitignore`, `.gitattributes` and `.editorconfig`; `dashboards-js` as an empty,
  private package at `0.1.0-SNAPSHOT`, its six test-set folders run by Node's test runner, and gating tests of its
  manifest, its lock file and its type check's configuration; its type check, TypeScript 7.1.2 with `@types/node`
  22.20.8 over the package's JSDoc; continuous integration, `.github/workflows/ci.yml`, with the job `dashboards-js`
  in two runs, Linux and Windows, at Node 22.12.0; `contract/` and `docs/` with their READMEs.
- The contract, in `contract/`: the JSON Schemas `board-elements/1`, `board-index/1` and `board-tokens/1`, in JSON
  Schema 2020-12; the boards' tones, text roles and states as `contract/tokens/tokens.json`; valid, invalid and newer
  documents for each schema, each held to its record, and the fixture boards' index, which lists no board yet; a pinned
  copy of SpartanUI's vocabulary for the check of the element kinds; and the tests that hold them, in the gating set
  and, against a SpartanUI checkout beside this repository's, in the integration set. `dashboards-js` gains Ajv
  8.20.0, pinned exactly, as the development dependency its tests import, and continuous integration installs from
  the lock file before the test sets in both runs.
