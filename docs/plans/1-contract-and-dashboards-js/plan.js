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
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-20T01:34:57Z",
    "updated": "2026-12-24T00:23:11Z",
    "detail": "3 of 10 units landed; #7 in progress; #8 up next.",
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
      "js-preview.built"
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
    "next": "js-work-board",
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
              "hash": "215b084f1a11"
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
          "landed": null
        },
        "live": {
          "step": "document",
          "since": "2026-12-25T16:40:10Z",
          "updated": "2026-12-25T17:15:35Z",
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
              "date": "2026-12-24",
              "at": "2026-12-24T03:56:38Z",
              "findings": {
                "test": 10,
                "code": 4
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "re-plan-then-remediation",
              "note": "All 425 tests pass. Changes requested, with four findings in the code and ten in the tests: a line to an element outside a canvas is cut off at the sheet's edge, three smaller edge cases need a fix or a stated limit, and ten tests are missing or weak. The plan is amended before the fixes that rest on it, for lines that leave the sheet, small sizes, crowded ends and named streams."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T05:15:49Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 9
              },
              "route": "re-plan-then-remediation",
              "note": "All 452 tests pass, and the four fixes of the first review hold. Changes requested, with one finding in the code and eight in the tests: an Arrow between two low boxes very close together on a canvas can end just off its box, and eight tests are missing or weak. The plan is gone over again for them while the fixes are made."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T06:15:07Z",
              "findings": {
                "test": 6,
                "code": 3
              },
              "severity": {
                "minor": 8,
                "other": 1
              },
              "route": "remediation",
              "note": "All 470 tests pass, and every finding of the first two reviews is fixed. Changes requested, with no defect in behaviour: six tests are worth adding, two texts need a correction, and an Arrow's end can stand up to 20 px off a wide oval box, which the plan does not say. That last one is either stated as a known limit or settled by lines that follow the outline."
            },
            {
              "pass": 4,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T16:08:40Z",
              "findings": {
                "test": 11,
                "code": 3
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "re-plan-then-remediation",
              "note": "All 508 tests pass, and lines end on every outline the plan names. Changes requested, with three findings in the code and the plan's words and eleven in the tests: an Arrow to a canvas narrower than the page ends past the canvas's drawn edge, two statements of the plan need a correction, and eleven tests are worth adding. How the work goes on waits for an answer: the fixes checked alone, a full review after them, or the limit stated."
            },
            {
              "pass": 5,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T02:45:16Z",
              "findings": {
                "test": 2,
                "code": 1
              },
              "severity": {
                "minor": 2,
                "other": 1
              },
              "route": "on-the-spot",
              "note": "All 516 tests pass. Every finding of the fourth review is corrected, and no defect was found in the corrections, which are all this review looked at. Changes requested, with three findings: two tests worth adding and one clause of the plan, all put right on the spot. What to do with an Arrow to a Group that draws no edge, which ends at the right side of the page with nothing there, waits for an answer: changed now, filed as an issue for later, or left as it is."
            },
            {
              "pass": 6,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T08:52:04Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "route": "on-the-spot",
              "note": "All 520 tests pass. No defect was found in the edge a Group, a Text or a Tag is now given where a line joins it, which is all this review looked at. Changes requested, with three findings, all in the tests and put right on the spot: one test is made stricter, and the browser check gains a few cases. That bars in a Group a line joins are drawn narrower is already stated in the plan's risks."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-7-js-preview",
          "event": {
            "name": "document",
            "at": "2026-12-25T17:15:35Z",
            "note": "6 of 6 stages done"
          },
          "interview": [
            {
              "text": "How much of a document does the preview draw, and how much does it write in words?",
              "options": [
                "Everything in words, in labelled boxes",
                "Palette colours and stated measures drawn; connectors in words",
                "Everything drawn, connectors and motion included"
              ],
              "answer": "Everything drawn, connectors and motion included.",
              "asked": "2026-12-24T00:42:31Z",
              "answered": "2026-12-24T01:03:23Z"
            },
            {
              "text": "Does the page also show each element's kind, key, tone, state and subject?",
              "options": [
                "No, only what a board's reader would see",
                "In a tooltip",
                "Always, beside each element",
                "On request, by a checkbox"
              ],
              "answer": "On request, by a checkbox.",
              "asked": "2026-12-24T00:42:31Z",
              "answered": "2026-12-24T01:03:23Z"
            },
            {
              "text": "Where does the preview command put the page?",
              "options": [
                "The file named with --out, replaced if there",
                "Beside the document unless --out names a file",
                "Printed unless --out names a file",
                "A temporary file opened in the browser",
                "The file named with --out, replaced only if it is a preview page"
              ],
              "answer": "The file named with --out, replaced only if it is a preview page.",
              "asked": "2026-12-24T00:42:31Z",
              "answered": "2026-12-24T01:03:23Z"
            }
          ],
          "asked": [
            {
              "step": "remediation",
              "text": "An arrow's end can stand up to 20 px off a wide oval box in the preview. How should the work go on?",
              "options": [
                "State it as a known limit",
                "Make lines follow the outline",
                "Stop here"
              ],
              "answer": "Make lines follow the outline: they end on the drawn edge of oval boxes and chevron steps.",
              "asked": "2026-12-24T06:15:07Z",
              "answered": "2026-12-24T14:15:00Z"
            },
            {
              "step": "remediation",
              "text": "How should the preview be finished after its fourth review?",
              "options": [
                "Fix, check the fixes",
                "Fix, full review",
                "State the limit"
              ],
              "answer": "Fix, check the fixes: the corrections are made, the tests added, and those changes alone are reviewed.",
              "asked": "2026-12-24T16:08:40Z",
              "answered": "2026-12-24T16:28:54Z"
            },
            {
              "step": "remediation",
              "text": "What should happen with arrows to a Group that draws no edge?",
              "options": [
                "Land, file an issue",
                "Fix it now",
                "Land as it is"
              ],
              "answer": "Correct it now, before the preview lands.",
              "asked": "2026-12-25T02:45:16Z",
              "answered": "2026-12-25T02:49:25Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 4,
            "since": "2026-12-24T16:08:40Z"
          },
          "stages": [
            {
              "id": "S1",
              "name": "Text, numbers and colours",
              "state": "done",
              "rows": [
                "each-kind",
                "newer-documents"
              ],
              "brief": "Every string of a document made safe to write, every element numbered, every tone in its two colours",
              "kind": "work",
              "steps": [
                {
                  "id": "bounds",
                  "name": "Bounds and text",
                  "state": "done",
                  "finished": "2026-12-24T03:22:51Z"
                },
                {
                  "id": "numbering",
                  "name": "Ids and names",
                  "state": "done",
                  "finished": "2026-12-24T03:22:56Z"
                },
                {
                  "id": "palette",
                  "name": "The palette",
                  "state": "done",
                  "finished": "2026-12-24T03:22:56Z"
                }
              ],
              "ref": "plan.md#s1--text-numbers-and-colours",
              "started": "2026-12-24T03:20:45Z",
              "finished": "2026-12-24T03:22:56Z",
              "report": "Every string of a document is made safe to write, every element, part, slot and step has a number and a name, and the 43 tones stand in the package with their two colours. 22 tests pass, and the type check."
            },
            {
              "id": "S2",
              "name": "A drawing for each kind",
              "state": "done",
              "rows": [
                "each-kind",
                "newer-documents"
              ],
              "brief": "Every kind of element, mark, action and placement drawn, and one line for a kind the page does not know",
              "kind": "work",
              "steps": [
                {
                  "id": "boxes",
                  "name": "Boxes, marks and words",
                  "state": "done",
                  "finished": "2026-12-24T03:25:13Z"
                },
                {
                  "id": "bars",
                  "name": "Bars and Lines",
                  "state": "done",
                  "finished": "2026-12-24T03:26:26Z"
                },
                {
                  "id": "places",
                  "name": "Groups and Orbits",
                  "state": "done",
                  "finished": "2026-12-24T03:26:26Z"
                },
                {
                  "id": "kinds",
                  "name": "One drawer per kind",
                  "state": "done",
                  "finished": "2026-12-24T03:26:26Z"
                },
                {
                  "id": "draw",
                  "name": "The document's sections",
                  "state": "done",
                  "finished": "2026-12-24T03:26:26Z"
                }
              ],
              "ref": "plan.md#s2--a-drawing-for-each-kind",
              "started": "2026-12-24T03:22:56Z",
              "finished": "2026-12-24T03:26:26Z",
              "report": "Each of the 31 kinds of element has its drawing, with the marks, the actions in words, the four placements and Orbits; an element of a kind the page does not know is one line; what stands deeper than 64 levels is drawn apart. 95 tests of the preview pass, and the type check."
            },
            {
              "id": "S3",
              "name": "Lines between elements",
              "state": "done",
              "rows": [
                "each-kind",
                "one-file"
              ],
              "brief": "The connectors, and the page's script, which places them and the Orbits",
              "kind": "work",
              "steps": [
                {
                  "id": "connectors",
                  "name": "The overlay",
                  "state": "done",
                  "finished": "2026-12-24T03:29:39Z"
                },
                {
                  "id": "geometry",
                  "name": "The script's geometry",
                  "state": "done",
                  "finished": "2026-12-24T03:30:38Z"
                },
                {
                  "id": "page",
                  "name": "The script on a page",
                  "state": "done",
                  "finished": "2026-12-24T03:30:38Z"
                }
              ],
              "ref": "plan.md#s3--lines-between-elements",
              "started": "2026-12-24T03:26:26Z",
              "finished": "2026-12-24T03:30:38Z",
              "report": "The overlay of the Arrows and Tracers is written from the document, and the page's script stands as one function whose geometry is held by the plan's two tables. Its cases on a written page join it in the next stage, as planned. 23 tests are new and pass, with the type check."
            },
            {
              "id": "S4",
              "name": "The page",
              "state": "done",
              "rows": [
                "one-file",
                "each-kind",
                "newer-documents",
                "tests"
              ],
              "brief": "One self-contained file from a document, held to every document of the contract",
              "kind": "work",
              "steps": [
                {
                  "id": "style",
                  "name": "The stylesheet",
                  "state": "done",
                  "finished": "2026-12-24T03:32:30Z"
                },
                {
                  "id": "page",
                  "name": "The page",
                  "state": "done",
                  "finished": "2026-12-24T03:32:39Z"
                },
                {
                  "id": "guard",
                  "name": "The pure folder",
                  "state": "done",
                  "finished": "2026-12-24T03:32:30Z"
                },
                {
                  "id": "documents",
                  "name": "Every document drawn",
                  "state": "done",
                  "finished": "2026-12-24T03:35:28Z"
                }
              ],
              "ref": "plan.md#s4--the-page",
              "started": "2026-12-24T03:30:38Z",
              "finished": "2026-12-24T03:35:28Z",
              "report": "One function writes a document as one self-contained page. Every valid and every newer document of the contract is drawn as the plan asks; the page's script runs against a stand-in of a browser; 100,000 elements, as many one in another and lists of 200,000 are written in seconds, no tag deeper than 512. The guard of the pure folders holds the preview, and that no file imports a package. All tests of the preview pass, and the type check."
            },
            {
              "id": "S5",
              "name": "The command",
              "state": "done",
              "rows": [
                "preview-command",
                "tests"
              ],
              "brief": "The page written from the command line, and only over a page of its own",
              "kind": "work",
              "steps": [
                {
                  "id": "arguments",
                  "name": "The command line read",
                  "state": "done",
                  "finished": "2026-12-24T03:36:50Z"
                },
                {
                  "id": "files",
                  "name": "Files read and written",
                  "state": "done",
                  "finished": "2026-12-24T03:36:50Z"
                },
                {
                  "id": "preview",
                  "name": "The command",
                  "state": "done",
                  "finished": "2026-12-24T03:37:45Z"
                },
                {
                  "id": "program",
                  "name": "The program",
                  "state": "done",
                  "finished": "2026-12-24T03:38:21Z"
                }
              ],
              "ref": "plan.md#s5--the-command",
              "started": "2026-12-24T03:35:28Z",
              "finished": "2026-12-24T03:38:21Z",
              "report": "The preview command writes a document's page, prints a document's problems, refuses a command line it does not take, and replaces a file only when it wrote it itself. The change's 202 tests pass on Windows at Node 24.19.0, and the type check."
            },
            {
              "id": "S6",
              "name": "The documents",
              "state": "done",
              "rows": [
                "documents"
              ],
              "brief": "What the unit adds, said where a reader looks for it",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "The README",
                  "state": "done",
                  "finished": "2026-12-24T03:39:24Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-24T03:39:24Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-24T03:39:35Z"
                },
                {
                  "id": "landed",
                  "name": "Notes in the earlier documents",
                  "state": "done",
                  "finished": "2026-12-24T03:39:56Z"
                }
              ],
              "ref": "plan.md#s6--the-documents",
              "started": "2026-12-24T03:38:21Z",
              "finished": "2026-12-24T03:39:56Z",
              "report": "The README says how to look at a document, the CHANGELOG lists the preview, CONTRIBUTING gives the rules for the page's script and the seven steps of the check in a browser, and the design and the two earlier records carry their dated notes."
            },
            {
              "id": "S7",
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
                  "finished": "2026-12-24T03:40:10Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-24T03:41:25Z"
                },
                {
                  "id": "browsers",
                  "name": "The browser checks",
                  "state": "done",
                  "finished": "2026-12-24T03:44:24Z"
                },
                {
                  "id": "wording",
                  "name": "Scans and links",
                  "state": "done",
                  "finished": "2026-12-24T03:45:18Z"
                }
              ],
              "ref": "plan.md#s7--the-checks",
              "started": "2026-12-24T03:39:56Z",
              "finished": "2026-12-24T03:45:18Z",
              "report": "From a clean copy the 202 tests and the type check pass on Windows at Node 24.19.0. Each of the 24 planted changes makes its test fail. Edge 159 and Chrome 159 pass the seven steps of the check, but for three parts not seen: a reload that keeps the checkbox ticked, the print preview's own window, and a forced-colours theme of the system. Firefox and Safari were not at hand. The wording scan finds nothing and every link resolves. Linux and Node 22.12.0 are left to continuous integration.",
              "result": "passed"
            }
          ],
          "remediation": {
            "pass": 6,
            "route": "on-the-spot"
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T09:07:50Z",
                "finished": "2026-12-25T09:22:23Z",
                "report": "The review of the comments and JSDoc gives 35 findings, all on wording or missing comments. They are being applied, with no change to what the code does."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T09:22:23Z",
                "finished": "2026-12-25T16:55:40Z",
                "report": "The comments and JSDoc are corrected, with no change to what the code does; all 520 tests and the type check pass. The plan's records are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T16:55:40Z",
                "finished": "2026-12-25T17:02:38Z",
                "report": "The plan's records match what was built: two deviations, eight known gaps, no open point. The README and the CHANGELOG describe the preview and its command as built and needed no further change."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-25T17:02:38Z",
                "report": "The plan's records match what was built: two deviations, eight known gaps, no open point. The README and the CHANGELOG describe the preview and its command as built and needed no further change."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T17:04:02Z",
                "finished": "2026-12-25T17:13:45Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T17:13:45Z",
                "finished": "2026-12-25T17:15:35Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-24T00:23:11Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-24T00:23:11Z",
                "ended": "2026-12-24T00:42:31Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-24T00:23:11Z"
                },
                "detail": "Sized; the interview starts.",
                "interview": [
                  {
                    "text": "How much of a document does the preview draw, and how much does it write in words?",
                    "options": [
                      "Everything in words, in labelled boxes",
                      "Palette colours and stated measures drawn; connectors in words",
                      "Everything drawn, connectors and motion included"
                    ],
                    "answer": "Everything drawn, connectors and motion included.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  },
                  {
                    "text": "Does the page also show each element's kind, key, tone, state and subject?",
                    "options": [
                      "No, only what a board's reader would see",
                      "In a tooltip",
                      "Always, beside each element",
                      "On request, by a checkbox"
                    ],
                    "answer": "On request, by a checkbox.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  },
                  {
                    "text": "Where does the preview command put the page?",
                    "options": [
                      "The file named with --out, replaced if there",
                      "Beside the document unless --out names a file",
                      "Printed unless --out names a file",
                      "A temporary file opened in the browser",
                      "The file named with --out, replaced only if it is a preview page"
                    ],
                    "answer": "The file named with --out, replaced only if it is a preview page.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  }
                ],
                "held": true
              },
              {
                "since": "2026-12-24T01:03:23Z",
                "ended": "2026-12-24T01:06:51Z",
                "endedBy": "research-planning",
                "to": "research",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-24T01:03:23Z"
                },
                "detail": "The preview draws everything, connectors, moving Pulses and a round Orbit included; a checkbox shows each element's kind, key, tone, state and subject on request; the command writes the file named with --out and replaces only a preview page.",
                "interview": [
                  {
                    "text": "How much of a document does the preview draw, and how much does it write in words?",
                    "options": [
                      "Everything in words, in labelled boxes",
                      "Palette colours and stated measures drawn; connectors in words",
                      "Everything drawn, connectors and motion included"
                    ],
                    "answer": "Everything drawn, connectors and motion included.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  },
                  {
                    "text": "Does the page also show each element's kind, key, tone, state and subject?",
                    "options": [
                      "No, only what a board's reader would see",
                      "In a tooltip",
                      "Always, beside each element",
                      "On request, by a checkbox"
                    ],
                    "answer": "On request, by a checkbox.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  },
                  {
                    "text": "Where does the preview command put the page?",
                    "options": [
                      "The file named with --out, replaced if there",
                      "Beside the document unless --out names a file",
                      "Printed unless --out names a file",
                      "A temporary file opened in the browser",
                      "The file named with --out, replaced only if it is a preview page"
                    ],
                    "answer": "The file named with --out, replaced only if it is a preview page.",
                    "asked": "2026-12-24T00:42:31Z",
                    "answered": "2026-12-24T01:03:23Z"
                  }
                ]
              }
            ],
            "research": [
              {
                "since": "2026-12-24T01:06:51Z",
                "ended": "2026-12-24T01:53:19Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-24T01:23:10Z"
                },
                "detail": "Research: verifying 3 findings.",
                "research": {
                  "phase": "complete",
                  "drafted": 0,
                  "since": {
                    "planning": "2026-12-24T01:06:51Z",
                    "research": "2026-12-24T01:08:19Z",
                    "verification": "2026-12-24T01:23:10Z",
                    "complete": "2026-12-24T01:53:19Z"
                  }
                },
                "questions": [
                  {
                    "question": "connectors-in-place",
                    "rows": [
                      "each-kind"
                    ],
                    "findings": "research/connectors-in-place.md",
                    "state": "complete",
                    "started": "2026-12-24T01:08:19Z",
                    "returned": "2026-12-24T01:21:06Z"
                  },
                  {
                    "question": "page-limits",
                    "rows": [
                      "one-file"
                    ],
                    "findings": "research/page-limits.md",
                    "state": "complete",
                    "started": "2026-12-24T01:08:19Z",
                    "returned": "2026-12-24T01:21:06Z"
                  },
                  {
                    "question": "script-from-modules",
                    "rows": [
                      "one-file",
                      "tests"
                    ],
                    "findings": "research/script-from-modules.md",
                    "state": "complete",
                    "started": "2026-12-24T01:08:19Z",
                    "returned": "2026-12-24T01:21:06Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-24T01:53:19Z",
                "ended": "2026-12-24T03:19:26Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-24T03:17:59Z"
                },
                "detail": "The consequences document records that nothing is published, the files the change touches, what each later unit must keep, the neighbouring issues and five follow-ups.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-24T01:53:19Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-24T01:53:19Z",
                      "finished": "2026-12-24T02:48:41Z",
                      "report": "The design's slice for the preview holds against the package and the contract as #4, #5 and #6 built them, its scope, seams and tier unchanged, and the open questions on what the page shows and on what the command may overwrite are settled."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-24T02:48:41Z",
                      "finished": "2026-12-24T03:01:12Z",
                      "report": "The plan is drafted in seven stages: one pure function that draws a document as one HTML file, the script that keeps the lines and the circles in place, a command that replaces only a file it wrote itself, their tests in all six sets, and the documents."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-24T03:01:12Z",
                      "finished": "2026-12-24T03:14:57Z",
                      "report": "The check found the plan whole against the design, the contract and the elements as built; it was corrected in place (on paper the light theme's colours, what is no plain file refused before a byte is written, a dated note for the design) and accepted.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-24T03:14:57Z",
                      "finished": "2026-12-24T03:17:59Z",
                      "report": "The consequences document records that nothing is published, the files the change touches, what each later unit must keep, the neighbouring issues and five follow-ups."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-24T03:17:59Z",
                      "finished": "2026-12-24T03:19:26Z",
                      "report": "The plan draws any valid document as one file that fetches nothing, connectors and motion included, and adds the command that writes it, in seven stages, with nothing left open."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-24T03:19:26Z",
                "ended": "2026-12-24T03:20:45Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-24T03:19:26Z"
                },
                "detail": "The plan draws any valid document as one file that fetches nothing, connectors and motion included, and adds the command that writes it, in seven stages, with nothing left open.",
                "branch": "feat/issue-7-js-preview"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-24T03:20:45Z",
                "ended": "2026-12-24T03:46:03Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-24T03:45:18Z",
                  "note": "S7 reported done; Quality Review next"
                },
                "detail": "From a clean copy the 202 tests and the type check pass on Windows at Node 24.19.0. Each of the 24 planted changes makes its test fail. Edge 159 and Chrome 159 pass the seven steps of the check, but for three parts not seen: a reload that keeps the checkbox ticked, the print preview's own window, and a forced-colours theme of the system. Firefox and Safari were not at hand. The wording scan finds nothing and every link resolves. Linux and Node 22.12.0 are left to continuous integration.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "Text, numbers and colours",
                    "state": "done",
                    "rows": [
                      "each-kind",
                      "newer-documents"
                    ],
                    "brief": "Every string of a document made safe to write, every element numbered, every tone in its two colours",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "bounds",
                        "name": "Bounds and text",
                        "state": "done",
                        "finished": "2026-12-24T03:22:51Z"
                      },
                      {
                        "id": "numbering",
                        "name": "Ids and names",
                        "state": "done",
                        "finished": "2026-12-24T03:22:56Z"
                      },
                      {
                        "id": "palette",
                        "name": "The palette",
                        "state": "done",
                        "finished": "2026-12-24T03:22:56Z"
                      }
                    ],
                    "ref": "plan.md#s1--text-numbers-and-colours",
                    "started": "2026-12-24T03:20:45Z",
                    "finished": "2026-12-24T03:22:56Z",
                    "report": "Every string of a document is made safe to write, every element, part, slot and step has a number and a name, and the 43 tones stand in the package with their two colours. 22 tests pass, and the type check."
                  },
                  {
                    "id": "S2",
                    "name": "A drawing for each kind",
                    "state": "done",
                    "rows": [
                      "each-kind",
                      "newer-documents"
                    ],
                    "brief": "Every kind of element, mark, action and placement drawn, and one line for a kind the page does not know",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "boxes",
                        "name": "Boxes, marks and words",
                        "state": "done",
                        "finished": "2026-12-24T03:25:13Z"
                      },
                      {
                        "id": "bars",
                        "name": "Bars and Lines",
                        "state": "done",
                        "finished": "2026-12-24T03:26:26Z"
                      },
                      {
                        "id": "places",
                        "name": "Groups and Orbits",
                        "state": "done",
                        "finished": "2026-12-24T03:26:26Z"
                      },
                      {
                        "id": "kinds",
                        "name": "One drawer per kind",
                        "state": "done",
                        "finished": "2026-12-24T03:26:26Z"
                      },
                      {
                        "id": "draw",
                        "name": "The document's sections",
                        "state": "done",
                        "finished": "2026-12-24T03:26:26Z"
                      }
                    ],
                    "ref": "plan.md#s2--a-drawing-for-each-kind",
                    "started": "2026-12-24T03:22:56Z",
                    "finished": "2026-12-24T03:26:26Z",
                    "report": "Each of the 31 kinds of element has its drawing, with the marks, the actions in words, the four placements and Orbits; an element of a kind the page does not know is one line; what stands deeper than 64 levels is drawn apart. 95 tests of the preview pass, and the type check."
                  },
                  {
                    "id": "S3",
                    "name": "Lines between elements",
                    "state": "done",
                    "rows": [
                      "each-kind",
                      "one-file"
                    ],
                    "brief": "The connectors, and the page's script, which places them and the Orbits",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "connectors",
                        "name": "The overlay",
                        "state": "done",
                        "finished": "2026-12-24T03:29:39Z"
                      },
                      {
                        "id": "geometry",
                        "name": "The script's geometry",
                        "state": "done",
                        "finished": "2026-12-24T03:30:38Z"
                      },
                      {
                        "id": "page",
                        "name": "The script on a page",
                        "state": "done",
                        "finished": "2026-12-24T03:30:38Z"
                      }
                    ],
                    "ref": "plan.md#s3--lines-between-elements",
                    "started": "2026-12-24T03:26:26Z",
                    "finished": "2026-12-24T03:30:38Z",
                    "report": "The overlay of the Arrows and Tracers is written from the document, and the page's script stands as one function whose geometry is held by the plan's two tables. Its cases on a written page join it in the next stage, as planned. 23 tests are new and pass, with the type check."
                  },
                  {
                    "id": "S4",
                    "name": "The page",
                    "state": "done",
                    "rows": [
                      "one-file",
                      "each-kind",
                      "newer-documents",
                      "tests"
                    ],
                    "brief": "One self-contained file from a document, held to every document of the contract",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "style",
                        "name": "The stylesheet",
                        "state": "done",
                        "finished": "2026-12-24T03:32:30Z"
                      },
                      {
                        "id": "page",
                        "name": "The page",
                        "state": "done",
                        "finished": "2026-12-24T03:32:39Z"
                      },
                      {
                        "id": "guard",
                        "name": "The pure folder",
                        "state": "done",
                        "finished": "2026-12-24T03:32:30Z"
                      },
                      {
                        "id": "documents",
                        "name": "Every document drawn",
                        "state": "done",
                        "finished": "2026-12-24T03:35:28Z"
                      }
                    ],
                    "ref": "plan.md#s4--the-page",
                    "started": "2026-12-24T03:30:38Z",
                    "finished": "2026-12-24T03:35:28Z",
                    "report": "One function writes a document as one self-contained page. Every valid and every newer document of the contract is drawn as the plan asks; the page's script runs against a stand-in of a browser; 100,000 elements, as many one in another and lists of 200,000 are written in seconds, no tag deeper than 512. The guard of the pure folders holds the preview, and that no file imports a package. All tests of the preview pass, and the type check."
                  },
                  {
                    "id": "S5",
                    "name": "The command",
                    "state": "done",
                    "rows": [
                      "preview-command",
                      "tests"
                    ],
                    "brief": "The page written from the command line, and only over a page of its own",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "arguments",
                        "name": "The command line read",
                        "state": "done",
                        "finished": "2026-12-24T03:36:50Z"
                      },
                      {
                        "id": "files",
                        "name": "Files read and written",
                        "state": "done",
                        "finished": "2026-12-24T03:36:50Z"
                      },
                      {
                        "id": "preview",
                        "name": "The command",
                        "state": "done",
                        "finished": "2026-12-24T03:37:45Z"
                      },
                      {
                        "id": "program",
                        "name": "The program",
                        "state": "done",
                        "finished": "2026-12-24T03:38:21Z"
                      }
                    ],
                    "ref": "plan.md#s5--the-command",
                    "started": "2026-12-24T03:35:28Z",
                    "finished": "2026-12-24T03:38:21Z",
                    "report": "The preview command writes a document's page, prints a document's problems, refuses a command line it does not take, and replaces a file only when it wrote it itself. The change's 202 tests pass on Windows at Node 24.19.0, and the type check."
                  },
                  {
                    "id": "S6",
                    "name": "The documents",
                    "state": "done",
                    "rows": [
                      "documents"
                    ],
                    "brief": "What the unit adds, said where a reader looks for it",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "readme",
                        "name": "The README",
                        "state": "done",
                        "finished": "2026-12-24T03:39:24Z"
                      },
                      {
                        "id": "changelog",
                        "name": "The CHANGELOG",
                        "state": "done",
                        "finished": "2026-12-24T03:39:24Z"
                      },
                      {
                        "id": "contributing",
                        "name": "CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-24T03:39:35Z"
                      },
                      {
                        "id": "landed",
                        "name": "Notes in the earlier documents",
                        "state": "done",
                        "finished": "2026-12-24T03:39:56Z"
                      }
                    ],
                    "ref": "plan.md#s6--the-documents",
                    "started": "2026-12-24T03:38:21Z",
                    "finished": "2026-12-24T03:39:56Z",
                    "report": "The README says how to look at a document, the CHANGELOG lists the preview, CONTRIBUTING gives the rules for the page's script and the seven steps of the check in a browser, and the design and the two earlier records carry their dated notes."
                  },
                  {
                    "id": "S7",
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
                        "finished": "2026-12-24T03:40:10Z"
                      },
                      {
                        "id": "planted",
                        "name": "Each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-24T03:41:25Z"
                      },
                      {
                        "id": "browsers",
                        "name": "The browser checks",
                        "state": "done",
                        "finished": "2026-12-24T03:44:24Z"
                      },
                      {
                        "id": "wording",
                        "name": "Scans and links",
                        "state": "done",
                        "finished": "2026-12-24T03:45:18Z"
                      }
                    ],
                    "ref": "plan.md#s7--the-checks",
                    "started": "2026-12-24T03:39:56Z",
                    "finished": "2026-12-24T03:45:18Z",
                    "report": "From a clean copy the 202 tests and the type check pass on Windows at Node 24.19.0. Each of the 24 planted changes makes its test fail. Edge 159 and Chrome 159 pass the seven steps of the check, but for three parts not seen: a reload that keeps the checkbox ticked, the print preview's own window, and a forced-colours theme of the system. Firefox and Safari were not at hand. The wording scan finds nothing and every link resolves. Linux and Node 22.12.0 are left to continuous integration.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-24T03:46:03Z",
                "ended": "2026-12-24T03:56:38Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-24T03:46:03Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T03:56:38Z",
                    "findings": {
                      "test": 10,
                      "code": 4
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 425 tests pass. Changes requested, with four findings in the code and ten in the tests: a line to an element outside a canvas is cut off at the sheet's edge, three smaller edge cases need a fix or a stated limit, and ten tests are missing or weak. The plan is amended before the fixes that rest on it, for lines that leave the sheet, small sizes, crowded ends and named streams."
                  }
                ]
              },
              {
                "since": "2026-12-24T05:01:58Z",
                "ended": "2026-12-24T05:15:49Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-24T05:01:58Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "The four fixes and the missing tests are built; all 452 tests and the type check pass.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T05:15:49Z",
                    "findings": {
                      "test": 8,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 9
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 452 tests pass, and the four fixes of the first review hold. Changes requested, with one finding in the code and eight in the tests: an Arrow between two low boxes very close together on a canvas can end just off its box, and eight tests are missing or weak. The plan is gone over again for them while the fixes are made."
                  }
                ]
              },
              {
                "since": "2026-12-24T05:59:53Z",
                "ended": "2026-12-24T06:15:07Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-24T05:59:53Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Every arrow's ends are held to their boxes, the missing tests are added, and the check by hand has eight steps; all 470 tests and the type check pass.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T06:15:07Z",
                    "findings": {
                      "test": 6,
                      "code": 3
                    },
                    "severity": {
                      "minor": 8,
                      "other": 1
                    },
                    "route": "remediation",
                    "note": "All 470 tests pass, and every finding of the first two reviews is fixed. Changes requested, with no defect in behaviour: six tests are worth adding, two texts need a correction, and an Arrow's end can stand up to 20 px off a wide oval box, which the plan does not say. That last one is either stated as a known limit or settled by lines that follow the outline."
                  }
                ]
              },
              {
                "since": "2026-12-24T15:39:36Z",
                "ended": "2026-12-24T16:08:40Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-24T15:39:36Z",
                  "note": "Quality Review 4: running"
                },
                "detail": "Every end of a line is on the drawn edge of what it joins, an oval box, a pill and a chevron step included, and the missing tests are added; all 508 tests and the type check pass.",
                "qa": [
                  {
                    "pass": 4,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T16:08:40Z",
                    "findings": {
                      "test": 11,
                      "code": 3
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 508 tests pass, and lines end on every outline the plan names. Changes requested, with three findings in the code and the plan's words and eleven in the tests: an Arrow to a canvas narrower than the page ends past the canvas's drawn edge, two statements of the plan need a correction, and eleven tests are worth adding. How the work goes on waits for an answer: the fixes checked alone, a full review after them, or the limit stated."
                  }
                ]
              },
              {
                "since": "2026-12-25T02:29:45Z",
                "ended": "2026-12-25T02:45:16Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T02:29:45Z",
                  "note": "Quality Review 5: running"
                },
                "detail": "An arrow to a canvas, or to an Orbit's circle in a list, ends on its drawn frame, and the missing tests are added; all 516 tests and the type check pass. The review looks at these changes alone.",
                "qa": [
                  {
                    "pass": 5,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T02:45:16Z",
                    "findings": {
                      "test": 2,
                      "code": 1
                    },
                    "severity": {
                      "minor": 2,
                      "other": 1
                    },
                    "route": "on-the-spot",
                    "note": "All 516 tests pass. Every finding of the fourth review is corrected, and no defect was found in the corrections, which are all this review looked at. Changes requested, with three findings: two tests worth adding and one clause of the plan, all put right on the spot. What to do with an Arrow to a Group that draws no edge, which ends at the right side of the page with nothing there, waits for an answer: changed now, filed as an issue for later, or left as it is."
                  }
                ]
              },
              {
                "since": "2026-12-25T08:40:06Z",
                "ended": "2026-12-25T08:52:04Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T08:40:06Z",
                  "note": "Quality Review 6: running"
                },
                "detail": "A Group, a Text or a Tag with no edge of its own is given a faint one where a line joins it, and such a Group is as wide as what it holds. All 520 tests and the type check pass. The review looks at this change alone.",
                "qa": [
                  {
                    "pass": 6,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T08:52:04Z",
                    "findings": {
                      "test": 3,
                      "code": 0
                    },
                    "severity": {
                      "minor": 1,
                      "other": 2
                    },
                    "route": "on-the-spot",
                    "note": "All 520 tests pass. No defect was found in the edge a Group, a Text or a Tag is now given where a line joins it, which is all this review looked at. Changes requested, with three findings, all in the tests and put right on the spot: one test is made stricter, and the browser check gains a few cases. That bars in a Group a line joins are drawn narrower is already stated in the plan's risks."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-24T03:56:38Z",
                "ended": "2026-12-24T05:01:58Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-24T04:57:07Z",
                  "note": "1 of 3 stages done; the next current"
                },
                "detail": "The amended plan settles all four findings by a fix: a line runs whole to an element past its canvas's edge, a stated size holds for an Image, every arrowhead lands on its box, and a hidden stream's name is refused on Windows. The fixes are being built.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "id": "re-pass",
                      "name": "Plan re-pass for Quality Review 1's findings",
                      "state": "done",
                      "started": "2026-12-24T03:56:38Z",
                      "finished": "2026-12-24T04:57:07Z",
                      "report": "The amended plan settles all four findings by a fix: a line runs whole to an element past its canvas's edge, a stated size holds for an Image, every arrowhead lands on its box, and a hidden stream's name is refused on Windows. The fixes are being built."
                    },
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 1's findings",
                      "state": "current",
                      "started": "2026-12-24T03:56:38Z"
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
                    "date": "2026-12-24",
                    "at": "2026-12-24T03:56:38Z",
                    "findings": {
                      "test": 10,
                      "code": 4
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 425 tests pass. Changes requested, with four findings in the code and ten in the tests: a line to an element outside a canvas is cut off at the sheet's edge, three smaller edge cases need a fix or a stated limit, and ten tests are missing or weak. The plan is amended before the fixes that rest on it, for lines that leave the sheet, small sizes, crowded ends and named streams."
                  }
                ]
              },
              {
                "since": "2026-12-24T05:15:49Z",
                "ended": "2026-12-24T05:59:53Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-24T05:15:49Z",
                  "note": "Quality Review 2: changes-requested"
                },
                "detail": "The four earlier fixes hold and all 452 tests pass. An arrow between two low boxes very close together on a canvas can end just off its box, and eight tests are missing or weak.",
                "remediation": {
                  "pass": 2,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "id": "re-pass",
                      "name": "Plan re-pass for Quality Review 2's findings",
                      "state": "current",
                      "started": "2026-12-24T05:15:49Z"
                    },
                    {
                      "id": "fixes",
                      "name": "Fixes for Quality Review 2's findings",
                      "state": "current",
                      "started": "2026-12-24T05:15:49Z"
                    },
                    {
                      "id": "review",
                      "name": "Quality Review 3",
                      "state": "todo"
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T05:15:49Z",
                    "findings": {
                      "test": 8,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 9
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 452 tests pass, and the four fixes of the first review hold. Changes requested, with one finding in the code and eight in the tests: an Arrow between two low boxes very close together on a canvas can end just off its box, and eight tests are missing or weak. The plan is gone over again for them while the fixes are made."
                  }
                ]
              },
              {
                "since": "2026-12-24T14:15:00Z",
                "ended": "2026-12-24T15:39:36Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-24T14:15:00Z"
                },
                "detail": "Lines are to end on the drawn outline of an oval box and of a chevron step, and one more review follows. The plan is amended for it while the tests that do not depend on it are added.",
                "remediation": {
                  "pass": 3,
                  "route": "remediation"
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T06:15:07Z",
                    "findings": {
                      "test": 6,
                      "code": 3
                    },
                    "severity": {
                      "minor": 8,
                      "other": 1
                    },
                    "route": "remediation",
                    "note": "All 470 tests pass, and every finding of the first two reviews is fixed. Changes requested, with no defect in behaviour: six tests are worth adding, two texts need a correction, and an Arrow's end can stand up to 20 px off a wide oval box, which the plan does not say. That last one is either stated as a known limit or settled by lines that follow the outline."
                  }
                ]
              },
              {
                "since": "2026-12-24T16:28:54Z",
                "ended": "2026-12-25T02:29:45Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-24T16:28:54Z"
                },
                "detail": "An arrow to a canvas is to end on the canvas's drawn edge, the 11 tests are to be added and two statements of the plan corrected. One more review then looks at these changes alone.",
                "remediation": {
                  "pass": 4,
                  "route": "re-plan-then-remediation"
                },
                "qa": [
                  {
                    "pass": 4,
                    "verdict": "changes-requested",
                    "date": "2026-12-24",
                    "at": "2026-12-24T16:08:40Z",
                    "findings": {
                      "test": 11,
                      "code": 3
                    },
                    "severity": {
                      "minor": 0,
                      "other": 14
                    },
                    "route": "re-plan-then-remediation",
                    "note": "All 508 tests pass, and lines end on every outline the plan names. Changes requested, with three findings in the code and the plan's words and eleven in the tests: an Arrow to a canvas narrower than the page ends past the canvas's drawn edge, two statements of the plan need a correction, and eleven tests are worth adding. How the work goes on waits for an answer: the fixes checked alone, a full review after them, or the limit stated."
                  }
                ]
              },
              {
                "since": "2026-12-25T02:49:25Z",
                "ended": "2026-12-25T03:40:58Z",
                "endedBy": "run-restarted",
                "to": "remediation",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-25T02:49:25Z"
                },
                "detail": "An arrow to a Group without a background is to end at something that is drawn. How such a Group is drawn is settled in the plan, built and checked before the preview lands.",
                "remediation": {
                  "pass": 5,
                  "route": "on-the-spot"
                },
                "qa": [
                  {
                    "pass": 5,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T02:45:16Z",
                    "findings": {
                      "test": 2,
                      "code": 1
                    },
                    "severity": {
                      "minor": 2,
                      "other": 1
                    },
                    "route": "on-the-spot",
                    "note": "All 516 tests pass. Every finding of the fourth review is corrected, and no defect was found in the corrections, which are all this review looked at. Changes requested, with three findings: two tests worth adding and one clause of the plan, all put right on the spot. What to do with an Arrow to a Group that draws no edge, which ends at the right side of the page with nothing there, waits for an answer: changed now, filed as an issue for later, or left as it is."
                  }
                ],
                "outage": "The app restarted while the change for arrows to a plain Group was being planned."
              },
              {
                "since": "2026-12-25T08:12:46Z",
                "ended": "2026-12-25T08:40:06Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "resumed",
                  "at": "2026-12-25T02:49:25Z"
                },
                "detail": "An arrow to a Group without a background is to end at something that is drawn. How such a Group is drawn is settled in the plan, built and checked before the preview lands.",
                "remediation": {
                  "pass": 5,
                  "route": "on-the-spot"
                },
                "qa": [
                  {
                    "pass": 5,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T02:45:16Z",
                    "findings": {
                      "test": 2,
                      "code": 1
                    },
                    "severity": {
                      "minor": 2,
                      "other": 1
                    },
                    "route": "on-the-spot",
                    "note": "All 516 tests pass. Every finding of the fourth review is corrected, and no defect was found in the corrections, which are all this review looked at. Changes requested, with three findings: two tests worth adding and one clause of the plan, all put right on the spot. What to do with an Arrow to a Group that draws no edge, which ends at the right side of the page with nothing there, waits for an answer: changed now, filed as an issue for later, or left as it is."
                  }
                ]
              },
              {
                "since": "2026-12-25T08:52:04Z",
                "ended": "2026-12-25T09:07:50Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-25T08:52:04Z",
                  "note": "Quality Review 6: changes-requested"
                },
                "detail": "No defect was found and all 520 tests pass. One test is made stricter and the browser check gains a few cases on the spot. The narrower bars in a joined Group are already stated in the plan's risks.",
                "remediation": {
                  "pass": 6,
                  "route": "on-the-spot"
                },
                "qa": [
                  {
                    "pass": 6,
                    "verdict": "changes-requested",
                    "date": "2026-12-25",
                    "at": "2026-12-25T08:52:04Z",
                    "findings": {
                      "test": 3,
                      "code": 0
                    },
                    "severity": {
                      "minor": 1,
                      "other": 2
                    },
                    "route": "on-the-spot",
                    "note": "All 520 tests pass. No defect was found in the edge a Group, a Text or a Tag is now given where a line joins it, which is all this review looked at. Changes requested, with three findings, all in the tests and put right on the spot: one test is made stricter, and the browser check gains a few cases. That bars in a Group a line joins are drawn narrower is already stated in the plan's risks."
                  }
                ]
              }
            ],
            "document": [
              {
                "since": "2026-12-25T09:07:50Z",
                "ended": "2026-12-25T09:27:13Z",
                "endedBy": "run-restarted",
                "to": "document",
                "event": {
                  "name": "document",
                  "at": "2026-12-25T09:22:23Z",
                  "note": "1 of 6 stages done"
                },
                "detail": "The review of the comments and JSDoc gives 35 findings, all on wording or missing comments. They are being applied, with no change to what the code does.",
                "document": {
                  "tasks": [
                    {
                      "id": "documentation-review",
                      "name": "Documentation review",
                      "state": "done",
                      "started": "2026-12-25T09:07:50Z",
                      "finished": "2026-12-25T09:22:23Z",
                      "report": "The review of the comments and JSDoc gives 35 findings, all on wording or missing comments. They are being applied, with no change to what the code does."
                    },
                    {
                      "id": "reconcile-documentation",
                      "name": "Reconcile documentation",
                      "state": "current",
                      "started": "2026-12-25T09:22:23Z"
                    },
                    {
                      "id": "reconcile-plan",
                      "name": "Reconcile plan",
                      "state": "todo"
                    },
                    {
                      "id": "readme-changelog",
                      "name": "README and CHANGELOG",
                      "state": "todo"
                    },
                    {
                      "id": "state-boards",
                      "name": "State boards",
                      "state": "todo"
                    },
                    {
                      "id": "document-landing",
                      "name": "Document commit",
                      "state": "todo"
                    }
                  ]
                },
                "outage": "The app restarted while the documentation was being reviewed."
              }
            ]
          },
          "rowNames": {
            "one-file": "A document drawn as one HTML file",
            "each-kind": "A drawing for each kind of element",
            "newer-documents": "What the preview does not know",
            "preview-command": "The `preview` command",
            "tests": "The tests on the contract's documents",
            "documents": "The README and the CHANGELOG"
          }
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
              "shade": 50,
              "from": "2026-12-25T09:07:50Z",
              "to": "2026-12-25T09:27:13Z",
              "ms": 1163000
            }
          ],
          "activeMs": 71226000,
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
          "merged": null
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
              "hash": "215b084f1a11"
            }
          }
        ]
      },
      "asBuilt": {
        "state": "pending",
        "summary": "#7's run has started; it is not merged yet."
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
        "basis": "plan",
        "summary": "The first drawing of a board's elements: any valid document as one self-contained HTML file, and the `preview` command that writes it, the package's first program. The contract, the exports and the dependencies do not change, nothing is published and no version moves. The later units keep `src/` and `bin/` free of packages, change the preview with the contract, and build the rest of the tooling on `src/cli/`.",
        "release": {
          "bump": "none",
          "nothingPublished": true
        },
        "source": "7-js-preview/consequences.md",
        "link": "7-js-preview/consequences.md#1-published-artifacts"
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
      "dashboards-js-board-kinds": "../../dashboards/dashboards-js-board-kinds/index.html",
      "dashboards-js-preview": "../../dashboards/dashboards-js-preview/index.html",
      "dashboards-js-tooling": "../../dashboards/dashboards-js-tooling/index.html"
    }
  }
}
);
