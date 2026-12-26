/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 8,
  "slug": "8-js-work-board",
  "folder": "docs/plans/1-contract-and-dashboards-js/8-js-work-board",
  "kind": "issue",
  "title": "The repository work board's JavaScript definition",
  "issueTitle": "The repository work board's JavaScript definition",
  "function": "The repository work board becomes the first kind of board `dashboards-js` can make: its data, `board.json`, is read, checked and turned into a `board-elements/1` document. The skill's two work-board fixtures join the contract with the document each must give, which the Kotlin library is held to later. It is unit 5 of #1 and lands after #6.",
  "status": "built",
  "sized": "2026-12-25T18:49:35Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-8-js-work-board",
  "baseline": {
    "ref": "main",
    "sha": "ac64cde6c5c853f975bf7a65812061c4288f8a30",
    "date": "2026-12-25"
  },
  "asBuilt": {
    "sha": "093237188bb73cf4c6864a5298682afb150df94f",
    "merge": "093237188bb73cf4c6864a5298682afb150df94f",
    "pr": 48,
    "date": "2026-12-26",
    "at": "2026-12-26T00:59:53Z",
    "footprint": {
      "computed": {
        "base": "ac64cde",
        "merge": "0932371",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 109,
        "add": 87166,
        "del": 6290,
        "byKind": {
          "code": {
            "files": 72,
            "add": 48761,
            "del": 30
          },
          "documents": {
            "files": 12,
            "add": 2722,
            "del": 38
          },
          "boards": {
            "files": 25,
            "add": 35683,
            "del": 6222
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 33,
          "add": 38336,
          "del": 6232,
          "kinds": {
            "documents": 2663,
            "boards": 41905
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 32776,
              "del": 5977,
              "kinds": {
                "documents": 2661,
                "boards": 36092
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 16,
                  "add": 31821,
                  "del": 5821,
                  "kinds": {
                    "documents": 2661,
                    "boards": 34981
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/",
                      "files": 6,
                      "add": 20650,
                      "del": 0,
                      "kinds": {
                        "documents": 2633,
                        "boards": 18017
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/",
                      "files": 4,
                      "add": 3965,
                      "del": 1072,
                      "kinds": {
                        "documents": 18,
                        "boards": 5019
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/5-contract/",
                      "files": 1,
                      "add": 2,
                      "del": 2,
                      "kinds": {
                        "documents": 4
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
              "add": 5559,
              "del": 254,
              "kinds": {
                "boards": 5813
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-board-definitions/",
                  "files": 4,
                  "add": 5045,
                  "del": 0,
                  "kinds": {
                    "boards": 5045
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 4,
                  "add": 164,
                  "del": 108,
                  "kinds": {
                    "boards": 272
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "contract/",
          "files": 8,
          "add": 36457,
          "del": 10,
          "kinds": {
            "code": 36449,
            "documents": 18
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 7,
              "add": 36448,
              "del": 1,
              "kinds": {
                "code": 36449
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/expected/",
                  "files": 3,
                  "add": 33486,
                  "del": 0,
                  "kinds": {
                    "code": 33486
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/expected/example-owner/",
                      "files": 2,
                      "add": 16923,
                      "del": 0,
                      "kinds": {
                        "code": 16923
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/expected/other-owner/",
                      "files": 1,
                      "add": 16563,
                      "del": 0,
                      "kinds": {
                        "code": 16563
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/boards/",
                  "files": 4,
                  "add": 2962,
                  "del": 1,
                  "kinds": {
                    "code": 2963
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/boards/example-owner/",
                      "files": 2,
                      "add": 1905,
                      "del": 0,
                      "kinds": {
                        "code": 1905
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/boards/other-owner/",
                      "files": 1,
                      "add": 999,
                      "del": 0,
                      "kinds": {
                        "code": 999
                      },
                      "system": "contract"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 65,
          "add": 12313,
          "del": 29,
          "kinds": {
            "code": 12342
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "dashboards-js/src/",
              "files": 24,
              "add": 6501,
              "del": 6,
              "kinds": {
                "code": 6507
              },
              "system": null,
              "systems": 3,
              "children": [
                {
                  "path": "dashboards-js/src/boards/",
                  "files": 22,
                  "add": 6493,
                  "del": 0,
                  "kinds": {
                    "code": 6493
                  },
                  "system": "dashboards-js-board-definitions",
                  "children": [
                    {
                      "path": "dashboards-js/src/boards/work-board/",
                      "files": 15,
                      "add": 5225,
                      "del": 0,
                      "kinds": {
                        "code": 5225
                      },
                      "system": "dashboards-js-board-definitions"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/src/kinds/",
                  "files": 1,
                  "add": 5,
                  "del": 4,
                  "kinds": {
                    "code": 9
                  },
                  "system": "dashboards-js-board-kinds"
                }
              ]
            },
            {
              "path": "dashboards-js/test/",
              "files": 41,
              "add": 5812,
              "del": 23,
              "kinds": {
                "code": 5835
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 23,
                  "add": 4642,
                  "del": 2,
                  "kinds": {
                    "code": 4644
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/boards/",
                      "files": 22,
                      "add": 4639,
                      "del": 0,
                      "kinds": {
                        "code": 4639
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/component/kinds/",
                      "files": 1,
                      "add": 3,
                      "del": 2,
                      "kinds": {
                        "code": 5
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 8,
                  "add": 680,
                  "del": 0,
                  "kinds": {
                    "code": 680
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/boards/",
                      "files": 8,
                      "add": 680,
                      "del": 0,
                      "kinds": {
                        "code": 680
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 8,
                  "add": 241,
                  "del": 21,
                  "kinds": {
                    "code": 262
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/boards/",
                      "files": 3,
                      "add": 192,
                      "del": 0,
                      "kinds": {
                        "code": 192
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/contract/",
                      "files": 1,
                      "add": 22,
                      "del": 0,
                      "kinds": {
                        "code": 22
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/preview/",
                      "files": 1,
                      "add": 10,
                      "del": 5,
                      "kinds": {
                        "code": 15
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/elements/",
                      "files": 1,
                      "add": 6,
                      "del": 7,
                      "kinds": {
                        "code": 13
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 1,
                  "add": 211,
                  "del": 0,
                  "kinds": {
                    "code": 211
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/nonfunctional/boards/",
                      "files": 1,
                      "add": 211,
                      "del": 0,
                      "kinds": {
                        "code": 211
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
                    "code": 38
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/e2e/boards/",
                      "files": 1,
                      "add": 38,
                      "del": 0,
                      "kinds": {
                        "code": 38
                      },
                      "system": "dashboards-js"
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
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/board.json",
          "add": 16563,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-repo/docs/plans/board.json",
          "add": 9916,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/dashboard.html",
          "add": 9812,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-app/docs/plans/board.json",
          "add": 7007,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.js",
          "add": 4104,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.json",
          "add": 4101,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 2411,
          "del": 1586,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 2395,
          "del": 1579,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 2395,
          "del": 1579,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/index.html",
          "add": 3709,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/plan.md",
          "add": 2185,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/dashboard.html",
          "add": 1317,
          "del": 356,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.js",
          "add": 1317,
          "del": 356,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.json",
          "add": 1317,
          "del": 356,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/content.json",
          "add": 1212,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-repo/docs/plans/board.json",
          "add": 1085,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/other-owner/!.example-boards/docs/plans/board.json",
          "add": 999,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-app/docs/plans/board.json",
          "add": 820,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/read.test.js",
          "add": 727,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/work-board/row.js",
          "add": 542,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/waits.js",
          "add": 503,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/read.js",
          "add": 486,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/forest.js",
          "add": 462,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/flow.js",
          "add": 427,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/states.js",
          "add": 423,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/clock.js",
          "add": 402,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/inspector.js",
          "add": 402,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "docs/plans/index.html",
          "add": 333,
          "del": 62,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/inspector.test.js",
          "add": 372,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/work-board/record.js",
          "add": 362,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "docs/plans/board.js",
          "add": 311,
          "del": 47,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 311,
          "del": 47,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/row.test.js",
          "add": 344,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/flow.test.js",
          "add": 312,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/work-board/runs.js",
          "add": 307,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/forest.test.js",
          "add": 295,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/reading.js",
          "add": 286,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/parts.js",
          "add": 264,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/clock.test.js",
          "add": 256,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/record.test.js",
          "add": 255,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 175,
          "del": 73,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
          "add": 246,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/consequences.md",
          "add": 236,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/waits.test.js",
          "add": 235,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/boards/work-board/states.test.js",
          "add": 226,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/work-board/context.js",
          "add": 225,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/work-board/types.js",
          "add": 225,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/calendar.js",
          "add": 212,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/final-implementation.md",
          "add": 212,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/nonfunctional/boards/work-board/kind.test.js",
          "add": 211,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        }
      ],
      "rest": {
        "files": 59,
        "add": 3916,
        "del": 249
      }
    }
  },
  "systems": [
    {
      "slug": "dashboards-js",
      "name": "dashboards-js",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": null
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
    "step": "landed",
    "since": "2026-12-26T00:59:54Z",
    "updated": "2026-12-26T00:59:54Z",
    "detail": "Landed in PR #48.",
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
        "text": "Should this unit also add a third, made-up fixture board for the cases the two copied fixtures never show?",
        "options": [
          "Add one small made-up fixture board with its expected document",
          "Only the two copies, the other cases tested inside the JavaScript tests",
          "Put those cases into the two copies"
        ],
        "answer": "Yes: one small made-up fixture board is added with its expected document, for the cases the two copied fixtures never show.",
        "asked": "2026-12-25T19:05:49Z",
        "answered": "2026-12-25T19:08:08Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "S1",
        "name": "Shared parts",
        "state": "done",
        "rows": [
          "names-ported",
          "board-made"
        ],
        "brief": "What every board's code shares: the reading of data, days, words, names, links, prose and the elements every display repeats",
        "kind": "work",
        "steps": [
          {
            "id": "reading",
            "name": "Checked reading",
            "state": "done",
            "finished": "2026-12-25T21:37:57Z"
          },
          {
            "id": "calendar",
            "name": "Days and times",
            "state": "done",
            "finished": "2026-12-25T21:37:57Z"
          },
          {
            "id": "words",
            "name": "Words and names",
            "state": "done",
            "finished": "2026-12-25T21:37:57Z"
          },
          {
            "id": "links",
            "name": "Links and prose",
            "state": "done",
            "finished": "2026-12-25T21:37:57Z"
          },
          {
            "id": "parts",
            "name": "Shared elements",
            "state": "done",
            "finished": "2026-12-25T21:37:57Z"
          }
        ],
        "ref": "plan.md#s1--shared-parts",
        "started": "2026-12-25T21:29:04Z",
        "finished": "2026-12-25T21:38:14Z",
        "report": "The reading of a data document's fields, days and times by whole-number arithmetic, the words and names, the links and sentences, and the elements every display repeats stand in src/boards/, each with its component tests; the calendar is also held over every day of 400 years. 42 cases pass, and the type check passes."
      },
      {
        "id": "S2",
        "name": "The data read",
        "state": "done",
        "rows": [
          "data-read",
          "names-ported"
        ],
        "brief": "A repository work board's data checked into a model, and the state words and the issue tree derived from it",
        "kind": "work",
        "steps": [
          {
            "id": "read",
            "name": "The data read",
            "state": "done",
            "finished": "2026-12-25T21:43:26Z"
          },
          {
            "id": "states",
            "name": "The states",
            "state": "done",
            "finished": "2026-12-25T21:43:26Z"
          },
          {
            "id": "forest",
            "name": "The issue tree",
            "state": "done",
            "finished": "2026-12-25T21:43:26Z"
          }
        ],
        "ref": "plan.md#s2--the-data-read",
        "started": "2026-12-25T21:38:14Z",
        "finished": "2026-12-25T21:43:39Z",
        "report": "A repository work board's data is read and checked into a model, every fault gathered in the order of the document; the state words, glyphs and tones and the issue tree are derived from it. 31 component cases pass, and the type check passes."
      },
      {
        "id": "S3",
        "name": "The first Tab",
        "state": "done",
        "rows": [
          "board-made"
        ],
        "brief": "The header, the Tiles, the tree of runs with its Rows, and the cumulative flow",
        "kind": "work",
        "steps": [
          {
            "id": "header",
            "name": "Header and Tiles",
            "state": "done",
            "finished": "2026-12-25T21:48:25Z"
          },
          {
            "id": "rows",
            "name": "Rows",
            "state": "done",
            "finished": "2026-12-25T21:48:25Z"
          },
          {
            "id": "runs",
            "name": "The tree and its Legends",
            "state": "done",
            "finished": "2026-12-25T21:49:58Z"
          },
          {
            "id": "flow",
            "name": "The flow",
            "state": "done",
            "finished": "2026-12-25T21:49:58Z"
          }
        ],
        "ref": "plan.md#s3--the-first-tab",
        "started": "2026-12-25T21:43:39Z",
        "finished": "2026-12-25T21:49:58Z",
        "report": "The first Tab stands: the header with its facts and six Tiles, the tree of runs with each issue's Row and its six Cells, its Legends, and the cumulative flow drawn in whole numbers. 36 component cases pass, and the type check passes."
      },
      {
        "id": "S4",
        "name": "The other displays",
        "state": "done",
        "rows": [
          "board-made"
        ],
        "brief": "The landed runs, the runs on one clock, what waits on an issue, the Context and the inspector",
        "kind": "work",
        "steps": [
          {
            "id": "record",
            "name": "The landed runs",
            "state": "done",
            "finished": "2026-12-25T21:58:11Z"
          },
          {
            "id": "clock",
            "name": "The clock",
            "state": "done",
            "finished": "2026-12-25T21:58:11Z"
          },
          {
            "id": "waits",
            "name": "Blocking",
            "state": "done",
            "finished": "2026-12-25T21:58:11Z"
          },
          {
            "id": "context",
            "name": "Context and footer",
            "state": "done",
            "finished": "2026-12-25T21:58:11Z"
          },
          {
            "id": "inspector",
            "name": "The inspector",
            "state": "done",
            "finished": "2026-12-25T21:58:11Z"
          }
        ],
        "ref": "plan.md#s4--the-other-displays",
        "started": "2026-12-25T21:49:58Z",
        "finished": "2026-12-25T21:58:28Z",
        "report": "The landed runs side by side on both scales, the runs on one clock in its windows, what waits on an issue with its tracks and loops, the Context with its three Cards, the footer and the systems' Legend, and the inspector's entries stand, each held by its component tests. 50 component cases pass, and the type check passes."
      },
      {
        "id": "S5",
        "name": "The kind",
        "state": "done",
        "rows": [
          "kind-registered"
        ],
        "brief": "The kind of board made from the parts, registered, and held pure",
        "kind": "work",
        "steps": [
          {
            "id": "kind",
            "name": "The kind",
            "state": "done",
            "finished": "2026-12-25T21:59:17Z"
          },
          {
            "id": "registry",
            "name": "Registered",
            "state": "done",
            "finished": "2026-12-25T21:59:17Z"
          },
          {
            "id": "guard",
            "name": "The pure folder",
            "state": "done",
            "finished": "2026-12-25T21:59:17Z"
          }
        ],
        "ref": "plan.md#s5--the-kind",
        "started": "2026-12-25T21:58:28Z",
        "finished": "2026-12-25T21:59:17Z",
        "report": "The kind makes the tree of a board's data with its header, up to three Tabs, its inspector, its Legend and its footer, or gives the data's faults; the registry the package ships holds it, and the guard on pure code covers its folder. The component and gating sets and the type check pass."
      },
      {
        "id": "S6",
        "name": "The fixture boards",
        "state": "done",
        "rows": [
          "fixture-boards",
          "tests"
        ],
        "brief": "Three fixture boards, their index and their expected documents, read through in the preview",
        "kind": "work",
        "steps": [
          {
            "id": "boards",
            "name": "The data",
            "state": "done",
            "finished": "2026-12-25T22:02:12Z"
          },
          {
            "id": "expected",
            "name": "The expected documents",
            "state": "done",
            "finished": "2026-12-25T22:02:12Z"
          },
          {
            "id": "reading",
            "name": "Read through",
            "state": "done",
            "finished": "2026-12-25T22:18:45Z"
          },
          {
            "id": "held",
            "name": "Held by the tests",
            "state": "done",
            "finished": "2026-12-25T22:03:48Z"
          },
          {
            "id": "preview",
            "name": "Drawn by the preview's tests",
            "state": "done",
            "finished": "2026-12-25T22:03:48Z"
          }
        ],
        "ref": "plan.md#s6--the-fixture-boards",
        "started": "2026-12-25T21:59:17Z",
        "finished": "2026-12-25T22:03:48Z",
        "report": "Three fixture boards stand in the contract with their index and their expected documents, written twice with the same bytes, and the contract's, the entry point's and the preview's tests read them. The expected documents were read through as text against their data and the plan's list of what they must show; reading them drawn, in a browser and beside the HTML boards, is still to be done. The whole test run and the type check pass."
      },
      {
        "id": "S7",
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
            "finished": "2026-12-25T22:04:48Z"
          },
          {
            "id": "changelog",
            "name": "The CHANGELOG",
            "state": "done",
            "finished": "2026-12-25T22:04:48Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-25T22:04:48Z"
          },
          {
            "id": "contract",
            "name": "The contract's README",
            "state": "done",
            "finished": "2026-12-25T22:04:48Z"
          },
          {
            "id": "notes",
            "name": "Notes in the earlier documents",
            "state": "done",
            "finished": "2026-12-25T22:05:12Z"
          }
        ],
        "ref": "plan.md#s7--the-documents",
        "started": "2026-12-25T22:03:48Z",
        "finished": "2026-12-25T22:05:12Z",
        "report": "The README, the changelog, the contributing guide and the contract's README describe the first kind of board and its fixture boards, and the README's example runs as written. The design and three earlier records carry their dated notes. One closing mark, on the first expected document read through in the preview, waits for that reading in a browser. The record of the build is begun, with its departures from the plan."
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
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "planted",
            "name": "Each case seen failing once",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "copies",
            "name": "The copies compared",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "boards",
            "name": "The boards at hand",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "measures",
            "name": "Sizes and times",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "diff",
            "name": "What must not change",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          },
          {
            "id": "links",
            "name": "Scans and links",
            "state": "done",
            "finished": "2026-12-25T22:14:41Z"
          }
        ],
        "ref": "plan.md#s8--the-checks",
        "started": "2026-12-25T22:05:12Z",
        "finished": "2026-12-25T22:15:12Z",
        "report": "From a clean copy every test set and the type check pass: 703 tests, one skipped for want of a checkout beside the copy. Each new or changed case was seen failing on a planted fault. The two copied boards differ from their originals in the mapped strings alone. All 16 work boards at hand make valid trees. Nothing that was to stay unchanged changed, and the wording scan, the links and the anchors are clean. The drawn pages of the three expected documents are still to be read in a browser.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-25T23:37:47Z"
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-26T00:59:54Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T18:49:35Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T18:49:35Z",
          "ended": "2026-12-25T19:05:49Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T18:49:35Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Should this unit also add a third, made-up fixture board for the cases the two copied fixtures never show?",
              "options": [
                "Add one small made-up fixture board with its expected document",
                "Only the two copies, the other cases tested inside the JavaScript tests",
                "Put those cases into the two copies"
              ],
              "answer": "Yes: one small made-up fixture board is added with its expected document, for the cases the two copied fixtures never show.",
              "asked": "2026-12-25T19:05:49Z",
              "answered": "2026-12-25T19:08:08Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T19:08:08Z",
          "ended": "2026-12-25T19:08:45Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T19:08:08Z"
          },
          "detail": "A third, made-up fixture board is added for the cases the two copied fixtures never show.",
          "interview": [
            {
              "text": "Should this unit also add a third, made-up fixture board for the cases the two copied fixtures never show?",
              "options": [
                "Add one small made-up fixture board with its expected document",
                "Only the two copies, the other cases tested inside the JavaScript tests",
                "Put those cases into the two copies"
              ],
              "answer": "Yes: one small made-up fixture board is added with its expected document, for the cases the two copied fixtures never show.",
              "asked": "2026-12-25T19:05:49Z",
              "answered": "2026-12-25T19:08:08Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T19:08:45Z",
          "ended": "2026-12-25T21:26:58Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T21:25:55Z"
          },
          "detail": "consequences.md records what the change does around it: nothing published, two landed tests corrected, what each later unit takes from it, eight follow-ups, among them the processor of the measuring machine, which now and then gives wrong values, and nine known gaps.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-25T19:08:45Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-25T19:08:45Z",
                "finished": "2026-12-25T19:54:49Z",
                "report": "The unit's part of the design holds against the code as it stands: no scope, seam or tier changes, and two landed tests that would pass over the expected documents are to be fixed with it."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T19:54:49Z",
                "finished": "2026-12-25T20:18:40Z",
                "report": "The plan is drafted in full: how board.json is read and checked, every display of the board as elements with its keys and words, three fixture boards with their expected documents, the tests by set, the documents and eight stages."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T20:18:40Z",
                "finished": "2026-12-25T21:02:47Z",
                "report": "The check left nothing to fix and the plan is accepted: its citations, the third fixture board's figures, the reading of odd data, the test cases and the seams are corrected against the code, and a made-up tree of every shape it uses is drawn by the preview as it stands.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T21:02:47Z",
                "finished": "2026-12-25T21:25:55Z",
                "report": "consequences.md records what the change does around it: nothing published, two landed tests corrected, what each later unit takes from it, eight follow-ups, among them the processor of the measuring machine, which now and then gives wrong values, and nine known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-25T21:25:55Z",
                "finished": "2026-12-25T21:26:58Z",
                "report": "The plan for the repository work board's JavaScript definition is written, checked and accepted, with no question left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T21:26:58Z",
          "ended": "2026-12-25T21:29:04Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T21:26:58Z"
          },
          "detail": "The plan for the repository work board's JavaScript definition is written, checked and accepted, with no question left open.",
          "branch": "feat/issue-8-js-work-board"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T21:29:04Z",
          "ended": "2026-12-25T22:12:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T22:15:12Z",
            "note": "S8 reported done; Quality Review next"
          },
          "detail": "From a clean copy every test set and the type check pass: 703 tests, one skipped for want of a checkout beside the copy. Each new or changed case was seen failing on a planted fault. The two copied boards differ from their originals in the mapped strings alone. All 16 work boards at hand make valid trees. Nothing that was to stay unchanged changed, and the wording scan, the links and the anchors are clean. The drawn pages of the three expected documents are still to be read in a browser.",
          "stages": [
            {
              "id": "S1",
              "name": "Shared parts",
              "state": "done",
              "rows": [
                "names-ported",
                "board-made"
              ],
              "brief": "What every board's code shares: the reading of data, days, words, names, links, prose and the elements every display repeats",
              "kind": "work",
              "steps": [
                {
                  "id": "reading",
                  "name": "Checked reading",
                  "state": "done",
                  "finished": "2026-12-25T21:37:57Z"
                },
                {
                  "id": "calendar",
                  "name": "Days and times",
                  "state": "done",
                  "finished": "2026-12-25T21:37:57Z"
                },
                {
                  "id": "words",
                  "name": "Words and names",
                  "state": "done",
                  "finished": "2026-12-25T21:37:57Z"
                },
                {
                  "id": "links",
                  "name": "Links and prose",
                  "state": "done",
                  "finished": "2026-12-25T21:37:57Z"
                },
                {
                  "id": "parts",
                  "name": "Shared elements",
                  "state": "done",
                  "finished": "2026-12-25T21:37:57Z"
                }
              ],
              "ref": "plan.md#s1--shared-parts",
              "started": "2026-12-25T21:29:04Z",
              "finished": "2026-12-25T21:38:14Z",
              "report": "The reading of a data document's fields, days and times by whole-number arithmetic, the words and names, the links and sentences, and the elements every display repeats stand in src/boards/, each with its component tests; the calendar is also held over every day of 400 years. 42 cases pass, and the type check passes."
            },
            {
              "id": "S2",
              "name": "The data read",
              "state": "done",
              "rows": [
                "data-read",
                "names-ported"
              ],
              "brief": "A repository work board's data checked into a model, and the state words and the issue tree derived from it",
              "kind": "work",
              "steps": [
                {
                  "id": "read",
                  "name": "The data read",
                  "state": "done",
                  "finished": "2026-12-25T21:43:26Z"
                },
                {
                  "id": "states",
                  "name": "The states",
                  "state": "done",
                  "finished": "2026-12-25T21:43:26Z"
                },
                {
                  "id": "forest",
                  "name": "The issue tree",
                  "state": "done",
                  "finished": "2026-12-25T21:43:26Z"
                }
              ],
              "ref": "plan.md#s2--the-data-read",
              "started": "2026-12-25T21:38:14Z",
              "finished": "2026-12-25T21:43:39Z",
              "report": "A repository work board's data is read and checked into a model, every fault gathered in the order of the document; the state words, glyphs and tones and the issue tree are derived from it. 31 component cases pass, and the type check passes."
            },
            {
              "id": "S3",
              "name": "The first Tab",
              "state": "done",
              "rows": [
                "board-made"
              ],
              "brief": "The header, the Tiles, the tree of runs with its Rows, and the cumulative flow",
              "kind": "work",
              "steps": [
                {
                  "id": "header",
                  "name": "Header and Tiles",
                  "state": "done",
                  "finished": "2026-12-25T21:48:25Z"
                },
                {
                  "id": "rows",
                  "name": "Rows",
                  "state": "done",
                  "finished": "2026-12-25T21:48:25Z"
                },
                {
                  "id": "runs",
                  "name": "The tree and its Legends",
                  "state": "done",
                  "finished": "2026-12-25T21:49:58Z"
                },
                {
                  "id": "flow",
                  "name": "The flow",
                  "state": "done",
                  "finished": "2026-12-25T21:49:58Z"
                }
              ],
              "ref": "plan.md#s3--the-first-tab",
              "started": "2026-12-25T21:43:39Z",
              "finished": "2026-12-25T21:49:58Z",
              "report": "The first Tab stands: the header with its facts and six Tiles, the tree of runs with each issue's Row and its six Cells, its Legends, and the cumulative flow drawn in whole numbers. 36 component cases pass, and the type check passes."
            },
            {
              "id": "S4",
              "name": "The other displays",
              "state": "done",
              "rows": [
                "board-made"
              ],
              "brief": "The landed runs, the runs on one clock, what waits on an issue, the Context and the inspector",
              "kind": "work",
              "steps": [
                {
                  "id": "record",
                  "name": "The landed runs",
                  "state": "done",
                  "finished": "2026-12-25T21:58:11Z"
                },
                {
                  "id": "clock",
                  "name": "The clock",
                  "state": "done",
                  "finished": "2026-12-25T21:58:11Z"
                },
                {
                  "id": "waits",
                  "name": "Blocking",
                  "state": "done",
                  "finished": "2026-12-25T21:58:11Z"
                },
                {
                  "id": "context",
                  "name": "Context and footer",
                  "state": "done",
                  "finished": "2026-12-25T21:58:11Z"
                },
                {
                  "id": "inspector",
                  "name": "The inspector",
                  "state": "done",
                  "finished": "2026-12-25T21:58:11Z"
                }
              ],
              "ref": "plan.md#s4--the-other-displays",
              "started": "2026-12-25T21:49:58Z",
              "finished": "2026-12-25T21:58:28Z",
              "report": "The landed runs side by side on both scales, the runs on one clock in its windows, what waits on an issue with its tracks and loops, the Context with its three Cards, the footer and the systems' Legend, and the inspector's entries stand, each held by its component tests. 50 component cases pass, and the type check passes."
            },
            {
              "id": "S5",
              "name": "The kind",
              "state": "done",
              "rows": [
                "kind-registered"
              ],
              "brief": "The kind of board made from the parts, registered, and held pure",
              "kind": "work",
              "steps": [
                {
                  "id": "kind",
                  "name": "The kind",
                  "state": "done",
                  "finished": "2026-12-25T21:59:17Z"
                },
                {
                  "id": "registry",
                  "name": "Registered",
                  "state": "done",
                  "finished": "2026-12-25T21:59:17Z"
                },
                {
                  "id": "guard",
                  "name": "The pure folder",
                  "state": "done",
                  "finished": "2026-12-25T21:59:17Z"
                }
              ],
              "ref": "plan.md#s5--the-kind",
              "started": "2026-12-25T21:58:28Z",
              "finished": "2026-12-25T21:59:17Z",
              "report": "The kind makes the tree of a board's data with its header, up to three Tabs, its inspector, its Legend and its footer, or gives the data's faults; the registry the package ships holds it, and the guard on pure code covers its folder. The component and gating sets and the type check pass."
            },
            {
              "id": "S6",
              "name": "The fixture boards",
              "state": "done",
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "brief": "Three fixture boards, their index and their expected documents, read through in the preview",
              "kind": "work",
              "steps": [
                {
                  "id": "boards",
                  "name": "The data",
                  "state": "done",
                  "finished": "2026-12-25T22:02:12Z"
                },
                {
                  "id": "expected",
                  "name": "The expected documents",
                  "state": "done",
                  "finished": "2026-12-25T22:02:12Z"
                },
                {
                  "id": "reading",
                  "name": "Read through"
                },
                {
                  "id": "held",
                  "name": "Held by the tests",
                  "state": "done",
                  "finished": "2026-12-25T22:03:48Z"
                },
                {
                  "id": "preview",
                  "name": "Drawn by the preview's tests",
                  "state": "done",
                  "finished": "2026-12-25T22:03:48Z"
                }
              ],
              "ref": "plan.md#s6--the-fixture-boards",
              "started": "2026-12-25T21:59:17Z",
              "finished": "2026-12-25T22:03:48Z",
              "report": "Three fixture boards stand in the contract with their index and their expected documents, written twice with the same bytes, and the contract's, the entry point's and the preview's tests read them. The expected documents were read through as text against their data and the plan's list of what they must show; reading them drawn, in a browser and beside the HTML boards, is still to be done. The whole test run and the type check pass."
            },
            {
              "id": "S7",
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
                  "finished": "2026-12-25T22:04:48Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-25T22:04:48Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-25T22:04:48Z"
                },
                {
                  "id": "contract",
                  "name": "The contract's README",
                  "state": "done",
                  "finished": "2026-12-25T22:04:48Z"
                },
                {
                  "id": "notes",
                  "name": "Notes in the earlier documents"
                }
              ],
              "ref": "plan.md#s7--the-documents",
              "started": "2026-12-25T22:03:48Z",
              "finished": "2026-12-25T22:05:12Z",
              "report": "The README, the changelog, the contributing guide and the contract's README describe the first kind of board and its fixture boards, and the README's example runs as written. The design and three earlier records carry their dated notes. One closing mark, on the first expected document read through in the preview, waits for that reading in a browser. The record of the build is begun, with its departures from the plan."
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
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "copies",
                  "name": "The copies compared",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "boards",
                  "name": "The boards at hand",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "measures",
                  "name": "Sizes and times",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "diff",
                  "name": "What must not change",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                },
                {
                  "id": "links",
                  "name": "Scans and links",
                  "state": "done",
                  "finished": "2026-12-25T22:14:41Z"
                }
              ],
              "ref": "plan.md#s8--the-checks",
              "started": "2026-12-25T22:05:12Z",
              "finished": "2026-12-25T22:15:12Z",
              "report": "From a clean copy every test set and the type check pass: 703 tests, one skipped for want of a checkout beside the copy. Each new or changed case was seen failing on a planted fault. The two copied boards differ from their originals in the mapped strings alone. All 16 work boards at hand make valid trees. Nothing that was to stay unchanged changed, and the wording scan, the links and the anchors are clean. The drawn pages of the three expected documents are still to be read in a browser.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-25T22:12:00Z",
          "ended": "2026-12-25T22:27:09Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "step-complete",
            "at": "2026-12-25T22:18:45Z"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T22:27:09Z",
              "findings": {
                "test": 12,
                "code": 3
              },
              "severity": {
                "minor": 0,
                "other": 15
              },
              "route": "remediation",
              "note": "Changes requested, with twelve findings in the tests and three in the code. All were fixed; the package then had 728 tests, up from 703, and every one passed."
            }
          ]
        },
        {
          "since": "2026-12-25T22:38:10Z",
          "ended": "2026-12-25T22:50:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T22:38:10Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T22:50:40Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "remediation",
              "note": "Changes requested, with four findings in the tests and one in the code, one of the five minor. All were fixed; the package then had 739 tests, up from 728, and every one passed."
            }
          ]
        },
        {
          "since": "2026-12-25T22:57:46Z",
          "ended": "2026-12-25T23:29:25Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T22:57:46Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T23:29:25Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "severity": {
                "minor": 0,
                "other": 7
              },
              "note": "Changes requested, with five findings in the tests and two in the code, small faults in the text of a title. All seven were fixed, with one more gap of the same kind, and each fix in the code had a test seen failing before it. The package then had 745 tests, and every one passed. No review has read the build since these fixes."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-25T22:27:09Z",
          "ended": "2026-12-25T22:38:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T22:37:51Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Correction: Quality Review 2.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "finished": "2026-12-25T22:37:51Z"
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-25T22:37:51Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T22:27:09Z",
              "findings": {
                "test": 12,
                "code": 3
              },
              "severity": {
                "minor": 0,
                "other": 15
              },
              "route": "remediation",
              "note": "Changes requested, with twelve findings in the tests and three in the code. All were fixed; the package then had 728 tests, up from 703, and every one passed."
            }
          ]
        },
        {
          "since": "2026-12-25T22:50:40Z",
          "ended": "2026-12-25T22:57:46Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T22:57:34Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "Correction of Quality Review 2: Quality Review 3.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-25T22:57:34Z"
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-25T22:57:34Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T22:50:40Z",
              "findings": {
                "test": 4,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "remediation",
              "note": "Changes requested, with four findings in the tests and one in the code, one of the five minor. All were fixed; the package then had 739 tests, up from 728, and every one passed."
            }
          ]
        },
        {
          "since": "2026-12-25T23:29:25Z",
          "ended": "2026-12-25T23:29:56Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T23:29:25Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "Quality Review 3: changes requested, 7 findings (7 other; 5 test, 2 code).",
          "remediation": {
            "pass": 3
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T23:29:25Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "severity": {
                "minor": 0,
                "other": 7
              },
              "note": "Changes requested, with five findings in the tests and two in the code, small faults in the text of a title. All seven were fixed, with one more gap of the same kind, and each fix in the code had a test seen failing before it. The package then had 745 tests, and every one passed. No review has read the build since these fixes."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "What should happen after the third quality review asked for changes?",
              "options": [
                "One more round of fixes and one more review",
                "Land it as it stands and file the findings",
                "Leave the branch for now"
              ],
              "answer": "Fix the findings and move on.",
              "asked": "2026-12-25T23:29:56Z",
              "answered": "2026-12-25T23:32:10Z"
            }
          ]
        },
        {
          "since": "2026-12-25T23:32:10Z",
          "ended": "2026-12-25T23:38:07Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T23:37:47Z",
            "note": "1 of 1 stage done"
          },
          "detail": "Correction of Quality Review 3: 1 stage done; every stage done.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-25T23:37:47Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T23:29:25Z",
              "findings": {
                "test": 5,
                "code": 2
              },
              "severity": {
                "minor": 0,
                "other": 7
              },
              "route": "on-the-spot",
              "note": "Changes requested, with five findings in the tests and two in the code, small faults in the text of a title. All seven were fixed, with one more gap of the same kind, and each fix in the code had a test seen failing before it. The package then had 745 tests, and every one passed. No review has read the build since these fixes."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-25T23:38:07Z",
          "ended": "2026-12-26T00:56:47Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-26T00:55:19Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T23:38:07Z",
                "finished": "2026-12-25T23:51:47Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T23:51:47Z",
                "finished": "2026-12-26T00:14:03Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-26T00:14:03Z",
                "finished": "2026-12-26T00:37:49Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-26T00:37:49Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-26T00:39:50Z",
                "finished": "2026-12-26T00:53:13Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-26T00:53:13Z",
                "finished": "2026-12-26T00:55:19Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-26T00:56:47Z",
          "ended": "2026-12-26T00:59:53Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-26T00:56:47Z",
            "note": "land accepted, PR #48"
          },
          "detail": "Landing: the land accepted in PR #48; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-26T00:59:53Z",
          "ended": "2026-12-26T00:59:54Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-26T00:59:53Z",
            "note": "merging PR #48"
          },
          "detail": "Merge: merging it in PR #48."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T22:27:09Z",
        "findings": {
          "test": 12,
          "code": 3
        },
        "severity": {
          "minor": 0,
          "other": 15
        },
        "route": "remediation",
        "note": "Changes requested, with twelve findings in the tests and three in the code. All were fixed; the package then had 728 tests, up from 703, and every one passed."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T22:50:40Z",
        "findings": {
          "test": 4,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "remediation",
        "note": "Changes requested, with four findings in the tests and one in the code, one of the five minor. All were fixed; the package then had 739 tests, up from 728, and every one passed."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T23:29:25Z",
        "findings": {
          "test": 5,
          "code": 2
        },
        "severity": {
          "minor": 0,
          "other": 7
        },
        "route": "on-the-spot",
        "note": "Changes requested, with five findings in the tests and two in the code, small faults in the text of a title. All seven were fixed, with one more gap of the same kind, and each fix in the code had a test seen failing before it. The package then had 745 tests, and every one passed. No review has read the build since these fixes."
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
        "since": "2026-12-25T19:05:49Z",
        "ended": "2026-12-25T19:08:08Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-25T23:29:56Z",
        "ended": "2026-12-25T23:32:10Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "What should happen after the third quality review asked for changes?",
        "options": [
          "One more round of fixes and one more review",
          "Land it as it stands and file the findings",
          "Leave the branch for now"
        ],
        "answer": "Fix the findings and move on.",
        "asked": "2026-12-25T23:29:56Z",
        "answered": "2026-12-25T23:32:10Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-25T23:38:07Z",
          "finished": "2026-12-25T23:51:47Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-25T23:51:47Z",
          "finished": "2026-12-26T00:14:03Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-26T00:14:03Z",
          "finished": "2026-12-26T00:37:49Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-26T00:37:49Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-26T00:39:50Z",
          "finished": "2026-12-26T00:53:13Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-26T00:53:13Z",
          "finished": "2026-12-26T00:55:19Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-25",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "unit 5's gaps, from the design's module 1, its account of the skill and its decomposition, and what the landings of #5, #6 and #7 leave this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-25",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the alternatives the design weighed for the kinds' code and for the boards' data; this unit's plan adds its own"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "eight stages, from the shared parts to the checks; the interview added the third fixture board, and consequences.md says what the change leaves for the later units"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-26",
      "ref": "PR #48",
      "note": "merged as 0932371"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (an answer on whether to add a third fixture board)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's part of the design holds against the code as it stands: no scope, seam or tier changes, and two landed tests that would pass over the expected documents are to be fixed with it."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: how board.json is read and checked, every display of the board as elements with its keys and words, three fixture boards with their expected documents, the tests by set, the documents and eight stages."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check left nothing to fix and the plan is accepted: its citations, the third fixture board's figures, the reading of odd data, the test cases and the seams are corrected against the code, and a made-up tree of every shape it uses is drawn by the preview as it stands."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records what the change does around it: nothing published, two landed tests corrected, what each later unit takes from it, eight follow-ups, among them the processor of the measuring machine, which now and then gives wrong values, and nine known gaps."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Branch `feat/issue-8-js-work-board` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S1 done; S2 current: The data read"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S2 done; S3 current: The first Tab"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S3 done; S4 current: The other displays"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S4 done; S5 current: The kind"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S5 done; S6 current: The fixture boards"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S6 done; S7 current: The documents"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S7 done; S8 current: The checks"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: changes requested, 15 findings (15 other; 12 test, 3 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: changes requested, 5 findings (1 minor, 4 other; 4 test, 1 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: changes requested, 7 findings (7 other; 5 test, 2 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Halted at Correction: waiting on you (The third quality review still asks for changes: two small title-text faults and five test gaps. The run waits for the user to say what happens next.)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-25",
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
      "label": "Document: 4 of 6 stages done"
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
      "label": "Landing: the land accepted in PR #48",
      "ref": "PR #48"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Merge: merging it in PR #48",
      "ref": "PR #48"
    },
    {
      "date": "2026-12-26",
      "column": "built",
      "label": "Landed in PR #48, merge 0932371",
      "ref": "PR #48"
    }
  ],
  "rows": [
    {
      "id": "data-read",
      "group": "Code",
      "name": "`board.json` read and checked",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/work-board/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the package reads a board's data. The form of `work-board/1` is stated by the skill alone, in the file its template starts from and in the generator that writes it, and the contract holds no schema of it.",
        "evidence": [
          "`../architecture.md` §2.1 — the repository work board's `board.json` names `work-board/1`, and `plan/scripts/board.js` generates it",
          "the skill's `templates/work/board.json`, read 2026-12-25 — the reference for the form, a filled-in example with its notes in one comment",
          "`../6-js-elements/consequences.md` §4 — a kind's code returns its problems and throws for no JSON value",
          "`dashboards-js/src/kinds/types.js:27` at ac64cde — `makeTree` takes the documents as unknown values, so what they hold is the kind's to check"
        ],
        "source": "`../architecture.md` §2.1, §8.1; `../6-js-elements/consequences.md` §4",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "checked-model",
          "name": "The data read into a checked model by the kind's own code",
          "verdict": "accepted",
          "why": "The form is the skill's and changes with it, so each kind's code reads what it knows and keeps the model to itself.",
          "source": "`../architecture.md` §6.2, §8.1",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "data-schema-in-contract",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The skill does not know this repository, so a schema here would be a third statement of its forms, kept by hand.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The kind's own code reads `board.json` into a checked model before anything is made of it.",
            "ref": "plan.md#the-reading",
            "excerpt": {
              "ref": "plan.md#the-reading",
              "heading": "The reading",
              "paragraph": "`documents` that is not a list, an empty list, or a first document that is not an object or names no `schema`: one problem, rule `data-document`, at `\"\"`. A `schema` that is anything but `\"work-board/1\"`: the same rule, at `/schema`.",
              "hash": "3c0475ab714e"
            }
          },
          {
            "text": "Every fault of the data is returned at once, each by its rule and its place, and nothing is thrown for any JSON value.",
            "ref": "plan.md#error-handling-and-logging",
            "excerpt": {
              "ref": "plan.md#error-handling-and-logging",
              "heading": "Error handling and logging",
              "paragraph": "A fault of the data is a `failure` with rule problems; nothing of the kind's code throws for any JSON value. · A constructor throws a `TypeError` for a field that breaks its form; every value of the data is checked before it reaches one, so such a throw is a defect of the kind, which the damaging test holds off. · `success` and `failure` are the only outcomes; a caller of the registry unwraps them. · The code logs nothing: it is pure, and its caller has the outcome.",
              "hash": "6c5ced9b2bc2"
            }
          },
          {
            "text": "A field that is read and holds another type or form refuses the whole board.",
            "ref": "plan.md#the-reading",
            "excerpt": {
              "ref": "plan.md#the-reading",
              "heading": "The reading",
              "paragraph": "`documents` that is not a list, an empty list, or a first document that is not an object or names no `schema`: one problem, rule `data-document`, at `\"\"`. A `schema` that is anything but `\"work-board/1\"`: the same rule, at `/schema`.",
              "hash": "3c0475ab714e"
            }
          },
          {
            "text": "A field the board does not read is ignored, whatever it holds.",
            "ref": "plan.md#the-reading",
            "excerpt": {
              "ref": "plan.md#the-reading",
              "heading": "The reading",
              "paragraph": "`documents` that is not a list, an empty list, or a first document that is not an object or names no `schema`: one problem, rule `data-document`, at `\"\"`. A `schema` that is anything but `\"work-board/1\"`: the same rule, at `/schema`.",
              "hash": "3c0475ab714e"
            }
          },
          {
            "text": "A value unknown in a named set takes what the template takes for it.",
            "ref": "plan.md#the-reading",
            "excerpt": {
              "ref": "plan.md#the-reading",
              "heading": "The reading",
              "paragraph": "`documents` that is not a list, an empty list, or a first document that is not an object or names no `schema`: one problem, rule `data-document`, at `\"\"`. A `schema` that is anything but `\"work-board/1\"`: the same rule, at `/schema`.",
              "hash": "3c0475ab714e"
            }
          }
        ],
        "defense": "One system, behind one function. No schema states the form of the data, so the reading does, and it refuses rather than guesses: a constructor throws for a field out of form, so every value is checked before one sees it.",
        "steps": [
          {
            "id": "S1.reading",
            "what": "Write the checked reading every kind shares: it gathers each fault with its rule and its place and never stops at the first.",
            "files": [
              "dashboards-js/src/boards/reading.js"
            ],
            "check": "`component/boards/reading.test.js` passes",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S2.read",
            "what": "Read `board.json` into a frozen model, or give its problems in the order of the document.",
            "files": [
              "dashboards-js/src/boards/work-board/types.js",
              "dashboards-js/src/boards/work-board/read.js"
            ],
            "check": "`read.test.js` passes; S8: every work board at hand makes a valid tree",
            "link": "plan.md#s2--the-data-read"
          }
        ],
        "tests": [
          "component — `reading.test.js` and `work-board/read.test.js`: every rule at its place, in every field that is read",
          "nonfunctional — `work-board/kind.test.js`: the third fixture board damaged at each place of its data"
        ],
        "risks": [
          "The generator can come to write a field in another form; the board then makes no tree and says where (A2)."
        ],
        "source": "plan.md, The reading and Error handling and logging",
        "link": "plan.md#the-reading"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`readWorkBoard`, in `src/boards/work-board/read.js`, read `board.json` into a frozen model, and nothing was made of the data before it had passed."
          },
          {
            "state": "as-planned",
            "text": "Every fault came back at once, in the order of the document, each with its rule and its place; the third fixture board, damaged at each distinct place of its data, gave a valid tree or problems and never a throw.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "A field of another type or form refused the whole board. The 16 work boards at hand all made valid trees, so the reading was widened for no field.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "A field the board does not read was passed over, whatever it held."
          },
          {
            "state": "as-planned",
            "text": "An unknown value took what the template takes for it: an unknown status reads as no board, and an unknown verdict as running."
          }
        ]
      }
    },
    {
      "id": "board-made",
      "group": "Code",
      "name": "The board made as elements",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/work-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The repository work board has no form between its data and its markup. What it derives (the tree of issues, the state of each Row, what blocks what, the figures) is worked out by its template's inline script, which writes HTML in the same step.",
        "evidence": [
          "`../architecture.md` §2.1 — each template holds its renderer as inline script that builds markup straight from the data",
          "the skill's `templates/work/board.html`, read 2026-12-25 — 1,837 lines, with four Tabs: Runs, Run record, Blocking and Source",
          "the same file, `:1367` and `:1670-1671` — a figure is drawn to the width the browser gives it, and times are worded in the reader's zone, neither of which pure code can know",
          "`contract/README.md:187-191` at ac64cde — a document carries a time as its UTC stamp, and what draws it shows it in the reader's zone",
          "`../architecture.md` §8.1, §11 — the issue board's Source Tab is left out until follow-up F7; for this board's Source Tab the design says nothing"
        ],
        "source": "`../architecture.md` §2.1, §8.1",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "code-per-kind",
          "name": "The kind's code in module 1, ported from the template, and again in Kotlin, both held to the same expected documents",
          "verdict": "accepted",
          "why": "Module 1 shows a real board, and the Kotlin code has something exact to be equal to.",
          "source": "`../architecture.md` §6.2, §8.1",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "no-js-code",
          "name": "Module 1 with no kind of board",
          "verdict": "declined",
          "why": "It would show no real board, nothing of a board's logic could be built until the build framework is ready, and the Kotlin code would have nothing exact to be equal to.",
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
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every display of the HTML board but its Source Tab is made as elements.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The registry the package ships, `boardKinds`, holds one kind, `work-board`, which reads `work-board/1`: `boardKindOfDocument(boardKinds, data)` finds it for the data of a repository work board. · Its `makeTree(documents)` takes the first document and gives either a success, a `board-elements/1` tree of `kind` `work-board` for which `validate` gives no problem, or a failure with every problem of the data, each a rule problem at a JSON Pointer into the data. It throws for no JSON value. · The tree holds every display of the board the skill draws today but its Source Tab: the header and the …",
              "hash": "f23c678101ea"
            }
          },
          {
            "text": "The same data gives the same tree wherever it is made: whole numbers alone, no locale, no time zone and no clock.",
            "ref": "plan.md#what-makes-the-board-maketree",
            "excerpt": {
              "ref": "plan.md#what-makes-the-board-maketree",
              "heading": "What makes the board: `makeTree`",
              "paragraph": "`makeTree(documents)`:",
              "hash": "ed9d18131323"
            }
          },
          {
            "text": "Every key is made from the data's own identities, so it stays the same while its element is the same.",
            "ref": "plan.md#keys-and-selection",
            "excerpt": {
              "ref": "plan.md#keys-and-selection",
              "heading": "Keys and selection",
              "paragraph": "An element's key is `<display>/<identity>/<part>`: the display's own word, the identity of what it stands for, and the part's word. An identity is `#47` for an issue of the board's repository and `<owner>/<name>#5` for one of another; a chain's unit with no issue is `unit-<n>`, or `slug-<slug>` where only a slug names it; a visit is `<step>/<from>`; a day is its date; a review is its number; a state, a kind of work and a tone are their names. No fixed word and no name that enters a key holds `#` or `/`, only an issue's identity holds `#`, and none holds white space, so no two things share a …",
              "hash": "e4e0dd526d43"
            }
          },
          {
            "text": "An issue has one entry in the inspector, however many displays name it.",
            "ref": "plan.md#the-inspector",
            "excerpt": {
              "ref": "plan.md#the-inspector",
              "heading": "The inspector",
              "paragraph": "One entry per selection key that stands on the board as a `subject`, in this order: the Rows, in the data's order; the tree's issues with no Row, in the tree's order; the issues only Blocking names, in its order; the issues only the Context names, in the order of its Cards; then the days, in order. Everything the board says of an issue is in its one entry, where the template has one per display (`templates/work/board.html:1508-1511`, `:1609-1617`, `:1783-1788`).",
              "hash": "ceae4b7e8fcb"
            }
          },
          {
            "text": "A tree of issues deeper than 32 levels is refused.",
            "ref": "plan.md#what-makes-the-board-maketree",
            "excerpt": {
              "ref": "plan.md#what-makes-the-board-maketree",
              "heading": "What makes the board: `makeTree`",
              "paragraph": "`makeTree(documents)`:",
              "hash": "ed9d18131323"
            }
          },
          {
            "text": "The clock leaves out its hour marks, its midnights and the names of its days, which depend on the reader's zone.",
            "ref": "plan.md#what-is-left-to-a-renderer-and-what-is-left-out",
            "excerpt": {
              "ref": "plan.md#what-is-left-to-a-renderer-and-what-is-left-out",
              "heading": "What is left to a renderer, and what is left out",
              "paragraph": "Left to the renderer or the applications, each with its place in the template:",
              "hash": "5fe87e1b24aa"
            }
          },
          {
            "text": "The Source Tab is left to the design's follow-up F7.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Source Tab, which shows the data file as text; its form as elements belongs to follow-up F7 of the design. · A command that writes a data file's document: unit `js-tooling` (#12). · The same board in Kotlin: unit `kotlin-work-board` (#18). · The organization work board and the issue and tracking boards: #9 to #11. · The skill's own renderer of the HTML board, which stays as it is. · Following a live run, sound, the theme and what a browser remembers, which belong to the renderers and the applications. · A schema of the data's shapes. The kind's code states what it reads.",
              "hash": "a90d66804b4e"
            }
          }
        ],
        "defense": "One system: a pure function from the data to a tree, built with the constructors the package has. The template's rules are ported and none is made up, so the tree can be read beside the HTML board of the same data.",
        "steps": [
          {
            "id": "S1.parts",
            "what": "Write what every display repeats: days and times by whole numbers, links, sentences with code and references, and the shared elements.",
            "files": [
              "dashboards-js/src/boards/calendar.js",
              "dashboards-js/src/boards/links.js",
              "dashboards-js/src/boards/prose.js",
              "dashboards-js/src/boards/parts.js"
            ],
            "check": "their component tests pass; the calendar agrees with the language's own over 400 years",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S2.forest",
            "what": "Derive the tree of issues, its order and its counts.",
            "files": [
              "dashboards-js/src/boards/work-board/forest.js"
            ],
            "check": "`forest.test.js` passes: 32 levels and none deeper",
            "link": "plan.md#s2--the-data-read"
          },
          {
            "id": "S3.runs",
            "what": "Make the first Tab: the header with its Tiles, the tree of runs with its Rows, and the cumulative flow.",
            "files": [
              "dashboards-js/src/boards/work-board/header.js",
              "dashboards-js/src/boards/work-board/row.js",
              "dashboards-js/src/boards/work-board/runs.js",
              "dashboards-js/src/boards/work-board/flow.js"
            ],
            "check": "their component tests pass",
            "link": "plan.md#s3--the-first-tab"
          },
          {
            "id": "S4.displays",
            "what": "Make the other displays: the landed runs, the runs on one clock, what waits on an issue, the Context and the inspector.",
            "files": [
              "dashboards-js/src/boards/work-board/run.js",
              "dashboards-js/src/boards/work-board/record.js",
              "dashboards-js/src/boards/work-board/clock.js",
              "dashboards-js/src/boards/work-board/waits.js",
              "dashboards-js/src/boards/work-board/context.js",
              "dashboards-js/src/boards/work-board/inspector.js"
            ],
            "check": "their component tests pass",
            "link": "plan.md#s4--the-other-displays"
          }
        ],
        "tests": [
          "component — one file for each module of the displays, against values written by hand",
          "deterministic — the same data gives the same bytes, and a calendar of 400 years",
          "nonfunctional — boards of 1,000 Rows and of 100 issues that wait on each other"
        ],
        "risks": [
          "The template can change after its commit `0edc08d`, and nothing carries the change into this code until the two copies become one (F2 to F4).",
          "A visit near midnight can stand on the neighbouring day, since a day is a day in UTC."
        ],
        "source": "plan.md, What makes the board and the displays' sections",
        "link": "plan.md#what-makes-the-board-maketree"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "The header and its Tiles, the three Tabs, the Context, the footer, the Legends and the inspector were made as elements. Where the plan was silent or held two answers, the build settled it.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D1, D2 and D7 are places where two statements of the plan meet and the build takes the one the template holds; D3 is what the modules share; D4 and D5 are the tests; D6 is a sample the plan does not name; D8 is the place of one line.",
              "hash": "27e153983af4"
            }
          },
          {
            "state": "as-planned",
            "text": "The same data gave the same bytes twice in one run, from frozen data and from data with its fields in reverse order."
          },
          {
            "state": "as-planned",
            "text": "Every key was made from the data's own identities: the third fixture board with one more issue kept every key it had."
          },
          {
            "state": "as-planned",
            "text": "Each issue took one entry in the inspector, the days after them, with all the board says of it."
          },
          {
            "state": "as-planned",
            "text": "A tree of 32 levels was made and a deeper one refused, with the rule `tree-depth`."
          },
          {
            "state": "as-planned",
            "text": "The clock carried each piece's start and end as times and no hour mark, midnight or name of a day."
          },
          {
            "state": "as-planned",
            "text": "The Source Tab was left out, and the design's follow-up F7 now names it.",
            "ref": "../architecture.md#11-decomposition",
            "excerpt": {
              "ref": "../architecture.md#11-decomposition",
              "heading": "11. Decomposition",
              "paragraph": "Each unit is a sub-issue of one of the three tracking issues of section 8.8 (units 1 to 10, units 11 to 29 and units 30 to 32), lands on its own, and leaves the repository building with its tests passing. Each adds its part to the README and its entry to the CHANGELOG (R-135). Where the last column names something outside this repository, the unit starts only once that has landed there and, for the build framework, been released.",
              "hash": "05bb964dcfbe"
            }
          }
        ],
        "changes": [
          {
            "what": "An issue's Chip with no board to open opens the issue on GitHub.",
            "why": "The plan's Design says so and its test plan says it does nothing; the build follows the Design, and a title line is what has no action there.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A backtick with no partner makes code of the text after it, and stays text where nothing follows it.",
            "why": "The plan's Design reads every second stretch as code, and its test plan calls the odd one text; the test holds both forms.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "In the Legend of the Quality Reviews, the two entries for a fix made in place stand beside a neutral Box.",
            "why": "The plan names the entries and gives them no sample, and the Tag they explain has no tone.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The modules export some helpers to each other that the plan does not list.",
            "why": "Several displays need the same reading of a run, a title or a wait. None can be reached from outside the package.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "names-ported",
      "group": "Code",
      "name": "The names of the steps and reviews",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/`",
      "gap": {
        "kind": "missing",
        "summary": "The package has no names for a run's steps and reviews. The data holds their ids alone, and the words a board shows for them stand in a script of the skill and in its templates.",
        "evidence": [
          "`../architecture.md` §2.1 — the names are kept in a script and in templates, and held equal by verification",
          "the skill's `templates/work/board.html:710-713`, read 2026-12-25 — the same names again, with the note that the ids stay in `board.json`",
          "`../architecture.md` §12 — until follow-up F2 these rules stand in four places"
        ],
        "source": "`../architecture.md` §2.1, §8.1, §12",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "port-the-names",
          "name": "The names ported into the code of the kinds that show them",
          "verdict": "accepted",
          "why": "The board can be made with nothing of the skill at hand.",
          "source": "`../architecture.md` §8.1",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "one-source-now",
          "name": "One source for the script, the templates and this package",
          "verdict": "declined",
          "why": "It is follow-up F2, which waits for module 1's first release: until then the skill takes nothing from this repository.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The names of the steps, of a fix step by its route, of the Quality Reviews and of their findings are ported into one module that every later kind shares.",
            "ref": "plan.md#modules",
            "excerpt": {
              "ref": "plan.md#modules",
              "heading": "Modules",
              "paragraph": "`dashboards-js/src/boards/` is new and pure. Its own files are shared by the kinds that follow; what is the work board's stands in `src/boards/work-board/`. No file of `src/boards/` keeps state between calls.",
              "hash": "693f8fa02819"
            }
          },
          {
            "text": "A Row, a dependency, a review and a hold keep the template's words, glyphs and tones for each of their states.",
            "ref": "plan.md#the-words-glyphs-and-tones-of-the-states",
            "excerpt": {
              "ref": "plan.md#the-words-glyphs-and-tones-of-the-states",
              "heading": "The words, glyphs and tones of the states",
              "paragraph": "`states.js` holds these tables, each frozen. \"Planned\" means the element or its sample is drawn `state: \"planned\"`.",
              "hash": "f11d0e919531"
            }
          }
        ],
        "defense": "The words are copied from the skill at one commit, so the board can be made with nothing of the skill at hand. They stand in one module and in frozen tables, so the later kinds take them from there and F2 has one place to replace.",
        "steps": [
          {
            "id": "S1.words",
            "what": "Write the names of the steps, of the fix step by its route, of the reviews and their findings, and the kinds of work.",
            "files": [
              "dashboards-js/src/boards/words.js",
              "dashboards-js/src/boards/names.js"
            ],
            "check": "`words.test.js` and `names.test.js` pass",
            "link": "plan.md#s1--shared-parts"
          },
          {
            "id": "S2.states",
            "what": "Write the tables of the states' words, glyphs and tones, each frozen.",
            "files": [
              "dashboards-js/src/boards/work-board/states.js"
            ],
            "check": "`states.test.js` passes; S6: each state's word stands in an expected document",
            "link": "plan.md#s2--the-data-read"
          }
        ],
        "tests": [
          "component — `words.test.js`, `names.test.js` and `work-board/states.test.js`",
          "gating — `boards/work-board/kind.test.js`: every state the tables hold is shown"
        ],
        "risks": [
          "The template and this package say the same words, and nothing mechanical ties them."
        ],
        "source": "plan.md, The words, glyphs and tones of the states",
        "link": "plan.md#the-words-glyphs-and-tones-of-the-states"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`src/boards/names.js` took the names of the steps, of the fix step by its route, of a Quality Review and of its findings, and `words.js` beside it the counts, spans and shares."
          },
          {
            "state": "as-planned",
            "text": "`states.js` held each state's word, glyph and tone in frozen tables, and a gating case found the word of each in the three expected documents."
          }
        ]
      }
    },
    {
      "id": "kind-registered",
      "group": "Code",
      "name": "The first kind in the registry",
      "system": "dashboards-js-board-kinds",
      "where": "`dashboards-js/src/kinds/shipped.js`",
      "gap": {
        "kind": "missing",
        "summary": "The registry the package ships is empty. A `board.json` that names `work-board/1` finds no kind of board, and the entry point says that none is shipped.",
        "evidence": [
          "`dashboards-js/src/kinds/shipped.js:9` at ac64cde — the shipped registry is the empty one",
          "`dashboards-js/src/index.js:6-7` at ac64cde — \"an immutable value the package ships with no kind\"",
          "`dashboards-js/test/gating/src.test.js:14` at ac64cde — the folders held to be pure are `elements`, `kinds` and `preview`, so the kinds' folder has to join them"
        ],
        "source": "`../6-js-elements/consequences.md` §4, §6",
        "link": "../6-js-elements/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "one-per-kind-registered",
          "name": "One piece of code for each kind, registered with Board kinds under the schema it reads",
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
            "text": "The registry the package ships holds one kind, `work-board`, found by the schema `work-board/1`.",
            "ref": "plan.md#srckindsshippedjs-srcindexjs",
            "excerpt": {
              "ref": "plan.md#srckindsshippedjs-srcindexjs",
              "heading": "`src/kinds/shipped.js`, `src/index.js`",
              "paragraph": "`boardKinds` becomes `addBoardKind(emptyBoardKinds, workBoard)`, typed `BoardKinds` as now; the header of `shipped.js` says it holds the work board. In `src/index.js` only the header's lines 6 to 8 change.",
              "hash": "13339df1688e"
            }
          },
          {
            "text": "The package exports no new name and no new path.",
            "ref": "plan.md#public-surface",
            "excerpt": {
              "ref": "plan.md#public-surface",
              "heading": "Public surface",
              "paragraph": "No export is added to `src/index.js`. The place `{ prefix, repo, boardOf }` and the builders of `src/boards/` are for the package's own later kinds; they are internal.",
              "hash": "726973fbb66c"
            }
          },
          {
            "text": "`src/boards/` joins the folders that a gating test holds to be pure.",
            "ref": "plan.md#gating",
            "excerpt": {
              "ref": "plan.md#gating",
              "heading": "gating",
              "paragraph": "`gating/src.test.js`: its existing cases run over `src/boards/`, the folder added to `PURE_FOLDERS`.",
              "hash": "4d6c65b33966"
            }
          }
        ],
        "defense": "The registry was made to take a kind this way, so nothing a consumer imports changes: `boardKinds` holds one more value.",
        "steps": [
          {
            "id": "S5.kind",
            "what": "Make the kind of the parts: read, derive, build, or give every problem.",
            "files": [
              "dashboards-js/src/boards/work-board/kind.js"
            ],
            "check": "`component/boards/work-board/kind.test.js` passes",
            "link": "plan.md#s5--the-kind"
          },
          {
            "id": "S5.registry",
            "what": "Add the kind to the registry the package ships.",
            "files": [
              "dashboards-js/src/kinds/shipped.js",
              "dashboards-js/src/index.js"
            ],
            "check": "`component/kinds/shipped.test.js` lists it, and the gating case over the shipped kinds holds it",
            "link": "plan.md#s5--the-kind"
          },
          {
            "id": "S5.guard",
            "what": "Add the new folder to the pure ones.",
            "files": [
              "dashboards-js/test/gating/src.test.js"
            ],
            "check": "S8: `Date` named in a pure file fails it",
            "link": "plan.md#s5--the-kind"
          }
        ],
        "tests": [
          "component — `work-board/kind.test.js`, and `kinds/shipped.test.js` rewritten for a registry with one kind",
          "gating — `src.test.js` over `src/boards/`; `kinds/shipped.test.js`, unchanged, has its first kind to hold"
        ],
        "risks": [],
        "source": "plan.md, Public surface and S5",
        "link": "plan.md#public-surface"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`boardKinds` held the work board, and `boardKindOfDocument` found it for the data of each fixture board."
          },
          {
            "state": "as-planned",
            "text": "`src/index.js` changed in its opening comment alone, and `package.json` did not change."
          },
          {
            "state": "as-planned",
            "text": "`src/boards/` joined the pure folders of `test/gating/src.test.js`, which passed over its 22 modules."
          }
        ]
      }
    },
    {
      "id": "fixture-boards",
      "group": "Tests",
      "name": "The first fixture boards and their expected documents",
      "system": "contract",
      "where": "`contract/fixtures/boards/`, `contract/fixtures/expected/`",
      "gap": {
        "kind": "missing",
        "summary": "The contract holds no board's data and no expected document. Its index of fixture boards is empty, so nothing yet holds the JavaScript and the Kotlin code of one kind to the same result.",
        "evidence": [
          "`contract/fixtures/boards/index.json:3` at ac64cde — the list of repositories is empty",
          "`contract/README.md:344-348` at ac64cde — the first fixture board brings its data, its entry in the index and its one expected document, and `fixtures/expected/` with them",
          "the skill's `verify/fixtures/work-board.json` and `work-board-live.json`, read 2026-12-25 — 19 Rows, and 12 Rows of a board that follows a live run",
          "`contract/README.md:350` at ac64cde — the documents' owners and repositories are made up, while the skill's two fixtures name real ones, all of them public on 2026-12-25",
          "`../architecture.md` §12 — a rule the fixture boards do not exercise can differ between the two languages unseen"
        ],
        "source": "`../architecture.md` §3 (A6), §6.1, §8.1; `../5-contract/consequences.md` §4",
        "link": "../5-contract/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "skill-fixtures-copied",
          "name": "The skill's work-board fixtures copied into the contract, each expected document read through in the preview before it is committed",
          "verdict": "accepted",
          "why": "They are the input of both languages' code, and the Kotlin code is written to the documents they give.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards",
          "summary": "With a third board beside them, small and made up, for the cases the two never show."
        },
        {
          "id": "two-copies-only",
          "name": "The two copies alone, the other cases held by the JavaScript tests",
          "verdict": "declined",
          "why": "Those cases would be held in JavaScript alone, and the Kotlin code could read them otherwise unseen.",
          "source": "`../architecture.md` §12; plan.md, Board 3",
          "link": "plan.md#board-3-what-the-two-never-show"
        },
        {
          "id": "cases-in-the-copies",
          "name": "The missing cases put into the two copies",
          "verdict": "declined",
          "why": "The copies would no longer be the skill's boards field for field, which is what shows them faithful.",
          "source": "plan.md, Boards 1 and 2",
          "link": "plan.md#boards-1-and-2-copies-with-every-name-and-sentence-made-up"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The skill's two work-board fixtures are copied into the contract field for field, with every name and sentence made up.",
            "ref": "plan.md#boards-1-and-2-copies-with-every-name-and-sentence-made-up",
            "excerpt": {
              "ref": "plan.md#boards-1-and-2-copies-with-every-name-and-sentence-made-up",
              "heading": "Boards 1 and 2: copies with every name and sentence made up",
              "paragraph": "Field for field as the skill's two files: every key, number, state, date, time, order and `null` as it is there, and every list as long. Only the strings in this table change, board 2's repository name `example-app` where board 1 has `example-repo`.",
              "hash": "f9e94c03440c"
            }
          },
          {
            "text": "A third board, made up, holds the cases those two never show.",
            "ref": "plan.md#board-3-what-the-two-never-show",
            "excerpt": {
              "ref": "plan.md#board-3-what-the-two-never-show",
              "heading": "Board 3: what the two never show",
              "paragraph": "A board of `other-owner/.example-boards`, live, made so that every field the reading takes stands in it (but `links.repoBoard`, whose older name it carries), every state the tables hold is drawn by the three boards together, and the cases below are seen. A field not named is left out, and a list not named is empty. A field given as `null` reads as left out: it stands there so that the case that damages the data in every place reaches it.",
              "hash": "a259bfe1ebd6"
            }
          },
          {
            "text": "Each board has one expected document, which a module of the tests writes.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "`contract/fixtures/expected/<key>`, one per board: what the kind makes of its data, as JSON of two-space indent with a final line feed, the fields of each object in the order the constructors give them, `kind` first in an element, a mark, an action and a placement. A module no set runs, `dashboards-js/test/gating/boards/write-expected.js`, writes them: from `dashboards-js/`, `node test/gating/boards/write-expected.js` prints each path, its size and whether its bytes changed. It is run twice, and the second run must change none (Risks).",
              "hash": "b5f68a1e07ef"
            }
          },
          {
            "text": "Each expected document is read through in the preview before it is committed.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "`contract/fixtures/expected/<key>`, one per board: what the kind makes of its data, as JSON of two-space indent with a final line feed, the fields of each object in the order the constructors give them, `kind` first in an element, a mark, an action and a placement. A module no set runs, `dashboards-js/test/gating/boards/write-expected.js`, writes them: from `dashboards-js/`, `node test/gating/boards/write-expected.js` prints each path, its size and whether its bytes changed. It is run twice, and the second run must change none (Risks).",
              "hash": "b5f68a1e07ef"
            }
          }
        ],
        "defense": "An expected document is the code's own output, so a wrong word would be held as right. What guards against it is a person's reading of each document, beside the HTML board where there is one, and the component tests' values written by hand.",
        "steps": [
          {
            "id": "S6.boards",
            "what": "Copy the skill's two fixtures by the mapping, make the third board, and list the three in the index.",
            "files": [
              "contract/fixtures/boards/example-owner/",
              "contract/fixtures/boards/other-owner/",
              "contract/fixtures/boards/index.json"
            ],
            "check": "S8: the copies differ from the skill's files only in the mapped strings",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S6.expected",
            "what": "Write the module that makes the expected documents, and write each twice.",
            "files": [
              "dashboards-js/test/gating/boards/write-expected.js",
              "dashboards-js/test/gating/boards/support.js",
              "contract/fixtures/expected/"
            ],
            "check": "the second run changes no byte",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S6.reading",
            "what": "Draw each expected document with the preview and read it through against the plan's tables.",
            "files": [],
            "check": "what was read and corrected is recorded",
            "link": "plan.md#s6--the-fixture-boards"
          }
        ],
        "tests": [
          "gating — `boards/work-board/kind.test.js`: each document valid, in the writer's form, and every state shown",
          "gating — `contract/fixtures.test.js`, unchanged, holds the index and one expected document for each board"
        ],
        "risks": [
          "The repository is public, so no name of the originals may be left in the copies (A3)."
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
            "text": "The two copies differ from the skill's fixtures in 127 and 97 strings, each a place of the mapping; no key, number, date, order or length differs, and no name of the originals is left.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "The third board, of the made-up `other-owner/.example-boards`, shows what the two never do, a loop of waits among it."
          },
          {
            "state": "as-planned",
            "text": "`write-expected.js` wrote one document for each board, of 352, 254 and 591 KB, and its second run changed no byte.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "The three were read through as text and then drawn in a browser, the two copies beside the HTML board of the same data. The reading corrected nothing; one line was read as text alone.",
            "ref": "final-implementation.md#the-read-through",
            "excerpt": {
              "ref": "final-implementation.md#the-read-through",
              "heading": "The read-through",
              "paragraph": "Each expected document was read as text, every element of it in order, with its words, tones, marks and parts, against its data and the plan's tables, and board 3 against what it must show. Every figure, order, window, distance and caption of that list stands in the document. The reading corrected nothing.",
              "hash": "fdf9aa45f7dc"
            }
          }
        ]
      }
    },
    {
      "id": "tests",
      "group": "Tests",
      "name": "The tests of the kind",
      "system": "dashboards-js",
      "where": "`dashboards-js/test/`",
      "gap": {
        "kind": "missing",
        "summary": "No test makes a board from its data. The one test of the shipped registry asserts that it holds no kind, and the tests that take in an expected document have none to read.",
        "evidence": [
          "`dashboards-js/test/component/kinds/shipped.test.js:7-8` at ac64cde — \"ships a frozen registry that holds no kind\"",
          "`dashboards-js/test/gating/index.test.js:30` at ac64cde — the rebuild case reads `fixtures/expected` once it exists",
          "`dashboards-js/test/gating/contract/fixtures.test.js:842-843` at ac64cde — each fixture board has its one expected document"
        ],
        "source": "`../6-js-elements/consequences.md` §4; `../5-contract/consequences.md` §4",
        "link": "../6-js-elements/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "equal-to-expected",
          "name": "Each fixture board's data made into its document and held equal to the expected one",
          "verdict": "accepted",
          "why": "One committed document per board then holds both languages, and the contract's own tests hold that document.",
          "source": "`../architecture.md` §7; `../5-contract/consequences.md` §4",
          "link": "../architecture.md#7-interactions"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each fixture board's data makes exactly its expected document.",
            "ref": "plan.md#deterministic",
            "excerpt": {
              "ref": "plan.md#deterministic",
              "heading": "deterministic",
              "paragraph": "`deterministic/boards/work-board/kind.test.js`: each fixture board's data gives exactly its expected document, the bytes of the written form equal, twice in one run; a deeply frozen argument gives the same and no throw; the data with the fields of every object in reverse order gives the same document. `keeps every key when the data gains an issue`: board 3's data with one more Row, `not-started` with no filing day, after the last, makes a tree that holds every key of the first.",
              "hash": "948e8151ff04"
            }
          },
          {
            "text": "Each module is held against values written by hand.",
            "ref": "plan.md#component",
            "excerpt": {
              "ref": "plan.md#component",
              "heading": "component",
              "paragraph": "`component/boards/reading.test.js`:",
              "hash": "ef892d18e842"
            }
          },
          {
            "text": "Data damaged at any place gives a valid tree or problems, and never a throw.",
            "ref": "plan.md#nonfunctional",
            "excerpt": {
              "ref": "plan.md#nonfunctional",
              "heading": "nonfunctional",
              "paragraph": "`nonfunctional/boards/work-board/kind.test.js`:",
              "hash": "e36bbd939c3c"
            }
          },
          {
            "text": "A board of 1,000 Rows is made within a stated time.",
            "ref": "plan.md#nonfunctional",
            "excerpt": {
              "ref": "plan.md#nonfunctional",
              "heading": "nonfunctional",
              "paragraph": "`nonfunctional/boards/work-board/kind.test.js`:",
              "hash": "e36bbd939c3c"
            }
          },
          {
            "text": "The two landed tests that list the expected documents find them below their folders.",
            "ref": "plan.md#gating",
            "excerpt": {
              "ref": "plan.md#gating",
              "heading": "gating",
              "paragraph": "`gating/src.test.js`: its existing cases run over `src/boards/`, the folder added to `PURE_FOLDERS`.",
              "hash": "4d6c65b33966"
            }
          }
        ],
        "defense": "Every module is pure, so each is given data and compared with values written out, with no stand-in for anything. What the tests cannot hold is said: how the board reads, and that the copies are the skill's.",
        "steps": [
          {
            "id": "S6.held",
            "what": "List the expected documents below their folders in the two landed tests, and write the kind's own tests on the fixture boards.",
            "files": [
              "dashboards-js/test/gating/contract/support.js",
              "dashboards-js/test/gating/index.test.js",
              "dashboards-js/test/gating/elements/validate.test.js",
              "dashboards-js/test/gating/boards/work-board/kind.test.js",
              "dashboards-js/test/deterministic/boards/work-board/kind.test.js",
              "dashboards-js/test/nonfunctional/boards/work-board/kind.test.js"
            ],
            "check": "the runs pass, and each of the two lists finds one document or more",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S6.preview",
            "what": "Have the preview's tests draw the expected documents too.",
            "files": [
              "dashboards-js/test/gating/preview/support.js"
            ],
            "check": "the time they take before and after is recorded",
            "link": "plan.md#s6--the-fixture-boards"
          },
          {
            "id": "S8.planted",
            "what": "Make each new or changed case fail once by a planted fault, read the failure, and take the fault back.",
            "files": [],
            "check": "every case was seen failing",
            "link": "plan.md#s8--the-checks"
          }
        ],
        "tests": [
          "component — one file for each module",
          "gating — the kind on the fixture boards, and three landed files changed",
          "deterministic — the expected documents byte for byte, and the calendar",
          "nonfunctional — damaged data and large boards"
        ],
        "risks": [
          "The machine the change was built on gives wrong values now and then; its runs were held off the processor's first core.",
          "Node 22.12.0 and Linux are shown by continuous integration, on the change's pull request."
        ],
        "source": "plan.md, Test plan",
        "link": "plan.md#test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "Each fixture board's data gave its expected document byte for byte, each time."
          },
          {
            "state": "amended",
            "text": "Each module but the one of types got a component test with values written by hand, and six of the shared modules a deterministic one too, beyond the plan's list.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Each states the plan section the build departs from, what was built, why, and what that part of the plan rests on. D1, D2 and D7 are places where two statements of the plan meet and the build takes the one the template holds; D3 is what the modules share; D4 and D5 are the tests; D6 is a sample the plan does not name; D8 is the place of one line.",
              "hash": "27e153983af4"
            }
          },
          {
            "state": "as-planned",
            "text": "The third board damaged at each distinct place gave a valid tree or problems, in 14.5 s for all.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "amended",
            "text": "1,000 Rows with 32 levels were made and checked in 0.9 s, against a limit of 30 s that each case measures itself.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "The two landed tests found the expected documents below their folders, and each gained a case that fails where none is found."
          }
        ],
        "changes": [
          {
            "what": "The six shared modules beside the calendar have a deterministic test each, and an end-to-end case makes a board's tree through the package's own name and has the command draw it.",
            "why": "The plan gave the deterministic set two files and the end-to-end set none; these came with the fixes of the first two reviews.",
            "when": "Corrections of Quality Reviews 1 and 2",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Two more large boards are timed: 100 issues that each wait on every one before them, and 60 that each wait on every other.",
            "why": "The plan's large boards hold a chain of waits and one loop alone.",
            "when": "Correction of Quality Review 1",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The limit on a large board's time is measured inside each case, not set as the test runner's `timeout`.",
            "why": "A case that never gives way does not meet that `timeout`. A run that never ended would hang there, and not fail.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`models.js` holds what the board's component tests share.",
            "why": "The plan names no such file; no test set runs it.",
            "when": "Implementation",
            "ref": "3cf0a64",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The package went from 703 tests to 728 after the first review, to 739 after the second and to 745 after the third.",
            "why": "The three reviews found twelve, four and five gaps in the tests.",
            "when": "Corrections of Quality Reviews 1 to 3",
            "ref": "3cf0a64",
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
      "where": "`README.md`, `CHANGELOG.md`, `contract/README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The documents say that there is no kind of board. The README describes a registry shipped empty, and the contract's README waits for its first fixture board.",
        "evidence": [
          "`README.md:12-13`, `:27` and `:41-42` at ac64cde — no kind of board, in the status, the table of modules and the account of the registry",
          "`contract/README.md:17` and `:344` at ac64cde — `expected/` comes with the first fixture board, and the index lists none",
          "`CHANGELOG.md` at ac64cde — the entries under Unreleased end with the preview"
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
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README gains a section on the repository work board, with an example that runs as written.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "`README.md`, four edits:",
              "hash": "89396f593ae2"
            }
          },
          {
            "text": "The CHANGELOG gains one entry under Unreleased.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "`README.md`, four edits:",
              "hash": "89396f593ae2"
            }
          },
          {
            "text": "`CONTRIBUTING.md` says how a kind of board is added and how an expected document is written.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "`README.md`, four edits:",
              "hash": "89396f593ae2"
            }
          },
          {
            "text": "The contract's README says what a fixture board's expected document is.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "`README.md`, four edits:",
              "hash": "89396f593ae2"
            }
          },
          {
            "text": "The design and the records of #5, #6 and #7 take dated notes and closed marks.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Levels. Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md`, the CHANGELOG and `contract/README.md`. Level 4: this plan, `consequences.md` and `final-implementation.md`.",
              "hash": "ed88c808ea10"
            }
          }
        ],
        "defense": "Documentation only, in words the plan gives. A reader finds what the package makes in the README, and how to add a kind or write an expected document in the contributing guide.",
        "steps": [
          {
            "id": "S7.readme",
            "what": "Write the README's status, module 1's state, its account of the registry and the section on the board.",
            "files": [
              "README.md"
            ],
            "check": "the example runs as written",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.changelog",
            "what": "Add the kind and its fixture boards under Unreleased.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S8: the wording scan finds nothing",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.contributing",
            "what": "Write where a kind stands and how an expected document is written.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.contract",
            "what": "Say what the fixture boards and their expected documents are.",
            "files": [
              "contract/README.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#s7--the-documents"
          },
          {
            "id": "S7.notes",
            "what": "Write the dated notes in the design and the closed marks in the records of #5, #6 and #7.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/architecture.md",
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [],
        "risks": [
          "No test reads the README's example or the command the contributing guide gives; each is run once as written."
        ],
        "source": "plan.md, The README, the CHANGELOG and CONTRIBUTING.md, Documentation impact and S7",
        "link": "plan.md#the-readme-the-changelog-and-contributingmd"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The README gained the section \"The repository work board\"; its example ran as written and named the three Tabs. Its status, its table of modules and its account of the registry say that one kind is shipped.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "84a8ea45a666"
            }
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG gained one entry under Unreleased, Added, on the kind, its three fixture boards and the tests that now find the expected documents."
          },
          {
            "state": "as-planned",
            "text": "`CONTRIBUTING.md` says where a kind's code stands, what it may do with a fault, and which command writes an expected document before it is read in the preview."
          },
          {
            "state": "as-planned",
            "text": "`contract/README.md` says that each fixture board has one expected document at the key of its data, and how the pieces of a sentence are keyed."
          },
          {
            "state": "as-planned",
            "text": "The design took two dated notes on the Source Tab, and the records of #5, #6 and #7 their closed marks and dated notes.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Levels. Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md`, the CHANGELOG and `contract/README.md`. Level 4: this plan, `consequences.md` and `final-implementation.md`.",
              "hash": "ed88c808ea10"
            }
          }
        ]
      }
    },
    {
      "id": "elements-command",
      "group": "Left for later",
      "name": "The command that writes a board's elements",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/cli/`, `dashboards-js/bin/`",
      "gap": {
        "kind": "missing",
        "summary": "No command turns a data file into its elements document. This unit makes the first board that one could write, and the command itself is #12's.",
        "evidence": [
          "`../architecture.md` §11, unit 9 — the `elements` command, after unit 5",
          "`../7-js-preview/consequences.md` §4 — `elements` is one more command beside `preview`, and what it may replace is that unit's to settle"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "with-tooling-unit",
          "name": "The `elements` command left to #12",
          "verdict": "accepted",
          "why": "The kind's code stays pure and reads no file; reading and writing files is the tooling's.",
          "source": "`../architecture.md` §6.2, §11",
          "link": "../architecture.md#62-module-1-dashboards-js"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The command that writes a data file's document is left to #12, whose scope it is.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Source Tab, which shows the data file as text; its form as elements belongs to follow-up F7 of the design. · A command that writes a data file's document: unit `js-tooling` (#12). · The same board in Kotlin: unit `kotlin-work-board` (#18). · The organization work board and the issue and tracking boards: #9 to #11. · The skill's own renderer of the HTML board, which stays as it is. · Following a live run, sound, the theme and what a browser remembers, which belong to the renderers and the applications. · A schema of the data's shapes. The kind's code states what it reads.",
              "hash": "a90d66804b4e"
            }
          }
        ],
        "defense": "Left for later: the kind is pure and takes parsed data, so a command can be put round it without changing it. #12 brings that command, with this kind as the first it can run.",
        "steps": [],
        "tests": [],
        "risks": [],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "No command was added. The tests' own `write-expected.js` writes the fixture boards' documents, and #12's command can take its place.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Four siblings have landed, [#4][i4] to [#7][i7], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "b22867f69b72"
            }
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
        "summary": "The Kotlin library does not exist yet, so no Kotlin code makes this board. It is #18's, written to the expected documents this unit commits.",
        "evidence": [
          "`../architecture.md` §11, unit 15 — equal to unit 5's expected documents on the JVM and in the browser",
          "`../architecture.md` §3, A20 — that what one kind counts, orders, rounds and words comes out the same in both languages is still to be shown"
        ],
        "source": "`../architecture.md` §3, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "with-kotlin-unit",
          "name": "The Kotlin code left to #18",
          "verdict": "accepted",
          "why": "The JavaScript code is written first, from the template; the Kotlin code is then written to what it gives.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The same board in Kotlin is left to #18, which is held to the expected documents this unit commits.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Source Tab, which shows the data file as text; its form as elements belongs to follow-up F7 of the design. · A command that writes a data file's document: unit `js-tooling` (#12). · The same board in Kotlin: unit `kotlin-work-board` (#18). · The organization work board and the issue and tracking boards: #9 to #11. · The skill's own renderer of the HTML board, which stays as it is. · Following a live run, sound, the theme and what a browser remembers, which belong to the renderers and the applications. · A schema of the data's shapes. The kind's code states what it reads.",
              "hash": "a90d66804b4e"
            }
          }
        ],
        "defense": "Left for later: the Kotlin library does not exist yet. What #18 is held to is committed here, the three boards' data and their expected documents, with the rules they rest on.",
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
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "No Kotlin code was written; the three expected documents that #18's tree must equal stand in the contract.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Four siblings have landed, [#4][i4] to [#7][i7], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "b22867f69b72"
            }
          }
        ]
      }
    },
    {
      "id": "html-board",
      "group": "Left for later",
      "name": "The HTML board's own renderer",
      "system": "dashboards-js",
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
            "text": "The skill's own renderer of the HTML board stays as it is.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Source Tab, which shows the data file as text; its form as elements belongs to follow-up F7 of the design. · A command that writes a data file's document: unit `js-tooling` (#12). · The same board in Kotlin: unit `kotlin-work-board` (#18). · The organization work board and the issue and tracking boards: #9 to #11. · The skill's own renderer of the HTML board, which stays as it is. · Following a live run, sound, the theme and what a browser remembers, which belong to the renderers and the applications. · A schema of the data's shapes. The kind's code states what it reads.",
              "hash": "a90d66804b4e"
            }
          }
        ],
        "defense": "Left for later: the HTML board moves onto the kind's tree with the design's follow-ups F2 to F4, once the boards' code stands in this repository.",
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
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The skill's template was not touched, and it has not changed since the commit this unit was ported from.",
            "ref": "consequences.md#8-the-plans-assumptions-and-follow-ups-as-built",
            "excerpt": {
              "ref": "consequences.md#8-the-plans-assumptions-and-follow-ups-as-built",
              "heading": "8. The plan's assumptions and follow-ups, as built",
              "paragraph": "No assumption of `plan.md` has failed.",
              "hash": "d34e39a8a669"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "none": null,
    "summary": "The first kind of board is added to `dashboards-js`, with 22 new modules under `src/boards/`, and three fixture boards with their expected documents to the contract. `boardKinds`, exported already, holds its first kind. Nothing is published, no version moves, and the package's exports, its dependencies and the contract's schemas do not change.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The kinds of board that follow in JavaScript (#9 to #11)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "Each stands in `src/boards/<kind>/`, is pure, checks every value through the shared reading and returns its faults under this kind's rules. The names of steps and reviews, the days and the sentences are the shared modules'.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The tooling (#12) and the first release (#13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "`elements` has a first kind to run, whose failure carries every problem of the data at once. This kind is the first that release ships, Experimental with the registry.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Kotlin library's units (#15, #16 and #18)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Three more documents are read and written alike, the largest of the contract. #18's tree equals them element for element, and rests on the same rules: whole numbers, the order of strings, days in UTC.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Compose applications (#25, #26 and #29)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "What this board leaves to a renderer is listed: the zone of a time, the hour marks of the clock, the selection. Disclosures one in another to 32 levels, Tabs in a Group inside a Tab and a canvas whose Lines give their own points are new to the contract's documents.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The dashboards skill",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its template stays as it is and keeps drawing the HTML board. Until F2 to F4 land, a change to that board has one more place to be made: this kind.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "The commands and the workflow do not change. A change to the kind that alters an expected document fails the deterministic set until the document is written anew and read in the preview.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository",
        "system": "dashboards",
        "need": "none",
        "summary": "Nothing to adopt: no code here makes a work board's display, and the preview takes nothing from the kinds' code.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The dashboards skill",
        "system": null,
        "need": "optional",
        "summary": "Its guidance gains the kinds of this package as one more place a change to a board is made. Nothing here waits for it.",
        "link": "consequences.md#5-neighbouring-issues"
      }
    ],
    "api": [
      {
        "surface": "The kind `work-board` in `boardKinds`, for the schema `work-board/1`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "dashboards-js-board-kinds",
        "summary": "`boardKindOfDocument(boardKinds, data)` finds it where it found none. The registry takes further kinds, and no new name is exported.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The tree's keys, its words and its arrangement",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "A consumer draws the tree and does not read the form of its keys.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The rule ids of the data's problems",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "Six, from `data-document` to `tree-depth`; a later rule is added beside them.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The three fixture boards and their expected documents",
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
    "changes": [
      {
        "entry": "downstream.5",
        "what": "The tests that hold the kind reach further than planned: a deterministic file for each of six more shared modules, and an end-to-end case from a board's data to its page.",
        "why": "They came with the fixes of the first two reviews.",
        "when": "Corrections of Quality Reviews 1 and 2",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "what": "Two follow-ups added: how a loop of waits is counted and drawn, and an issue with no title of its own shown by its number alone in some displays.",
        "why": "The loop's figure and Arrows are the template's own reckoning, ported as it is, so the template changes first; the other is left to the next change of those displays.",
        "when": "Recording the build",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "entry": "downstream.2",
        "what": "#18 is held to the build where it departs from the plan's tables, three times where no expected document shows it: an odd backtick, the Legend's entry for a review not used, and the line of a run with no recorded times.",
        "why": "The build took the template's rule in each place, and a rule no document of the contract exercises could be read differently in the two languages.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.3",
        "what": "The path of an `openFile` is a file's name as it stands: the desktop's Opener (#22) and the web application (#29) decode nothing in it. This is the third follow-up the build adds.",
        "why": "An address whose dots are written percent-encoded names a file inside the repository; a renderer that decoded it could follow the dots out of it.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "what": "A known gap recorded: a large board that never came to its end would hang the nonfunctional set and name no case.",
        "why": "A time limit given to a case ends no code that does not give way; the workflow's 15 minutes for each job end it in continuous integration.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request, on Linux and on Windows, passed before the merge.",
        "why": "The build had been measured only on Windows and on a later Node.",
        "when": "#8 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "what": "The follow-up on the state boards is met: they show the registry's first kind and the code under `src/boards/`.",
        "why": "They said that no kind is shipped until the Document step brought them up to the build.",
        "when": "#8 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ],
    "dump": {
      "computed": {
        "base": "ac64cde",
        "merge": "0932371",
        "from": "git"
      },
      "dumps": []
    }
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
    "base": "main"
  },
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-25",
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
        "state": "OPEN"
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
      "name": "An issue with no title of its own shown by the title its group or roadmap gives, in every display",
      "note": "At the next change to the run record, the clock, Blocking or a day's entry."
    },
    {
      "name": "How a loop of waits is counted and drawn",
      "note": "In the skill's template first, then here with the expected document."
    },
    {
      "name": "The other kinds of board, each with its fixture board",
      "note": "#9 to #11."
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
      "name": "The clause on this package's kinds in the skill's guidance",
      "note": "In the skill's repository, when this unit lands."
    },
    {
      "name": "The clock's hours, midnights and days in the reader's own zone",
      "note": "The Compose renderer, #25 and #26."
    },
    {
      "name": "A file's path taken as it stands, with nothing in it decoded, by whatever opens or names the file",
      "note": "The desktop's Opener, #22, and the web application, #29."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the eight stages, the reading of the data, every display, the fixture boards and the test plan"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, what binds the later units, its follow-ups and its known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements, the read-through and the departures from the plan"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the landings of #5, #6 and #7 leave this unit, written at the start of this unit's run. Where the design weighs no alternative, a Row holds the one option it settles. This unit had no question to research; its interview adds two options to the fixture boards' Row.",
    "corrections": [
      {
        "what": "A Quality Review was recorded at 2026-12-25 22:53:00 UTC: The time was written without reading the clock and lay after the event was applied; 22:50:40Z is when the pass returned, from its start and its duration. It is recorded at 22:50:40 UTC; the visits it bounds (remediation, qa) and the review's time move with it.",
        "when": "2026-12-25",
        "retime": {
          "event": "qa-pass",
          "from": "2026-12-25T22:53:00Z",
          "to": "2026-12-25T22:50:40Z"
        }
      }
    ]
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html",
    "7": "../7-js-preview/dashboard.html",
    "9": "../9-js-org-work-board/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards-js-board-kinds": "../../../dashboards/dashboards-js-board-kinds/index.html",
      "dashboards": "../../../dashboards/index.html",
      "dashboards-js-board-definitions": "../../../dashboards/dashboards-js-board-definitions/index.html"
    }
  }
}
);
