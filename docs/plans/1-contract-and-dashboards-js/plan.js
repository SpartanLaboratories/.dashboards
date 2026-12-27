/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 1,
  "slug": "1-contract-and-dashboards-js",
  "folder": "docs/plans/1-contract-and-dashboards-js",
  "kind": "tracking",
  "title": "The contract and dashboards-js",
  "issueTitle": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
  "function": "The repository holds only its licence and a one-line README. This tracking issue builds the first ten units of its systems design: the root files and an empty JavaScript package, the contract the four modules share, module 1 (`dashboards-js`) with the JavaScript definitions of the repository work board, the org work board and the issue and tracking boards, the plain HTML preview and the tooling, and module 1's first release at `0.1.0`. None of these units waits for anything outside this repository, so all ten can land while the organization's build framework is still unreleased.",
  "status": "building",
  "sized": null,
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "e29c155",
    "date": "2026-12-19"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "contract",
      "status": "built",
      "page": null,
      "board": null
    },
    {
      "slug": "dashboards-js",
      "name": "dashboards-js",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "page": null,
      "board": null
    },
    {
      "slug": "dashboards-js-elements",
      "name": "Elements",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-elements/index.html"
    },
    {
      "slug": "dashboards-js-board-kinds",
      "name": "Board kinds",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-board-kinds/index.html"
    },
    {
      "slug": "dashboards-js-preview",
      "name": "Preview",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-preview/index.html",
      "slot": 1
    },
    {
      "slug": "dashboards-js-tooling",
      "name": "Tooling",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-tooling/index.html",
      "slot": 1
    },
    {
      "slug": "dashboards-js-board-definitions",
      "name": "Board definitions",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-board-definitions/index.html"
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-20T01:34:57Z",
    "updated": "2026-12-27T22:24:17Z",
    "detail": "6 of 10 units landed; #11 in progress; #10 complete, awaiting its landing; #12 up next.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "js-plan-board-core.built",
      "js-plan-board-tabs.built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": null,
    "history": {},
    "next": "js-tooling",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Current state",
      "date": "2026-12-20",
      "ref": "architecture.md#2-current-state",
      "note": "the repository and the dashboards as the design read them on 2026-12-19"
    },
    {
      "column": "considered",
      "label": "Systems design",
      "date": "2026-12-20",
      "ref": "architecture.md",
      "note": "§10 alternatives, §11 decomposition into 32 units; units 1 to 10 are this issue's"
    },
    {
      "column": "verdict",
      "label": "Design merged, sub-issues filed",
      "date": "2026-12-20",
      "ref": "PR #36",
      "note": "the design merged as 3be708d; #4 to #13 filed as sub-issues, with blocked-by links in landing order"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Issue #1 opened",
      "ref": "#1"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Sub-issues filed: #4 to #13, with blocked-by links"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "PR #36 merged: the systems design of the repository",
      "ref": "3be708d"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#4 started"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#4 landed"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#5 started"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#5 landed"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "#6 started"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "#6 landed"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "#7 started"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#7 landed"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "#8 started"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#9 started"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#8 landed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#9 landed"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "#10 started"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#10 complete: the review approved"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "#11 started"
    }
  ],
  "rows": [
    {
      "id": "repository-foundation",
      "group": "Repository",
      "name": "The repository and the JavaScript package",
      "system": "dashboards-js",
      "where": "root files · `dashboards-js/` · `contract/`, `docs/`",
      "unit": {
        "n": 1,
        "slug": "repository-foundation",
        "issue": 4,
        "blockedBy": [],
        "branch": null,
        "folder": "4-repository-foundation/",
        "board": "4-repository-foundation/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-20"
        },
        "versions": "dashboards-js 0.1.0-SNAPSHOT (new, unreleased)",
        "tests": {
          "updated": "2026-12-20T13:01:00Z",
          "added": [
            {
              "class": "package.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package.test.js",
              "tests": 9,
              "rows": [
                "js-package",
                "test-sets",
                "type-check"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            },
            {
              "class": "package-lock.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package-lock.test.js",
              "tests": 1,
              "rows": [
                "type-check",
                "js-package",
                "test-sets"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            },
            {
              "class": "tsconfig.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/tsconfig.test.js",
              "tests": 5,
              "rows": [
                "type-check",
                "test-sets"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T05:00:22Z"
              }
            }
          ],
          "amended": [],
          "relevant": [],
          "rowNames": {
            "js-package": "The `dashboards-js` package",
            "test-sets": "The named test sets",
            "type-check": "The type check"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-20T01:34:57Z",
              "to": "2026-12-20T02:11:12Z",
              "ms": 2175000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-20T02:11:12Z",
              "to": "2026-12-20T02:34:50Z",
              "ms": 1418000
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-20T02:34:50Z",
              "to": "2026-12-20T03:14:57Z",
              "ms": 2407000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-20T03:14:57Z",
              "to": "2026-12-20T03:15:00Z",
              "ms": 3000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-20T03:15:00Z",
              "to": "2026-12-20T03:22:33Z",
              "ms": 453000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T03:22:33Z",
              "to": "2026-12-20T03:35:03Z",
              "ms": 750000
            },
            {
              "step": "remediation",
              "label": "Resolution",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T03:35:03Z",
              "to": "2026-12-20T03:58:27Z",
              "ms": 1404000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T03:58:27Z",
              "to": "2026-12-20T04:11:08Z",
              "ms": 761000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T04:11:08Z",
              "to": "2026-12-20T04:41:25Z",
              "ms": 1817000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T04:41:25Z",
              "to": "2026-12-20T05:00:22Z",
              "ms": 1137000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 3 · visit 1",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T05:00:22Z",
              "to": "2026-12-20T05:00:36Z",
              "ms": 14000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 3 · visit 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T12:37:44Z",
              "to": "2026-12-20T13:02:44Z",
              "ms": 1500000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-20T13:02:44Z",
              "to": "2026-12-20T14:05:49Z",
              "ms": 3785000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-20T14:05:49Z",
              "to": "2026-12-20T14:06:01Z",
              "ms": 12000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-20T14:06:01Z",
              "to": "2026-12-20T14:07:29Z",
              "ms": 88000
            }
          ],
          "activeMs": 17724000,
          "untimed": 1,
          "rows": 10,
          "asBuilt": {
            "amended": 7,
            "as-planned": 2,
            "deviated": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-20T03:35:03Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 0
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-20T04:11:08Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-20T05:00:22Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "route": "re-plan-then-remediation"
            }
          ],
          "sized": "2026-12-20T01:34:57Z",
          "merged": "2026-12-20T14:07:29Z"
        },
        "dump": {
          "merge": "0b137e8",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 37,
          "merge": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository holds no project files yet. At the baseline it has its licence and a README that is its title alone: no CHANGELOG, no CONTRIBUTING, no package, no continuous integration and none of the folders the design lays out.",
        "evidence": [
          "`README.md:1` at e29c155 — the title alone",
          "`LICENSE` at e29c155 — Apache-2.0, the only other file",
          "`architecture.md` §2 — no public repository of that name on 2026-12-19"
        ],
        "source": "`architecture.md` §2, §5",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-repository-four-lines",
          "name": "One repository for the four modules, each module on a version line of its own",
          "verdict": "accepted",
          "why": "A change to the contract lands once, and each module is still released apart on its own line.",
          "source": "`architecture.md` §5, §8.8",
          "link": "architecture.md#88-the-organizations-rules"
        },
        {
          "id": "repository-per-module",
          "name": "One repository per module",
          "verdict": "declined",
          "why": "A change to the contract would need coordinated landings in several repositories.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the modules had separate owners."
        },
        {
          "id": "line-per-artifact",
          "name": "A version line for every artifact and every application",
          "verdict": "declined",
          "why": "A library split by device family is one library, and the two Compose applications share one UI and the local server's distribution carries the web application's.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the parts of a module came to change at very different paces."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Add the root files: the README, the licence, `CHANGELOG.md` with its Unreleased section, `.gitignore`, `.gitattributes` and `.editorconfig`.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Write `CONTRIBUTING.md`: the four version lines, where each is set, which artifacts share one, the tags and the commands.",
            "ref": "architecture.md#88-the-organizations-rules",
            "excerpt": {
              "ref": "architecture.md#88-the-organizations-rules",
              "heading": "8.8 The organization's rules",
              "paragraph": "What R-133 covers. Module 2 is the repository's multiplatform library: a core module and a desktop module, each an artifact, with `wasmJs` as the target that is not the JVM. The rule's clause that such a library keeps its conventions in an included `build-logic` (`.github/policy/build/multiplatform.md:28-29`) is the one that is revised with the build framework's multiplatform plugin (section 2.6); that revision lands in `.github` before unit 11 does. Modules 3 and 4 are applications (`api.md:12`): they publish nothing to Maven Central, and every other rule holds for them, the Java floor, the …",
              "hash": "fe88fcb20194"
            }
          },
          {
            "text": "Lay `dashboards-js/` as an empty package at `0.1.0-SNAPSHOT`, with one folder per named test set, its type check and its job in continuous integration.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Lay `contract/` and `docs/` as empty folders, each with its README.",
            "ref": "architecture.md#5-the-repositorys-layout",
            "excerpt": {
              "ref": "architecture.md#5-the-repositorys-layout",
              "heading": "5. The repository's layout",
              "paragraph": "The dot stands in the repository's name alone. Every build identity leaves it out: the Gradle root project `dashboards`, the artifacts `dashboards-*` under the group `io.github.spartanlaboratories`, the packages under `com.spartanlabs.dashboards`, and the npm name `@spartanlaboratories/dashboards`. The repository is public, under Apache-2.0, as SpartanUI and SpartanGraphics are.",
              "hash": "ecbe5d855f76"
            }
          },
          {
            "text": "Name the repository settings to apply.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#4 landed through PR #37 as 0b137e8: the root files, `dashboards-js` as an empty private package at `0.1.0-SNAPSHOT` with its six test sets, its type check and its two runs of continuous integration, which passed on Linux and on Windows, and `contract/` and `docs/` with their READMEs. Nothing is published and no version moves."
      }
    },
    {
      "id": "contract",
      "group": "Contract",
      "name": "The contract",
      "system": "contract",
      "where": "`contract/`",
      "unit": {
        "n": 2,
        "slug": "contract",
        "issue": 5,
        "blockedBy": [
          4
        ],
        "branch": null,
        "folder": "5-contract/",
        "board": "5-contract/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-20"
        },
        "tests": {
          "updated": "2026-12-20T21:20:11Z",
          "added": [
            {
              "class": "schema.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/schema.test.js",
              "tests": 14,
              "rows": [
                "element-schema",
                "index-schema",
                "store-layout",
                "versions"
              ],
              "stage": "S2"
            },
            {
              "class": "tokens.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/tokens.test.js",
              "tests": 6,
              "rows": [
                "tokens"
              ],
              "stage": "S3"
            },
            {
              "class": "fixtures.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/fixtures.test.js",
              "tests": 9,
              "rows": [
                "fixtures",
                "versions",
                "store-layout"
              ],
              "stage": "S4"
            },
            {
              "class": "vocabulary.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/vocabulary.test.js",
              "tests": 3,
              "rows": [
                "vocabulary-check"
              ],
              "stage": "S5"
            },
            {
              "class": "integration/contract/vocabulary.test.js",
              "module": "dashboards-js",
              "testSet": "integration",
              "path": "dashboards-js/test/integration/contract/vocabulary.test.js",
              "tests": 1,
              "rows": [
                "vocabulary-check"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "skipped",
                "passed": 0,
                "failed": 0,
                "skipped": 1,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              }
            }
          ],
          "amended": [
            {
              "class": "contract/schema.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 24,
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              },
              "path": "dashboards-js/test/gating/contract/schema.test.js",
              "rows": [
                "element-schema",
                "index-schema",
                "tokens",
                "versions"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "contract/fixtures.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 10,
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              },
              "path": "dashboards-js/test/gating/contract/fixtures.test.js",
              "rows": [
                "fixtures",
                "versions"
              ],
              "stage": "Quality Review 1 fixes"
            },
            {
              "class": "contract/vocabulary.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              },
              "path": "dashboards-js/test/gating/contract/vocabulary.test.js",
              "rows": [
                "vocabulary-check"
              ],
              "stage": "Quality Review 1 fixes"
            }
          ],
          "relevant": [
            {
              "class": "contract/tokens.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              }
            },
            {
              "class": "package.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 9,
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              }
            },
            {
              "class": "package-lock.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              }
            },
            {
              "class": "tsconfig.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-20T21:20:11Z"
              }
            }
          ],
          "rowNames": {
            "element-schema": "The `board-elements/1` schema",
            "index-schema": "The `board-index/1` schema",
            "store-layout": "The store layout",
            "tokens": "The token sets and the palette",
            "fixtures": "The valid and invalid fixtures",
            "versions": "The rule for versions",
            "vocabulary-check": "The element kinds held to the vocabulary"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-20T14:12:14Z",
              "to": "2026-12-20T14:39:01Z",
              "ms": 1607000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-20T14:56:12Z",
              "to": "2026-12-20T15:36:45Z",
              "ms": 2433000
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-20T15:36:45Z",
              "to": "2026-12-20T16:48:36Z",
              "ms": 4311000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-20T16:48:36Z",
              "to": "2026-12-20T16:49:04Z",
              "ms": 28000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-20T16:49:04Z",
              "to": "2026-12-20T17:10:44Z",
              "ms": 1300000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T17:10:44Z",
              "to": "2026-12-20T17:34:39Z",
              "ms": 1435000
            },
            {
              "step": "remediation",
              "label": "Resolution",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T17:34:39Z",
              "to": "2026-12-20T18:48:28Z",
              "ms": 4429000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T18:48:28Z",
              "to": "2026-12-20T19:16:07Z",
              "ms": 1659000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T19:16:07Z",
              "to": "2026-12-20T20:38:43Z",
              "ms": 4956000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-20T20:38:43Z",
              "to": "2026-12-20T21:20:11Z",
              "ms": 2488000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-20T21:20:11Z",
              "to": "2026-12-20T21:22:48Z",
              "ms": 157000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-20T21:22:48Z",
              "to": "2026-12-20T23:02:41Z",
              "ms": 5993000
            }
          ],
          "activeMs": 30796000,
          "untimed": 2,
          "rows": 8,
          "asBuilt": {
            "amended": 6,
            "as-planned": 1,
            "deviated": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-20T17:34:39Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 1
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-20T19:16:07Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 3
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-20T21:20:11Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-20T14:12:14Z",
          "merged": "2026-12-20T23:02:03Z"
        },
        "dump": {
          "merge": "405e6ac",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 38,
          "merge": "405e6ac7a551a2d695305948a09c62cb4cbef61b"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No form of a board exists between its data and its markup. Each template holds its renderer as inline script that builds markup straight from the data, so there is no element tree, no schema for one, no store layout and no fixture two definitions could be held to.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward: the renderer inline, in a file of 5,630 lines",
          "`architecture.md` §2.1 — the five templates, 14,689 lines together"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "contract-folder",
          "name": "The contract as a folder at the root, data only, each language writing its types by hand against the same schemas and fixtures",
          "verdict": "accepted",
          "why": "Both toolchains read it as files, neither module owns it, and nothing is generated from it.",
          "source": "`architecture.md` §6.1",
          "link": "architecture.md#61-the-contract-contract"
        },
        {
          "id": "contract-in-js",
          "name": "The contract inside `dashboards-js`",
          "verdict": "declined",
          "why": "The Kotlin tests would reach into another module's folder, and the contract would read as that module's property.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "generated-types",
          "name": "The Kotlin types generated from the schema, or the schema from the Kotlin types",
          "verdict": "declined",
          "why": "It adds a generator to the build, and the closed vocabulary keeps the contract small enough to write twice and hold to fixtures.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "Once the contract is no longer small enough to write twice."
        },
        {
          "id": "data-schemas",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The data's shapes belong to the dashboards skill and change with it: a schema here would be a third statement of them, kept by hand.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Write `board-elements/1` and `board-index/1` as JSON Schema.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "State the store layout, the token sets and the palette.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "Add hand-written valid and invalid fixtures, every element kind in at least one valid tree.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "State the rule for versions: a document names its schema, and a reader accepts its major.",
            "ref": "architecture.md#61-the-contract-contract",
            "excerpt": {
              "ref": "architecture.md#61-the-contract-contract",
              "heading": "6.1 The contract (`contract/`)",
              "paragraph": "Responsibility. States the form of the documents the modules exchange or are held to, and nothing about any one board. · Owns. · `board-elements/1`: a board's kind, title and header facts, its Tabs and each Tab's elements, the inspector's entry for each selection key (the boards' own keys, `GUIDANCE.md:301-304`), its Legends and its footer. Each element is one of the vocabulary's terms, with a key that stays the same while the element does, its text, its children, a tone (a token, never a colour), a state (planned, live), how a Group places its children (in a column, in a wrapping line, in a …",
              "hash": "4e26a7d790bd"
            }
          },
          {
            "text": "Check the element kinds against the vocabulary's terms.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#5 landed through PR #38 as 405e6ac: the contract as data in `contract/`, three schemas, the token document, 97 documents to test against with their records and a pinned copy of SpartanUI's vocabulary, held by new tests in `dashboards-js`. Nothing is published and no version moves."
      }
    },
    {
      "id": "js-elements",
      "group": "dashboards-js",
      "name": "Elements and the board-kind registry, in JavaScript",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`, `src/kinds/`",
      "unit": {
        "n": 3,
        "slug": "js-elements",
        "issue": 6,
        "blockedBy": [
          5
        ],
        "branch": null,
        "folder": "6-js-elements/",
        "board": "6-js-elements/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-22"
        },
        "tests": {
          "updated": "2026-12-22T17:41:52Z",
          "added": [
            {
              "class": "names.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/names.test.js",
              "tests": 4,
              "rows": [
                "writer-form"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "patterns.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/patterns.test.js",
              "tests": 7,
              "rows": [
                "stamps",
                "writer-form",
                "reserved-names"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "forms.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/forms.test.js",
              "tests": 6,
              "rows": [
                "writer-form"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "problem.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/problem.test.js",
              "tests": 3,
              "rows": [
                "validation"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "refusal.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/refusal.test.js",
              "tests": 2,
              "rows": [
                "constructors"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "build.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/build.test.js",
              "tests": 3,
              "rows": [
                "writer-form",
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "elements.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/elements.test.js",
              "tests": 11,
              "rows": [
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "marks.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/marks.test.js",
              "tests": 3,
              "rows": [
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "actions.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/actions.test.js",
              "tests": 5,
              "rows": [
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "placements.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/placements.test.js",
              "tests": 3,
              "rows": [
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "board.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/board.test.js",
              "tests": 3,
              "rows": [
                "constructors"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "validate.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/elements/validate.test.js",
              "tests": 6,
              "rows": [
                "validation",
                "reading-newer",
                "stamps",
                "unkeyed-unknown-kind",
                "tests"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "reading.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/reading.test.js",
              "tests": 16,
              "rows": [
                "reading-newer",
                "stamps",
                "unkeyed-unknown-kind"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "rules.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/rules.test.js",
              "tests": 8,
              "rows": [
                "validation"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "order.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/order.test.js",
              "tests": 4,
              "rows": [
                "validation"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "ids.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/kinds/ids.test.js",
              "tests": 2,
              "rows": [
                "kind-registry"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "outcome.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/outcome.test.js",
              "tests": 5,
              "rows": [
                "kind-registry"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "registry.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/registry.test.js",
              "tests": 8,
              "rows": [
                "kind-registry",
                "document-kind"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "shipped.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/shipped.test.js",
              "tests": 1,
              "rows": [
                "kind-registry"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "index.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/index.test.js",
              "tests": 3,
              "rows": [
                "constructors",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "src.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/src.test.js",
              "tests": 5,
              "rows": [
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "component/elements/build.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/build.test.js",
              "tests": 17,
              "rows": [
                "constructors",
                "writer-form"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 17,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/patterns.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/patterns.test.js",
              "tests": 4,
              "rows": [
                "writer-form",
                "stamps"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/validate.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/validate.test.js",
              "tests": 6,
              "rows": [
                "validation",
                "reading-newer",
                "stamps",
                "unkeyed-unknown-kind",
                "tests"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "component/elements/validate.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/elements/validate.test.js",
              "tests": 7,
              "rows": [
                "validation"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/validate.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/validate.test.js",
              "tests": 2,
              "rows": [
                "validation"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/order.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/order.test.js",
              "tests": 2,
              "rows": [
                "validation"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/problem.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/problem.test.js",
              "tests": 2,
              "rows": [
                "validation"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/kinds/outcome.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/kinds/outcome.test.js",
              "tests": 2,
              "rows": [
                "kind-registry"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/kinds/registry.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/kinds/registry.test.js",
              "tests": 3,
              "rows": [
                "kind-registry",
                "document-kind"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/build.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/build.test.js",
              "tests": 4,
              "rows": [
                "constructors"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/kinds/outcome.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/kinds/outcome.test.js",
              "tests": 3,
              "rows": [
                "kind-registry",
                "validation"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/kinds/registry.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/kinds/registry.test.js",
              "tests": 3,
              "rows": [
                "kind-registry",
                "document-kind"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/refusal.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/refusal.test.js",
              "tests": 2,
              "rows": [
                "constructors"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/problem.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/problem.test.js",
              "tests": 2,
              "rows": [
                "validation"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/kinds/shipped.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/kinds/shipped.test.js",
              "tests": 1,
              "rows": [
                "kind-registry"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "nonfunctional/elements/build.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/elements/build.test.js",
              "tests": 3,
              "rows": [
                "constructors",
                "tests"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/patterns.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/patterns.test.js",
              "tests": 1,
              "rows": [
                "constructors",
                "validation"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/reading.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/reading.test.js",
              "tests": 1,
              "rows": [
                "reading-newer",
                "validation"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "deterministic/elements/rules.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/elements/rules.test.js",
              "tests": 2,
              "rows": [
                "validation"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/placements.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/placements.test.js",
              "tests": 1,
              "rows": [
                "constructors"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "gating/elements/refusal.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/refusal.test.js",
              "tests": 1,
              "rows": [
                "constructors"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-22T17:41:52Z"
              }
            }
          ],
          "amended": [
            {
              "class": "schema.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/schema.test.js",
              "rows": [
                "stamps"
              ],
              "stage": "S1",
              "tests": 24,
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "fixtures.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/fixtures.test.js",
              "rows": [
                "stamps",
                "reading-newer",
                "unkeyed-unknown-kind"
              ],
              "stage": "S1",
              "tests": 11,
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "package.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package.test.js",
              "tests": 10,
              "rows": [
                "constructors"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            }
          ],
          "relevant": [
            {
              "class": "vocabulary.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/vocabulary.test.js",
              "tests": 3,
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "tokens.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/tokens.test.js",
              "tests": 6,
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "package-lock.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/package-lock.test.js",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "tsconfig.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/tsconfig.test.js",
              "tests": 5,
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            },
            {
              "class": "integration/contract/vocabulary.test.js",
              "module": "dashboards-js",
              "testSet": "integration",
              "path": "dashboards-js/test/integration/contract/vocabulary.test.js",
              "tests": 1,
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": null,
                "at": "2026-12-22T17:41:52Z"
              }
            }
          ],
          "base": "main",
          "rowNames": {
            "constructors": "One constructor per element kind",
            "writer-form": "What a tree is written as",
            "validation": "The check of a tree against the contract",
            "reading-newer": "The rule for versions, as a reader",
            "stamps": "A stamp that names no instant",
            "kind-registry": "The registry of board kinds",
            "document-kind": "A data document's kind",
            "unkeyed-unknown-kind": "Documents for an unknown kind with no usable key",
            "reserved-names": "The names Windows reserves, read again",
            "tests": "The tests on the contract's documents"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-20T23:06:42Z",
              "to": "2026-12-22T04:16:32Z",
              "ms": 104990000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-22T14:35:56Z",
              "to": "2026-12-22T14:38:35Z",
              "ms": 159000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-22T14:38:35Z",
              "to": "2026-12-22T15:09:25Z",
              "ms": 1850000
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-22T15:09:25Z",
              "to": "2026-12-22T16:01:07Z",
              "ms": 3102000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-22T16:01:07Z",
              "to": "2026-12-22T16:01:07Z",
              "ms": 0
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-22T16:01:07Z",
              "to": "2026-12-22T16:45:05Z",
              "ms": 2638000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T16:45:05Z",
              "to": "2026-12-22T16:55:36Z",
              "ms": 631000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T16:55:36Z",
              "to": "2026-12-22T17:06:30Z",
              "ms": 654000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T17:06:30Z",
              "to": "2026-12-22T17:16:15Z",
              "ms": 585000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T17:16:15Z",
              "to": "2026-12-22T17:20:39Z",
              "ms": 264000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-22T17:20:39Z",
              "to": "2026-12-22T17:26:29Z",
              "ms": 350000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-22T17:37:10Z",
              "to": "2026-12-22T17:41:52Z",
              "ms": 282000
            },
            {
              "step": "document",
              "label": "Document · visit 1",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T17:41:52Z",
              "to": "2026-12-22T19:15:24Z",
              "ms": 5612000
            },
            {
              "step": "document",
              "label": "Document · visit 2",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T19:16:57Z",
              "to": "2026-12-22T19:17:14Z",
              "ms": 17000
            },
            {
              "step": "document",
              "label": "Document · visit 3",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-22T19:18:33Z",
              "to": "2026-12-22T19:21:29Z",
              "ms": 176000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-22T19:21:29Z",
              "to": "2026-12-22T19:21:29Z",
              "ms": 0
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-22T19:21:29Z",
              "to": "2026-12-22T19:24:57Z",
              "ms": 208000
            }
          ],
          "activeMs": 121518000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "amended": 3,
            "as-planned": 9,
            "deviated": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-22T16:55:36Z",
              "findings": {
                "test": 10,
                "code": 4
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-22T17:16:15Z",
              "findings": {
                "test": 13,
                "code": 1
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-22T17:26:29Z",
              "findings": {
                "test": 9,
                "code": 2
              },
              "route": null
            }
          ],
          "sized": "2026-12-20T23:06:42Z",
          "merged": "2026-12-22T19:20:08Z"
        },
        "dump": {
          "merge": "58e74a6",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 39,
          "merge": "58e74a68e06e345a8272b4b0446dcf01cae05737"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing builds or checks an element tree, and nothing names a kind of board apart from the code that draws it. The kinds that data and scripts tell apart are read only by the templates' inline scripts and the skill's Node scripts.",
        "evidence": [
          "`architecture.md` §2.1 — `boards.md:34-38`, `system/scripts/check-board.js:8`: the kinds `plan-board`, `work-board` and `org-work-board`",
          "`architecture.md` §2.1 — what reads a board's data is JavaScript alone"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "plain-js-pure",
          "name": "Plain JavaScript in ES modules with JSDoc types, Elements and Board kinds pure: no file and no clock read",
          "verdict": "accepted",
          "why": "The module needs nothing at run time, and the same code can later run in a board's own script.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "kotlin-to-js",
          "name": "One Kotlin source, compiled to JavaScript for the HTML boards",
          "verdict": "declined",
          "why": "It needs a Kotlin/JS target, puts a Kotlin build in front of scripts that run with Node alone, and puts the Kotlin runtime into boards that must stay self-contained.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the JavaScript module were to be retired."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the Elements system: one constructor per element kind returning plain immutable values, and the validation of a tree against the contract, returning a list of problems.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Build the Board kinds system with no kind registered: the registry's interface, and which kind a data document belongs to by the schema it names.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Test both on the contract's fixtures.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#6 landed through PR #39 as 58e74a6: in `dashboards-js`, the 50 constructors, `validate`, and the registry of board kinds, shipped with no kind, behind one entry point; the contract's stamp now refuses a time that names no instant. Nothing is published and no version moves."
      }
    },
    {
      "id": "js-preview",
      "group": "dashboards-js",
      "name": "The plain HTML preview",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/preview/`",
      "unit": {
        "n": 4,
        "slug": "js-preview",
        "issue": 7,
        "blockedBy": [
          6
        ],
        "branch": null,
        "folder": "7-js-preview/",
        "board": "7-js-preview/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-25"
        },
        "tests": {
          "updated": "2026-12-25T08:52:04Z",
          "added": [
            {
              "class": "text.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/text.test.js",
              "tests": 19,
              "stage": "Quality Review 4 fixes",
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-25T02:45:16Z"
              },
              "rows": [
                "one-file"
              ]
            },
            {
              "class": "numbering.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/numbering.test.js",
              "tests": 6,
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "palette.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/palette.test.js",
              "tests": 2,
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "boxes.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/boxes.test.js",
              "tests": 11,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind",
                "newer-documents"
              ]
            },
            {
              "class": "bars.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/bars.test.js",
              "tests": 7,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "line.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/line.test.js",
              "tests": 6,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "places.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/places.test.js",
              "tests": 10,
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind",
                "newer-documents"
              ]
            },
            {
              "class": "kinds.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/kinds.test.js",
              "tests": 33,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind",
                "newer-documents"
              ]
            },
            {
              "class": "draw.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/draw.test.js",
              "tests": 8,
              "stage": "Quality Review 4 fixes",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 5,
                "at": "2026-12-25T02:45:16Z"
              },
              "rows": [
                "one-file",
                "each-kind"
              ]
            },
            {
              "class": "kinds.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/kinds.test.js",
              "tests": 2,
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "connectors.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/connectors.test.js",
              "tests": 4,
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "page-script.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/page-script.test.js",
              "tests": 49,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 49,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "script.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/preview/script.test.js",
              "tests": 21,
              "stage": "Quality Review 5 fixes",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-25T08:52:04Z"
              },
              "rows": [
                "each-kind",
                "tests"
              ]
            },
            {
              "class": "page-script.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/page-script.test.js",
              "tests": 4,
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            },
            {
              "class": "style.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/style.test.js",
              "tests": 21,
              "stage": "Quality Review 5 fixes",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-25T08:52:04Z"
              },
              "rows": [
                "one-file"
              ]
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/page.test.js",
              "tests": 11,
              "stage": "Quality Review 4 fixes",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-25T08:52:04Z"
              },
              "rows": [
                "one-file",
                "newer-documents",
                "tests"
              ]
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/preview/page.test.js",
              "tests": 2,
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "one-file"
              ]
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/preview/page.test.js",
              "tests": 16,
              "stage": "Quality Review 5 fixes",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 6,
                "at": "2026-12-25T08:52:04Z"
              },
              "rows": [
                "one-file"
              ]
            },
            {
              "class": "errors.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/cli/errors.test.js",
              "tests": 1,
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "arguments.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/cli/arguments.test.js",
              "tests": 4,
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "command.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/cli/command.test.js",
              "tests": 4,
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/cli/run.test.js",
              "tests": 4,
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "files.test.js",
              "module": "dashboards-js",
              "testSet": "integration",
              "path": "dashboards-js/test/integration/cli/files.test.js",
              "tests": 9,
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "preview.test.js",
              "module": "dashboards-js",
              "testSet": "integration",
              "path": "dashboards-js/test/integration/cli/preview.test.js",
              "tests": 7,
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "dashboards.test.js",
              "module": "dashboards-js",
              "testSet": "e2e",
              "path": "dashboards-js/test/e2e/bin/dashboards.test.js",
              "tests": 5,
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "preview-command"
              ]
            },
            {
              "class": "run.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/cli/run.test.js",
              "tests": 3,
              "rows": [
                "preview-command"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "files.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/cli/files.test.js",
              "tests": 1,
              "rows": [
                "preview-command"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "files.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/cli/files.test.js",
              "tests": 4,
              "rows": [
                "preview-command"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "arguments.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/cli/arguments.test.js",
              "tests": 1,
              "rows": [
                "preview-command"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "command.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/cli/command.test.js",
              "tests": 1,
              "rows": [
                "preview-command"
              ],
              "stage": "Quality Review 1 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "page-script.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/preview/page-script.test.js",
              "tests": 2,
              "rows": [
                "each-kind"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              }
            },
            {
              "class": "page-script.test.js",
              "module": "dashboards-js",
              "path": "dashboards-js/test/nonfunctional/preview/page-script.test.js",
              "testSet": "nonfunctional",
              "tests": 1,
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "each-kind"
              ]
            }
          ],
          "amended": [
            {
              "class": "src.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/src.test.js",
              "tests": 8,
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-24T16:08:40Z"
              },
              "rows": [
                "tests"
              ]
            }
          ],
          "relevant": [],
          "rowNames": {
            "one-file": "A document drawn as one HTML file",
            "each-kind": "A drawing for each kind of element",
            "newer-documents": "What the preview does not know",
            "preview-command": "The `preview` command",
            "tests": "The tests on the contract's documents"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T00:23:11Z",
              "to": "2026-12-24T00:42:31Z",
              "ms": 1160000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-24T01:03:23Z",
              "to": "2026-12-24T01:06:51Z",
              "ms": 208000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-24T01:06:51Z",
              "to": "2026-12-24T01:53:19Z",
              "ms": 2788000
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-24T01:53:19Z",
              "to": "2026-12-24T03:19:26Z",
              "ms": 5167000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-24T03:19:26Z",
              "to": "2026-12-24T03:20:45Z",
              "ms": 79000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-24T03:20:45Z",
              "to": "2026-12-24T03:46:03Z",
              "ms": 1518000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T03:46:03Z",
              "to": "2026-12-24T03:56:38Z",
              "ms": 635000
            },
            {
              "step": "remediation",
              "label": "Resolution",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T03:56:38Z",
              "to": "2026-12-24T05:01:58Z",
              "ms": 3920000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T05:01:58Z",
              "to": "2026-12-24T05:15:49Z",
              "ms": 831000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T05:15:49Z",
              "to": "2026-12-24T05:59:53Z",
              "ms": 2644000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T05:59:53Z",
              "to": "2026-12-24T06:15:07Z",
              "ms": 914000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T14:15:00Z",
              "to": "2026-12-24T15:39:36Z",
              "ms": 5076000
            },
            {
              "step": "qa",
              "label": "Quality Review 4",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-24T15:39:36Z",
              "to": "2026-12-24T16:08:40Z",
              "ms": 1744000
            },
            {
              "step": "remediation",
              "label": "Resolution of Quality Review 4",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-24T16:28:54Z",
              "to": "2026-12-25T02:29:45Z",
              "ms": 36051000
            },
            {
              "step": "qa",
              "label": "Quality Review 5",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T02:29:45Z",
              "to": "2026-12-25T02:45:16Z",
              "ms": 931000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 5 · visit 1",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T02:49:25Z",
              "to": "2026-12-25T03:40:58Z",
              "ms": 3093000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 5 · visit 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T08:12:46Z",
              "to": "2026-12-25T08:40:06Z",
              "ms": 1640000
            },
            {
              "step": "qa",
              "label": "Quality Review 6",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T08:40:06Z",
              "to": "2026-12-25T08:52:04Z",
              "ms": 718000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 6",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T08:52:04Z",
              "to": "2026-12-25T09:07:50Z",
              "ms": 946000
            },
            {
              "step": "document",
              "label": "Document · visit 1",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-25T09:07:50Z",
              "to": "2026-12-25T09:27:13Z",
              "ms": 1163000
            },
            {
              "step": "document",
              "label": "Document · visit 2",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-25T16:40:10Z",
              "to": "2026-12-25T17:18:36Z",
              "ms": 2306000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-25T17:18:36Z",
              "to": "2026-12-25T17:19:20Z",
              "ms": 44000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-25T17:19:20Z",
              "to": "2026-12-25T17:20:32Z",
              "ms": 72000
            }
          ],
          "activeMs": 73648000,
          "untimed": 1,
          "rows": 8,
          "asBuilt": {
            "amended": 5,
            "as-planned": 3
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-24T03:56:38Z",
              "findings": {
                "test": 10,
                "code": 4
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-24T05:15:49Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-24T06:15:07Z",
              "findings": {
                "test": 6,
                "code": 3
              },
              "route": "remediation"
            },
            {
              "pass": 4,
              "verdict": "changes-requested",
              "at": "2026-12-24T16:08:40Z",
              "findings": {
                "test": 11,
                "code": 3
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 5,
              "verdict": "changes-requested",
              "at": "2026-12-25T02:45:16Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "route": "on-the-spot"
            },
            {
              "pass": 6,
              "verdict": "changes-requested",
              "at": "2026-12-25T08:52:04Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-24T00:23:11Z",
          "merged": "2026-12-25T17:20:32Z"
        },
        "dump": {
          "merge": "796226e",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 46,
          "merge": "796226ece61977ac61f6c3957d8bdf084e619cf6"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No element tree can be looked at. What draws a board is inside its template, so a board can be seen only through its own renderer.",
        "evidence": [
          "`architecture.md` §2.1 — what draws a board is inside its template: inline script building markup from the data"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "generic-preview",
          "name": "A generic drawing of each element kind, as one plain self-contained HTML file to look at",
          "verdict": "accepted",
          "why": "Any valid tree can be looked at before any application exists, and it replaces no template, as it is not a board.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the Preview system: any valid tree as one self-contained file, each element kind drawn generically.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Add the `preview` command.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#7 landed through PR #46 as 796226e: in `dashboards-js`, the Preview system, which draws any valid document as one self-contained HTML file with one drawing for each kind of element, and the `preview` command, the package's first program. The check in a browser was made in Edge and Chrome, not in Firefox or Safari. Nothing is published and no version moves."
      }
    },
    {
      "id": "js-work-board",
      "group": "dashboards-js",
      "name": "The repository work board's JavaScript definition",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/work-board/` · `contract/fixtures/`",
      "unit": {
        "n": 5,
        "slug": "js-work-board",
        "issue": 8,
        "blockedBy": [
          6
        ],
        "branch": null,
        "folder": "8-js-work-board/",
        "board": "8-js-work-board/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-26"
        },
        "tests": {
          "updated": "2026-12-25T23:37:47Z",
          "added": [
            {
              "class": "reading.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/reading.test.js",
              "tests": 9,
              "stage": "S1",
              "rows": [
                "data-read",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "calendar.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/calendar.test.js",
              "tests": 10,
              "stage": "S1",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "words.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/words.test.js",
              "tests": 4,
              "stage": "S1",
              "rows": [
                "names-ported",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "names.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/names.test.js",
              "tests": 5,
              "stage": "S1",
              "rows": [
                "names-ported",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "links.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/links.test.js",
              "tests": 5,
              "stage": "S1",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "prose.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/prose.test.js",
              "tests": 2,
              "stage": "S1",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/parts.test.js",
              "tests": 6,
              "stage": "S1",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "read.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/read.test.js",
              "tests": 16,
              "stage": "S2",
              "rows": [
                "data-read",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "states.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/states.test.js",
              "tests": 11,
              "stage": "S2",
              "rows": [
                "names-ported",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "forest.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/forest.test.js",
              "tests": 14,
              "stage": "S2",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/header.test.js",
              "tests": 6,
              "stage": "S3",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "row.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/row.test.js",
              "tests": 13,
              "stage": "S3",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "runs.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
              "tests": 9,
              "stage": "S3",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "flow.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/flow.test.js",
              "tests": 11,
              "stage": "S3",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/run.test.js",
              "tests": 6,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/record.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/record.test.js",
              "tests": 8,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/clock.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/clock.test.js",
              "tests": 10,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/waits.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/waits.test.js",
              "tests": 11,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/context.test.js",
              "tests": 7,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/inspector.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/inspector.test.js",
              "tests": 19,
              "stage": "S4",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 19,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "component/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/kind.test.js",
              "tests": 8,
              "stage": "S5",
              "rows": [
                "board-made",
                "kind-registered",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "calendar.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/calendar.test.js",
              "tests": 1,
              "stage": "S1",
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "links.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/links.test.js",
              "tests": 1,
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "names.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/names.test.js",
              "tests": 2,
              "rows": [
                "names-ported",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "parts.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/parts.test.js",
              "tests": 1,
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "prose.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/prose.test.js",
              "tests": 1,
              "rows": [
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "reading.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/reading.test.js",
              "tests": 5,
              "rows": [
                "data-read",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "words.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/words.test.js",
              "tests": 2,
              "rows": [
                "names-ported",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 or 2 fixes"
            },
            {
              "class": "deterministic/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/work-board/kind.test.js",
              "tests": 7,
              "stage": "S6",
              "rows": [
                "board-made",
                "fixture-boards",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "gating/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/work-board/kind.test.js",
              "tests": 6,
              "stage": "S6",
              "rows": [
                "kind-registered",
                "names-ported",
                "fixture-boards",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "nonfunctional/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/boards/work-board/kind.test.js",
              "tests": 6,
              "stage": "S6",
              "rows": [
                "data-read",
                "board-made",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "kind.test.js",
              "module": "dashboards-js",
              "testSet": "e2e",
              "path": "dashboards-js/test/e2e/boards/work-board/kind.test.js",
              "tests": 1,
              "rows": [
                "kind-registered",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "Quality Review 1 fixes"
            }
          ],
          "amended": [
            {
              "class": "component/kinds/shipped.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/shipped.test.js",
              "tests": 1,
              "stage": "S5",
              "rows": [
                "kind-registered",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "src.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/src.test.js",
              "tests": 8,
              "rows": [
                "kind-registered",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "S5"
            },
            {
              "class": "gating/index.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/index.test.js",
              "tests": 4,
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "S6"
            },
            {
              "class": "gating/elements/validate.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/elements/validate.test.js",
              "tests": 7,
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              },
              "stage": "S6"
            }
          ],
          "relevant": [
            {
              "class": "fixtures.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/contract/fixtures.test.js",
              "tests": 11,
              "rows": [
                "fixture-boards"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "shipped.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/kinds/shipped.test.js",
              "tests": 1,
              "rows": [
                "kind-registered"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/page.test.js",
              "tests": 11,
              "rows": [
                "fixture-boards"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "kinds.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/preview/kinds.test.js",
              "tests": 2,
              "rows": [
                "fixture-boards"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/preview/page.test.js",
              "tests": 2,
              "rows": [
                "fixture-boards"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            },
            {
              "class": "page.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/preview/page.test.js",
              "tests": 16,
              "rows": [
                "fixture-boards"
              ],
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-25T23:37:47Z"
              }
            }
          ],
          "base": "main",
          "rowNames": {
            "data-read": "`board.json` read and checked",
            "board-made": "The board made as elements",
            "names-ported": "The names of the steps and reviews",
            "kind-registered": "The first kind in the registry",
            "fixture-boards": "The first fixture boards and their expected documents",
            "tests": "The tests of the kind"
          }
        },
        "dump": {
          "merge": "0932371",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-25T18:49:35Z",
              "to": "2026-12-25T19:05:49Z",
              "ms": 974000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-25T19:08:08Z",
              "to": "2026-12-25T19:08:45Z",
              "ms": 37000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-25T19:08:45Z",
              "to": "2026-12-25T19:08:45Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-25T19:08:45Z",
              "to": "2026-12-25T21:26:58Z",
              "ms": 8293000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-25T21:26:58Z",
              "to": "2026-12-25T21:29:04Z",
              "ms": 126000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-25T21:29:04Z",
              "to": "2026-12-25T22:12:00Z",
              "ms": 2576000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T22:12:00Z",
              "to": "2026-12-25T22:27:09Z",
              "ms": 909000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T22:27:09Z",
              "to": "2026-12-25T22:38:10Z",
              "ms": 661000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T22:38:10Z",
              "to": "2026-12-25T22:50:40Z",
              "ms": 750000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T22:50:40Z",
              "to": "2026-12-25T22:57:46Z",
              "ms": 426000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-25T22:57:46Z",
              "to": "2026-12-25T23:29:25Z",
              "ms": 1899000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3 · visit 1",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T23:29:25Z",
              "to": "2026-12-25T23:29:56Z",
              "ms": 31000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3 · visit 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-25T23:32:10Z",
              "to": "2026-12-25T23:38:07Z",
              "ms": 357000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-25T23:38:07Z",
              "to": "2026-12-26T00:56:47Z",
              "ms": 4720000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-26T00:56:47Z",
              "to": "2026-12-26T00:59:53Z",
              "ms": 186000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-26T00:59:53Z",
              "to": "2026-12-26T00:59:53Z",
              "ms": 0
            }
          ],
          "activeMs": 21945000,
          "untimed": 1,
          "rows": 10,
          "asBuilt": {
            "as-planned": 8,
            "amended": 2
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-25T22:27:09Z",
              "findings": {
                "test": 12,
                "code": 3
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-25T22:50:40Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-25T23:29:25Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-25T18:49:35Z",
          "merged": "2026-12-26T00:59:53Z"
        },
        "landing": {
          "pr": 48,
          "merge": "093237188bb73cf4c6864a5298682afb150df94f"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The repository work board exists only as its template plus data. `board.json` (`work-board/1`) is written by its generator and drawn by the template's inline script, and nothing turns it into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/board.json:3`: `work-board/1`",
          "`architecture.md` §2.1 — `plan/scripts/board.js:1-4`: the generator"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "definitions-both-languages",
          "name": "A board definition per kind in module 1, and one in Kotlin, both held to the same golden trees",
          "verdict": "accepted",
          "why": "Module 1 shows a real board, and the Kotlin definitions have something exact to be equal to.",
          "source": "`architecture.md` §1, §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "no-js-definitions",
          "name": "Module 1 without board definitions",
          "verdict": "declined",
          "why": "Module 1 would show no real board, nothing of a board's logic could be built until the build framework is ready, and the Kotlin definitions would have nothing exact to be equal to.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the HTML boards were never to draw from the tree and the Kotlin modules did not have to wait for the build framework."
        },
        {
          "id": "logic-once-in-js",
          "name": "Each board's logic once, in JavaScript, the Kotlin applications drawing the trees its tooling writes",
          "verdict": "declined",
          "why": "It does not fit Kotlin modules that hold and need no JavaScript.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If one home for every rule of a board mattered more than Kotlin applications that stand alone."
        },
        {
          "id": "declarative-language",
          "name": "A declarative language for board definitions, interpreted in both languages",
          "verdict": "declined",
          "why": "The boards' displays are too particular for a language that stays small.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the boards settled into a few fixed layouts."
        },
        {
          "id": "move-skill-first",
          "name": "Moving the dashboards skill's scripts, templates and verification in first",
          "verdict": "declined",
          "why": "It moves the code every board on the machine depends on before anything has proven the abstractions, and every file would have to be reworded as it moves.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Read `board.json` (`work-board/1`), check it and turn it into its tree: its Tabs, Rows, Tiles, Legends and inspector entries.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Copy the skill's work-board fixtures into the contract, under its fixture index.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Write their golden trees, read them through in the preview, and commit them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#8 landed through PR #48 as 0932371: in `dashboards-js`, the first kind of board, the repository work board, whose data is read, checked and turned into its elements under `src/boards/`, and in the contract three fixture boards with their expected documents. Nothing is published and no version moves."
      }
    },
    {
      "id": "js-org-work-board",
      "group": "dashboards-js",
      "name": "The org work board's JavaScript definition",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/org-work-board/`",
      "unit": {
        "n": 6,
        "slug": "js-org-work-board",
        "issue": 9,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": "9-js-org-work-board/",
        "board": "9-js-org-work-board/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": "2026-12-26"
        },
        "tests": {
          "base": "main",
          "updated": "2026-12-26T05:29:21Z",
          "added": [
            {
              "class": "component/boards/runs/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/context.test.js",
              "tests": 6,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "systems.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/systems.test.js",
              "tests": 4,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "tiles.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/tiles.test.js",
              "tests": 7,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "tree.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/tree.test.js",
              "tests": 8,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/org-work-board/places.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/places.test.js",
              "tests": 10,
              "rows": [
                "data-read",
                "board-made",
                "repository-rows"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/org-work-board/read.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/read.test.js",
              "tests": 16,
              "rows": [
                "data-read",
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "component/boards/org-work-board/header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/header.test.js",
              "tests": 6,
              "rows": [
                "board-made",
                "repository-rows"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "repositories.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/repositories.test.js",
              "tests": 12,
              "rows": [
                "board-made",
                "repository-rows"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "component/boards/org-work-board/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/context.test.js",
              "tests": 6,
              "rows": [
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "component/boards/org-work-board/record.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/record.test.js",
              "tests": 3,
              "rows": [
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "weeks.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/weeks.test.js",
              "tests": 13,
              "rows": [
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "component/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/kind.test.js",
              "tests": 9,
              "rows": [
                "kind-registered"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/org-work-board/kind.test.js",
              "tests": 5,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "e2e/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "e2e",
              "path": "dashboards-js/test/e2e/boards/org-work-board/kind.test.js",
              "tests": 1,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "gating/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/org-work-board/kind.test.js",
              "tests": 6,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "nonfunctional/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/boards/org-work-board/kind.test.js",
              "tests": 4,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            }
          ],
          "amended": [
            {
              "class": "component/boards/calendar.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/calendar.test.js",
              "tests": 14,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/links.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/links.test.js",
              "tests": 15,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/parts.test.js",
              "tests": 9,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/reading.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/reading.test.js",
              "tests": 21,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "clock.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/clock.test.js",
              "tests": 12,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "flow.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/flow.test.js",
              "tests": 14,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "forest.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/forest.test.js",
              "tests": 14,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "inspector.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/inspector.test.js",
              "tests": 24,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "read.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/read.test.js",
              "tests": 16,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "row.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/row.test.js",
              "tests": 13,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/runs/run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/run.test.js",
              "tests": 6,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "states.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/states.test.js",
              "tests": 11,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "waits.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/waits.test.js",
              "tests": 14,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/work-board/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/context.test.js",
              "tests": 3,
              "rows": [
                "repository-rows",
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/header.test.js",
              "tests": 2,
              "rows": [
                "repository-rows",
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/kind.test.js",
              "tests": 11,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "record.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/record.test.js",
              "tests": 8,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "at": "2026-12-26T05:29:21Z"
              }
            },
            {
              "class": "runs.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
              "tests": 4,
              "rows": [
                "repository-rows",
                "board-made"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/calendar.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/calendar.test.js",
              "tests": 2,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/links.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/links.test.js",
              "tests": 1,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/parts.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/parts.test.js",
              "tests": 1,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/reading.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/reading.test.js",
              "tests": 7,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "gating/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/work-board/kind.test.js",
              "tests": 6,
              "rows": [
                "repository-rows"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "component/kinds/shipped.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/shipped.test.js",
              "tests": 1,
              "rows": [
                "kind-registered"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "deterministic/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/work-board/kind.test.js",
              "tests": 7,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            },
            {
              "class": "nonfunctional/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/boards/work-board/kind.test.js",
              "tests": 6,
              "rows": [
                "fixture-board",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-26T05:24:59Z"
              }
            }
          ],
          "relevant": [],
          "rowNames": {
            "data-read": "The org work board's `board.json` read and checked",
            "board-made": "The board made as elements",
            "repository-rows": "Each repository's Rows through the work board's parts",
            "kind-registered": "The second kind in the registry",
            "fixture-board": "The org work board's fixture board and its expected document",
            "tests": "The tests of the kind"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-26T01:24:52Z",
              "to": "2026-12-26T02:00:41Z",
              "ms": 2149000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-26T02:02:54Z",
              "to": "2026-12-26T02:06:33Z",
              "ms": 219000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-26T02:06:33Z",
              "to": "2026-12-26T02:06:33Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-26T02:06:33Z",
              "to": "2026-12-26T04:19:47Z",
              "ms": 7994000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-26T04:19:47Z",
              "to": "2026-12-26T04:21:15Z",
              "ms": 88000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-26T04:21:15Z",
              "to": "2026-12-26T05:12:11Z",
              "ms": 3056000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-26T05:12:11Z",
              "to": "2026-12-26T05:24:59Z",
              "ms": 768000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-26T05:24:59Z",
              "to": "2026-12-26T05:31:01Z",
              "ms": 362000
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-26T05:31:01Z",
              "to": "2026-12-26T06:56:31Z",
              "ms": 5130000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-26T06:56:31Z",
              "to": "2026-12-26T06:57:18Z",
              "ms": 47000
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-26T06:57:18Z",
              "to": "2026-12-26T06:59:24Z",
              "ms": 126000
            }
          ],
          "activeMs": 19939000,
          "untimed": 1,
          "rows": 9,
          "asBuilt": {
            "as-planned": 8,
            "amended": 1
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-26T05:24:59Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "route": "on-the-spot"
            }
          ],
          "sized": "2026-12-26T01:24:52Z",
          "merged": "2026-12-26T06:59:24Z"
        },
        "dump": {
          "merge": "2447dda",
          "dumps": 0,
          "changed": false,
          "lines": [
            0,
            0
          ],
          "classes": [
            0,
            0
          ],
          "members": [
            0,
            0
          ],
          "added": {
            "classes": 0,
            "members": 0
          },
          "removed": {
            "classes": 0,
            "members": 0
          }
        },
        "landing": {
          "pr": 51,
          "merge": "2447ddaefd56549340c98c48c64e24af2b192956"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The org work board exists only as its template plus data. Its data is `org-work-board/2`, while `boards.md` still names `/1`, and nothing turns either into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `plan/scripts/org-board.js:45`, `plan/RULES.md:3050`: `org-work-board/2`",
          "`architecture.md` §2.1 — `boards.md:38` still names `/1`"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "org-on-work-board-parts",
          "name": "`org-work-board/2`, with `/1` read alike, each repository's Rows made through the repository work board's parts",
          "verdict": "accepted",
          "why": "The repository Panels reuse what unit 5 builds, and older data still reads.",
          "source": "`architecture.md` §11",
          "link": "architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Define `org-work-board/2`, reading `/1` alike: the organization and repository Panels, each repository's Rows through unit 5's parts, each repository's figure of issues filed and landed, and the Tabs `Run record` and `Blocking`. No Ideas Panel is drawn.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Add its fixture and its golden tree.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#9 landed through PR #51 as 2447dda: in `dashboards-js`, the second kind of board, the org work board, whose data is read, checked and turned into its elements, with the parts it shares with the repository work board moved to `src/boards/runs/`, and in the contract two fixture boards with their expected documents. Nothing is published and no version moves."
      }
    },
    {
      "id": "js-plan-board-core",
      "group": "dashboards-js",
      "name": "The issue and tracking boards in JavaScript: the board itself",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "unit": {
        "n": 7,
        "slug": "js-plan-board-core",
        "issue": 10,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": "10-js-plan-board-core/",
        "board": "10-js-plan-board-core/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": null
        },
        "live": {
          "step": "document",
          "since": "2026-12-27T14:46:28Z",
          "updated": "2026-12-27T17:38:20Z",
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "steps": [
            "sizing",
            "interview",
            "research",
            "plan",
            "branch",
            "implementation",
            "qa",
            "remediation",
            "document",
            "landing",
            "merge",
            "landed"
          ],
          "waitingOn": null,
          "resume": null,
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T07:27:43Z",
              "findings": {
                "test": 12,
                "code": 5
              },
              "severity": {
                "minor": 0,
                "other": 17
              },
              "route": "remediation",
              "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T08:02:46Z",
              "findings": {
                "test": 14,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "remediation",
              "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T09:06:14Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 9
              },
              "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list.",
              "route": "remediation"
            },
            {
              "pass": 4,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T14:46:28Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "note": "A short review of the changes made for Quality Review 3 alone. Approved: every rule that review asked for is asserted, each assertion fails when its rule is broken, and the count in the as-built record is right. One minor finding, in the tests of the design, fixed in place at 8dff0e3: the last changes had moved the check that a Row left as it is keeps the link to its options onto a Row with no verdict, and the Row left as it is has that check again. The full suite then ran on that commit: of 1,234 tests 1,233 pass, and one is skipped."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-10-js-plan-board-core",
          "event": {
            "name": "document",
            "at": "2026-12-27T17:38:20Z",
            "note": "6 of 6 stages done"
          },
          "interview": [
            {
              "text": "On the new board, how does a reader reach the record of a finished step of the run?",
              "options": [
                "Tabs in the step Panel: the step now first, then one per finished step",
                "A closed Disclosure per finished step, under the step Panel",
                "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
                "A Chip per finished step that opens its record in the inspector"
              ],
              "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
              "asked": "2026-12-26T07:50:16Z",
              "answered": "2026-12-26T18:57:09Z"
            }
          ],
          "asked": [
            {
              "step": "remediation",
              "text": "The third and last Quality Review asks for eight more test cases and one corrected count; the code has no finding. How does #10 go on?",
              "options": [
                "Add the cases, correct the count, run the tests and go on with no further review",
                "Correct the count and go on; the cases go to an issue of their own",
                "Add the cases and hold a fourth review"
              ],
              "answer": "The eight groups of cases are added and the count in the as-built record is corrected; a short Quality Review 4 then reads those changes only.",
              "asked": "2026-12-27T09:06:50Z",
              "answered": "2026-12-27T14:39:33Z"
            }
          ],
          "stages": [
            {
              "id": "S1",
              "name": "Shared parts",
              "state": "done",
              "rows": [
                "shared-parts"
              ],
              "brief": "The parts of the work boards' runs that an issue's board needs too, moved up to what any board uses, those boards' documents staying the same",
              "kind": "work",
              "steps": [
                {
                  "id": "types",
                  "name": "Types and looks",
                  "state": "done",
                  "finished": "2026-12-27T07:04:10Z"
                },
                {
                  "id": "reviews",
                  "name": "Reviews",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "dependencies",
                  "name": "Dependencies",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "systems",
                  "name": "Systems",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "progress",
                  "name": "A tracking issue's progress",
                  "state": "done",
                  "finished": "2026-12-27T07:04:12Z"
                },
                {
                  "id": "visits",
                  "name": "Visits",
                  "state": "done",
                  "finished": "2026-12-27T07:04:12Z"
                },
                {
                  "id": "tiles",
                  "name": "Tiles",
                  "state": "done",
                  "finished": "2026-12-27T07:04:13Z"
                },
                {
                  "id": "readers",
                  "name": "Readers, links and keys",
                  "state": "done",
                  "finished": "2026-12-27T07:04:13Z"
                }
              ],
              "ref": "plan.md#s1-shared-parts",
              "started": "2026-12-27T05:26:06Z",
              "finished": "2026-12-27T07:04:13Z",
              "report": "What an issue's board needs too of the work boards' runs stands in src/boards/: types, looks, reviews, dependencies, systems, progress, visits and tiles, with parts, links and reading extended. The five expected documents that stood before are the same to the byte."
            },
            {
              "id": "S2",
              "name": "The data read",
              "state": "done",
              "rows": [
                "data-read"
              ],
              "brief": "An issue's board data checked into a model, with the steps' names, the states' looks and where each address leads",
              "kind": "work",
              "steps": [
                {
                  "id": "tables",
                  "name": "Steps and states",
                  "state": "done",
                  "finished": "2026-12-27T07:05:07Z"
                },
                {
                  "id": "run",
                  "name": "A run read",
                  "state": "done",
                  "finished": "2026-12-27T07:05:08Z"
                },
                {
                  "id": "board",
                  "name": "The board read",
                  "state": "done",
                  "finished": "2026-12-27T07:05:08Z"
                },
                {
                  "id": "references",
                  "name": "References and keys",
                  "state": "done",
                  "finished": "2026-12-27T07:04:14Z"
                }
              ],
              "ref": "plan.md#s2-the-data-read",
              "started": "2026-12-27T07:04:13Z",
              "finished": "2026-12-27T07:05:08Z",
              "report": "The data of an issue's board and of a tracking issue's is read and checked into one model, each fault named by its rule and its place, with the steps' names, the states' looks and where each address leads."
            },
            {
              "id": "S3",
              "name": "What is derived",
              "state": "done",
              "rows": [
                "header-and-wip",
                "timeline-tab",
                "tracking-units"
              ],
              "brief": "Where the board stands, the finished steps, the times and a tracking issue's chain",
              "kind": "work",
              "steps": [
                {
                  "id": "standing",
                  "name": "Where the board stands",
                  "state": "done",
                  "finished": "2026-12-27T07:05:09Z"
                },
                {
                  "id": "history",
                  "name": "The finished steps",
                  "state": "done",
                  "finished": "2026-12-27T07:05:09Z"
                },
                {
                  "id": "timeline",
                  "name": "The rule of times",
                  "state": "done",
                  "finished": "2026-12-27T07:05:10Z"
                },
                {
                  "id": "chain",
                  "name": "The chain",
                  "state": "done",
                  "finished": "2026-12-27T07:05:10Z"
                }
              ],
              "ref": "plan.md#s3-what-is-derived",
              "started": "2026-12-27T07:05:08Z",
              "finished": "2026-12-27T07:05:10Z",
              "report": "Where the board stands, the finished steps with their visits, each visit's times and a tracking issue's chain of units are derived from the data read, with nothing guessed."
            },
            {
              "id": "S4",
              "name": "The run",
              "state": "done",
              "rows": [
                "header-and-wip",
                "tracking-units"
              ],
              "brief": "The header and the WIP Panel: the StepBar, the step's Tabs, a tracking issue's Cards",
              "kind": "work",
              "steps": [
                {
                  "id": "parts",
                  "name": "Parts of a run and of a Row",
                  "state": "done",
                  "finished": "2026-12-27T07:05:58Z"
                },
                {
                  "id": "stages",
                  "name": "Stages",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "bodies",
                  "name": "What a step holds",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "panel",
                  "name": "The Tabs under the StepBar",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "legends",
                  "name": "The Legends"
                },
                {
                  "id": "wip",
                  "name": "The WIP Panel and the header",
                  "state": "done",
                  "finished": "2026-12-27T07:06:00Z"
                }
              ],
              "ref": "plan.md#s4-the-run",
              "started": "2026-12-27T07:05:10Z",
              "finished": "2026-12-27T07:06:00Z",
              "report": "The header and the WIP Panel are drawn: the StepBar, the step the run is at and each finished step in Tabs of their own, the Legends, and a Card for each unit at work on a tracking issue's board."
            },
            {
              "id": "S5",
              "name": "The Tabs",
              "state": "done",
              "rows": [
                "design-tab",
                "timeline-tab"
              ],
              "brief": "The Tab Design, the Tab Timeline with its Tiles, and the inspector",
              "kind": "work",
              "steps": [
                {
                  "id": "design",
                  "name": "The Tab Design",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "tiles",
                  "name": "The Tiles",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "timeline",
                  "name": "The Tab Timeline",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "inspector",
                  "name": "The inspector",
                  "state": "done",
                  "finished": "2026-12-27T07:06:02Z"
                }
              ],
              "ref": "plan.md#s5-the-tabs",
              "started": "2026-12-27T07:06:00Z",
              "finished": "2026-12-27T07:06:02Z",
              "report": "The Tabs Design and Timeline are drawn, the Timeline with its KPI Tiles and their Tracers, and the inspector holds an entry for each Row, option and cited section."
            },
            {
              "id": "S6",
              "name": "The kind",
              "state": "done",
              "rows": [
                "kind-registered"
              ],
              "brief": "The kind of board made from the parts and registered",
              "kind": "work",
              "steps": [
                {
                  "id": "kind",
                  "name": "The kind",
                  "state": "done",
                  "finished": "2026-12-27T07:06:03Z"
                },
                {
                  "id": "registry",
                  "name": "Registered",
                  "state": "done",
                  "finished": "2026-12-27T07:06:03Z"
                }
              ],
              "ref": "plan.md#s6-the-kind",
              "started": "2026-12-27T07:06:02Z",
              "finished": "2026-12-27T07:06:03Z",
              "report": "The kind plan-board makes the whole document of a board and stands third in the registry, after the two work boards."
            },
            {
              "id": "S7",
              "name": "The fixture boards",
              "state": "done",
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "brief": "Sixteen fixture boards, their index's entries and their expected documents, read through in the preview",
              "kind": "work",
              "steps": [
                {
                  "id": "copies",
                  "name": "The four copies",
                  "state": "done",
                  "finished": "2026-12-27T07:07:03Z"
                },
                {
                  "id": "made",
                  "name": "The twelve made up",
                  "state": "done",
                  "finished": "2026-12-27T07:07:03Z"
                },
                {
                  "id": "index",
                  "name": "The index",
                  "state": "done",
                  "finished": "2026-12-27T07:07:04Z"
                },
                {
                  "id": "expected",
                  "name": "The expected documents",
                  "state": "done",
                  "finished": "2026-12-27T07:07:04Z"
                },
                {
                  "id": "reading",
                  "name": "Read through",
                  "state": "done",
                  "finished": "2026-12-27T07:07:05Z"
                },
                {
                  "id": "held",
                  "name": "Held by the tests",
                  "state": "done",
                  "finished": "2026-12-27T07:07:05Z"
                }
              ],
              "ref": "plan.md#s7-the-fixture-boards",
              "started": "2026-12-27T07:06:03Z",
              "finished": "2026-12-27T07:07:05Z",
              "report": "Sixteen fixture boards stand in the contract with their index entries and expected documents, each read against the plan, and the tests hold the kind to every one of them."
            },
            {
              "id": "S8",
              "name": "The documents",
              "state": "done",
              "rows": [
                "documents"
              ],
              "brief": "What the change adds, said where a reader looks for it",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "The README",
                  "state": "done",
                  "finished": "2026-12-27T07:07:06Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-27T07:07:06Z"
                },
                {
                  "id": "contract",
                  "name": "The contract's README",
                  "state": "done",
                  "finished": "2026-12-27T07:07:07Z"
                },
                {
                  "id": "notes",
                  "name": "Notes in the earlier documents",
                  "state": "done",
                  "finished": "2026-12-27T07:07:07Z"
                }
              ],
              "ref": "plan.md#s8-the-documents",
              "started": "2026-12-27T07:07:05Z",
              "finished": "2026-12-27T07:07:07Z",
              "report": "The README has its section on the issue board, the CHANGELOG its entry, the contract's README the new forms of key, and the records of issues 5, 6, 8 and 9 their dated notes."
            },
            {
              "id": "S9",
              "name": "The checks",
              "state": "done",
              "rows": [],
              "brief": "The whole change shown to hold",
              "kind": "check",
              "steps": [
                {
                  "id": "clean",
                  "name": "A clean copy",
                  "state": "done",
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-27T07:07:09Z"
                },
                {
                  "id": "copies",
                  "name": "The copies compared",
                  "state": "done",
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "data",
                  "name": "The kind over the repositories' own data",
                  "state": "done",
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "measures",
                  "name": "Sizes and times",
                  "state": "done",
                  "finished": "2026-12-27T07:07:09Z"
                },
                {
                  "id": "diff",
                  "name": "What must not change",
                  "state": "done",
                  "finished": "2026-12-27T07:07:10Z"
                },
                {
                  "id": "links",
                  "name": "Scans and links",
                  "state": "done",
                  "finished": "2026-12-27T07:07:10Z"
                }
              ],
              "ref": "plan.md#s9-the-checks",
              "started": "2026-12-27T07:07:07Z",
              "finished": "2026-12-27T07:07:10Z",
              "report": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
              "result": "passed"
            }
          ],
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T14:46:50Z",
                "finished": "2026-12-27T15:04:52Z",
                "report": "The review found descriptions that name only one of a function's results, and numbers with no comment. They are being corrected; no code changes."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T15:04:52Z",
                "finished": "2026-12-27T15:31:19Z",
                "report": "The descriptions in the code now name every case they cover; no code changed. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T15:31:19Z",
                "finished": "2026-12-27T17:18:25Z",
                "report": "The build's record holds 17 departures from the plan, all nine assumptions held, and every open point is a follow-up or a known gap. The README and the changelog are being checked against the build."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-27T17:18:25Z",
                "finished": "2026-12-27T17:20:01Z",
                "report": "The README and the changelog agree with the build and needed no further edit; the README's example runs as written."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T17:21:11Z",
                "finished": "2026-12-27T17:35:13Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T17:35:13Z",
                "finished": "2026-12-27T17:38:20Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-26T07:11:02Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-26T07:11:02Z",
                "ended": "2026-12-26T07:50:16Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-26T07:11:02Z"
                },
                "detail": "Sized; the interview starts.",
                "interview": [
                  {
                    "text": "On the new board, how does a reader reach the record of a finished step of the run?",
                    "options": [
                      "Tabs in the step Panel: the step now first, then one per finished step",
                      "A closed Disclosure per finished step, under the step Panel",
                      "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
                      "A Chip per finished step that opens its record in the inspector"
                    ],
                    "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
                    "asked": "2026-12-26T07:50:16Z",
                    "answered": "2026-12-26T18:57:09Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-26T18:57:09Z",
                "ended": "2026-12-26T18:57:33Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-26T18:57:09Z"
                },
                "detail": "Answered: a finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
                "interview": [
                  {
                    "text": "On the new board, how does a reader reach the record of a finished step of the run?",
                    "options": [
                      "Tabs in the step Panel: the step now first, then one per finished step",
                      "A closed Disclosure per finished step, under the step Panel",
                      "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
                      "A Chip per finished step that opens its record in the inspector"
                    ],
                    "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
                    "asked": "2026-12-26T07:50:16Z",
                    "answered": "2026-12-26T18:57:09Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-26T18:57:33Z",
                "ended": "2026-12-27T05:24:14Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-27T05:21:28Z"
                },
                "detail": "The record gives what the change does to the repository and to each later unit, thirteen follow-ups, two of them for the work boards that stand today, and ten known gaps, none of which holds up the build.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-26T18:57:33Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-26T18:57:33Z",
                      "finished": "2026-12-27T00:09:31Z",
                      "report": "The unit holds against the code as it is now, its scope, seams and tiers unchanged: a finished step's record is reached by Tabs under the StepBar, the contract stays as it is, and what the board draws alike with the work boards moves to the folder any board uses."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-27T00:09:31Z",
                      "finished": "2026-12-27T00:32:08Z",
                      "report": "The plan is drafted in full: a third kind of board, plan-board, in twenty-three modules, what moves up to the folder any board uses, sixteen fixture boards with their data, nine stages, and the cases of each test file."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "rounds": [
                        {
                          "started": "2026-12-27T00:32:08Z",
                          "finished": "2026-12-27T00:58:59Z",
                          "report": "The plan is accepted: the check held it to the code, to the skill's template and to the data of its sixteen fixture boards, and put right its line citations, the type of a dependency, two rules and one key.",
                          "result": "accepted"
                        }
                      ],
                      "started": "2026-12-27T04:50:45Z",
                      "reopened": "The template this board is drawn from now says which issues landed together, so the plan is held to it again.",
                      "finished": "2026-12-27T05:20:15Z",
                      "report": "The plan now says which issues landed together, in a run's landing and beside a unit's pull request, as the board's template has come to, and it is accepted again.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "rounds": [
                        {
                          "started": "2026-12-27T00:58:59Z",
                          "finished": "2026-12-27T04:48:24Z",
                          "report": "The consequences are written: nothing published changes, what moves and what is new in the repository, what each later unit takes from this one, and the follow-ups and known gaps it leaves."
                        }
                      ],
                      "started": "2026-12-27T05:20:15Z",
                      "finished": "2026-12-27T05:21:28Z",
                      "report": "The record gives what the change does to the repository and to each later unit, thirteen follow-ups, two of them for the work boards that stand today, and ten known gaps, none of which holds up the build."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "rounds": [
                        {
                          "started": "2026-12-27T04:48:24Z",
                          "finished": "2026-12-27T04:50:45Z"
                        }
                      ],
                      "started": "2026-12-27T05:21:28Z",
                      "finished": "2026-12-27T05:24:14Z",
                      "report": "The plan is complete, in nine stages, with no question left open."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-27T05:24:14Z",
                "ended": "2026-12-27T05:26:06Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-27T05:24:14Z"
                },
                "detail": "The plan is complete, in nine stages, with no question left open.",
                "branch": "feat/issue-10-js-plan-board-core"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-27T05:26:06Z",
                "ended": "2026-12-27T07:07:11Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-27T07:07:10Z",
                  "note": "S9 reported done; Quality Review next"
                },
                "detail": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "Shared parts",
                    "state": "done",
                    "rows": [
                      "shared-parts"
                    ],
                    "brief": "The parts of the work boards' runs that an issue's board needs too, moved up to what any board uses, those boards' documents staying the same",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "types",
                        "name": "Types and looks",
                        "state": "done",
                        "finished": "2026-12-27T07:04:10Z"
                      },
                      {
                        "id": "reviews",
                        "name": "Reviews",
                        "state": "done",
                        "finished": "2026-12-27T07:04:11Z"
                      },
                      {
                        "id": "dependencies",
                        "name": "Dependencies",
                        "state": "done",
                        "finished": "2026-12-27T07:04:11Z"
                      },
                      {
                        "id": "systems",
                        "name": "Systems",
                        "state": "done",
                        "finished": "2026-12-27T07:04:11Z"
                      },
                      {
                        "id": "progress",
                        "name": "A tracking issue's progress",
                        "state": "done",
                        "finished": "2026-12-27T07:04:12Z"
                      },
                      {
                        "id": "visits",
                        "name": "Visits",
                        "state": "done",
                        "finished": "2026-12-27T07:04:12Z"
                      },
                      {
                        "id": "tiles",
                        "name": "Tiles",
                        "state": "done",
                        "finished": "2026-12-27T07:04:13Z"
                      },
                      {
                        "id": "readers",
                        "name": "Readers, links and keys",
                        "state": "done",
                        "finished": "2026-12-27T07:04:13Z"
                      }
                    ],
                    "ref": "plan.md#s1-shared-parts",
                    "started": "2026-12-27T05:26:06Z",
                    "finished": "2026-12-27T07:04:13Z",
                    "report": "What an issue's board needs too of the work boards' runs stands in src/boards/: types, looks, reviews, dependencies, systems, progress, visits and tiles, with parts, links and reading extended. The five expected documents that stood before are the same to the byte."
                  },
                  {
                    "id": "S2",
                    "name": "The data read",
                    "state": "done",
                    "rows": [
                      "data-read"
                    ],
                    "brief": "An issue's board data checked into a model, with the steps' names, the states' looks and where each address leads",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "tables",
                        "name": "Steps and states",
                        "state": "done",
                        "finished": "2026-12-27T07:05:07Z"
                      },
                      {
                        "id": "run",
                        "name": "A run read",
                        "state": "done",
                        "finished": "2026-12-27T07:05:08Z"
                      },
                      {
                        "id": "board",
                        "name": "The board read",
                        "state": "done",
                        "finished": "2026-12-27T07:05:08Z"
                      },
                      {
                        "id": "references",
                        "name": "References and keys",
                        "state": "done",
                        "finished": "2026-12-27T07:04:14Z"
                      }
                    ],
                    "ref": "plan.md#s2-the-data-read",
                    "started": "2026-12-27T07:04:13Z",
                    "finished": "2026-12-27T07:05:08Z",
                    "report": "The data of an issue's board and of a tracking issue's is read and checked into one model, each fault named by its rule and its place, with the steps' names, the states' looks and where each address leads."
                  },
                  {
                    "id": "S3",
                    "name": "What is derived",
                    "state": "done",
                    "rows": [
                      "header-and-wip",
                      "timeline-tab",
                      "tracking-units"
                    ],
                    "brief": "Where the board stands, the finished steps, the times and a tracking issue's chain",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "standing",
                        "name": "Where the board stands",
                        "state": "done",
                        "finished": "2026-12-27T07:05:09Z"
                      },
                      {
                        "id": "history",
                        "name": "The finished steps",
                        "state": "done",
                        "finished": "2026-12-27T07:05:09Z"
                      },
                      {
                        "id": "timeline",
                        "name": "The rule of times",
                        "state": "done",
                        "finished": "2026-12-27T07:05:10Z"
                      },
                      {
                        "id": "chain",
                        "name": "The chain",
                        "state": "done",
                        "finished": "2026-12-27T07:05:10Z"
                      }
                    ],
                    "ref": "plan.md#s3-what-is-derived",
                    "started": "2026-12-27T07:05:08Z",
                    "finished": "2026-12-27T07:05:10Z",
                    "report": "Where the board stands, the finished steps with their visits, each visit's times and a tracking issue's chain of units are derived from the data read, with nothing guessed."
                  },
                  {
                    "id": "S4",
                    "name": "The run",
                    "state": "done",
                    "rows": [
                      "header-and-wip",
                      "tracking-units"
                    ],
                    "brief": "The header and the WIP Panel: the StepBar, the step's Tabs, a tracking issue's Cards",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "parts",
                        "name": "Parts of a run and of a Row",
                        "state": "done",
                        "finished": "2026-12-27T07:05:58Z"
                      },
                      {
                        "id": "stages",
                        "name": "Stages",
                        "state": "done",
                        "finished": "2026-12-27T07:05:59Z"
                      },
                      {
                        "id": "bodies",
                        "name": "What a step holds",
                        "state": "done",
                        "finished": "2026-12-27T07:05:59Z"
                      },
                      {
                        "id": "panel",
                        "name": "The Tabs under the StepBar",
                        "state": "done",
                        "finished": "2026-12-27T07:05:59Z"
                      },
                      {
                        "id": "legends",
                        "name": "The Legends"
                      },
                      {
                        "id": "wip",
                        "name": "The WIP Panel and the header",
                        "state": "done",
                        "finished": "2026-12-27T07:06:00Z"
                      }
                    ],
                    "ref": "plan.md#s4-the-run",
                    "started": "2026-12-27T07:05:10Z",
                    "finished": "2026-12-27T07:06:00Z",
                    "report": "The header and the WIP Panel are drawn: the StepBar, the step the run is at and each finished step in Tabs of their own, the Legends, and a Card for each unit at work on a tracking issue's board."
                  },
                  {
                    "id": "S5",
                    "name": "The Tabs",
                    "state": "done",
                    "rows": [
                      "design-tab",
                      "timeline-tab"
                    ],
                    "brief": "The Tab Design, the Tab Timeline with its Tiles, and the inspector",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "design",
                        "name": "The Tab Design",
                        "state": "done",
                        "finished": "2026-12-27T07:06:01Z"
                      },
                      {
                        "id": "tiles",
                        "name": "The Tiles",
                        "state": "done",
                        "finished": "2026-12-27T07:06:01Z"
                      },
                      {
                        "id": "timeline",
                        "name": "The Tab Timeline",
                        "state": "done",
                        "finished": "2026-12-27T07:06:01Z"
                      },
                      {
                        "id": "inspector",
                        "name": "The inspector",
                        "state": "done",
                        "finished": "2026-12-27T07:06:02Z"
                      }
                    ],
                    "ref": "plan.md#s5-the-tabs",
                    "started": "2026-12-27T07:06:00Z",
                    "finished": "2026-12-27T07:06:02Z",
                    "report": "The Tabs Design and Timeline are drawn, the Timeline with its KPI Tiles and their Tracers, and the inspector holds an entry for each Row, option and cited section."
                  },
                  {
                    "id": "S6",
                    "name": "The kind",
                    "state": "done",
                    "rows": [
                      "kind-registered"
                    ],
                    "brief": "The kind of board made from the parts and registered",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "kind",
                        "name": "The kind",
                        "state": "done",
                        "finished": "2026-12-27T07:06:03Z"
                      },
                      {
                        "id": "registry",
                        "name": "Registered",
                        "state": "done",
                        "finished": "2026-12-27T07:06:03Z"
                      }
                    ],
                    "ref": "plan.md#s6-the-kind",
                    "started": "2026-12-27T07:06:02Z",
                    "finished": "2026-12-27T07:06:03Z",
                    "report": "The kind plan-board makes the whole document of a board and stands third in the registry, after the two work boards."
                  },
                  {
                    "id": "S7",
                    "name": "The fixture boards",
                    "state": "done",
                    "rows": [
                      "fixture-boards",
                      "tests"
                    ],
                    "brief": "Sixteen fixture boards, their index's entries and their expected documents, read through in the preview",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "copies",
                        "name": "The four copies",
                        "state": "done",
                        "finished": "2026-12-27T07:07:03Z"
                      },
                      {
                        "id": "made",
                        "name": "The twelve made up",
                        "state": "done",
                        "finished": "2026-12-27T07:07:03Z"
                      },
                      {
                        "id": "index",
                        "name": "The index",
                        "state": "done",
                        "finished": "2026-12-27T07:07:04Z"
                      },
                      {
                        "id": "expected",
                        "name": "The expected documents",
                        "state": "done",
                        "finished": "2026-12-27T07:07:04Z"
                      },
                      {
                        "id": "reading",
                        "name": "Read through",
                        "state": "done",
                        "finished": "2026-12-27T07:07:05Z"
                      },
                      {
                        "id": "held",
                        "name": "Held by the tests",
                        "state": "done",
                        "finished": "2026-12-27T07:07:05Z"
                      }
                    ],
                    "ref": "plan.md#s7-the-fixture-boards",
                    "started": "2026-12-27T07:06:03Z",
                    "finished": "2026-12-27T07:07:05Z",
                    "report": "Sixteen fixture boards stand in the contract with their index entries and expected documents, each read against the plan, and the tests hold the kind to every one of them."
                  },
                  {
                    "id": "S8",
                    "name": "The documents",
                    "state": "done",
                    "rows": [
                      "documents"
                    ],
                    "brief": "What the change adds, said where a reader looks for it",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "The README",
                        "state": "done",
                        "finished": "2026-12-27T07:07:06Z"
                      },
                      {
                        "id": "changelog",
                        "name": "The CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-27T07:07:06Z"
                      },
                      {
                        "id": "contract",
                        "name": "The contract's README",
                        "state": "done",
                        "finished": "2026-12-27T07:07:07Z"
                      },
                      {
                        "id": "notes",
                        "name": "Notes in the earlier documents",
                        "state": "done",
                        "finished": "2026-12-27T07:07:07Z"
                      }
                    ],
                    "ref": "plan.md#s8-the-documents",
                    "started": "2026-12-27T07:07:05Z",
                    "finished": "2026-12-27T07:07:07Z",
                    "report": "The README has its section on the issue board, the CHANGELOG its entry, the contract's README the new forms of key, and the records of issues 5, 6, 8 and 9 their dated notes."
                  },
                  {
                    "id": "S9",
                    "name": "The checks",
                    "state": "done",
                    "rows": [],
                    "brief": "The whole change shown to hold",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean",
                        "name": "A clean copy",
                        "state": "done",
                        "finished": "2026-12-27T07:07:08Z"
                      },
                      {
                        "id": "planted",
                        "name": "Each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-27T07:07:09Z"
                      },
                      {
                        "id": "copies",
                        "name": "The copies compared",
                        "state": "done",
                        "finished": "2026-12-27T07:07:08Z"
                      },
                      {
                        "id": "data",
                        "name": "The kind over the repositories' own data",
                        "state": "done",
                        "finished": "2026-12-27T07:07:08Z"
                      },
                      {
                        "id": "measures",
                        "name": "Sizes and times",
                        "state": "done",
                        "finished": "2026-12-27T07:07:09Z"
                      },
                      {
                        "id": "diff",
                        "name": "What must not change",
                        "state": "done",
                        "finished": "2026-12-27T07:07:10Z"
                      },
                      {
                        "id": "links",
                        "name": "Scans and links",
                        "state": "done",
                        "finished": "2026-12-27T07:07:10Z"
                      }
                    ],
                    "ref": "plan.md#s9-the-checks",
                    "started": "2026-12-27T07:07:07Z",
                    "finished": "2026-12-27T07:07:10Z",
                    "report": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-27T07:07:11Z",
                "ended": "2026-12-27T07:27:43Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-27T07:07:11Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T07:27:43Z",
                    "findings": {
                      "test": 12,
                      "code": 5
                    },
                    "severity": {
                      "minor": 0,
                      "other": 17
                    },
                    "route": "remediation",
                    "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
                  }
                ]
              },
              {
                "since": "2026-12-27T07:36:20Z",
                "ended": "2026-12-27T08:02:46Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-27T07:36:20Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T08:02:46Z",
                    "findings": {
                      "test": 14,
                      "code": 0
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "remediation",
                    "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
                  }
                ]
              },
              {
                "since": "2026-12-27T08:48:00Z",
                "ended": "2026-12-27T09:06:14Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-27T08:48:00Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T09:06:14Z",
                    "findings": {
                      "test": 8,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 9
                    },
                    "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list."
                  }
                ]
              },
              {
                "since": "2026-12-27T14:43:30Z",
                "ended": "2026-12-27T14:46:28Z",
                "endedBy": "qa-pass",
                "to": "document",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-27T14:43:30Z",
                  "note": "Quality Review 4: running"
                },
                "detail": "Quality Review 4 running.",
                "qa": [
                  {
                    "pass": 4,
                    "verdict": "approved",
                    "date": "2026-12-27",
                    "at": "2026-12-27T14:46:28Z",
                    "findings": {
                      "test": 1,
                      "code": 0
                    },
                    "severity": {
                      "minor": 1,
                      "other": 0
                    },
                    "note": "A short review of the changes made for Quality Review 3 alone. Approved: every rule that review asked for is asserted, each assertion fails when its rule is broken, and the count in the as-built record is right. One minor finding, in the tests of the design, fixed in place at 8dff0e3: the last changes had moved the check that a Row left as it is keeps the link to its options onto a Row with no verdict, and the Row left as it is has that check again. The full suite then ran on that commit: of 1,234 tests 1,233 pass, and one is skipped."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-27T07:27:43Z",
                "ended": "2026-12-27T07:36:20Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-27T07:35:34Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "A board that is over no longer says it waits; a fix that waits reads as under way; a visit cut short stays on the Timeline; a review with no verdict keeps one number; the last review is the one with the highest number. Nineteen cases were added, and no expected document changed.",
                "remediation": {
                  "pass": 1,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes",
                      "state": "done",
                      "started": "2026-12-27T07:28:11Z",
                      "finished": "2026-12-27T07:35:34Z",
                      "report": "A board that is over no longer says it waits; a fix that waits reads as under way; a visit cut short stays on the Timeline; a review with no verdict keeps one number; the last review is the one with the highest number. Nineteen cases were added, and no expected document changed."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 2",
                      "state": "current",
                      "started": "2026-12-27T07:35:34Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T07:27:43Z",
                    "findings": {
                      "test": 12,
                      "code": 5
                    },
                    "severity": {
                      "minor": 0,
                      "other": 17
                    },
                    "route": "remediation",
                    "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
                  }
                ]
              },
              {
                "since": "2026-12-27T08:02:46Z",
                "ended": "2026-12-27T08:48:00Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-27T08:47:55Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "The fourteen rules have their cases, and a search of the other modules added thirteen more. No case showed the code going against the plan, so no source changed; no expected document changed.",
                "remediation": {
                  "pass": 2,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes",
                      "state": "done",
                      "started": "2026-12-27T08:02:50Z",
                      "finished": "2026-12-27T08:47:55Z",
                      "report": "The fourteen rules have their cases, and a search of the other modules added thirteen more. No case showed the code going against the plan, so no source changed; no expected document changed."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 3",
                      "state": "current",
                      "started": "2026-12-27T08:47:55Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T08:02:46Z",
                    "findings": {
                      "test": 14,
                      "code": 0
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "remediation",
                    "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
                  }
                ]
              },
              {
                "since": "2026-12-27T09:06:14Z",
                "ended": "2026-12-27T09:06:50Z",
                "endedBy": "halted",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-27T09:06:14Z",
                  "note": "Quality Review 3: changes-requested"
                },
                "detail": "The code has no finding. Eight more test cases and one corrected count in the as-built record are asked for.",
                "remediation": {
                  "pass": 3
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T09:06:14Z",
                    "findings": {
                      "test": 8,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 9
                    },
                    "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list."
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "The third and last Quality Review asks for eight more test cases and one corrected count; the code has no finding. How does #10 go on?",
                    "options": [
                      "Add the cases, correct the count, run the tests and go on with no further review",
                      "Correct the count and go on; the cases go to an issue of their own",
                      "Add the cases and hold a fourth review"
                    ],
                    "answer": "The eight groups of cases are added and the count in the as-built record is corrected; a short Quality Review 4 then reads those changes only.",
                    "asked": "2026-12-27T09:06:50Z",
                    "answered": "2026-12-27T14:39:33Z"
                  }
                ]
              },
              {
                "since": "2026-12-27T14:39:33Z",
                "ended": "2026-12-27T14:43:30Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-27T14:43:22Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "The eight groups are asserted in cases already there, so no count of tests moved. None showed the code going against the plan, so no source changed. The as-built record states the right count.",
                "remediation": {
                  "pass": 3,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes",
                      "state": "done",
                      "started": "2026-12-27T14:39:40Z",
                      "finished": "2026-12-27T14:43:22Z",
                      "report": "The eight groups are asserted in cases already there, so no count of tests moved. None showed the code going against the plan, so no source changed. The as-built record states the right count."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 4",
                      "state": "current",
                      "started": "2026-12-27T14:43:22Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-27",
                    "at": "2026-12-27T09:06:14Z",
                    "findings": {
                      "test": 8,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 9
                    },
                    "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list.",
                    "route": "remediation"
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "data-read": "An issue's and a tracking issue's `plan.json` read and checked",
            "header-and-wip": "The header and the WIP Panel",
            "design-tab": "The Design Tab, with the inspector entries of a Row and an option",
            "timeline-tab": "The Timeline Tab: the Timeline Tile and the KPI Tiles",
            "tracking-units": "A tracking board's units and its chain",
            "shared-parts": "The parts this board shares with the boards of runs",
            "kind-registered": "The third kind in the registry",
            "fixture-boards": "The fixture boards of both sorts and their expected documents",
            "tests": "The tests of the kind",
            "documents": "The README and the CHANGELOG"
          },
          "recon": {
            "research": {
              "reconstructed": true,
              "ended": "2026-12-26",
              "trail": [
                {
                  "date": "2026-12-26",
                  "label": "Nothing to research; the plan next"
                }
              ],
              "milestones": [
                {
                  "date": "2026-12-26",
                  "label": "Gap from the design",
                  "ref": "../architecture.md#21-the-dashboards-today",
                  "note": "unit 7's gaps, from the design's current state, its account of the skill and its decomposition, and what the landings of #8 and #9 leave this unit"
                }
              ]
            }
          }
        },
        "tests": {
          "base": "2447ddaefd56549340c98c48c64e24af2b192956",
          "updated": "2026-12-27T14:46:28Z",
          "added": [
            {
              "class": "component/boards/looks.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/looks.test.js",
              "tests": 7,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/reviews.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/reviews.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/dependencies.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/dependencies.test.js",
              "tests": 11,
              "rows": [
                "shared-parts"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/progress.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/progress.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/visits.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/visits.test.js",
              "tests": 3,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/tiles.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/tiles.test.js",
              "tests": 3,
              "rows": [
                "shared-parts"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/states.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/states.test.js",
              "tests": 7,
              "rows": [
                "data-read"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/plan-board/steps.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/steps.test.js",
              "tests": 9,
              "rows": [
                "data-read"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/read-run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read-run.test.js",
              "tests": 7,
              "rows": [
                "data-read"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/read.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read.test.js",
              "tests": 14,
              "rows": [
                "data-read"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/references.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/references.test.js",
              "tests": 9,
              "rows": [
                "data-read"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/standing.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/standing.test.js",
              "tests": 20,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 20,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/history.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/history.test.js",
              "tests": 8,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/timeline.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/timeline.test.js",
              "tests": 22,
              "rows": [
                "timeline-tab"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 22,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/chain.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/chain.test.js",
              "tests": 5,
              "rows": [
                "tracking-units"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/run-parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/run-parts.test.js",
              "tests": 10,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/row-parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/row-parts.test.js",
              "tests": 11,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/stages.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/stages.test.js",
              "tests": 13,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/step-bodies.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/step-bodies.test.js",
              "tests": 15,
              "rows": [
                "header-and-wip",
                "tracking-units"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/step-panel.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/step-panel.test.js",
              "tests": 12,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/legends.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/legends.test.js",
              "tests": 9,
              "rows": [
                "header-and-wip"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/wip.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/wip.test.js",
              "tests": 14,
              "rows": [
                "header-and-wip",
                "tracking-units"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/header.test.js",
              "tests": 4,
              "rows": [
                "header-and-wip"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/plan-board/design.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/design.test.js",
              "tests": 14,
              "rows": [
                "design-tab"
              ],
              "stage": "Quality Review 4 fixes",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/tiles.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/tiles.test.js",
              "tests": 8,
              "rows": [
                "timeline-tab"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/timeline-tab.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/timeline-tab.test.js",
              "tests": 5,
              "rows": [
                "timeline-tab"
              ],
              "stage": "Quality Review 2 fixes",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 3,
                "at": "2026-12-27T09:06:14Z"
              }
            },
            {
              "class": "component/boards/plan-board/inspector.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/inspector.test.js",
              "tests": 10,
              "rows": [
                "design-tab"
              ],
              "stage": "Quality Review 3 fixes",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 4,
                "at": "2026-12-27T14:46:28Z"
              }
            },
            {
              "class": "component/boards/plan-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/kind.test.js",
              "tests": 6,
              "rows": [
                "kind-registered"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "gating/boards/plan-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/plan-board/kind.test.js",
              "tests": 8,
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/plan-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/plan-board/kind.test.js",
              "tests": 33,
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 33,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/systems.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/systems.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "nonfunctional/boards/plan-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/boards/plan-board/kind.test.js",
              "tests": 5,
              "rows": [
                "tests"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "e2e/boards/plan-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "e2e",
              "path": "dashboards-js/test/e2e/boards/plan-board/kind.test.js",
              "tests": 1,
              "rows": [
                "tests"
              ],
              "stage": "S7",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/looks.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/looks.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/reviews.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/reviews.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/dependencies.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/dependencies.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/progress.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/progress.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/visits.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/visits.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/tiles.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/tiles.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            }
          ],
          "amended": [
            {
              "class": "component/boards/systems.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/systems.test.js",
              "tests": 7,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/parts.test.js",
              "tests": 13,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/links.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/links.test.js",
              "tests": 21,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/reading.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/reading.test.js",
              "tests": 27,
              "rows": [
                "shared-parts"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 27,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/kinds/shipped.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/kinds/shipped.test.js",
              "tests": 1,
              "rows": [
                "kind-registered"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/clock.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/clock.test.js",
              "tests": 12,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/context.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/flow.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/flow.test.js",
              "tests": 14,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/forest.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/forest.test.js",
              "tests": 14,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/inspector.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/inspector.test.js",
              "tests": 24,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 24,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/row.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/row.test.js",
              "tests": 13,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/run.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/states.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/states.test.js",
              "tests": 7,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/tiles.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/tiles.test.js",
              "tests": 7,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/tree.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/tree.test.js",
              "tests": 8,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/runs/waits.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/waits.test.js",
              "tests": 14,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/work-board/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/context.test.js",
              "tests": 3,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/work-board/header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/header.test.js",
              "tests": 2,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/kind.test.js",
              "tests": 11,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/work-board/record.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/record.test.js",
              "tests": 8,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/work-board/runs.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
              "tests": 4,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/context.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/context.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/header.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/header.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/kind.test.js",
              "tests": 9,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/record.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/record.test.js",
              "tests": 3,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/repositories.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/repositories.test.js",
              "tests": 12,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "component/boards/org-work-board/weeks.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/org-work-board/weeks.test.js",
              "tests": 13,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 13,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/links.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/links.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/parts.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/parts.test.js",
              "tests": 1,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "deterministic/boards/reading.test.js",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/reading.test.js",
              "tests": 8,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            },
            {
              "class": "gating/boards/work-board/kind.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/work-board/kind.test.js",
              "tests": 6,
              "rows": [
                "shared-parts"
              ],
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 1,
                "at": "2026-12-27T07:27:43Z"
              }
            }
          ],
          "relevant": [],
          "other": {
            "byModule": {
              "dashboards-js": {
                "gating": {
                  "classes": 29,
                  "tests": 160
                },
                "component": {
                  "classes": 38,
                  "tests": 360
                },
                "integration": {
                  "classes": 3,
                  "tests": 17
                },
                "deterministic": {
                  "classes": 20,
                  "tests": 45
                },
                "e2e": {
                  "classes": 3,
                  "tests": 7
                },
                "nonfunctional": {
                  "classes": 6,
                  "tests": 36
                }
              }
            }
          },
          "rowNames": {
            "data-read": "An issue's and a tracking issue's `plan.json` read and checked",
            "header-and-wip": "The header and the WIP Panel",
            "design-tab": "The Design Tab, with the inspector entries of a Row and an option",
            "timeline-tab": "The Timeline Tab: the Timeline Tile and the KPI Tiles",
            "tracking-units": "A tracking board's units and its chain",
            "shared-parts": "The parts this board shares with the boards of runs",
            "kind-registered": "The third kind in the registry",
            "fixture-boards": "The fixture boards of both sorts and their expected documents",
            "tests": "The tests of the kind"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview · visit 1",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-26T07:11:02Z",
              "to": "2026-12-26T07:50:16Z",
              "ms": 2354000
            },
            {
              "step": "interview",
              "label": "Interview · visit 2",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-26T18:57:09Z",
              "to": "2026-12-26T18:57:33Z",
              "ms": 24000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-26T18:57:33Z",
              "to": "2026-12-26T18:57:33Z",
              "ms": 0
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-26T18:57:33Z",
              "to": "2026-12-27T05:24:14Z",
              "ms": 37601000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-27T05:24:14Z",
              "to": "2026-12-27T05:26:06Z",
              "ms": 112000
            },
            {
              "step": "implementation",
              "label": "Implementation",
              "family": "build",
              "shade": 100,
              "from": "2026-12-27T05:26:06Z",
              "to": "2026-12-27T07:07:11Z",
              "ms": 6065000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-27T07:07:11Z",
              "to": "2026-12-27T07:27:43Z",
              "ms": 1232000
            },
            {
              "step": "remediation",
              "label": "Correction",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-27T07:27:43Z",
              "to": "2026-12-27T07:36:20Z",
              "ms": 517000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-27T07:36:20Z",
              "to": "2026-12-27T08:02:46Z",
              "ms": 1586000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-27T08:02:46Z",
              "to": "2026-12-27T08:48:00Z",
              "ms": 2714000
            },
            {
              "step": "qa",
              "label": "Quality Review 3",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-27T08:48:00Z",
              "to": "2026-12-27T09:06:14Z",
              "ms": 1094000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3 · visit 1",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-27T09:06:14Z",
              "to": "2026-12-27T09:06:50Z",
              "ms": 36000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 3 · visit 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-27T14:39:33Z",
              "to": "2026-12-27T14:43:30Z",
              "ms": 237000
            },
            {
              "step": "qa",
              "label": "Quality Review 4",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-27T14:43:30Z",
              "to": "2026-12-27T14:46:28Z",
              "ms": 178000
            }
          ],
          "activeMs": 53750000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "amended": 8,
            "as-planned": 2,
            "pending": 3
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-27T07:27:43Z",
              "findings": {
                "test": 12,
                "code": 5
              },
              "route": "remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-27T08:02:46Z",
              "findings": {
                "test": 14,
                "code": 0
              },
              "route": "remediation"
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "at": "2026-12-27T09:06:14Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "route": "remediation"
            },
            {
              "pass": 4,
              "verdict": "approved",
              "at": "2026-12-27T14:46:28Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "route": null
            }
          ],
          "sized": "2026-12-26T07:11:02Z",
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The issue and tracking boards exist only as their template plus data. `plan.json` (`plan-board/1`) is drawn by inline script in a template of 5,630 lines, and nothing turns it into elements.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/plan.json:3`: `plan-board/1`",
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "plan-board-in-two",
          "name": "One definition of `plan-board/1` for both boards, the board itself first and its remaining Tabs in unit 8",
          "verdict": "accepted",
          "why": "Both boards share one kind of data; the golden trees written here grow by the remaining Tabs.",
          "source": "`architecture.md` §11",
          "link": "architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Define the board itself: the header, the WIP Panel with its StepBar and step Panel, the Design Tab's four columns as Rows and Cells, the Timeline Tab with the Timeline Tile and the KPI Tiles, and the inspector entries of a Row and an option.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Add a tracking board's units and chain.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Add their fixtures and golden trees.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "complete",
        "summary": "#10's run: the review approved; it is not merged yet."
      }
    },
    {
      "id": "js-plan-board-tabs",
      "group": "dashboards-js",
      "name": "The issue and tracking boards in JavaScript: the remaining Tabs",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "unit": {
        "n": 8,
        "slug": "js-plan-board-tabs",
        "issue": 11,
        "blockedBy": [
          10
        ],
        "branch": null,
        "folder": "11-js-plan-board-tabs/",
        "board": "11-js-plan-board-tabs/dashboard.html",
        "dates": {
          "created": "2026-12-20",
          "landed": null
        },
        "live": {
          "step": "halted",
          "since": "2026-12-27T23:13:14Z",
          "updated": "2026-12-27T23:13:14Z",
          "detail": "The design was checked again against the code, the template and the data at hand and still fits: the remaining Tabs and the Context can be built on the kind as it landed. Two choices of intent are open before the plan is written.",
          "steps": [
            "sizing",
            "interview",
            "research",
            "plan",
            "branch",
            "implementation",
            "qa",
            "remediation",
            "document",
            "landing",
            "merge",
            "landed"
          ],
          "waitingOn": "Two choices: how the lines a change touched are drawn folder by folder, and whether the cases of real data that no fixture board shows are added here.",
          "resume": "interview",
          "qa": [],
          "qaMax": 3,
          "status": "planned",
          "branch": null,
          "event": {
            "name": "halted",
            "at": "2026-12-27T23:13:14Z"
          },
          "interview": [
            {
              "text": "How should the board draw the lines a change touched, folder by folder, which the HTML board draws as a PartitionBar under ToggleButtons, two terms the contract does not hold?",
              "options": [
                "ShareBars in Disclosures, the contract as it stands: one ShareBar per level, each folder opening to the ShareBar of its own folders",
                "Boxes in lines on a canvas, the contract as it stands, with the same folders in a list beside it",
                "The contract takes the two terms first, as two new kinds of element",
                "Left to the HTML board, with a follow-up"
              ],
              "answer": null,
              "asked": "2026-12-27T23:13:14Z"
            },
            {
              "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
              "options": [
                "All of them, on two further fixture boards",
                "Only those that this unit's own Tabs and Context draw",
                "None: they stay open as a change of their own"
              ],
              "answer": null,
              "asked": "2026-12-27T23:13:14Z"
            }
          ],
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-27T22:24:17Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-27T22:24:17Z",
                "ended": "2026-12-27T23:13:14Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-27T22:24:17Z"
                },
                "detail": "Sized; the interview starts.",
                "interview": [
                  {
                    "text": "How should the board draw the lines a change touched, folder by folder, which the HTML board draws as a PartitionBar under ToggleButtons, two terms the contract does not hold?",
                    "options": [
                      "ShareBars in Disclosures, the contract as it stands: one ShareBar per level, each folder opening to the ShareBar of its own folders",
                      "Boxes in lines on a canvas, the contract as it stands, with the same folders in a list beside it",
                      "The contract takes the two terms first, as two new kinds of element",
                      "Left to the HTML board, with a follow-up"
                    ],
                    "answer": null,
                    "asked": "2026-12-27T23:13:14Z"
                  },
                  {
                    "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
                    "options": [
                      "All of them, on two further fixture boards",
                      "Only those that this unit's own Tabs and Context draw",
                      "None: they stay open as a change of their own"
                    ],
                    "answer": null,
                    "asked": "2026-12-27T23:13:14Z"
                  }
                ],
                "held": true
              }
            ]
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-27T22:24:17Z",
              "to": "2026-12-27T23:13:14Z",
              "ms": 2937000
            }
          ],
          "activeMs": 2937000,
          "untimed": 1,
          "rows": 14,
          "asBuilt": {
            "pending": 14
          },
          "qa": [],
          "sized": "2026-12-27T22:24:17Z",
          "merged": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The issue and tracking boards' other Tabs have no definition either. They are drawn only by the template's inline script.",
        "evidence": [
          "`architecture.md` §2.1 — `templates/work/dashboard.html:1766` onward: every Tab drawn by the template's own renderer"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "tabs-source-left",
          "name": "The remaining Tabs in a unit of their own, the Source Tab's plan forms left to the HTML board",
          "verdict": "accepted",
          "why": "The plan forms are not in the first applications (F7), and the HTML board keeps them.",
          "source": "`architecture.md` §4, §11",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Add the Decisions Tab, the As built Tab and its sub-Tabs, the Tests Tab and the Context.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Add a tracking board's Landing Order Tab and the Tab of its units' runs.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Leave the Source Tab to the HTML board (F7).",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Grow unit 7's golden trees by them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#11's run has started; it is not merged yet."
      }
    },
    {
      "id": "js-tooling",
      "group": "dashboards-js",
      "name": "The tooling and the built file",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/cli/`, `bin/`",
      "unit": {
        "n": 9,
        "slug": "js-tooling",
        "issue": 12,
        "blockedBy": [
          8
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing turns one board's data into an elements document from the command line, and no built file carries the abstractions. Today the boards' runtime is the skill's Node scripts, which require one another, with no package manifest.",
        "evidence": [
          "`architecture.md` §2.1 — 43 Node scripts, 17,644 lines",
          "`architecture.md` §2.1 — the skill has no package manifest"
        ],
        "source": "`architecture.md` §2.1",
        "link": "architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "elements-command-built-file",
          "name": "The `elements` command, and one self-contained file built from the package's own source",
          "verdict": "accepted",
          "why": "A consumer can run or `require` all of module 1 from one file, with nothing published to npm.",
          "source": "`architecture.md` §6.2",
          "link": "architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "trees-committed",
          "name": "Element trees committed beside the boards, or embedded in them",
          "verdict": "declined",
          "why": "Every event of a run would commit a second large derived file, and a clone could hold a tree older than its data.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If boards had to be drawn on a device that can run no definition."
        },
        {
          "id": "store-of-trees",
          "name": "A store of made trees on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its trees in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If making a tree were slow (A7), or a program that cannot run a definition had to draw boards."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build the `elements` command: one board's data into its elements document.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Refuse an option the tooling does not know.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          },
          {
            "text": "Build the one self-contained file that carries all of module 1, from the package's own source.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "db81d241f5c3"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #12; its run has not started."
      }
    },
    {
      "id": "js-first-release",
      "group": "Release",
      "name": "Module 1's first release",
      "system": "dashboards-js",
      "where": "`README.md`, `CHANGELOG.md` · the release",
      "unit": {
        "n": 10,
        "slug": "js-first-release",
        "issue": 13,
        "blockedBy": [
          6,
          7,
          8,
          9,
          10,
          11,
          12
        ],
        "branch": null,
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
        },
        "versions": "dashboards-js 0.1.0 (first release)"
      },
      "gap": {
        "kind": "missing",
        "summary": "No module of the repository has been released. There is no CHANGELOG and no tag, and the CHANGELOG rule gives no section to a module that is released and not published.",
        "evidence": [
          "`README.md:1` at e29c155 — no CHANGELOG beside it",
          "`architecture.md` §8.8 — `.github/policy/documentation/readme-changelog.md:24-25`"
        ],
        "source": "`architecture.md` §2, §8.8",
        "link": "architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "module-1-alone",
          "name": "Module 1 released alone at `0.1.0`, its built file attached to the release, nothing on npm, the contract still Experimental",
          "verdict": "accepted",
          "why": "Nothing in module 1 needs Gradle, so it need not wait for the Kotlin modules; the contract graduates only once the Compose applications have drawn every kind.",
          "source": "`architecture.md` §8.8, §9",
          "link": "architecture.md#88-the-organizations-rules"
        },
        {
          "id": "one-version",
          "name": "One version for the whole repository",
          "verdict": "declined",
          "why": "Module 1 would be released only with the Kotlin modules, which wait for the build framework, and a release of an application would move the version of a library whose consumers see no difference.",
          "source": "`architecture.md` §10",
          "link": "architecture.md#10-alternatives-considered",
          "wins": "If the modules could only ever be used together."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Release `dashboards-js` at `0.1.0` with its built file attached to the release, and nothing on npm.",
            "ref": "architecture.md#88-the-organizations-rules",
            "excerpt": {
              "ref": "architecture.md#88-the-organizations-rules",
              "heading": "8.8 The organization's rules",
              "paragraph": "What R-133 covers. Module 2 is the repository's multiplatform library: a core module and a desktop module, each an artifact, with `wasmJs` as the target that is not the JVM. The rule's clause that such a library keeps its conventions in an included `build-logic` (`.github/policy/build/multiplatform.md:28-29`) is the one that is revised with the build framework's multiplatform plugin (section 2.6); that revision lands in `.github` before unit 11 does. Modules 3 and 4 are applications (`api.md:12`): they publish nothing to Maven Central, and every other rule holds for them, the Java floor, the …",
              "hash": "fe88fcb20194"
            }
          },
          {
            "text": "Write the README's account of module 1 and its tooling, and the CHANGELOG's section for it.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          },
          {
            "text": "Check acceptance 1 for module 1, and the JavaScript half of acceptance 2.",
            "ref": "architecture.md#1-requirements",
            "excerpt": {
              "ref": "architecture.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "What is built. One repository with four modules.",
              "hash": "d0c07f957cf2"
            }
          },
          {
            "text": "Keep the contract Experimental.",
            "ref": "architecture.md#9-extension-and-stability",
            "excerpt": {
              "ref": "architecture.md#9-extension-and-stability",
              "heading": "9. Extension and stability",
              "paragraph": "R-132 applies in this form: the element tree is the mechanism, and what a board shows is the policy of its definition. A new kind of board is a new definition in each language, never a change to the tree. A new way to draw is a new renderer of the tree, never a change to a definition.",
              "hash": "0a42b6fd34fa"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #13; its run has not started."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "none": "The initiative's own consequences are not recorded yet: the tracking issue has no consequences document; each unit's impact is summarised under Units as its plan is accepted.",
    "units": [
      {
        "unit": "repository-foundation",
        "basis": "as-built",
        "summary": "The repository's foundation as built: the root files, an empty private `dashboards-js` package at `0.1.0-SNAPSHOT` with its six test sets, its type check and two-system continuous integration, and the contract's and the documentation's folders with their READMEs. Nothing is published and no version moves. No test reads the workflow, `.gitignore` or `.gitattributes`, and the gating test of `tsconfig.json` holds only the settings it names.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "4-repository-foundation/consequences.md",
        "link": "4-repository-foundation/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "Known gaps recorded: no test reads the workflow, `.gitignore` or `.gitattributes`, and the gating test of `tsconfig.json` holds only the settings it names.",
            "why": "The reviews asked for tests of the repository's own files; module 1's tests hold only the package's files, and holding every setting would take the file's whole text.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "4-repository-foundation/consequences.md#7-known-gaps"
          },
          {
            "what": "A follow-up added and met: the workflow's first two runs, on the change's pull request, both passed, on Linux and on Windows, before the merge.",
            "why": "The workflow had not run on GitHub when the plan and its consequences were reconciled, so what only continuous integration runs was still to be confirmed.",
            "when": "Document step; met at #4 landing",
            "ref": "4-repository-foundation/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "contract",
        "basis": "as-built",
        "summary": "The contract as built, as data in `contract/`: three schemas, the token document, 97 documents to test against with their records, the fixture boards' index and a pinned copy of SpartanUI's vocabulary, held by four gating test files and one integration test in `dashboards-js`, whose test sets now run after `npm ci`. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "5-contract/consequences.md",
        "link": "5-contract/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The tests hold more than first planned: every requirement of each schema, each branch of each rule by its own invalid document, a closed list of keywords, and the files of every folder with their SHA-256.",
            "why": "The first two reviews showed single changes to a schema, a rule or a folder passing every case.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "5-contract/consequences.md#4-sibling-units"
          },
          {
            "what": "The kinds are held to the pinned copy on every machine, and a SpartanUI checkout is read only by the integration set's one case, which continuous integration skips.",
            "why": "With a checkout beside the repository the gating set never read the pinned copy, so a kind could pass there and fail in continuous integration.",
            "when": "Resolution of Quality Review 1",
            "ref": "5-contract/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "The readers of #6 and #15 are held to more of the rule for versions: the order of keys, and a later kind's element read for its kind and key alone.",
            "why": "The reviews' findings left those meanings unstated, and two readers could differ on them.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "5-contract/consequences.md#4-sibling-units"
          },
          {
            "what": "Known gaps and follow-ups recorded; #6 has since closed three of the follow-ups: the first runs of continuous integration, a later kind's element with no usable key, and the names Windows reserves.",
            "why": "They were open when the build was reconciled, and later work settled them.",
            "when": "Document step; closed at #6 landing",
            "ref": "5-contract/consequences.md#8-the-plans-assumptions-as-built"
          }
        ]
      },
      {
        "unit": "js-elements",
        "basis": "as-built",
        "summary": "Module 1's first code as built: the 50 constructors, `validate` and the registry of board kinds, which ships with no kind, behind the package's one entry point. The contract's stamp now refuses a time that names no instant, so a document with such a stamp was valid and is invalid; none of the contract's is one, and twelve new invalid documents show the refusals. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "6-js-elements/consequences.md",
        "link": "6-js-elements/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The entry point names the type of each element, part, mark, action and placement besides the forms first planned.",
            "why": "So that a consumer can name every type the constructors and the validation take and give from the entry point alone; the surface stays Experimental and unpublished.",
            "when": "the Correction of Quality Review 1",
            "ref": "6-js-elements/final-implementation.md#d7-the-types-the-entry-point-exports"
          },
          {
            "what": "The units that add to the package test a value against a pattern through `matches`, and count a length in code points.",
            "why": "A pattern test can throw on a string of millions of characters, and the schema counts a length in code points; one way of reading each keeps the constructors, the validation and later code alike.",
            "when": "the Corrections of Quality Reviews 2 and 3",
            "ref": "6-js-elements/consequences.md#4-sibling-units"
          },
          {
            "what": "The Kotlin units are held to more: a length counted in code points, a value refused by its pattern where the engine cannot test it, the place of fields named as an array index in the order of problems, and the form of a schema name.",
            "why": "The plan left these unstated, and the two languages could differ on them.",
            "when": "Document step: reconciling the consequences",
            "ref": "6-js-elements/consequences.md#4-sibling-units"
          },
          {
            "what": "Known gaps recorded for the code as built: Groups nested thousands deep under one key cost the validation minutes and gigabytes, the two rules within one element read inherited fields, and what the entry point imports is held by no test.",
            "why": "Each is what the package does as built, left as it is and written down for the units after it.",
            "when": "Document step: reconciling the consequences",
            "ref": "6-js-elements/consequences.md#7-known-gaps"
          },
          {
            "what": "The follow-up on continuous integration is met: both runs on the change's pull request passed, on Linux and on Windows at Node 22.12.0, before the merge.",
            "why": "The package had run only on a later Node when the consequences were reconciled, so its floor and Windows were still to be shown.",
            "when": "#6 landing",
            "ref": "6-js-elements/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "js-preview",
        "basis": "as-built",
        "summary": "The first drawing of a board's elements as built: any valid document as one self-contained HTML file, and the `preview` command that writes it, the package's first program. The contract, the exports and the dependencies did not change, nothing is published and no version moves. The later units keep `src/` and `bin/` free of packages, change the preview with the contract, and build the rest of the tooling on `src/cli/`. The page was not run in Firefox or Safari.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "7-js-preview/consequences.md",
        "link": "7-js-preview/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "The tooling's commands take one more rule: on Windows a name that stands for a stream inside a file is refused, for every command that writes with `replaceFile`.",
            "why": "The review found that a page could have been written into a stream no listing shows.",
            "when": "Resolution of Quality Review 1",
            "ref": "7-js-preview/consequences.md#4-sibling-units"
          },
          {
            "what": "A unit that adds a kind of element gives it an edge a line can end on, its own or one drawn only where a line joins it, and names the outline of a drawing that does not fill its box.",
            "why": "Lines now end on what is drawn and not at the side of its box, so every kind must give a line something to end at; a test fails for one that does not.",
            "when": "Corrections of Quality Reviews 3 and 5, Resolution of Quality Review 4",
            "ref": "7-js-preview/consequences.md#4-sibling-units"
          },
          {
            "what": "A change to the preview's styles, script or markup asks for eight steps by hand in a browser, not seven.",
            "why": "The check now also follows the page's own links between a line's two ends, and to what is drawn apart.",
            "when": "Resolution of Quality Review 2",
            "ref": "7-js-preview/consequences.md#2-blast-radius-in-this-repository"
          },
          {
            "what": "Known gaps recorded for the page as built: Firefox and Safari were not run, no test set runs a browser, and lines, heads or texts can crowd or mislead at a part with a share of 0, between nested Groups, round an almost empty grid, at a very large text size and in forced colours.",
            "why": "The first two are held by no test; the others are what the check in Edge and Chrome showed, left as they are and written down for whoever changes the preview next.",
            "when": "Document step: reconciling the consequences",
            "ref": "7-js-preview/consequences.md#7-known-gaps"
          },
          {
            "what": "Two follow-ups are met: both runs of continuous integration passed at Node 22.12.0, on Linux and on Windows, before the merge, and the state boards show the Preview system and the first command.",
            "why": "Both were still to come when the consequences were reconciled.",
            "when": "#7 landing",
            "ref": "7-js-preview/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "js-org-work-board",
        "basis": "as-built",
        "summary": "The second kind of board as built: an org work board's data read, checked and turned into its elements, registered in `boardKinds` after the repository work board, with two fixture boards and their expected documents in the contract. What both kinds draw of a repository's runs stands in a folder they share, the first kind's documents keeping every byte. #19's Kotlin code is held to the two new documents, and how the board follows the runs between landings is settled with #17. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "9-js-org-work-board/consequences.md",
        "link": "9-js-org-work-board/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "One caption more that no expected document shows, for #19 to match: a single week left out between the first landing and the last has words of its own.",
            "why": "The plan's words name more than one week, and 521 weeks with a landing in all but one of them leave one out.",
            "when": "Document step: reconciling the consequences",
            "ref": "9-js-org-work-board/consequences.md#7-known-gaps"
          },
          {
            "what": "Two known gaps recorded, each on both work boards and each with an issue: a repository named in another letter case counts as another repository (#49), and the caption under the figure of issues filed and landed can give a later day as the board's date (#50).",
            "why": "Both are what the HTML boards do too, so the kinds keep them until the issues settle them.",
            "when": "Document step: reconciling the consequences",
            "ref": "9-js-org-work-board/consequences.md#7-known-gaps"
          },
          {
            "what": "Two follow-ups are met: both runs of continuous integration passed at Node 22.12.0, on Linux and on Windows, before the merge, and the state boards show the second kind and the code under `src/boards/runs/`.",
            "why": "Both were still to come when the consequences were reconciled.",
            "when": "#9 landing",
            "ref": "9-js-org-work-board/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "js-work-board",
        "basis": "as-built",
        "summary": "The first kind of board as built: a repository work board's data read, checked and turned into its elements, registered in `boardKinds`, with three fixture boards and their expected documents in the contract. The later kinds take its shared parts, and #18's Kotlin code is held to the same three documents and to the build where it departs from the plan. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "8-js-work-board/consequences.md",
        "link": "8-js-work-board/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "#18 is held to the build where it departs from the plan's tables, three times where no expected document shows it: an odd backtick, the Legend's entry for a review not used, and the line of a run with no recorded times.",
            "why": "The build took the template's rule in each place, and a rule no document of the contract exercises could be read differently in the two languages.",
            "when": "Document step: reconciling the consequences",
            "ref": "8-js-work-board/consequences.md#4-sibling-units"
          },
          {
            "what": "The desktop's Opener (#22) and the web application (#29) take the path of an `openFile` as the file's name and decode nothing in it.",
            "why": "An address whose dots are written percent-encoded names a file inside the repository; a renderer that decoded it could follow the dots out of it.",
            "when": "Document step: reconciling the consequences",
            "ref": "8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves"
          },
          {
            "what": "Two follow-ups are met: both runs of continuous integration passed on Linux and on Windows before the merge, and the state boards show the first kind and the code under `src/boards/`.",
            "why": "Both were still to come when the consequences were reconciled.",
            "when": "#8 landing",
            "ref": "8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "js-plan-board-core",
        "basis": "plan",
        "summary": "The third kind of board, planned: the data of an issue's board, a tracking issue's and a roadmap's read, checked and turned into its elements, registered in `boardKinds` after the two work boards, with sixteen fixture boards and their expected documents in the contract. What the three kinds draw alike moves to the folder any board uses, the five expected documents that stand keeping every byte. #11 adds the remaining Tabs to it, and the Kotlin code of #20 and #21 is held to the sixteen documents. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "10-js-plan-board-core/consequences.md",
        "link": "10-js-plan-board-core/consequences.md#1-published-artifacts"
      }
    ],
    "changes": [
      {
        "unit": "repository-foundation",
        "when": "#4 landing",
        "none": true,
        "why": "#4 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "4-repository-foundation/consequences.md#4-sibling-units"
      },
      {
        "unit": "contract",
        "when": "#5 landing",
        "none": true,
        "why": "#5 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "5-contract/consequences.md#4-sibling-units"
      },
      {
        "unit": "js-elements",
        "when": "#6 landing",
        "none": true,
        "why": "#6 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "6-js-elements/consequences.md#4-sibling-units"
      },
      {
        "unit": "js-preview",
        "when": "#7 landing",
        "none": true,
        "why": "#7 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "7-js-preview/consequences.md#4-sibling-units"
      },
      {
        "unit": "js-work-board",
        "when": "#8 landing",
        "none": true,
        "why": "#8 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "8-js-work-board/consequences.md#4-sibling-units"
      },
      {
        "unit": "js-org-work-board",
        "when": "#9 landing",
        "none": true,
        "why": "#9 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "9-js-org-work-board/consequences.md#4-sibling-units"
      }
    ]
  },
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #1",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/1",
      "note": "the tracking issue and its sub-issues"
    },
    {
      "label": "Systems design",
      "path": "architecture.md",
      "note": "requirements, current state, the systems, alternatives (§10), decomposition (§11); it covers all four modules"
    },
    {
      "label": "PR #36",
      "path": "https://github.com/SpartanLaboratories/.dashboards/pull/36",
      "note": "the merged design"
    }
  ],
  "notes": {
    "units": "Gap, considered and verdict come from the systems design and are written once. Each unit's own board, in its folder, carries its rows; its as-built cell here fills when it lands. Units 11 to 29 are tracked in #2 and units 30 to 32 in #3, from the same design.",
    "laid": "This board was laid after the design landed and after unit 1's run had started: the planning before it is recorded in the design and its pull request, not on this board.",
    "corrections": [
      {
        "what": "#4's start at 2026-12-20T01:34:57Z recorded on 2026-12-20, after the fact: this board was laid after the unit's run started.",
        "when": "2026-12-20",
        "backfill": {
          "event": "sized",
          "unit": 4,
          "at": "2026-12-20T01:34:57Z"
        }
      },
      {
        "what": "The verdict of unit 6 (#9) named an Ideas Panel among what the org work board draws. The template the unit ports draws none, as the design's note of 2026-12-26 in section 11 says, so the statement now says none is drawn, and names what that note adds to the unit: each repository's figure of issues filed and landed, and the Tabs `Run record` and `Blocking`.",
        "when": "2026-12-26"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "dashboards-js-elements": "../../dashboards/dashboards-js-elements/index.html",
      "dashboards-js-board-kinds": "../../dashboards/dashboards-js-board-kinds/index.html",
      "dashboards-js-preview": "../../dashboards/dashboards-js-preview/index.html",
      "dashboards-js-tooling": "../../dashboards/dashboards-js-tooling/index.html",
      "dashboards-js-board-definitions": "../../dashboards/dashboards-js-board-definitions/index.html"
    }
  }
}
);
