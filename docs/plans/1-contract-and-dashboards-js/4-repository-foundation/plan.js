/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 4,
  "slug": "4-repository-foundation",
  "folder": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation",
  "kind": "issue",
  "title": "The repository and the JavaScript package",
  "issueTitle": "The repository and the JavaScript package",
  "function": "The repository holds its licence, a README that is its title alone, and its systems design. This unit lays the root files (the README, `CHANGELOG.md` with its Unreleased section, `CONTRIBUTING.md` with the four version lines, `.gitignore`, `.gitattributes` and `.editorconfig`), the `dashboards-js` package, empty at `0.1.0-SNAPSHOT`, with one folder per named test set, its type check and its job in continuous integration, and `contract/` and `docs/` as empty folders with their READMEs, and it names the repository settings to apply. It is unit 1 of #1 and waits for nothing.",
  "status": "built",
  "sized": "2026-12-20T01:34:57Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-4-repository-foundation",
  "baseline": {
    "ref": "main",
    "sha": "3be708d",
    "date": "2026-12-19"
  },
  "asBuilt": {
    "sha": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7",
    "merge": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7",
    "pr": 37,
    "date": "2026-12-20",
    "at": "2026-12-20T14:07:29Z",
    "commits": [
      {
        "sha": "5f49fb6",
        "at": "2026-12-20T02:11:10Z",
        "step": "research"
      },
      {
        "sha": "7a5038b",
        "at": "2026-12-20T02:22:54Z",
        "step": "research"
      },
      {
        "sha": "51b608b",
        "at": "2026-12-20T02:45:27Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "3be708d",
        "merge": "0b137e8",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 41,
        "add": 43984,
        "del": 1,
        "byKind": {
          "code": {
            "files": 9,
            "add": 355,
            "del": 0
          },
          "build": {
            "files": 6,
            "add": 596,
            "del": 0
          },
          "documents": {
            "files": 13,
            "add": 6158,
            "del": 1
          },
          "boards": {
            "files": 13,
            "add": 36875,
            "del": 0
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 22,
          "add": 42764,
          "del": 0,
          "kinds": {
            "documents": 5889,
            "boards": 36875
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 39553,
              "del": 0,
              "kinds": {
                "documents": 5876,
                "boards": 33677
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 14,
                  "add": 35137,
                  "del": 0,
                  "kinds": {
                    "documents": 5876,
                    "boards": 29261
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/",
                      "files": 11,
                      "add": 22059,
                      "del": 0,
                      "kinds": {
                        "documents": 5876,
                        "boards": 16183
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 3198,
              "del": 0,
              "kinds": {
                "boards": 3198
              },
              "system": null
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 11,
          "add": 810,
          "del": 0,
          "kinds": {
            "code": 355,
            "build": 455
          },
          "system": "dashboards-js",
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 8,
              "add": 333,
              "del": 0,
              "kinds": {
                "code": 333
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 3,
                  "add": 333,
                  "del": 0,
                  "kinds": {
                    "code": 333
                  },
                  "system": "dashboards-js"
                },
                {
                  "path": "dashboards-js/test/component/",
                  "files": 1,
                  "add": 0,
                  "del": 0,
                  "kinds": {
                    "code": 0
                  },
                  "system": "dashboards-js"
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 1,
                  "add": 0,
                  "del": 0,
                  "kinds": {
                    "code": 0
                  },
                  "system": "dashboards-js"
                },
                {
                  "path": "dashboards-js/test/e2e/",
                  "files": 1,
                  "add": 0,
                  "del": 0,
                  "kinds": {
                    "code": 0
                  },
                  "system": "dashboards-js"
                },
                {
                  "path": "dashboards-js/test/integration/",
                  "files": 1,
                  "add": 0,
                  "del": 0,
                  "kinds": {
                    "code": 0
                  },
                  "system": "dashboards-js"
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 1,
                  "add": 0,
                  "del": 0,
                  "kinds": {
                    "code": 0
                  },
                  "system": "dashboards-js"
                }
              ]
            }
          ]
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 79,
          "del": 0,
          "kinds": {
            "build": 79
          },
          "system": null,
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 79,
              "del": 0,
              "kinds": {
                "build": 79
              },
              "system": null
            }
          ]
        },
        {
          "path": "contract/",
          "files": 1,
          "add": 19,
          "del": 0,
          "kinds": {
            "documents": 19
          },
          "system": null
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/dashboard.html",
          "add": 9146,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 8111,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.js",
          "add": 3520,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json",
          "add": 3517,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 3047,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 2727,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 2485,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 2482,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.md",
          "add": 1248,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/superseded/plan-2026-12-20-3.md",
          "add": 1228,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/superseded/plan-2026-12-20-2.md",
          "add": 1167,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/superseded/plan-2026-12-20.md",
          "add": 1060,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 846,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 843,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/research/jsdoc-type-check.md",
          "add": 530,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/package-lock.json",
          "add": 430,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/final-implementation.md",
          "add": 304,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/consequences.md",
          "add": 176,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 166,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/research/README.md",
          "add": 163,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/package.test.js",
          "add": 147,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/tsconfig.test.js",
          "add": 143,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 75,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 65,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/package-lock.test.js",
          "add": 43,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": ".editorconfig",
          "add": 25,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "dashboards-js/package.json",
          "add": 25,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/tsconfig.json",
          "add": 22,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": ".gitattributes",
          "add": 19,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 19,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "contract/README.md",
          "add": 19,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": ".gitignore",
          "add": 18,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/README.md",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 8,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/.gitkeep",
          "add": 0,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/deterministic/.gitkeep",
          "add": 0,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/e2e/.gitkeep",
          "add": 0,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/integration/.gitkeep",
          "add": 0,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/nonfunctional/.gitkeep",
          "add": 0,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "dashboards",
      "name": ".dashboards",
      "slot": 0,
      "top": ".dashboards",
      "status": "built",
      "board": "docs/dashboards/index.html"
    },
    {
      "slug": "dashboards-js",
      "name": "dashboards-js",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": null
    },
    {
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "contract",
      "status": "planned",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-20T14:08:54Z",
    "updated": "2026-12-20T14:08:54Z",
    "detail": "The change is merged to main by pull request 37; its two checks passed on Linux and Windows.",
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
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-20T04:11:08Z"
    },
    "stages": [
      {
        "id": "S1",
        "name": "The root files",
        "state": "done",
        "rows": [
          "root-files"
        ],
        "brief": "Line endings, ignored files and editor settings that every later file follows",
        "kind": "work",
        "steps": [
          {
            "id": "gitattributes",
            "name": ".gitattributes",
            "state": "done",
            "finished": "2026-12-20T03:16:36Z"
          },
          {
            "id": "gitignore",
            "name": ".gitignore",
            "state": "done",
            "finished": "2026-12-20T03:16:36Z"
          },
          {
            "id": "editorconfig",
            "name": ".editorconfig",
            "state": "done",
            "finished": "2026-12-20T03:16:36Z"
          }
        ],
        "ref": "plan.md#s1--the-root-files",
        "started": "2026-12-20T03:15:00Z",
        "finished": "2026-12-20T03:16:36Z",
        "report": "The three root files are in place: .gitattributes gives every text file LF endings on every system, .gitignore keeps node_modules and editor files out and leaves bin/ as source, and .editorconfig sets two spaces, four for Kotlin, and 120 columns."
      },
      {
        "id": "S2",
        "name": "The package and its test sets",
        "state": "done",
        "rows": [
          "js-package",
          "test-sets"
        ],
        "brief": "An empty, private package whose six test sets run with Node alone, its manifest held to module 1's design",
        "kind": "work",
        "steps": [
          {
            "id": "manifest",
            "name": "the package's manifest",
            "state": "done",
            "finished": "2026-12-20T03:17:00Z"
          },
          {
            "id": "sets",
            "name": "the six set folders",
            "state": "done",
            "finished": "2026-12-20T03:17:00Z"
          },
          {
            "id": "gating",
            "name": "the gating test's manifest cases",
            "state": "done",
            "finished": "2026-12-20T03:17:00Z"
          },
          {
            "id": "scripts",
            "name": "the test scripts and the gating case that binds each set to its script",
            "state": "done",
            "finished": "2026-12-20T03:17:14Z"
          }
        ],
        "ref": "plan.md#s2--the-package-and-its-test-sets",
        "started": "2026-12-20T03:16:36Z",
        "finished": "2026-12-20T03:17:14Z",
        "report": "dashboards-js is an empty, private package at 0.1.0-SNAPSHOT with a folder for each of the six test sets. The gating test holds its manifest to six points of the design (name, ES modules, private, the Node floor, no dependency at run time, the version form). npm test and each of the six set scripts pass with nothing installed on Node 22.24.0: six tests in the gating set, none in the other five."
      },
      {
        "id": "S3",
        "name": "The type check",
        "state": "done",
        "rows": [
          "type-check",
          "js-package",
          "test-sets"
        ],
        "brief": "A pinned compiler that checks the package's JSDoc, from a lock file that installs it on every system",
        "kind": "work",
        "steps": [
          {
            "id": "pins",
            "name": "the checker and the Node type definitions, pinned exactly",
            "state": "done",
            "finished": "2026-12-20T03:17:21Z"
          },
          {
            "id": "lock",
            "name": "the lock file, from a clean tree",
            "state": "done",
            "finished": "2026-12-20T03:17:26Z"
          },
          {
            "id": "config",
            "name": "tsconfig.json, the typecheck script, the gating test of tsconfig.json and the manifest's case on the typecheck script",
            "state": "done",
            "finished": "2026-12-20T03:17:39Z"
          },
          {
            "id": "lock-case",
            "name": "the gating cases for exact pins and the lock file, the lock file's in a test file of its own",
            "state": "done",
            "finished": "2026-12-20T03:17:39Z"
          }
        ],
        "ref": "plan.md#s3--the-type-check",
        "started": "2026-12-20T03:17:14Z",
        "finished": "2026-12-20T03:17:46Z",
        "report": "The type check is in place: TypeScript 7.1.2 and the Node 22 type definitions 22.20.8, each pinned exactly, with a lock file written from a tree with no node_modules that lists all 21 compiler packages with their system and processor. TypeScript 7.1.2 accepted every option and library name of the configuration, and npm run typecheck passes with the gating test as its one input. The gating test gained two cases, exact pins and a complete lock file: eight tests pass."
      },
      {
        "id": "S4",
        "name": "Continuous integration",
        "state": "done",
        "rows": [
          "ci-job"
        ],
        "brief": "One job in two runs, on Linux and on Windows at the Node floor, named as the two checks the ruleset on main requires",
        "kind": "work",
        "steps": [
          {
            "id": "workflow",
            "name": "the workflow and its two runs",
            "state": "done",
            "finished": "2026-12-20T03:17:59Z"
          },
          {
            "id": "pins",
            "name": "the actions pinned to release commits",
            "state": "done",
            "finished": "2026-12-20T03:17:59Z"
          }
        ],
        "ref": "plan.md#s4--continuous-integration",
        "started": "2026-12-20T03:17:46Z",
        "finished": "2026-12-20T03:17:59Z",
        "report": "The workflow .github/workflows/ci.yml runs one job, dashboards-js, in two runs, Linux and Windows, at Node 22.12.0: every test set with nothing installed, then on Windows the install from the lock file and the type check. Both actions are pinned to their release commits, and both tags (actions/checkout v7.0.1, actions/setup-node v7.2.0) still name the commits the plan read. The workflow has not run: it first runs when the change is pushed."
      },
      {
        "id": "S5",
        "name": "The documents",
        "state": "done",
        "rows": [
          "readme",
          "changelog",
          "contributing",
          "contract-docs-folders",
          "repository-settings"
        ],
        "brief": "The README, the CHANGELOG, the contributing guide with the version lines and settings, and the two folder READMEs",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "README.md",
            "state": "done",
            "finished": "2026-12-20T03:18:24Z"
          },
          {
            "id": "changelog",
            "name": "CHANGELOG.md",
            "state": "done",
            "finished": "2026-12-20T03:18:24Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md, with the settings to apply",
            "state": "done",
            "finished": "2026-12-20T03:18:51Z"
          },
          {
            "id": "folders",
            "name": "contract/README.md and docs/README.md",
            "state": "done",
            "finished": "2026-12-20T03:19:00Z"
          }
        ],
        "ref": "plan.md#s5--the-documents",
        "started": "2026-12-20T03:17:59Z",
        "finished": "2026-12-20T03:19:00Z",
        "report": "The five documents are written: the README as the first account of the project (the four modules as planned, only dashboards-js existing, and its commands), the CHANGELOG in the Keep a Changelog layout with this unit's entry under Unreleased, the contributing guide (layout, coding rules, commands, the lock file, continuous integration, commit scopes, the four version lines and the repository settings in place, to apply and later), and the READMEs of contract/ and docs/."
      },
      {
        "id": "S6",
        "name": "The checks",
        "state": "done",
        "rows": [],
        "brief": "The test sets pass from a clean copy with Node alone, the type check passes and fails on a planted error, and the scan and the links are clean",
        "kind": "check",
        "steps": [
          {
            "id": "clean-clone",
            "name": "the test sets from a clean copy of the tree, with Node alone",
            "state": "done",
            "finished": "2026-12-20T03:19:09Z"
          },
          {
            "id": "install",
            "name": "npm ci from the lock file",
            "state": "done",
            "finished": "2026-12-20T03:19:10Z"
          },
          {
            "id": "typecheck",
            "name": "the type check passes, and fails on a planted error",
            "state": "done",
            "finished": "2026-12-20T03:19:11Z"
          },
          {
            "id": "scan",
            "name": "the commit scan and the word search",
            "state": "done",
            "finished": "2026-12-20T03:19:40Z"
          },
          {
            "id": "links",
            "name": "every link resolves",
            "state": "done",
            "finished": "2026-12-20T03:20:27Z"
          }
        ],
        "ref": "plan.md#s6--the-checks",
        "started": "2026-12-20T03:19:00Z",
        "finished": "2026-12-20T03:20:34Z",
        "report": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "re-plan-then-remediation",
      "steps": [
        {
          "name": "Revise the plan for the test finding",
          "state": "done",
          "started": "2026-12-20T12:37:46Z",
          "finished": "2026-12-20T12:59:09Z",
          "report": "The plan now has the test of the type check settings refuse a settings file that names its options block more than once, however the name is written, since the compiler would read both blocks."
        },
        {
          "name": "Build the test fix",
          "state": "done",
          "started": "2026-12-20T12:59:09Z",
          "finished": "2026-12-20T13:01:00Z",
          "report": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-20T14:08:54Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T01:34:57Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-20T01:34:57Z",
          "ended": "2026-12-20T02:11:12Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "sized",
            "at": "2026-12-20T01:34:57Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "research": [
        {
          "since": "2026-12-20T02:11:12Z",
          "ended": "2026-12-20T02:34:50Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-20T02:22:56Z"
          },
          "detail": "Research: verifying 1 finding.",
          "research": {
            "phase": "complete",
            "drafted": 1,
            "since": {
              "planning": "2026-12-20T02:11:12Z",
              "research": "2026-12-20T02:11:20Z",
              "verification": "2026-12-20T02:22:56Z",
              "complete": "2026-12-20T02:34:50Z"
            }
          },
          "questions": [
            {
              "question": "jsdoc-type-check",
              "rows": [
                "type-check"
              ],
              "findings": "research/jsdoc-type-check.md",
              "state": "complete",
              "started": "2026-12-20T02:11:20Z",
              "returned": "2026-12-20T02:22:53Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-20T02:34:50Z",
          "ended": "2026-12-20T03:14:57Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-20T03:14:09Z"
          },
          "detail": "The consequences record no published artifact, a change made only of new files but the rewritten README, what each later unit takes from this one, the two issues it unblocks, and five follow-ups, among them the repository settings to apply by hand.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-20T02:34:50Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-20T02:34:50Z",
                "finished": "2026-12-20T02:45:35Z",
                "report": "The unit holds against the repository as it stands, with no change to its scope, and the research settles the type check on the current TypeScript line, pinned exactly."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-20T02:45:35Z",
                "finished": "2026-12-20T02:55:25Z",
                "report": "The draft builds the repository in six stages: the root files, an empty private dashboards-js package with six test sets and one gating test of its manifest and lock file, a type check pinned to TypeScript 7.1.2, one continuous-integration job run on Linux and on Windows at Node 22, the documents, and a final check."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-20T02:55:25Z",
                "finished": "2026-12-20T03:07:47Z",
                "report": "The plan matches the design and the seams of the later units; the check added a gating case for exact pins, made the clean-tree check run before any commit, stated what later units' tests may rely on and fixed wording in the contributing guide, and accepted the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-20T03:07:47Z",
                "finished": "2026-12-20T03:14:09Z",
                "report": "The consequences record no published artifact, a change made only of new files but the rewritten README, what each later unit takes from this one, the two issues it unblocks, and five follow-ups, among them the repository settings to apply by hand."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-20T03:14:09Z",
                "finished": "2026-12-20T03:14:57Z",
                "report": "The plan is accepted with no call left open: six stages, from the root files to a final check, and what the change leaves behind is recorded."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-20T03:14:57Z",
          "ended": "2026-12-20T03:15:00Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-20T03:14:57Z"
          },
          "detail": "The plan is accepted with no call left open: six stages, from the root files to a final check, and what the change leaves behind is recorded.",
          "branch": "feat/issue-4-repository-foundation"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-20T03:15:00Z",
          "ended": "2026-12-20T03:22:33Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T03:20:34Z",
            "note": "S6 reported done; Quality Review next"
          },
          "detail": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
          "stages": [
            {
              "id": "S1",
              "name": "The root files",
              "state": "done",
              "rows": [
                "root-files"
              ],
              "brief": "Line endings, ignored files and editor settings that every later file follows",
              "kind": "work",
              "steps": [
                {
                  "id": "gitattributes",
                  "name": ".gitattributes",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                },
                {
                  "id": "gitignore",
                  "name": ".gitignore",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                },
                {
                  "id": "editorconfig",
                  "name": ".editorconfig",
                  "state": "done",
                  "finished": "2026-12-20T03:16:36Z"
                }
              ],
              "ref": "plan.md#s1--the-root-files",
              "started": "2026-12-20T03:15:00Z",
              "finished": "2026-12-20T03:16:36Z",
              "report": "The three root files are in place: .gitattributes gives every text file LF endings on every system, .gitignore keeps node_modules and editor files out and leaves bin/ as source, and .editorconfig sets two spaces, four for Kotlin, and 120 columns."
            },
            {
              "id": "S2",
              "name": "The package and its test sets",
              "state": "done",
              "rows": [
                "js-package",
                "test-sets"
              ],
              "brief": "An empty, private package whose six test sets run with Node alone, its manifest held to module 1's design",
              "kind": "work",
              "steps": [
                {
                  "id": "manifest",
                  "name": "the package's manifest",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "sets",
                  "name": "the six set folders",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "gating",
                  "name": "the gating test's manifest cases",
                  "state": "done",
                  "finished": "2026-12-20T03:17:00Z"
                },
                {
                  "id": "scripts",
                  "name": "the test scripts",
                  "state": "done",
                  "finished": "2026-12-20T03:17:14Z"
                }
              ],
              "ref": "plan.md#s2--the-package-and-its-test-sets",
              "started": "2026-12-20T03:16:36Z",
              "finished": "2026-12-20T03:17:14Z",
              "report": "dashboards-js is an empty, private package at 0.1.0-SNAPSHOT with a folder for each of the six test sets. The gating test holds its manifest to six points of the design (name, ES modules, private, the Node floor, no dependency at run time, the version form). npm test and each of the six set scripts pass with nothing installed on Node 22.24.0: six tests in the gating set, none in the other five."
            },
            {
              "id": "S3",
              "name": "The type check",
              "state": "done",
              "rows": [
                "type-check",
                "js-package",
                "test-sets"
              ],
              "brief": "A pinned compiler that checks the package's JSDoc, from a lock file that installs it on every system",
              "kind": "work",
              "steps": [
                {
                  "id": "pins",
                  "name": "the checker and the Node type definitions, pinned exactly",
                  "state": "done",
                  "finished": "2026-12-20T03:17:21Z"
                },
                {
                  "id": "lock",
                  "name": "the lock file, from a clean tree",
                  "state": "done",
                  "finished": "2026-12-20T03:17:26Z"
                },
                {
                  "id": "config",
                  "name": "tsconfig.json and the typecheck script",
                  "state": "done",
                  "finished": "2026-12-20T03:17:39Z"
                },
                {
                  "id": "lock-case",
                  "name": "the gating test's cases for exact pins and the lock file",
                  "state": "done",
                  "finished": "2026-12-20T03:17:39Z"
                }
              ],
              "ref": "plan.md#s3--the-type-check",
              "started": "2026-12-20T03:17:14Z",
              "finished": "2026-12-20T03:17:46Z",
              "report": "The type check is in place: TypeScript 7.1.2 and the Node 22 type definitions 22.20.8, each pinned exactly, with a lock file written from a tree with no node_modules that lists all 21 compiler packages with their system and processor. TypeScript 7.1.2 accepted every option and library name of the configuration, and npm run typecheck passes with the gating test as its one input. The gating test gained two cases, exact pins and a complete lock file: eight tests pass."
            },
            {
              "id": "S4",
              "name": "Continuous integration",
              "state": "done",
              "rows": [
                "ci-job"
              ],
              "brief": "One job in two runs, on Linux and on Windows at the Node floor, named as the two checks the ruleset on main requires",
              "kind": "work",
              "steps": [
                {
                  "id": "workflow",
                  "name": "the workflow and its two runs",
                  "state": "done",
                  "finished": "2026-12-20T03:17:59Z"
                },
                {
                  "id": "pins",
                  "name": "the actions pinned to release commits",
                  "state": "done",
                  "finished": "2026-12-20T03:17:59Z"
                }
              ],
              "ref": "plan.md#s4--continuous-integration",
              "started": "2026-12-20T03:17:46Z",
              "finished": "2026-12-20T03:17:59Z",
              "report": "The workflow .github/workflows/ci.yml runs one job, dashboards-js, in two runs, Linux and Windows, at Node 22.12.0: every test set with nothing installed, then on Windows the install from the lock file and the type check. Both actions are pinned to their release commits, and both tags (actions/checkout v7.0.1, actions/setup-node v7.2.0) still name the commits the plan read. The workflow has not run: it first runs when the change is pushed."
            },
            {
              "id": "S5",
              "name": "The documents",
              "state": "done",
              "rows": [
                "readme",
                "changelog",
                "contributing",
                "contract-docs-folders",
                "repository-settings"
              ],
              "brief": "The README, the CHANGELOG, the contributing guide with the version lines and settings, and the two folder READMEs",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "README.md",
                  "state": "done",
                  "finished": "2026-12-20T03:18:24Z"
                },
                {
                  "id": "changelog",
                  "name": "CHANGELOG.md",
                  "state": "done",
                  "finished": "2026-12-20T03:18:24Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md, with the settings to apply",
                  "state": "done",
                  "finished": "2026-12-20T03:18:51Z"
                },
                {
                  "id": "folders",
                  "name": "contract/README.md and docs/README.md",
                  "state": "done",
                  "finished": "2026-12-20T03:19:00Z"
                }
              ],
              "ref": "plan.md#s5--the-documents",
              "started": "2026-12-20T03:17:59Z",
              "finished": "2026-12-20T03:19:00Z",
              "report": "The five documents are written: the README as the first account of the project (the four modules as planned, only dashboards-js existing, and its commands), the CHANGELOG in the Keep a Changelog layout with this unit's entry under Unreleased, the contributing guide (layout, coding rules, commands, the lock file, continuous integration, commit scopes, the four version lines and the repository settings in place, to apply and later), and the READMEs of contract/ and docs/."
            },
            {
              "id": "S6",
              "name": "The checks",
              "state": "done",
              "rows": [],
              "brief": "The test sets pass from a clean copy with Node alone, the type check passes and fails on a planted error, and the scan and the links are clean",
              "kind": "check",
              "steps": [
                {
                  "id": "clean-clone",
                  "name": "the test sets from a clean copy of the tree, with Node alone",
                  "state": "done",
                  "finished": "2026-12-20T03:19:09Z"
                },
                {
                  "id": "install",
                  "name": "npm ci from the lock file",
                  "state": "done",
                  "finished": "2026-12-20T03:19:10Z"
                },
                {
                  "id": "typecheck",
                  "name": "the type check passes, and fails on a planted error",
                  "state": "done",
                  "finished": "2026-12-20T03:19:11Z"
                },
                {
                  "id": "scan",
                  "name": "the commit scan and the word search",
                  "state": "done",
                  "finished": "2026-12-20T03:19:40Z"
                },
                {
                  "id": "links",
                  "name": "every link resolves",
                  "state": "done",
                  "finished": "2026-12-20T03:20:27Z"
                }
              ],
              "ref": "plan.md#s6--the-checks",
              "started": "2026-12-20T03:19:00Z",
              "finished": "2026-12-20T03:20:34Z",
              "report": "The checks pass as far as they could run here. From a clean copy of the tree, on Linux with Node 22.24.0 and nothing installed, npm test and each of the six set scripts pass (eight gating tests, none in the other five sets). npm ci installs from the lock file with exactly one compiler package, the type check passes, and a planted type error fails it with TS2322. Each of the eight gating cases was seen failing once on a changed copy, with its own message. The commit scan with every list finds nothing in the files written, the word search for the names the design has yet to add to the vocabulary finds none, and every relative link and anchor resolves. Not confirmed here: nothing ran on Node 22.12.0 or on Windows, the workflow has not run, and of the eleven outside links only the three to this repository answered; the seven to the organization's other repositories were checked against local checkouts, and the link to Keep a Changelog was not checked.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-20T03:22:33Z",
          "ended": "2026-12-20T03:35:03Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T03:22:33Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T03:35:03Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Five test findings and none in the code: no test of the workflow or of `.gitignore` and `.gitattributes`, no case on the set scripts, nothing holding the type check's settings, and two suites in one file. The plan was revised to keep module 1's tests to the package's own files, recording the first two as known gaps, and the fixes added the binding case and two gating test files."
            }
          ]
        },
        {
          "since": "2026-12-20T03:58:27Z",
          "ended": "2026-12-20T04:11:08Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T03:58:27Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T04:11:08Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "One test finding and none in the code: the gating test of `tsconfig.json` let a configuration that checks less pass, with `noCheck`, an `extends` field or a check removed. The plan was revised to hold those settings by name and the `typecheck` script to `tsc -p .`, the rest recorded as a known gap."
            }
          ]
        },
        {
          "since": "2026-12-20T04:41:25Z",
          "ended": "2026-12-20T05:00:22Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T04:41:25Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T05:00:22Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-20T03:35:03Z",
          "ended": "2026-12-20T03:58:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T03:58:25Z",
            "note": "2 of 2 stages done"
          },
          "detail": "The gating tests now run thirteen cases in three files: the manifest with its test scripts, the lock file, and the type check settings. All pass from a clean copy, and each new case was seen to fail on a wrong input.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Revise the plan for the test findings",
                "state": "done",
                "finished": "2026-12-20T03:56:05Z",
                "report": "The plan now takes three of the five test findings: a case that ties each test folder to its script, a test of the type check settings, and the lock-file suite in a file of its own. The package tests still read none of the repository root files, which is recorded as a known gap."
              },
              {
                "name": "Build the test fixes",
                "state": "done",
                "started": "2026-12-20T03:56:05Z",
                "finished": "2026-12-20T03:58:25Z",
                "report": "The gating tests now run thirteen cases in three files: the manifest with its test scripts, the lock file, and the type check settings. All pass from a clean copy, and each new case was seen to fail on a wrong input."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T03:35:03Z",
              "findings": {
                "documentation": 0,
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "note": "Five test findings and none in the code: no test of the workflow or of `.gitignore` and `.gitattributes`, no case on the set scripts, nothing holding the type check's settings, and two suites in one file. The plan was revised to keep module 1's tests to the package's own files, recording the first two as known gaps, and the fixes added the binding case and two gating test files."
            }
          ]
        },
        {
          "since": "2026-12-20T04:11:08Z",
          "ended": "2026-12-20T04:41:25Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T04:40:57Z",
            "note": "2 of 2 stages done"
          },
          "detail": "The gating test of tsconfig.json now holds, by name, the settings that keep the type check whole: no extends field, strict and the seven checks set beside it true, none of the checks on by default set to false, and noCheck not true. The manifest's gating test gained a case that holds the typecheck script to tsc -p . exactly. CONTRIBUTING.md names each setting held, and the workflow's opening comment states the rule on the step that runs the test sets. From a clean copy on Linux with Node 22.24.0 and nothing installed, npm test ran 15 cases in three files (9, 1 and 5), all passing, and the five other sets ran none. After npm ci, which installed four packages, the type check exited 0, and exited 2 with TS2322 on a planted error. Each case was seen failing alone under its own change and passing again once the change was removed; skipLibCheck set to false passed every case. The naming scan found nothing in the five changed files, and the 19 relative links resolve. Nothing ran on Windows or on Node 22.12.0.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Revise the plan for the test finding",
                "state": "done",
                "started": "2026-12-20T04:13:18Z",
                "finished": "2026-12-20T04:38:28Z",
                "report": "The plan now says exactly what the gating tests hold of the type check: no inherited settings, each of its checks on by name, checking never switched off in the file or in the script. What they do not hold is recorded as a known gap."
              },
              {
                "name": "Build the test fix",
                "state": "done",
                "started": "2026-12-20T04:38:28Z",
                "finished": "2026-12-20T04:40:57Z",
                "report": "The gating test of tsconfig.json now holds, by name, the settings that keep the type check whole: no extends field, strict and the seven checks set beside it true, none of the checks on by default set to false, and noCheck not true. The manifest's gating test gained a case that holds the typecheck script to tsc -p . exactly. CONTRIBUTING.md names each setting held, and the workflow's opening comment states the rule on the step that runs the test sets. From a clean copy on Linux with Node 22.24.0 and nothing installed, npm test ran 15 cases in three files (9, 1 and 5), all passing, and the five other sets ran none. After npm ci, which installed four packages, the type check exited 0, and exited 2 with TS2322 on a planted error. Each case was seen failing alone under its own change and passing again once the change was removed; skipLibCheck set to false passed every case. The naming scan found nothing in the five changed files, and the 19 relative links resolve. Nothing ran on Windows or on Node 22.12.0."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T04:11:08Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "One test finding and none in the code: the gating test of `tsconfig.json` let a configuration that checks less pass, with `noCheck`, an `extends` field or a check removed. The plan was revised to hold those settings by name and the `typecheck` script to `tsc -p .`, the rest recorded as a known gap."
            }
          ]
        },
        {
          "since": "2026-12-20T05:00:22Z",
          "ended": "2026-12-20T05:00:36Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T05:00:22Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "The code review approves the change; one test finding is left: a settings file that names its options block twice passes the test of the type check settings while the compiler reads both blocks. This was the last review, so the next step is the owner's.",
          "remediation": {
            "pass": 3
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T05:00:22Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "How should the last test finding be cleared: a settings file that names its options block twice passes the test of the type check settings?",
              "options": [
                "Hold it in the test: the settings file names its options block once",
                "Record it as a known gap in the documents",
                "Leave the change as it stands"
              ],
              "answer": null,
              "asked": "2026-12-20T05:00:36Z",
              "answered": "2026-12-20T12:37:44Z"
            }
          ]
        },
        {
          "since": "2026-12-20T12:37:44Z",
          "ended": "2026-12-20T13:02:44Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T13:01:00Z",
            "note": "2 of 2 stages done"
          },
          "detail": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0.",
          "remediation": {
            "pass": 3,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Revise the plan for the test finding",
                "state": "done",
                "started": "2026-12-20T12:37:46Z",
                "finished": "2026-12-20T12:59:09Z",
                "report": "The plan now has the test of the type check settings refuse a settings file that names its options block more than once, however the name is written, since the compiler would read both blocks."
              },
              {
                "name": "Build the test fix",
                "state": "done",
                "started": "2026-12-20T12:59:09Z",
                "finished": "2026-12-20T13:01:00Z",
                "report": "The gating case \"holds every setting itself\" of tsconfig.test.js now also fails a tsconfig.json that names the key compilerOptions more than once, at any depth and however the name is spelt, since the compiler merges two such objects and the test reads only the last; CONTRIBUTING.md states the rule, and the deviation record was rewritten to the tree as it stands. Still fifteen gating cases in three files. On Linux with Node 22.24.0, from a clean copy: with nothing installed npm test passed 15 of 15 and each set script passed; after npm ci the type check exited 0 and a planted type error failed it with TS2322. A second compilerOptions object above the first, the same with its key spelt with an escape, and an extends field each failed that case alone; a second object below the first failed all five cases of the file; every change removed, all fifteen passed again. The naming scan found nothing in the three changed files, and the fourteen relative links of the built documents resolve. Nothing ran on Windows or on Node 22.12.0."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T05:00:22Z",
              "findings": {
                "documentation": 0,
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-20T13:02:44Z",
          "ended": "2026-12-20T14:05:49Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-20T14:04:46Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T13:02:44Z",
                "finished": "2026-12-20T13:13:24Z",
                "report": "The documentation check found ten places where a comment in the workflow, the editor settings or a gating test gives no reason or an inexact one. They are being corrected; no behaviour changes."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-20T13:13:24Z",
                "finished": "2026-12-20T13:27:07Z",
                "report": "The comments of the workflow, the root files and the gating tests now give each setting its reason, exactly; no behaviour changed, and the fifteen gating tests and the type check still pass. The plan is reconciled with the build next."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan and its consequences",
                "state": "done",
                "started": "2026-12-20T13:27:07Z",
                "finished": "2026-12-20T13:49:38Z",
                "report": "The record of the build and the consequences are reconciled with the tree: seven of the eight acceptance items are met, and the eighth, the two runs on Linux and Windows, is settled by the pull request. Each assumption has its outcome or the follow-up that confirms it, and no point is left open."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-20T13:49:38Z",
                "finished": "2026-12-20T13:51:48Z",
                "report": "The README and the CHANGELOG entry hold against the tree as built and needed no change; two sentences of CONTRIBUTING were made exact, on the ruleset and on one compiler check."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-20T13:51:50Z",
                "finished": "2026-12-20T14:04:42Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-20T14:04:42Z",
                "finished": "2026-12-20T14:04:46Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-20T14:05:49Z",
          "ended": "2026-12-20T14:06:01Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-20T14:05:49Z",
            "note": "land accepted"
          },
          "detail": "The change and its documents are committed and pushed; the pull request is being opened."
        }
      ],
      "merge": [
        {
          "since": "2026-12-20T14:06:01Z",
          "ended": "2026-12-20T14:08:54Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-20T14:06:01Z",
            "note": "merging PR #37"
          },
          "detail": "The pull request is open and its two checks are running."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T03:35:03Z",
        "findings": {
          "documentation": 0,
          "test": 5,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "note": "Five test findings and none in the code: no test of the workflow or of `.gitignore` and `.gitattributes`, no case on the set scripts, nothing holding the type check's settings, and two suites in one file. The plan was revised to keep module 1's tests to the package's own files, recording the first two as known gaps, and the fixes added the binding case and two gating test files."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T04:11:08Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "note": "One test finding and none in the code: the gating test of `tsconfig.json` let a configuration that checks less pass, with `noCheck`, an `extends` field or a check removed. The plan was revised to hold those settings by name and the `typecheck` script to `tsc -p .`, the rest recorded as a known gap."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T05:00:22Z",
        "findings": {
          "documentation": 0,
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "note": "One test finding and none in the code: a `tsconfig.json` naming `compilerOptions` twice could switch the check off while every case passed. It was held in the test: the case now fails the key named more than once, however it is spelt, and fifteen cases still pass."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "asked": [
      {
        "step": "remediation",
        "text": "How should the last test finding be cleared: a settings file that names its options block twice passes the test of the type check settings?",
        "options": [
          "Hold it in the test: the settings file names its options block once",
          "Record it as a known gap in the documents",
          "Leave the change as it stands"
        ],
        "answer": null,
        "asked": "2026-12-20T05:00:36Z",
        "answered": "2026-12-20T12:37:44Z"
      }
    ],
    "waits": [
      {
        "step": "remediation",
        "since": "2026-12-20T05:00:36Z",
        "ended": "2026-12-20T12:37:44Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-20T13:02:44Z",
          "finished": "2026-12-20T13:13:24Z",
          "report": "The documentation check found ten places where a comment in the workflow, the editor settings or a gating test gives no reason or an inexact one. They are being corrected; no behaviour changes."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-20T13:13:24Z",
          "finished": "2026-12-20T13:27:07Z",
          "report": "The comments of the workflow, the root files and the gating tests now give each setting its reason, exactly; no behaviour changed, and the fifteen gating tests and the type check still pass. The plan is reconciled with the build next."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan and its consequences",
          "state": "done",
          "started": "2026-12-20T13:27:07Z",
          "finished": "2026-12-20T13:49:38Z",
          "report": "The record of the build and the consequences are reconciled with the tree: seven of the eight acceptance items are met, and the eighth, the two runs on Linux and Windows, is settled by the pull request. Each assumption has its outcome or the follow-up that confirms it, and no point is left open."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-20T13:49:38Z",
          "finished": "2026-12-20T13:51:48Z",
          "report": "The README and the CHANGELOG entry hold against the tree as built and needed no change; two sentences of CONTRIBUTING were made exact, on the ruleset and on one compiler check."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-20T13:51:50Z",
          "finished": "2026-12-20T14:04:42Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-20T14:04:42Z",
          "finished": "2026-12-20T14:04:46Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#2-current-state",
      "note": "unit 1's gaps, from the design's current state and its decomposition"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the design's choices for unit 1 and the alternatives it weighed"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "six stages, from the root files to the checks, with what the change leaves behind in consequences.md"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-20",
      "ref": "plan.md#design",
      "note": "the plan's own alternatives, from its design, its non-goals and the research on the type check"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-20",
      "ref": "PR #37",
      "note": "merged as 0b137e8"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research planning: 1 question drafted"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research started: `jsdoc-type-check`"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research returned: `jsdoc-type-check`",
      "ref": "research/jsdoc-type-check.md"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Verification started: 1 finding"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit holds against the repository as it stands, with no change to its scope, and the research settles the type check on the current TypeScript line, pinned exactly."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft builds the repository in six stages: the root files, an empty private dashboards-js package with six test sets and one gating test of its manifest and lock file, a type check pinned to TypeScript 7.1.2, one continuous-integration job run on Linux and on Windows at Node 22, the documents, and a final check."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan matches the design and the seams of the later units; the check added a gating case for exact pins, made the clean-tree check run before any commit, stated what later units' tests may rely on and fixed wording in the contributing guide, and accepted the plan."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record no published artifact, a change made only of new files but the rewritten README, what each later unit takes from this one, the two issues it unblocks, and five follow-ups, among them the repository settings to apply by hand."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Branch `feat/issue-4-repository-foundation` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S1 done; S2 current: The package and its test sets"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S2 done; S3 current: The type check"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S3 done; S4 current: Continuous integration"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S4 done; S5 current: The documents"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S5 done; S6 current: The checks"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: changes requested, 5 findings (1 minor, 4 other; 5 test)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution: 1 stage done; Build the test fixes current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution: 2 stages done; every stage done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 2: Revise the plan for the test finding current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 stage done; Build the test fix current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 stages done; every stage done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 3: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (A decision on the one test finding the third review left: hold it in the test, record it as a known gap, or leave the change as it stands.)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 3"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 3: Revise the plan for the test finding current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 3: 1 stage done; Build the test fix current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 3: 2 stages done; every stage done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile the plan and its consequences current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: 4 of 6 stages done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Merge: merging it in PR #37",
      "ref": "PR #37"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landed in PR #37, merge 0b137e8",
      "ref": "PR #37"
    }
  ],
  "rows": [
    {
      "id": "readme",
      "group": "Documents",
      "name": "The README",
      "system": "dashboards",
      "where": "`README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README is the repository's title alone. It says nothing of the modules, of how to build and test them, or of where the design is.",
        "evidence": [
          "`README.md:1` at 3be708d — the title alone"
        ],
        "source": "`../architecture.md` §11, unit 1",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "readme-grown-by-units",
          "name": "A README that each unit grows, this unit writing its start",
          "verdict": "accepted",
          "why": "Every unit of the design adds its part to the README, so the first one lays what the others add to.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README is rewritten from its one-line title into the project's first account: its purpose, its status, the four modules, module 1's commands, continuous integration, the documentation, contributing and the licence.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "Rewritten from its one line. It ends with a newline. Its sections, in order:",
              "hash": "310d56287ea1"
            }
          },
          {
            "text": "It describes as existing only what exists: module 1's empty package, its test sets, its type check and its continuous integration.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "Rewritten from its one line. It ends with a newline. Its sections, in order:",
              "hash": "310d56287ea1"
            }
          },
          {
            "text": "It names modules 2 to 4 as planned, each with what it waits for.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "Rewritten from its one line. It ends with a newline. Its sections, in order:",
              "hash": "310d56287ea1"
            }
          },
          {
            "text": "It words the modules as the design's requirements do, with no name that `boards.md` does not hold yet.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "Rewritten from its one line. It ends with a newline. Its sections, in order:",
              "hash": "310d56287ea1"
            }
          }
        ],
        "defense": "Docs only. The README becomes the project's first account, as the organization's rule asks when a module and its commands arrive, and follows the build framework's README as the newest repository of the same form. It describes as existing only what the change builds and leaves every later module's part to that module's own unit.",
        "steps": [
          {
            "id": "S5.readme",
            "what": "Rewrite `README.md` from its one line into eight sections: the purpose, the status, the modules as planned, building and testing `dashboards-js`, continuous integration, the documentation, contributing and the licence.",
            "files": [
              "README.md"
            ],
            "check": "S6: the commit scan with every list and the word search find nothing; every link resolves",
            "link": "plan.md#readmemd"
          }
        ],
        "tests": [],
        "risks": [
          "A README that used a name `boards.md` does not hold yet would break the rule that `boards.md` gains it first: the file words around those names, and S6's word search checks it."
        ],
        "source": "plan.md, `README.md` and S5",
        "link": "plan.md#readmemd"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`README.md` was rewritten from its title into eight sections, from the purpose to the licence, and links SpartanUI, SpartanGraphics, the build framework, the workflow, `contract/` and `docs/plans/` where it names them.",
            "state": "amended",
            "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
            "excerpt": {
              "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
              "heading": "D8. Links where the plan gives names",
              "paragraph": "Departs from: `README.md`, `CONTRIBUTING.md` and `contract/` and `docs/`, which give these as names, with no link. · As built: `README.md` links SpartanUI, SpartanGraphics and SpartanLabsBuildFramework where it names them, `.github/workflows/ci.yml` where it describes it, `contract/` to `contract/README.md` in its first paragraph and under Documentation, and `docs/plans/` to `docs/README.md`. `docs/README.md` links `plans/`, and the design's folder, `plans/1-contract-and-dashboards-js/`, to its `architecture.md`. `contract/README.md` links the contract's issue, #5, and the two sections of the …",
              "hash": "3f96e6cfca47"
            }
          },
          {
            "text": "It describes `dashboards-js` as an empty package with its test sets, type check and continuous integration, and says that only `dashboards-js/` exists.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "It gives modules 2 to 4 as planned, each with what it waits for.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "Its words hold no name of the design's section 6 that `boards.md` does not hold yet: the word search found none.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "34503040ff47"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "Links where the plan gives names: SpartanUI, SpartanGraphics, the build framework, the workflow, `contract/` and `docs/plans/`.",
            "why": "Each name leads to what it names; no link goes to a private repository.",
            "when": "S5",
            "ref": "f29254f",
            "link": "final-implementation.md#d8-links-where-the-plan-gives-names"
          }
        ],
        "files": [
          "README.md"
        ],
        "tests": "No test reads it; the commit scan, the word search and the link check found nothing.",
        "commits": [
          "f29254f"
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The CHANGELOG",
      "system": "dashboards",
      "where": "`CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "There is no CHANGELOG. The organization's rule has every repository keep one, and a repository whose modules carry their own versions gives each module version a section of its own.",
        "evidence": [
          "no `CHANGELOG.md` at 3be708d",
          "`../architecture.md` §2.5 — `.github/policy/documentation/readme-changelog.md:17`, `:20-25`"
        ],
        "source": "`../architecture.md` §2.5",
        "link": "../architecture.md#25-the-organizations-conventions-for-a-kotlin-repository"
      },
      "options": [
        {
          "id": "one-changelog-module-sections",
          "name": "One `CHANGELOG.md` with its Unreleased section, each module version later getting a section of its own",
          "verdict": "accepted",
          "why": "The repository's four modules carry their own versions, and each unit adds its entry to the one CHANGELOG.",
          "source": "`../architecture.md` §2.5, §8.8",
          "link": "../architecture.md#88-the-organizations-rules"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` is created in the Keep a Changelog 1.1.0 layout, with a header that links the organization's versioning rule.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "`CHANGELOG.md`",
              "paragraph": "# Changelog",
              "hash": "7436654ac1a3"
            }
          },
          {
            "text": "This unit's entry goes under `## [Unreleased]` and `### Added`, since no version moves.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "`CHANGELOG.md`",
              "paragraph": "# Changelog",
              "hash": "7436654ac1a3"
            }
          },
          {
            "text": "A module's release later takes a section of its own, `## [<artifactId> <version>] - <date>`, module 1's first being `## [dashboards-js 0.1.0] - <date>`.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "`CHANGELOG.md`",
              "paragraph": "# Changelog",
              "hash": "7436654ac1a3"
            }
          }
        ],
        "defense": "Docs only. The CHANGELOG starts in the layout the organization's rule names, with this unit's entry under Unreleased because no version moves; the per-module sections it announces are first used by module 1's release.",
        "steps": [
          {
            "id": "S5.changelog",
            "what": "Create `CHANGELOG.md` with its header, `## [Unreleased]`, `### Added` and the unit's one-bullet entry.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S6: the commit scan with every list and the word search find nothing; every link resolves",
            "link": "plan.md#changelogmd"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, `CHANGELOG.md` and S5",
        "link": "plan.md#changelogmd"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`CHANGELOG.md` was created in the Keep a Changelog 1.1.0 layout, its header linking the organization's versioning rule.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "The unit's entry is the one bullet under `## [Unreleased]` and `### Added`.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "Its header announces a module's own section at its release; none is used yet.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          }
        ],
        "summary": null,
        "changes": [],
        "files": [
          "CHANGELOG.md"
        ],
        "tests": "No test reads it; the commit scan found nothing.",
        "commits": [
          "f29254f"
        ]
      }
    },
    {
      "id": "contributing",
      "group": "Documents",
      "name": "CONTRIBUTING and the four version lines",
      "system": "dashboards",
      "where": "`CONTRIBUTING.md`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing says where a version is set. The organization's rule asks a repository whose modules carry their own versions to say in `CONTRIBUTING.md` where each is set and which artifacts share it.",
        "evidence": [
          "no `CONTRIBUTING.md` at 3be708d",
          "`../architecture.md` §2.5 — `.github/policy/public-surface/versioning.md:8-9`, `:21-22`"
        ],
        "source": "`../architecture.md` §2.5",
        "link": "../architecture.md#25-the-organizations-conventions-for-a-kotlin-repository"
      },
      "options": [
        {
          "id": "four-version-lines",
          "name": "Four version lines (`dashboards-js`, the Kotlin library, the Compose applications, the SpartanUI application), each from `0.1.0-SNAPSHOT`, each release tagged `<artifactId>-<version>`",
          "verdict": "accepted",
          "why": "Each line is first released when its own units have landed, so module 1 need not wait for the build framework.",
          "source": "`../architecture.md` §8.8",
          "link": "../architecture.md#88-the-organizations-rules"
        },
        {
          "id": "one-version",
          "name": "One version for the whole repository",
          "verdict": "declined",
          "why": "Module 1 would be released only with the Kotlin modules, which wait for the build framework, and a release of an application would move the version of a library whose consumers see no difference.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the modules could only ever be used together."
        },
        {
          "id": "line-per-artifact",
          "name": "A version line for every artifact and every application",
          "verdict": "declined",
          "why": "A library split by device family is one library, and the two Compose applications share one UI.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the parts of a module came to change at very different paces."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` links the organization's guide and adds only what is this repository's own, restating nothing of the guide.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "It names the four version lines and where each is set: `version` in `dashboards-js/package.json`; one value in the scripts of `dashboards-core` and `dashboards-desktop`; one value in the scripts of the four Compose projects; and `app-spartan-desktop`'s script.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "Each line stays at `0.1.0-SNAPSHOT` until its first release, as `0.1.0`.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "Each release is tagged `<artifactId>-<version>`, from `dashboards-js-<version>` to `app-spartan-desktop-<version>`.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "A fix to `dashboards-js` moves MinorChange and never takes a trailing letter.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "It gives module 1's coding rules, among them the JSDoc forms the checker no longer reads.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "It gives module 1's build and test commands.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          },
          {
            "text": "It gives the rules that keep the lock file whole: regenerated only from a tree with no `node_modules`, and never with optional dependencies left out.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Its first paragraph links the organization's guide (<https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md>: issues, branching, Conventional Commits, pull requests, merge commits, versioning and deployment environments) and says that this file adds what is specific to this repository. It restates nothing of the guide. Its sections, in order:",
              "hash": "3a3803546d4e"
            }
          }
        ],
        "defense": "Docs only. `CONTRIBUTING.md` supplements the organization's guide with what is this repository's own and restates none of it: the layout, module 1's coding rules and commands, the lock file's rules, continuous integration, commit scopes, the four version lines and the settings. It is where the versioning rule asks a repository whose modules carry their own versions to say where each is set.",
        "steps": [
          {
            "id": "S5.contributing",
            "what": "Create `CONTRIBUTING.md` in eight sections, from the layout to the repository settings, linking the organization's guide first.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S6: the commit scan with every list and the word search find nothing; every link resolves",
            "link": "plan.md#contributingmd"
          }
        ],
        "tests": [],
        "risks": [
          "A lock file regenerated over `node_modules` can lose the other systems' compilers with npm 10: the file's rules keep it from being written, and the gating test fails one that was.",
          "A check renamed apart from the ruleset would leave every pull request waiting: the file says a run is renamed only together with the ruleset."
        ],
        "source": "plan.md, `CONTRIBUTING.md` and S5",
        "link": "plan.md#contributingmd"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` links the organization's guide, names what it covers, and holds only this repository's own sections.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "It names the four version lines and where each is set.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "Each line is at `0.1.0-SNAPSHOT` until its first release, as `0.1.0`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "A release is tagged `<artifactId>-<version>`, from `dashboards-js-<version>` to `app-spartan-desktop-<version>`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "A fix to `dashboards-js` moves the minor number and never takes a trailing letter.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "Its coding rules for module 1 grew with the reviews: the rules on the test folder, on `tsconfig.json` and on the `typecheck` script, naming each setting the gating set holds, and that no test reads the workflow.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "It gives module 1's build and test commands as a table.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "It gives the lock file's rules: regenerated only from a tree with no `node_modules`, never with optional dependencies left out.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The rules on the test folder and on `tsconfig.json` that the gating set holds, and that no test reads the workflow, so a change to it keeps its rules by hand.",
            "why": "The first review's test findings: the plan kept module 1's tests to the package's own files and states the boundary.",
            "when": "Resolution of Quality Review 1",
            "ref": "f29254f"
          },
          {
            "what": "The rule on the `typecheck` script, and each setting of `tsconfig.json` that the gating set holds, named.",
            "why": "The second review's test finding: the gating test now holds those settings by name.",
            "when": "Resolution of Quality Review 2",
            "ref": "f29254f"
          },
          {
            "what": "Two sentences made exact: the ruleset requires the two checks once it is applied after the workflow's first run, and `alwaysStrict` is the one check that may not be set to `false`.",
            "why": "The repository has no ruleset until its settings are applied, and TypeScript 7.1.2 refuses `alwaysStrict` set to `false`.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d10-contributingmd-the-ruleset-once-it-is-applied-and-alwaysstrict"
          }
        ],
        "files": [
          "CONTRIBUTING.md"
        ],
        "tests": "No test reads it; the commit scan and the link check found nothing.",
        "commits": [
          "f29254f"
        ]
      }
    },
    {
      "id": "root-files",
      "group": "Repository",
      "name": "The repository's root files",
      "system": "dashboards",
      "where": "`.gitignore`, `.gitattributes`, `.editorconfig`",
      "gap": {
        "kind": "missing",
        "summary": "None of the three root files the design names exists. The repository holds its licence, its README and the design only.",
        "evidence": [
          "`git ls-tree` at 3be708d — `LICENSE`, `README.md` and the design alone"
        ],
        "source": "`../architecture.md` §11, unit 1",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "root-files-as-named",
          "name": "`.gitignore`, `.gitattributes` and `.editorconfig` at the root",
          "verdict": "accepted",
          "why": "The design names them among unit 1's root files.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "framework-gitignore",
          "name": "The build framework's `.gitignore`, with its `bin/` line",
          "verdict": "declined",
          "why": "Its `bin/` line would hide `dashboards-js/bin/`, which is source; the Gradle build adds its own outputs later, by lines that do not catch it.",
          "source": "plan.md, Current state and The root files",
          "link": "plan.md#the-root-files"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`.gitattributes` checks every text file out with LF on every system, keeps CRLF for Windows command scripts, and never converts jars, images or fonts.",
            "ref": "plan.md#the-root-files",
            "excerpt": {
              "ref": "plan.md#the-root-files",
              "heading": "The root files",
              "paragraph": "`.gitattributes`:",
              "hash": "246a5e4ebe07"
            }
          },
          {
            "text": "`.gitignore` ignores `node_modules/`, npm's debug logs and the systems' and editors' own files.",
            "ref": "plan.md#the-root-files",
            "excerpt": {
              "ref": "plan.md#the-root-files",
              "heading": "The root files",
              "paragraph": "`.gitattributes`:",
              "hash": "246a5e4ebe07"
            }
          },
          {
            "text": "`.gitignore` ignores no `bin/`, `build/` or `out/`, so that `dashboards-js/bin/` stays source.",
            "ref": "plan.md#the-root-files",
            "excerpt": {
              "ref": "plan.md#the-root-files",
              "heading": "The root files",
              "paragraph": "`.gitattributes`:",
              "hash": "246a5e4ebe07"
            }
          },
          {
            "text": "`.editorconfig` sets UTF-8, LF, a final newline and spaces, two for JavaScript, JSON and YAML and four for Kotlin and Gradle scripts, with 120 columns for everything but JSON.",
            "ref": "plan.md#the-root-files",
            "excerpt": {
              "ref": "plan.md#the-root-files",
              "heading": "The root files",
              "paragraph": "`.gitattributes`:",
              "hash": "246a5e4ebe07"
            }
          }
        ],
        "defense": "Build files only. They come first, so that every later file is written with LF endings and the editor settings and no `node_modules/` is ever staged; they follow the files of the build framework and of another of the organization's repositories, save the ignored output folders.",
        "steps": [
          {
            "id": "S1.gitattributes",
            "what": "Write `.gitattributes`: LF for every text file on every system, CRLF for Windows command scripts, jars, images and fonts never converted.",
            "files": [
              ".gitattributes"
            ],
            "check": "S6: the test sets pass from a clean copy of the tree",
            "link": "plan.md#the-root-files"
          },
          {
            "id": "S1.gitignore",
            "what": "Write `.gitignore`: `node_modules/`, npm's debug logs, the systems' and editors' files, and no `bin/`, `build/` or `out/`.",
            "files": [
              ".gitignore"
            ],
            "check": "S6: the clean copy, taken from the files git lists, carries no ignored file",
            "link": "plan.md#the-root-files"
          },
          {
            "id": "S1.editorconfig",
            "what": "Write `.editorconfig`: UTF-8, LF, a final newline and spaces, two for JavaScript, JSON and YAML, four for Kotlin and Gradle scripts, 120 columns but for JSON.",
            "files": [
              ".editorconfig"
            ],
            "link": "plan.md#the-root-files"
          }
        ],
        "tests": [],
        "risks": [
          "Line endings on Windows: `* text=auto eol=lf` checks every text file out with LF there too, so nothing a test reads differs by system."
        ],
        "source": "plan.md, The root files and S1",
        "link": "plan.md#s1--the-root-files"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`.gitattributes` gives every text file LF on every system, Windows command scripts CRLF in a checkout, and marks jars, images and fonts binary; its comment says where each line ending is.",
            "state": "amended",
            "ref": "final-implementation.md#d1-gitattributes-where-the-windows-command-scripts-have-crlf",
            "excerpt": {
              "ref": "final-implementation.md#d1-gitattributes-where-the-windows-command-scripts-have-crlf",
              "heading": "D1. `.gitattributes`: where the Windows command scripts have CRLF",
              "paragraph": "Departs from: The root files, the exact text of `.gitattributes`, whose third line is \"# Windows command scripts keep CRLF; the Gradle wrapper's shell script keeps LF.\" · As built: \"# Windows command scripts are stored with LF in the repository too, and every checkout gets them with CRLF; the\" / \"# Gradle wrapper's shell script has LF in both.\" Every attribute is the plan's. · Why: `text eol=crlf` stores a file with LF, as for every text file, and writes CRLF only in a checkout, so \"keep CRLF\" would say that the repository holds them with CRLF. `gradlew text eol=lf` has LF in both. · Based …",
              "hash": "188078533fc8"
            }
          },
          {
            "text": "`.gitignore` ignores `node_modules/`, npm's debug logs and the systems' and editors' own files.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "`.gitignore` ignores no `bin/`, `build/` or `out/`; its closing comment says the change that adds the Gradle build adds its lines here, none catching `dashboards-js/bin/`, and no test reads the file.",
            "state": "amended",
            "ref": "final-implementation.md#d2-gitignore-the-closing-comment-names-the-change-that-adds-the-gradle-build",
            "excerpt": {
              "ref": "final-implementation.md#d2-gitignore-the-closing-comment-names-the-change-that-adds-the-gradle-build",
              "heading": "D2. `.gitignore`: the closing comment names the change that adds the Gradle build",
              "paragraph": "Departs from: The root files, the exact text of `.gitignore`, whose closing comment's second sentence is \"The Gradle build adds its own outputs, by lines that do not catch dashboards-js/bin/.\" · As built: \"The change that adds the Gradle build adds the lines for its outputs here, written so that none catches dashboards-js/bin/.\" The first sentence and every pattern are the plan's. · Why: the tree has no Gradle build, and Gradle writes no line of the file: the sentence states what the change that brings the build does to the file, where that change makes it. · Based on: the seam with the …",
              "hash": "aa3ade2901d5"
            }
          },
          {
            "text": "`.editorconfig` has every setting of the plan, with a comment on each of its two exceptions, JSON's long lines and Markdown's trailing spaces.",
            "state": "amended",
            "ref": "final-implementation.md#d3-editorconfig-its-two-exceptions-carry-their-reasons",
            "excerpt": {
              "ref": "final-implementation.md#d3-editorconfig-its-two-exceptions-carry-their-reasons",
              "heading": "D3. `.editorconfig`: its two exceptions carry their reasons",
              "paragraph": "Departs from: The root files, the exact text of `.editorconfig`, which has no comment, and Documentation impact, level 1: \"`.editorconfig` has none\". · As built: above `[*.json]`, \"# JSON cannot break a string across lines, and npm writes its files itself: the manifest's test script and the lock\" / \"# file's package addresses run past the limit.\"; above `[*.md]`, \"# Markdown keeps trailing white space: two spaces at the end of a line are a hard line break.\" Every setting is the plan's. · Why: each of the two sections sets aside a rule the file states for every file, the 120 columns and the …",
              "hash": "cbdd1f6f88ba"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "No test reads `.gitignore` or `.gitattributes`: their comments state their rules, recorded as a known gap.",
            "why": "The first review asked for a test of the two files; module 1's tests hold only the package's own files, which the Gradle build does not share.",
            "when": "Resolution of Quality Review 1",
            "ref": "bc10402"
          },
          {
            "what": "The three files' comments: where Windows command scripts have CRLF, which change adds the Gradle build's lines, and why JSON and Markdown are exceptions.",
            "why": "Each comment states its rule exactly where a reader meets the setting; no setting changed.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d1-gitattributes-where-the-windows-command-scripts-have-crlf"
          }
        ],
        "files": [
          ".gitattributes",
          ".gitignore",
          ".editorconfig"
        ],
        "tests": "No test reads them; a known gap in the consequences.",
        "commits": [
          "bc10402"
        ]
      }
    },
    {
      "id": "js-package",
      "group": "Code",
      "name": "The `dashboards-js` package",
      "system": "dashboards-js",
      "where": "`dashboards-js/`",
      "gap": {
        "kind": "missing",
        "summary": "There is no JavaScript package. Module 1 is to be plain JavaScript in ES modules, its types written as JSDoc, with no dependency at run time, on the oldest Node line still maintained; nothing of it exists.",
        "evidence": [
          "no `dashboards-js/` at 3be708d",
          "`../architecture.md` §6.2 — module 1's form and its Node floor"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "empty-scoped-package",
          "name": "An empty package at `0.1.0-SNAPSHOT`, plain JavaScript in ES modules with no dependency at run time, named `@spartanlaboratories/dashboards`",
          "verdict": "accepted",
          "why": "Every build identity leaves the repository's dot out, and an unscoped npm name cannot begin with a dot where a scoped one can.",
          "source": "`../architecture.md` §5, §2.7",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "package-readme",
          "name": "A README inside the package",
          "verdict": "declined",
          "why": "The root README holds module 1's account, and the account of module 1 is the first release's to write.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`dashboards-js` is a private npm package, `@spartanlaboratories/dashboards`, at `0.1.0-SNAPSHOT`.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          },
          {
            "text": "The package is ES modules, with the Node floor `>=22.12.0` in `engines`.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          },
          {
            "text": "The package has no dependency at run time.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          },
          {
            "text": "The package holds no source file yet, and no `main`, `exports` or `bin` field.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          }
        ],
        "defense": "One module, `dashboards-js`, laid as an empty package: its manifest carries exactly what the design states for module 1, so the gating test can hold it there from the first commit, and the source, entry points and built file arrive with the later units.",
        "steps": [
          {
            "id": "S2.manifest",
            "what": "Write `dashboards-js/package.json` without its development dependencies and type-check script.",
            "files": [
              "dashboards-js/package.json"
            ],
            "check": "`npm test` in `dashboards-js/` passes with nothing installed",
            "link": "plan.md#s2--the-package-and-its-test-sets"
          },
          {
            "id": "S3.pins",
            "what": "Install the checker and the Node type definitions with exact versions from a tree with no `node_modules`, which writes the two pins into the manifest.",
            "files": [
              "dashboards-js/package.json",
              "dashboards-js/package-lock.json"
            ],
            "check": "the gating case for exact pins passes",
            "link": "plan.md#s3--the-type-check"
          }
        ],
        "tests": [
          "gating — `test/gating/package.test.js`, `describe(\"package.json\")`: the name, ES modules, private, the Node floor, no dependency at run time, the version's form, each development dependency pinned exactly"
        ],
        "risks": [
          "Node 22 leaves maintenance on 2027-04-30: the floor then moves to the Node 24 line in a change of its own, and how that stands to module 1's first release is that release's to plan."
        ],
        "source": "plan.md, The package's manifest, S2 and S3",
        "link": "plan.md#the-packages-manifest"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`dashboards-js/package.json` names the private package `@spartanlaboratories/dashboards` at `0.1.0-SNAPSHOT`, field for field as planned.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "It is ES modules, with `engines.node` `>=22.12.0`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "It has no dependency at run time; its two development dependencies are pinned exactly.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "It holds no source file, and no `main`, `exports` or `bin` field.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          }
        ],
        "summary": null,
        "changes": [],
        "files": [
          "dashboards-js/package.json",
          "dashboards-js/package-lock.json"
        ],
        "tests": "gating: `package.test.js`, nine cases.",
        "commits": [
          "2f24e38"
        ]
      }
    },
    {
      "id": "test-sets",
      "group": "Tests",
      "name": "The named test sets",
      "system": "dashboards-js",
      "where": "`dashboards-js/test/<set>/`",
      "gap": {
        "kind": "missing",
        "summary": "There is no test folder. The organization's rule gives each named test set a folder of its own.",
        "evidence": [
          "no `dashboards-js/test/` at 3be708d",
          "`../architecture.md` §2.5 — `.github/policy/testing/README.md:47`"
        ],
        "source": "`../architecture.md` §2.5, §5",
        "link": "../architecture.md#5-the-repositorys-layout"
      },
      "options": [
        {
          "id": "folder-per-set",
          "name": "One folder per named test set under `dashboards-js/test/`",
          "verdict": "accepted",
          "why": "It is the layout the design gives module 1 and the one the organization's rule asks of every named test set.",
          "source": "`../architecture.md` §5",
          "link": "../architecture.md#5-the-repositorys-layout"
        },
        {
          "id": "set-folder-path",
          "name": "A set run by its folder path, `node --test test/<set>/`",
          "verdict": "declined",
          "why": "Node takes a folder path given to `--test` as a module and fails with `MODULE_NOT_FOUND`.",
          "source": "plan.md, Design",
          "link": "plan.md#design"
        },
        {
          "id": "bare-node-test",
          "name": "A bare `node --test`",
          "verdict": "declined",
          "why": "It takes every `.js` under any `test/` folder, helpers included.",
          "source": "plan.md, Design",
          "link": "plan.md#design"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Six set folders sit under `dashboards-js/test/`, `gating` to `nonfunctional`, the five without a test kept by a `.gitkeep`.",
            "ref": "plan.md#the-test-sets",
            "excerpt": {
              "ref": "plan.md#the-test-sets",
              "heading": "The test sets",
              "paragraph": "The folders. `dashboards-js/test/gating/`, holding the three gating test files below; and `component/`, `integration/`, `deterministic/`, `e2e/` and `nonfunctional/`, each holding an empty `.gitkeep` and nothing else. `test/` holds no other folder. A later unit adds its first test to a folder and leaves the `.gitkeep` or removes it; nothing else changes for the test to run.",
              "hash": "e5be11d0f73a"
            }
          },
          {
            "text": "Node's own test runner runs each set through one double-quoted glob, as `npm test` and `npm run test:<set>`, with nothing installed.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          },
          {
            "text": "One gating test, `test/gating/package.test.js`, holds the manifest to module 1's design, the development dependencies to exact pins, and the lock file to every system's compiler.",
            "ref": "plan.md#the-test-sets",
            "excerpt": {
              "ref": "plan.md#the-test-sets",
              "heading": "The test sets",
              "paragraph": "The folders. `dashboards-js/test/gating/`, holding the three gating test files below; and `component/`, `integration/`, `deterministic/`, `e2e/` and `nonfunctional/`, each holding an empty `.gitkeep` and nothing else. `test/` holds no other folder. A later unit adds its first test to a folder and leaves the `.gitkeep` or removes it; nothing else changes for the test to run.",
              "hash": "e5be11d0f73a"
            }
          }
        ],
        "defense": "Tests only. Node's own runner runs each set with nothing installed, through one double-quoted glob that both `sh` and `cmd.exe` pass to Node whole; an empty set is an empty, passing run, so a later unit's first test needs no change to a script or to the workflow.",
        "steps": [
          {
            "id": "S2.sets",
            "what": "Create the six set folders under `dashboards-js/test/`, a `.gitkeep` in each of the five without a test.",
            "files": [
              "dashboards-js/test/component/.gitkeep",
              "dashboards-js/test/integration/.gitkeep",
              "dashboards-js/test/deterministic/.gitkeep",
              "dashboards-js/test/e2e/.gitkeep",
              "dashboards-js/test/nonfunctional/.gitkeep"
            ],
            "link": "plan.md#the-test-sets"
          },
          {
            "id": "S2.gating",
            "what": "Write the gating test with its manifest cases, each with the message it fails with.",
            "files": [
              "dashboards-js/test/gating/package.test.js"
            ],
            "check": "each case seen failing once on a change made by hand and restored",
            "link": "plan.md#the-test-sets"
          },
          {
            "id": "S2.scripts",
            "what": "Add `test` and the six `test:<set>` scripts to the manifest.",
            "files": [
              "dashboards-js/package.json"
            ],
            "check": "S6: `npm test` and each `npm run test:<set>` pass from a clean copy, with Node alone",
            "link": "plan.md#the-packages-manifest"
          }
        ],
        "tests": [
          "gating — `test/gating/package.test.js`: the manifest's cases and the lock file's case",
          "component, integration, deterministic, e2e, nonfunctional — a `.gitkeep` only: each set's script an empty, passing run"
        ],
        "risks": [
          "A test misnamed, or outside its set's folder, would silently not run: the coding rules name the form, and a test absent from every run's output is the sign."
        ],
        "source": "plan.md, The test sets and S2",
        "link": "plan.md#the-test-sets"
      },
      "asBuilt": {
        "state": "deviated",
        "statements": [
          {
            "text": "Six set folders sit under `dashboards-js/test/`, the five without a test each holding a `.gitkeep` alone.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "`npm test` and each `npm run test:<set>` run through a quoted glob with nothing installed, and pass: fifteen gating cases, none in the other five sets.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "34503040ff47"
            }
          },
          {
            "text": "The gating set holds three test files, not one: `package.test.js` the manifest, the exact pins and each set's binding to its folder and script; `package-lock.test.js` the lock file; and `tsconfig.test.js` the type check's configuration.",
            "state": "deviated",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The gating set split into one test file per file under test: the lock file's suite moved to `package-lock.test.js`, `tsconfig.test.js` added, and a case binding each set to its folder and script added to `package.test.js`.",
            "why": "The first review found two suites in one file, no case on the set scripts and nothing holding the type check's settings.",
            "when": "Resolution of Quality Review 1",
            "ref": "5a8a0f5"
          },
          {
            "what": "Module 1's test sets read none of the repository's own files: the workflow, `.gitignore` and `.gitattributes` have no test.",
            "why": "The first review asked for tests of them; they are shared with the Gradle build, and the plan records them as known gaps instead.",
            "when": "Resolution of Quality Review 1",
            "ref": "5a8a0f5"
          },
          {
            "what": "Comments in `package.test.js` and `package-lock.test.js` give their reasons: the layout of `test/`, npm's second spelling of a field, the quoted globs and why versions compare exactly.",
            "why": "The documentation check found a comment with no reason or an inexact one; no case changed.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d4-packagetestjs-its-opening-comment-names-the-layout-of-test-and-two-comments-give-reasons"
          }
        ],
        "files": [
          "dashboards-js/test/gating/package.test.js",
          "dashboards-js/test/gating/package-lock.test.js",
          "dashboards-js/test/gating/tsconfig.test.js",
          "dashboards-js/test/component/.gitkeep",
          "dashboards-js/test/integration/.gitkeep",
          "dashboards-js/test/deterministic/.gitkeep",
          "dashboards-js/test/e2e/.gitkeep",
          "dashboards-js/test/nonfunctional/.gitkeep"
        ],
        "tests": "gating: three files, fifteen cases (9 + 1 + 5), each seen failing once; the other five sets hold none.",
        "commits": [
          "2f24e38",
          "5a8a0f5"
        ]
      }
    },
    {
      "id": "type-check",
      "group": "Code",
      "name": "The type check",
      "system": "dashboards-js",
      "where": "`dashboards-js/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing checks the package's types. The design has module 1's JSDoc types checked in continuous integration.",
        "evidence": [
          "`../architecture.md` §6.2 — types written as JSDoc and checked in continuous integration"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "jsdoc-checked",
          "name": "Types written as JSDoc in the JavaScript itself, and checked in continuous integration",
          "verdict": "accepted",
          "why": "The module stays plain JavaScript with no build step and no dependency at run time, its types still checked.",
          "source": "`../architecture.md` §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "typescript-6",
          "name": "TypeScript 6.0.3",
          "verdict": "declined",
          "why": "It gets no further release, and the JSDoc it accepts that 7.x does not would have to be rewritten when the package moves to 7.x, within its life.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#summary",
          "wins": "If the package drove the compiler through its JavaScript API, which 7.0 lacked."
        },
        {
          "id": "closure-compiler",
          "name": "Closure Compiler",
          "verdict": "declined",
          "why": "It reads the Closure dialect that 7.x dropped, not `@import` or TypeScript's type syntax, and it ships a binary for each system as well.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#summary"
        },
        {
          "id": "checker-range",
          "name": "A version range for the checker",
          "verdict": "declined",
          "why": "A 7.x minor release can add errors to a check that passed; the gating test fails a range.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#summary"
        },
        {
          "id": "types-node-floor",
          "name": "`@types/node` at 22.12.0",
          "verdict": "declined",
          "why": "That release predates TypeScript 6 and 7; running the tests on Node 22.12.0 itself catches what a newer release of the 22 definitions lets through.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#summary"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "TypeScript 7.1.2 checks the JSDoc of every file under `src/`, `bin/` and `test/` with `tsc -p .`, emitting nothing.",
            "ref": "plan.md#the-type-check",
            "excerpt": {
              "ref": "plan.md#the-type-check",
              "heading": "The type check",
              "paragraph": "`dashboards-js/tsconfig.json`, exactly (Recommendation, with each option's reason in F7):",
              "hash": "d8196bf27c9c"
            }
          },
          {
            "text": "TypeScript 7.1.2 and `@types/node` 22.20.8 are the package's only development dependencies, each pinned exactly.",
            "ref": "plan.md#the-type-check",
            "excerpt": {
              "ref": "plan.md#the-type-check",
              "heading": "The type check",
              "paragraph": "`dashboards-js/tsconfig.json`, exactly (Recommendation, with each option's reason in F7):",
              "hash": "d8196bf27c9c"
            }
          },
          {
            "text": "The committed lock file lists the compiler of every system.",
            "ref": "plan.md#the-packages-manifest",
            "excerpt": {
              "ref": "plan.md#the-packages-manifest",
              "heading": "The package's manifest",
              "paragraph": "`dashboards-js/package.json`, exactly, in this field order (S2 writes it without `devDependencies` and `typecheck`; S3's install adds `devDependencies`, and S3 adds `typecheck`):",
              "hash": "6e28a5e444a3"
            }
          },
          {
            "text": "`tsconfig.json` is strict, with `nodenext` resolution, the `es2024` target, the library Node 22 has, and the Node type definitions loaded.",
            "ref": "plan.md#the-type-check",
            "excerpt": {
              "ref": "plan.md#the-type-check",
              "heading": "The type check",
              "paragraph": "`dashboards-js/tsconfig.json`, exactly (Recommendation, with each option's reason in F7):",
              "hash": "d8196bf27c9c"
            }
          }
        ],
        "defense": "One check added to one module: TypeScript 7.1.2, the maintained line, reads every JSDoc form the later units need and checks the package's own files with nothing emitted. Its one cost, a compiler binary for each system, is guarded by the lock-file case on every run and by the lock file's rules.",
        "steps": [
          {
            "id": "S3.pins",
            "what": "Pin `typescript` 7.1.2 and `@types/node` 22.20.8 exactly, installed from a tree with no `node_modules`.",
            "files": [
              "dashboards-js/package.json"
            ],
            "link": "plan.md#s3--the-type-check"
          },
          {
            "id": "S3.lock",
            "what": "Commit the lock file that install wrote, with its 21 compiler packages, each with its `os` and `cpu`.",
            "files": [
              "dashboards-js/package-lock.json"
            ],
            "check": "S6: `npm ci` installs exactly one compiler package, the machine's",
            "link": "plan.md#s3--the-type-check"
          },
          {
            "id": "S3.config",
            "what": "Write `tsconfig.json` and the `typecheck` script, `tsc -p .`.",
            "files": [
              "dashboards-js/tsconfig.json",
              "dashboards-js/package.json"
            ],
            "check": "S6: `npm run typecheck` passes, and fails with TS2322 on an error planted by hand",
            "link": "plan.md#the-type-check"
          },
          {
            "id": "S3.lock-case",
            "what": "Add the gating test's cases for exact pins and for the lock file.",
            "files": [
              "dashboards-js/test/gating/package.test.js"
            ],
            "check": "each case seen failing once on a change made by hand and restored",
            "link": "plan.md#the-test-sets"
          }
        ],
        "tests": [
          "gating — `test/gating/package.test.js`, `describe(\"package-lock.json\")`: every compiler package `typescript` names is in the lock file at its version; and the exact pins of `describe(\"package.json\")`"
        ],
        "risks": [
          "A lock file regenerated over `node_modules` can list only the writing system's compiler (npm/cli#4828): the lock-file case fails it in both runs, with nothing installed.",
          "A 7.x release that adds errors: the exact pin keeps a passing check passing, and a new release is taken in a change of its own.",
          "7.1.2 was not run before the plan: the first type check confirms that it reads the package's JSDoc and every option, or the check takes the nearest setting it accepts."
        ],
        "source": "plan.md, The type check and S3; research/README.md, Summary",
        "link": "plan.md#the-type-check"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`npm run typecheck` runs `tsc -p .` with TypeScript 7.1.2 over the three gating test files, emits nothing, and exits 2 on a planted type error.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "TypeScript 7.1.2 and `@types/node` 22.20.8 are the only development dependencies, pinned exactly.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "The lock file lists the compiler of each of 21 systems, each at 7.1.2.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "34503040ff47"
            }
          },
          {
            "text": "`tsconfig.json` is as planned, and a gating test of its own holds it: no `extends` or `exclude`, every setting in one `compilerOptions` object named once however it is spelt, the checks held by name, `noCheck` refused, and the `typecheck` script held to `tsc -p .`.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "`tsconfig.test.js` holds the settings that keep the type check from passing on nothing, and `tsconfig.json` stays plain JSON.",
            "why": "The first review found nothing held the type check's settings.",
            "when": "Resolution of Quality Review 1",
            "ref": "5a8a0f5"
          },
          {
            "what": "The gating test holds the checks by name, refuses `noCheck` and an `extends` field, and holds the `typecheck` script to `tsc -p .`; what it does not hold is a known gap.",
            "why": "The second review showed a configuration that checks less passing every case.",
            "when": "Resolution of Quality Review 2",
            "ref": "5a8a0f5"
          },
          {
            "what": "The case that holds every setting in `tsconfig.json` itself also fails the key `compilerOptions` named more than once, at any depth and however it is spelt.",
            "why": "The third review showed a second `compilerOptions` object switching the check off while every case passed; the finding was held in the test.",
            "when": "Resolution of Quality Review 3",
            "ref": "5a8a0f5"
          },
          {
            "what": "Two comments in `tsconfig.test.js`: why the file stays plain JSON, and which checks on by default the list names.",
            "why": "The documentation check found an inexact count of the checks on by default; the lists are unchanged.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d6-tsconfigtestjs-the-plain-json-the-file-is-read-as-and-the-checks-on-by-default"
          }
        ],
        "files": [
          "dashboards-js/tsconfig.json",
          "dashboards-js/package-lock.json",
          "dashboards-js/test/gating/tsconfig.test.js"
        ],
        "tests": "gating: `tsconfig.test.js`, five cases; `package.test.js`'s case on the `typecheck` script; `package-lock.test.js`, one case.",
        "commits": [
          "2f24e38",
          "5a8a0f5"
        ]
      }
    },
    {
      "id": "ci-job",
      "group": "Build",
      "name": "The package's job in continuous integration",
      "system": "dashboards-js",
      "where": "continuous integration",
      "gap": {
        "kind": "missing",
        "summary": "There is no continuous integration. Acceptance 1 has the JavaScript module's tests and its built file run there, from a clean clone, with Node alone.",
        "evidence": [
          "no workflow at 3be708d",
          "`../architecture.md` §1 — acceptance 1"
        ],
        "source": "`../architecture.md` §1",
        "link": "../architecture.md#1-requirements"
      },
      "options": [
        {
          "id": "js-job-apart",
          "name": "A job of its own for `dashboards-js`, with Node alone, apart from the Gradle build's",
          "verdict": "accepted",
          "why": "Neither toolchain needs what the other made, so continuous integration runs them apart.",
          "source": "`../architecture.md` §5, §12",
          "link": "../architecture.md#12-risks-at-the-systems-level"
        },
        {
          "id": "typecheck-every-run",
          "name": "The install and the type check in both runs",
          "verdict": "declined",
          "why": "The check's verdict does not depend on the system or the Node that runs it, and the one part that does, the compiler's binary, is guarded by the lock-file case in both runs.",
          "source": "research/README.md, Summary",
          "link": "research/README.md#summary"
        },
        {
          "id": "dependency-cache",
          "name": "A dependency cache between runs",
          "verdict": "declined",
          "why": "Three packages install in seconds, and a cache that carried `node_modules` from one system to another would install the wrong compiler.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        },
        {
          "id": "newer-node-macos",
          "name": "Runs on a newer Node line, or on macOS",
          "verdict": "declined",
          "why": "The tests run on the floor itself, which is what catches an API of a later release, and macOS is no system the design builds module 1 on.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals",
          "wins": "If a later unit's code wants a newer line: it is added as a further matrix entry, the two check names unchanged."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One job, `dashboards-js`, runs in two runs, `dashboards-js (Linux)` and `dashboards-js (Windows)`, on every push and pull request to `main`.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          },
          {
            "text": "Both runs use Node 22.12.0, the floor itself.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          },
          {
            "text": "Both runs run every test set with nothing installed.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          },
          {
            "text": "The Windows run then installs from the lock file and runs the type check, whatever the tests' outcome.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          },
          {
            "text": "Every action is pinned to the commit of its release.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          },
          {
            "text": "Nothing is cached between runs.",
            "ref": "plan.md#the-workflow",
            "excerpt": {
              "ref": "plan.md#the-workflow",
              "heading": "The workflow",
              "paragraph": "`.github/workflows/ci.yml`, the repository's continuous integration and its first workflow (the project site's unit, #23, adds the Pages workflow beside it):",
              "hash": "93916db18482"
            }
          }
        ],
        "defense": "The repository's first workflow, one job: both runs test the floor itself with nothing installed, and the Windows run, the desktop the design builds in full, also proves that the committed lock file installs the compiler there. It follows the build framework's workflow: pinned actions, no credentials left behind, read-only permissions and a time limit.",
        "steps": [
          {
            "id": "S4.workflow",
            "what": "Write `.github/workflows/ci.yml`: the job `dashboards-js` in two runs, Linux and Windows, at Node 22.12.0, the Windows run installing and type-checking whatever the tests' outcome.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "the change's pull request reports `dashboards-js (Linux)` and `dashboards-js (Windows)`, both passing",
            "link": "plan.md#the-workflow"
          },
          {
            "id": "S4.pins",
            "what": "Pin `actions/checkout` and `actions/setup-node` to their releases' commits, each release named in a comment.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "`git ls-remote --tags` shows each tag still names that commit",
            "link": "plan.md#s4--continuous-integration"
          }
        ],
        "tests": [],
        "risks": [
          "A run renamed apart from the ruleset leaves every pull request waiting: the workflow's comment and `CONTRIBUTING.md` both say a run is renamed only together with it.",
          "The `-latest` runners move to new images over time: Node is pinned by the setup step, and a runner that breaks a run is then pinned to a named image.",
          "An outage of the Node download or the npm registry fails a run: rerunning it is the remedy."
        ],
        "source": "plan.md, The workflow and S4",
        "link": "plan.md#the-workflow"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`.github/workflows/ci.yml` runs the job `dashboards-js` as `dashboards-js (Linux)` and `dashboards-js (Windows)` on every push and pull request to `main`, with no path filter and no condition on the job or the test step; it has not run on GitHub yet.",
            "state": "amended",
            "ref": "final-implementation.md#d7-ciyml-five-comments",
            "excerpt": {
              "ref": "final-implementation.md#d7-ciyml-five-comments",
              "heading": "D7. `ci.yml`: five comments",
              "paragraph": "Departs from: The workflow, its list of the workflow's line comments, and Documentation impact, level 1, which names those comments. · As built: · Above `on`, its first sentences: \"The names of the job's two runs, \"dashboards-js (Linux)\" and \"dashboards-js (Windows)\", are the names under which the ruleset on main requires the two checks. The ruleset is a repository setting outside the tree, applied by hand once the workflow has first run and reported the names, and nothing requires the checks before it is applied; so rename a run only together with it.\" The plan's: \"the two runs' names are …",
              "hash": "31c04006c57c"
            }
          },
          {
            "text": "Both runs use Node 22.12.0.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "Both runs run every test set with nothing installed.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "The Windows run then installs with `npm ci` and runs the type check, whatever the tests' outcome.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "`actions/checkout` and `actions/setup-node` are pinned to their releases' commits, v7.0.1 and v7.2.0.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "Nothing is cached: the action's own cache is off, and no step caches `node_modules`.",
            "state": "amended",
            "ref": "final-implementation.md#d7-ciyml-five-comments",
            "excerpt": {
              "ref": "final-implementation.md#d7-ciyml-five-comments",
              "heading": "D7. `ci.yml`: five comments",
              "paragraph": "Departs from: The workflow, its list of the workflow's line comments, and Documentation impact, level 1, which names those comments. · As built: · Above `on`, its first sentences: \"The names of the job's two runs, \"dashboards-js (Linux)\" and \"dashboards-js (Windows)\", are the names under which the ruleset on main requires the two checks. The ruleset is a repository setting outside the tree, applied by hand once the workflow has first run and reported the names, and nothing requires the checks before it is applied; so rename a run only together with it.\" The plan's: \"the two runs' names are …",
              "hash": "31c04006c57c"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "No test reads the workflow: its comments and `CONTRIBUTING.md` state its rules, recorded as a known gap.",
            "why": "The first review asked for a test of it; it is a file of the repository's own, shared with the Gradle build.",
            "when": "Resolution of Quality Review 1",
            "ref": "c2d99b7"
          },
          {
            "what": "The opening comment says the triggers have no path filter, the job no `if:` and the test step no condition.",
            "why": "The second review's notes; the rule sits where the workflow is changed.",
            "when": "Resolution of Quality Review 2",
            "ref": "c2d99b7"
          },
          {
            "what": "Five comments made exact: the ruleset requires the run names once it is applied, where the token is kept, the job's time limit, what the action's cache is, and why no install comes before the tests.",
            "why": "The documentation check found comments with no reason or an inexact one; no key, value or step changed.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d7-ciyml-five-comments"
          }
        ],
        "files": [
          ".github/workflows/ci.yml"
        ],
        "tests": "No test reads it; its first two runs, on the change's pull request, show acceptance 3.",
        "commits": [
          "c2d99b7"
        ]
      }
    },
    {
      "id": "contract-docs-folders",
      "group": "Documents",
      "name": "`contract/` and `docs/`, with their READMEs",
      "system": "contract",
      "where": "`contract/` · `docs/`",
      "gap": {
        "kind": "missing",
        "summary": "Neither the contract's folder nor a README for the documentation exists. `docs/` holds the design alone.",
        "evidence": [
          "`git ls-tree` at 3be708d — `docs/plans/1-contract-and-dashboards-js/architecture.md` is the only file under `docs/`"
        ],
        "source": "`../architecture.md` §5, §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "contract-folder-at-root",
          "name": "`contract/` as a folder at the root, data only and no fifth module",
          "verdict": "accepted",
          "why": "Both toolchains read it as files, and neither module owns it.",
          "source": "`../architecture.md` §6.1",
          "link": "../architecture.md#61-the-contract-contract"
        },
        {
          "id": "contract-in-js",
          "name": "The contract inside `dashboards-js`",
          "verdict": "declined",
          "why": "The Kotlin tests would reach into another module's folder, and the contract would read as that module's property.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`contract/` holds only its README, which says what the contract is for and its planned layout, empty until the contract's own unit.",
            "ref": "plan.md#contract-and-docs",
            "excerpt": {
              "ref": "plan.md#contract-and-docs",
              "heading": "`contract/` and `docs/`",
              "paragraph": "`contract/README.md`. What the contract is for: the form of the documents the modules exchange or are held to, data only, read as files by both toolchains, with no build module and no version line of its own. Its planned layout: `schema/` (the JSON Schemas, among them `board-elements/1` and `board-index/1`), `tokens/` (the token sets and the palette) and `fixtures/`, as the architecture's §5 and §6.1 give them, empty until the contract's own unit (#5). The rule for versions in one line: a document names its schema, and a schema's major is its version. It uses none of the names `boards.md` …",
              "hash": "a8bd6a2b91e5"
            }
          },
          {
            "text": "`docs/README.md` sits beside `docs/plans/` and says what `docs/` holds now and what later work adds.",
            "ref": "plan.md#contract-and-docs",
            "excerpt": {
              "ref": "plan.md#contract-and-docs",
              "heading": "`contract/` and `docs/`",
              "paragraph": "`contract/README.md`. What the contract is for: the form of the documents the modules exchange or are held to, data only, read as files by both toolchains, with no build module and no version line of its own. Its planned layout: `schema/` (the JSON Schemas, among them `board-elements/1` and `board-index/1`), `tokens/` (the token sets and the palette) and `fixtures/`, as the architecture's §5 and §6.1 give them, empty until the contract's own unit (#5). The rule for versions in one line: a document names its schema, and a schema's major is its version. It uses none of the names `boards.md` …",
              "hash": "a8bd6a2b91e5"
            }
          }
        ],
        "defense": "Docs only. Each folder gets a README saying what it holds now and what later work adds; the contract's schemas, tokens and fixtures are its own unit's.",
        "steps": [
          {
            "id": "S5.folders",
            "what": "Write `contract/README.md`, the contract's purpose and planned layout, and `docs/README.md`, what `docs/` holds now and what arrives later.",
            "files": [
              "contract/README.md",
              "docs/README.md"
            ],
            "check": "S6: the commit scan with every list and the word search find nothing; every link resolves",
            "link": "plan.md#contract-and-docs"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, `contract/` and `docs/`, and S5",
        "link": "plan.md#contract-and-docs"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`contract/README.md` says what the contract is for and its planned layout, links the contract's issue and the design's sections, and is the folder's only file.",
            "state": "amended",
            "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
            "excerpt": {
              "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
              "heading": "D8. Links where the plan gives names",
              "paragraph": "Departs from: `README.md`, `CONTRIBUTING.md` and `contract/` and `docs/`, which give these as names, with no link. · As built: `README.md` links SpartanUI, SpartanGraphics and SpartanLabsBuildFramework where it names them, `.github/workflows/ci.yml` where it describes it, `contract/` to `contract/README.md` in its first paragraph and under Documentation, and `docs/plans/` to `docs/README.md`. `docs/README.md` links `plans/`, and the design's folder, `plans/1-contract-and-dashboards-js/`, to its `architecture.md`. `contract/README.md` links the contract's issue, #5, and the two sections of the …",
              "hash": "3f96e6cfca47"
            }
          },
          {
            "text": "`docs/README.md` says what `docs/` holds and what later work adds, linking `plans/` and the design.",
            "state": "amended",
            "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
            "excerpt": {
              "ref": "final-implementation.md#d8-links-where-the-plan-gives-names",
              "heading": "D8. Links where the plan gives names",
              "paragraph": "Departs from: `README.md`, `CONTRIBUTING.md` and `contract/` and `docs/`, which give these as names, with no link. · As built: `README.md` links SpartanUI, SpartanGraphics and SpartanLabsBuildFramework where it names them, `.github/workflows/ci.yml` where it describes it, `contract/` to `contract/README.md` in its first paragraph and under Documentation, and `docs/plans/` to `docs/README.md`. `docs/README.md` links `plans/`, and the design's folder, `plans/1-contract-and-dashboards-js/`, to its `architecture.md`. `contract/README.md` links the contract's issue, #5, and the two sections of the …",
              "hash": "3f96e6cfca47"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "Links in both READMEs: the contract's issue and the design's two sections; `plans/` and the design.",
            "why": "Each name leads to what it names.",
            "when": "S5",
            "ref": "d1d9303",
            "link": "final-implementation.md#d8-links-where-the-plan-gives-names"
          }
        ],
        "files": [
          "contract/README.md",
          "docs/README.md"
        ],
        "tests": "No test reads them; the link check resolved every relative link.",
        "commits": [
          "f29254f",
          "d1d9303"
        ]
      }
    },
    {
      "id": "repository-settings",
      "group": "Repository",
      "name": "The repository settings to apply",
      "system": "dashboards",
      "where": "the repository's settings",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the repository names the settings it is to have. The design has unit 1 name them.",
        "evidence": [
          "`../architecture.md` §11, unit 1 — \"Names the repository settings to apply\""
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "settings-named",
          "name": "The settings named in the repository, to be applied to it",
          "verdict": "accepted",
          "why": "The design has the unit name the settings, as it has unit 20 name the Pages source.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "settings-applied-by-change",
          "name": "Settings applied by the change itself",
          "verdict": "declined",
          "why": "The settings live outside the tree, and the ruleset can name its two checks only once the workflow has reported them; they are applied by hand after the landing.",
          "source": "plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` names the settings already in place: the repository public, and merge commits only.",
            "ref": "plan.md#the-repository-settings",
            "excerpt": {
              "ref": "plan.md#the-repository-settings",
              "heading": "The repository settings",
              "paragraph": "Named in `CONTRIBUTING.md`, applied by hand outside the tree.",
              "hash": "cd85e8dd89c9"
            }
          },
          {
            "text": "It names the settings to apply by hand: a ruleset on `main` that requires a pull request and the two checks, the branch up to date, no force push and no deletion; head branches deleted on merge; and the branch-update button.",
            "ref": "plan.md#the-repository-settings",
            "excerpt": {
              "ref": "plan.md#the-repository-settings",
              "heading": "The repository settings",
              "paragraph": "Named in `CONTRIBUTING.md`, applied by hand outside the tree.",
              "hash": "cd85e8dd89c9"
            }
          },
          {
            "text": "The ruleset is applied once the workflow has reported its two checks.",
            "ref": "plan.md#the-repository-settings",
            "excerpt": {
              "ref": "plan.md#the-repository-settings",
              "heading": "The repository settings",
              "paragraph": "Named in `CONTRIBUTING.md`, applied by hand outside the tree.",
              "hash": "cd85e8dd89c9"
            }
          }
        ],
        "defense": "Docs only. The settings are written down where every contributor reads them, in three lists, in place, to apply and later; applying them is a step outside the change, after the workflow's first report on `main`.",
        "steps": [
          {
            "id": "S5.contributing",
            "what": "Name the settings in `CONTRIBUTING.md`: in place, to apply (the ruleset on `main`, head branches deleted on merge, the branch-update button, Actions if turned off) and later.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S6: the commit scan with every list and the word search find nothing; every link resolves",
            "link": "plan.md#the-repository-settings"
          }
        ],
        "tests": [],
        "risks": [
          "Until the settings are applied, continuous integration gates nothing: the change's own pull request is merged only on two passing checks, ruleset or not."
        ],
        "source": "plan.md, The repository settings and S5",
        "link": "plan.md#the-repository-settings"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`CONTRIBUTING.md` names the settings in place: the repository public, and merge commits only.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the settings, scripts, cases, messages and texts the plan gives, and with the line comments and links of Deviations. `LICENSE` and the design are unchanged.",
              "hash": "27573691d296"
            }
          },
          {
            "text": "It names the settings to apply by hand: the ruleset on `main`, head branches deleted on merge and the branch-update button. None is applied yet; no setting of the repository changed.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eight items of Requirements, \"Acceptance\":",
              "hash": "18c5a47e02f5"
            }
          },
          {
            "text": "It says the ruleset is applied once the workflow has reported its two checks, and that nothing requires them before.",
            "state": "amended",
            "ref": "final-implementation.md#d10-contributingmd-the-ruleset-once-it-is-applied-and-alwaysstrict",
            "excerpt": {
              "ref": "final-implementation.md#d10-contributingmd-the-ruleset-once-it-is-applied-and-alwaysstrict",
              "heading": "D10. `CONTRIBUTING.md`: the ruleset once it is applied, and `alwaysStrict`",
              "paragraph": "Departs from: `CONTRIBUTING.md`, section 5, \"They are the checks the ruleset on `main` requires\", and section 2's bullet on `tsconfig.json`, \"none of the checks that `strict` or the compiler turns on by default set to `false`\". · As built: \"They are the names under which the ruleset on `main` requires the two checks, once it is applied after the workflow's first run (Repository settings, below).\"; and \"none of the checks that `strict` or the compiler turns on by default set to `false`, save `alwaysStrict`, which the compiler itself refuses set to `false`\". · Why: as D7's first comment, the …",
              "hash": "21a6e12d9571"
            }
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The ruleset's sentence says the checks are required only once it is applied, after the workflow's first run.",
            "why": "The repository has no ruleset until its settings are applied.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d10-contributingmd-the-ruleset-once-it-is-applied-and-alwaysstrict"
          }
        ],
        "files": [
          "CONTRIBUTING.md"
        ],
        "tests": "No test; applied by hand later.",
        "commits": [
          "f29254f"
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The repository's foundation, made of new files but the rewritten README: the root files, an empty private `dashboards-js` package with its test sets, type check and continuous integration, and the folders of the contract and the documentation. Nothing is published and no version moves; the later units of #1 build on its seams, and three known gaps are left to the files' comments and `CONTRIBUTING.md`.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` starts its line at `0.1.0-SNAPSHOT`, private; its first release, as `0.1.0`, is #13's"
    },
    "downstream": [
      {
        "who": "The later units that add to `dashboards-js` (#5 to #13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "Their tests run in the set folders with Node alone and nothing installed; they add no dependency at run time, pin each development dependency exactly and keep the lock file's rules; the gating set also fails a stray folder or test file, a set left out of the scripts, another `typecheck` script and a `tsconfig.json` off its named settings.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The contract's unit (#5)",
        "kind": "system",
        "system": "contract",
        "effect": "additive",
        "summary": "`contract/` exists with its README, reachable from the package's tests at `../contract/`; it rewrites the README's line on the contract and `contract/README.md`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Gradle build's unit (#14) and the Compose and SpartanUI units",
        "kind": "system",
        "system": "dashboards",
        "effect": "additive",
        "summary": "They extend `.gitignore` without catching `dashboards-js/bin/`, take `.gitattributes` and `.editorconfig`, add their jobs beside `dashboards-js` with its two check names unchanged, and set their versions where `CONTRIBUTING.md` says; no test holds those files, so they check them by hand.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Contributors",
        "kind": "consumer",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "From `dashboards-js/`: `npm test` and `npm run test:<set>` with Node 22.12.0 or later and nothing installed, then `npm ci` and `npm run typecheck`; every text file is checked out with LF, on Windows too.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "Continuous integration reports the two checks `dashboards-js (Linux)` and `dashboards-js (Windows)` on every push and pull request to `main`, and gates nothing until the settings `CONTRIBUTING.md` names are applied by hand.",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ],
    "adaptation": [
      {
        "who": "The repository",
        "system": "dashboards",
        "need": "none",
        "summary": "Nothing to adopt: the repository held no code, and no file uses a mechanism this unit replaces.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#7-known-gaps",
    "changes": [
      {
        "what": "Known gaps recorded: no test reads the workflow, `.gitignore` or `.gitattributes`, and the gating test of `tsconfig.json` holds only the settings it names.",
        "why": "The reviews asked for tests of the repository's own files; module 1's tests hold only the package's files, and holding every setting would take the file's whole text.",
        "when": "Resolutions of Quality Reviews 1 and 2"
      },
      {
        "what": "A follow-up added: the workflow's first two runs, on the change's pull request, show acceptance 3 and settle four of the plan's assumptions.",
        "why": "The workflow has not run on GitHub yet, so what only continuous integration runs is still to be confirmed.",
        "when": "Document step: reconciling the plan and its consequences"
      }
    ],
    "dump": {
      "computed": {
        "base": "3be708d",
        "merge": "0b137e8",
        "from": "git"
      },
      "dumps": []
    }
  },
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
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-20",
    "items": [
      {
        "issue": 4,
        "title": "The repository and the JavaScript package"
      },
      {
        "issue": 5,
        "title": "The contract"
      },
      {
        "issue": 6,
        "title": "Elements and the board-kind registry, in JavaScript"
      },
      {
        "issue": 7,
        "title": "The plain HTML preview"
      },
      {
        "issue": 8,
        "title": "The repository work board's JavaScript definition"
      },
      {
        "issue": 9,
        "title": "The org work board's JavaScript definition"
      },
      {
        "issue": 10,
        "title": "The issue and tracking boards in JavaScript: the board itself"
      },
      {
        "issue": 11,
        "title": "The issue and tracking boards in JavaScript: the remaining Tabs"
      },
      {
        "issue": 12,
        "title": "The tooling and the built file"
      },
      {
        "issue": 13,
        "title": "Module 1's first release"
      }
    ]
  },
  "followUps": [
    {
      "name": "The workflow's first two runs",
      "note": "On the change's pull request, before it merges: `dashboards-js (Linux)` and `dashboards-js (Windows)` both passing show acceptance 3 and settle four of the plan's assumptions."
    },
    {
      "name": "Apply the repository settings",
      "note": "The ruleset on `main` requiring the two checks, head branches deleted on merge and the branch-update button, applied by hand once the workflow has reported its two checks."
    },
    {
      "name": "Move the Node floor to the 24 line",
      "note": "Node 22 leaves maintenance on 2027-04-30: `engines.node`, the gating test's floor, `@types/node` and both runs move together in a change of their own; #13 plans how it stands to the first release."
    },
    {
      "name": "Take a newer TypeScript or `@types/node`",
      "note": "In a change of its own, the manifest and the lock file together, from a tree with no `node_modules`; for TypeScript, the gating test's two lists of checks compared with the release."
    },
    {
      "name": "Run the test sets on a newer Node line",
      "note": "Added by a later unit whose code wants one, as a further matrix entry, the two check names unchanged."
    },
    {
      "name": "The Kotlin library's version in the build framework",
      "note": "`CONTRIBUTING.md`'s line for the Kotlin library gives way to the build framework's own values, the design's follow-up F13."
    }
  ],
  "documents": [
    {
      "label": "Issue #4",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/4",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md",
      "note": "section 11, unit 1, and the sections it rests on"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the unit's research question, its verification and summary"
    },
    {
      "label": "Checking the JSDoc types",
      "path": "research/jsdoc-type-check.md",
      "note": "the findings behind the type check"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the six stages and every file the change writes, as revised after the three reviews"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, its follow-ups and its known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements and the ten deviations"
    },
    {
      "label": "Repository state board",
      "path": "../../../dashboards/index.html",
      "note": "the repository's systems as built at the change's code"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1, written at the start of this unit's run; the Verdict column and the options the plan adds come from this unit's plan as accepted, and the As built column from its record of the build, `final-implementation.md`, where each change since the plan's acceptance is recorded.",
    "corrections": [
      {
        "what": "The defence of the root files' verdict named a private repository; it now says \"another of the organization's repositories\", and the plan's forms on this board show its name as \"…\". Nothing else changed.",
        "when": "2026-12-25T17:05:05Z"
      }
    ]
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards": "../../../dashboards/index.html"
    }
  },
  "issueBoards": {
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html",
    "7": "../7-js-preview/dashboard.html"
  }
}
);
