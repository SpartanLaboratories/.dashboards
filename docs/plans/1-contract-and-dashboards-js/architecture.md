# Systems design: the `.dashboards` repository

Covers: the request for a new repository, `SpartanLaboratories/.dashboards`, holding four modules: the
abstractions of dashboards in JavaScript; a second module, written in Kotlin; a rewrite from the ground up in
Kotlin with Compose Multiplatform, for the web and the desktop; and a desktop application that displays the
dashboards locally, built on SpartanUI and, through it, on SpartanGraphics. Its three tracking issues are
`SpartanLaboratories/.dashboards#1`, `#2` and `#3` (section 8.8).

This document designs the systems of that repository: what each module holds, the contract the modules share,
how they meet the dashboards that exist today, the organization's build framework, Compose Multiplatform and the
two Spartan libraries the fourth module draws with, and the units the work is built in.

Status: systems design — implementation plans to follow.

Related:

- the dashboards as they are today: `skills/dashboards/` in a private repository, the skill's (`SKILL.md`, `GUIDANCE.md`,
  `system/RULES.md`, `plan/RULES.md`);
- the names: `SpartanUI/docs/nomenclature/ui.md` (the elements) and `.github/policy/nomenclature/boards.md`
  (the boards);
- the build the Kotlin modules take every convention from: `SpartanLabsBuildFramework/README.md` ("the
  framework README"), `SpartanLabsBuildFramework/docs/plans/1-jvm-build-framework/architecture.md` ("the
  framework design", which is also a design of the same form as this one) and the data of its work board,
  `SpartanLabsBuildFramework/docs/plans/board.json` ("the framework board");
- the libraries module 4 draws with: `SpartanUI/docs/plans/spartan-libraries-split.md` ("the split plan"),
  `SpartanGraphics/docs/roadmap/vision-and-roadmap.md` ("the roadmap") and the roadmap's findings on the web,
  `SpartanGraphics/docs/roadmap/research/web-target-kotlin-js-vs-wasm.md` ("the web-target findings");
- the organization's one build on the Compose runtime today: `OrganizationPage/web/`.

**How to read the citations.** A file is cited as `repository/path:line`. A path with no repository in front
of it (`GUIDANCE.md`, `plan/scripts/…`, `system/…`, `templates/…`, `verify/…`) is under
`skills/dashboards/` in the skill's repository; `ui.md` and `boards.md` are the two files of names above; `api.md` is
`.github/design/architecture/api.md`; "split plan", "roadmap", "web-target findings", "framework README",
"framework design" and "framework board" before a line number are the six documents above.

## 1. Requirements

**What is built.** One repository with four modules.

1. **A JavaScript module that holds the abstractions of dashboards**: what a dashboard is, apart from any one
   way of drawing it. It names the kinds of board, the data each kind is made from, and the parts a board is
   made of, and it holds each kind's definition, which turns a board's data into those parts. It is for
   JavaScript: the HTML boards and the scripts that make them take it in the follow-ups of section 11. In this
   work it holds the definitions of the first four boards: the repository work board, the org work board, the
   issue board and the tracking board.
2. **A second module, written in Kotlin**: a Kotlin library that holds the same abstractions for Kotlin code,
   each board's own logic among them, written in Kotlin, and everything the Kotlin applications share that
   draws nothing. Every board's Kotlin logic is in this module, and modules 3 and 4 share it from here.
3. **A rewrite from the ground up, in Kotlin with Compose Multiplatform, for the web and the desktop**: one
   Compose application for the desktop and one for the browser, written new and ported from no template. They
   draw every board, take each board's logic from module 2, and take nothing from JavaScript.
4. **A desktop application that displays the dashboards locally**: the boards of the checkouts on the machine
   it runs on, drawn with SpartanUI, which draws with SpartanGraphics, with no browser in between. It is built
   last, and every element it draws is SpartanUI's own.

**What must hold.**

- **One board, one meaning.** A board shows the same facts wherever it is drawn (as its HTML board, by a
  Compose application, by the SpartanUI application) and whichever of its two definitions made its tree, in the
  elements of the shared vocabulary (`SpartanUI/docs/nomenclature/ui.md`) and in the boards' colour coding. The
  abstractions name no renderer: neither markup, nor a Compose type, nor a SpartanUI type appears in them.
- **Nothing that exists changes.** The boards, templates, scripts and rules of the dashboards skill keep working
  as they are. This work adds beside them and changes none of them (`.github/DESIGN.md:21`, "Additive and
  opt-in").
- **Live.** A board whose data changes on the machine changes on the screen without the viewer reloading it, as
  an HTML board that follows a live run does today.
- **No JavaScript in or behind the Kotlin modules.** Modules 2 to 4 hold no JavaScript source, have no
  Kotlin/JS target, and need neither a Node on the machine nor module 1 to be built, tested or run. A Kotlin
  application shows the machine's boards on a machine that has no Node. The only JavaScript near them is
  generated: the module the Kotlin compiler writes to load a `wasmJs` program (section 2.7), and any loader
  Compose's web runtime ships with it. None of it is source of this repository. The only Node near them is the
  one the Kotlin toolchain fetches for itself, to build and test the `wasmJs` target (section 12).
- **No build logic of the repository's own.** The Gradle build has no convention plugin and no included
  `build-logic`: every convention of a Kotlin module is a plugin of the organization's build framework,
  applied at one pinned release.
- **What each module waits for.** Module 1 waits for nothing outside the repository. Modules 2 and 3 wait for
  the build framework and for nothing else of the organization: they are built, tested and released while
  SpartanUI, SpartanGraphics and a multiplatform GeneralTools have no code. Module 4 waits for the build
  framework and for the two Spartan libraries, and among what it waits for is a SpartanUI element for every
  part of a board. What the modules take from outside the organization, Compose Multiplatform among it, is
  released already.
- **Each module has its own version.** The four modules are versioned and released apart, each on a line of
  its own that starts at `0.1.0`.
- **The organization's rules.** The repository meets Policy and follows Design: the build of a multiplatform
  library (R-133, whose clause on convention plugins is revised with the build framework's multiplatform
  plugin; section 8.8), the Java floor (R-134), stability tiers (R-131), open-ended library design
  (R-132), named test sets (R-12), logging (R-30), API reference and project site (R-104), README and CHANGELOG
  (R-135), its own boards (R-136) and planning documents (R-138).
- **Names.** No committed content of the repository carries a name that R-126 keeps out of committed content,
  or the name of a private repository.

**Acceptance.**

1. From a clean clone, with Node alone, the JavaScript module's tests pass and its one built file is made, and
   continuous integration runs both. Once unit 11 has landed, `./gradlew build` passes from a clean clone on a
   machine whose only Node is the one the Kotlin toolchain fetches for itself, and continuous integration runs
   it, the web application's distribution among what it builds.
   > **Noted 2026-12-29 ([issue 12](https://github.com/SpartanLaboratories/.dashboards/issues/12)):** as built, Node
   > alone makes the one built file, with nothing installed, and both runs of continuous integration make it after
   > the tests; the tests run after `npm ci`, since they import the JSON Schema validator.
2. For every fixture board, the JavaScript definition makes an element tree that is valid against the contract
   and equal to the fixture's golden tree, and the Kotlin definition makes the same tree from the same data on
   each of its targets. The Kotlin library reads every valid document among the fixtures and writes it back
   unchanged; both languages refuse the same invalid documents; and the Compose applications draw every golden
   tree with no element left to the fallback.
3. On a machine with the organization's checkouts and no Node, the Compose desktop application lists their
   boards; draws the repository work board, the org work board, an issue board and a tracking board from their
   data, every element kind in the boards' colour coding, light and dark; follows a change to a board's data
   within a few seconds; reaches every control by keyboard; and opens in the default browser any board or part
   it does not draw.
4. In a browser on that machine, served by the local server, the Compose web application shows the same four
   boards and follows a change within a few seconds, and it fetches nothing from any host but the one that
   served it. On the project site it shows the contract's fixture boards.
5. Once SpartanUI holds every element the four boards use and the two libraries can open a window, the
   SpartanUI application lists the same boards, draws the same four from the same definitions with SpartanUI's
   elements alone, follows a change within a few seconds, and opens in the default browser what it does not
   draw.
6. Module 1 is first released with nothing but Node: its tests and its built file need no Gradle build and no
   other repository. Acceptance 1 to 4 are met, and modules 2 and 3 first released, with no code in SpartanUI,
   SpartanGraphics or a multiplatform GeneralTools.
7. The Gradle build applies the build framework's plugins at one released version and holds no convention
   plugin of its own.
8. Each module's first release carries that module's version alone, in its own sections of the CHANGELOG and
   under its own tags.
9. The dashboards skill's own verification passes at its baseline, because nothing in it changed.
10. The commit scan finds nothing in the repository.

## 2. Current state

**Baselines.** The default-branch heads this design was read against, on 2026-12-19. The build framework's was
cloned afresh at the end of that day and had not moved:

| Repository | Commit | What it holds for this design |
|---|---|---|
| `SpartanLaboratories/.dashboards` | no public repository of that name on 2026-12-19 | nothing |
| the dashboards skill's repository, which is private | `3dacf87` (2026-12-16) | the dashboards skill, `skills/dashboards/` |
| `SpartanLaboratories/.github` | `e35ab25` (2026-12-13) | Policy, Design and the boards' names |
| `SpartanLaboratories/SpartanUI` | `721762d` (2026-11-20) | the split plan and the element vocabulary; no code |
| `SpartanLaboratories/SpartanGraphics` | `d90f9e4` (2026-11-13) | the roadmap and its research; no code |
| `SpartanLaboratories/SpartanLabsBuildFramework` | `007976c` (2026-12-15) | the organization's build logic for JVM libraries, unreleased (section 2.6) |
| `SpartanLaboratories/GeneralTools` | `c196d1a` (2026-10-18) | a Kotlin/JVM library at 2.2.0 |
| `SpartanLaboratories/OrganizationPage` | `3219603` (2026-12-15) | the org work board; a Kotlin Multiplatform `shared` module; a front end on the Compose runtime |
| `SpartanLaboratories/KotlinBottools` | `d08368e` (2026-12-13) | the layout of a multi-module Kotlin repository |
| `SpartanLaboratories/WebTools` | `3cbbd37` (2026-11-30) | modules that each carry a version of their own |

### 2.1 The dashboards today

- **Two groups, seven boards.** The state boards (the system board, the supersystem board, the repository state
  board) show what the code is at a named commit. The work boards (the issue board, the tracking board, the
  repository work board, the org work board) show how the work is going
  (`.github/policy/nomenclature/boards.md:11-16`, `:24-32`). The kinds that data and scripts tell apart are
  `plan-board` (an issue or a tracking board), `work-board` and `org-work-board`; a board with none of these
  marks is a state board (`boards.md:34-38`; `system/scripts/check-board.js:8`).
- **A board is a template plus data.** A board is one self-contained HTML file. Its content is a data file
  beside it, embedded verbatim, and it is never edited by hand
  (`GUIDANCE.md:283-287`). An issue board and the repository work board are
  their template plus their data, byte for byte (`GUIDANCE.md:292-293`). A system board also carries a script
  object of its own, `MODEL`, with a function in it, and hand-written Panels
  (`system/RULES.md:59`, `:74`, `:88`).
- **The data.** `plan.json` with `schema: "plan-board/1"` (`templates/work/plan.json:3`); the repository work
  board's `board.json` with `"work-board/1"` (`templates/work/board.json:3`); the org work board's `board.json`
  with `"org-work-board/2"` (`plan/scripts/org-board.js:45`, `plan/RULES.md:3050`; `boards.md:38` still names
  `/1`); and for the state boards `state.json`, the registry `systems.json` and a Structurizr `workspace.dsl`
  (`system/RULES.md:16-28`).
- **What draws a board is inside its template.** Each of the five templates holds its renderer as inline script
  that builds markup straight from the data (`templates/work/dashboard.html:1766` onward, in a file of 5,630
  lines), and its look as inline styles. The five templates are 14,689 lines together. No form of a board exists
  between its data and its markup.
- **What reads a board's data is JavaScript alone.** The templates' inline scripts and the skill's Node
  scripts read it. A word search of the organization's Kotlin sources for the data files' names and their
  schema ids finds nothing.
- **How a board is opened.** From disk, as one file: inline styles, script and SVG, no external resource, its
  faces embedded (the issue and tracking boards set Barlow and Barlow Condensed, under the SIL Open Font
  License 1.1), light and dark, no horizontal scroll at phone width, every control reachable by keyboard, under
  16 MB (`GUIDANCE.md:490-498`). The organization's site also serves OrganizationPage's committed boards as
  static files (`OrganizationPage/README.md:108-111`).
- **What a board remembers, and what moves.** The theme follows the system setting until its Switch is used;
  that choice, like the inspector's, is kept in the browser's storage (`GUIDANCE.md:241-243`, `:526`). Nothing
  animates but the Pulses, the live indicator's dot and a Switch's knob, and each holds still when reduced
  motion is asked for (`GUIDANCE.md:189-190`, `:204-208`).
- **What writes and checks a board** is 43 Node scripts, 17,644 lines (`plan/scripts/`, 22 files;
  `system/scripts/`, 21 files): the writers that apply an event of a run to a board
  (`plan/scripts/apply-event.js:1-4`) or stamp the state boards (`system/scripts/apply-state.js:1-6`), the
  generators of the repository and org work boards (`plan/scripts/board.js:1-4`, `org-board.js:1-3`), the
  embedders, the checkers (`plan/scripts/check.js:1-3`, `system/scripts/check-board.js:1-4`), and libraries of
  data rules.
- **Some rules are kept twice and held equal by verification**: the names of the steps and reviews, in a script
  and in two templates (`plan/scripts/passnames.js:2-3`); the Tests Tab's rules (`plan/scripts/testslib.js:7`);
  the system types (`system/scripts/systemtypes.js:4-5`). The sound code has one source, which a command writes
  into three templates and a case holds them to (`plan/scripts/sounds.js:8-11`; `GUIDANCE.md:546-548`).
- **The runtime is Node alone.** The scripts require Node's own modules, one another, and the finding tool that
  stands beside the skills folder (`verify/verify-templates.js:16`). The repository has no package manifest.
  Some scripts read state of the machine under the home folder (`plan/scripts/levels.js:42`,
  `system/scripts/privaterefs.js:49`, `system/scripts/sweeplib.js:31`).
- **Live boards.** A board opened from disk cannot fetch a file, so each live board has its data again as a
  script beside it and re-loads that (`plan/RULES.md:33-40`). A checkout's git-ignored `docs/plans/.live/`
  holds what belongs to the machine only, among it the marker that names each issue's newest board on the
  machine, which may be in another worktree (`plan/RULES.md:54-58`). A board's data is written under a lock,
  through a rename (`plan/scripts/fill.js:3-5`).
- **Verification.** `verify/` holds 130 case files and their fixtures. A template is verified once and its hash
  recorded, and a board made from it is checked only where it deviates (`GUIDANCE.md:600-605`).
- **Names.** R-126 keeps a list of names out of every committed document, board and source comment, and exempts
  the files of the skill's repository, which name them by design (its `nomenclature/internal-names.md:4-13`).
  A plain word search for a handful of those names (not the commit scan's own finder) finds them on 80 lines of
  `apply-event.js`, 43 of `lib.js`, 34 of `levelrefs.js`, 23 of `apply-state.js` and 19 of `check.js`, on five
  lines of the five templates together, and on no line of 24 of the 43 scripts.
- **Private repositories** are never named on a board (`system/scripts/privaterefs.js:1`).

### 2.2 The vocabulary

The element names are generic: they are for the boards, for a library such as SpartanUI, and for anything else
drawn to them (`SpartanUI/docs/nomenclature/ui.md:4-7`). There are five basic elements and thirty-three
specific ones (`ui.md:47-53`, `:63-172`). A term names one element wherever it is used, a type in code
included (`ui.md:18-20`); a library is bound by name only (`ui.md:24-25`); the look belongs to each consumer's
own rules (`ui.md:29-30`); and an element no term describes is added to that file before any consumer names it
(`ui.md:37-39`). `boards.md` says how the boards use the terms (`boards.md:68-156`), and retires some everyday
words as names, among them the one a contents Panel was once called (`boards.md:198`, `:204-205`).

### 2.3 SpartanUI and SpartanGraphics

- **Neither library has code.** SpartanUI holds the split plan and the vocabulary. SpartanGraphics holds its
  roadmap, research and the research of its first stage; "no source, test or build file exists"
  (`SpartanGraphics/docs/roadmap/vision-and-roadmap.md:14`).
- **What they will be.** Kotlin Multiplatform libraries in packages `com.spartanlabs.graphics` and
  `com.spartanlabs.ui`, published under `io.github.spartanlaboratories`, one module per device family, reaching
  a consumer through a Gradle composite build until they are released
  (`SpartanUI/docs/plans/spartan-libraries-split.md:44-52`). Windows is the one supported desktop (`:46`).
  SpartanUI has no platform modules: it runs wherever SpartanGraphics has a backend (split plan `:65-66`,
  `:145`). They are a toolkit of their own, drawn by an OpenGL renderer in a GLFW window (`:120-126`); nothing
  in either plan is built on Compose.
- **What SpartanUI's first release holds.** `ui-core`: four of the five basic elements (`Box`, `Image`, `Text`,
  `Group`; no Line) and four specific ones (`Label`, `Panel`, `Button`, `StatBar`), positions as fractions of
  the parent, dispatch, key tables, and opt-in scrolling (split plan `:147-160`, `:361-366`). Layout containers
  and focus navigation are outside its plan (`:387`). The other twenty-nine specific elements are on no stage
  of it.
- **What SpartanGraphics' first release draws.** Three shapes: a rectangle, text in one fixed-size bitmap face,
  and an outlined rectangle (split plan `:99-102`). Real fonts come in its second phase (roadmap `:798`).
  Rounded rectangles, lines and circles come after its 1.0 (roadmap `:947-966`). A dashed outline is on no
  phase.
- **The order they arrive in.** SpartanGraphics' stages G2 onward wait for a multiplatform GeneralTools
  (roadmap `:708`), and GeneralTools' default branch is a Kotlin/JVM library at 2.2.0
  (`GeneralTools/README.md:3`, `:9`). SpartanUI's stages need SpartanGraphics' (split plan `:361-366`).
- **The renderer cannot run in continuous integration**, which has no GPU (split plan `:395`).
- **The web comes late for them, and on Kotlin/JS first.** SpartanGraphics' web backend is its fourth phase,
  after Android (roadmap `:873-900`). It targets Kotlin/JS, with `wasmJs` compiled only as a check, because its
  hottest path, one large vertex upload for each flush, is free on Kotlin/JS and an element-by-element copy on
  `wasmJs` (roadmap `:1162-1170`; web-target findings `:13-14`). It publishes `wasmJs` "once Kotlin/Wasm is
  Stable and `wasmJs` passes the web gate" (roadmap `:1109-1110`).
- **What the same findings say of Compose.** Compose Multiplatform's web applications target `wasmJs` and fall
  back to a `js` build, so "a `js`-only library cannot serve their `wasmJs` compilation" (web-target findings
  `:16`, `:78-81`). The findings are dated 2026-10-11 and read Kotlin/Wasm as Beta (`:22-25`); section 2.7
  holds what has changed since.

### 2.4 Compose in the organization

- **One build uses the Compose runtime, and none the shared UI.** OrganizationPage's front end is Compose HTML
  on Kotlin/JS: it draws HTML elements through the Compose runtime and the Compose compiler plugin, with no
  Compose Gradle plugin and no `wasmJs` target (`OrganizationPage/README.md:5`, `:14`;
  `OrganizationPage/web/build.gradle.kts:3-7`, `:10`, `:31-37`). Compose HTML has no desktop target.
- **Its versions.** Kotlin 2.4.20 with Compose 1.12.1, on Gradle 9.8.0
  (`OrganizationPage/gradle/libs.versions.toml:2-3`; `OrganizationPage/gradle/wrapper/gradle-wrapper.properties:3`).
- **Its web build's npm packages.** A design in OrganizationPage commits the lock file the Kotlin plugin writes
  for them and fails a build whose lock file is missing or stale
  (`OrganizationPage/docs/plans/12-untracked-yarn-lock/architecture.md:21-22`).
- **Its `shared` module** is Kotlin Multiplatform for the JVM and the browser and reads its JSON with
  kotlinx.serialization (`OrganizationPage/shared/build.gradle.kts:10-17`, `:21`).

### 2.5 The organization's conventions for a Kotlin repository

- A multiplatform library compiles for at least one non-JVM target, is a `<library>-core` module plus one module
  per device family, named `<library>-<family>`, keeps its build in convention plugins in an included
  `build-logic`, builds with the Gradle wrapper at 9 or later, keeps versions in `gradle/libs.versions.toml`,
  and publishes signed to Maven Central through `com.vanniktech.maven.publish`
  (`.github/policy/build/multiplatform.md:7`, `:15`, `:21`, `:28`, `:34`, `:40`, `:45`). No Java floor is below
  11 (`.github/policy/build/jvm/java-floor.md:13`). A true application may be as closed as it likes
  (`.github/design/architecture/api.md:12`).
- Kotlin code logs through kotlin-logging 8.0.7, and a library ships no backend
  (`.github/policy/logging/README.md:7`, `:13`, `:18`). Each named test set has its own folder and package;
  shared tests use `kotlin.test`, JVM tests JUnit 5 (`.github/policy/testing/README.md:47`, `:70`, `:76`).
- Every repository with Kotlin source has a project site with its API reference, and a Dokka job
  (`.github/policy/documentation/dokka.md:17-21`); only reference-only repositories and `.github` are exempt
  (`:8`). Every repository keeps its state boards and its work boards
  (`.github/policy/documentation/boards.md:4`) and a CHANGELOG
  (`.github/policy/documentation/readme-changelog.md:17`).
- **A repository whose modules carry their own versions** gives each module version a section of its own in
  the one CHANGELOG, `## [<artifactId> <version>] - <date>`, and a moved module that publishes nothing gets
  none (`.github/policy/documentation/readme-changelog.md:20-25`). It is tagged once for each module, as
  `<artifactId>-<version>` (framework design `:185-188`). A version moves only when a consumer of a published
  artifact would see a difference, and a repository's `CONTRIBUTING.md` says where a version is set and which
  artifacts share it (`.github/policy/public-surface/versioning.md:8-9`, `:21-22`). WebTools' modules each set a
  version in their own script (`WebTools/webtools-udp/build.gradle.kts:120`); SpartanGraphics keeps one for
  every artifact (roadmap `:72`).
- The org work board lists its repositories in one file, and its generator leaves out `.github` by its exact
  name and reports any other public repository on no list (`plan/scripts/org-board.js:188`, `:191`;
  `templates/work/org-board.repositories.json:5`).

### 2.6 The organization's build framework

- **What it is.** "The organization's build logic for JVM libraries: convention plugins, a version catalog and
  the organization's markers" (framework README `:3`). A library applies it at one pinned version in place of
  convention plugins of its own (framework design `:16-17`).
- **Nothing of it is released.** "Nothing is published yet, and no library can apply the framework: every build
  is `1.0.0-SNAPSHOT`, and Maven Central takes no `-SNAPSHOT`" (framework README `:8-9`). Its first release is
  the last of the twelve units of its tracking issue, its issue 14 (framework design `:55-56`; framework board
  `:2668-2669`). The work of six of the twelve is on its default branch: its own build, its test harness, its
  continuous integration, the base plugin, the JVM library plugin and the publishing plugin
  (`SpartanLabsBuildFramework/CHANGELOG.md:13-49`). The checks of published output, the published catalog, the
  markers, the acceptance tests, the project site and the release are to come (framework design `:967-972`).
- **What it gives a module.** The base plugin: the settings `spartanBuild` (a Java floor of 11 on a JDK 21
  toolchain and Kotlin language version 2.5 unless a library says otherwise, the library's opt-in marker, the
  named test sets), detekt, and a task for each test set (framework README `:25-34`, `:42-49`). The JVM library
  plugin: Kotlin/JVM, explicit API mode, and the API check with its committed dumps (`:55-58`, `:85-90`). The
  publishing plugin: Maven Central, signed, with the Dokka API reference (`:139-142`, `:180-183`). The plugins
  carry the Kotlin Gradle plugin 2.5.0, "so a library's Kotlin moves with the framework", and are built and
  tested on Gradle 9.7.1 (framework design `:40-41`, `:63-64`).
- **It builds no multiplatform module.** The publishing plugin fails on "a Kotlin Multiplatform module"
  (framework README `:233-235`). The multiplatform library plugin, `build-multiplatform-library`, is a follow-up
  of the framework design with an issue of its own, its issue 15, and it waits for the framework's first
  release (framework design `:228-230`;
  `SpartanLabsBuildFramework/docs/plans/1-jvm-build-framework/consequences.md:208`; framework board
  `:3033-3034`). It has no design yet, so no document says which targets it builds, `wasmJs` among them. With
  it the organization's rule that a multiplatform library keeps its conventions in an included `build-logic`
  is revised (framework design `:848`).
- **It has nothing for a module that is not a library.** Its plugins make a module "a Kotlin/JVM library", in
  explicit API mode and under the API check (framework README `:55`, `:85-87`), and whether an application takes
  those "is settled in its own move" (framework design `:837-838`). No plugin, follow-up or issue of it is for
  an application or for what an application is packaged as.
- **It has nothing for Compose.** No plugin, catalog entry, follow-up or issue of it names Compose.
- **What a library still writes itself.** Its settings, which declare the repositories, since the base plugin
  "declares no repository" (framework design `:427`); its own catalog, which no plugin reads (`:394`); the root
  script of a build of several modules, with the Dokka aggregate, until the framework's follow-up for it, its
  issue 17 (framework README `:229-232`; framework design `:232-234`; framework board `:3019-3020`); and, in
  each module's script, the values its modules share, until its issue 21 (framework design `:241-243`;
  framework board `:2991-2992`).

### 2.7 Outside facts this design rests on

Each was read on 2026-12-19, or within an hour of its end, unless its row gives another date.

| Fact | Source |
|---|---|
| Gradle fails a build whose project name starts or ends with a dot ("The project name '…' must not start or end with a '.'") | Gradle's own `NameValidationIntegrationTest`, on its `master`: <https://github.com/gradle/gradle/blob/master/subprojects/core/src/integTest/groovy/org/gradle/NameValidationIntegrationTest.groovy> |
| "By default, the root project's name is taken from the directory containing the build" | Gradle's current documentation, "General Gradle Best Practices": <https://docs.gradle.org/current/userguide/best_practices_general.html> |
| An unscoped npm package name cannot begin with a dot or an underscore; a scoped one can | npm's `package.json` reference, `name`: <https://docs.npmjs.com/cli/v11/configuring-npm/package-json> |
| From Node 22.12.0, `require()` loads an ES module without a flag (marked experimental in that release), unless the module uses top-level `await` | Node.js 22.12.0 release notes: <https://nodejs.org/en/blog/release/v22.12.0> |
| A repository of the organization already has a name that starts with a dot | `SpartanLaboratories/.github` |
| Kotlin 2.5.0, released on 2 December 2026, is the latest stable Kotlin. "Starting with Kotlin 2.5.0, Kotlin/Wasm is Stable and ready for production use." "The stabilization doesn't cover interoperability with JavaScript". It is "fully compatible with Gradle 8.14 through 9.8.1" | <https://kotlinlang.org/docs/releases.html>; <https://kotlinlang.org/docs/whatsnew25.html>; <https://kotlinlang.org/docs/components-stability.html> (Kotlin/JS Stable since 1.3.0, Kotlin/Wasm Stable since 2.5.0) |
| The `wasmJs` target "runs in browsers and Node.js", and its build writes a JavaScript module, a "generated `.mjs` file", beside the WebAssembly binary. Its applications "work without additional browser configuration" from Chrome 119, Firefox 120 and Safari 18.2 | <https://kotlinlang.org/docs/wasm-overview.html>; <https://kotlinlang.org/docs/wasm-faq.html> (26 November 2026). The same browser versions: web-target findings `:32` |
| Compose Multiplatform 1.13.0 (December 2026) is the current stable release, and 1.14.0-alpha01 the newest pre-release | the project's changelog, <https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md>; Maven Central's versions of `org.jetbrains.compose:compose-gradle-plugin` |
| 1.13.0 is built with Kotlin 2.4.20: "The minimal supported Kotlin version for k/native is 2.4.0, for k/js and k/wasm is 2.4.20". "The latest Compose Multiplatform is always compatible with the latest version of Kotlin", and it needs the Compose compiler plugin, `org.jetbrains.kotlin.plugin.compose`, "applied with the same version as the Kotlin Multiplatform plugin" | the same changelog, 1.13.0, "Migration Notes"; <https://kotlinlang.org/docs/multiplatform/compose-compatibility-and-versioning.html> |
| For the desktop it supports Windows 10 (x86-64, arm64), macOS 13 arm64 and Ubuntu 20.04 (x86-64, arm64), on "JDK 11 or later", with "JDK 17 or later" to package a native distribution. For the web it supports "Browsers with WasmGC support" | <https://kotlinlang.org/docs/multiplatform/compose-compatibility-and-versioning.html> |
| Its stability levels list Desktop (JVM) as Stable and "Web based on Kotlin/Wasm" as Beta, and no Kotlin/JS target | <https://kotlinlang.org/docs/multiplatform/supported-platforms.html>, a document dated 10 September 2025, before Kotlin 2.5.0 |
| A web application built for `wasmJs` can carry a `js` build as well: "you can build the UI with Wasm for modern browsers, while older ones fall back to JS", by "cross-compilation for both the `js` and `wasmJs` targets" | <https://kotlinlang.org/docs/web-overview.html> (26 November 2026) |
| On the web it draws to a canvas through a Skia runtime of 7.4 MB (`skiko.wasm`); it loads fonts and images "asynchronously using the Fetch API"; and "By default, Compose Multiplatform downloads fallback fonts from Google Fonts", which `fontFallbackUrl = null` turns off | <https://kotlinlang.org/docs/multiplatform/whats-new-compose-113.html>; <https://kotlinlang.org/docs/multiplatform/compose-web-resources.html> |
| "HTML-based solutions improve SEO and accessibility. They also provide better browser integration, including features such as find on page and page translation." | <https://kotlinlang.org/docs/web-overview.html> |
| Firefox and Chrome give a file opened from disk an opaque origin, so "loading a local file with included local resources will now result in CORS errors", and "Developers who need to perform local testing should now set up a local server" | MDN, "Reason: CORS request not HTTP" (30 November 2025): <https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS/Errors/CORSRequestNotHTTP> |
| Compose Multiplatform's project template is a shared module plus one application module for each platform (`desktopApp`; `webApp`, with a `webMain` source set for `wasmJs` and `js`) | <https://kotlinlang.org/docs/multiplatform/compose-multiplatform-new-project.html> (1 October 2026) |
| Its common UI tests (`runComposeUiTest`) are Experimental and run as `jvmTest` and as `wasmJsTest` | <https://kotlinlang.org/docs/multiplatform/compose-test.html> |
| kotlin-logging 8.0.7 and kotlinx-serialization-json 1.13.0 publish `wasm-js` artifacts, and kotlinx-coroutines 1.11.0 publishes that variant too | Maven Central: <https://central.sonatype.com/artifact/io.github.oshai/kotlin-logging-wasm-js/>, <https://central.sonatype.com/artifact/org.jetbrains.kotlinx/kotlinx-serialization-json-wasm-js>; web-target findings `:47` |
| The JDK has an HTTP server of its own: the module `jdk.httpserver`, since Java 9, "Defines the JDK-specific HTTP server API", and its package `com.sun.net.httpserver` is "a simple high-level Http server API, which can be used to build embedded HTTP servers" | Java SE 21 API, <https://docs.oracle.com/en/java/javase/21/docs/api/jdk.httpserver/module-summary.html> |

## 3. Assumptions

| # | The design relies on | If it is false |
|---|---|---|
| A1 | GitHub accepts `.dashboards` as a repository name, and GitHub Pages serves a project site, the web application under it included, at an address that carries that name. | The repository takes another name. |
| A2 | A Gradle build in a folder named `.dashboards` works once its settings name the root project, also as an included build of another repository. Unit 11 proves it. | The repository takes another name, or its checkouts another folder name. |
| A4 | SpartanUI and SpartanGraphics deliver what their plans state, and a Kotlin Multiplatform composite build works across the three repositories, which the split plan itself names a risk (`SpartanUI/docs/plans/spartan-libraries-split.md:394`). | Unit 31 waits, or changes its realisation. Units 1 to 29 are not affected. |
| A5 | The vocabulary has a term for everything the first boards draw. | The term is added to `ui.md` first (`ui.md:37-39`); until then that part of the board is left to the HTML board. |
| A6 | The skill's fixture boards carry no name that R-126 lists and no private repository's name, as every board must, so they can be copied into a public repository. | The copies are reworded before they are committed. |
| A7 | Reading the largest board's data and making its tree again takes well under the few seconds between two events of a run, on the JVM and in a browser. Units 15 and 17 measure it. | Only the Tab that is shown is made again, or only the part whose data changed. |
| A8 | Windows reports file changes in the checkouts, worktrees on another drive included. Unit 19 proves it. | The Workspace reader looks again on a timer. |
| A10 | The repository is public. | It is named on no board, and its site, the web application on it and its Maven Central publication are reconsidered. |
| A11 | kotlinx.serialization's JSON library, kotlinx.coroutines and kotlin-logging 8.0.7 build for the `jvm` and `wasmJs` targets at the Kotlin version the build framework carries. Their artifacts for both exist (section 2.7); unit 11 proves the build. | The decoding is hand-written, or the library that fails is kept out of shared code. |
| A12 | Compose Multiplatform at its stable release builds with the Kotlin and the Gradle of the build framework's release, for `jvm` and `wasmJs`, through the framework's conventions. Unit 21 proves it. | Module 3 takes the Compose release that matches the framework's Kotlin, or waits for a framework release on a Kotlin that Compose supports. |
| A13 | Compose's UI tests for the desktop run on the hosted runners, which have no GPU. Unit 21 proves it. | The Board renderer is tested through what it computes, and looked at by hand, as SpartanGraphics' renderer is. |
| A14 | The hosted runners' headless browser runs the `wasmJs` tests. Unit 21 proves it. | Continuous integration compiles the web application and builds its distribution only; it is checked by hand and on the project site. |
| A15 | Whoever opens the web application uses a browser with WasmGC (section 2.7). | That browser is not served. What would serve it is a `js` build beside the `wasmJs` one (section 2.7), and the Kotlin modules have no Kotlin/JS target (section 1; follow-up F11). |
| A16 | Reading a store's index again every second or two over the loopback address costs little enough to be the web application's only notice of a change. Unit 27 measures it. | The local server gains a channel that pushes a notice of each change. |
| A17 | The build framework's first release and its multiplatform library plugin arrive (its issues 14 and 15), and that plugin builds, tests and publishes a library with a `jvm` and a `wasmJs` target. Unit 11 proves it. | Units 11 to 32 wait. If the plugin leaves `wasmJs` out, the library's `wasmJs` target, the web application and the local server wait for the framework release that adds it, and the library's JVM side and the Compose desktop application land first. |
| A18 | The build framework takes on a convention for a Compose module and one for a module that is an application, neither of which is on any plan of it (section 2.6). Unit 21 proves both. | Modules 3 and 4 wait for them. Carrying those conventions in the modules' own scripts is build logic of the repository's own, which section 1 rules out, and would be a new call. |
| A19 | SpartanUI takes the vocabulary's Line and every specific element the four boards use into its own plan, and SpartanGraphics draws what those are built from. | Unit 31 waits. The SpartanUI application builds none of them itself (section 8.4). |
| A20 | A kind's two definitions can be held to one golden tree: what a definition counts, orders, rounds and words comes out the same in JavaScript and in Kotlin. Units 15 to 18 prove it, kind by kind. | The contract carries the figure as a number and states its rounding, and its wording follows one stated rule in both definitions. |

## 4. Non-goals

- **No change to the dashboards skill, its boards or its rules.** How the skill takes the JavaScript library
  later is the follow-ups of section 11.
- **No retirement of the HTML boards.** A committed board stays one self-contained file that opens from disk.
  The applications stand beside it.
- **No state board drawn by an application.** A system board's script object and hand-written Panels need a
  data form first (follow-up F1). Until then an application hands a state board to the browser, or says where
  it is.
- **No board is written from Kotlin.** The Kotlin modules read a board's data and never write it, and their
  models of that data are internal to the definitions (follow-up F9).
- **No single source for a board's logic.** Each kind of board has a definition in JavaScript and one in
  Kotlin, each written by hand and both held to the same golden trees. Nothing generates one from the other
  (section 10).
- **No finding, watching or serving of boards in JavaScript.** Module 1 reads one board's data at a time. In
  this repository the boards of a machine are found, followed and served by the Kotlin modules alone.
- **No Kotlin/JS target.** A Kotlin/JS reader, such as OrganizationPage's front end, and a browser without
  WasmGC are not served (follow-up F11).
- **No board's element tree is committed, and none is kept on disk.** A tree is made from the board's data in
  the program that shows it. The golden trees among the contract's fixtures are test data, not boards.
- **No editing.** The applications show boards and change nothing in any checkout.
- **No element built in the SpartanUI application.** It draws with SpartanUI's own elements or it waits
  (section 8.4).
- **Not in the first applications:** sound, the progress notes, and the Source Tab's plan forms (follow-up F7).
  The SpartanUI application also leaves out text selection and copy, and keyboard and screen-reader access
  beyond what SpartanUI offers.
- **No Android or iOS target**, though Compose Multiplatform has both, and no library that draws boards for
  other applications (follow-ups F10, F11).
- **No public site over the organization's own boards.** The web application shows the machine's boards from
  the machine, and the contract's fixture boards on the project site (follow-up F12).
- **No bridge between Compose and the Spartan libraries.** Neither draws inside the other.
- **No replacement of the browser checks** of the HTML boards.
- **Nothing on npm, and no installer,** in the first releases (section 8.8).

## 5. The repository's layout

```
.dashboards/                     the checkout's folder; the Gradle root project is named "dashboards"
├── contract/                    the shared contract: data only, no build module
│   ├── schema/                  board-elements/1 and board-index/1, as JSON Schema
│   ├── tokens/                  the token sets and the palette
│   └── fixtures/                fixture boards' data under a board index, each one's golden tree, invalid documents
├── dashboards-js/               module 1: JavaScript
│   ├── src/elements/            the element tree
│   ├── src/kinds/               the board kinds and their registry
│   ├── src/boards/<kind>/       one board definition per kind
│   ├── src/preview/             the plain HTML rendering of a tree
│   ├── src/cli/, bin/           the tooling
│   └── test/<set>/              one folder per named test set
├── dashboards-core/             module 2: the Kotlin library's shared code, package com.spartanlabs.dashboards
├── dashboards-desktop/          module 2: the library's desktop module, package com.spartanlabs.dashboards.desktop
├── app-compose/                 module 3: what the two Compose applications share, package com.spartanlabs.dashboards.compose
├── app-compose-desktop/         module 3: the Compose desktop application
├── app-compose-web/             module 3: the Compose web application
├── app-compose-server/          module 3: the local server, which serves the web application on the machine
├── app-spartan-desktop/         module 4: the SpartanUI application, package com.spartanlabs.dashboards.spartan
├── settings.gradle.kts          the root project's name, the repositories, the modules
├── build.gradle.kts             the root script: the plugins' lines and the Dokka aggregate
├── gradle/libs.versions.toml    the version catalog of the repository's own dependencies
├── kotlin-js-store/             the lock file of the wasmJs target's npm packages
├── docs/                        plans/, dashboards/, brand/, dokka/styles/
└── website/                     the project site's landing page
```

The dot stands in the repository's name alone. Every build identity leaves it out: the Gradle root project
`dashboards`, the artifacts `dashboards-*` under the group `io.github.spartanlaboratories`, the packages under
`com.spartanlabs.dashboards`, and the npm name `@spartanlaboratories/dashboards`. The repository is public,
under Apache-2.0, as SpartanUI and SpartanGraphics are.

A module of the request is one or more Gradle projects. Module 2 is the two the organization's rule for a
multiplatform library asks for, a core and a desktop module. Module 3 is the three of Compose Multiplatform's
own project template, what is shared and one application for each platform (section 2.7), and the local server
beside them. There is no `build-logic` folder: the conventions are the build framework's (section 8.7).

Two toolchains build the repository: Node builds and tests `dashboards-js`, and Gradle builds the Kotlin
modules. Neither build starts the other, and neither takes anything the other made. What the two sides share is
`contract/`, which each reads as files.

## 6. System inventory

Eight terms are used from here on. A board's **element tree** is the board as a tree of the vocabulary's
elements, with no look. Its **elements document** is that tree as JSON. A **board definition** turns one kind
of board's data into its element tree; each kind has one in JavaScript and one in Kotlin. A **golden tree** is
the tree both definitions of a kind must make from one fixture board's data. A **board index** lists the boards
of a set of checkouts. A **store** is a board index and the data documents it names, as files under one
address in the contract's layout: it is what the local server answers from the machine's checkouts and what a
static host serves. An **application** is one of the three programs that show boards: the Compose desktop
application, the Compose web application and the SpartanUI application. The **viewer** is the person in front
of one. `boards.md` gains these names before any committed text uses them (section 8.8).

### 6.1 The contract (`contract/`)

- **Responsibility.** States the form of the documents the modules exchange or are held to, and nothing about
  any one board.
- **Owns.**
  - `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the
    inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and
    its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the
    element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a
    Group places its children (in a column, in a wrapping line, in a grid, or on a canvas at given positions),
    and at most one action from a closed list (select a key, show a Tab, open or close a Disclosure, set a
    Switch, open a board, open a link, open a file). What a Tab, a Disclosure or a Switch can show is all in
    the tree, so an action never needs the board's data. A time is carried as its UTC stamp, and each renderer
    shows it in the viewer's zone, as the boards do (`GUIDANCE.md:573-576`).
  - `board-index/1`: the boards of a set of checkouts. Per repository: each board's kind and title, the key of
    each data document it is made from, where its data and its HTML board are on the machine, whether it
    follows a live run, and a revision that changes whenever its data does.
  - The store layout: the index under one fixed name, each data document under its key, as the file its
    board's writer left, and nothing a reader has to list a folder for. A store is therefore the same thing in
    a folder, on a static host and behind the local server.
  - The token sets and the palette: the twelve system slots, plain and neutral, the status scales, each with
    its light and its dark value, as `GUIDANCE.md:19-60` states them.
  - The fixtures: fixture boards' data under a board index of their own, so that the fixtures are themselves a
    store; each fixture board's golden tree; and hand-written valid and invalid documents.
  - The rule for versions: a document names its schema; a reader accepts its major, ignores a field it does
    not know, and draws an element kind it does not know as the boards' own one-line fallback
    (`GUIDANCE.md:300`). The contract has no version line: a schema's major is its version, and each module's
    release says which majors it reads and writes.
- **Does not own.** What an element is (`ui.md`), how the boards use it (`boards.md`), how a board's data
  becomes elements (a board definition), the form of a board's data (the skill's; section 8.1), or any look
  (each renderer).

It is a folder at the root and no fifth module. Each language writes its types of these documents by hand and
is held to the same schemas and fixtures; nothing is generated from the contract.

### 6.2 Module 1: `dashboards-js`

Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no
dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one
source it gives the package and one self-contained file that a consumer can run or `require`.

| System | Responsibility | Placement | Owns | Does not own |
|---|---|---|---|---|
| **Elements** | Builds a board's element tree and checks a tree against the contract. | `src/elements/` | One constructor per element kind, returning plain immutable values; the validation that returns a list of problems. | Any board's content; any markup. |
| **Board kinds** | Names each kind of board and the data documents it is made from. | `src/kinds/` | The registry a kind is added to; the kind ids, which are `boards.md`'s (`boards.md:34-38`); which kind a data document belongs to, by the schema it names. | Reading or drawing a kind. |
| **Board definitions** | Each turns one kind of board's data into its element tree. | `src/boards/work-board/`, `org-work-board/`, `plan-board/` | Reading that kind's data into a checked model; what the board derives from it; making the tree. One definition per kind, registered with Board kinds. | Writing the board's data (the skill's writers); the HTML board; the Kotlin definition of the same kind, which stands beside it. |
| **Preview** | Draws any element tree as one plain, self-contained HTML file, to look at. | `src/preview/` | A generic drawing of each element kind. | The boards' look; it is not a board and replaces no template. |
| **Tooling** | Runs the systems of this module from the command line. | `src/cli/`, `bin/` | The `elements` command, one board's data into its elements document; the `preview` command; the refusal of an option it does not know; the one built file that carries all of module 1. | Finding the boards of a checkout, watching them and serving them, none of which module 1 does; any state between two runs. |

Elements, Board kinds and Board definitions are pure: they read no file and no clock, so the same code can
later run in a board's own script. The other two systems touch the machine. Nothing in a Kotlin module calls,
starts or reads the output of any of the five.

> **Noted 2026-12-25 ([issue 7](https://github.com/SpartanLaboratories/.dashboards/issues/7)):** as built, the
> Preview reads no file and no clock either, and returns its page as text. It takes one thing from Node, the hash
> of the page's script, so it runs in Node alone. The Tooling reads and writes the files, and calls the validation
> of Elements itself, an arrow the chart of [section 7](#7-interactions) does not show.

### 6.3 Module 2: the Kotlin library, `dashboards-core` and `dashboards-desktop`

`dashboards-core` is Kotlin Multiplatform with the targets `jvm` and `wasmJs`, all of its code common.
`dashboards-desktop` is a JVM module. Neither depends on a Spartan Labs library or on Compose, so the library
is ordered behind nothing but the build framework, and either kind of application can take it. It has no
Kotlin/JS target (section 1). The library has no web module: it holds no code of the browser's own, as
SpartanUI holds none of any platform's (section 2.3). What a browser needs to reach a store has one consumer,
the Web shell, and stays there until a second one wants it (F11).

| System | Responsibility | Placement | Owns | Does not own |
|---|---|---|---|---|
| **Element model** | Holds an element tree and a board index as Kotlin values, and reads and writes their documents. | `dashboards-core`, `com.spartanlabs.dashboards.elements` | One type per element kind, in a closed family of immutable values that compare by content; decoding that returns a `Result`; the problems of an invalid document. | Any board's data; SpartanUI's element classes and Compose's functions, which the same terms may also name (`ui.md:18-20`). |
| **Palette** | Answers what colour a tone has in a theme. | `dashboards-core`, `…dashboards.palette` | The contract's palette as values; colours as plain numbers. | A colour type of another library; any other part of a look. |
| **Board kinds** | Names each kind of board, the data documents it is made from and where they stand in a checkout. | `dashboards-core`, `…dashboards.kinds` | The registry a kind is added to; the kind ids, which are `boards.md`'s. | Reading a checkout (Workspace reader); what a kind shows (its definition). |
| **Board definitions** | Each turns one kind of board's data into its element tree, in Kotlin. | `dashboards-core`, `…dashboards.boards` | Decoding that kind's data documents into a checked model, which stays internal to the definition; what the board derives from it; making the tree; the problems of data it cannot read. One definition per kind, registered with Board kinds. Pure: no file and no clock. | Writing a board's data; the JavaScript definition of the same kind; any drawing. |
| **View state** | Holds what a viewer has open on a board and carries it over when the board's tree is replaced. | `dashboards-core`, `…dashboards.state` | The shown Tab of each tablist, the open Disclosures, the position of each Switch, the selection; pure transitions; the rebinding to a new tree by the elements' keys. | Scroll positions and anything else of one renderer. |
| **Browsing** | Holds what is open in an application: the repositories and their boards, the open board, the way back, and what following a link means. | `dashboards-core`, `…dashboards.browse` | Pure transitions over the board index; the verdict that a board, a part or a document is not drawn and is handed off. | Performing a hand-off; drawing. |
| **Board source** | Is the seam through which an application obtains the index and the trees, and learns of a change. | `dashboards-core`, `…dashboards.source` | The interface and an in-memory implementation. | Where the boards' data is, which belongs to whoever implements it. |
| **Workspace source** | Implements the board source over the boards of a set of checkouts, which it reaches through an interface that says how to read the index, how to read one data document and when to look again. | `dashboards-core`, `…dashboards.source` | That interface; having each board's definition make its tree; telling what changed by the index's revisions; keeping the board last shown when new data cannot be read or turned into a tree. | Files, web addresses, timers and watching. |
| **Settings** | Keeps which folders hold the viewer's checkouts, and what an application remembers for the viewer: the theme, whether the inspector is shown. | `dashboards-desktop`, `…dashboards.desktop.settings` | A file in the per-account configuration folder of the operating system, the same for both desktop applications and for the local server. | Anything inside a checkout. |
| **Workspace reader** | Finds the boards of the configured folders and gives the Workspace source their index and their data. | `dashboards-desktop`, `…dashboards.desktop.workspace` | The reading of a checkout's folders and of the skill's live markers (`plan/RULES.md:54-58`); each board's newest copy on the machine; the index and its revisions; reading a data document whole; watching the folders, and saying when to look again. | What a board shows; decoding; any write. |
| **Opener** | Opens a file or a web address with the operating system's default program. | `dashboards-desktop`, `…dashboards.desktop.open` | The request to the operating system. | Deciding what is handed off (Browsing). |

Six of the eight systems of `dashboards-core` are pure; Board source and Workspace source are the two that
carry the notice of a change. Board definitions runs the same code on the JVM and in a browser, so a board's
tree is made where the board is shown, and no tree is carried from one program to another.

### 6.4 Module 3: the Compose applications

Four Gradle projects, none of them published: `app-compose` (the targets `jvm` and `wasmJs`, all code common),
`app-compose-desktop` (JVM), `app-compose-web` (`wasmJs`) and `app-compose-server` (JVM). The module is closed:
nothing in it is a library surface. It holds no board's logic: each board's element tree is made by the
board's definition in module 2 (section 6.3). Everything a board shows is drawn by Compose from that tree;
nothing is ported from a template's markup or styles, and no web view is used.

- **The web target** is `wasmJs` alone.
- **The components** are Compose's foundation with a Theme of the module's own, and no Material component: the
  boards' look is their own colour coding.
- **The desktops.** Windows is built, tested and run; macOS and Linux are compiled only, as the Spartan
  libraries do (split plan `:46`).
- **Beyond the SpartanUI application's first window**, the Compose applications give text selection and copy,
  keyboard reach of every control, and what assistive technology is told, all of which Compose provides.

| System | Responsibility | Placement | Owns | Does not own |
|---|---|---|---|---|
| **Theme** | States the boards' look in Compose's terms. | `app-compose`, `…dashboards.compose.theme` | Each tone's colour in the light and the dark theme, from the Palette; the text roles' faces, sizes and weights; spacing and corners; how a Pulse and a Switch's knob move, and that they hold still when reduced motion is asked for; the faces the applications ship, with their licences. | A tone's meaning (the contract); any element's content. |
| **Board renderer** | Draws one board's element tree, in its view state, as Compose UI. | `app-compose`, `…dashboards.compose.board` | An internal registry with one renderer per element kind; how each placement of a Group becomes a Compose layout, a long list drawn only where it is in view; the inspector; an element's action passed to View state or to Browsing; the one-line fallback; keyboard reach, text selection and what assistive technology is told. | Where a tree comes from; the look's values (Theme); what stands around a board. |
| **Workspace view** | Draws what Browsing has open, and what stands around a board. | `app-compose`, `…dashboards.compose.workspace` | The list of repositories and boards; the bar over a board (where the viewer is, the live indicator, the inspector Switch, the theme Switch); what is said when there is no board, when a source fails, and in place of a board or part that is not drawn; the adaptation to the width it is given. | Obtaining boards, remembering the viewer's choices, handing off, and knowing what the system asks for (the dark theme, reduced motion, the time zone), each of which its shell gives it; the window or the browser page. |
| **Desktop shell** | Runs the Compose application in a desktop window over the machine's boards. | `app-compose-desktop`, `…dashboards.compose.desktop` | The entry point and the window; the wiring of Settings, Workspace reader, Workspace source and Opener; what the operating system asks for; the first choice of folders; the distributable, with the Compose runtime for the machine's system. | Anything the web application also needs. |
| **Web shell** | Runs the Compose application in a browser over the store its own address offers. | `app-compose-web`, `…dashboards.compose.web` | The host page and the entry point; a store behind a web address, for the Workspace source: the index and a data document read relative to the page, and a timer that says when to look again; the viewer's choices in the browser's storage; what the browser asks for; a link handed to the browser, and a file named by where it is on the machine; the faces loaded before the first board, and no fallback font fetched from another host; the distribution, a folder of static files. | Serving those files (the Local server, or any static host); finding boards on a machine. |
| **Local server** | Serves the web application and a store of the machine's boards to a browser on the same machine. | `app-compose-server`, `…dashboards.compose.server` | The program's entry point and command line; the wiring of Settings and a Workspace reader; listening on the loopback address only, on the JDK's own HTTP server (section 2.7); answering reads only, for the store and the application's files only, and only a request addressed to the name it listens on; the media types a WebAssembly application needs; its distribution, which carries the web application's. | Making a tree (the browser does); the application's files (`app-compose-web` builds them); any file of a checkout that the index does not name as a board's data. |

The Local server has no window and needs no Node: it is the one program a browser on the machine needs
running.

### 6.5 Module 4: `app-spartan-desktop`

A JVM application on a JDK 21 toolchain. It is closed: nothing in it is a library surface. What it shares with
the Compose desktop application is all in module 2: the element model, the palette, the board definitions, view
state, browsing, the workspace source and the three systems of `dashboards-desktop`. It builds no element:
each element kind of a tree is drawn by the SpartanUI element the vocabulary gives the same name (section 8.4).

| System | Responsibility | Placement | Owns | Does not own |
|---|---|---|---|---|
| **Layout** | Places a board's elements in a width: columns, wrapping lines, grids, canvases, wrapped text, and what is in view. | `…dashboards.spartan.layout` | Placed boxes, from a tree, its view state, a width and a text measure it is given. Pure; no SpartanUI type. | Drawing; measuring text itself. |
| **Realisation** | Turns placed boxes into SpartanUI's elements. | `…dashboards.spartan.realise` | For each element kind, its mapping onto the SpartanUI element of the same name; the theme's look, in what those elements offer. | Any element: every one is SpartanUI's. |
| **Shell** | Opens the window and runs the application. | `…dashboards.spartan.shell` | The window and frame loop through `graphics-desktop`, input, the wiring of Browsing, the Workspace source and `dashboards-desktop`, the chrome around a board (the repository list, the theme Switch, the inspector Switch), the LWJGL natives for the machine's system (split plan `:131`). | A board's content. |

Layout has no counterpart in module 3: Compose lays out, measures text and scrolls itself, and SpartanUI's
plan leaves layout containers out (section 2.3).

## 7. Interactions

```mermaid
flowchart LR
  subgraph machine["Checkouts on the machine (existing)"]
    data["Board data<br/>board.json, plan.json"]
    html["HTML boards"]
  end
  subgraph contract["contract/"]
    schema["Schemas, store layout, tokens"]
    fixtures["Fixtures<br/>board data, golden trees"]
  end
  subgraph js["Module 1: dashboards-js"]
    el["Elements"]
    kinds["Board kinds"]
    defs["Board definitions"]
    prev["Preview"]
    cli["Tooling"]
  end
  subgraph core["Module 2: dashboards-core"]
    kel["Element model"]
    kpal["Palette"]
    kkinds["Board kinds"]
    kdefs["Board definitions"]
    kstate["View state"]
    kbrowse["Browsing"]
    ksrc["Board source"]
    kws["Workspace source"]
  end
  subgraph desk["Module 2: dashboards-desktop"]
    set["Settings"]
    wsr["Workspace reader"]
    opener["Opener"]
  end
  subgraph compose["Module 3: app-compose"]
    theme["Theme"]
    brend["Board renderer"]
    wview["Workspace view"]
  end
  cdesk["Module 3: Desktop shell<br/>app-compose-desktop"]
  cweb["Module 3: Web shell<br/>app-compose-web"]
  csrv["Module 3: Local server<br/>app-compose-server"]
  subgraph spartan["Module 4: app-spartan-desktop"]
    lay["Layout"]
    real["Realisation"]
    shell["Shell"]
  end
  subgraph libs["Spartan libraries (other repositories)"]
    ui["SpartanUI ui-core"]
    gcore["graphics-core"]
    gdesk["graphics-desktop"]
  end
  cmp["Compose Multiplatform (JetBrains)"]

  defs --> el
  defs --> kinds
  prev --> el
  cli --> defs
  cli --> prev
  cli -- "reads one board's data" --> data
  el -. "held to" .-> schema
  kel -. "held to" .-> schema
  defs -. "tests write and compare" .-> fixtures
  kdefs -. "tests make and compare" .-> fixtures
  kel -. "tests read" .-> fixtures
  brend -. "tests draw" .-> fixtures
  kdefs --> kel
  kdefs --> kkinds
  kws --> ksrc
  kws --> kkinds
  kws --> kel
  kstate --> kel
  kbrowse --> kel
  wsr -- "reads and watches" --> data
  wsr --> kws
  opener -- "hands off" --> html
  theme --> kpal
  theme --> cmp
  brend --> theme
  brend --> kel
  brend --> kstate
  brend --> cmp
  wview --> brend
  wview --> kbrowse
  wview --> ksrc
  wview --> cmp
  cdesk --> wview
  cdesk --> kws
  cdesk --> set
  cdesk --> wsr
  cdesk --> opener
  cdesk --> cmp
  cweb --> wview
  cweb --> kws
  cweb --> cmp
  cweb -- "reads a store over HTTP" --> csrv
  csrv --> set
  csrv --> wsr
  lay --> kel
  lay --> kstate
  real --> lay
  real --> kpal
  real --> ui
  shell --> real
  shell --> kbrowse
  shell --> kws
  shell --> set
  shell --> wsr
  shell --> opener
  shell --> gdesk
  ui --> gcore
  gdesk --> gcore
```

Arrows point from a system to what it depends on or acts on. No arrow runs between `dashboards-js` and a Kotlin
module: neither side calls the other, starts it or reads what it wrote. Both are held to the contract, and the
two definitions of a kind to the same golden trees. No arrow runs between module 3 and module 4, or between
Compose Multiplatform and the Spartan libraries. The Workspace source reaches a board's definition through
Board kinds, where the definition is registered.

**What crosses each boundary.**

| Between | Direction | What crosses | Kind | Contract |
|---|---|---|---|---|
| Board definitions and Elements, in JavaScript | definitions call | element values | call | the element constructors |
| A definition and its kind's data, in either language | the definition is given | the board's data documents, whole | value | the data as the skill writes it; not a contract of this repository (section 12) |
| The two definitions of a kind | neither calls the other | nothing when they run; in their tests, a fixture board's data in and its golden tree out | shared test data | `board-elements/1` and the golden trees |
| Tooling and a board's data | tooling reads | one data file | file read | the data as the skill writes it |
| Workspace reader and a checkout | reader reads and watches | the boards' data files and the skill's live markers; change events | file read | the data and the markers as the skill writes them; not a contract of this repository |
| Workspace source and what gives it a workspace: the Workspace reader on a desktop, the Web shell's store in a browser | source calls; a notice comes back | the index, a data document, time to look again | call and event | the interface the Workspace source owns |
| Workspace source and Board definitions | source calls, through Board kinds | data documents in; a tree, or the problems of data that cannot be read, out | call | pure functions |
| A workspace and the rest of an application | through Workspace source and Board source | a decoded index, trees, notice of a change | call and event | the Board source interface |
| Local server and a browser | the browser asks | the store's documents and the web application's files, read-only | HTTP on the loopback address | the store layout behind a web address |
| Web shell and the host that served it | web shell reads, and reads the index again on a timer | the index, and each data document whose revision changed | HTTP | the same |
| Workspace view or Shell, and Browsing | the application calls | a transition and the state it returns; what is to be handed off | call | pure functions |
| Board renderer or Layout, and View state | the application calls | a transition and the state it returns | call | pure functions |
| Board renderer and Compose | the renderer declares | Compose UI, changed on Compose's own thread only | call | Compose Multiplatform's API |
| Layout and Realisation | realisation calls | placed boxes | call | internal |
| Realisation and SpartanUI | realisation calls, on the render thread only | SpartanUI elements made, replaced, removed | call | SpartanUI's API; its tree changes only on the render thread (split plan `:174`) |
| Shell and `graphics-desktop` | shell calls; frames and input come back | the window, a frame, an input event | call and event | SpartanGraphics' platform contracts |
| An application and what it does not draw | Opener on a desktop, the browser on the web | a board's HTML file, a link, a document; on the web a file is named, not opened | the operating system, or a new browser tab | a file or web address |
| `app-compose-server`'s build and `app-compose-web` | the build reads | the web application's distribution | build input | a folder of static files |
| The project site's build, `app-compose-web` and the contract | the workflow reads | the web application's distribution; the fixtures, which are a store | build input | the store layout |
| A Kotlin module's build and the build framework | the build applies | convention plugins, at one released version | build input | the framework's plugin ids and settings |

**A live change, end to end.**

```mermaid
sequenceDiagram
  participant W as A writer of the board (existing)
  participant D as The board's data file
  participant P as Workspace reader
  participant H as Web shell (in a browser only)
  participant S as Workspace source
  participant F as The board's definition
  participant V as View state
  participant U as Board renderer, or Layout and Realisation
  W->>D: writes the data through a rename
  D-->>P: change seen
  P->>P: moves the board's revision in the index
  alt in a desktop application
    P->>S: time to look again
    S->>P: reads the index and the data that changed
  else in a browser
    H->>P: reads the index again on its timer, through the Local server
    H->>S: time to look again
    S->>H: reads the index and the data that changed
  end
  S->>F: the data
  F-->>S: the element tree, or the problems of data it cannot read
  S->>V: rebinds the open board's state to the new tree
  V-->>U: the tree and its state
  U->>U: draws what changed
```

Each watch is debounced. A data document is always whole when it is read, because its writer puts it in place
by a rename (`plan/scripts/fill.js:3-5`). Data that cannot be read or turned into a tree leaves the board last
shown on the screen, with what is wrong said beside it. The elements' keys, and values that compare by content,
let a renderer leave alone what did not change. Nothing of this repository writes into a checkout.

**The order across repositories.**

```mermaid
flowchart LR
  A["This repository<br/>units 1 to 10<br/>the contract and module 1"]
  BF1["Build framework<br/>its first release (issue 14)"]
  BF2["Build framework<br/>multiplatform library plugin (issue 15)"]
  BF3["Build framework<br/>conventions for a Compose module<br/>and for an application (no issue yet)"]
  K["Units 11 to 20<br/>the Gradle build, module 2, the project site"]
  CM["Units 21 to 29<br/>module 3, and the first releases of modules 2 and 3"]
  GT["GeneralTools issue 7<br/>multiplatform GeneralTools"]
  G1["SpartanGraphics G1"]
  G24["SpartanGraphics G2 to G4"]
  G5["SpartanGraphics G5<br/>graphics-desktop"]
  P2["SpartanGraphics phase 2<br/>real fonts"]
  P67["SpartanGraphics phases 6 and 7<br/>rounded Boxes, Lines"]
  U1["SpartanUI U1"]
  U25["SpartanUI U2 to U5"]
  UE["SpartanUI<br/>Line and the specific elements<br/>the boards use (no stage yet)"]
  LAY["Unit 30<br/>Layout"]
  WIN["Units 31 and 32<br/>the SpartanUI window"]

  A -- "the contract and the golden trees" --> K
  BF1 --> BF2
  BF2 --> K
  K --> CM
  BF3 --> CM
  GT --> G24
  G1 --> G24
  G24 --> G5
  G1 --> U1
  U1 --> U25
  G24 --> U25
  U25 --> UE
  P67 -. "what a Line and a rounded Box are drawn with" .-> UE
  K --> LAY
  BF3 --> LAY
  U25 -. "held until U2" .-> LAY
  LAY --> WIN
  G5 --> WIN
  UE --> WIN
  P2 -. "legible text" .-> WIN
```

Nothing from another repository enters units 1 to 10. Into units 11 to 29 the build framework enters, and
nothing else of the organization.

## 8. Integration with existing systems

### 8.1 The dashboards skill (`skills/dashboards/`)

**How they meet.** In this work, on one side only: the definitions and the Workspace reader read the data files
the skill's writers leave in a checkout (`docs/plans/board.json`, each `plan.json`, the org work board's
`board.json`, and their live copies under `docs/plans/.live/`), and an application hands a board it does not
draw to the skill's HTML board. The skill does not know the repository exists, and nothing of the skill moves
in this work. Its scripts take the JavaScript library afterwards (F2), as one built file of `dashboards-js`
copied into the skill at a named version and checked by its hash, so that the skill still runs from a clone
with nothing installed.

**The seam R-126 draws.** The skill's rules and its event writers name what no other repository may commit
(section 2.1). What moves into `.dashboards`, now or later, is what describes a board in its own terms: its
data, what is derived from it, its elements. What describes how the work is run stays in the skill's repository.

**What a definition takes from a template.** Each kind's two definitions are ports of what its template's
renderer reads and derives: which Tabs, Rows, Cells and Tiles a board has, and what stands in them. The
JavaScript definition is written first, from the template. Its golden trees, read through as a board in the
preview, are what the Kotlin definition is then written to.

**What module 3 takes from a template.** Nothing of its markup and nothing of its styles. The Theme and the
Board renderer are written to the boards' rules, which stay where they are: the colour coding and the Legends
(`GUIDANCE.md` §1 and §2), what a board remembers and what moves (section 2.1), and the vocabulary's definition
of each element (`ui.md`). Where the rules fix a look, the Compose applications keep it. Where they leave it to
a template (sizes, spacing, corners), the Theme sets it in Compose's terms.

**Adoption.** Each file of the skill, with what becomes of it. "Port" means the rule is written again in the
repository from this file, which itself stays as it is; a follow-up (F-n, section 11) says when the file itself
changes.

| Existing file | What it is | Verdict |
|---|---|---|
| `templates/work/board.html` | the repository work board: its renderer and its styles | **Noted 2026-12-25 ([issue 8](https://github.com/SpartanLaboratories/.dashboards/issues/8)):** this board's Source Tab, its data file as text, is left out; its form as elements is part of F7. In scope now as a port of the renderer, in both languages: unit 5 writes its JavaScript definition from it, and unit 15 its Kotlin definition, to unit 5's golden trees. Its styles are ported nowhere (above). The template: F3, then F4 |
| `templates/work/org-board.html` | the org work board: its renderer and its styles | **Noted 2026-12-26 ([issue 9](https://github.com/SpartanLaboratories/.dashboards/issues/9)):** this board's Source Tab, its data file as text, is left out; its form as elements is part of F7. In scope now as a port of the renderer (units 6 and 16). The template: F3, then F4 |
| `templates/work/dashboard.html` | the issue and tracking board: its renderer and its styles | In scope now as a port of the renderer (units 7 and 8, then 17 and 18; its Source Tab is left out, F7). The template: F3, then F4 |
| `templates/state/system.html`, `templates/state/supersystem.html` | the state boards: their renderers and their styles | Follow-up F1, then F3 and F4 |
| `templates/work/plan.json`, `templates/work/board.json` | the shapes of the work boards' data | In scope now: the reference both languages' models are read from (units 5 and 7, 15 and 17). The files stay |
| `templates/state/state.json`, `templates/state/systems.json` | the shapes of the state boards' data | Follow-up F1 |
| `templates/work/org-board.repositories.json` | the org work board's repositories | Stays. It gains this repository when the repository is created (section 8.6) |
| `templates/fonts/*` | the faces the issue and tracking boards set, subset for them, and their licence | In scope now for the Compose applications, which ship the same families under the same licence, from the families' own release and not from these subsets (unit 21). The files: F3 |
| `templates/sounds/board-sound.js`, `templates/sounds/sounds.json` | the HTML boards' sound | Follow-up F3; the applications' sound is F7 |
| `system/scripts/palette.js` | the system palette and the status-hue rule | In scope now as a port: the contract's palette (unit 2). The script reads the contract in F2 |
| `plan/scripts/passnames.js` | the names of the steps and reviews | In scope now as a port, in the definitions that draw them, in both languages (units 5 and 7, 15 and 17); one source for the script, the templates and the JavaScript definitions in F2 |
| `plan/scripts/testslib.js`, `plan/scripts/runrecord.js`, `plan/scripts/timeline.js` | data rules of the Tests Tab, a run's record and the Timeline | In scope now as ports of the reading side, where a definition draws them (units 5 to 8, 15 to 18). The scripts: F2 |
| `plan/scripts/footprint.js`, `plan/scripts/dumpchange.js`, `system/scripts/dumplib.js` | what a landing records: the footprint and the ABI dumps' change | Follow-up F2. The definitions draw what these have already written into the data |
| `system/scripts/statelib.js`, `surfacelib.js`, `figureslib.js`, `consumerslib.js`, `systemtypes.js` | the state boards' data rules and readers | Follow-up F1 for what a definition reads, F2 for the scripts |
| `plan/scripts/lib.js` | the shared helpers of the work boards' scripts, 2,941 lines | In scope now as a port of one rule, the newest board on the machine, into the Kotlin Workspace reader (unit 19). The file: F5 |
| `system/scripts/cliargs.js` | the strict option parser | **Noted 2026-12-23 ([issue 7](https://github.com/SpartanLaboratories/.dashboards/issues/7)):** no port is made. From unit 4 on the tooling refuses an unknown option through `readArguments` (`dashboards-js/src/cli/arguments.js`), which reads the line with Node's own `parseArgs`. In scope now as a port: the tooling refuses an unknown option the same way (unit 9). The file: F3 |
| `plan/scripts/embed.js`, `system/scripts/embed.js` | embedding data into a board, and its sidecar | Follow-up F3 |
| `system/scripts/deviation.js`, `features.js`, `splice.js`, `history.js` | a board against its template | Follow-up F3 |
| `system/scripts/check-board.js` | the browser checker | Follow-up F3 |
| `plan/scripts/mdcopy.js`, `plandoc.js`, `plandoc-render.js`, `sourceviews.js` | the rendered copies of linked Markdown, and the plan document views | Follow-up F3. They produce markup, which no element tree can hold; their form as elements is F7 |
| `plan/scripts/sounds.js` | the clips on the machine, and the one source of the sound code | Follow-up F3 |
| `plan/scripts/progress-index.js`, `plan/scripts/updating.js` | the progress notes' index; the mark of a board being updated | Stay in the skill. No application reads either in this work (F7) |
| `plan/scripts/apply-event.js`, `fill.js`, `new.js`, `board.js`, `org-board.js`, `check.js`; `system/scripts/apply-state.js` | the writers, the generators and the data checker | Follow-up F5. Until then they stay, and the definitions read what they write |
| `plan/scripts/levels.js` | what a board keeps of an issue's sizing, read from the machine's state | Stays in the skill |
| `system/scripts/termrefs.js`, `namerefs.js`, `levelrefs.js`, `privaterefs.js`, `sweep.js`, `sweeplib.js` | the finders of names a board must not carry, and their sweep | Stay in the skill, with the vocabularies they read and the finding tool beside it (`tools/finding/`). They plug into the library's checks in F6 |
| `verify/fixtures/work-board.json`, `work-board-live.json`, `org-work-board.json`, `tracking.plan.json`, `sub-issue.plan.json`, `live-issue.plan.json`; `plan/examples/38-handshake-empty-name/plan.json` | fixture boards' data | In scope now as ports: copied into `contract/fixtures/` as the input of both definitions of their kind (units 5 to 7), once the commit scan passes them (A6) |
| `verify/verify-templates.js`, `slots.js`, `slots.json`, `verified.json`, `commentscan.js`, `scratch.js`, `childexit.js`, `browser-view-follow.js`, the 130 `verify/cases-*.js`, `verify/prp/`, the rest of `verify/fixtures/` | the verification of the templates and scripts | Follow-up F3: they move with what they verify, never before it |
| `system/examples/webtools-udp/`, the rest of `plan/examples/38-handshake-empty-name/` | worked examples | Follow-up F1 and F3 |
| `SKILL.md`, `GUIDANCE.md`, `system/RULES.md`, `plan/RULES.md` | the rules | Stay in the skill's repository for good. The Theme and the Board renderer are written to them. One rule gains a clause when the first definition lands (section 8.8) |

No Kotlin code of the organization reads a board's data (section 2.1), so nothing in Kotlin stands beside the
library's definitions to adopt them.

### 8.2 The vocabularies (`SpartanUI/docs/nomenclature/ui.md`, `.github/policy/nomenclature/boards.md`)

The contract's element kinds are `ui.md`'s terms and nothing else. Unit 2 adds a check that fails a kind that is
not a term of that file, read from a checkout of SpartanUI when one stands beside the repository and from a
copy pinned by commit otherwise. A kind is added to the contract only after its term is in `ui.md`
(`ui.md:37-39`). The systems of this design are named so that none carries a word `boards.md` retires, because
the repository's own state boards will show their names. Neither file changes in this work, save the names
`boards.md` gains (section 8.8).

### 8.3 Compose Multiplatform

**How they meet.** Module 3 depends on Compose Multiplatform's runtime, foundation, UI and resources
libraries, through the Compose Gradle plugin and the Compose compiler plugin, which the build framework's
convention for a Compose module applies (section 8.7): `app-compose` for the `jvm` and `wasmJs` targets;
`app-compose-desktop` with the desktop runtime for the machine's system added, a library for each system as
LWJGL's natives are for module 4; `app-compose-web` as the browser distribution. `app-compose-server` and every
module outside module 3 are free of Compose, and no Compose type appears in module 2 or in the contract.

**What it draws that the Spartan libraries cannot yet.** Every element kind, from the first release: columns,
wrapping lines, grids and long lists; text in real faces, measured and wrapped; rounded corners; Lines,
straight or curved, and so Arrows, Tracers and Orbits; a dashed outline, the boards' mark of what is planned;
scrolling; focus by keyboard and what assistive technology is told; text selection. The contract is therefore
drawn in full by a Kotlin application long before module 4 can draw it (section 8.4).

**What it constrains.**

- *Versions.* The Compose compiler plugin has the Kotlin plugin's version, and Compose 1.13.0 needs Kotlin
  2.4.20 or later for the web (section 2.7). The Kotlin is the build framework's, so Compose is pinned to a
  release that supports the Kotlin of the framework release the repository applies, and the two pins move
  together. At this writing that is Kotlin 2.5.0 and Compose Multiplatform 1.13.0.
- *The web application is served.* A browser gives a file opened from disk an opaque origin, and the
  application fetches its runtime, its faces and the store (section 2.7). It is served from the machine by the
  Local server and from the project site, and from no other place in this work.
- *The web application draws to a canvas.* The browser's find on page and translation do not reach a board
  drawn there, and assistive technology hears what Compose tells the browser, not HTML elements
  (section 2.7). The HTML board is the form that has them, which is one reason it stays (section 4).
- *Nothing from another host.* Compose's web runtime fetches a fallback font from another host for a character
  its faces lack. The Web shell turns that off and loads the shipped faces before the first board, and the
  faces cover the glyphs the boards write (acceptance 4).
- *The web target's standing.* As a UI framework it is Beta, on a compiler that is Stable since Kotlin 2.5.0,
  whose promise does not cover interoperability with JavaScript (section 2.7). The Web shell keeps its own
  interoperability small and behind interfaces: reading a document, the browser's storage, opening a link, and
  what the browser asks for where no library gives it. It calls the browser's own API through declared
  bindings, so that no JavaScript is written for it.
- *Tests.* The common UI test API is Experimental (A13, A14).

**The organization's Compose precedent.** OrganizationPage draws HTML through the Compose runtime on Kotlin/JS
(section 2.4). Module 3 is the organization's first use of Compose's shared UI, of its Gradle plugin and of the
`wasmJs` target, so unit 21 proves the build (A12) before anything is drawn. Compose HTML is not used here: it
has no desktop target, it is a Kotlin/JS target, and module 3 is one UI for both platforms (section 10).

**How this sits with the web-target findings.**

- The findings choose Kotlin/JS for SpartanGraphics because of a vertex upload its own WebGL renderer makes on
  each flush. Compose brings a renderer of its own, compiled to WebAssembly, and its web target is `wasmJs`,
  with `js` only as the fallback (sections 2.3, 2.7). The two choices answer different workloads and do not
  conflict.
- What the findings conclude for a library holds here: a Compose `wasmJs` application cannot take a `js`-only
  library. `dashboards-core` is built for `wasmJs`, and for no Kotlin/JS target (section 1).
- Since the findings were written, Kotlin/Wasm has become Stable (section 2.7). That meets one of the two
  conditions SpartanGraphics' roadmap sets for publishing its own `wasmJs` (roadmap `:1109-1110`). It is a note
  for that roadmap and changes nothing here.

### 8.4 SpartanUI and SpartanGraphics

**How they meet.** `app-spartan-desktop` depends on `ui-core` and `graphics-desktop`, through a composite build
while they are unreleased and from Maven Central afterwards (split plan `:52`). No other module depends on
either. The dependency enters the repository's build only with unit 31, so modules 1 to 3 are built and
released before the libraries exist.

**The application builds no element.** SpartanUI is the home of the vocabulary's elements: any consumer of it
would want a Card or a Tab. Each element kind of a board's tree is drawn by the SpartanUI element of the same
name, and where SpartanUI has none the application waits for it. What the application holds is the boards'
own: where each element stands (Layout), which SpartanUI element draws it and in what look (Realisation), and
the window (Shell).

**Compose and the Spartan libraries do not meet.** Compose draws through Skia into its own window or canvas.
SpartanUI draws through SpartanGraphics' OpenGL renderer into a GLFW window (section 2.3). Neither hosts the
other, and modules 3 and 4 share no code above module 2. What module 3 gives module 4 is proof, not code: the
contract drawn in full on real boards, and module 2 run by a working application, before the first SpartanUI
element is made.

**Until the libraries exist.** The Compose desktop application is the desktop application: the same boards, on
the same machine, from the same definitions. Nothing of module 4 is built before SpartanUI's element tree
exists (its stage U2), so that no code waits unused.

**What the boards need, against what is planned.**

| The boards need | In the libraries' plans | Until it is there |
|---|---|---|
| `Box`, `Text`, `Image`, `Group`; `Label`, `Panel`, `Button`, `StatBar` | SpartanUI U2 to U4 (split plan `:361-364`) | no window opens |
| Scrolling | SpartanUI U5 (`:365`) | no window opens |
| The vocabulary's Line, and each specific element that stands in a golden tree of units 5 to 8: among Card, TextBoard, Cell, Row, Orbit, Tab, Disclosure, Tile, CodeBlock, Pill, Chip, Badge, Tag, CodeLabel, DualStatePill, Bar, ShareBar, SlotBar, StepBar, Timeline, Ring, Pulse, RingPulse, FillPulse, FullPulse, Arrow, Tracer, Legend and Switch | on no stage of SpartanUI's plan (section 2.3) | unit 31 waits; the application builds none of them |
| What those elements are drawn with: lines, rounded and round Boxes, a StepBar's chevrons | none is among SpartanGraphics' first three shapes (split plan `:99-102`, `:388`); rounded rectangles, lines and circles come after its 1.0 (roadmap `:947-966`) | unit 31 waits for the SpartanUI stage, whatever SpartanUI builds the element from |
| Text in several sizes and weights, wrapped | SpartanGraphics phase 2 (roadmap `:798`) | a board is drawn in one fixed-size bitmap face (split plan `:101`), wrapped with the measure Layout is given |
| A dashed outline, the boards' mark of what is planned | on no phase | a planned part is drawn faded, and its Legend says so |
| Placing in columns, wrapping lines and grids | outside SpartanUI's plan (`:387`) | the application places everything itself (Layout), in the positions SpartanUI's elements take |
| Keyboard reach of every control | outside SpartanUI's plan (`:387`) | the application is used by pointer |
| Opening a link or a file | not a library concern | the application asks the operating system (Opener) |

The third row is new scope for SpartanUI, planned in SpartanUI: its Line and up to twenty-nine specific
elements. The golden trees of units 5 to 8 fix which of them the four boards use.

The window waits until SpartanUI holds the elements of all four boards, and unit 31 is one unit. Cutting that
unit by kind of board is weighed when SpartanUI plans its stages for those elements: the window would then
land with the first kind SpartanUI can draw whole, and a unit would follow for each further kind as its
elements arrive. Which kind would come first depends on an order of elements that SpartanUI has not set, so
no cut is made before then.

### 8.5 GeneralTools

No dependency from this repository. It is on the path to module 4's window only: SpartanGraphics' G2 waits for
its multiplatform release (roadmap `:708`). `dashboards-core` keeps colours as plain numbers so that it needs no
colour type; the Theme converts them to Compose's, and the SpartanUI application to the type SpartanGraphics
exposes.

### 8.6 The org work board and OrganizationPage

The org work board lives in OrganizationPage (`plan/RULES.md:3048-3052`). The Workspace reader reads its
committed and its live `board.json` there, as it reads any checkout. The new repository is itself a repository
of the organization: until `templates/work/org-board.repositories.json` lists it, the generator reports it as
unaccounted (`plan/scripts/org-board.js:191`). OrganizationPage's front end is Kotlin/JS (section 2.4), and
`dashboards-core` has no Kotlin/JS target, so that front end reads no board through the library (F11). Nothing
there changes.

> **Noted 2026-12-26 ([issue 9](https://github.com/SpartanLaboratories/.dashboards/issues/9)):** the org work
> board's tree is made from its one `board.json`, which its generator writes at a landing, so between two landings
> an application shows the board as last written, where the HTML live view reads each checkout's work board again.
> How it follows the runs is open, and is settled with unit 14, which plans the registry and the Workspace source:
> the index names a data document once, so it cannot name a repository's `board.json` under this board too.

### 8.7 The organization's build framework

**How they meet.** Each Kotlin module's script applies the framework's plugins by id, at one released version,
and states the module's own values in `spartanBuild`. The root script names the plugins and holds the Dokka
aggregate, as the framework README has a build of several modules do (`:229-232`). The settings declare the
repositories. `gradle/libs.versions.toml` holds the repository's own dependencies, beside the framework's
published catalog. The Kotlin is the one the framework's release carries, and the wrapper is at the Gradle the
framework is tested on. The repository has no convention plugin and no `build-logic`, and its Build system
records the adoption state "standard" (`.github/policy/nomenclature/systems.md:71`).

**What each module takes, and whether the framework has it.**

| Module | From the framework | In the framework today |
|---|---|---|
| `dashboards-core` (`jvm`, `wasmJs`) | the multiplatform library plugin and the publishing plugin | no: its issue 15, which waits for its first release, its issue 14 |
| `dashboards-desktop` (JVM) | the JVM library plugin and the publishing plugin | on its default branch, unreleased |
| `app-compose` (`jvm`, `wasmJs`) and `app-compose-web` (`wasmJs`) | a convention for a Compose module, and one for a module of an application: no explicit API mode, no API check, no publication | no, and on no plan of it |
| `app-compose-desktop`, `app-compose-server` and `app-spartan-desktop` (JVM) | a convention for an application on the JVM; for the first, Compose as well | no, and on no plan of it |

**What the repository's own scripts hold.** Only what a module says of itself: its targets, its dependencies,
its version, its opt-in marker, an application's entry point and the name and form of what it is distributed
as. The lock file of the `wasmJs` target's npm packages is committed, and a build whose lock file is missing or
stale fails, as OrganizationPage's design has it (section 2.4).

**What this asks of the framework.** Four things, each planned in that repository:

1. its first release, and before it the six units of its tracking issue that are to come (section 2.6);
2. the multiplatform library plugin, with `wasmJs` among the targets it builds, tests and publishes, the named
   test sets for shared and for JVM tests, the Java floor on the JVM target, and the API check for a
   multiplatform module;
3. a convention for a module that is an application and not a library, on the JVM and for a `wasmJs` program
   in a browser, with a logging backend allowed;
4. a convention for Compose Multiplatform: the Compose Gradle plugin, and the Compose compiler plugin at the
   Kotlin the framework carries, with Compose's version in its published catalog.

The first two have issues there (14 and 15). The last two have none, and units 21 and 30 can be linked to what
blocks them only once they do (`.github/CONTRIBUTING.md:49-51`).

### 8.8 The organization's rules

- **What R-133 covers.** Module 2 is the repository's multiplatform library: a core module and a desktop
  module, each an artifact, with `wasmJs` as the target that is not the JVM. The rule's clause that such a
  library keeps its conventions in an included `build-logic` (`.github/policy/build/multiplatform.md:28-29`) is
  the one that is revised with the build framework's multiplatform plugin (section 2.6); that revision lands in
  `.github` before unit 11 does. Modules 3 and 4 are applications (`api.md:12`): they publish nothing to Maven
  Central, and every other rule holds for them, the Java floor, the named test sets and logging among them.
- **The Java floors.** `dashboards-core` and `dashboards-desktop` are at 11, the organization's floor, so that
  any of its libraries can use them. The JVM code of modules 3 and 4 is at 21, which the Spartan libraries'
  modules target (split plan `:319`) and which is above what Compose needs to run and to package
  (section 2.7). All of it compiles on a JDK 21 toolchain.
- **The version lines.** The repository is one whose modules carry their own versions (section 2.5). It has
  four lines: `dashboards-js`; the Kotlin library, whose two artifacts share one; the Compose applications,
  whose four projects share one; and the SpartanUI application. Each starts at `0.1.0-SNAPSHOT` and is first
  released as `0.1.0`, with the reading of 0.x that SpartanGraphics records: breaking changes at feature
  releases until a deliberate `1.0.0` (roadmap `:48`). Each line is first released when its own units have
  landed: module 1 in unit 10, even while the Kotlin modules still wait for the build framework; modules 2 and
  3 in units 28 and 29, once the Compose applications draw the four boards, so that the library is not put on
  Maven Central before an application has run it; and module 4 in unit 32, with its window. The one
  `CHANGELOG.md` has a section for each module version, and a release is tagged `dashboards-js-<version>`,
  `dashboards-core-<version>`, `dashboards-desktop-<version>`, `app-compose-<version>` or
  `app-spartan-desktop-<version>`. `CONTRIBUTING.md` says where each line is set and which artifacts share it.
- **What is released, and where.** Nothing goes to npm: each release of module 1 carries its one built file,
  and a consumer takes it from there. `dashboards-core` and `dashboards-desktop` are set up to publish to Maven
  Central, as R-133 requires, and are released there by hand. The Compose desktop application is released as
  the distributable the Compose plugin builds, the application with a runtime of its own, zipped; the web
  application as its folder of static files, zipped, and on the project site; the local server as a zipped
  distribution that runs on the machine's Java; the SpartanUI application as a zipped distribution. Each can
  also be run from the build. There is no installer.
- **A module that is released and not published.** The CHANGELOG rule gives no section to "a moved module that
  publishes nothing" (`.github/policy/documentation/readme-changelog.md:24-25`), and the organization's release
  process knows a module to release by its Maven publication. Module 1 and the applications publish nothing to
  Maven Central and are released all the same, as files on a release of the repository. Each has its own
  sections here. The rule gains the words for such a module in `.github` before unit 10 lands, and until the
  release process knows one, those releases are cut by hand.
- **`boards.md`** gains the names of section 6 in a change of its own, before any committed text uses them:
  "element tree", "elements document", "board definition", "golden tree", "board index" and "store", and, as
  companions of the boards (`boards.md:52-66`), "the Compose desktop application", "the Compose web
  application", "the SpartanUI application" and "the local server". SpartanUI's plan already says "element
  tree" of its own run-time tree (split plan `:174`), which is the same idea one layer down.
- **`GUIDANCE.md` §11**, which has every change to a board weighed for every dashboard type
  (`GUIDANCE.md:704-711`), gains the board definitions as one more place such a change is made, from the first
  definition that lands. Until F4 a board's renderer exists three times, in its template and in its two
  definitions. This clause keeps the template and the definitions in step, and the golden trees keep the two
  definitions in step with each other.
- **The project site** (R-104) carries the landing page, the API reference of module 2, and the Compose web
  application over the contract's fixtures.
- **This repository's own boards.** It keeps state boards and work boards like every repository (R-136), made
  by the skill as for any other. Its systems are tools for the developer, and its state boards record them
  under the type Meta (`.github/policy/nomenclature/systems.md:19`), with no narrower type added for
  dashboards.
- **The work's issues.** A plan is filed under an issue before it is planned
  (`.github/policy/documentation/planning-documents.md:97`). The repository is created, and three tracking
  issues are filed in it for this design, each with one sub-issue per unit of section 11
  (`.github/CONTRIBUTING.md:41`): one for units 1 to 10, which wait for nothing, so that it can be closed with
  module 1's first release; one for units 11 to 29, which wait for the build framework; and one for units 30
  to 32, which wait for the two Spartan libraries as well. Each tracking issue then holds work that waits on
  the same thing, and records what its units wait for in other repositories as links to those issues. This
  document moves to the first one's folder, `docs/plans/<number>-<slug>/architecture.md`.

## 9. Extension and stability

R-132 applies in this form: the element tree is the mechanism, and what a board shows is the policy of its
definition. A new kind of board is a new definition in each language, never a change to the tree. A new way to
draw is a new renderer of the tree, never a change to a definition.

| Surface | Open or closed, and how | Tier |
|---|---|---|
| `board-elements/1`: its fields, the element kinds, the placements of a Group, the actions | Closed sets. The kinds are the vocabulary's terms, and the closed set is the contract (`.github/design/architecture/api.md:44-46`). It grows by optional fields, and by a new kind once its term exists, which an older reader draws as the fallback line | Experimental through the first releases: an incompatible change is then made under the same major, in one commit with both languages' types, the fixtures and the golden trees. It graduates in a later release, once the Compose applications have drawn every kind on the organization's own boards, and binds as Stable Core from the `1.0.0` of modules 1 and 2, which neither cuts before a second toolkit, SpartanUI, has drawn the tree. From then an incompatible change is a new major of the schema |
| `board-index/1`, and the store layout | Closed | As `board-elements/1` |
| The token sets: the tones, the text roles, the states | Closed: each is one of the boards' rules as data. Their names are promised; the palette's values follow the boards' colour coding and are not | As `board-elements/1` |
| The board-kind registry, in `dashboards-js` and in `dashboards-core`: a kind's id, its data documents, its definition | Open: an interface, with the shipped definitions as its default implementations (`api.md:35-39`) | Experimental: no kind outside this repository is built on it. The shipped definitions are written to be read as examples, so that it can graduate to Supported Extension |
| The functions of `dashboards-js` that build and validate a tree | Closed: plain immutable values in and out | Stable Core at module 1's `1.0.0` |
| The tooling's command line: its commands, options and exit codes | Closed | Experimental until something outside the repository runs it |
| `dashboards-core`: the element types | Closed: one sealed family, one type per term | Stable Core at module 2's `1.0.0` |
| `dashboards-core`: decoding, which returns a `Result` (`.github/design/error-handling/README.md:7`), and the palette lookup | Closed | Stable Core at module 2's `1.0.0` |
| `dashboards-core`: view state and browsing | Closed: immutable values and pure transitions | Stable Core at module 2's `1.0.0` |
| `dashboards-core`: a definition's models of its kind's data | Internal: the shapes are the skill's and change with it (section 12) | Not API. They become a surface only with F9 |
| `dashboards-core`: the Board source interface, and the interface the Workspace source reads a workspace through | Open: each an interface with supplied implementations (in memory; the Workspace source; the Workspace reader of `dashboards-desktop`); the Web shell supplies a store behind a web address | Experimental, behind the library's own opt-in marker. Each graduates once a consumer outside the repository has built against it |
| `dashboards-desktop`: Settings, Workspace reader, Opener | Closed classes. What a consumer may set, it gives when it makes one: the folders, the place of the settings file | Experimental, behind the same marker: the Workspace reader follows the skill's layout of a checkout, which is no contract |
| The local server's addresses: the store's documents and the web application's files, read-only | Closed: they are the store layout behind a web address | Not API of the library: the server is inside module 3. They change only with the store layout |
| `app-compose`, `app-compose-desktop`, `app-compose-web`, `app-compose-server`, `app-spartan-desktop` | Closed: applications (`api.md:12`) | Not API |
| The element renderers inside an application: one internal registry for each toolkit, one renderer or mapping per kind | Internal | Not API. Each is the surface a library that draws boards with that toolkit would publish (F10, F11) |

- **No Supported Extension surface in this work**, so nothing depends on the organization's markers, which are
  unreleased.
- **Before `1.0.0`**, the tiers above say what is meant to hold, on each module's own line, and a breaking
  change is a feature release of the module it breaks (section 8.8).
- **One contract, four lines.** A change to the contract lands in one commit with every module that reads or
  writes it, and moves the version of each module whose consumer would see a difference.
- **Additive growth.** A new element kind, field, token or board kind leaves a consumer that ignores it drawing
  as it did.

## 10. Alternatives considered

- **Each board's logic once, in JavaScript, and the Kotlin applications drawing element trees the JavaScript
  tooling writes.** One definition per kind, and no golden tree to hold two equal. The Kotlin applications
  would then run the tooling with the machine's Node, show a board only after the tooling had written its tree
  into a store on disk, and be served to a browser by a JavaScript program. It does not fit Kotlin modules that
  hold and need no JavaScript (section 1). It would win if one home for every rule of a board mattered more
  than Kotlin applications that stand alone.
- **One Kotlin source, compiled to JavaScript for the HTML boards.** One home for every rule, with types. It
  needs a Kotlin/JS target, which the Kotlin modules do not have; it does not fit a first module written in
  JavaScript; it puts a Kotlin build in front of scripts that run today from a clone with Node alone; and it
  puts the Kotlin runtime into boards that must stay self-contained. It would win if the JavaScript module
  were to be retired.
- **A declarative language for board definitions, interpreted in both languages.** One statement of each
  board, read by two small interpreters. The boards' displays (issue trees, timelines, Orbits, graphs of what
  waits on what) are too particular for a language that stays small. It would win if the boards settled into a
  few fixed layouts.
- **A board's Kotlin logic in module 3, and not in module 2.** The definitions would stand beside what draws
  them, in a project of module 3 that is free of Compose. The SpartanUI application would then depend on that
  project and be ordered behind module 3, or the definitions would be written a third time; and they would be
  published nowhere, since module 3 publishes nothing. Module 2 is where the two kinds of application meet,
  and from there the definitions reach any Kotlin consumer of the library. It would win if the Compose
  applications were the only Kotlin code that ever showed a board.
- **Module 1 without board definitions,** for the time being or for good. One implementation of each board
  fewer to hold equal. Module 1 would then show no real board, nothing of a board's logic could be built
  until the build framework is ready, and the Kotlin definitions would have nothing exact to be equal to.
  Without them for good, an HTML board could draw from a tree only if a Kotlin tool made it, which puts a JVM
  in front of scripts that run with Node alone (F4). It would win if the HTML boards were never to draw from
  the tree and the Kotlin modules did not have to wait for the build framework.
- **Module 3 as Compose HTML on Kotlin/JS**, as OrganizationPage's front end is. It would draw HTML elements,
  so the templates' styles could be carried over almost whole, and the browser's find on page, translation and
  accessibility would keep working. It has no desktop target, so the desktop would need a second UI; carrying
  the styles over is a port, not a rewrite; and it is a Kotlin/JS target. It would win if the web were the only
  target.
- **An application as a shell round the HTML boards**, in an embedded browser. Every board would show at once,
  exactly. It would be drawn by neither Compose nor SpartanUI, which is what modules 3 and 4 are for. It would
  win if the aim were only to have the boards in a window of their own.
- **Material components in the Board renderer.** Compose's Material library has ready controls. The boards'
  look is their own colour coding and Legends, and a Material component brings a second colour system and its
  own shapes to undo. It would win for a UI that had no look of its own.
- **One layout for both Kotlin applications**: the SpartanUI application's Layout, which is pure, placing the
  Compose applications' boards too. The two would then place every element alike. Compose would lose what it
  does itself: measured and wrapped text, lists drawn where they are in view, scrolling, focus order. It would
  win if identical placement across toolkits mattered more than each toolkit's own strengths.
- **One Gradle project for module 3**, with both targets and both entry points. One project less to read. The
  desktop's dependencies would then stand beside the web's in one build script. The organization splits a
  library by device family to avoid that, and Compose's own template splits an application the same way
  (sections 2.5, 2.7). It would win for an application too small to have anything but entry points.
- **The local server making the trees, and the browser only drawing them.** The web application would be
  smaller, and what crosses to the browser would be the contract's own elements documents. Trees would then be
  made in two ways, in process on a desktop and on a server for the web; the server would be more than a
  server of files; and a static host would need its trees made in a build. With the definitions in common
  code, the browser makes a board from the same data file a desktop application reads. It would win if the
  size of what a browser loads mattered more than a server of plain files.
- **The local server inside the Compose desktop application,** started and stopped by a Switch in its bar.
  One program less to start, and no fourth project in module 3. The browser would then show boards only while
  the desktop application runs, and a browser should not need that application's window. It would win if the
  web application were only ever opened beside the desktop one.
- **The local server in JavaScript, in module 1,** on Node's own modules. Node is on every machine that makes
  boards. The web application, a Kotlin module, would then need Node and module 1 to show a board on the
  machine. It does not fit Kotlin modules that need neither (section 1).
- **Changes pushed to the browser**, in place of reading the index again. A change would show sooner. The
  server would then be more than a server of files, and the same web application could not run on a static
  host. It would win if a second or two mattered (A16).
- **A store of made trees on disk, between what reads the data and what draws.** A program in any language
  could then read a tree. Nothing here needs one: each application makes its trees in process, and a writer on
  disk would bring a lock, a cache to keep fresh and paths to keep short. It would win if making a tree were
  slow (A7), or if a program that cannot run a definition had to draw boards.
- **Element trees committed beside the boards, or embedded in them.** No definition would be needed on the
  viewing machine. Every event of a run would then commit a second large derived file, and a clone could hold a
  tree older than its data. A tree is cheap to make where it is shown. It would win if boards had to be drawn
  on a device that can run no definition.
- **The Kotlin types generated from the schema, or the schema from the Kotlin types.** It removes one way to
  drift and adds a generator to the build. The closed vocabulary keeps the contract small enough to write
  twice and hold to fixtures; it would win once that stops being true.
- **The boards' data stated in the contract, as schemas.** Two languages read `plan.json` and `board.json`,
  and a schema would state their shape once. The shapes are the skill's and change with it, and the skill does
  not know this repository: a schema here would be a third statement of them, kept by hand. The fixture boards
  and their golden trees hold the two definitions to one reading. It would win once the data rules live in
  this repository (F2, F5).
- **Moving the skill's scripts, templates and verification in first**, and drawing the abstractions out of
  them there. One home for the code from the first day. It moves the code every board on the machine depends
  on before anything has proven the abstractions, and R-126 makes the move a rewording file by file.
- **One repository per module.** A change to the contract would then need coordinated landings in several
  repositories. One repository lands it once, and its modules keep versions of their own all the same. It
  would win if the modules had separate owners.
- **One version for the whole repository.** One number to read. Module 1 would then be released only with the
  Kotlin modules, which wait for the build framework, though nothing in it needs Gradle; and a release of an
  application would move the version of a library whose consumers see no difference. It would win if the
  modules could only ever be used together.
- **A version line for every artifact and every application.** `dashboards-core` and `dashboards-desktop`
  would move apart, as WebTools' modules do, `dashboards-desktop` would pin the `dashboards-core` it needs,
  and the desktop application, the web application and the local server would each be released alone. A
  library split by device family is one library, and SpartanGraphics keeps one version across its artifacts
  the same way (roadmap `:72`). The two Compose applications share one UI, in `app-compose`, and the local
  server's distribution carries the web application's (section 6.4). It would win if the parts of a module
  came to change at very different paces.
- **The contract inside `dashboards-js`.** The Kotlin tests would reach into another module's folder, and the
  contract would read as that module's property.
- **A `build-logic` of the repository's own,** giving way to the build framework later. Units 11 to 29 could
  start at once. The conventions would then be written twice, here and in the framework, and moved, and the
  organization would hold one more copy of what the framework exists to hold once. It would win if the Kotlin
  modules could not wait.
- **The Compose plugins and the applications' packaging in the modules' own scripts,** with only the library
  conventions taken from the framework. Module 3 would wait for less. Five application projects would then
  each repeat the same lines, which is a convention kept by hand. It would win if the framework declined both
  (A18).
- **Every specific element built in the SpartanUI application,** from SpartanUI's basic elements, and moved to
  SpartanUI later. Unit 31 would wait for SpartanUI's first five stages only. The elements would be built to
  four boards' needs, away from their home, and moved once a second consumer wanted them. It would win if the
  SpartanUI application were wanted before SpartanUI's own plan reaches those elements.
- **What the two desktop applications share, kept in each of them.** The Compose applications and the
  SpartanUI application would each write the same view state, the same browsing and the same reading of a
  workspace.
- **Module 4 dropped, or narrowed to a proof.** The Compose desktop application shows the same boards on the
  same machine. The request names both applications, and module 4 is what proves SpartanUI on a consumer that
  is no game, and the element tree on a second toolkit. It would win if what was wanted from module 4 was only
  the boards in a window of their own.
- **A Kotlin/JS target on `dashboards-core`**, beside `wasmJs`. It would serve a Kotlin/JS reader, such as
  OrganizationPage's front end, and, with a `js` build of the web application, a browser without WasmGC (A15).
  It is one more target to build and test on every change, for a reader this work does not have, and the
  Kotlin modules are to have no Kotlin/JS target (section 1). It can be added later without a break (F11), and
  would win once such a reader wants a board.

## 11. Decomposition

Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and
units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its
part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this
repository, the unit starts only once that has landed there and, for the build framework, been released.

| # | Slug | Title | Scope | Blocked by |
|---|---|---|---|---|
| 1 | `repository-foundation` | The repository and the JavaScript package | The root files: README, licence, `CHANGELOG.md` with its Unreleased section, `CONTRIBUTING.md` (the four version lines, where each is set, which artifacts share one, the tags, the commands), `.gitignore`, `.gitattributes`, `.editorconfig`. `dashboards-js/` as an empty package at `0.1.0-SNAPSHOT`, with one folder per named test set, its type check and its job in continuous integration. `contract/` and `docs/` as empty folders with their READMEs. Names the repository settings to apply. | — |
| 2 | `contract` | The contract | `board-elements/1` and `board-index/1` as JSON Schema; the store layout; the token sets and the palette; hand-written valid and invalid fixtures, every element kind in at least one valid tree; the rule for versions; the check of the element kinds against `ui.md` (section 8.2). | 1 |
| 3 | `js-elements` | Elements and the board-kind registry, in JavaScript | The Elements and Board kinds systems of section 6.2, with no kind registered: building and validating a tree, the registry's interface, and their tests on the contract's fixtures. | 2 |
| 4 | `js-preview` | The plain HTML preview | The Preview system and the `preview` command: any valid tree as one self-contained file, each element kind drawn generically. | 3 |
| 5 | `js-work-board` | The repository work board's JavaScript definition | The first board definition: `board.json` (`work-board/1`) read, checked and turned into its tree, its Tabs, Rows, Tiles, Legends and inspector entries. The skill's work-board fixtures copied into the contract, under its fixture index, and their golden trees written, read through in the preview and committed. | 3 |
| 6 | `js-org-work-board` | The org work board's JavaScript definition | **Noted 2026-12-26 ([issue 9](https://github.com/SpartanLaboratories/.dashboards/issues/9)):** no Ideas Panel is drawn, as the template this unit ports draws none: the `ideas` a data document may still hold are read past, and are no fault. What that template draws beside the Panels is part of this unit: each repository's figure of issues filed and landed, and the Tabs `Run record` and `Blocking`. `org-work-board/2`, with `/1` read alike: the organization and repository Panels, each repository's Rows through unit 5's parts, the Ideas Panel. Its fixture and its golden tree. | 5 |
| 7 | `js-plan-board-core` | The issue and tracking boards in JavaScript: the board itself | `plan-board/1`: the header, the WIP Panel with its StepBar and step Panel, the Design Tab's four columns as Rows and Cells, the Timeline Tab with the Timeline Tile and the KPI Tiles, the inspector entries of a Row and an option; a tracking board's units and chain. Their fixtures and golden trees. | 5 |
| 8 | `js-plan-board-tabs` | The issue and tracking boards in JavaScript: the remaining Tabs | The Decisions Tab, the As built Tab and its sub-Tabs, the Tests Tab, the Context; a tracking board's Landing Order Tab and the Tab of its units' runs. The Source Tab is left to the HTML board (F7). The golden trees of unit 7 grow by them. | 7 |
| 9 | `js-tooling` | The tooling and the built file | The Tooling system: the `elements` command, one board's data into its elements document; the refusal of an option it does not know; the one self-contained file that carries all of module 1, built from the package's own source. | 5 |
| 10 | `js-first-release` | Module 1's first release | `dashboards-js` at `0.1.0`: the README's account of module 1 and its tooling, the CHANGELOG's section for it, and the built file attached to the release. Acceptance 1, for module 1, and the JavaScript half of acceptance 2 checked. The contract stays Experimental. | 3 to 9 |
| 11 | `gradle-build` | The Gradle build | The wrapper, the settings with the root project named, the root script with the Dokka aggregate, the repository's catalog beside the build framework's. `dashboards-core` (`jvm`, `wasmJs`) and `dashboards-desktop` (JVM) as empty modules on the framework's plugins, with what those give: explicit API mode, the API check and its committed dumps, the named test sets, detekt, the Java floor. The library's version line at `0.1.0-SNAPSHOT`. The lock file of the `wasmJs` target's npm packages, committed and held to. The jobs: Windows builds and tests, Linux and macOS compile, Dokka. No convention plugin. Proves A2, A11 and A17. | 1; outside this repository: the build framework's first release and its multiplatform library plugin (its issues 14 and 15) |
| 12 | `kotlin-elements` | The Kotlin element model and palette | The Element model and Palette systems of section 6.3: the types, decoding and encoding, the problems of an invalid document, and conformance over every document among the contract's fixtures on both targets. | 2, 11 |
| 13 | `kotlin-view-state` | View state and browsing | The View state and Browsing systems: the transitions, the rebinding to a replaced tree, what is open and the way back, what following a link means. | 12 |
| 14 | `kotlin-board-source` | Board kinds, the board source and the workspace source | The Board kinds, Board source and Workspace source systems: the registry's interface with no kind registered, the two interfaces, the in-memory implementation, a workspace read through the interface it is given and each board made by the definition of its kind, the board last shown kept when data cannot be read or turned into a tree, the library's opt-in marker. | 12 |
| 15 | `kotlin-work-board` | The repository work board's Kotlin definition | `work-board/1` decoded into an internal model and turned into the board's tree, equal to unit 5's golden trees on both targets. Measures A7 for this kind, on the JVM and in a browser. | 14, 5 |
| 16 | `kotlin-org-work-board` | The org work board's Kotlin definition | `org-work-board/2`, with `/1` read alike, through unit 15's parts, equal to unit 6's golden tree on both targets. | 15, 6 |
| 17 | `kotlin-plan-board-core` | The issue and tracking boards in Kotlin: the board itself | `plan-board/1`, what unit 7 covers, equal to unit 7's golden trees on both targets. Measures A7 on the largest board. | 15, 7 |
| 18 | `kotlin-plan-board-tabs` | The issue and tracking boards in Kotlin: the remaining Tabs | What unit 8 covers, equal to its golden trees on both targets. | 17, 8 |
| 19 | `kotlin-desktop-workspace` | The desktop's boards | The three systems of `dashboards-desktop`: Settings, Workspace reader and Opener. The boards of the configured folders, each one's newest copy on the machine, the index and its revisions, the watch. Proves A8. | 14 |
| 20 | `project-site` | The project site | `website/`, the Pages workflow and the API reference at `/api/` (R-104). Names the Pages source as a repository setting to apply. Proves A1 for the site. | 11 |
| 21 | `compose-theme` | The Compose modules and the Theme | `app-compose` (`jvm`, `wasmJs`), `app-compose-desktop` and `app-compose-web` as modules that build and start, on the build framework's conventions: a window and a browser page that show the Theme's sample of every tone and text role, light and dark. The Theme system, with the faces it ships and their licences. The Compose applications' version line at `0.1.0-SNAPSHOT`. The UI tests' harness on the JVM and in a headless browser, and their jobs. Proves A12, A13, A14 and A18. | 12; outside this repository: the build framework's conventions for a Compose module and for an application, released (no issue there yet) |
| 22 | `compose-elements` | The Board renderer: containers, labels and controls | The renderer's registry, and its renderers for the five basic elements and for the vocabulary's containers, labels and controls; each placement of a Group but the canvas; Tabs, Disclosures and Switches on View state; the inspector; the one-line fallback; keyboard reach, text selection and what assistive technology is told. Tested on the trees among the contract's fixtures. | 13, 21 |
| 23 | `compose-marks` | The Board renderer: bars and marks | The renderers for the vocabulary's bars and marks, for the Orbit and for the canvas placement; motion, and its stillness when reduced motion is asked for. After it the renderer draws every tree among the contract's fixtures with no element left to the fallback. | 22 |
| 24 | `compose-workspace-view` | The Workspace view | The Workspace view system, on Browsing, View state and a Board source it is given: the list of repositories and boards, the bar over a board, what is said in place of what is missing, the adaptation to width. Tested on the in-memory source. | 13, 14, 22 |
| 25 | `compose-desktop-app` | The Compose desktop application | The Desktop shell: the window, the wiring of `dashboards-desktop` and the Workspace source, the first choice of folders, the distributable. Verified by hand on Windows, on a machine with no Node, on the boards whose Kotlin definitions have landed. | 15, 19, 23, 24 |
| 26 | `compose-web-app` | The Compose web application | The Web shell: the host page, a store read over HTTP and looked at again on a timer, each board made in the browser by its definition, the viewer's choices in the browser's storage, links handed to the browser, the faces loaded first and no fallback font fetched from another host, the distribution. The project site gains the application over the contract's fixtures. | 15, 20, 23, 24 |
| 27 | `compose-local-server` | The local server | The Local server system, as `app-compose-server`: the store of the machine's boards from a Workspace reader, and the web application's files, to a browser on the same machine, read-only, on the loopback address, with the media types a WebAssembly application needs; its distribution. Verified by hand with the web application, on the boards whose Kotlin definitions have landed. Measures A16. | 19, 26 |
| 28 | `library-first-release` | Module 2's first release | `dashboards-core` and `dashboards-desktop` at `0.1.0`: the README's account of the library, the CHANGELOG's sections for the two artifacts, the release to Maven Central. Acceptance 2 checked. The contract stays Experimental. | 12 to 19, 25 to 27 |
| 29 | `compose-first-release` | Module 3's first release | The Compose applications at `0.1.0`: the README's account of them and of the local server, the CHANGELOG's section, and the desktop distributable, the web distribution and the local server's distribution attached to the release. Acceptance 3 and 4 checked on all four boards. | 16 to 18, 21 to 28 |
| 30 | `spartan-layout` | The SpartanUI application: Layout | `app-spartan-desktop` as a module, its version line at `0.1.0-SNAPSHOT`; the Layout system, against a text measure it is given: columns, wrapping lines, grids, canvases, wrapped text, what is in view. | 13; outside this repository: the build framework's convention for an application; held until SpartanUI U2 has landed |
| 31 | `spartan-window` | The SpartanUI application: the window | Realisation and Shell: each element kind mapped onto SpartanUI's element of the same name, the theme, the window, input and frame loop, the wiring of Browsing, the Workspace source and `dashboards-desktop`, the composite build with the two libraries. It builds no element. Verified by hand on Windows, since no runner can open a window. | 15 to 19, 30; outside this repository: SpartanUI U1 to U5, and its stages for the vocabulary's Line and for every specific element in the golden trees of units 5 to 8, none of which is planned there yet; SpartanGraphics G1 to G5 and whatever those stages draw with; and through G2 the multiplatform GeneralTools |
| 32 | `spartan-first-release` | Module 4's first release | The SpartanUI application at `0.1.0`: the README's account of it, the CHANGELOG's section, its zipped distribution attached to the release. Acceptance 5 checked on all four boards. | 31 |

**Landing order:** as numbered, each unit once what it waits for outside the repository has landed. Units 1 to
10 wait for nothing: the contract, the JavaScript module and its first release can all land while the build
framework is still unreleased. Within them, `js-preview` and `js-work-board` depend only on unit 3, and
`js-org-work-board`, `js-plan-board-core` and `js-tooling` each follow `js-work-board` without depending on one
another.

Once units 11 and 12 have landed, three lines of work can run side by side:

- the library's other systems, units 13, 14 and 19, which need no definition;
- the Kotlin definitions, units 15 to 18, which need unit 14 and are each written to the golden trees of the
  JavaScript unit that covers the same board;
- the Compose applications, units 21 to 24, which need units 13 and 14, the trees among the contract's
  fixtures and the framework's conventions for Compose and for an application, and no Kotlin definition.

The lines meet in units 25 to 27. `project-site` may land any time after unit 11 and before unit 26. Units 30
to 32 land last, unit 31 once the stages its row names have landed, for all four boards at once
(section 8.4). Unit 30 needs nothing of the Spartan libraries to be built; it is held until SpartanUI's
element tree exists so that it is not written long before the one application that uses it.

**The route.** Under each of the three tracking issues, the units land on the default branch one by one, in
that order. None of them leaves it in a breaking intermediate state. Every surface is new. The one surface
that is released while later units are still to land is module 1's, at `0.1.0`: what a later unit may change
in it is the contract, which is Experimental, and before `1.0.0` a breaking change is a feature release of the
module and no major one (section 8.8). Module 2 is released only after the applications that use it have
landed, module 4 publishes nothing, and no unit changes anything in another repository.

**Named follow-ups.** Each is its own issue, filed in the repository it names, and none is part of this work.

| # | Follow-up | Where | What it waits for |
|---|---|---|---|
| F1 | The state boards on the element tree: definitions, in both languages, for the system, supersystem and repository state boards. First a system board's `MODEL`, the function in it and its hand-written Panels get a data form | the rule and the templates in the skill's repository; the definitions in `.dashboards` | that data form; units 3 and 14 |
| F2 | The boards' data rules move into `dashboards-js`, and the skill takes the library: the scripts section 8.1 names for F2 become calls into one built file of the library, and what a script, a template and a JavaScript definition each hold today gets one source | `.dashboards` and the skill's repository | module 1's first release, unit 10 |
| F3 | The HTML boards as a module of this repository: the templates, the embedders, the template checks, the browser checker and the verification suite, each file reworded for R-126 as it moves | `.dashboards`, with what is left at the old paths in the skill's repository | F2 |
| F4 | The templates draw from the element tree: an HTML renderer of trees replaces each template's own renderer, display by display, so that an HTML board is made by the JavaScript definition every other renderer's tree is held equal to | `.dashboards` | F3 |
| F5 | The writers and generators: what is the board's own (an event's effect on its data) moves into the JavaScript library, and what handles a request stays in the skill | `.dashboards` and the skill's repository | F3 |
| F6 | The finders plug into the library's checks from outside it | the skill's repository | F2 |
| F7 | **Noted 2026-12-25 ([issue 8](https://github.com/SpartanLaboratories/.dashboards/issues/8)):** it covers the repository work board's Source Tab too. **Noted 2026-12-26 ([issue 9](https://github.com/SpartanLaboratories/.dashboards/issues/9)):** it covers the org work board's Source Tab too. In the applications: sound, the progress notes, and the Source Tab's plan forms as elements | `.dashboards` | units 25 and 26 |
| F9 | Kotlin code that writes a board's data, and with it the definitions' models of the data as a surface of the library | `.dashboards` | a consumer that needs one |
| F10 | A library that draws boards with SpartanUI, for another application or device family; and SpartanUI's own layout containers in place of the application's Layout, if SpartanUI gains them | `.dashboards`; `SpartanUI` | unit 31 |
| F11 | The Board renderer and the Theme as a published library, `dashboards-compose`; the store behind a web address as `dashboards-web`; a Kotlin/JS target on `dashboards-core` | `.dashboards` | a second Compose application, or a second reader in a browser, such as OrganizationPage's Kotlin/JS front end, that wants to show a board |
| F12 | A public site that shows the organization's committed boards through the web application, from a store a workflow makes of their committed data | `.dashboards`, and the site that serves it | a rule for which repositories' boards it may show |
| F13 | The root script and the lines the modules' scripts repeat give way to the build framework's own, once it holds the root of a build of several modules and the values a library's modules share | `.dashboards` | the framework's issues 17 and 21 |

## 12. Risks at the systems level

- **Modules 2 to 4 wait on a repository that has released nothing.** The build framework must cut its first
  release, then build a multiplatform module, and then take on two conventions that are on no plan of it
  (section 8.7). Until the release and the multiplatform plugin are there, no Kotlin is written here; until the
  two conventions are there as well, no Compose application. Units 1 to 10 are ordered so that they wait for
  none of it, and what they leave, the contract and the golden trees, is what the Kotlin units are then written
  to. Nothing in this repository shortens the wait itself.
- **Module 4 waits on four other repositories.** The build framework; GeneralTools' multiplatform release;
  SpartanGraphics' first five stages; and SpartanUI's first five, followed by its stages for the Line and for
  every specific element the boards use, which are on no plan (A19). The elements built on a Line or on a
  rounded Box wait in turn for what SpartanGraphics draws after its 1.0, unless SpartanUI builds them
  otherwise, and the boards are legible there only with SpartanGraphics' second phase. The Compose desktop
  application shows the boards on a desktop meanwhile, so the risk that is left is module 4's alone
  (section 8.4).
- **Each board's logic is written twice, and is in its template as well.** Until F4 a board's renderer exists in
  its template, in its JavaScript definition and in its Kotlin definition. The two definitions are held equal
  by the golden trees, on the fixture boards only: a rule the fixtures do not exercise can differ unseen. The
  template and the definitions are held together by the clause of section 8.8 and by nothing mechanical. An
  application can always hand a board to the browser. The three applications use one definition, so they
  cannot disagree on what a board says; they can differ in look, which the vocabulary leaves to each consumer
  (`ui.md:29-30`).
- **Two languages must arrive at the same values.** A share of a total, a duration, a count, an order of Rows,
  a rounded figure and its wording must come out alike in JavaScript and in Kotlin (A20). Where they would not,
  the contract carries the number and states the rule.
- **The data's shapes are the skill's, and they change.** `plan.json` gains fields with most changes to the
  skill, and nothing ties a change there to either definition here until F2. A definition reads what it knows,
  ignores what it does not, and reports a board it cannot read as a problem in place of drawing it wrongly.
  The Workspace reader also reads the skill's live markers and its layout of a checkout, neither of which is a
  contract.
- **A few rules in four places until F2.** The names of the steps and reviews, and the Tests Tab's rules, are
  ported into both definitions while the skill's script and templates keep theirs.
- **A contract shaped before any renderer.** `board-elements/1` and the golden trees are written while the
  preview is all that draws a tree. The Compose renderer, and after it SpartanUI's, may each ask for a change,
  once module 1 has been released. The contract is Experimental until both have drawn it, every line is below
  `1.0.0`, and a change lands in one commit with both definitions (section 9). The contract is held to the
  vocabulary's terms and to what the HTML boards already show, so that it leans on neither toolkit.
- **The web target is the youngest part of Compose.** Its stability level is Beta (section 2.7). The
  application is several megabytes before the first board, the Skia runtime alone 7.4 MB; it draws to a canvas;
  and it must be served. A Compose release may change it under the Web shell. The Web shell is thin, the
  desktop application does not depend on it, and the HTML board stays.
- **Kotlin and Compose move with the build framework.** The Kotlin is the framework's, the Compose compiler
  plugin has the Kotlin plugin's version, and a Compose release sets a floor for Kotlin on the web
  (section 2.7). A framework release that moves Kotlin moves every Kotlin module here at once, and Compose
  with it. The framework's version and Compose's are pinned together, and no Compose type leaves module 3.
- **Two vocabularies in two other repositories.** A term the contract needs is added in SpartanUI first, and a
  board name in `.github`. Each is a landing elsewhere before one here.
- **R-126.** Everything copied from the skill is committed content of an ordinary repository here. A fixture
  or a ported comment that carries a listed name fails the commit scan.
- **Two toolchains, and a third inside one of them.** Node builds module 1. Gradle builds the Kotlin modules,
  and for the `wasmJs` target the Kotlin plugin fetches a Node and npm packages of its own, with a lock file to
  commit (section 2.4). That Node is the Kotlin toolchain's and runs no source of this repository. Neither
  build needs what the other made, so continuous integration runs them apart.
- **A server on the machine.** The Local server puts board data, a private repository's among it, behind a web
  address. It listens on the loopback address only, answers reads only, sends no header that lets another
  site's script read an answer, and answers no request addressed to a name other than its own. It serves the
  web application's files and the data documents the index names, each under a key: no path is taken from a
  request, and no other file of a checkout is served.
- **Something fetched from another host.** Left as it comes, the web application fetches a fallback font from
  another host for any character its faces lack (section 2.7). A board must draw with no other host
  (acceptance 4), so the Web shell turns the fallback off, and the shipped faces must cover every glyph the
  boards write.
- **The dot in the name.** A hidden folder on some systems, skipped by tools that pass over hidden folders,
  refused by Gradle as a project name unless the settings name the root project, and part of the address the
  project site and the web application on it are served at (A1, A2).
- **Performance shape.** Every event of a live run makes each open application read that board's data, make
  its tree and draw it again. The worked example's `plan.json` alone is 128 KB
  (`plan/examples/38-handshake-empty-name/plan.json`). The Compose applications draw a long list only where it
  is in view and leave alone what compares equal; the SpartanUI application's Layout must place only what is in
  view; and units 15 and 17 measure the making, on the JVM and in a browser (A7). The web application's first
  load is its runtime, its faces and the definitions before any board, and the Web shell says so while it
  loads.
- **Concurrency.** A writer of the skill, up to two desktop applications and the local server read the same
  data files without knowing one another, and nothing of this repository writes anywhere but its settings
  file. Every write of a board's data is a rename, every watch is debounced, and a tree reaches Compose and
  SpartanUI only on the thread each draws on.
- **Tests that need a screen.** Compose's UI tests are an Experimental API and must run on runners with no GPU
  (A13), the web target's in a headless browser (A14); SpartanGraphics' renderer cannot run there at all. What
  an application computes (the definitions, view state, browsing, the workspace source, Layout) is pure and
  tested with no screen. What is drawn is also looked at by hand, on Windows.
- **Four version lines in one repository.** A change to the contract can move three modules' versions in one
  landing, and the CHANGELOG then carries a section for each. The organization's rule and its release process
  are written for modules published to Maven Central, and three of the four lines are not (section 8.8).
- **Cross-repository.**
  - `SpartanLabsBuildFramework`: the four things section 8.7 lists. Two of them have no issue there, and
    units 21 and 30 can be linked to what blocks them only once they do.
  - `.github`: the names of section 8.8 in `boards.md`; R-133's clause on convention plugins, revised before
    unit 11 lands; and the CHANGELOG rule's words for a module that is released and not published, before
    unit 10 lands.
  - The skill's repository: the org work board's list of repositories at the repository's creation; the clause in
    `GUIDANCE.md` §11 with the first definition; the release process for a module released as files; and every
    follow-up from F1 to F6.
  - `SpartanUI`: new stages of its plan, for the Line and for each specific element the four boards use, up to
    twenty-nine (section 8.4).
  - `SpartanGraphics`: what those elements are drawn with. A dashed outline is on none of its phases, and one
    of its roadmap's two conditions for publishing `wasmJs` has been met since its findings were written
    (section 8.3).
  - `OrganizationPage`: nothing changes. Its build pairs another Kotlin with another Compose than this
    repository's, and its Kotlin/JS front end cannot take the library (section 8.6).

  No protocol and no shared type changes in any existing repository.
- **Repository settings outside the tree.** The protection of the default branch, its required checks and the
  Pages source are set by hand; until then the workflows run and gate nothing.

## 13. Considerations

No call is open: nothing in sections 1 to 12 waits for a decision.
