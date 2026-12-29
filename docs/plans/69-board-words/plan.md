# Implementation plan: the issue boards' words say what their data does

Covers: `SpartanLaboratories/.dashboards#69`, "Some words of the issue boards' kind say what the data does not".

Architecture: none of its own. The code corrected was planned in
[#8](../1-contract-and-dashboards-js/8-js-work-board/plan.md) (the runs' clock),
[#10](../1-contract-and-dashboards-js/10-js-plan-board-core/plan.md) (the Tiles, the states, where a board stands) and
[#11](../1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md) (the dumps, the Legends, a Row's entry).

Branch: `fix/issue-69-board-words`, cut from `main` at `a2e0643`.

Status: planning only. No version moves: `dashboards-js` stays private at `0.1.0-SNAPSHOT`, and this change is part of
its first release, 0.1.0 (#13).

## Requirements

The words of a board's document say what its data says:

1. A part of a Bar that is what stayed of the base says it was kept: it is less than the count the base held.
2. A Tile with no visit of its steps says `not yet` only while its run may still make one, else `not recorded`.
3. The word of a review's `minor` result is true of every review that takes it, one fixed on the spot among them.
4. A dropped unit is not one still to land.
5. A visit that the clock's window cuts says how much of it stands in the window, not its whole length alone.

Only words change, and in two tracking boards' documents the elements of a blocker that is none. No schema, token, tone,
export or stored value changes. The preview is not touched (#63 and #65 to #68 are its own).

Follow-ups, none of them in this change:

- `openBlockers` still lists a unit that is read as landed from its own repository, which `heldBy` leaves out.
- Other `yet` words stand on boards that are over: `no Quality Review yet`, `Not yet written.`, `No options recorded
  yet.`, `No dated events yet.`, and on a dropped unit's entry `Not recorded yet.` and `no plan folder yet`.

## Root cause

Paths are below `dashboards-js/src/boards/`, lines as at `a2e0643`.

| # | Where | What is wrong |
|---|---|---|
| 1 | `plan-board/dumps.js:511-514` (`mergeParts`), `:329-332` (`dumpCard`); `plan-board/legends.js:711`, `:652` | the part is the base less what was removed (on a dump, also adjusted for what moved), worded `at the base`: `5 at the unit's base` beside `6 → 8`, `232 at the base` beside `233 → 236` |
| 2 | `plan-board/tiles.js:317` (`kpiTiles`) | `not yet` wherever there is no visit of the Tile's steps, whatever the run has done: a landed board with every Row built, an abandoned one, a run with no Research step. A visit with no time is another case: it draws its Tracer, reading `—` |
| 3 | `plan-board/states.js:170`; the rule is `plan-board/tiles.js:222-223` (`resultOf`) | a review fixed on the spot takes `minor` whatever it found: `minor findings only` over `4 findings (3 minor, 1 other; …)` |
| 4 | `plan-board/standing.js:497` (`openBlockers`); `plan-board/row-entry.js:261`, `:320-322` | only a landed unit is taken off: a dropped one reads `blocked by`, `it starts once its blockers have landed`, `blocks`, `recorded when the unit lands` |
| 5 | `clock.js:255` (`barParts`) | the part's value is the span inside the window, its words the visit's whole length: `Implementation: 4 h 30 min` on a part of no length |

## Fix

### 1. What stayed of the base

`<n> kept from the unit's base`, with the Legend `classes kept from the unit's base`; `<n> kept from the base`, with
`members kept from the base`. `kept` is what stands beside `removed` and `added`, and a member that moved in from
another dump was at the base of the change too. The whole base count is not drawn as the part, since a Bar's parts
add up to what it draws.

```diff
diff --git a/dashboards-js/src/boards/plan-board/dumps.js b/dashboards-js/src/boards/plan-board/dumps.js
--- a/dashboards-js/src/boards/plan-board/dumps.js
+++ b/dashboards-js/src/boards/plan-board/dumps.js
@@ -329,7 +329,7 @@ function dumpCard(root, dump, named, board) {
   const base = Math.max(0, before.members + membersIn(moved.in) - membersIn(moved.out) - members.removed);
   /** @type {readonly Types.Part[]} */
   const parts = [
-    { key: `${key}/bar/base`, value: base, text: `${base} at the base`, tone: /** @type {const} */ ("neutral") },
+    { key: `${key}/bar/base`, value: base, text: `${base} kept from the base`, tone: /** @type {const} */ ("neutral") },
     {
       key: `${key}/bar/removed`,
       value: members.removed,
@@ -511,7 +511,7 @@ function mergeParts({ added, classes: [before], removed }) {
   const base = Math.max(0, before - removed.classes);
   /** @type {readonly (readonly [string, number, Types.Tone, string])[]} */
   const parts = [
-    ["base", base, "neutral", `${base} at the unit's base`],
+    ["base", base, "neutral", `${base} kept from the unit's base`],
     ["removed", removed.classes, "critical", `${removed.classes} removed`],
     ["added", added.classes, "good", `${added.classes} added`],
   ];
```

```diff
diff --git a/dashboards-js/src/boards/plan-board/legends.js b/dashboards-js/src/boards/plan-board/legends.js
--- a/dashboards-js/src/boards/plan-board/legends.js
+++ b/dashboards-js/src/boards/plan-board/legends.js
@@ -627,7 +627,7 @@ function barTones(drawn, below) {
  * The entries for the parts of the Bars below a key, each by its tone.
  * @param {string} key
  * @param {ReadonlySet<Types.Tone>} tones
- * @param {readonly [string, string, string]} words  what the parts at the base, added and removed are
+ * @param {readonly [string, string, string]} words  what the parts kept of the base, added and removed are
  * @returns {Entries}
  */
 function barEntries(key, tones, [base, added, removed]) {
@@ -649,7 +649,7 @@ function barEntries(key, tones, [base, added, removed]) {
 function dumpEntries(key, { drawn }) {
   const tones = barTones(drawn, "consequences/dumps/");
   return [
-    ...barEntries(key, tones, ["members at the base", "members added", "members removed"]),
+    ...barEntries(key, tones, ["members kept from the base", "members added", "members removed"]),
     ...statesDrawn(key, DUMP_CHECKS, drawn),
   ];
 }
@@ -708,7 +708,11 @@ function seamEntries(key, { drawn }) {
 function mergeEntries(key, { drawn }) {
   const tones = barTones(drawn, "consequences/merges/");
   return [
-    ...barEntries(key, tones, ["classes at the unit's base", "classes its merge added", "classes its merge removed"]),
+    ...barEntries(key, tones, [
+      "classes kept from the unit's base",
+      "classes its merge added",
+      "classes its merge removed",
+    ]),
     ...wordEntries(key, [["scale", tones.size > 0, "one scale over all the units, the longest setting it"]]),
   ];
 }
```

### 2. Not yet, and not recorded

`<steps> · not yet` while the run is not over and one of the Tile's steps stands, in the run's list of steps, at or
after the step the run is at (a halted or escalated run is at the step it goes back to). Else `<steps> · not recorded`:
the run is past them, over, or has no such step. Telling only a finished board apart would leave a running one, past its
steps, saying `not yet`.

```diff
diff --git a/dashboards-js/src/boards/plan-board/tiles.js b/dashboards-js/src/boards/plan-board/tiles.js
--- a/dashboards-js/src/boards/plan-board/tiles.js
+++ b/dashboards-js/src/boards/plan-board/tiles.js
@@ -21,6 +21,7 @@ import {
   verdictKind,
 } from "./standing.js";
 import { OPTION_STATES, REVIEW_RESULTS } from "./states.js";
+import { stepsOf } from "./steps.js";
 import { timedWords } from "./timeline.js";
 
 /** @import * as Types from "../../elements/types.js" */
@@ -290,6 +291,20 @@ function reviewsTile({ model, standing }) {
 //endregion
 
 //region The Tiles
+/**
+ * What stands for the time of a Tile's steps where no visit of any of them is recorded.
+ * @param {Model.Board} board
+ * @param {readonly string[]} steps  those the Tile is traced to
+ * @returns {string}  not yet, while the run goes on and one of the steps is at or after the one it stands at; else not
+ *   recorded
+ */
+function untracedWords({ model, standing }, steps) {
+  const order = stepsOf(model.run);
+  const at = Math.max(0, order.indexOf(standing.step ?? ""));
+  const isOver = standing.landed || standing.stopped;
+  return !isOver && steps.some((step) => order.indexOf(step) >= at) ? "not yet" : "not recorded";
+}
+
 /** @type {Readonly<Record<string, (board: Model.Board) => Said>>} */
 const TILES = Object.freeze({
   rows: rowsTile,
@@ -314,7 +329,7 @@ export function kpiTiles(board, tracings) {
       tracing === undefined || to === undefined
         ? []
         : [Tracer({ to, ...(tone === undefined ? {} : { tone }), text: `${words} · ${timedWords(tracing)}` })];
-    const none = steps.length === 0 ? "no step of its own: no tracer" : `${words} · not yet`;
+    const none = steps.length === 0 ? "no step of its own: no tracer" : `${words} · ${untracedWords(board, steps)}`;
     const untraced = captionOf(`tile/${name}/tracer`, marks.length === 0 ? none : undefined);
     return tileOf(name, text, figure, note, [...more, untraced], marks);
   });
```

### 3. The word of a minor result

`minor findings only, or an on-the-spot fix`, wherever the result is named: the slot, the Legend, a run's record and the
landed runs. The rule and the tone stay: giving `other findings` to a review fixed on the spot would change the slot's
tone, and claim other findings of one whose findings are not recorded.

```diff
diff --git a/dashboards-js/src/boards/plan-board/states.js b/dashboards-js/src/boards/plan-board/states.js
--- a/dashboards-js/src/boards/plan-board/states.js
+++ b/dashboards-js/src/boards/plan-board/states.js
@@ -164,10 +164,10 @@ export const RUN_KINDS = table({
   cancelled: { glyph: "✕", word: "run cancelled", tone: "critical", meaning: "the unit's run was abandoned" },
 });
 
-/** What a review came to, by its verdict and the severity of its findings. */
+/** What a review came to, by its verdict, the severity of its findings and the route that answers it. */
 export const REVIEW_RESULTS = table({
   pass: { glyph: "✓", word: "passed", tone: "good" },
-  minor: { glyph: "~", word: "minor findings only", tone: "warning" },
+  minor: { glyph: "~", word: "minor findings only, or an on-the-spot fix", tone: "warning" },
   other: { glyph: "✕", word: "other findings", tone: "critical" },
   running: { glyph: "…", word: "running", tone: "accent" },
   none: { glyph: "–", word: "no verdict recorded", tone: "neutral" },
```

### 4. A dropped unit

A unit is dropped where its Row records `asBuilt.state: "dropped"` ("not built, with the reason"). A unit whose run was
cancelled keeps the state its Row records and stays a blocker: its issue can still land. A deferred unit and one left
for later stay blockers: their work may still land, elsewhere or later.

- `openBlockers` leaves a dropped unit out, as `heldBy` does. Its four callers change with it: `chain.js:54` (the
  header's `up next` line), `wip.js:336` (the Card up next, which then reads `Not started.`), `final-state.js:164` and
  `design.js:195` (the next unit's Row).
- A dropped unit's own entry draws no `blocks · enables` and says `Not recorded: the unit was dropped.` of its dumps.
- Unchanged: `depends on` in `row-entry.js` already says `✕ dropped`. `landing-order.js` draws the dependency as
  recorded: the unit's Card says `✕ dropped`, its Arrow's words (`its blocker has not landed`) stay true, and
  `What waits on it` lists the units that record it.

```diff
diff --git a/dashboards-js/src/boards/plan-board/standing.js b/dashboards-js/src/boards/plan-board/standing.js
--- a/dashboards-js/src/boards/plan-board/standing.js
+++ b/dashboards-js/src/boards/plan-board/standing.js
@@ -487,15 +487,17 @@ export function unitsNamed(references, board) {
 }
 
 /**
- * What a unit waits on that has not landed, each once.
+ * What a unit still waits on, each once: a unit of the board that has landed, or was dropped and so never will, is left
+ * out.
  * @param {Model.Row} row
  * @param {Model.Board} board
  * @returns {readonly Model.Resolved[]}
  */
 export function openBlockers(row, board) {
-  return unitsNamed(row.unit?.blockedBy ?? [], board).filter(
-    ({ row: blocker }) => blocker === undefined || !isLandedState(rowState(blocker, board.standing)),
-  );
+  return unitsNamed(row.unit?.blockedBy ?? [], board).filter(({ row: blocker }) => {
+    const state = blocker === undefined ? undefined : rowState(blocker, board.standing);
+    return state === undefined || (state !== "dropped" && !isLandedState(state));
+  });
 }
 
 /**
```

```diff
diff --git a/dashboards-js/src/boards/plan-board/row-entry.js b/dashboards-js/src/boards/plan-board/row-entry.js
--- a/dashboards-js/src/boards/plan-board/row-entry.js
+++ b/dashboards-js/src/boards/plan-board/row-entry.js
@@ -258,7 +258,9 @@ function unitFacts(key, row, unit, board) {
   /** @type {Hold} */
   const hold = isLanded ? "enables" : "blocks";
   const waitsOn = dependenciesOf(unit, board);
-  const held = heldUnits(row, board).map(nameOfUnit);
+  // A dropped unit holds nothing up: it will never land. What waited on it shows it as dropped under depends on.
+  const isDropped = rowState(row, board.standing) === "dropped";
+  const held = isDropped ? [] : heldUnits(row, board).map(nameOfUnit);
   const drawn = { waitsOn, holds: new Set(held.length === 0 ? [] : [hold]), blocked: false };
   const branch = isLanded ? undefined : (unit.branch ?? unitScope(row, key, board)?.run.branch);
   const folder = unit.folder === undefined ? [] : referenceOf(`${key}/folder/ref`, unit.folder, board.refs);
@@ -317,9 +319,12 @@ function unitRun(key, row, board) {
 function unitDump(key, row, { dump, named }, board) {
   const words = "ABI dump at its merge";
   if (dump === undefined) {
-    const text = isLandedState(rowState(row, board.standing))
-      ? "Not recorded for this unit."
-      : "Not recorded yet: it is recorded when the unit lands.";
+    const state = rowState(row, board.standing);
+    const notLanded =
+      state === "dropped"
+        ? "Not recorded: the unit was dropped."
+        : "Not recorded yet: it is recorded when the unit lands.";
+    const text = isLandedState(state) ? "Not recorded for this unit." : notLanded;
     return headed(key, words, [Text({ key: `${key}/words`, text })]);
   }
   const { dumps, merge } = dump;
```

### 5. A visit the window cuts

`<step>: <part> of <whole> in this window`, both as `spanWords` writes them; where the two read alike, as for every
visit that is not cut, the whole alone, as now. The part's length alone would hide that the visit was longer. `clock.js`
serves all three kinds. A visit that ends at a window's first second reads `under 1 min of … in this window`, as a visit
of no length reads `under 1 min`. The Legend (`a segment: one visit to a step …`) stays.

```diff
diff --git a/dashboards-js/src/boards/clock.js b/dashboards-js/src/boards/clock.js
--- a/dashboards-js/src/boards/clock.js
+++ b/dashboards-js/src/boards/clock.js
@@ -218,6 +218,19 @@ function piecesOf(runs, window) {
   }));
 }
 
+/**
+ * How long a visit was, as its part of a bar says it: its whole length and, where the window cuts it, how much of that
+ * stands in the window.
+ * @param {Visit} args  the visit, which gives from and to
+ * @param {number} inside  its seconds inside the window
+ * @returns {string}  such as 2 h, or 1 h of 2 h in this window; the whole length alone where both read alike
+ */
+function lengthWords({ from, to }, inside) {
+  const whole = spanWords(to - from);
+  const part = spanWords(inside);
+  return part === whole ? whole : `${part} of ${whole} in this window`;
+}
+
 /**
  * The parts of a run's bar in a window: its visits, each where it stands on the clock, and the blanks between them.
  * @param {ClockRun} args  the run, one with a visit in the window, which gives visits
@@ -252,7 +265,7 @@ function barParts({ visits }, window, pieces, key) {
     parts.push({
       key: `${key}/${visitIdentity(visit)}`,
       value: until - end,
-      text: `${visitWords(visit)}: ${spanWords(visit.to - visit.from)}`,
+      text: `${visitWords(visit)}: ${lengthWords(visit, to - from)}`,
       tone: workTone(visit.family, visit.shade),
     });
     end = until;
```

### The expected documents

Run `node test/gating/boards/write-expected.js` from `dashboards-js/`; a second run changes none. Twelve documents
change, +37 −351 lines. The five of the two work boards do not: each draws a clock and none cuts a visit, so the case in
`clock.test.js` holds item 5 for them.

| Below `contract/fixtures/expected/`, each a `plan.json` | Lines | Items | Read in the preview |
|---|---|---|---|
| `example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting` | +3 −3 | 1, 2 | Timeline; As built, Consequences |
| `example-owner/example-repo/docs/plans/38-empty-greeting` | +1 −1 | 2 | Timeline |
| `other-owner/!.example-boards/docs/plans/10-vault/11-record-form` | +4 −4 | 1, 3 | Timeline; As built, Consequences |
| `other-owner/!.example-boards/docs/plans/10-vault/12-index` | +1 −1 | 2 | Timeline |
| `other-owner/!.example-boards/docs/plans/10-vault/13-writing` | +4 −4 | 2, 3 | Timeline |
| `other-owner/!.example-boards/docs/plans/10-vault/15-export` | +1 −1 | 2 | Timeline |
| `other-owner/!.example-boards/docs/plans/10-vault/16-old-format` | +2 −2 | 2 | Timeline |
| `other-owner/!.example-boards/docs/plans/18-reader-cache` | +3 −3 | 2 | Timeline |
| `other-owner/example-books/docs/plans/2-page-reader` | +11 −11 | 1, 3, 5 | As built, Consequences; Run record (its Legend, and `Most at once`); the entries of its runs |
| `other-owner/example-parts/docs/plans/3-parts-form` | +2 −2 | 3 | Timeline |
| `other-owner/example-plans/docs/plans/60-one-reader` | +4 −219 | 4 | header; the Card up next; Design; Final state; the entry of `old-parts` |
| `other-owner/example-plans/docs/plans/70-every-step` | +1 −100 | 4 | header; Design; Final state; the entry of the unit that was dropped |

Before the commit, draw each of the twelve into a folder outside the repository, from `dashboards-js/`, open it in
Chromium, and read each changed place; the console stays empty. Give each page its own name:

```sh
node bin/dashboards.js preview "../contract/fixtures/expected/<document>/plan.json" --out <folder>/<name>.html
```

### The CHANGELOG and the earlier plan

A `Fixed` entry under `Unreleased`, and a dated note where the plan of #11 lists what is said otherwise than the HTML
board's template, which has `not yet` and `minor findings only` and follows in a change of its own. The README needs no
change: no command, dependency or shape of the project changes.

```diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -81,3 +81,13 @@ organization's [versioning rule](https://github.com/SpartanLaboratories/.github/
 
 - The contract's stamp now refuses a time that names no instant: a month or a day that does not exist, 29 February of
   a year that is not a leap year, an hour of 24, and a minute or a second of 60.
+
+### Fixed
+
+- Words of the issue boards' documents that said what their data does not. A part of a Bar that is what stayed of the
+  base reads `kept from the base`, not `at the base`. A Tile with no visit of its steps reads `not recorded`, not
+  `not yet`, once the run is past them or over, or has none of them. A review that came to minor findings, or that is
+  fixed on the spot, reads `minor findings only, or an on-the-spot fix`. A unit that was dropped is no longer listed as
+  blocking the next one, its own entry draws no `blocks`, and it is not said to record its dumps when it lands; the
+  Landing Order still draws what depends on it as recorded. On the runs' clock, of every kind of board that draws one,
+  a visit that a window cuts says how much of it stands in the window.
```

```diff
diff --git a/docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md b/docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md
--- a/docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md
+++ b/docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md
@@ -1885,6 +1885,17 @@ the first drawing; arrow keys, focus and tooltips; the zone of a time.
 - `Its run, as its board records it` stands in a unit's entry whichever Tab is shown, as does `What waits on it`: an entry
   does not depend on the Tab a reader is on.
 
+> **Noted 2026-12-29 ([issue 69](https://github.com/SpartanLaboratories/.dashboards/issues/69)):** more is said
+> otherwise, each so that the words say what the data does. A dump's members that stayed of the base are
+> `members kept from the base`, where the template says `members at the base`. A Tile whose steps have no visit says
+> `not recorded` once the run is past them or over, or has none of them, where the template says `not yet`. A review's
+> slot says `minor findings only, or an on-the-spot fix`, where the template says `minor findings only`. A dropped unit
+> is not listed among what blocks the next one, and its own entry draws no `blocks` and says
+> `Not recorded: the unit was dropped.`, where the template draws it as blocking and as still to land; the Landing Order
+> draws what depends on it as recorded, as the template does. A visit that the clock's window cuts says
+> `<part> of <whole> in this window`, where the template writes the visit's times and whole length. The HTML board's
+> template follows in a change of its own for `not yet` and `minor findings only`; until then the two differ.
+
 ### The fixture boards
 
 Eighteen boards of this kind stand after the change: the sixteen of #10, by [the numbers its plan gives
```

## Regression test

Every case below fails at `a2e0643` and passes with the fix (16 cases; all paths below `dashboards-js/test/`).

| Set | File | Case | The assertion that fails today |
|---|---|---|---|
| component | `boards/clock.test.js` | cuts a run at a window's edge, … | the cut part reads `implementation: 1 h of 2 h in this window` |
| component | `boards/clock.test.js` | says of a visit the window cuts … (new) | `implementation: 30 min of 2 h 30 min in this window` |
| component | `boards/plan-board/dumps.test.js` | counts a class that moved …; draws the classes after each merge … | `20 kept from the base`; `11 kept from the unit's base` |
| component | `boards/plan-board/legends.test.js` | writes each new Legend of what was drawn | `members kept from the base`, `classes kept from the unit's base` |
| component | `boards/plan-board/tiles.test.js` | marks each Tile …; says not yet of a step still to come … (new) | `Branch + Implementation · not recorded` on a landed board and on a run at `qa` |
| component | `boards/plan-board/tiles.test.js` (three cases), `record-tab.test.js`, `states.test.js` | the reviews' cases | `minor findings only, or an on-the-spot fix` |
| component | `boards/plan-board/standing.test.js` | keeps the blockers that are still to land, … | the dropped unit is not listed |
| component | `boards/plan-board/wip.test.js` | draws the Card up next … | after a dropped blocker: `UP NEXT`, `Not started.` |
| component | `boards/plan-board/row-entry.test.js` | draws what a unit waits on, … | the dropped unit's entry has no `holds`, and `Not recorded: the unit was dropped.` |
| gating | `boards/plan-board/kind.test.js` | shows each case that real boards brought | the slot `tile/reviews/bar/2` |

Run `npm run test:component` and `npm run test:gating` while working, then `npm test` and `npm run typecheck`. With the
fix: 1488 tests, 1487 passing, 1 skipped (the integration case of a path in Windows' long form). As built, the new case of
`tiles.test.js` holds three assertions more than the diff below, which the quality review asked for: the step a run is
about to take, a run whose list holds one of a Tile's two steps, and a step the list does not hold before the run starts.

```diff
diff --git a/dashboards-js/test/component/boards/clock.test.js b/dashboards-js/test/component/boards/clock.test.js
--- a/dashboards-js/test/component/boards/clock.test.js
+++ b/dashboards-js/test/component/boards/clock.test.js
@@ -171,9 +171,44 @@ describe("src/boards/clock.js", () => {
     assert.deepEqual("parts" in bar && bar.parts[1], {
       key: "clock/days14/#2/on-the-clock/bar/implementation/2027-01-09T23:00:00Z",
       value: 3600,
-      text: "implementation: 2 h",
+      text: "implementation: 1 h of 2 h in this window",
       tone: "work-build-b",
     });
+    // The whole record cuts it nowhere.
+    const whole = at("clock/all/#2/on-the-clock/bar", clock);
+    assert.deepEqual("parts" in whole && whole.parts.flatMap(({ text }) => text ?? []), ["implementation: 2 h"]);
+  });
+
+  it("says of a visit the window cuts how much of it stands in the window", () => {
+    // Runs 1 and 2 are the first at work at once: the window of the most at once is from noon of the 9th to noon of the
+    // 11th.
+    const clock = clockFor([
+      run(1, [visit("2027-01-10T10:00:00Z", "2027-01-10T11:00:00Z")]),
+      run(2, [visit("2027-01-10T10:30:00Z", "2027-01-10T11:30:00Z")]),
+      // Begins before the window.
+      run(3, [visit("2027-01-09T11:00:00Z", "2027-01-09T13:00:00Z")]),
+      // Ends after it.
+      run(4, [visit("2027-01-11T11:30:00Z", "2027-01-11T14:00:00Z")]),
+      // Ends 20 seconds after it: what stands inside reads as the whole does.
+      run(5, [visit("2027-01-11T11:00:00Z", "2027-01-11T12:00:20Z")]),
+    ]);
+    /** @param {string} window @param {number} issue */
+    const words = (window, issue) => {
+      const bar = at(`clock/${window}/#${issue}/on-the-clock/bar`, clock);
+      return "parts" in bar ? bar.parts.flatMap(({ text }) => text ?? []) : [];
+    };
+    assert.deepEqual(
+      [3, 4, 5].flatMap((issue) => words("most", issue)),
+      [
+        "implementation: 1 h of 2 h in this window",
+        "implementation: 30 min of 2 h 30 min in this window",
+        "implementation: 1 h",
+      ],
+    );
+    assert.deepEqual(
+      [3, 4].flatMap((issue) => words("all", issue)),
+      ["implementation: 2 h", "implementation: 2 h 30 min"],
+    );
   });
 
   it("joins what 90 minutes or less part, and lays the pieces end to end", () => {
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/dumps.test.js b/dashboards-js/test/component/boards/plan-board/dumps.test.js
--- a/dashboards-js/test/component/boards/plan-board/dumps.test.js
+++ b/dashboards-js/test/component/boards/plan-board/dumps.test.js
@@ -138,7 +138,7 @@ describe("src/boards/plan-board/dumps.js", () => {
     const bar = at(`${card}/bar`, ...elements);
     // The members at the base, 20, with the 7 that moved in, without the 3 that moved out, less the 4 removed.
     assert.deepEqual(bar.kind === "Bar" ? bar.parts : [], [
-      { key: `${card}/bar/base`, value: 20, text: "20 at the base" },
+      { key: `${card}/bar/base`, value: 20, text: "20 kept from the base" },
       { key: `${card}/bar/removed`, value: 4, text: "4 removed", tone: "critical" },
       { key: `${card}/bar/added`, value: 5, text: "5 added", tone: "good" },
     ]);
@@ -574,17 +574,17 @@ describe("src/boards/plan-board/dumps.js", () => {
     };
     // One scale over every unit drawn: the longest Bar sets it, and has nothing left over.
     assert.deepEqual(parts("c"), [
-      { key: `${key}/unit/c/bar/base`, value: 11, text: "11 at the unit's base" },
+      { key: `${key}/unit/c/bar/base`, value: 11, text: "11 kept from the unit's base" },
       { key: `${key}/unit/c/bar/removed`, value: 1, text: "1 removed", tone: "critical" },
       { key: `${key}/unit/c/bar/added`, value: 4, text: "4 added", tone: "good" },
     ]);
     assert.deepEqual(parts("a"), [
-      { key: `${key}/unit/a/bar/base`, value: 10, text: "10 at the unit's base" },
+      { key: `${key}/unit/a/bar/base`, value: 10, text: "10 kept from the unit's base" },
       { key: `${key}/unit/a/bar/added`, value: 2, text: "2 added", tone: "good" },
       { key: `${key}/unit/a/bar/rest`, value: 4, tone: "background" },
     ]);
     assert.deepEqual(parts("b"), [
-      { key: `${key}/unit/b/bar/base`, value: 12, text: "12 at the unit's base" },
+      { key: `${key}/unit/b/bar/base`, value: 12, text: "12 kept from the unit's base" },
       { key: `${key}/unit/b/bar/rest`, value: 4, tone: "background" },
     ]);
     // An issue's board draws none.
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/legends.test.js b/dashboards-js/test/component/boards/plan-board/legends.test.js
--- a/dashboards-js/test/component/boards/plan-board/legends.test.js
+++ b/dashboards-js/test/component/boards/plan-board/legends.test.js
@@ -531,9 +531,9 @@ describe("src/boards/plan-board/legends.js", () => {
     const dumpBar = (/** @type {readonly import("../../../../src/elements/types.js").Part[]} */ parts) =>
       Bar({ key: "consequences/dumps/dump/a/bar", parts });
     assert.deepEqual(dumpBar([base]).parts, [base]);
-    assert.deepEqual(entries("dumps", [dumpBar([base])]), ["members at the base"]);
+    assert.deepEqual(entries("dumps", [dumpBar([base])]), ["members kept from the base"]);
     assert.deepEqual(entries("dumps", [dumpBar([base, removed, added]), pill("✓", "nothing removed", "good")]), [
-      "members at the base",
+      "members kept from the base",
       "members added",
       "members removed",
       "✓ nothing removed, the dump lost no class or member",
@@ -561,7 +561,7 @@ describe("src/boards/plan-board/legends.js", () => {
       ],
     });
     assert.deepEqual(entries("merges", [mergeBar]), [
-      "classes at the unit's base",
+      "classes kept from the unit's base",
       "classes its merge added",
       "one scale over all the units, the longest setting it",
     ]);
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/record-tab.test.js b/dashboards-js/test/component/boards/plan-board/record-tab.test.js
--- a/dashboards-js/test/component/boards/plan-board/record-tab.test.js
+++ b/dashboards-js/test/component/boards/plan-board/record-tab.test.js
@@ -494,7 +494,7 @@ describe("src/boards/plan-board/record-tab.js", () => {
     const over = [
       "Quality Review 1: no verdict recorded",
       // The route is the review's own: a unit's record has no fixes to look for one in.
-      "Quality Review 2: minor findings only · findings not recorded",
+      "Quality Review 2: minor findings only, or an on-the-spot fix · findings not recorded",
       "Quality Review 3: other findings · findings not recorded",
       "Quality Review 4: passed · findings not recorded",
     ];
@@ -525,7 +525,7 @@ describe("src/boards/plan-board/record-tab.js", () => {
       legend.filter((words) => /^. (?:passed|minor|other|running|no verdict)/u.test(words)),
       [
         "✓ passed: a review's result, by its Quality Review number",
-        "~ minor findings only: a review's result, by its Quality Review number",
+        "~ minor findings only, or an on-the-spot fix: a review's result, by its Quality Review number",
         "✕ other findings: a review's result, by its Quality Review number",
         "– no verdict recorded: a review recorded as running on a landed run: no verdict on record",
       ],
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/row-entry.test.js b/dashboards-js/test/component/boards/plan-board/row-entry.test.js
--- a/dashboards-js/test/component/boards/plan-board/row-entry.test.js
+++ b/dashboards-js/test/component/boards/plan-board/row-entry.test.js
@@ -241,7 +241,7 @@ describe("src/boards/plan-board/row-entry.js", () => {
           live: { step: "plan", branch: "feat/b" },
         },
       },
-      { id: "c", unit: { n: 3 } },
+      { id: "c", unit: { n: 3, blockedBy: [8] } },
       {
         id: "d",
         unit: { issue: 8, slug: "four", folder: "../8-d/", board: "../8-d/dashboard.html" },
@@ -263,6 +263,12 @@ describe("src/boards/plan-board/row-entry.js", () => {
     const unnumbered = entryOf(fields, "o/r#8");
     assert.deepEqual(unnumbered.lines("about/row/d/built/unit/name"), ["#8 four"]);
     assert.equal(unnumbered.has("about/row/d/built/unit/folder"), false);
+    // A dropped unit holds nothing up, though one is recorded as waiting on it, and no merge of it is to come.
+    assert.equal(unnumbered.has("about/row/d/built/unit/holds"), false);
+    assert.equal(
+      unnumbered.words("about/row/d/built/dump"),
+      "ABI dump at its merge Not recorded: the unit was dropped.",
+    );
     assert.equal(entryOf(fields, "o/r#9").has("about/row/e/built/unit/branch"), false);
   });
 
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/standing.test.js b/dashboards-js/test/component/boards/plan-board/standing.test.js
--- a/dashboards-js/test/component/boards/plan-board/standing.test.js
+++ b/dashboards-js/test/component/boards/plan-board/standing.test.js
@@ -381,20 +381,24 @@ describe("src/boards/plan-board/standing.js", () => {
     );
   });
 
-  it("keeps the blockers not landed, each once", () => {
+  it("keeps the blockers that are still to land, each once", () => {
     const board = boardOf(
       tracking({
         rows: [
-          { id: "a", unit: { blockedBy: [{ unit: 2 }, 6, { unit: 3 }, 9, 9] } },
+          { id: "a", unit: { blockedBy: [{ unit: 2 }, 6, { unit: 3 }, { unit: 4 }, { unit: 5 }, 9, 9] } },
           { id: "b", unit: { n: 2, issue: 6 } },
           { id: "c", unit: { n: 3 }, ...built("amended") },
+          { id: "d", unit: { n: 4 }, ...built("dropped") },
+          { id: "e", unit: { n: 5 }, ...built("deferred") },
         ],
       }),
     );
+    // Landed and dropped: neither is still to land. A deferred unit's work has moved, and it still holds.
     assert.deepEqual(
       openBlockers(rowIn(board), board).map(({ named, row }) => [named, row?.id]),
       [
         [{ issue: 6 }, "b"],
+        [{ slug: "e", unit: 5 }, "e"],
         [{ issue: 9 }, undefined],
       ],
     );
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/states.test.js b/dashboards-js/test/component/boards/plan-board/states.test.js
--- a/dashboards-js/test/component/boards/plan-board/states.test.js
+++ b/dashboards-js/test/component/boards/plan-board/states.test.js
@@ -106,7 +106,7 @@ describe("src/boards/plan-board/states.js", () => {
     ]);
     assert.deepEqual(written(REVIEW_RESULTS), [
       "pass: ✓ passed, good",
-      "minor: ~ minor findings only, warning",
+      "minor: ~ minor findings only, or an on-the-spot fix, warning",
       "other: ✕ other findings, critical",
       "running: … running, accent",
       "none: – no verdict recorded, neutral",
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/tiles.test.js b/dashboards-js/test/component/boards/plan-board/tiles.test.js
--- a/dashboards-js/test/component/boards/plan-board/tiles.test.js
+++ b/dashboards-js/test/component/boards/plan-board/tiles.test.js
@@ -207,16 +207,28 @@ describe("src/boards/plan-board/tiles.js", () => {
     assert.equal(bar.max, 7);
     assert.deepEqual(bar.slots, [
       { key: "tile/reviews/bar/1", text: "Quality Review 1: other findings", tone: "critical" },
-      { key: "tile/reviews/bar/2", text: "Quality Review 2: minor findings only", tone: "warning" },
-      { key: "tile/reviews/bar/3", text: "Quality Review 3: minor findings only", tone: "warning" },
+      {
+        key: "tile/reviews/bar/2",
+        text: "Quality Review 2: minor findings only, or an on-the-spot fix",
+        tone: "warning",
+      },
+      {
+        key: "tile/reviews/bar/3",
+        text: "Quality Review 3: minor findings only, or an on-the-spot fix",
+        tone: "warning",
+      },
       { key: "tile/reviews/bar/4", text: "Quality Review 4: passed", tone: "good" },
       { key: "tile/reviews/bar/5", text: "Quality Review 5: other findings", tone: "critical" },
-      { key: "tile/reviews/bar/6", text: "Quality Review 6: minor findings only", tone: "warning" },
+      {
+        key: "tile/reviews/bar/6",
+        text: "Quality Review 6: minor findings only, or an on-the-spot fix",
+        tone: "warning",
+      },
       { key: "tile/reviews/bar/7", text: "Quality Review 7: running", tone: "accent" },
     ]);
     assert.deepEqual(lines(partOf(tile, "legend")), [
       "✓ passed",
-      "~ minor findings only",
+      "~ minor findings only, or an on-the-spot fix",
       "✕ other findings",
       "… running",
     ]);
@@ -275,7 +287,7 @@ describe("src/boards/plan-board/tiles.js", () => {
       return bar?.kind === "SlotBar" ? (bar.slots ?? []).map(({ text }) => text) : [];
     };
     assert.deepEqual(slot({ remediation: { pass: 1, route: "on-the-spot" } }), [
-      "Quality Review 1: minor findings only",
+      "Quality Review 1: minor findings only, or an on-the-spot fix",
     ]);
     assert.deepEqual(slot({ remediation: { pass: 1, route: "full" } }), ["Quality Review 1: other findings"]);
     // With no fix, other findings.
@@ -306,7 +318,7 @@ describe("src/boards/plan-board/tiles.js", () => {
     ]);
     const fixed = [{ pass: 1, verdict: "changes-requested", route: "on-the-spot", findings: { code: 2 } }];
     assert.deepEqual(shown({ wip: { step: "landed", qa: fixed } }), [
-      ["Quality Review 1: minor findings only"],
+      ["Quality Review 1: minor findings only, or an on-the-spot fix"],
       "Quality Review 1: changes requested, ✎ fixed in place · no additional review · 2 findings (2 code)",
     ]);
   });
@@ -330,9 +342,31 @@ describe("src/boards/plan-board/tiles.js", () => {
     assert.equal(verdicts.to.startsWith("tile/timeline/visit/plan/"), true);
     const built = tileIn("built", fields);
     assert.equal(built.marks, undefined);
-    assert.equal(lines(built).at(-1), "Branch + Implementation · not yet");
+    assert.equal(lines(built).at(-1), "Branch + Implementation · not recorded");
     const reviews = tileIn("reviews", { ...fields, kind: "tracking" });
     assert.equal(reviews.marks, undefined);
     assert.equal(lines(reviews).at(-1), "no step of its own: no tracer");
   });
+
+  it("says not yet of a step still to come, and not recorded of one the run is past or has not", () => {
+    const steps = ["sizing", "plan", "branch", "implementation", "qa", "landed"];
+    /** @param {object} wip @param {object} [fields] @param {string} [name] */
+    const none = (wip, fields = {}, name = "built") =>
+      lines(tileIn(name, { wip: { steps, ...wip }, ...fields })).at(-1);
+    const toCome = "Branch + Implementation · not yet";
+    const gone = "Branch + Implementation · not recorded";
+    // Not started, before the steps, and halted short of them: still to come.
+    assert.equal(none({}, { status: "planned" }), toCome);
+    assert.equal(none({ step: "plan" }), toCome);
+    assert.equal(none({ step: "halted", resume: "plan" }), toCome);
+    // Past them, halted past them, and on a run that is over: none will come.
+    assert.equal(none({ step: "qa" }), gone);
+    assert.equal(none({ step: "halted", resume: "qa" }), gone);
+    assert.equal(none({ step: "landed" }), gone);
+    assert.equal(none({ step: "plan" }, { status: "built" }), gone);
+    assert.equal(none({ step: "cancelled" }), gone);
+    assert.equal(none({ step: "plan" }, { status: "abandoned" }), gone);
+    // A step the run does not have never comes.
+    assert.equal(none({ step: "plan" }, {}, "options"), "Research · not recorded");
+  });
 });
```

```diff
diff --git a/dashboards-js/test/component/boards/plan-board/wip.test.js b/dashboards-js/test/component/boards/plan-board/wip.test.js
--- a/dashboards-js/test/component/boards/plan-board/wip.test.js
+++ b/dashboards-js/test/component/boards/plan-board/wip.test.js
@@ -221,6 +221,13 @@ describe("src/boards/plan-board/wip.js", () => {
       "Not started: it starts once its blockers have landed.",
     ]);
     assert.deepEqual(lines(at("wip/next", tracking({ next: "b" })))[2], "Not started.");
+    // A blocker that was dropped is not one the unit waits for.
+    const gone = [
+      { id: "a", unit: { n: 1, issue: 5, slug: "one" }, asBuilt: { state: "dropped" } },
+      { id: "b", unit: { n: 2, issue: 6, slug: "two", blockedBy: [5] } },
+    ];
+    const freed = panel({ step: "implementation", next: "b" }, { kind: "tracking", rows: gone });
+    assert.deepEqual(lines(at("wip/next", freed)), ["#6 two", "UP NEXT", "Not started."]);
     assert.deepEqual(parts(tracking({ next: "b", current: ["a.asBuilt"] })), ["wip/phase", "wip/unit/a", "wip/next"]);
     const mirrored = tracking({ next: "b", current: ["a.asBuilt"] }, { live: { step: "plan" } });
     assert.deepEqual(parts(mirrored), ["wip/phase", "wip/unit/a"]);
```

```diff
diff --git a/dashboards-js/test/gating/boards/plan-board/kind.test.js b/dashboards-js/test/gating/boards/plan-board/kind.test.js
--- a/dashboards-js/test/gating/boards/plan-board/kind.test.js
+++ b/dashboards-js/test/gating/boards/plan-board/kind.test.js
@@ -720,7 +720,12 @@ const REAL_CASES = Object.freeze([
   },
   // The route of a review that the run's fix does not answer.
   { board: PARTS, at: "tile/reviews/bar/1", says: "Quality Review 1: other findings", tone: "critical" },
-  { board: PARTS, at: "tile/reviews/bar/2", says: "Quality Review 2: minor findings only", tone: "warning" },
+  {
+    board: PARTS,
+    at: "tile/reviews/bar/2",
+    says: "Quality Review 2: minor findings only, or an on-the-spot fix",
+    tone: "warning",
+  },
   // An interview that recorded no question.
   {
     board: PARTS,
```

## Risks

- A run at a step that its own list of steps does not name reads `not yet`, as today, and so does one that is halted or
  escalated with neither the step it goes back to nor its last one recorded.
- A tracking board whose data names no steps takes the order of an issue's run, here as in its steps line and its
  Timeline. At its landing, a Tile of a later step then reads `not recorded`. Every fixture board of the kind names its
  steps.
- The result's word is longer. It wraps in a Tile's Legend and reads well in the preview.
- A dropped unit's entry no longer lists the units that record it under `blocks · enables`; `What waits on it` still
  does.
- The Kotlin kinds: #20 and #21 are held to the same expected documents, which carry items 1 to 5 for the issue boards.
  The work boards' Kotlin definitions (#18, #19) draw the same clock, and their fixtures cut no visit: each needs a case
  of its own for item 5.

## Version control

- On `fix/issue-69-board-words`: one `fix(dashboards-js):` commit of the code, the tests and the expected documents, the
  plan, the CHANGELOG entry and the note with it. A pull request into `main`, before #13's release. No version, no tag.
- At the Document step the `consequences.md` of #8, #10 and #11 note what this fix makes no longer current, with a link
  here, and take its follow-ups.

## Considerations

Both are settled as recommended, (a), on 2026-12-29: the first by the run, the second by the user.

1. **A dump's members Bar has the words of item 1.** `dumpCard` (`dumps.js:329-332`) writes `<n> at the base` for less
   than the base held, and its Legend `members at the base`: `232 at the base` beside `233 → 236`, `89 at the base`
   beside `82 → 120`. The issue names the classes after each merge alone. (a) Correct both here; (b) file the members
   apart. Recommendation: (a): the same file, words and fix. The diffs above hold it. Under (b) leave out the `dumpCard`
   and `dumpEntries` hunks, their two test changes and their words in the CHANGELOG and the note; the first and third
   documents of the table then change two lines fewer each.
2. **A dropped unit's own entry reads as one to land.** `row-entry.js:261` draws `blocks` ("this issue is still open: it
   holds these issues up") for the units that record it, and `:320-322` says its dumps are recorded when it lands. The
   issue names `openBlockers` alone. (a) Correct both here; (b) leave them. Recommendation: (a): else the next unit is
   blocked by nothing while the dropped unit's entry says it blocks it. The diffs above hold it. Under (b) leave out the
   two `row-entry` diffs and their words in the CHANGELOG and the note; the last two documents of the table change
   +1 −153 and +0 −36.
