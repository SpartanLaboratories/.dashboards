# Final implementation: the org work board's kind

The as-built record of
[`SpartanLaboratories/.dashboards#9`](https://github.com/SpartanLaboratories/.dashboards/issues/9), unit 6
(`js-org-work-board`) of the repository's [design](../architecture.md#11-decomposition), built from
[`plan.md`](plan.md). It states what was built, what was measured, and where the build departs from the plan and why.
What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-9-js-org-work-board`, from `main` at `0932371`.
- **Versions moved:** none. `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and nothing is released.
- **Host of the measurements:** Linux, Node 22.24.0, four cores.

## The read-through

Each new expected document was drawn by the `preview` command and its page read in a browser from top to foot: the
header and its Tiles, the Tabs `Repositories`, `Run record` and `Blocking`, the inspector, the Context and the footer.
Each was also read as text, every element of it in order.

| Expected document, below `contract/fixtures/expected/` | Size | Inspector entries read |
|---|---|---|
| `example-owner/example-org/docs/plans/org-work-board/board.json` (board 1) | 185,656 bytes | 8 |
| `other-owner/example-org/docs/plans/org-work-board/board.json` (board 2) | 553,623 bytes | 38: 13 issues with a Row, 6 with none, 15 days, 4 weeks |

- **Against the plan's lists.** Everything that [board 1](plan.md#board-1-a-copy-with-every-name-and-sentence-made-up)
  and [board 2](plan.md#board-2-what-the-first-never-shows) must show stands in its document, and no text of board 1
  comes from a document's `ideas`.
- **Beside the HTML board.** Each board was read beside the HTML board that the skill's template draws of the same data:
  the header, the three Tabs, the Context and the footer in full. In the inspector, board 1's entries for #7, #8 and
  week 43 were compared; the HTML board's entry for #9 and its four entries for a day were not opened, nor was any of
  board 2's. The figures, the orders and the marks agree. What differs is what
  [the plan leaves out](plan.md#what-is-left-to-a-renderer-and-what-is-left-out) or words otherwise: a duration reads
  `9 h 16 min` where the HTML board has `9.3 h`, as on the repository work board, and a repository with no default
  branch shows its name alone.
- **What the reading corrected:** nothing. No file changed for it.
- **The preview's own drawing**, which is not the document's: a page of board 2 is wider than a window of 1,500 pixels
  (1,719), as the page of the repository work board's third fixture is (1,630), and the ranked list of `Blocking` is a
  narrow column.

## Deviations

None.
