/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 12,
  "slug": "12-js-tooling",
  "folder": "docs/plans/1-contract-and-dashboards-js/12-js-tooling",
  "kind": "issue",
  "title": "The tooling and the built file",
  "issueTitle": "The tooling and the built file",
  "function": "The command line of `dashboards-js` gains its second command, `elements`, which turns one board's data file into its `board-elements/1` document and refuses an option it does not know. The package gains the one self-contained file that carries all of module 1, built from its own source, which a consumer can run or `require`. It is unit 9 of #1 and lands after #8.",
  "status": "built",
  "sized": "2026-12-29T03:28:03Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-12-js-tooling",
  "baseline": {
    "ref": "main",
    "sha": "b65e83a3050db62e4a8888bd3b4b689331ee3958",
    "date": "2026-12-28"
  },
  "asBuilt": {
    "sha": "1e91d67a1d01e0b56abce23344921b6120c3c7b8",
    "merge": "1e91d67a1d01e0b56abce23344921b6120c3c7b8",
    "pr": 60,
    "date": "2026-12-29",
    "at": "2026-12-29T08:52:30Z",
    "footprint": {
      "computed": {
        "base": "13740e9",
        "merge": "1e91d67",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 66,
        "add": 39944,
        "del": 14377,
        "byKind": {
          "code": {
            "files": 10,
            "add": 351,
            "del": 16
          },
          "tests": {
            "files": 13,
            "add": 960,
            "del": 33
          },
          "build": {
            "files": 4,
            "add": 16,
            "del": 4
          },
          "documents": {
            "files": 15,
            "add": 5880,
            "del": 46
          },
          "boards": {
            "files": 24,
            "add": 32737,
            "del": 14278
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 36,
          "add": 38509,
          "del": 14285,
          "kinds": {
            "documents": 5779,
            "boards": 47015
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 27,
              "add": 37347,
              "del": 13821,
              "kinds": {
                "documents": 5779,
                "boards": 45389
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 24,
                  "add": 36423,
                  "del": 13659,
                  "kinds": {
                    "documents": 5779,
                    "boards": 44303
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/",
                      "files": 8,
                      "add": 21627,
                      "del": 0,
                      "kinds": {
                        "documents": 5756,
                        "boards": 15871
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/",
                      "files": 4,
                      "add": 5768,
                      "del": 2717,
                      "kinds": {
                        "documents": 2,
                        "boards": 8483
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/",
                      "files": 4,
                      "add": 2420,
                      "del": 2249,
                      "kinds": {
                        "documents": 2,
                        "boards": 4667
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/",
                      "files": 1,
                      "add": 7,
                      "del": 3,
                      "kinds": {
                        "documents": 10
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "documents": 2
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/",
                      "files": 1,
                      "add": 2,
                      "del": 0,
                      "kinds": {
                        "documents": 2
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/",
                      "files": 1,
                      "add": 1,
                      "del": 1,
                      "kinds": {
                        "documents": 2
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 9,
              "add": 1162,
              "del": 464,
              "kinds": {
                "boards": 1626
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-tooling/",
                  "files": 4,
                  "add": 928,
                  "del": 310,
                  "kinds": {
                    "boards": 1238
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 25,
          "add": 1319,
          "del": 50,
          "kinds": {
            "code": 367,
            "tests": 993,
            "build": 9
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 13,
              "add": 960,
              "del": 33,
              "kinds": {
                "tests": 993
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 3,
                  "add": 332,
                  "del": 1,
                  "kinds": {
                    "tests": 333
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/scripts/",
                      "files": 1,
                      "add": 302,
                      "del": 0,
                      "kinds": {
                        "tests": 302
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/component/cli/",
                      "files": 2,
                      "add": 30,
                      "del": 1,
                      "kinds": {
                        "tests": 31
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/integration/",
                  "files": 2,
                  "add": 239,
                  "del": 0,
                  "kinds": {
                    "tests": 239
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/integration/cli/",
                      "files": 2,
                      "add": 239,
                      "del": 0,
                      "kinds": {
                        "tests": 239
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/e2e/",
                  "files": 2,
                  "add": 210,
                  "del": 1,
                  "kinds": {
                    "tests": 211
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/e2e/scripts/",
                      "files": 1,
                      "add": 170,
                      "del": 0,
                      "kinds": {
                        "tests": 170
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/e2e/bin/",
                      "files": 1,
                      "add": 40,
                      "del": 1,
                      "kinds": {
                        "tests": 41
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 5,
                  "add": 150,
                  "del": 31,
                  "kinds": {
                    "tests": 181
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/scripts/",
                      "files": 1,
                      "add": 30,
                      "del": 0,
                      "kinds": {
                        "tests": 30
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/cli/",
                      "files": 1,
                      "add": 19,
                      "del": 3,
                      "kinds": {
                        "tests": 22
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 1,
                  "add": 29,
                  "del": 0,
                  "kinds": {
                    "tests": 29
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/scripts/",
                      "files": 1,
                      "add": 29,
                      "del": 0,
                      "kinds": {
                        "tests": 29
                      },
                      "system": "dashboards-js"
                    }
                  ]
                }
              ]
            },
            {
              "path": "dashboards-js/scripts/",
              "files": 2,
              "add": 235,
              "del": 0,
              "kinds": {
                "code": 235
              },
              "system": "dashboards-js-tooling"
            },
            {
              "path": "dashboards-js/src/",
              "files": 6,
              "add": 114,
              "del": 15,
              "kinds": {
                "code": 129
              },
              "system": "dashboards-js-tooling",
              "children": [
                {
                  "path": "dashboards-js/src/cli/",
                  "files": 6,
                  "add": 114,
                  "del": 15,
                  "kinds": {
                    "code": 129
                  },
                  "system": "dashboards-js-tooling"
                }
              ]
            },
            {
              "path": "dashboards-js/bin/",
              "files": 1,
              "add": 1,
              "del": 0,
              "kinds": {
                "code": 1
              },
              "system": "dashboards-js-tooling"
            }
          ]
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 6,
          "del": 3,
          "kinds": {
            "build": 9
          },
          "system": null,
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 6,
              "del": 3,
              "kinds": {
                "build": 9
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/dashboard.html",
          "add": 9104,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 2198,
          "del": 2896,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 2198,
          "del": 2896,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 2198,
          "del": 2896,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/plan.js",
          "add": 3385,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/plan.json",
          "add": 3382,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/dashboard.html",
          "add": 1923,
          "del": 906,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.js",
          "add": 1922,
          "del": 905,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.json",
          "add": 1922,
          "del": 905,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/plan.md",
          "add": 2014,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/superseded/plan-2026-12-29-2.md",
          "add": 1909,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/dashboard.html",
          "add": 807,
          "del": 750,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.js",
          "add": 806,
          "del": 749,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.json",
          "add": 806,
          "del": 749,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/superseded/plan-2026-12-29.md",
          "add": 1332,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/index.html",
          "add": 464,
          "del": 155,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/content.json",
          "add": 430,
          "del": 131,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 308,
          "del": 54,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 308,
          "del": 54,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 308,
          "del": 54,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/scripts/built-file.test.js",
          "add": 302,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/consequences.md",
          "add": 275,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/final-implementation.md",
          "add": 226,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/scripts/built-file.js",
          "add": 212,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "dashboards-js/test/integration/cli/elements.test.js",
          "add": 208,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 117,
          "del": 77,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/e2e/scripts/build.test.js",
          "add": 170,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 88,
          "del": 53,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/src/cli/elements.js",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "README.md",
          "add": 67,
          "del": 23,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/src.test.js",
          "add": 58,
          "del": 13,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 35,
          "del": 16,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/workspace.dsl",
          "add": 30,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/e2e/bin/dashboards.test.js",
          "add": 40,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/package.test.js",
          "add": 31,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/integration/cli/files.test.js",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/scripts/built-file.test.js",
          "add": 30,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/deterministic/scripts/built-file.test.js",
          "add": 29,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/tsconfig.test.js",
          "add": 12,
          "del": 12,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 13,
          "del": 11,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/scripts/build.js",
          "add": 23,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "dashboards-js/test/gating/cli/run.test.js",
          "add": 19,
          "del": 3,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/cli/problems.test.js",
          "add": 21,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 12,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/src/cli/preview.js",
          "add": 4,
          "del": 11,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "dashboards-js/src/cli/problems.js",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "dashboards-js/test/component/cli/run.test.js",
          "add": 9,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 6,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 16,
        "add": 37,
        "del": 14
      }
    }
  },
  "systems": [
    {
      "slug": "dashboards-js-tooling",
      "name": "Tooling",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-tooling/index.html"
    },
    {
      "slug": "dashboards",
      "name": ".dashboards",
      "slot": 0,
      "top": ".dashboards",
      "status": "built",
      "board": "docs/dashboards/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-29T08:59:37Z",
    "updated": "2026-12-29T08:59:37Z",
    "detail": "Landed in PR #60.",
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
    "interview": [
      {
        "text": "Which existing files may the elements command write over?",
        "options": [
          "Only a new file; an existing one is always refused",
          "A new file, or one that begins exactly as this command's files begin",
          "Any file that reads as a board's document, however it is laid out",
          "Any file"
        ],
        "answer": "A new file, or one that begins exactly as this command's files begin.",
        "asked": "2026-12-29T03:55:28Z",
        "answered": "2026-12-29T03:59:58Z"
      },
      {
        "text": "What is the built file called, and where is it written?",
        "options": [
          "dashboards-js/dist/dashboards-js.cjs, named as the module",
          "dashboards-js/dist/dashboards.cjs, named as the command",
          "dashboards-js/dist/dashboards-js-<version>.cjs, with the version in the name"
        ],
        "answer": "dashboards-js/dist/dashboards-js.cjs, named as the module.",
        "asked": "2026-12-29T03:55:28Z",
        "answered": "2026-12-29T03:59:58Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-29T06:40:11Z"
    },
    "stages": [
      {
        "id": "S1",
        "name": "The elements command",
        "state": "done",
        "rows": [
          "elements-command",
          "document-written",
          "option-refusal",
          "tests"
        ],
        "brief": "A board's data made into its document from the command line, written to a new file or over one of the command's own, and the program given a name to be installed under",
        "kind": "work",
        "steps": [
          {
            "id": "problems",
            "name": "The line that prints a problem",
            "state": "done",
            "finished": "2026-12-29T05:05:24Z"
          },
          {
            "id": "elements",
            "name": "The command and its tests",
            "state": "done",
            "finished": "2026-12-29T05:06:07Z"
          },
          {
            "id": "program",
            "name": "The program's name and first line",
            "state": "done",
            "finished": "2026-12-29T05:06:29Z"
          }
        ],
        "ref": "plan.md#s1--the-elements-command",
        "started": "2026-12-29T05:04:47Z",
        "finished": "2026-12-29T05:06:38Z",
        "report": "The program has a second command, elements, which makes one board's data into its board-elements/1 document on one line, prints every fault of the data at once and writes nothing for data that has one, and replaces only a file that begins as its own documents do. All 23 fixture boards give their expected documents. The line that prints a problem is shared by both commands, and the package names its program dashboards, whose file can be started by its own first line. The tests of the command line, the manifest and the program pass on Linux with Node 22.24.0, 68 of 69 with one that only Windows runs, and the type check passes."
      },
      {
        "id": "S2",
        "name": "The one built file",
        "state": "done",
        "rows": [
          "built-file",
          "page-script-kept",
          "tests"
        ],
        "brief": "All of module 1 in one file, made from the source with Node alone, shown to give what the source gives, and made in continuous integration",
        "kind": "work",
        "steps": [
          {
            "id": "text",
            "name": "The text of the file",
            "state": "done",
            "finished": "2026-12-29T05:07:17Z"
          },
          {
            "id": "build",
            "name": "The file made and compared with the source",
            "state": "done",
            "finished": "2026-12-29T05:08:03Z"
          },
          {
            "id": "guards",
            "name": "The manifest, the type check and the rule on imports",
            "state": "done",
            "finished": "2026-12-29T05:08:33Z"
          },
          {
            "id": "integration",
            "name": "The step in continuous integration",
            "state": "done",
            "finished": "2026-12-29T05:08:48Z"
          }
        ],
        "ref": "plan.md#s2--the-one-built-file",
        "started": "2026-12-29T05:06:38Z",
        "finished": "2026-12-29T05:08:48Z",
        "report": "All of module 1 is made into one file, dashboards-js/dist/dashboards-js.cjs, from the source with Node alone: 1,280,433 bytes, SHA-256 d57cab29ea6893a34b2d59f66a3dba29b8cd391bae132c6c9f3f130ceff77400. Alone in a folder it gives the documents of all 23 fixture boards, the pages of one board of each kind and the entry point's names as the source does, with nothing on standard error; a source it cannot be made from is refused and the former file stands. The manifest has its build script, the type check reads scripts/, no file of src/ or bin/ may import dynamically, and both runs of continuous integration have a step that makes the file, which no run has taken yet. The new tests, the changed guards and the type check pass on Linux with Node 22.24.0."
      },
      {
        "id": "S3",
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
            "finished": "2026-12-29T05:09:28Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-29T05:09:28Z"
          },
          {
            "id": "changelog",
            "name": "The CHANGELOG",
            "state": "done",
            "finished": "2026-12-29T05:09:28Z"
          },
          {
            "id": "landed",
            "name": "Notes in the earlier records",
            "state": "done",
            "finished": "2026-12-29T08:25:27Z"
          }
        ],
        "ref": "plan.md#s3--the-documents",
        "started": "2026-12-29T05:08:48Z",
        "finished": "2026-12-29T08:25:27Z",
        "report": "The nine dated notes and closed marks stand in the design and in the records of units #6 to #11, each beside the statement it is about, and no earlier statement is removed or reworded."
      },
      {
        "id": "S4",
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
            "finished": "2026-12-29T05:09:55Z"
          },
          {
            "id": "planted",
            "name": "Each case seen failing once",
            "state": "done",
            "finished": "2026-12-29T05:10:52Z"
          },
          {
            "id": "wording",
            "name": "Words, links and what must not change",
            "state": "done",
            "finished": "2026-12-29T05:12:14Z"
          }
        ],
        "ref": "plan.md#s4--the-checks",
        "finished": "2026-12-29T05:12:14Z",
        "report": "A copy with nothing installed makes the built file with Node 22.12.0 alone, twice with the same bytes, and Node 22.24.0 makes the same: 1,280,433 bytes, SHA-256 d57cab29ea6893a34b2d59f66a3dba29b8cd391bae132c6c9f3f130ceff77400. After the install, the suites that exercise the change pass at both releases, 111 of 112 each with one that only Windows runs, and the type check passes. Each of the eighteen planted changes fails the tests the plan names for it. The wording scan finds nothing, every relative link and anchor resolves, only the built file is ignored, and what must not change has not. The README's new commands run as written, and an install by path gives the command dashboards and leaves the checkout as it was. Nothing was run on Windows. Of the documents, the notes in the earlier records are still to be made.",
        "result": "passed"
      },
      {
        "id": "S5",
        "name": "The boards at hand",
        "state": "done",
        "rows": [
          "real-boards"
        ],
        "brief": "Both commands run over every board's data file that can be reached, and what is found recorded",
        "kind": "check",
        "steps": [
          {
            "id": "public",
            "name": "The boards of the public repositories",
            "state": "done",
            "finished": "2026-12-29T05:11:36Z"
          },
          {
            "id": "private",
            "name": "The data a private repository keeps",
            "state": "done",
            "finished": "2026-12-29T05:11:49Z"
          },
          {
            "id": "record",
            "name": "What was found",
            "state": "done",
            "finished": "2026-12-29T05:12:51Z"
          }
        ],
        "ref": "plan.md#s5--the-boards-at-hand",
        "finished": "2026-12-29T05:12:51Z",
        "report": "Both commands were run with the built file over the 60 board data files at hand. 58 give a document and a page: all 10 of this repository, both of the organization's rules repository, and 46 of the 48 a private repository keeps. The two refused, one issue board and one repository work board, are refused by the rules field-form and entry-once, as many and by the same rules as before the change. No document made broke the contract, so no defect in a kind of board was found. The pages were not looked at in a browser. The organization's own org work board and the boards of its other repositories are not at hand and stay a follow-up. Of the documents, the notes in the earlier records are still to be made.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-29T08:59:37Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T03:28:03Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T03:28:03Z",
          "ended": "2026-12-29T03:55:28Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-29T03:28:03Z"
          },
          "detail": "The elements command and the one built file are sized as work inside the Tooling alone; planning starts from the design's slice for this unit.",
          "interview": [
            {
              "text": "Which existing files may the elements command write over?",
              "options": [
                "Only a new file; an existing one is always refused",
                "A new file, or one that begins exactly as this command's files begin",
                "Any file that reads as a board's document, however it is laid out",
                "Any file"
              ],
              "answer": "A new file, or one that begins exactly as this command's files begin.",
              "asked": "2026-12-29T03:55:28Z",
              "answered": "2026-12-29T03:59:58Z"
            },
            {
              "text": "What is the built file called, and where is it written?",
              "options": [
                "dashboards-js/dist/dashboards-js.cjs, named as the module",
                "dashboards-js/dist/dashboards.cjs, named as the command",
                "dashboards-js/dist/dashboards-js-<version>.cjs, with the version in the name"
              ],
              "answer": "dashboards-js/dist/dashboards-js.cjs, named as the module.",
              "asked": "2026-12-29T03:55:28Z",
              "answered": "2026-12-29T03:59:58Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-29T03:59:58Z",
          "ended": "2026-12-29T04:00:36Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-29T03:59:58Z"
          },
          "detail": "The elements command writes a new file, or replaces one that begins exactly as its own files begin; the built file is dashboards-js/dist/dashboards-js.cjs.",
          "interview": [
            {
              "text": "Which existing files may the elements command write over?",
              "options": [
                "Only a new file; an existing one is always refused",
                "A new file, or one that begins exactly as this command's files begin",
                "Any file that reads as a board's document, however it is laid out",
                "Any file"
              ],
              "answer": "A new file, or one that begins exactly as this command's files begin.",
              "asked": "2026-12-29T03:55:28Z",
              "answered": "2026-12-29T03:59:58Z"
            },
            {
              "text": "What is the built file called, and where is it written?",
              "options": [
                "dashboards-js/dist/dashboards-js.cjs, named as the module",
                "dashboards-js/dist/dashboards.cjs, named as the command",
                "dashboards-js/dist/dashboards-js-<version>.cjs, with the version in the name"
              ],
              "answer": "dashboards-js/dist/dashboards-js.cjs, named as the module.",
              "asked": "2026-12-29T03:55:28Z",
              "answered": "2026-12-29T03:59:58Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T04:00:36Z",
          "ended": "2026-12-29T05:03:01Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T05:01:18Z"
          },
          "detail": "What the change does to its surroundings is written: nothing is published, two surfaces are new and both are Experimental, two follow-ups of earlier units close, five are left, and nine known gaps are recorded.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-29T04:00:36Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-29T04:00:36Z",
                "finished": "2026-12-29T04:30:12Z",
                "report": "The design holds against the code as the earlier units built it, and two choices are settled: elements writes over nothing but a document of its own, known by how it begins, and the built file is dashboards-js/dist/dashboards-js.cjs, made on demand and kept out of git."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T04:30:12Z",
                "finished": "2026-12-29T04:39:03Z",
                "report": "The plan is drafted: the elements command, the one built file and how it is made, their tests, the documents and the run over the boards at hand, in three stages of work and two of checks."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T04:39:03Z",
                "finished": "2026-12-29T04:49:15Z",
                "report": "The plan holds: its code, taken from the plan's own text, passes the type check and the guards, makes the one file with the same bytes each time, and gives every answer the tests are to hold; the check corrected the rule on imports, the README's words on the built file and a few facts, and has the guard of the imports read each file once.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T04:49:15Z",
                "finished": "2026-12-29T05:01:18Z",
                "report": "What the change does to its surroundings is written: nothing is published, two surfaces are new and both are Experimental, two follow-ups of earlier units close, five are left, and nine known gaps are recorded."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T05:01:18Z",
                "finished": "2026-12-29T05:03:01Z",
                "report": "The plan is complete and leaves nothing open: the elements command as a second command beside preview, and one CommonJS file made from the package's own source with Node alone."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T05:03:01Z",
          "ended": "2026-12-29T05:04:47Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T05:03:01Z"
          },
          "detail": "The plan is complete and leaves nothing open: the elements command as a second command beside preview, and one CommonJS file made from the package's own source with Node alone.",
          "branch": "feat/issue-12-js-tooling"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T05:04:47Z",
          "ended": "2026-12-29T05:15:44Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T05:12:51Z",
            "note": "S5 reported done; S3 current"
          },
          "detail": "Both commands were run with the built file over the 60 board data files at hand. 58 give a document and a page: all 10 of this repository, both of the organization's rules repository, and 46 of the 48 a private repository keeps. The two refused, one issue board and one repository work board, are refused by the rules field-form and entry-once, as many and by the same rules as before the change. No document made broke the contract, so no defect in a kind of board was found. The pages were not looked at in a browser. The organization's own org work board and the boards of its other repositories are not at hand and stay a follow-up. Of the documents, the notes in the earlier records are still to be made.",
          "stages": [
            {
              "id": "S1",
              "name": "The elements command",
              "state": "done",
              "rows": [
                "elements-command",
                "document-written",
                "option-refusal",
                "tests"
              ],
              "brief": "A board's data made into its document from the command line, written to a new file or over one of the command's own, and the program given a name to be installed under",
              "kind": "work",
              "steps": [
                {
                  "id": "problems",
                  "name": "The line that prints a problem",
                  "state": "done",
                  "finished": "2026-12-29T05:05:24Z"
                },
                {
                  "id": "elements",
                  "name": "The command and its tests",
                  "state": "done",
                  "finished": "2026-12-29T05:06:07Z"
                },
                {
                  "id": "program",
                  "name": "The program's name and first line",
                  "state": "done",
                  "finished": "2026-12-29T05:06:29Z"
                }
              ],
              "ref": "plan.md#s1--the-elements-command",
              "started": "2026-12-29T05:04:47Z",
              "finished": "2026-12-29T05:06:38Z",
              "report": "The program has a second command, elements, which makes one board's data into its board-elements/1 document on one line, prints every fault of the data at once and writes nothing for data that has one, and replaces only a file that begins as its own documents do. All 23 fixture boards give their expected documents. The line that prints a problem is shared by both commands, and the package names its program dashboards, whose file can be started by its own first line. The tests of the command line, the manifest and the program pass on Linux with Node 22.24.0, 68 of 69 with one that only Windows runs, and the type check passes."
            },
            {
              "id": "S2",
              "name": "The one built file",
              "state": "done",
              "rows": [
                "built-file",
                "page-script-kept",
                "tests"
              ],
              "brief": "All of module 1 in one file, made from the source with Node alone, shown to give what the source gives, and made in continuous integration",
              "kind": "work",
              "steps": [
                {
                  "id": "text",
                  "name": "The text of the file",
                  "state": "done",
                  "finished": "2026-12-29T05:07:17Z"
                },
                {
                  "id": "build",
                  "name": "The file made and compared with the source",
                  "state": "done",
                  "finished": "2026-12-29T05:08:03Z"
                },
                {
                  "id": "guards",
                  "name": "The manifest, the type check and the rule on imports",
                  "state": "done",
                  "finished": "2026-12-29T05:08:33Z"
                },
                {
                  "id": "integration",
                  "name": "The step in continuous integration",
                  "state": "done",
                  "finished": "2026-12-29T05:08:48Z"
                }
              ],
              "ref": "plan.md#s2--the-one-built-file",
              "started": "2026-12-29T05:06:38Z",
              "finished": "2026-12-29T05:08:48Z",
              "report": "All of module 1 is made into one file, dashboards-js/dist/dashboards-js.cjs, from the source with Node alone: 1,280,433 bytes, SHA-256 d57cab29ea6893a34b2d59f66a3dba29b8cd391bae132c6c9f3f130ceff77400. Alone in a folder it gives the documents of all 23 fixture boards, the pages of one board of each kind and the entry point's names as the source does, with nothing on standard error; a source it cannot be made from is refused and the former file stands. The manifest has its build script, the type check reads scripts/, no file of src/ or bin/ may import dynamically, and both runs of continuous integration have a step that makes the file, which no run has taken yet. The new tests, the changed guards and the type check pass on Linux with Node 22.24.0."
            },
            {
              "id": "S3",
              "name": "The documents",
              "state": "current",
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
                  "finished": "2026-12-29T05:09:28Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-29T05:09:28Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-29T05:09:28Z"
                },
                {
                  "id": "landed",
                  "name": "Notes in the earlier records"
                }
              ],
              "ref": "plan.md#s3--the-documents",
              "started": "2026-12-29T05:08:48Z"
            },
            {
              "id": "S4",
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
                  "finished": "2026-12-29T05:09:55Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-29T05:10:52Z"
                },
                {
                  "id": "wording",
                  "name": "Words, links and what must not change",
                  "state": "done",
                  "finished": "2026-12-29T05:12:14Z"
                }
              ],
              "ref": "plan.md#s4--the-checks",
              "finished": "2026-12-29T05:12:14Z",
              "report": "A copy with nothing installed makes the built file with Node 22.12.0 alone, twice with the same bytes, and Node 22.24.0 makes the same: 1,280,433 bytes, SHA-256 d57cab29ea6893a34b2d59f66a3dba29b8cd391bae132c6c9f3f130ceff77400. After the install, the suites that exercise the change pass at both releases, 111 of 112 each with one that only Windows runs, and the type check passes. Each of the eighteen planted changes fails the tests the plan names for it. The wording scan finds nothing, every relative link and anchor resolves, only the built file is ignored, and what must not change has not. The README's new commands run as written, and an install by path gives the command dashboards and leaves the checkout as it was. Nothing was run on Windows. Of the documents, the notes in the earlier records are still to be made.",
              "result": "passed"
            },
            {
              "id": "S5",
              "name": "The boards at hand",
              "state": "done",
              "rows": [
                "real-boards"
              ],
              "brief": "Both commands run over every board's data file that can be reached, and what is found recorded",
              "kind": "check",
              "steps": [
                {
                  "id": "public",
                  "name": "The boards of the public repositories",
                  "state": "done",
                  "finished": "2026-12-29T05:11:36Z"
                },
                {
                  "id": "private",
                  "name": "The data a private repository keeps",
                  "state": "done",
                  "finished": "2026-12-29T05:11:49Z"
                },
                {
                  "id": "record",
                  "name": "What was found",
                  "state": "done",
                  "finished": "2026-12-29T05:12:51Z"
                }
              ],
              "ref": "plan.md#s5--the-boards-at-hand",
              "finished": "2026-12-29T05:12:51Z",
              "report": "Both commands were run with the built file over the 60 board data files at hand. 58 give a document and a page: all 10 of this repository, both of the organization's rules repository, and 46 of the 48 a private repository keeps. The two refused, one issue board and one repository work board, are refused by the rules field-form and entry-once, as many and by the same rules as before the change. No document made broke the contract, so no defect in a kind of board was found. The pages were not looked at in a browser. The organization's own org work board and the boards of its other repositories are not at hand and stay a follow-up. Of the documents, the notes in the earlier records are still to be made.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T05:15:44Z",
          "ended": "2026-12-29T05:28:20Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T05:15:44Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T05:28:20Z",
              "findings": {
                "test": 4,
                "code": 5
              },
              "severity": {
                "minor": 1,
                "other": 8
              },
              "route": "re-plan-then-remediation",
              "note": "Of 1,479 tests 1,478 pass, and one is skipped, which only Windows runs. Nothing is wrong for the source as it stands. Changes requested, with nine findings: four in the tests, three in the code, and two in the documents, which are counted here as code. In the tests: no case gives `elements` a one-line data file of another schema as its output, so a weaker overwrite rule would pass; the built file's comments and its strict mode are held by no test; the test of the type check would let the built file's folder in; and the plan names tests for a pipe and a symbolic link that are not there. In the code that makes the built file: an export of the entry point named like a global would replace that global in every module; a name that a module passes on from another becomes a name of its own; and a default import of one of Node's modules is undefined. In the documents: a repository work board nested too deep does not give every problem at once, and the CHANGELOG says more of the overwrite rule than it does. The plan is corrected first, then the fixes are made."
            }
          ]
        },
        {
          "since": "2026-12-29T06:29:16Z",
          "ended": "2026-12-29T06:40:11Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T06:29:16Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T06:40:11Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "All nine findings of the first review are closed, and all 45 planted faults are caught. Of 1,485 tests 1,484 pass, and one is skipped, which only Windows runs. Changes requested, with one new finding, of low severity, in the code that makes the built file: where a module passes a name on, the file keeps the statement's lines and drops its semicolon, so a line above with no semicolon can join a line below that begins with a bracket or a template. No module of today's source does so. The plan is corrected first, then the builder, and the built file's SHA-256 and its run over the real boards are then to be made again."
            }
          ]
        },
        {
          "since": "2026-12-29T07:09:10Z",
          "ended": "2026-12-29T07:21:07Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T07:09:10Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "running",
              "date": "2026-12-29",
              "at": "2026-12-29T07:09:10Z",
              "findings": {}
            }
          ]
        },
        {
          "since": null,
          "ended": "2026-12-29T07:21:07Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-29T07:21:07Z",
            "note": "0 of 6 stages done"
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-29",
              "at": "2026-12-29T07:21:07Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              }
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T05:28:20Z",
          "ended": "2026-12-29T06:29:16Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T06:29:16Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Every finding of the first review is answered as the corrected plan says, with no deviation. The built file is 1,284,099 bytes, SHA-256 b2b37b6f4c3eb9b16da6b45ef7ceadb5acb6eca8f956b6d2252d375f0ed2d0f2, the same bytes from Node 22.12.0 and 22.24.0. The full suite passes: 1,484 of 1,485 tests, one skipped, which only Windows runs. Each planted change fails in every test file the plan names for it. The run over the real boards was made again with the new file: 58 of 60 made and drawn, the same two refused by the same rules. Not run: Windows, and the workflow's new step.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-29T06:23:55Z",
                "report": "The plan is corrected for every finding of the first review, and its fixes were tried on a copy: a name in the built file means what it means in the source, a default import is refused by its file and its line, the documents say of the faults and of the overwrite rule what the commands do, and the tests hold each of these, a pipe and a symbolic link among them. The built file's size and SHA-256 change, so the run over the real boards is made again."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-29T06:23:55Z",
                "finished": "2026-12-29T06:29:16Z",
                "report": "Every finding of the first review is answered as the corrected plan says, with no deviation. The built file is 1,284,099 bytes, SHA-256 b2b37b6f4c3eb9b16da6b45ef7ceadb5acb6eca8f956b6d2252d375f0ed2d0f2, the same bytes from Node 22.12.0 and 22.24.0. The full suite passes: 1,484 of 1,485 tests, one skipped, which only Windows runs. Each planted change fails in every test file the plan names for it. The run over the real boards was made again with the new file: 58 of 60 made and drawn, the same two refused by the same rules. Not run: Windows, and the workflow's new step."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-29T06:29:16Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T05:28:20Z",
              "findings": {
                "test": 4,
                "code": 5
              },
              "severity": {
                "minor": 1,
                "other": 8
              },
              "route": "re-plan-then-remediation",
              "note": "Of 1,479 tests 1,478 pass, and one is skipped, which only Windows runs. Nothing is wrong for the source as it stands. Changes requested, with nine findings: four in the tests, three in the code, and two in the documents, which are counted here as code. In the tests: no case gives `elements` a one-line data file of another schema as its output, so a weaker overwrite rule would pass; the built file's comments and its strict mode are held by no test; the test of the type check would let the built file's folder in; and the plan names tests for a pipe and a symbolic link that are not there. In the code that makes the built file: an export of the entry point named like a global would replace that global in every module; a name that a module passes on from another becomes a name of its own; and a default import of one of Node's modules is undefined. In the documents: a repository work board nested too deep does not give every problem at once, and the CHANGELOG says more of the overwrite rule than it does. The plan is corrected first, then the fixes are made."
            }
          ]
        },
        {
          "since": "2026-12-29T06:40:11Z",
          "ended": "2026-12-29T07:09:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T07:09:10Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Where a module passes a name on, the built file now keeps an empty statement on the statement's lines, and a new case holds it. The built file is 1,284,109 bytes, SHA-256 d5fc5b4a9977526c43138631c2261fc241c5e7b9c3b74b909737dc66daf5146c, the same bytes from Node 22.12.0 and 22.24.0. The full suite passes: 1,485 of 1,486 tests, one skipped, which only Windows runs. The run over the real boards was made again with the new file: 58 of 60 made and drawn, the same two refused by the same rules. No deviation. Not run: Windows, and the workflow's new step.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-29T07:05:44Z",
                "report": "The plan is corrected: where a module passes a name on, an empty statement stands on the statement's lines, so the code above and below stays apart. Tried on a copy, no other rewriting the build makes opens the same gap. The built file grows by ten semicolons, so its SHA-256 and its run over the real boards are made again."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-29T07:05:44Z",
                "finished": "2026-12-29T07:09:10Z",
                "report": "Where a module passes a name on, the built file now keeps an empty statement on the statement's lines, and a new case holds it. The built file is 1,284,109 bytes, SHA-256 d5fc5b4a9977526c43138631c2261fc241c5e7b9c3b74b909737dc66daf5146c, the same bytes from Node 22.12.0 and 22.24.0. The full suite passes: 1,485 of 1,486 tests, one skipped, which only Windows runs. The run over the real boards was made again with the new file: 58 of 60 made and drawn, the same two refused by the same rules. No deviation. Not run: Windows, and the workflow's new step."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-29T07:09:10Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T06:40:11Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "note": "All nine findings of the first review are closed, and all 45 planted faults are caught. Of 1,485 tests 1,484 pass, and one is skipped, which only Windows runs. Changes requested, with one new finding, of low severity, in the code that makes the built file: where a module passes a name on, the file keeps the statement's lines and drops its semicolon, so a line above with no semicolon can join a line below that begins with a bracket or a template. No module of today's source does so. The plan is corrected first, then the builder, and the built file's SHA-256 and its run over the real boards are then to be made again."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T07:21:07Z",
          "ended": "2026-12-29T08:47:58Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-29T08:44:23Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T07:21:07Z",
                "finished": "2026-12-29T07:32:08Z",
                "report": "The review of the code's comments gave 18 findings: 17 are being applied, all in comments, and one is not taken, because the text it asks a JSON hint for is no whole JSON text."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T07:32:08Z",
                "finished": "2026-12-29T07:51:28Z",
                "report": "Only comments changed in the code. Some of them stand in the built file, which is now 1,284,327 bytes, SHA-256 6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076, the same bytes from Node 22.24.0 and 22.12.0. The full suite passes: 1,485 of 1,486 tests, one skipped, which only Windows runs. The run over the real boards was made again with the new file, with the same results: 58 of 60 made and drawn, the same two refused by the same rules."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-29T07:51:28Z",
                "finished": "2026-12-29T08:25:35Z",
                "report": "The as-built record is whole: all acceptance items at hand are met, and the two runs of continuous integration are read on the pull request. Its four deviations are of comments, or follow from them. Every open point is a deviation, a known gap or a follow-up."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-29T08:25:35Z",
                "finished": "2026-12-29T08:26:57Z",
                "report": "README and CHANGELOG are true of what was built, and every command they give was run as written. One sentence of CONTRIBUTING.md now names all three things the built file changes in a module's text."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T08:26:57Z",
                "finished": "2026-12-29T08:41:12Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T08:41:12Z",
                "finished": "2026-12-29T08:44:23Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T08:47:58Z",
          "ended": "2026-12-29T08:48:42Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T08:47:58Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T08:48:42Z",
          "ended": "2026-12-29T08:59:37Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T08:57:06Z"
          },
          "detail": "Landed in PR #60."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T05:28:20Z",
        "findings": {
          "test": 4,
          "code": 5
        },
        "severity": {
          "minor": 1,
          "other": 8
        },
        "route": "re-plan-then-remediation",
        "note": "Of 1,479 tests 1,478 pass, and one is skipped, which only Windows runs. Nothing is wrong for the source as it stands. Changes requested, with nine findings: four in the tests, three in the code, and two in the documents, which are counted here as code. In the tests: no case gives `elements` a one-line data file of another schema as its output, so a weaker overwrite rule would pass; the built file's comments and its strict mode are held by no test; the test of the type check would let the built file's folder in; and the plan names tests for a pipe and a symbolic link that are not there. In the code that makes the built file: an export of the entry point named like a global would replace that global in every module; a name that a module passes on from another becomes a name of its own; and a default import of one of Node's modules is undefined. In the documents: a repository work board nested too deep does not give every problem at once, and the CHANGELOG says more of the overwrite rule than it does. The plan is corrected first, then the fixes are made."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T06:40:11Z",
        "findings": {
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "note": "All nine findings of the first review are closed, and all 45 planted faults are caught. Of 1,485 tests 1,484 pass, and one is skipped, which only Windows runs. Changes requested, with one new finding, of low severity, in the code that makes the built file: where a module passes a name on, the file keeps the statement's lines and drops its semicolon, so a line above with no semicolon can join a line below that begins with a bracket or a template. No module of today's source does so. The plan is corrected first, then the builder, and the built file's SHA-256 and its run over the real boards are then to be made again."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-29",
        "at": "2026-12-29T07:21:07Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        }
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
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-29T03:55:28Z",
        "ended": "2026-12-29T03:59:58Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T07:21:07Z",
          "finished": "2026-12-29T07:32:08Z",
          "report": "The review of the code's comments gave 18 findings: 17 are being applied, all in comments, and one is not taken, because the text it asks a JSON hint for is no whole JSON text."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T07:32:08Z",
          "finished": "2026-12-29T07:51:28Z",
          "report": "Only comments changed in the code. Some of them stand in the built file, which is now 1,284,327 bytes, SHA-256 6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076, the same bytes from Node 22.24.0 and 22.12.0. The full suite passes: 1,485 of 1,486 tests, one skipped, which only Windows runs. The run over the real boards was made again with the new file, with the same results: 58 of 60 made and drawn, the same two refused by the same rules."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T07:51:28Z",
          "finished": "2026-12-29T08:25:35Z",
          "report": "The as-built record is whole: all acceptance items at hand are met, and the two runs of continuous integration are read on the pull request. Its four deviations are of comments, or follow from them. Every open point is a deviation, a known gap or a follow-up."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-29T08:25:35Z",
          "finished": "2026-12-29T08:26:57Z",
          "report": "README and CHANGELOG are true of what was built, and every command they give was run as written. One sentence of CONTRIBUTING.md now names all three things the built file changes in a module's text."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T08:26:57Z",
          "finished": "2026-12-29T08:41:12Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T08:41:12Z",
          "finished": "2026-12-29T08:44:23Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-29",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "unit 9's gaps, from the design's module 1, its account of the skill and its decomposition, and what the landings of #4 to #11 leave this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-29",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "what the design and the landed units settle for the tooling, and the alternatives the design weighed; this unit's plan adds its own"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "five stages: the elements command, the one built file, the documents, the checks and the boards at hand; consequences.md says what the change leaves for the later units"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-29",
      "ref": "plan.md#design",
      "note": "what this unit's plan and its two questions weighed beside the design's own choices: what the command may write over, the document's form, and the built file's form, name and place"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #60",
      "note": "merged as 1e91d67"
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Which existing files the elements command may write over, and what the built file is called and where it is written.)"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design holds against the code as the earlier units built it, and two choices are settled: elements writes over nothing but a document of its own, known by how it begins, and the built file is dashboards-js/dist/dashboards-js.cjs, made on demand and kept out of git."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: the elements command, the one built file and how it is made, their tests, the documents and the run over the boards at hand, in three stages of work and two of checks."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan holds: its code, taken from the plan's own text, passes the type check and the guards, makes the one file with the same bytes each time, and gives every answer the tests are to hold; the check corrected the rule on imports, the README's words on the built file and a few facts, and has the guard of the imports read each file once."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — What the change does to its surroundings is written: nothing is published, two surfaces are new and both are Experimental, two follow-ups of earlier units close, five are left, and nine known gaps are recorded."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-12-js-tooling` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S1 done; S2 current: The one built file"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S2 done; S3 current: The documents"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S5 done; S3 current: The documents"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 9 findings (1 minor, 8 other; 4 test, 5 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 1 finding (1 other; 1 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 stage done; Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 stages done; Quality Review 3 current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (5 stages)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landed in PR #60, merge 1e91d67",
      "ref": "PR #60"
    }
  ],
  "rows": [
    {
      "id": "elements-command",
      "group": "Code",
      "name": "The `elements` command",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/src/cli/`",
      "gap": {
        "kind": "missing",
        "summary": "No command turns a board's data into its elements document. The program has one command, `preview`, which draws a document that is made already. Making one from a data file takes a script of the reader's own that imports the package.",
        "evidence": [
          "`dashboards-js/src/cli/run.js:12` at b65e83a — the list of commands holds `preview` alone",
          "`README.md:130` at b65e83a — the example finds the data's kind and makes its document in a script",
          "`../8-js-work-board/consequences.md` §4 — the kind is found with `boardKindOfDocument(boardKinds, data)`, and a failure carries every problem of the data at once, for the command to print",
          "`../11-js-plan-board-tabs/consequences.md` §4 — the command runs the issue board's kind, the third, with no edit to it"
        ],
        "source": "`../architecture.md` §6.2, §11; `../7-js-preview/consequences.md` §4",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "one-more-command",
          "name": "`elements` as one more command beside `preview`, on the parts the command line has: `readArguments`, `readJsonFile` and the three ways a command ends",
          "verdict": "accepted",
          "why": "The exit codes keep one meaning for every command: 0 written, 1 a file, 2 the command line.",
          "source": "`../architecture.md` §6.2; `../7-js-preview/consequences.md` §4",
          "link": "../7-js-preview/consequences.md#4-sibling-units"
        },
        {
          "id": "trees-committed",
          "name": "Each board's elements document committed beside the board, or embedded in it",
          "verdict": "declined",
          "why": "Every event of a run would commit a second large derived file, and a clone could hold a document older than its data.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If boards had to be drawn on a device that can run no kind's code."
        },
        {
          "id": "store-of-trees",
          "name": "A store of made documents on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its boards in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If making a board were slow, or a program that cannot run a kind's code had to draw boards."
        },
        {
          "id": "several-files",
          "name": "Several data files, or a board's folder, in one run",
          "verdict": "declined",
          "why": "Each kind of board there is reads one data file, so a run of `elements` reads one.",
          "source": "plan.md, Non-goals; `consequences.md` §2",
          "link": "plan.md#non-goals",
          "wins": "For a kind whose board has more than one data file: it needs a second form of the command line."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document.",
            "ref": "plan.md#the-elements-command",
            "excerpt": {
              "ref": "plan.md#the-elements-command",
              "heading": "The elements command",
              "paragraph": "(Row `elements-command`.)",
              "hash": "9ad37dfc4d1a"
            }
          },
          {
            "text": "Data with a fault writes nothing, and the faults its kind of board finds are printed together, each by its rule and its place.",
            "ref": "plan.md#the-elements-command",
            "excerpt": {
              "ref": "plan.md#the-elements-command",
              "heading": "The elements command",
              "paragraph": "(Row `elements-command`.)",
              "hash": "9ad37dfc4d1a"
            }
          },
          {
            "text": "The document is validated against the contract before it is written.",
            "ref": "plan.md#the-elements-command",
            "excerpt": {
              "ref": "plan.md#the-elements-command",
              "heading": "The elements command",
              "paragraph": "(Row `elements-command`.)",
              "hash": "9ad37dfc4d1a"
            }
          },
          {
            "text": "The manifest's `bin` gives the program the name `dashboards` where the package is installed.",
            "ref": "plan.md#the-program-and-its-name",
            "excerpt": {
              "ref": "plan.md#the-program-and-its-name",
              "heading": "The program and its name",
              "paragraph": "(Row `elements-command`.)",
              "hash": "dfdb56663d18"
            }
          },
          {
            "text": "The command line stays Experimental until something outside the repository runs it.",
            "ref": "plan.md#public-surface",
            "excerpt": {
              "ref": "plan.md#public-surface",
              "heading": "Public surface",
              "paragraph": "(Rows `elements-command`, `built-file`.)",
              "hash": "0eb1c0544aff"
            }
          }
        ],
        "defense": "One system, and the command stands on parts that `preview` proved: the reading of the line, the reading of a file and the three ways a command ends. The registry of kinds is handed to it, so a new kind is run with no edit. Nothing is written before the data is read, the document made and the document valid.",
        "steps": [
          {
            "id": "S1.problems",
            "what": "Move the line that prints a problem out of `preview` into a module that both commands use, its body unchanged.",
            "files": [
              "dashboards-js/src/cli/problems.js",
              "dashboards-js/src/cli/preview.js",
              "dashboards-js/test/component/cli/problems.test.js"
            ],
            "check": "`problems.test.js` passes, and `preview` prints what it printed",
            "link": "plan.md#s1--the-elements-command"
          },
          {
            "id": "S1.elements",
            "what": "Write the command over a registry of kinds, and give the program its two commands, `elements` first.",
            "files": [
              "dashboards-js/src/cli/elements.js",
              "dashboards-js/src/cli/run.js",
              "dashboards-js/test/integration/cli/elements.test.js",
              "dashboards-js/test/component/cli/run.test.js",
              "dashboards-js/test/gating/cli/run.test.js"
            ],
            "check": "`elements.test.js` and both files named `run.test.js` pass",
            "link": "plan.md#s1--the-elements-command"
          },
          {
            "id": "S1.program",
            "what": "Name the program `dashboards` in the manifest, and give its file the first line and the mode by which a system starts it.",
            "files": [
              "dashboards-js/package.json",
              "dashboards-js/package-lock.json",
              "dashboards-js/bin/dashboards.js",
              "dashboards-js/test/gating/package.test.js",
              "dashboards-js/test/e2e/bin/dashboards.test.js"
            ],
            "check": "`package.test.js` and `dashboards.test.js` pass; the file is committed with mode 100755",
            "link": "plan.md#s1--the-elements-command"
          }
        ],
        "tests": [
          "component — `cli/problems.test.js` and `cli/run.test.js`: the line of a problem, the usage and the order of the commands",
          "integration — `cli/elements.test.js`: the 23 fixture boards' documents, the faults a kind finds printed together, data that no kind reads, a kind at fault, the help and the refused lines",
          "gating — `cli/run.test.js` and `package.test.js`: the command through the program's entry, and the name in `bin`",
          "e2e — `bin/dashboards.test.js`: data to document to page, and the program started by its own first line, on Linux"
        ],
        "risks": [
          "Another command named `dashboards` on a machine that installs the package: the first on the path runs (A4).",
          "No test installs the package, and none starts the command by its name on Windows; it is started once by hand, on Linux.",
          "A document longer than the longest string ends the run with a `RangeError`, before the file is opened, so what stood there stands."
        ],
        "source": "plan.md, The elements command and The program and its name",
        "link": "plan.md#the-elements-command"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`src/cli/elements.js` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's `board-elements/1` document. All 23 fixture boards gave their expected documents. Its comment also says that it blocks until the files are read and written.",
            "state": "amended",
            "ref": "final-implementation.md#d1-the-comments-on-what-a-command-throws-and-that-it-blocks",
            "excerpt": {
              "ref": "final-implementation.md#d1-the-comments-on-what-a-command-throws-and-that-it-blocks",
              "heading": "D1. The comments on what a command throws, and that it blocks",
              "paragraph": "Plan: File-by-file changes, which gives the comments of `src/cli/elements.js` and names the edits of `run.js` and `preview.js`; and S4, by which `src/cli/command.js` does not change. · Built: four comments of `dashboards-js/src/cli/` say more, and no code changes with them. · In `command.js`, of the type `Command`: \"run throws for a defect of the program, and for a text to write that is longer than the longest string.\" In `run.js`, of `run`: \"for a defect of the program, and for a document or a page longer than the longest string.\" Each had \"for a defect of the program alone.\" · In …",
              "hash": "5d25f00ace54"
            }
          },
          {
            "text": "Data with a fault wrote nothing, and the faults its kind found were printed together, each by its rule and its place. A repository work board nested deeper than 32 levels is told of that alone, and only once nothing else in its data is at fault.",
            "state": "as-planned"
          },
          {
            "text": "`validate` checks the document before the file is opened. A document that breaks the contract is not written, and the command calls it a fault of the program and not of the data.",
            "state": "as-planned"
          },
          {
            "state": "as-planned",
            "ref": "final-implementation.md#the-other-runs-by-hand",
            "text": "`package.json` names the program `dashboards` in `bin`. `bin/dashboards.js` is committed as a file that may be executed, with the first line that starts it with Node. Installed by its path on Linux, the command `dashboards` printed the usage.",
            "excerpt": {
              "ref": "final-implementation.md#the-other-runs-by-hand",
              "heading": "The other runs by hand",
              "paragraph": "What no test runs, save the workflow, made with the same built file on the same day and host, Node 22.24.0 with npm 10.9.9:",
              "hash": "05309cc92484"
            }
          },
          {
            "text": "The README calls the command line Experimental.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Four comments of `src/cli/` say more, and no code changes with them: those of `command.js` and `run.js`, that a run also throws for a text longer than the longest string; those of `elements.js` and `preview.js`, that the command blocks until the files are read and written.",
            "why": "A text that long ends either command in a `RangeError` and is no defect of the program, so \"for a defect of the program alone\" was untrue. A function that reads and writes files documents that it blocks.",
            "when": "Document",
            "ref": "b03fe97",
            "link": "final-implementation.md#d1-the-comments-on-what-a-command-throws-and-that-it-blocks"
          }
        ]
      }
    },
    {
      "id": "document-written",
      "group": "Code",
      "name": "The document as the command writes it",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/src/cli/files.js`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the package writes an elements document to a file a reader names. The tests' own script writes the expected documents, to their places in the contract alone. What the command may replace is open too: `preview` replaces a file only when it begins as its own pages do, and a JSON document has no such start.",
        "evidence": [
          "`dashboards-js/src/cli/files.js:109-120` at b65e83a — `replaceFile` leaves alone any file that does not begin with the given text",
          "`../7-js-preview/consequences.md` §4 — what `elements` may replace is this unit's to settle",
          "`dashboards-js/test/gating/boards/write-expected.js:15-30` at b65e83a — writes the fixture boards' expected documents",
          "`../8-js-work-board/consequences.md` §4 — that script is no command, and `elements` can take its place once it writes the same form"
        ],
        "source": "`../7-js-preview/consequences.md` §4; `../5-contract/consequences.md` §4",
        "link": "../7-js-preview/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "writers-form",
          "name": "The contract's writer's form: UTF-8 with no byte order mark and a final line feed, `kind` first, defaults left out, whole numbers and whole-second stamps, held to `validate`",
          "verdict": "accepted",
          "why": "The constructors already give this form, so the command writes what they build as it stands, and prints the problems `validate` finds.",
          "source": "`../5-contract/consequences.md` §4; `../6-js-elements/consequences.md` §4",
          "link": "../6-js-elements/consequences.md#4-sibling-units"
        },
        {
          "id": "indented-form",
          "name": "The document over many lines, as the expected documents stand",
          "verdict": "declined",
          "why": "A program reads it. On one line it is a little over half the size, and the one line is what tells the command's own file from one that a person or a test wrote.",
          "source": "plan.md, The document written, and which files it may replace",
          "link": "plan.md#the-document-written-and-which-files-it-may-replace"
        },
        {
          "id": "write-expected-replaced",
          "name": "`elements` in the place of `write-expected.js`, the script that writes the expected documents",
          "verdict": "declined",
          "why": "The expected documents stay over many lines, so that a change of one is read line by line.",
          "source": "plan.md, Non-goals; `consequences.md` §3",
          "link": "consequences.md#3-adoption"
        },
        {
          "id": "new-file-only",
          "name": "Only a new file; an existing one is always refused",
          "verdict": "declined",
          "why": "To make a board's document again at the same place, the old one would first have to be deleted by hand.",
          "source": "the question on which files `elements` may write over, put on 2026-12-29",
          "link": "plan.md#the-document-written-and-which-files-it-may-replace"
        },
        {
          "id": "any-elements-document",
          "name": "Any file that reads as a board's document, however it is laid out",
          "verdict": "declined",
          "why": "An expected document, or another laid out over many lines, would be replaced, and the command did not write it.",
          "source": "the question on which files `elements` may write over, put on 2026-12-29",
          "link": "plan.md#the-document-written-and-which-files-it-may-replace"
        },
        {
          "id": "any-file",
          "name": "Any file",
          "verdict": "declined",
          "why": "The data file itself could be written over. A way to write over any file is left out.",
          "source": "the question on which files `elements` may write over, put on 2026-12-29; plan.md, Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The document is one line of JSON with a final line feed, in UTF-8 with no byte order mark.",
            "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
            "excerpt": {
              "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
              "heading": "The document written, and which files it may replace",
              "paragraph": "(Row `document-written`.)",
              "hash": "5b34c53c4905"
            }
          },
          {
            "text": "`elements` writes a new file, or replaces one that begins exactly as its own files begin, `{\"schema\":\"board-elements/1\",`.",
            "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
            "excerpt": {
              "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
              "heading": "The document written, and which files it may replace",
              "paragraph": "(Row `document-written`.)",
              "hash": "5b34c53c4905"
            }
          },
          {
            "text": "Any other file given as `--out` is left as it is, and the command ends with exit code 1.",
            "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
            "excerpt": {
              "ref": "plan.md#the-document-written-and-which-files-it-may-replace",
              "heading": "The document written, and which files it may replace",
              "paragraph": "(Row `document-written`.)",
              "hash": "5b34c53c4905"
            }
          },
          {
            "text": "The expected documents keep their indented form, and `test/gating/boards/write-expected.js`, which writes them, stays as it is.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "Reading from standard input or writing to standard output. · Several data files, or a board's folder, in one run. · Finding, watching or serving boards. · A `--version` option, a way to write over any file, and making the folder of `--out`. · TypeScript declarations for the built file; a minified file, or one for a browser. · Committing the built file or releasing it (#13); publishing to npm. · Changing `write-expected.js` or the expected documents' form. · Any repair in a kind of board or in the preview. · The state boards, which the landing brings up to date.",
              "hash": "1b62b50a9864"
            }
          }
        ],
        "defense": "The check is the one `preview` uses, given another start. It holds because the constructors write `schema` first and the command writes no white space, so the one line serves both as the form for a program and as the mark of the command's own files.",
        "steps": [
          {
            "id": "S1.elements",
            "what": "Write the document on one line through `replaceFile`, which knows the command's own files by how they begin, and correct the one word of that function's comment that spoke of a page alone.",
            "files": [
              "dashboards-js/src/cli/elements.js",
              "dashboards-js/src/cli/files.js",
              "dashboards-js/test/integration/cli/elements.test.js"
            ],
            "check": "`elements.test.js` passes: its own file replaced whole, and every other file left byte for byte",
            "link": "plan.md#s1--the-elements-command"
          }
        ],
        "tests": [
          "integration — `cli/elements.test.js`: a longer and a shorter document over one another; the data file, an expected document, a page, an empty file, a folder, and three other files on one line each left as they are",
          "gating — `cli/run.test.js`: a written document begins as the command's own do, and is valid",
          "integration — `cli/files.test.js`: a pipe refused, and a symbolic link followed to a file held to the same rule"
        ],
        "risks": [
          "Another program's file that begins as the command's own do is replaced when a person names it; what it held is made again from its data (A2).",
          "A document written for an earlier major of the contract is not known as the command's own, and is deleted by hand.",
          "A change of the order in which a document's fields are written changes the start that the command looks for."
        ],
        "source": "plan.md, The document written, and which files it may replace",
        "link": "plan.md#the-document-written-and-which-files-it-may-replace"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Each of the 23 fixture boards' documents was written as one line of JSON with a final line feed, in UTF-8 with no byte order mark.",
            "state": "as-planned"
          },
          {
            "text": "`replaceFile` writes a new file, or replaces one that begins with `{\"schema\":\"board-elements/1\",`. A longer and a shorter document were each replaced whole. A symbolic link is followed, and the file it names is held to the same rule.",
            "state": "as-planned"
          },
          {
            "text": "The data file, an expected document, a page, an empty file and a folder, each given as `--out`, were left as they were, with exit code 1. So were three other files on one line: a board's data, a document of a later major, and one that holds its schema alone. A pipe is refused too.",
            "state": "as-planned"
          },
          {
            "text": "Nothing in `contract/` or `test/gating/boards/` changed, so the expected documents and `write-expected.js` stand as they were.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "option-refusal",
      "group": "Code",
      "name": "The refusal of an option it does not know",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/src/cli/arguments.js`",
      "gap": {
        "kind": "missing",
        "summary": "The refusal stands for `preview` alone, the one command there is. The design gives it to this unit, and the unit that brought `preview` built it for every command that reads its line with `readArguments`; `elements` does not exist yet, so it reads no line.",
        "evidence": [
          "`dashboards-js/src/cli/arguments.js:33-54` at b65e83a — Node's `parseArgs`, strictly, with each of its refusals given back in words",
          "`../architecture.md` §8.1, noted 2026-12-23 — no port of the skill's option parser is made",
          "`../7-js-preview/consequences.md` §4 — the refusal is there already, and holds for every such command"
        ],
        "source": "`../architecture.md` §8.1, §11; `../7-js-preview/consequences.md` §4",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "read-arguments",
          "name": "The command's line read with `readArguments`, as `preview` reads its own",
          "verdict": "accepted",
          "why": "It refuses an unknown option, one with no value and one given twice, before the command does anything.",
          "source": "`../architecture.md` §8.1; `../7-js-preview/consequences.md` §4",
          "link": "../7-js-preview/consequences.md#4-sibling-units"
        },
        {
          "id": "port-strict-parser",
          "name": "The dashboards skill's strict option parser, ported into the tooling",
          "verdict": "declined",
          "why": "Node's own `parseArgs` already refuses what that parser refuses; the plan of #7 names the three differences.",
          "source": "`../architecture.md` §8.1; `../7-js-preview/plan.md`, Interfaces with sibling units",
          "link": "../7-js-preview/plan.md#interfaces-with-sibling-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`elements` reads its command line with `readArguments`, which refuses an option it does not know in the same words for every command, with exit code 2 and nothing written.",
            "ref": "plan.md#the-command-line-refused",
            "excerpt": {
              "ref": "plan.md#the-command-line-refused",
              "heading": "The command line refused",
              "paragraph": "(Row `option-refusal`.)",
              "hash": "65f5d13d111e"
            }
          },
          {
            "text": "No port is made of the dashboards skill's strict option parser.",
            "ref": "plan.md#current-state",
            "excerpt": {
              "ref": "plan.md#current-state",
              "heading": "Current state",
              "paragraph": "Baseline. `main` at `b65e83a`, the merge of pull request 58, which landed #11; the topic branch starts there. `main` has since moved by one merge that changes the repository work board's files alone. Continuous integration passed at the baseline (run 52435554538): one job in two runs, Linux and Windows, at Node 22.12.0. Paths below are under `dashboards-js/` unless they begin otherwise, and line numbers are those of the baseline.",
              "hash": "9341c03dcbfc"
            }
          }
        ],
        "defense": "The refusal is one function's and stands since `preview`, so both commands give the same words, and the built file with them. Nothing is read or written before the line is taken.",
        "steps": [
          {
            "id": "S1.elements",
            "what": "Read the command's line with `readArguments`: one data file, and `--out`, which must be given.",
            "files": [
              "dashboards-js/src/cli/elements.js",
              "dashboards-js/test/integration/cli/elements.test.js",
              "dashboards-js/test/component/cli/run.test.js",
              "dashboards-js/test/gating/cli/run.test.js"
            ],
            "check": "each refused line gives exit code 2, the reason and the usage, its data path naming no file",
            "link": "plan.md#s1--the-elements-command"
          }
        ],
        "tests": [
          "integration — `cli/elements.test.js`: no data file or two, `--out` missing, empty, with no value or given twice, and an unknown option",
          "component and gating — `cli/run.test.js`: the refusals through the program's entry"
        ],
        "risks": [],
        "source": "plan.md, The command line refused",
        "link": "plan.md#the-command-line-refused"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "`elements` reads its line with `readArguments`, as `preview` does. An unknown option, no data file or two, and `--out` missing, empty or given twice each gave exit code 2, the reason and the usage, with nothing written."
          },
          {
            "state": "as-planned",
            "text": "`arguments.js` did not change: it reads a line with Node's `parseArgs`, and no port of the skill's parser was made."
          }
        ]
      }
    },
    {
      "id": "built-file",
      "group": "Code",
      "name": "The one built file",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/`",
      "gap": {
        "kind": "missing",
        "summary": "No one file carries module 1. The package runs from its source files alone, and nothing builds it. The built file's place and the manifest's `bin` field are left to this unit.",
        "evidence": [
          "`dashboards-js/package.json:14-23` at b65e83a — scripts for the tests and the type check, and none that builds; the manifest has no `bin` field",
          "`dashboards-js/src/` at b65e83a — 133 source files",
          "`../architecture.md` §8.1, §8.8 — the skill and any other consumer take the library as this one file",
          "`../4-repository-foundation/consequences.md` §4 — from Node 22.12.0, the package's floor, `require()` loads an ES module; a built file under `src/` or `bin/` falls inside the type check, and leaving it out changes `tsconfig.json` and its gating test"
        ],
        "source": "`../architecture.md` §6.2, §8.8, §11; `../4-repository-foundation/consequences.md` §4",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "one-file-from-source",
          "name": "One self-contained file built from the package's own source, which a consumer can run or `require`",
          "verdict": "accepted",
          "why": "A consumer takes all of module 1 as one file, with nothing published to npm, and the skill can still run from a clone with nothing installed.",
          "source": "`../architecture.md` §6.2, §8.1, §8.8",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "bundler",
          "name": "A bundler, such as esbuild or Rollup",
          "verdict": "declined",
          "why": "It prints the source anew: esbuild may add helpers to a function, and Rollup indents it. The three forms of import and export in the source need none.",
          "source": "plan.md, The built file and Current state",
          "link": "plan.md#the-built-file"
        },
        {
          "id": "es-module-file",
          "name": "The built file as an ES module",
          "verdict": "declined",
          "why": "A script of the dashboards skill requires the file, and at Node 22.12.0, the package's floor, `require` of an ES module prints a warning.",
          "source": "plan.md, The built file and Current state",
          "link": "plan.md#the-built-file"
        },
        {
          "id": "under-src-or-bin",
          "name": "The built file under `src/` or `bin/`",
          "verdict": "declined",
          "why": "It would fall inside the type check, and leaving it out would take an `exclude` that the test of `tsconfig.json` refuses.",
          "source": "plan.md, Current state; `../4-repository-foundation/consequences.md` §4",
          "link": "plan.md#current-state"
        },
        {
          "id": "named-as-command",
          "name": "`dashboards.cjs`, named as the command",
          "verdict": "declined",
          "why": "The file carries the whole module, which a script can require, and not the command alone.",
          "source": "the question on the built file's name and place, put on 2026-12-29",
          "link": "plan.md#the-built-file"
        },
        {
          "id": "version-in-name",
          "name": "The version in the file's name",
          "verdict": "declined",
          "why": "The version stands in the file's first line, so the name stays the same from one version to the next.",
          "source": "the question on the built file's name and place, put on 2026-12-29",
          "link": "plan.md#the-built-file"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The built file is `dashboards-js/dist/dashboards-js.cjs`, one CommonJS file for Node that carries all of module 1.",
            "ref": "plan.md#the-built-file",
            "excerpt": {
              "ref": "plan.md#the-built-file",
              "heading": "The built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "bd57bc629a13"
            }
          },
          {
            "text": "It is made on demand, and never committed, from the package's own source, with Node alone and no bundler.",
            "ref": "plan.md#making-the-built-file",
            "excerpt": {
              "ref": "plan.md#making-the-built-file",
              "heading": "Making the built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "4b3406d6def9"
            }
          },
          {
            "text": "`dist/` holds output and no source: git ignores it, and the type check does not read it.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          },
          {
            "text": "A script that requires the file gets exactly the entry point's exports.",
            "ref": "plan.md#the-built-file",
            "excerpt": {
              "ref": "plan.md#the-built-file",
              "heading": "The built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "bd57bc629a13"
            }
          },
          {
            "text": "Run, the file is the program with both commands.",
            "ref": "plan.md#the-built-file",
            "excerpt": {
              "ref": "plan.md#the-built-file",
              "heading": "The built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "bd57bc629a13"
            }
          },
          {
            "text": "Its version stands in its first line, taken from the manifest, in place of a `--version` option.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          },
          {
            "text": "The file is Experimental with the command line.",
            "ref": "plan.md#public-surface",
            "excerpt": {
              "ref": "plan.md#public-surface",
              "heading": "Public surface",
              "paragraph": "(Rows `elements-command`, `built-file`.)",
              "hash": "0eb1c0544aff"
            }
          },
          {
            "text": "A name means in the file what it means in the source, whatever the entry point or a module exports.",
            "ref": "plan.md#the-built-file",
            "excerpt": {
              "ref": "plan.md#the-built-file",
              "heading": "The built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "bd57bc629a13"
            }
          }
        ],
        "defense": "The source holds to three forms of import and export, so each module can go into a function of its own with all but those lines as it stands. The same source gives the same bytes on every system, which is what makes the printed SHA-256 worth comparing. A source the file cannot be made from is refused by its file and line, with nothing written.",
        "steps": [
          {
            "id": "S2.text",
            "what": "Make the file's text from the modules the entry point and the program reach, each once and after what it imports.",
            "files": [
              "dashboards-js/scripts/built-file.js",
              "dashboards-js/test/component/scripts/built-file.test.js",
              "dashboards-js/test/gating/scripts/built-file.test.js",
              "dashboards-js/test/deterministic/scripts/built-file.test.js"
            ],
            "check": "the three files named `built-file.test.js` pass",
            "link": "plan.md#s2--the-one-built-file"
          },
          {
            "id": "S2.build",
            "what": "Write the file once its text is known to compile, and print its size and its SHA-256.",
            "files": [
              "dashboards-js/scripts/build.js",
              "dashboards-js/test/e2e/scripts/build.test.js"
            ],
            "check": "`build.test.js` passes: made from a copy with nothing installed, twice with the same bytes",
            "link": "plan.md#s2--the-one-built-file"
          },
          {
            "id": "S2.guards",
            "what": "Give the manifest its `build` script, the type check its fourth folder and git the ignored `dist/`, and hold the rule on imports by a test.",
            "files": [
              "dashboards-js/package.json",
              "dashboards-js/tsconfig.json",
              ".gitignore",
              "dashboards-js/test/gating/package.test.js",
              "dashboards-js/test/gating/tsconfig.test.js",
              "dashboards-js/test/gating/src.test.js"
            ],
            "check": "the three gating tests and the type check pass",
            "link": "plan.md#s2--the-one-built-file"
          }
        ],
        "tests": [
          "component — `scripts/built-file.test.js`: one whole text with its comments, made-up modules in each form, their order, what each name means, the statements around a name passed on kept apart, and every source that is refused",
          "gating — `scripts/built-file.test.js`: the package's own source, and the names the file gives; `src.test.js`: no package and no dynamic import",
          "deterministic — `scripts/built-file.test.js`: the same text twice, with no path and no date of the machine",
          "e2e — `scripts/build.test.js`: the file alone in a folder, run and required, against the source"
        ],
        "risks": [
          "A module that needs another form of import or export fails the build, until it is written in one of the three or the builder learns the form (A1).",
          "A name that one of Node's own modules does not have is not caught by the build; the test sets run the source, where Node checks it.",
          "A list in braces that holds a name such as `$default`, which Node runs, is refused by the build as `default` itself is; no name of the source has such a part.",
          "A built file in a checkout is as old as its last build; nothing makes it anew when the source changes.",
          "Windows is first shown by continuous integration, on the change's pull request (A3).",
          "Code that asks whether `module`, `exports` or `require` is there gets another answer in the built file than in the source; no file of `src/` or `bin/` asks."
        ],
        "source": "plan.md, The built file and Making the built file",
        "link": "plan.md#the-built-file"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`scripts/build.js` makes `dashboards-js/dist/dashboards-js.cjs`, one CommonJS file with all of module 1 in it: 1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`.",
            "state": "amended",
            "ref": "final-implementation.md#d4-the-built-files-size-and-sha-256",
            "excerpt": {
              "ref": "final-implementation.md#d4-the-built-files-size-and-sha-256",
              "heading": "D4. The built file's size and SHA-256",
              "paragraph": "Plan: Edits to the code at `3706632`, \"After them\": the build prints 1284109 bytes and the SHA-256 `d5fc5b4a9977526c43138631c2261fc241c5e7b9c3b74b909737dc66daf5146c`, and another size or hash means that the source is not the one those edits leave. · Built: 218 bytes more, and the SHA-256 at the head of this record. · Why: the file holds the comments of `src/` and `bin/`, and the four of D1 are 218 bytes longer: 61 in `command.js`, 55 in `run.js`, and 51 each in `elements.js` and `preview.js`. The source as the plan's edits leave it still gives the plan's size and hash, and the plan speaks of …",
              "hash": "74a3af4601f0"
            }
          },
          {
            "text": "Made from a copy with nothing installed, with the same bytes each time, and the same from Node 22.12.0 and 22.24.0. A source it cannot be made from is refused, and the former file stands. The builder's comments name the three things it changes in a module's text, and the errors it gives for a manifest at fault.",
            "state": "amended",
            "ref": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault",
            "excerpt": {
              "ref": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault",
              "heading": "D2. The builder's comments, and its errors for a manifest at fault",
              "paragraph": "Plan: `scripts/built-file.js`, new, whose opening comment has each module's text go in \"in a function of its own, with nothing changed but its imports and its exports\"; and the comment of `builtFile` there, with Error handling and logging, by which it throws an `Error` that names the file. · Built: the plan's code with other comments. · The opening comment gives each module \"a scope of its own, a function's or, for the program, a block's\", and names three things that are changed in its text: its imports and its exports; each CRLF, which becomes a line feed; and a first line that begins `#!`, …",
              "hash": "a19d3bc07a84"
            }
          },
          {
            "text": "Git ignores `dashboards-js/dist/`, and `tsconfig.json` reads `src/`, `bin/`, `scripts/` and `test/` alone, which its test now holds.",
            "state": "as-planned"
          },
          {
            "text": "Required, the file gave the entry point's names and no others, frozen, and an import by name gave them too.",
            "state": "as-planned"
          },
          {
            "text": "Alone in a folder, the file ran both commands: for one board of each kind the document and the page were the source's, byte for byte. Required, it made the documents of all 23 fixture boards.",
            "state": "as-planned"
          },
          {
            "text": "Its first line names the package and its version, `0.1.0-SNAPSHOT`, read from `package.json`.",
            "state": "as-planned"
          },
          {
            "text": "The README calls the file Experimental.",
            "state": "as-planned"
          },
          {
            "text": "At its top level the file declares only `$modules` and `$require`, and a module's function declares nothing that the module does not. An export named like a global leaves the global as it is in every other module, a name passed on is given and not declared, and a default import is refused by its file and its line. Where a name is passed on, an empty statement stands on the statement's lines, so that the statements above and below stay apart, also where no semicolon ends the first.",
            "state": "as-planned"
          }
        ],
        "summary": null,
        "changes": [
          {
            "what": "The builder's opening comment names three things that are changed in a module's text: its imports and exports, each CRLF, which becomes a line feed, and a first line that begins `#!`, which is left empty. The plan's comment names the first alone.",
            "why": "The plan's own section on the built file has all three.",
            "when": "Document",
            "ref": "d9d10da",
            "link": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault"
          },
          {
            "what": "The comment of `builtFile` tells a module at fault, whose error names its file, from a manifest at fault, whose `SyntaxError` or `TypeError` does not.",
            "why": "The manifest is no module, and Node's own errors for one at fault name no file.",
            "when": "Document",
            "ref": "d9d10da",
            "link": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault"
          },
          {
            "what": "Two regions, `One module` and `The whole file`, group the functions of `scripts/built-file.js`.",
            "why": "A long file is grouped by regions.",
            "when": "Document",
            "ref": "b03fe97",
            "link": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault"
          },
          {
            "what": "The file is 1,284,327 bytes, 218 more than the 1,284,109 the plan gives, and has another SHA-256.",
            "why": "The file holds the comments of `src/` and `bin/`, and four of them are longer.",
            "when": "Document",
            "ref": "b03fe97",
            "link": "final-implementation.md#d4-the-built-files-size-and-sha-256"
          }
        ]
      }
    },
    {
      "id": "page-script-kept",
      "group": "Code",
      "name": "The page's script inside the built file",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/src/preview/page-script.js`",
      "gap": {
        "kind": "risk",
        "summary": "A build can break the preview's page without failing. The page carries the source text of one function, so a build that shortens it, renames in it or adds helpers to it changes what runs in the browser. That a built file keeps the text is still to be shown.",
        "evidence": [
          "`dashboards-js/src/preview/script.js:14-16` at b65e83a — the page's script is the text of `pageScript`",
          "`dashboards-js/test/gating/preview/page-script.test.js` at b65e83a — holds the module's text, and there is no built file to hold",
          "`../7-js-preview/consequences.md` §8, A3 — held in the source; the built file is this unit's to show"
        ],
        "source": "`../7-js-preview/consequences.md` §4, §8",
        "link": "../7-js-preview/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "text-unchanged",
          "name": "The function's text carried unchanged, shown by one document drawn with the built file and with the source and the two pages compared",
          "verdict": "accepted",
          "why": "The two pages differ as soon as the build touches the function.",
          "source": "`../7-js-preview/consequences.md` §4",
          "link": "../7-js-preview/consequences.md#4-sibling-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The build changes nothing inside a function, so the page's script stands in the built file with its text unchanged.",
            "ref": "plan.md#the-pages-script-kept",
            "excerpt": {
              "ref": "plan.md#the-pages-script-kept",
              "heading": "The page's script kept",
              "paragraph": "(Row `page-script-kept`.)",
              "hash": "488bdbc39da7"
            }
          },
          {
            "text": "Two tests hold it: the script's text is found whole in the built file, and a page the built file writes is, byte for byte, the page the source writes.",
            "ref": "plan.md#the-pages-script-kept",
            "excerpt": {
              "ref": "plan.md#the-pages-script-kept",
              "heading": "The page's script kept",
              "paragraph": "(Row `page-script-kept`.)",
              "hash": "488bdbc39da7"
            }
          }
        ],
        "defense": "The build takes away the word `export` and changes nothing inside a function, so the text the page carries is the source's. This settles for the built file what the plan of #7 assumed of it (A3 there).",
        "steps": [
          {
            "id": "S2.text",
            "what": "Hold that the script's text stands whole in the text made from the package's own source.",
            "files": [
              "dashboards-js/test/gating/scripts/built-file.test.js"
            ],
            "check": "`built-file.test.js` passes in the gating set",
            "link": "plan.md#s2--the-one-built-file"
          },
          {
            "id": "S2.build",
            "what": "Draw one board of each kind with the built file, and compare each page with the source's.",
            "files": [
              "dashboards-js/test/e2e/scripts/build.test.js"
            ],
            "check": "the pages are the same, byte for byte",
            "link": "plan.md#s2--the-one-built-file"
          }
        ],
        "tests": [
          "gating — `scripts/built-file.test.js`: the text of `pageScript` found whole in the file",
          "e2e — `scripts/build.test.js`: a page of each kind of board, byte for byte the source's"
        ],
        "risks": [
          "A line of a template or a comment that is, word for word, one of the three forms would be changed, and the build would not say so; no line of the source is one."
        ],
        "source": "plan.md, The page's script kept",
        "link": "plan.md#the-pages-script-kept"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The text of `pageScript` stands whole in the built file, and `page-script.js` did not change."
          },
          {
            "state": "as-planned",
            "text": "The gating set finds the script's text in the built file, and the e2e set compares the page of one board of each kind with the source's, byte for byte."
          }
        ]
      }
    },
    {
      "id": "tests",
      "group": "Tests",
      "name": "The tests, and the file built in continuous integration",
      "system": "dashboards-js-tooling",
      "where": "`dashboards-js/test/`, `.github/workflows/ci.yml`",
      "gap": {
        "kind": "missing",
        "summary": "The tests know a program of one command, and nothing makes or runs a built file. Continuous integration installs, runs the test sets and checks the types; the design's first acceptance has it make the built file too.",
        "evidence": [
          "`dashboards-js/test/component/cli/run.test.js:14` at b65e83a — the list of commands is held to `preview` alone",
          "`dashboards-js/test/e2e/bin/dashboards.test.js` at b65e83a — runs the program from its source",
          "`.github/workflows/ci.yml:71-80` at b65e83a — the install, the test sets and the type check",
          "`../architecture.md` §1, acceptance 1 — the tests pass and the built file is made from a clean clone, and continuous integration runs both"
        ],
        "source": "`../architecture.md` §1, §11",
        "link": "../architecture.md#1-requirements"
      },
      "options": [
        {
          "id": "node-alone-in-ci",
          "name": "The tests passed and the built file made from a clean clone with Node alone, and both run by continuous integration",
          "verdict": "partial",
          "why": "Taken: Node alone makes the built file, with nothing installed, and both runs of continuous integration run the tests and make the file. Not taken: the tests with Node alone. They run after `npm ci`, since they import the JSON Schema validator.",
          "source": "`../architecture.md` §1; plan.md, Requirements",
          "link": "plan.md#requirements",
          "chosen": true
        },
        {
          "id": "time-case",
          "name": "A nonfunctional case for the time the command and the build take",
          "verdict": "declined",
          "why": "The time of a run is the kind's, the validation's and the page's, and each has a bound of its own in that set. The command adds one line of JSON and one write, and the build takes under a tenth of a second.",
          "source": "plan.md, Test plan",
          "link": "plan.md#cases"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The built file is made with Node alone and nothing installed.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          },
          {
            "text": "The test sets run after `npm ci`, and not with Node alone, since they import the JSON Schema validator.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          },
          {
            "text": "Both runs of continuous integration make the built file after the test sets, under the same two check names.",
            "ref": "plan.md#making-the-built-file",
            "excerpt": {
              "ref": "plan.md#making-the-built-file",
              "heading": "Making the built file",
              "paragraph": "(Row `built-file`.)",
              "hash": "4b3406d6def9"
            }
          },
          {
            "text": "Every fixture board's document is compared with the expected one, from the source in the integration set and from the built file in the e2e set.",
            "ref": "plan.md#cases",
            "excerpt": {
              "ref": "plan.md#cases",
              "heading": "Cases",
              "paragraph": "Changed.",
              "hash": "72b423e7e6c7"
            }
          }
        ],
        "defense": "Six test files are new and seven change, with no new dependency. They import the source and never the built file; the end-to-end set makes that file itself, in a folder of its own. Each case is seen failing once on a planted change.",
        "steps": [
          {
            "id": "S2.integration",
            "what": "Make the built file in both runs of continuous integration, after the test sets, with no check renamed.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "both runs pass on the change's pull request, each making the file",
            "link": "plan.md#s2--the-one-built-file"
          },
          {
            "id": "S4.clean",
            "what": "From a copy with nothing installed, make the file first, then install, test and check the types.",
            "files": [
              "dashboards-js/"
            ],
            "check": "the build passes before `npm ci`, and the runs of the test plan after it",
            "link": "plan.md#s4--the-checks"
          },
          {
            "id": "S4.planted",
            "what": "See each case fail once on its planted change, and take each change back.",
            "files": [
              "dashboards-js/test/"
            ],
            "check": "the case that the plan names fails for each planted change; none is committed",
            "link": "plan.md#s4--the-checks"
          }
        ],
        "tests": [
          "component — two new files, for the line of a problem and for the built file's text; `cli/run.test.js` changed",
          "integration — one new file, `cli/elements.test.js`, over the 23 fixture boards; `cli/files.test.js` changed, for a pipe and a symbolic link",
          "gating — one new file, for the built file; four changed, on the program, the manifest, the type check and the imports",
          "deterministic — one new file: the built file's text, twice",
          "e2e — one new file, `scripts/build.test.js`; the program's own test changed, and the three kinds' files run again as they are"
        ],
        "risks": [
          "No test reads the workflow: a step lost there later would leave both checks passing.",
          "The first run on Windows comes with the change's pull request."
        ],
        "source": "plan.md, Test plan and Making the built file",
        "link": "plan.md#test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "From a copy with nothing installed, Node alone made the built file.",
            "state": "as-planned"
          },
          {
            "text": "The test sets run after `npm ci`. The whole suite passed on Linux with the source's last comments, 1,485 of 1,486 tests; the one skipped runs on Windows alone. Six test files are new and seven changed, and each planted change failed in every test file the plan names for it. Seven of the test files have further comments.",
            "state": "amended",
            "ref": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow",
            "excerpt": {
              "ref": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow",
              "heading": "D3. The comments of seven tests and of the workflow",
              "paragraph": "Plan: Documentation impact, \"Level 1 parts\", which names the comments the change brings; and `.github/workflows/ci.yml`, which gives the step `Built file` and its comment. · Built: · In the workflow, the comment above `strategy` begins: \"A failure of one run does not cancel the other, so both checks report, save where a newer push cancels the whole workflow run.\" It began: \"Both runs always finish, so both checks always report.\" · Seven files under `dashboards-js/test/` have further comments, of what an expression, a number or a limit is for, or the hint `//language=` on an expression, a …",
              "hash": "7043e10226f8"
            }
          },
          {
            "text": "Both runs of continuous integration have a step that makes the built file after the test sets, under the same two check names. Neither has run it yet: they run on the change's pull request, the first of this change on Windows. The workflow's comment now says when the two checks do not both report.",
            "state": "amended",
            "ref": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow",
            "excerpt": {
              "ref": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow",
              "heading": "D3. The comments of seven tests and of the workflow",
              "paragraph": "Plan: Documentation impact, \"Level 1 parts\", which names the comments the change brings; and `.github/workflows/ci.yml`, which gives the step `Built file` and its comment. · Built: · In the workflow, the comment above `strategy` begins: \"A failure of one run does not cancel the other, so both checks report, save where a newer push cancels the whole workflow run.\" It began: \"Both runs always finish, so both checks always report.\" · Seven files under `dashboards-js/test/` have further comments, of what an expression, a number or a limit is for, or the hint `//language=` on an expression, a …",
              "hash": "7043e10226f8"
            }
          },
          {
            "text": "Every one of the 23 fixture boards' documents was the expected one, from the source in the integration set and from the built file in the e2e set.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Seven test files have further comments, of what an expression, a number or a limit is for, or the hint of the language a text is written in. `src.test.js` has four regions as well.",
            "why": "The documentation rules ask for them of a regular expression, of a number whose reason does not show, of a text in another language and of a long file.",
            "when": "Document",
            "ref": "d9d10da",
            "link": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow"
          },
          {
            "what": "The workflow's comment says that both checks report, save where a newer push cancels the whole run. It said that both always report.",
            "why": "The workflow cancels a pull request's run where a newer push comes.",
            "when": "Document",
            "ref": "b03fe97",
            "link": "final-implementation.md#d3-the-comments-of-seven-tests-and-of-the-workflow"
          }
        ]
      }
    },
    {
      "id": "real-boards",
      "group": "Tests",
      "name": "The kinds run over the organization's own boards",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "risk",
        "summary": "The three kinds have met little of the organization's real data. One value in a form no file at hand shows refuses a whole board. Three landed units leave the run over the other repositories' files to the command this unit brings.",
        "evidence": [
          "`../9-js-org-work-board/consequences.md` §6, §7 — no org work board's `board.json` of the organization itself was read",
          "`../10-js-plan-board-core/consequences.md` §6 — the issue board's kind was run on this repository's files and the skill's four",
          "`../11-js-plan-board-tabs/consequences.md` §4, §7 — the kind now checks nearly every block of an issue board's data, and the other repositories' boards are the first test of the forms no file at hand shows"
        ],
        "source": "`../9-js-org-work-board/consequences.md` §6; `../10-js-plan-board-core/consequences.md` §6; `../11-js-plan-board-tabs/consequences.md` §6",
        "link": "../11-js-plan-board-tabs/consequences.md#6-follow-ups"
      },
      "options": [
        {
          "id": "run-with-the-command",
          "name": "The kinds run with `elements` over the org work board's data and the issue boards of the organization's other repositories",
          "verdict": "partial",
          "why": "Taken: both commands run over every board's data file at hand, of three repositories. Not taken here: the organization's own org work board and the boards of its other repositories. Their checkouts are not at hand, so they are run before #13 at the latest.",
          "source": "plan.md, The run over real boards; `consequences.md` §6",
          "link": "plan.md#the-run-over-real-boards",
          "chosen": true
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Both commands are run, by the built file, over every real data file at hand: this repository's boards, the organization's public rules repository's, and the data the dashboards skill's private repository keeps.",
            "ref": "plan.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "plan.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "(Row `real-boards`.)",
              "hash": "146ebe71151d"
            }
          },
          {
            "text": "The organization's own org work board and the boards of its other repositories are left, since their checkouts are not at hand, and are to be run before module 1's first release (#13) at the latest.",
            "ref": "plan.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "plan.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "(Row `real-boards`.)",
              "hash": "146ebe71151d"
            }
          },
          {
            "text": "Of the private repository's files only counts and the ids of the rules that refused are recorded.",
            "ref": "plan.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "plan.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "(Row `real-boards`.)",
              "hash": "146ebe71151d"
            }
          },
          {
            "text": "A defect found in a kind of board gets an issue of its own: no kind of board changes here.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          }
        ],
        "defense": "The files at hand are what can be read now, and the built file runs them from outside any checkout, as a consumer would. A refusal names its rule and its place, so what is found is recorded without any repair in a kind of board. One of the three repositories is private, so nothing of its files is written down but counts and rules.",
        "steps": [
          {
            "id": "S5.public",
            "what": "Run both commands, by the built file, over the boards of this repository and of the organization's rules repository.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/12-js-tooling/final-implementation.md"
            ],
            "check": "one line for each file: its exit code, the rules that refused, its sizes and its time",
            "link": "plan.md#s5--the-boards-at-hand"
          },
          {
            "id": "S5.private",
            "what": "Run them over the data that the dashboards skill's private repository keeps.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/12-js-tooling/final-implementation.md"
            ],
            "check": "counts by schema and the ids of the rules that refused, and no path, name or word of a file",
            "link": "plan.md#s5--the-boards-at-hand"
          },
          {
            "id": "S5.record",
            "what": "Record what was found, and give each defect of a kind an issue of its own.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/12-js-tooling/final-implementation.md"
            ],
            "check": "every finding is recorded, and no kind of board is changed",
            "link": "plan.md#s5--the-boards-at-hand"
          }
        ],
        "tests": [
          "None is automated: the run reads repositories that no test reaches."
        ],
        "risks": [
          "A board that is not at hand can hold a form that none at hand has, and be refused later.",
          "A board refused in the private repository leaves only its rule on record, which may not tell the reason."
        ],
        "source": "plan.md, The run over real boards",
        "link": "plan.md#the-run-over-real-boards"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "Both commands were run over the 60 board data files at hand, last with the built file as it now stands, 1,284,327 bytes, and 58 gave a document and a page: all 10 of this repository, both of the organization's rules repository, and 46 of the 48 a private repository keeps. The pages were not looked at in a browser.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "The run the plan asks for, made on 2026-12-29 on Linux with Node 22.24.0, by the built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a temporary folder outside every checkout, which is deleted since.",
              "hash": "c93f67f25478"
            }
          },
          {
            "text": "The organization's own org work board and the boards of its other repositories were not at hand, and stay a follow-up.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "The run the plan asks for, made on 2026-12-29 on Linux with Node 22.24.0, by the built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a temporary folder outside every checkout, which is deleted since.",
              "hash": "c93f67f25478"
            }
          },
          {
            "text": "Two of the private repository's files, one issue board and one repository work board, were refused by the rules `field-form` and `entry-once`, as many and by the same rules as before the change.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "The run the plan asks for, made on 2026-12-29 on Linux with Node 22.24.0, by the built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a temporary folder outside every checkout, which is deleted since.",
              "hash": "c93f67f25478"
            }
          },
          {
            "text": "No document made broke the contract, and the run found no defect in a kind of board.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-run-over-real-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-run-over-real-boards",
              "heading": "The run over real boards",
              "paragraph": "The run the plan asks for, made on 2026-12-29 on Linux with Node 22.24.0, by the built file (1,284,327 bytes, SHA-256 `6f9de7da9aab025675659f2600d25a00b6f82dd2355fb5257f28e07af4658076`), alone in a temporary folder outside every checkout, which is deleted since.",
              "hash": "c93f67f25478"
            }
          }
        ],
        "summary": null
      }
    },
    {
      "id": "documents",
      "group": "Documents",
      "name": "The README and the CHANGELOG",
      "system": "dashboards",
      "where": "`README.md`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document names the `elements` command or a built file. The README describes a program with the `preview` command, and shows a board's document made by a script.",
        "evidence": [
          "`README.md:12-13` and `:27` at b65e83a — what the package holds: its systems, the `preview` command and three kinds of board",
          "`README.md:99-115` at b65e83a — the one section on the command line, on `preview`",
          "`CHANGELOG.md:40-42` at b65e83a — the entry for the package's first command, under Unreleased"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-adds-its-part",
          "name": "The unit adds its part to the README and its entry to the CHANGELOG",
          "verdict": "accepted",
          "why": "Every unit of the design lands on its own with its documentation.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "npx-in-readme",
          "name": "`npx dashboards` recommended in the README",
          "verdict": "declined",
          "why": "Only an install of this package gives the name. Outside one, `npx` would fetch whatever package of that name the public registry has.",
          "source": "plan.md, The program and its name",
          "link": "plan.md#the-program-and-its-name"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the `elements` command and one on the built file.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "In `## Status`, the second sentence of the first paragraph becomes:",
              "hash": "779712f83e22"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains the rule on the three forms of import and export that the built file is made from, and the rule on `scripts/`.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "The rule on types (`:29`) becomes, followed by a new rule:",
              "hash": "cc3edf3373b7"
            }
          },
          {
            "text": "The CHANGELOG gains one bullet on the Tooling, under `Unreleased`.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "`CHANGELOG.md`",
              "paragraph": "A new bullet, the last under `### Added` of `## [Unreleased]`:",
              "hash": "07883d2ec434"
            }
          },
          {
            "text": "The design's first acceptance and the records of six earlier units take dated notes when the build is recorded.",
            "ref": "plan.md#notes-in-the-earlier-records",
            "excerpt": {
              "ref": "plan.md#notes-in-the-earlier-records",
              "heading": "Notes in the earlier records",
              "paragraph": "Made when the build is recorded; `<date>` is the day they are made. Each file is under `docs/plans/1-contract-and-dashboards-js/`. Each `consequences.md` has the link `[i12]` already; the design writes its links in full.",
              "hash": "86ecdedf7bb7"
            }
          }
        ],
        "defense": "The change adds a command and a build step, so the README changes with it. The builder relies on three forms of import and export that nothing asked for until now, so the guide for contributors states them. The earlier records keep what they said, with dated notes beside it.",
        "steps": [
          {
            "id": "S3.readme",
            "what": "Add the sections on the command and on the built file, and bring the status, the modules' table and the commands up to date.",
            "files": [
              "README.md"
            ],
            "check": "its commands, run once as written, give what it says",
            "link": "plan.md#s3--the-documents"
          },
          {
            "id": "S3.contributing",
            "what": "State the three forms of import and export and what `scripts/` holds, and add the build to the commands.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#s3--the-documents"
          },
          {
            "id": "S3.changelog",
            "what": "Add the Tooling's entry under `Unreleased`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#s3--the-documents"
          },
          {
            "id": "S3.landed",
            "what": "Add the dated notes and closed marks to the design and to the records of #6 to #11, once the build is recorded.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/architecture.md",
              "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/8-js-work-board/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md"
            ],
            "link": "plan.md#s3--the-documents"
          },
          {
            "id": "S4.wording",
            "what": "Check the words, every link and anchor, what git ignores, and what must not change.",
            "files": [
              "README.md",
              "CONTRIBUTING.md",
              "CHANGELOG.md",
              "docs/plans/1-contract-and-dashboards-js/"
            ],
            "check": "nothing is found, every link resolves, and what must not change has not",
            "link": "plan.md#s4--the-checks"
          }
        ],
        "tests": [],
        "risks": [
          "No test reads the README's commands, so an option renamed later would leave the old name there.",
          "The repository's state boards show the command and the built file as planned until the landing refreshes them."
        ],
        "source": "plan.md, Documentation impact",
        "link": "plan.md#documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The README has a section on the `elements` command, \"Making a board's document\", and one on the built file, \"The one built file\". Their commands, each run as written, gave what the README says.",
            "state": "as-planned",
            "ref": "final-implementation.md#the-other-runs-by-hand",
            "excerpt": {
              "ref": "final-implementation.md#the-other-runs-by-hand",
              "heading": "The other runs by hand",
              "paragraph": "What no test runs, save the workflow, made with the same built file on the same day and host, Node 22.24.0 with npm 10.9.9:",
              "hash": "05309cc92484"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gives the three forms of import and export that the built file is made from, and says what `scripts/` holds. Its sentence on the built file names three things that change in a module's text, where the plan names the imports and exports alone.",
            "state": "amended",
            "ref": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault",
            "excerpt": {
              "ref": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault",
              "heading": "D2. The builder's comments, and its errors for a manifest at fault",
              "paragraph": "Plan: `scripts/built-file.js`, new, whose opening comment has each module's text go in \"in a function of its own, with nothing changed but its imports and its exports\"; and the comment of `builtFile` there, with Error handling and logging, by which it throws an `Error` that names the file. · Built: the plan's code with other comments. · The opening comment gives each module \"a scope of its own, a function's or, for the program, a block's\", and names three things that are changed in its text: its imports and its exports; each CRLF, which becomes a line feed; and a first line that begins `#!`, …",
              "hash": "a19d3bc07a84"
            }
          },
          {
            "text": "The CHANGELOG has one bullet on the Tooling, under `Unreleased`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the code, words and cases the plan gives, save what Deviations names.",
              "hash": "1ec301f50cd2"
            }
          },
          {
            "text": "The design's first acceptance has a dated note, and the records of #6 to #11 have eight notes and closed marks, each beside the statement it is about. No earlier statement was removed or reworded.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "One sentence of `CONTRIBUTING.md` names all three things the built file changes in a module's text, where the plan has \"its imports and exports aside\".",
            "why": "It says what the builder's opening comment says.",
            "when": "Document",
            "ref": "92e84e9",
            "link": "final-implementation.md#d2-the-builders-comments-and-its-errors-for-a-manifest-at-fault"
          }
        ]
      }
    },
    {
      "id": "first-release",
      "group": "Left for later",
      "name": "The built file on a release",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "missing",
        "summary": "Nothing of module 1 is released. The built file reaches a consumer on a release of the repository, and the first one is #13's.",
        "evidence": [
          "`dashboards-js/package.json` at b65e83a — `private`, at `0.1.0-SNAPSHOT`",
          "`../architecture.md` §8.8 — each release of module 1 carries its one built file, and nothing goes to npm",
          "`../architecture.md` §11, unit 10 — the built file attached to the release"
        ],
        "source": "`../architecture.md` §8.8, §11",
        "link": "../architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "with-release-unit",
          "name": "The release, with the built file attached, left to #13",
          "verdict": "accepted",
          "why": "Module 1 is first released once all its units have landed.",
          "source": "`../architecture.md` §8.8, §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The built file is neither committed nor released here: #13 attaches it to module 1's first release.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "Reading from standard input or writing to standard output. · Several data files, or a board's folder, in one run. · Finding, watching or serving boards. · A `--version` option, a way to write over any file, and making the folder of `--out`. · TypeScript declarations for the built file; a minified file, or one for a browser. · Committing the built file or releasing it (#13); publishing to npm. · Changing `write-expected.js` or the expected documents' form. · Any repair in a kind of board or in the preview. · The state boards, which the landing brings up to date.",
              "hash": "1b62b50a9864"
            }
          },
          {
            "text": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`, and no version moves.",
            "ref": "plan.md#version-control",
            "excerpt": {
              "ref": "plan.md#version-control",
              "heading": "Version control",
              "paragraph": "The branch is `feat/issue-12-js-tooling`, which exists. · One unit lands together: one `feat(dashboards-js)` unit, S1 and S2 with their tests, the workflow's step and `.gitignore` with them; and the documents (`docs`) in the same change. · The program's file is committed with mode 100755. · No version moves. `dashboards-js` stays private at `0.1.0-SNAPSHOT`. · The boards' files under `docs/plans/` and `docs/dashboards/` are committed as they are made, never with the code. · Unrelated working-tree changes: none at planning; one that appears goes into a commit of its own. · Trailers: the …",
              "hash": "2da9538215cf"
            }
          }
        ],
        "defense": "Left for later: the release is a unit of its own, once every unit of module 1 has landed. The build needs no install and takes the version from the manifest, so that unit sets the version, makes the file and attaches it.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then a consumer takes the file from a checkout, where every build gives the one version `0.1.0-SNAPSHOT`; the printed SHA-256 tells two apart."
        ],
        "source": "plan.md, Non-goals and Interfaces with sibling units; `consequences.md` §4",
        "link": "plan.md#interfaces-with-sibling-units"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The built file was neither committed nor released: Git ignores `dashboards-js/dist/`, and the repository has no release. #13 attaches the file to module 1's first release.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Eight siblings have landed, [#4][i4] to [#11][i11], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "d15d47ef2a8f"
            }
          },
          {
            "state": "as-planned",
            "text": "`dashboards-js` stayed private at `0.1.0-SNAPSHOT`, and no version moved.",
            "ref": "consequences.md#1-published-artifacts",
            "excerpt": {
              "ref": "consequences.md#1-published-artifacts",
              "heading": "1. Published artifacts",
              "paragraph": "None. `dashboards-js` stays `\"private\": true` at `0.1.0-SNAPSHOT`: nothing goes to npm, no version moves, and no tag or release is made. The package gains no exported name, no exported path and no dependency. Its manifest gains the script `build` and a `bin` field, by which an install of the package gives the command `dashboards`.",
              "hash": "f3b508c89b6b"
            }
          }
        ]
      }
    },
    {
      "id": "skill-takes-file",
      "group": "Left for later",
      "name": "The dashboards skill's scripts on the built file",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "debt",
        "summary": "The skill's scripts keep their own copy of the boards' data rules. The design has them call this built file later, copied into the skill at a named version and checked by its hash.",
        "evidence": [
          "`../architecture.md` §2.1 — the skill's 43 Node scripts require one another, with no package manifest",
          "`../architecture.md` §8.1 — nothing of the skill moves in this work",
          "`../architecture.md` §11, F2 — the scripts take the library once module 1 is first released"
        ],
        "source": "`../architecture.md` §8.1, §11",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "after-first-release",
          "name": "The skill takes the built file in follow-up F2, after module 1's first release",
          "verdict": "accepted",
          "why": "The skill then takes a named version, and still runs from a clone with nothing installed.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "move-skill-first",
          "name": "The skill's scripts, templates and verification moved in first",
          "verdict": "declined",
          "why": "It moves the code every board on the machine depends on before anything has proven the abstractions, and every file would have to be reworded as it moves.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The dashboards skill takes the built file with the design's follow-up F2, in the skill's own repository.",
            "ref": "plan.md#sequencing--follow-ups",
            "excerpt": {
              "ref": "plan.md#sequencing--follow-ups",
              "heading": "Sequencing & follow-ups",
              "paragraph": "Order. S1, S2, then S3, S4 and S5.",
              "hash": "73175bb5b364"
            }
          },
          {
            "text": "What it will take is one file with nothing beside it, run or required, copied at a named version and checked by its hash.",
            "ref": "plan.md#interfaces-with-sibling-units",
            "excerpt": {
              "ref": "plan.md#interfaces-with-sibling-units",
              "heading": "Interfaces with sibling units",
              "paragraph": "Unit `k` of section 11 is issue `#(k+3)`.",
              "hash": "27d9f5b26bc7"
            }
          }
        ],
        "defense": "Left for later: F2 waits for module 1's first release, which gives the file its version. What it will hold to is settled here: the exit codes, the frozen exports and the floor of Node.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until F2 the rules on the boards' data stand in two places, the skill's scripts and this package."
        ],
        "source": "plan.md, Sequencing & follow-ups; `consequences.md` §4",
        "link": "plan.md#sequencing--follow-ups"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The dashboards skill does not use the built file yet. It takes it with the design's follow-up F2, in the skill's own repository, after the first release.",
            "ref": "consequences.md#6-follow-ups",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups",
              "heading": "6. Follow-ups",
              "paragraph": "Closed by this change:",
              "hash": "98c18b771771"
            }
          },
          {
            "state": "as-planned",
            "text": "What it will take is as the plan has it: one file with nothing beside it, run or required, its exit codes settled and its exports frozen, copied at a named version and checked by the SHA-256 the build prints.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Eight siblings have landed, [#4][i4] to [#11][i11], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "d15d47ef2a8f"
            }
          }
        ]
      }
    },
    {
      "id": "boards-found",
      "group": "Left for later",
      "name": "Finding, watching and serving boards",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "missing",
        "summary": "The command line reads one file it is given. Nothing in module 1 finds the boards of a checkout, follows them or serves them, and the design keeps it so.",
        "evidence": [
          "`../architecture.md` §4 — module 1 reads one board's data at a time",
          "`../architecture.md` §6.2 — the Tooling finds, watches and serves no boards, and holds no state between two runs"
        ],
        "source": "`../architecture.md` §4, §6.2",
        "link": "../architecture.md#4-non-goals"
      },
      "options": [
        {
          "id": "kotlin-modules",
          "name": "Boards found, followed and served by the Kotlin modules alone",
          "verdict": "accepted",
          "why": "The Kotlin modules need neither Node nor module 1 to show a board.",
          "source": "`../architecture.md` §4",
          "link": "../architecture.md#4-non-goals"
        },
        {
          "id": "server-in-js",
          "name": "The local server in JavaScript, in module 1",
          "verdict": "declined",
          "why": "The web application, a Kotlin module, would then need Node and module 1 to show a board on the machine.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Nothing here finds, watches or serves boards.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "Reading from standard input or writing to standard output. · Several data files, or a board's folder, in one run. · Finding, watching or serving boards. · A `--version` option, a way to write over any file, and making the folder of `--out`. · TypeScript declarations for the built file; a minified file, or one for a browser. · Committing the built file or releasing it (#13); publishing to npm. · Changing `write-expected.js` or the expected documents' form. · Any repair in a kind of board or in the preview. · The state boards, which the landing brings up to date.",
              "hash": "1b62b50a9864"
            }
          },
          {
            "text": "A run of `elements` reads the one data file it is given.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`node dashboards-js/bin/dashboards.js elements <data> --out <document>` reads one board's data file, finds the kind of board by the schema the data names, and writes the board's document. `--out` must be given. A run reads one data file. On success it prints `wrote <document>`. · Data with a fault writes nothing, and the faults the board's kind finds are printed together. One run need not show every fault of the data: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. · The document is one line: `JSON.stringify` of what …",
              "hash": "f31895897050"
            }
          }
        ],
        "defense": "Left out by the design: the Kotlin modules find, follow and serve a machine's boards, and module 1 makes one board of the data it is handed.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md, Non-goals; `../architecture.md` §4",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Nothing that finds, watches or serves boards was built. Finding a checkout's boards is #22's.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Eight siblings have landed, [#4][i4] to [#11][i11], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "d15d47ef2a8f"
            }
          },
          {
            "state": "as-planned",
            "text": "`elements` reads the one data file it is given. A script that wants the documents of all the boards of a checkout runs it once for each data file.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Eight siblings have landed, [#4][i4] to [#11][i11], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "d15d47ef2a8f"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "none": null,
    "summary": "`dashboards-js` gains the command `elements`, the program's name `dashboards` and the one file that carries all of module 1. Both surfaces are new and Experimental. Nothing is published and no version moves: a checkout makes the file on demand, and #13's release is the first to carry it. From here on a module of the package keeps to three forms of import and export.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The holder of a board's data file",
        "kind": "consumer",
        "system": "dashboards-js-tooling",
        "effect": "additive",
        "summary": "One command makes the board's document from a checkout with Node alone, where it took a script of the reader's own. Data with a fault writes nothing, and gives the faults its kind of board finds together, each by its rule and its place.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Whoever changes `src/` or `bin/`",
        "kind": "operator",
        "system": "dashboards-js-tooling",
        "effect": "additive",
        "compat": "notable",
        "summary": "An import or an export of a form other than the three fails the build and its tests, and a module reads no file that stands beside it. Every module holds to this already. A new command or a new kind of board is in the built file with no other edit.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "`npm run build` is new and needs Node alone, and both runs of continuous integration make the file under the check names they have. The guard of the imports takes some 7 seconds where it took 20.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "Module 1's first release (#13)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The release sets the version, then makes the file and attaches it, and records the size and the SHA-256 that the build prints. The boards that are not at hand here are run by then, and the pages of real boards are looked at in a browser.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Gradle build (#14)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`dashboards-js/scripts/` is source, and `dashboards-js/dist/` the module's only output. The job of continuous integration has one more step and the same two names.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The kinds of board in Kotlin (#18 to #21)",
        "kind": "system",
        "system": null,
        "effect": "none",
        "summary": "Nothing binds them. A comparison of the two languages on a real board has its JavaScript side in one command.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The dashboards skill",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "It does not know the built file until the design's follow-up F2, and nothing in it changes.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "The `preview` command",
        "system": "dashboards-js-tooling",
        "need": "none",
        "summary": "It takes the line of a problem from its new place in this same change, and no copy stays behind.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The script that writes the expected documents",
        "system": null,
        "need": "none",
        "summary": "`write-expected.js` stays as it is: it writes over many lines, for a person to compare, and `elements` writes one line, for a program.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The dashboards skill",
        "system": null,
        "need": "none",
        "summary": "Its scripts take the built file with F2, after the first release, and none does before. Its strict option parser stays its own.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`elements <data> --out <document>`, with its exit codes",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js-tooling",
        "summary": "The second command beside `preview`: 0 for a document written or for help, 1 for a file, 2 for the command line.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The program's name, `dashboards`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js-tooling",
        "summary": "An install of the package gives the command, by the manifest's `bin`. A change of the name after the first release breaks this surface.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The built file, `dashboards-js/dist/dashboards-js.cjs`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js-tooling",
        "summary": "Run, it is the program with both commands; required, it gives the entry point's exports, frozen. Those functions keep the tiers they have.",
        "link": "plan.md#public-surface"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.3",
        "what": "The first release also waits for a look, in a browser, at the pages `preview` writes of real boards.",
        "why": "The run over the real boards wrote the pages with no fault found, and nobody has looked at them.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "what": "Two known gaps more: one run does not always print every fault of a work board's data, and a program that ends in a `//` comment with no line feed after it cannot be built.",
        "why": "The consequences were held against the build once more.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request, on Linux and on Windows at Node 22.12.0, passed before the merge, and each made the built file with the same size and SHA-256 as the record's.",
        "why": "The change had not yet run on Windows, so that the build, the paths and the file's bytes are the same there was still to be shown.",
        "when": "#12 landing",
        "link": "consequences.md#6-follow-ups"
      },
      {
        "what": "The follow-up on the state boards is met: they show the Tooling with the `elements` command and the built file.",
        "why": "They drew both as planned until the Document step brought them up to the build.",
        "when": "#12 landing",
        "link": "consequences.md#6-follow-ups"
      }
    ],
    "dump": {
      "computed": {
        "base": "13740e9",
        "merge": "1e91d67",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "base": "b65e83a",
    "updated": "2026-12-29T07:21:07Z",
    "added": [
      {
        "class": "problems.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/cli/problems.test.js",
        "tests": 3,
        "rows": [
          "elements-command",
          "tests"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "elements.test.js",
        "module": "dashboards-js",
        "testSet": "integration",
        "path": "dashboards-js/test/integration/cli/elements.test.js",
        "tests": 9,
        "rows": [
          "elements-command",
          "document-written",
          "option-refusal",
          "tests"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "built-file.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/scripts/built-file.test.js",
        "tests": 19,
        "rows": [
          "built-file",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 19,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "built-file.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/scripts/built-file.test.js",
        "tests": 2,
        "rows": [
          "built-file",
          "page-script-kept",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "built-file.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/scripts/built-file.test.js",
        "tests": 2,
        "rows": [
          "built-file",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "build.test.js",
        "module": "dashboards-js",
        "testSet": "e2e",
        "path": "dashboards-js/test/e2e/scripts/build.test.js",
        "tests": 7,
        "rows": [
          "built-file",
          "page-script-kept",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      }
    ],
    "amended": [
      {
        "class": "run.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/cli/run.test.js",
        "tests": 4,
        "rows": [
          "elements-command",
          "option-refusal",
          "tests"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "run.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/cli/run.test.js",
        "tests": 4,
        "rows": [
          "elements-command",
          "document-written",
          "option-refusal",
          "tests"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "package.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/package.test.js",
        "tests": 12,
        "rows": [
          "elements-command",
          "tests",
          "built-file"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "dashboards.test.js",
        "module": "dashboards-js",
        "testSet": "e2e",
        "path": "dashboards-js/test/e2e/bin/dashboards.test.js",
        "tests": 7,
        "rows": [
          "elements-command",
          "document-written",
          "tests"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "tsconfig.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/tsconfig.test.js",
        "tests": 5,
        "rows": [
          "built-file",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "src.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/src.test.js",
        "tests": 9,
        "rows": [
          "built-file",
          "tests"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      },
      {
        "class": "files.test.js",
        "module": "dashboards-js",
        "testSet": "integration",
        "path": "dashboards-js/test/integration/cli/files.test.js",
        "tests": 11,
        "rows": [
          "document-written",
          "tests"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 1,
          "pass": 3,
          "at": "2026-12-29T07:21:07Z"
        }
      }
    ],
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-29",
    "items": [
      {
        "issue": 4,
        "title": "The repository and the JavaScript package",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 5,
        "title": "The contract",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 6,
        "title": "Elements and the board-kind registry, in JavaScript",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 7,
        "title": "The plain HTML preview",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 8,
        "title": "The repository work board's JavaScript definition",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 9,
        "title": "The org work board's JavaScript definition",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 10,
        "title": "The issue and tracking boards in JavaScript: the board itself",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 11,
        "title": "The issue and tracking boards in JavaScript: the remaining Tabs",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 12,
        "title": "The tooling and the built file",
        "state": "OPEN"
      },
      {
        "issue": 13,
        "title": "Module 1's first release",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [
    {
      "name": "The organization's own org work board and the boards of its other repositories, run through both commands",
      "note": "On a machine that has their checkouts, before #13 at the latest. A form refused that no issue names yet gets an issue of its own."
    },
    {
      "name": "The pages that `preview` writes of real boards, looked at in a browser",
      "note": "By hand, before #13 at the latest, with the reading of the expected documents that #11 leaves. A page that is wrong gets an issue of its own."
    },
    {
      "name": "The built file attached to a release",
      "note": "#13."
    },
    {
      "name": "The dashboards skill takes the built file",
      "note": "The design's follow-up F2, in the skill's repository, after the first release: one source for the rules on the boards' data."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the command and the built file, how each is made and tested, and the five stages, as corrected after the first review and again after the second"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository and leaves for the later units, with thirteen known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, how each point of acceptance was met, the measurements, the run of both commands over the 60 board data files at hand, the other runs by hand, and four deviations from the plan, all of comments or following from them"
    },
    {
      "label": "The plan before its first correction",
      "path": "superseded/plan-2026-12-29.md",
      "note": "as it was built to, until the first review"
    },
    {
      "label": "The plan before its second correction",
      "path": "superseded/plan-2026-12-29-2.md",
      "note": "as it was built to, until the second review"
    },
    {
      "label": "Issue #12",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/12",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md#11-decomposition",
      "note": "section 11, unit 9, with sections 1, 4, 6.2, 8.1, 8.8, 9 and 12"
    },
    {
      "label": "Consequences of #7",
      "path": "../7-js-preview/consequences.md#4-sibling-units",
      "note": "what the preview leaves this unit: the parts of the command line, and the page's script to keep"
    },
    {
      "label": "Consequences of #11",
      "path": "../11-js-plan-board-tabs/consequences.md#6-follow-ups",
      "note": "the run over real boards, which #9, #10 and #11 leave to this unit"
    }
  ],
  "notes": {
    "columns": "The Gap column and the design's options come from the systems design of #1 and from what the landings of #4 to #11 leave this unit, written at the start of this unit's run. The Verdict column and the options added beside them come from this unit's plan, its consequences and its two questions. Where neither weighs an alternative, a Row holds the one option they settle.",
    "closed": "This change closes two follow-ups of earlier units: the `elements` command and the built file (#6), and the same beside `preview` with the page's script unchanged (#7). It meets in part the run over real boards, which #9, #10 and #11 left to it.",
    "corrections": [
      {
        "what": "The option of the tests that the design's first acceptance gives stood as accepted whole, the tests with Node alone among it. They have needed `npm ci` since the contract landed, as they import the JSON Schema validator. The option now reads partial and chosen, and says what is taken of it.",
        "when": "2026-12-29"
      },
      {
        "what": "The option of the run over real boards stood as accepted whole, over the boards of all the organization's other repositories. Only the checkouts of three repositories are at hand. The option now reads partial and chosen, and says which boards are left, and until when.",
        "when": "2026-12-29"
      },
      {
        "what": "Stage S4, the checks, stood with the end time and the report of stage S5, since the event of S4's own end was not applied and the event of S5's end closed both. It now has the time and the report of its own event, 2026-12-29T05:12:14Z. Its result, passed, was the same in both events. The report was compared with the event as it was received and is the same, character for character.",
        "when": "2026-12-29"
      },
      {
        "when": "2026-12-29",
        "what": "The second statement of the `elements` command's Verdict read \"Data with a fault writes nothing, and every fault is printed at once, by its rule and its place.\" One run need not show every fault: the two work boards' kinds look for issues nested deeper than 32 levels only in a repository's data that has no other fault. It now says, as the corrected plan does, that the faults its kind of board finds are printed together. The as-built statement that answers it, the line on its integration test and the consequence for the holder of a board's data file say the same now."
      },
      {
        "when": "2026-12-29",
        "what": "The Verdict of the one built file gained its eighth statement from the plan as corrected after Quality Review 1: a name means in the file what it means in the source, whatever the entry point or a module exports. The seven before it stand as they were. The code does not keep it yet, so the Row reads partially built, and a summary stands in place of its seven as-built statements until the fixes are done."
      },
      {
        "when": "2026-12-29",
        "what": "The plan as corrected after Quality Review 1 changes seven test files where it changed six, and gives ten known gaps where it gave nine. The Verdicts of the document as written, of the built file and of the tests name what the corrected plan tests, the built file's risks have the new gap, and the documents list has the new count and the earlier plan."
      },
      {
        "when": "2026-12-29",
        "what": "The four test files that the fixes for Quality Review 1 changed stood on the Tests Tab under stage S3, the documents, which was current when the fixes were reported. Three are back under the stage that added or first changed them, S1 or S2. The fourth, `cli/files.test.js`, was first changed by the fixes, and says so."
      },
      {
        "when": "2026-12-29",
        "what": "The plan as corrected after Quality Review 2 has an empty statement stand where a module passes a name on, tests that the statements around it stay apart, and gives eleven known gaps where it gave ten. No statement of a Verdict changes. The Verdict of the one built file names the new case among its tests and the new gap among its risks, and the documents list has the new count and the plan this one replaces."
      },
      {
        "when": "2026-12-29",
        "what": "The component test file `scripts/built-file.test.js` stood on the Tests Tab under stage S3, the documents, which was current when the fix for Quality Review 2 was reported. It is back under S2, the stage that added it."
      }
    ]
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html",
    "7": "../7-js-preview/dashboard.html",
    "8": "../8-js-work-board/dashboard.html",
    "9": "../9-js-org-work-board/dashboard.html",
    "10": "../10-js-plan-board-core/dashboard.html",
    "11": "../11-js-plan-board-tabs/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards-js-tooling": "../../../dashboards/dashboards-js-tooling/index.html",
      "dashboards": "../../../dashboards/index.html"
    }
  }
}
);
