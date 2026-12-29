# Final implementation: module 1's first release

The as-built record of
[`SpartanLaboratories/.dashboards#13`](https://github.com/SpartanLaboratories/.dashboards/issues/13), unit 10
(`js-first-release`) of the repository's [design](../architecture.md#11-decomposition), built from [`plan.md`](plan.md).
It states what was built, how it meets the plan's [acceptance](plan.md#requirements), what was measured and read, and
where the build departs from the plan and why. What the unit leaves behind is in [`consequences.md`](consequences.md).

- **Branch:** `feat/issue-13-js-first-release`, with `main` at `3b66042`, [issue 69][i69]'s change in it, merged in.
- **Versions moved:** `dashboards-js` from `0.1.0-SNAPSHOT` to `0.1.0`. Nothing is released by the landing
  ([The release](#the-release)).
- **The built file:** 1,286,652 bytes, SHA-256
  `9af1b3b8945a5d592c4f91aa471a25cbd424b164dc94b9f866c131d579ebb46f`.
- **Host of the measurements:** Linux, with Node 22.24.0, and with Node 22.12.0, the package's floor, where that is
  said.

## What was built

- **The version:** `0.1.0` in `dashboards-js/package.json` and in both places of `package-lock.json`.
- **Tests:** the manifest's gating case on the version takes plain versions alone; the lock file's gating test gains the
  case that holds its two copies to the manifest's.
- **`dashboards-js/src/index.js`:** its comment says what is Stable Core from `1.0.0` and what is Experimental. No code
  of `src/`, `bin/` or `scripts/` changes.
- **Documents:** the README, `CONTRIBUTING.md` with its section on releasing, the CHANGELOG's section for `0.1.0`, and
  notes in the `consequences.md` of units 4, 7, 9, 10, 11 and 12.

## Acceptance

The seven items of [Requirements](plan.md#requirements), "Acceptance":

1. **The file from a clean copy, twice with the same bytes; the tests and the type check; both runs of continuous
   integration.** Met on Linux ([Measurements](#measurements)). Both runs are left to the change's pull request
   ([follow-ups](consequences.md#6-follow-ups)).
2. **The 23 fixture boards made into their expected documents, all valid, and the invalid documents refused.** Met, by
   the tests the plan names, which pass.
3. **`0.1.0` in three places, both gating cases passing and each seen to fail.** Met. All three places at
   `0.1.0-SNAPSHOT`, then at `0.1.0a`, failed "has a version of the line's form"; the lock file's first place, then its
   second, at `0.1.1` failed "carries the manifest's version in both its places".
4. **The README's commands run as written, the links resolve, and `SNAPSHOT` stands only where the mark itself is
   meant.** Met. The state boards still name the old version until they are brought up to date with the landing.
5. **The size and SHA-256 on record, the same as both runs print.** On record above; that both runs print them is left
   to the pull request.
6. **Each check before the release with its outcome, and each defect's issue.** Met, by the three sections that follow
   the measurements.
7. **The release with its one file.** After the landing, when the maintainer says so.

## Measurements

From a clean copy of commit `0f965f1`:

| What | Outcome |
|---|---|
| `npm run build` with nothing installed, twice, and once more after `npm ci` | The size and SHA-256 above, three times |
| `node scripts/build.js` in a second clean copy, with Node 22.12.0 | The same bytes |
| `npm ci`, `npm test` | 1,489 cases: 1,488 pass, none fails, one is skipped, which only Windows can run |
| By set | gating 187, component 1,101, integration 28, deterministic 112, e2e 17, nonfunctional 44 |
| `npm run typecheck` | No error |

The file of issue 69's change, before the version and the comment changed, had 1,286,548 bytes.

## The readings in a browser

Read at commit `41c2d7f`, on 2026-12-29, in Chromium 159.0.8154.112, in a window 1,280 px wide. Seven AI agents with
nothing to write but their reports looked at pictures of every page, each beside pictures of the HTML board of the same
data, and a script looked up every text of the HTML board's Tabs in the expected document. They traced
what they reported to the code, and the faults of the pages were also measured by script over every page.

| What | Whole or in part | Held against | Outcome | Issues |
|---|---|---|---|---|
| The eighteen expected documents of the issue board | Every picture looked at | The HTML board of the same data, and the lists of what is left out and said otherwise in the plans of [#10](../10-js-plan-board-core/plan.md) and [#11](../11-js-plan-board-tabs/plan.md) | No state or number wrong; words left out or said loosely; one place said wrong, a Row's evidence given as a short path | [#74][i74], [#80][i80], [#81][i81], [#82][i82], [#83][i83] |
| The work board's `other-owner/!.example-boards` | Every picture looked at | Its HTML board, and the list in [#8's plan](../8-js-work-board/plan.md) | Says the same, but for what that plan decides | None |
| The pages of these nineteen, as pages | The same pictures | What can be read with ease | Hard to read where a drawing is wide or Arrows, Tracers and words lie over one another | [#63][i63], [#65][i65], [#66][i66], [#67][i67], [#68][i68], [#77][i77], [#78][i78], [#79][i79] |

**Not seen, or in part:**

- The inspector of the HTML boards was not opened. The documents' entries of it were looked at and not compared.
- What stands right of 1,280 px on the pages wider than the window was compared as text, not looked at in full.
- Some 14 kB of the inspector's entries of `other-owner/example-plans/docs/plans/70-every-step` were seen in pictures
  alone and not read as text.
- The HTML boards count a running visit to the clock of the day they are drawn, which lies before the made-up dates of
  some boards. Their durations of what still runs differ from the documents' for that alone.

The HTML boards' own template was found wrong in twelve places, where the documents are right. They are filed in the
template's repository.

**Two assumptions of [#11](../11-js-plan-board-tabs/consequences.md#8-the-plans-assumptions) rested on this reading.**
A5, that one Bar per unit shows how the classes grow, does not hold as the preview draws it: the figures tell the
growth, and the Bars, drawn at different widths, do not ([issue 67][i67]). A7, that a ShareBar per level of folders is
enough, holds.

## The real boards through both commands

Run on 2026-12-29 with the source at `41c2d7f`, on the default branches' boards as they stood that day, this
repository's from the change's branch. Every page was opened in Chromium 159 and Firefox 155: no message on the console,
no element of an unknown kind, every connector drawn.

| Repository | At | Boards | Documents and pages |
|---|---|---|---|
| `.github` | `c8f64ca` | 2 | 2 |
| `.dashboards` | `ff8d961` | 12 | 12 |
| `KotlinBottools` | `c354f1b` | 32 | 32 |
| `OrganizationPage` | `02b6a7f` | 11 | 10 |
| `SpartanGraphics` | `e8b11c3` | 4 | 3 |
| `SpartanLabsBuildFramework` | `0debb56` | 30 | 30 |
| `WebTools` | `07f872d` | 16 | 16 |
| `cloud-write-test` | `36a34e7` | 3 | 3 |
| **Together** | | **110** | **108** |

**The two refused:**

- `SpartanGraphics`, `docs/plans/22-split-game-client`: a unit's need of a unit that is not filed yet,
  [issue 62][i62].
- `OrganizationPage`, `docs/plans/org-work-board`: rule `entry-once`, since the data names a unit's blockers twice, a
  defect of what writes the data. A copy without the four repeats passes both commands.

**Looked at by eye:** all 108 pages, each in part. Four AI agents looked at one sheet of pictures for each page, 1,385
pictures in all, and a fifth at 133 more that the sheets had left out: the head of the Tab Final state on 100 boards,
and 33 parts of the work board of `KotlinBottools`. Together they show the first screen of each page's head, of each
main Tab, of the inspector, of the Legends and of the footer: 1,280 by 1,100 px, or 640 px of Final state's head, drawn
at half size, with some opened at full size. That is less than a tenth of the pages' length. What was reported was
looked up in the code and, where it could be counted, in the documents.

| What was found | Issue |
|---|---|
| Evidence written as code with a line keeps a lone backtick: 814 references on 55 boards. Where the path is written from the repository's root, it is also placed in the wrong folder | [#85][i85] |
| Backticks, links and bold of the data shown as characters | [#86][i86] |
| Words that read false or unclear: one name for several colours, a count over its limit, days that end early, and five more | [#87][i87] |
| Four boards of `KotlinBottools` have paths too long for a document's key, so a link to them opens a file | [#88][i88] |
| An Orbit's numbers stand off their circle | [#89][i89] |

The faults filed before show here too, most of all [#65][i65], [#66][i66] and [#78][i78]: 62 of the 108 pages are wider
than the window, the widest 5,062 px. Faults that the HTML boards' template shares, and wrong data of three
repositories' boards, are filed in the template's repository.

**Not looked at:** what stands below the first screen of each Tab, the panels of most steps of a run, the inspector past
its beginning, and what a wide page holds right of 1,280 px. It was opened and measured by script alone
([follow-ups](consequences.md#6-follow-ups)).

The boards of the organization's private repositories were not run ([follow-ups](consequences.md#6-follow-ups)).

## The preview in Firefox and WebKit

The eight steps of [`CONTRIBUTING.md`](../../../../CONTRIBUTING.md#checking-the-preview-in-a-browser), in Firefox 155.0
and WebKit 26.6, driven by a script on the five pages and the page of deep nesting, served by a local HTTP server that
sends no policy of its own. **Every step passes in both,** save WebKit's reload, named below, and what was not seen.

- **Lines and circles:** every connector ends on the drawn edge, at most 0.14 px off, at 1,280 and 400 px, with the
  checkbox ticked, after a reload, back in history and after printing, at a root font size of 24 and 32 px. An Orbit's
  items stand on their circles, at most 1.4 px off, and none overlaps another.
- **Links:** all 52 links inside the pages go to their outlined end, and Back returns.
- **Print, dark theme, reduced motion, no JavaScript:** print is dark on light from either theme, with no connector and
  each Orbit as a list; Pulses stand still and stay visible; with JavaScript off a time reads in UTC.
- **Forced colours,** by the browser's switch: every line, head, ring and circle shows.
- **The reload with the checkbox ticked:** Firefox keeps the tick. WebKit's reload, made by the script, cleared it; Back
  in history kept it. Whether a person's reload in Safari does so was not seen.

**Not seen:** Safari itself; the browsers' own page zoom, for which a window of half the size at twice the scale stood;
their own setting of the text size, for which the root font size stood; the print preview's window; a contrast theme of
the system. The pictures of the dark theme, of print and of JavaScript off were looked at for all five pages, the
longest one's lower part by measurement alone.

## The release

Not made yet. It is made by hand after the landing, when the maintainer says so
([`plan.md`, The release](plan.md#the-release)), and this section is filled then.

## Deviations

None in what the code or the tests do. In the comments, the checks and the documents:

- **Two comments differ from the plan's [text](plan.md#file-by-file-changes).** The entry point's names the registry
  where the plan wrote "It is Experimental", which could be read as more than the registry; its tier is the one [section
  9 of the design](../architecture.md#9-extension-and-stability) gives. The lock file's gating test also says what the
  empty key is, which its code does not show.
- **The real boards are 110, not the [plan's 109](plan.md#current-state),** and 108 are taken, not 107: they were run as
  they stood on the day.
- **`CONTRIBUTING.md` leaves open what [the plan](plan.md#the-version) settles:** whether a change that lands before
  `0.1.0` is released joins it. The organization's CHANGELOG rule does not allow such an entry in a section that has
  landed, so it goes under `## [Unreleased]` until that is decided ([follow-ups](consequences.md#6-follow-ups)).
- **The CHANGELOG** also holds issue 69's entry, under `### Fixed` of the `0.1.0` section, moved there by hand as the
  plan's [risks](plan.md#risks--edge-cases) foresee.
- **The nineteen documents were not each read whole by eye,** as [the plan asks](plan.md#the-checks-and-their-record).
  Every picture of their pages was looked at, but what stands right of 1,280 px was compared as text, some 14 kB of one
  document's inspector entries were seen in pictures alone, and the HTML boards' inspector was not opened: the pictures
  were taken at the window's width, and the script compared the Tabs' texts.
- **The real boards' pages were looked at in part,** as above, where [the plan](plan.md#notes-in-the-earlier-records)
  says "looked at": together they are 23.5 million pixels long.
- **Page zoom, the text size setting and the print preview's window,** parts of [the eight
  steps](plan.md#the-checks-and-their-record), were not seen in Firefox and WebKit, which a script drove; WebKit's
  reload cleared the checkbox's tick.
- **`consequences.md`, section 5,** names the issues filed since the plan was written, beside [those the plan
  lists](plan.md#current-state).

[i62]: https://github.com/SpartanLaboratories/.dashboards/issues/62
[i63]: https://github.com/SpartanLaboratories/.dashboards/issues/63
[i65]: https://github.com/SpartanLaboratories/.dashboards/issues/65
[i66]: https://github.com/SpartanLaboratories/.dashboards/issues/66
[i67]: https://github.com/SpartanLaboratories/.dashboards/issues/67
[i68]: https://github.com/SpartanLaboratories/.dashboards/issues/68
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[i74]: https://github.com/SpartanLaboratories/.dashboards/issues/74
[i77]: https://github.com/SpartanLaboratories/.dashboards/issues/77
[i78]: https://github.com/SpartanLaboratories/.dashboards/issues/78
[i79]: https://github.com/SpartanLaboratories/.dashboards/issues/79
[i80]: https://github.com/SpartanLaboratories/.dashboards/issues/80
[i81]: https://github.com/SpartanLaboratories/.dashboards/issues/81
[i82]: https://github.com/SpartanLaboratories/.dashboards/issues/82
[i83]: https://github.com/SpartanLaboratories/.dashboards/issues/83
[i85]: https://github.com/SpartanLaboratories/.dashboards/issues/85
[i86]: https://github.com/SpartanLaboratories/.dashboards/issues/86
[i87]: https://github.com/SpartanLaboratories/.dashboards/issues/87
[i88]: https://github.com/SpartanLaboratories/.dashboards/issues/88
[i89]: https://github.com/SpartanLaboratories/.dashboards/issues/89
