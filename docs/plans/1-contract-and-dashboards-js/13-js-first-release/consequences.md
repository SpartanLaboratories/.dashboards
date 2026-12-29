# Issue #13 — Module 1's first release (consequences)

- **Covers:** [SpartanLaboratories/.dashboards#13][i13], unit `js-first-release` of
  [`../architecture.md`](../architecture.md#11-decomposition), the tenth and last unit of tracking issue [#1][i1].
- **Scope:** what this unit does to the repository and what it leaves to the changes after it. What the whole design
  leaves is the architecture's [follow-ups](../architecture.md#11-decomposition) and
  [risks](../architecture.md#12-risks-at-the-systems-level).
- **Baseline:** `main` at `1d84956`.
- **Related:** [`plan.md`](plan.md) ([The release](plan.md#the-release) for how it is made and checked, [Notes in the
  earlier records](plan.md#notes-in-the-earlier-records) for what the landed units' records are to say, and
  [Interfaces with sibling units](plan.md#interfaces-with-sibling-units) for what each of them asks of this one).

## 1. Published artifacts

**The landing publishes nothing.** It moves the version line of `dashboards-js`, the only one that exists yet, from
`0.1.0-SNAPSHOT` to `0.1.0`. No tag, no release and nothing on npm comes of it.

**The release publishes one file,** `dashboards-js.cjs`, under the tag `dashboards-js-0.1.0`: the repository's first tag
and its first release. The file holds the entry point's exports, the commands `elements` and `preview` and the three
kinds of board, all of it Experimental ([section 9 of the design](../architecture.md#9-extension-and-stability)). From
then on a consumer can hold it, and a change is judged against what it does. The contract is released in what the file
reads and writes: no file of `contract/` is attached, and none changes.

## 2. Blast radius in this repository

- **Changed in `dashboards-js/`:** the version, in `package.json` and twice in `package-lock.json`; the gating tests of
  those two files; and the opening comment of `src/index.js`. The version and that comment are in the built file, so
  its size and its SHA-256 change, and what it does stays the same.
- **Changed elsewhere:** `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md`; notes in the records of [#4][i4], [#7][i7]
  and [#9][i9] to [#12][i12] with the landing, and in those of [#6][i6] and [#12][i12] after the release.
- **Not changed:** any other file of `src/`; `bin/`, `scripts/` and `contract/`, the expected documents among it; the
  workflow and the names of its two checks; the commands, the dependencies and Node's floor.
- **What goes stale:** the state boards under `docs/dashboards/`, which say `0.1.0-SNAPSHOT` and that nothing is
  released, until they are refreshed (section 6).

**What a later change must do.** `CONTRIBUTING.md` says when the version moves, how it is set and how a release is made.
Beside that, a change that moves the version rewrites the README's Status, which names it.

## 3. Adoption

Nothing is superseded: no other file held the version or a way to release. Nothing outside this repository takes the
built file yet, and the first to do so is the dashboards skill, by the design's follow-up F2 (section 6). The other
three version lines are to be set in build scripts, so neither npm's command nor the two gating tests reach them.

## 4. Sibling units

All nine have landed, [#4][i4] to [#12][i12]. One thing of theirs moves: #4's gating test of the manifest takes plain
versions alone from this change on. Of the later units:

- **[#31][i31], [#32][i32] and [#35][i35]**, the first releases of modules 2 to 4: the change that prepares a first
  release sets `0.1.0`, for their lines as for this one. How a release is made is said for `dashboards-js` alone. Module
  2 goes to Maven Central and modules 3 and 4 carry distributions, so each brings steps of its own.
- **[#14][i14] and every other later unit:** nothing of the code binds it. One that changes `contract/`, or what a
  JavaScript kind writes, moves the version of `dashboards-js` in the same change wherever a consumer of the file would
  see the difference.

## 5. Neighbouring issues

- **[#1][i1]**, the tracking issue: it is done when `0.1.0` is released with its file, so it closes after this issue.
- **[#69][i69]**, closed: five wordings that the data does not bear out, which held the release. Its change landed by
  [pull request 75][pr75], before the readings, and is in `0.1.0`.
- **The other open defects of module 1** hold nothing. Each that is still open at the release is in `0.1.0` and has a
  line in its notes:
  - of what `validate` and the constructors take: [#40][i40], a file's path may name a Windows drive; [#41][i41],
    inherited fields are read; [#42][i42], deeply nested elements that share a key cost time and memory with the square
    of the depth;
  - of the kinds of board: [#49][i49], a repository in another letter case counts as another; [#50][i50], a figure's
    caption can call a later day the board's date; [#52][i52], the work boards do not say which issues landed together;
    [#53][i53], a Row of a live work board that is read from the default branch opens no board; [#54][i54], two forms of
    review data are misread; [#55][i55], a roadmap whose unit waits for work outside it is refused whole, and such work
    still holds a unit up once it is closed; [#62][i62], a tracking board whose unit needs one that is not filed yet is
    refused whole; [#71][i71], the org work board links a repository's name to GitHub; [#73][i73], a unit read as landed
    from its own repository still stands among the blockers; [#74][i74], words of a finished board still say "yet";
    [#80][i80], a bar's part cannot say that it is planned, which is the contract's to add; [#81][i81], the Timeline's
    Legend leaves out kinds of work with no time; [#82][i82], small things left out or said loosely; [#83][i83], the
    place of a Row's evidence given as a short path; [#85][i85], evidence written as code with a line keeps a lone
    backtick, and a path from the repository's root is placed in the wrong folder; [#86][i86], backticks, links and bold
    are shown as characters; [#87][i87], words that read false or unclear on real boards' data;
  - of the contract: [#88][i88], four real boards have paths longer than a document's key may be;
  - of the preview: [#63][i63], words cover the figure of issues filed and landed; [#65][i65], a list beside a wide
    drawing is squeezed; [#66][i66], the texts of Tracers lie over one another; [#67][i67], bars of one scale differ in
    width; [#68][i68], a bar's values stand twice, and the run clock's durations are bare seconds;
    [#77][i77], an Arrow between near neighbours runs across its target; [#78][i78], one wide drawing widens the whole
    page; [#79][i79], raw keys stand as words, a step's first letter is cut and a Chip leaves a hole after it;
    [#89][i89], an Orbit's numbers stand off their circle.

  #77 to #83 come of this change's readings
  ([`final-implementation.md`](final-implementation.md#the-readings-in-a-browser)), and #85 to #89 of the look at the
  [real boards' pages](final-implementation.md#the-real-boards-through-both-commands).
- **[#43][i43]**, open, an addition to the design: a repository keeps its boards' data, and a released version draws
  them. `0.1.0` is the first version it can name.
- **Outside this repository:** the organization's CHANGELOG rule changed on 2026-12-29, before this lands: a module
  released only as files on a release has its sections ([`plan.md`, A1](plan.md#assumptions)). The organization's
  release process does not know a module that is released as files; the design [places that
  change](../architecture.md#12-risks-at-the-systems-level) in the dashboards skill's repository, and until it is made
  a release is made by hand.

## 6. Follow-ups

**Closed by this change,** each in the record that names it:

| Follow-up of | What it was | How |
|---|---|---|
| [#4](../4-repository-foundation/consequences.md#6-follow-ups-this-unit-leaves) | How the move to the Node 24 line stands to the first release | It comes after `0.1.0`, as below |
| [#7](../7-js-preview/consequences.md#6-follow-ups-this-unit-leaves) | The preview in Firefox and in Safari | In part: Firefox, and WebKit, the engine of Safari; Safari itself is below |
| [#9](../9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves), [#10](../10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves), [#11](../11-js-plan-board-tabs/consequences.md#6-follow-ups), [#12](../12-js-tooling/consequences.md#6-follow-ups) | The organization's own org work board and the boards of its other repositories, through both commands, with their pages looked at | For the public repositories: all run, and of each page the first screen of its head and of its main Tabs looked at. The rest of the pages and the private repositories are below |
| [#11](../11-js-plan-board-tabs/consequences.md#6-follow-ups) | The eighteen expected documents of the issue board read whole, each beside its HTML board | Every picture of the pages looked at, each defect with an issue of its own. In part: what stands right of 1,280 px was compared as text, some 14 kB of one document's inspector entries were seen in pictures alone, and the HTML boards' inspector was not opened ([the readings](final-implementation.md#the-readings-in-a-browser)) |
| [#6](../6-js-elements/consequences.md#6-follow-ups-this-unit-leaves), [#12](../12-js-tooling/consequences.md#6-follow-ups) | The first release of module 1; the built file attached to a release | By the release, not by the landing |

**Left by this unit:**

| Follow-up | Where it lands | What it brings |
|---|---|---|
| Both runs of continuous integration on the change's pull request, on Linux and on Windows, the size and SHA-256 of the built file that each prints, and the Windows run's type check | The change's pull request, before it merges | [Acceptance](final-implementation.md#acceptance) 1 and 5 shown whole: every test on Windows too and on Node 22.12.0, the package's floor, and the file's bytes alike on both systems |
| Whether a change that lands after this one and before `0.1.0` is released is part of `0.1.0`, with its entry in that section, or moves the version | The maintainer decides. If it joins, the organization's CHANGELOG rule says so first, then [`CONTRIBUTING.md`](../../../../CONTRIBUTING.md#versioning) | Until then the entry of a change that moves no version goes under `## [Unreleased]` |
| The release of `0.1.0` and its record | By hand after the landing, when the maintainer says so and with issue 69's change in it ([`plan.md`, The release](plan.md#the-release)); a documents change then records it and closes the issue | The file at a version, with a hash, for a consumer to take |
| The state boards' version and what they say of a release | With the landing, and again after the release | State boards that say what is so |
| A file that a web page can load, asked for by `SpartanLaboratories/OrganizationPage#131` | A version of its own after `0.1.0` | A board's document made in the browser. The one built file is for Node |
| The Node 24 line: `engines.node` and its test, `@types/node`, both runs of continuous integration | A change with a version of its own, before 2027-04-30, when Node 22 leaves maintenance | Module 1 on a maintained line |
| The preview in Safari itself | The next change to the preview on a machine that has it | What its engine alone does not show (section 7) |
| The boards of the organization's private repositories through both commands, and their pages looked at | By hand, on a machine that has their checkouts. A form refused or a page that is wrong gets an issue here that names no private repository | The forms of the data shown on every board of the organization |
| The pages of the public repositories' real boards below each Tab's first screen, looked at | By hand, a page whole where a change touches what it draws, or before `1.0.0` | Faults of the drawing that stand further down a long page |
| The open defects of module 1, issue 69 apart (section 5) | Each its own change | Documents and pages without them |
| The blockers that the org work board's data names twice | What writes that data, the dashboards skill, whose repository is private and has an issue for it | The organization's own board taken by both commands |
| The dashboards skill takes the file: its scripts' rules on the boards' data become calls into it | The design's follow-up F2, in the skill's repository, from the release on | One source for the boards' data rules |
| Immutable releases, and the rules for `main` that `CONTRIBUTING.md` names | The repository's settings, by hand | A release that nobody can change, and checks that gate every merge |

## 7. Known gaps

What the plan accepts as limits is in its [Risks & edge cases](plan.md#risks--edge-cases). These are the ones that a
later change or a consumer can run into:

| Gap | What holds it instead | What a break looks like |
|---|---|---|
| A file made of a checkout says `0.1.0` in its first line, whether that version is released or not and whatever changed since | The README says so; the SHA-256 tells two files apart | A copy made of a checkout is taken for the release |
| No test holds the texts that name the version to the manifest: the README's Status, the CHANGELOG's heading, the state boards | They are read when the version moves | The README names a version that has been left behind |
| No test reads the steps of a release in `CONTRIBUTING.md`, and no workflow makes one | Each step gives an answer to compare before the next | A step goes out of date unseen until the next release |
| While immutable releases are off, the file of a release can be replaced | The SHA-256 in the release's record | A download is not the file that was checked |
| The boards of the private repositories are not run with this version | A refusal names the rule and the place | A board there is refused, or its page is wrong, and no issue says so |
| Of the real boards' pages, what stands below each Tab's first screen was not looked at | Every page was opened in two browsers with no message, no unknown element and every connector drawn; the eighteen expected documents of the issue board were looked at in every picture | A page of a real board is drawn wrong further down, and no issue says so |
| Safari itself has shown no page. WebKit, its engine, opens a large page from a server and fails on it at a `file:` address, and whether Safari does so too is not known | Chromium opens the same pages from disk, and Safari can be given them by a server | A page made for a reader with Safari does not open from disk |

## 8. The plan's assumptions and follow-ups

What follows if one of the plan's [assumptions](plan.md#assumptions) is false stands beside it there. What shows each:

- **A1, the CHANGELOG rule:** held in part. The [rule][rule], as it stands since 2026-12-29, counts a module released
  only as files on a release of the repository as published, so `0.1.0` has its section. It does not say that a later
  entry may join the section of a version still to be released: that is a [follow-up](#6-follow-ups).
- **A2, `0.1.0` is the first version released:** the tag and the releases looked for before the release.
- **A3, the same bytes on the maintainer's computer:** the build from the clean checkout, before the tag.
- **A4, an account that may push a tag and make a release:** the release itself.

The plan's [follow-ups](plan.md#sequencing--follow-ups) stand in section 6.

[i1]: https://github.com/SpartanLaboratories/.dashboards/issues/1
[i4]: https://github.com/SpartanLaboratories/.dashboards/issues/4
[i6]: https://github.com/SpartanLaboratories/.dashboards/issues/6
[i7]: https://github.com/SpartanLaboratories/.dashboards/issues/7
[i9]: https://github.com/SpartanLaboratories/.dashboards/issues/9
[i12]: https://github.com/SpartanLaboratories/.dashboards/issues/12
[i13]: https://github.com/SpartanLaboratories/.dashboards/issues/13
[i14]: https://github.com/SpartanLaboratories/.dashboards/issues/14
[i31]: https://github.com/SpartanLaboratories/.dashboards/issues/31
[i32]: https://github.com/SpartanLaboratories/.dashboards/issues/32
[i35]: https://github.com/SpartanLaboratories/.dashboards/issues/35
[i40]: https://github.com/SpartanLaboratories/.dashboards/issues/40
[i41]: https://github.com/SpartanLaboratories/.dashboards/issues/41
[i42]: https://github.com/SpartanLaboratories/.dashboards/issues/42
[i43]: https://github.com/SpartanLaboratories/.dashboards/issues/43
[i49]: https://github.com/SpartanLaboratories/.dashboards/issues/49
[i50]: https://github.com/SpartanLaboratories/.dashboards/issues/50
[i52]: https://github.com/SpartanLaboratories/.dashboards/issues/52
[i53]: https://github.com/SpartanLaboratories/.dashboards/issues/53
[i54]: https://github.com/SpartanLaboratories/.dashboards/issues/54
[i55]: https://github.com/SpartanLaboratories/.dashboards/issues/55
[i62]: https://github.com/SpartanLaboratories/.dashboards/issues/62
[i63]: https://github.com/SpartanLaboratories/.dashboards/issues/63
[i65]: https://github.com/SpartanLaboratories/.dashboards/issues/65
[i66]: https://github.com/SpartanLaboratories/.dashboards/issues/66
[i67]: https://github.com/SpartanLaboratories/.dashboards/issues/67
[i68]: https://github.com/SpartanLaboratories/.dashboards/issues/68
[i69]: https://github.com/SpartanLaboratories/.dashboards/issues/69
[i71]: https://github.com/SpartanLaboratories/.dashboards/issues/71
[i73]: https://github.com/SpartanLaboratories/.dashboards/issues/73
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
[pr75]: https://github.com/SpartanLaboratories/.dashboards/pull/75
[rule]: https://github.com/SpartanLaboratories/.github/blob/6bb3312/policy/documentation/readme-changelog.md
