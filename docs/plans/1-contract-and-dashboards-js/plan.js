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
    "detail": "7 of 10 units landed; #11 in progress; #12 up next.",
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
      "label": "#10 landed"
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
          "landed": "2026-12-27"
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
        "dump": {
          "merge": "2b0dec3",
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
          "pr": 56,
          "merge": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84"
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
            },
            {
              "step": "document",
              "label": "Document",
              "family": "landing",
              "shade": 0,
              "from": "2026-12-27T14:46:28Z",
              "to": "2026-12-27T17:43:53Z",
              "ms": 10645000
            },
            {
              "step": "landing",
              "label": "Landing",
              "family": "landing",
              "shade": 50,
              "from": "2026-12-27T17:43:53Z",
              "to": "2026-12-27T17:43:53Z",
              "ms": 0
            },
            {
              "step": "merge",
              "label": "Merge",
              "family": "landing",
              "shade": 100,
              "from": "2026-12-27T17:43:53Z",
              "to": "2026-12-27T17:43:53Z",
              "ms": 0
            }
          ],
          "activeMs": 64395000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "amended": 8,
            "as-planned": 5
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
          "merged": "2026-12-27T17:43:53Z"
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
        "state": "landed",
        "summary": "#10 landed through PR #56 as 2b0dec3: in `dashboards-js`, the third kind of board, that of an issue, a tracking issue and a roadmap, with its header, its WIP Panel, its Design and Timeline Tabs and a tracking issue's units, the parts the three kinds share moved to `src/boards/`, and in the contract sixteen fixture boards with their expected documents. Nothing is published and no version moves."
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
          "step": "document",
          "since": "2026-12-29T00:42:02Z",
          "updated": "2026-12-29T02:35:35Z",
          "detail": "The boards are brought to the build: this board shows each Row as built with its deviations, the state board of the board definitions shows the kind with its seven Tabs and what the kinds share, the board of #10 shows its landing, and the repository's work board follows. The reading of the expected documents in a browser stays owed before the package's first release.",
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
              "date": "2026-12-28",
              "at": "2026-12-28T20:09:47Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 5
              },
              "severity": {
                "minor": 5,
                "other": 6
              },
              "route": "re-plan-then-remediation",
              "note": "Of 1,436 tests 1,434 pass, and two are skipped by design. Changes requested, with five findings in the code and six in the tests. In the code: a phase of the trail called by a name that every object answers to, such as `constructor`, makes the kind throw; two new classes of one name in an ABI dump, and one folder at two places of the record, each give a document that breaks the rule on keys; a kind of file by such a name is worded as a function; and a dump with no path can share its keys with another. In the tests: the folders' case misses four ways to break its rules; a system with no name, the words of the readers' problems and eight smaller rules are held by no value written by hand; two fields of a unit's review are missing from the damaged data; and no expected document was read in a browser, as the guide for contributors asks before the commit. The plan was revised and ten of the eleven were fixed. The reading in a browser waits until before the first release, and the guide says so now."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T00:23:48Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 3,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "All eleven findings of Quality Review 1 are closed, and the code has none left. Changes requested, with three minor findings in the tests. The line on a dump's new classes is held for two of its six kinds; the gating case on Legends leaves the Timeline Tab out, and neither the plan nor the record said so; and the folders' case passes three forms of a name given on. The first and the third were closed on the spot by data, words and a pattern of the tests. The second is recorded as a deviation and a known gap, with the component cases that hold that Tab's Legends. No line of code and no expected document changed."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-11-js-plan-board-tabs",
          "event": {
            "name": "document",
            "at": "2026-12-29T02:35:35Z",
            "note": "5 of 6 stages done"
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
              "answer": "ShareBars in Disclosures, one for each level of folders, the contract as it stands; the two terms are a follow-up for the contract.",
              "asked": "2026-12-27T23:13:14Z",
              "answered": "2026-12-27T23:27:50Z"
            },
            {
              "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
              "options": [
                "All of them, on two further fixture boards",
                "Only those that this unit's own Tabs and Context draw",
                "None: they stay open as a change of their own"
              ],
              "answer": "All seventeen, on two further fixture boards.",
              "asked": "2026-12-27T23:13:14Z",
              "answered": "2026-12-27T23:27:50Z"
            }
          ],
          "asked": [
            {
              "step": "implementation",
              "text": "The build is whole and its tests pass, and the closing checks found gaps that the plan does not settle: three cases with a stated time cannot fail under the slower code the plan names for them, and four small blocks that real boards run are held by no case. Is the plan revised once to close them?",
              "options": [
                "The plan is revised once to close the gaps, and the build follows it",
                "The build is handed back as it stands"
              ],
              "answer": "The plan is revised once to close the gaps, and the build follows it.",
              "asked": "2026-12-28T08:46:40Z",
              "answered": "2026-12-28T16:59:39Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 1,
            "since": "2026-12-28T20:09:47Z"
          },
          "stages": [
            {
              "id": "S1",
              "name": "Shared parts",
              "state": "done",
              "rows": [
                "shared-parts",
                "tests"
              ],
              "brief": "What a tracking board's runs share with the work boards, moved up to where any board can use it, those boards' documents staying the same",
              "kind": "work",
              "steps": [
                {
                  "id": "folders",
                  "name": "Which folder may import from which",
                  "state": "done",
                  "finished": "2026-12-28T02:17:45Z"
                },
                {
                  "id": "record",
                  "name": "A run's record read",
                  "state": "done",
                  "finished": "2026-12-28T02:21:07Z"
                },
                {
                  "id": "run",
                  "name": "What a run's record says",
                  "state": "done",
                  "finished": "2026-12-28T02:25:45Z"
                },
                {
                  "id": "landed-runs",
                  "name": "The landed runs side by side",
                  "state": "done",
                  "finished": "2026-12-28T02:30:02Z"
                },
                {
                  "id": "clock",
                  "name": "The runs on one clock",
                  "state": "done",
                  "finished": "2026-12-28T02:33:56Z"
                },
                {
                  "id": "flow",
                  "name": "The work filed and landed",
                  "state": "done",
                  "finished": "2026-12-28T02:37:28Z"
                },
                {
                  "id": "waits",
                  "name": "What waits on what",
                  "state": "done",
                  "finished": "2026-12-28T02:41:39Z"
                },
                {
                  "id": "entries",
                  "name": "A run's and a day's entries",
                  "state": "done",
                  "finished": "2026-12-28T02:44:49Z"
                }
              ],
              "ref": "plan.md#s1-shared-parts",
              "started": "2026-12-28T02:12:14Z",
              "finished": "2026-12-28T03:24:50Z",
              "report": "What a tracking board's runs draw alike with the work boards now stands where any board uses it. Seven modules of src/boards/ hold it: a run's record read (run-record.js), what a record says (run.js), the landed runs side by side (landed-runs.js), the runs on one clock (clock.js), the figure of work filed and landed (flow.js), what waits on what (waits.js) and the inspector's entries of a run and of a day (run-entries.js). Each takes a small record of its own and never a work board's Row; runs/items.js makes those records from a work board's Rows, once for both work boards. run.js, clock.js and flow.js moved whole with their component tests; the other four were taken out of runs/read.js, work-board/record.js, runs/waits.js and runs/inspector.js. A new gating case, test/gating/folders.test.js, holds which folder of src/boards/ may import from which, the types that comments name among them, and that no module gives on what it imports. The work boards' five expected documents keep every byte: write-expected.js said unchanged for all 21 documents after each of the eight steps. npm run typecheck passes; npm test runs 1,276 cases, 1,274 passing and 2 skipped by design (1,234 before, the same two skipped), on Linux at Node 22; nothing was run on Windows. Each of the 42 new cases and each of the 34 moved ones was seen failing once with a change planted on a scratch copy, 90 planted changes in all. Two deviations are recorded."
            },
            {
              "id": "S2",
              "name": "The data read",
              "state": "done",
              "rows": [
                "data-read",
                "tests"
              ],
              "brief": "The consequences, the test classes, the lines by folder and the small fields read and checked, with no board of today refused",
              "kind": "work",
              "steps": [
                {
                  "id": "names",
                  "name": "Names of any form, in order",
                  "state": "done",
                  "finished": "2026-12-28T03:30:35Z"
                },
                {
                  "id": "impact",
                  "name": "The consequences",
                  "state": "done",
                  "finished": "2026-12-28T03:37:24Z"
                },
                {
                  "id": "classes",
                  "name": "The test classes",
                  "state": "done",
                  "finished": "2026-12-28T03:37:24Z"
                },
                {
                  "id": "footprint",
                  "name": "The lines by folder",
                  "state": "done",
                  "finished": "2026-12-28T03:37:24Z"
                },
                {
                  "id": "small-fields",
                  "name": "The roadmap, follow-ups, notes and links",
                  "state": "done",
                  "finished": "2026-12-28T03:39:36Z"
                },
                {
                  "id": "units",
                  "name": "A unit's runs and days",
                  "state": "done",
                  "finished": "2026-12-28T03:39:36Z"
                },
                {
                  "id": "data-files",
                  "name": "The boards at hand read again",
                  "state": "done",
                  "finished": "2026-12-28T03:50:13Z"
                }
              ],
              "ref": "plan.md#s2-the-data-read",
              "started": "2026-12-28T03:24:50Z",
              "finished": "2026-12-28T03:50:15Z",
              "report": "The issue board's kind now reads and checks the blocks it read past, and draws nothing of them yet. Three new readers stand in src/boards/plan-board/: read-impact.js for the consequences with the ABI dumps, read-classes.js for the test classes of a board and of a unit, and read-footprint.js for the lines a change touched, folder by folder. read.js reads with them the roadmap, the follow-ups, the notes, a document's note, the three further links and, of a unit, its run's record, its own units' runs, its test classes and its days; read-run.js reads the board's own trail with each line's column held as its phase, so that no line moves to another step. The shared reading.js gains pairsOf, the reader of an object's names that are free text, which refuses no name, and standing.js gives out eachOnce. No expected document changed: write-expected.js says unchanged for all 21. The kind was run over the 105 data files at hand beside the kind of the baseline: 104 make a board, as before, the one refusal is the same roadmap whose units name a unit not filed yet, and every outcome is byte for byte the baseline's. npm run typecheck passes; npm test runs 1,293 cases, 1,291 passing and 2 skipped by design (1,276 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 17 new cases was seen failing once with a change planted on a scratch copy, 23 planted changes in all. Two deviations are recorded."
            },
            {
              "id": "S3",
              "name": "What is derived",
              "state": "done",
              "rows": [
                "as-built-tab",
                "tests-tab",
                "tests"
              ],
              "brief": "What several displays need, worked out once: compatibility, how far reconciled, each class's set and result, the folders by their lines",
              "kind": "work",
              "steps": [
                {
                  "id": "states",
                  "name": "The tables of states",
                  "state": "done",
                  "finished": "2026-12-28T03:51:52Z"
                },
                {
                  "id": "consequences",
                  "name": "The consequences weighed",
                  "state": "done",
                  "finished": "2026-12-28T03:56:43Z"
                },
                {
                  "id": "classes",
                  "name": "The classes' sets and results",
                  "state": "done",
                  "finished": "2026-12-28T03:59:58Z"
                },
                {
                  "id": "folders",
                  "name": "The folders by their lines",
                  "state": "done",
                  "finished": "2026-12-28T04:05:13Z"
                }
              ],
              "ref": "plan.md#s3-what-is-derived",
              "started": "2026-12-28T03:50:15Z",
              "finished": "2026-12-28T04:13:15Z",
              "report": "What several displays read of the consequences, the test classes and the lines by folder is now worked out once, with the board, and nothing draws it yet. states.js gains the eight tables of states the further Tabs show, and the three tables of names a word alone says; references.js the nine further forms of selection key. Three new modules of src/boards/plan-board/ hold what is derived: impact.js, each entry of the consequences with its number, its name, its system and how compatible it is, the words of a release, whether no version moves, how far the consequences are reconciled, the changes drawn and each unit's entry; classes.js, each test class with its set, its short name and folder, its latest result, what it is known by and the Rows it is linked to, the worst of several, and every other test by module and set; footprint.js, the repository as a folder with the files at its root, a folder's own files, the folders drawn as one, their order and tone, and what each Row's references find in the change. kind.js derives the three with the board. No expected document changed: write-expected.js says unchanged for all 21, and the kind makes the same tree as at the baseline for 104 of the 105 data files at hand, the one refusal as before. npm run typecheck passes; npm test runs 1,321 cases, 1,319 passing and 2 skipped by design (1,293 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 28 new cases was seen failing once with a change planted on a scratch copy, 36 planted changes in all. No further deviation."
            },
            {
              "id": "S4",
              "name": "Decisions and the final state",
              "state": "done",
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests"
              ],
              "brief": "The Tab Decisions, and what was built with every change from the plan",
              "kind": "work",
              "steps": [
                {
                  "id": "decisions",
                  "name": "Decisions",
                  "state": "done",
                  "finished": "2026-12-28T04:30:16Z"
                },
                {
                  "id": "statements",
                  "name": "The statements by state",
                  "state": "done",
                  "finished": "2026-12-28T04:30:16Z"
                },
                {
                  "id": "final-state",
                  "name": "The Rows as built",
                  "state": "done",
                  "finished": "2026-12-28T04:30:16Z"
                },
                {
                  "id": "changes",
                  "name": "The changes from the planned consequences",
                  "state": "done",
                  "finished": "2026-12-28T04:30:16Z"
                }
              ],
              "ref": "plan.md#s4-decisions-and-the-final-state",
              "started": "2026-12-28T04:13:15Z",
              "finished": "2026-12-28T04:40:16Z",
              "report": "The board has the Tabs Decisions and As built after Design and Timeline. Decisions holds every option of every Row behind a filter of Tabs, all first, then one for each verdict some option has. As built holds the sub-Tab Final state: the statements of what was built by their state as a ShareBar with a Pill per state, each Row as built behind a filter of Tabs by its state, and how the consequences changed from the plan's, with how far they are reconciled and what each unit recorded. The inspector's module is taken apart with no key changed: the parts of an entry stand in entry-parts.js and a Row's entry in row-entry.js, and the inspector gains an entry for the statements of each state. The Legends read both sides of a Switch and a state's word behind a count, tell the Ring round all the Rows from that of the unit up next, and gain the Legends of the systems and of the reconciliation. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 40,525 stand, none lost and no field of one changed; they hold 11.77 MB, 8.06 MB at the baseline. The five documents of the work boards are unchanged. The type check passes; 1,348 tests, 1,346 passing and 2 skipped by design. Each of the 27 new cases and of the 6 moved ones was seen failing once with a planted change, on a scratch copy. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows. The entry of the consequences that a change names stands as words and is chosen once the entries of the consequences have their own entries; the gating case on states takes the table of reconciliation when the fixture boards show each of its states."
            },
            {
              "id": "S5",
              "name": "Consequences",
              "state": "done",
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "brief": "Who feels the change, what it asks of them, and what the public surface gained and lost",
              "kind": "work",
              "steps": [
                {
                  "id": "who",
                  "name": "Who feels it",
                  "state": "done",
                  "finished": "2026-12-28T04:43:52Z"
                },
                {
                  "id": "consequences",
                  "name": "The four sections",
                  "state": "done",
                  "finished": "2026-12-28T04:45:44Z"
                },
                {
                  "id": "dumps",
                  "name": "The ABI dumps",
                  "state": "done",
                  "finished": "2026-12-28T04:47:45Z"
                },
                {
                  "id": "merges",
                  "name": "The classes after each unit's merge",
                  "state": "done",
                  "finished": "2026-12-28T04:47:45Z"
                }
              ],
              "ref": "plan.md#s5-consequences",
              "started": "2026-12-28T04:40:16Z",
              "finished": "2026-12-28T05:07:59Z",
              "report": "As built holds its sub-Tabs Who feels it and Consequences after Final state. Who feels it draws the downstream entries on an Orbit of three tracks, systems, published artifacts, then repositories, consumers and operators, an entry's Chip numbered by its place in the data, beside the list of the entries and what each must do, with the release's Badge. Consequences draws the four sections as Panels with their counts, each entry a Card in its system's colour or in red or yellow by its compatibility; on an issue's board the ABI dumps compared stand before the API's entries, with each dump's figures, its Bar of members, the check on what it lost, the new types an entry names and the new interfaces; on a tracking issue's board the classes after each unit's merge stand there on one scale, and a Panel holds each unit's own impact. The inspector gains an entry for each entry of the consequences and for each new interface, a unit's Row's entry gains its own consequences, and the entry a change names on Final state now chooses that entry. Ten Legends are new: the Orbit, compatibility, effects, needs, API changes, the release, the stability tiers, the dumps, the new interfaces and the merges. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 42,713 stand, none lost and no field of one changed; they hold 12.31 MB. The five documents of the work boards are unchanged. The type check passes; 1,371 tests, 1,369 passing and 2 skipped by design. Each of the 22 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 48 changes. The gating case on Legends goes over six displays of each of the sixteen boards; the sixteen hold no Row of the merges, no new implementation's Tag, no gate, no gap, no returning member and no interface without an API entry, so for those looks the component case alone was seen failing. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
            },
            {
              "id": "S6",
              "name": "How it was built",
              "state": "done",
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "brief": "Each Row against the stages that built it, and the lines the change touched, folder by folder",
              "kind": "work",
              "steps": [
                {
                  "id": "rows-by-stage",
                  "name": "The Rows by stage",
                  "state": "done",
                  "finished": "2026-12-28T05:27:40Z"
                },
                {
                  "id": "footprint",
                  "name": "The lines by folder",
                  "state": "done",
                  "finished": "2026-12-28T05:27:40Z"
                },
                {
                  "id": "row-files",
                  "name": "A Row's files in the change",
                  "state": "done",
                  "finished": "2026-12-28T05:27:40Z"
                }
              ],
              "ref": "plan.md#s6-how-it-was-built",
              "started": "2026-12-28T05:07:59Z",
              "finished": "2026-12-28T05:34:20Z",
              "report": "As built holds, on an issue's board, its fourth sub-Tab, How it was built. Each Row stands against the implementation stages with a Cell for each stage that touches it and for no other, and at its end its own state with how many stages touch it, or the Tag no stage or left for later; a stage's head and its Cells choose it, a Cell chooses its Row and its stage with itself, and the stage at work carries its mark, the Ring alone while the run waits. A stage with no id is known by its place among the stages. On a run that has landed or was stopped a stage that is not done reads not finished when the run ended. With no stage recorded one of four sentences stands, by whether the branch is cut and whether the run is over. Under the Rows the lines the change touched stand folder by folder as ShareBars in Disclosures, with the contract as it stands: one bar for each level of folders, each folder that holds folders opening to the bar of its own level with its own files as the last part, twice behind a Switch, without the generated boards and with them, each side with keys of its own, and the largest files as a list; where no record stands the Panel says so by the state of the run. The inspector gains an entry for each stage, each Cell drawn, each folder and each file, one for a folder that both sides draw; a Row's entry gains its stages and its files in the change. Two Legends are new, the Rows against the stages and the lines by folder, and the Legend of the stages explains a stage its run did not finish. The eleven expected documents of the issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 45,084 stand, none lost and no field of one changed; they hold 13.08 MB. The five documents of the tracking issues' boards and the five of the work boards are unchanged. The type check passes; 1,386 tests, 1,384 passing and 2 skipped by design. Each of the 15 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 31 changes. The gating case on Legends goes over eight displays, How it was built and the lines by folder on the eleven boards of an issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
            },
            {
              "id": "S7",
              "name": "Tests",
              "state": "done",
              "rows": [
                "tests-tab",
                "tests"
              ],
              "brief": "The test classes by what the change did to them, by test set and by Row",
              "kind": "work",
              "steps": [
                {
                  "id": "classes",
                  "name": "Added, amended and relevant",
                  "state": "done",
                  "finished": "2026-12-28T05:43:52Z"
                },
                {
                  "id": "other",
                  "name": "Every other test",
                  "state": "done",
                  "finished": "2026-12-28T05:43:52Z"
                },
                {
                  "id": "by-row",
                  "name": "By Row",
                  "state": "done",
                  "finished": "2026-12-28T05:43:52Z"
                }
              ],
              "ref": "plan.md#s7-tests",
              "started": "2026-12-28T05:34:20Z",
              "finished": "2026-12-28T05:54:57Z",
              "report": "The board holds, after As built, the Tab Tests. Added, Amended and Relevant are sub-Tabs named with their count of classes; each holds its classes by test set, a heading with the set's classes and tests and a Card for each class: its short name, which chooses it, its module, its latest result with its counts, the stage that brought it and the Rows it verifies. A list with no class says why, by whether the run is over and whether the board records tests. Other counts every other test by module, a Cell for each test set and one for all, a count of 0 standing as 0. By Row stands first, and only where a class is recorded: each Row of the code against the test sets of the classes linked to it, a Cell with the worst result of the latest runs and the count, and at the Row's end how many classes it holds or none linked; below, the classes linked to no Row, with the id a class names that no Row has. On a tracking issue's board the classes are its units', a unit stands where a Row does, each list opens with the units that record tests and those that record none, and a unit whose board records no test reads no tests recorded. The inspector gains an entry for each class and for each Cell of By Row; a Row's entry gains its test classes, between its stages and its files in the change. Three Legends are new: the test sets, the latest results, and By Row's own. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 46,451 stand, none lost and no field of one changed; they hold 13.50 MB. The five documents of the work boards are unchanged. The type check passes; 1,395 tests, 1,393 passing and 2 skipped by design. Each of the 9 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 26 changes. The gating case on Legends goes over thirteen displays, By Row on the two boards that draw it and the four other sub-Tabs on all sixteen. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
            },
            {
              "id": "S8",
              "name": "Landing Order and Run record",
              "state": "done",
              "rows": [
                "landing-order-tab",
                "units-runs-tab",
                "tests"
              ],
              "brief": "A tracking issue's units in the order they can land, what waits on each, and their runs",
              "kind": "work",
              "steps": [
                {
                  "id": "order",
                  "name": "Landing Order",
                  "state": "done",
                  "finished": "2026-12-28T06:04:22Z"
                },
                {
                  "id": "waits",
                  "name": "What waits on a unit",
                  "state": "done",
                  "finished": "2026-12-28T06:04:48Z"
                },
                {
                  "id": "landed-runs",
                  "name": "The landed runs",
                  "state": "done",
                  "finished": "2026-12-28T06:10:11Z"
                },
                {
                  "id": "clock",
                  "name": "The runs on one clock",
                  "state": "done",
                  "finished": "2026-12-28T06:10:11Z"
                },
                {
                  "id": "flow",
                  "name": "The units filed and landed",
                  "state": "done",
                  "finished": "2026-12-28T06:10:11Z"
                }
              ],
              "ref": "plan.md#s8-landing-order-and-run-record",
              "started": "2026-12-28T05:54:57Z",
              "finished": "2026-12-28T06:21:51Z",
              "report": "A tracking issue's board holds, after Tests, the Tab Landing Order, and last the Tab Run record where a unit's run or filing day is recorded. Landing Order stands the units in columns, a unit one column after the furthest of its blockers among the board's units; a loop of waits ends where the walk meets a unit again, and a column it leaves empty is left out. A unit's Card has its issue, its state, how its run goes and the Tag of the unit up next, the marks of its work, and an Arrow to each unit it blocks, in one tone where the unit it goes from has landed and in another where it has not; a new Legend explains the two, and the Legend of the marks asks for an Arrow to a Verdict being written of an accent Arrow alone. A unit's entry of the inspector gains what waits on it: how many units and how far, the units round it on tracks by their longest chain of waits, the same as a list with each unit's state, and a caption where the waits form a loop; a unit recorded in progress or partially built stands there as at work. Run record holds the landed runs side by side, the units' own under this issue and those of a unit that is itself a tracking issue under that unit, each group in the order its runs merged; every run on one clock; and the units filed and landed day by day, a unit that is dropped, deferred or left for later counted and left out, the caption of the figure's end naming the board's date or the last day recorded. An issue stands once among the runs, a unit of the board first. A review left running on a run that landed or merged reads as one with no verdict. The inspector gains an entry for each run of a unit's own unit that the Tab draws and for each day of the figure; a unit's entry gains its run as its board records it. All of it is drawn by the modules that the work boards draw from, whose five expected documents are unchanged. The five expected documents of the tracking issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 48,188 stand, none lost and no field of one changed; they hold 13.99 MB. One of the sixteen boards records a unit's run or filing day and has Run record; the cases of the fixture boards that the plan names for the others stand once those boards are filled. The type check passes; 1,413 tests, 1,411 passing and 2 skipped by design. Each of the 15 new cases, the 3 cases other files gained and each case that changed was seen failing once with a planted change, on a scratch copy: 33 changes. The gating case on Legends goes over fourteen displays, Landing Order on the five boards of a tracking issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
            },
            {
              "id": "S9",
              "name": "The Context",
              "state": "done",
              "rows": [
                "context",
                "tests"
              ],
              "brief": "The roadmap, the follow-ups, the trail, the documents and the notes at the board's foot",
              "kind": "work",
              "steps": [
                {
                  "id": "roadmap",
                  "name": "The roadmap",
                  "state": "done",
                  "finished": "2026-12-28T06:26:28Z"
                },
                {
                  "id": "follow-ups",
                  "name": "Follow-ups and related issues",
                  "state": "done",
                  "finished": "2026-12-28T06:26:59Z"
                },
                {
                  "id": "trail",
                  "name": "The trail",
                  "state": "done",
                  "finished": "2026-12-28T06:27:37Z"
                },
                {
                  "id": "documents",
                  "name": "Plans and documents",
                  "state": "done",
                  "finished": "2026-12-28T06:27:50Z"
                },
                {
                  "id": "notes",
                  "name": "Notes",
                  "state": "done",
                  "finished": "2026-12-28T06:27:55Z"
                }
              ],
              "ref": "plan.md#s9-the-context",
              "started": "2026-12-28T06:21:51Z",
              "finished": "2026-12-28T06:36:50Z",
              "report": "Every board holds the Context, a Panel, as the first part of its footer, before the two parts that stood. Its Cards stand in a grid of three columns: on a tracking issue's board whose roadmap names its issue, the roadmap item that the board is, with its place among the items; the roadmap; the follow-ups and related issues; the trail; the plans and documents; and the notes, where the data has one. The roadmap's Card holds, by the first that fits, a tracking issue's units, each with its number, its issue and name, its state, how its run goes and the Tag of the unit up next, and below it what holds it back and what is read of it; the items of the roadmap an issue's data holds, the board's own marked with its section; for an issue with a parent, a sentence that names the parent and the repository work board; and for any other, one that names both of the repository's boards. An item's state is read in either case of letters. A follow-up stands by its issue, else by its name as not filed, else by its place, one named twice once. The trail holds the milestones and the trail's lines in one list in the order of their moments, an event with no day first, a day alone before an instant of that day, and at one moment the milestones first; a line that says a run did not run is left out and not counted. The documents stand in the data's order, then the repository work board, which opens by the key of the data file beside its page, the repository state board, which opens by its file, and each system whose name opens something; where the data's links name none for a board, or one that leads out of the repository, its words open nothing. The notes stand under their names, in the order of the names. The Context ends with the Legends of what its Cards drew, and no line of it chooses anything. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 50,124 stand, none lost and no field of one changed; they hold 14.52 MB. The five documents of the work boards are unchanged. The type check passes; 1,425 tests, 1,423 passing and 2 skipped by design. Each of the 12 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 22 changes. Two of the new cases are the kind's: that its displays are handed what it derived once, and that every key stays its own on boards whose Rows, units, stages, options, modules, notes, folders, dumps and interfaces are named by the fixed words of the keys. The gating case on Legends goes over fifteen displays, the Context on all sixteen boards, and the gating case on the inspector walks the footer too. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
            },
            {
              "id": "S10",
              "name": "The fixture boards",
              "state": "done",
              "rows": [
                "expected-documents",
                "tests"
              ],
              "brief": "Two more fixture boards, the made-up ones filled for the new Tabs, and every expected document read through",
              "kind": "work",
              "steps": [
                {
                  "id": "additions",
                  "name": "The made-up boards filled",
                  "state": "done",
                  "finished": "2026-12-28T06:43:54Z"
                },
                {
                  "id": "two-boards",
                  "name": "The two further boards",
                  "state": "done",
                  "finished": "2026-12-28T06:43:54Z"
                },
                {
                  "id": "index",
                  "name": "The index",
                  "state": "done",
                  "finished": "2026-12-28T06:43:54Z"
                },
                {
                  "id": "expected",
                  "name": "The expected documents",
                  "state": "done",
                  "finished": "2026-12-28T06:44:25Z"
                },
                {
                  "id": "reading",
                  "name": "Read through",
                  "state": "done",
                  "finished": "2026-12-28T06:46:15Z"
                },
                {
                  "id": "held",
                  "name": "Held by the tests",
                  "state": "done",
                  "finished": "2026-12-28T07:16:40Z"
                }
              ],
              "ref": "plan.md#s10-the-fixture-boards",
              "started": "2026-12-28T06:36:50Z",
              "finished": "2026-12-28T07:19:00Z",
              "report": "Eighteen fixture boards of the issue board's kind stand, and twenty-three expected documents with the five of the work boards; the kind's code did not change for them. The data of nine made-up boards gained the values the other Tabs draw, and two boards are new: a tracking issue at its own Document step with four of its five units landed, and an issue that has landed whose record leaves out here and there what other boards say. Each of the eleven data files was written by a script from the block the plan gives and has the bytes and the SHA-256 the plan states; the kind as it stood at the baseline draws the nine boards as before, but for the elements that name the parent of two of them. The fixture boards' index holds the nine new revisions and the two repositories at its end, 13,764 bytes. The expected documents were written anew: eleven changed or new, twelve unchanged, a second run changing no byte; the sixteen that stood keep every key of the baseline, 29,379 keys of 54,720 now, none lost and no field of one changed; the eighteen hold 17.07 MB with 59,515 elements, the largest 3.20 MB. Each document was read through as text, as an outline of its elements, Tab by Tab: the two new boards line by line, the others by every line that no board read before holds, and of the two largest copied boards the lines the kind words itself; nothing was found to correct. No browser was used, so no document was read as a drawn page. The gating file holds 18 boards, the eight new tables of states, the Legends over the eighteen, the Tabs and sub-Tabs of each board with the Context first in its footer, and the seventeen cases of real data at their elements on the two new boards. The deterministic file holds each board's document byte for byte and the keys of the other Tabs when lists grow, a class first runs, a stage ends and a unit lands. The nonfunctional file damages two more small boards that hold every new field once, 416 places, and makes three large boards inside the stated time: 1,000 test classes with 40 stages by 200 Rows in 2.3 s, the lines of 5,000 folders in 1.5 s, 100 units in one chain in 1.3 s. The end-to-end case draws a tracking issue's board and finds Landing Order and Run record on the page. The type check passes; 1,435 tests, 1,433 passing and 2 skipped by design, in 110 s, of which the case on damaged data takes 77 s where it took about 30 s before the other Tabs were drawn. Each new case and each case that changed was seen failing once on a scratch copy: 17 changes of the code, the index or a limit and 18 values of the data put right. The three slower readings that the plan expects to be seen by their time were not: at these sizes the times are the same with and without them. Nothing was run on Windows."
            },
            {
              "id": "S11",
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
                  "finished": "2026-12-28T07:19:23Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-28T07:19:39Z"
                },
                {
                  "id": "contract",
                  "name": "The contract's README and the guide for contributors",
                  "state": "done",
                  "finished": "2026-12-28T07:19:59Z"
                },
                {
                  "id": "records",
                  "name": "Notes in the earlier records",
                  "state": "done",
                  "finished": "2026-12-28T07:20:49Z"
                }
              ],
              "ref": "plan.md#s11-the-documents",
              "started": "2026-12-28T07:19:00Z",
              "finished": "2026-12-28T07:23:48Z",
              "report": "What the change adds is said where a reader looks for it, with the plan's texts. The README's table of modules says that the issue board is built all but its Tab Source; its section on the issue board names every Tab, the Context and the inspector, and its example, run once as written, prints the seven Tabs of a tracking issue's board. The CHANGELOG's bullet of the issue board no longer says that its other Tabs are planned, and a new bullet under Added names the other Tabs, the Context, the two further fixture boards and the nine more forms of selection key. The contract's README names those nine forms in its paragraph on selection keys, and the guide for contributors says which test holds which folder may import from which. The records of five earlier units carry their twenty notes, dated 2026-12-28, by additions alone: the contract, the elements, the work board, the org work board and the issue board's core. The opening comment of the kind's module names the Tabs it draws and says that the Tab Source is not among them. No case was added or changed: the type check passes, 1,435 tests with 1,433 passing and 2 skipped by design, and the 23 expected documents are unchanged; the sixteen that stood at the baseline keep every key. Nothing was run on Windows."
            },
            {
              "id": "S12",
              "name": "The checks",
              "state": "done",
              "rows": [],
              "brief": "The whole change shown to hold",
              "kind": "check",
              "steps": [
                {
                  "id": "clean-copy",
                  "name": "A clean copy",
                  "state": "done",
                  "finished": "2026-12-28T07:31:05Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-28T08:38:22Z"
                },
                {
                  "id": "data-files",
                  "name": "The boards at hand",
                  "state": "done",
                  "finished": "2026-12-28T08:38:22Z"
                },
                {
                  "id": "coverage",
                  "name": "The code that only real boards reached",
                  "state": "done",
                  "finished": "2026-12-28T08:38:22Z"
                },
                {
                  "id": "sizes",
                  "name": "Sizes and times",
                  "state": "done",
                  "finished": "2026-12-28T08:38:22Z"
                }
              ],
              "ref": "plan.md#s12-the-checks",
              "started": "2026-12-28T07:23:48Z",
              "finished": "2026-12-28T08:40:32Z",
              "report": "The whole change was checked once more as it stands. From a clean copy the packages install from the lock file, the type check passes and all 1,435 tests run, 1,433 passing and 2 skipped by design, in 108 to 112 s where the baseline's 1,234 took 54 s; the writer says unchanged for all 23 expected documents on two writings, and no key of the baseline's sixteen documents is lost. Planted changes: the 359 changes of the earlier stages were planted once more in the finished tree; 352 still apply and each still makes its case fail, and the boards whose documents fail match the plan's for 85 of 113 rows, the 28 others listed in the record. What was missing was planted: a kind's module importing from what the runs share, a list of the argument sorted in place for each of seven shared modules, six looks of the Legends, a word of each setting a work board hands on, and six changes the plan names for three cases. Four cases on steadiness could not fail with a list sorted in place, since their frozen lists held one entry; they now hand in lists of two and fail with it. The boards at hand: the kind makes a valid document of 110 of 112 data files; the two refused are refused at the baseline too, and none is lost. The skill's template is unchanged since the commit the displays were ported from. The code only real boards reach: no block of the kind that landed is run by the twelve real files and not by the eighteen fixture boards; fifteen blocks of the new modules are, each held by a component case seen failing with the block changed; the other files at hand run 113 blocks more, of which three are held by no case. Sizes and times: the eighteen documents hold 17.07 MB where sixteen held 8.06 MB; gating takes 25.7 s (17.1 s before), nonfunctional 84.4 s (36.2 s), of which the case on damaged data 76.8 s (32.8 s). Left open: the three changes the plan expects to be seen by a case's time are not seen by it, so those cases are shown able to fail by their limit alone; the three blocks no case holds; nothing was run on Windows, and no document was read in a browser.",
              "result": "passed"
            }
          ],
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-29T00:34:53Z",
                "report": "Three points of the tests are closed, with no line of code and no expected document changed. The case on a changed dump's new classes now hands in all six kinds twice, out of the order they are said in, each once as one and once as several, beside a kind the table does not hold, with both sentences written out by hand: each of the table's 18 strings changed one at a time, and three pairs of its rows in each other's place, makes the case fail. The folders' case on a name given on now also finds one given on by let or var, the first of several names of one statement, and a member of an imported namespace; a line of each form stands in the case's own list, each form planted alone in a file of what the runs share makes the case fail, and with the pattern read back the case fails on its own list. The gating case on the Legends stands as it was, and the record now says that it leaves the Tab Timeline out beside Run record. No case is added. Measured in the working tree: the type check passes; 1,436 cases, 1,434 passing and 2 skipped by design, in 136 s; the writer says unchanged for all 23 expected documents. Nothing was run on Windows and no document was read in a browser."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T00:42:02Z",
                "finished": "2026-12-29T00:51:17Z",
                "report": "The inline documentation of the change was read twice against the code: every module and test file has its opening comment and every export its contract, and about forty contracts, comments and sentences of the documents say less or other than the code does. They are being corrected, with no change to behaviour or to a test."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-29T00:51:17Z",
                "finished": "2026-12-29T01:16:13Z",
                "report": "The contracts, comments and sentences that said less or other than the code are corrected in fifty-odd files, with no change to behaviour or to a test, and a second reading found only smaller points of wording, corrected too. The plan and its records are brought to the build next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan and its consequences",
                "state": "done",
                "started": "2026-12-29T01:16:13Z",
                "finished": "2026-12-29T02:11:45Z",
                "report": "The record of the build states what stands, with eighteen deviations from the plan and the reason of each, and what the change leaves behind is brought to it: the known gaps, the outcome of the plan's assumptions, the follow-ups left and closed, and the sibling units. No assumption failed; the reading of the expected documents in a browser stays owed before the package's first release."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-29T02:11:45Z",
                "finished": "2026-12-29T02:15:57Z",
                "report": "The README, the CHANGELOG, the contract's README and the guide for contributors say what the build is: eighteen fixture boards, the seven Tabs with the Context, the lines by folder, what the kinds now share, and the exception on the reading in a browser. Nothing more was owed there. The boards are brought to the build next."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T02:15:57Z",
                "finished": "2026-12-29T02:35:35Z",
                "report": "The boards are brought to the build: this board shows each Row as built with its deviations, the state board of the board definitions shows the kind with its seven Tabs and what the kinds share, the board of #10 shows its landing, and the repository's work board follows. The reading of the expected documents in a browser stays owed before the package's first release."
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "current",
                "started": "2026-12-29T02:35:35Z"
              }
            ]
          },
          "open": [
            {
              "text": "The three cases with a stated time on large boards fail with their limit set to 0 and with nothing else tried: the slower readings the plan expects to be seen by their time (the classes of a Row searched in every class, the Rows of a folder walked through every folder, what waits on a unit walked with no memory) cost 1 to 136 ms, 3 to 52 ms and nothing on a chain at the cases' sizes. Larger data, or units that wait on two others, would show them.",
              "raised": "implementation-stage S12",
              "ref": "final-implementation.md#what-the-checks-of-s12-filled",
              "shownOpen": "2026-12-28T08:40:32Z",
              "resolved": "2026-12-28T18:53:52Z"
            },
            {
              "text": "Three blocks of code that real boards run are held by no case: a code span of an API entry's surface that begins with no name; the caption of a unit of the board's own repository that is read as under way; a group with no unit under By Row on a tracking board. A change planted in each made no case fail.",
              "raised": "implementation-stage S12",
              "ref": "final-implementation.md#the-code-that-only-real-boards-reach",
              "shownOpen": "2026-12-28T08:40:32Z",
              "resolved": "2026-12-28T18:53:52Z"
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
                    "answer": "ShareBars in Disclosures, one for each level of folders, the contract as it stands; the two terms are a follow-up for the contract.",
                    "asked": "2026-12-27T23:13:14Z",
                    "answered": "2026-12-27T23:27:50Z"
                  },
                  {
                    "text": "Which of the seventeen cases of real data that none of the sixteen fixture boards shows does this unit add to the fixture boards and the expected documents?",
                    "options": [
                      "All of them, on two further fixture boards",
                      "Only those that this unit's own Tabs and Context draw",
                      "None: they stay open as a change of their own"
                    ],
                    "answer": "All seventeen, on two further fixture boards.",
                    "asked": "2026-12-27T23:13:14Z",
                    "answered": "2026-12-27T23:27:50Z"
                  }
                ],
                "held": true
              }
            ],
            "research": [
              {
                "since": "2026-12-27T23:27:50Z",
                "ended": "2026-12-27T23:53:25Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-27T23:27:50Z"
                },
                "detail": "Both choices are settled: one ShareBar per level of folders, each folder opening to the ShareBar of its own folders, and the seventeen cases of real data on two further fixture boards with their expected documents. The plan's brief is made final next.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "complete": "2026-12-27T23:53:25Z"
                  },
                  "nothing": true
                }
              }
            ],
            "plan": [
              {
                "since": "2026-12-27T23:53:25Z",
                "ended": "2026-12-28T02:12:01Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-28T02:11:13Z"
                },
                "detail": "What the change does to its surroundings is recorded: nothing is published and no version moves, the documents of the two work boards stay the same to the byte, the later units that make this board in Kotlin are held to eighteen documents, four follow-ups of earlier units close, and a new one records one bar of nested parts and a button that stays pressed as elements for the contract, with twelve known gaps named and what would show each of the plan's ten assumptions wrong.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-27T23:53:25Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-27T23:53:25Z",
                      "finished": "2026-12-28T00:07:21Z",
                      "report": "The slice holds against main as the board landed, and its open points are settled: a change's lines are drawn folder by folder as ShareBars in Disclosures with the contract unchanged, two further fixture boards show the seventeen cases that only real boards showed, more of the work boards' shared code moves up than their record named, with their documents unchanged byte for byte, and a test is to hold which folder may import from which."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-28T00:07:21Z",
                      "finished": "2026-12-28T00:50:09Z",
                      "report": "The plan is drafted whole: twenty modules of the board draw the remaining Tabs and the Context, what a tracking board draws alike with the work boards moves up to the folder all the boards share, and two further fixture boards with data added to nine that stand show every state, in twelve stages, with no question left open."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-28T00:50:09Z",
                      "finished": "2026-12-28T01:47:40Z",
                      "report": "The plan holds: a trial build of all its displays makes a board of every data file the kind reads today, moves no key that stands and keeps the work boards' five documents byte for byte, and what the trial and some 150 planted changes showed is corrected in the plan, among it the keys of lists that stood beside fixed words, a Legend that By Row lacked, two claims about the data of real boards and the cases that some changes slipped past, with no question left open.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-28T01:47:40Z",
                      "finished": "2026-12-28T02:11:13Z",
                      "report": "What the change does to its surroundings is recorded: nothing is published and no version moves, the documents of the two work boards stay the same to the byte, the later units that make this board in Kotlin are held to eighteen documents, four follow-ups of earlier units close, and a new one records one bar of nested parts and a button that stays pressed as elements for the contract, with twelve known gaps named and what would show each of the plan's ten assumptions wrong."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-28T02:11:13Z",
                      "finished": "2026-12-28T02:12:01Z",
                      "report": "The plan is accepted: the remaining Tabs, the Context and a tracking board's two Tabs are built in twelve stages on the kind as it landed, with two further fixture boards for the cases of real data that none showed."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-28T02:12:01Z",
                "ended": "2026-12-28T02:12:14Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-28T02:12:01Z"
                },
                "detail": "The plan is accepted: the remaining Tabs, the Context and a tracking board's two Tabs are built in twelve stages on the kind as it landed, with two further fixture boards for the cases of real data that none showed.",
                "branch": "feat/issue-11-js-plan-board-tabs"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-28T02:12:14Z",
                "ended": "2026-12-28T08:46:40Z",
                "endedBy": "halted",
                "to": "implementation",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-28T08:40:32Z",
                  "note": "S12 reported done; Quality Review next"
                },
                "detail": "The whole change was checked once more as it stands. From a clean copy the packages install from the lock file, the type check passes and all 1,435 tests run, 1,433 passing and 2 skipped by design, in 108 to 112 s where the baseline's 1,234 took 54 s; the writer says unchanged for all 23 expected documents on two writings, and no key of the baseline's sixteen documents is lost. Planted changes: the 359 changes of the earlier stages were planted once more in the finished tree; 352 still apply and each still makes its case fail, and the boards whose documents fail match the plan's for 85 of 113 rows, the 28 others listed in the record. What was missing was planted: a kind's module importing from what the runs share, a list of the argument sorted in place for each of seven shared modules, six looks of the Legends, a word of each setting a work board hands on, and six changes the plan names for three cases. Four cases on steadiness could not fail with a list sorted in place, since their frozen lists held one entry; they now hand in lists of two and fail with it. The boards at hand: the kind makes a valid document of 110 of 112 data files; the two refused are refused at the baseline too, and none is lost. The skill's template is unchanged since the commit the displays were ported from. The code only real boards reach: no block of the kind that landed is run by the twelve real files and not by the eighteen fixture boards; fifteen blocks of the new modules are, each held by a component case seen failing with the block changed; the other files at hand run 113 blocks more, of which three are held by no case. Sizes and times: the eighteen documents hold 17.07 MB where sixteen held 8.06 MB; gating takes 25.7 s (17.1 s before), nonfunctional 84.4 s (36.2 s), of which the case on damaged data 76.8 s (32.8 s). Left open: the three changes the plan expects to be seen by a case's time are not seen by it, so those cases are shown able to fail by their limit alone; the three blocks no case holds; nothing was run on Windows, and no document was read in a browser.",
                "open": [
                  {
                    "text": "The three cases with a stated time on large boards fail with their limit set to 0 and with nothing else tried: the slower readings the plan expects to be seen by their time (the classes of a Row searched in every class, the Rows of a folder walked through every folder, what waits on a unit walked with no memory) cost 1 to 136 ms, 3 to 52 ms and nothing on a chain at the cases' sizes. Larger data, or units that wait on two others, would show them.",
                    "raised": "implementation-stage S12",
                    "ref": "final-implementation.md#what-the-checks-of-s12-filled",
                    "shownOpen": "2026-12-28T08:40:32Z"
                  },
                  {
                    "text": "Three blocks of code that real boards run are held by no case: a code span of an API entry's surface that begins with no name; the caption of a unit of the board's own repository that is read as under way; a group with no unit under By Row on a tracking board. A change planted in each made no case fail.",
                    "raised": "implementation-stage S12",
                    "ref": "final-implementation.md#the-code-that-only-real-boards-reach",
                    "shownOpen": "2026-12-28T08:40:32Z"
                  }
                ],
                "stages": [
                  {
                    "id": "S1",
                    "name": "Shared parts",
                    "state": "done",
                    "rows": [
                      "shared-parts",
                      "tests"
                    ],
                    "brief": "What a tracking board's runs share with the work boards, moved up to where any board can use it, those boards' documents staying the same",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "folders",
                        "name": "Which folder may import from which",
                        "state": "done",
                        "finished": "2026-12-28T02:17:45Z"
                      },
                      {
                        "id": "record",
                        "name": "A run's record read",
                        "state": "done",
                        "finished": "2026-12-28T02:21:07Z"
                      },
                      {
                        "id": "run",
                        "name": "What a run's record says",
                        "state": "done",
                        "finished": "2026-12-28T02:25:45Z"
                      },
                      {
                        "id": "landed-runs",
                        "name": "The landed runs side by side",
                        "state": "done",
                        "finished": "2026-12-28T02:30:02Z"
                      },
                      {
                        "id": "clock",
                        "name": "The runs on one clock",
                        "state": "done",
                        "finished": "2026-12-28T02:33:56Z"
                      },
                      {
                        "id": "flow",
                        "name": "The work filed and landed",
                        "state": "done",
                        "finished": "2026-12-28T02:37:28Z"
                      },
                      {
                        "id": "waits",
                        "name": "What waits on what",
                        "state": "done",
                        "finished": "2026-12-28T02:41:39Z"
                      },
                      {
                        "id": "entries",
                        "name": "A run's and a day's entries",
                        "state": "done",
                        "finished": "2026-12-28T02:44:49Z"
                      }
                    ],
                    "ref": "plan.md#s1-shared-parts",
                    "started": "2026-12-28T02:12:14Z",
                    "finished": "2026-12-28T03:24:50Z",
                    "report": "What a tracking board's runs draw alike with the work boards now stands where any board uses it. Seven modules of src/boards/ hold it: a run's record read (run-record.js), what a record says (run.js), the landed runs side by side (landed-runs.js), the runs on one clock (clock.js), the figure of work filed and landed (flow.js), what waits on what (waits.js) and the inspector's entries of a run and of a day (run-entries.js). Each takes a small record of its own and never a work board's Row; runs/items.js makes those records from a work board's Rows, once for both work boards. run.js, clock.js and flow.js moved whole with their component tests; the other four were taken out of runs/read.js, work-board/record.js, runs/waits.js and runs/inspector.js. A new gating case, test/gating/folders.test.js, holds which folder of src/boards/ may import from which, the types that comments name among them, and that no module gives on what it imports. The work boards' five expected documents keep every byte: write-expected.js said unchanged for all 21 documents after each of the eight steps. npm run typecheck passes; npm test runs 1,276 cases, 1,274 passing and 2 skipped by design (1,234 before, the same two skipped), on Linux at Node 22; nothing was run on Windows. Each of the 42 new cases and each of the 34 moved ones was seen failing once with a change planted on a scratch copy, 90 planted changes in all. Two deviations are recorded."
                  },
                  {
                    "id": "S2",
                    "name": "The data read",
                    "state": "done",
                    "rows": [
                      "data-read",
                      "tests"
                    ],
                    "brief": "The consequences, the test classes, the lines by folder and the small fields read and checked, with no board of today refused",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "names",
                        "name": "Names of any form, in order",
                        "state": "done",
                        "finished": "2026-12-28T03:30:35Z"
                      },
                      {
                        "id": "impact",
                        "name": "The consequences",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "classes",
                        "name": "The test classes",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "footprint",
                        "name": "The lines by folder",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "small-fields",
                        "name": "The roadmap, follow-ups, notes and links",
                        "state": "done",
                        "finished": "2026-12-28T03:39:36Z"
                      },
                      {
                        "id": "units",
                        "name": "A unit's runs and days",
                        "state": "done",
                        "finished": "2026-12-28T03:39:36Z"
                      },
                      {
                        "id": "data-files",
                        "name": "The boards at hand read again",
                        "state": "done",
                        "finished": "2026-12-28T03:50:13Z"
                      }
                    ],
                    "ref": "plan.md#s2-the-data-read",
                    "started": "2026-12-28T03:24:50Z",
                    "finished": "2026-12-28T03:50:15Z",
                    "report": "The issue board's kind now reads and checks the blocks it read past, and draws nothing of them yet. Three new readers stand in src/boards/plan-board/: read-impact.js for the consequences with the ABI dumps, read-classes.js for the test classes of a board and of a unit, and read-footprint.js for the lines a change touched, folder by folder. read.js reads with them the roadmap, the follow-ups, the notes, a document's note, the three further links and, of a unit, its run's record, its own units' runs, its test classes and its days; read-run.js reads the board's own trail with each line's column held as its phase, so that no line moves to another step. The shared reading.js gains pairsOf, the reader of an object's names that are free text, which refuses no name, and standing.js gives out eachOnce. No expected document changed: write-expected.js says unchanged for all 21. The kind was run over the 105 data files at hand beside the kind of the baseline: 104 make a board, as before, the one refusal is the same roadmap whose units name a unit not filed yet, and every outcome is byte for byte the baseline's. npm run typecheck passes; npm test runs 1,293 cases, 1,291 passing and 2 skipped by design (1,276 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 17 new cases was seen failing once with a change planted on a scratch copy, 23 planted changes in all. Two deviations are recorded."
                  },
                  {
                    "id": "S3",
                    "name": "What is derived",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests-tab",
                      "tests"
                    ],
                    "brief": "What several displays need, worked out once: compatibility, how far reconciled, each class's set and result, the folders by their lines",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "states",
                        "name": "The tables of states",
                        "state": "done",
                        "finished": "2026-12-28T03:51:52Z"
                      },
                      {
                        "id": "consequences",
                        "name": "The consequences weighed",
                        "state": "done",
                        "finished": "2026-12-28T03:56:43Z"
                      },
                      {
                        "id": "classes",
                        "name": "The classes' sets and results",
                        "state": "done",
                        "finished": "2026-12-28T03:59:58Z"
                      },
                      {
                        "id": "folders",
                        "name": "The folders by their lines",
                        "state": "done",
                        "finished": "2026-12-28T04:05:13Z"
                      }
                    ],
                    "ref": "plan.md#s3-what-is-derived",
                    "started": "2026-12-28T03:50:15Z",
                    "finished": "2026-12-28T04:13:15Z",
                    "report": "What several displays read of the consequences, the test classes and the lines by folder is now worked out once, with the board, and nothing draws it yet. states.js gains the eight tables of states the further Tabs show, and the three tables of names a word alone says; references.js the nine further forms of selection key. Three new modules of src/boards/plan-board/ hold what is derived: impact.js, each entry of the consequences with its number, its name, its system and how compatible it is, the words of a release, whether no version moves, how far the consequences are reconciled, the changes drawn and each unit's entry; classes.js, each test class with its set, its short name and folder, its latest result, what it is known by and the Rows it is linked to, the worst of several, and every other test by module and set; footprint.js, the repository as a folder with the files at its root, a folder's own files, the folders drawn as one, their order and tone, and what each Row's references find in the change. kind.js derives the three with the board. No expected document changed: write-expected.js says unchanged for all 21, and the kind makes the same tree as at the baseline for 104 of the 105 data files at hand, the one refusal as before. npm run typecheck passes; npm test runs 1,321 cases, 1,319 passing and 2 skipped by design (1,293 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 28 new cases was seen failing once with a change planted on a scratch copy, 36 planted changes in all. No further deviation."
                  },
                  {
                    "id": "S4",
                    "name": "Decisions and the final state",
                    "state": "done",
                    "rows": [
                      "decisions-tab",
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "The Tab Decisions, and what was built with every change from the plan",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "decisions",
                        "name": "Decisions",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "statements",
                        "name": "The statements by state",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "final-state",
                        "name": "The Rows as built",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "changes",
                        "name": "The changes from the planned consequences",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      }
                    ],
                    "ref": "plan.md#s4-decisions-and-the-final-state",
                    "started": "2026-12-28T04:13:15Z",
                    "finished": "2026-12-28T04:40:16Z",
                    "report": "The board has the Tabs Decisions and As built after Design and Timeline. Decisions holds every option of every Row behind a filter of Tabs, all first, then one for each verdict some option has. As built holds the sub-Tab Final state: the statements of what was built by their state as a ShareBar with a Pill per state, each Row as built behind a filter of Tabs by its state, and how the consequences changed from the plan's, with how far they are reconciled and what each unit recorded. The inspector's module is taken apart with no key changed: the parts of an entry stand in entry-parts.js and a Row's entry in row-entry.js, and the inspector gains an entry for the statements of each state. The Legends read both sides of a Switch and a state's word behind a count, tell the Ring round all the Rows from that of the unit up next, and gain the Legends of the systems and of the reconciliation. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 40,525 stand, none lost and no field of one changed; they hold 11.77 MB, 8.06 MB at the baseline. The five documents of the work boards are unchanged. The type check passes; 1,348 tests, 1,346 passing and 2 skipped by design. Each of the 27 new cases and of the 6 moved ones was seen failing once with a planted change, on a scratch copy. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows. The entry of the consequences that a change names stands as words and is chosen once the entries of the consequences have their own entries; the gating case on states takes the table of reconciliation when the fixture boards show each of its states."
                  },
                  {
                    "id": "S5",
                    "name": "Consequences",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "Who feels the change, what it asks of them, and what the public surface gained and lost",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "who",
                        "name": "Who feels it",
                        "state": "done",
                        "finished": "2026-12-28T04:43:52Z"
                      },
                      {
                        "id": "consequences",
                        "name": "The four sections",
                        "state": "done",
                        "finished": "2026-12-28T04:45:44Z"
                      },
                      {
                        "id": "dumps",
                        "name": "The ABI dumps",
                        "state": "done",
                        "finished": "2026-12-28T04:47:45Z"
                      },
                      {
                        "id": "merges",
                        "name": "The classes after each unit's merge",
                        "state": "done",
                        "finished": "2026-12-28T04:47:45Z"
                      }
                    ],
                    "ref": "plan.md#s5-consequences",
                    "started": "2026-12-28T04:40:16Z",
                    "finished": "2026-12-28T05:07:59Z",
                    "report": "As built holds its sub-Tabs Who feels it and Consequences after Final state. Who feels it draws the downstream entries on an Orbit of three tracks, systems, published artifacts, then repositories, consumers and operators, an entry's Chip numbered by its place in the data, beside the list of the entries and what each must do, with the release's Badge. Consequences draws the four sections as Panels with their counts, each entry a Card in its system's colour or in red or yellow by its compatibility; on an issue's board the ABI dumps compared stand before the API's entries, with each dump's figures, its Bar of members, the check on what it lost, the new types an entry names and the new interfaces; on a tracking issue's board the classes after each unit's merge stand there on one scale, and a Panel holds each unit's own impact. The inspector gains an entry for each entry of the consequences and for each new interface, a unit's Row's entry gains its own consequences, and the entry a change names on Final state now chooses that entry. Ten Legends are new: the Orbit, compatibility, effects, needs, API changes, the release, the stability tiers, the dumps, the new interfaces and the merges. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 42,713 stand, none lost and no field of one changed; they hold 12.31 MB. The five documents of the work boards are unchanged. The type check passes; 1,371 tests, 1,369 passing and 2 skipped by design. Each of the 22 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 48 changes. The gating case on Legends goes over six displays of each of the sixteen boards; the sixteen hold no Row of the merges, no new implementation's Tag, no gate, no gap, no returning member and no interface without an API entry, so for those looks the component case alone was seen failing. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S6",
                    "name": "How it was built",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "Each Row against the stages that built it, and the lines the change touched, folder by folder",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "rows-by-stage",
                        "name": "The Rows by stage",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      },
                      {
                        "id": "footprint",
                        "name": "The lines by folder",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      },
                      {
                        "id": "row-files",
                        "name": "A Row's files in the change",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      }
                    ],
                    "ref": "plan.md#s6-how-it-was-built",
                    "started": "2026-12-28T05:07:59Z",
                    "finished": "2026-12-28T05:34:20Z",
                    "report": "As built holds, on an issue's board, its fourth sub-Tab, How it was built. Each Row stands against the implementation stages with a Cell for each stage that touches it and for no other, and at its end its own state with how many stages touch it, or the Tag no stage or left for later; a stage's head and its Cells choose it, a Cell chooses its Row and its stage with itself, and the stage at work carries its mark, the Ring alone while the run waits. A stage with no id is known by its place among the stages. On a run that has landed or was stopped a stage that is not done reads not finished when the run ended. With no stage recorded one of four sentences stands, by whether the branch is cut and whether the run is over. Under the Rows the lines the change touched stand folder by folder as ShareBars in Disclosures, with the contract as it stands: one bar for each level of folders, each folder that holds folders opening to the bar of its own level with its own files as the last part, twice behind a Switch, without the generated boards and with them, each side with keys of its own, and the largest files as a list; where no record stands the Panel says so by the state of the run. The inspector gains an entry for each stage, each Cell drawn, each folder and each file, one for a folder that both sides draw; a Row's entry gains its stages and its files in the change. Two Legends are new, the Rows against the stages and the lines by folder, and the Legend of the stages explains a stage its run did not finish. The eleven expected documents of the issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 45,084 stand, none lost and no field of one changed; they hold 13.08 MB. The five documents of the tracking issues' boards and the five of the work boards are unchanged. The type check passes; 1,386 tests, 1,384 passing and 2 skipped by design. Each of the 15 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 31 changes. The gating case on Legends goes over eight displays, How it was built and the lines by folder on the eleven boards of an issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S7",
                    "name": "Tests",
                    "state": "done",
                    "rows": [
                      "tests-tab",
                      "tests"
                    ],
                    "brief": "The test classes by what the change did to them, by test set and by Row",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "classes",
                        "name": "Added, amended and relevant",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      },
                      {
                        "id": "other",
                        "name": "Every other test",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      },
                      {
                        "id": "by-row",
                        "name": "By Row",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      }
                    ],
                    "ref": "plan.md#s7-tests",
                    "started": "2026-12-28T05:34:20Z",
                    "finished": "2026-12-28T05:54:57Z",
                    "report": "The board holds, after As built, the Tab Tests. Added, Amended and Relevant are sub-Tabs named with their count of classes; each holds its classes by test set, a heading with the set's classes and tests and a Card for each class: its short name, which chooses it, its module, its latest result with its counts, the stage that brought it and the Rows it verifies. A list with no class says why, by whether the run is over and whether the board records tests. Other counts every other test by module, a Cell for each test set and one for all, a count of 0 standing as 0. By Row stands first, and only where a class is recorded: each Row of the code against the test sets of the classes linked to it, a Cell with the worst result of the latest runs and the count, and at the Row's end how many classes it holds or none linked; below, the classes linked to no Row, with the id a class names that no Row has. On a tracking issue's board the classes are its units', a unit stands where a Row does, each list opens with the units that record tests and those that record none, and a unit whose board records no test reads no tests recorded. The inspector gains an entry for each class and for each Cell of By Row; a Row's entry gains its test classes, between its stages and its files in the change. Three Legends are new: the test sets, the latest results, and By Row's own. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 46,451 stand, none lost and no field of one changed; they hold 13.50 MB. The five documents of the work boards are unchanged. The type check passes; 1,395 tests, 1,393 passing and 2 skipped by design. Each of the 9 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 26 changes. The gating case on Legends goes over thirteen displays, By Row on the two boards that draw it and the four other sub-Tabs on all sixteen. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S8",
                    "name": "Landing Order and Run record",
                    "state": "done",
                    "rows": [
                      "landing-order-tab",
                      "units-runs-tab",
                      "tests"
                    ],
                    "brief": "A tracking issue's units in the order they can land, what waits on each, and their runs",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "order",
                        "name": "Landing Order",
                        "state": "done",
                        "finished": "2026-12-28T06:04:22Z"
                      },
                      {
                        "id": "waits",
                        "name": "What waits on a unit",
                        "state": "done",
                        "finished": "2026-12-28T06:04:48Z"
                      },
                      {
                        "id": "landed-runs",
                        "name": "The landed runs",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      },
                      {
                        "id": "clock",
                        "name": "The runs on one clock",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      },
                      {
                        "id": "flow",
                        "name": "The units filed and landed",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      }
                    ],
                    "ref": "plan.md#s8-landing-order-and-run-record",
                    "started": "2026-12-28T05:54:57Z",
                    "finished": "2026-12-28T06:21:51Z",
                    "report": "A tracking issue's board holds, after Tests, the Tab Landing Order, and last the Tab Run record where a unit's run or filing day is recorded. Landing Order stands the units in columns, a unit one column after the furthest of its blockers among the board's units; a loop of waits ends where the walk meets a unit again, and a column it leaves empty is left out. A unit's Card has its issue, its state, how its run goes and the Tag of the unit up next, the marks of its work, and an Arrow to each unit it blocks, in one tone where the unit it goes from has landed and in another where it has not; a new Legend explains the two, and the Legend of the marks asks for an Arrow to a Verdict being written of an accent Arrow alone. A unit's entry of the inspector gains what waits on it: how many units and how far, the units round it on tracks by their longest chain of waits, the same as a list with each unit's state, and a caption where the waits form a loop; a unit recorded in progress or partially built stands there as at work. Run record holds the landed runs side by side, the units' own under this issue and those of a unit that is itself a tracking issue under that unit, each group in the order its runs merged; every run on one clock; and the units filed and landed day by day, a unit that is dropped, deferred or left for later counted and left out, the caption of the figure's end naming the board's date or the last day recorded. An issue stands once among the runs, a unit of the board first. A review left running on a run that landed or merged reads as one with no verdict. The inspector gains an entry for each run of a unit's own unit that the Tab draws and for each day of the figure; a unit's entry gains its run as its board records it. All of it is drawn by the modules that the work boards draw from, whose five expected documents are unchanged. The five expected documents of the tracking issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 48,188 stand, none lost and no field of one changed; they hold 13.99 MB. One of the sixteen boards records a unit's run or filing day and has Run record; the cases of the fixture boards that the plan names for the others stand once those boards are filled. The type check passes; 1,413 tests, 1,411 passing and 2 skipped by design. Each of the 15 new cases, the 3 cases other files gained and each case that changed was seen failing once with a planted change, on a scratch copy: 33 changes. The gating case on Legends goes over fourteen displays, Landing Order on the five boards of a tracking issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S9",
                    "name": "The Context",
                    "state": "done",
                    "rows": [
                      "context",
                      "tests"
                    ],
                    "brief": "The roadmap, the follow-ups, the trail, the documents and the notes at the board's foot",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "roadmap",
                        "name": "The roadmap",
                        "state": "done",
                        "finished": "2026-12-28T06:26:28Z"
                      },
                      {
                        "id": "follow-ups",
                        "name": "Follow-ups and related issues",
                        "state": "done",
                        "finished": "2026-12-28T06:26:59Z"
                      },
                      {
                        "id": "trail",
                        "name": "The trail",
                        "state": "done",
                        "finished": "2026-12-28T06:27:37Z"
                      },
                      {
                        "id": "documents",
                        "name": "Plans and documents",
                        "state": "done",
                        "finished": "2026-12-28T06:27:50Z"
                      },
                      {
                        "id": "notes",
                        "name": "Notes",
                        "state": "done",
                        "finished": "2026-12-28T06:27:55Z"
                      }
                    ],
                    "ref": "plan.md#s9-the-context",
                    "started": "2026-12-28T06:21:51Z",
                    "finished": "2026-12-28T06:36:50Z",
                    "report": "Every board holds the Context, a Panel, as the first part of its footer, before the two parts that stood. Its Cards stand in a grid of three columns: on a tracking issue's board whose roadmap names its issue, the roadmap item that the board is, with its place among the items; the roadmap; the follow-ups and related issues; the trail; the plans and documents; and the notes, where the data has one. The roadmap's Card holds, by the first that fits, a tracking issue's units, each with its number, its issue and name, its state, how its run goes and the Tag of the unit up next, and below it what holds it back and what is read of it; the items of the roadmap an issue's data holds, the board's own marked with its section; for an issue with a parent, a sentence that names the parent and the repository work board; and for any other, one that names both of the repository's boards. An item's state is read in either case of letters. A follow-up stands by its issue, else by its name as not filed, else by its place, one named twice once. The trail holds the milestones and the trail's lines in one list in the order of their moments, an event with no day first, a day alone before an instant of that day, and at one moment the milestones first; a line that says a run did not run is left out and not counted. The documents stand in the data's order, then the repository work board, which opens by the key of the data file beside its page, the repository state board, which opens by its file, and each system whose name opens something; where the data's links name none for a board, or one that leads out of the repository, its words open nothing. The notes stand under their names, in the order of the names. The Context ends with the Legends of what its Cards drew, and no line of it chooses anything. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 50,124 stand, none lost and no field of one changed; they hold 14.52 MB. The five documents of the work boards are unchanged. The type check passes; 1,425 tests, 1,423 passing and 2 skipped by design. Each of the 12 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 22 changes. Two of the new cases are the kind's: that its displays are handed what it derived once, and that every key stays its own on boards whose Rows, units, stages, options, modules, notes, folders, dumps and interfaces are named by the fixed words of the keys. The gating case on Legends goes over fifteen displays, the Context on all sixteen boards, and the gating case on the inspector walks the footer too. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S10",
                    "name": "The fixture boards",
                    "state": "done",
                    "rows": [
                      "expected-documents",
                      "tests"
                    ],
                    "brief": "Two more fixture boards, the made-up ones filled for the new Tabs, and every expected document read through",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "additions",
                        "name": "The made-up boards filled",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "two-boards",
                        "name": "The two further boards",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "index",
                        "name": "The index",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "expected",
                        "name": "The expected documents",
                        "state": "done",
                        "finished": "2026-12-28T06:44:25Z"
                      },
                      {
                        "id": "reading",
                        "name": "Read through",
                        "state": "done",
                        "finished": "2026-12-28T06:46:15Z"
                      },
                      {
                        "id": "held",
                        "name": "Held by the tests",
                        "state": "done",
                        "finished": "2026-12-28T07:16:40Z"
                      }
                    ],
                    "ref": "plan.md#s10-the-fixture-boards",
                    "started": "2026-12-28T06:36:50Z",
                    "finished": "2026-12-28T07:19:00Z",
                    "report": "Eighteen fixture boards of the issue board's kind stand, and twenty-three expected documents with the five of the work boards; the kind's code did not change for them. The data of nine made-up boards gained the values the other Tabs draw, and two boards are new: a tracking issue at its own Document step with four of its five units landed, and an issue that has landed whose record leaves out here and there what other boards say. Each of the eleven data files was written by a script from the block the plan gives and has the bytes and the SHA-256 the plan states; the kind as it stood at the baseline draws the nine boards as before, but for the elements that name the parent of two of them. The fixture boards' index holds the nine new revisions and the two repositories at its end, 13,764 bytes. The expected documents were written anew: eleven changed or new, twelve unchanged, a second run changing no byte; the sixteen that stood keep every key of the baseline, 29,379 keys of 54,720 now, none lost and no field of one changed; the eighteen hold 17.07 MB with 59,515 elements, the largest 3.20 MB. Each document was read through as text, as an outline of its elements, Tab by Tab: the two new boards line by line, the others by every line that no board read before holds, and of the two largest copied boards the lines the kind words itself; nothing was found to correct. No browser was used, so no document was read as a drawn page. The gating file holds 18 boards, the eight new tables of states, the Legends over the eighteen, the Tabs and sub-Tabs of each board with the Context first in its footer, and the seventeen cases of real data at their elements on the two new boards. The deterministic file holds each board's document byte for byte and the keys of the other Tabs when lists grow, a class first runs, a stage ends and a unit lands. The nonfunctional file damages two more small boards that hold every new field once, 416 places, and makes three large boards inside the stated time: 1,000 test classes with 40 stages by 200 Rows in 2.3 s, the lines of 5,000 folders in 1.5 s, 100 units in one chain in 1.3 s. The end-to-end case draws a tracking issue's board and finds Landing Order and Run record on the page. The type check passes; 1,435 tests, 1,433 passing and 2 skipped by design, in 110 s, of which the case on damaged data takes 77 s where it took about 30 s before the other Tabs were drawn. Each new case and each case that changed was seen failing once on a scratch copy: 17 changes of the code, the index or a limit and 18 values of the data put right. The three slower readings that the plan expects to be seen by their time were not: at these sizes the times are the same with and without them. Nothing was run on Windows."
                  },
                  {
                    "id": "S11",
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
                        "finished": "2026-12-28T07:19:23Z"
                      },
                      {
                        "id": "changelog",
                        "name": "The CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-28T07:19:39Z"
                      },
                      {
                        "id": "contract",
                        "name": "The contract's README and the guide for contributors",
                        "state": "done",
                        "finished": "2026-12-28T07:19:59Z"
                      },
                      {
                        "id": "records",
                        "name": "Notes in the earlier records",
                        "state": "done",
                        "finished": "2026-12-28T07:20:49Z"
                      }
                    ],
                    "ref": "plan.md#s11-the-documents",
                    "started": "2026-12-28T07:19:00Z",
                    "finished": "2026-12-28T07:23:48Z",
                    "report": "What the change adds is said where a reader looks for it, with the plan's texts. The README's table of modules says that the issue board is built all but its Tab Source; its section on the issue board names every Tab, the Context and the inspector, and its example, run once as written, prints the seven Tabs of a tracking issue's board. The CHANGELOG's bullet of the issue board no longer says that its other Tabs are planned, and a new bullet under Added names the other Tabs, the Context, the two further fixture boards and the nine more forms of selection key. The contract's README names those nine forms in its paragraph on selection keys, and the guide for contributors says which test holds which folder may import from which. The records of five earlier units carry their twenty notes, dated 2026-12-28, by additions alone: the contract, the elements, the work board, the org work board and the issue board's core. The opening comment of the kind's module names the Tabs it draws and says that the Tab Source is not among them. No case was added or changed: the type check passes, 1,435 tests with 1,433 passing and 2 skipped by design, and the 23 expected documents are unchanged; the sixteen that stood at the baseline keep every key. Nothing was run on Windows."
                  },
                  {
                    "id": "S12",
                    "name": "The checks",
                    "state": "done",
                    "rows": [],
                    "brief": "The whole change shown to hold",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean-copy",
                        "name": "A clean copy",
                        "state": "done",
                        "finished": "2026-12-28T07:31:05Z"
                      },
                      {
                        "id": "planted",
                        "name": "Each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "data-files",
                        "name": "The boards at hand",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "coverage",
                        "name": "The code that only real boards reached",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "sizes",
                        "name": "Sizes and times",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      }
                    ],
                    "ref": "plan.md#s12-the-checks",
                    "started": "2026-12-28T07:23:48Z",
                    "finished": "2026-12-28T08:40:32Z",
                    "report": "The whole change was checked once more as it stands. From a clean copy the packages install from the lock file, the type check passes and all 1,435 tests run, 1,433 passing and 2 skipped by design, in 108 to 112 s where the baseline's 1,234 took 54 s; the writer says unchanged for all 23 expected documents on two writings, and no key of the baseline's sixteen documents is lost. Planted changes: the 359 changes of the earlier stages were planted once more in the finished tree; 352 still apply and each still makes its case fail, and the boards whose documents fail match the plan's for 85 of 113 rows, the 28 others listed in the record. What was missing was planted: a kind's module importing from what the runs share, a list of the argument sorted in place for each of seven shared modules, six looks of the Legends, a word of each setting a work board hands on, and six changes the plan names for three cases. Four cases on steadiness could not fail with a list sorted in place, since their frozen lists held one entry; they now hand in lists of two and fail with it. The boards at hand: the kind makes a valid document of 110 of 112 data files; the two refused are refused at the baseline too, and none is lost. The skill's template is unchanged since the commit the displays were ported from. The code only real boards reach: no block of the kind that landed is run by the twelve real files and not by the eighteen fixture boards; fifteen blocks of the new modules are, each held by a component case seen failing with the block changed; the other files at hand run 113 blocks more, of which three are held by no case. Sizes and times: the eighteen documents hold 17.07 MB where sixteen held 8.06 MB; gating takes 25.7 s (17.1 s before), nonfunctional 84.4 s (36.2 s), of which the case on damaged data 76.8 s (32.8 s). Left open: the three changes the plan expects to be seen by a case's time are not seen by it, so those cases are shown able to fail by their limit alone; the three blocks no case holds; nothing was run on Windows, and no document was read in a browser.",
                    "result": "passed"
                  }
                ],
                "held": true,
                "asked": [
                  {
                    "text": "The build is whole and its tests pass, and the closing checks found gaps that the plan does not settle: three cases with a stated time cannot fail under the slower code the plan names for them, and four small blocks that real boards run are held by no case. Is the plan revised once to close them?",
                    "options": [
                      "The plan is revised once to close the gaps, and the build follows it",
                      "The build is handed back as it stands"
                    ],
                    "answer": "The plan is revised once to close the gaps, and the build follows it.",
                    "asked": "2026-12-28T08:46:40Z",
                    "answered": "2026-12-28T16:59:39Z"
                  }
                ]
              },
              {
                "since": "2026-12-28T16:59:39Z",
                "ended": "2026-12-28T19:20:28Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-28T19:15:58Z",
                  "note": "S12 reported done; Quality Review next"
                },
                "detail": "The gaps the checks left in the tests are closed, with no line of code changed: nine test files gain a case, an assertion or data, and two comments, in footprint.js and record-tab.js, say what the code does. A component case now holds each of the 113 blocks of code that only real boards run: 110 changes planted for 104 of them each make a case fail, and the other nine are pieces of a neighbouring expression. The nine blocks that no case held have their own: an API entry whose span begins with no type's name, a dump with no new class, a Row that is no unit among the units' dumps, a unit read to be under way in the board's own repository (a new case of Landing Order), a group with no unit under By Row, two systems with no slug, a board that records no branch, GitHub's own address alone, and two approximate bounds out of order; the guard on a bare name in a gap's evidence is held too. Fourteen changes planted for them each make the case named fail and no other of 893. The stated time of the large boards now holds three readings: with the Rows of 5,000 folders worked out anew at each asking the board takes 104 s, with no memory in the walk of the columns the board of 100 units takes 127 s, and with none in what waits on a unit 382 s, each against a limit of 30 s; as they are the three boards take 3.1, 3.1 and 1.8 to 2.1 s. The board of 1,000 test classes fails by its limit alone, and readings slower by 5 s or less are not seen. From a clean copy the packages install from the lock file, the type check passes and all 1,436 tests run, 1,434 passing and 2 skipped by design, in 139 s (component 1,077); the writer says unchanged for all 23 expected documents on two writings. Nothing was run on Windows and no document was read in a browser.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "Shared parts",
                    "state": "done",
                    "rows": [
                      "shared-parts",
                      "tests"
                    ],
                    "brief": "What a tracking board's runs share with the work boards, moved up to where any board can use it, those boards' documents staying the same",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "folders",
                        "name": "Which folder may import from which",
                        "state": "done",
                        "finished": "2026-12-28T02:17:45Z"
                      },
                      {
                        "id": "record",
                        "name": "A run's record read",
                        "state": "done",
                        "finished": "2026-12-28T02:21:07Z"
                      },
                      {
                        "id": "run",
                        "name": "What a run's record says",
                        "state": "done",
                        "finished": "2026-12-28T02:25:45Z"
                      },
                      {
                        "id": "landed-runs",
                        "name": "The landed runs side by side",
                        "state": "done",
                        "finished": "2026-12-28T02:30:02Z"
                      },
                      {
                        "id": "clock",
                        "name": "The runs on one clock",
                        "state": "done",
                        "finished": "2026-12-28T02:33:56Z"
                      },
                      {
                        "id": "flow",
                        "name": "The work filed and landed",
                        "state": "done",
                        "finished": "2026-12-28T02:37:28Z"
                      },
                      {
                        "id": "waits",
                        "name": "What waits on what",
                        "state": "done",
                        "finished": "2026-12-28T02:41:39Z"
                      },
                      {
                        "id": "entries",
                        "name": "A run's and a day's entries",
                        "state": "done",
                        "finished": "2026-12-28T02:44:49Z"
                      }
                    ],
                    "ref": "plan.md#s1-shared-parts",
                    "started": "2026-12-28T02:12:14Z",
                    "finished": "2026-12-28T03:24:50Z",
                    "report": "What a tracking board's runs draw alike with the work boards now stands where any board uses it. Seven modules of src/boards/ hold it: a run's record read (run-record.js), what a record says (run.js), the landed runs side by side (landed-runs.js), the runs on one clock (clock.js), the figure of work filed and landed (flow.js), what waits on what (waits.js) and the inspector's entries of a run and of a day (run-entries.js). Each takes a small record of its own and never a work board's Row; runs/items.js makes those records from a work board's Rows, once for both work boards. run.js, clock.js and flow.js moved whole with their component tests; the other four were taken out of runs/read.js, work-board/record.js, runs/waits.js and runs/inspector.js. A new gating case, test/gating/folders.test.js, holds which folder of src/boards/ may import from which, the types that comments name among them, and that no module gives on what it imports. The work boards' five expected documents keep every byte: write-expected.js said unchanged for all 21 documents after each of the eight steps. npm run typecheck passes; npm test runs 1,276 cases, 1,274 passing and 2 skipped by design (1,234 before, the same two skipped), on Linux at Node 22; nothing was run on Windows. Each of the 42 new cases and each of the 34 moved ones was seen failing once with a change planted on a scratch copy, 90 planted changes in all. Two deviations are recorded."
                  },
                  {
                    "id": "S2",
                    "name": "The data read",
                    "state": "done",
                    "rows": [
                      "data-read",
                      "tests"
                    ],
                    "brief": "The consequences, the test classes, the lines by folder and the small fields read and checked, with no board of today refused",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "names",
                        "name": "Names of any form, in order",
                        "state": "done",
                        "finished": "2026-12-28T03:30:35Z"
                      },
                      {
                        "id": "impact",
                        "name": "The consequences",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "classes",
                        "name": "The test classes",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "footprint",
                        "name": "The lines by folder",
                        "state": "done",
                        "finished": "2026-12-28T03:37:24Z"
                      },
                      {
                        "id": "small-fields",
                        "name": "The roadmap, follow-ups, notes and links",
                        "state": "done",
                        "finished": "2026-12-28T03:39:36Z"
                      },
                      {
                        "id": "units",
                        "name": "A unit's runs and days",
                        "state": "done",
                        "finished": "2026-12-28T03:39:36Z"
                      },
                      {
                        "id": "data-files",
                        "name": "The boards at hand read again",
                        "state": "done",
                        "finished": "2026-12-28T03:50:13Z"
                      }
                    ],
                    "ref": "plan.md#s2-the-data-read",
                    "started": "2026-12-28T03:24:50Z",
                    "finished": "2026-12-28T03:50:15Z",
                    "report": "The issue board's kind now reads and checks the blocks it read past, and draws nothing of them yet. Three new readers stand in src/boards/plan-board/: read-impact.js for the consequences with the ABI dumps, read-classes.js for the test classes of a board and of a unit, and read-footprint.js for the lines a change touched, folder by folder. read.js reads with them the roadmap, the follow-ups, the notes, a document's note, the three further links and, of a unit, its run's record, its own units' runs, its test classes and its days; read-run.js reads the board's own trail with each line's column held as its phase, so that no line moves to another step. The shared reading.js gains pairsOf, the reader of an object's names that are free text, which refuses no name, and standing.js gives out eachOnce. No expected document changed: write-expected.js says unchanged for all 21. The kind was run over the 105 data files at hand beside the kind of the baseline: 104 make a board, as before, the one refusal is the same roadmap whose units name a unit not filed yet, and every outcome is byte for byte the baseline's. npm run typecheck passes; npm test runs 1,293 cases, 1,291 passing and 2 skipped by design (1,276 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 17 new cases was seen failing once with a change planted on a scratch copy, 23 planted changes in all. Two deviations are recorded."
                  },
                  {
                    "id": "S3",
                    "name": "What is derived",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests-tab",
                      "tests"
                    ],
                    "brief": "What several displays need, worked out once: compatibility, how far reconciled, each class's set and result, the folders by their lines",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "states",
                        "name": "The tables of states",
                        "state": "done",
                        "finished": "2026-12-28T03:51:52Z"
                      },
                      {
                        "id": "consequences",
                        "name": "The consequences weighed",
                        "state": "done",
                        "finished": "2026-12-28T03:56:43Z"
                      },
                      {
                        "id": "classes",
                        "name": "The classes' sets and results",
                        "state": "done",
                        "finished": "2026-12-28T03:59:58Z"
                      },
                      {
                        "id": "folders",
                        "name": "The folders by their lines",
                        "state": "done",
                        "finished": "2026-12-28T04:05:13Z"
                      }
                    ],
                    "ref": "plan.md#s3-what-is-derived",
                    "started": "2026-12-28T03:50:15Z",
                    "finished": "2026-12-28T04:13:15Z",
                    "report": "What several displays read of the consequences, the test classes and the lines by folder is now worked out once, with the board, and nothing draws it yet. states.js gains the eight tables of states the further Tabs show, and the three tables of names a word alone says; references.js the nine further forms of selection key. Three new modules of src/boards/plan-board/ hold what is derived: impact.js, each entry of the consequences with its number, its name, its system and how compatible it is, the words of a release, whether no version moves, how far the consequences are reconciled, the changes drawn and each unit's entry; classes.js, each test class with its set, its short name and folder, its latest result, what it is known by and the Rows it is linked to, the worst of several, and every other test by module and set; footprint.js, the repository as a folder with the files at its root, a folder's own files, the folders drawn as one, their order and tone, and what each Row's references find in the change. kind.js derives the three with the board. No expected document changed: write-expected.js says unchanged for all 21, and the kind makes the same tree as at the baseline for 104 of the 105 data files at hand, the one refusal as before. npm run typecheck passes; npm test runs 1,321 cases, 1,319 passing and 2 skipped by design (1,293 before this stage), on Linux at Node 22; nothing was run on Windows. Each of the 28 new cases was seen failing once with a change planted on a scratch copy, 36 planted changes in all. No further deviation."
                  },
                  {
                    "id": "S4",
                    "name": "Decisions and the final state",
                    "state": "done",
                    "rows": [
                      "decisions-tab",
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "The Tab Decisions, and what was built with every change from the plan",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "decisions",
                        "name": "Decisions",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "statements",
                        "name": "The statements by state",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "final-state",
                        "name": "The Rows as built",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      },
                      {
                        "id": "changes",
                        "name": "The changes from the planned consequences",
                        "state": "done",
                        "finished": "2026-12-28T04:30:16Z"
                      }
                    ],
                    "ref": "plan.md#s4-decisions-and-the-final-state",
                    "started": "2026-12-28T04:13:15Z",
                    "finished": "2026-12-28T04:40:16Z",
                    "report": "The board has the Tabs Decisions and As built after Design and Timeline. Decisions holds every option of every Row behind a filter of Tabs, all first, then one for each verdict some option has. As built holds the sub-Tab Final state: the statements of what was built by their state as a ShareBar with a Pill per state, each Row as built behind a filter of Tabs by its state, and how the consequences changed from the plan's, with how far they are reconciled and what each unit recorded. The inspector's module is taken apart with no key changed: the parts of an entry stand in entry-parts.js and a Row's entry in row-entry.js, and the inspector gains an entry for the statements of each state. The Legends read both sides of a Switch and a state's word behind a count, tell the Ring round all the Rows from that of the unit up next, and gain the Legends of the systems and of the reconciliation. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 40,525 stand, none lost and no field of one changed; they hold 11.77 MB, 8.06 MB at the baseline. The five documents of the work boards are unchanged. The type check passes; 1,348 tests, 1,346 passing and 2 skipped by design. Each of the 27 new cases and of the 6 moved ones was seen failing once with a planted change, on a scratch copy. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows. The entry of the consequences that a change names stands as words and is chosen once the entries of the consequences have their own entries; the gating case on states takes the table of reconciliation when the fixture boards show each of its states."
                  },
                  {
                    "id": "S5",
                    "name": "Consequences",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "Who feels the change, what it asks of them, and what the public surface gained and lost",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "who",
                        "name": "Who feels it",
                        "state": "done",
                        "finished": "2026-12-28T04:43:52Z"
                      },
                      {
                        "id": "consequences",
                        "name": "The four sections",
                        "state": "done",
                        "finished": "2026-12-28T04:45:44Z"
                      },
                      {
                        "id": "dumps",
                        "name": "The ABI dumps",
                        "state": "done",
                        "finished": "2026-12-28T04:47:45Z"
                      },
                      {
                        "id": "merges",
                        "name": "The classes after each unit's merge",
                        "state": "done",
                        "finished": "2026-12-28T04:47:45Z"
                      }
                    ],
                    "ref": "plan.md#s5-consequences",
                    "started": "2026-12-28T04:40:16Z",
                    "finished": "2026-12-28T05:07:59Z",
                    "report": "As built holds its sub-Tabs Who feels it and Consequences after Final state. Who feels it draws the downstream entries on an Orbit of three tracks, systems, published artifacts, then repositories, consumers and operators, an entry's Chip numbered by its place in the data, beside the list of the entries and what each must do, with the release's Badge. Consequences draws the four sections as Panels with their counts, each entry a Card in its system's colour or in red or yellow by its compatibility; on an issue's board the ABI dumps compared stand before the API's entries, with each dump's figures, its Bar of members, the check on what it lost, the new types an entry names and the new interfaces; on a tracking issue's board the classes after each unit's merge stand there on one scale, and a Panel holds each unit's own impact. The inspector gains an entry for each entry of the consequences and for each new interface, a unit's Row's entry gains its own consequences, and the entry a change names on Final state now chooses that entry. Ten Legends are new: the Orbit, compatibility, effects, needs, API changes, the release, the stability tiers, the dumps, the new interfaces and the merges. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 42,713 stand, none lost and no field of one changed; they hold 12.31 MB. The five documents of the work boards are unchanged. The type check passes; 1,371 tests, 1,369 passing and 2 skipped by design. Each of the 22 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 48 changes. The gating case on Legends goes over six displays of each of the sixteen boards; the sixteen hold no Row of the merges, no new implementation's Tag, no gate, no gap, no returning member and no interface without an API entry, so for those looks the component case alone was seen failing. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S6",
                    "name": "How it was built",
                    "state": "done",
                    "rows": [
                      "as-built-tab",
                      "tests"
                    ],
                    "brief": "Each Row against the stages that built it, and the lines the change touched, folder by folder",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "rows-by-stage",
                        "name": "The Rows by stage",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      },
                      {
                        "id": "footprint",
                        "name": "The lines by folder",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      },
                      {
                        "id": "row-files",
                        "name": "A Row's files in the change",
                        "state": "done",
                        "finished": "2026-12-28T05:27:40Z"
                      }
                    ],
                    "ref": "plan.md#s6-how-it-was-built",
                    "started": "2026-12-28T05:07:59Z",
                    "finished": "2026-12-28T05:34:20Z",
                    "report": "As built holds, on an issue's board, its fourth sub-Tab, How it was built. Each Row stands against the implementation stages with a Cell for each stage that touches it and for no other, and at its end its own state with how many stages touch it, or the Tag no stage or left for later; a stage's head and its Cells choose it, a Cell chooses its Row and its stage with itself, and the stage at work carries its mark, the Ring alone while the run waits. A stage with no id is known by its place among the stages. On a run that has landed or was stopped a stage that is not done reads not finished when the run ended. With no stage recorded one of four sentences stands, by whether the branch is cut and whether the run is over. Under the Rows the lines the change touched stand folder by folder as ShareBars in Disclosures, with the contract as it stands: one bar for each level of folders, each folder that holds folders opening to the bar of its own level with its own files as the last part, twice behind a Switch, without the generated boards and with them, each side with keys of its own, and the largest files as a list; where no record stands the Panel says so by the state of the run. The inspector gains an entry for each stage, each Cell drawn, each folder and each file, one for a folder that both sides draw; a Row's entry gains its stages and its files in the change. Two Legends are new, the Rows against the stages and the lines by folder, and the Legend of the stages explains a stage its run did not finish. The eleven expected documents of the issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 45,084 stand, none lost and no field of one changed; they hold 13.08 MB. The five documents of the tracking issues' boards and the five of the work boards are unchanged. The type check passes; 1,386 tests, 1,384 passing and 2 skipped by design. Each of the 15 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 31 changes. The gating case on Legends goes over eight displays, How it was built and the lines by folder on the eleven boards of an issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S7",
                    "name": "Tests",
                    "state": "done",
                    "rows": [
                      "tests-tab",
                      "tests"
                    ],
                    "brief": "The test classes by what the change did to them, by test set and by Row",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "classes",
                        "name": "Added, amended and relevant",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      },
                      {
                        "id": "other",
                        "name": "Every other test",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      },
                      {
                        "id": "by-row",
                        "name": "By Row",
                        "state": "done",
                        "finished": "2026-12-28T05:43:52Z"
                      }
                    ],
                    "ref": "plan.md#s7-tests",
                    "started": "2026-12-28T05:34:20Z",
                    "finished": "2026-12-28T05:54:57Z",
                    "report": "The board holds, after As built, the Tab Tests. Added, Amended and Relevant are sub-Tabs named with their count of classes; each holds its classes by test set, a heading with the set's classes and tests and a Card for each class: its short name, which chooses it, its module, its latest result with its counts, the stage that brought it and the Rows it verifies. A list with no class says why, by whether the run is over and whether the board records tests. Other counts every other test by module, a Cell for each test set and one for all, a count of 0 standing as 0. By Row stands first, and only where a class is recorded: each Row of the code against the test sets of the classes linked to it, a Cell with the worst result of the latest runs and the count, and at the Row's end how many classes it holds or none linked; below, the classes linked to no Row, with the id a class names that no Row has. On a tracking issue's board the classes are its units', a unit stands where a Row does, each list opens with the units that record tests and those that record none, and a unit whose board records no test reads no tests recorded. The inspector gains an entry for each class and for each Cell of By Row; a Row's entry gains its test classes, between its stages and its files in the change. Three Legends are new: the test sets, the latest results, and By Row's own. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 46,451 stand, none lost and no field of one changed; they hold 13.50 MB. The five documents of the work boards are unchanged. The type check passes; 1,395 tests, 1,393 passing and 2 skipped by design. Each of the 9 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 26 changes. The gating case on Legends goes over thirteen displays, By Row on the two boards that draw it and the four other sub-Tabs on all sixteen. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S8",
                    "name": "Landing Order and Run record",
                    "state": "done",
                    "rows": [
                      "landing-order-tab",
                      "units-runs-tab",
                      "tests"
                    ],
                    "brief": "A tracking issue's units in the order they can land, what waits on each, and their runs",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "order",
                        "name": "Landing Order",
                        "state": "done",
                        "finished": "2026-12-28T06:04:22Z"
                      },
                      {
                        "id": "waits",
                        "name": "What waits on a unit",
                        "state": "done",
                        "finished": "2026-12-28T06:04:48Z"
                      },
                      {
                        "id": "landed-runs",
                        "name": "The landed runs",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      },
                      {
                        "id": "clock",
                        "name": "The runs on one clock",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      },
                      {
                        "id": "flow",
                        "name": "The units filed and landed",
                        "state": "done",
                        "finished": "2026-12-28T06:10:11Z"
                      }
                    ],
                    "ref": "plan.md#s8-landing-order-and-run-record",
                    "started": "2026-12-28T05:54:57Z",
                    "finished": "2026-12-28T06:21:51Z",
                    "report": "A tracking issue's board holds, after Tests, the Tab Landing Order, and last the Tab Run record where a unit's run or filing day is recorded. Landing Order stands the units in columns, a unit one column after the furthest of its blockers among the board's units; a loop of waits ends where the walk meets a unit again, and a column it leaves empty is left out. A unit's Card has its issue, its state, how its run goes and the Tag of the unit up next, the marks of its work, and an Arrow to each unit it blocks, in one tone where the unit it goes from has landed and in another where it has not; a new Legend explains the two, and the Legend of the marks asks for an Arrow to a Verdict being written of an accent Arrow alone. A unit's entry of the inspector gains what waits on it: how many units and how far, the units round it on tracks by their longest chain of waits, the same as a list with each unit's state, and a caption where the waits form a loop; a unit recorded in progress or partially built stands there as at work. Run record holds the landed runs side by side, the units' own under this issue and those of a unit that is itself a tracking issue under that unit, each group in the order its runs merged; every run on one clock; and the units filed and landed day by day, a unit that is dropped, deferred or left for later counted and left out, the caption of the figure's end naming the board's date or the last day recorded. An issue stands once among the runs, a unit of the board first. A review left running on a run that landed or merged reads as one with no verdict. The inspector gains an entry for each run of a unit's own unit that the Tab draws and for each day of the figure; a unit's entry gains its run as its board records it. All of it is drawn by the modules that the work boards draw from, whose five expected documents are unchanged. The five expected documents of the tracking issues' boards were written anew and each of the sixteen compared with the one at the baseline: 29,379 keys stood, 48,188 stand, none lost and no field of one changed; they hold 13.99 MB. One of the sixteen boards records a unit's run or filing day and has Run record; the cases of the fixture boards that the plan names for the others stand once those boards are filled. The type check passes; 1,413 tests, 1,411 passing and 2 skipped by design. Each of the 15 new cases, the 3 cases other files gained and each case that changed was seen failing once with a planted change, on a scratch copy: 33 changes. The gating case on Legends goes over fourteen displays, Landing Order on the five boards of a tracking issue. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S9",
                    "name": "The Context",
                    "state": "done",
                    "rows": [
                      "context",
                      "tests"
                    ],
                    "brief": "The roadmap, the follow-ups, the trail, the documents and the notes at the board's foot",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "roadmap",
                        "name": "The roadmap",
                        "state": "done",
                        "finished": "2026-12-28T06:26:28Z"
                      },
                      {
                        "id": "follow-ups",
                        "name": "Follow-ups and related issues",
                        "state": "done",
                        "finished": "2026-12-28T06:26:59Z"
                      },
                      {
                        "id": "trail",
                        "name": "The trail",
                        "state": "done",
                        "finished": "2026-12-28T06:27:37Z"
                      },
                      {
                        "id": "documents",
                        "name": "Plans and documents",
                        "state": "done",
                        "finished": "2026-12-28T06:27:50Z"
                      },
                      {
                        "id": "notes",
                        "name": "Notes",
                        "state": "done",
                        "finished": "2026-12-28T06:27:55Z"
                      }
                    ],
                    "ref": "plan.md#s9-the-context",
                    "started": "2026-12-28T06:21:51Z",
                    "finished": "2026-12-28T06:36:50Z",
                    "report": "Every board holds the Context, a Panel, as the first part of its footer, before the two parts that stood. Its Cards stand in a grid of three columns: on a tracking issue's board whose roadmap names its issue, the roadmap item that the board is, with its place among the items; the roadmap; the follow-ups and related issues; the trail; the plans and documents; and the notes, where the data has one. The roadmap's Card holds, by the first that fits, a tracking issue's units, each with its number, its issue and name, its state, how its run goes and the Tag of the unit up next, and below it what holds it back and what is read of it; the items of the roadmap an issue's data holds, the board's own marked with its section; for an issue with a parent, a sentence that names the parent and the repository work board; and for any other, one that names both of the repository's boards. An item's state is read in either case of letters. A follow-up stands by its issue, else by its name as not filed, else by its place, one named twice once. The trail holds the milestones and the trail's lines in one list in the order of their moments, an event with no day first, a day alone before an instant of that day, and at one moment the milestones first; a line that says a run did not run is left out and not counted. The documents stand in the data's order, then the repository work board, which opens by the key of the data file beside its page, the repository state board, which opens by its file, and each system whose name opens something; where the data's links name none for a board, or one that leads out of the repository, its words open nothing. The notes stand under their names, in the order of the names. The Context ends with the Legends of what its Cards drew, and no line of it chooses anything. The sixteen expected documents were written anew and each compared with the one at the baseline: 29,379 keys stood, 50,124 stand, none lost and no field of one changed; they hold 14.52 MB. The five documents of the work boards are unchanged. The type check passes; 1,425 tests, 1,423 passing and 2 skipped by design. Each of the 12 new cases and each case that changed was seen failing once with a planted change, on a scratch copy: 22 changes. Two of the new cases are the kind's: that its displays are handed what it derived once, and that every key stays its own on boards whose Rows, units, stages, options, modules, notes, folders, dumps and interfaces are named by the fixed words of the keys. The gating case on Legends goes over fifteen displays, the Context on all sixteen boards, and the gating case on the inspector walks the footer too. The kind makes a board of 104 of the 105 data files at hand, the one it refuses being the one refused at the baseline. Nothing was run on Windows, and no browser was used."
                  },
                  {
                    "id": "S10",
                    "name": "The fixture boards",
                    "state": "done",
                    "rows": [
                      "expected-documents",
                      "tests"
                    ],
                    "brief": "Two more fixture boards, the made-up ones filled for the new Tabs, and every expected document read through",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "additions",
                        "name": "The made-up boards filled",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "two-boards",
                        "name": "The two further boards",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "index",
                        "name": "The index",
                        "state": "done",
                        "finished": "2026-12-28T06:43:54Z"
                      },
                      {
                        "id": "expected",
                        "name": "The expected documents",
                        "state": "done",
                        "finished": "2026-12-28T06:44:25Z"
                      },
                      {
                        "id": "reading",
                        "name": "Read through",
                        "state": "done",
                        "finished": "2026-12-28T06:46:15Z"
                      },
                      {
                        "id": "held",
                        "name": "Held by the tests",
                        "state": "done",
                        "finished": "2026-12-28T07:16:40Z"
                      }
                    ],
                    "ref": "plan.md#s10-the-fixture-boards",
                    "started": "2026-12-28T06:36:50Z",
                    "finished": "2026-12-28T07:19:00Z",
                    "report": "Eighteen fixture boards of the issue board's kind stand, and twenty-three expected documents with the five of the work boards; the kind's code did not change for them. The data of nine made-up boards gained the values the other Tabs draw, and two boards are new: a tracking issue at its own Document step with four of its five units landed, and an issue that has landed whose record leaves out here and there what other boards say. Each of the eleven data files was written by a script from the block the plan gives and has the bytes and the SHA-256 the plan states; the kind as it stood at the baseline draws the nine boards as before, but for the elements that name the parent of two of them. The fixture boards' index holds the nine new revisions and the two repositories at its end, 13,764 bytes. The expected documents were written anew: eleven changed or new, twelve unchanged, a second run changing no byte; the sixteen that stood keep every key of the baseline, 29,379 keys of 54,720 now, none lost and no field of one changed; the eighteen hold 17.07 MB with 59,515 elements, the largest 3.20 MB. Each document was read through as text, as an outline of its elements, Tab by Tab: the two new boards line by line, the others by every line that no board read before holds, and of the two largest copied boards the lines the kind words itself; nothing was found to correct. No browser was used, so no document was read as a drawn page. The gating file holds 18 boards, the eight new tables of states, the Legends over the eighteen, the Tabs and sub-Tabs of each board with the Context first in its footer, and the seventeen cases of real data at their elements on the two new boards. The deterministic file holds each board's document byte for byte and the keys of the other Tabs when lists grow, a class first runs, a stage ends and a unit lands. The nonfunctional file damages two more small boards that hold every new field once, 416 places, and makes three large boards inside the stated time: 1,000 test classes with 40 stages by 200 Rows in 2.3 s, the lines of 5,000 folders in 1.5 s, 100 units in one chain in 1.3 s. The end-to-end case draws a tracking issue's board and finds Landing Order and Run record on the page. The type check passes; 1,435 tests, 1,433 passing and 2 skipped by design, in 110 s, of which the case on damaged data takes 77 s where it took about 30 s before the other Tabs were drawn. Each new case and each case that changed was seen failing once on a scratch copy: 17 changes of the code, the index or a limit and 18 values of the data put right. The three slower readings that the plan expects to be seen by their time were not: at these sizes the times are the same with and without them. Nothing was run on Windows."
                  },
                  {
                    "id": "S11",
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
                        "finished": "2026-12-28T07:19:23Z"
                      },
                      {
                        "id": "changelog",
                        "name": "The CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-28T07:19:39Z"
                      },
                      {
                        "id": "contract",
                        "name": "The contract's README and the guide for contributors",
                        "state": "done",
                        "finished": "2026-12-28T07:19:59Z"
                      },
                      {
                        "id": "records",
                        "name": "Notes in the earlier records",
                        "state": "done",
                        "finished": "2026-12-28T07:20:49Z"
                      }
                    ],
                    "ref": "plan.md#s11-the-documents",
                    "started": "2026-12-28T07:19:00Z",
                    "finished": "2026-12-28T07:23:48Z",
                    "report": "What the change adds is said where a reader looks for it, with the plan's texts. The README's table of modules says that the issue board is built all but its Tab Source; its section on the issue board names every Tab, the Context and the inspector, and its example, run once as written, prints the seven Tabs of a tracking issue's board. The CHANGELOG's bullet of the issue board no longer says that its other Tabs are planned, and a new bullet under Added names the other Tabs, the Context, the two further fixture boards and the nine more forms of selection key. The contract's README names those nine forms in its paragraph on selection keys, and the guide for contributors says which test holds which folder may import from which. The records of five earlier units carry their twenty notes, dated 2026-12-28, by additions alone: the contract, the elements, the work board, the org work board and the issue board's core. The opening comment of the kind's module names the Tabs it draws and says that the Tab Source is not among them. No case was added or changed: the type check passes, 1,435 tests with 1,433 passing and 2 skipped by design, and the 23 expected documents are unchanged; the sixteen that stood at the baseline keep every key. Nothing was run on Windows."
                  },
                  {
                    "id": "S12",
                    "name": "The checks",
                    "state": "done",
                    "rows": [],
                    "brief": "The whole change shown to hold",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean-copy",
                        "name": "A clean copy",
                        "state": "done",
                        "finished": "2026-12-28T07:31:05Z"
                      },
                      {
                        "id": "planted",
                        "name": "Each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "data-files",
                        "name": "The boards at hand",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "coverage",
                        "name": "The code that only real boards reached",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      },
                      {
                        "id": "sizes",
                        "name": "Sizes and times",
                        "state": "done",
                        "finished": "2026-12-28T08:38:22Z"
                      }
                    ],
                    "ref": "plan.md#s12-the-checks",
                    "started": "2026-12-28T07:23:48Z",
                    "finished": "2026-12-28T08:40:32Z",
                    "report": "The whole change was checked once more as it stands. From a clean copy the packages install from the lock file, the type check passes and all 1,435 tests run, 1,433 passing and 2 skipped by design, in 108 to 112 s where the baseline's 1,234 took 54 s; the writer says unchanged for all 23 expected documents on two writings, and no key of the baseline's sixteen documents is lost. Planted changes: the 359 changes of the earlier stages were planted once more in the finished tree; 352 still apply and each still makes its case fail, and the boards whose documents fail match the plan's for 85 of 113 rows, the 28 others listed in the record. What was missing was planted: a kind's module importing from what the runs share, a list of the argument sorted in place for each of seven shared modules, six looks of the Legends, a word of each setting a work board hands on, and six changes the plan names for three cases. Four cases on steadiness could not fail with a list sorted in place, since their frozen lists held one entry; they now hand in lists of two and fail with it. The boards at hand: the kind makes a valid document of 110 of 112 data files; the two refused are refused at the baseline too, and none is lost. The skill's template is unchanged since the commit the displays were ported from. The code only real boards reach: no block of the kind that landed is run by the twelve real files and not by the eighteen fixture boards; fifteen blocks of the new modules are, each held by a component case seen failing with the block changed; the other files at hand run 113 blocks more, of which three are held by no case. Sizes and times: the eighteen documents hold 17.07 MB where sixteen held 8.06 MB; gating takes 25.7 s (17.1 s before), nonfunctional 84.4 s (36.2 s), of which the case on damaged data 76.8 s (32.8 s). Left open: the three changes the plan expects to be seen by a case's time are not seen by it, so those cases are shown able to fail by their limit alone; the three blocks no case holds; nothing was run on Windows, and no document was read in a browser.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-28T19:20:28Z",
                "ended": "2026-12-28T20:09:47Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-28T19:20:28Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-28",
                    "at": "2026-12-28T20:09:47Z",
                    "findings": {
                      "documentation": 0,
                      "test": 6,
                      "code": 5
                    },
                    "severity": {
                      "minor": 5,
                      "other": 6
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Of 1,436 tests 1,434 pass, and two are skipped by design. Changes requested, with five findings in the code and six in the tests. In the code: a phase of the trail called by a name that every object answers to, such as `constructor`, makes the kind throw; two new classes of one name in an ABI dump, and one folder at two places of the record, each give a document that breaks the rule on keys; a kind of file by such a name is worded as a function; and a dump with no path can share its keys with another. In the tests: the folders' case misses four ways to break its rules; a system with no name, the words of the readers' problems and eight smaller rules are held by no value written by hand; two fields of a unit's review are missing from the damaged data; and no expected document was read in a browser, as the guide for contributors asks before the commit. The plan was revised and ten of the eleven were fixed. The reading in a browser waits until before the first release, and the guide says so now."
                  }
                ]
              },
              {
                "since": "2026-12-28T23:38:46Z",
                "ended": "2026-12-29T00:23:48Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-28T23:38:46Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-29",
                    "at": "2026-12-29T00:23:48Z",
                    "findings": {
                      "documentation": 0,
                      "test": 3,
                      "code": 0
                    },
                    "severity": {
                      "minor": 3,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "note": "All eleven findings of Quality Review 1 are closed, and the code has none left. Changes requested, with three minor findings in the tests. The line on a dump's new classes is held for two of its six kinds; the gating case on Legends leaves the Timeline Tab out, and neither the plan nor the record said so; and the folders' case passes three forms of a name given on. The first and the third were closed on the spot by data, words and a pattern of the tests. The second is recorded as a deviation and a known gap, with the component cases that hold that Tab's Legends. No line of code and no expected document changed."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-28T20:09:47Z",
                "ended": "2026-12-28T23:38:46Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-28T23:33:42Z",
                  "note": "2 of 3 stages done"
                },
                "detail": "The boards now read what the data names twice, what it does not name, and a name that every object answers to. A phase of the trail and a kind of file are looked up in their table only where the table holds the name, so `constructor` stands by its own word. An issue the roadmap names twice is one item, in the roadmap's lines and in the count of the board's own item. A new type named twice is said once, and the figure of the classes stays as the data counts it. A folder stands once over the whole record, whatever folder holds it. A dump with no path is known by its place: its interfaces are chosen by `seam:at/<n>/<name>` and have their entries at `about/seam-at/<n>/<name>`, and `contract/README.md` names that form. A move that names no other dump says how many classes moved and which way. Five modules of `src/boards/plan-board/` change for it, and eighteen test files gain assertions in cases that stand: none is added, renamed or taken away, and the folders' gating case now reads files at any depth and finds a name given on in a list of exports, as a default or as a constant. Measured: the type check passes; 1,436 cases, 1,434 passing and 2 skipped by design, in 149 to 160 s in the working tree and in a clean copy; all 23 expected documents `unchanged`, byte for byte. The case on damaged data damages 1,115 places in 13 ways and gives each of 130 lists one entry a second time, 14,625 documents, in 112 s. Each of the 45 planted changes of this work made its case fail, and of the 397 changes the record holds for the first nine stages 390 apply and each makes its case fail. Not run: anything on Windows, and no browser.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "id": "re-pass",
                      "name": "Plan re-pass for Quality Review 1's findings",
                      "state": "done",
                      "finished": "2026-12-28T21:33:24Z",
                      "report": "The plan is revised for the first review's findings: a table is read by a name of the data only where it holds that name, a name or a path that the data gives twice is taken once, a dump with no path has a key of its own form, and each rule the review found unheld has an assertion; the reading of the expected documents in a browser waits until before the package's first release at the latest, as the guide for contributors now allows where no browser is at hand. The fixes are being built."
                    },
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 1's findings",
                      "state": "done",
                      "started": "2026-12-28T21:33:24Z",
                      "finished": "2026-12-28T23:33:42Z",
                      "report": "The boards now read what the data names twice, what it does not name, and a name that every object answers to. A phase of the trail and a kind of file are looked up in their table only where the table holds the name, so `constructor` stands by its own word. An issue the roadmap names twice is one item, in the roadmap's lines and in the count of the board's own item. A new type named twice is said once, and the figure of the classes stays as the data counts it. A folder stands once over the whole record, whatever folder holds it. A dump with no path is known by its place: its interfaces are chosen by `seam:at/<n>/<name>` and have their entries at `about/seam-at/<n>/<name>`, and `contract/README.md` names that form. A move that names no other dump says how many classes moved and which way. Five modules of `src/boards/plan-board/` change for it, and eighteen test files gain assertions in cases that stand: none is added, renamed or taken away, and the folders' gating case now reads files at any depth and finds a name given on in a list of exports, as a default or as a constant. Measured: the type check passes; 1,436 cases, 1,434 passing and 2 skipped by design, in 149 to 160 s in the working tree and in a clean copy; all 23 expected documents `unchanged`, byte for byte. The case on damaged data damages 1,115 places in 13 ways and gives each of 130 lists one entry a second time, 14,625 documents, in 112 s. Each of the 45 planted changes of this work made its case fail, and of the 397 changes the record holds for the first nine stages 390 apply and each makes its case fail. Not run: anything on Windows, and no browser."
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 2",
                      "state": "todo"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-28",
                    "at": "2026-12-28T20:09:47Z",
                    "findings": {
                      "documentation": 0,
                      "test": 6,
                      "code": 5
                    },
                    "severity": {
                      "minor": 5,
                      "other": 6
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Of 1,436 tests 1,434 pass, and two are skipped by design. Changes requested, with five findings in the code and six in the tests. In the code: a phase of the trail called by a name that every object answers to, such as `constructor`, makes the kind throw; two new classes of one name in an ABI dump, and one folder at two places of the record, each give a document that breaks the rule on keys; a kind of file by such a name is worded as a function; and a dump with no path can share its keys with another. In the tests: the folders' case misses four ways to break its rules; a system with no name, the words of the readers' problems and eight smaller rules are held by no value written by hand; two fields of a unit's review are missing from the damaged data; and no expected document was read in a browser, as the guide for contributors asks before the commit. The plan was revised and ten of the eleven were fixed. The reading in a browser waits until before the first release, and the guide says so now."
                  }
                ]
              },
              {
                "since": "2026-12-29T00:23:48Z",
                "ended": "2026-12-29T00:42:02Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-29T00:34:53Z",
                  "note": "1 of 1 stage done"
                },
                "detail": "Three points of the tests are closed, with no line of code and no expected document changed. The case on a changed dump's new classes now hands in all six kinds twice, out of the order they are said in, each once as one and once as several, beside a kind the table does not hold, with both sentences written out by hand: each of the table's 18 strings changed one at a time, and three pairs of its rows in each other's place, makes the case fail. The folders' case on a name given on now also finds one given on by let or var, the first of several names of one statement, and a member of an imported namespace; a line of each form stands in the case's own list, each form planted alone in a file of what the runs share makes the case fail, and with the pattern read back the case fails on its own list. The gating case on the Legends stands as it was, and the record now says that it leaves the Tab Timeline out beside Run record. No case is added. Measured in the working tree: the type check passes; 1,436 cases, 1,434 passing and 2 skipped by design, in 136 s; the writer says unchanged for all 23 expected documents. Nothing was run on Windows and no document was read in a browser.",
                "remediation": {
                  "pass": 2,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 2's findings",
                      "state": "done",
                      "finished": "2026-12-29T00:34:53Z",
                      "report": "Three points of the tests are closed, with no line of code and no expected document changed. The case on a changed dump's new classes now hands in all six kinds twice, out of the order they are said in, each once as one and once as several, beside a kind the table does not hold, with both sentences written out by hand: each of the table's 18 strings changed one at a time, and three pairs of its rows in each other's place, makes the case fail. The folders' case on a name given on now also finds one given on by let or var, the first of several names of one statement, and a member of an imported namespace; a line of each form stands in the case's own list, each form planted alone in a file of what the runs share makes the case fail, and with the pattern read back the case fails on its own list. The gating case on the Legends stands as it was, and the record now says that it leaves the Tab Timeline out beside Run record. No case is added. Measured in the working tree: the type check passes; 1,436 cases, 1,434 passing and 2 skipped by design, in 136 s; the writer says unchanged for all 23 expected documents. Nothing was run on Windows and no document was read in a browser."
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-29",
                    "at": "2026-12-29T00:23:48Z",
                    "findings": {
                      "documentation": 0,
                      "test": 3,
                      "code": 0
                    },
                    "severity": {
                      "minor": 3,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "note": "All eleven findings of Quality Review 1 are closed, and the code has none left. Changes requested, with three minor findings in the tests. The line on a dump's new classes is held for two of its six kinds; the gating case on Legends leaves the Timeline Tab out, and neither the plan nor the record said so; and the folders' case passes three forms of a name given on. The first and the third were closed on the spot by data, words and a pattern of the tests. The second is recorded as a deviation and a known gap, with the component cases that hold that Tab's Legends. No line of code and no expected document changed."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "data-read": "The fields the kind reads past",
            "decisions-tab": "The Decisions Tab",
            "as-built-tab": "The As built Tab and its sub-Tabs",
            "tests-tab": "The Tests Tab",
            "context": "The Context",
            "landing-order-tab": "A tracking board's Landing Order Tab",
            "units-runs-tab": "The Tab of a tracking board's units' runs",
            "shared-parts": "What moves up from the boards of runs",
            "expected-documents": "The expected documents grow by the new Tabs",
            "tests": "The tests of the new displays",
            "documents": "The README and the CHANGELOG"
          }
        },
        "tests": {
          "updated": "2026-12-29T00:23:48Z",
          "added": [
            {
              "class": "folders.test.js",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/folders.test.js",
              "tests": 4,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "run-record.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/run-record.test.js",
              "tests": 3,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "landed-runs.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/landed-runs.test.js",
              "tests": 6,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "waits.test.js (component, boards)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/waits.test.js",
              "tests": 5,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "run-entries.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/run-entries.test.js",
              "tests": 4,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "items.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/items.test.js",
              "tests": 4,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "run-record.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/run-record.test.js",
              "tests": 2,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "run.test.js (deterministic, boards)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/run.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "landed-runs.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/landed-runs.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "clock.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/clock.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "flow.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/flow.test.js",
              "tests": 2,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "waits.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/waits.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "run-entries.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/run-entries.test.js",
              "tests": 1,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read-impact.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read-impact.test.js",
              "tests": 3,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read-classes.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read-classes.test.js",
              "tests": 3,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 3,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read-footprint.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read-footprint.test.js",
              "tests": 2,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 2,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "impact.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/impact.test.js",
              "tests": 8,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "classes.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/classes.test.js",
              "tests": 8,
              "rows": [
                "tests-tab",
                "tests"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "footprint.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/footprint.test.js",
              "tests": 10,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "entry-parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/entry-parts.test.js",
              "tests": 4,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "row-entry.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/row-entry.test.js",
              "tests": 7,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "tests-tab",
                "landing-order-tab",
                "units-runs-tab"
              ],
              "stage": "S8",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "decisions-tab.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/decisions-tab.test.js",
              "tests": 4,
              "rows": [
                "decisions-tab",
                "tests"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "as-built-tab.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/as-built-tab.test.js",
              "tests": 1,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "final-state.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/final-state.test.js",
              "tests": 11,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "who.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/who.test.js",
              "tests": 5,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "consequences.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/consequences.test.js",
              "tests": 6,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S5",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "dumps.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/dumps.test.js",
              "tests": 11,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 11,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "how-built.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/how-built.test.js",
              "tests": 7,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "folders.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/folders.test.js",
              "tests": 7,
              "rows": [
                "as-built-tab",
                "tests"
              ],
              "stage": "S6",
              "result": {
                "state": "passed",
                "passed": 7,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "tests-tab.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/tests-tab.test.js",
              "tests": 9,
              "rows": [
                "tests-tab",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "landing-order.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/landing-order.test.js",
              "tests": 6,
              "rows": [
                "landing-order-tab",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 6,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "record-tab.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/record-tab.test.js",
              "tests": 10,
              "rows": [
                "units-runs-tab",
                "tests"
              ],
              "stage": "S8",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "context.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/context.test.js",
              "tests": 9,
              "rows": [
                "context",
                "tests"
              ],
              "stage": "S9",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            }
          ],
          "amended": [
            {
              "class": "run.test.js (component, boards)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/run.test.js",
              "tests": 8,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "clock.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/clock.test.js",
              "tests": 14,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "flow.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/flow.test.js",
              "tests": 16,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 16,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read.test.js (component, boards/runs)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/read.test.js",
              "tests": 17,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 17,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "states.test.js (component, boards/runs)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/states.test.js",
              "tests": 8,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "inspector.test.js (component, boards/runs)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/inspector.test.js",
              "tests": 25,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 25,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "waits.test.js (component, boards/runs)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/runs/waits.test.js",
              "tests": 12,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 12,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "record.test.js (component, boards/work-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/record.test.js",
              "tests": 8,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "runs.test.js (component, boards/work-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
              "tests": 4,
              "rows": [
                "shared-parts",
                "tests"
              ],
              "stage": "S1",
              "result": {
                "state": "passed",
                "passed": 4,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "reading.test.js (component)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/reading.test.js",
              "tests": 28,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 28,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "reading.test.js (deterministic)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/reading.test.js",
              "tests": 9,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "standing.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/standing.test.js",
              "tests": 21,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 21,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read.test.js",
              "tests": 18,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 18,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "read-run.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/read-run.test.js",
              "tests": 8,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S2",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "history.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/history.test.js",
              "tests": 9,
              "rows": [
                "data-read",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 9,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "states.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/states.test.js",
              "tests": 8,
              "rows": [
                "as-built-tab",
                "tests-tab",
                "tests"
              ],
              "stage": "S3",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "references.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/references.test.js",
              "tests": 10,
              "rows": [
                "as-built-tab",
                "tests-tab",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "legends.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/legends.test.js",
              "tests": 14,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "tests-tab",
                "landing-order-tab",
                "units-runs-tab"
              ],
              "stage": "S8",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "design.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/design.test.js",
              "tests": 15,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests"
              ],
              "stage": "S4",
              "result": {
                "state": "passed",
                "passed": 15,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "row-parts.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/row-parts.test.js",
              "tests": 14,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "context"
              ],
              "stage": "S9",
              "result": {
                "state": "passed",
                "passed": 14,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "inspector.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/inspector.test.js",
              "tests": 5,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "tests-tab",
                "landing-order-tab",
                "units-runs-tab"
              ],
              "stage": "S8",
              "result": {
                "state": "passed",
                "passed": 5,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "kind.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/kind.test.js",
              "tests": 8,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "tests-tab",
                "landing-order-tab",
                "units-runs-tab",
                "context"
              ],
              "stage": "S9",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "kind.test.js (gating, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "gating",
              "path": "dashboards-js/test/gating/boards/plan-board/kind.test.js",
              "tests": 10,
              "rows": [
                "decisions-tab",
                "as-built-tab",
                "tests",
                "tests-tab",
                "landing-order-tab",
                "units-runs-tab",
                "context",
                "expected-documents"
              ],
              "stage": "S10",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "tiles.test.js (component, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/tiles.test.js",
              "tests": 10,
              "rows": [
                "landing-order-tab",
                "units-runs-tab",
                "tests"
              ],
              "stage": "S8",
              "result": {
                "state": "passed",
                "passed": 10,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "kind.test.js (deterministic, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "deterministic",
              "path": "dashboards-js/test/deterministic/boards/plan-board/kind.test.js",
              "tests": 38,
              "rows": [
                "expected-documents",
                "tests"
              ],
              "stage": "S10",
              "result": {
                "state": "passed",
                "passed": 38,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "kind.test.js (nonfunctional, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "nonfunctional",
              "path": "dashboards-js/test/nonfunctional/boards/plan-board/kind.test.js",
              "tests": 8,
              "rows": [
                "expected-documents",
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 8,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "kind.test.js (e2e, boards/plan-board)",
              "module": "dashboards-js",
              "testSet": "e2e",
              "path": "dashboards-js/test/e2e/boards/plan-board/kind.test.js",
              "tests": 1,
              "rows": [
                "expected-documents",
                "tests"
              ],
              "stage": "S10",
              "result": {
                "state": "passed",
                "passed": 1,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            },
            {
              "class": "timeline.test.js",
              "module": "dashboards-js",
              "testSet": "component",
              "path": "dashboards-js/test/component/boards/plan-board/timeline.test.js",
              "tests": 22,
              "rows": [
                "tests"
              ],
              "stage": "S12",
              "result": {
                "state": "passed",
                "passed": 22,
                "failed": 0,
                "skipped": 0,
                "pass": 2,
                "at": "2026-12-29T00:23:48Z"
              }
            }
          ],
          "relevant": [],
          "base": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84",
          "other": {
            "byModule": {
              "dashboards-js": {
                "gating": {
                  "classes": 30,
                  "tests": 166
                },
                "component": {
                  "classes": 70,
                  "tests": 622
                },
                "integration": {
                  "classes": 3,
                  "tests": 17
                },
                "deterministic": {
                  "classes": 29,
                  "tests": 54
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
            "data-read": "The fields the kind reads past",
            "decisions-tab": "The Decisions Tab",
            "as-built-tab": "The As built Tab and its sub-Tabs",
            "tests-tab": "The Tests Tab",
            "context": "The Context",
            "landing-order-tab": "A tracking board's Landing Order Tab",
            "units-runs-tab": "The Tab of a tracking board's units' runs",
            "shared-parts": "What moves up from the boards of runs",
            "expected-documents": "The expected documents grow by the new Tabs",
            "tests": "The tests of the new displays"
          }
        },
        "run": {
          "visits": [
            {
              "step": "interview",
              "label": "Interview",
              "family": "planning",
              "shade": 33,
              "from": "2026-12-27T22:24:17Z",
              "to": "2026-12-27T23:13:14Z",
              "ms": 2937000
            },
            {
              "step": "research",
              "label": "Research",
              "family": "planning",
              "shade": 67,
              "from": "2026-12-27T23:27:50Z",
              "to": "2026-12-27T23:53:25Z",
              "ms": 1535000
            },
            {
              "step": "plan",
              "label": "Plan",
              "family": "planning",
              "shade": 100,
              "from": "2026-12-27T23:53:25Z",
              "to": "2026-12-28T02:12:01Z",
              "ms": 8316000
            },
            {
              "step": "branch",
              "label": "Branch",
              "family": "build",
              "shade": 0,
              "from": "2026-12-28T02:12:01Z",
              "to": "2026-12-28T02:12:14Z",
              "ms": 13000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 1",
              "family": "build",
              "shade": 100,
              "from": "2026-12-28T02:12:14Z",
              "to": "2026-12-28T08:46:40Z",
              "ms": 23666000
            },
            {
              "step": "implementation",
              "label": "Implementation · visit 2",
              "family": "build",
              "shade": 100,
              "from": "2026-12-28T16:59:39Z",
              "to": "2026-12-28T19:20:28Z",
              "ms": 8449000
            },
            {
              "step": "qa",
              "label": "Quality Review 1",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-28T19:20:28Z",
              "to": "2026-12-28T20:09:47Z",
              "ms": 2959000
            },
            {
              "step": "remediation",
              "label": "Resolution",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-28T20:09:47Z",
              "to": "2026-12-28T23:38:46Z",
              "ms": 12539000
            },
            {
              "step": "qa",
              "label": "Quality Review 2",
              "family": "checking",
              "shade": 0,
              "from": "2026-12-28T23:38:46Z",
              "to": "2026-12-29T00:23:48Z",
              "ms": 2702000
            },
            {
              "step": "remediation",
              "label": "Correction of Quality Review 2",
              "family": "checking",
              "shade": 100,
              "from": "2026-12-29T00:23:48Z",
              "to": "2026-12-29T00:42:02Z",
              "ms": 1094000
            }
          ],
          "activeMs": 64210000,
          "untimed": 1,
          "rows": 14,
          "asBuilt": {
            "amended": 7,
            "as-planned": 3,
            "deviated": 1,
            "pending": 3
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "at": "2026-12-28T20:09:47Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 5
              },
              "route": "re-plan-then-remediation"
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "at": "2026-12-29T00:23:48Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 0
              },
              "route": "on-the-spot"
            }
          ],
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
        "basis": "as-built",
        "summary": "The third kind of board as built: the data of an issue's board, a tracking issue's and a roadmap's read, checked and turned into its elements, registered in `boardKinds` after the two work boards, with sixteen fixture boards and their expected documents in the contract. What the three kinds draw alike stands in the folder any board uses, the five earlier expected documents keeping every byte. #11 adds the remaining Tabs to it, and the Kotlin code of #20 and #21 is held to its documents and to the build where it departs from the plan. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "10-js-plan-board-core/consequences.md",
        "link": "10-js-plan-board-core/consequences.md#1-published-artifacts",
        "changes": [
          {
            "what": "#20 and #21 are held to the build where it departs from the plan: what some data makes, where a run stands, how its reviews are numbered, and what a unit and a merge are called.",
            "why": "The plan leaves these unsaid or says them too narrowly, and the build settled each.",
            "when": "Document step: reconciling the consequences",
            "ref": "10-js-plan-board-core/consequences.md#4-sibling-units"
          },
          {
            "what": "The work outside a tracking board that a unit waits for became a neighbouring issue, #55, and a known gap: the kind reads past one form of it and refuses the other.",
            "why": "The skill's data gives both forms from a later commit than the one this kind was ported from.",
            "when": "Document step: reconciling the consequences",
            "ref": "10-js-plan-board-core/consequences.md#5-neighbouring-issues"
          },
          {
            "what": "Two follow-ups are met: both runs of continuous integration passed on Linux and on Windows before the merge, and the state boards show the third kind and the shared code under `src/boards/`.",
            "why": "Both were still to come when the consequences were reconciled.",
            "when": "#10 landing",
            "ref": "10-js-plan-board-core/consequences.md#6-follow-ups-this-unit-leaves"
          }
        ]
      },
      {
        "unit": "js-plan-board-tabs",
        "basis": "plan",
        "summary": "The rest of the third kind of board, planned: Decisions, As built with its sub-Tabs, Tests, a tracking board's Landing Order and Run record, and the Context, so that only the Source Tab stays with the HTML board alone. What a tracking board's runs draw alike with the work boards moves to the folder any board uses, those boards' five documents keeping every byte. The contract gains two fixture boards, and the Kotlin code of #20 and #21 is held to eighteen documents. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "11-js-plan-board-tabs/consequences.md",
        "link": "11-js-plan-board-tabs/consequences.md#1-published-artifacts"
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
      },
      {
        "unit": "js-plan-board-core",
        "when": "#10 landing",
        "none": true,
        "why": "#10 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "10-js-plan-board-core/consequences.md#4-sibling-units"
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
