/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 5,
  "slug": "5-contract",
  "folder": "docs/plans/1-contract-and-dashboards-js/5-contract",
  "kind": "issue",
  "title": "The contract",
  "issueTitle": "The contract",
  "function": "The contract states the form of the documents the modules exchange or are held to, and nothing about any one board. This unit writes `board-elements/1` and `board-index/1` as JSON Schema, the store layout, the token sets and the palette, hand-written valid and invalid fixtures with every element kind in at least one valid tree, and the rule for versions, and adds a check that fails an element kind that is not a term of the vocabulary. It is unit 2 of #1 and lands after #4.",
  "status": "built",
  "sized": "2026-12-20T14:12:14Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-5-contract",
  "baseline": {
    "ref": "main",
    "sha": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7",
    "date": "2026-12-20"
  },
  "asBuilt": {
    "sha": "405e6ac7a551a2d695305948a09c62cb4cbef61b",
    "merge": "405e6ac7a551a2d695305948a09c62cb4cbef61b",
    "pr": 38,
    "date": "2026-12-20",
    "at": "2026-12-20T23:02:03Z",
    "commits": [
      {
        "sha": "7d2e12a",
        "at": "2026-12-20T14:56:20Z",
        "step": "research"
      },
      {
        "sha": "2414b0a",
        "at": "2026-12-20T15:08:35Z",
        "step": "research"
      },
      {
        "sha": "daeb73e",
        "at": "2026-12-20T15:08:37Z",
        "step": "research"
      },
      {
        "sha": "d651c35",
        "at": "2026-12-20T15:08:38Z",
        "step": "research"
      },
      {
        "sha": "4f52a78",
        "at": "2026-12-20T15:45:15Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "0b137e8",
        "merge": "405e6ac",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 153,
        "add": 50576,
        "del": 5017,
        "byKind": {
          "code": {
            "files": 119,
            "add": 11654,
            "del": 0
          },
          "build": {
            "files": 3,
            "add": 72,
            "del": 11
          },
          "documents": {
            "files": 15,
            "add": 9660,
            "del": 30
          },
          "boards": {
            "files": 16,
            "add": 29190,
            "del": 4976
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 26,
          "add": 38277,
          "del": 4977,
          "kinds": {
            "documents": 9088,
            "boards": 34166
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 22,
              "add": 38080,
              "del": 4849,
              "kinds": {
                "documents": 9088,
                "boards": 33841
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 19,
                  "add": 37225,
                  "del": 4711,
                  "kinds": {
                    "documents": 9088,
                    "boards": 32848
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/5-contract/",
                      "files": 12,
                      "add": 28828,
                      "del": 0,
                      "kinds": {
                        "documents": 9075,
                        "boards": 19753
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/",
                      "files": 4,
                      "add": 4680,
                      "del": 2584,
                      "kinds": {
                        "documents": 13,
                        "boards": 7251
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
              "add": 197,
              "del": 128,
              "kinds": {
                "boards": 325
              },
              "system": null
            }
          ]
        },
        {
          "path": "contract/",
          "files": 114,
          "add": 8847,
          "del": 11,
          "kinds": {
            "code": 8313,
            "documents": 545
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 107,
              "add": 6001,
              "del": 0,
              "kinds": {
                "code": 6001
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/board-tokens/",
                  "files": 12,
                  "add": 2795,
                  "del": 0,
                  "kinds": {
                    "code": 2795
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/board-tokens/invalid/",
                      "files": 6,
                      "add": 1819,
                      "del": 0,
                      "kinds": {
                        "code": 1819
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-tokens/newer/",
                      "files": 2,
                      "add": 613,
                      "del": 0,
                      "kinds": {
                        "code": 613
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-tokens/valid/",
                      "files": 1,
                      "add": 303,
                      "del": 0,
                      "kinds": {
                        "code": 303
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/board-elements/",
                  "files": 74,
                  "add": 2642,
                  "del": 0,
                  "kinds": {
                    "code": 2642
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/board-elements/invalid/",
                      "files": 55,
                      "add": 1143,
                      "del": 0,
                      "kinds": {
                        "code": 1143
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-elements/valid/",
                      "files": 5,
                      "add": 842,
                      "del": 0,
                      "kinds": {
                        "code": 842
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-elements/newer/",
                      "files": 11,
                      "add": 206,
                      "del": 0,
                      "kinds": {
                        "code": 206
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/board-index/",
                  "files": 20,
                  "add": 560,
                  "del": 0,
                  "kinds": {
                    "code": 560
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/board-index/invalid/",
                      "files": 12,
                      "add": 299,
                      "del": 0,
                      "kinds": {
                        "code": 299
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-index/valid/",
                      "files": 3,
                      "add": 110,
                      "del": 0,
                      "kinds": {
                        "code": 110
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/board-index/newer/",
                      "files": 2,
                      "add": 47,
                      "del": 0,
                      "kinds": {
                        "code": 47
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/boards/",
                  "files": 1,
                  "add": 4,
                  "del": 0,
                  "kinds": {
                    "code": 4
                  },
                  "system": "contract"
                }
              ]
            },
            {
              "path": "contract/schema/",
              "files": 3,
              "add": 2003,
              "del": 0,
              "kinds": {
                "code": 2003
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/schema/board-elements/",
                  "files": 1,
                  "add": 1672,
                  "del": 0,
                  "kinds": {
                    "code": 1672
                  },
                  "system": "contract"
                },
                {
                  "path": "contract/schema/board-tokens/",
                  "files": 1,
                  "add": 182,
                  "del": 0,
                  "kinds": {
                    "code": 182
                  },
                  "system": "contract"
                },
                {
                  "path": "contract/schema/board-index/",
                  "files": 1,
                  "add": 149,
                  "del": 0,
                  "kinds": {
                    "code": 149
                  },
                  "system": "contract"
                }
              ]
            },
            {
              "path": "contract/tokens/",
              "files": 1,
              "add": 303,
              "del": 0,
              "kinds": {
                "code": 303
              },
              "system": "contract"
            },
            {
              "path": "contract/vocabulary/",
              "files": 2,
              "add": 178,
              "del": 0,
              "kinds": {
                "code": 6,
                "documents": 172
              },
              "system": "contract"
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 9,
          "add": 3401,
          "del": 0,
          "kinds": {
            "code": 3341,
            "build": 60
          },
          "system": "dashboards-js",
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 7,
              "add": 3341,
              "del": 0,
              "kinds": {
                "code": 3341
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 5,
                  "add": 3310,
                  "del": 0,
                  "kinds": {
                    "code": 3310
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/contract/",
                      "files": 5,
                      "add": 3310,
                      "del": 0,
                      "kinds": {
                        "code": 3310
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/integration/",
                  "files": 2,
                  "add": 31,
                  "del": 0,
                  "kinds": {
                    "code": 31
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/integration/contract/",
                      "files": 1,
                      "add": 31,
                      "del": 0,
                      "kinds": {
                        "code": 31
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
          "path": ".github/",
          "files": 1,
          "add": 12,
          "del": 11,
          "kinds": {
            "build": 23
          },
          "system": null,
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 12,
              "del": 11,
              "kinds": {
                "build": 23
              },
              "system": null
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/dashboard.html",
          "add": 10336,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/plan.js",
          "add": 4710,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/plan.json",
          "add": 4707,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/plan.md",
          "add": 2512,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/dashboard.html",
          "add": 1556,
          "del": 861,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.js",
          "add": 1556,
          "del": 861,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/plan.json",
          "add": 1556,
          "del": 861,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/superseded/plan-2026-12-20-2.md",
          "add": 2275,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/superseded/plan-2026-12-20.md",
          "add": 1955,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 1239,
          "del": 709,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 1239,
          "del": 709,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 1239,
          "del": 709,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/schema/board-elements/1.schema.json",
          "add": 1672,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/test/gating/contract/support.js",
          "add": 1017,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/contract/schema.test.js",
          "add": 953,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/contract/fixtures.test.js",
          "add": 929,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/research/README.md",
          "add": 481,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/research/element-json-form.md",
          "add": 478,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/research/schema-dialect-and-validation.md",
          "add": 428,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/research/index-name-and-keys.md",
          "add": 380,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "contract/README.md",
          "add": 362,
          "del": 11,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "contract/fixtures/board-elements/invalid.json",
          "add": 350,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/board.js",
          "add": 285,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 285,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 285,
          "del": 46,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/contract/tokens.test.js",
          "add": 313,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "contract/fixtures/board-elements/valid/bars-and-marks.json",
          "add": 312,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/name-twice.json",
          "add": 309,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/newer/unknown-tone.json",
          "add": 309,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/newer/unknown-field.json",
          "add": 304,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/title-not-string.json",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/upper-case-colour.json",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/wrong-schema.json",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/valid/other-values.json",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/tokens/tokens.json",
          "add": 303,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/no-dark.json",
          "add": 302,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-tokens/invalid/name-missing.json",
          "add": 299,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/final-implementation.md",
          "add": 296,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md",
          "add": 270,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 127,
          "del": 86,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/board-elements/valid/containers.json",
          "add": 204,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-elements/valid/actions-and-selection.json",
          "add": 188,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/schema/board-tokens/1.schema.json",
          "add": 182,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/vocabulary/ui.md",
          "add": 172,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "contract"
        },
        {
          "path": "contract/schema/board-index/1.schema.json",
          "add": 149,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-elements/valid/labels-and-controls.json",
          "add": 133,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/test/gating/contract/vocabulary.test.js",
          "add": 98,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "contract/fixtures/board-elements/newer.json",
          "add": 79,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-index/invalid.json",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/board-index/valid/every-board-kind.json",
          "add": 65,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        }
      ],
      "rest": {
        "files": 103,
        "add": 2091,
        "del": 72
      }
    }
  },
  "systems": [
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
      "slug": "dashboards-js",
      "name": "dashboards-js",
      "slot": 1,
      "top": "dashboards-js",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-20T23:02:41Z",
    "updated": "2026-12-20T23:02:41Z",
    "detail": "The change is merged to main by pull request 38; its two checks passed on Linux and Windows, with the install before the test sets in both.",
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
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-20T23:02:41Z"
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
      ],
      "document": [
        {
          "since": "2026-12-20T21:22:48Z",
          "ended": "2026-12-20T23:02:41Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "document",
            "at": "2026-12-20T22:58:17Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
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
          }
        }
      ]
    },
    "next": null,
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
        "since": "2026-12-20T14:39:01Z",
        "ended": "2026-12-20T14:56:12Z",
        "by": "halted"
      }
    ],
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
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#2-current-state",
      "note": "unit 2's gaps, from the design's current state and its decomposition"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-20",
      "ref": "../architecture.md#10-alternatives-considered",
      "note": "the design's choices for the contract and the alternatives it weighed"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "seven stages, from the validator to the checks, with what the change leaves for the later units in consequences.md"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-20",
      "ref": "research/README.md#summary",
      "note": "the alternatives the plan and its research weighed: the dialect, the element's form, the layout's names, the neutrals and the validator"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-20",
      "ref": "PR #38",
      "note": "merged as 405e6ac"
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
      "label": "Halted at the interview: waiting on you (Two choices on how the contract is built: how its schemas and fixtures are checked, and how its documents name what the vocabulary file does not hold yet.)"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Resumed at research"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research planning: 3 questions drafted"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research started: `schema-dialect-and-validation`, `element-json-form`, `index-name-and-keys`"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research returned: `schema-dialect-and-validation`",
      "ref": "research/schema-dialect-and-validation.md"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research returned: `element-json-form`",
      "ref": "research/element-json-form.md"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Research returned: `index-name-and-keys`",
      "ref": "research/index-name-and-keys.md"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Verification started: 3 findings"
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
      "label": "Plan stage: write · re-pass: done — The slice holds against main as the repository foundation was built, and its open points are settled: the schemas in JSON Schema 2020-12 checked by Ajv 8.20.0 in the package's tests, the form of an element, and the index's name and keys."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft makes the contract in seven stages: Ajv 8.20.0 pinned and installed before the test sets in both runs of continuous integration, the three schemas, the token document, the documents to test against, the check of the kinds against SpartanUI's vocabulary, the documents with the repository foundation's record of its first runs, and a final check."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: the contract publishes nothing yet, pins the form of its three schemas, the rules beyond them, the documents to test against and the token document for the JavaScript and Kotlin units that read them, and records what its tests do not hold."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The plan is accepted in seven stages, each field's default stated in the schemas and held by the tests, and the consequences record the seams the contract fixes for the JavaScript and Kotlin units, the follow-ups and the known gaps."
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
      "label": "Branch `feat/issue-5-contract` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S1 done; S2 current: The schemas"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S2 done; S3 current: The token sets and the palette"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S3 done; S4 current: The documents to test against"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S4 done; S5 current: The vocabulary check"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S5 done; S6 current: The documents"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S6 done; S7 current: The checks"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: changes requested, 7 findings (7 other; 6 test, 1 code)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution: Revise the plan for the review's findings current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution: 1 stage done; Build the fixes current"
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
      "label": "Quality Review 2: changes requested, 6 findings (2 minor, 4 other; 3 test, 3 code)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 2: Revise the plan for the second review's findings current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Resolution of Quality Review 2: 1 stage done; Build the fixes current"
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
      "label": "Quality Review 3: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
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
      "label": "Landed in PR #38, merge 405e6ac",
      "ref": "PR #38"
    }
  ],
  "rows": [
    {
      "id": "element-schema",
      "group": "Schemas",
      "name": "The `board-elements/1` schema",
      "system": "contract",
      "where": "`contract/schema/`",
      "gap": {
        "kind": "missing",
        "summary": "No form of a board exists between its data and its markup. Each template builds its markup straight from the data in inline script, so there is no element tree and no schema for one that two languages could both be held to.",
        "evidence": [
          "`../architecture.md` §2.1 — the renderer inline in each of the five templates, 14,689 lines together",
          "`contract/README.md` at 0b137e8 — \"Nothing is here yet\""
        ],
        "source": "`../architecture.md` §2.1",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "elements-json-schema",
          "name": "`board-elements/1` as JSON Schema in `contract/schema/`, a folder at the root that is data only and that each language writes its types against by hand: a board's kind, title and header facts, its Tabs and their elements, the inspector's entry for each selection key, its Legends and its footer; each element a term of the vocabulary with a stable key, its text, its children, a tone that is a token and never a colour, a state, a Group's placement, and at most one action from a closed list",
          "verdict": "accepted",
          "why": "Both toolchains read it as files and neither module owns it; what a Tab, a Disclosure or a Switch can show is all in the tree, so an action never needs the board's data.",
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
        },
        {
          "id": "generated-types",
          "name": "The Kotlin types generated from the schema, or the schema from the Kotlin types",
          "verdict": "declined",
          "why": "It removes one way to drift but adds a generator to the build; the closed vocabulary keeps the contract small enough to write twice and hold to fixtures.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the contract is no longer small enough to write twice."
        },
        {
          "id": "data-schemas",
          "name": "The boards' data stated in the contract, as schemas",
          "verdict": "declined",
          "why": "The data's shapes belong to the boards' own rules and change with them: a schema here would be a third statement of them, kept by hand.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "Once the data rules live in this repository (F2, F5)."
        },
        {
          "id": "draft-07",
          "name": "JSON Schema draft-07",
          "verdict": "declined",
          "why": "The fields every element shares could not be stated once with each kind still closed; draft 2019-09 adds nothing over 2020-12 here.",
          "source": "research/README.md, Summary, topic 1",
          "link": "research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them"
        },
        {
          "id": "format-keyword",
          "name": "`format` for times and addresses",
          "verdict": "declined",
          "why": "It needs a second package, or checks nothing; a `pattern` says the same on every validator.",
          "source": "plan.md, Non-goals; research/README.md, Summary, topic 1",
          "link": "plan.md#non-goals"
        },
        {
          "id": "dynamic-ref",
          "name": "`$dynamicRef` for the recursive element",
          "verdict": "declined",
          "why": "The validator's run of the specification's suite skips its cases, the specification's own pattern for a closed recursive schema among them.",
          "source": "research/README.md, Summary, topic 1",
          "link": "research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them"
        },
        {
          "id": "keyed-object",
          "name": "Each element as an object keyed by its kind, `{\"Card\": {…}}`",
          "verdict": "declined",
          "why": "A kind a reader does not know would read as a field it does not know, and the Kotlin reader would need a serializer written by hand.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1"
        },
        {
          "id": "mark-as-element",
          "name": "A mark as an element that wraps the element it marks",
          "verdict": "declined",
          "why": "A reader that does not know the mark would draw the marked element as the fallback line, and an Arrow or a Tracer would take a place in its parent's layout.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1"
        },
        {
          "id": "if-then-per-kind",
          "name": "An `if`/`then` per kind, or one element schema with an `enum` of kinds",
          "verdict": "declined",
          "why": "Each element is tried against every kind, and the errors do not point at the element clearly.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1",
          "wins": "For a validator with no `discriminator`."
        },
        {
          "id": "fractions",
          "name": "Numbers with a fraction",
          "verdict": "declined",
          "why": "JavaScript, the JVM and Wasm print a fraction three ways, so a document read and written again would change.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1"
        },
        {
          "id": "key-where-named",
          "name": "A key only on the elements something names",
          "verdict": "declined",
          "why": "The documents would be smaller, but the design gives every element a key, which carries what is open on a board across a rewrite and lets a renderer leave alone what did not change.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1",
          "wins": "If a key on every element proves too costly for a large board (P5); a later major may shorten keys."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`board-elements/1` is written in JSON Schema 2020-12, at `contract/schema/board-elements/1.schema.json`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "It uses the core of 2020-12 alone, with Ajv's `discriminator`, and no `format`, `$dynamicRef`, condition or `unevaluatedItems`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Every element, mark, action and placement names its kind in a `kind` property, written first.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Every element carries a key, used once in its document and kept while the element is the same.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "An element holds only the fields that differ from their defaults, and never `null`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "A default that is one value stands in the schema as its field's `default`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "The 31 kinds of element are terms of SpartanUI's vocabulary, one definition each.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Each kind is closed in its own definition, never in the union beside `discriminator`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "The 7 marks are entries of an element's `marks`, never its children.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "An element takes at most one action, of seven: `select`, `showTab`, `toggle`, `setSwitch`, `openBoard`, `openLink` and `openFile`.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "A Group places its children in a column by default, or in a wrapping line, a grid or a canvas.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "What a Tab, a Disclosure and a Switch show is in the document.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "An element carries a tone of the token sets, never a colour.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Every number is a whole number.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Every time is a whole-second UTC stamp.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          },
          {
            "text": "Eight rules the schema cannot state are named in `contract/README.md`, each broken by an invalid document.",
            "ref": "plan.md#the-board-elements1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-elements1-schema",
              "heading": "The `board-elements/1` schema",
              "paragraph": "A `board-elements/1` document is one board as elements of the vocabulary, with no look (§6.1). The form below is the research's (findings, recommendation); the field names are this plan's.",
              "hash": "e3f7ec5f0da9"
            }
          }
        ],
        "defense": "One system, the contract, as data: one schema file in the core of JSON Schema 2020-12, which compiles under the validator's strict mode and gives one error at an invalid element. It states what a writer of the major writes; the reader's wider rule is stated in words beside it, and eight rules the schema cannot state are checked by the tests' helper and broken by invalid documents.",
        "steps": [
          {
            "id": "S2.elements",
            "what": "Write `board-elements/1`: the top level, the 31 kinds under `discriminator` on `kind`, the shared fields in `common`, the marks, actions and placements as closed unions, each default as its field's `default`.",
            "files": [
              "contract/schema/board-elements/1.schema.json"
            ],
            "check": "`schema.test.js` cases 1 to 4 and 7 pass; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#contractschemaboard-elements1schemajson"
          },
          {
            "id": "S2.support",
            "what": "Write the tests' helper: reading the contract's files, the one way to build the validator, the checks of the eight rules beyond the schema, the defaults it states and the check of a writer's form.",
            "files": [
              "dashboards-js/test/gating/contract/support.js"
            ],
            "check": "the type check passes over it",
            "link": "plan.md#the-tests-helper-module"
          },
          {
            "id": "S2.schema-test",
            "what": "Write the schemas' test.",
            "files": [
              "dashboards-js/test/gating/contract/schema.test.js"
            ],
            "check": "`npm test` passes after `npm ci`; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#schematestjs"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/schema.test.js`: valid 2020-12 that compiles strictly, names itself, keeps to the core and refers to nothing outside itself, its unions open beside the discriminator with each kind closed, and each stated default accepted by its field",
          "gating — `test/gating/contract/fixtures.test.js`: the `board-elements/1` documents, valid, invalid as recorded and newer as recorded, every term and shared field covered, every refusal keyword and rule refused once, the writer's form"
        ],
        "risks": [
          "The form is shaped before any renderer: the preview and the Compose renderer may each ask for a field. An optional field is additive; anything else is an incompatible change, made under the same major while the contract is Experimental.",
          "The Kotlin reader's reading of the form (P2) rests on kotlinx.serialization's source and tests, with nothing compiled; the Kotlin element model's conformance over the documents proves it.",
          "What a key on every element costs a large board's document was not measured (P5)."
        ],
        "source": "plan.md, The `board-elements/1` schema and S2",
        "link": "plan.md#the-board-elements1-schema"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`contract/schema/board-elements/1.schema.json` was written in JSON Schema 2020-12; it is valid 2020-12 and compiles strictly; the top level's `kind` and `title` took descriptions the plan left out.",
            "state": "amended",
            "ref": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives",
            "excerpt": {
              "ref": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives",
              "heading": "D3. The words of two schemas that the plan gives",
              "paragraph": "Departs from: · `contract/schema/board-elements/1.schema.json`: the root's `properties`, whose `kind` and `title` carry no `description`; · `contract/schema/board-tokens/1.schema.json`: its `description`, which ends \"A reader accepts this major, ignores a name or a field it does not know, and refuses a document that lacks a name of this major or holds one twice.\" · As built: · the top level's `kind` has the `description` \"The kind of board. The top level is no element, mark, action or placement, so its kind names the board's.\", and its `title` has \"The board's title.\"; · `board-tokens/1`'s …",
              "hash": "ebbb45eccb57"
            }
          },
          {
            "text": "It uses a closed list of keywords, the core of 2020-12 with Ajv's `discriminator` and a `oneOf` only beside it; the gating tests fail any other keyword.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Every element, mark, action and placement names its kind in a `kind` property, and every valid document writes it first.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Every element carries a key, held once in its document by the rule `key-once`, which an invalid document breaks for each of its branches.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "An element holds only the fields that differ from their defaults, and never `null`; every valid document is in that form.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "A default that is one value stands in the schema as its field's `default`, each held where it stands and by its value.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "The 31 kinds of element are terms of SpartanUI's vocabulary, one definition each, as the pinned copy holds them.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Each kind is closed in its own definition, in four unions on `kind`; a fault of a known kind gives that kind's own errors, one for each keyword it breaks, not one error at the element.",
            "state": "amended",
            "ref": "final-implementation.md#d1-how-many-errors-the-validator-gives-for-an-invalid-element",
            "excerpt": {
              "ref": "final-implementation.md#d1-how-many-errors-the-validator-gives-for-an-invalid-element",
              "heading": "D1. How many errors the validator gives for an invalid element",
              "paragraph": "Departs from: The validator and continuous integration: \"`discriminator` turns the union of 31 kinds into one error at the element\". Also The `board-elements/1` schema, its paragraph on how the schema is written for strict compilation: \"an invalid element then gives one error at its place: … and a field of the wrong form one error at that field alone\". · As built: the helper's `createAjv` says that the discriminator \"checks an element, a mark, an action or a placement against the one definition its kind names, not against every branch of its union. So a kind outside the union, or no kind, …",
              "hash": "16772c88d482"
            }
          },
          {
            "text": "The 7 marks are entries of an element's `marks`, never its children.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "An element takes at most one action of the seven; `contract/README.md` and the schema say that a value an action carries is a key, an address, a file's path or a position, all in the document.",
            "state": "amended",
            "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
              "heading": "D2. What an action's values are, and which surface the slots were checked against",
              "paragraph": "Departs from: The `board-elements/1` schema: \"An action is one object, at most one per element. Each value is a key or an address in the document, so an action never needs the board's data.\" Also The token sets and the palette, its list of the tones: \"the two surfaces the slots were checked against, `background` and `surface`\". · As built: `contract/README.md`: \"Each value an action carries is written in the document (a key, an address, a file's path or, for `setSwitch`, a position), so an action never needs the board's data.\" The `description` of `board-elements/1`'s `$defs/action` says the …",
              "hash": "07e5f488fcb2"
            }
          },
          {
            "text": "A Group places its children in a column by default, or in a wrapping line, a grid or a canvas, the four placements.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "What a Tab, a Disclosure and a Switch show is in the document.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "An element carries a tone of the token sets, never a colour.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Every number is a whole number; a number that is not whole is refused, and a whole number written with a fraction is left as a known gap.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Every time is a whole-second UTC stamp, held by a pattern.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Eight rules the schema cannot state are named in `contract/README.md`, and each branch of each is broken by an invalid document.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"It uses the core of 2020-12 alone, with Ajv's `discriminator`, and no `format`, `$dynamicRef`, condition or `unevaluatedItems`.\" now reads: \"It uses a closed list of keywords, the core of 2020-12 with Ajv's `discriminator`, a `oneOf` only beside it; another keyword enters only by a change to the list.\"",
            "why": "The first review found the core held only as a list of banned keywords, so another keyword could enter with no failing case.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "The Verdict's statement \"Eight rules the schema cannot state are named in `contract/README.md`, each broken by an invalid document.\" now reads: \"Eight rules the schema cannot state are named in `contract/README.md`, each branch of each broken by an invalid document.\"",
            "why": "The first review found half the branches of the rules beyond the schemas broken by no document.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"A refusal of a key used twice names one place, in the order of keys the contract states, whatever order a document writes its fields in.\"",
            "why": "The first review's code finding: the contract did not say which key is the second one, so two readers could name different places.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"A `pattern` has ECMA-262's meaning, which a reader on another engine applies.\"",
            "why": "The first review noted that another engine reads white space in a pattern otherwise, so keys with a no-break space could pass there.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"Each object form is closed, each field's form is stated, each type is one type, and the required fields, bounds, named values, references, patterns and defaults are those the plan lists, which the tests hold one by one.\"",
            "why": "The first review found most single requirements of the schemas held by no case, and the second that the form each field refers to and each default's value were held by none either.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"The rules read of an element of a kind a reader does not know its kind and its key alone, and of every element only the fields its kind takes.\"",
            "why": "The second review's code finding: the contract did not say whether the rules reach what an element of a later kind holds.",
            "when": "Resolution of Quality Review 2",
            "ref": "c6ac0f7"
          },
          {
            "what": "The descriptions of the top level's `kind` and `title`, which the plan left out, and the description of an action, which names a file's path and a position among an action's values.",
            "why": "`board-index/1` describes a board's kind and title so, and the plan's own table of actions holds a path and a boolean.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives"
          },
          {
            "what": "The validator's error count, as the helper's comment states it: one error for a kind outside the union or no kind, and for a fault of a known kind one error for each keyword broken.",
            "why": "These are the validator's errors as built; no case rests on the count.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d1-how-many-errors-the-validator-gives-for-an-invalid-element"
          }
        ],
        "files": [
          "contract/schema/board-elements/1.schema.json"
        ],
        "tests": "gating: `schema.test.js`, its cases for each schema and for the unions, the key, the defaults and the lists; `fixtures.test.js` over the 71 documents of `board-elements/1`.",
        "commits": [
          "c6ac0f7"
        ]
      }
    },
    {
      "id": "index-schema",
      "group": "Schemas",
      "name": "The `board-index/1` schema",
      "system": "contract",
      "where": "`contract/schema/`",
      "gap": {
        "kind": "missing",
        "summary": "No document names the boards of a set of checkouts. What finds them today is the boards' layout of a checkout and their live markers, neither of which is a contract another program can be held to.",
        "evidence": [
          "`../architecture.md` §2.1 — a checkout's git-ignored live folder holds the marker that names each issue's newest board on the machine",
          "`../architecture.md` §12 — the layout of a checkout and the live markers are no contract"
        ],
        "source": "`../architecture.md` §2.1, §12",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "index-json-schema",
          "name": "`board-index/1` as JSON Schema: per repository, each board's kind and title, the key of each data document it is made from, where its data and its HTML board are on the machine, whether it follows a live run, and a revision that changes whenever its data does",
          "verdict": "accepted",
          "why": "A reader learns what changed by reading the index again and comparing revisions, the same way in a folder, on a static host and behind a local server.",
          "source": "`../architecture.md` §6.1",
          "link": "../architecture.md#61-the-contract-contract"
        },
        {
          "id": "changes-pushed",
          "name": "Changes pushed to the browser, in place of reading the index again",
          "verdict": "declined",
          "why": "The server would be more than a server of files, and the same web application could not run on a static host.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If a second or two mattered (A16)."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`board-index/1` is written in JSON Schema 2020-12, at `contract/schema/board-index/1.schema.json`.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "Its form is closed at every level.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "The index lists repositories, each by its owner and name as GitHub has them, with its boards.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "A board names its kind, its title, its HTML board as a `file:` URL, and its data documents, the first the one that names it.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "A board may say that it follows a live run, `false` by default.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "A data document carries its key, its revision and its place on the machine as a `file:` URL.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "A revision is the lowercase hexadecimal SHA-256 of the document's bytes.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "Two rules beyond the schema refuse a data document's key, or a repository, named twice.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          },
          {
            "text": "A reader hands off a board of a kind it does not know.",
            "ref": "plan.md#the-board-index1-schema",
            "excerpt": {
              "ref": "plan.md#the-board-index1-schema",
              "heading": "The `board-index/1` schema",
              "paragraph": "The index lists the boards of a set of checkouts (§6.1). Its form is closed at every level (`additionalProperties: false`):",
              "hash": "e020bae44a8e"
            }
          }
        ],
        "defense": "One system, the contract, as data: a small closed schema for the list of boards of a set of checkouts, each data document carrying a revision that is the same from every copy and every host, so a reader learns what changed by reading the index again.",
        "steps": [
          {
            "id": "S2.index",
            "what": "Write `board-index/1`: the repositories, their boards and each board's data documents, closed at every level, with a board's `live` defaulting to `false`.",
            "files": [
              "contract/schema/board-index/1.schema.json"
            ],
            "check": "`schema.test.js` cases 1 to 3 and 7 pass for it; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#contractschemaboard-index1schemajson"
          },
          {
            "id": "S4.index-docs",
            "what": "Write the `board-index/1` documents, valid, invalid and newer, with their records, the two rules beyond the schema each broken once.",
            "files": [
              "contract/fixtures/board-index/"
            ],
            "check": "`fixtures.test.js` cases 1 to 4 and 6 pass for them",
            "link": "plan.md#contractfixturesboard-index"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/schema.test.js`: valid and compiles strictly, names itself, keeps to the core, the default of `live` accepted",
          "gating — `test/gating/contract/fixtures.test.js`: the `board-index/1` documents as recorded, and the fixture boards' index"
        ],
        "risks": [
          "Owner and repository names are taken to be unique whatever their case (P7); if two differ only in case, they give one key, and the writer of the index leaves the second out and names it.",
          "A place on the machine compared as a string would differ between `file:/x` and `file:///x`: it is read back through the runtime, never compared as text."
        ],
        "source": "plan.md, The `board-index/1` schema and S2",
        "link": "plan.md#the-board-index1-schema"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`contract/schema/board-index/1.schema.json` was written in JSON Schema 2020-12; it is valid 2020-12 and compiles strictly.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Its form is closed at every level.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "The index lists repositories, each by its owner and name as GitHub has them, with its boards.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A board names its kind, its title, its HTML board as a `file:` URL, and its data documents, the first the one that names it.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A board may say that it follows a live run, `false` by default.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A data document carries its key, its revision and its place on the machine as a `file:` URL.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A revision is the lowercase hexadecimal SHA-256 of the document's bytes, held by a pattern.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Two rules beyond the schema refuse a data document's key named twice in the index, in one repository or in two, and a repository named twice, its owner and name compared whatever their case.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A reader hands off a board of a kind it does not know; a newer document shows one.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"Two rules beyond the schema refuse a data document's key, or a repository, named twice.\" now reads: \"Two rules beyond the schema refuse a data document's key named twice in the index, in one repository or in two, and a repository named twice, its owner and its name compared together whatever their case.\"",
            "why": "The second review asked for each branch of each rule to be stated and broken by its own document.",
            "when": "Resolution of Quality Review 2",
            "ref": "c6ac0f7"
          }
        ],
        "files": [
          "contract/schema/board-index/1.schema.json"
        ],
        "tests": "gating: `schema.test.js`, its cases for each schema and the key of a data document; `fixtures.test.js` over the 17 documents of `board-index/1`.",
        "commits": [
          "c6ac0f7"
        ]
      }
    },
    {
      "id": "store-layout",
      "group": "Store",
      "name": "The store layout",
      "system": "contract",
      "where": "`contract/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing states where a reader finds a set of boards: under which name the index stands and where each data document is, so a folder, a static host and a local server would each be read their own way.",
        "evidence": [
          "`../architecture.md` §6.1 — the store layout, owned by the contract",
          "`contract/README.md` at 0b137e8 — no layout stated"
        ],
        "source": "`../architecture.md` §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "fixed-index-name",
          "name": "The index under one fixed name, each data document under its key, as the file its board's writer left, and nothing a reader has to list a folder for",
          "verdict": "accepted",
          "why": "A store is then the same thing in a folder, on a static host and behind the local server.",
          "source": "`../architecture.md` §6.1",
          "link": "../architecture.md#61-the-contract-contract"
        },
        {
          "id": "made-trees-store",
          "name": "A store of made trees on disk, between what reads the data and what draws",
          "verdict": "declined",
          "why": "Each application makes its trees in process, and a writer on disk would bring a lock, a cache to keep fresh and paths to keep short.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If making a tree were slow (A7), or if a program that cannot run a definition had to draw boards."
        },
        {
          "id": "trees-committed",
          "name": "Element trees committed beside the boards, or embedded in them",
          "verdict": "declined",
          "why": "Every event of a run would commit a second large derived file, and a clone could hold a tree older than its data; a tree is cheap to make where it is shown.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If boards had to be drawn on a device that can run no definition."
        },
        {
          "id": "index-named-board-index",
          "name": "The index named `board-index.json`",
          "verdict": "declined",
          "why": "The document's schema name already says what it is.",
          "source": "research/README.md, Summary, topic 3",
          "link": "research/README.md#3-the-index-and-the-documents-under-one-address-1"
        },
        {
          "id": "opaque-key",
          "name": "An opaque key: a counter or a hash",
          "verdict": "declined",
          "why": "Not the same across copies unless it is kept somewhere, and unreadable in the documents and in a log.",
          "source": "research/README.md, Summary, topic 3",
          "link": "research/README.md#3-the-index-and-the-documents-under-one-address-1"
        },
        {
          "id": "key-without-owner",
          "name": "A key of the repository and the path, with no owner",
          "verdict": "declined",
          "why": "Two owners' repositories of one name, a fork and its upstream among them, would share keys.",
          "source": "research/README.md, Summary, topic 3",
          "link": "research/README.md#3-the-index-and-the-documents-under-one-address-1"
        },
        {
          "id": "drop-leading-dot",
          "name": "A leading dot dropped from a name, rather than escaped",
          "verdict": "declined",
          "why": "`.github` and `github` would share keys.",
          "source": "research/README.md, Summary, topic 3",
          "link": "research/README.md#3-the-index-and-the-documents-under-one-address-1"
        },
        {
          "id": "include-hidden-files",
          "name": "The Pages workflow's `include-hidden-files`",
          "verdict": "declined",
          "why": "New in v5.0.0, and of no help to a Jekyll build or to tools that skip hidden folders; the key rule keeps dots off the start of a segment instead.",
          "source": "research/README.md, Summary, topic 3",
          "link": "research/README.md#3-the-index-and-the-documents-under-one-address-1"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The index is `index.json` at the root of an address that always ends in `/`.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "Each data document stands under its key, relative to the address, as the file its board's writer left, and is read whole.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "Nothing a reader needs is found by listing a folder.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "A key is the owner's login and the repository's name in lower case, then the data file's path in its repository.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "A `!` stands before a repository's name that begins with a dot, an underscore or a hyphen, or whose first part is a name Windows reserves.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "A key is at most 160 characters long.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "`board-index/1` and `board-elements/1` hold a key to the same pattern, which a test holds equal.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "Readers never make or parse a key: they resolve it against the index's address.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          },
          {
            "text": "The documents are `application/json` in UTF-8 with no byte order mark.",
            "ref": "plan.md#the-layout-under-one-address",
            "excerpt": {
              "ref": "plan.md#the-layout-under-one-address",
              "heading": "The layout under one address",
              "paragraph": "(Summary, topic 3; findings, recommendation)",
              "hash": "d5416533b0af"
            }
          }
        ],
        "defense": "One system, the contract, as a rule and its pattern: the same files are read the same way from a folder on any system, from a static host and from an HTTP server on the machine. Every name rests on a finding about the Pages workflow, Windows' reserved names, case, and what a URL path holds unencoded.",
        "steps": [
          {
            "id": "S2.index",
            "what": "State the key's rule as one `pattern` with `maxLength` 160, in `$defs/documentKey` of `board-index/1` and of `board-elements/1` alike.",
            "files": [
              "contract/schema/board-index/1.schema.json",
              "contract/schema/board-elements/1.schema.json"
            ],
            "check": "`schema.test.js` cases 5 and 6: the two equal, the layout's keys accepted and the others refused",
            "link": "plan.md#the-layout-under-one-address"
          },
          {
            "id": "S4.boards",
            "what": "Write the fixture boards' index, a valid `board-index/1` document that lists no board yet.",
            "files": [
              "contract/fixtures/boards/index.json"
            ],
            "check": "`fixtures.test.js` cases 7 and 8 pass",
            "link": "plan.md#contractfixturesboardsindexjson"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/schema.test.js`: one key rule in both schemas, and the key's lists of accepted and refused keys",
          "gating — `test/gating/contract/fixtures.test.js`: the fixture boards' index valid with each document at its key and revision, and no name under `contract/fixtures/` beginning with a dot"
        ],
        "risks": [
          "A repository or path that breaks the rule leaves that board out of an index, named; every board of the organization checked out here meets it, the longest key at 109 of 160 characters.",
          "Unquoted, a shell reads a `!` in a key as a history reference; no script of the change runs a key through a shell.",
          "GitHub Pages' headers for `.json` and its cache lifetime were not observed (P6): a reader on the project site may see a new revision later.",
          "A revision is the SHA-256 of a file's bytes: a checkout that converted line endings would fail it, which `.gitattributes` prevents on every system."
        ],
        "source": "plan.md, The layout under one address, S2 and S4",
        "link": "plan.md#the-layout-under-one-address"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The index is `index.json` at the root of an address that always ends in `/`; `contract/fixtures/boards/index.json` is the fixture boards' index.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Each data document stands under its key, relative to the address, and is read whole.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Nothing a reader needs is found by listing a folder.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A key is the owner's login and the repository's name in lower case, then the data file's path in its repository.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A `!` stands before a repository's name that begins with a dot, an underscore or a hyphen, or whose first part is a name Windows reserves.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A key is at most 160 characters long.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "`board-index/1` and `board-elements/1` hold a key to the same pattern, which a gating case holds equal.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Readers never make or parse a key: they resolve it against the index's address, as `contract/README.md` says.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "The documents are UTF-8 with no byte order mark, LF endings and a final newline, each written as two-space JSON.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          }
        ],
        "changes": [],
        "files": [
          "contract/fixtures/boards/index.json",
          "contract/README.md"
        ],
        "tests": "gating: `schema.test.js`, the key's lists of accepted and refused values; `fixtures.test.js`, the fixture boards' index.",
        "commits": [
          "c6ac0f7",
          "43afbed"
        ]
      }
    },
    {
      "id": "tokens",
      "group": "Tokens",
      "name": "The token sets and the palette",
      "system": "contract",
      "where": "`contract/tokens/`",
      "gap": {
        "kind": "missing",
        "summary": "The tones, text roles and states, and the colours they take, are stated only in the boards' own rules and in the JavaScript the templates and scripts run; nothing a Kotlin module could read holds them as data.",
        "evidence": [
          "`../architecture.md` §6.1 — the twelve system slots, plain and neutral, and the status scales, each with its light and its dark value",
          "`../architecture.md` §2.1 — what reads a board's data is JavaScript alone",
          "`../architecture.md` §8 — the palette script, in scope now as a port into the contract"
        ],
        "source": "`../architecture.md` §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "tokens-as-data",
          "name": "The token sets and the palette as data, written again from the palette the boards draw today: the twelve system slots, plain and neutral, and the status scales, each with its light and its dark value; the token names closed and promised, the values following the boards' colour coding",
          "verdict": "accepted",
          "why": "Every renderer takes its colours from one statement and an element carries a tone, never a colour; the boards' own palette script stays as it is until it reads the contract (F2).",
          "source": "`../architecture.md` §6.1, §8, §9",
          "link": "../architecture.md#61-the-contract-contract"
        },
        {
          "id": "neutrals-per-group",
          "name": "A set of neutrals per group of boards, the warmer set kept for the issue and tracking boards",
          "verdict": "declined",
          "why": "A tone would have two colours in a theme; the palette holds the cool set, the one `palette.js` checked the slots against.",
          "source": "plan.md, The token sets and the palette",
          "link": "plan.md#the-token-sets-and-the-palette",
          "wins": "If every board must keep its own neutrals (P8): the palette then takes the group with the theme."
        },
        {
          "id": "ramps-as-shares",
          "name": "The ramps as shares that each reader mixes",
          "verdict": "declined",
          "why": "Each reader would mix colours of its own; the document holds each step as the colour its share makes, by one formula a test holds.",
          "source": "plan.md, The token sets and the palette",
          "link": "plan.md#the-token-sets-and-the-palette"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One document, `contract/tokens/tokens.json`, written to `board-tokens/1`, holds the tones, the text roles and the states.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The 43 tones name every colour encoding the first four boards draw, each with its light and its dark value.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The twelve system slots hold the values of `GUIDANCE.md`'s table, light and dark.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "One set of neutrals, the cool set of the repository and org work boards, serves every board.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "A ramp step is held as the colour that its share of the ink mixed into the surface makes in each theme.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The seven text roles are `title`, `heading`, `body`, `label`, `caption`, `figure` and `code`.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The two states are `planned` and `live`.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The names are promised by the major; the values follow the boards' colour coding and are not.",
            "ref": "plan.md#the-token-sets-and-the-palette",
            "excerpt": {
              "ref": "plan.md#the-token-sets-and-the-palette",
              "heading": "The token sets and the palette",
              "paragraph": "One document, `contract/tokens/tokens.json`, naming `\"schema\": \"board-tokens/1\"`, holds the tones (each with its light and its dark value, `#rrggbb` in lower case), the text roles and the states. Their names are promised and closed (§9); the values follow the boards' colour coding and are not.",
              "hash": "dba00ee91e97"
            }
          },
          {
            "text": "The state boards' colours wait for the design's follow-up F1.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "No reader or writer of the documents. The JavaScript Elements system, which builds and validates a `board-elements/1` document in the package's own code, is #6; the Kotlin element model and palette are #15. This unit's code is its tests. · No fixture board's data, and no expected `board-elements/1` document. They come with the code that makes each kind of board's elements from its data (#8 to #11); the fixture boards' index lists no board until then. · No schema of the boards' data. `plan.json` and `board.json` keep the dashboards skill's shapes (§10). · No serving of the schemas at their …",
              "hash": "8eee1dd35f3a"
            }
          }
        ],
        "defense": "One system, the contract, as data: one document holds every colour encoding the first four boards draw, with the text roles and the states, so a renderer takes its colours from one statement. The values are ported from the boards' colour coding and held to its table, its status-hue rule and its contrast rule by a test; nothing outside the repository is edited.",
        "steps": [
          {
            "id": "S2.tokens-schema",
            "what": "Write `board-tokens/1`: a closed object of tones, text roles and states, each name an `enum` of the major's names.",
            "files": [
              "contract/schema/board-tokens/1.schema.json"
            ],
            "check": "`schema.test.js` cases 1 to 3 pass for it",
            "link": "plan.md#contractschemaboard-tokens1schemajson"
          },
          {
            "id": "S3.tokens",
            "what": "Write the token document: 43 tones with their light and dark values, the seven text roles and the two states.",
            "files": [
              "contract/tokens/tokens.json"
            ],
            "link": "plan.md#contracttokenstokensjson"
          },
          {
            "id": "S3.tokens-test",
            "what": "Write the tokens' test, with `palette.js`'s status-hue rule ported into it.",
            "files": [
              "dashboards-js/test/gating/contract/tokens.test.js"
            ],
            "check": "its six cases pass; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#tokenstestjs"
          },
          {
            "id": "S4.tokens-docs",
            "what": "Write the `board-tokens/1` documents, valid, invalid and newer, with their records.",
            "files": [
              "contract/fixtures/board-tokens/"
            ],
            "check": "`fixtures.test.js` cases 1 to 4 and 6 pass for them",
            "link": "plan.md#contractfixturesboard-tokens"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/tokens.test.js`: valid with each name once, the twelve slots at their values, none in a status spectrum, each at least 3:1 against its surface, the same names as `board-elements/1`, the ramps at their shares",
          "gating — `test/gating/contract/schema.test.js`: `board-tokens/1` valid, compiling strictly and naming itself"
        ],
        "risks": [
          "A template that changes a share or a neutral changes what a board draws in its HTML and not in the token document, which follows only by hand: the tests hold the ramps to their shares, not to the templates.",
          "One set of neutrals for every board (P8) is confirmed only once the Compose renderer draws the issue and tracking boards in it."
        ],
        "source": "plan.md, The token sets and the palette, S2 and S3",
        "link": "plan.md#the-token-sets-and-the-palette"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`contract/tokens/tokens.json` was written to `board-tokens/1` and holds the tones, the text roles and the states; the schema's description says that a reader refuses any other major, in words the plan put otherwise.",
            "state": "amended",
            "ref": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives",
            "excerpt": {
              "ref": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives",
              "heading": "D3. The words of two schemas that the plan gives",
              "paragraph": "Departs from: · `contract/schema/board-elements/1.schema.json`: the root's `properties`, whose `kind` and `title` carry no `description`; · `contract/schema/board-tokens/1.schema.json`: its `description`, which ends \"A reader accepts this major, ignores a name or a field it does not know, and refuses a document that lacks a name of this major or holds one twice.\" · As built: · the top level's `kind` has the `description` \"The kind of board. The top level is no element, mark, action or placement, so its kind names the board's.\", and its `title` has \"The board's title.\"; · `board-tokens/1`'s …",
              "hash": "ebbb45eccb57"
            }
          },
          {
            "text": "It holds the 43 tones of the plan's table, each with its light and its dark value.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          },
          {
            "text": "The twelve system slots hold the values of `GUIDANCE.md`'s table, light and dark, held at 3:1 against `surface` alone, the lowest at 3.030:1 light and 3.172:1 dark.",
            "state": "amended",
            "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
              "heading": "D2. What an action's values are, and which surface the slots were checked against",
              "paragraph": "Departs from: The `board-elements/1` schema: \"An action is one object, at most one per element. Each value is a key or an address in the document, so an action never needs the board's data.\" Also The token sets and the palette, its list of the tones: \"the two surfaces the slots were checked against, `background` and `surface`\". · As built: `contract/README.md`: \"Each value an action carries is written in the document (a key, an address, a file's path or, for `setSwitch`, a position), so an action never needs the board's data.\" The `description` of `board-elements/1`'s `$defs/action` says the …",
              "hash": "07e5f488fcb2"
            }
          },
          {
            "text": "One set of neutrals, the cool set of the repository and org work boards, serves every board.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Each ramp step is held as the colour its share of the ink mixed into the surface makes in each theme.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "The seven text roles are `title`, `heading`, `body`, `label`, `caption`, `figure` and `code`.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          },
          {
            "text": "The two states are `planned` and `live`.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          },
          {
            "text": "The names are promised by the major; the values follow the boards' colour coding, and a valid document with other values shows it.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "The state boards' colours wait for the design's follow-up F1.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          }
        ],
        "changes": [
          {
            "what": "`contract/README.md` names the two surfaces and says the system slots were checked against `surface`, where the plan named both as the surfaces they were checked against.",
            "why": "The slots are held at 3:1 against `surface` alone; against the light `background` the lowest reaches 2.845:1.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against"
          },
          {
            "what": "`board-tokens/1`'s description says a reader accepts its major and refuses any other.",
            "why": "A reader refuses another major of each schema, as the other two descriptions say.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d3-the-words-of-two-schemas-that-the-plan-gives"
          }
        ],
        "files": [
          "contract/tokens/tokens.json",
          "contract/schema/board-tokens/1.schema.json"
        ],
        "tests": "gating: `tokens.test.js`, six cases; `schema.test.js` and `fixtures.test.js` over the 9 documents of `board-tokens/1`.",
        "commits": [
          "c6ac0f7"
        ]
      }
    },
    {
      "id": "fixtures",
      "group": "Fixtures",
      "name": "The valid and invalid fixtures",
      "system": "contract",
      "where": "`contract/fixtures/`",
      "gap": {
        "kind": "missing",
        "summary": "No document exists that two implementations could be held to: no valid element tree and no invalid one that a reader must refuse.",
        "evidence": [
          "`../architecture.md` §2.1 — no form of a board between its data and its markup",
          "`../architecture.md` §11, unit 2 — every element kind in at least one valid tree"
        ],
        "source": "`../architecture.md` §11, unit 2",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "hand-written-fixtures",
          "name": "Hand-written valid and invalid documents, every element kind in at least one valid tree, in a fixtures folder that is itself a store under a board index, where later units add fixture boards and their golden trees",
          "verdict": "accepted",
          "why": "The JavaScript and the Kotlin types are both tested on the same documents, so every kind is read before any board definition uses it.",
          "source": "`../architecture.md` §6.1, §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "hyperjump",
          "name": "`@hyperjump/json-schema`",
          "verdict": "declined",
          "why": "Only valid or not is a stable result, and `validate` returns a Promise.",
          "source": "research/README.md, Summary, topic 1",
          "link": "research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them"
        },
        {
          "id": "cfworker",
          "name": "`@cfworker/json-schema`",
          "verdict": "declined",
          "why": "A misspelt keyword passes.",
          "source": "research/README.md, Summary, topic 1",
          "link": "research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them"
        },
        {
          "id": "schemasafe",
          "name": "`@exodus/schemasafe`",
          "verdict": "declined",
          "why": "No release since August 2023.",
          "source": "research/README.md, Summary, topic 1",
          "link": "research/README.md#1-the-schemas-dialect-and-how-the-tests-check-them"
        },
        {
          "id": "install-cache",
          "name": "A dependency cache between the runs of continuous integration",
          "verdict": "declined",
          "why": "Nine packages install in seconds, and a cache that carried `node_modules` from one system to another would bring the wrong compiler.",
          "source": "plan.md, The validator and continuous integration",
          "link": "plan.md#the-validator-and-continuous-integration"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each schema has valid, invalid and newer documents under `contract/fixtures/<schema name>/`, each folder with its record.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "An invalid document's record names the schema keyword or the rule it breaks, and the place as a JSON Pointer.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "A newer document is one a later writer of the same major may write, which the schema refuses and every reader accepts.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "Every term of the vocabulary, shared field, placement, action and board kind stands in a valid document.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "Every valid document is written as a writer writes it, `kind` first and no field at its default.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "The fixture boards' index, `contract/fixtures/boards/index.json`, lists no board until the first fixture board arrives.",
            "ref": "plan.md#the-documents-to-test-against",
            "excerpt": {
              "ref": "plan.md#the-documents-to-test-against",
              "heading": "The documents to test against",
              "paragraph": "Layout. `contract/fixtures/<schema name>/valid/`, `…/invalid/` and `…/newer/`, for each of the three schemas, and beside each folder its record, `contract/fixtures/<schema name>/valid.json`, `invalid.json` and `newer.json`: a JSON array with one entry per document of the folder. `contract/fixtures/boards/` holds the fixture boards under one address: its `index.json`, a valid `board-index/1` document that lists no board yet, and later each fixture board's data documents under their keys. `contract/fixtures/expected/` is the place for each fixture board's expected `board-elements/1` document, …",
              "hash": "51d00fbaf085"
            }
          },
          {
            "text": "The documents are checked with Ajv 8.20.0, pinned exactly as a development dependency and run inside the gating tests.",
            "ref": "plan.md#the-validator-and-continuous-integration",
            "excerpt": {
              "ref": "plan.md#the-validator-and-continuous-integration",
              "heading": "The validator and continuous integration",
              "paragraph": "The validator. Ajv 8.20.0, pinned exactly as a development dependency of `dashboards-js`, is the one package a test imports. It is the one JavaScript validator of 2020-12 that refuses a misspelt keyword and reports each error's keyword and place, synchronously and on a stable API (F6). It is installed from the committed lock file with the checker and the Node type definitions, and imported by tests alone, as `import { Ajv2020 } from \"ajv/dist/2020.js\";`: `ajv` is a CommonJS package with no `exports` map, and under `nodenext` only that form type-checks (F4). One instance is built as `new …",
              "hash": "ad7a1d2c0ad7"
            }
          },
          {
            "text": "Continuous integration installs from the lock file before the test sets in both runs, under the same two check names.",
            "ref": "plan.md#the-validator-and-continuous-integration",
            "excerpt": {
              "ref": "plan.md#the-validator-and-continuous-integration",
              "heading": "The validator and continuous integration",
              "paragraph": "The validator. Ajv 8.20.0, pinned exactly as a development dependency of `dashboards-js`, is the one package a test imports. It is the one JavaScript validator of 2020-12 that refuses a misspelt keyword and reports each error's keyword and place, synchronously and on a stable API (F6). It is installed from the committed lock file with the checker and the Node type definitions, and imported by tests alone, as `import { Ajv2020 } from \"ajv/dist/2020.js\";`: `ajv` is a CommonJS package with no `exports` map, and under `nodenext` only that form type-checks (F4). One instance is built as `new …",
              "hash": "ad7a1d2c0ad7"
            }
          },
          {
            "text": "Each case of the tests is seen failing once, by one planted change.",
            "ref": "plan.md#each-case-seen-failing-once",
            "excerpt": {
              "ref": "plan.md#each-case-seen-failing-once",
              "heading": "Each case seen failing once",
              "paragraph": "Each change is made by hand in a working copy, seen to fail its case with that case's message, and undone; with every change undone, every case passes. The last column names every other case the same change fails: a change that breaks a schema's compilation fails each case that compiles that schema, by design, the cases of `fixtures.test.js` among them through its `before` hook, and a change to a colour fails each case that reads it. A change to the helper's code is made and undone the same way; it shows that a document of the tree depends on the check it weakens. A change to a file under …",
              "hash": "72792b608248"
            }
          }
        ],
        "defense": "One system, the contract, held by tests in another: hand-written documents in four groups, each held to its record by the gating tests of `dashboards-js`, which now need one widely used validator installed before them. The install moves before the test sets in both runs, under the same two check names, and the rules that said the tests run with nothing installed are revised in the same change.",
        "steps": [
          {
            "id": "S1.pin",
            "what": "Pin Ajv 8.20.0 exactly as a development dependency, installed from a tree with no `node_modules`, the manifest and the lock file together.",
            "files": [
              "dashboards-js/package.json",
              "dashboards-js/package-lock.json"
            ],
            "check": "the manifest's case on exact pins passes",
            "link": "plan.md#the-packages-manifest-and-lock-file"
          },
          {
            "id": "S1.ci",
            "what": "Move the install before the test sets in both runs, keeping the two check names and the Windows run's type check, and reword the workflow's comments.",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "both runs on the change's pull request install nine packages and pass",
            "link": "plan.md#the-workflow"
          },
          {
            "id": "S4.elements-docs",
            "what": "Write the `board-elements/1` documents, valid, invalid and newer, with their records.",
            "files": [
              "contract/fixtures/board-elements/"
            ],
            "link": "plan.md#contractfixturesboard-elements"
          },
          {
            "id": "S4.fixtures-test",
            "what": "Write the documents' test.",
            "files": [
              "dashboards-js/test/gating/contract/fixtures.test.js"
            ],
            "check": "its nine cases pass; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#fixturestestjs"
          },
          {
            "id": "S7.clean-copy",
            "what": "From a clean copy of the tree, install, run every test set and the type check.",
            "files": [
              "dashboards-js/"
            ],
            "check": "`npm ci`, `npm test`, each `npm run test:<set>` and `npm run typecheck` pass",
            "link": "plan.md#s7--the-checks"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/fixtures.test.js`: the records, valid documents, invalid and newer documents as recorded, coverage of the form and of the refusals, the fixture boards' index, the names under `contract/fixtures/`, the writer's form",
          "gating — the foundation's `package.test.js` and `package-lock.test.js`: the new pin held to one release, the lock file still holding the compiler of every system"
        ],
        "risks": [
          "The install now reaches the npm registry in both runs: an outage fails both at the install, before the tests, and the run says so.",
          "A security release of Ajv or of one of its four moves the pin in a change of its own; releases before 8.18.0 carry CVE-2025-69873.",
          "Ajv's named import was run on Node 22.24.0, not yet on the floor (P1): both runs on the change's pull request show it at 22.12.0.",
          "`JSON.parse` reads `12.0` as `12`, so no test here sees a number written with a fraction (P4)."
        ],
        "source": "plan.md, The documents to test against, The validator and continuous integration, S1, S4 and S7",
        "link": "plan.md#the-documents-to-test-against"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Each schema has valid, invalid and newer documents under `contract/fixtures/<schema name>/`, with their records: 97 documents, 9 valid, 73 invalid and 15 newer; in `other-values.json` four tones keep their one value.",
            "state": "amended",
            "ref": "final-implementation.md#d4-other-valuesjson-four-tones-keep-their-values",
            "excerpt": {
              "ref": "final-implementation.md#d4-other-valuesjson-four-tones-keep-their-values",
              "heading": "D4. `other-values.json`: four tones keep their values",
              "paragraph": "Departs from: `contract/fixtures/board-tokens/`: \"`other-values.json`, every name of the major with other values\". · As built: each tone's light and dark values are exchanged. 39 of the 43 tones hold other values. `good`, `warning`, `serious` and `critical` hold one value in both themes, and keep it. The record's `about` says so. · Why: the document is made by exchanging each tone's two values, and the four statuses have one value in both themes. The document still shows what it is for: the schema, and every reader, accept a token document whose values are not the token document's. · Based …",
              "hash": "a7b55b7657e1"
            }
          },
          {
            "text": "An invalid document's record names the schema keyword or the rule it breaks and the place as a JSON Pointer, and, for a rule broken beside what the major does not hold, the places where it is newer.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Each newer document fails its schema only where its record says, and breaks no rule.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Every term of the vocabulary, shared field, placement, action and board kind, and every field of every form of the three schemas, stands in a valid document.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Every valid document is in the writer's form, `kind` first and no field at its default.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "The fixture boards' index, `contract/fixtures/boards/index.json`, lists no board.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Ajv 8.20.0 is pinned exactly as a development dependency and runs inside the tests, through the helper `support.js`, whose faults and failures for four functions its JSDoc states.",
            "state": "amended",
            "ref": "final-implementation.md#d6-four-functions-of-the-helper-their-faults-and-failures",
            "excerpt": {
              "ref": "final-implementation.md#d6-four-functions-of-the-helper-their-faults-and-failures",
              "heading": "D6. Four functions of the helper: their faults and failures",
              "paragraph": "Departs from: The tests' helper module, four rows of its table: · `readRecord`, the faults it lists; · `refusalFaults`: \"one fault per error out of place, or one that names the missing refusal\"; · `kindsOf`: \"throws when a branch is not a `$ref` to a definition with that `const`\", and `majorOf`, \"as `kindsOf`\"; · `writerFaults`, whose failure is \"none\". · As built, each as its JSDoc says: · `readRecord` also faults an entry that is no object, a `file` or `about` that is empty or no string, and a `keyword`, `rule` or `at` that is no string. For a record that is no array, it gives one fault and …",
              "hash": "4d9c24f5004f"
            }
          },
          {
            "text": "`.github/workflows/ci.yml` installs from the lock file before the test sets in both runs, under the same two check names; it has not run on this change yet.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Each case of the tests was seen failing once by its planted change, the 73 of the plan's table among them; the helper's opening comment, its types and region markers in three long test files were added.",
            "state": "amended",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"An invalid document's record names the schema keyword or the rule it breaks, and the place as a JSON Pointer.\" now reads: \"An invalid document's record names the schema keyword or the rule it breaks, and the place as a JSON Pointer; a rule broken beside what the major does not hold also names the places where the document is newer.\"",
            "why": "The second review's code finding on an element of a later kind: a record now says where such a document is newer.",
            "when": "Resolution of Quality Review 2",
            "ref": "c6ac0f7"
          },
          {
            "what": "The Verdict's statement \"Every term of the vocabulary, shared field, placement, action and board kind stands in a valid document.\" now reads: \"Every term of the vocabulary, shared field, placement, action and board kind, and every field of every form of the three schemas, stands in a valid document.\"",
            "why": "The first review found two fields in no valid document; the second extended it to every form.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "c6ac0f7"
          },
          {
            "what": "The Verdict's statement \"The documents are checked with Ajv 8.20.0, pinned exactly as a development dependency and run inside the gating tests.\" now reads: \"The documents are checked with Ajv 8.20.0, pinned exactly as a development dependency and run inside the tests.\"",
            "why": "The integration set's case, added after the first review, uses the validator too.",
            "when": "Resolution of Quality Review 1",
            "ref": "8846d73"
          },
          {
            "what": "A Verdict statement added: \"Each branch of each rule beyond the schemas, and each kind of requirement a reader refuses, is broken by an invalid document.\"",
            "why": "The first review found half the branches of the rules broken by no document.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"Each fixture board has one expected `board-elements/1` document, at the key of its first data document.\"",
            "why": "The re-plan after the first review set where each fixture board's expected document stands, for the units that add the first boards.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"Each schema's folder of documents holds exactly the files the fixtures' test lists, each with the SHA-256 of its bytes.\"",
            "why": "The second review found most recorded documents could be taken out with no failing case.",
            "when": "Resolution of Quality Review 2",
            "ref": "c6ac0f7"
          },
          {
            "what": "`other-values.json` exchanges each tone's two values, so `good`, `warning`, `serious` and `critical`, which hold one value in both themes, keep it; its record says so.",
            "why": "The document still shows that a reader accepts a token document whose values are not the token document's.",
            "when": "S4",
            "ref": "c6ac0f7",
            "link": "final-implementation.md#d4-other-valuesjson-four-tones-keep-their-values"
          },
          {
            "what": "The helper's JSDoc states the faults and failures of `readRecord`, `refusalFaults`, `kindsOf` and `majorOf`, and `writerFaults` for inputs the plan's rows leave out.",
            "why": "Each is what the code does with such an input; no verdict of the tree rests on them.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d6-four-functions-of-the-helper-their-faults-and-failures"
          },
          {
            "what": "The helper's opening comment and its types `FixtureRecord` and `Placed` say what each function and field may be relied on for.",
            "why": "Five test files share the helper, and its comment and types are where a reader finds that.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d5-the-helpers-opening-comment-and-two-of-its-types"
          },
          {
            "what": "Region markers group `support.js`, `schema.test.js` and `fixtures.test.js`, written as `//region` and `//endregion`.",
            "why": "The organization's rule on inline documentation groups a long file with region markers.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d7-region-markers-in-the-three-long-files-of-the-tests"
          }
        ],
        "files": [
          "contract/fixtures/",
          "dashboards-js/package.json",
          "dashboards-js/package-lock.json",
          ".github/workflows/ci.yml",
          "dashboards-js/test/gating/contract/support.js",
          "dashboards-js/test/gating/contract/fixtures.test.js"
        ],
        "tests": "gating: `fixtures.test.js`, ten cases over the 106 files of the three folders; every case of the change seen failing once by its planted change.",
        "commits": [
          "8846d73",
          "fdd748c",
          "c6ac0f7"
        ]
      }
    },
    {
      "id": "versions",
      "group": "Versions",
      "name": "The rule for versions",
      "system": "contract",
      "where": "`contract/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing states how a document of the contract names its form, or what a reader does with a field or an element kind it does not know.",
        "evidence": [
          "`../architecture.md` §2.1 — the boards' data names its form (`plan-board/1`, `work-board/1`, `org-work-board/2`), and no element document exists",
          "`contract/README.md` at 0b137e8 — \"a schema's major is its version\", in one line"
        ],
        "source": "`../architecture.md` §6.1",
        "link": "../architecture.md#61-the-contract-contract"
      },
      "options": [
        {
          "id": "major-is-version",
          "name": "A document names its schema; a reader accepts its major, ignores a field it does not know, and draws a kind it does not know as the boards' one-line fallback; the contract has no version line, and each module's release says which majors it reads and writes",
          "verdict": "accepted",
          "why": "The contract grows by optional fields and new kinds that an older reader still draws. Through the first releases it is Experimental, an incompatible change made under the same major in one commit with both languages' types, the fixtures and the golden trees, since the Compose and SpartanUI renderers may each still ask for one.",
          "source": "`../architecture.md` §6.1, §9",
          "link": "../architecture.md#61-the-contract-contract"
        },
        {
          "id": "version-on-element",
          "name": "A version, or a `fallback`, on each element",
          "verdict": "declined",
          "why": "The schema's name carries the major, and the boards' fallback is one fixed line.",
          "source": "research/README.md, Summary, topic 2",
          "link": "research/README.md#2-the-json-form-of-an-element-1"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A document names its schema and its major, as `\"schema\": \"<name>/<major>\"`.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A schema's major is its version.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A writer writes only what its major's schema states, `kind` first and every default left out.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A reader accepts its major and refuses a document of another schema or another major whole.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "Within its major, a reader ignores a field, a mark, an action or a placement it does not know.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A reader takes the default for a tone, a text role, a state or another named value it does not know.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A reader draws an element of a kind it does not know as the boards' one-line fallback, keeping the rest of the document.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "A reader refuses a document that breaks a rule beyond the schema.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "Growth within a major is additive.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "An incompatible change is a new major, in a new file beside the first.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          },
          {
            "text": "While the contract is Experimental, an incompatible change is made under the same major, in one commit with both languages' types and the documents.",
            "ref": "plan.md#the-rule-for-versions",
            "excerpt": {
              "ref": "plan.md#the-rule-for-versions",
              "heading": "The rule for versions",
              "paragraph": "A document names its schema, `\"schema\": \"<name>/<major>\"`. The contract has no version line: a schema's major is its version, and each module's release says which majors it reads and writes (§6.1). · A writer writes only what its major's schema states, `kind` first in every element, mark, action and placement, and leaves out every field at its default. · A reader accepts its major and refuses a document of another schema or another major whole. Within its major it ignores a field, a mark, an action or a placement it does not know; takes the default for a tone, a text role, a state, or another …",
              "hash": "bb9fe1ac9ebb"
            }
          }
        ],
        "defense": "One system, the contract, as a rule in words: the schemas state what a writer writes, and the reader's wider rule, stated in each schema's `description` and in full in `contract/README.md`, is held by the newer and invalid documents that the readers of later units are tested on.",
        "steps": [
          {
            "id": "S2.elements",
            "what": "State in each schema's `schema` `const` its name and major, and in its `description` the reader's rule in one paragraph.",
            "files": [
              "contract/schema/board-elements/1.schema.json",
              "contract/schema/board-index/1.schema.json",
              "contract/schema/board-tokens/1.schema.json"
            ],
            "check": "`schema.test.js` case 2 passes",
            "link": "plan.md#the-rule-for-versions"
          },
          {
            "id": "S4.newer-docs",
            "what": "Write each schema's newer documents, as a later writer of the same major may write them, with the places of what is newer in their record.",
            "files": [
              "contract/fixtures/board-elements/",
              "contract/fixtures/board-index/",
              "contract/fixtures/board-tokens/"
            ],
            "check": "`fixtures.test.js` case 4 passes",
            "link": "plan.md#the-documents-to-test-against"
          },
          {
            "id": "S6.contract-readme",
            "what": "State the rule for versions in full in the contract's README.",
            "files": [
              "contract/README.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#contractreadmemd"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/fixtures.test.js`: every newer document refused only where its record says it is newer, and every valid one in the writer's form",
          "gating — `test/gating/contract/schema.test.js`: each schema names itself"
        ],
        "risks": [
          "While the contract is Experimental an incompatible change is made under `/1`: once the readers of #6 and #15 land, such a commit touches every reader at once, which the newer and invalid groups then hold alike.",
          "What a reader does with a newer or invalid document is held by no test here: the readers' own tests over these documents hold it."
        ],
        "source": "plan.md, The rule for versions, S2, S4 and S6",
        "link": "plan.md#the-rule-for-versions"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "A document names its schema and its major, as `\"schema\": \"<name>/<major>\"`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A schema's major is its version; the contract has no version line.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A writer writes only what its major's schema states, `kind` first and every default left out, as `contract/README.md` says and the valid documents show.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A reader accepts its major and refuses a document of another schema or another major whole.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Within its major, a reader ignores a field, a mark, an action or a placement it does not know; the newer documents show each.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A reader takes the default for a tone, a text role, a state or another named value it does not know.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A reader draws an element of a kind it does not know as the boards' one-line fallback, keeping the rest of the document, and reads of it its kind and its key alone.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A reader refuses a document that breaks a rule beyond the schema, or a requirement the schema states of what it knows, a number that is not whole among them.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Growth within a major is additive.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "An incompatible change is a new major, in a new file beside the first.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "While the contract is Experimental, an incompatible change is made under the same major, in one commit with both languages' types and the documents.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"A reader refuses a document that breaks a rule beyond the schema.\" now reads: \"A reader refuses a document that breaks a rule beyond the schema, or a requirement the schema states of what it knows, a number that is not whole among them.\"",
            "why": "The first review found many requirements a reader refuses that no document showed.",
            "when": "Resolution of Quality Review 1",
            "ref": "43afbed"
          },
          {
            "what": "A Verdict statement added: \"A reader ignores `at` and `size` on a child of a Group whose placement it does not know.\"",
            "why": "The re-plan after the first review stated what a reader does with a later placement's children.",
            "when": "Resolution of Quality Review 1",
            "ref": "43afbed"
          },
          {
            "what": "A Verdict statement added: \"Of such an element a reader reads its kind and its key alone, and of every element only the fields its kind takes.\"",
            "why": "The second review's code finding on an element of a later kind.",
            "when": "Resolution of Quality Review 2",
            "ref": "43afbed"
          },
          {
            "what": "A Verdict statement added: \"A writer that adds a kind or a field names a key that stands only inside it from inside it alone.\"",
            "why": "The same finding: a later kind's keys must stay countable by a reader that does not know it.",
            "when": "Resolution of Quality Review 2",
            "ref": "43afbed"
          }
        ],
        "files": [
          "contract/README.md",
          "contract/schema/"
        ],
        "tests": "gating: `fixtures.test.js`, the newer documents and their records; the rule's words in `contract/README.md` are held by no test.",
        "commits": [
          "c6ac0f7",
          "43afbed"
        ]
      }
    },
    {
      "id": "vocabulary-check",
      "group": "Vocabulary",
      "name": "The element kinds held to the vocabulary",
      "system": "contract",
      "where": "the element kinds of `contract/schema/`",
      "gap": {
        "kind": "risk",
        "summary": "The element names live in another repository's vocabulary, and nothing here would notice a kind that is not one of its terms.",
        "evidence": [
          "`../architecture.md` §2.2 — an element no term describes is added to the vocabulary before any consumer names it (`ui.md:37-39`)",
          "`../architecture.md` §12 — a term the contract needs is a landing elsewhere before one here"
        ],
        "source": "`../architecture.md` §8.2",
        "link": "../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd"
      },
      "options": [
        {
          "id": "ui-md-check",
          "name": "A check that fails an element kind that is not a term of `ui.md`, read from a checkout of SpartanUI beside the repository, else from a copy pinned by commit",
          "verdict": "accepted",
          "why": "The contract's kinds are the vocabulary's terms and nothing else, and a kind is added only once its term is there.",
          "source": "`../architecture.md` §8.2",
          "link": "../architecture.md#82-the-vocabularies-spartanuidocsnomenclatureuimd-githubpolicynomenclatureboardsmd"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every kind of the contract is a term of SpartanUI's `ui.md`.",
            "ref": "plan.md#the-kinds-held-to-the-vocabulary",
            "excerpt": {
              "ref": "plan.md#the-kinds-held-to-the-vocabulary",
              "heading": "The kinds held to the vocabulary",
              "paragraph": "(§8.2)",
              "hash": "5290f5579698"
            }
          },
          {
            "text": "Every term of the pinned copy of `ui.md` is a kind of the contract.",
            "ref": "plan.md#the-kinds-held-to-the-vocabulary",
            "excerpt": {
              "ref": "plan.md#the-kinds-held-to-the-vocabulary",
              "heading": "The kinds held to the vocabulary",
              "paragraph": "(§8.2)",
              "hash": "5290f5579698"
            }
          },
          {
            "text": "The check reads `ui.md` from a SpartanUI checkout beside this one when there is one, and from the pinned copy otherwise.",
            "ref": "plan.md#the-kinds-held-to-the-vocabulary",
            "excerpt": {
              "ref": "plan.md#the-kinds-held-to-the-vocabulary",
              "heading": "The kinds held to the vocabulary",
              "paragraph": "(§8.2)",
              "hash": "5290f5579698"
            }
          },
          {
            "text": "The pinned copy is `contract/vocabulary/ui.md`, verbatim at a recorded commit, held to its recorded SHA-256.",
            "ref": "plan.md#the-kinds-held-to-the-vocabulary",
            "excerpt": {
              "ref": "plan.md#the-kinds-held-to-the-vocabulary",
              "heading": "The kinds held to the vocabulary",
              "paragraph": "(§8.2)",
              "hash": "5290f5579698"
            }
          },
          {
            "text": "A kind is added only after its term is in `ui.md`, with the copy refreshed in the same change.",
            "ref": "plan.md#the-kinds-held-to-the-vocabulary",
            "excerpt": {
              "ref": "plan.md#the-kinds-held-to-the-vocabulary",
              "heading": "The kinds held to the vocabulary",
              "paragraph": "(§8.2)",
              "hash": "5290f5579698"
            }
          }
        ],
        "defense": "One system, the contract, held to a vocabulary in another repository: a gating test reads `ui.md` from a SpartanUI checkout beside this one, else from a verbatim copy pinned by commit and SHA-256, so continuous integration needs no second checkout.",
        "steps": [
          {
            "id": "S5.copy",
            "what": "Copy SpartanUI's `docs/nomenclature/ui.md` byte for byte at its recorded commit, with a record of where it was copied from and its SHA-256.",
            "files": [
              "contract/vocabulary/ui.md",
              "contract/vocabulary/source.json"
            ],
            "check": "the copy's SHA-256 is computed and compared with the recorded one before it is written",
            "link": "plan.md#contractvocabulary"
          },
          {
            "id": "S5.vocabulary-test",
            "what": "Write the vocabulary's test.",
            "files": [
              "dashboards-js/test/gating/contract/vocabulary.test.js"
            ],
            "check": "its three cases pass; S7: the case is seen failing once on its planted change, and passing again once it is undone",
            "link": "plan.md#vocabularytestjs"
          }
        ],
        "tests": [
          "gating — `test/gating/contract/vocabulary.test.js`: the pinned copy verbatim, every kind a term of the vocabulary it reads, every term of the copy a kind"
        ],
        "risks": [
          "On a machine with a SpartanUI checkout beside this one, a term removed there fails the check locally while continuous integration, reading the copy, passes; the message names the file read.",
          "The copy is held to its recorded SHA-256, not to SpartanUI's `ui.md` as it moves; it is refreshed by hand with the change that takes a new term."
        ],
        "source": "plan.md, The kinds held to the vocabulary and S5",
        "link": "plan.md#the-kinds-held-to-the-vocabulary"
      },
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "text": "Every kind of the contract is a term of SpartanUI's `ui.md` as the pinned copy holds it.",
            "state": "amended",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "Every term of the pinned copy of `ui.md` is a kind of the contract.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "On every machine the gating set holds the kinds to the pinned copy alone; a SpartanUI checkout, where one stands beside this one or the variable `SPARTAN_CHECKOUT_SPARTANUI` names one, is read by the integration set's case, which is skipped with its reason where none stands.",
            "state": "deviated",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "The pinned copy is `contract/vocabulary/ui.md`, byte for byte SpartanUI's at `721762d`, held to its recorded SHA-256 by `contract/vocabulary/source.json`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A kind is added only after its term is in `ui.md`, with the copy refreshed in the same change, as `contract/README.md` and `CONTRIBUTING.md` say.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"Every kind of the contract is a term of SpartanUI's `ui.md`.\" now reads: \"Every kind of the contract is a term of SpartanUI's `ui.md`, as the pinned copy holds it.\"",
            "why": "The first review: with a checkout beside the repository, a kind whose term only the checkout holds passed there and failed in continuous integration.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "The Verdict's statement \"The check reads `ui.md` from a SpartanUI checkout beside this one when there is one, and from the pinned copy otherwise.\" now reads: \"On every machine, the gating set holds the kinds to the pinned copy, and nothing outside the repository.\"",
            "why": "The same finding: the gating set's verdict no longer depends on what stands outside the repository.",
            "when": "Resolution of Quality Review 1",
            "ref": "c6ac0f7"
          },
          {
            "what": "A Verdict statement added: \"Where a SpartanUI checkout stands beside this one, or `SPARTAN_CHECKOUT_SPARTANUI` names one, the integration set holds every kind to its `ui.md`; a folder the variable names that holds no `ui.md` fails that case, and where none stands and the variable names none, the case is skipped with its reason.\"",
            "why": "The checkout is read in a case of its own after the first review; the second added the variable and the failure for a folder with no file.",
            "when": "Resolutions of Quality Reviews 1 and 2",
            "ref": "c6ac0f7"
          }
        ],
        "files": [
          "contract/vocabulary/ui.md",
          "contract/vocabulary/source.json",
          "dashboards-js/test/gating/contract/vocabulary.test.js",
          "dashboards-js/test/integration/contract/vocabulary.test.js"
        ],
        "tests": "gating: `vocabulary.test.js`, three cases; integration: `vocabulary.test.js`, one case, passing with the checkout at `721762d` and skipped with its reason where none stands.",
        "commits": [
          "c6ac0f7"
        ]
      }
    },
    {
      "id": "documents",
      "group": "Documents",
      "name": "The README, `contract/README.md` and the CHANGELOG",
      "system": "dashboards",
      "where": "`README.md`, `contract/README.md`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README and `contract/README.md` say the contract is empty until its own work, and the CHANGELOG's Unreleased section has no entry for it.",
        "evidence": [
          "`README.md:52-53` at 0b137e8 — `contract/` \"is empty until the contract's own work\"",
          "`../4-repository-foundation/consequences.md` §4 — #5 rewrites the README's line on `contract/` and `contract/README.md`"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "unit-adds-its-part",
          "name": "The unit adds its part to the README and its entry to the CHANGELOG, and rewrites `contract/README.md` for what lands",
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
            "text": "`contract/README.md` is rewritten for what lands, with the rule for versions in full.",
            "ref": "plan.md#contractreadmemd",
            "excerpt": {
              "ref": "plan.md#contractreadmemd",
              "heading": "`contract/README.md`",
              "paragraph": "Rewritten for what lands. Its sections, in order:",
              "hash": "ccc81d46c48d"
            }
          },
          {
            "text": "The README's status, commands, continuous integration and line on `contract/` describe what lands.",
            "ref": "plan.md#readmemd",
            "excerpt": {
              "ref": "plan.md#readmemd",
              "heading": "`README.md`",
              "paragraph": "Status (`README.md:12-13`): \"Nothing is released. `dashboards-js` is at `0.1.0-SNAPSHOT` and holds no source yet: its test sets, its type check and its continuous integration exist. The contract's schemas, token sets and the documents every module is tested against are in `contract/`, with the tests that hold them. Modules 2 to 4 are planned, and each waits for something:\", `contract/` linked to `contract/README.md`. The list under it, the modules' table and the rest of the section are unchanged. · Building and testing `dashboards-js` (`README.md:33-37`), its sentence and its list:",
              "hash": "3cfef0dd8d2c"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s coding rule lets a test import, of what `npm ci` installs, Ajv alone.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Coding rules, development dependencies (`CONTRIBUTING.md:30-32`): \"The package has no dependency at run time. Its only dependencies are for development, each pinned to an exact version: the checker, the Node type definitions and the JSON Schema validator the tests use. The manifest's gating test fails a manifest that adds a dependency at run time, or a development dependency with a range.\" · Coding rules, what a test imports (`CONTRIBUTING.md:40-41`): \"Tests use `node:test` and `node:assert/strict`. A test imports Node's own modules, the package's own files, and, of what `npm ci` installs, …",
              "hash": "e6fcb43a6c76"
            }
          },
          {
            "text": "A test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it tests.",
            "ref": "plan.md#contributingmd",
            "excerpt": {
              "ref": "plan.md#contributingmd",
              "heading": "`CONTRIBUTING.md`",
              "paragraph": "Coding rules, development dependencies (`CONTRIBUTING.md:30-32`): \"The package has no dependency at run time. Its only dependencies are for development, each pinned to an exact version: the checker, the Node type definitions and the JSON Schema validator the tests use. The manifest's gating test fails a manifest that adds a dependency at run time, or a development dependency with a range.\" · Coding rules, what a test imports (`CONTRIBUTING.md:40-41`): \"Tests use `node:test` and `node:assert/strict`. A test imports Node's own modules, the package's own files, and, of what `npm ci` installs, …",
              "hash": "e6fcb43a6c76"
            }
          },
          {
            "text": "The CHANGELOG gains one bullet under `## [Unreleased]`, since no version moves.",
            "ref": "plan.md#changelogmd",
            "excerpt": {
              "ref": "plan.md#changelogmd",
              "heading": "`CHANGELOG.md`",
              "paragraph": "A second bullet under `## [Unreleased]`, `### Added`:",
              "hash": "a97643aab384"
            }
          },
          {
            "text": "The repository foundation's `consequences.md` takes a closed mark and a dated note that its first runs passed.",
            "ref": "plan.md#the-repository-foundations-first-runs",
            "excerpt": {
              "ref": "plan.md#the-repository-foundations-first-runs",
              "heading": "The repository foundation's first runs",
              "paragraph": "The repository foundation's `consequences.md` left its acceptance item 3 and its assumptions P2, P4, P5 and P6 to the workflow's first runs. Those runs passed on pull request 37 and on `main` after its merge (Current state), so this change records the outcome there in the two forms a landed document takes (R-138): a closed mark, with its link, on the follow-up the runs close (its section 6), and a note of what the runs made no longer current, with its link (its section 8): the four assumptions that read \"to be confirmed\", and the \"Not shown yet\" of its `final-implementation.md`'s acceptance …",
              "hash": "259da5c2fa6c"
            }
          },
          {
            "text": "Every committed file words around the names the design's section 6 introduces, which `boards.md` does not hold yet.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The unit adds the contract: data only, in `contract/`, read by both toolchains as files, held to by every module (§5, §6.1). It lands on its own, leaves the repository building with its tests passing, and adds its part to the README and its entry to the CHANGELOG (R-135). It consists of:",
              "hash": "9ce4607038cf"
            }
          }
        ],
        "defense": "Docs only. The README, `CONTRIBUTING.md`, the contract's README and the CHANGELOG change with what lands: a dependency, a build step before the tests and the contract's content. The repository foundation's landed consequences take the outcome of its first runs as a closed mark and a dated note, the landed text left as written.",
        "steps": [
          {
            "id": "S1.rules",
            "what": "Revise the lines on installs: the coding rule on tests, the line on development dependencies, the commands table, the section on continuous integration, and the README's commands and line on continuous integration.",
            "files": [
              "CONTRIBUTING.md",
              "README.md"
            ],
            "link": "plan.md#contributingmd"
          },
          {
            "id": "S6.contract-readme",
            "what": "Rewrite the contract's README for what lands.",
            "files": [
              "contract/README.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#contractreadmemd"
          },
          {
            "id": "S6.readme",
            "what": "Bring the README's status and its line on `contract/` to what lands.",
            "files": [
              "README.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#readmemd"
          },
          {
            "id": "S6.contributing",
            "what": "Add the path rule for the contract's tests.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#contributingmd"
          },
          {
            "id": "S6.changelog",
            "what": "Add the unit's bullet under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#changelogmd"
          },
          {
            "id": "S6.foundation",
            "what": "Record the repository foundation's first runs: a closed mark on its follow-up and a dated note on its assumptions.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/consequences.md"
            ],
            "check": "S7: the commit scan and the word search find nothing, and every link resolves",
            "link": "plan.md#4-repository-foundationconsequencesmd"
          }
        ],
        "tests": [],
        "risks": [
          "The repository's state boards say that the test sets run with nothing installed until the landing refreshes them.",
          "A committed text that used a name `boards.md` does not hold yet would break the rule on committed text: the files word around those names, and S7's word search checks it."
        ],
        "source": "plan.md, The README, `contract/README.md` and the CHANGELOG, S1 and S6",
        "link": "plan.md#the-readme-contractreadmemd-and-the-changelog"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`contract/README.md` was rewritten for what lands, with its ten sections and the rule for versions in full; two of its sentences say more exactly than the plan what an action carries and which surface the slots were checked against.",
            "state": "amended",
            "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against",
              "heading": "D2. What an action's values are, and which surface the slots were checked against",
              "paragraph": "Departs from: The `board-elements/1` schema: \"An action is one object, at most one per element. Each value is a key or an address in the document, so an action never needs the board's data.\" Also The token sets and the palette, its list of the tones: \"the two surfaces the slots were checked against, `background` and `surface`\". · As built: `contract/README.md`: \"Each value an action carries is written in the document (a key, an address, a file's path or, for `setSwitch`, a position), so an action never needs the board's data.\" The `description` of `board-elements/1`'s `$defs/action` says the …",
              "hash": "07e5f488fcb2"
            }
          },
          {
            "text": "The README's status, commands, continuous integration and line on `contract/` describe what lands, in the plan's words.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s coding rule lets a test import, of what `npm ci` installs, Ajv alone, by its named import.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "A test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it tests, and shares the helper beside the gating tests.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "The CHANGELOG gained the unit's entry, the second bullet under `## [Unreleased]` and `### Added`.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The nine items of Requirements, \"Acceptance\":",
              "hash": "970c83cb7d04"
            }
          },
          {
            "text": "The repository foundation's `consequences.md` took a closed mark, a dated note that its first two runs passed and the link to pull request 37, and no other edit.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the fields, values, documents, cases, messages and texts the plan gives, save what Deviations names. `.gitattributes`, `.editorconfig`, `.gitignore`, `tsconfig.json`, the foundation's three gating tests and the design are unchanged.",
              "hash": "b06c322e934d"
            }
          },
          {
            "text": "Every committed file words around the names the design's section 6 introduces: the commit scan and the word search found none.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "fab143e7166f"
            }
          }
        ],
        "changes": [
          {
            "what": "The Verdict's statement \"A test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it tests.\" now reads: \"A test of the contract's files sits in `test/<set>/contract/`, at the path of the folder it tests, and shares the helper beside the gating tests.\"",
            "why": "The integration set's case, added after the first review, imports the gating tests' helper.",
            "when": "Resolution of Quality Review 1",
            "ref": "e27fcdb"
          },
          {
            "what": "Two sentences of `contract/README.md`: an action's values are a key, an address, a file's path or a position, and the system slots were checked against `surface`.",
            "why": "The plan's own table of actions holds a path and a boolean, and the slots are held at 3:1 against `surface` alone.",
            "when": "Document step: reconciling the documentation",
            "link": "final-implementation.md#d2-what-an-actions-values-are-and-which-surface-the-slots-were-checked-against"
          }
        ],
        "files": [
          "contract/README.md",
          "README.md",
          "CONTRIBUTING.md",
          "CHANGELOG.md",
          "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/consequences.md"
        ],
        "tests": "No test reads them; the commit scan, the word search and the link check found nothing.",
        "commits": [
          "d773a73",
          "43afbed",
          "e27fcdb",
          "a39f82f"
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The contract landed as data in `contract/`: three schemas, the token document, 97 documents to test against with their records, the fixture boards' index and a pinned copy of SpartanUI's vocabulary, held by four new gating test files and one integration test in `dashboards-js`, whose test sets now run after `npm ci`. Nothing is published and no version moves; the later JavaScript and Kotlin units are held to its form, and the first two runs on the change's pull request are still to show the install on Linux and Windows.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "the contract has no version line of its own; its first content is released with module 1, #13"
    },
    "downstream": [
      {
        "who": "The units that add to `dashboards-js` or test in it (#6 to #13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "A test imports, of what `npm ci` installs, only Ajv, by its named import; code under `src/` and `bin/` imports no package; a test of the contract's files sits in `test/<set>/contract/`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The units that add to `contract/`",
        "kind": "system",
        "system": "contract",
        "effect": "additive",
        "summary": "A document comes with its record entry and in the writer's form; a schema stays strict and in the core of 2020-12; a kind waits for its term in SpartanUI's `ui.md`, the pinned copy refreshed in the same change.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The JavaScript and Kotlin readers and writers of the documents (#6, #15)",
        "kind": "system",
        "system": "contract",
        "effect": "additive",
        "summary": "They are held to the form of the plan's tables, the eight rules beyond the schema by id, the four groups of documents with their records, and the defaults the schemas state.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The units that draw or serve the documents (#7 to #12, #22 to #26, #29 to #34)",
        "kind": "system",
        "system": "contract",
        "effect": "additive",
        "summary": "Each fixture board goes under `contract/fixtures/boards/` at its key, with its expected `board-elements/1` document under `contract/fixtures/expected/`; the index's writer keeps the key rule; renderers draw every kind, mark and placement.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "Contributors",
        "kind": "consumer",
        "system": "dashboards-js",
        "effect": "behaviour",
        "summary": "`npm test` and `npm run test:<set>` now need `npm ci` first, which installs nine packages from the lock file and reaches the npm registry.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "behaviour",
        "summary": "Both runs of continuous integration install before the test sets under the same two check names; an outage of the npm registry now fails both at the install.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository",
        "system": "dashboards",
        "need": "none",
        "summary": "Nothing to adopt: no reader or writer of the documents existed. The boards' colour coding and SpartanUI's `ui.md` are followed by hand, and neither changes.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "`board-elements/1`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "The schema of one board as elements of the vocabulary: 31 kinds, 7 marks, 7 actions and 4 placements, each closed, with eight rules beyond the schema.",
        "link": "plan.md#the-board-elements1-schema"
      },
      {
        "surface": "`board-index/1`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "The schema of the list of boards of a set of checkouts, each data document with its key, revision and place on the machine.",
        "link": "plan.md#the-board-index1-schema"
      },
      {
        "surface": "`board-tokens/1` and `contract/tokens/tokens.json`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "The tones, text roles and states: their names promised by the major, their values following the boards' colour coding.",
        "link": "plan.md#the-token-sets-and-the-palette"
      },
      {
        "surface": "The layout under one address",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "contract",
        "summary": "`index.json` at the root of an address ending in `/`, each data document under its key, and the key's rule.",
        "link": "plan.md#the-layout-under-one-address"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#7-known-gaps",
    "changes": [
      {
        "what": "The tests hold more than the plan first said: every requirement of each schema one by one, each branch of each rule by its own invalid document, a closed list of keywords, and the files of every folder with their SHA-256.",
        "why": "The first two reviews showed single changes to a schema, a rule or a folder passing every case.",
        "when": "Resolutions of Quality Reviews 1 and 2"
      },
      {
        "what": "The kinds are held to the pinned copy on every machine, and a SpartanUI checkout is read only by the integration set's one case, which continuous integration skips.",
        "why": "With a checkout beside the repository the gating set never read the pinned copy, so a kind could pass there and fail in continuous integration.",
        "when": "Resolution of Quality Review 1",
        "entry": "downstream.1"
      },
      {
        "what": "The readers of #6 and #15 are held to more of the rule for versions: the order keys are counted in, a later kind's element read for its kind and key alone, and the documents a later unit adds for it.",
        "why": "The reviews' code findings left those meanings unstated, and two readers could differ on them.",
        "when": "Resolutions of Quality Reviews 1 and 2",
        "entry": "downstream.2"
      },
      {
        "what": "Known gaps recorded in the consequences: three anchors of patterns no listed value holds, edges of the rules no document shows, the order of the unions' branches and a later kind's element with no key.",
        "why": "The third review's notes and the reconciliation; none is a defect of what was built.",
        "when": "Document step: reconciling the documentation"
      },
      {
        "what": "Follow-ups added: documents for a later kind's element with no key or another key, with #6 and #15, and Microsoft's page on reserved names read again before #22 writes the first index.",
        "why": "Both were open when the build was reconciled and are settled by later work.",
        "when": "Document step: reconciling the documentation"
      }
    ],
    "dump": {
      "computed": {
        "base": "0b137e8",
        "merge": "405e6ac",
        "from": "git"
      },
      "dumps": []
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
    ]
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
      "name": "Both runs of continuous integration on the change's pull request",
      "note": "Each installing nine packages before the test sets, the tests at Node 22.12.0 and the Windows run's type check, with the listed files and the pinned copy held to their SHA-256 on a Windows checkout: acceptance 6 shown and P1 settled."
    },
    {
      "name": "Refresh the repository's state boards",
      "note": "Their text on the test sets running with nothing installed went stale with this change; they now show the install first in both runs."
    },
    {
      "name": "The first fixture board",
      "note": "Its data documents under their keys, its entry in the fixture boards' index and its expected `board-elements/1` document, with `contract/fixtures/expected/` created: #8, then #9 to #11."
    },
    {
      "name": "Serve `contract/schema/` at the `$id` addresses",
      "note": "On the project site, #23, whose first deployment also shows GitHub Pages' headers and cache lifetime (P6)."
    },
    {
      "name": "A new term in the contract",
      "note": "Added to SpartanUI's `ui.md` first, then the pinned copy and its record refreshed with the kind, in the change that needs it."
    },
    {
      "name": "The state boards' colours as tones",
      "note": "The visibility ramp and a system board's sides, with the design's follow-up F1."
    },
    {
      "name": "A release of Ajv or of one of its four packages after 8.20.0",
      "note": "In a change of its own, the manifest and the lock file together, from a tree with no `node_modules`."
    },
    {
      "name": "A later kind's element with no key or another key",
      "note": "Documents for each case, recorded as invalid or newer as the rule for versions then says, and one reading of it in the helper: with #6, #15 held to the same documents."
    },
    {
      "name": "The names Windows reserves, read again",
      "note": "Whether Microsoft's page lists `COM0` and `LPT0`, from a machine that can reach it, before #22 writes the first index; if it does, the key's rule, both patterns and a refused key each change in one change."
    }
  ],
  "documents": [
    {
      "label": "Issue #5",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/5",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md",
      "note": "section 11, unit 2, with sections 6.1 and 8.2"
    },
    {
      "label": "Consequences of #4",
      "path": "../4-repository-foundation/consequences.md",
      "note": "what the repository's foundation leaves for this unit, and the record of its first runs"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the unit's three questions, their verification and summary"
    },
    {
      "label": "The schemas' dialect and validation",
      "path": "research/schema-dialect-and-validation.md",
      "note": "findings behind the dialect and the validator"
    },
    {
      "label": "The JSON form of an element",
      "path": "research/element-json-form.md",
      "note": "findings behind the form of a `board-elements/1` document"
    },
    {
      "label": "The index's name and the keys",
      "path": "research/index-name-and-keys.md",
      "note": "findings behind the layout under one address"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the seven stages and every file the change writes, as revised after the first two reviews"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, its follow-ups and its known gaps, as built"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements and the seven deviations"
    },
    {
      "label": "The contract's README",
      "path": "../../../../contract/README.md",
      "note": "the contract as it lands: its schemas, the rule for versions, the keys and the rules beyond the schemas"
    },
    {
      "label": "Repository state board",
      "path": "../../../dashboards/index.html",
      "note": "the repository's systems as built at the change's code"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1, written at the start of this unit's run; the Verdict column and the options the plan adds come from this unit's plan as accepted, and the As built column from its record of the build, `final-implementation.md`, where each change since the plan's acceptance is recorded."
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "6": "../6-js-elements/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards": "../../../dashboards/index.html"
    }
  }
}
);
