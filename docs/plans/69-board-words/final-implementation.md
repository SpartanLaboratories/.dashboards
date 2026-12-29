# Final implementation: the issue boards' words say what their data does

The as-built record of
[`SpartanLaboratories/.dashboards#69`](https://github.com/SpartanLaboratories/.dashboards/issues/69), built from
[`plan.md`](plan.md). It states what was built, how it meets the plan's [requirements](plan.md#requirements), what was
measured, and where the build departs from the plan and why. What the change leaves behind is in the records of the work
it corrects: [#8](../1-contract-and-dashboards-js/8-js-work-board/consequences.md),
[#9](../1-contract-and-dashboards-js/9-js-org-work-board/consequences.md),
[#10](../1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md) and
[#11](../1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md).

- **Branch:** `fix/issue-69-board-words`, from `main` at `a2e0643`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`.
- **Host of the measurements:** Linux, with Node 22.24.0 and Chromium 159.

## What was built

The five corrections of the plan's [Fix](plan.md#fix), a dump's members Bar and a dropped unit's own entry among them,
with their cases, the expected documents, the `Fixed` entry of `CHANGELOG.md` and the dated note in
[the plan of #11](../1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise).
The statements of `dashboards-js/src/` are those of the plan's diffs; some of its comments are worded otherwise.

## Acceptance

Every [requirement](plan.md#requirements) is met, each held by a case that fails at `a2e0643` and passes with the
change, 16 cases in all. No schema, token, tone, export or stored value changes, and the preview is untouched.

## Measurements

- `npm test`: 1488 tests, 1487 passing, none failing, 1 skipped, the case of a path in Windows' long form, which only
  Windows has. `npm run typecheck`: clean.
- Twelve expected documents change, +37 −351 lines; the five of the two work boards do not. A second run of
  `write-expected.js` changes none.
- The twelve, drawn with the preview, were read in Chromium 159 at every changed place; the console stayed empty.

## Deviations

### D1. Three more assertions in the new case of the Tracers' words

- **Plan:** [Regression test](plan.md#regression-test), the new case of `plan-board/tiles.test.js`.
- **Built:** the case holds too that the step a run not yet started is about to take reads `not yet`, that a run whose
  list holds one of a Tile's two steps reads `not yet` short of it, and that a step the list does not hold reads
  `not recorded` before the run starts.
- **Why:** the case as planned held none of these edges of [the rule](plan.md#2-not-yet-and-not-recorded).

### D2. What the CHANGELOG and the note in the plan of #11 say of a dropped unit

- **Plan:** [The CHANGELOG and the earlier plan](plan.md#the-changelog-and-the-earlier-plan).
- **Built:** both say that a dropped unit is no longer *listed* as blocking the next one, that its own entry draws no
  `blocks`, and that the Landing Order still draws what depends on it as recorded.
- **Why:** the planned words, that it no longer blocks the next one, claim more than
  [the change](plan.md#4-a-dropped-unit) does: the Landing Order's Arrow and `What waits on it` still stand.
