/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 9,
  "slug": "9-js-org-work-board",
  "folder": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board",
  "kind": "issue",
  "title": "The org work board's JavaScript definition",
  "issueTitle": "The org work board's JavaScript definition",
  "function": "The org work board becomes the second kind of board `dashboards-js` can make: its data, `org-work-board/2` with `/1` read alike, is read, checked and turned into a `board-elements/1` document, each repository's Rows through the parts of the repository work board. A fixture board joins the contract with the document it must give, which the Kotlin library is held to later. It is unit 6 of #1 and lands after #8.",
  "status": "built",
  "sized": "2026-12-26T01:24:52Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-9-js-org-work-board",
  "baseline": {
    "ref": "main",
    "sha": "093237188bb73cf4c6864a5298682afb150df94f",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "2447ddaefd56549340c98c48c64e24af2b192956",
    "merge": "2447ddaefd56549340c98c48c64e24af2b192956",
    "pr": 51,
    "date": "2026-12-26",
    "at": "2026-12-26T06:59:24Z",
    "footprint": {
      "computed": {
        "base": "0932371",
        "merge": "2447dda",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 141,
        "add": 65089,
        "del": 14565,
        "byKind": {
          "code": {
            "files": 49,
            "add": 26333,
            "del": 4705
          },
          "tests": {
            "files": 56,
            "add": 6421,
            "del": 3601
          },
          "documents": {
            "files": 11,
            "add": 3465,
            "del": 29
          },
          "boards": {
            "files": 25,
            "add": 28870,
            "del": 6230
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 32,
          "add": 32282,
          "del": 6242,
          "kinds": {
            "documents": 3424,
            "boards": 35100
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 30978,
              "del": 5518,
              "kinds": {
                "documents": 3424,
                "boards": 33072
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 16,
                  "add": 30252,
                  "del": 5332,
                  "kinds": {
                    "documents": 3424,
                    "boards": 32160
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/",
                      "files": 6,
                      "add": 19561,
                      "del": 0,
                      "kinds": {
                        "documents": 3392,
                        "boards": 16169
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/",
                      "files": 4,
                      "add": 4348,
                      "del": 1312,
                      "kinds": {
                        "documents": 13,
                        "boards": 5647
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/5-contract/",
                      "files": 1,
                      "add": 3,
                      "del": 2,
                      "kinds": {
                        "documents": 5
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
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 13,
              "add": 1304,
              "del": 724,
              "kinds": {
                "boards": 2028
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-board-definitions/",
                  "files": 4,
                  "add": 1024,
                  "del": 518,
                  "kinds": {
                    "boards": 1542
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 4,
                  "add": 82,
                  "del": 78,
                  "kinds": {
                    "boards": 160
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 100,
          "add": 13006,
          "del": 8306,
          "kinds": {
            "code": 11290,
            "tests": 10022
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "dashboards-js/src/",
              "files": 44,
              "add": 6585,
              "del": 4705,
              "kinds": {
                "code": 11290
              },
              "system": null,
              "systems": 3,
              "children": [
                {
                  "path": "dashboards-js/src/boards/",
                  "files": 42,
                  "add": 6578,
                  "del": 4699,
                  "kinds": {
                    "code": 11277
                  },
                  "system": "dashboards-js-board-definitions",
                  "children": [
                    {
                      "path": "dashboards-js/src/boards/work-board/",
                      "files": 15,
                      "add": 110,
                      "del": 4671,
                      "kinds": {
                        "code": 4781
                      },
                      "system": "dashboards-js-board-definitions"
                    },
                    {
                      "path": "dashboards-js/src/boards/runs/",
                      "files": 14,
                      "add": 4703,
                      "del": 0,
                      "kinds": {
                        "code": 4703
                      },
                      "system": "dashboards-js-board-definitions"
                    },
                    {
                      "path": "dashboards-js/src/boards/org-work-board/",
                      "files": 9,
                      "add": 1375,
                      "del": 0,
                      "kinds": {
                        "code": 1375
                      },
                      "system": "dashboards-js-board-definitions"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/src/kinds/",
                  "files": 1,
                  "add": 4,
                  "del": 3,
                  "kinds": {
                    "code": 7
                  },
                  "system": "dashboards-js-board-kinds"
                }
              ]
            },
            {
              "path": "dashboards-js/test/",
              "files": 56,
              "add": 6421,
              "del": 3601,
              "kinds": {
                "tests": 10022
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 43,
                  "add": 5750,
                  "del": 3490,
                  "kinds": {
                    "tests": 9240
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/boards/",
                      "files": 42,
                      "add": 5747,
                      "del": 3488,
                      "kinds": {
                        "tests": 9235
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/component/kinds/",
                      "files": 1,
                      "add": 3,
                      "del": 2,
                      "kinds": {
                        "tests": 5
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 3,
                  "add": 254,
                  "del": 80,
                  "kinds": {
                    "tests": 334
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/nonfunctional/boards/",
                      "files": 3,
                      "add": 254,
                      "del": 80,
                      "kinds": {
                        "tests": 334
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 7,
                  "add": 221,
                  "del": 30,
                  "kinds": {
                    "tests": 251
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/boards/",
                      "files": 7,
                      "add": 221,
                      "del": 30,
                      "kinds": {
                        "tests": 251
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 2,
                  "add": 158,
                  "del": 1,
                  "kinds": {
                    "tests": 159
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/boards/",
                      "files": 2,
                      "add": 158,
                      "del": 1,
                      "kinds": {
                        "tests": 159
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/e2e/",
                  "files": 1,
                  "add": 38,
                  "del": 0,
                  "kinds": {
                    "tests": 38
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/e2e/boards/",
                      "files": 1,
                      "add": 38,
                      "del": 0,
                      "kinds": {
                        "tests": 38
                      },
                      "system": "dashboards-js"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "contract/",
          "files": 6,
          "add": 19753,
          "del": 4,
          "kinds": {
            "code": 19748,
            "documents": 9
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 5,
              "add": 19748,
              "del": 0,
              "kinds": {
                "code": 19748
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/expected/",
                  "files": 2,
                  "add": 18468,
                  "del": 0,
                  "kinds": {
                    "code": 18468
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/expected/other-owner/",
                      "files": 1,
                      "add": 13715,
                      "del": 0,
                      "kinds": {
                        "code": 13715
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/expected/example-owner/",
                      "files": 1,
                      "add": 4753,
                      "del": 0,
                      "kinds": {
                        "code": 4753
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/boards/",
                  "files": 3,
                  "add": 1280,
                  "del": 0,
                  "kinds": {
                    "code": 1280
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/boards/other-owner/",
                      "files": 1,
                      "add": 811,
                      "del": 0,
                      "kinds": {
                        "code": 811
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/boards/example-owner/",
                      "files": 1,
                      "add": 432,
                      "del": 0,
                      "kinds": {
                        "code": 432
                      },
                      "system": "contract"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "contract/fixtures/expected/other-owner/example-org/docs/plans/org-work-board/board.json",
          "add": 13715,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/dashboard.html",
          "add": 9196,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-org/docs/plans/org-work-board/board.json",
          "add": 4753,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.js",
          "add": 3488,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.json",
          "add": 3485,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 2110,
          "del": 1338,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 2110,
          "del": 1338,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 2110,
          "del": 1338,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.md",
          "add": 2592,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/dashboard.html",
          "add": 1451,
          "del": 442,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.js",
          "add": 1445,
          "del": 432,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.json",
          "add": 1445,
          "del": 432,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/boards/other-owner/example-org/docs/plans/org-work-board/board.json",
          "add": 811,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/index.html",
          "add": 512,
          "del": 259,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/runs/read.test.js",
          "add": 731,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/read.test.js",
          "add": 0,
          "del": 727,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/content.json",
          "add": 453,
          "del": 220,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/runs/row.js",
          "add": 553,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/row.js",
          "add": 0,
          "del": 542,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/final-implementation.md",
          "add": 530,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/runs/waits.js",
          "add": 509,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/waits.js",
          "add": 0,
          "del": 503,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/read.js",
          "add": 0,
          "del": 486,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/runs/forest.js",
          "add": 479,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/runs/inspector.test.js",
          "add": 476,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/runs/inspector.js",
          "add": 465,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/forest.js",
          "add": 0,
          "del": 462,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/runs/flow.js",
          "add": 460,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-org/docs/plans/org-work-board/board.json",
          "add": 432,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/src/boards/work-board/flow.js",
          "add": 0,
          "del": 427,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/runs/states.js",
          "add": 424,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/runs/clock.js",
          "add": 423,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/states.js",
          "add": 0,
          "del": 423,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/clock.js",
          "add": 0,
          "del": 402,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/inspector.js",
          "add": 0,
          "del": 402,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/org-work-board/read.test.js",
          "add": 378,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/runs/flow.test.js",
          "add": 376,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/inspector.test.js",
          "add": 0,
          "del": 372,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/org-work-board/weeks.js",
          "add": 369,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/runs/read.js",
          "add": 349,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/runs/row.test.js",
          "add": 344,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/row.test.js",
          "add": 0,
          "del": 344,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/flow.test.js",
          "add": 0,
          "del": 312,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/runs/clock.test.js",
          "add": 311,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/board.js",
          "add": 242,
          "del": 62,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 242,
          "del": 62,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 242,
          "del": 62,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/runs/tree.js",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/runs.js",
          "add": 23,
          "del": 280,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/runs/forest.test.js",
          "add": 296,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        }
      ],
      "rest": {
        "files": 91,
        "add": 6456,
        "del": 2898
      }
    }
  },
  "systems": [
    {
      "slug": "dashboards-js-board-definitions",
      "name": "Board definitions",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": "docs/dashboards/dashboards-js-board-definitions/index.html"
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
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "the contract",
      "status": "built",
      "board": null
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
    "since": "2026-12-26T07:03:35Z",
    "updated": "2026-12-26T07:03:35Z",
    "detail": "Landed in PR #51.",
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
        "text": "Should an application's org work board follow runs between landings?",
        "options": [
          "No: it is as fresh as its file",
          "Yes, built in this unit",
          "Not in this unit: an open point settled with unit 14"
        ],
        "answer": "Not in this unit: how it follows them is an open point settled with unit 14.",
        "asked": "2026-12-26T02:00:41Z",
        "answered": "2026-12-26T02:02:54Z"
      },
      {
        "text": "Should an issue's title open its board when that board is not on GitHub yet?",
        "options": [
          "Never",
          "Only in the live copy",
          "In both copies"
        ],
        "answer": "In both copies, also when that board is not on GitHub yet.",
        "asked": "2026-12-26T02:00:41Z",
        "answered": "2026-12-26T02:02:54Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "S1",
        "name": "Shared parts",
        "state": "done",
        "rows": [
          "repository-rows"
        ],
        "brief": "The parts that draw a repository's runs moved out of the repository work board's folder and made to serve several repositories, that board's documents staying the same",
        "kind": "work",
        "steps": [
          {
            "id": "moves",
            "name": "Moved as they are",
            "state": "done",
            "finished": "2026-12-26T04:23:42Z"
          },
          {
            "id": "base",
            "name": "Readers, weeks and links",
            "state": "done",
            "finished": "2026-12-26T04:26:48Z"
          },
          {
            "id": "tree",
            "name": "The tree, the Tiles and the lines",
            "state": "done",
            "finished": "2026-12-26T04:30:54Z"
          },
          {
            "id": "flow",
            "name": "The figure of issues filed and landed",
            "state": "done",
            "finished": "2026-12-26T04:32:40Z"
          },
          {
            "id": "clock",
            "name": "The clock",
            "state": "done",
            "finished": "2026-12-26T04:34:21Z"
          },
          {
            "id": "waits",
            "name": "What waits on an issue",
            "state": "done",
            "finished": "2026-12-26T04:35:54Z"
          },
          {
            "id": "inspector",
            "name": "The inspector",
            "state": "done",
            "finished": "2026-12-26T04:37:26Z"
          }
        ],
        "ref": "plan.md#s1--shared-parts",
        "started": "2026-12-26T04:21:15Z",
        "finished": "2026-12-26T04:37:59Z",
        "report": "The displays that the boards of runs share stand in src/boards/runs/: ten modules moved from src/boards/work-board/, and four made from what the repository work board's own modules held (the tree with its Legends, the six Tiles, the systems' colours, the Context's lines). Each display now takes several repositories' models and a place, and the flow, the clock and the Tab Blocking take each board's own words and settings. The modules any board uses gained the readers of a whole document, the ISO week, a file's address on GitHub and the footer's lines. The repository work board is made through these parts, and its three expected documents are the same to the byte. The whole suite and the type check pass: 804 tests, 803 passing and one skipped, which only Windows runs."
      },
      {
        "id": "S2",
        "name": "The data read",
        "state": "done",
        "rows": [
          "data-read"
        ],
        "brief": "An organization's work board data checked into a model, each repository's own data by the repository work board's reader, and what each issue's title opens",
        "kind": "work",
        "steps": [
          {
            "id": "read",
            "name": "The data read",
            "state": "done",
            "finished": "2026-12-26T04:40:29Z"
          },
          {
            "id": "places",
            "name": "Repositories and places",
            "state": "done",
            "finished": "2026-12-26T04:41:11Z"
          }
        ],
        "ref": "plan.md#s2--the-data-read",
        "started": "2026-12-26T04:37:59Z",
        "finished": "2026-12-26T04:41:11Z",
        "report": "The data of an org work board is read and checked under either of its schema names: types.js and read.js in src/boards/org-work-board/ hold the model and its reading, each repository's own work-board data read at its place by the reader the repository work board uses, with every problem given in the document's order. places.js holds the repositories' order and names, what opens an issue's board in any repository, and each repository's own place, flow and figure setting, with the dates every figure shares."
      },
      {
        "id": "S3",
        "name": "The first Tab",
        "state": "done",
        "rows": [
          "board-made",
          "repository-rows"
        ],
        "brief": "The header and its Tiles, and a Panel for each repository with its runs",
        "kind": "work",
        "steps": [
          {
            "id": "header",
            "name": "Header and Tiles",
            "state": "done",
            "finished": "2026-12-26T04:42:50Z"
          },
          {
            "id": "repositories",
            "name": "The Panels",
            "state": "done",
            "finished": "2026-12-26T04:43:32Z"
          }
        ],
        "ref": "plan.md#s3--the-first-tab",
        "started": "2026-12-26T04:41:11Z",
        "finished": "2026-12-26T04:43:32Z",
        "report": "The header and the first Tab of the org work board are made: header.js says what the board is, when it was made, how many of its repositories were read live and which organizations it reads, over the six Tiles counted across every repository. repositories.js draws a Panel for each repository, those of a sub-organization in a Panel of its own, each with its branch and commit, where its data was read from, the boards it opens, its figures, its flow over the dates every figure shares, and its runs as the repository work board draws them."
      },
      {
        "id": "S4",
        "name": "The other displays",
        "state": "done",
        "rows": [
          "board-made"
        ],
        "brief": "Every run on one clock, the runs landed week by week, and the Context",
        "kind": "work",
        "steps": [
          {
            "id": "weeks",
            "name": "The weeks",
            "state": "done",
            "finished": "2026-12-26T04:47:23Z"
          },
          {
            "id": "record",
            "name": "The Tab Run record",
            "state": "done",
            "finished": "2026-12-26T04:47:39Z"
          },
          {
            "id": "context",
            "name": "The Context",
            "state": "done",
            "finished": "2026-12-26T04:48:07Z"
          }
        ],
        "ref": "plan.md#s4--the-other-displays",
        "started": "2026-12-26T04:43:32Z",
        "finished": "2026-12-26T04:48:53Z",
        "report": "The other displays of the org work board are made: weeks.js counts what landed in each repository by ISO week, a Cell for each week with its runs to select, says what is left out, and gives the inspector an entry for each such week; record.js puts every run of every repository on one clock, opening on the time most were active, above those weeks; context.js draws the roadmaps, the open issues on no roadmap, the boards and documents, and the repositories not shown, each under its repository's name with its colours explained."
      },
      {
        "id": "S5",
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
            "finished": "2026-12-26T04:49:26Z"
          },
          {
            "id": "registry",
            "name": "Registered",
            "state": "done",
            "finished": "2026-12-26T04:50:07Z"
          }
        ],
        "ref": "plan.md#s5--the-kind",
        "started": "2026-12-26T04:48:53Z",
        "finished": "2026-12-26T04:50:07Z",
        "report": "The org work board is a kind of its own: kind.js reads the data of the schema org-work-board/1 or org-work-board/2 and makes the title, the header, the Tabs Repositories, Run record and Blocking, the inspector with its weeks, the Context and the footer, or gives what is wrong with the data. The registry the package ships holds it after the repository work board, so whoever draws a board by its registry draws this one too."
      },
      {
        "id": "S6",
        "name": "The fixture boards",
        "state": "done",
        "rows": [
          "fixture-board",
          "tests"
        ],
        "brief": "Two fixture boards, their index's entries and their expected documents, read through in the preview",
        "kind": "work",
        "steps": [
          {
            "id": "boards",
            "name": "The data",
            "state": "done",
            "finished": "2026-12-26T04:50:34Z"
          },
          {
            "id": "expected",
            "name": "The expected documents",
            "state": "done",
            "finished": "2026-12-26T04:50:35Z"
          },
          {
            "id": "reading",
            "name": "Read through",
            "state": "done",
            "finished": "2026-12-26T04:52:21Z"
          },
          {
            "id": "held",
            "name": "Held by the tests",
            "state": "done",
            "finished": "2026-12-26T04:55:06Z"
          }
        ],
        "ref": "plan.md#s6--the-fixture-boards",
        "started": "2026-12-26T04:50:07Z",
        "finished": "2026-12-26T04:58:19Z",
        "report": "Two fixture org work boards stand beside the three repository work boards, with their expected documents: one of a small organization whose data has the form every org work board has today, and one made up to hold what the first never shows, such as a run that spans repositories, landings in the last week of one year and the first of the next, a repository with no data and an organization with no parent. Both documents were read through in a browser beside the HTML board of the same data. The tests hold the kind to both, byte for byte, hold it to draw a repository's tree as the repository's own board does, damage its data at every place, and draw one board through the package's name and its command."
      },
      {
        "id": "S7",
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
            "finished": "2026-12-26T04:57:54Z"
          },
          {
            "id": "changelog",
            "name": "The CHANGELOG",
            "state": "done",
            "finished": "2026-12-26T04:58:13Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-26T04:58:13Z"
          },
          {
            "id": "contract",
            "name": "The contract's README",
            "state": "done",
            "finished": "2026-12-26T04:58:13Z"
          },
          {
            "id": "notes",
            "name": "Notes in the earlier documents",
            "state": "done",
            "finished": "2026-12-26T04:58:13Z"
          }
        ],
        "ref": "plan.md#s7--the-documents",
        "started": "2026-12-26T04:58:19Z",
        "finished": "2026-12-26T04:59:13Z",
        "report": "The README says that the package ships two kinds of board and describes the org work board with an example that runs as written; the changelog names the new kind, its two fixture boards and the two new forms of selection key; the contributing guide says where the code shared by the boards of runs stands; and the contract's page lists the two new forms of key. The records of three earlier units carry dated notes of what this change settles. Every test set and the type check pass, and the five expected documents are unchanged."
      },
      {
        "id": "S8",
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
            "finished": "2026-12-26T05:00:00Z"
          },
          {
            "id": "planted",
            "name": "Each case seen failing once",
            "state": "done",
            "finished": "2026-12-26T05:07:06Z"
          },
          {
            "id": "copy",
            "name": "The copy compared",
            "state": "done",
            "finished": "2026-12-26T05:07:07Z"
          },
          {
            "id": "measures",
            "name": "Sizes and times",
            "state": "done",
            "finished": "2026-12-26T05:08:52Z"
          },
          {
            "id": "diff",
            "name": "What must not change",
            "state": "done",
            "finished": "2026-12-26T05:08:52Z"
          },
          {
            "id": "links",
            "name": "Scans and links",
            "state": "done",
            "finished": "2026-12-26T05:10:31Z"
          }
        ],
        "ref": "plan.md#s8--the-checks",
        "started": "2026-12-26T04:59:13Z",
        "finished": "2026-12-26T05:10:31Z",
        "report": "A clean copy passes every test set and the type check: 893 tests, 892 passing and one skipped, which only Windows runs. Each new case failed on a planted fault, and one fault in each moved display failed the repository work board's own case. The first fixture differs from the one it is copied from only where the plan's mapping says. The kind makes the two fixture boards in 7 and 20 milliseconds and the large boards in under 2 seconds. The repository work board's three expected documents are unchanged by a byte, nothing changed that was to stay, and every link and anchor in the changed documents resolves. The runs of continuous integration on Linux and Windows are still to come.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 1's findings",
          "state": "done",
          "started": "2026-12-26T05:24:59Z",
          "finished": "2026-12-26T05:29:21Z",
          "report": "Six fallbacks now have a case or an assertion, each seen failing on a planted fault, and two cases moved to the test files of the modules they hold. No source file changed. The whole package passes: 896 tests, 895 passing and one skipped, which only Windows runs, and the type check is clean."
        }
      ]
    },
    "open": [
      {
        "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
        "raised": "plan-stage",
        "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
        "shownOpen": "2026-12-26T03:53:29Z",
        "resolved": "Left as a follow-up in consequences.md, to be settled with the registry and the Workspace source (#17)."
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-26T07:03:35Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T01:24:52Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-26T01:24:52Z",
          "ended": "2026-12-26T02:00:41Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-26T01:24:52Z"
          },
          "detail": "Sized; the interview starts.",
          "held": true
        },
        {
          "since": "2026-12-26T02:02:54Z",
          "ended": "2026-12-26T02:06:33Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-26T02:02:54Z"
          },
          "detail": "The org work board does not follow runs between landings in this unit: how it does is an open point settled with unit 14. An issue's title opens its board in both copies, also when that board is not on GitHub yet.",
          "interview": [
            {
              "text": "Should an application's org work board follow runs between landings?",
              "options": [
                "No: it is as fresh as its file",
                "Yes, built in this unit",
                "Not in this unit: an open point settled with unit 14"
              ],
              "answer": "Not in this unit: how it follows them is an open point settled with unit 14.",
              "asked": "2026-12-26T02:00:41Z",
              "answered": "2026-12-26T02:02:54Z"
            },
            {
              "text": "Should an issue's title open its board when that board is not on GitHub yet?",
              "options": [
                "Never",
                "Only in the live copy",
                "In both copies"
              ],
              "answer": "In both copies, also when that board is not on GitHub yet.",
              "asked": "2026-12-26T02:00:41Z",
              "answered": "2026-12-26T02:02:54Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T02:06:33Z",
          "ended": "2026-12-26T04:19:47Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-26T04:18:41Z"
          },
          "detail": "The record of what the change leaves is written: nothing is published, nine follow-ups are named, the first of them how the board follows the runs between two landings, and twelve known gaps each say what holds them.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-26T02:06:33Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-26T02:06:33Z",
                "finished": "2026-12-26T03:39:21Z",
                "report": "The unit fits the code as built, and its part of the design stands with four dated notes: no Ideas Panel is drawn, the Tabs Run record and Blocking and each repository's figure are part of it, the Source Tab is left for later, and how the board follows the runs is settled with the registry and the Workspace source."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-26T03:39:21Z",
                "finished": "2026-12-26T03:53:29Z",
                "report": "The plan is drafted: the parts that draw a repository's runs move into a folder both boards share, the org work board's kind is built on them in eight stages, and two fixture boards with their expected documents hold it."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-26T03:53:29Z",
                "finished": "2026-12-26T04:08:11Z",
                "report": "The plan agrees with the design, the code and the units around it: its wording was put right in fourteen places, and the Card for boards and documents gained its line for a board on which no repository has data.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-26T04:08:11Z",
                "finished": "2026-12-26T04:18:41Z",
                "report": "The record of what the change leaves is written: nothing is published, nine follow-ups are named, the first of them how the board follows the runs between two landings, and twelve known gaps each say what holds them."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-26T04:18:41Z",
                "finished": "2026-12-26T04:19:47Z",
                "report": "The plan stands with eight stages, and what it leaves to later units is written down."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-26T04:19:47Z",
          "ended": "2026-12-26T04:21:15Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-26T04:19:47Z"
          },
          "detail": "The plan stands with eight stages, and what it leaves to later units is written down.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "branch": "feat/issue-9-js-org-work-board"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-26T04:21:15Z",
          "ended": "2026-12-26T05:12:11Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T05:10:31Z",
            "note": "S8 reported done; Quality Review next"
          },
          "detail": "A clean copy passes every test set and the type check: 893 tests, 892 passing and one skipped, which only Windows runs. Each new case failed on a planted fault, and one fault in each moved display failed the repository work board's own case. The first fixture differs from the one it is copied from only where the plan's mapping says. The kind makes the two fixture boards in 7 and 20 milliseconds and the large boards in under 2 seconds. The repository work board's three expected documents are unchanged by a byte, nothing changed that was to stay, and every link and anchor in the changed documents resolves. The runs of continuous integration on Linux and Windows are still to come.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "stages": [
            {
              "id": "S1",
              "name": "Shared parts",
              "state": "done",
              "rows": [
                "repository-rows"
              ],
              "brief": "The parts that draw a repository's runs moved out of the repository work board's folder and made to serve several repositories, that board's documents staying the same",
              "kind": "work",
              "steps": [
                {
                  "id": "moves",
                  "name": "Moved as they are",
                  "state": "done",
                  "finished": "2026-12-26T04:23:42Z"
                },
                {
                  "id": "base",
                  "name": "Readers, weeks and links",
                  "state": "done",
                  "finished": "2026-12-26T04:26:48Z"
                },
                {
                  "id": "tree",
                  "name": "The tree, the Tiles and the lines",
                  "state": "done",
                  "finished": "2026-12-26T04:30:54Z"
                },
                {
                  "id": "flow",
                  "name": "The figure of issues filed and landed",
                  "state": "done",
                  "finished": "2026-12-26T04:32:40Z"
                },
                {
                  "id": "clock",
                  "name": "The clock",
                  "state": "done",
                  "finished": "2026-12-26T04:34:21Z"
                },
                {
                  "id": "waits",
                  "name": "What waits on an issue",
                  "state": "done",
                  "finished": "2026-12-26T04:35:54Z"
                },
                {
                  "id": "inspector",
                  "name": "The inspector",
                  "state": "done",
                  "finished": "2026-12-26T04:37:26Z"
                }
              ],
              "ref": "plan.md#s1--shared-parts",
              "started": "2026-12-26T04:21:15Z",
              "finished": "2026-12-26T04:37:59Z",
              "report": "The displays that the boards of runs share stand in src/boards/runs/: ten modules moved from src/boards/work-board/, and four made from what the repository work board's own modules held (the tree with its Legends, the six Tiles, the systems' colours, the Context's lines). Each display now takes several repositories' models and a place, and the flow, the clock and the Tab Blocking take each board's own words and settings. The modules any board uses gained the readers of a whole document, the ISO week, a file's address on GitHub and the footer's lines. The repository work board is made through these parts, and its three expected documents are the same to the byte. The whole suite and the type check pass: 804 tests, 803 passing and one skipped, which only Windows runs."
            },
            {
              "id": "S2",
              "name": "The data read",
              "state": "done",
              "rows": [
                "data-read"
              ],
              "brief": "An organization's work board data checked into a model, each repository's own data by the repository work board's reader, and what each issue's title opens",
              "kind": "work",
              "steps": [
                {
                  "id": "read",
                  "name": "The data read",
                  "state": "done",
                  "finished": "2026-12-26T04:40:29Z"
                },
                {
                  "id": "places",
                  "name": "Repositories and places",
                  "state": "done",
                  "finished": "2026-12-26T04:41:11Z"
                }
              ],
              "ref": "plan.md#s2--the-data-read",
              "started": "2026-12-26T04:37:59Z",
              "finished": "2026-12-26T04:41:11Z",
              "report": "The data of an org work board is read and checked under either of its schema names: types.js and read.js in src/boards/org-work-board/ hold the model and its reading, each repository's own work-board data read at its place by the reader the repository work board uses, with every problem given in the document's order. places.js holds the repositories' order and names, what opens an issue's board in any repository, and each repository's own place, flow and figure setting, with the dates every figure shares."
            },
            {
              "id": "S3",
              "name": "The first Tab",
              "state": "done",
              "rows": [
                "board-made",
                "repository-rows"
              ],
              "brief": "The header and its Tiles, and a Panel for each repository with its runs",
              "kind": "work",
              "steps": [
                {
                  "id": "header",
                  "name": "Header and Tiles",
                  "state": "done",
                  "finished": "2026-12-26T04:42:50Z"
                },
                {
                  "id": "repositories",
                  "name": "The Panels",
                  "state": "done",
                  "finished": "2026-12-26T04:43:32Z"
                }
              ],
              "ref": "plan.md#s3--the-first-tab",
              "started": "2026-12-26T04:41:11Z",
              "finished": "2026-12-26T04:43:32Z",
              "report": "The header and the first Tab of the org work board are made: header.js says what the board is, when it was made, how many of its repositories were read live and which organizations it reads, over the six Tiles counted across every repository. repositories.js draws a Panel for each repository, those of a sub-organization in a Panel of its own, each with its branch and commit, where its data was read from, the boards it opens, its figures, its flow over the dates every figure shares, and its runs as the repository work board draws them."
            },
            {
              "id": "S4",
              "name": "The other displays",
              "state": "done",
              "rows": [
                "board-made"
              ],
              "brief": "Every run on one clock, the runs landed week by week, and the Context",
              "kind": "work",
              "steps": [
                {
                  "id": "weeks",
                  "name": "The weeks",
                  "state": "done",
                  "finished": "2026-12-26T04:47:23Z"
                },
                {
                  "id": "record",
                  "name": "The Tab Run record",
                  "state": "done",
                  "finished": "2026-12-26T04:47:39Z"
                },
                {
                  "id": "context",
                  "name": "The Context",
                  "state": "done",
                  "finished": "2026-12-26T04:48:07Z"
                }
              ],
              "ref": "plan.md#s4--the-other-displays",
              "started": "2026-12-26T04:43:32Z",
              "finished": "2026-12-26T04:48:53Z",
              "report": "The other displays of the org work board are made: weeks.js counts what landed in each repository by ISO week, a Cell for each week with its runs to select, says what is left out, and gives the inspector an entry for each such week; record.js puts every run of every repository on one clock, opening on the time most were active, above those weeks; context.js draws the roadmaps, the open issues on no roadmap, the boards and documents, and the repositories not shown, each under its repository's name with its colours explained."
            },
            {
              "id": "S5",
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
                  "finished": "2026-12-26T04:49:26Z"
                },
                {
                  "id": "registry",
                  "name": "Registered",
                  "state": "done",
                  "finished": "2026-12-26T04:50:07Z"
                }
              ],
              "ref": "plan.md#s5--the-kind",
              "started": "2026-12-26T04:48:53Z",
              "finished": "2026-12-26T04:50:07Z",
              "report": "The org work board is a kind of its own: kind.js reads the data of the schema org-work-board/1 or org-work-board/2 and makes the title, the header, the Tabs Repositories, Run record and Blocking, the inspector with its weeks, the Context and the footer, or gives what is wrong with the data. The registry the package ships holds it after the repository work board, so whoever draws a board by its registry draws this one too."
            },
            {
              "id": "S6",
              "name": "The fixture boards",
              "state": "done",
              "rows": [
                "fixture-board",
                "tests"
              ],
              "brief": "Two fixture boards, their index's entries and their expected documents, read through in the preview",
              "kind": "work",
              "steps": [
                {
                  "id": "boards",
                  "name": "The data",
                  "state": "done",
                  "finished": "2026-12-26T04:50:34Z"
                },
                {
                  "id": "expected",
                  "name": "The expected documents",
                  "state": "done",
                  "finished": "2026-12-26T04:50:35Z"
                },
                {
                  "id": "reading",
                  "name": "Read through",
                  "state": "done",
                  "finished": "2026-12-26T04:52:21Z"
                },
                {
                  "id": "held",
                  "name": "Held by the tests",
                  "state": "done",
                  "finished": "2026-12-26T04:55:06Z"
                }
              ],
              "ref": "plan.md#s6--the-fixture-boards",
              "started": "2026-12-26T04:50:07Z",
              "finished": "2026-12-26T04:58:19Z",
              "report": "Two fixture org work boards stand beside the three repository work boards, with their expected documents: one of a small organization whose data has the form every org work board has today, and one made up to hold what the first never shows, such as a run that spans repositories, landings in the last week of one year and the first of the next, a repository with no data and an organization with no parent. Both documents were read through in a browser beside the HTML board of the same data. The tests hold the kind to both, byte for byte, hold it to draw a repository's tree as the repository's own board does, damage its data at every place, and draw one board through the package's name and its command."
            },
            {
              "id": "S7",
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
                  "finished": "2026-12-26T04:57:54Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-26T04:58:13Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-26T04:58:13Z"
                },
                {
                  "id": "contract",
                  "name": "The contract's README",
                  "state": "done",
                  "finished": "2026-12-26T04:58:13Z"
                },
                {
                  "id": "notes",
                  "name": "Notes in the earlier documents",
                  "state": "done",
                  "finished": "2026-12-26T04:58:13Z"
                }
              ],
              "ref": "plan.md#s7--the-documents",
              "started": "2026-12-26T04:58:19Z",
              "finished": "2026-12-26T04:59:13Z",
              "report": "The README says that the package ships two kinds of board and describes the org work board with an example that runs as written; the changelog names the new kind, its two fixture boards and the two new forms of selection key; the contributing guide says where the code shared by the boards of runs stands; and the contract's page lists the two new forms of key. The records of three earlier units carry dated notes of what this change settles. Every test set and the type check pass, and the five expected documents are unchanged."
            },
            {
              "id": "S8",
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
                  "finished": "2026-12-26T05:00:00Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-26T05:07:06Z"
                },
                {
                  "id": "copy",
                  "name": "The copy compared",
                  "state": "done",
                  "finished": "2026-12-26T05:07:07Z"
                },
                {
                  "id": "measures",
                  "name": "Sizes and times",
                  "state": "done",
                  "finished": "2026-12-26T05:08:52Z"
                },
                {
                  "id": "diff",
                  "name": "What must not change",
                  "state": "done",
                  "finished": "2026-12-26T05:08:52Z"
                },
                {
                  "id": "links",
                  "name": "Scans and links",
                  "state": "done",
                  "finished": "2026-12-26T05:10:31Z"
                }
              ],
              "ref": "plan.md#s8--the-checks",
              "started": "2026-12-26T04:59:13Z",
              "finished": "2026-12-26T05:10:31Z",
              "report": "A clean copy passes every test set and the type check: 893 tests, 892 passing and one skipped, which only Windows runs. Each new case failed on a planted fault, and one fault in each moved display failed the repository work board's own case. The first fixture differs from the one it is copied from only where the plan's mapping says. The kind makes the two fixture boards in 7 and 20 milliseconds and the large boards in under 2 seconds. The repository work board's three expected documents are unchanged by a byte, nothing changed that was to stay, and every link and anchor in the changed documents resolves. The runs of continuous integration on Linux and Windows are still to come.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-26T05:12:11Z",
          "ended": "2026-12-26T05:24:59Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-26T05:12:11Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T05:24:59Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 8,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Of 893 tests 892 pass, and one is skipped, which only Windows runs. Changes requested, with eight minor findings, all in the tests and none in the code: six fallbacks are reached by no component case, one of them covered before the shared parts moved, and two cases stand at the path of a module they no longer test. They are put right on the spot, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-26T05:24:59Z",
          "ended": "2026-12-26T05:31:01Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-26T05:29:21Z",
            "note": "1 of 1 stage done"
          },
          "detail": "Six fallbacks now have a case or an assertion, each seen failing on a planted fault, and two cases moved to the test files of the modules they hold. No source file changed. The whole package passes: 896 tests, 895 passing and one skipped, which only Windows runs, and the type check is clean.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "remediation": {
            "pass": 1,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-26T05:24:59Z",
                "finished": "2026-12-26T05:29:21Z",
                "report": "Six fallbacks now have a case or an assertion, each seen failing on a planted fault, and two cases moved to the test files of the modules they hold. No source file changed. The whole package passes: 896 tests, 895 passing and one skipped, which only Windows runs, and the type check is clean."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-26",
              "at": "2026-12-26T05:24:59Z",
              "findings": {
                "test": 8,
                "code": 0
              },
              "severity": {
                "minor": 8,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Of 893 tests 892 pass, and one is skipped, which only Windows runs. Changes requested, with eight minor findings, all in the tests and none in the code: six fallbacks are reached by no component case, one of them covered before the shared parts moved, and two cases stand at the path of a module they no longer test. They are put right on the spot, with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-26T05:31:01Z",
          "ended": "2026-12-26T06:56:31Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-26T06:54:38Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "open": [
            {
              "text": "How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
              "raised": "plan-stage",
              "ref": "../architecture.md#86-the-org-work-board-and-organizationpage",
              "shownOpen": "2026-12-26T03:53:29Z"
            }
          ],
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-26T05:31:01Z",
                "finished": "2026-12-26T05:42:07Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-26T05:42:07Z",
                "finished": "2026-12-26T06:02:21Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-26T06:02:21Z",
                "finished": "2026-12-26T06:35:21Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-26T06:35:21Z",
                "finished": "2026-12-26T06:35:59Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T06:35:59Z",
                "finished": "2026-12-26T06:49:31Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T06:49:31Z",
                "finished": "2026-12-26T06:54:38Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-26T06:56:31Z",
          "ended": "2026-12-26T06:57:18Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-26T06:56:31Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T06:57:18Z",
          "ended": "2026-12-26T07:03:35Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-26T07:00:38Z"
          },
          "detail": "Landed in PR #51."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-26",
        "at": "2026-12-26T05:24:59Z",
        "findings": {
          "test": 8,
          "code": 0
        },
        "severity": {
          "minor": 8,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "Of 893 tests 892 pass, and one is skipped, which only Windows runs. Changes requested, with eight minor findings, all in the tests and none in the code: six fallbacks are reached by no component case, one of them covered before the shared parts moved, and two cases stand at the path of a module they no longer test. They are put right on the spot, with no further review."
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
        "since": "2026-12-26T02:00:41Z",
        "ended": "2026-12-26T02:02:54Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-26T05:31:01Z",
          "finished": "2026-12-26T05:42:07Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-26T05:42:07Z",
          "finished": "2026-12-26T06:02:21Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T06:02:21Z",
          "finished": "2026-12-26T06:35:21Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-26T06:35:21Z",
          "finished": "2026-12-26T06:35:59Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T06:35:59Z",
          "finished": "2026-12-26T06:49:31Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T06:49:31Z",
          "finished": "2026-12-26T06:54:38Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-26",
      "ref": "../architecture.md#21-the-dashboards-today",
      "note": "unit 6's gaps, from the design's current state, its account of the skill and its decomposition, and what the landings of #5, #6 and #8 leave this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-26",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the alternatives the design weighed for the kinds' code and for the boards' data; this unit's plan adds its own"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-26",
      "ref": "plan.md",
      "note": "eight stages, from the shared parts to the checks; the plan adds a second fixture board, the interview settled what a title opens and left following the runs to #17, and consequences.md says what the change leaves for the later units"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #51",
      "note": "merged as 2447dda"
    }
  ],
  "trail": [
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Your answers to two questions of the interview.)"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-26",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit fits the code as built, and its part of the design stands with four dated notes: no Ideas Panel is drawn, the Tabs Run record and Blocking and each repository's figure are part of it, the Source Tab is left for later, and how the board follows the runs is settled with the registry and the Workspace source."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: the parts that draw a repository's runs move into a folder both boards share, the org work board's kind is built on them in eight stages, and two fixture boards with their expected documents hold it."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan agrees with the design, the code and the units around it: its wording was put right in fourteen places, and the Card for boards and documents gained its line for a board on which no repository has data."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The record of what the change leaves is written: nothing is published, nine follow-ups are named, the first of them how the board follows the runs between two landings, and twelve known gaps each say what holds them."
    },
    {
      "date": "2026-12-26",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Branch `feat/issue-9-js-org-work-board` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S1 done; S2 current: The data read"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S2 done; S3 current: The first Tab"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S3 done; S4 current: The other displays"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S4 done; S5 current: The kind"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S5 done; S6 current: The fixture boards"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S6 done; S7 current: The documents"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "S7 done; S8 current: The checks"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Quality Review 1: changes requested, 8 findings (8 minor; 8 test)"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Correction: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Open point resolved: How the org work board follows the runs between two landings is open: its kind reads its own board.json alone, and it is settled with unit 14, the registry and the Workspace source (#17).",
      "ref": "../architecture.md#86-the-org-work-board-and-organizationpage"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landed in PR #51, merge 2447dda",
      "ref": "PR #51"
    }
  ],
  "rows": [
    {
      "id": "data-read",
      "group": "Code",
      "name": "The org work board's `board.json` read and checked",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/org-work-board/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the package reads the org work board's data. Its form is stated by the skill alone: `org-work-board/2`, with `/1` read alike, holds a whole repository work board's data for each repository, and the contract holds no schema of it.",
        "evidence": [
          "`../architecture.md` §2.1 — the generator writes `org-work-board/2` (`plan/scripts/org-board.js:45`), while the vocabulary, `boards.md`, still names `/1`",
          "the skill's `verify/fixtures/org-work-board.json`, read 2026-12-26 — repositories, sub-organizations with theirs, the repositories not shown, and in each repository with data a `board` of the schema `work-board/1`",
          "`dashboards-js/src/boards/work-board/read.js:471` at 0932371 — `readWorkBoard` reads one such document, and nothing reads what stands around it",
          "`../8-js-work-board/consequences.md` §4 — a kind checks every value before a constructor sees it and throws for no JSON value"
        ],
        "source": "`../architecture.md` §2.1, §8.1; `../8-js-work-board/consequences.md` §4",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "one-kind-both-schemas",
          "name": "`org-work-board/2`, with `/1` read alike, read into a checked model by the kind's own code",
          "verdict": "accepted",
          "why": "Older data still reads, and the form stays the skill's: the kind reads what it knows and keeps the model to itself.",
          "source": "`../architecture.md` §6.2, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "data-schemas-in-contract",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The skill does not know this repository, so a schema here would be a third statement of its forms, kept by hand.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The board's data file is read whole and checked before anything is drawn.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          },
          {
            "text": "Both forms of its schema, org-work-board/2 and org-work-board/1, are read alike.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          },
          {
            "text": "No board is made of data at fault.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          },
          {
            "text": "Each fault is named by its rule and its place.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          },
          {
            "text": "Each repository's own data is read by the repository work board's reader, at its place in the file.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          },
          {
            "text": "The ideas that an older file holds are read past and never drawn.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model, every field `readonly`, every list `readonly T[]`, an optional field `?:`:",
              "hash": "c098cecc6483"
            }
          }
        ],
        "defense": "One system, behind one function. No schema states the form of the data, so the reading does: a field is required only where the board needs it to say which organization, repository or issue it speaks of. Each repository's own data goes through the reader that exists, so its faults read as they do on its own board.",
        "steps": [
          {
            "id": "S1.base",
            "what": "Move the readers that no run needs to the shared reading, and give the reader of a repository's data the repository it reads for.",
            "files": [
              "dashboards-js/src/boards/reading.js",
              "dashboards-js/src/boards/runs/read.js",
              "dashboards-js/src/boards/runs/types.js"
            ],
            "check": "their component tests pass, and the repository work board's three expected documents keep every byte",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S2.read",
            "what": "Read the organization's data into a frozen model, or give every problem in the order of the document.",
            "files": [
              "dashboards-js/src/boards/org-work-board/types.js",
              "dashboards-js/src/boards/org-work-board/read.js"
            ],
            "check": "`org-work-board/read.test.js` passes",
            "link": "plan.md#s2--the-data-read"
          }
        ],
        "tests": [
          "component — `org-work-board/read.test.js`: each field given, missing, null and of another type, by its rule and its place",
          "gating — `org-work-board/kind.test.js`: what is refused, by rule and place",
          "nonfunctional — `org-work-board/kind.test.js`: the second fixture board damaged at each place of its data"
        ],
        "risks": [
          "One repository's faulty data refuses the whole board; the problem names that repository's place (A1).",
          "The forms come from the generator, the skill's check and made-up files, not from a real `board.json` of the organization (A9)."
        ],
        "source": "plan.md, The data read and Errors and logging",
        "link": "plan.md#the-data-read"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`read.js`, in `dashboards-js/src/boards/org-work-board/`, read the whole data file into a frozen model, whose form `types.js` states, and nothing was drawn before the data had passed."
          },
          {
            "state": "as-planned",
            "text": "`org-work-board/2` and `org-work-board/1` were read alike: the same data under either name gave the same document."
          },
          {
            "state": "as-planned",
            "text": "Data with a fault gave its problems and no document. The second fixture board, damaged at each distinct place of its data, gave a valid document or problems and never a throw.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "6e3c7d60f792"
            }
          },
          {
            "state": "as-planned",
            "text": "All faults came back at once, in the order of the document, each with its rule and its place. Data that names neither schema gave one problem and was read no further."
          },
          {
            "state": "as-planned",
            "text": "Each repository's own data was read by `workBoardReader`, in `src/boards/runs/read.js`, which the repository work board's reading uses too, and a fault in it was named by its place in the whole file."
          },
          {
            "state": "as-planned",
            "text": "No code read `ideas`: whatever the field held, the document stayed the same and no problem was given."
          }
        ]
      }
    },
    {
      "id": "board-made",
      "group": "Code",
      "name": "The board made as elements",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/org-work-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The org work board has no form between its data and its markup. Its template's inline script works out the organization and repository Panels, the figures over every repository and the Context, and writes HTML in the same step.",
        "evidence": [
          "`../architecture.md` §2.1 — each template holds its renderer as inline script that builds markup straight from the data",
          "the skill's `templates/work/org-board.html`, read 2026-12-26 — 1,766 lines, with four Tabs: Repositories, Run record, Blocking and Source",
          "the same file, `:888-892` — a repository without data draws as an empty Panel, and a sub-organization's repositories stand inside its own Panel",
          "`../architecture.md` §11, unit 6 — the scope names an Ideas Panel; the template at that reading draws none, and the skill's rules say that an older `/2` file's `ideas` are not drawn",
          "`../architecture.md` §11, F7 — the Source Tab's form as elements is a follow-up of the design"
        ],
        "source": "`../architecture.md` §2.1, §8.1, §11",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "code-per-kind",
          "name": "The kind's code in module 1, ported from the template, and again in Kotlin, both held to the same expected document",
          "verdict": "accepted",
          "why": "Module 1 shows a real board, and the Kotlin code has something exact to be equal to.",
          "source": "`../architecture.md` §6.2, §8.1",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "no-js-code",
          "name": "Module 1 with no kind of board",
          "verdict": "declined",
          "why": "It would show no real board, and the Kotlin code would have nothing exact to be equal to.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the HTML boards were never to draw from elements and the Kotlin modules did not have to wait for the build framework."
        },
        {
          "id": "logic-once-in-js",
          "name": "Each board's logic once, in JavaScript, the Kotlin applications drawing what its tooling writes",
          "verdict": "declined",
          "why": "It does not fit Kotlin modules that hold and need no JavaScript.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If one home for every rule of a board mattered more than Kotlin applications that stand alone."
        },
        {
          "id": "declarative-language",
          "name": "A declarative language for the boards, interpreted in both languages",
          "verdict": "declined",
          "why": "The boards' displays are too particular for a language that stays small.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the boards settled into a few fixed layouts."
        },
        {
          "id": "title-needs-github",
          "name": "An issue's title that opens its board only once GitHub holds that board",
          "verdict": "declined",
          "why": "A board that GitHub does not hold yet can still be opened from the repository's checkout, and its key names it either way.",
          "summary": "Weighed at the interview, beside opening such a board from the live copy alone; both copies open it.",
          "source": "plan.md, Repositories, places and names; Risks & edge cases",
          "link": "plan.md#repositories-places-and-names"
        },
        {
          "id": "follow-runs-now",
          "name": "The board following the runs between two landings, built in this unit",
          "verdict": "declined",
          "why": "It rests on the registry and the Workspace source, which #17 plans: today the index names a data document once, and a kind reads one document.",
          "summary": "Weighed at the interview; how the board follows the runs is settled with #17.",
          "source": "plan.md, Non-goals; `../architecture.md` §8.6",
          "link": "plan.md#non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The board is made as elements: a header with six Tiles, the Tabs Repositories, Run record and Blocking, the Context, and an inspector entry for each issue, day and week.",
            "ref": "plan.md#the-kind",
            "excerpt": {
              "ref": "plan.md#the-kind",
              "heading": "The kind",
              "paragraph": "`src/boards/org-work-board/kind.js` exports `orgWorkBoard`, frozen: `{ id: \"org-work-board\", schemas: [\"org-work-board/1\", \"org-work-board/2\"], makeTree }`. `makeTree(documents)`:",
              "hash": "ecc59a3fe947"
            }
          },
          {
            "text": "An issue's title opens its board by its key, whether or not GitHub holds that board yet.",
            "ref": "plan.md#repositories-places-and-names",
            "excerpt": {
              "ref": "plan.md#repositories-places-and-names",
              "heading": "Repositories, places and names",
              "paragraph": "`places.js`:",
              "hash": "f224dc65c0ac"
            }
          },
          {
            "text": "A repository's state board and the README of its plans open their page on GitHub.",
            "ref": "plan.md#repositories-places-and-names",
            "excerpt": {
              "ref": "plan.md#repositories-places-and-names",
              "heading": "Repositories, places and names",
              "paragraph": "`places.js`:",
              "hash": "f224dc65c0ac"
            }
          },
          {
            "text": "The board is made from its own data file alone, so between two landings it shows the runs as that file last had them.",
            "ref": "plan.md#the-kind",
            "excerpt": {
              "ref": "plan.md#the-kind",
              "heading": "The kind",
              "paragraph": "`src/boards/org-work-board/kind.js` exports `orgWorkBoard`, frozen: `{ id: \"org-work-board\", schemas: [\"org-work-board/1\", \"org-work-board/2\"], makeTree }`. `makeTree(documents)`:",
              "hash": "ecc59a3fe947"
            }
          }
        ],
        "defense": "One system: a pure function from one data file to a document, built of the constructors the package has and the displays both boards share. What the template draws is ported, so the document can be read beside the HTML board of the same data; the Source Tab waits for the design's follow-up F7.",
        "steps": [
          {
            "id": "S2.places",
            "what": "Work out each repository's place, its shown name and what each issue's title opens.",
            "files": [
              "dashboards-js/src/boards/org-work-board/places.js"
            ],
            "check": "`places.test.js` passes",
            "link": "plan.md#s2--the-data-read"
          },
          {
            "id": "S3.first-tab",
            "what": "Make the header with its Tiles, and a Panel for each repository and each sub-organization.",
            "files": [
              "dashboards-js/src/boards/org-work-board/header.js",
              "dashboards-js/src/boards/org-work-board/repositories.js"
            ],
            "check": "their component tests pass",
            "link": "plan.md#s3--the-first-tab"
          },
          {
            "id": "S4.displays",
            "what": "Make the runs landed week by week, the Tab Run record and the Context.",
            "files": [
              "dashboards-js/src/boards/org-work-board/weeks.js",
              "dashboards-js/src/boards/org-work-board/record.js",
              "dashboards-js/src/boards/org-work-board/context.js"
            ],
            "check": "their component tests pass",
            "link": "plan.md#s4--the-other-displays"
          },
          {
            "id": "S5.kind",
            "what": "Put the displays together into the board's document.",
            "files": [
              "dashboards-js/src/boards/org-work-board/kind.js"
            ],
            "check": "`org-work-board/kind.test.js` passes",
            "link": "plan.md#s5--the-kind"
          }
        ],
        "tests": [
          "component — one file for each module of the kind, against values written by hand",
          "gating — every board it opens is named by a valid key, and it opens no file but its own data file",
          "nonfunctional — boards of 40 repositories, of 60 issues that wait on each other, and of landings 60 years apart"
        ],
        "risks": [
          "The document has no bound on its size: every repository's tree, figure and issue entries stand in it.",
          "A title can open a board that no index holds, on a machine without that repository's checkout; what an application then does is #16's to say.",
          "The words are ported from the template at commit `0edc08d`; a later change to it does not reach this package."
        ],
        "source": "plan.md, The kind and the displays' sections",
        "link": "plan.md#the-kind"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`kind.js` made the document: the header with its six Tiles, the three Tabs, the Context, the footer and the inspector. The inspector held an entry for each issue the board names, each day of a repository's figure and each week with a landing. Run record and Blocking were left out where the data gave them nothing to show."
          },
          {
            "state": "as-planned",
            "text": "A title opened its issue's board by its key, for a board the data lists as on GitHub and for one it lists as not there yet. Where the board's folder makes no key, the title opened its page on GitHub, or nothing if GitHub does not hold it."
          },
          {
            "state": "as-planned",
            "text": "The state board opened its page on GitHub from the repository's Panel and from the Context, and the README of its plans from the Context. Both need the repository's default branch: where the data gives none, neither opened."
          },
          {
            "state": "as-planned",
            "text": "The kind read the first document it was given and passed over any other, and no code in it followed a run between two landings."
          }
        ]
      }
    },
    {
      "id": "repository-rows",
      "group": "Code",
      "name": "Each repository's Rows through the work board's parts",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/`, `dashboards-js/src/boards/work-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The parts a repository Panel needs belong to the repository work board alone. An issue's Row can already stand on another board, but the issue tree, the cumulative flow, the clock and the waits are each made from the model of one repository.",
        "evidence": [
          "`dashboards-js/src/boards/work-board/row.js:489-491` at 0932371 — a Row takes its keys, its repository and its boards from the place it is given",
          "`dashboards-js/src/boards/work-board/waits.js:75` at 0932371 — the graph of waits is made from one board's Rows, while the org work board follows a wait from one repository to another",
          "`dashboards-js/src/boards/work-board/clock.js:90` at 0932371 — the runs on one clock are one board's, while the org work board sets every repository's on one",
          "`../8-js-work-board/consequences.md` §4 — a part that kind keeps to itself moves up to `src/boards/` when the second kind needs it"
        ],
        "source": "`../architecture.md` §11; `../8-js-work-board/consequences.md` §4",
        "link": "../8-js-work-board/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "through-unit-5-parts",
          "name": "Each repository's Rows made through the repository work board's parts",
          "verdict": "accepted",
          "why": "One issue reads alike on both boards, and its rules are written once in the package.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Both boards draw a repository's runs with one set of modules, in src/boards/runs/.",
            "ref": "plan.md#what-the-boards-of-runs-share",
            "excerpt": {
              "ref": "plan.md#what-the-boards-of-runs-share",
              "heading": "What the boards of runs share",
              "paragraph": "What the inspector is given of one repository's board, a typedef of `inspector.js`:",
              "hash": "e3b11fcdaaf8"
            }
          },
          {
            "text": "The repository work board's three expected documents stay the same to the byte.",
            "ref": "plan.md#the-rule-that-keeps-the-repository-work-boards-bytes",
            "excerpt": {
              "ref": "plan.md#the-rule-that-keeps-the-repository-work-boards-bytes",
              "heading": "The rule that keeps the repository work board's bytes",
              "paragraph": "Every shared display is given the repository of each issue it draws, and a place that says whose issues need no name:",
              "hash": "9dfc723dcabd"
            }
          }
        ],
        "defense": "One system, reworked without a change to what it shows. Ten modules move to a folder that is no kind of board, and each display is made to serve several repositories in a step of its own, held after every step by the three expected documents that stand.",
        "steps": [
          {
            "id": "S1.moves",
            "what": "Move the ten modules, their tests and their models with their history, import paths alone changed.",
            "files": [
              "dashboards-js/src/boards/runs/",
              "dashboards-js/test/component/boards/runs/"
            ],
            "check": "the whole suite passes, and writing the expected documents anew changes no byte",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S1.base",
            "what": "Give the shared modules the ISO week and the links to another repository's boards and files.",
            "files": [
              "dashboards-js/src/boards/calendar.js",
              "dashboards-js/src/boards/links.js",
              "dashboards-js/src/boards/parts.js"
            ],
            "check": "their component and deterministic tests pass",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S1.tree",
            "what": "Take the tree, the Tiles, the systems' Legend and the Context's lines out of the repository work board's modules.",
            "files": [
              "dashboards-js/src/boards/runs/tree.js",
              "dashboards-js/src/boards/runs/tiles.js",
              "dashboards-js/src/boards/runs/systems.js",
              "dashboards-js/src/boards/runs/context.js",
              "dashboards-js/src/boards/runs/row.js",
              "dashboards-js/src/boards/runs/forest.js"
            ],
            "check": "the three documents keep every byte",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S1.displays",
            "what": "Make the figure of issues filed and landed, the clock, the waits and the inspector serve several boards, one step each.",
            "files": [
              "dashboards-js/src/boards/runs/flow.js",
              "dashboards-js/src/boards/runs/clock.js",
              "dashboards-js/src/boards/runs/waits.js",
              "dashboards-js/src/boards/runs/inspector.js",
              "dashboards-js/src/boards/work-board/kind.js",
              "dashboards-js/src/boards/work-board/runs.js",
              "dashboards-js/src/boards/work-board/record.js"
            ],
            "check": "the three documents keep every byte after each step",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S3.repositories",
            "what": "Draw each repository's runs in its Panel with those modules.",
            "files": [
              "dashboards-js/src/boards/org-work-board/repositories.js"
            ],
            "check": "S6: its tree equals the one on its own board",
            "link": "plan.md#s3--the-first-tab"
          }
        ],
        "tests": [
          "component — the moved files keep their cases, with new ones over two boards",
          "deterministic — the repository work board's three expected documents, byte for byte",
          "gating — `org-work-board/kind.test.js`: a repository's tree is the same on both boards"
        ],
        "risks": [
          "The three documents do not show what no fixture shows; a fault's words and place are held by the reader's own tests.",
          "From here on a change to a shared module can alter five expected documents, of two kinds."
        ],
        "source": "plan.md, Modules, What the boards of runs share and S1",
        "link": "plan.md#what-the-boards-of-runs-share"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "Ten modules moved from `src/boards/work-board/` to `src/boards/runs/` and four were made beside them, and both boards drew a repository's runs with these. The trees of the three fixture repositories were the same on both boards, but for the names of their keys and for one title, whose board's folder makes no key: it opened a file on its own board and the page on GitHub on this one."
          },
          {
            "state": "as-planned",
            "text": "The three expected documents kept every byte, after each step of the move and at the end.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The eleven items of Acceptance:",
              "hash": "e11457d2f240"
            }
          }
        ]
      }
    },
    {
      "id": "kind-registered",
      "group": "Code",
      "name": "The second kind in the registry",
      "system": "dashboards-js-board-kinds",
      "where": "`dashboards-js/src/kinds/shipped.js`",
      "gap": {
        "kind": "missing",
        "summary": "The registry the package ships holds one kind, the repository work board. A document that names `org-work-board/1` or `/2` finds no kind of board, though the id `org-work-board` is known.",
        "evidence": [
          "`dashboards-js/src/kinds/shipped.js:10` at 0932371 — the shipped registry adds `workBoard` alone",
          "`dashboards-js/src/kinds/ids.js:9` at 0932371 — `org-work-board` is one of the three ids",
          "`../6-js-elements/consequences.md` §4 — this kind names both `org-work-board/1` and `org-work-board/2`, a schema name belonging to one kind"
        ],
        "source": "`../architecture.md` §6.2; `../6-js-elements/consequences.md` §4",
        "link": "../6-js-elements/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "one-kind-registered",
          "name": "One piece of code for the kind, registered with Board kinds under both schemas it reads",
          "verdict": "accepted",
          "why": "A data document finds its kind by the schema it names, and a new kind is added without changing the others.",
          "source": "`../architecture.md` §6.2, §9",
          "link": "../architecture.md#62-module-1-dashboards-js"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The registry ships two kinds, the repository work board first.",
            "ref": "plan.md#the-kind",
            "excerpt": {
              "ref": "plan.md#the-kind",
              "heading": "The kind",
              "paragraph": "`src/boards/org-work-board/kind.js` exports `orgWorkBoard`, frozen: `{ id: \"org-work-board\", schemas: [\"org-work-board/1\", \"org-work-board/2\"], makeTree }`. `makeTree(documents)`:",
              "hash": "ecc59a3fe947"
            }
          }
        ],
        "defense": "The registry was made to take a kind this way, and knows this kind's name already. No export is added: `boardKinds` holds one more value, and each schema name belongs to one kind.",
        "steps": [
          {
            "id": "S5.registry",
            "what": "Add the kind to the registry the package ships, after the repository work board.",
            "files": [
              "dashboards-js/src/kinds/shipped.js",
              "dashboards-js/src/index.js"
            ],
            "check": "`component/kinds/shipped.test.js` lists the two kinds in their order",
            "link": "plan.md#s5--the-kind"
          }
        ],
        "tests": [
          "component — `kinds/shipped.test.js`",
          "gating — the registry finds the kind for each fixture board's data"
        ],
        "risks": [],
        "source": "plan.md, The kind and Public surface",
        "link": "plan.md#the-kind"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`src/kinds/shipped.js` added the org work board after the repository work board, and the registry found it for the data of both fixture boards."
          }
        ]
      }
    },
    {
      "id": "fixture-board",
      "group": "Tests",
      "name": "The org work board's fixture board and its expected document",
      "system": "contract",
      "where": "`contract/fixtures/boards/`, `contract/fixtures/expected/`",
      "gap": {
        "kind": "missing",
        "summary": "The contract's three fixture boards are all repository work boards. None holds an organization's data, so nothing yet holds the JavaScript and the Kotlin code of this kind to the same result.",
        "evidence": [
          "`contract/fixtures/boards/index.json` at 0932371 — three boards, each of the kind `work-board`",
          "the skill's `verify/fixtures/org-work-board.json`, read 2026-12-26 — one repository with three Rows, two repositories with no data, and one sub-organization; it still carries two `ideas`",
          "`contract/README.md:350` at 0932371 — the documents' owners and repositories are made up",
          "`../architecture.md` §12 — a rule the fixture boards do not exercise can differ between the two languages unseen"
        ],
        "source": "`../architecture.md` §8.1, §11, §12; `../8-js-work-board/consequences.md` §4",
        "link": "../8-js-work-board/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "skill-fixture-copied",
          "name": "The skill's org work board fixture copied into the contract, its expected document read through in the preview before it is committed",
          "verdict": "accepted",
          "why": "It is the input of both languages' code, and the Kotlin code is written to the document it gives.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards",
          "summary": "With a second board beside it, made up, for the cases the copy never shows."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The first fixture board is the skill's own, with every name and sentence made up.",
            "ref": "plan.md#board-1-a-copy-with-every-name-and-sentence-made-up",
            "excerpt": {
              "ref": "plan.md#board-1-a-copy-with-every-name-and-sentence-made-up",
              "heading": "Board 1: a copy with every name and sentence made up",
              "paragraph": "Field for field as the skill's file: every key, number, state, date, time, order and `null` as it is there, and every list as long. Only these strings change:",
              "hash": "42e666eeb1dc"
            }
          },
          {
            "text": "A second fixture board, made for this repository, holds what the first never shows.",
            "ref": "plan.md#board-2-what-the-first-never-shows",
            "excerpt": {
              "ref": "plan.md#board-2-what-the-first-never-shows",
              "heading": "Board 2: what the first never shows",
              "paragraph": "A live board of `other-owner`, with `schema` `org-work-board/1`, generated `2027-01-20T09:00:00Z`. Its data, as a value (the file is the same value as two-space JSON, 22,979 bytes with its final line feed):",
              "hash": "b13ea68acccc"
            }
          },
          {
            "text": "Each expected document is read through in the preview before it is committed.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "`node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them beside the three that stand; run twice, the second run changes no byte, and neither run changes a byte of the repository work board's three. Each new one is then drawn by `node bin/dashboards.js preview <document> --out <page>` and read through in a browser before it is committed, Tab by Tab, against The kind through The inspector and The fixture boards, board 1 beside the skill's own HTML board of its data. What was read, what it corrected, and each file's size go in `final-implementation.md`.",
              "hash": "5fb189f91cfe"
            }
          }
        ],
        "defense": "An expected document is the code's own output, so a wrong word in it would be held as right. What guards against that is the reading of each document, the first beside the HTML board of its data, and the component tests' values written by hand.",
        "steps": [
          {
            "id": "S6.boards",
            "what": "Copy the skill's fixture by the mapping, make the second board, and list both in the index.",
            "files": [
              "contract/fixtures/boards/example-owner/example-org/",
              "contract/fixtures/boards/other-owner/example-org/",
              "contract/fixtures/boards/index.json"
            ],
            "check": "S8: the copy differs from the skill's file only in the mapped strings",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S6.expected",
            "what": "Write the expected document of each, twice.",
            "files": [
              "contract/fixtures/expected/"
            ],
            "check": "the second run changes no byte, and neither changes the three that stand",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S6.reading",
            "what": "Draw each with the preview and read it through, Tab by Tab, against the plan's tables.",
            "files": [],
            "check": "what was read and what it corrected is recorded",
            "link": "plan.md#s6--the-fixture-boards"
          }
        ],
        "tests": [
          "gating — `org-work-board/kind.test.js`: each document valid and in the writer's form",
          "gating — `contract/fixtures.test.js`, unchanged, holds the index and each board's revision"
        ],
        "risks": [
          "The repository is public, so no name or sentence of the original may be left in the copy.",
          "That the copy is faithful is compared once, by a script: the skill's repository is not beside a checkout in continuous integration.",
          "A case that neither board shows could be drawn differently in the two languages (A2)."
        ],
        "source": "plan.md, The fixture boards and The expected documents",
        "link": "plan.md#the-fixture-boards"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The first fixture board was the skill's own, made up anew: 55 of its 187 strings differed, each at a place the plan maps, and no key, number, date, order or length did.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "6e3c7d60f792"
            }
          },
          {
            "state": "as-planned",
            "text": "The second was made up to hold what the first never shows: a run that spans repositories, landings on both sides of a year's end, a repository with no data, and an organization with no parent. It carried the older schema name and was a live board."
          },
          {
            "state": "as-planned",
            "text": "Both expected documents, of 185,656 and 553,623 bytes, were drawn by the `preview` command and read in a browser from top to foot, and as text. Beside the HTML board of the same data, the header, the Tabs, the Context and the footer were read in full; of the inspector, three entries of the first board were compared and none of the second's. The reading corrected nothing.",
            "ref": "final-implementation.md#the-read-through",
            "excerpt": {
              "ref": "final-implementation.md#the-read-through",
              "heading": "The read-through",
              "paragraph": "Each new expected document was drawn by the `preview` command and its page read in a browser from top to foot: the header and its Tiles, the Tabs `Repositories`, `Run record` and `Blocking`, the inspector, the Context and the footer. Each was also read as text, every element of it in order.",
              "hash": "f295845a3b4f"
            }
          }
        ]
      }
    },
    {
      "id": "tests",
      "group": "Tests",
      "name": "The tests of the kind",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/test/`",
      "gap": {
        "kind": "missing",
        "summary": "No test makes a board of several repositories. The test of the shipped registry expects the repository work board alone.",
        "evidence": [
          "`dashboards-js/test/component/kinds/shipped.test.js:10` at 0932371 — the registry's kinds are `[workBoard]`",
          "`dashboards-js/test/gating/boards/` at 0932371 — its one kind's folder is `work-board/`, beside the script that writes the expected documents"
        ],
        "source": "`../8-js-work-board/consequences.md` §4",
        "link": "../8-js-work-board/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "equal-expected",
          "name": "The fixture board's data made into its document and held equal to the expected one",
          "verdict": "accepted",
          "why": "One committed document then holds both languages, and the contract's own tests hold that document.",
          "source": "`../architecture.md` §6.1, §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each expected document is made again from its data and compared byte for byte.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "The Test plan gives each case's values. The sets are the package's, as R-12 defines them. Each case is a sentence in the package's style. A moved module's test file moves with it, and its cases stay: only an import path or a call's changed arguments differ, so that what they hold of the repository work board is held across the move.",
              "hash": "3e0ef49b8fa0"
            }
          },
          {
            "text": "A repository's tree is held the same on this board as on its own, over the three fixture repositories.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "The Test plan gives each case's values. The sets are the package's, as R-12 defines them. Each case is a sentence in the package's style. A moved module's test file moves with it, and its cases stay: only an import path or a call's changed arguments differ, so that what they hold of the repository work board is held across the move.",
              "hash": "3e0ef49b8fa0"
            }
          }
        ],
        "defense": "Every module is pure, so each is given data and compared with values written out. The moved tests keep their cases, so what they hold of the repository work board is held across the move.",
        "steps": [
          {
            "id": "S6.held",
            "what": "Write the kind's tests on the fixture boards, and move the helpers both kinds' files need to files they share.",
            "files": [
              "dashboards-js/test/gating/boards/org-work-board/kind.test.js",
              "dashboards-js/test/deterministic/boards/support.js",
              "dashboards-js/test/deterministic/boards/org-work-board/kind.test.js",
              "dashboards-js/test/nonfunctional/boards/support.js",
              "dashboards-js/test/nonfunctional/boards/org-work-board/kind.test.js",
              "dashboards-js/test/e2e/boards/org-work-board/kind.test.js"
            ],
            "check": "every test set passes",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S8.planted",
            "what": "See each new case fail once, for the reason it names, in a scratch copy.",
            "files": [],
            "check": "what was planted for each is recorded, and none of it is committed",
            "link": "plan.md#s8--the-checks"
          }
        ],
        "tests": [
          "component — a file for each new module, and new cases for the shared ones",
          "gating — the expected documents made of their data, and a repository's tree on both boards",
          "deterministic — the expected documents byte for byte, and keys that stay when a repository or an issue is added",
          "nonfunctional — damaged data and large boards",
          "e2e — the second fixture board drawn by the `preview` command"
        ],
        "risks": [
          "The nonfunctional set and the preview's tests take longer: more damaged data, three large boards and two more documents to draw.",
          "Node 22.12.0, Linux and Windows are shown by continuous integration, on the change's pull request."
        ],
        "source": "plan.md, The tests and Test plan",
        "link": "plan.md#the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "Each expected document was made again from its data and compared byte for byte: twice, from frozen data, and from data with its fields in reverse. After Quality Review 1, three more cases and further assertions reached six fallbacks no component case had reached, and two cases stood in other test files than planned. In a clean copy on Linux 895 of 896 tests passed and one was skipped, which only Windows runs, and each new case had been seen to fail on a planted fault.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "6e3c7d60f792"
            }
          },
          {
            "state": "as-planned",
            "text": "A gating test held the tree of each of the three fixture repositories to the one its own board draws, and named the one title that opens something else."
          }
        ],
        "changes": [
          {
            "what": "The case on no filing day, in `runs/flow.test.js`, asserts its words alone. That a board with no Row has no figure is held in `work-board/runs.test.js`.",
            "why": "The repository work board's `runs.js` leaves the figure out itself, so its own test file holds it, once.",
            "when": "Correction of Quality Review 1",
            "ref": "f68a562",
            "link": "final-implementation.md#d1-no-figure-for-a-board-with-no-row"
          },
          {
            "what": "The case on the file a board is made from stands in `work-board/kind.test.js`, unchanged, and not in `work-board/context.test.js`.",
            "why": "The repository work board's `kind.js` makes the footer now, and its `context.js` no longer does.",
            "when": "Correction of Quality Review 1",
            "ref": "f68a562",
            "link": "final-implementation.md#d2-the-file-a-board-is-made-from"
          },
          {
            "what": "Six fallbacks have a case or an assertion: data generated on no day, an entry with no name, a repository that makes no key, a commit cut inside a character, data with no source, and one week left out. The package went from 893 tests to 896.",
            "why": "Quality Review 1 found that no component case reached them.",
            "when": "Correction of Quality Review 1",
            "ref": "f68a562",
            "link": "final-implementation.md#measurements"
          }
        ]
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
        "summary": "The documents know one kind of board. The README describes the repository work board as the only one, and the CHANGELOG has no entry for this kind.",
        "evidence": [
          "`README.md:13`, `:27` and `:42` at 0932371 — one kind of board, in the status, the table of modules and the account of the registry",
          "`README.md:117` at 0932371 — the repository work board has a section of its own",
          "`CHANGELOG.md:44` at 0932371 — the last entry added under Unreleased is that kind's"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-documents-itself",
          "name": "The unit adds its part to the README and its entry to the CHANGELOG",
          "verdict": "accepted",
          "why": "Every unit of the design lands on its own with its documentation.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the board.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "`README.md`, three edits and a section:",
              "hash": "44c39595ca11"
            }
          },
          {
            "text": "The CHANGELOG gains the change's entry.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "`README.md`, three edits and a section:",
              "hash": "44c39595ca11"
            }
          },
          {
            "text": "The contract's README names two more forms of selection key, a repository's day and a repository's week.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "`README.md`, three edits and a section:",
              "hash": "44c39595ca11"
            }
          }
        ],
        "defense": "Documentation only, in words the plan gives. A reader finds the second kind in the README and where the shared code stands in the contributing guide; the records of #5, #6 and #8 take dated notes when the build is recorded.",
        "steps": [
          {
            "id": "S7.readme",
            "what": "Write the two kinds into the README's status, table and account of the registry, and add the section on the board.",
            "files": [
              "README.md"
            ],
            "check": "its example runs as written",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.changelog",
            "what": "Add the kind and its fixture boards under Unreleased.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S8: the scan of its wording finds nothing",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.guides",
            "what": "Say where shared code stands, and name the two forms of selection key.",
            "files": [
              "CONTRIBUTING.md",
              "contract/README.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.notes",
            "what": "Write the dated notes and closed marks in the records of #5, #6 and #8.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/8-js-work-board/consequences.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#s7--the-documents"
          }
        ],
        "tests": [],
        "risks": [
          "No test reads the README's example; it is run once as written."
        ],
        "source": "plan.md, The documents and Documentation impact",
        "link": "plan.md#the-documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The README gained the section \"The org work board\", whose example ran as written and printed the names of the three Tabs. Its status, its table of modules and its account of the registry named two kinds of board."
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG gained the entry under Unreleased: the new kind, its two fixture boards and the two forms of selection key."
          },
          {
            "state": "as-planned",
            "text": "The contract's README named both forms, `day:<owner>/<name>:<date>` and `week:<owner>/<name>:<YYYY>-W<ww>`."
          }
        ]
      }
    },
    {
      "id": "kotlin-code",
      "group": "Left for later",
      "name": "The same board in Kotlin",
      "system": "dashboards",
      "where": "`dashboards-core/`",
      "gap": {
        "kind": "missing",
        "summary": "The Kotlin library does not exist yet, so no Kotlin code makes this board. It is #19's, written to the expected document this unit commits.",
        "evidence": [
          "`../architecture.md` §11, unit 16 — equal to unit 6's expected document on both targets",
          "`../architecture.md` §3, A20 — that what one kind counts, orders, rounds and words comes out the same in both languages is still to be shown"
        ],
        "source": "`../architecture.md` §3, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "kotlin-later",
          "name": "The Kotlin code left to #19",
          "verdict": "accepted",
          "why": "The JavaScript code is written first, from the template; the Kotlin code is then written to what it gives.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The board's Kotlin is issue 19's, held to the two documents this change adds.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The same board in Kotlin. `kotlin-org-work-board` (#19) makes it later, from the same documents, and is held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the org work board from its data; nothing in the skill changes. · The template's Tab `Source`, which shows the board's data file as text: its form as elements is follow-up F7 of the architecture, for this board as for the repository work board. · The Ideas Panel. The template draws none. · Following the runs. Between two landings an application shows the board as its …",
              "hash": "85db402dec06"
            }
          }
        ],
        "defense": "Left for later: the Kotlin library does not exist yet. What #19 is held to is committed here, the two boards' data and their expected documents, with the rules they rest on.",
        "steps": [],
        "tests": [],
        "risks": [
          "No document of the contract shows which data is refused, so the two languages could differ there."
        ],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No Kotlin code was written. The two fixture boards and the two expected documents that #19's must equal stand in the contract.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Five siblings have landed, [#4][i4] to [#8][i8], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "63de9b782245"
            }
          }
        ]
      }
    },
    {
      "id": "html-board",
      "group": "Left for later",
      "name": "The HTML board's own renderer",
      "system": "dashboards-js-board-definitions",
      "gap": {
        "kind": "debt",
        "summary": "The HTML board keeps drawing from its template. Until its follow-ups land, what this board shows is written in the template and in this package, and nothing mechanical holds the two together.",
        "evidence": [
          "`../architecture.md` §8.1 — the template stays as it is until F3 and F4",
          "`../architecture.md` §12 — the template and the kinds' code are kept in step by a clause of the skill's rules and by nothing mechanical"
        ],
        "source": "`../architecture.md` §8.1, §12",
        "link": "../architecture.md#12-risks-at-the-systems-level"
      },
      "options": [
        {
          "id": "template-stays",
          "name": "The template left as it is, its renderer ported and not moved",
          "verdict": "accepted",
          "why": "Every board on the machine keeps working while the new form is proven.",
          "source": "`../architecture.md` §8.1",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "skill-moved-first",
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
            "text": "The skill's template goes on drawing the HTML board as it does today.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The same board in Kotlin. `kotlin-org-work-board` (#19) makes it later, from the same documents, and is held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the org work board from its data; nothing in the skill changes. · The template's Tab `Source`, which shows the board's data file as text: its form as elements is follow-up F7 of the architecture, for this board as for the repository work board. · The Ideas Panel. The template draws none. · Following the runs. Between two landings an application shows the board as its …",
              "hash": "85db402dec06"
            }
          }
        ],
        "defense": "Left for later: the HTML board is made from the kind's document with the design's follow-ups F2 to F4, once the data's rules stand in this repository.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then two copies of the words stand, and a change to the template does not reach this package."
        ],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The skill's template was not touched: it goes on drawing the HTML board from the same data file, and two copies of the words stand until the design's follow-ups F2 to F4.",
            "ref": "consequences.md#3-adoption",
            "excerpt": {
              "ref": "consequences.md#3-adoption",
              "heading": "3. Adoption",
              "paragraph": "The repository work board takes every part it shares with the new kind from `src/boards/runs/` and `src/boards/` in this change. No copy of a moved part stays in its folder, and none is made in the org work board's: a run, a Row, a Tile, a clock and a day are each drawn by one module for both boards. · `boardAction` of `src/boards/links.js`, which opens the board that a Row's address names, makes its key with the function the new `boardLink` uses, so a key is made in one place. The two functions stay apart: the one reads an address relative to the repository work board's page and falls back …",
              "hash": "a8029507f477"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "none": null,
    "summary": "The second kind of board is added to `dashboards-js`: `boardKinds`, exported already, finds a kind for an org work board's data where it found none. Ten modules of the first kind moved to a folder both kinds share, and the contract gained two fixture boards with their expected documents. Nothing is published, no version moves, and the exports, the dependencies and the contract's schemas did not change.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The issue board's units in JavaScript (#10 and #11)",
        "kind": "system",
        "system": "dashboards-js-board-definitions",
        "effect": "additive",
        "summary": "What any board uses stands in `src/boards/`, and what the boards of runs share in `src/boards/runs/`. A part of the second that they need moves up; it is neither imported from there nor copied.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The tooling (#12) and the first release (#13)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`elements` has a second kind to run, found in the same way. The release ships two kinds, the repository work board first.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Kotlin library's units (#15 to #19)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Two more documents are read and written alike, and #19's equals them element for element. What neither fixture board shows, such as the words for one week left out, no expected document holds. How the board follows the runs is settled with #17; nothing that binds #18 changes.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The applications (#22, #25, #26 and #29)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Titles open boards by their keys, which only an index of real boards can confirm. Panels in a Panel, a small canvas in each of many Panels and a Row with a Cell for each week are new to the contract's documents.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The dashboards skill",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its template stays as it is and keeps drawing the HTML board. Until F2 to F4 land, a change to that board has this kind as one more place to be made.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "The commands and the workflow do not change. A change to a shared module can alter five expected documents, which are then written anew and read on both boards.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository work board",
        "system": "dashboards-js-board-definitions",
        "need": "none",
        "summary": "It takes every part it shares from the new folder in this same change, and its expected documents keep every byte.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The dashboards skill",
        "system": null,
        "need": "optional",
        "summary": "Its guidance gains this package's kinds as one more place a change to a board is made. Nothing here waits for it.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "The kind `org-work-board` in `boardKinds`, for the schemas `org-work-board/1` and `org-work-board/2`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "dashboards-js-board-kinds",
        "summary": "`boardKindOfDocument(boardKinds, data)` finds it where it found none. The registry takes further kinds, and no new name is exported.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The document's keys, its words and its arrangement",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js-board-definitions",
        "summary": "A consumer draws the document and does not read the form of its keys.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "Two forms of selection key, a repository's day and a repository's week",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "contract",
        "summary": "`day:<owner>/<name>:<date>` and `week:<owner>/<name>:<YYYY>-W<ww>`, which the schema takes as it stands. A board may add a form.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The two fixture boards and their expected documents",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "What every later reader, in either language, is held to.",
        "link": "plan.md#public-surface"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "0932371",
        "merge": "2447dda",
        "from": "git"
      },
      "dumps": []
    },
    "changes": [
      {
        "entry": "downstream.2",
        "what": "One caption more that no expected document shows, for #19 to match: a single week left out between the first landing and the last has words of its own.",
        "why": "The plan's words name more than one week, and 521 weeks with a landing in all but one of them leave one out.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "Two known gaps recorded, each on both work boards and each with an issue: a repository named in another letter case counts as another repository (#49), and the caption under the figure of issues filed and landed can give a later day as the board's date (#50).",
        "why": "Both are what the HTML boards do too, so the kinds keep them until the issues settle them.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request, on Linux and on Windows at Node 22.12.0, passed before the merge.",
        "why": "The build had been measured only on Linux and on a later Node.",
        "when": "#9 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "what": "The follow-up on the state boards is met: they show the registry's second kind and the shared modules under `src/boards/runs/`.",
        "why": "They said that one kind is shipped until the Document step brought them up to the build.",
        "when": "#9 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ]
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
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-26",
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
        "state": "OPEN"
      },
      {
        "issue": 10,
        "title": "The issue and tracking boards in JavaScript: the board itself",
        "state": "OPEN"
      },
      {
        "issue": 11,
        "title": "The issue and tracking boards in JavaScript: the remaining Tabs",
        "state": "OPEN"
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
      "name": "How the board follows the runs between two landings",
      "note": "Settled with #17, then #19 and #22."
    },
    {
      "name": "This board's Source Tab as elements",
      "note": "The design's follow-up F7."
    },
    {
      "name": "One source for the words and rules of the template and of this kind",
      "note": "The design's follow-ups F2 to F4."
    },
    {
      "name": "The kind run on the organization's own data file",
      "note": "With #12, whose `elements` command makes the document of any data file. Until then it is not confirmed that the organization's file has the shapes this kind reads."
    },
    {
      "name": "The clause on this package's kinds in the skill's guidance",
      "note": "In the skill's repository."
    },
    {
      "name": "The data's schema name in the organization's document of boards' names",
      "note": "In the organization's rules repository: it still gives `org-work-board/1`."
    },
    {
      "name": "The other kinds of board, each with its fixture board",
      "note": "#10 and #11."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the eight stages, the shared parts, the reading of the data, every display, the two fixture boards and the test plan"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, what binds the later units, its follow-ups and its known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements, the read-through and the fault each new test case was seen to fail on; no departure from the plan"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The sizing was recorded at 2026-12-26 01:27:00 UTC: The run was sized at this reading of its own clock; the event was sent after the branch and the worktree were set up. It is recorded at 01:24:52 UTC; the run's start, the visits it bounds (interview, sizing) and #1's record of it move with it.",
        "when": "2026-12-26",
        "retime": {
          "event": "sized",
          "from": "2026-12-26T01:27:00Z",
          "to": "2026-12-26T01:24:52Z"
        }
      },
      {
        "what": "An implementation stage's report of 2026-12-26 04:37:59 UTC is reworded in the report that closed S1 and #1's mirror of it: The skipped test is the one of Windows' long path form; the comparison with SpartanUI ran and passed. The passage now reads \"one skipped, which only Windows runs\".",
        "when": "2026-12-26",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-26T04:37:59Z",
          "from": "sha256:64cd4f5ef355",
          "to": "sha256:a09ff49570b3"
        }
      },
      {
        "what": "An implementation stage's report of 2026-12-26 05:10:31 UTC is reworded in the report that closed S8 and #1's mirror of it: The skipped test is the one of Windows' long path form; the comparison with SpartanUI ran and passed. The passage now reads \"one skipped, which only Windows runs\".",
        "when": "2026-12-26",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-26T05:10:31Z",
          "from": "sha256:6526a0286d81",
          "to": "sha256:a09ff49570b3"
        }
      },
      {
        "what": "The as-built statement of \"The tests of the kind\" said that the one skipped test wanted a SpartanUI checkout. The skipped test is the one of Windows' long path form, and the comparison with SpartanUI ran and passed, so the statement now reads \"one was skipped, which only Windows runs\".",
        "when": "2026-12-26"
      }
    ],
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the landings of #5, #6 and #8 leave this unit, written at the start of this unit's run. Where the design weighs no alternative, a Row holds the one option it settles."
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html",
    "7": "../7-js-preview/dashboard.html",
    "8": "../8-js-work-board/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards-js-board-definitions": "../../../dashboards/dashboards-js-board-definitions/index.html",
      "dashboards-js-board-kinds": "../../../dashboards/dashboards-js-board-kinds/index.html",
      "dashboards": "../../../dashboards/index.html"
    }
  }
}
);
