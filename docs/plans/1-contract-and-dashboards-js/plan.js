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
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-20T01:34:57Z",
    "updated": "2026-12-20T23:06:42Z",
    "detail": "2 of 10 units landed; #6 in progress; #7 up next.",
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
      "js-elements.built"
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
    "next": "js-preview",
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
              "hash": "215b084f1a11"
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
              "hash": "6f81952fef56"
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
              "hash": "215b084f1a11"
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
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "landed",
        "summary": "#5 landed through PR #38 as 405e6ac."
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
          "landed": null
        },
        "live": {
          "step": "document",
          "since": "2026-12-22T17:41:52Z",
          "updated": "2026-12-22T19:13:43Z",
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
              "date": "2026-12-22",
              "at": "2026-12-22T16:55:36Z",
              "findings": {
                "test": 10,
                "code": 4
              },
              "severity": {
                "minor": 8,
                "other": 6
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-contract-and-dashboards-js/6-js-elements/ca070e8d/tests/index.html",
              "note": "183 tests pass and none fail. Changes requested: the validation can throw while wording a problem and overflows on very wide documents, the constructors and the registry accept sparse lists, and finding problems' places slows quadratically on deep documents; ten test gaps go with them."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T17:16:15Z",
              "findings": {
                "test": 13,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-contract-and-dashboards-js/6-js-elements/949b5d33/tests/index.html",
              "note": "205 tests pass and none fail, and the four code defects of Quality Review 1 are fixed. Changes requested: a pattern test can still throw on a value of several million characters, and thirteen gaps remain in the tests of refusals and guards."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-22",
              "at": "2026-12-22T17:26:29Z",
              "findings": {
                "test": 9,
                "code": 2
              },
              "severity": {
                "minor": 8,
                "other": 3
              },
              "note": "222 tests pass and none fail. Changes requested: a very long string can end the process while its length is counted, and a very long schema name throws the wrong error, both only on inputs of millions of characters or more; nine gaps remain in the tests.",
              "report": "build/reports/tests/index.html",
              "reportCopy": "1-contract-and-dashboards-js/6-js-elements/dda89436/tests/index.html"
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-6-js-elements",
          "event": {
            "name": "document",
            "at": "2026-12-22T19:13:43Z",
            "note": "6 of 6 stages done"
          },
          "interview": [
            {
              "text": "What does a constructor do with an argument that breaks its kind's form?",
              "options": [
                "No check at run time; validate is the only gate",
                "Throw a TypeError naming the field",
                "Return a value-or-problem object"
              ],
              "answer": "Throw a TypeError naming the field.",
              "asked": "2026-12-22T04:16:32Z",
              "answered": "2026-12-22T14:35:56Z"
            },
            {
              "text": "How is a stamp read that meets the pattern but names no instant?",
              "options": [
                "Tighten the stamp pattern to calendar-valid values",
                "A ninth rule beyond the schema",
                "Accept it as written"
              ],
              "answer": "Tighten the stamp pattern to calendar-valid values.",
              "asked": "2026-12-22T04:16:32Z",
              "answered": "2026-12-22T14:35:56Z"
            },
            {
              "text": "What does the package let a consumer import?",
              "options": [
                "One entry that re-exports everything",
                "One subpath per system",
                "Both"
              ],
              "answer": "One entry that re-exports everything.",
              "asked": "2026-12-22T04:16:32Z",
              "answered": "2026-12-22T14:35:56Z"
            }
          ],
          "asked": [
            {
              "step": "remediation",
              "text": "The third review still asks for changes: two small defects on inputs of millions of characters and nine test gaps. What should happen?",
              "options": [
                "Fix all of them and land once the tests pass",
                "Fix all of them and review once more",
                "Land as it stands and record the findings"
              ],
              "answer": "Fix all of them and land once the tests pass, with no further review.",
              "asked": "2026-12-22T17:26:29Z",
              "answered": "2026-12-22T17:37:10Z"
            }
          ],
          "stages": [
            {
              "id": "S1",
              "name": "The contract's stamp and its documents",
              "state": "done",
              "rows": [
                "stamps",
                "reading-newer",
                "unkeyed-unknown-kind",
                "reserved-names"
              ],
              "brief": "The contract's stamp refuses a time that names no instant, and twelve more invalid documents are held to their records",
              "kind": "work",
              "steps": [
                {
                  "id": "stamp",
                  "name": "the stamp's pattern and words",
                  "state": "done",
                  "finished": "2026-12-22T16:02:46Z"
                },
                {
                  "id": "stamp-docs",
                  "name": "the six invalid documents of a time that names no instant",
                  "state": "done",
                  "finished": "2026-12-22T16:03:45Z"
                },
                {
                  "id": "named-doc",
                  "name": "the invalid document of a named value that is no string",
                  "state": "done",
                  "finished": "2026-12-22T16:03:45Z"
                },
                {
                  "id": "unknown-docs",
                  "name": "the five invalid documents of an unknown kind with no usable key",
                  "state": "done",
                  "finished": "2026-12-22T16:03:45Z"
                },
                {
                  "id": "helper",
                  "name": "one reading of an entry with a kind and no key",
                  "state": "done",
                  "finished": "2026-12-22T16:04:16Z"
                },
                {
                  "id": "contract-readme",
                  "name": "the contract's README for the three",
                  "state": "done",
                  "finished": "2026-12-22T16:04:45Z"
                }
              ],
              "ref": "plan.md#s1--the-contracts-stamp-and-its-documents",
              "started": "2026-12-22T16:01:07Z",
              "finished": "2026-12-22T16:04:56Z",
              "report": "The stamp of board-elements/1 now refuses a time that names no instant, with its words in the schema and in contract/README.md. Twelve invalid documents were added with their records: six stamps, a tone that is a number, and five elements of an unknown kind with no usable key; Ajv refuses each at its record's place. The tests' helper now reads an entry whose kind is a string as an element, its key only when it is a string. The contract's tests pass."
            },
            {
              "id": "S2",
              "name": "The forms the package holds",
              "state": "done",
              "rows": [
                "writer-form",
                "validation"
              ],
              "brief": "The package holds its own copies of the contract's names, patterns and forms, with the problem and its words, each held to the schema",
              "kind": "work",
              "steps": [
                {
                  "id": "names",
                  "name": "the lists of names",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "patterns",
                  "name": "the patterns",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "forms",
                  "name": "the forms table",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "problem",
                  "name": "the problem and its builders",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "refusal",
                  "name": "the words of a refusal",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "types",
                  "name": "the typedefs",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                },
                {
                  "id": "copies-test",
                  "name": "the tests that hold the copies",
                  "state": "done",
                  "finished": "2026-12-22T16:13:20Z"
                }
              ],
              "ref": "plan.md#s2--the-forms-the-package-holds",
              "started": "2026-12-22T16:04:56Z",
              "finished": "2026-12-22T16:13:20Z",
              "report": "The package now holds its own copies of the contract's names, patterns and forms under src/elements/, with the form of a problem, the words of a refusal and the types of a tree. Gating tests hold each copy equal to the schema, and component tests hold the problem builders, the refusal words and the patterns' accepted and refused values. The tests and the type check pass."
            },
            {
              "id": "S3",
              "name": "The constructors",
              "state": "done",
              "rows": [
                "constructors",
                "writer-form"
              ],
              "brief": "Each of the 50 constructors returns a frozen plain value in the writer's form and refuses what breaks its form",
              "kind": "work",
              "steps": [
                {
                  "id": "build",
                  "name": "the builder and its copying",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "one-element",
                  "name": "the rules within one element",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "elements",
                  "name": "the 31 elements",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "marks",
                  "name": "the 7 marks",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "actions",
                  "name": "the 7 actions",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "placements",
                  "name": "the 4 placements",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "board",
                  "name": "the top level's constructor",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                },
                {
                  "id": "ctor-tests",
                  "name": "the constructors' tests",
                  "state": "done",
                  "finished": "2026-12-22T16:18:12Z"
                }
              ],
              "ref": "plan.md#s3--the-constructors",
              "started": "2026-12-22T16:13:20Z",
              "finished": "2026-12-22T16:18:12Z",
              "report": "The 50 constructors are in place: 31 elements, 7 marks, 7 actions, 4 placements and boardElements, each a one-line wrapper of one builder that returns a frozen plain value in the writer's form, kind first with every default left out. Each refuses what breaks its form with a TypeError naming the constructor and the field, in the words of the plan's table, and refuses a break of text-or-time and bar-bounds. The component and deterministic tests and the type check pass."
            },
            {
              "id": "S4",
              "name": "The validation",
              "state": "done",
              "rows": [
                "validation",
                "reading-newer",
                "stamps",
                "unkeyed-unknown-kind",
                "tests"
              ],
              "brief": "validate reads a document as a reader of the major reads it and returns every problem in document order",
              "kind": "work",
              "steps": [
                {
                  "id": "reading",
                  "name": "the schema's refusals a reader keeps",
                  "state": "done",
                  "finished": "2026-12-22T16:27:28Z"
                },
                {
                  "id": "rules",
                  "name": "the eight rules",
                  "state": "done",
                  "finished": "2026-12-22T16:27:28Z"
                },
                {
                  "id": "order",
                  "name": "the order of problems",
                  "state": "done",
                  "finished": "2026-12-22T16:27:28Z"
                },
                {
                  "id": "validate",
                  "name": "the function",
                  "state": "done",
                  "finished": "2026-12-22T16:27:28Z"
                },
                {
                  "id": "validate-tests",
                  "name": "the validation's tests",
                  "state": "done",
                  "finished": "2026-12-22T16:27:28Z"
                }
              ],
              "ref": "plan.md#s4--the-validation",
              "started": "2026-12-22T16:18:12Z",
              "finished": "2026-12-22T16:27:28Z",
              "report": "validate(document) reads a board-elements/1 document as a reader of the major reads it, in one iterative walk: what the schema refuses that a reader refuses, by the schema's keyword at the schema's place, and the eight rules beyond the schema, ordered by place. Every valid and newer document of the contract gives no problem, every invalid one its record, the rules' problems equal the test helper's for every document, and each one-place change of a valid document gives the keyword and place Ajv gives. A header of 100,000 Chips and a chain of 100,000 Groups are read without throwing."
            },
            {
              "id": "S5",
              "name": "The registry of board kinds",
              "state": "done",
              "rows": [
                "kind-registry",
                "document-kind"
              ],
              "brief": "An immutable registry that a kind is added to, shipped empty, which finds a data document's kind by the schema it names",
              "kind": "work",
              "steps": [
                {
                  "id": "ids",
                  "name": "the board kind ids",
                  "state": "done",
                  "finished": "2026-12-22T16:29:35Z"
                },
                {
                  "id": "outcome",
                  "name": "the outcome and its builders",
                  "state": "done",
                  "finished": "2026-12-22T16:29:35Z"
                },
                {
                  "id": "registry",
                  "name": "the registry and its operations",
                  "state": "done",
                  "finished": "2026-12-22T16:29:35Z"
                },
                {
                  "id": "shipped",
                  "name": "the shipped registry",
                  "state": "done",
                  "finished": "2026-12-22T16:29:35Z"
                },
                {
                  "id": "kinds-tests",
                  "name": "the registry's tests",
                  "state": "done",
                  "finished": "2026-12-22T16:29:35Z"
                }
              ],
              "ref": "plan.md#s5--the-registry-of-board-kinds",
              "started": "2026-12-22T16:27:28Z",
              "finished": "2026-12-22T16:29:35Z",
              "report": "The registry of board kinds is a frozen plain value with no class: addBoardKind returns a new registry and leaves the first as it was, refusing with a TypeError that names the field a kind outside the three ids, a repeated id, a malformed or repeated schema name and a makeTree that is no function; boardKindById and boardKindOfDocument find a kind or answer undefined. success and failure build the two frozen outcomes, and the type check holds that the union narrows on success. The shipped registry holds no kind."
            },
            {
              "id": "S6",
              "name": "The entry point",
              "state": "done",
              "rows": [
                "constructors",
                "tests"
              ],
              "brief": "The package's one entry point re-exports the constructors, the validation and the registry, and a test holds `src/` to its own files",
              "kind": "work",
              "steps": [
                {
                  "id": "index",
                  "name": "src/index.js",
                  "state": "done",
                  "finished": "2026-12-22T16:32:10Z"
                },
                {
                  "id": "exports",
                  "name": "the manifest's exports",
                  "state": "done",
                  "finished": "2026-12-22T16:32:10Z"
                },
                {
                  "id": "guard",
                  "name": "the guard on src",
                  "state": "done",
                  "finished": "2026-12-22T16:32:10Z"
                },
                {
                  "id": "surface-test",
                  "name": "the entry point's surface and the rebuild of the valid documents",
                  "state": "done",
                  "finished": "2026-12-22T16:32:10Z"
                }
              ],
              "ref": "plan.md#s6--the-entry-point",
              "started": "2026-12-22T16:29:35Z",
              "finished": "2026-12-22T16:32:10Z",
              "report": "src/index.js is the package's one entry point and the manifest's exports names it alone: it re-exports the 50 constructors, validate, the registry's five, success, failure and ruleProblem, with the public types; a deep path is refused with ERR_PACKAGE_PATH_NOT_EXPORTED. A guard test holds src/elements/ and src/kinds/ to imports of src/ alone and to no file, clock, randomness, network or timer. Every valid document of the contract, rebuilt through the entry point's constructors, equals the document, frozen and kind first, and passes validate."
            },
            {
              "id": "S7",
              "name": "The documents",
              "state": "done",
              "rows": [
                "documents",
                "contract-ci",
                "reserved-names"
              ],
              "brief": "The README, the CHANGELOG, the contributing guide and the contract's landed record state what the unit built",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-22T16:33:29Z"
                },
                {
                  "id": "changelog",
                  "name": "CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-22T16:33:29Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-22T16:33:29Z"
                },
                {
                  "id": "landed",
                  "name": "#5's consequences.md"
                }
              ],
              "ref": "plan.md#s7--the-documents",
              "started": "2026-12-22T16:32:10Z",
              "finished": "2026-12-22T17:41:52Z",
              "report": "Every finding of the third review is fixed, with no further review. 238 tests pass and the type check is clean."
            },
            {
              "id": "S8",
              "name": "The checks",
              "state": "current",
              "rows": [],
              "brief": "From a clean copy the install, the tests that exercise the change and the type check pass, each case is seen failing once, and the scans and links are clean",
              "kind": "check",
              "steps": [
                {
                  "id": "clean-copy",
                  "name": "the install, the tests and the type check from a clean copy",
                  "state": "done",
                  "finished": "2026-12-22T16:44:21Z"
                },
                {
                  "id": "failing",
                  "name": "each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-22T16:44:21Z"
                },
                {
                  "id": "scan",
                  "name": "the commit scan and the word search",
                  "state": "done",
                  "finished": "2026-12-22T16:44:21Z"
                },
                {
                  "id": "links",
                  "name": "every link checked",
                  "state": "done",
                  "finished": "2026-12-22T16:44:21Z"
                },
                {
                  "id": "ci",
                  "name": "both runs on the pull request"
                }
              ],
              "ref": "plan.md#s8--the-checks",
              "started": "2026-12-22T17:41:52Z"
            }
          ],
          "remediation": {
            "pass": 3
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T17:41:52Z",
                "finished": "2026-12-22T17:53:28Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T17:53:28Z",
                "finished": "2026-12-22T18:12:21Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T18:12:21Z",
                "finished": "2026-12-22T18:58:55Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T18:58:55Z",
                "finished": "2026-12-22T19:00:09Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T19:00:09Z",
                "finished": "2026-12-22T19:11:26Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T19:11:26Z",
                "finished": "2026-12-22T19:13:43Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-20T23:06:42Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-20T23:06:42Z",
                "ended": "2026-12-22T04:16:32Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-22T03:48:26Z"
                },
                "detail": "Taken up; the interview runs, with two follow-ups of the landed contract added to the scope.",
                "interview": [
                  {
                    "text": "What does a constructor do with an argument that breaks its kind's form?",
                    "options": [
                      "No check at run time; validate is the only gate",
                      "Throw a TypeError naming the field",
                      "Return a value-or-problem object"
                    ],
                    "answer": "Throw a TypeError naming the field.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  },
                  {
                    "text": "How is a stamp read that meets the pattern but names no instant?",
                    "options": [
                      "Tighten the stamp pattern to calendar-valid values",
                      "A ninth rule beyond the schema",
                      "Accept it as written"
                    ],
                    "answer": "Tighten the stamp pattern to calendar-valid values.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  },
                  {
                    "text": "What does the package let a consumer import?",
                    "options": [
                      "One entry that re-exports everything",
                      "One subpath per system",
                      "Both"
                    ],
                    "answer": "One entry that re-exports everything.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-22T14:35:56Z",
                "ended": "2026-12-22T14:38:35Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-22T14:35:56Z"
                },
                "detail": "A constructor throws a TypeError naming the field on an argument that breaks its form; the stamp pattern is tightened to calendar-valid values; the package has one entry that re-exports everything.",
                "interview": [
                  {
                    "text": "What does a constructor do with an argument that breaks its kind's form?",
                    "options": [
                      "No check at run time; validate is the only gate",
                      "Throw a TypeError naming the field",
                      "Return a value-or-problem object"
                    ],
                    "answer": "Throw a TypeError naming the field.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  },
                  {
                    "text": "How is a stamp read that meets the pattern but names no instant?",
                    "options": [
                      "Tighten the stamp pattern to calendar-valid values",
                      "A ninth rule beyond the schema",
                      "Accept it as written"
                    ],
                    "answer": "Tighten the stamp pattern to calendar-valid values.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  },
                  {
                    "text": "What does the package let a consumer import?",
                    "options": [
                      "One entry that re-exports everything",
                      "One subpath per system",
                      "Both"
                    ],
                    "answer": "One entry that re-exports everything.",
                    "asked": "2026-12-22T04:16:32Z",
                    "answered": "2026-12-22T14:35:56Z"
                  }
                ]
              }
            ],
            "research": [
              {
                "since": "2026-12-22T14:38:35Z",
                "ended": "2026-12-22T15:09:25Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-22T15:00:27Z"
                },
                "detail": "Research: verifying 3 findings.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-22T14:38:35Z",
                    "research": "2026-12-22T14:40:23Z",
                    "verification": "2026-12-22T15:00:27Z",
                    "complete": "2026-12-22T15:09:25Z"
                  }
                },
                "questions": [
                  {
                    "question": "windows-reserved-names",
                    "rows": [
                      "validation"
                    ],
                    "findings": "research/windows-reserved-names.md",
                    "state": "complete",
                    "started": "2026-12-22T14:40:23Z",
                    "returned": "2026-12-22T14:58:09Z"
                  },
                  {
                    "question": "calendar-stamp-pattern",
                    "rows": [
                      "stamps"
                    ],
                    "findings": "research/calendar-stamp-pattern.md",
                    "state": "complete",
                    "started": "2026-12-22T14:40:23Z",
                    "returned": "2026-12-22T14:58:09Z"
                  },
                  {
                    "question": "value-or-problems",
                    "rows": [
                      "validation",
                      "kind-registry"
                    ],
                    "findings": "research/value-or-problems.md",
                    "state": "complete",
                    "started": "2026-12-22T14:40:23Z",
                    "returned": "2026-12-22T14:58:09Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-22T15:09:25Z",
                "ended": "2026-12-22T16:01:07Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-22T15:59:27Z"
                },
                "detail": "The consequences record the package's first source and tests, the stricter stamp and twelve new invalid documents, what binds each later unit, nine follow-ups and four known gaps, among them a key segment lpt0 that Git for Windows refuses to check out.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-22T15:09:25Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-22T15:09:25Z",
                      "finished": "2026-12-22T15:13:54Z",
                      "report": "The unit's slice holds against the contract and the package as they landed, so the design stands unchanged; Microsoft's list keeps the key rule as it is, and the stamp's pattern will state the calendar."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-22T15:13:54Z",
                      "finished": "2026-12-22T15:35:40Z",
                      "report": "The plan builds the constructors, the validation and an empty registry in eight stages, with the contract's stamp and nine new invalid documents in its first."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-22T15:35:40Z",
                      "finished": "2026-12-22T15:52:07Z",
                      "report": "Three more invalid documents complete the refusal of a stamp's month and minute and of a tone that is no string, the test of src/ takes its own path, and every planted failure is one a list catches, so the plan is accepted.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-22T15:52:07Z",
                      "finished": "2026-12-22T15:59:27Z",
                      "report": "The consequences record the package's first source and tests, the stricter stamp and twelve new invalid documents, what binds each later unit, nine follow-ups and four known gaps, among them a key segment lpt0 that Git for Windows refuses to check out."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-22T15:59:27Z",
                      "finished": "2026-12-22T16:01:07Z",
                      "report": "The plan is accepted: constructors, validation and an empty board-kind registry behind one entry point, and a stamp pattern that refuses times that name no instant."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-22T16:01:07Z",
                "ended": "2026-12-22T16:01:07Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-22T16:01:07Z"
                },
                "detail": "The plan is accepted: constructors, validation and an empty board-kind registry behind one entry point, and a stamp pattern that refuses times that name no instant.",
                "branch": "feat/issue-6-js-elements"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-22T16:01:07Z",
                "ended": "2026-12-22T16:45:05Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "step-complete",
                  "at": "2026-12-22T16:44:21Z"
                },
                "detail": "src/index.js is the package's one entry point and the manifest's exports names it alone: it re-exports the 50 constructors, validate, the registry's five, success, failure and ruleProblem, with the public types; a deep path is refused with ERR_PACKAGE_PATH_NOT_EXPORTED. A guard test holds src/elements/ and src/kinds/ to imports of src/ alone and to no file, clock, randomness, network or timer. Every valid document of the contract, rebuilt through the entry point's constructors, equals the document, frozen and kind first, and passes validate.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "The contract's stamp and its documents",
                    "state": "done",
                    "rows": [
                      "stamps",
                      "reading-newer",
                      "unkeyed-unknown-kind",
                      "reserved-names"
                    ],
                    "brief": "The contract's stamp refuses a time that names no instant, and twelve more invalid documents are held to their records",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "stamp",
                        "name": "the stamp's pattern and words",
                        "state": "done",
                        "finished": "2026-12-22T16:02:46Z"
                      },
                      {
                        "id": "stamp-docs",
                        "name": "the six invalid documents of a time that names no instant",
                        "state": "done",
                        "finished": "2026-12-22T16:03:45Z"
                      },
                      {
                        "id": "named-doc",
                        "name": "the invalid document of a named value that is no string",
                        "state": "done",
                        "finished": "2026-12-22T16:03:45Z"
                      },
                      {
                        "id": "unknown-docs",
                        "name": "the five invalid documents of an unknown kind with no usable key",
                        "state": "done",
                        "finished": "2026-12-22T16:03:45Z"
                      },
                      {
                        "id": "helper",
                        "name": "one reading of an entry with a kind and no key",
                        "state": "done",
                        "finished": "2026-12-22T16:04:16Z"
                      },
                      {
                        "id": "contract-readme",
                        "name": "the contract's README for the three",
                        "state": "done",
                        "finished": "2026-12-22T16:04:45Z"
                      }
                    ],
                    "ref": "plan.md#s1--the-contracts-stamp-and-its-documents",
                    "started": "2026-12-22T16:01:07Z",
                    "finished": "2026-12-22T16:04:56Z",
                    "report": "The stamp of board-elements/1 now refuses a time that names no instant, with its words in the schema and in contract/README.md. Twelve invalid documents were added with their records: six stamps, a tone that is a number, and five elements of an unknown kind with no usable key; Ajv refuses each at its record's place. The tests' helper now reads an entry whose kind is a string as an element, its key only when it is a string. The contract's tests pass."
                  },
                  {
                    "id": "S2",
                    "name": "The forms the package holds",
                    "state": "done",
                    "rows": [
                      "writer-form",
                      "validation"
                    ],
                    "brief": "The package holds its own copies of the contract's names, patterns and forms, with the problem and its words, each held to the schema",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "names",
                        "name": "the lists of names",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "patterns",
                        "name": "the patterns",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "forms",
                        "name": "the forms table",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "problem",
                        "name": "the problem and its builders",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "refusal",
                        "name": "the words of a refusal",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "types",
                        "name": "the typedefs",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      },
                      {
                        "id": "copies-test",
                        "name": "the tests that hold the copies",
                        "state": "done",
                        "finished": "2026-12-22T16:13:20Z"
                      }
                    ],
                    "ref": "plan.md#s2--the-forms-the-package-holds",
                    "started": "2026-12-22T16:04:56Z",
                    "finished": "2026-12-22T16:13:20Z",
                    "report": "The package now holds its own copies of the contract's names, patterns and forms under src/elements/, with the form of a problem, the words of a refusal and the types of a tree. Gating tests hold each copy equal to the schema, and component tests hold the problem builders, the refusal words and the patterns' accepted and refused values. The tests and the type check pass."
                  },
                  {
                    "id": "S3",
                    "name": "The constructors",
                    "state": "done",
                    "rows": [
                      "constructors",
                      "writer-form"
                    ],
                    "brief": "Each of the 50 constructors returns a frozen plain value in the writer's form and refuses what breaks its form",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "build",
                        "name": "the builder and its copying",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "one-element",
                        "name": "the rules within one element",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "elements",
                        "name": "the 31 elements",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "marks",
                        "name": "the 7 marks",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "actions",
                        "name": "the 7 actions",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "placements",
                        "name": "the 4 placements",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "board",
                        "name": "the top level's constructor",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      },
                      {
                        "id": "ctor-tests",
                        "name": "the constructors' tests",
                        "state": "done",
                        "finished": "2026-12-22T16:18:12Z"
                      }
                    ],
                    "ref": "plan.md#s3--the-constructors",
                    "started": "2026-12-22T16:13:20Z",
                    "finished": "2026-12-22T16:18:12Z",
                    "report": "The 50 constructors are in place: 31 elements, 7 marks, 7 actions, 4 placements and boardElements, each a one-line wrapper of one builder that returns a frozen plain value in the writer's form, kind first with every default left out. Each refuses what breaks its form with a TypeError naming the constructor and the field, in the words of the plan's table, and refuses a break of text-or-time and bar-bounds. The component and deterministic tests and the type check pass."
                  },
                  {
                    "id": "S4",
                    "name": "The validation",
                    "state": "done",
                    "rows": [
                      "validation",
                      "reading-newer",
                      "stamps",
                      "unkeyed-unknown-kind",
                      "tests"
                    ],
                    "brief": "validate reads a document as a reader of the major reads it and returns every problem in document order",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "reading",
                        "name": "the schema's refusals a reader keeps",
                        "state": "done",
                        "finished": "2026-12-22T16:27:28Z"
                      },
                      {
                        "id": "rules",
                        "name": "the eight rules",
                        "state": "done",
                        "finished": "2026-12-22T16:27:28Z"
                      },
                      {
                        "id": "order",
                        "name": "the order of problems",
                        "state": "done",
                        "finished": "2026-12-22T16:27:28Z"
                      },
                      {
                        "id": "validate",
                        "name": "the function",
                        "state": "done",
                        "finished": "2026-12-22T16:27:28Z"
                      },
                      {
                        "id": "validate-tests",
                        "name": "the validation's tests",
                        "state": "done",
                        "finished": "2026-12-22T16:27:28Z"
                      }
                    ],
                    "ref": "plan.md#s4--the-validation",
                    "started": "2026-12-22T16:18:12Z",
                    "finished": "2026-12-22T16:27:28Z",
                    "report": "validate(document) reads a board-elements/1 document as a reader of the major reads it, in one iterative walk: what the schema refuses that a reader refuses, by the schema's keyword at the schema's place, and the eight rules beyond the schema, ordered by place. Every valid and newer document of the contract gives no problem, every invalid one its record, the rules' problems equal the test helper's for every document, and each one-place change of a valid document gives the keyword and place Ajv gives. A header of 100,000 Chips and a chain of 100,000 Groups are read without throwing."
                  },
                  {
                    "id": "S5",
                    "name": "The registry of board kinds",
                    "state": "done",
                    "rows": [
                      "kind-registry",
                      "document-kind"
                    ],
                    "brief": "An immutable registry that a kind is added to, shipped empty, which finds a data document's kind by the schema it names",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "ids",
                        "name": "the board kind ids",
                        "state": "done",
                        "finished": "2026-12-22T16:29:35Z"
                      },
                      {
                        "id": "outcome",
                        "name": "the outcome and its builders",
                        "state": "done",
                        "finished": "2026-12-22T16:29:35Z"
                      },
                      {
                        "id": "registry",
                        "name": "the registry and its operations",
                        "state": "done",
                        "finished": "2026-12-22T16:29:35Z"
                      },
                      {
                        "id": "shipped",
                        "name": "the shipped registry",
                        "state": "done",
                        "finished": "2026-12-22T16:29:35Z"
                      },
                      {
                        "id": "kinds-tests",
                        "name": "the registry's tests",
                        "state": "done",
                        "finished": "2026-12-22T16:29:35Z"
                      }
                    ],
                    "ref": "plan.md#s5--the-registry-of-board-kinds",
                    "started": "2026-12-22T16:27:28Z",
                    "finished": "2026-12-22T16:29:35Z",
                    "report": "The registry of board kinds is a frozen plain value with no class: addBoardKind returns a new registry and leaves the first as it was, refusing with a TypeError that names the field a kind outside the three ids, a repeated id, a malformed or repeated schema name and a makeTree that is no function; boardKindById and boardKindOfDocument find a kind or answer undefined. success and failure build the two frozen outcomes, and the type check holds that the union narrows on success. The shipped registry holds no kind."
                  },
                  {
                    "id": "S6",
                    "name": "The entry point",
                    "state": "done",
                    "rows": [
                      "constructors",
                      "tests"
                    ],
                    "brief": "The package's one entry point re-exports the constructors, the validation and the registry, and a test holds `src/` to its own files",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "index",
                        "name": "src/index.js",
                        "state": "done",
                        "finished": "2026-12-22T16:32:10Z"
                      },
                      {
                        "id": "exports",
                        "name": "the manifest's exports",
                        "state": "done",
                        "finished": "2026-12-22T16:32:10Z"
                      },
                      {
                        "id": "guard",
                        "name": "the guard on src",
                        "state": "done",
                        "finished": "2026-12-22T16:32:10Z"
                      },
                      {
                        "id": "surface-test",
                        "name": "the entry point's surface and the rebuild of the valid documents",
                        "state": "done",
                        "finished": "2026-12-22T16:32:10Z"
                      }
                    ],
                    "ref": "plan.md#s6--the-entry-point",
                    "started": "2026-12-22T16:29:35Z",
                    "finished": "2026-12-22T16:32:10Z",
                    "report": "src/index.js is the package's one entry point and the manifest's exports names it alone: it re-exports the 50 constructors, validate, the registry's five, success, failure and ruleProblem, with the public types; a deep path is refused with ERR_PACKAGE_PATH_NOT_EXPORTED. A guard test holds src/elements/ and src/kinds/ to imports of src/ alone and to no file, clock, randomness, network or timer. Every valid document of the contract, rebuilt through the entry point's constructors, equals the document, frozen and kind first, and passes validate."
                  },
                  {
                    "id": "S7",
                    "name": "The documents",
                    "state": "current",
                    "rows": [
                      "documents",
                      "contract-ci",
                      "reserved-names"
                    ],
                    "brief": "The README, the CHANGELOG, the contributing guide and the contract's landed record state what the unit built",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "README.md",
                        "state": "done",
                        "finished": "2026-12-22T16:33:29Z"
                      },
                      {
                        "id": "changelog",
                        "name": "CHANGELOG.md",
                        "state": "done",
                        "finished": "2026-12-22T16:33:29Z"
                      },
                      {
                        "id": "contributing",
                        "name": "CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-22T16:33:29Z"
                      },
                      {
                        "id": "landed",
                        "name": "#5's consequences.md"
                      }
                    ],
                    "ref": "plan.md#s7--the-documents",
                    "started": "2026-12-22T16:32:10Z"
                  },
                  {
                    "id": "S8",
                    "name": "The checks",
                    "state": "todo",
                    "rows": [],
                    "brief": "From a clean copy the install, the tests that exercise the change and the type check pass, each case is seen failing once, and the scans and links are clean",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean-copy",
                        "name": "the install, the tests and the type check from a clean copy",
                        "state": "done",
                        "finished": "2026-12-22T16:44:21Z"
                      },
                      {
                        "id": "failing",
                        "name": "each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-22T16:44:21Z"
                      },
                      {
                        "id": "scan",
                        "name": "the commit scan and the word search",
                        "state": "done",
                        "finished": "2026-12-22T16:44:21Z"
                      },
                      {
                        "id": "links",
                        "name": "every link checked",
                        "state": "done",
                        "finished": "2026-12-22T16:44:21Z"
                      },
                      {
                        "id": "ci",
                        "name": "both runs on the pull request"
                      }
                    ],
                    "ref": "plan.md#s8--the-checks"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-22T16:45:05Z",
                "ended": "2026-12-22T16:55:36Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-22T16:45:05Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T16:55:36Z",
                    "findings": {
                      "test": 10,
                      "code": 4
                    },
                    "severity": {
                      "minor": 8,
                      "other": 6
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/ca070e8d/tests/index.html",
                    "note": "183 tests pass and none fail. Changes requested: the validation can throw while wording a problem and overflows on very wide documents, the constructors and the registry accept sparse lists, and finding problems' places slows quadratically on deep documents; ten test gaps go with them."
                  }
                ]
              },
              {
                "since": "2026-12-22T17:06:30Z",
                "ended": "2026-12-22T17:16:15Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-22T17:06:30Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T17:16:15Z",
                    "findings": {
                      "test": 13,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/949b5d33/tests/index.html",
                    "note": "205 tests pass and none fail, and the four code defects of Quality Review 1 are fixed. Changes requested: a pattern test can still throw on a value of several million characters, and thirteen gaps remain in the tests of refusals and guards."
                  }
                ]
              },
              {
                "since": "2026-12-22T17:20:39Z",
                "ended": "2026-12-22T17:26:29Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-22T17:20:39Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T17:26:29Z",
                    "findings": {
                      "test": 9,
                      "code": 2
                    },
                    "severity": {
                      "minor": 8,
                      "other": 3
                    },
                    "note": "222 tests pass and none fail. Changes requested: a very long string can end the process while its length is counted, and a very long schema name throws the wrong error, both only on inputs of millions of characters or more; nine gaps remain in the tests.",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/dda89436/tests/index.html"
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-22T16:55:36Z",
                "ended": "2026-12-22T17:06:30Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-22T17:06:30Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "All four code findings and ten test gaps are fixed: the validation throws for no JSON value and takes 200,000 elements, lists with holes are refused, deep documents are ordered without building every place, and the entry point names every type a consumer uses. 205 tests pass and the type check is clean.",
                "remediation": {
                  "pass": 1,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fix the review's findings",
                      "state": "done",
                      "started": "2026-12-22T16:55:36Z",
                      "finished": "2026-12-22T17:06:30Z",
                      "report": "All four code findings and ten test gaps are fixed: the validation throws for no JSON value and takes 200,000 elements, lists with holes are refused, deep documents are ordered without building every place, and the entry point names every type a consumer uses. 205 tests pass and the type check is clean."
                    },
                    {
                      "id": "review",
                      "name": "Review again",
                      "state": "current",
                      "started": "2026-12-22T17:06:30Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T16:55:36Z",
                    "findings": {
                      "test": 10,
                      "code": 4
                    },
                    "severity": {
                      "minor": 8,
                      "other": 6
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/ca070e8d/tests/index.html",
                    "note": "183 tests pass and none fail. Changes requested: the validation can throw while wording a problem and overflows on very wide documents, the constructors and the registry accept sparse lists, and finding problems' places slows quadratically on deep documents; ten test gaps go with them."
                  }
                ]
              },
              {
                "since": "2026-12-22T17:16:15Z",
                "ended": "2026-12-22T17:20:39Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-22T17:20:39Z",
                  "note": "1 of 2 stages done; the next current"
                },
                "detail": "A value too long for the pattern engine is now refused as failing its pattern instead of throwing, and the test gaps are closed. 222 tests pass and the type check is clean.",
                "remediation": {
                  "pass": 2,
                  "route": "remediation",
                  "steps": [
                    {
                      "id": "fixes",
                      "name": "Fix the second review's findings",
                      "state": "done",
                      "started": "2026-12-22T17:16:15Z",
                      "finished": "2026-12-22T17:20:39Z",
                      "report": "A value too long for the pattern engine is now refused as failing its pattern instead of throwing, and the test gaps are closed. 222 tests pass and the type check is clean."
                    },
                    {
                      "id": "review",
                      "name": "Review a third time",
                      "state": "current",
                      "started": "2026-12-22T17:20:39Z"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T17:16:15Z",
                    "findings": {
                      "test": 13,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "remediation",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/949b5d33/tests/index.html",
                    "note": "205 tests pass and none fail, and the four code defects of Quality Review 1 are fixed. Changes requested: a pattern test can still throw on a value of several million characters, and thirteen gaps remain in the tests of refusals and guards."
                  }
                ]
              },
              {
                "since": "2026-12-22T17:37:10Z",
                "ended": "2026-12-22T17:41:52Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-22T17:41:52Z",
                  "note": "Correction of Quality Review 3"
                },
                "detail": "Every finding of the third review is fixed, with no further review. 238 tests pass and the type check is clean.",
                "remediation": {
                  "pass": 3
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-22",
                    "at": "2026-12-22T17:26:29Z",
                    "findings": {
                      "test": 9,
                      "code": 2
                    },
                    "severity": {
                      "minor": 8,
                      "other": 3
                    },
                    "note": "222 tests pass and none fail. Changes requested: a very long string can end the process while its length is counted, and a very long schema name throws the wrong error, both only on inputs of millions of characters or more; nine gaps remain in the tests.",
                    "report": "build/reports/tests/index.html",
                    "reportCopy": "1-contract-and-dashboards-js/6-js-elements/dda89436/tests/index.html"
                  }
                ]
              }
            ]
          },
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
            "tests": "The tests on the contract's documents",
            "documents": "The README and the CHANGELOG",
            "contract-ci": "The contract's runs of continuous integration, recorded"
          }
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
            }
          ],
          "activeMs": 115505000,
          "untimed": 1,
          "rows": 13,
          "asBuilt": {
            "amended": 3,
            "as-planned": 6,
            "deviated": 1,
            "partially-built": 1,
            "in-progress": 1,
            "pending": 1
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
          "merged": null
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
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Build the Board kinds system with no kind registered: the registry's interface, and which kind a data document belongs to by the schema it names.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Test both on the contract's fixtures.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#6's run has started; it is not merged yet."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Add the `preview` command.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #7; its run has not started."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Copy the skill's work-board fixtures into the contract, under its fixture index.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Write their golden trees, read them through in the preview, and commit them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #8; its run has not started."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
            "text": "Define `org-work-board/2`, reading `/1` alike: the organization and repository Panels, each repository's Rows through unit 5's parts, and the Ideas Panel.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add its fixture and its golden tree.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #9; its run has not started."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add a tracking board's units and chain.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add their fixtures and golden trees.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #10; its run has not started."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Add a tracking board's Landing Order Tab and the Tab of its units' runs.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Leave the Source Tab to the HTML board (F7).",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          },
          {
            "text": "Grow unit 7's golden trees by them.",
            "ref": "architecture.md#11-decomposition",
            "excerpt": {
              "ref": "architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #11; its run has not started."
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
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Refuse an option the tooling does not know.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
            }
          },
          {
            "text": "Build the one self-contained file that carries all of module 1, from the package's own source.",
            "ref": "architecture.md#62-module-1-dashboards-js",
            "excerpt": {
              "ref": "architecture.md#62-module-1-dashboards-js",
              "heading": "6.2 Module 1: `dashboards-js`",
              "paragraph": "Plain JavaScript in ES modules, its types written as JSDoc and checked in continuous integration, with no dependency at run time. Its floor is the oldest Node line still maintained when unit 1 is planned. From one source it gives the package and one self-contained file that a consumer can run or `require`.",
              "hash": "6f81952fef56"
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
              "hash": "215b084f1a11"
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
        "basis": "plan",
        "summary": "The contract as data in `contract/`: three schemas, the token document, the documents to test against and a pinned copy of SpartanUI's vocabulary, held by new gating tests in `dashboards-js`, which install Ajv before the test sets. Nothing is published and no version moves.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "5-contract/consequences.md",
        "link": "5-contract/consequences.md#1-published-artifacts"
      }
    ],
    "changes": [
      {
        "unit": "repository-foundation",
        "when": "#4 landing",
        "none": true,
        "why": "#4 publishes nothing and moves no version, and the initiative's own consequences are not recorded yet; what it leaves for the later units is in its entry under Units.",
        "ref": "4-repository-foundation/consequences.md#4-sibling-units"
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
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "dashboards-js-elements": "../../dashboards/dashboards-js-elements/index.html",
      "dashboards-js-board-kinds": "../../dashboards/dashboards-js-board-kinds/index.html"
    }
  }
}
);
