# Final implementation: the tooling and the built file

The as-built record of
[`SpartanLaboratories/.dashboards#12`](https://github.com/SpartanLaboratories/.dashboards/issues/12), unit 9
(`js-tooling`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md).

## Deviations

None.

## The run over real boards

[The run the plan asks for](plan.md#the-run-over-real-boards), made on 2026-12-29 on Linux with Node 22.24.0, by the
built file (1,280,433 bytes, SHA-256 `d57cab29ea6893a34b2d59f66a3dba29b8cd391bae132c6c9f3f130ceff77400`), alone in a
temporary folder outside every checkout, which is deleted since.

Sixty files, as many as at the baseline: 58 give a document, and `preview` writes the page of each of the 58 with exit
code 0 and nothing on standard error. The other two are refused with exit code 1. The pages were
not looked at in a browser.

**This repository's own boards**, at `1ca3261`. The two codes are those of `elements` and of `preview`; sizes are in
bytes, and each time is that of a whole process.

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/1-contract-and-dashboards-js/plan.json` | `plan-board/1` | 0, 0 | 516,408 | 5,330,801 | 9,445,150 | 483 ms, 422 ms |
| `docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json` | `plan-board/1` | 0, 0 | 193,288 | 1,601,075 | 3,397,543 | 244 ms, 197 ms |
| `docs/plans/1-contract-and-dashboards-js/5-contract/plan.json` | `plan-board/1` | 0, 0 | 287,285 | 2,376,344 | 4,832,746 | 299 ms, 264 ms |
| `docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.json` | `plan-board/1` | 0, 0 | 243,037 | 2,393,338 | 4,918,332 | 305 ms, 275 ms |
| `docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.json` | `plan-board/1` | 0, 0 | 216,464 | 1,738,395 | 3,589,874 | 270 ms, 221 ms |
| `docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.json` | `plan-board/1` | 0, 0 | 198,290 | 1,961,217 | 3,922,816 | 276 ms, 240 ms |
| `docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.json` | `plan-board/1` | 0, 0 | 179,696 | 1,707,026 | 3,384,418 | 247 ms, 198 ms |
| `docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.json` | `plan-board/1` | 0, 0 | 284,782 | 2,838,321 | 5,497,569 | 315 ms, 271 ms |
| `docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.json` | `plan-board/1` | 0, 0 | 405,145 | 2,962,321 | 5,824,026 | 329 ms, 285 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 91,240 | 441,618 | 1,140,528 | 126 ms, 106 ms |

**The organization's rules repository**, `SpartanLaboratories/.github`, at `c8f64ca`:

| File | Schema | Codes | Data | Document | HTML file | Time |
|---|---|---|---|---|---|---|
| `docs/plans/36-release-process/plan.json` | `plan-board/1` | 0, 0 | 44,111 | 306,109 | 718,946 | 122 ms, 94 ms |
| `docs/plans/board.json` | `work-board/1` | 0, 0 | 10,881 | 54,880 | 167,013 | 71 ms, 60 ms |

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
