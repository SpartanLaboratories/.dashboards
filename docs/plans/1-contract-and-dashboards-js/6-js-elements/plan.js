/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 6,
  "slug": "6-js-elements",
  "folder": "docs/plans/1-contract-and-dashboards-js/6-js-elements",
  "kind": "issue",
  "title": "Elements and the board-kind registry, in JavaScript",
  "issueTitle": "Elements and the board-kind registry, in JavaScript",
  "function": "Elements builds a board's elements as a tree of plain immutable values, one constructor per element kind, and checks a tree or a `board-elements/1` document against the contract, returning a list of problems. Board kinds is the registry that names each kind of board and its data documents, and tells a data document's kind by the schema it names. This unit builds both in `dashboards-js`, with no kind registered, and tests them on the contract's documents. It also takes up two follow-ups the contract left: reading again which names Windows reserves, and recording the contract's runs of continuous integration. It is unit 3 of #1 and lands after #5.",
  "status": "built",
  "sized": "2026-12-20T23:06:42Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-6-js-elements",
  "baseline": {
    "ref": "main",
    "sha": "405e6ac7a551a2d695305948a09c62cb4cbef61b",
    "date": "2026-12-20"
  },
  "asBuilt": {
    "sha": "58e74a68e06e345a8272b4b0446dcf01cae05737",
    "merge": "58e74a68e06e345a8272b4b0446dcf01cae05737",
    "pr": 39,
    "date": "2026-12-22",
    "at": "2026-12-22T19:20:08Z",
    "commits": [
      {
        "sha": "c290876",
        "at": "2026-12-22T14:40:36Z",
        "step": "research"
      },
      {
        "sha": "0ca8cdf",
        "at": "2026-12-22T14:59:16Z",
        "step": "research"
      },
      {
        "sha": "67912df",
        "at": "2026-12-22T15:10:12Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "405e6ac",
        "merge": "58e74a6",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 123,
        "add": 52740,
        "del": 7337,
        "byKind": {
          "code": {
            "files": 85,
            "add": 8201,
            "del": 10
          },
          "build": {
            "files": 1,
            "add": 3,
            "del": 0
          },
          "documents": {
            "files": 12,
            "add": 3313,
            "del": 28
          },
          "boards": {
            "files": 25,
            "add": 41223,
            "del": 7299
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 33,
          "add": 44428,
          "del": 7311,
          "kinds": {
            "documents": 3217,
            "boards": 48522
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 23,
              "add": 39157,
              "del": 7221,
              "kinds": {
                "documents": 3217,
                "boards": 43161
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 20,
                  "add": 37612,
                  "del": 6987,
                  "kinds": {
                    "documents": 3217,
                    "boards": 41382
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/",
                      "files": 10,
                      "add": 23254,
                      "del": 0,
                      "kinds": {
                        "documents": 3173,
                        "boards": 20081
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/5-contract/",
                      "files": 4,
                      "add": 5996,
                      "del": 3138,
                      "kinds": {
                        "documents": 44,
                        "boards": 9090
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/",
                      "files": 3,
                      "add": 6,
                      "del": 3,
                      "kinds": {
                        "boards": 9
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 10,
              "add": 5271,
              "del": 90,
              "kinds": {
                "boards": 5361
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-elements/",
                  "files": 3,
                  "add": 2557,
                  "del": 0,
                  "kinds": {
                    "boards": 2557
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 3,
                  "add": 2493,
                  "del": 0,
                  "kinds": {
                    "boards": 2493
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 72,
          "add": 7990,
          "del": 8,
          "kinds": {
            "code": 7995,
            "build": 3
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 49,
              "add": 4287,
              "del": 8,
              "kinds": {
                "code": 4295
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 17,
                  "add": 2181,
                  "del": 0,
                  "kinds": {
                    "code": 2181
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/elements/",
                      "files": 13,
                      "add": 1952,
                      "del": 0,
                      "kinds": {
                        "code": 1952
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/component/kinds/",
                      "files": 3,
                      "add": 229,
                      "del": 0,
                      "kinds": {
                        "code": 229
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 18,
                  "add": 1495,
                  "del": 8,
                  "kinds": {
                    "code": 1503
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/elements/",
                      "files": 8,
                      "add": 833,
                      "del": 0,
                      "kinds": {
                        "code": 833
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/kinds/",
                      "files": 4,
                      "add": 140,
                      "del": 0,
                      "kinds": {
                        "code": 140
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/contract/",
                      "files": 3,
                      "add": 104,
                      "del": 5,
                      "kinds": {
                        "code": 109
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 11,
                  "add": 392,
                  "del": 0,
                  "kinds": {
                    "code": 392
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/elements/",
                      "files": 8,
                      "add": 310,
                      "del": 0,
                      "kinds": {
                        "code": 310
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/deterministic/kinds/",
                      "files": 2,
                      "add": 82,
                      "del": 0,
                      "kinds": {
                        "code": 82
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 3,
                  "add": 219,
                  "del": 0,
                  "kinds": {
                    "code": 219
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/nonfunctional/elements/",
                      "files": 2,
                      "add": 219,
                      "del": 0,
                      "kinds": {
                        "code": 219
                      },
                      "system": "dashboards-js"
                    }
                  ]
                }
              ]
            },
            {
              "path": "dashboards-js/src/",
              "files": 22,
              "add": 3700,
              "del": 0,
              "kinds": {
                "code": 3700
              },
              "system": null,
              "systems": 3,
              "children": [
                {
                  "path": "dashboards-js/src/elements/",
                  "files": 16,
                  "add": 3041,
                  "del": 0,
                  "kinds": {
                    "code": 3041
                  },
                  "system": "dashboards-js-elements"
                },
                {
                  "path": "dashboards-js/src/kinds/",
                  "files": 5,
                  "add": 279,
                  "del": 0,
                  "kinds": {
                    "code": 279
                  },
                  "system": "dashboards-js-board-kinds"
                }
              ]
            }
          ]
        },
        {
          "path": "contract/",
          "files": 15,
          "add": 235,
          "del": 13,
          "kinds": {
            "code": 216,
            "documents": 32
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 13,
              "add": 212,
              "del": 0,
              "kinds": {
                "code": 212
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/board-elements/",
                  "files": 13,
                  "add": 212,
                  "del": 0,
                  "kinds": {
                    "code": 212
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/board-elements/invalid/",
                      "files": 12,
                      "add": 140,
                      "del": 0,
                      "kinds": {
                        "code": 140
                      },
                      "system": "contract"
                    }
                  ]
                }
              ]
            },
            {
              "path": "contract/schema/",
              "files": 1,
              "add": 2,
              "del": 2,
              "kinds": {
                "code": 4
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/schema/board-elements/",
                  "files": 1,
                  "add": 2,
                  "del": 2,
                  "kinds": {
                    "code": 4
                  },
                  "system": "contract"
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/dashboard.html",
          "add": 10458,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.js",
          "add": 4813,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.json",
          "add": 4810,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 2820,
          "del": 1304,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 2768,
          "del": 1271,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 2768,
          "del": 1271,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/dashboard.html",
          "add": 1988,
          "del": 1042,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/plan.js",
          "add": 1988,
          "del": 1042,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/plan.json",
          "add": 1988,
          "del": 1042,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-elements/index.html",
          "add": 2455,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-kinds/index.html",
          "add": 2410,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.md",
          "add": 1232,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 515,
          "del": 78,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 515,
          "del": 78,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 515,
          "del": 78,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/research/value-or-problems.md",
          "add": 457,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/elements/types.js",
          "add": 435,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/final-implementation.md",
          "add": 395,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/elements/build.js",
          "add": 386,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/src/index.js",
          "add": 380,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/elements/build.test.js",
          "add": 374,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/elements.js",
          "add": 353,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/research/calendar-stamp-pattern.md",
          "add": 330,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/elements/rules.js",
          "add": 323,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/test/component/elements/reading.test.js",
          "add": 321,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/reading.js",
          "add": 319,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/src/elements/forms.js",
          "add": 310,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/test/gating/elements/validate.test.js",
          "add": 307,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/research/README.md",
          "add": 274,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/elements/rules.test.js",
          "add": 259,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md",
          "add": 243,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/research/windows-reserved-names.md",
          "add": 242,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/src.test.js",
          "add": 234,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/elements/elements.test.js",
          "add": 231,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 140,
          "del": 67,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/elements/forms.test.js",
          "add": 200,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/index.test.js",
          "add": 171,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/nonfunctional/elements/validate.test.js",
          "add": 153,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/kinds/registry.js",
          "add": 151,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-kinds"
        },
        {
          "path": "dashboards-js/test/component/elements/patterns.test.js",
          "add": 149,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/names.js",
          "add": 147,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/src/elements/refusal.js",
          "add": 147,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/test/component/kinds/registry.test.js",
          "add": 143,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/elements/validate.test.js",
          "add": 137,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/order.js",
          "add": 126,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/test/component/elements/refusal.test.js",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/patterns.js",
          "add": 107,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "dashboards-js/test/gating/elements/build.test.js",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/elements/problem.js",
          "add": 101,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-elements"
        },
        {
          "path": "docs/dashboards/dashboards-js-elements/workspace.dsl",
          "add": 94,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 73,
        "add": 2344,
        "del": 64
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
    "step": "landed",
    "since": "2026-12-22T19:24:57Z",
    "updated": "2026-12-22T19:24:57Z",
    "detail": "Landed in PR #39.",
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
    "plan": null,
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
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-22T19:24:57Z"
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
      ],
      "document": [
        {
          "since": "2026-12-22T17:41:52Z",
          "ended": "2026-12-22T19:15:24Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-22T19:13:43Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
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
          "held": true,
          "asked": [
            {
              "text": "Land the branch now that every finding of the third review is fixed?",
              "options": [
                "Land it",
                "Hold it"
              ],
              "answer": null,
              "asked": "2026-12-22T19:15:24Z",
              "answered": "2026-12-22T19:16:57Z"
            }
          ]
        },
        {
          "since": "2026-12-22T19:16:57Z",
          "ended": "2026-12-22T19:17:14Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T19:16:57Z"
          },
          "detail": "The landing was approved at the version-control console and goes ahead.",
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
          "held": true,
          "asked": [
            {
              "text": "Land with the last fixes unreviewed, have them reviewed once more, or hold?",
              "options": [
                "Land",
                "Review once more",
                "Hold"
              ],
              "answer": null,
              "asked": "2026-12-22T19:17:14Z",
              "answered": "2026-12-22T19:18:33Z"
            }
          ]
        },
        {
          "since": "2026-12-22T19:18:33Z",
          "ended": "2026-12-22T19:21:29Z",
          "endedBy": "landed",
          "to": "merge",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T19:18:33Z"
          },
          "detail": "The landing is approved with the last fixes unreviewed, and is running.",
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
          }
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T19:21:29Z",
          "ended": "2026-12-22T19:24:57Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-22T19:21:29Z"
          },
          "detail": "Landed in PR #39."
        }
      ]
    },
    "next": null,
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
        "since": "2026-12-22T04:16:32Z",
        "ended": "2026-12-22T14:35:56Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-22T17:26:29Z",
        "ended": "2026-12-22T17:37:10Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-22T19:15:24Z",
        "ended": "2026-12-22T19:16:57Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-22T19:17:14Z",
        "ended": "2026-12-22T19:18:33Z",
        "by": "halted"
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
      },
      {
        "step": "document",
        "text": "Land the branch now that every finding of the third review is fixed?",
        "options": [
          "Land it",
          "Hold it"
        ],
        "answer": null,
        "asked": "2026-12-22T19:15:24Z",
        "answered": "2026-12-22T19:16:57Z"
      },
      {
        "step": "document",
        "text": "Land with the last fixes unreviewed, have them reviewed once more, or hold?",
        "options": [
          "Land",
          "Review once more",
          "Hold"
        ],
        "answer": null,
        "asked": "2026-12-22T19:17:14Z",
        "answered": "2026-12-22T19:18:33Z"
      }
    ],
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
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "unit 3's gaps, from the design's module 1 and its decomposition, and what the contract's landing leaves this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the design's choices for Elements and Board kinds and the alternatives it weighed"
    },
    {
      "column": "gap",
      "label": "Gap researched",
      "date": "2026-12-22",
      "ref": "research/README.md#summary",
      "note": "three questions verified: the names Windows reserves, the stamp's calendar as a pattern, and a value or its problems; their findings added to four Rows' gaps"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-22",
      "ref": "plan.md",
      "note": "eight stages, from the contract's stamp to the checks, with what the change leaves for the later units in consequences.md"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-22",
      "ref": "research/README.md#summary",
      "note": "the alternatives the plan and its research weighed: the stamp's pattern, the form of an outcome and of a problem's ids, and the top level's name"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #39",
      "note": "merged as 58e74a6"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (three design decisions of the interview)"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research started: `windows-reserved-names`, `calendar-stamp-pattern`, `value-or-problems`"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research returned: `windows-reserved-names`",
      "ref": "research/windows-reserved-names.md"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research returned: `value-or-problems`",
      "ref": "research/value-or-problems.md"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research returned: `calendar-stamp-pattern`",
      "ref": "research/calendar-stamp-pattern.md"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-22",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice holds against the contract and the package as they landed, so the design stands unchanged; Microsoft's list keeps the key rule as it is, and the stamp's pattern will state the calendar."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan builds the constructors, the validation and an empty registry in eight stages, with the contract's stamp and nine new invalid documents in its first."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — Three more invalid documents complete the refusal of a stamp's month and minute and of a tone that is no string, the test of src/ takes its own path, and every planted failure is one a list catches, so the plan is accepted."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record the package's first source and tests, the stricter stamp and twelve new invalid documents, what binds each later unit, nine follow-ups and four known gaps, among them a key segment lpt0 that Git for Windows refuses to check out."
    },
    {
      "date": "2026-12-22",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Branch `feat/issue-6-js-elements` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S1 done; S2 current: The forms the package holds"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S2 done; S3 current: The constructors"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S3 done; S4 current: The validation"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S4 done; S5 current: The registry of board kinds"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S5 done; S6 current: The entry point"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "S6 done; S7 current: The documents"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 14 findings (8 minor, 6 other; 10 test, 4 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction: Fix the review's findings current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction: 1 stage done; Review again current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 14 findings (14 other; 13 test, 1 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: Fix the second review's findings current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Review a third time current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: changes requested, 11 findings (8 minor, 3 other; 9 test, 2 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at Correction: waiting on you (What happens to the work: Quality Review 3 still asks for changes, and the work stands uncommitted on the branch.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 3"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The landing waits for a yes at the version-control console, because the last review verdict asked for changes.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The landing still waits for an answer at the version-control console; none has been given there yet.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landed in PR #39, merge 58e74a6",
      "ref": "PR #39"
    }
  ],
  "rows": [
    {
      "id": "constructors",
      "group": "Elements",
      "name": "One constructor per element kind",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing builds a board's elements as a tree. `dashboards-js` holds no source yet, and the boards' templates build their markup straight from the data in inline script.",
        "evidence": [
          "`README.md:12` at 405e6ac — `dashboards-js` \"holds no source yet\"",
          "`../architecture.md` §2.1 — the renderer inline in each of the five templates",
          "`../architecture.md` §7 — the code of each kind of board calls the element constructors, the contract at that seam"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "constructor-per-kind",
          "name": "One constructor per element kind, each returning a plain immutable value: plain JavaScript in ES modules, its types written by hand as JSDoc and checked in continuous integration, with no dependency at run time, reading no file and no clock",
          "verdict": "accepted",
          "why": "The code needs nothing at run time and can later run in a board's own script; each language writes its types of the contract's documents by hand and is held to the same schemas and documents.",
          "source": "`../architecture.md` §6.1, §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "kotlin-to-js",
          "name": "One Kotlin source, compiled to JavaScript for the HTML boards",
          "verdict": "declined",
          "why": "It needs a Kotlin/JS target, puts a Kotlin build in front of scripts that run today with Node alone, and puts the Kotlin runtime into boards that must stay self-contained.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the JavaScript module were to be retired."
        },
        {
          "id": "generated-types",
          "name": "The types generated from the schema, or the schema from the types",
          "verdict": "declined",
          "why": "It removes one way to drift but adds a generator to the build; the closed vocabulary keeps the contract small enough to write twice and hold to its documents.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the contract is no longer small enough to write twice."
        },
        {
          "id": "trees-on-disk",
          "name": "Trees of elements made once and kept on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its trees in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If making a tree were slow (A7), or if a program that cannot run the code that makes a tree had to draw boards."
        },
        {
          "id": "other-top-level-names",
          "name": "The top level's constructor named `board`, `tree` or `boardTree`",
          "verdict": "declined",
          "why": "`board` would be taken for a kind of board, and `tree` and `boardTree` name the value by a word the design keeps for what a kind's code returns; `boardElements` is the camel-case form of the schema it writes.",
          "source": "plan.md, The constructors",
          "link": "plan.md#the-constructors"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One constructor is written for each of the 31 kinds of element, the 7 marks, the 7 actions and the 4 placements, each named as the kind it writes.",
            "ref": "plan.md#the-constructors",
            "excerpt": {
              "ref": "plan.md#the-constructors",
              "heading": "The constructors",
              "paragraph": "(Row `constructors`.)",
              "hash": "8c286942e15f"
            }
          },
          {
            "text": "One more constructor, `boardElements`, writes the top level of a `board-elements/1` document.",
            "ref": "plan.md#the-constructors",
            "excerpt": {
              "ref": "plan.md#the-constructors",
              "heading": "The constructors",
              "paragraph": "(Row `constructors`.)",
              "hash": "8c286942e15f"
            }
          },
          {
            "text": "Each constructor takes one object holding the form's fields as the document writes them, `kind` aside.",
            "ref": "plan.md#the-constructors",
            "excerpt": {
              "ref": "plan.md#the-constructors",
              "heading": "The constructors",
              "paragraph": "(Row `constructors`.)",
              "hash": "8c286942e15f"
            }
          },
          {
            "text": "A constructor throws a `TypeError` naming itself and the field when its argument breaks its kind's form.",
            "ref": "plan.md#the-constructors",
            "excerpt": {
              "ref": "plan.md#the-constructors",
              "heading": "The constructors",
              "paragraph": "(Row `constructors`.)",
              "hash": "8c286942e15f"
            }
          },
          {
            "text": "The code is plain JavaScript in ES modules with JSDoc types, and imports no package and reads no file and no clock.",
            "ref": "plan.md#design",
            "excerpt": {
              "ref": "plan.md#design",
              "heading": "Design",
              "paragraph": "The unit adds two folders of source and the tests that hold them, and edits the contract's files for three follow-ups. The two systems are pure: nothing under `src/` reads a file or a clock, imports a package or a Node module, or reaches `contract/`, so that the same code can later run in a board's own script. What the package needs from the contract (its patterns, its names, the fields of its forms) it holds as its own copies, and gating tests hold each copy to the schema.",
              "hash": "7d68088d7130"
            }
          }
        ],
        "defense": "One system, Elements, as plain JavaScript: 50 one-line constructors over one shared builder, each named as the kind it writes, so a board's elements are built in the caller's own code and checked by the type check before they run. A refusal is a programmer error and throws; nothing returns a result.",
        "steps": [
          {
            "id": "S3.elements",
            "what": "Write the 31 element constructors, the 7 marks, the 7 actions and the 4 placements, each a one-line wrapper of the builder cast to its kind's type.",
            "files": [
              "dashboards-js/src/elements/elements.js",
              "dashboards-js/src/elements/marks.js",
              "dashboards-js/src/elements/actions.js",
              "dashboards-js/src/elements/placements.js"
            ],
            "check": "their component tests pass; S8: each case is seen failing once on its planted change",
            "link": "plan.md#s3--the-constructors"
          },
          {
            "id": "S3.board",
            "what": "Write `boardElements`, which writes `schema` itself and takes a board kind id, the title and the lists.",
            "files": [
              "dashboards-js/src/elements/board.js"
            ],
            "check": "`board.test.js` passes: the minimal valid document is rebuilt equal",
            "link": "plan.md#dashboards-jssrcelements"
          },
          {
            "id": "S6.index",
            "what": "Re-export the 50 constructors from the package's one entry point, named in `package.json`'s `exports` alone.",
            "files": [
              "dashboards-js/src/index.js",
              "dashboards-js/package.json"
            ],
            "check": "`index.test.js` and `package.test.js` pass; a deep path is refused",
            "link": "plan.md#s6--the-entry-point"
          }
        ],
        "tests": [
          "component — `test/component/elements/elements.test.js`, `marks.test.js`, `actions.test.js`, `placements.test.js` and `board.test.js`: each kind's minimal value, each required field missing refused by constructor and field, a field of another kind refused, and each kind's own fields",
          "gating — `test/gating/index.test.js`: exactly the 50 constructors exported under their kinds' names, and every valid document rebuilt through them equal to the document"
        ],
        "risks": [
          "`Text` and `Image` are the names of DOM globals in a browser; an import binding shadows them in its module, which is legal, and the JSDoc says so.",
          "The 50 names, the registry's and `validate` share one namespace at the entry point; `index.test.js` holds them distinct.",
          "The type check on a table-driven builder may need a cast the compiler reads otherwise (A1); no run-time behaviour changes."
        ],
        "source": "plan.md, The constructors, S3 and S6",
        "link": "plan.md#the-constructors"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "The 31 element constructors, the 7 marks, the 7 actions and the 4 placements are in `elements.js`, `marks.js`, `actions.js` and `placements.js` under `src/elements/`, each named as the kind it writes and a one-line wrapper of the one builder in `build.js`; the entry point `src/index.js` re-exports them, with the type of each element, part, mark, action and placement beside the forms of a tree, a problem and a board kind."
          },
          {
            "text": "`boardElements`, in `board.js`, writes the top level of a `board-elements/1` document, its `schema` included; every valid document of the contract, rebuilt through the entry point's constructors, equals the document, frozen and kind first, and passes `validate`.",
            "state": "as-planned"
          },
          {
            "text": "Each takes one object of its form's fields as the document writes them, `kind` aside.",
            "state": "as-planned"
          },
          {
            "state": "amended",
            "text": "Each throws a `TypeError` naming itself and the field at the first break of its kind's form, a break of text-or-time or bar-bounds and a hole in a list, read as an entry that is undefined, among them; a value too long for the pattern engine to test is refused the same way, as failing its pattern, and a data document's key more than twice the longest allowed is refused by its length alone, its characters never walked."
          },
          {
            "text": "The code is plain JavaScript in ES modules with JSDoc types; the manifest has no dependency at run time and exports the entry point alone, and a gating guard holds `src/elements/` and `src/kinds/` to imports of `src/` and to no file, clock, randomness, network or timer.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The entry point re-exports the types of parts, marks, actions, placements and each element besides those first planned.",
            "why": "So that a consumer can name every type the constructors and the validation take and give from the entry point alone, no deeper path of the package being reachable.",
            "when": "the Correction of Quality Review 1"
          },
          {
            "what": "A value the pattern engine cannot test is refused as failing its pattern.",
            "why": "Quality Review 2 found that a pattern test could still throw on a value of several million characters; the refusal now names the constructor and the field, as every other one does.",
            "when": "the Correction of Quality Review 2"
          },
          {
            "what": "A data document's key is counted by code point only when its length could be within the maximum.",
            "why": "Quality Review 3 found that counting the characters of a string of millions could end the process; a code point is one or two units, so a value of more than twice the most units is too long whatever it holds.",
            "when": "the Correction of Quality Review 3"
          }
        ]
      }
    },
    {
      "id": "writer-form",
      "group": "Elements",
      "name": "What a tree is written as",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No code writes a `board-elements/1` document. The contract states the writer's form, and only its hand-written documents keep it.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — what a writer does is held by the writers' own tests, this unit's first among them",
          "`contract/README.md` at 405e6ac, \"The rule for versions\" — a writer puts `kind` first and leaves out every field at its default"
        ],
        "source": "`../5-contract/consequences.md` §7",
        "link": "../5-contract/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "writers-form",
          "name": "The writer's form: `kind` first in every element, mark, action and placement, every field at its default left out and never written as `null`, stamps to the whole second, and a key on every element that stays the same while the element does",
          "verdict": "accepted",
          "why": "A document written twice from the same data comes out alike, and a key that stays the same keeps what is open on a board open across a rewrite.",
          "source": "`../architecture.md` §6.1; `contract/README.md`",
          "link": "../architecture.md#61-the-contract-contract"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A constructor writes `kind` first, then the shared fields and the kind's own fields in the schema's order.",
            "ref": "plan.md#the-writers-form",
            "excerpt": {
              "ref": "plan.md#the-writers-form",
              "heading": "The writer's form",
              "paragraph": "(Row `writer-form`.)",
              "hash": "1425f21e3f80"
            }
          },
          {
            "text": "A constructor leaves out every field at its default and writes no `null`.",
            "ref": "plan.md#the-writers-form",
            "excerpt": {
              "ref": "plan.md#the-writers-form",
              "heading": "The writer's form",
              "paragraph": "(Row `writer-form`.)",
              "hash": "1425f21e3f80"
            }
          },
          {
            "text": "A constructor's value is a copy of its argument, frozen at every depth.",
            "ref": "plan.md#the-writers-form",
            "excerpt": {
              "ref": "plan.md#the-writers-form",
              "heading": "The writer's form",
              "paragraph": "(Row `writer-form`.)",
              "hash": "1425f21e3f80"
            }
          },
          {
            "text": "`Text`'s `time` takes a stamp string alone, which the stamp's pattern holds to the whole second.",
            "ref": "plan.md#the-constructors",
            "excerpt": {
              "ref": "plan.md#the-constructors",
              "heading": "The constructors",
              "paragraph": "(Row `constructors`.)",
              "hash": "8c286942e15f"
            }
          }
        ],
        "defense": "One builder writes every value in the writer's form from the package's own table of the contract's forms, so a document written twice from the same data comes out alike. The value is a frozen copy that shares nothing with its argument.",
        "steps": [
          {
            "id": "S2.forms",
            "what": "Write the package's table of the contract's forms, their fields in the schema's order with their types and defaults.",
            "files": [
              "dashboards-js/src/elements/forms.js"
            ],
            "check": "`forms.test.js` holds each form's fields, order, required fields and defaults equal to the schema",
            "link": "plan.md#s2--the-forms-the-package-holds"
          },
          {
            "id": "S3.build",
            "what": "Write the builder: `kind` first, each default left out, a deep frozen copy, and the two rules within one element.",
            "files": [
              "dashboards-js/src/elements/build.js",
              "dashboards-js/src/elements/rules.js"
            ],
            "check": "the component and deterministic tests of `build.js` pass",
            "link": "plan.md#s3--the-constructors"
          }
        ],
        "tests": [
          "component — `test/component/elements/build.test.js`: the order of fields, each default left out, the copy and the freeze at every depth, and the refusals word for word",
          "deterministic — `test/deterministic/elements/build.test.js`: equal fields give equal values, and no argument is changed",
          "gating — `test/gating/elements/forms.test.js`: the forms table equal to the schema"
        ],
        "risks": [
          "Copying costs the size of each subtree: a chain built 100,000 deep would cost quadratically and recurse; the boards' trees are a few levels deep, and the builder can take a frozen child as it stands if a kind measures a cost.",
          "A hand-written child is copied as it is and may hold a default written out, which `validate` accepts; the writer's form holds only with constructors all the way down.",
          "A field named `__proto__` stays an own field, as the copy is built with `Object.fromEntries`."
        ],
        "source": "plan.md, The writer's form, S2 and S3",
        "link": "plan.md#the-writers-form"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The builder in `src/elements/build.js` writes `kind` first (the top level's `schema`, then its `kind`), then the fields in the order of the package's forms table, which is the schema's.",
            "state": "as-planned"
          },
          {
            "text": "It leaves out every field at its default, the tone of a mark, a part, a slot and a side that equals its holder's among them, and a field given as `undefined`; it writes no `null`.",
            "state": "as-planned"
          },
          {
            "state": "as-planned",
            "text": "Its value is a copy that shares nothing with the argument, frozen at every depth; a value that is not plain JSON, and a hole in a list at any depth, is refused with a `TypeError` naming its path."
          },
          {
            "text": "`Text`'s `time` takes a string alone, checked against the package's copy of the stamp pattern, which holds it to the whole second.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "validation",
      "group": "Elements",
      "name": "The check of a tree against the contract",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No reader of `board-elements/1` exists. The contract's tests hold its schemas and documents, and no code that refuses an invalid document for its rule at its place.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — until #6 and the Kotlin reader land, no reader exists to fail",
          "`contract/README.md` at 405e6ac, \"The rules beyond the schemas\" — eight rules for `board-elements/1` that JSON Schema cannot state",
          "`CONTRIBUTING.md:42-43` at 405e6ac — code under `src/` imports no package",
          "`dashboards-js/test/gating/contract/support.js:20-24` at 405e6ac — a problem's form, `rule`, `at` and `message`, held only by the contract's test support, for the rules beyond the schemas",
          "`research/value-or-problems.md` F4 — the contract's records name a problem by `keyword` or `rule` and `at`, as Ajv's `keyword` and `instancePath` do, and order the problems by their places in the document"
        ],
        "source": "`../architecture.md` §6.2; `research/value-or-problems.md`",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "problems-list",
          "name": "A check of a tree or a document that returns a list of problems, in the module's own code and importing no package: every requirement the schema states of what the reader knows, and the eight rules beyond the schema by id, each problem naming its rule or schema keyword and its place as a JSON Pointer, the places of a repeated key taken in the order of keys",
          "verdict": "accepted",
          "why": "Both languages' readers apply the same rules and refuse alike, so the JavaScript and the Kotlin reader are held to the same invalid documents, each refused for its rule at its place.",
          "source": "`../architecture.md` §6.2; `../5-contract/consequences.md` §4",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "closed-id-unions",
          "name": "A problem's `keyword` and `rule` typed as closed unions of their ids",
          "verdict": "declined",
          "why": "A kind's code chooses rule ids for its own data, and a closed union would make every rule the contract adds within its major a break of a consumer's exhaustive check; the ids are listed in the JSDoc instead.",
          "source": "plan.md, The validation; research/README.md, A value or its problems",
          "link": "plan.md#the-validation"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`validate` reads a parsed document as a reader of the contract does and returns every problem, never throwing for a JSON value.",
            "ref": "plan.md#the-validation",
            "excerpt": {
              "ref": "plan.md#the-validation",
              "heading": "The validation",
              "paragraph": "(Row `validation`.)",
              "hash": "6d498f5b1943"
            }
          },
          {
            "text": "Each problem names its schema keyword or its rule, its place as a JSON Pointer, and words for a person.",
            "ref": "plan.md#the-validation",
            "excerpt": {
              "ref": "plan.md#the-validation",
              "heading": "The validation",
              "paragraph": "(Row `validation`.)",
              "hash": "6d498f5b1943"
            }
          },
          {
            "text": "The problems come in the order of their places in the document, the schema's before the rules' at one place.",
            "ref": "plan.md#the-validation",
            "excerpt": {
              "ref": "plan.md#the-validation",
              "heading": "The validation",
              "paragraph": "(Row `validation`.)",
              "hash": "6d498f5b1943"
            }
          },
          {
            "text": "The eight rules beyond the schema are checked as the contract states them, and held document by document to the contract's own tests.",
            "ref": "plan.md#the-validation",
            "excerpt": {
              "ref": "plan.md#the-validation",
              "heading": "The validation",
              "paragraph": "(Row `validation`.)",
              "hash": "6d498f5b1943"
            }
          }
        ],
        "defense": "A pure function in three steps, reading, rules and order, with iterative walks, so a document's depth costs heap and not stack. What a document breaks is an expected failure and is returned as a frozen list; it never throws.",
        "steps": [
          {
            "id": "S2.problem",
            "what": "Write the form of a problem and its two builders, and the words of a refusal in one place.",
            "files": [
              "dashboards-js/src/elements/problem.js",
              "dashboards-js/src/elements/refusal.js"
            ],
            "check": "the component tests of `problem.js` and `refusal.js` pass",
            "link": "plan.md#s2--the-forms-the-package-holds"
          },
          {
            "id": "S4.rules",
            "what": "Write the eight rules beyond the schema over what the reading collected.",
            "files": [
              "dashboards-js/src/elements/rules.js"
            ],
            "check": "`rules.test.js` passes, and `validate`'s rule problems equal the test helper's for every document",
            "link": "plan.md#s4--the-validation"
          },
          {
            "id": "S4.validate",
            "what": "Write the order of problems by their places, and `validate`, which reads, applies the rules and orders.",
            "files": [
              "dashboards-js/src/elements/order.js",
              "dashboards-js/src/elements/validate.js"
            ],
            "check": "the gating, component, deterministic and nonfunctional tests of `validate.js` pass",
            "link": "plan.md#s4--the-validation"
          }
        ],
        "tests": [
          "gating — `test/gating/elements/validate.test.js`: every valid, newer and invalid document against its record, the rule problems equal to the helper's, and the mutation case held to Ajv",
          "component — `test/component/elements/rules.test.js`, `order.test.js` and `validate.test.js`: each branch of each rule and the edges no document shows, the order, and no throw for any JSON value",
          "deterministic — `test/deterministic/elements/validate.test.js`: each document validated twice gives equal lists",
          "nonfunctional — `test/nonfunctional/elements/validate.test.js`: a document nested 100,000 levels deep and one with 100,000 elements"
        ],
        "risks": [
          "Ajv's errors for the twelve new documents are read from the contract's earlier runs, not run (A2); the first run of the contract's tests settles them, and the validation follows the records, not Ajv.",
          "In the mutation case Ajv may give other errors for a class of mutation than the contract measured (A3); such a class is left out with a line that says why, held by the component tests alone."
        ],
        "source": "plan.md, The validation and S4",
        "link": "plan.md#the-validation"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`validate(document)` in `src/elements/validate.js` reads a parsed document as a reader of the major reads it and returns every problem in one frozen list, gathered one at a time; it throws for no JSON value, one whose words cannot be written as text and a string of millions of characters among them, a string the pattern engine cannot test being refused as failing its pattern, and a data document's key more than twice the longest allowed by its length alone, its characters never walked; a header of 200,000 Chips and a chain of 200,000 Groups are read without throwing."
          },
          {
            "text": "Each problem is a frozen `schemaProblem` or `ruleProblem`, naming one of nine schema keywords or one of the eight rules, its place as a JSON Pointer and its words.",
            "state": "as-planned"
          },
          {
            "state": "deviated",
            "text": "`order.js` gathers the places of the problems into a tree of their segments and walks the document along that tree alone, iteratively, in the order its text holds them, so the order costs what the problems' places hold and not a place for every value; problems at one place keep their order, the schema's before the rules'."
          },
          {
            "text": "`rules.js` checks the eight rules over the elements `reading.js` reads, and a gating test holds its problems equal to the test helper's for every valid, newer and invalid document of the contract but the one that names another schema.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The places of problems are ordered without the planned map of every place, which is gone.",
            "why": "The review found that numbering a place for every value of the document made the order slow quadratically on deep documents; walking only the places the problems name keeps the same order at the cost of what the problems hold.",
            "when": "the Correction of Quality Review 1"
          },
          {
            "what": "A value the pattern engine cannot test is refused as failing its pattern.",
            "why": "Quality Review 2 found that a pattern test could still throw on a value of several million characters, where the validation throws for no JSON value.",
            "when": "the Correction of Quality Review 2"
          },
          {
            "what": "The patterns module exports `matches`, one function that tests a value against a pattern, beside the planned copies.",
            "why": "The constructors and the validation both test through it, so a value the engine cannot test is read the same way by each.",
            "when": "the Correction of Quality Review 2"
          },
          {
            "what": "A data document's key is counted by code point only when its length could be within the maximum.",
            "why": "Quality Review 3 found that counting the characters of a string of millions could end the process, where the validation returns every problem; the value is now refused with `maxLength` before any walk.",
            "when": "the Correction of Quality Review 3"
          }
        ]
      }
    },
    {
      "id": "reading-newer",
      "group": "Elements",
      "name": "The rule for versions, as a reader",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing reads a document by the rule for versions. A reader that refused a newer document, or accepted an invalid one, would pass every test the contract has today.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — each newer document accepted and each invalid one refused, held by the readers' own tests",
          "`contract/fixtures/board-elements/newer.json` at 405e6ac — eleven newer documents, recorded by the place the schema refuses",
          "`../architecture.md` §12 — the contract is shaped before any renderer draws it, and may change under the same major while it is Experimental"
        ],
        "source": "`../architecture.md` §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "reader-rule",
          "name": "Its major accepted and any other refused whole; a field, mark, action or placement it does not know ignored, and `at` and `size` on a child of a Group whose placement it does not know; the default for a tone, a text role or a state it does not know; an element of a kind it does not know read for its kind and its key alone, and of every element only the fields its kind takes",
          "verdict": "accepted",
          "why": "The contract grows by optional fields and new kinds that an older reader still draws, so each newer document is accepted, `unknown-kind.json`, whose Gauge holds an action, a mark and children, among them, and each invalid one is refused for its rule at its place.",
          "source": "`../architecture.md` §6.1, §9; `../5-contract/consequences.md` §4",
          "link": "../5-contract/consequences.md#4-sibling-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A document of another major is refused whole.",
            "ref": "plan.md#the-reading-of-a-newer-document",
            "excerpt": {
              "ref": "plan.md#the-reading-of-a-newer-document",
              "heading": "The reading of a newer document",
              "paragraph": "(Row `reading-newer`.)",
              "hash": "e0e209cc035d"
            }
          },
          {
            "text": "A field, mark, action or placement the reader does not know is ignored.",
            "ref": "plan.md#the-reading-of-a-newer-document",
            "excerpt": {
              "ref": "plan.md#the-reading-of-a-newer-document",
              "heading": "The reading of a newer document",
              "paragraph": "(Row `reading-newer`.)",
              "hash": "e0e209cc035d"
            }
          },
          {
            "text": "A tone, text role, state or other named value the reader does not know is read as its default.",
            "ref": "plan.md#the-reading-of-a-newer-document",
            "excerpt": {
              "ref": "plan.md#the-reading-of-a-newer-document",
              "heading": "The reading of a newer document",
              "paragraph": "(Row `reading-newer`.)",
              "hash": "e0e209cc035d"
            }
          },
          {
            "text": "A named value that is no string is refused as a field of the wrong type, and an invalid document of the contract shows it.",
            "ref": "plan.md#a-named-value-that-is-no-string",
            "excerpt": {
              "ref": "plan.md#a-named-value-that-is-no-string",
              "heading": "A named value that is no string",
              "paragraph": "(Row `reading-newer`.)",
              "hash": "d5d4dbaa1379"
            }
          },
          {
            "text": "An element of a kind the reader does not know is read for its kind and its key alone.",
            "ref": "plan.md#the-reading-of-a-newer-document",
            "excerpt": {
              "ref": "plan.md#the-reading-of-a-newer-document",
              "heading": "The reading of a newer document",
              "paragraph": "(Row `reading-newer`.)",
              "hash": "e0e209cc035d"
            }
          }
        ],
        "defense": "The validation reads as a reader of the major reads: where the schema refuses and the reader accepts, it reports nothing, and where both refuse, it reports the schema's keyword at the schema's place. One new invalid document fixes the refusal of a named value that is no string, so both languages' readers are held to it.",
        "steps": [
          {
            "id": "S1.named-doc",
            "what": "Add the invalid document of a tone that is no string, with its record and its line.",
            "files": [
              "contract/fixtures/board-elements/invalid/tone-not-a-string.json",
              "contract/fixtures/board-elements/invalid.json"
            ],
            "check": "`fixtures.test.js` holds it to its record under Ajv",
            "link": "plan.md#s1--the-contracts-stamp-and-its-documents"
          },
          {
            "id": "S4.reading",
            "what": "Write the reading: the schema's refusals a reader keeps, each element collected with its place and its parent.",
            "files": [
              "dashboards-js/src/elements/reading.js"
            ],
            "check": "`reading.test.js` passes, one case per row of the plan's table",
            "link": "plan.md#the-reading-of-a-newer-document"
          }
        ],
        "tests": [
          "component — `test/component/elements/reading.test.js`: one case for each form the plan's table reads, a non-string named value and a document of another major",
          "gating — `test/gating/elements/validate.test.js`: every newer document of the contract gives no problem"
        ],
        "risks": [
          "Strict constructors and a lenient validation: a tree that passes `validate` may still be refused by the schema, as a newer document is; both are as the contract's rule for versions has it."
        ],
        "source": "plan.md, The reading of a newer document, A named value that is no string, S1 and S4",
        "link": "plan.md#the-reading-of-a-newer-document"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "A document that names another schema or another major gets one `const` problem at `/schema`, and nothing below it is read, the rules included."
          },
          {
            "state": "as-planned",
            "text": "A field a form does not take is never read, a mark, an action or a placement of a kind the reader does not know is passed over, and the `at` and `size` of a child of a Group placed in a way it does not know are not read."
          },
          {
            "state": "as-planned",
            "text": "A tone, text role, state or other named value that is a string outside its set gives no problem, the reader taking its default; every newer document of the contract gives none."
          },
          {
            "state": "as-planned",
            "text": "A named value that is no string is refused by `enum` at the field, as the contract's invalid document of a tone that is a number records and its README states."
          },
          {
            "state": "as-planned",
            "text": "An element of a kind the reader does not know is read for its kind and its key alone: its key is counted and found by the rules, and nothing it holds is read."
          }
        ]
      }
    },
    {
      "id": "stamps",
      "group": "Elements",
      "name": "A stamp that names no instant",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/elements/`",
      "gap": {
        "kind": "risk",
        "summary": "A stamp can meet the contract's pattern and name no instant as written. JavaScript's `Date` and `java.time` read such a stamp differently, so one document could read as two times.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — `2026-02-30T14:07:00Z`, `2026-12-20T24:00:00Z` and `2026-12-31T23:59:60Z`, held by the readers' own tests",
          "`../architecture.md` §12 — two languages must arrive at the same values",
          "`research/README.md` §2 — the stamp's pattern at the baseline, `^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$`, holds the form alone",
          "`research/calendar-stamp-pattern.md` F3 — observed on 2026-12-22: `Date` rolls the first stamp into March and reads hour 24 as the next midnight; `Instant.parse` refuses the first and reads the other two, the second of 60 as 59; `OffsetDateTime.parse` refuses all three",
          "`research/calendar-stamp-pattern.md` F4 — `java.util.regex` and Kotlin/Wasm's engine match `$` before a final line terminator, where ECMA-262 does not, for every pattern of the contract anchored by `$`"
        ],
        "source": "`../5-contract/consequences.md` §7; `research/calendar-stamp-pattern.md`",
        "link": "../5-contract/consequences.md#7-known-gaps"
      },
      "options": [
        {
          "id": "one-reading",
          "name": "One reading of such a stamp, the same in JavaScript and in Kotlin, each of the three treated alike",
          "verdict": "accepted",
          "why": "Without it one document reads as a time in one language and as invalid in the other.",
          "source": "`../5-contract/consequences.md` §4, §7",
          "link": "../5-contract/consequences.md#4-sibling-units"
        },
        {
          "id": "lookahead-pattern",
          "name": "A pattern that refuses the days a month lacks by a negative lookahead",
          "verdict": "declined",
          "why": "It accepts and refuses the same strings in eight characters fewer, but states the calendar as exceptions to the form, which reads less plainly in a schema than month lengths.",
          "source": "research/README.md, The stamp's pattern",
          "link": "research/README.md#the-stamps-pattern"
        },
        {
          "id": "day-in-code",
          "name": "Ranges in the pattern, with the day checked in code",
          "verdict": "declined",
          "why": "It leaves the calendar outside the schema, so a validator of the schema alone still accepts `2026-02-30T14:07:00Z`.",
          "source": "research/README.md, The stamp's pattern",
          "link": "research/README.md#the-stamps-pattern"
        },
        {
          "id": "stamp-own-anchor",
          "name": "An end anchor that the stamp alone carries, in place of `$`",
          "verdict": "declined",
          "why": "The contract's nine other patterns that end in `$` carry the same difference between ECMA-262 and `java.util.regex`; it is met once, where a Kotlin reader applies a pattern of the contract.",
          "source": "research/README.md, The stamp's pattern",
          "link": "research/README.md#the-stamps-pattern"
        },
        {
          "id": "parse-the-stamp",
          "name": "A stamp checked by parsing it, with `Date` or `Instant.parse`",
          "verdict": "declined",
          "why": "`Date` rolls `2026-02-30T14:07:00Z` into March and `Instant.parse` reads a second of 60 as 59, so one document would read as two times; the pattern refuses all three.",
          "source": "plan.md, The stamp",
          "link": "plan.md#the-stamp"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The contract's stamp pattern refuses a month or a day that does not exist and 29 February of a year that is not a leap year.",
            "ref": "plan.md#the-stamp",
            "excerpt": {
              "ref": "plan.md#the-stamp",
              "heading": "The stamp",
              "paragraph": "(Row `stamps`.)",
              "hash": "daabed3a81bf"
            }
          },
          {
            "text": "The stamp pattern refuses an hour of 24 and a minute or a second of 60.",
            "ref": "plan.md#the-stamp",
            "excerpt": {
              "ref": "plan.md#the-stamp",
              "heading": "The stamp",
              "paragraph": "(Row `stamps`.)",
              "hash": "daabed3a81bf"
            }
          },
          {
            "text": "Six invalid documents show the refusal, one for each part of the stamp the pattern holds to the calendar or the clock.",
            "ref": "plan.md#the-stamp",
            "excerpt": {
              "ref": "plan.md#the-stamp",
              "heading": "The stamp",
              "paragraph": "(Row `stamps`.)",
              "hash": "daabed3a81bf"
            }
          },
          {
            "text": "The package's copy of the stamp's pattern is held equal to the schema's.",
            "ref": "plan.md#the-stamp",
            "excerpt": {
              "ref": "plan.md#the-stamp",
              "heading": "The stamp",
              "paragraph": "(Row `stamps`.)",
              "hash": "daabed3a81bf"
            }
          },
          {
            "text": "The validation and the constructors check a stamp by the pattern alone and never parse it.",
            "ref": "plan.md#the-stamp",
            "excerpt": {
              "ref": "plan.md#the-stamp",
              "heading": "The stamp",
              "paragraph": "(Row `stamps`.)",
              "hash": "daabed3a81bf"
            }
          }
        ],
        "defense": "A change to the contract's data, the stamp's pattern and its words, with six invalid documents that show it, made in one commit before any code that reads it. The package holds its own copy of the pattern, held equal to the schema's, and nothing parses a stamp.",
        "steps": [
          {
            "id": "S1.stamp",
            "what": "Write the stamp's pattern by month lengths with 29 February in a branch of its own, and its description.",
            "files": [
              "contract/schema/board-elements/1.schema.json",
              "dashboards-js/test/gating/contract/schema.test.js"
            ],
            "check": "case 10 of `schema.test.js` accepts its 13 stamps and refuses its 25; S8: a wrong month length planted in the pattern fails it",
            "link": "plan.md#the-stamp"
          },
          {
            "id": "S1.stamp-docs",
            "what": "Add the six invalid documents, one for each part of the stamp the pattern holds to the calendar or the clock, with their records and lines.",
            "files": [
              "contract/fixtures/board-elements/invalid/",
              "contract/fixtures/board-elements/invalid.json",
              "dashboards-js/test/gating/contract/fixtures.test.js"
            ],
            "check": "`fixtures.test.js` holds each to `pattern` at `/footer/0/time`",
            "link": "plan.md#contractfixturesboard-elements"
          },
          {
            "id": "S2.patterns",
            "what": "Write the package's copies of the contract's patterns, the stamp's with a comment that reads its three parts.",
            "files": [
              "dashboards-js/src/elements/patterns.js"
            ],
            "check": "`patterns.test.js`, gating and component, passes",
            "link": "plan.md#s2--the-forms-the-package-holds"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/schema.test.js` case 10 and `test/gating/elements/patterns.test.js`: the stamp's lists under Ajv, and the package's copy equal to the schema's",
          "component — `test/component/elements/patterns.test.js`: the 13 accepted and 25 refused stamps, with and without the `u` flag"
        ],
        "risks": [
          "An incompatible change of an Experimental contract under the same major: a document with a stamp that names no instant was valid and is invalid. None of the contract's documents is one, and no reader exists out of step.",
          "`java.util.regex` and Kotlin/Wasm's engine match `$` before a final line terminator; the Kotlin reader (#15) must apply every pattern of the contract with ECMA-262's meaning, held by the same refused stamp."
        ],
        "source": "plan.md, The stamp and S1",
        "link": "plan.md#the-stamp"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The contract's stamp pattern states the calendar by month lengths, with 29 February in a branch of its own for the leap years, a century only when divisible by 400."
          },
          {
            "state": "as-planned",
            "text": "It refuses an hour of 24 and a minute or a second of 60, and the schema's description and the contract's README say so."
          },
          {
            "state": "as-planned",
            "text": "Six invalid documents show the refusal, one for each part of the stamp, each refused with `pattern` at its record's place by Ajv and by `validate`."
          },
          {
            "state": "as-planned",
            "text": "The package's copy of the pattern in `src/elements/patterns.js` is held equal to the schema's by a gating test."
          },
          {
            "state": "as-planned",
            "text": "The constructors and `validate` test a stamp against that copy alone; nothing under `src/` parses a date."
          }
        ]
      }
    },
    {
      "id": "kind-registry",
      "group": "Board kinds",
      "name": "The registry of board kinds",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/kinds/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing names a kind of board apart from the code that draws it. The kinds the data and the scripts tell apart are read only by the templates' inline scripts and the skill's Node scripts.",
        "evidence": [
          "`../architecture.md` §2.1 — `boards.md:34-38`: the kinds `plan-board`, `work-board` and `org-work-board`",
          "`contract/schema/board-index/1.schema.json:90-92` at 405e6ac — the same three kinds, in the index's schema",
          "`research/README.md` §3 — a kind's code takes a data document and gives a tree or the problems of the data it cannot read; no form of that outcome exists yet"
        ],
        "source": "`../architecture.md` §2.1; `research/value-or-problems.md`",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "open-registry",
          "name": "A registry a kind is added to: the kind's id, its data documents and the code that makes its tree; the ids `boards.md`'s; an open interface with the kinds this repository ships as its default implementations, Experimental",
          "verdict": "accepted",
          "why": "A new kind of board is new code in each language, never a change to the tree, and no kind outside this repository is built on the registry yet.",
          "source": "`../architecture.md` §6.2, §9",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "declarative-language",
          "name": "A declarative language in which each kind of board is stated once, read by a small interpreter in each language",
          "verdict": "declined",
          "why": "The boards' displays (issue trees, timelines, Orbits, graphs of what waits on what) are too particular for a language that stays small.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the boards settled into a few fixed layouts."
        },
        {
          "id": "ok-tag",
          "name": "The outcome tagged by `ok`",
          "verdict": "declined",
          "why": "It would serve as well and no source ranks the two; `success` is the word of Kotlin's `Result` and of the two libraries consumers know.",
          "source": "research/README.md, A value or its problems",
          "link": "research/README.md#a-value-or-its-problems"
        },
        {
          "id": "standard-schema-result",
          "name": "Standard Schema's `{ value } | { issues }` as a kind's outcome",
          "verdict": "declined",
          "why": "It has no tag and gives an issue no place for a keyword or a rule, and it standardises a schema object's validation, which the package does not publish.",
          "source": "research/README.md, A value or its problems",
          "link": "research/README.md#a-value-or-its-problems"
        },
        {
          "id": "thrown-problems",
          "name": "A thrown error that carries the problems",
          "verdict": "declined",
          "why": "It needs a class, and it puts an expected failure on the path kept for programmer errors.",
          "source": "research/README.md, A value or its problems",
          "link": "research/README.md#a-value-or-its-problems"
        },
        {
          "id": "zod-result",
          "name": "Zod's `{ success, data, error }`",
          "verdict": "declined",
          "why": "It carries a class instance and a third vocabulary beside the records' and Kotlin's.",
          "source": "research/README.md, A value or its problems",
          "link": "research/README.md#a-value-or-its-problems"
        },
        {
          "id": "ok-err-wrappers",
          "name": "`Ok` and `Err` wrappers with methods",
          "verdict": "declined",
          "why": "They need a class or a closure per value and do not compare as data.",
          "source": "research/README.md, A value or its problems",
          "link": "research/README.md#a-value-or-its-problems"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The registry of board kinds is a frozen value, and adding a kind returns a new registry and leaves the first as it was.",
            "ref": "plan.md#the-registry-of-board-kinds",
            "excerpt": {
              "ref": "plan.md#the-registry-of-board-kinds",
              "heading": "The registry of board kinds",
              "paragraph": "(Row `kind-registry`.)",
              "hash": "637d6a3fffd3"
            }
          },
          {
            "text": "A kind holds its id, the exact schema names of the data documents it reads, and the function that makes its tree.",
            "ref": "plan.md#the-registry-of-board-kinds",
            "excerpt": {
              "ref": "plan.md#the-registry-of-board-kinds",
              "heading": "The registry of board kinds",
              "paragraph": "(Row `kind-registry`.)",
              "hash": "637d6a3fffd3"
            }
          },
          {
            "text": "A kind's code returns its tree or its problems and never throws for data.",
            "ref": "plan.md#the-registry-of-board-kinds",
            "excerpt": {
              "ref": "plan.md#the-registry-of-board-kinds",
              "heading": "The registry of board kinds",
              "paragraph": "(Row `kind-registry`.)",
              "hash": "637d6a3fffd3"
            }
          },
          {
            "text": "Adding a kind throws a `TypeError` for an id outside the three kinds of board, or for an id or a schema name already held.",
            "ref": "plan.md#the-registry-of-board-kinds",
            "excerpt": {
              "ref": "plan.md#the-registry-of-board-kinds",
              "heading": "The registry of board kinds",
              "paragraph": "(Row `kind-registry`.)",
              "hash": "637d6a3fffd3"
            }
          },
          {
            "text": "The registry is open, and Experimental.",
            "ref": "plan.md#public-surface",
            "excerpt": {
              "ref": "plan.md#public-surface",
              "heading": "Public surface",
              "paragraph": "(R-132, R-131)",
              "hash": "9dae53572e36"
            }
          }
        ],
        "defense": "One system, Board kinds, as data and functions with no class: a frozen registry that a kind is added to, shipped empty, and an outcome that maps one to one onto Kotlin's `Result`. A wiring mistake throws at start-up; a document that cannot be read is returned as problems.",
        "steps": [
          {
            "id": "S5.ids",
            "what": "Write the three board kind ids and the registry's typedefs.",
            "files": [
              "dashboards-js/src/kinds/ids.js",
              "dashboards-js/src/kinds/types.js"
            ],
            "check": "`ids.test.js` holds the ids equal to both schemas' `enum`",
            "link": "plan.md#s5--the-registry-of-board-kinds"
          },
          {
            "id": "S5.outcome",
            "what": "Write `success` and `failure`, which build the two frozen forms of an outcome.",
            "files": [
              "dashboards-js/src/kinds/outcome.js"
            ],
            "check": "`outcome.test.js` passes, its narrowing lines under the type check",
            "link": "plan.md#the-registry-of-board-kinds"
          },
          {
            "id": "S5.registry",
            "what": "Write `emptyBoardKinds`, `addBoardKind` and `boardKindById`, and ship `boardKinds`, empty.",
            "files": [
              "dashboards-js/src/kinds/registry.js",
              "dashboards-js/src/kinds/shipped.js"
            ],
            "check": "`registry.test.js` and `shipped.test.js` pass",
            "link": "plan.md#dashboards-jssrckinds"
          }
        ],
        "tests": [
          "gating — `test/gating/kinds/ids.test.js`: the ids equal to the `enum` of both schemas, in order",
          "component — `test/component/kinds/outcome.test.js`, `registry.test.js` and `shipped.test.js`: the forms frozen, every throw naming its field, nothing changed in place, and the shipped registry empty"
        ],
        "risks": [
          "TypeScript 7.1.2 is assumed to narrow the outcome on `success` and to accept `@template` on a `@typedef` (A1), read from its source and not run; the first type check settles it.",
          "The kind ids are the three of `boards.md` (A5); a fourth is a change to both schemas and to `ids.js` in one commit."
        ],
        "source": "plan.md, The registry of board kinds and S5",
        "link": "plan.md#the-registry-of-board-kinds"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "A registry is a frozen plain object `{ kinds }` with no class, in `src/kinds/registry.js`; `addBoardKind` returns a new frozen registry and leaves the first as it was, and the shipped `boardKinds` holds no kind, a gating test holding any kind it comes to ship to the contract's ids and to what `addBoardKind` takes.",
            "state": "as-planned"
          },
          {
            "text": "A kind is added as a frozen copy holding its id, a frozen copy of its exact schema names, each `<name>/<major>`, and its `makeTree`, which the registry never calls.",
            "state": "as-planned"
          },
          {
            "state": "as-planned",
            "text": "`makeTree` is typed to return an `Outcome`, `{ success: true, value }` or `{ success: false, problems }`, which `success` and `failure` in `src/kinds/outcome.js` build frozen, `failure` refusing a hole in its list as an entry that is no problem; its type states it never throws for any JSON values, and the type check holds that the union narrows on `success` alone."
          },
          {
            "state": "amended",
            "text": "`addBoardKind` throws a `TypeError` naming the field for an id outside the three board kind ids, which a gating test holds equal to both schemas', for an id or a schema name already held, and for a malformed schema name, one too long for the pattern engine to test among them, a hole among the schema names or a `makeTree` that is no function."
          },
          {
            "text": "The registry is open, a kind of the caller's added through `addBoardKind`; the entry point's header, written in S6, states it experimental until module 1's first release.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A schema name too long for the pattern engine to test is refused as no schema name.",
            "why": "Quality Review 3 found that such a name threw the engine's own error; the refusal is now the `TypeError` naming the field that every other malformed name gives.",
            "when": "the Correction of Quality Review 3"
          }
        ]
      }
    },
    {
      "id": "document-kind",
      "group": "Board kinds",
      "name": "A data document's kind",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/kinds/`",
      "gap": {
        "kind": "missing",
        "summary": "No code tells which kind of board a data document belongs to. The data names its form, and only the scripts that write and draw it read that name.",
        "evidence": [
          "`../architecture.md` §2.1 — the boards' data names its form: `plan-board/1`, `work-board/1`, `org-work-board/2`",
          "`../5-contract/consequences.md` §4 — the Kotlin reader takes a data document's kind by the schema it names as well"
        ],
        "source": "`../architecture.md` §6.2",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "by-schema-name",
          "name": "A data document's kind read from the schema it names",
          "verdict": "accepted",
          "why": "The data already names its form, so a board's kind is known without reading the rest of the data or the code that draws it.",
          "source": "`../architecture.md` §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "data-schemas",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The data's shapes belong to the boards' own rules and change with them: a schema here would be a third statement of them, kept by hand.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A data document's kind is the kind whose schema names hold the schema the document names.",
            "ref": "plan.md#a-data-documents-kind",
            "excerpt": {
              "ref": "plan.md#a-data-documents-kind",
              "heading": "A data document's kind",
              "paragraph": "(Row `document-kind`.)",
              "hash": "fe14d9d5d7e2"
            }
          },
          {
            "text": "A document that names no schema a kind declares finds no kind.",
            "ref": "plan.md#a-data-documents-kind",
            "excerpt": {
              "ref": "plan.md#a-data-documents-kind",
              "heading": "A data document's kind",
              "paragraph": "(Row `document-kind`.)",
              "hash": "fe14d9d5d7e2"
            }
          }
        ],
        "defense": "A lookup in the registry by the schema a data document names, so a board's kind is known without reading the rest of its data. A schema name belongs to one kind, which adding a kind holds.",
        "steps": [
          {
            "id": "S5.registry",
            "what": "Write `boardKindOfDocument`, which finds the kind whose schema names hold the document's top-level `schema`, else `undefined`.",
            "files": [
              "dashboards-js/src/kinds/registry.js"
            ],
            "check": "`registry.test.js` passes for each kind's schema, two schemas of one kind and the documents that find none",
            "link": "plan.md#a-data-documents-kind"
          }
        ],
        "tests": [
          "component — `test/component/kinds/registry.test.js`: a document of each kind, of two schemas of one kind, and of no object, no schema, a schema that is no string or one no kind declares"
        ],
        "risks": [],
        "source": "plan.md, A data document's kind and S5",
        "link": "plan.md#a-data-documents-kind"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`boardKindOfDocument(registry, document)` finds the kind whose schema names hold the `schema` string at the document's top level."
          },
          {
            "state": "as-planned",
            "text": "A document that is no object, names no schema or one that is no string, or names a schema no kind declares finds no kind: `undefined`."
          }
        ]
      }
    },
    {
      "id": "unkeyed-unknown-kind",
      "group": "Fixtures",
      "name": "Documents for an unknown kind with no usable key",
      "system": "contract",
      "where": "`contract/fixtures/board-elements/`",
      "gap": {
        "kind": "missing",
        "summary": "No document shows how a reader takes an element of a kind it does not know that has no usable key. That is an element with no key, a key that is no string or holds white space, or one standing in the top level's `tabs` or `legends`; the contract's README says it only in words.",
        "evidence": [
          "`../5-contract/consequences.md` §6 — the follow-up, left to this unit as the documents' first reader",
          "`../5-contract/consequences.md` §7 — the tests' helper reads an entry with a kind and no key two ways"
        ],
        "source": "`../5-contract/consequences.md` §6",
        "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "documents-for-each",
          "name": "A document for each case, recorded as invalid by the keyword and the place the schema refuses it at, or as newer as the rule for versions then says, and one reading in the tests' helper of an entry with a kind and no key; the Kotlin reader held to the same documents",
          "verdict": "accepted",
          "why": "The rule for versions is then stated for these cases, and both languages are held to one reading of them.",
          "source": "`../5-contract/consequences.md` §6",
          "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Three invalid documents show an element of a kind the reader does not know with no key, a key that is no string, or a key holding white space, each refused at the element.",
            "ref": "plan.md#an-unknown-kind-with-no-usable-key",
            "excerpt": {
              "ref": "plan.md#an-unknown-kind-with-no-usable-key",
              "heading": "An unknown kind with no usable key",
              "paragraph": "(Row `unkeyed-unknown-kind`.)",
              "hash": "18aa21895267"
            }
          },
          {
            "text": "Two invalid documents show an entry of a kind the reader does not know in the top level's `tabs` and in its `legends`, each refused at the entry's `kind`.",
            "ref": "plan.md#an-unknown-kind-with-no-usable-key",
            "excerpt": {
              "ref": "plan.md#an-unknown-kind-with-no-usable-key",
              "heading": "An unknown kind with no usable key",
              "paragraph": "(Row `unkeyed-unknown-kind`.)",
              "hash": "18aa21895267"
            }
          },
          {
            "text": "The contract's tests read an entry whose kind is a string as an element, and its key only when the key is a string.",
            "ref": "plan.md#an-unknown-kind-with-no-usable-key",
            "excerpt": {
              "ref": "plan.md#an-unknown-kind-with-no-usable-key",
              "heading": "An unknown kind with no usable key",
              "paragraph": "(Row `unkeyed-unknown-kind`.)",
              "hash": "18aa21895267"
            }
          },
          {
            "text": "The contract's README states each of these refusals in its rule for versions.",
            "ref": "plan.md#an-unknown-kind-with-no-usable-key",
            "excerpt": {
              "ref": "plan.md#an-unknown-kind-with-no-usable-key",
              "heading": "An unknown kind with no usable key",
              "paragraph": "(Row `unkeyed-unknown-kind`.)",
              "hash": "18aa21895267"
            }
          }
        ],
        "defense": "A change to the contract's data and its test helper: five invalid documents state how a reader takes an element of a kind it does not know that has no usable key, and the helper reads such an entry one way. The contract's README says it in words.",
        "steps": [
          {
            "id": "S1.unknown-docs",
            "what": "Add the five invalid documents, with their records and lines.",
            "files": [
              "contract/fixtures/board-elements/invalid/",
              "contract/fixtures/board-elements/invalid.json",
              "dashboards-js/test/gating/contract/fixtures.test.js"
            ],
            "check": "`fixtures.test.js` holds each to its record under Ajv",
            "link": "plan.md#an-unknown-kind-with-no-usable-key"
          },
          {
            "id": "S1.helper",
            "what": "Make the helper's `elementsOf` read an entry with a string kind as an element, its key only when it is a string.",
            "files": [
              "dashboards-js/test/gating/contract/support.js"
            ],
            "check": "the new case of `fixtures.test.js` passes; S8: it fails with the old reading planted back",
            "link": "plan.md#dashboards-jstestgatingcontract"
          },
          {
            "id": "S1.contract-readme",
            "what": "Write the stamp, the named value and the unknown-kind cases into the contract's README.",
            "files": [
              "contract/README.md"
            ],
            "check": "S8: every link resolves and the scans find nothing",
            "link": "plan.md#contractreadmemd"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/fixtures.test.js`: the five documents held to their records under Ajv, and the new case on the helper's one reading",
          "gating — `test/gating/elements/validate.test.js`: the validation refuses the five at the same places"
        ],
        "risks": [
          "Ajv's single error at each record's place is read from the contract's earlier runs and the shape of documents that pass today, not run (A2); a record names what Ajv gives at the first run."
        ],
        "source": "plan.md, An unknown kind with no usable key and S1",
        "link": "plan.md#an-unknown-kind-with-no-usable-key"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "Three invalid documents show an element of an unknown kind with no key, a key that is no string and a key holding white space, each refused with `discriminator` at the element by Ajv and by `validate`."
          },
          {
            "state": "as-planned",
            "text": "Two invalid documents show an entry of an unknown kind in `tabs` and in `legends`, each refused with `const` at the entry's `kind` by Ajv and by `validate`."
          },
          {
            "state": "as-planned",
            "text": "The tests' helper reads an entry whose kind is a string as an element and its key only when the key is a string, held by a case of `fixtures.test.js`, and `validate` gives the rules' problems the helper gives."
          },
          {
            "state": "as-planned",
            "text": "The contract's README states each refusal in its rule for versions."
          }
        ]
      }
    },
    {
      "id": "reserved-names",
      "group": "Contract",
      "name": "The names Windows reserves, read again",
      "system": "contract",
      "where": "`contract/README.md`, `contract/schema/`",
      "gap": {
        "kind": "risk",
        "summary": "The key's rule rests on a dated reading of the names Windows reserves. It refuses `com1` to `com9` and `lpt1` to `lpt9` and lets `com0` and `lpt0` through, and the page it was read from has not been read again from a machine that can reach it.",
        "evidence": [
          "`../5-contract/consequences.md` §6 — whether the page lists `COM0` and `LPT0`, read again before #22 writes the first index",
          "`../5-contract/plan.md:188` at 405e6ac — the plan's dated reading: `COM1` to `COM9` and `LPT1` to `LPT9`",
          "`contract/README.md:255` at 405e6ac — the key's rule: `com1` to `com9`, `lpt1` to `lpt9`",
          "`contract/schema/board-elements/1.schema.json:71` and `contract/schema/board-index/1.schema.json:42` at 405e6ac — `documentKey`'s pattern, `com[1-9]` and `lpt[1-9]`",
          "`research/windows-reserved-names.md` §2 — the page, read again on 2026-12-22, lists neither `COM0` nor `LPT0`; a change merged on 2025-04-11 took them out as incorrectly listed, and no other Microsoft page lists them"
        ],
        "source": "`../5-contract/consequences.md` §6; `research/windows-reserved-names.md`",
        "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "read-again-here",
          "name": "The page read again in this unit: if it lists `COM0` and `LPT0`, the key's rule in `contract/README.md`, both schemas' `documentKey` pattern and a refused key for each change together; if not, nothing changes",
          "verdict": "accepted",
          "why": "The follow-up was brought into this unit's scope when its run was taken up, and it is settled before #22 writes the first index, as the contract's consequences ask.",
          "source": "`../5-contract/consequences.md` §6",
          "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
        },
        {
          "id": "change-of-its-own",
          "name": "A change of its own, before #22 writes the first index",
          "verdict": "declined",
          "why": "Where the contract's consequences placed it; the follow-up was brought into this unit instead when its run was taken up.",
          "source": "`../5-contract/consequences.md` §6",
          "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Microsoft's page on the names Windows reserves, read on 2026-12-22, lists neither `COM0` nor `LPT0`.",
            "ref": "plan.md#the-names-windows-reserves",
            "excerpt": {
              "ref": "plan.md#the-names-windows-reserves",
              "heading": "The names Windows reserves",
              "paragraph": "(Row `reserved-names`.)",
              "hash": "1024e2a3c51d"
            }
          },
          {
            "text": "The key rule, both schemas' `documentKey` pattern and the refused keys therefore stay as they are.",
            "ref": "plan.md#the-names-windows-reserves",
            "excerpt": {
              "ref": "plan.md#the-names-windows-reserves",
              "heading": "The names Windows reserves",
              "paragraph": "(Row `reserved-names`.)",
              "hash": "1024e2a3c51d"
            }
          }
        ],
        "defense": "No change: Microsoft's page, read again, lists neither `COM0` nor `LPT0`, so the key rule, both `documentKey` patterns and the refused keys stay. The outcome is recorded in the contract's landed consequences.",
        "steps": [
          {
            "id": "S7.landed",
            "what": "Close the follow-up on Microsoft's page in the contract's landed consequences, with the reading's date and outcome.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [
          "component — `test/component/elements/patterns.test.js`: a data document's key accepts `com0` and `lpt0` and refuses `con`, `com1` and `lpt9`, as the page reads today"
        ],
        "risks": [
          "The page could list the two names again (A6); the key rule, both patterns and a refused key for each then change together, in a change of their own, before #22 writes the first index.",
          "Git for Windows refuses a segment `lpt0`, which the key rule lets through; only a set of boards committed to a repository would meet it."
        ],
        "source": "plan.md, The names Windows reserves",
        "link": "plan.md#the-names-windows-reserves"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The page was read on 2026-12-22 and lists neither `COM0` nor `LPT0`; the research holds the reading, and the contract's `consequences.md` records it and closes its follow-up.",
            "state": "as-planned"
          },
          {
            "text": "The key rule, both schemas' `documentKey` patterns and the refused keys are unchanged; the package's copy of the pattern takes the same rule, a component test holding that it accepts `com0` and `lpt0` and refuses `com1`, `lpt9` and `con`.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "tests",
      "group": "Tests",
      "name": "The tests on the contract's documents",
      "system": "dashboards-js",
      "where": "`dashboards-js/test/`",
      "gap": {
        "kind": "missing",
        "summary": "No test reads the contract's documents as a reader does. The contract's tests hold its own files, and the edges of the rules that no document shows are held by no reader.",
        "evidence": [
          "`../5-contract/consequences.md` §7 — a reader that skips a requirement no invalid document shows passes every test there",
          "`../5-contract/consequences.md` §7 — the edges of the rules beyond the schemas that no document shows",
          "`dashboards-js/test/component/.gitkeep` at 405e6ac — the component set holds no test"
        ],
        "source": "`../architecture.md` §11, unit 3",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "on-the-documents",
          "name": "Tests of both systems over the documents under `contract/fixtures/board-elements/`: each valid and each newer one accepted, each invalid one refused for its rule or keyword at its place; a test importing Node's own modules, the package's files and, of what `npm ci` installs, Ajv alone, at the path of its module below `src/`",
          "verdict": "accepted",
          "why": "Every element kind is read before the code of any kind of board uses it, and the JavaScript and the Kotlin readers are held to the same documents.",
          "source": "`../architecture.md` §11; `../5-contract/consequences.md` §4",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Gating tests hold the package's copies of the contract's names, patterns and forms equal to the schema.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "Gating tests hold `validate` to the record of every valid, newer and invalid document of the contract.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "A gating case holds `validate` to Ajv for each required field, type, pattern, minimum and list length of every form in the valid documents.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "Component tests hold each module alone, the edges of the rules that no document shows among them.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "A gating test holds the code under `src/elements/` and `src/kinds/` to import only files of `src/` and to read no file and no clock.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "Deterministic tests hold that equal arguments give equal values and that no argument is changed.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          },
          {
            "text": "A nonfunctional test holds the validation to a document nested 100,000 levels deep and to one with 100,000 elements.",
            "ref": "plan.md#the-tests",
            "excerpt": {
              "ref": "plan.md#the-tests",
              "heading": "The tests",
              "paragraph": "(Row `tests`.)",
              "hash": "d277e4013b5f"
            }
          }
        ],
        "defense": "Tests in the named sets, one file per module at its path below `src/`: the gating set holds the package to the contract on every `npm test`, and the component, deterministic and nonfunctional sets run tests for the first time. Only the tests that exercise the change are run locally; both runs of continuous integration run every set.",
        "steps": [
          {
            "id": "S2.copies-test",
            "what": "Hold the package's copies of the contract's names, patterns and forms to the schema.",
            "files": [
              "dashboards-js/test/gating/elements/"
            ],
            "check": "the gating tests pass; S8: a field moved in `forms.js` fails them",
            "link": "plan.md#s2--the-forms-the-package-holds"
          },
          {
            "id": "S4.validate-tests",
            "what": "Write the validation's tests, with the mutation case that holds it to Ajv.",
            "files": [
              "dashboards-js/test/gating/elements/validate.test.js",
              "dashboards-js/test/component/elements/",
              "dashboards-js/test/deterministic/elements/validate.test.js",
              "dashboards-js/test/nonfunctional/elements/validate.test.js"
            ],
            "check": "the three runs of the plan pass",
            "link": "plan.md#s4--the-validation"
          },
          {
            "id": "S6.guard",
            "what": "Hold `src/elements/` and `src/kinds/` to import only files of `src/` and to read no file and no clock.",
            "files": [
              "dashboards-js/test/gating/src.test.js"
            ],
            "check": "S8: a `node:` import or a `Date` planted in a module fails it",
            "link": "plan.md#s6--the-entry-point"
          }
        ],
        "tests": [
          "gating — the copies, `validate` over every document with the mutation case, `ids.test.js`, `index.test.js`, `src.test.js` and the changed contract tests",
          "component — each module of `src/elements/` and `src/kinds/` on its own, with the edges of the rules no document shows",
          "deterministic — the builder and the validation are pure",
          "nonfunctional — the validation over 100,000 levels and 100,000 elements"
        ],
        "risks": [
          "The local machine runs a later Node: Node 22.12.0 and Windows are shown only by the two runs of continuous integration on the pull request (A7).",
          "A Kotlin reader reading the documents as this package does is held by no test here; #15's conformance holds it."
        ],
        "source": "plan.md, The tests and Test plan",
        "link": "plan.md#the-tests"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Gating tests hold the package's copies of the contract's names, patterns and forms, and its board kind ids, equal to the schemas; others hold the refusals of all 50 constructors, the places a problem takes, the outcome, the registry and the registry the package ships to the contract.",
            "state": "as-planned"
          },
          {
            "text": "A gating test holds `validate` to the record of every valid, newer and invalid document of the contract, and its rules' problems to the test helper's.",
            "state": "as-planned"
          },
          {
            "text": "A gating case changes each valid document in one place at a time, a required field taken out, a field of a wrong type, a refused pattern, a number below its minimum or an emptied list, and holds `validate` to Ajv's keyword at Ajv's place.",
            "state": "as-planned"
          },
          {
            "text": "Component tests hold the modules of `src/elements/` and `src/kinds/` one by one, among them the edges of the rules that no document shows.",
            "state": "as-planned"
          },
          {
            "state": "as-planned",
            "text": "A gating guard, `src.test.js`, holds the code under `src/elements/` and `src/kinds/` to imports of `src/` alone, static or dynamic, each a relative specifier ending in `.js`, and to naming no Node module, package, file, clock, randomness, network or timer."
          },
          {
            "state": "as-planned",
            "text": "Deterministic tests hold that the builder, the patterns' matching, the refusals, the reading, the rules, `validate`, the order of problems, the problems, the outcome and the registry give equal values for equal arguments and change no argument."
          },
          {
            "state": "amended",
            "text": "Nonfunctional tests hold `validate` to a header of 200,000 Chips, a Group of 200,000 Chips sharing one key, each but the first a problem, and a chain of 200,000 Groups, each read without throwing, and to Groups nested 2,000 deep holding 4,000 Chips, whose problems are ordered in under 10 seconds; they hold `validate` and the constructors to values too long for the pattern engine, each refused, and to values a million characters long, read in under 10 seconds, and hold both to refusing a data document's key more than twice too long without walking its characters."
          }
        ],
        "changes": [
          {
            "what": "The nonfunctional tests use 200,000 elements and add a shared key in one Group and 2,000 nested Groups with 4,000 Chips.",
            "why": "The review found the validation overflowing on very wide documents and the order of problems slowing quadratically on deep ones; the larger and added cases hold both fixes.",
            "when": "the Correction of Quality Review 1"
          },
          {
            "what": "Nonfunctional tests hold the constructors and the validation to values of a million characters and more.",
            "why": "Quality Review 2 found that a pattern test could throw on such a value; the cases hold the fix and the time the patterns take.",
            "when": "the Correction of Quality Review 2"
          },
          {
            "what": "Nonfunctional tests hold that a data document's key more than twice too long is refused without its characters being walked.",
            "why": "Quality Review 3 found that counting the characters of a very long string could end the process; the cases hold the fix in the constructors and in the validation.",
            "when": "the Correction of Quality Review 3"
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
        "summary": "The README says `dashboards-js` holds no source yet. The CHANGELOG's Unreleased section has no entry for Elements or Board kinds.",
        "evidence": [
          "`README.md:12` at 405e6ac — \"holds no source yet\"",
          "`README.md:26` at 405e6ac — module 1 \"an empty package\"",
          "`CHANGELOG.md:10-12` at 405e6ac — the Unreleased section's Added list"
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
            "text": "The README says what `dashboards-js` holds, with an example that uses the constructors, `validate` and the registry.",
            "ref": "plan.md#the-readme-and-the-changelog",
            "excerpt": {
              "ref": "plan.md#the-readme-and-the-changelog",
              "heading": "The README and the CHANGELOG",
              "paragraph": "(Row `documents`.)",
              "hash": "b843901da548"
            }
          },
          {
            "text": "The CHANGELOG's Unreleased section gains an Added bullet for the two systems and the contract's twelve new documents.",
            "ref": "plan.md#the-readme-and-the-changelog",
            "excerpt": {
              "ref": "plan.md#the-readme-and-the-changelog",
              "heading": "The README and the CHANGELOG",
              "paragraph": "(Row `documents`.)",
              "hash": "b843901da548"
            }
          },
          {
            "text": "The CHANGELOG's Unreleased section gains a Changed bullet for the stamp.",
            "ref": "plan.md#the-readme-and-the-changelog",
            "excerpt": {
              "ref": "plan.md#the-readme-and-the-changelog",
              "heading": "The README and the CHANGELOG",
              "paragraph": "(Row `documents`.)",
              "hash": "b843901da548"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains the rule that the package's pure code imports and reads nothing outside `src/`.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "The coding rules gain: \"Code under `src/elements/` and `src/kinds/`, and the kinds' code that follows them, is pure: it imports no package and no Node module, only files of `src/`, reads no file and no clock, and reaches nothing under `contract/`; `test/gating/src.test.js` holds it. What the package needs from the contract it holds as its own copies, which gating tests hold to the schema. `package.json`'s `exports` names `./src/index.js` alone.\" The rule \"Code under `src/` and `bin/` imports no package\" stays. The \"Commit scopes\" line keeps its scopes. No other section changes.",
              "hash": "60906daab86d"
            }
          }
        ],
        "defense": "Documentation only: the README, the CHANGELOG and the contributing guide say what the unit built, after the files they describe, so every path and name in them is the one the tree has. They word around the design's names that `boards.md` does not yet hold.",
        "steps": [
          {
            "id": "S7.readme",
            "what": "Write the README's status, module 1's row and a section on what `dashboards-js` holds, with an example that runs as written.",
            "files": [
              "README.md"
            ],
            "check": "S8: the example, saved in a clean copy, runs and gives what the README says",
            "link": "plan.md#readmemd"
          },
          {
            "id": "S7.changelog",
            "what": "Add the Added and Changed bullets under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S8: the scans find nothing",
            "link": "plan.md#changelogmd"
          },
          {
            "id": "S7.contributing",
            "what": "Add the coding rule on the package's pure code and its one entry point.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#contributingmd"
          }
        ],
        "tests": [],
        "risks": [
          "The README's example is run once, from a clean copy before the change lands; a later change that breaks it passes every test."
        ],
        "source": "plan.md, The README and the CHANGELOG and S7",
        "link": "plan.md#the-readme-and-the-changelog"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The README says that `dashboards-js` holds the Elements and Board kinds systems and no kind of board, and a section on what it holds gives one example that builds a tree, checks a document with `validate` and adds a kind to a registry, with the three ways these fail."
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG's Unreleased section has an Added bullet for the two systems, the entry point, their tests and the contract's twelve new invalid documents."
          },
          {
            "state": "as-planned",
            "text": "It has a Changed bullet for the stamp, which refuses a time that names no instant."
          },
          {
            "state": "as-planned",
            "text": "`CONTRIBUTING.md` states that the code under `src/elements/` and `src/kinds/`, and the kinds' code after it, imports only files of `src/` and reads no file and no clock, that `src.test.js` holds it, and that `exports` names the entry point alone."
          }
        ]
      }
    },
    {
      "id": "contract-ci",
      "group": "Documents",
      "name": "The contract's runs of continuous integration, recorded",
      "system": "contract",
      "gap": {
        "kind": "missing",
        "summary": "The contract's record does not hold its runs of continuous integration. Both ran on its pull request, #38, and passed, while its record still gives acceptance 6 as not shown and P1 as to be confirmed.",
        "evidence": [
          "`../5-contract/final-implementation.md:107-110` at 405e6ac — acceptance 6 \"Not shown yet\"",
          "`../5-contract/consequences.md:222` at 405e6ac — P1, Ajv's named import at Node 22.12.0, \"to be confirmed\" by both runs",
          "`../5-contract/consequences.md` §6 — both runs on the change's pull request, the Windows run's type check and its SHA-256 cases",
          "pull request #38, its run of `CI` at 3c89fa4 — `dashboards-js (Linux)` and `dashboards-js (Windows)` passed"
        ],
        "source": "`../5-contract/consequences.md` §6",
        "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
      },
      "options": [
        {
          "id": "recorded-here",
          "name": "The two runs on #38 recorded by this unit, with what they show for acceptance 6, for P1 and for the line endings on Windows",
          "verdict": "accepted",
          "why": "The follow-up was brought into this unit's scope when its run was taken up; the runs it records have already passed, so only the record is left.",
          "source": "`../5-contract/consequences.md` §6",
          "link": "../5-contract/consequences.md#6-follow-ups-this-unit-leaves"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The contract's consequences record both runs of continuous integration on pull request 38 and on `main` after it merged, with a closed mark on their follow-up.",
            "ref": "plan.md#the-contracts-runs-of-continuous-integration-recorded",
            "excerpt": {
              "ref": "plan.md#the-contracts-runs-of-continuous-integration-recorded",
              "heading": "The contract's runs of continuous integration, recorded",
              "paragraph": "(Row `contract-ci`.)",
              "hash": "66e7ee7431ca"
            }
          },
          {
            "text": "A dated note there says that P1 is settled, that acceptance 6 is shown and that the line endings hold on Windows.",
            "ref": "plan.md#the-contracts-runs-of-continuous-integration-recorded",
            "excerpt": {
              "ref": "plan.md#the-contracts-runs-of-continuous-integration-recorded",
              "heading": "The contract's runs of continuous integration, recorded",
              "paragraph": "(Row `contract-ci`.)",
              "hash": "66e7ee7431ca"
            }
          }
        ],
        "defense": "Documentation only: the contract's landed consequences take closed marks and dated notes for runs that have already passed, written with this change's documents when the build is recorded and never in the code's commits.",
        "steps": [
          {
            "id": "S7.landed",
            "what": "Write the closed marks and the dated note on both runs of continuous integration in the contract's landed consequences.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md"
            ],
            "check": "S8: every link resolves",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, The contract's runs of continuous integration, recorded",
        "link": "plan.md#the-contracts-runs-of-continuous-integration-recorded"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The contract's `consequences.md` records both runs, on pull request 38 and on `main` after it merged, each passing on Linux and on Windows, and its follow-up on them carries a closed mark.",
            "state": "as-planned"
          },
          {
            "text": "Its dated note of 2026-12-22 says that P1 held, that acceptance 6 is shown and that the line endings hold on Windows.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "no-kind-registered",
      "group": "Left for later",
      "name": "The kinds' own code",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/boards/`",
      "gap": {
        "kind": "missing",
        "summary": "No kind of board has code that turns its data into its elements. Each comes with a unit of its own, after this one.",
        "evidence": [
          "`../architecture.md` §11 — units 5, 6 and 7 (#8, #9 and #10), each registering its kind",
          "`../architecture.md` §11, unit 3 — \"with no kind registered\""
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "registry-alone",
          "name": "The registry with no kind registered: the repository work board's kind by #8, the org work board's by #9, the issue and tracking boards' by #10",
          "verdict": "accepted",
          "why": "Each kind is registered by the unit that writes its code, with its fixture board and its expected document, so this unit lands with the registry's interface alone.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "no-kinds-in-js",
          "name": "Module 1 with no kind's code at all, for the time being or for good",
          "verdict": "declined",
          "why": "Module 1 would show no real board, nothing of a board's logic could be built until the build framework is ready, and the Kotlin code would have nothing exact to be equal to.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the HTML boards were never to draw from the tree and the Kotlin modules did not have to wait for the build framework."
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No kind of board is registered here, and the shipped registry, `boardKinds`, is empty.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The kinds' own code, registered by #8 to #11. No kind of board has code that turns its data into its elements in this unit: the repository work board's kind is #8's, the organization work board's #9's, the plan board's #10's and #11's. The registry ships empty; the shipped registry is exported under the name `boardKinds`, and #8 is the first to make it hold a kind. `src/boards/` does not exist after this unit. (Row `no-kind-registered`.) · No reader of a board's data. A kind's code reads its data documents; this unit fixes only what it returns and what the registry holds. · No drawing and no …",
              "hash": "4dcb4e12c976"
            }
          },
          {
            "text": "Each kind is registered by the unit that writes its code: the repository work board's by #8, the organization work board's by #9, and the plan board's by #10 and #11.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The kinds' own code, registered by #8 to #11. No kind of board has code that turns its data into its elements in this unit: the repository work board's kind is #8's, the organization work board's #9's, the plan board's #10's and #11's. The registry ships empty; the shipped registry is exported under the name `boardKinds`, and #8 is the first to make it hold a kind. `src/boards/` does not exist after this unit. (Row `no-kind-registered`.) · No reader of a board's data. A kind's code reads its data documents; this unit fixes only what it returns and what the registry holds. · No drawing and no …",
              "hash": "4dcb4e12c976"
            }
          }
        ],
        "defense": "Left for later: each kind of board is registered by the unit that writes its code, with its fixture board and its expected document, so this unit lands with the registry's interface alone.",
        "steps": [],
        "tests": [
          "component — `test/component/kinds/shipped.test.js`: the shipped registry holds no kind, a case the first unit to register a kind revises"
        ],
        "risks": [],
        "source": "plan.md, Non-goals",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "No kind of board was registered: `boardKinds`, in `src/kinds/shipped.js`, is the empty registry, and a component test holds that it has no kind.",
            "state": "as-planned"
          },
          {
            "text": "Each kind is left to the unit that writes its code, #8 first, then #9 to #11, as the consequences record.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Module 1's first code landed: Elements and Board kinds in `dashboards-js/src/`, the package's one entry point and the tests that hold them on the contract's documents. The contract's stamp now refuses a time that names no instant, and twelve invalid documents show the new refusals. Nothing is published and no version moves.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The units that add to `dashboards-js` (#7 to #13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "Code under `src/elements/`, `src/kinds/` and the kinds' code imports only files of `src/` and reads no file and no clock, held by `src.test.js`; `exports` names the entry point alone; a value is tested against a pattern through `matches`, and a length is counted in code points; a test file holds one module at its path.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The units that change `board-elements/1`",
        "kind": "system",
        "system": "contract",
        "effect": "additive",
        "summary": "The package's copies of the names, patterns and forms change in the same change, held equal to the schema; a new kind comes with its constructor and a new rule with its check.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The kinds' units and the tooling (#8 to #12)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "A kind is added to the registry shipped as `boardKinds`, with its expected document in the writer's form and `src/boards/` in the guard's list; the command finds a data file's kind by the schema it names and prints `validate`'s problems.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Kotlin reader and board source (#15, #17)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "They are held to the problem's shape, the keywords and their places, the order of problems, every pattern read with ECMA-262's meaning, a length counted in code points, the twelve new documents, and the registry's shape with the form of its schema names.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A writer of a stamp that names no instant",
        "kind": "consumer",
        "system": "contract",
        "effect": "breaking",
        "summary": "A document whose stamp met the old pattern and names no instant, such as `2026-02-30T14:07:00Z`, was valid and is invalid. None of the contract's documents is one, and no reader exists out of step.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "The commands and the workflow do not change; the component, deterministic and nonfunctional sets run tests for the first time, and the type check now has files of `src/` to check.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository",
        "system": "dashboards",
        "need": "none",
        "summary": "Nothing to adopt: no code builds or reads a `board-elements/1` document. The contract's tests keep their own check of the eight rules, and only the helper's reading of an entry with a kind and no key changes.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "The 50 constructors and `validate`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "Plain immutable values in and out, with no class and no hook, and the type of each element, part, mark, action and placement named by the entry point; Stable Core from module 1's `1.0.0`, Experimental until then, as the contract they write is.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The registry of board kinds and the outcome",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "dashboards-js",
        "summary": "`emptyBoardKinds`, `boardKinds`, `addBoardKind`, `boardKindById`, `boardKindOfDocument`, `success`, `failure` and `ruleProblem`: open, an interface a consumer adds a kind to, with no kind outside this repository built on it.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "`exports` in `dashboards-js/package.json`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "The entry point `./src/index.js` alone: no other path of the package is reachable through its name.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "surface": "`board-elements/1`'s `$defs/stamp`",
        "change": "changed",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "The stamp refuses a month or a day that does not exist, 29 February of a year that is not a leap year, an hour of 24 and a minute or a second of 60, changed in place under the major.",
        "link": "plan.md#the-stamp"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "api.0",
        "what": "The entry point names the type of each element, part, mark, action and placement besides the forms first planned.",
        "why": "So that a consumer can name every type the constructors and the validation take and give from the entry point alone; the surface stays Experimental and unpublished.",
        "when": "the Correction of Quality Review 1"
      },
      {
        "entry": "downstream.0",
        "what": "The units that add to the package test a value against a pattern through `matches`, and count a length in code points.",
        "why": "A pattern test can throw on a string of millions of characters, and the schema counts a length in code points; one way of reading each keeps the constructors, the validation and later code alike.",
        "when": "the Corrections of Quality Reviews 2 and 3",
        "ref": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.3",
        "what": "The Kotlin units are held to more: a length counted in code points, a value refused by its pattern where the engine cannot test it, the place of fields named as an array index in the order of problems, and the form of a schema name.",
        "why": "The plan left these unstated, and the two languages could differ on them.",
        "when": "Document step: reconciling the consequences",
        "ref": "consequences.md#4-sibling-units"
      },
      {
        "what": "Known gaps recorded for the code as built: Groups nested thousands deep under one key cost the validation minutes and gigabytes, the two rules within one element read inherited fields, and what the entry point imports is held by no test.",
        "why": "Each is what the package does as built, left as it is and written down for the units after it.",
        "when": "Document step: reconciling the consequences",
        "ref": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request passed, on Linux and on Windows at Node 22.12.0, before the merge.",
        "why": "The package had run only on a later Node when the consequences were reconciled, so its floor and Windows were still to be shown.",
        "when": "#6 landing",
        "ref": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ],
    "dump": {
      "computed": {
        "base": "405e6ac",
        "merge": "58e74a6",
        "from": "git"
      },
      "dumps": []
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
    "base": "main"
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
      "name": "The first kind of board registered",
      "note": "`work-board/1`'s code, its fixture board and its expected document, with `src/boards/` added to the list of `src.test.js`: #8, then #9 to #11."
    },
    {
      "name": "The plain HTML preview, which draws any tree",
      "note": "#7."
    },
    {
      "name": "The `elements` command and the built file",
      "note": "#12, which writes a data file's tree."
    },
    {
      "name": "The first release of module 1",
      "note": "#13, which releases the entry point's exports."
    },
    {
      "name": "The Kotlin reader held to the same documents and lists",
      "note": "#15, every pattern of the contract read with ECMA-262's meaning."
    },
    {
      "name": "An adapter of a problem to Standard Schema's issue",
      "note": "In a change of its own, if a consumer asks for one."
    },
    {
      "name": "The key rule, should Microsoft's page come to list `COM0` or `LPT0`",
      "note": "In a change of its own, before #22 writes the first index: the rule, both patterns and a refused key for each."
    }
  ],
  "documents": [
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the unit's three questions, their verification and summary"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the eight stages and every file the change writes"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, its follow-ups and its known gaps, as built"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements and the twelve deviations"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the contract's landing leaves this unit, written at the start of this unit's run; this unit's own research adds its findings to the gaps of four Rows, and its plan adds to them. When the run was taken up again, two follow-ups of the contract were brought into its scope and given a Row each, the names Windows reserves and the contract's runs of continuous integration; their options are what the contract's consequences give for each.",
    "corrections": [
      {
        "what": "Quality Review 3's verdict, the halt that followed it and the resume were recorded wrongly: the halt was recorded at 17:37:31 UTC, when it was received, instead of 17:26:29 UTC, when it happened, and the verdict and the resume were missing, so the review read as still running, the wait on you ended at 17:41:52 UTC and the last correction had no visit of its own. The record is restored in its true order: the verdict and the halt at 17:26:29 UTC, the resume at 17:37:10 UTC, then the correction until the Document step began at 17:41:52 UTC. It was rebuilt from the record as it stood before the halt, with each event applied again at the time it gave; applying the halt alone to that starting point gave back the board as it had stood, and the rebuilt board passes its checks but for one that concerns its page and not its record.",
        "when": "2026-12-22"
      }
    ]
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards": "../../../dashboards/index.html",
      "dashboards-js-elements": "../../../dashboards/dashboards-js-elements/index.html",
      "dashboards-js-board-kinds": "../../../dashboards/dashboards-js-board-kinds/index.html"
    }
  }
}
);
