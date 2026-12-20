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
    }
  ],
  "wip": {
    "step": "implementation",
    "since": "2026-12-20T01:34:57Z",
    "updated": "2026-12-20T14:12:14Z",
    "detail": "1 of 10 units landed; #5 in progress; #6 up next.",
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
      "contract.built"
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
    "next": "js-elements",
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
          "landed": null
        },
        "live": {
          "step": "document",
          "since": "2026-12-20T21:22:48Z",
          "updated": "2026-12-20T22:58:17Z",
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
              "date": "2026-12-20",
              "at": "2026-12-20T17:34:39Z",
              "findings": {
                "documentation": 0,
                "test": 6,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 7
              },
              "route": "re-plan-then-remediation",
              "note": "Six test findings and one in the code: most single requirements of the three schemas, the patterns and half the branches of the rules beyond them could change with no case failing; the core was held as a short list of banned keywords; with a SpartanUI checkout beside the repository the kinds were never held to the pinned copy; two fields stood in no valid document; and the contract did not say which key a refusal of a key used twice names. The plan was revised first, and the fixes added the requirement lists, a closed list of keywords, an invalid document for each branch, the integration case for the checkout and the order of keys."
            },
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T19:16:07Z",
              "findings": {
                "documentation": 0,
                "test": 3,
                "code": 3
              },
              "severity": {
                "minor": 2,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Three test findings and three in the code: the form each field refers to, each default's value and which documents the folders must hold were held by no case; the contract did not say whether the rules reach what an element of a later kind holds; one invalid document's title named the opposite case; and the README's list of what two schemas agree on lacked the board kinds. The plan was revised first, and the fixes added those holds, the list of every folder's files with their SHA-256, the rule for a later kind's element, the title and the README's sentence."
            },
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T21:20:11Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "No test finding and one in the code: three rows of the plan's table of invalid documents named a Chip where the documents hold a Button. It was corrected on the spot in the plan; nothing under the contract or the package changed, and 58 cases pass with one skipped by design."
            }
          ],
          "qaMax": 3,
          "status": "building",
          "branch": "feat/issue-5-contract",
          "event": {
            "name": "document",
            "at": "2026-12-20T22:58:17Z",
            "note": "6 of 6 stages done"
          },
          "interview": [
            {
              "text": "How should the tests check the schemas and the fixtures, given that the tests run today with nothing installed?",
              "options": [
                "A widely used validator installed and run inside the test sets",
                "A widely used validator as a check of its own after the install",
                "A validator of the schemas own keywords, written in the repository"
              ],
              "answer": null,
              "asked": "2026-12-20T14:39:01Z",
              "answered": "2026-12-20T14:56:12Z"
            },
            {
              "text": "May the committed text of this work use the names the vocabulary file does not hold yet?",
              "options": [
                "Word around them, as the repository foundation did",
                "Use them now, with a dated note in the design",
                "Wait until the vocabulary file holds them",
                "Build with them now and land once the vocabulary file holds them"
              ],
              "answer": null,
              "asked": "2026-12-20T14:39:01Z",
              "answered": "2026-12-20T14:56:12Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "qa",
            "pass": 2,
            "since": "2026-12-20T19:16:07Z"
          },
          "stages": [
            {
              "id": "S1",
              "name": "The validator",
              "state": "done",
              "rows": [
                "fixtures",
                "documents"
              ],
              "brief": "Ajv pinned for the tests, installed before the test sets in both runs, and the rules on installs revised",
              "kind": "work",
              "steps": [
                {
                  "id": "pin",
                  "name": "Ajv 8.20.0, the manifest and the lock file together",
                  "state": "done",
                  "finished": "2026-12-20T16:50:41Z"
                },
                {
                  "id": "ci",
                  "name": "the install before the test sets in both runs, and the workflow's comments",
                  "state": "done",
                  "finished": "2026-12-20T16:50:45Z"
                },
                {
                  "id": "rules",
                  "name": "the coding rule on tests, the commands and the lines on installs",
                  "state": "done",
                  "finished": "2026-12-20T16:50:45Z"
                }
              ],
              "ref": "plan.md#s1--the-validator",
              "started": "2026-12-20T16:49:04Z",
              "finished": "2026-12-20T16:50:57Z",
              "report": "Ajv 8.20.0 is pinned exactly as a development dependency of dashboards-js, with its four packages in the lock file at the versions planned (fast-deep-equal 3.1.3, fast-uri 3.1.9, json-schema-traverse 1.0.0, require-from-string 2.0.2), installed from a tree with no node_modules: nine packages in all. The workflow installs before the test sets in both runs, with no condition on the install or on the test sets, and the type check keeps its condition. CONTRIBUTING.md and the README now say that npm ci comes first. After npm ci, npm test passes on Node 22.24.0 with the fifteen gating cases the tree already had."
            },
            {
              "id": "S2",
              "name": "The schemas",
              "state": "done",
              "rows": [
                "element-schema",
                "index-schema",
                "store-layout",
                "versions"
              ],
              "brief": "The three schemas of the contract, valid 2020-12 that compiles strictly, with the layout's key rule and each field's default",
              "kind": "work",
              "steps": [
                {
                  "id": "elements",
                  "name": "board-elements/1",
                  "state": "done",
                  "finished": "2026-12-20T16:55:17Z"
                },
                {
                  "id": "index",
                  "name": "board-index/1 and the key rule",
                  "state": "done",
                  "finished": "2026-12-20T16:55:17Z"
                },
                {
                  "id": "tokens-schema",
                  "name": "board-tokens/1",
                  "state": "done",
                  "finished": "2026-12-20T16:55:17Z"
                },
                {
                  "id": "support",
                  "name": "the tests' helper module",
                  "state": "done",
                  "finished": "2026-12-20T16:55:31Z"
                },
                {
                  "id": "schema-test",
                  "name": "the schemas' test",
                  "state": "done",
                  "finished": "2026-12-20T16:56:42Z"
                }
              ],
              "ref": "plan.md#s2--the-schemas",
              "started": "2026-12-20T16:50:57Z",
              "finished": "2026-12-20T16:56:42Z",
              "report": "The three schemas are in contract/schema/: board-elements/1 (31 kinds of element, 7 marks, 7 actions and 4 placements, each union told apart by its kind), board-index/1 with the rule for a data document's key, and board-tokens/1. Each is valid JSON Schema 2020-12 and compiles under Ajv's strict mode; board-elements/1 states its twelve defaults and board-index/1 its one. The tests' helper module and the schemas' test are in dashboards-js/test/gating/contract/: 14 cases pass on Node 22.24.0, the key's rule accepting its 15 keys and refusing its 31, and the type check passes over both files. Three small departures from the plan's letter in the helper module are recorded."
            },
            {
              "id": "S3",
              "name": "The token sets and the palette",
              "state": "done",
              "rows": [
                "tokens"
              ],
              "brief": "The boards' tones, text roles and states as one document, held to the colour coding",
              "kind": "work",
              "steps": [
                {
                  "id": "tokens",
                  "name": "contract/tokens/tokens.json",
                  "state": "done",
                  "finished": "2026-12-20T16:56:49Z"
                },
                {
                  "id": "tokens-test",
                  "name": "the tokens' test",
                  "state": "done",
                  "finished": "2026-12-20T16:57:45Z"
                }
              ],
              "ref": "plan.md#s3--the-token-sets-and-the-palette",
              "started": "2026-12-20T16:56:42Z",
              "finished": "2026-12-20T16:57:45Z",
              "report": "contract/tokens/tokens.json holds the 43 tones, each with its light and its dark value, the seven text roles and the two states, at the values planned. Its test passes its six cases on Node 22.24.0: the document is valid and holds each name once, the twelve system slots stand at the colour coding's values, none is in a status spectrum, each is at least 3:1 against its theme's surface, the names equal those of board-elements/1 in the same order, and each ramp tone is its share of the plain ink mixed into the surface, a half rounded up."
            },
            {
              "id": "S4",
              "name": "The documents to test against",
              "state": "done",
              "rows": [
                "fixtures",
                "versions",
                "store-layout"
              ],
              "brief": "Valid, invalid and newer documents for each schema, and the fixture boards' empty index, each held to its record",
              "kind": "work",
              "steps": [
                {
                  "id": "elements-docs",
                  "name": "the board-elements/1 documents and records",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                },
                {
                  "id": "index-docs",
                  "name": "the board-index/1 documents and records",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                },
                {
                  "id": "tokens-docs",
                  "name": "the board-tokens/1 documents and records",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                },
                {
                  "id": "boards",
                  "name": "the fixture boards' index",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                },
                {
                  "id": "fixtures-test",
                  "name": "the documents' test",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                }
              ],
              "ref": "plan.md#s4--the-documents-to-test-against",
              "started": "2026-12-20T16:57:45Z",
              "finished": "2026-12-20T17:02:02Z",
              "report": "contract/fixtures/ holds the documents every module is tested against: for board-elements/1, 5 valid, 19 invalid and 11 newer documents; for board-index/1, 2, 11 and 2; for board-tokens/1, 1, 6 and 2; each folder with its record beside it, and the fixture boards' index, which lists no board yet. Every one of the 38 terms, every shared field, placement, action and board kind stands in a valid document. Each invalid document gives one error of its record's keyword at its record's place, or breaks its one rule beyond the schema; each newer document is refused only where its record says it is newer. The documents' test passes its nine cases on Node 22.24.0, and the type check passes."
            },
            {
              "id": "S5",
              "name": "The vocabulary check",
              "state": "done",
              "rows": [
                "vocabulary-check"
              ],
              "brief": "Every kind of the contract a term of SpartanUI's vocabulary, and every term a kind",
              "kind": "work",
              "steps": [
                {
                  "id": "copy",
                  "name": "the pinned copy of ui.md and its record",
                  "state": "done",
                  "finished": "2026-12-20T17:02:02Z"
                },
                {
                  "id": "vocabulary-test",
                  "name": "the vocabulary's tests, in the gating set and the integration set",
                  "state": "done",
                  "finished": "2026-12-20T17:02:36Z"
                }
              ],
              "ref": "plan.md#s5--the-vocabulary-check",
              "started": "2026-12-20T17:02:02Z",
              "finished": "2026-12-20T17:02:36Z",
              "report": "contract/vocabulary/ holds a byte-for-byte copy of SpartanUI's docs/nomenclature/ui.md at commit 721762d, with the record of where it was copied from and its SHA-256, which was computed and found equal to the planned one before the copy was written. The vocabulary's test passes its three cases on Node 22.24.0: the copy is verbatim, each of the contract's 38 kinds is a term of the vocabulary, and each of the copy's 38 terms is a kind of the contract. It was run reading the pinned copy and, with SPARTAN_CHECKOUT_SPARTANUI set, reading a SpartanUI checkout. The package's whole run is now 47 cases, all passing."
            },
            {
              "id": "S6",
              "name": "The documents",
              "state": "done",
              "rows": [
                "documents",
                "versions"
              ],
              "brief": "The contract's README, the README, the contributing guide's path rule, the CHANGELOG and the foundation's first runs recorded",
              "kind": "work",
              "steps": [
                {
                  "id": "contract-readme",
                  "name": "contract/README.md",
                  "state": "done",
                  "finished": "2026-12-20T17:05:10Z"
                },
                {
                  "id": "readme",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-20T17:05:10Z"
                },
                {
                  "id": "contributing",
                  "name": "the path rule in CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-20T17:05:10Z"
                },
                {
                  "id": "changelog",
                  "name": "CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-20T17:05:10Z"
                },
                {
                  "id": "foundation",
                  "name": "the foundation's consequences.md",
                  "state": "done",
                  "finished": "2026-12-20T17:05:10Z"
                }
              ],
              "ref": "plan.md#s6--the-documents",
              "started": "2026-12-20T17:02:36Z",
              "finished": "2026-12-20T17:05:21Z",
              "report": "contract/README.md is rewritten for what landed: the folders, the schemas, the rule for versions in full, the form of a board-elements/1 document, the rules beyond the schemas by their ids, the documents under one address with the rule for a key, the token sets, the documents to test against and the vocabulary check with how the copy is refreshed. The README's status and its line on contract/ describe what exists, CONTRIBUTING.md gains the path rule for the contract's tests, and the CHANGELOG has the unit's entry under Unreleased. The repository foundation's record takes its three additions: the closed mark on the follow-up its first runs close, the dated note that its assumptions P2, P4, P5 and P6 held, and the link to pull request 37; no other line of it changed."
            },
            {
              "id": "S7",
              "name": "The checks",
              "state": "done",
              "rows": [],
              "brief": "From a clean copy the install, the test sets and the type check pass, each case is seen failing once, and the scans and links are clean",
              "kind": "check",
              "steps": [
                {
                  "id": "clean-copy",
                  "name": "npm ci, npm test and npm run typecheck from a clean copy",
                  "state": "done",
                  "finished": "2026-12-20T17:06:42Z"
                },
                {
                  "id": "failing",
                  "name": "each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-20T17:07:03Z"
                },
                {
                  "id": "scan",
                  "name": "the commit scan and the word search",
                  "state": "done",
                  "finished": "2026-12-20T17:07:38Z"
                },
                {
                  "id": "links",
                  "name": "every relative and outside link checked",
                  "state": "done",
                  "finished": "2026-12-20T17:08:09Z"
                }
              ],
              "ref": "plan.md#s7--the-checks",
              "started": "2026-12-20T17:05:21Z",
              "finished": "2026-12-20T17:08:36Z",
              "report": "From a clean copy of the tree (133 files, no node_modules), on Linux with Node 22.24.0: npm ci installed nine packages from the lock file; npm test passed its 47 cases, the foundation's 15 and the contract's 32; each of the six set scripts passed; the type check exited 0 and lists the five files of test/gating/contract/ among its inputs. Each of the 28 planted changes failed its case, and the other cases the plan names, and every case passed again once it was undone. The commit scan with its four lists found nothing in the unit's files, and the word search found none of the barred names save the one identifier the plan excepts, in the plan alone. Every relative link resolves; the outside links on this repository's pages answered, and those to other hosts could not be requested from the build's machine. Nothing was run on Windows or on Node 22.12.0: those are continuous integration's two runs on the pull request.",
              "result": "passed"
            }
          ],
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Correct three rows of the plan's table",
                "state": "done",
                "finished": "2026-12-20T21:20:14Z",
                "report": "The three rows of the plan's table of invalid documents now name a Button, as the documents hold. Nothing else changed. The tests were run again: 59 cases, 58 pass and one is skipped by design, and the type check passes."
              }
            ]
          },
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T21:22:48Z",
                "finished": "2026-12-20T21:35:59Z",
                "report": "The documentation check found fourteen places where a comment of the tests' helper, a schema's description or a record's line leaves something out or says it inexactly. They are being corrected; no behaviour changes."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-20T21:35:59Z",
                "finished": "2026-12-20T22:01:43Z",
                "report": "The comments of the tests' helper and of the test files, and the descriptions in the three schemas, now say exactly what each function, list and field does; two looks found fourteen places each. No behaviour changed: the tests and the type check still pass, and the schemas differ only in their descriptions. The plan is reconciled with the build next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan and its consequences",
                "state": "done",
                "started": "2026-12-20T22:01:43Z",
                "finished": "2026-12-20T22:43:20Z",
                "report": "The record of the build and the consequences are reconciled with the tree: eight of the nine acceptance items are met, and the ninth, the two runs on Linux and Windows, is settled by the pull request. Seven departures from the plan's wording are recorded, each with its reason, and every point the reviews left open is settled as a follow-up or a known gap. The README and the CHANGELOG are checked next."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-20T22:43:20Z",
                "finished": "2026-12-20T22:45:34Z",
                "report": "The README, CONTRIBUTING and the CHANGELOG entry hold against the tree as built and needed no change. The region markers in the three long test files now take the form the organization's rule gives."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-20T22:45:36Z",
                "finished": "2026-12-20T22:58:10Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-20T22:58:10Z",
                "finished": "2026-12-20T22:58:17Z"
              }
            ]
          },
          "history": {
            "sizing": [
              {
                "since": null,
                "ended": "2026-12-20T14:12:14Z",
                "endedBy": "sized",
                "to": "interview"
              }
            ],
            "interview": [
              {
                "since": "2026-12-20T14:12:14Z",
                "ended": "2026-12-20T14:39:01Z",
                "endedBy": "halted",
                "to": "interview",
                "event": {
                  "name": "sized",
                  "at": "2026-12-20T14:12:14Z"
                },
                "detail": "Sized; the interview starts.",
                "interview": [
                  {
                    "text": "How should the tests check the schemas and the fixtures, given that the tests run today with nothing installed?",
                    "options": [
                      "A widely used validator installed and run inside the test sets",
                      "A widely used validator as a check of its own after the install",
                      "A validator of the schemas own keywords, written in the repository"
                    ],
                    "answer": null,
                    "asked": "2026-12-20T14:39:01Z",
                    "answered": "2026-12-20T14:56:12Z"
                  },
                  {
                    "text": "May the committed text of this work use the names the vocabulary file does not hold yet?",
                    "options": [
                      "Word around them, as the repository foundation did",
                      "Use them now, with a dated note in the design",
                      "Wait until the vocabulary file holds them",
                      "Build with them now and land once the vocabulary file holds them"
                    ],
                    "answer": null,
                    "asked": "2026-12-20T14:39:01Z",
                    "answered": "2026-12-20T14:56:12Z"
                  }
                ],
                "held": true
              }
            ],
            "research": [
              {
                "since": "2026-12-20T14:56:12Z",
                "ended": "2026-12-20T15:36:45Z",
                "endedBy": "researched",
                "to": "plan",
                "event": {
                  "name": "verification-started",
                  "at": "2026-12-20T15:08:42Z"
                },
                "detail": "Research: verifying 3 findings.",
                "research": {
                  "phase": "complete",
                  "drafted": 3,
                  "since": {
                    "planning": "2026-12-20T14:56:14Z",
                    "research": "2026-12-20T14:56:30Z",
                    "verification": "2026-12-20T15:08:42Z",
                    "complete": "2026-12-20T15:36:45Z"
                  }
                },
                "questions": [
                  {
                    "question": "schema-dialect-and-validation",
                    "rows": [
                      "element-schema",
                      "index-schema",
                      "fixtures",
                      "versions"
                    ],
                    "findings": "research/schema-dialect-and-validation.md",
                    "state": "complete",
                    "started": "2026-12-20T14:56:30Z",
                    "returned": "2026-12-20T15:08:35Z"
                  },
                  {
                    "question": "element-json-form",
                    "rows": [
                      "element-schema",
                      "versions"
                    ],
                    "findings": "research/element-json-form.md",
                    "state": "complete",
                    "started": "2026-12-20T14:56:30Z",
                    "returned": "2026-12-20T15:08:37Z"
                  },
                  {
                    "question": "index-name-and-keys",
                    "rows": [
                      "store-layout",
                      "index-schema"
                    ],
                    "findings": "research/index-name-and-keys.md",
                    "state": "complete",
                    "started": "2026-12-20T14:56:30Z",
                    "returned": "2026-12-20T15:08:38Z"
                  }
                ]
              }
            ],
            "plan": [
              {
                "since": "2026-12-20T15:36:45Z",
                "ended": "2026-12-20T16:48:36Z",
                "endedBy": "plan-accepted",
                "to": "branch",
                "event": {
                  "name": "plan-stage",
                  "at": "2026-12-20T16:47:50Z"
                },
                "detail": "The plan is accepted in seven stages, each field's default stated in the schemas and held by the tests, and the consequences record the seams the contract fixes for the JavaScript and Kotlin units, the follow-ups and the known gaps.",
                "plan": {
                  "state": "re-pass",
                  "from": "parent",
                  "since": "2026-12-20T15:36:45Z",
                  "stages": [
                    {
                      "id": "re-pass",
                      "state": "done",
                      "started": "2026-12-20T15:36:45Z",
                      "finished": "2026-12-20T15:42:42Z",
                      "report": "The slice holds against main as the repository foundation was built, and its open points are settled: the schemas in JSON Schema 2020-12 checked by Ajv 8.20.0 in the package's tests, the form of an element, and the index's name and keys."
                    },
                    {
                      "id": "write",
                      "state": "done",
                      "started": "2026-12-20T15:42:42Z",
                      "finished": "2026-12-20T16:07:52Z",
                      "report": "The draft makes the contract in seven stages: Ajv 8.20.0 pinned and installed before the test sets in both runs of continuous integration, the three schemas, the token document, the documents to test against, the check of the kinds against SpartanUI's vocabulary, the documents with the repository foundation's record of its first runs, and a final check."
                    },
                    {
                      "id": "check",
                      "state": "done",
                      "started": "2026-12-20T16:07:52Z",
                      "finished": "2026-12-20T16:40:04Z",
                      "report": "The plan is accepted: the contract publishes nothing yet, pins the form of its three schemas, the rules beyond them, the documents to test against and the token document for the JavaScript and Kotlin units that read them, and records what its tests do not hold.",
                      "result": "accepted"
                    },
                    {
                      "id": "consequences",
                      "state": "done",
                      "started": "2026-12-20T16:40:04Z",
                      "finished": "2026-12-20T16:47:50Z",
                      "report": "The plan is accepted in seven stages, each field's default stated in the schemas and held by the tests, and the consequences record the seams the contract fixes for the JavaScript and Kotlin units, the follow-ups and the known gaps."
                    },
                    {
                      "id": "report",
                      "state": "done",
                      "started": "2026-12-20T16:47:50Z",
                      "finished": "2026-12-20T16:48:36Z",
                      "report": "The plan is accepted with no call left open: seven stages, from the validator and continuous integration through the three schemas, the token sets, the documents the tests run against and the vocabulary check, to a final check; what the change leaves behind is recorded."
                    }
                  ]
                }
              }
            ],
            "branch": [
              {
                "since": "2026-12-20T16:48:36Z",
                "ended": "2026-12-20T16:49:04Z",
                "endedBy": "branch-cut",
                "to": "implementation",
                "event": {
                  "name": "plan-accepted",
                  "at": "2026-12-20T16:48:36Z"
                },
                "detail": "The plan is accepted with no call left open: seven stages, from the validator and continuous integration through the three schemas, the token sets, the documents the tests run against and the vocabulary check, to a final check; what the change leaves behind is recorded.",
                "branch": "feat/issue-5-contract"
              }
            ],
            "implementation": [
              {
                "since": "2026-12-20T16:49:04Z",
                "ended": "2026-12-20T17:10:44Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T17:08:36Z",
                  "note": "S7 reported done; Quality Review next"
                },
                "detail": "From a clean copy of the tree (133 files, no node_modules), on Linux with Node 22.24.0: npm ci installed nine packages from the lock file; npm test passed its 47 cases, the foundation's 15 and the contract's 32; each of the six set scripts passed; the type check exited 0 and lists the five files of test/gating/contract/ among its inputs. Each of the 28 planted changes failed its case, and the other cases the plan names, and every case passed again once it was undone. The commit scan with its four lists found nothing in the unit's files, and the word search found none of the barred names save the one identifier the plan excepts, in the plan alone. Every relative link resolves; the outside links on this repository's pages answered, and those to other hosts could not be requested from the build's machine. Nothing was run on Windows or on Node 22.12.0: those are continuous integration's two runs on the pull request.",
                "stages": [
                  {
                    "id": "S1",
                    "name": "The validator",
                    "state": "done",
                    "rows": [
                      "fixtures",
                      "documents"
                    ],
                    "brief": "Ajv pinned for the tests, installed before the test sets in both runs, and the rules on installs revised",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "pin",
                        "name": "Ajv 8.20.0, the manifest and the lock file together",
                        "state": "done",
                        "finished": "2026-12-20T16:50:41Z"
                      },
                      {
                        "id": "ci",
                        "name": "the install before the test sets in both runs, and the workflow's comments",
                        "state": "done",
                        "finished": "2026-12-20T16:50:45Z"
                      },
                      {
                        "id": "rules",
                        "name": "the coding rule on tests, the commands and the lines on installs",
                        "state": "done",
                        "finished": "2026-12-20T16:50:45Z"
                      }
                    ],
                    "ref": "plan.md#s1--the-validator",
                    "started": "2026-12-20T16:49:04Z",
                    "finished": "2026-12-20T16:50:57Z",
                    "report": "Ajv 8.20.0 is pinned exactly as a development dependency of dashboards-js, with its four packages in the lock file at the versions planned (fast-deep-equal 3.1.3, fast-uri 3.1.9, json-schema-traverse 1.0.0, require-from-string 2.0.2), installed from a tree with no node_modules: nine packages in all. The workflow installs before the test sets in both runs, with no condition on the install or on the test sets, and the type check keeps its condition. CONTRIBUTING.md and the README now say that npm ci comes first. After npm ci, npm test passes on Node 22.24.0 with the fifteen gating cases the tree already had."
                  },
                  {
                    "id": "S2",
                    "name": "The schemas",
                    "state": "done",
                    "rows": [
                      "element-schema",
                      "index-schema",
                      "store-layout",
                      "versions"
                    ],
                    "brief": "The three schemas of the contract, valid 2020-12 that compiles strictly, with the layout's key rule and each field's default",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "elements",
                        "name": "board-elements/1",
                        "state": "done",
                        "finished": "2026-12-20T16:55:17Z"
                      },
                      {
                        "id": "index",
                        "name": "board-index/1 and the key rule",
                        "state": "done",
                        "finished": "2026-12-20T16:55:17Z"
                      },
                      {
                        "id": "tokens-schema",
                        "name": "board-tokens/1",
                        "state": "done",
                        "finished": "2026-12-20T16:55:17Z"
                      },
                      {
                        "id": "support",
                        "name": "the tests' helper module",
                        "state": "done",
                        "finished": "2026-12-20T16:55:31Z"
                      },
                      {
                        "id": "schema-test",
                        "name": "the schemas' test",
                        "state": "done",
                        "finished": "2026-12-20T16:56:42Z"
                      }
                    ],
                    "ref": "plan.md#s2--the-schemas",
                    "started": "2026-12-20T16:50:57Z",
                    "finished": "2026-12-20T16:56:42Z",
                    "report": "The three schemas are in contract/schema/: board-elements/1 (31 kinds of element, 7 marks, 7 actions and 4 placements, each union told apart by its kind), board-index/1 with the rule for a data document's key, and board-tokens/1. Each is valid JSON Schema 2020-12 and compiles under Ajv's strict mode; board-elements/1 states its twelve defaults and board-index/1 its one. The tests' helper module and the schemas' test are in dashboards-js/test/gating/contract/: 14 cases pass on Node 22.24.0, the key's rule accepting its 15 keys and refusing its 31, and the type check passes over both files. Three small departures from the plan's letter in the helper module are recorded."
                  },
                  {
                    "id": "S3",
                    "name": "The token sets and the palette",
                    "state": "done",
                    "rows": [
                      "tokens"
                    ],
                    "brief": "The boards' tones, text roles and states as one document, held to the colour coding",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "tokens",
                        "name": "contract/tokens/tokens.json",
                        "state": "done",
                        "finished": "2026-12-20T16:56:49Z"
                      },
                      {
                        "id": "tokens-test",
                        "name": "the tokens' test",
                        "state": "done",
                        "finished": "2026-12-20T16:57:45Z"
                      }
                    ],
                    "ref": "plan.md#s3--the-token-sets-and-the-palette",
                    "started": "2026-12-20T16:56:42Z",
                    "finished": "2026-12-20T16:57:45Z",
                    "report": "contract/tokens/tokens.json holds the 43 tones, each with its light and its dark value, the seven text roles and the two states, at the values planned. Its test passes its six cases on Node 22.24.0: the document is valid and holds each name once, the twelve system slots stand at the colour coding's values, none is in a status spectrum, each is at least 3:1 against its theme's surface, the names equal those of board-elements/1 in the same order, and each ramp tone is its share of the plain ink mixed into the surface, a half rounded up."
                  },
                  {
                    "id": "S4",
                    "name": "The documents to test against",
                    "state": "done",
                    "rows": [
                      "fixtures",
                      "versions",
                      "store-layout"
                    ],
                    "brief": "Valid, invalid and newer documents for each schema, and the fixture boards' empty index, each held to its record",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "elements-docs",
                        "name": "the board-elements/1 documents and records",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      },
                      {
                        "id": "index-docs",
                        "name": "the board-index/1 documents and records",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      },
                      {
                        "id": "tokens-docs",
                        "name": "the board-tokens/1 documents and records",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      },
                      {
                        "id": "boards",
                        "name": "the fixture boards' index",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      },
                      {
                        "id": "fixtures-test",
                        "name": "the documents' test",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      }
                    ],
                    "ref": "plan.md#s4--the-documents-to-test-against",
                    "started": "2026-12-20T16:57:45Z",
                    "finished": "2026-12-20T17:02:02Z",
                    "report": "contract/fixtures/ holds the documents every module is tested against: for board-elements/1, 5 valid, 19 invalid and 11 newer documents; for board-index/1, 2, 11 and 2; for board-tokens/1, 1, 6 and 2; each folder with its record beside it, and the fixture boards' index, which lists no board yet. Every one of the 38 terms, every shared field, placement, action and board kind stands in a valid document. Each invalid document gives one error of its record's keyword at its record's place, or breaks its one rule beyond the schema; each newer document is refused only where its record says it is newer. The documents' test passes its nine cases on Node 22.24.0, and the type check passes."
                  },
                  {
                    "id": "S5",
                    "name": "The vocabulary check",
                    "state": "done",
                    "rows": [
                      "vocabulary-check"
                    ],
                    "brief": "Every kind of the contract a term of SpartanUI's vocabulary, and every term a kind",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "copy",
                        "name": "the pinned copy of ui.md and its record",
                        "state": "done",
                        "finished": "2026-12-20T17:02:02Z"
                      },
                      {
                        "id": "vocabulary-test",
                        "name": "the vocabulary's test",
                        "state": "done",
                        "finished": "2026-12-20T17:02:36Z"
                      }
                    ],
                    "ref": "plan.md#s5--the-vocabulary-check",
                    "started": "2026-12-20T17:02:02Z",
                    "finished": "2026-12-20T17:02:36Z",
                    "report": "contract/vocabulary/ holds a byte-for-byte copy of SpartanUI's docs/nomenclature/ui.md at commit 721762d, with the record of where it was copied from and its SHA-256, which was computed and found equal to the planned one before the copy was written. The vocabulary's test passes its three cases on Node 22.24.0: the copy is verbatim, each of the contract's 38 kinds is a term of the vocabulary, and each of the copy's 38 terms is a kind of the contract. It was run reading the pinned copy and, with SPARTAN_CHECKOUT_SPARTANUI set, reading a SpartanUI checkout. The package's whole run is now 47 cases, all passing."
                  },
                  {
                    "id": "S6",
                    "name": "The documents",
                    "state": "done",
                    "rows": [
                      "documents",
                      "versions"
                    ],
                    "brief": "The contract's README, the README, the contributing guide's path rule, the CHANGELOG and the foundation's first runs recorded",
                    "kind": "work",
                    "steps": [
                      {
                        "id": "contract-readme",
                        "name": "contract/README.md",
                        "state": "done",
                        "finished": "2026-12-20T17:05:10Z"
                      },
                      {
                        "id": "readme",
                        "name": "README.md",
                        "state": "done",
                        "finished": "2026-12-20T17:05:10Z"
                      },
                      {
                        "id": "contributing",
                        "name": "the path rule in CONTRIBUTING.md",
                        "state": "done",
                        "finished": "2026-12-20T17:05:10Z"
                      },
                      {
                        "id": "changelog",
                        "name": "CHANGELOG.md",
                        "state": "done",
                        "finished": "2026-12-20T17:05:10Z"
                      },
                      {
                        "id": "foundation",
                        "name": "the foundation's consequences.md",
                        "state": "done",
                        "finished": "2026-12-20T17:05:10Z"
                      }
                    ],
                    "ref": "plan.md#s6--the-documents",
                    "started": "2026-12-20T17:02:36Z",
                    "finished": "2026-12-20T17:05:21Z",
                    "report": "contract/README.md is rewritten for what landed: the folders, the schemas, the rule for versions in full, the form of a board-elements/1 document, the rules beyond the schemas by their ids, the documents under one address with the rule for a key, the token sets, the documents to test against and the vocabulary check with how the copy is refreshed. The README's status and its line on contract/ describe what exists, CONTRIBUTING.md gains the path rule for the contract's tests, and the CHANGELOG has the unit's entry under Unreleased. The repository foundation's record takes its three additions: the closed mark on the follow-up its first runs close, the dated note that its assumptions P2, P4, P5 and P6 held, and the link to pull request 37; no other line of it changed."
                  },
                  {
                    "id": "S7",
                    "name": "The checks",
                    "state": "done",
                    "rows": [],
                    "brief": "From a clean copy the install, the test sets and the type check pass, each case is seen failing once, and the scans and links are clean",
                    "kind": "check",
                    "steps": [
                      {
                        "id": "clean-copy",
                        "name": "npm ci, npm test and npm run typecheck from a clean copy",
                        "state": "done",
                        "finished": "2026-12-20T17:06:42Z"
                      },
                      {
                        "id": "failing",
                        "name": "each case seen failing once",
                        "state": "done",
                        "finished": "2026-12-20T17:07:03Z"
                      },
                      {
                        "id": "scan",
                        "name": "the commit scan and the word search",
                        "state": "done",
                        "finished": "2026-12-20T17:07:38Z"
                      },
                      {
                        "id": "links",
                        "name": "every link resolves",
                        "state": "done",
                        "finished": "2026-12-20T17:08:09Z"
                      }
                    ],
                    "ref": "plan.md#s7--the-checks",
                    "started": "2026-12-20T17:05:21Z",
                    "finished": "2026-12-20T17:08:36Z",
                    "report": "From a clean copy of the tree (133 files, no node_modules), on Linux with Node 22.24.0: npm ci installed nine packages from the lock file; npm test passed its 47 cases, the foundation's 15 and the contract's 32; each of the six set scripts passed; the type check exited 0 and lists the five files of test/gating/contract/ among its inputs. Each of the 28 planted changes failed its case, and the other cases the plan names, and every case passed again once it was undone. The commit scan with its four lists found nothing in the unit's files, and the word search found none of the barred names save the one identifier the plan excepts, in the plan alone. Every relative link resolves; the outside links on this repository's pages answered, and those to other hosts could not be requested from the build's machine. Nothing was run on Windows or on Node 22.12.0: those are continuous integration's two runs on the pull request.",
                    "result": "passed"
                  }
                ]
              }
            ],
            "qa": [
              {
                "since": "2026-12-20T17:10:44Z",
                "ended": "2026-12-20T17:34:39Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T17:10:44Z",
                  "note": "Quality Review 1: running"
                },
                "detail": "Quality Review 1 running.",
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T17:34:39Z",
                    "findings": {
                      "documentation": 0,
                      "test": 6,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 7
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Six test findings and one in the code: most single requirements of the three schemas, the patterns and half the branches of the rules beyond them could change with no case failing; the core was held as a short list of banned keywords; with a SpartanUI checkout beside the repository the kinds were never held to the pinned copy; two fields stood in no valid document; and the contract did not say which key a refusal of a key used twice names. The plan was revised first, and the fixes added the requirement lists, a closed list of keywords, an invalid document for each branch, the integration case for the checkout and the order of keys."
                  }
                ]
              },
              {
                "since": "2026-12-20T18:48:28Z",
                "ended": "2026-12-20T19:16:07Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T18:48:28Z",
                  "note": "Quality Review 2: running"
                },
                "detail": "Quality Review 2 running.",
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T19:16:07Z",
                    "findings": {
                      "documentation": 0,
                      "test": 3,
                      "code": 3
                    },
                    "severity": {
                      "minor": 2,
                      "other": 4
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Three test findings and three in the code: the form each field refers to, each default's value and which documents the folders must hold were held by no case; the contract did not say whether the rules reach what an element of a later kind holds; one invalid document's title named the opposite case; and the README's list of what two schemas agree on lacked the board kinds. The plan was revised first, and the fixes added those holds, the list of every folder's files with their SHA-256, the rule for a later kind's element, the title and the README's sentence."
                  }
                ]
              },
              {
                "since": "2026-12-20T20:38:43Z",
                "ended": "2026-12-20T21:20:11Z",
                "endedBy": "qa-pass",
                "to": "remediation",
                "event": {
                  "name": "qa-pass",
                  "at": "2026-12-20T20:38:43Z",
                  "note": "Quality Review 3: running"
                },
                "detail": "Quality Review 3 running.",
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T21:20:11Z",
                    "findings": {
                      "documentation": 0,
                      "test": 0,
                      "code": 1
                    },
                    "severity": {
                      "minor": 1,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "note": "No test finding and one in the code: three rows of the plan's table of invalid documents named a Chip where the documents hold a Button. It was corrected on the spot in the plan; nothing under the contract or the package changed, and 58 cases pass with one skipped by design."
                  }
                ]
              }
            ],
            "remediation": [
              {
                "since": "2026-12-20T17:34:39Z",
                "ended": "2026-12-20T18:48:28Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T18:48:25Z",
                  "note": "2 of 2 stages done"
                },
                "detail": "The twelve fixes are built. The tests now run 57 cases: 56 pass and one, the check against a sibling vocabulary checkout, is skipped where none stands and passes where one does. The type check passes, and each of the 45 planted changes failed the cases the plan names.",
                "remediation": {
                  "pass": 1,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for the review's findings",
                      "state": "done",
                      "started": "2026-12-20T17:35:11Z",
                      "finished": "2026-12-20T18:33:27Z",
                      "report": "The plan now takes all seven findings of the first review: each schema's requirements and patterns are held place by place, every branch of each rule has an invalid document, the schemas keep to a closed list of keywords, the kinds are always checked against the pinned vocabulary copy, and the contract states the order in which keys are counted."
                    },
                    {
                      "name": "Build the fixes",
                      "state": "done",
                      "started": "2026-12-20T18:33:27Z",
                      "finished": "2026-12-20T18:48:25Z",
                      "report": "The twelve fixes are built. The tests now run 57 cases: 56 pass and one, the check against a sibling vocabulary checkout, is skipped where none stands and passes where one does. The type check passes, and each of the 45 planted changes failed the cases the plan names."
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 1,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T17:34:39Z",
                    "findings": {
                      "documentation": 0,
                      "test": 6,
                      "code": 1
                    },
                    "severity": {
                      "minor": 0,
                      "other": 7
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Six test findings and one in the code: most single requirements of the three schemas, the patterns and half the branches of the rules beyond them could change with no case failing; the core was held as a short list of banned keywords; with a SpartanUI checkout beside the repository the kinds were never held to the pinned copy; two fields stood in no valid document; and the contract did not say which key a refusal of a key used twice names. The plan was revised first, and the fixes added the requirement lists, a closed list of keywords, an invalid document for each branch, the integration case for the checkout and the order of keys."
                  }
                ]
              },
              {
                "since": "2026-12-20T19:16:07Z",
                "ended": "2026-12-20T20:38:43Z",
                "endedBy": "qa-pass",
                "to": "qa",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T20:38:41Z",
                  "note": "2 of 2 stages done"
                },
                "detail": "The ten fixes are built. The tests now run 59 cases: 58 pass and one, the check against a sibling vocabulary checkout, is skipped where none stands and passes where one does. The type check passes, in the tree and in a clean copy installed from the lock file. Each of the 73 planted changes failed the cases the plan names, and the build no longer departs from the plan.",
                "remediation": {
                  "pass": 2,
                  "route": "re-plan-then-remediation",
                  "steps": [
                    {
                      "name": "Revise the plan for the second review's findings",
                      "state": "done",
                      "started": "2026-12-20T19:16:10Z",
                      "finished": "2026-12-20T20:29:17Z",
                      "report": "The plan now takes the second review's six findings: the tests hold each field's form and each default's value by its place, a list holds every recorded document, and the contract states that a reader reads an element of a kind it does not know for its kind and key alone. Every sentence that says a test holds something was checked by a planted change or narrowed."
                    },
                    {
                      "name": "Build the fixes",
                      "state": "done",
                      "started": "2026-12-20T20:29:17Z",
                      "finished": "2026-12-20T20:38:41Z",
                      "report": "The ten fixes are built. The tests now run 59 cases: 58 pass and one, the check against a sibling vocabulary checkout, is skipped where none stands and passes where one does. The type check passes, in the tree and in a clean copy installed from the lock file. Each of the 73 planted changes failed the cases the plan names, and the build no longer departs from the plan."
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 2,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T19:16:07Z",
                    "findings": {
                      "documentation": 0,
                      "test": 3,
                      "code": 3
                    },
                    "severity": {
                      "minor": 2,
                      "other": 4
                    },
                    "route": "re-plan-then-remediation",
                    "note": "Three test findings and three in the code: the form each field refers to, each default's value and which documents the folders must hold were held by no case; the contract did not say whether the rules reach what an element of a later kind holds; one invalid document's title named the opposite case; and the README's list of what two schemas agree on lacked the board kinds. The plan was revised first, and the fixes added those holds, the list of every folder's files with their SHA-256, the rule for a later kind's element, the title and the README's sentence."
                  }
                ]
              },
              {
                "since": "2026-12-20T21:20:11Z",
                "ended": "2026-12-20T21:22:48Z",
                "endedBy": "document",
                "to": "document",
                "event": {
                  "name": "implementation-stage",
                  "at": "2026-12-20T21:20:14Z",
                  "note": "1 of 1 stage done"
                },
                "detail": "The three rows of the plan's table of invalid documents now name a Button, as the documents hold. Nothing else changed. The tests were run again: 59 cases, 58 pass and one is skipped by design, and the type check passes.",
                "remediation": {
                  "pass": 3,
                  "route": "on-the-spot",
                  "steps": [
                    {
                      "name": "Correct three rows of the plan's table",
                      "state": "done",
                      "finished": "2026-12-20T21:20:14Z",
                      "report": "The three rows of the plan's table of invalid documents now name a Button, as the documents hold. Nothing else changed. The tests were run again: 59 cases, 58 pass and one is skipped by design, and the type check passes."
                    }
                  ]
                },
                "qa": [
                  {
                    "pass": 3,
                    "verdict": "changes-requested",
                    "date": "2026-12-20",
                    "at": "2026-12-20T21:20:11Z",
                    "findings": {
                      "documentation": 0,
                      "test": 0,
                      "code": 1
                    },
                    "severity": {
                      "minor": 1,
                      "other": 0
                    },
                    "route": "on-the-spot",
                    "note": "No test finding and one in the code: three rows of the plan's table of invalid documents named a Chip where the documents hold a Button. It was corrected on the spot in the plan; nothing under the contract or the package changed, and 58 cases pass with one skipped by design."
                  }
                ]
              }
            ]
          },
          "rowNames": {
            "element-schema": "The `board-elements/1` schema",
            "index-schema": "The `board-index/1` schema",
            "store-layout": "The store layout",
            "tokens": "The token sets and the palette",
            "fixtures": "The valid and invalid fixtures",
            "versions": "The rule for versions",
            "vocabulary-check": "The element kinds held to the vocabulary",
            "documents": "The README, `contract/README.md` and the CHANGELOG"
          }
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
            }
          ],
          "activeMs": 24803000,
          "untimed": 1,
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
          "merged": null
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
        "state": "pending",
        "summary": "#5's run has started; it is not merged yet."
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
        "folder": null,
        "board": null,
        "dates": {
          "created": "2026-12-20",
          "landed": null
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
        "summary": "Filed as #6; its run has not started."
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
    "repoBoard": "../../dashboards/index.html"
  }
}
);
