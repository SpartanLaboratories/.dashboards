/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 7,
  "slug": "7-js-preview",
  "folder": "docs/plans/1-contract-and-dashboards-js/7-js-preview",
  "kind": "issue",
  "title": "The plain HTML preview",
  "issueTitle": "The plain HTML preview",
  "function": "The preview draws any valid `board-elements/1` document as one plain, self-contained HTML file to look at, with one generic drawing for each kind of element, and the `preview` command runs it. It carries none of the boards' own look: it is not a board and replaces no template. It is unit 4 of #1 and lands after #6.",
  "status": "built",
  "sized": "2026-12-24T00:23:11Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-7-js-preview",
  "baseline": {
    "ref": "main",
    "sha": "58e74a68e06e345a8272b4b0446dcf01cae05737",
    "date": "2026-12-22"
  },
  "asBuilt": {
    "sha": "796226ece61977ac61f6c3957d8bdf084e619cf6",
    "merge": "796226ece61977ac61f6c3957d8bdf084e619cf6",
    "pr": 46,
    "date": "2026-12-25",
    "at": "2026-12-25T17:20:32Z",
    "commits": [
      {
        "sha": "460b96c",
        "at": "2026-12-24T01:08:52Z",
        "step": "research"
      },
      {
        "sha": "d079986",
        "at": "2026-12-24T01:22:16Z",
        "step": "research"
      },
      {
        "sha": "d23fceb",
        "at": "2026-12-24T01:54:08Z",
        "step": "research"
      },
      {
        "sha": "6cacce6",
        "at": "2026-12-24T02:20:04Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "d0a3bd7",
        "merge": "796226e",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 107,
        "add": 70685,
        "del": 8507,
        "byKind": {
          "code": {
            "files": 58,
            "add": 8170,
            "del": 8
          },
          "build": {
            "files": 1,
            "add": 6,
            "del": 0
          },
          "documents": {
            "files": 18,
            "add": 17155,
            "del": 32
          },
          "boards": {
            "files": 30,
            "add": 45354,
            "del": 8467
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 45,
          "add": 62407,
          "del": 8475,
          "kinds": {
            "documents": 17061,
            "boards": 53821
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 30,
              "add": 52477,
              "del": 8279,
              "kinds": {
                "documents": 17061,
                "boards": 43695
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 27,
                  "add": 50930,
                  "del": 8071,
                  "kinds": {
                    "documents": 17061,
                    "boards": 41940
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/",
                      "files": 15,
                      "add": 35526,
                      "del": 0,
                      "kinds": {
                        "documents": 17029,
                        "boards": 18497
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/",
                      "files": 4,
                      "add": 4808,
                      "del": 1215,
                      "kinds": {
                        "documents": 21,
                        "boards": 6002
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/",
                      "files": 3,
                      "add": 31,
                      "del": 10,
                      "kinds": {
                        "boards": 41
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
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 15,
              "add": 9930,
              "del": 196,
              "kinds": {
                "boards": 10126
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-preview/",
                  "files": 4,
                  "add": 4763,
                  "del": 0,
                  "kinds": {
                    "boards": 4763
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-tooling/",
                  "files": 4,
                  "add": 4471,
                  "del": 0,
                  "kinds": {
                    "boards": 4471
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-elements/",
                  "files": 1,
                  "add": 18,
                  "del": 18,
                  "kinds": {
                    "boards": 36
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 58,
          "add": 8170,
          "del": 8,
          "kinds": {
            "code": 8178
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 36,
              "add": 5429,
              "del": 8,
              "kinds": {
                "code": 5437
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 16,
                  "add": 2849,
                  "del": 0,
                  "kinds": {
                    "code": 2849
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/preview/",
                      "files": 11,
                      "add": 2575,
                      "del": 0,
                      "kinds": {
                        "code": 2575
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/component/cli/",
                      "files": 5,
                      "add": 274,
                      "del": 0,
                      "kinds": {
                        "code": 274
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 10,
                  "add": 1710,
                  "del": 8,
                  "kinds": {
                    "code": 1718
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/preview/",
                      "files": 7,
                      "add": 1545,
                      "del": 0,
                      "kinds": {
                        "code": 1545
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/gating/cli/",
                      "files": 2,
                      "add": 63,
                      "del": 0,
                      "kinds": {
                        "code": 63
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 2,
                  "add": 404,
                  "del": 0,
                  "kinds": {
                    "code": 404
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/nonfunctional/preview/",
                      "files": 2,
                      "add": 404,
                      "del": 0,
                      "kinds": {
                        "code": 404
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/integration/",
                  "files": 2,
                  "add": 255,
                  "del": 0,
                  "kinds": {
                    "code": 255
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/integration/cli/",
                      "files": 2,
                      "add": 255,
                      "del": 0,
                      "kinds": {
                        "code": 255
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/deterministic/",
                  "files": 4,
                  "add": 125,
                  "del": 0,
                  "kinds": {
                    "code": 125
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/preview/",
                      "files": 2,
                      "add": 87,
                      "del": 0,
                      "kinds": {
                        "code": 87
                      },
                      "system": "dashboards-js"
                    },
                    {
                      "path": "dashboards-js/test/deterministic/cli/",
                      "files": 2,
                      "add": 38,
                      "del": 0,
                      "kinds": {
                        "code": 38
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/e2e/",
                  "files": 2,
                  "add": 86,
                  "del": 0,
                  "kinds": {
                    "code": 86
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/e2e/bin/",
                      "files": 1,
                      "add": 86,
                      "del": 0,
                      "kinds": {
                        "code": 86
                      },
                      "system": "dashboards-js"
                    }
                  ]
                }
              ]
            },
            {
              "path": "dashboards-js/src/",
              "files": 21,
              "add": 2732,
              "del": 0,
              "kinds": {
                "code": 2732
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "dashboards-js/src/preview/",
                  "files": 15,
                  "add": 2343,
                  "del": 0,
                  "kinds": {
                    "code": 2343
                  },
                  "system": "dashboards-js-preview"
                },
                {
                  "path": "dashboards-js/src/cli/",
                  "files": 6,
                  "add": 389,
                  "del": 0,
                  "kinds": {
                    "code": 389
                  },
                  "system": "dashboards-js-tooling"
                }
              ]
            },
            {
              "path": "dashboards-js/bin/",
              "files": 1,
              "add": 9,
              "del": 0,
              "kinds": {
                "code": 9
              },
              "system": "dashboards-js-tooling"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/dashboard.html",
          "add": 9966,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 3629,
          "del": 2355,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 3464,
          "del": 2244,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 3464,
          "del": 2244,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.js",
          "add": 4267,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.json",
          "add": 4264,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-preview/index.html",
          "add": 3568,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/index.html",
          "add": 3422,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/plan.md",
          "add": 2958,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/superseded/plan-2026-12-24-3.md",
          "add": 2750,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/superseded/plan-2026-12-24-2.md",
          "add": 2584,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/superseded/plan-2026-12-24.md",
          "add": 2329,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/superseded/plan-2026-12-23-2.md",
          "add": 2270,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/superseded/plan-2026-12-23.md",
          "add": 2092,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/dashboard.html",
          "add": 1598,
          "del": 404,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.js",
          "add": 1597,
          "del": 403,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/6-js-elements/plan.json",
          "add": 1597,
          "del": 403,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-preview/content.json",
          "add": 1105,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/content.json",
          "add": 962,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/preview/script.test.js",
          "add": 613,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/index.html",
          "add": 527,
          "del": 78,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 510,
          "del": 65,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 510,
          "del": 65,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/research/script-from-modules.md",
          "add": 556,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/preview/browser-check.json",
          "add": 526,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/preview/page-script.js",
          "add": 517,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 339,
          "del": 89,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/preview/page-script.test.js",
          "add": 416,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/research/page-limits.md",
          "add": 404,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/research/connectors-in-place.md",
          "add": 394,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/research/README.md",
          "add": 356,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/preview/support.js",
          "add": 343,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/nonfunctional/preview/page.test.js",
          "add": 342,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/preview/kinds.test.js",
          "add": 320,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/preview/boxes.js",
          "add": 308,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 243,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/gating/preview/page.test.js",
          "add": 277,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/preview/boxes.test.js",
          "add": 264,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/gating/preview/style.test.js",
          "add": 264,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/component/preview/places.test.js",
          "add": 236,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/preview/style.js",
          "add": 228,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md",
          "add": 213,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/preview/kinds.js",
          "add": 196,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "dashboards-js/src/preview/places.js",
          "add": 192,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "dashboards-js/test/component/preview/bars.test.js",
          "add": 190,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/preview/bars.js",
          "add": 186,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-preview"
        },
        {
          "path": "dashboards-js/test/component/preview/draw.test.js",
          "add": 140,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/test/integration/cli/files.test.js",
          "add": 138,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/cli/files.js",
          "add": 137,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-tooling"
        },
        {
          "path": "dashboards-js/test/component/cli/files.test.js",
          "add": 135,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js"
        }
      ],
      "rest": {
        "files": 57,
        "add": 2779,
        "del": 107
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
      "slug": "dashboards",
      "name": ".dashboards",
      "status": "built",
      "board": "docs/dashboards/index.html",
      "slot": 0,
      "top": ".dashboards"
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
    "step": "landed",
    "since": "2026-12-25T17:24:50Z",
    "updated": "2026-12-25T17:24:50Z",
    "detail": "Landed in PR #46.",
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
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-25T17:24:50Z"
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
        },
        {
          "since": "2026-12-25T16:40:10Z",
          "ended": "2026-12-25T17:18:36Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T17:15:35Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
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
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T17:18:36Z",
          "ended": "2026-12-25T17:19:20Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T17:18:36Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T17:19:20Z",
          "ended": "2026-12-25T17:24:50Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-25T17:19:20Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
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
        "since": "2026-12-24T00:42:31Z",
        "ended": "2026-12-24T01:03:23Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-24T06:15:07Z",
        "ended": "2026-12-24T14:15:00Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-24T16:08:40Z",
        "ended": "2026-12-24T16:28:54Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-25T02:45:16Z",
        "ended": "2026-12-25T02:49:25Z",
        "by": "halted"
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
    "outages": [
      {
        "step": "remediation",
        "since": "2026-12-25T03:40:58Z",
        "ended": "2026-12-25T08:12:46Z",
        "reason": "The app restarted while the change for arrows to a plain Group was being planned."
      },
      {
        "step": "document",
        "since": "2026-12-25T09:27:13Z",
        "ended": "2026-12-25T16:40:10Z",
        "reason": "The app restarted while the documentation was being reviewed."
      }
    ],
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
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-24",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "unit 4's gaps, from the design's module 1 and its decomposition, and what the landings of #5 and #6 leave this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-24",
      "ref": "../architecture.md#62-module-1-dashboards-js",
      "note": "what the design and the contract settle for the preview; the design weighs no alternative for this unit, and its plan adds its own"
    },
    {
      "column": "gap",
      "label": "Gap researched",
      "date": "2026-12-24",
      "ref": "research/README.md#summary",
      "note": "three questions verified: lines between elements the browser has laid out, what one self-contained page can hold, and the page's script tested without a browser; their findings added to three Rows' gaps"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "seven stages, from the text and the colours to the checks, with what the change leaves for the later units in consequences.md"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-24",
      "ref": "research/README.md#summary",
      "note": "the alternatives the interview, the research and the plan weighed: how much is drawn, how the lines are placed, how deep the page nests, how its script is kept, and what the command may replace"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-25",
      "ref": "PR #46",
      "note": "merged as 796226e"
    }
  ],
  "trail": [
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (three design decisions of the interview)"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research started: `connectors-in-place`, `page-limits`, `script-from-modules`"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research returned: `connectors-in-place`",
      "ref": "research/connectors-in-place.md"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research returned: `page-limits`",
      "ref": "research/page-limits.md"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research returned: `script-from-modules`",
      "ref": "research/script-from-modules.md"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Verification started: 3 findings"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The design's slice for the preview holds against the package and the contract as #4, #5 and #6 built them, its scope, seams and tier unchanged, and the open questions on what the page shows and on what the command may overwrite are settled."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in seven stages: one pure function that draws a document as one HTML file, the script that keeps the lines and the circles in place, a command that replaces only a file it wrote itself, their tests in all six sets, and the documents."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found the plan whole against the design, the contract and the elements as built; it was corrected in place (on paper the light theme's colours, what is no plain file refused before a byte is written, a dated note for the design) and accepted."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences document records that nothing is published, the files the change touches, what each later unit must keep, the neighbouring issues and five follow-ups."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Branch `feat/issue-7-js-preview` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S1 done; S2 current: A drawing for each kind"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S2 done; S3 current: Lines between elements"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S3 done; S4 current: The page"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S4 done; S5 current: The command"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S5 done; S6 current: The documents"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "S6 done; S7 current: The checks"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: changes requested, 14 findings (14 other; 10 test, 4 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: changes requested, 9 findings (9 other; 8 test, 1 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: changes requested, 9 findings (8 minor, 1 other; 6 test, 3 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Halted at Correction: waiting on you (Your choice on arrows that end just off a wide oval box.)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 4: changes requested, 14 findings (14 other; 11 test, 3 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (Your choice on how to finish the preview after its fourth review: one arrow's end to correct, two statements of the plan and 11 tests.)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 4"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 5: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 5: changes requested, 3 findings (2 minor, 1 other; 2 test, 1 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Halted at Correction: waiting on you (An arrow to a Group without a background ends at the right side of the page, where nothing is drawn. Whether that is changed now or in later work is asked.)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 5"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 6: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 6: changes requested, 3 findings (1 minor, 2 other; 3 test)"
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
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 4 of 6 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landed in PR #46, merge 796226e",
      "ref": "PR #46"
    }
  ],
  "rows": [
    {
      "id": "one-file",
      "group": "Preview",
      "name": "A document drawn as one HTML file",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/preview/`",
      "gap": {
        "kind": "missing",
        "summary": "A board's elements cannot be looked at. `dashboards-js` builds and checks a `board-elements/1` document and nothing draws one: what draws a board today is inside its template and works straight from the board's data.",
        "evidence": [
          "`../architecture.md` §2.1 — each of the five templates holds its renderer as inline script; no form of a board exists between its data and its markup",
          "`README.md:12` at 58e74a6 — `dashboards-js` holds the Elements and Board kinds systems",
          "`../architecture.md` §12 — until the Compose renderer exists, the preview is all that draws the contract's documents",
          "`../architecture.md` §11, unit 5 — #8 reads its expected documents through in the preview before they are committed",
          "`dashboards-js/test/nonfunctional/elements/validate.test.js:57` at 58e74a6 — `validate` reads a document nested 200,000 deep, so a valid document has no limit of depth",
          "`research/page-limits.md` §1 — past about 512 nested HTML elements Chrome, Edge and Firefox draw the rest out of place, and Safari does not draw it; read in the engines' source, not run",
          "`research/page-limits.md` §2 — a text may hold any character of a JSON string, and a browser drops U+0000 from text without a trace and shows the other control characters differently from one engine to the next",
          "`research/script-from-modules.md` F14 — a page opened from a folder cannot load a module script from a file beside it"
        ],
        "source": "`../architecture.md` §2.1, §6.2; `research/page-limits.md`; `research/script-from-modules.md`",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "plain-file",
          "name": "One plain, self-contained HTML file from any valid document, made to look at",
          "verdict": "accepted",
          "why": "Any document can be seen before any application exists, and the file opens on its own.",
          "source": "`../architecture.md` §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "nested-as-deep",
          "name": "HTML nested as deep as the document",
          "verdict": "declined",
          "why": "Past 512 nested HTML elements Safari does not draw the rest, and Chrome, Edge and Firefox draw it out of place, so a deep document would lose content.",
          "source": "`research/page-limits.md` §1",
          "link": "research/page-limits.md#1-depth"
        },
        {
          "id": "escaping-alone",
          "name": "Escaping alone against a document whose text holds markup, with no policy on the page",
          "verdict": "declined",
          "why": "Escaping is what keeps a text from acting; the policy stands behind it and lets nothing be fetched, and the browsers apply it to a page opened from a folder.",
          "source": "`research/README.md`, \"Summary\"; `research/page-limits.md` §3",
          "link": "research/page-limits.md#3-the-policy"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Any valid document becomes one HTML file that needs nothing else.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          },
          {
            "text": "The file fetches nothing: its policy lets its own script and styles run and nothing else.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          },
          {
            "text": "Everything the document holds is on the page at once.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          },
          {
            "text": "No control of a board works on the page.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          },
          {
            "text": "Every string of the document is written as text, never as a tag, a style or a script.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          },
          {
            "text": "What passes a bound of depth, size or number is drawn apart, listed or said in words.",
            "ref": "plan.md#what-bounds-the-page",
            "excerpt": {
              "ref": "plan.md#what-bounds-the-page",
              "heading": "What bounds the page",
              "paragraph": "(Row `one-file`.) `bounds.js` keeps any valid document drawable.",
              "hash": "1f445162f1a9"
            }
          },
          {
            "text": "The page can be read with its script off and on paper.",
            "ref": "plan.md#the-connectors-and-the-pages-script",
            "excerpt": {
              "ref": "plan.md#the-connectors-and-the-pages-script",
              "heading": "The connectors and the page's script",
              "paragraph": "(Rows `each-kind`, `one-file`.) Where the browser lays an element out is known only in the page, so a line between two elements, and circles round a centre, are placed there (research).",
              "hash": "fa00b9d28885"
            }
          }
        ],
        "defense": "One system, Preview, behind one pure function, `previewPage`: the same document gives the same bytes, so the page is tested as text. The walks over a document are iterative and its nesting is cut at 64 levels, so no size or depth of a valid document stops it from being drawn.",
        "steps": [
          {
            "id": "S3.script",
            "what": "Write the script's one pass over the page, and the text by which the page carries it, one function that holds all it needs.",
            "files": [
              "dashboards-js/src/preview/page-script.js",
              "dashboards-js/src/preview/script.js"
            ],
            "check": "`script.test.js` passes; S4: a pass with nothing moved writes nothing",
            "link": "plan.md#s3--lines-between-elements"
          },
          {
            "id": "S4.style",
            "what": "Write the stylesheet, with its rules for the facts, for paper and for reduced motion.",
            "files": [
              "dashboards-js/src/preview/style.js"
            ],
            "check": "`style.test.js` passes: nothing in it fetches",
            "link": "plan.md#s4--the-page"
          },
          {
            "id": "S4.page",
            "what": "Write the page round the drawing: its policy, its checkbox, its one script and the opening lines the command knows it by.",
            "files": [
              "dashboards-js/src/preview/page.js"
            ],
            "check": "`page.test.js` holds its six cases over every document of the contract",
            "link": "plan.md#s4--the-page"
          }
        ],
        "tests": [
          "gating — `test/gating/preview/page.test.js` and `style.test.js`: the page reads whole, every id stands once, every string of a valid document is on it, and nothing on it fetches",
          "component — `test/component/preview/text.test.js` and `draw.test.js`: each character that is escaped or marked, and the sections with what is drawn apart",
          "deterministic — `test/deterministic/preview/page.test.js`: one document drawn twice gives one text and is not changed",
          "nonfunctional — `test/nonfunctional/preview/page.test.js`: 100,000 elements, as many one in another and lists of 200,000; no hostile string becomes a tag; the page's headings, labels and contrast"
        ],
        "risks": [
          "A page longer than the longest string, some two million elements, throws before any file is opened.",
          "A page of 100,000 elements with 5,000 Arrows took a browser 6 to 7 seconds to open.",
          "Firefox and Safari were not run (A1), and a browser older than 2024 shows the page in its own colours (A2)."
        ],
        "source": "plan.md, The page, What bounds the page and S4",
        "link": "plan.md#the-page"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`previewPage`, in `src/preview/page.js`, wrote any valid document as one HTML file with its styles and its script inside it, the same text for the same document; 100,000 elements, as many one in another, and lists of 200,000 were each written in seconds."
          },
          {
            "state": "as-planned",
            "text": "The page's policy let its one script run, by the hash of its text, and its own styles, and nothing else; the tests found no address on a page but the document's own links."
          },
          {
            "state": "amended",
            "text": "The header, every Tab, the inspector, the legends and the footer were written one after another, and the gating test found every string of each valid document on its page. A line whose end stands past its canvas's edge is shown whole, and the page scrolls to it."
          },
          {
            "state": "as-planned",
            "text": "A Button, a Switch and a Disclosure were drawn as boxes, with what they do or how they start said in words; only the links and the page's own checkbox work."
          },
          {
            "state": "as-planned",
            "text": "Every string passed through `src/preview/text.js`, which escapes it and marks each character that cannot be seen; one document of every kind, mark and action, filled with hostile strings, gave the same tags and attributes as without them."
          },
          {
            "state": "as-planned",
            "text": "What stands deeper than 64 levels was drawn apart, with a link each way, so that no tag stands more than 512 deep; a canvas too large, a grid too wide and an Orbit of too many items were listed or cut, with words that say so."
          },
          {
            "state": "as-planned",
            "text": "Each Arrow and Tracer was also written in words at its element and each Orbit as a list, which is what stands with the script off and on paper; paper takes the light theme's colours."
          }
        ],
        "changes": [
          {
            "what": "The page grows to hold a line whose end stands past its canvas's edge, and scrolls to it.",
            "why": "The first review found such a line cut off at the edge of the sheet the page is drawn on.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Resolution of Quality Review 1"
          }
        ]
      }
    },
    {
      "id": "each-kind",
      "group": "Preview",
      "name": "A drawing for each kind of element",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/preview/`",
      "gap": {
        "kind": "missing",
        "summary": "No kind of element has a drawing. The contract has 31 kinds of element, 7 marks, 4 placements and 7 actions, and the package holds their names and forms alone.",
        "evidence": [
          "`contract/README.md:138` at 58e74a6 — the 31 kinds of element, and after them the marks, the actions and the placements",
          "`contract/README.md:143-146` at 58e74a6 — what a Tab, a Disclosure and a Switch show is all in the document",
          "`dashboards-js/src/elements/names.js:70` at 58e74a6 — the 43 tones by name; their light and dark values stand only in `contract/tokens/tokens.json`",
          "`research/connectors-in-place.md` F1 — an Arrow and a Tracer join elements wherever the browser lays them out, and a `ResizeObserver` reports a change of size, never one of place",
          "`research/README.md`, \"Summary\" — nine tones of the light theme and five of the dark one, the two surfaces among them, are under 3:1 on `surface`, so a tone cannot carry text"
        ],
        "source": "`../architecture.md` §6.2; `contract/README.md`; `research/connectors-in-place.md`",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "generic-per-kind",
          "name": "One generic drawing for each kind of element, the same whatever board it stands on",
          "verdict": "accepted",
          "why": "Every valid document can then be drawn, and the preview needs to know nothing of any kind of board.",
          "source": "`../architecture.md` §6.2, §11",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "words-in-boxes",
          "name": "Everything in words, in labelled boxes",
          "verdict": "declined",
          "why": "The page shows a document as it is meant to be seen, its tones, places, lines and motion included; the words stand beside the drawing, for paper and for a page with its script off.",
          "source": "plan.md, Requirements 2 and 6",
          "link": "plan.md#requirements"
        },
        {
          "id": "connectors-in-words",
          "name": "Colours and stated measures drawn, connectors in words alone",
          "verdict": "declined",
          "why": "A connector is part of what a document says is drawn; it is drawn as a line and said in words as well.",
          "source": "plan.md, Requirements 2 and 6",
          "link": "plan.md#requirements"
        },
        {
          "id": "anchor-positioning",
          "name": "The lines drawn by CSS anchor positioning, with no script",
          "verdict": "declined",
          "why": "CSS cannot tell which of two boxes is on the left, nor read the sizes an Orbit needs, so it draws no slanted or curved line between any two elements.",
          "source": "`research/connectors-in-place.md`, \"CSS anchor positioning\"",
          "link": "research/connectors-in-place.md#css-anchor-positioning"
        },
        {
          "id": "every-frame",
          "name": "The lines drawn again on every animation frame",
          "verdict": "declined",
          "why": "It never comes to rest and forces a layout each time; the few events that can move an element are known, and each asks for one pass.",
          "source": "`research/README.md`, \"Summary\"",
          "link": "research/connectors-in-place.md#2-triggers-and-the-pass"
        },
        {
          "id": "facts-always",
          "name": "Each element's kind, key, tone, state and subject always beside it",
          "verdict": "declined",
          "why": "The page first shows what a reader of the document reads; the facts are shown and hidden by a checkbox.",
          "source": "plan.md, Requirement 3",
          "link": "plan.md#requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each kind of element has one drawing, the same whatever board it stands on.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          },
          {
            "text": "Each tone is drawn in its light or its dark colour, by the viewer's theme.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          },
          {
            "text": "An Arrow and a Tracer are drawn as lines between two elements.",
            "ref": "plan.md#the-connectors-and-the-pages-script",
            "excerpt": {
              "ref": "plan.md#the-connectors-and-the-pages-script",
              "heading": "The connectors and the page's script",
              "paragraph": "(Rows `each-kind`, `one-file`.) Where the browser lays an element out is known only in the page, so a line between two elements, and circles round a centre, are placed there (research).",
              "hash": "fa00b9d28885"
            }
          },
          {
            "text": "The page's script measures the page and puts those lines back in place whenever something moves.",
            "ref": "plan.md#the-connectors-and-the-pages-script",
            "excerpt": {
              "ref": "plan.md#the-connectors-and-the-pages-script",
              "heading": "The connectors and the page's script",
              "paragraph": "(Rows `each-kind`, `one-file`.) Where the browser lays an element out is known only in the page, so a line between two elements, and circles round a centre, are placed there (research).",
              "hash": "fa00b9d28885"
            }
          },
          {
            "text": "An Orbit's items stand on circles round its centre.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          },
          {
            "text": "A Pulse moves, save where the viewer asks for reduced motion.",
            "ref": "plan.md#the-stylesheet",
            "excerpt": {
              "ref": "plan.md#the-stylesheet",
              "heading": "The stylesheet",
              "paragraph": "(Rows `each-kind`, `one-file`.) The stylesheet is one frozen string that holds: every tone as one class, whose colour the browser picks for a light or a dark theme; the rules that draw each kind's box, the bars, the placements, the Orbits, the marks and the connectors. It names no address and declares no font face, so the page needs nothing else. Pulses move by CSS animation inside `@media (prefers-reduced-motion: no-preference)` and otherwise stand at their middle strength. The overlay, the circles of an Orbit and what is drawn for `data-joined` are under `@media screen`; under `@media …",
              "hash": "273d43c6e278"
            }
          },
          {
            "text": "A checkbox at the head of the page shows every element's kind, key, tone, state and subject.",
            "ref": "plan.md#the-page",
            "excerpt": {
              "ref": "plan.md#the-page",
              "heading": "The page",
              "paragraph": "(Row `one-file`.) The text round the drawing is this, with line feeds and a final line feed. What stands in `${…}` is what `page.js` fills in.",
              "hash": "0e92a063f9cf"
            }
          }
        ],
        "defense": "One drawer per kind in one table, so a kind without a drawing fails the type check and a test. What only the browser knows, where an element lies, is measured by the page's one script, and each line and circle is also said in words or as a list.",
        "steps": [
          {
            "id": "S1.bounds",
            "what": "Write the bounds that keep any valid document drawable, and the one place where a document's string is made safe to write.",
            "files": [
              "dashboards-js/src/preview/bounds.js",
              "dashboards-js/src/preview/text.js"
            ],
            "check": "`text.test.js` passes; S7: a character left unescaped fails it",
            "link": "plan.md#s1--text-numbers-and-colours"
          },
          {
            "id": "S1.numbering",
            "what": "Number every element, part, slot and step in document order and give each a name for the links to it.",
            "files": [
              "dashboards-js/src/preview/numbering.js"
            ],
            "check": "`numbering.test.js` passes",
            "link": "plan.md#s1--text-numbers-and-colours"
          },
          {
            "id": "S1.palette",
            "what": "Write the 43 tones in their light and dark colours.",
            "files": [
              "dashboards-js/src/preview/palette.js"
            ],
            "check": "`palette.test.js` holds them equal to `contract/tokens/tokens.json`",
            "link": "plan.md#s1--text-numbers-and-colours"
          },
          {
            "id": "S2.kinds",
            "what": "Write the boxes with their marks and actions, the bars and Lines, the four placements with the Orbit, and one drawer for each kind.",
            "files": [
              "dashboards-js/src/preview/boxes.js",
              "dashboards-js/src/preview/bars.js",
              "dashboards-js/src/preview/line.js",
              "dashboards-js/src/preview/places.js",
              "dashboards-js/src/preview/kinds.js"
            ],
            "check": "their component tests pass, and `kinds.test.js` holds a drawer for exactly the contract's kinds",
            "link": "plan.md#s2--a-drawing-for-each-kind"
          },
          {
            "id": "S2.draw",
            "what": "Write the document's sections in their order, with what stands deeper than 64 levels drawn apart and linked both ways.",
            "files": [
              "dashboards-js/src/preview/draw.js"
            ],
            "check": "`draw.test.js` passes: a Label at level 64 in place, one at 65 drawn apart",
            "link": "plan.md#s2--a-drawing-for-each-kind"
          },
          {
            "id": "S3.connectors",
            "what": "Write the overlay that names what each Arrow and Tracer joins.",
            "files": [
              "dashboards-js/src/preview/connectors.js"
            ],
            "check": "`connectors.test.js` passes",
            "link": "plan.md#s3--lines-between-elements"
          },
          {
            "id": "S3.geometry",
            "what": "Write the geometry of the page's script: the path of a line between two boxes, and the circles of an Orbit.",
            "files": [
              "dashboards-js/src/preview/page-script.js"
            ],
            "check": "`page-script.test.js` passes over its two tables",
            "link": "plan.md#s3--lines-between-elements"
          }
        ],
        "tests": [
          "gating — `test/gating/preview/palette.test.js`, `kinds.test.js` and `page-script.test.js`: the tones, a drawer for every kind, and a script that names nothing outside itself",
          "component — `test/component/preview/`: each module by itself with its exact markup, the geometry over two tables, and the script run on a stand-in of a page"
        ],
        "risks": [
          "A line can cross a box or a text between its ends; each is in words as well.",
          "An Orbit grows wide when the facts are shown, since its items carry them.",
          "A build that shortens, renames or adds helpers to the script's function breaks it (A3); #12's built file must carry its text unchanged."
        ],
        "source": "plan.md, How each kind is drawn, The connectors and the page's script, S1 to S3",
        "link": "plan.md#how-each-kind-is-drawn"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "An Orbit with no item has no words, whatever its number of tracks.",
            "why": "Two rows of the plan's table meet there: more than 100 tracks are listed with words that say why, and an Orbit with no item has none. The words would say that items are listed where there is none.",
            "when": "S2",
            "link": "final-implementation.md#d2-an-orbit-of-more-than-100-tracks-and-no-item"
          },
          {
            "what": "The overlay grows past the sheet where a canvas puts an end outside it, so that no line is cut off.",
            "why": "The first review found a line to an element outside its canvas cut off at the sheet's edge.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Resolution of Quality Review 1"
          },
          {
            "what": "Several lines between the same two boxes stand on both sides of the middle, closer together on a low box; of several Tracers' texts at one end, three stand over its middle and the others under it.",
            "why": "The first review found crowded ends: on a low box the outer lines ended off the box.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Resolution of Quality Review 1"
          },
          {
            "what": "An Image's text stands under its box, and a stated size comes before a kind's own least size.",
            "why": "The first review found that a small stated size did not hold for an Image.",
            "link": "plan.md#how-each-kind-is-drawn",
            "when": "Resolution of Quality Review 1"
          },
          {
            "what": "An arc between two boxes close together keeps both ends on their boxes: each end follows the curve only as far as a whole head is still beside its box, and the upper end is on the box whose middle is higher.",
            "why": "The second review found that an Arrow between two low boxes very close together on a canvas could end just off its box.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Resolution of Quality Review 2"
          },
          {
            "what": "A line ends on the drawn edge of what it joins, not at the side of its box: on the curve of a round Box, a Pill or an Orbit's circle, in a step's notch or at its point, and on a point of a Line.",
            "why": "The third review found an Arrow's end up to 20 px off a wide oval box, and the answer to it was that lines follow the outline.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Correction of Quality Review 3"
          },
          {
            "what": "A Group on a canvas has an edge drawn round its box, and is as wide as its canvas unless it is planned or has a background; a circle that is listed has an edge all round too. An Arrow to either ends on that edge.",
            "why": "The fourth review found that an Arrow to a canvas narrower than the page ended past the canvas's drawn edge.",
            "link": "plan.md#how-each-kind-is-drawn",
            "when": "Resolution of Quality Review 4"
          },
          {
            "what": "A Group, a Text or a Tag with no edge of its own is given a faint one where a line joins it, and such a Group is then only as wide as what it holds.",
            "why": "An Arrow to a Group that draws no edge ended at the right side of the page, where nothing is drawn, and the answer to it was to correct that before the preview lands.",
            "link": "plan.md#the-connectors-and-the-pages-script",
            "when": "Correction of Quality Review 5"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "text": "The table `DRAWERS`, in `src/preview/kinds.js`, held one drawer for each of the 31 kinds of element, chosen by the kind alone; a kind without one fails the type check and a gating test. An Image is an empty box with its text under it, and a size the document states comes before a kind's own least size."
          },
          {
            "state": "as-planned",
            "text": "The 43 tones stood in `src/preview/palette.js` with their two colours, held equal to the contract's, and the stylesheet let the browser pick by the viewer's theme."
          },
          {
            "state": "amended",
            "text": "`src/preview/connectors.js` wrote an overlay with one line for each Arrow and Tracer, from the ids of its two ends, an Arrow with a head and a Tracer with its text. The overlay is as large as the sheet, and larger where an end stands outside it."
          },
          {
            "state": "amended",
            "text": "The page's script measured the page and placed the lines, once at the start and again after a change of size, of the window or of the checkbox, and after printing; a pass that moves nothing writes nothing. Each end of a line stands on the edge of what is drawn there: the curve of a round Box, a Pill or an Orbit's circle, the notch or the point of a step, a point of a Line, the side of any other box. On the pages checked in Edge and Chrome no end was more than 0.07 px off that edge, or 0.14 px with a larger text. A Group on a canvas and a circle that is listed have an edge drawn round their box, and a line ends on it. A Group, a Text or a Tag with no edge of its own is given a faint dotted one where a line joins it, and such a Group is then only as wide as what it holds; on paper and with the script off there is neither.",
            "ref": "final-implementation.md#the-browser-checks",
            "excerpt": {
              "ref": "final-implementation.md#the-browser-checks",
              "heading": "The browser checks",
              "paragraph": "The eight steps of `CONTRIBUTING.md`, on 2026-12-25, with the pages of its five documents, of the one step 8 makes, and of one more made for these checks, opened from disk: Edge 159.0.4402.78 and Chrome 159.0.8154.113, on Windows 11, each without a window and with a new profile. That one more has what the five do not: Arrows to a DualStatePill, a Badge, a CodeLabel, a large round Box, an Orbit's tracks and the right end of a curved Line, and Tracers into a step's notch and to its point, several to one end; and Arrows to a planned Text and a Tag in a tone, and to a wrap of a stated size. A …",
              "hash": "b26b89b2f31d"
            }
          },
          {
            "state": "amended",
            "text": "The script stood an Orbit's items on circles round its centre, the innermost Orbits first; one of more than 100 items or tracks, or inside three others, stayed a list with words that say why, and one with no item has no words, whatever its number of tracks.",
            "ref": "final-implementation.md#d2-an-orbit-of-more-than-100-tracks-and-no-item",
            "excerpt": {
              "ref": "final-implementation.md#d2-an-orbit-of-more-than-100-tracks-and-no-item",
              "heading": "D2. An Orbit of more than 100 tracks and no item",
              "paragraph": "Plan: the same section, the table of an Orbit: more than 100 tracks are listed with words that say why, and an Orbit with no item has no words. · Built: `orbit` of `src/preview/places.js` gives an Orbit with no item no words, whatever its number of tracks. A case of `test/component/preview/places.test.js` holds it, with 101 empty Groups. · Why: the two rows meet there, and the words would say that items are listed where there is none. · The plan's basis: the bound of 100 on the items and on the tracks of an Orbit, past which it stays a list (what one page can hold, \"Bounds\").",
              "hash": "0638567147e5"
            }
          },
          {
            "state": "as-planned",
            "text": "The stylesheet moved a Pulse only under the query for a viewer who asks for no reduced motion; for the others it stands still, half seen."
          },
          {
            "state": "as-planned",
            "text": "The checkbox at the head of the page showed every element's kind, key, tone, state and subject, hidden until it is ticked, with styles alone."
          }
        ]
      }
    },
    {
      "id": "newer-documents",
      "group": "Preview",
      "name": "What the preview does not know",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/preview/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing draws the part of the rule for versions that only a drawing can keep. `validate` accepts a document with an unknown kind of element, or with an unknown tone, text role or state, and leaves what is shown for it to whatever draws the document.",
        "evidence": [
          "`contract/README.md:55-68` at 58e74a6 — an unknown kind drawn as one line, and the default taken for an unknown named value",
          "`../6-js-elements/consequences.md` §4 — a parsed valid document may hold any string as a tone, a text role, a state, `corners`, `heads` or `status`",
          "`contract/fixtures/board-elements/newer.json` at 58e74a6 — the newer documents every reader accepts"
        ],
        "source": "`../5-contract/consequences.md` §4; `../6-js-elements/consequences.md` §4",
        "link": "../6-js-elements/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "reader-rule",
          "name": "The contract's rule for a reader: an element of an unknown kind drawn as the boards' one line, the default taken for an unknown named value, a field its kind does not take ignored, and the rest of the document drawn",
          "verdict": "accepted",
          "why": "The contract grows by optional fields and new kinds, and an older reader still draws the rest of the board.",
          "source": "`../architecture.md` §6.1; `../5-contract/consequences.md` §4",
          "link": "../architecture.md#61-the-contract-contract"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An element of a kind the page does not know is drawn as the boards' one line, with its kind and its key.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          },
          {
            "text": "A named value the page does not know takes its default, which the element's facts say.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          },
          {
            "text": "A field, a mark, an action or a placement the page does not know is left out.",
            "ref": "plan.md#how-each-kind-is-drawn",
            "excerpt": {
              "ref": "plan.md#how-each-kind-is-drawn",
              "heading": "How each kind is drawn",
              "paragraph": "(Rows `each-kind`, `newer-documents`.) In the tables, `<x>` is filled in and `[x]` stands only when it applies. `said(x)` is `<span class=\"said\">x</span>`. `T(x)` is `textHtml(x)`, which is `<bdi>x</bdi>` with `x` escaped and marked. `<link>` is `<a href=\"#e<n>\">T(name)</a>`. An element, a part, a slot and a step are numbered `e1`, `e2`, … in document order.",
              "hash": "ab90ab46a98f"
            }
          }
        ],
        "defense": "The contract's rule for versions, kept where a drawing alone can keep it: what is unknown is looked up among the names the package knows before anything is written from it. A default that was taken is said in the element's facts, so nothing is changed in silence.",
        "steps": [
          {
            "id": "S2.boxes",
            "what": "Take the default for a named value the page does not know, say so in the facts, and leave out an unknown mark, action or placement.",
            "files": [
              "dashboards-js/src/preview/boxes.js",
              "dashboards-js/src/preview/places.js"
            ],
            "check": "`boxes.test.js` and `places.test.js` pass, an unknown one of each among their cases",
            "link": "plan.md#s2--a-drawing-for-each-kind"
          },
          {
            "id": "S2.fallback",
            "what": "Draw an element of an unknown kind as the one line, with its kind and its key.",
            "files": [
              "dashboards-js/src/preview/kinds.js"
            ],
            "check": "`kinds.test.js` passes, for kinds named `Gauge`, `constructor` and `__proto__`",
            "link": "plan.md#s2--a-drawing-for-each-kind"
          },
          {
            "id": "S4.documents",
            "what": "Hold the page of each newer document of the contract to what the plan's table says of it.",
            "files": [
              "dashboards-js/test/gating/preview/page.test.js"
            ],
            "check": "case 4 of `page.test.js` passes for all eleven",
            "link": "plan.md#s4--the-page"
          }
        ],
        "tests": [
          "gating — `test/gating/preview/page.test.js`, case 4: the eleven newer documents, each with its expected page",
          "component — `test/component/preview/kinds.test.js`, `boxes.test.js` and `places.test.js`: the unknown kind, named value, mark, action and placement"
        ],
        "risks": [
          "A value with inherited or computed fields may be drawn otherwise than `validate` read it (A5, #41); the command only ever parses a file."
        ],
        "source": "plan.md, How each kind is drawn and Cases",
        "link": "plan.md#how-each-kind-is-drawn"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "A child of a canvas whose kind the page does not know has no place of its own: its one line stands at the canvas's top left, and no words give its place on a canvas too large to draw.",
            "why": "The plan places every child of a canvas, and reads nothing but the kind and the key of an unknown one. The contract decides between them: nothing else of it is read, and its place may be any string, where the page writes numbers alone in a style.",
            "when": "S2",
            "link": "final-implementation.md#d1-a-child-of-a-canvas-of-a-kind-the-page-does-not-know"
          }
        ],
        "statements": [
          {
            "state": "amended",
            "text": "An element of an unknown kind was drawn as the boards' one line, with its kind and its key and nothing else of it read; as a child of a canvas it has no place of its own and stands at the canvas's top left.",
            "ref": "final-implementation.md#d1-a-child-of-a-canvas-of-a-kind-the-page-does-not-know",
            "excerpt": {
              "ref": "final-implementation.md#d1-a-child-of-a-canvas-of-a-kind-the-page-does-not-know",
              "heading": "D1. A child of a canvas of a kind the page does not know",
              "paragraph": "Plan: How each kind is drawn, a Group's placements: each child of a canvas stands in a `<div class=\"at\" style=\"left:…;top:…\">`; and, of an element of an unknown kind, nothing but its kind and its key is read. · Built: `canvasBody` and `spotOf` of `src/preview/places.js` read no `at` and no `size` of such a child. Its one line stands in the canvas's body with no place of its own, at the top left, and on a canvas too large to draw it has no words on its place. A case of `test/component/preview/places.test.js` holds both. · Why: the two statements of the plan meet there, and the contract decides …",
              "hash": "895b6d9162f5"
            }
          },
          {
            "state": "as-planned",
            "text": "An unknown tone, state, role, corner or head took its default, and the element's facts said the name given and what was drawn for it."
          },
          {
            "state": "as-planned",
            "text": "An unknown field, mark, action or placement was left out, a Group of an unknown placement drawn as a column; the gating test held the page of each of the contract's eleven newer documents to what the plan says of it."
          }
        ]
      }
    },
    {
      "id": "preview-command",
      "group": "Command",
      "name": "The `preview` command",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/cli/`, `dashboards-js/bin/`",
      "gap": {
        "kind": "missing",
        "summary": "The package cannot be run from a command line. It has no `bin/`, no `src/cli/` and no command in its manifest, and this unit's command is the first. The design gives the command to this unit and lists it under the Tooling system, whose own unit, #12, lands later.",
        "evidence": [
          "`dashboards-js/package.json` at 58e74a6 — `exports` names `./src/index.js` alone, and there is no `bin` field",
          "`../architecture.md` §11, unit 4 — \"The Preview system and the `preview` command\"",
          "`../architecture.md` §6.2 — the Tooling system owns the `preview` command, in `src/cli/` and `bin/`"
        ],
        "source": "`../architecture.md` §6.2, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "with-the-preview",
          "name": "The `preview` command in this unit, with what it runs",
          "verdict": "accepted",
          "why": "The unit lands on its own, so what it draws can be seen as soon as it lands, before the rest of the tooling.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        },
        {
          "id": "replace-any",
          "name": "The file named with `--out`, replaced whatever it is",
          "verdict": "declined",
          "why": "A file the command did not write would be lost, the document itself among them.",
          "source": "plan.md, Requirement 8",
          "link": "plan.md#requirements"
        },
        {
          "id": "place-chosen",
          "name": "A place the command chooses when `--out` is not given: beside the document, on standard output or in a temporary file",
          "verdict": "declined",
          "why": "`--out` must be given, so the page is written only where the command line says.",
          "source": "plan.md, Requirement 8",
          "link": "plan.md#requirements"
        },
        {
          "id": "port-strict-parser",
          "name": "The dashboards skill's strict option parser, ported into the tooling",
          "verdict": "declined",
          "why": "Node's own `parseArgs` already refuses what that parser refuses, so no port is needed; the plan names the three differences.",
          "source": "plan.md, Interfaces with sibling units",
          "link": "plan.md#interfaces-with-sibling-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The command `preview <document> --out <page>` writes the page, with Node alone.",
            "ref": "plan.md#the-command",
            "excerpt": {
              "ref": "plan.md#the-command",
              "heading": "The command",
              "paragraph": "(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change: no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).",
              "hash": "4e73c6cbee02"
            }
          },
          {
            "text": "`--out` must be given.",
            "ref": "plan.md#the-command",
            "excerpt": {
              "ref": "plan.md#the-command",
              "heading": "The command",
              "paragraph": "(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change: no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).",
              "hash": "4e73c6cbee02"
            }
          },
          {
            "text": "The command replaces a file only when it wrote that file itself.",
            "ref": "plan.md#the-command",
            "excerpt": {
              "ref": "plan.md#the-command",
              "heading": "The command",
              "paragraph": "(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change: no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).",
              "hash": "4e73c6cbee02"
            }
          },
          {
            "text": "It refuses an option it does not know.",
            "ref": "plan.md#the-command",
            "excerpt": {
              "ref": "plan.md#the-command",
              "heading": "The command",
              "paragraph": "(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change: no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).",
              "hash": "4e73c6cbee02"
            }
          },
          {
            "text": "A document with problems gives its problems, and no file is written.",
            "ref": "plan.md#the-command",
            "excerpt": {
              "ref": "plan.md#the-command",
              "heading": "The command",
              "paragraph": "(Row `preview-command`.) The program is `node dashboards-js/bin/dashboards.js preview <document> --out <page>`. It needs Node alone: the package has no dependency at run time, so nothing is installed first. `package.json` does not change: no `bin` field and no script, since the built file and the release settle how the tool is installed (#12, #13).",
              "hash": "4e73c6cbee02"
            }
          }
        ],
        "defense": "The first command of the Tooling system, as thin as it can be, on parts the next command builds on. A command prints nothing itself but returns its exit code and its two outputs, so every answer is tested without a process; it needs Node alone.",
        "steps": [
          {
            "id": "S5.arguments",
            "what": "Read the command line strictly, and build a command's result with its exit code: 0 written, 1 a file, 2 the command line.",
            "files": [
              "dashboards-js/src/cli/errors.js",
              "dashboards-js/src/cli/arguments.js",
              "dashboards-js/src/cli/command.js"
            ],
            "check": "their component tests pass",
            "link": "plan.md#s5--the-command"
          },
          {
            "id": "S5.files",
            "what": "Read a JSON file, and replace a file only when it begins as the command's own do.",
            "files": [
              "dashboards-js/src/cli/files.js"
            ],
            "check": "`files.test.js` passes; S7: without the comparison of the start it fails",
            "link": "plan.md#s5--the-command"
          },
          {
            "id": "S5.preview",
            "what": "Write the `preview` command: read, validate, draw, write.",
            "files": [
              "dashboards-js/src/cli/preview.js"
            ],
            "check": "`preview.test.js` passes: every invalid document gives its problems and no file",
            "link": "plan.md#s5--the-command"
          },
          {
            "id": "S5.program",
            "what": "Write the table of commands and the package's first program.",
            "files": [
              "dashboards-js/src/cli/run.js",
              "dashboards-js/bin/dashboards.js"
            ],
            "check": "`run.test.js` and the e2e test `dashboards.test.js` pass",
            "link": "plan.md#s5--the-command"
          }
        ],
        "tests": [
          "component — `test/component/cli/`: the refused command lines, the three results, and the table of commands",
          "integration — `test/integration/cli/files.test.js` and `preview.test.js`: files read, written, replaced and refused in a temporary folder",
          "e2e — `test/e2e/bin/dashboards.test.js`: the program run as a person runs it, with its outputs and exit codes"
        ],
        "risks": [
          "A write that fails part-way leaves the command's own page cut short, or a new file to delete by hand.",
          "Two runs that write one page at the same moment may leave a mix of both.",
          "Another program's file that begins with the page's same first five lines would be replaced (A7)."
        ],
        "source": "plan.md, The command and S5",
        "link": "plan.md#the-command"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`node dashboards-js/bin/dashboards.js preview <document> --out <page>` wrote the page, with Node alone; the program printed what the command returned and set its exit code, 0 for a page written, 1 for a file and 2 for the command line."
          },
          {
            "state": "as-planned",
            "text": "A line without `--out`, with no value for it, or with it given twice was refused in words, with the usage, before any file was read."
          },
          {
            "state": "amended",
            "text": "`replaceFile`, in `src/cli/files.js`, wrote a new file, or replaced a plain file that begins with the page's own first lines, read through the handle it writes by; any other file, the document itself among them, was left as it was, byte for byte. On Windows it refused a name that stands for a stream inside a file."
          },
          {
            "state": "as-planned",
            "text": "`readArguments`, in `src/cli/arguments.js`, refused an unknown option through Node's own strict parser, with exit code 2."
          },
          {
            "state": "as-planned",
            "text": "A document with problems gave one line for each, with its rule and its place, on standard error with exit code 1, and no file was written; the tests held this for every invalid document of the contract."
          }
        ],
        "changes": [
          {
            "what": "On Windows the command refuses a page's name with a colon after its drive, which names a stream inside a file.",
            "why": "The first review found that the page would have been written into a stream of another file, which no listing shows.",
            "link": "plan.md#the-command",
            "when": "Resolution of Quality Review 1"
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
        "summary": "No test draws a document. The contract's valid and newer documents are only read and checked today, and no test runs the package from a command line.",
        "evidence": [
          "`../5-contract/consequences.md` §4 — every valid document drawn, and the newer ones drawn with what is newer left out or as the one line",
          "`contract/fixtures/board-elements/valid.json` at 58e74a6 — five valid documents, among them every kind of element",
          "`dashboards-js/test/e2e/.gitkeep` at 58e74a6 — the e2e set holds no test",
          "`dashboards-js/tsconfig.json:17` at 58e74a6 — the type check reads the language's own library and no DOM, so it knows nothing of a page",
          "`research/script-from-modules.md` F5 — a function sent to a page as its own text passes the type check while it uses a name of its module, and fails only when the text runs",
          "`dashboards-js/test/gating/src.test.js:11` at 58e74a6 — the check of the pure folders holds `elements` and `kinds` alone, and refuses `Date`, which a page's script needs to write a time"
        ],
        "source": "`../5-contract/consequences.md` §4; `research/script-from-modules.md`",
        "link": "../5-contract/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "on-the-documents",
          "name": "Tests over the documents under `contract/fixtures/board-elements/`: every valid one drawn, and every newer one drawn with what is newer left out or as the one line",
          "verdict": "accepted",
          "why": "Every kind of element stands in at least one valid document, so the documents reach every drawing.",
          "source": "`../5-contract/consequences.md` §4; `contract/README.md`",
          "link": "../5-contract/consequences.md#4-sibling-units"
        },
        {
          "id": "script-as-string",
          "name": "The page's script held as a string that the tests evaluate",
          "verdict": "declined",
          "why": "No type check reads a string; one function that the package exports is read by the type check, called by the tests and carried by the page.",
          "source": "`research/README.md`, \"Summary\"",
          "link": "research/README.md#the-pages-script-written-once-and-tested-without-a-browser"
        },
        {
          "id": "script-built",
          "name": "The page's script made by a build step and committed",
          "verdict": "declined",
          "why": "It is a second copy of the code, in a package that has no build step.",
          "source": "`research/README.md`, \"Summary\"",
          "link": "research/README.md#the-pages-script-written-once-and-tested-without-a-browser"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every valid and every newer document of the contract is drawn by the tests.",
            "ref": "plan.md#cases",
            "excerpt": {
              "ref": "plan.md#cases",
              "heading": "Cases",
              "paragraph": "Gating (the package held to the contract, the page to its promises, and the command to a person's own files)",
              "hash": "75465afa5f4c"
            }
          },
          {
            "text": "The page's script is run in Node on a stand-in of a page.",
            "ref": "plan.md#the-tests-shared-files",
            "excerpt": {
              "ref": "plan.md#the-tests-shared-files",
              "heading": "The tests' shared files",
              "paragraph": "`test/gating/preview/support.js`, whose name does not end in `.test.js`, so no set runs it; other sets import it from there, as they do the contract's.",
              "hash": "e8c1ec3b80f2"
            }
          },
          {
            "text": "What only a browser shows is checked by hand, in seven steps.",
            "ref": "plan.md#what-cannot-be-automated",
            "excerpt": {
              "ref": "plan.md#what-cannot-be-automated",
              "heading": "What cannot be automated",
              "paragraph": "A browser. Only a browser shows that it lays the page out as meant, that the policy lets the page's script and styles run, that the connectors and Orbits are where they belong after each change, and the animation, print and the themes. The stand-in proves the script's arithmetic and its order of work, not a browser's layout; it takes what a browser might refuse. · The check by hand is the eight steps of `CONTRIBUTING.md`'s new section, given word for word in The README, the CHANGELOG and CONTRIBUTING.md, in each browser at hand, its name and version noted with the outcome. …",
              "hash": "538108813b2e"
            }
          }
        ],
        "defense": "All six test sets hold a part of it, the e2e set for the first time, with no new dependency and no browser tool. What a browser alone shows is a check by hand, so a passing run does not claim it.",
        "steps": [
          {
            "id": "S4.guard",
            "what": "Add the preview's folder to the pure ones, with two named allowances, and hold every import of `src/` and `bin/` to the package's files or Node's own modules.",
            "files": [
              "dashboards-js/test/gating/src.test.js"
            ],
            "check": "S7: a package imported in `src/cli/`, or `Date` in another module, fails it",
            "link": "plan.md#s4--the-page"
          },
          {
            "id": "S4.documents",
            "what": "Write the shared reader of a page and stand-in of a browser, the document for the check by hand, and the tests over every document.",
            "files": [
              "dashboards-js/test/gating/preview/support.js",
              "dashboards-js/test/gating/preview/browser-check.json",
              "dashboards-js/test/gating/preview/page.test.js",
              "dashboards-js/test/deterministic/preview/page.test.js",
              "dashboards-js/test/nonfunctional/preview/page.test.js"
            ],
            "check": "the plan's runs pass",
            "link": "plan.md#s4--the-page"
          },
          {
            "id": "S7.planted",
            "what": "Plant each of the plan's 24 changes, see its test fail, and undo it.",
            "files": [],
            "check": "each fails where the plan's table says",
            "link": "plan.md#each-case-seen-failing-once"
          },
          {
            "id": "S7.browsers",
            "what": "Do the seven steps by hand in each browser at hand.",
            "files": [],
            "check": "the outcome recorded with each browser's name and version",
            "link": "plan.md#what-cannot-be-automated"
          }
        ],
        "tests": [
          "gating — five new files under `test/gating/preview/`, and `test/gating/src.test.js` changed",
          "component — eleven files under `test/component/preview/` and four under `test/component/cli/`",
          "integration — two files under `test/integration/cli/`",
          "deterministic — `test/deterministic/preview/page.test.js`",
          "e2e — `test/e2e/bin/dashboards.test.js`, the set's first",
          "nonfunctional — `test/nonfunctional/preview/page.test.js`"
        ],
        "risks": [
          "The stand-in accepts what a browser might refuse: it proves the script's arithmetic and order of work, not a browser's layout.",
          "Node 22.12.0 and Linux are shown only by the two runs of continuous integration (A4)."
        ],
        "source": "plan.md, Test plan, S4 and S7",
        "link": "plan.md#test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "The tests drew every valid and every newer document of the contract, and the document written for the check in a browser. From a clean copy they passed on Windows at Node 24.19.0, and each of the plan's 104 rows of planted changes failed in every test file it names.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "",
              "hash": "4fa231385809"
            }
          },
          {
            "state": "as-planned",
            "text": "The page's script was run in Node on a stand-in of a browser, which the tests' shared `support.js` holds: its geometry, its order of work, and a pass with nothing moved that writes nothing."
          },
          {
            "state": "amended",
            "text": "The check has eight steps, made on Windows in Edge 159 and Chrome 159, driven by a script, with the same outcome in both. Three parts were not seen: a reload that keeps the checkbox ticked, the print preview's own window, and a contrast theme of the system itself. Firefox and Safari were not at hand.",
            "ref": "final-implementation.md#the-browser-checks",
            "excerpt": {
              "ref": "final-implementation.md#the-browser-checks",
              "heading": "The browser checks",
              "paragraph": "The eight steps of `CONTRIBUTING.md`, on 2026-12-25, with the pages of its five documents, of the one step 8 makes, and of one more made for these checks, opened from disk: Edge 159.0.4402.78 and Chrome 159.0.8154.113, on Windows 11, each without a window and with a new profile. That one more has what the five do not: Arrows to a DualStatePill, a Badge, a CodeLabel, a large round Box, an Orbit's tracks and the right end of a curved Line, and Tracers into a step's notch and to its point, several to one end; and Arrows to a planned Text and a Tag in a tone, and to a wrap of a stated size. A …",
              "hash": "b26b89b2f31d"
            }
          }
        ],
        "changes": [
          {
            "what": "Six test files were added and others extended, which took the package from 425 tests to 452, and the plan's planted changes went from 24 to 45.",
            "why": "The first review found ten tests missing or weak.",
            "link": "plan.md#each-case-seen-failing-once",
            "when": "Resolution of Quality Review 1"
          },
          {
            "what": "One test file was added, on the work of a pass of the page's script, and others were extended, which took the package from 452 tests to 470, and the plan's planted changes went from 45 to 64.",
            "why": "The second review found eight tests missing or weak.",
            "link": "plan.md#each-case-seen-failing-once",
            "when": "Resolution of Quality Review 2"
          },
          {
            "what": "The check by hand has eight steps, not seven: the eighth follows the links in the words of an Arrow or a Tracer, and those to and from what is drawn apart.",
            "why": "No step followed those links, and only a browser shows where they lead.",
            "link": "plan.md#what-cannot-be-automated",
            "when": "Resolution of Quality Review 2"
          },
          {
            "what": "Ten test files were extended, which took the package from 470 tests to 508, and the plan's rows of planted changes went from 64 to 84.",
            "why": "The third review found six tests worth adding, and the ends of the lines on the drawn outlines needed tests of their own.",
            "link": "plan.md#each-case-seen-failing-once",
            "when": "Correction of Quality Review 3"
          },
          {
            "what": "Six test files were extended, which took the package from 508 tests to 516, and the plan's rows of planted changes went from 84 to 98.",
            "why": "The fourth review found eleven tests worth adding, and the edges drawn round a canvas and a listed circle needed tests of their own.",
            "link": "plan.md#each-case-seen-failing-once",
            "when": "Resolution of Quality Review 4"
          },
          {
            "what": "Two test files gained two cases each, which took the package from 516 tests to 520, and the plan's rows of planted changes went from 98 to 103.",
            "why": "The edge a line gives a Group, a Text or a Tag needed tests of its own, and the fifth review found two tests worth adding.",
            "link": "plan.md#each-case-seen-failing-once",
            "when": "Correction of Quality Review 5"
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
        "summary": "Neither document names the preview or its command. The README describes a package of two systems, and the CHANGELOG's Unreleased section ends its list of additions with them.",
        "evidence": [
          "`README.md:12` and `README.md:26` at 58e74a6 — the Elements and Board kinds systems, and no other",
          "`CHANGELOG.md:27` at 58e74a6 — the last entry under Added, for Elements and Board kinds"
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
            "text": "The README gains a section on looking at a document.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "(Row `documents`.) The words are these.",
              "hash": "614b5e6f08cb"
            }
          },
          {
            "text": "The CHANGELOG names the preview and its command.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "(Row `documents`.) The words are these.",
              "hash": "614b5e6f08cb"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gains the rules on the preview's code and its check in a browser.",
            "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
            "excerpt": {
              "ref": "plan.md#the-readme-the-changelog-and-contributingmd",
              "heading": "The README, the CHANGELOG and CONTRIBUTING.md",
              "paragraph": "(Row `documents`.) The words are these.",
              "hash": "614b5e6f08cb"
            }
          },
          {
            "text": "The design takes a dated note that its strict option parser is not ported.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Levels. Level 1, in the code. Level 2: nothing generated. Level 3: the README, `CONTRIBUTING.md` and the CHANGELOG. Level 4: this plan, `consequences.md` and `final-implementation.md`. The architecture's section 11 has the unit as it is built; its section 6.2 and one row of its section 8.1 each take a dated note, below.",
              "hash": "0ed12cfc5595"
            }
          }
        ],
        "defense": "Documentation only: the README, the CHANGELOG and the contributing guide say what the unit adds, in words the plan gives. The notes in the design and in the records of #5 and #6 are written when the build is recorded.",
        "steps": [
          {
            "id": "S6.readme",
            "what": "Write the README's status, module 1's row, the opening on what `dashboards-js` holds, and the section on looking at a document.",
            "files": [
              "README.md"
            ],
            "check": "S7: every link resolves and the wording scan finds nothing",
            "link": "plan.md#s6--the-documents"
          },
          {
            "id": "S6.changelog",
            "what": "Add the preview and its command under `## [Unreleased]`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S7: the wording scan finds nothing",
            "link": "plan.md#s6--the-documents"
          },
          {
            "id": "S6.contributing",
            "what": "Reword three coding rules, add one on the page's script, and add the seven steps of the check in a browser.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "S7: every link resolves",
            "link": "plan.md#s6--the-documents"
          },
          {
            "id": "S6.landed",
            "what": "Write the dated note in the design, and the closed marks and dated notes in the records of #5 and #6.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/architecture.md",
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md"
            ],
            "check": "S7: every link resolves",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, The README, the CHANGELOG and CONTRIBUTING.md, Documentation impact and S6",
        "link": "plan.md#the-readme-the-changelog-and-contributingmd"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The README gained the section \"Looking at a document\", with the command, what the file shows, what `--out` may replace and the exit codes; its status, its table of the modules and its account of `dashboards-js` name the Preview system."
          },
          {
            "state": "as-planned",
            "text": "The CHANGELOG gained one entry under Unreleased, Added, which names the preview, what it draws and its command."
          },
          {
            "state": "as-planned",
            "text": "`CONTRIBUTING.md` gained the preview among its rules on pure code, with the two allowances, a rule on the page's script, and a section with the eight steps of the check in a browser."
          },
          {
            "state": "as-planned",
            "text": "The design's row on the strict option parser took a dated note that no port is made, since the command reads its line with Node's own parser; the records of #5 and #6 took their dated notes and closed marks too."
          }
        ]
      }
    },
    {
      "id": "boards-look",
      "group": "Left for later",
      "name": "The boards' own look",
      "system": "dashboards-js",
      "gap": {
        "kind": "missing",
        "summary": "No HTML board is drawn from its elements. Each template keeps its own renderer and its own styles, and the design leaves that to follow-ups after module 1's first release.",
        "evidence": [
          "`../architecture.md` §6.2 — the preview does not own the boards' look; it is not a board and replaces no template",
          "`../architecture.md` §11, follow-up F4 — the templates draw from a board's elements, once F3 has moved the HTML boards into this repository"
        ],
        "source": "`../architecture.md` §6.2, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "no-look",
          "name": "A plain drawing that carries no board's look and replaces no template",
          "verdict": "accepted",
          "why": "The preview is there to look at a document; the HTML boards keep working as they are.",
          "source": "`../architecture.md` §1, §6.2",
          "link": "../architecture.md#62-module-1-dashboards-js"
        },
        {
          "id": "replace-renderers",
          "name": "An HTML renderer that replaces each template's own, display by display",
          "verdict": "declined",
          "why": "It is the design's follow-up F4 and waits for the HTML boards to move into this repository (F3).",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The HTML boards keep their templates, since the preview is no board and replaces none.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The boards' look (Row `boards-look`). The preview is not a board and replaces no template; an HTML renderer of a board's own is the design's follow-up F4, after F3. · The rest of the tooling (Row `rest-of-tooling`). The `elements` command, the one built file and a `bin` field are #12's. · Working controls. No Tab opens, no Disclosure or Switch turns, nothing is selected. · An export. `previewPage` is internal; no path is added to `exports`. · A page in the repository. No preview's file is committed, and none is an expected document of a test: the tests hold what a page must show, not its …",
              "hash": "e4b1ea1b6b8f"
            }
          }
        ],
        "defense": "Left for later: an HTML renderer of a board's own is the design's follow-up F4, after the HTML boards have moved into this repository (F3).",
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
            "text": "No template was changed or replaced: the HTML boards keep drawing from their own, and the preview stands beside them."
          }
        ]
      }
    },
    {
      "id": "rest-of-tooling",
      "group": "Left for later",
      "name": "The rest of the tooling",
      "system": "dashboards-js",
      "where": "`dashboards-js/src/cli/`, `dashboards-js/bin/`",
      "gap": {
        "kind": "missing",
        "summary": "No command turns a board's data into its elements, and no one file carries all of module 1. Both come with #12, after the first kind of board has its code.",
        "evidence": [
          "`../architecture.md` §11, unit 9 — the `elements` command, the refusal of an option it does not know, and the one self-contained file, after unit 5"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "with-tooling-unit",
          "name": "The `elements` command and the one built file left to #12",
          "verdict": "accepted",
          "why": "The `elements` command needs a kind of board that has its code, and the first comes with #8.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The `elements` command, the one built file and a `bin` field stay with #12.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The boards' look (Row `boards-look`). The preview is not a board and replaces no template; an HTML renderer of a board's own is the design's follow-up F4, after F3. · The rest of the tooling (Row `rest-of-tooling`). The `elements` command, the one built file and a `bin` field are #12's. · Working controls. No Tab opens, no Disclosure or Switch turns, nothing is selected. · An export. `previewPage` is internal; no path is added to `exports`. · A page in the repository. No preview's file is committed, and none is an expected document of a test: the tests hold what a page must show, not its …",
              "hash": "e4b1ea1b6b8f"
            }
          }
        ],
        "defense": "Left for later: #12 builds on this unit's `src/cli/`, where `elements` is one more command and the refusal of an unknown option is there already.",
        "steps": [],
        "tests": [],
        "risks": [
          "The one built file must carry the page's script unchanged, which one document drawn with both and compared shows."
        ],
        "source": "plan.md, Non-goals and Interfaces with sibling units",
        "link": "plan.md#interfaces-with-sibling-units"
      },
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`preview` is the one command built, on the parts of `src/cli/` that `elements` can build on; no built file was made, and `package.json` has no `bin` field."
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The preview and its command are added to `dashboards-js`: `src/preview/`, `src/cli/` and the package's first program in `bin/`, with their tests in all six sets. Nothing is published, no version moves, and the contract, the package's exports and its dependencies do not change.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The units that add to `dashboards-js` (#8 to #13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "No file of `src/` or `bin/` imports a package, held by `src.test.js`; a folder of pure code joins that test's list, only `src/cli/` and `bin/` read and write files, and what a command prints goes through `plainText`.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The units that change `board-elements/1`",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The preview changes in the same change: a new kind comes with its drawer and with an edge a line can end on, its own or one drawn only where a line joins it, and its drawer names the outline of a drawing that does not fill its box; a new mark, action or placement with its drawing or its words, a new tone with its two colours, and a new string with its place on the page.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The kinds' units (#8 to #11)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "Each kind's expected document is drawn and read through in the preview before it is committed, from the document alone.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The tooling (#12) and the first release (#13)",
        "kind": "system",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "`elements` is one more command on `src/cli/`, with the same exit codes; what it may replace is still to settle, and on Windows `replaceFile` refuses, for every command, a name that stands for a stream inside a file. The one built file must carry the page's script unchanged, and the preview is not among the exports.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "The commands and the workflow do not change, and the e2e set runs its first test. A change to the preview's styles, script or markup asks for eight steps by hand in a browser.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository",
        "system": "dashboards",
        "need": "none",
        "summary": "Nothing to adopt: no code here draws a `board-elements/1` document, the HTML boards keep their templates, and the dashboards skill keeps its own option parser.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [
      {
        "surface": "The command line `dashboards preview <document> --out <page>`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "The command's name, its arguments, `--out`, `--help` and the exit codes 0, 1 and 2; a later command or option is added beside them. The words it prints are not promised.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The preview's file",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "dashboards-js",
        "summary": "One self-contained file. Its look, its words, its tags and its ids are not promised; its first five lines stay as they are, so a later command still knows an earlier one's file.",
        "link": "plan.md#public-surface"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.3",
        "what": "The tooling's commands take one more rule from the preview's: on Windows a name that stands for a stream inside a file is refused, for every command that writes with `replaceFile`.",
        "why": "The review found that such a name would have been written into a stream no listing shows. The amended plan refuses it where every command writes.",
        "when": "Resolution of Quality Review 1",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.4",
        "what": "A change to the preview's styles, script or markup asks for eight steps by hand in a browser, not seven.",
        "why": "The amended check also follows the page's own links between a line's two ends, and to what is drawn apart.",
        "when": "Resolution of Quality Review 2",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "entry": "downstream.1",
        "what": "A new kind whose drawing does not fill its box also names its outline, and a shape the page's script does not know joins the script.",
        "why": "Lines now end on what is drawn and not at the side of its box, so the script must know each shape.",
        "when": "Correction of Quality Review 3",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.1",
        "what": "A new kind whose drawing does not fill its box names its outline, or the stylesheet draws an edge round the box, as it does for a Group on a canvas.",
        "why": "A Group on a canvas now has a drawn edge for lines to end on, so there are two ways to give a line something to end at.",
        "when": "Resolution of Quality Review 4",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.1",
        "what": "A new kind has an edge that a line can end on: its own, or one drawn only where a line joins it. A test fails for a kind that has neither.",
        "why": "A Group, a Text and a Tag now take an edge where a line joins them, so every kind gives a line something to end at.",
        "when": "Correction of Quality Review 5",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "what": "Known gaps recorded for the page as built: Firefox and Safari were not run, no test set runs a browser, and lines, heads or texts can crowd or mislead at a part with a share of 0, between nested Groups, round an almost empty grid, at a very large text size and in forced colours.",
        "why": "The first two are held by no test; the others are what the check in Edge and Chrome showed, left as they are and written down for whoever changes the preview next.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request passed at Node 22.12.0, on Linux and on Windows, before the merge.",
        "why": "The package had run only on Windows and on a later Node when the consequences were reconciled, so its floor, Linux and the command on both systems were still to be shown.",
        "when": "#7 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "what": "The follow-up on the state boards is met: they show the Preview system and the Tooling system with its first command.",
        "why": "They showed `dashboards-js` with two systems and no command until this landing brought them up to the build.",
        "when": "#7 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ],
    "dump": {
      "computed": {
        "base": "d0a3bd7",
        "merge": "796226e",
        "from": "git"
      },
      "dumps": []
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
    "relevant": []
  },
  "roadmap": {
    "issue": 1,
    "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
    "asOf": "2026-12-22",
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
        "state": "OPEN"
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
      "name": "The first expected document read through in the preview",
      "note": "#8."
    },
    {
      "name": "The `elements` command, and the one built file with the page's script unchanged",
      "note": "#12."
    },
    {
      "name": "The preview checked in Firefox and in Safari",
      "note": "At the first change to the preview on a machine that has them; at the first release, #13, at the latest."
    },
    {
      "name": "Three parts of the check in a browser not seen in Edge or Chrome",
      "note": "At the next check of the preview by hand: a reload that keeps the checkbox ticked, the print preview's own window, the page having been printed to PDF, and a contrast theme of the system itself, forced colours having been seen by the browsers' own switch."
    }
  ],
  "documents": [
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the unit's three questions, their verification and summary, and what was run in a browser"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the seven stages and every file the change writes, as amended after the first five reviews"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, what binds the later units, and its follow-ups"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance, the measurements, the checks in a browser and the two deviations"
    }
  ],
  "notes": {
    "columns": "The Gap and Considered columns come from the systems design of #1 and from what the landings of #5 and #6 leave this unit, written at the start of this unit's run. The design weighs no alternative for the preview, so most Rows hold the one option it settles. This unit's own research adds its findings to the gaps of three Rows, and its plan adds to them.",
    "corrections": [
      {
        "what": "The verification's start was recorded at 2026-12-24 01:21:40 UTC: The event was sent just before the checking was to begin, and a message in between held the checking back. It is recorded at 01:23:10 UTC.",
        "when": "2026-12-24",
        "retime": {
          "event": "verification-started",
          "from": "2026-12-24T01:21:40Z",
          "to": "2026-12-24T01:23:10Z"
        }
      },
      {
        "what": "The research's start was recorded at 2026-12-24 01:20:43 UTC: The time was read as the question was put under way, and the event reached the board only once it had been answered. It is recorded at 01:08:19 UTC; the time of the question connectors-in-place moves with it.",
        "when": "2026-12-24",
        "retime": {
          "event": "research-started",
          "from": "2026-12-24T01:20:43Z",
          "to": "2026-12-24T01:08:19Z",
          "question": "connectors-in-place"
        }
      },
      {
        "what": "The research's start was recorded at 2026-12-24 01:20:43 UTC: The time was read as the question was put under way, and the event reached the board only once it had been answered. It is recorded at 01:08:19 UTC; the time of the question page-limits moves with it.",
        "when": "2026-12-24",
        "retime": {
          "event": "research-started",
          "from": "2026-12-24T01:20:43Z",
          "to": "2026-12-24T01:08:19Z",
          "question": "page-limits"
        }
      },
      {
        "what": "The research's start was recorded at 2026-12-24 01:20:43 UTC: The time was read as the questions were put under way, and the event reached the board only once they had been answered. It is recorded at 01:08:19 UTC; the questions' times move with it.",
        "when": "2026-12-24",
        "retime": {
          "event": "research-started",
          "from": "2026-12-24T01:20:43Z",
          "to": "2026-12-24T01:08:19Z"
        }
      },
      {
        "what": "A substage's completion was recorded at 2026-12-24 03:28:42 UTC: The bars were done at 03:26:26Z by the clock; the event was sent two minutes later, with the work on the next substages. It is recorded at 03:26:26 UTC; the tests' results move with it.",
        "when": "2026-12-24",
        "retime": {
          "event": "step-complete",
          "from": "2026-12-24T03:28:42Z",
          "to": "2026-12-24T03:26:26Z"
        }
      }
    ]
  },
  "issueBoards": {
    "4": "../4-repository-foundation/dashboard.html",
    "5": "../5-contract/dashboard.html",
    "6": "../6-js-elements/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "dashboards": "../../../dashboards/index.html",
      "dashboards-js-preview": "../../../dashboards/dashboards-js-preview/index.html",
      "dashboards-js-tooling": "../../../dashboards/dashboards-js-tooling/index.html"
    }
  }
}
);
