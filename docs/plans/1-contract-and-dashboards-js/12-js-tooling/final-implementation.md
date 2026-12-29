# Final implementation: the tooling and the built file

The as-built record of
[`SpartanLaboratories/.dashboards#12`](https://github.com/SpartanLaboratories/.dashboards/issues/12), unit 9
(`js-tooling`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md).

## Deviations

None.

## The run over real boards

[The run the plan asks for](plan.md#the-run-over-real-boards), made on 2026-12-29 on Linux with Node 22.24.0, by the
built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a
temporary folder outside every checkout, which is deleted since.

Sixty files, as many as at the baseline: 58 give a document, and `preview` writes the page of each of the 58 with exit
code 0 and nothing on standard error. The other two are refused with exit code 1 and nothing written. The pages were not
looked at in a browser.

**This repository's own boards**, at `b03fe97`. The two codes are those of `elements` and of `preview`; sizes are in
bytes, and each time is that of a whole process.

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/1-contract-and-dashboards-js/plan.json` | `plan-board/1` | 0, 0 | 516,408 | 5,330,801 | 9,445,150 | 431 ms, 416 ms |
| `docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json` | `plan-board/1` | 0, 0 | 193,288 | 1,601,075 | 3,397,543 | 267 ms, 211 ms |
| `docs/plans/1-contract-and-dashboards-js/5-contract/plan.json` | `plan-board/1` | 0, 0 | 287,285 | 2,376,344 | 4,832,746 | 332 ms, 327 ms |
| `docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.json` | `plan-board/1` | 0, 0 | 243,037 | 2,393,338 | 4,918,332 | 335 ms, 271 ms |
| `docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.json` | `plan-board/1` | 0, 0 | 216,464 | 1,738,395 | 3,589,874 | 264 ms, 216 ms |
| `docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.json` | `plan-board/1` | 0, 0 | 198,290 | 1,961,217 | 3,922,816 | 292 ms, 226 ms |
| `docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.json` | `plan-board/1` | 0, 0 | 179,696 | 1,707,026 | 3,384,418 | 236 ms, 202 ms |
| `docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.json` | `plan-board/1` | 0, 0 | 284,782 | 2,838,321 | 5,497,569 | 350 ms, 311 ms |
| `docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.json` | `plan-board/1` | 0, 0 | 405,145 | 2,962,321 | 5,824,026 | 357 ms, 332 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 91,240 | 441,618 | 1,140,528 | 121 ms, 108 ms |

**The organization's rules repository**, `SpartanLaboratories/.github`, at `c8f64ca`:

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/36-release-process/plan.json` | `plan-board/1` | 0, 0 | 44,111 | 306,109 | 718,946 | 123 ms, 89 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 10,881 | 54,880 | 167,013 | 71 ms, 57 ms |

**The dashboards skill's repository**, which is private, by counts alone:

| Schema | Files | Made | Refused | Rules that refused |
|---|---|---|---|---|
| `plan-board/1` | 32 | 31 | 1 | `field-form`, `entry-once` |
| `work-board/1` | 11 | 10 | 1 | `field-form` |
| `org-work-board/2` | 5 | 5 | 0 | |

The two refused are as many as at the baseline, by the same two rules; the plan's [Current state](plan.md#current-state)
says what such files hold. No document made broke the contract, so the run found no defect in a kind of board.

**Not run:** the organization's own org work board and the boards of its other repositories, whose checkouts are not at
hand. They stay a [follow-up](consequences.md#6-follow-ups).

## The other runs by hand

[What no test runs](plan.md#what-cannot-be-automated), save the workflow, made with the same built file on the same day
and host, Node 22.24.0 with npm 10.9.9:

- **The README's commands** of [Making a board's document](../../../../README.md#making-a-boards-document), [Looking at
  a document](../../../../README.md#looking-at-a-document) and [The one built
  file](../../../../README.md#the-one-built-file), each run as written from `dashboards-js/`, every `--out` in a
  temporary folder: `elements` writes the document of the example board, `preview` draws it and the README's own
  example, `node scripts/build.js` and `npm run build` print the size and the SHA-256 above, `--help` of the built file
  prints both commands, and the script that requires it prints `[ 'work-board', 'org-work-board', 'plan-board' ]`.
- **The command `dashboards`**, the package installed by its path into a temporary prefix: `dashboards --help` prints
  the usage with exit code 0, and `dashboards elements --help` the help of `elements`. The checkout is unchanged after
  it, the mode of the program's file among it.

The two runs of continuous integration are still to be read on the change's pull request, and nothing was run on
Windows.
