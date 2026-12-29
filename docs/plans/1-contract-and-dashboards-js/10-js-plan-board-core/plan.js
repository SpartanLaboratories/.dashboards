/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 10,
  "slug": "10-js-plan-board-core",
  "folder": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core",
  "kind": "issue",
  "title": "The issue and tracking boards in JavaScript: the board itself",
  "issueTitle": "The issue and tracking boards in JavaScript: the board itself",
  "function": "The boards of an issue and of a tracking issue become the third kind of board `dashboards-js` can make: `plan.json` (`plan-board/1`) is read, checked and turned into a `board-elements/1` document with the header, the WIP Panel, the Design Tab, the Timeline Tab and the inspector entries of a Row and an option, and, for a tracking issue, its units and their chain. Fixture boards join the contract with the documents they must give, which the Kotlin library is held to later. It is unit 7 of #1 and lands after #8; the remaining Tabs are #11's.",
  "status": "built",
  "sized": "2026-12-26T07:11:02Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-10-js-plan-board-core",
  "baseline": {
    "ref": "main",
    "sha": "2447ddaefd56549340c98c48c64e24af2b192956",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84",
    "merge": "2b0dec33d85f1859795f2a7d4bb26f95376d1a84",
    "pr": 56,
    "date": "2026-12-27",
    "at": "2026-12-27T17:43:54Z",
    "commits": [
      {
        "sha": "366ed8e",
        "at": "2026-12-27T04:18:29Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "2447dda",
        "merge": "2b0dec3",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 200,
        "add": 286527,
        "del": 5868,
        "byKind": {
          "code": {
            "files": 87,
            "add": 231468,
            "del": 990
          },
          "tests": {
            "files": 75,
            "add": 9361,
            "del": 285
          },
          "documents": {
            "files": 10,
            "add": 6985,
            "del": 25
          },
          "boards": {
            "files": 28,
            "add": 38713,
            "del": 4568
          }
        }
      },
      "tree": [
        {
          "path": "contract/",
          "files": 34,
          "add": 220292,
          "del": 4,
          "kinds": {
            "code": 220286,
            "documents": 10
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 33,
              "add": 220286,
              "del": 0,
              "kinds": {
                "code": 220286
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/expected/",
                  "files": 16,
                  "add": 206207,
                  "del": 0,
                  "kinds": {
                    "code": 206207
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/expected/example-owner/",
                      "files": 4,
                      "add": 118941,
                      "del": 0,
                      "kinds": {
                        "code": 118941
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/expected/other-owner/",
                      "files": 12,
                      "add": 87266,
                      "del": 0,
                      "kinds": {
                        "code": 87266
                      },
                      "system": "contract"
                    }
                  ]
                },
                {
                  "path": "contract/fixtures/boards/",
                  "files": 17,
                  "add": 14079,
                  "del": 0,
                  "kinds": {
                    "code": 14079
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/boards/example-owner/",
                      "files": 4,
                      "add": 8014,
                      "del": 0,
                      "kinds": {
                        "code": 8014
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/boards/other-owner/",
                      "files": 12,
                      "add": 5859,
                      "del": 0,
                      "kinds": {
                        "code": 5859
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
          "path": "docs/",
          "files": 35,
          "add": 45645,
          "del": 4578,
          "kinds": {
            "documents": 6942,
            "boards": 43281
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 43439,
              "del": 3634,
              "kinds": {
                "documents": 6942,
                "boards": 40131
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 16,
                  "add": 42310,
                  "del": 3480,
                  "kinds": {
                    "documents": 6942,
                    "boards": 38848
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/",
                      "files": 6,
                      "add": 29375,
                      "del": 0,
                      "kinds": {
                        "documents": 6913,
                        "boards": 22462
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/",
                      "files": 4,
                      "add": 3771,
                      "del": 653,
                      "kinds": {
                        "documents": 12,
                        "boards": 4412
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/",
                      "files": 1,
                      "add": 5,
                      "del": 3,
                      "kinds": {
                        "documents": 8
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
                      "add": 3,
                      "del": 1,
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
              "files": 16,
              "add": 2206,
              "del": 944,
              "kinds": {
                "boards": 3150
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-board-definitions/",
                  "files": 4,
                  "add": 1291,
                  "del": 483,
                  "kinds": {
                    "boards": 1774
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 4,
                  "add": 201,
                  "del": 133,
                  "kinds": {
                    "boards": 334
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-elements/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-preview/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-tooling/",
                  "files": 1,
                  "add": 121,
                  "del": 51,
                  "kinds": {
                    "boards": 172
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "dashboards-js/",
          "files": 129,
          "add": 20543,
          "del": 1275,
          "kinds": {
            "code": 12172,
            "tests": 9646
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "dashboards-js/src/",
              "files": 54,
              "add": 11182,
              "del": 990,
              "kinds": {
                "code": 12172
              },
              "system": null,
              "systems": 3,
              "children": [
                {
                  "path": "dashboards-js/src/boards/",
                  "files": 52,
                  "add": 11175,
                  "del": 984,
                  "kinds": {
                    "code": 12159
                  },
                  "system": "dashboards-js-board-definitions",
                  "children": [
                    {
                      "path": "dashboards-js/src/boards/plan-board/",
                      "files": 23,
                      "add": 9662,
                      "del": 0,
                      "kinds": {
                        "code": 9662
                      },
                      "system": "dashboards-js-board-definitions"
                    },
                    {
                      "path": "dashboards-js/src/boards/runs/",
                      "files": 13,
                      "add": 116,
                      "del": 935,
                      "kinds": {
                        "code": 1051
                      },
                      "system": "dashboards-js-board-definitions"
                    },
                    {
                      "path": "dashboards-js/src/boards/work-board/",
                      "files": 2,
                      "add": 12,
                      "del": 9,
                      "kinds": {
                        "code": 21
                      },
                      "system": "dashboards-js-board-definitions"
                    },
                    {
                      "path": "dashboards-js/src/boards/org-work-board/",
                      "files": 3,
                      "add": 11,
                      "del": 9,
                      "kinds": {
                        "code": 20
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
              "files": 75,
              "add": 9361,
              "del": 285,
              "kinds": {
                "tests": 9646
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 59,
                  "add": 7707,
                  "del": 270,
                  "kinds": {
                    "tests": 7977
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/boards/",
                      "files": 58,
                      "add": 7704,
                      "del": 268,
                      "kinds": {
                        "tests": 7972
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
                  "path": "dashboards-js/test/deterministic/",
                  "files": 12,
                  "add": 706,
                  "del": 6,
                  "kinds": {
                    "tests": 712
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/deterministic/boards/",
                      "files": 12,
                      "add": 706,
                      "del": 6,
                      "kinds": {
                        "tests": 712
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/nonfunctional/",
                  "files": 1,
                  "add": 505,
                  "del": 0,
                  "kinds": {
                    "tests": 505
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/nonfunctional/boards/",
                      "files": 1,
                      "add": 505,
                      "del": 0,
                      "kinds": {
                        "tests": 505
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 2,
                  "add": 405,
                  "del": 9,
                  "kinds": {
                    "tests": 414
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/boards/",
                      "files": 2,
                      "add": 405,
                      "del": 9,
                      "kinds": {
                        "tests": 414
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
        }
      ],
      "largest": [
        {
          "path": "contract/fixtures/expected/example-owner/example-repo/docs/plans/38-empty-greeting/plan.json",
          "add": 37105,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting/plan.json",
          "add": 36575,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-repo/docs/plans/55-client/plan.json",
          "add": 31640,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-plans/docs/plans/70-every-step/plan.json",
          "add": 24650,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/example-owner/example-lib/docs/plans/70-live-checks/plan.json",
          "add": 13621,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json",
          "add": 12364,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-plans/docs/plans/60-one-reader/plan.json",
          "add": 12281,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/dashboard.html",
          "add": 11301,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-plans/docs/plans/61-list-order/plan.json",
          "add": 10182,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/17-read-twice/plan.json",
          "add": 6307,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.md",
          "add": 5603,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.js",
          "add": 5582,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/plan.json",
          "add": 5579,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/12-index/plan.json",
          "add": 5418,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 3065,
          "del": 947,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 3044,
          "del": 937,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 3044,
          "del": 937,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/13-writing/plan.json",
          "add": 3819,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/15-export/plan.json",
          "add": 3215,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/18-reader-cache/plan.json",
          "add": 2910,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting/plan.json",
          "add": 2686,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-repo/docs/plans/38-empty-greeting/plan.json",
          "add": 2528,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-repo/docs/plans/55-client/plan.json",
          "add": 2097,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/20-two-places/plan.json",
          "add": 2096,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/14-compaction/plan.json",
          "add": 2066,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/16-old-format/plan.json",
          "add": 1958,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/other-owner/example-plans/docs/plans/70-every-step/plan.json",
          "add": 1756,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/dashboard.html",
          "add": 1255,
          "del": 217,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.js",
          "add": 1254,
          "del": 216,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/plan.json",
          "add": 1254,
          "del": 216,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/index.html",
          "add": 706,
          "del": 267,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/final-implementation.md",
          "add": 972,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/plan-board/step-bodies.js",
          "add": 877,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "contract/fixtures/boards/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json",
          "add": 845,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/other-owner/example-plans/docs/plans/61-list-order/plan.json",
          "add": 760,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/boards/other-owner/example-plans/docs/plans/60-one-reader/plan.json",
          "add": 735,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/content.json",
          "add": 527,
          "del": 200,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/boards/example-owner/example-lib/docs/plans/70-live-checks/plan.json",
          "add": 703,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/inspector.js",
          "add": 673,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/types.js",
          "add": 640,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/timeline.js",
          "add": 568,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/step-bodies.test.js",
          "add": 558,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/standing.js",
          "add": 535,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/history.js",
          "add": 521,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/nonfunctional/boards/plan-board/kind.test.js",
          "add": 505,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/read.js",
          "add": 503,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/read.test.js",
          "add": 495,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/wip.js",
          "add": 483,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/stages.js",
          "add": 476,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/step-panel.js",
          "add": 476,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        }
      ],
      "rest": {
        "files": 150,
        "add": 17714,
        "del": 1931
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
    "since": "2026-12-27T17:49:28Z",
    "updated": "2026-12-27T17:49:28Z",
    "detail": "Landed in PR #56.",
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
        "text": "On the new board, how does a reader reach the record of a finished step of the run?",
        "options": [
          "Tabs in the step Panel: the step now first, then one per finished step",
          "A closed Disclosure per finished step, under the step Panel",
          "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
          "A Chip per finished step that opens its record in the inspector"
        ],
        "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
        "asked": "2026-12-26T07:50:16Z",
        "answered": "2026-12-26T18:57:09Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "S1",
        "name": "Shared parts",
        "state": "done",
        "rows": [
          "shared-parts"
        ],
        "brief": "The parts of the work boards' runs that an issue's board needs too, moved up to what any board uses, those boards' documents staying the same",
        "kind": "work",
        "steps": [
          {
            "id": "types",
            "name": "Types and looks",
            "state": "done",
            "finished": "2026-12-27T07:04:10Z"
          },
          {
            "id": "reviews",
            "name": "Reviews",
            "state": "done",
            "finished": "2026-12-27T07:04:11Z"
          },
          {
            "id": "dependencies",
            "name": "Dependencies",
            "state": "done",
            "finished": "2026-12-27T07:04:11Z"
          },
          {
            "id": "systems",
            "name": "Systems",
            "state": "done",
            "finished": "2026-12-27T07:04:11Z"
          },
          {
            "id": "progress",
            "name": "A tracking issue's progress",
            "state": "done",
            "finished": "2026-12-27T07:04:12Z"
          },
          {
            "id": "visits",
            "name": "Visits",
            "state": "done",
            "finished": "2026-12-27T07:04:12Z"
          },
          {
            "id": "tiles",
            "name": "Tiles",
            "state": "done",
            "finished": "2026-12-27T07:04:13Z"
          },
          {
            "id": "readers",
            "name": "Readers, links and keys",
            "state": "done",
            "finished": "2026-12-27T07:04:13Z"
          }
        ],
        "ref": "plan.md#s1-shared-parts",
        "started": "2026-12-27T05:26:06Z",
        "finished": "2026-12-27T07:04:13Z",
        "report": "What an issue's board needs too of the work boards' runs stands in src/boards/: types, looks, reviews, dependencies, systems, progress, visits and tiles, with parts, links and reading extended. The five expected documents that stood before are the same to the byte."
      },
      {
        "id": "S2",
        "name": "The data read",
        "state": "done",
        "rows": [
          "data-read"
        ],
        "brief": "An issue's board data checked into a model, with the steps' names, the states' looks and where each address leads",
        "kind": "work",
        "steps": [
          {
            "id": "tables",
            "name": "Steps and states",
            "state": "done",
            "finished": "2026-12-27T07:05:07Z"
          },
          {
            "id": "run",
            "name": "A run read",
            "state": "done",
            "finished": "2026-12-27T07:05:08Z"
          },
          {
            "id": "board",
            "name": "The board read",
            "state": "done",
            "finished": "2026-12-27T07:05:08Z"
          },
          {
            "id": "references",
            "name": "References and keys",
            "state": "done",
            "finished": "2026-12-27T07:04:14Z"
          }
        ],
        "ref": "plan.md#s2-the-data-read",
        "started": "2026-12-27T07:04:13Z",
        "finished": "2026-12-27T07:05:08Z",
        "report": "The data of an issue's board and of a tracking issue's is read and checked into one model, each fault named by its rule and its place, with the steps' names, the states' looks and where each address leads."
      },
      {
        "id": "S3",
        "name": "What is derived",
        "state": "done",
        "rows": [
          "header-and-wip",
          "timeline-tab",
          "tracking-units"
        ],
        "brief": "Where the board stands, the finished steps, the times and a tracking issue's chain",
        "kind": "work",
        "steps": [
          {
            "id": "standing",
            "name": "Where the board stands",
            "state": "done",
            "finished": "2026-12-27T07:05:09Z"
          },
          {
            "id": "history",
            "name": "The finished steps",
            "state": "done",
            "finished": "2026-12-27T07:05:09Z"
          },
          {
            "id": "timeline",
            "name": "The rule of times",
            "state": "done",
            "finished": "2026-12-27T07:05:10Z"
          },
          {
            "id": "chain",
            "name": "The chain",
            "state": "done",
            "finished": "2026-12-27T07:05:10Z"
          }
        ],
        "ref": "plan.md#s3-what-is-derived",
        "started": "2026-12-27T07:05:08Z",
        "finished": "2026-12-27T07:05:10Z",
        "report": "Where the board stands, the finished steps with their visits, each visit's times and a tracking issue's chain of units are derived from the data read, with nothing guessed."
      },
      {
        "id": "S4",
        "name": "The run",
        "state": "done",
        "rows": [
          "header-and-wip",
          "tracking-units"
        ],
        "brief": "The header and the WIP Panel: the StepBar, the step's Tabs, a tracking issue's Cards",
        "kind": "work",
        "steps": [
          {
            "id": "parts",
            "name": "Parts of a run and of a Row",
            "state": "done",
            "finished": "2026-12-27T07:05:58Z"
          },
          {
            "id": "stages",
            "name": "Stages",
            "state": "done",
            "finished": "2026-12-27T07:05:59Z"
          },
          {
            "id": "bodies",
            "name": "What a step holds",
            "state": "done",
            "finished": "2026-12-27T07:05:59Z"
          },
          {
            "id": "panel",
            "name": "The Tabs under the StepBar",
            "state": "done",
            "finished": "2026-12-27T07:05:59Z"
          },
          {
            "id": "legends",
            "name": "The Legends"
          },
          {
            "id": "wip",
            "name": "The WIP Panel and the header",
            "state": "done",
            "finished": "2026-12-27T07:06:00Z"
          }
        ],
        "ref": "plan.md#s4-the-run",
        "started": "2026-12-27T07:05:10Z",
        "finished": "2026-12-27T07:06:00Z",
        "report": "The header and the WIP Panel are drawn: the StepBar, the step the run is at and each finished step in Tabs of their own, the Legends, and a Card for each unit at work on a tracking issue's board."
      },
      {
        "id": "S5",
        "name": "The Tabs",
        "state": "done",
        "rows": [
          "design-tab",
          "timeline-tab"
        ],
        "brief": "The Tab Design, the Tab Timeline with its Tiles, and the inspector",
        "kind": "work",
        "steps": [
          {
            "id": "design",
            "name": "The Tab Design",
            "state": "done",
            "finished": "2026-12-27T07:06:01Z"
          },
          {
            "id": "tiles",
            "name": "The Tiles",
            "state": "done",
            "finished": "2026-12-27T07:06:01Z"
          },
          {
            "id": "timeline",
            "name": "The Tab Timeline",
            "state": "done",
            "finished": "2026-12-27T07:06:01Z"
          },
          {
            "id": "inspector",
            "name": "The inspector",
            "state": "done",
            "finished": "2026-12-27T07:06:02Z"
          }
        ],
        "ref": "plan.md#s5-the-tabs",
        "started": "2026-12-27T07:06:00Z",
        "finished": "2026-12-27T07:06:02Z",
        "report": "The Tabs Design and Timeline are drawn, the Timeline with its KPI Tiles and their Tracers, and the inspector holds an entry for each Row, option and cited section."
      },
      {
        "id": "S6",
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
            "finished": "2026-12-27T07:06:03Z"
          },
          {
            "id": "registry",
            "name": "Registered",
            "state": "done",
            "finished": "2026-12-27T07:06:03Z"
          }
        ],
        "ref": "plan.md#s6-the-kind",
        "started": "2026-12-27T07:06:02Z",
        "finished": "2026-12-27T07:06:03Z",
        "report": "The kind plan-board makes the whole document of a board and stands third in the registry, after the two work boards."
      },
      {
        "id": "S7",
        "name": "The fixture boards",
        "state": "done",
        "rows": [
          "fixture-boards",
          "tests"
        ],
        "brief": "Sixteen fixture boards, their index's entries and their expected documents, read through in the preview",
        "kind": "work",
        "steps": [
          {
            "id": "copies",
            "name": "The four copies",
            "state": "done",
            "finished": "2026-12-27T07:07:03Z"
          },
          {
            "id": "made",
            "name": "The twelve made up",
            "state": "done",
            "finished": "2026-12-27T07:07:03Z"
          },
          {
            "id": "index",
            "name": "The index",
            "state": "done",
            "finished": "2026-12-27T07:07:04Z"
          },
          {
            "id": "expected",
            "name": "The expected documents",
            "state": "done",
            "finished": "2026-12-27T07:07:04Z"
          },
          {
            "id": "reading",
            "name": "Read through",
            "state": "done",
            "finished": "2026-12-27T07:07:05Z"
          },
          {
            "id": "held",
            "name": "Held by the tests",
            "state": "done",
            "finished": "2026-12-27T07:07:05Z"
          }
        ],
        "ref": "plan.md#s7-the-fixture-boards",
        "started": "2026-12-27T07:06:03Z",
        "finished": "2026-12-27T07:07:05Z",
        "report": "Sixteen fixture boards stand in the contract with their index entries and expected documents, each read against the plan, and the tests hold the kind to every one of them."
      },
      {
        "id": "S8",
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
            "finished": "2026-12-27T07:07:06Z"
          },
          {
            "id": "changelog",
            "name": "The CHANGELOG",
            "state": "done",
            "finished": "2026-12-27T07:07:06Z"
          },
          {
            "id": "contract",
            "name": "The contract's README",
            "state": "done",
            "finished": "2026-12-27T07:07:07Z"
          },
          {
            "id": "notes",
            "name": "Notes in the earlier documents",
            "state": "done",
            "finished": "2026-12-27T07:07:07Z"
          }
        ],
        "ref": "plan.md#s8-the-documents",
        "started": "2026-12-27T07:07:05Z",
        "finished": "2026-12-27T07:07:07Z",
        "report": "The README has its section on the issue board, the CHANGELOG its entry, the contract's README the new forms of key, and the records of issues 5, 6, 8 and 9 their dated notes."
      },
      {
        "id": "S9",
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
            "finished": "2026-12-27T07:07:08Z"
          },
          {
            "id": "planted",
            "name": "Each case seen failing once",
            "state": "done",
            "finished": "2026-12-27T07:07:09Z"
          },
          {
            "id": "copies",
            "name": "The copies compared",
            "state": "done",
            "finished": "2026-12-27T07:07:08Z"
          },
          {
            "id": "data",
            "name": "The kind over the repositories' own data",
            "state": "done",
            "finished": "2026-12-27T07:07:08Z"
          },
          {
            "id": "measures",
            "name": "Sizes and times",
            "state": "done",
            "finished": "2026-12-27T07:07:09Z"
          },
          {
            "id": "diff",
            "name": "What must not change",
            "state": "done",
            "finished": "2026-12-27T07:07:10Z"
          },
          {
            "id": "links",
            "name": "Scans and links",
            "state": "done",
            "finished": "2026-12-27T07:07:10Z"
          }
        ],
        "ref": "plan.md#s9-the-checks",
        "started": "2026-12-27T07:07:07Z",
        "finished": "2026-12-27T07:07:10Z",
        "report": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-27T17:49:28Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-26T07:11:02Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-26T07:11:02Z",
          "ended": "2026-12-26T07:50:16Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-26T07:11:02Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "On the new board, how does a reader reach the record of a finished step of the run?",
              "options": [
                "Tabs in the step Panel: the step now first, then one per finished step",
                "A closed Disclosure per finished step, under the step Panel",
                "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
                "A Chip per finished step that opens its record in the inspector"
              ],
              "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
              "asked": "2026-12-26T07:50:16Z",
              "answered": "2026-12-26T18:57:09Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-26T18:57:09Z",
          "ended": "2026-12-26T18:57:33Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-26T18:57:09Z"
          },
          "detail": "Answered: a finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
          "interview": [
            {
              "text": "On the new board, how does a reader reach the record of a finished step of the run?",
              "options": [
                "Tabs in the step Panel: the step now first, then one per finished step",
                "A closed Disclosure per finished step, under the step Panel",
                "An optional action on a step of the StepBar, added to the contract, so the step itself is pressed",
                "A Chip per finished step that opens its record in the inspector"
              ],
              "answer": "A finished step's record is a Tab of the step Panel, after a first Tab for the step now; the contract stays as it is.",
              "asked": "2026-12-26T07:50:16Z",
              "answered": "2026-12-26T18:57:09Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-26T18:57:33Z",
          "ended": "2026-12-27T05:24:14Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-27T05:21:28Z"
          },
          "detail": "The record gives what the change does to the repository and to each later unit, thirteen follow-ups, two of them for the work boards that stand today, and ten known gaps, none of which holds up the build.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-26T18:57:33Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-26T18:57:33Z",
                "finished": "2026-12-27T00:09:31Z",
                "report": "The unit holds against the code as it is now, its scope, seams and tiers unchanged: a finished step's record is reached by Tabs under the StepBar, the contract stays as it is, and what the board draws alike with the work boards moves to the folder any board uses."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-27T00:09:31Z",
                "finished": "2026-12-27T00:32:08Z",
                "report": "The plan is drafted in full: a third kind of board, plan-board, in twenty-three modules, what moves up to the folder any board uses, sixteen fixture boards with their data, nine stages, and the cases of each test file."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-27T00:32:08Z",
                    "finished": "2026-12-27T00:58:59Z",
                    "report": "The plan is accepted: the check held it to the code, to the skill's template and to the data of its sixteen fixture boards, and put right its line citations, the type of a dependency, two rules and one key.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-27T04:50:45Z",
                "reopened": "The template this board is drawn from now says which issues landed together, so the plan is held to it again.",
                "finished": "2026-12-27T05:20:15Z",
                "report": "The plan now says which issues landed together, in a run's landing and beside a unit's pull request, as the board's template has come to, and it is accepted again.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-27T00:58:59Z",
                    "finished": "2026-12-27T04:48:24Z",
                    "report": "The consequences are written: nothing published changes, what moves and what is new in the repository, what each later unit takes from this one, and the follow-ups and known gaps it leaves."
                  }
                ],
                "started": "2026-12-27T05:20:15Z",
                "finished": "2026-12-27T05:21:28Z",
                "report": "The record gives what the change does to the repository and to each later unit, thirteen follow-ups, two of them for the work boards that stand today, and ten known gaps, none of which holds up the build."
              },
              {
                "id": "report",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-27T04:48:24Z",
                    "finished": "2026-12-27T04:50:45Z"
                  }
                ],
                "started": "2026-12-27T05:21:28Z",
                "finished": "2026-12-27T05:24:14Z",
                "report": "The plan is complete, in nine stages, with no question left open."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-27T05:24:14Z",
          "ended": "2026-12-27T05:26:06Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-27T05:24:14Z"
          },
          "detail": "The plan is complete, in nine stages, with no question left open.",
          "branch": "feat/issue-10-js-plan-board-core"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-27T05:26:06Z",
          "ended": "2026-12-27T07:07:11Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T07:07:10Z",
            "note": "S9 reported done; Quality Review next"
          },
          "detail": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
          "stages": [
            {
              "id": "S1",
              "name": "Shared parts",
              "state": "done",
              "rows": [
                "shared-parts"
              ],
              "brief": "The parts of the work boards' runs that an issue's board needs too, moved up to what any board uses, those boards' documents staying the same",
              "kind": "work",
              "steps": [
                {
                  "id": "types",
                  "name": "Types and looks",
                  "state": "done",
                  "finished": "2026-12-27T07:04:10Z"
                },
                {
                  "id": "reviews",
                  "name": "Reviews",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "dependencies",
                  "name": "Dependencies",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "systems",
                  "name": "Systems",
                  "state": "done",
                  "finished": "2026-12-27T07:04:11Z"
                },
                {
                  "id": "progress",
                  "name": "A tracking issue's progress",
                  "state": "done",
                  "finished": "2026-12-27T07:04:12Z"
                },
                {
                  "id": "visits",
                  "name": "Visits",
                  "state": "done",
                  "finished": "2026-12-27T07:04:12Z"
                },
                {
                  "id": "tiles",
                  "name": "Tiles",
                  "state": "done",
                  "finished": "2026-12-27T07:04:13Z"
                },
                {
                  "id": "readers",
                  "name": "Readers, links and keys",
                  "state": "done",
                  "finished": "2026-12-27T07:04:13Z"
                }
              ],
              "ref": "plan.md#s1-shared-parts",
              "started": "2026-12-27T05:26:06Z",
              "finished": "2026-12-27T07:04:13Z",
              "report": "What an issue's board needs too of the work boards' runs stands in src/boards/: types, looks, reviews, dependencies, systems, progress, visits and tiles, with parts, links and reading extended. The five expected documents that stood before are the same to the byte."
            },
            {
              "id": "S2",
              "name": "The data read",
              "state": "done",
              "rows": [
                "data-read"
              ],
              "brief": "An issue's board data checked into a model, with the steps' names, the states' looks and where each address leads",
              "kind": "work",
              "steps": [
                {
                  "id": "tables",
                  "name": "Steps and states",
                  "state": "done",
                  "finished": "2026-12-27T07:05:07Z"
                },
                {
                  "id": "run",
                  "name": "A run read",
                  "state": "done",
                  "finished": "2026-12-27T07:05:08Z"
                },
                {
                  "id": "board",
                  "name": "The board read",
                  "state": "done",
                  "finished": "2026-12-27T07:05:08Z"
                },
                {
                  "id": "references",
                  "name": "References and keys",
                  "state": "done",
                  "finished": "2026-12-27T07:04:14Z"
                }
              ],
              "ref": "plan.md#s2-the-data-read",
              "started": "2026-12-27T07:04:13Z",
              "finished": "2026-12-27T07:05:08Z",
              "report": "The data of an issue's board and of a tracking issue's is read and checked into one model, each fault named by its rule and its place, with the steps' names, the states' looks and where each address leads."
            },
            {
              "id": "S3",
              "name": "What is derived",
              "state": "done",
              "rows": [
                "header-and-wip",
                "timeline-tab",
                "tracking-units"
              ],
              "brief": "Where the board stands, the finished steps, the times and a tracking issue's chain",
              "kind": "work",
              "steps": [
                {
                  "id": "standing",
                  "name": "Where the board stands",
                  "state": "done",
                  "finished": "2026-12-27T07:05:09Z"
                },
                {
                  "id": "history",
                  "name": "The finished steps",
                  "state": "done",
                  "finished": "2026-12-27T07:05:09Z"
                },
                {
                  "id": "timeline",
                  "name": "The rule of times",
                  "state": "done",
                  "finished": "2026-12-27T07:05:10Z"
                },
                {
                  "id": "chain",
                  "name": "The chain",
                  "state": "done",
                  "finished": "2026-12-27T07:05:10Z"
                }
              ],
              "ref": "plan.md#s3-what-is-derived",
              "started": "2026-12-27T07:05:08Z",
              "finished": "2026-12-27T07:05:10Z",
              "report": "Where the board stands, the finished steps with their visits, each visit's times and a tracking issue's chain of units are derived from the data read, with nothing guessed."
            },
            {
              "id": "S4",
              "name": "The run",
              "state": "done",
              "rows": [
                "header-and-wip",
                "tracking-units"
              ],
              "brief": "The header and the WIP Panel: the StepBar, the step's Tabs, a tracking issue's Cards",
              "kind": "work",
              "steps": [
                {
                  "id": "parts",
                  "name": "Parts of a run and of a Row",
                  "state": "done",
                  "finished": "2026-12-27T07:05:58Z"
                },
                {
                  "id": "stages",
                  "name": "Stages",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "bodies",
                  "name": "What a step holds",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "panel",
                  "name": "The Tabs under the StepBar",
                  "state": "done",
                  "finished": "2026-12-27T07:05:59Z"
                },
                {
                  "id": "legends",
                  "name": "The Legends"
                },
                {
                  "id": "wip",
                  "name": "The WIP Panel and the header",
                  "state": "done",
                  "finished": "2026-12-27T07:06:00Z"
                }
              ],
              "ref": "plan.md#s4-the-run",
              "started": "2026-12-27T07:05:10Z",
              "finished": "2026-12-27T07:06:00Z",
              "report": "The header and the WIP Panel are drawn: the StepBar, the step the run is at and each finished step in Tabs of their own, the Legends, and a Card for each unit at work on a tracking issue's board."
            },
            {
              "id": "S5",
              "name": "The Tabs",
              "state": "done",
              "rows": [
                "design-tab",
                "timeline-tab"
              ],
              "brief": "The Tab Design, the Tab Timeline with its Tiles, and the inspector",
              "kind": "work",
              "steps": [
                {
                  "id": "design",
                  "name": "The Tab Design",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "tiles",
                  "name": "The Tiles",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "timeline",
                  "name": "The Tab Timeline",
                  "state": "done",
                  "finished": "2026-12-27T07:06:01Z"
                },
                {
                  "id": "inspector",
                  "name": "The inspector",
                  "state": "done",
                  "finished": "2026-12-27T07:06:02Z"
                }
              ],
              "ref": "plan.md#s5-the-tabs",
              "started": "2026-12-27T07:06:00Z",
              "finished": "2026-12-27T07:06:02Z",
              "report": "The Tabs Design and Timeline are drawn, the Timeline with its KPI Tiles and their Tracers, and the inspector holds an entry for each Row, option and cited section."
            },
            {
              "id": "S6",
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
                  "finished": "2026-12-27T07:06:03Z"
                },
                {
                  "id": "registry",
                  "name": "Registered",
                  "state": "done",
                  "finished": "2026-12-27T07:06:03Z"
                }
              ],
              "ref": "plan.md#s6-the-kind",
              "started": "2026-12-27T07:06:02Z",
              "finished": "2026-12-27T07:06:03Z",
              "report": "The kind plan-board makes the whole document of a board and stands third in the registry, after the two work boards."
            },
            {
              "id": "S7",
              "name": "The fixture boards",
              "state": "done",
              "rows": [
                "fixture-boards",
                "tests"
              ],
              "brief": "Sixteen fixture boards, their index's entries and their expected documents, read through in the preview",
              "kind": "work",
              "steps": [
                {
                  "id": "copies",
                  "name": "The four copies",
                  "state": "done",
                  "finished": "2026-12-27T07:07:03Z"
                },
                {
                  "id": "made",
                  "name": "The twelve made up",
                  "state": "done",
                  "finished": "2026-12-27T07:07:03Z"
                },
                {
                  "id": "index",
                  "name": "The index",
                  "state": "done",
                  "finished": "2026-12-27T07:07:04Z"
                },
                {
                  "id": "expected",
                  "name": "The expected documents",
                  "state": "done",
                  "finished": "2026-12-27T07:07:04Z"
                },
                {
                  "id": "reading",
                  "name": "Read through",
                  "state": "done",
                  "finished": "2026-12-27T07:07:05Z"
                },
                {
                  "id": "held",
                  "name": "Held by the tests",
                  "state": "done",
                  "finished": "2026-12-27T07:07:05Z"
                }
              ],
              "ref": "plan.md#s7-the-fixture-boards",
              "started": "2026-12-27T07:06:03Z",
              "finished": "2026-12-27T07:07:05Z",
              "report": "Sixteen fixture boards stand in the contract with their index entries and expected documents, each read against the plan, and the tests hold the kind to every one of them."
            },
            {
              "id": "S8",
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
                  "finished": "2026-12-27T07:07:06Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-27T07:07:06Z"
                },
                {
                  "id": "contract",
                  "name": "The contract's README",
                  "state": "done",
                  "finished": "2026-12-27T07:07:07Z"
                },
                {
                  "id": "notes",
                  "name": "Notes in the earlier documents",
                  "state": "done",
                  "finished": "2026-12-27T07:07:07Z"
                }
              ],
              "ref": "plan.md#s8-the-documents",
              "started": "2026-12-27T07:07:05Z",
              "finished": "2026-12-27T07:07:07Z",
              "report": "The README has its section on the issue board, the CHANGELOG its entry, the contract's README the new forms of key, and the records of issues 5, 6, 8 and 9 their dated notes."
            },
            {
              "id": "S9",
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
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-27T07:07:09Z"
                },
                {
                  "id": "copies",
                  "name": "The copies compared",
                  "state": "done",
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "data",
                  "name": "The kind over the repositories' own data",
                  "state": "done",
                  "finished": "2026-12-27T07:07:08Z"
                },
                {
                  "id": "measures",
                  "name": "Sizes and times",
                  "state": "done",
                  "finished": "2026-12-27T07:07:09Z"
                },
                {
                  "id": "diff",
                  "name": "What must not change",
                  "state": "done",
                  "finished": "2026-12-27T07:07:10Z"
                },
                {
                  "id": "links",
                  "name": "Scans and links",
                  "state": "done",
                  "finished": "2026-12-27T07:07:10Z"
                }
              ],
              "ref": "plan.md#s9-the-checks",
              "started": "2026-12-27T07:07:07Z",
              "finished": "2026-12-27T07:07:10Z",
              "report": "The change holds: 1,200 tests, 1,199 passing and one skipped, which only Windows runs, and a clean type check. All 266 new cases were seen failing once. The five expected documents that stood before are the same to the byte, and the kind makes a valid document of all seven boards of this repository and of the four copied from. The case of damaged data takes about 29 seconds, near the plan's bound of 30.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-27T07:07:11Z",
          "ended": "2026-12-27T07:27:43Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T07:07:11Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T07:27:43Z",
              "findings": {
                "test": 12,
                "code": 5
              },
              "severity": {
                "minor": 0,
                "other": 17
              },
              "route": "remediation",
              "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
            }
          ]
        },
        {
          "since": "2026-12-27T07:36:20Z",
          "ended": "2026-12-27T08:02:46Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T07:36:20Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T08:02:46Z",
              "findings": {
                "test": 14,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "remediation",
              "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
            }
          ]
        },
        {
          "since": "2026-12-27T08:48:00Z",
          "ended": "2026-12-27T09:06:14Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T08:48:00Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T09:06:14Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 9
              },
              "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list."
            }
          ]
        },
        {
          "since": "2026-12-27T14:43:30Z",
          "ended": "2026-12-27T14:46:28Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T14:43:30Z",
            "note": "Quality Review 4: running"
          },
          "detail": "Quality Review 4 running.",
          "qa": [
            {
              "pass": 4,
              "verdict": "approved",
              "date": "2026-12-27",
              "at": "2026-12-27T14:46:28Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "note": "A short review of the changes made for Quality Review 3 alone. Approved: every rule that review asked for is asserted, each assertion fails when its rule is broken, and the count in the as-built record is right. One minor finding, in the tests of the design, fixed in place at 8dff0e3: the last changes had moved the check that a Row left as it is keeps the link to its options onto a Row with no verdict, and the Row left as it is has that check again. The full suite then ran on that commit: of 1,234 tests 1,233 pass, and one is skipped."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-27T07:27:43Z",
          "ended": "2026-12-27T07:36:20Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T07:35:34Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "A board that is over no longer says it waits; a fix that waits reads as under way; a visit cut short stays on the Timeline; a review with no verdict keeps one number; the last review is the one with the highest number. Nineteen cases were added, and no expected document changed.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "started": "2026-12-27T07:28:11Z",
                "finished": "2026-12-27T07:35:34Z",
                "report": "A board that is over no longer says it waits; a fix that waits reads as under way; a visit cut short stays on the Timeline; a review with no verdict keeps one number; the last review is the one with the highest number. Nineteen cases were added, and no expected document changed."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-27T07:35:34Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T07:27:43Z",
              "findings": {
                "test": 12,
                "code": 5
              },
              "severity": {
                "minor": 0,
                "other": 17
              },
              "route": "remediation",
              "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
            }
          ]
        },
        {
          "since": "2026-12-27T08:02:46Z",
          "ended": "2026-12-27T08:48:00Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T08:47:55Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The fourteen rules have their cases, and a search of the other modules added thirteen more. No case showed the code going against the plan, so no source changed; no expected document changed.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "started": "2026-12-27T08:02:50Z",
                "finished": "2026-12-27T08:47:55Z",
                "report": "The fourteen rules have their cases, and a search of the other modules added thirteen more. No case showed the code going against the plan, so no source changed; no expected document changed."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-27T08:47:55Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T08:02:46Z",
              "findings": {
                "test": 14,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 14
              },
              "route": "remediation",
              "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
            }
          ]
        },
        {
          "since": "2026-12-27T09:06:14Z",
          "ended": "2026-12-27T09:06:50Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-27T09:06:14Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "The code has no finding. Eight more test cases and one corrected count in the as-built record are asked for.",
          "remediation": {
            "pass": 3
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T09:06:14Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 9
              },
              "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The third and last Quality Review asks for eight more test cases and one corrected count; the code has no finding. How does #10 go on?",
              "options": [
                "Add the cases, correct the count, run the tests and go on with no further review",
                "Correct the count and go on; the cases go to an issue of their own",
                "Add the cases and hold a fourth review"
              ],
              "answer": "The eight groups of cases are added and the count in the as-built record is corrected; a short Quality Review 4 then reads those changes only.",
              "asked": "2026-12-27T09:06:50Z",
              "answered": "2026-12-27T14:39:33Z"
            }
          ]
        },
        {
          "since": "2026-12-27T14:39:33Z",
          "ended": "2026-12-27T14:43:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-27T14:43:22Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The eight groups are asserted in cases already there, so no count of tests moved. None showed the code going against the plan, so no source changed. The as-built record states the right count.",
          "remediation": {
            "pass": 3,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "started": "2026-12-27T14:39:40Z",
                "finished": "2026-12-27T14:43:22Z",
                "report": "The eight groups are asserted in cases already there, so no count of tests moved. None showed the code going against the plan, so no source changed. The as-built record states the right count."
              },
              {
                "id": "review",
                "name": "Quality Review 4",
                "state": "current",
                "started": "2026-12-27T14:43:22Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-27",
              "at": "2026-12-27T09:06:14Z",
              "findings": {
                "test": 8,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 9
              },
              "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list.",
              "route": "remediation"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-27T14:46:28Z",
          "ended": "2026-12-27T17:40:15Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-27T17:38:20Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-27T14:46:50Z",
                "finished": "2026-12-27T15:04:52Z",
                "report": "The review found descriptions that name only one of a function's results, and numbers with no comment. They are being corrected; no code changes."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-27T15:04:52Z",
                "finished": "2026-12-27T15:31:19Z",
                "report": "The descriptions in the code now name every case they cover; no code changed. The plan's documents are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-27T15:31:19Z",
                "finished": "2026-12-27T17:18:25Z",
                "report": "The build's record holds 17 departures from the plan, all nine assumptions held, and every open point is a follow-up or a known gap. The README and the changelog are being checked against the build."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-27T17:18:25Z",
                "finished": "2026-12-27T17:20:01Z",
                "report": "The README and the changelog agree with the build and needed no further edit; the README's example runs as written."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-27T17:21:11Z",
                "finished": "2026-12-27T17:35:13Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-27T17:35:13Z",
                "finished": "2026-12-27T17:38:20Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-27T17:40:15Z",
          "ended": "2026-12-27T17:41:01Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-27T17:40:15Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-27T17:41:01Z",
          "ended": "2026-12-27T17:49:28Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-27T17:45:22Z"
          },
          "detail": "Landed in PR #56."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T07:27:43Z",
        "findings": {
          "test": 12,
          "code": 5
        },
        "severity": {
          "minor": 0,
          "other": 17
        },
        "route": "remediation",
        "note": "Of 1,200 tests 1,199 pass, and one is skipped, which only Windows runs. The right tests stand in the right sets. Changes requested, with five findings in the code and twelve in the tests. The header and the WIP Panel, three in the code: a landed board whose last step was a halt still says it waits, on a tracking board too; a fix that waits after an escalation reads as fixed; and two step bodies take the last review listed, not the one with the highest number. Four in its tests: the last permitted review while it runs, a review with no route, step bodies with values left out, and the look of an accepted result. The timeline, two in the code: a visit is left out where a new wait begins as an earlier one ends, and a review with no verdict gets two numbers. Six in its tests, each a rule of the times: a break that stops a bound, the first commits as a start, the merge as an end, a start after a wait, a review's end, and the review number of a running fix. The design, one in its tests: a tracking Row with no unit. A tracking board's units, one in their tests: a roadmap's own wording."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T08:02:46Z",
        "findings": {
          "test": 14,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 14
        },
        "route": "remediation",
        "note": "All seventeen findings of Quality Review 1 are closed, and the code has none left. Fourteen rules hold with no test that asserts them; no output is wrong. The timeline, five: an approximate end across a break, the names of recorded fixes, a visit with one of its two days, a step outside the run's line, and two ties. The data read, four: figures missing their other half, the lowest references, two faulty references, and an empty list at the deepest level. The header and the WIP Panel, three: a landed board's branch, a line's target branch, and two blockers not on the board. The design, one: a built Row's summary beside its statements. A tracking board's units, one: a chain of no units."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-27",
        "at": "2026-12-27T09:06:14Z",
        "findings": {
          "test": 8,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 9
        },
        "note": "All fourteen findings of Quality Review 2 are closed, no output is wrong, and the source has no finding. Changes requested, with eight findings in the tests and one in the as-built record, counted here as code. Eight rules hold with no case that asserts them. The header and the WIP Panel, six: a merge that is no commit hash; an earlier fix with an unknown route or no record; a visit to Branch with no branch; three limits of the step bodies; a landed unit's Card, a unit's stage and a fix's round; and a step named like a built-in. The timeline, one: a recorded fix named by the review its visit holds. The design, one: a partial option beside an accepted one. The record, one: it gives 34 as the cases beyond the plan's list. Those are the cases the two rounds of fixes added; the kind's component files hold 69 more than the plan's tables list.",
        "route": "remediation"
      },
      {
        "pass": 4,
        "verdict": "approved",
        "date": "2026-12-27",
        "at": "2026-12-27T14:46:28Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "note": "A short review of the changes made for Quality Review 3 alone. Approved: every rule that review asked for is asserted, each assertion fails when its rule is broken, and the count in the as-built record is right. One minor finding, in the tests of the design, fixed in place at 8dff0e3: the last changes had moved the check that a Row left as it is keeps the link to its options onto a Row with no verdict, and the Row left as it is has that check again. The full suite then ran on that commit: of 1,234 tests 1,233 pass, and one is skipped."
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
        "since": "2026-12-26T07:50:16Z",
        "ended": "2026-12-26T18:57:09Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-27T09:06:50Z",
        "ended": "2026-12-27T14:39:33Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "The third and last Quality Review asks for eight more test cases and one corrected count; the code has no finding. How does #10 go on?",
        "options": [
          "Add the cases, correct the count, run the tests and go on with no further review",
          "Correct the count and go on; the cases go to an issue of their own",
          "Add the cases and hold a fourth review"
        ],
        "answer": "The eight groups of cases are added and the count in the as-built record is corrected; a short Quality Review 4 then reads those changes only.",
        "asked": "2026-12-27T09:06:50Z",
        "answered": "2026-12-27T14:39:33Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-27T14:46:50Z",
          "finished": "2026-12-27T15:04:52Z",
          "report": "The review found descriptions that name only one of a function's results, and numbers with no comment. They are being corrected; no code changes."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-27T15:04:52Z",
          "finished": "2026-12-27T15:31:19Z",
          "report": "The descriptions in the code now name every case they cover; no code changed. The plan's documents are being brought in line with what was built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-27T15:31:19Z",
          "finished": "2026-12-27T17:18:25Z",
          "report": "The build's record holds 17 departures from the plan, all nine assumptions held, and every open point is a follow-up or a known gap. The README and the changelog are being checked against the build."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-27T17:18:25Z",
          "finished": "2026-12-27T17:20:01Z",
          "report": "The README and the changelog agree with the build and needed no further edit; the README's example runs as written."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-27T17:21:11Z",
          "finished": "2026-12-27T17:35:13Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-27T17:35:13Z",
          "finished": "2026-12-27T17:38:20Z"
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
      "note": "unit 7's gaps, from the design's current state, its account of the skill and its decomposition, and what the landings of #8 and #9 leave this unit"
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
      "date": "2026-12-27",
      "ref": "plan.md",
      "note": "nine stages, from the shared parts to the checks; the interview settled how a finished step's record is reached, the plan adds twelve made-up fixture boards to the skill's four, and consequences.md says what the change leaves for the later units"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-27",
      "ref": "PR #56",
      "note": "merged as 2b0dec3"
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
      "label": "Halted at the interview: waiting on you (an answer on how a reader reaches a finished step's record)"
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
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit holds against the code as it is now, its scope, seams and tiers unchanged: a finished step's record is reached by Tabs under the StepBar, the contract stays as it is, and what the board draws alike with the work boards moves to the folder any board uses."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full: a third kind of board, plan-board, in twenty-three modules, what moves up to the folder any board uses, sixteen fixture boards with their data, nine stages, and the cases of each test file."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan is accepted: the check held it to the code, to the skill's template and to the data of its sixteen fixture boards, and put right its line citations, the type of a dependency, two rules and one key."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are written: nothing published changes, what moves and what is new in the repository, what each later unit takes from this one, and the follow-ups and known gaps it leaves."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 2 · report: done"
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 2 · check/accept: accepted — The plan now says which issues landed together, in a run's landing and beside a unit's pull request, as the board's template has come to, and it is accepted again."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan stage: report, round 2 · write consequences: done — The record gives what the change does to the repository and to each later unit, thirteen follow-ups, two of them for the work boards that stand today, and ten known gaps, none of which holds up the build."
    },
    {
      "date": "2026-12-27",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Branch `feat/issue-10-js-plan-board-core` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S1 done; S2 current: The data read"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S2 done; S3 current: What is derived"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S3 done; S4 current: The run"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S4 done; S5 current: The Tabs"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S5 done; S6 current: The kind"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S6 done; S7 current: The fixture boards"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S7 done; S8 current: The documents"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "S8 done; S9 current: The checks"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Implementation done (9 stages); Quality Review next"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 1: changes requested, 17 findings (17 other; 12 test, 5 code)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: Fixes current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction: 1 stage done; Quality Review 2 current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 2: changes requested, 14 findings (14 other; 14 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 3: changes requested, 9 findings (9 other; 8 test, 1 code)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Halted at Correction: waiting on you (whether the last eight test cases are added before #10 goes on to its documents and its landing)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 3: Fixes current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; Quality Review 4 current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 4: running"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Quality Review 4: approved, 1 finding (1 minor; 1 test)"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: 4 of 6 stages done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-27",
      "column": "built",
      "label": "Landed in PR #56, merge 2b0dec3",
      "ref": "PR #56"
    }
  ],
  "rows": [
    {
      "id": "data-read",
      "group": "Code",
      "name": "An issue's and a tracking issue's `plan.json` read and checked",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing in the package reads `plan.json`. Its form, `plan-board/1`, is stated by the skill alone and gains fields with most changes to the skill; one form serves an issue's board and a tracking board, and the contract holds no schema of it.",
        "evidence": [
          "`../architecture.md` §2.1 — `plan.json` carries the schema `plan-board/1` (`templates/work/plan.json:3`)",
          "the skill's `templates/work/plan.json`, read 2026-12-26 — 541 lines, one shape for both boards, told apart by its `kind`",
          "`dashboards-js/src/boards/` at 2447dda — the folders `work-board/`, `org-work-board/` and `runs/`, and none for this kind",
          "`../8-js-work-board/consequences.md` §4 — a kind checks every value before a constructor sees it and throws for no JSON value",
          "`../architecture.md` §12 — the data's shape is the skill's and changes with it"
        ],
        "source": "`../architecture.md` §2.1, §8.1, §12; `../8-js-work-board/consequences.md` §4",
        "link": "../architecture.md#21-the-dashboards-today"
      },
      "options": [
        {
          "id": "one-kind-both-boards",
          "name": "One kind for `plan-board/1` that reads an issue's and a tracking issue's data alike, into a checked model of its own",
          "verdict": "accepted",
          "why": "Both boards share one form of data. The kind reads what it knows, passes over what it does not, and reports data it cannot read as a problem in place of drawing it wrongly.",
          "source": "`../architecture.md` §6.2, §11, §12",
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
        },
        {
          "id": "faulty-mirror-alone",
          "name": "A fault in the copy of a unit's run kept on that unit, the other units still drawn",
          "verdict": "declined",
          "why": "A fault in one repository's data refuses the org work board, and a unit's copy is held to the same rule.",
          "summary": "Named by the plan as what the reading would become if one faulty copy should leave the rest of the board standing.",
          "source": "plan.md, Assumptions, A3",
          "link": "plan.md#assumptions",
          "wins": "If a tracking board with one faulty copy should still show its other units."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One kind, `plan-board`, reads the data of an issue's board, a tracking issue's and a roadmap's alike.",
            "ref": "plan.md#the-kind",
            "excerpt": {
              "ref": "plan.md#the-kind",
              "heading": "The kind",
              "paragraph": "`src/boards/plan-board/kind.js` exports the frozen `planBoard`: `id` `\"plan-board\"`, `schemas` `[\"plan-board/1\"]`, `makeTree(documents)`. `makeTree` reads the first document (`readFirst(documents, readPlanBoard)`), returns the failure as it is, else derives once and draws:",
              "hash": "8a7e203b2bea"
            }
          },
          {
            "text": "A field is required only where the board needs it to say which issue, Row, option, system, question or review it speaks of.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model: every field `readonly`, every list `readonly T[]`, an optional field `?:`. In short (shared types from `../types.js`, `Moment` from `../reading.js`; `Pairs<T>` stands for `readonly (readonly [string, T])[]`; the typedefs are written out in File-by-file changes):",
              "hash": "28aa5ba17b17"
            }
          },
          {
            "text": "A value the kind reads and cannot use is a fault, named by its rule and its place.",
            "ref": "plan.md#errors-and-logging",
            "excerpt": {
              "ref": "plan.md#errors-and-logging",
              "heading": "Errors and logging",
              "paragraph": "A fault of the data is a `failure` with rule problems, each with its rule, its place and a message that says what was received; nothing of the kind's code throws for any JSON value. · The rules are those the repository work board gives: `data-document`, `field-required`, `field-type`, `field-form`, `entry-once` and `tree-depth`. None is added. · A constructor throws a `TypeError` for a field that breaks its form; every value of the data is checked before it reaches one, so such a throw is a defect of the kind, which the nonfunctional cases on damaged data hold off. · An address or a key that …",
              "hash": "a2f8cd600c04"
            }
          },
          {
            "text": "A fault in the copy of one unit's run refuses the whole tracking board.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model: every field `readonly`, every list `readonly T[]`, an optional field `?:`. In short (shared types from `../types.js`, `Moment` from `../reading.js`; `Pairs<T>` stands for `readonly (readonly [string, T])[]`; the typedefs are written out in File-by-file changes):",
              "hash": "28aa5ba17b17"
            }
          },
          {
            "text": "A field the kind does not draw is read past, whatever it holds.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model: every field `readonly`, every list `readonly T[]`, an optional field `?:`. In short (shared types from `../types.js`, `Moment` from `../reading.js`; `Pairs<T>` stands for `readonly (readonly [string, T])[]`; the typedefs are written out in File-by-file changes):",
              "hash": "28aa5ba17b17"
            }
          },
          {
            "text": "The older forms of the data are read as the skill's template reads them.",
            "ref": "plan.md#the-data-read",
            "excerpt": {
              "ref": "plan.md#the-data-read",
              "heading": "The data read",
              "paragraph": "`types.js` holds the model: every field `readonly`, every list `readonly T[]`, an optional field `?:`. In short (shared types from `../types.js`, `Moment` from `../reading.js`; `Pairs<T>` stands for `readonly (readonly [string, T])[]`; the typedefs are written out in File-by-file changes):",
              "hash": "28aa5ba17b17"
            }
          }
        ],
        "defense": "One system, behind one function. No schema states the form of the data, so the reading does, and it takes the older forms that stand in repositories today. Every value is checked before a constructor sees it, so a fault comes back by its rule and its place and nothing throws.",
        "steps": [
          {
            "id": "S2.tables",
            "what": "Write the model's types, the steps' names and the tables of the states' looks.",
            "files": [
              "dashboards-js/src/boards/plan-board/types.js",
              "dashboards-js/src/boards/plan-board/steps.js",
              "dashboards-js/src/boards/plan-board/states.js"
            ],
            "check": "`steps.test.js` and `states.test.js` pass",
            "link": "plan.md#s2-the-data-read"
          },
          {
            "id": "S2.run",
            "what": "Read a run by one table of fields, for the board's own and for the copy a unit holds.",
            "files": [
              "dashboards-js/src/boards/plan-board/read-run.js"
            ],
            "check": "`read-run.test.js` passes",
            "link": "plan.md#s2-the-data-read"
          },
          {
            "id": "S2.board",
            "what": "Read the whole data file into a frozen model, or give every problem in the order of the document.",
            "files": [
              "dashboards-js/src/boards/plan-board/read.js"
            ],
            "check": "`read.test.js` passes",
            "link": "plan.md#s2-the-data-read"
          },
          {
            "id": "S2.references",
            "what": "Say where an address of the data leads, and make the selection keys.",
            "files": [
              "dashboards-js/src/boards/plan-board/references.js"
            ],
            "check": "`references.test.js` passes",
            "link": "plan.md#s2-the-data-read"
          }
        ],
        "tests": [
          "component — `plan-board/read.test.js` and `read-run.test.js`: each field given, left out and of another type or form, by its rule and its place",
          "component — `plan-board/references.test.js`, `steps.test.js` and `states.test.js`",
          "gating — `plan-board/kind.test.js`: what is refused, by rule and place",
          "nonfunctional — `plan-board/kind.test.js`: an issue board and a tracking board damaged at each place of their data"
        ],
        "risks": [
          "One value of another form refuses the whole board; the problem names its place (A2, A3).",
          "The forms come from the template's readers, the skill's check and eleven data files, not from a stated schema (A2)."
        ],
        "source": "plan.md, The data read and Errors and logging",
        "link": "plan.md#the-data-read"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "`plan-board` read all three with one reader, and a run by one table of fields, for the board's own and for the copy a unit holds. The modules offer each other a few helpers more than planned.",
            "ref": "final-implementation.md#d1-names-the-modules-give-one-another",
            "excerpt": {
              "ref": "final-implementation.md#d1-names-the-modules-give-one-another",
              "heading": "D1. Names the modules give one another",
              "paragraph": "Plan: File-by-file changes, the exports and the imports of each module, by which a module \"may export a further name to its neighbours where the build needs it\" and the order the imports give \"holds no circle\". · Built: every name the plan gives, and twenty more in eight modules, none of which the package's entry point exports:",
              "hash": "a10095ce240d"
            }
          },
          {
            "state": "as-planned",
            "text": "A Row, an option, a system, a question and a review must each hold what names it; most other fields may be left out."
          },
          {
            "state": "amended",
            "text": "Each fault gave its rule and its place, a JSON Pointer. The build settled three cases the plan left open: a slug that makes no folder, one count of a pair without the other, and substages one level too deep.",
            "ref": "final-implementation.md#d4-what-some-data-makes",
            "excerpt": {
              "ref": "final-implementation.md#d4-what-some-data-makes",
              "heading": "D4. What some data makes",
              "paragraph": "Plan: The data read, Where the board stands, The header, The WIP Panel, Finished steps, and a step read back from the history, The KPI Tiles and The inspector, which do not say what the data of this table makes. · Built, and why:",
              "hash": "8485bdc2fc5e"
            }
          },
          {
            "state": "as-planned",
            "text": "A fault in the copy of a unit's run failed the whole board, at its place in that unit's Row."
          },
          {
            "state": "as-planned",
            "text": "What the kind does not draw was read past: a value of any type there gave no fault."
          },
          {
            "state": "as-planned",
            "text": "The older forms were read, and one of the made-up fixture boards is written in them."
          }
        ],
        "changes": [
          {
            "what": "`read-run.js` exports `readTrail` and `readMilestones`; `states.js` exports `researchState`, `isAnswered` and `isReturned`; `references.js` exports `isCommit`.",
            "why": "Each is one rule of the plan that several modules apply.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          },
          {
            "what": "A slug that makes no folder is a `field-form` fault at `/slug` where the data gives no folder.",
            "why": "The plan names the fault for `folder` alone, and a slug such as `../x` would make a footer that names no file of the repository.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          },
          {
            "what": "A pair of counts stands whole or not at all.",
            "why": "The model gives both counts as required, and the plan does not say what one alone means.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          },
          {
            "what": "A list of substages one level too deep is a `tree-depth` fault only where it holds an entry.",
            "why": "An empty list there nests nothing.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          },
          {
            "what": "A review's date is a `Moment`, not a string.",
            "why": "Every other date of a run is one.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d3-types-that-differ-from-the-plans"
          },
          {
            "what": "Two of the kind's functions compare a repository's name with the board's own themselves: the reader of a reference to an issue, and `referenceOf`.",
            "why": "Such a reference is one text that holds the repository and the number, and each of the two takes it apart. The plan has the kind compare none itself.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d17-where-a-repositorys-name-is-compared"
          },
          {
            "what": "A day with no time, among the moments that tell when a step read back ended, counts from the start of its day.",
            "why": "A time of that day is then the later one. The plan does not say.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          }
        ]
      }
    },
    {
      "id": "header-and-wip",
      "group": "Code",
      "name": "The header and the WIP Panel",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "An issue's board says where its run is only in its template's markup. The header, the StepBar and the Panel of the step at work are written as HTML straight from the data, and nothing in the package makes them.",
        "evidence": [
          "`../architecture.md` §2.1 — each template holds its renderer as inline script that builds markup straight from the data",
          "the skill's `templates/work/dashboard.html`, read 2026-12-26, `:2942` and `:3021` — `renderHeader` and `renderWip`, in a file of 5,664 lines",
          "`dashboards-js/src/boards/names.js:15` at 2447dda — the names of the steps are shared already, the steps of a tracking issue among them",
          "`dashboards-js/src/elements/elements.js` at 2447dda — the constructors of a Panel, a StepBar and a Disclosure are there"
        ],
        "source": "`../architecture.md` §2.1, §8.1, §11",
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
          "id": "finished-step-disclosure",
          "name": "A closed Disclosure per finished step, under the step Panel",
          "verdict": "declined",
          "why": "The interview's answer gives each finished step a Tab of its own; a Disclosure holds one visit inside that Tab.",
          "summary": "Weighed at the interview, on how a reader reaches a finished step's record.",
          "source": "plan.md, Requirements and The Tabs under the StepBar",
          "link": "plan.md#the-tabs-under-the-stepbar"
        },
        {
          "id": "step-pressed",
          "name": "A press on a step of the StepBar that opens its record",
          "verdict": "declined",
          "why": "A step of the contract carries a key, a text and a status alone, and this change uses the contract as it stands.",
          "summary": "Weighed at the interview; it is left as a follow-up that begins in the contract.",
          "source": "plan.md, Non-goals; `consequences.md` §6",
          "link": "plan.md#non-goals",
          "wins": "Once a step of the contract can carry an action."
        },
        {
          "id": "finished-step-chip",
          "name": "A Chip per finished step that opens its record in the inspector",
          "verdict": "declined",
          "why": "The interview's answer keeps the record in the step Panel; the inspector holds the entries of Rows, options and sections.",
          "summary": "Weighed at the interview, on how a reader reaches a finished step's record.",
          "source": "plan.md, Requirements and The inspector",
          "link": "plan.md#requirements"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The WIP Panel is the last element of the header, above the Tabs.",
            "ref": "plan.md#the-header",
            "excerpt": {
              "ref": "plan.md#the-header",
              "heading": "The header",
              "paragraph": "`header.js`, `headerOf(board)`: what the board is of, then the WIP Panel. In the template the Panel stands between the header and the Tabs (`templates/work/dashboard.html:1571-1596`), so it is the last element of the document's `header`, above the Tabs.",
              "hash": "8817dbb56c61"
            }
          },
          {
            "text": "Under the StepBar the step Panel is a set of Tabs, the step the run is at first and then one Tab per finished step.",
            "ref": "plan.md#the-tabs-under-the-stepbar",
            "excerpt": {
              "ref": "plan.md#the-tabs-under-the-stepbar",
              "heading": "The Tabs under the StepBar",
              "paragraph": "`step-panel.js`, `stepTabs(scope)` → the Group `<base>/steps`, whose children are Tabs alone. It is a set of Tabs even where the first stands alone, so that every key, and what is open, stays when the first step finishes. A run that was cancelled has neither a StepBar nor Tabs. A board not started has its StepBar, every step of it to come, and no Tabs: the note of The WIP Panel says what it waits for.",
              "hash": "016d6d5eee41"
            }
          },
          {
            "text": "A finished step's visits are Disclosures, the latest open.",
            "ref": "plan.md#the-tabs-under-the-stepbar",
            "excerpt": {
              "ref": "plan.md#the-tabs-under-the-stepbar",
              "heading": "The Tabs under the StepBar",
              "paragraph": "`step-panel.js`, `stepTabs(scope)` → the Group `<base>/steps`, whose children are Tabs alone. It is a set of Tabs even where the first stands alone, so that every key, and what is open, stays when the first step finishes. A run that was cancelled has neither a StepBar nor Tabs. A board not started has its StepBar, every step of it to come, and no Tabs: the note of The WIP Panel says what it waits for.",
              "hash": "016d6d5eee41"
            }
          },
          {
            "text": "A step with no visit recorded is told from what else the board holds, and its Tab says so.",
            "ref": "plan.md#finished-steps-and-a-step-read-back-from-the-history",
            "excerpt": {
              "ref": "plan.md#finished-steps-and-a-step-read-back-from-the-history",
              "heading": "Finished steps, and a step read back from the history",
              "paragraph": "`history.js`, `finishedOf(scope)` → `readonly Finished[]`, `{ step, visits: readonly Visited[] }` or `{ step, recorded: Recon }`, a `Visited` a visit with its `identity`, `name`, `account`, `end`, `verdict?`. `identitiesOf(visits)` gives the visits of one step their identities, by the rule of Keys and selection; the Tab Timeline uses it too, so a visit is one thing in both.",
              "hash": "1db64f398ec1"
            }
          },
          {
            "text": "The StepBar takes no press.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` gains its third kind of board: the issue board, and the tracking board of an issue that has sub-issues. Its code takes the board's data file, `plan.json` of the schema `plan-board/1`, checks it, and makes the board's `board-elements/1` document: what the skill's template draws of the same data today, as elements that any renderer can draw. The kind joins `boardKinds`, so every reader of the registry finds it and the `preview` command draws it. What it draws alike with the work boards is drawn by the same code. The four data files the skill already tests its template with stand …",
              "hash": "cd02c1fe001e"
            }
          },
          {
            "text": "The contract's schemas do not change.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The board's other Tabs (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them. · The same board in Kotlin: #20, then #21, held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the board from its data; nothing in the skill changes. · The template's Tab `Source`: the follow-up F7 of the architecture. · Which issues landed together, on the two work boards. Their templates say it too at the commit …",
              "hash": "71d7c018b29b"
            }
          }
        ],
        "defense": "One system, and the contract stays as it is. A finished step's record stands one press from the step at work, and the first Tab keeps its key whatever step the run is at, so what a reader has open stays open. What the board says of its run is derived once and drawn from there.",
        "steps": [
          {
            "id": "S3.standing",
            "what": "Derive once where the board and its run stand, and the state of each Row.",
            "files": [
              "dashboards-js/src/boards/plan-board/standing.js"
            ],
            "check": "`standing.test.js` passes",
            "link": "plan.md#s3-what-is-derived"
          },
          {
            "id": "S3.history",
            "what": "Work out the finished steps with their visits, or read a step back from what the board still holds.",
            "files": [
              "dashboards-js/src/boards/plan-board/history.js"
            ],
            "check": "`history.test.js` passes",
            "link": "plan.md#s3-what-is-derived"
          },
          {
            "id": "S4.parts",
            "what": "Write what the displays of a run and of a Row draw alike.",
            "files": [
              "dashboards-js/src/boards/plan-board/run-parts.js",
              "dashboards-js/src/boards/plan-board/row-parts.js"
            ],
            "check": "`run-parts.test.js` and `row-parts.test.js` pass",
            "link": "plan.md#s4-the-run"
          },
          {
            "id": "S4.panel",
            "what": "Draw the stages, what each step's record holds, and the Tabs under the StepBar.",
            "files": [
              "dashboards-js/src/boards/plan-board/stages.js",
              "dashboards-js/src/boards/plan-board/step-bodies.js",
              "dashboards-js/src/boards/plan-board/step-panel.js"
            ],
            "check": "`stages.test.js`, `step-bodies.test.js` and `step-panel.test.js` pass",
            "link": "plan.md#s4-the-run"
          },
          {
            "id": "S4.wip",
            "what": "Draw the Legends, the WIP Panel and the header that holds it.",
            "files": [
              "dashboards-js/src/boards/plan-board/legends.js",
              "dashboards-js/src/boards/plan-board/wip.js",
              "dashboards-js/src/boards/plan-board/header.js"
            ],
            "check": "`legends.test.js`, `wip.test.js` and `header.test.js` pass",
            "link": "plan.md#s4-the-run"
          }
        ],
        "tests": [
          "component — `plan-board/`: one test file for each module above",
          "gating — `plan-board/kind.test.js`: each look a display draws is explained in its Legend, and no other",
          "deterministic — `plan-board/kind.test.js`: the keys stay when the run goes on to its next step"
        ],
        "risks": [
          "The board shows the run as its file was last written, so the time of the step under way is only as fresh as that (A5).",
          "A step with no visit recorded is told from the trail, the milestones and the stages, and says nothing where they say nothing (A6)."
        ],
        "source": "plan.md, The header, The WIP Panel and The Tabs under the StepBar",
        "link": "plan.md#the-tabs-under-the-stepbar"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "as-planned",
            "text": "The header closed with the WIP Panel, after the title, the function, a tracking issue's chain and the facts."
          },
          {
            "state": "amended",
            "text": "The first Tab was headed `Now:` with the step the run is at, and one Tab per finished step followed in the StepBar's order. A run that has landed or was cancelled waits for nothing, whatever its last step says. The displays of a run share more helpers than planned, and one Legend's words stand as an entry.",
            "ref": "final-implementation.md#d5-a-run-that-is-over-waits-for-nothing",
            "excerpt": {
              "ref": "final-implementation.md#d5-a-run-that-is-over-waits-for-nothing",
              "heading": "D5. A run that is over waits for nothing",
              "paragraph": "Plan: Where the board stands, the table of `RunStanding`: `kind` is `halted` or `escalated` by the run's step, and `held` is \"halted or escalated\", with no word of a run that is over. · Built: where `over` is true, `runStandingOf` gives neither `halted` nor `escalated` as the `kind`, and `held` is false. · Why: the board's own `held` asks, in the same section, for a board \"not landed or stopped\". A board that has landed, whose file still has `halted` as its step, would otherwise draw its run as one that waits. · The plan's basis: as D4's (§8.1).",
              "hash": "e56de2c19ae7"
            }
          },
          {
            "state": "as-planned",
            "text": "Several visits were drawn as Disclosures, the latest open; a single one stood open with no head."
          },
          {
            "state": "as-planned",
            "text": "A step with no visit was read back from the trail, the milestones, the questions, the stages and the reviews, and its Tab says how it was read."
          },
          {
            "state": "as-planned",
            "text": "The steps of the StepBar carry a key, a text and a status alone, and none can be chosen."
          },
          {
            "state": "as-planned",
            "text": "The branch changed no file of the contract's schemas."
          }
        ],
        "changes": [
          {
            "what": "`Standing` holds whether the issue has units, and its run's stages.",
            "why": "Two functions take a `Standing` alone, and their rules ask for both.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d3-types-that-differ-from-the-plans"
          },
          {
            "what": "`standing.js`, `run-parts.js` and `stages.js` export helpers the plan does not list, such as `ownScope`, `momentFact`, `workMarks` and `planStageName`.",
            "why": "Several displays of a run, and the tests, need the same reading.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          },
          {
            "what": "In the Legend of the reviews, the words on the findings counted are an entry of words alone.",
            "why": "The plan calls them a caption, and every child of a Legend is an entry.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d11-the-words-on-a-reviews-counted-findings"
          },
          {
            "what": "A run that is over waits for nothing: `runStandingOf` gives it neither the kind `halted` nor `escalated`, and does not hold it.",
            "why": "The plan's table gave those two fields without that condition, so a landed board whose last step was a halt still said it waits.",
            "when": "Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d5-a-run-that-is-over-waits-for-nothing"
          },
          {
            "what": "`standing.js` exports `reviewsInOrder`, a run's reviews in the order of their numbers.",
            "why": "The bodies of the Document step and of the landing took the last review listed; they now take the one with the highest number.",
            "when": "Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          },
          {
            "what": "A run that waits to go on with a fix still shows its last review as being fixed, whether it was halted or escalated, and adds no review as under way.",
            "why": "Nothing runs while a run waits, and the findings are still being fixed when it goes on.",
            "when": "Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d6-where-a-run-that-waits-stands-for-its-reviews"
          },
          {
            "what": "A merge whose text has not the form of a commit's hash, such as a branch's name, is written as it stands and opens nothing.",
            "why": "A link made of such a text leads to no commit.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d10-a-merge-that-is-no-commits-hash"
          },
          {
            "what": "An `asBuilt` with no branch, no commit, no date and no pull request reads `—` in the header.",
            "why": "A `baseline` with none of its three reads the same.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          },
          {
            "what": "A board whose status is `abandoned` draws its run as a cancelled one, whatever its step.",
            "why": "The plan calls such a board stopped, and gives this rule for the copy of a unit's run alone.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          }
        ]
      }
    },
    {
      "id": "design-tab",
      "group": "Code",
      "name": "The Design Tab, with the inspector entries of a Row and an option",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The four columns of a plan have no form as elements. The Gap, Considered, Verdict and As built Cells of each Row, and what the inspector says of a Row and of an option, are markup alone, and the contract names no selection key for an option.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-26, `:3458` — `renderBoard` writes the columns; `:3436`, `:3438`, `:3449` and `:3450` write the four Cells",
          "the same file, `:3530`, `:3532`, `:3536` and `:3538` — the inspector's entries for a gap, an option, a verdict and what was built",
          "`contract/README.md:172-177` at 2447dda — a Row's key is `row:<id>`; no form is named for an option, and a board may add one without a new major"
        ],
        "source": "`../architecture.md` §8.1, §11; `contract/README.md`",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "columns-as-rows-and-cells",
          "name": "The four columns as Rows and Cells of the contract, each Row and each option with an inspector entry",
          "verdict": "accepted",
          "why": "A new kind of board is new code over the same elements, never a change to them.",
          "source": "`../architecture.md` §9, §11",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "anchor-on-open-file",
          "name": "A reference that opens its file at the section it names",
          "verdict": "declined",
          "why": "The contract's `openFile` takes a path and no anchor, and this change adds no field to the contract.",
          "summary": "Left as a follow-up: the contract first, then this kind and what opens a file.",
          "source": "plan.md, Requirements and Non-goals; `consequences.md` §6",
          "link": "plan.md#non-goals",
          "wins": "Once `openFile` carries an anchor."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each Row stands in five Cells, its name and the four columns that tell a change.",
            "ref": "plan.md#the-tab-design",
            "excerpt": {
              "ref": "plan.md#the-tab-design",
              "heading": "The Tab Design",
              "paragraph": "`design.js`, `designTab(board)` → the Tab `tab/design`, text `Design`: the board's Rows, each in five Cells side by side, the Row's name and the four columns that tell a change (`templates/work/dashboard.html:3401-3493`). Its children, in this order:",
              "hash": "52ec6103a025"
            }
          },
          {
            "text": "A Row, an option and a § reference each choose their own entry in the inspector.",
            "ref": "plan.md#keys-and-selection",
            "excerpt": {
              "ref": "plan.md#keys-and-selection",
              "heading": "Keys and selection",
              "paragraph": "Every key is `<display>/<identity>/<part>`, made of the data's own identities. A name of the data enters a key as it is where it is read as a name; a group's name, a folder's name and a file's path are free text and enter through `keyPart` (What moves up from the boards of runs, `parts.js`), each as one segment. Where the entries of a list have no identity in the data (statements, a verdict's steps, changes, evidence, risks, tests, interview questions, open points, rounds, lines of the trail, stages with no id) they are numbered from 1 under their holder's key; `contract/README.md`'s rule on …",
              "hash": "53c048e637b5"
            }
          },
          {
            "text": "The inspector holds an entry for every Row, every option and every section that a statement cites.",
            "ref": "plan.md#the-inspector",
            "excerpt": {
              "ref": "plan.md#the-inspector",
              "heading": "The inspector",
              "paragraph": "`inspector.js`, `inspectorOf(board)` → the document's `inspector`: one entry `{ subject, text, children }` for each selection key the board chooses (Keys and selection), so that every element that chooses something has what it chooses. Their order is made from the data: the Rows in their order; then the options, in that of their Rows; then the sections, each once, in the order in which the Rows' statements first name them, a Row's verdict before its as-built record. The words are those of the template's inspector (`templates/work/dashboard.html:3520-3539`).",
              "hash": "2919438ab4cf"
            }
          },
          {
            "text": "A reference to a section of a document opens its file, with the section named in its words.",
            "ref": "plan.md#references-and-addresses",
            "excerpt": {
              "ref": "plan.md#references-and-addresses",
              "heading": "References and addresses",
              "paragraph": "An address of the data is relative to the board's own folder; an address inside a unit's mirror to the unit's folder, the folder of its `unit.board`'s page (`61-build-rules/dashboard.html` → `61-build-rules/`), else the board's own where `unit.board` is missing or has no `/`. An address with a scheme (`https:`) or one that begins with `/` or `\\` is no relative address.",
              "hash": "1cbd975b378b"
            }
          }
        ],
        "defense": "One system: new code over the elements that stand. A press on a Row chooses the whole Row, and its entry in the inspector holds the four columns. The excerpt of a cited section stands in the inspector, so a reader has its words though the file opens at its head.",
        "steps": [
          {
            "id": "S5.design",
            "what": "Draw the Rows in their groups, each in five Cells under a head Row that names the columns.",
            "files": [
              "dashboards-js/src/boards/plan-board/design.js"
            ],
            "check": "`design.test.js` passes",
            "link": "plan.md#s5-the-tabs"
          },
          {
            "id": "S5.inspector",
            "what": "Write the inspector's entry of each Row, each option and each section that a statement cites.",
            "files": [
              "dashboards-js/src/boards/plan-board/inspector.js"
            ],
            "check": "`inspector.test.js` passes; S7: every key the board chooses has its entry",
            "link": "plan.md#s5-the-tabs"
          }
        ],
        "tests": [
          "component — `plan-board/design.test.js`, `inspector.test.js` and `row-parts.test.js`",
          "gating — `plan-board/kind.test.js`: the keys chosen and the inspector's entries are the same set; no file opens outside the board's repository",
          "nonfunctional — `plan-board/kind.test.js`: an issue board of 200 Rows inside its stated time"
        ],
        "risks": [
          "Whether the four columns stand side by side is a renderer's to do; the preview draws them as Cells in a wrapping line.",
          "A board can open another board that no index holds; what an application then does is #16's to say."
        ],
        "source": "plan.md, The Tab Design, The inspector, and Keys and selection",
        "link": "plan.md#the-tab-design"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "A head Row names the columns, and each Row stands below it in five Cells, in its group. Two helpers beyond the plan serve the Tab: the Rows by their groups, and what was built of a Row in words.",
            "ref": "final-implementation.md#d1-names-the-modules-give-one-another",
            "excerpt": {
              "ref": "final-implementation.md#d1-names-the-modules-give-one-another",
              "heading": "D1. Names the modules give one another",
              "paragraph": "Plan: File-by-file changes, the exports and the imports of each module, by which a module \"may export a further name to its neighbours where the build needs it\" and the order the imports give \"holds no circle\". · Built: every name the plan gives, and twenty more in eight modules, none of which the package's entry point exports:",
              "hash": "a10095ce240d"
            }
          },
          {
            "state": "as-planned",
            "text": "Each of the three chose its own entry, by a key of its own form."
          },
          {
            "state": "as-planned",
            "text": "The keys that the sixteen fixture boards choose and the entries of their inspectors are the same sets, which a gating case holds."
          },
          {
            "state": "as-planned",
            "text": "A reference opened its file with the section in its words, and the inspector quoted the section where the data holds its excerpt."
          }
        ],
        "changes": [
          {
            "what": "`standing.js` exports `groupsOf`, the Rows by their groups in the order the Tab draws them.",
            "why": "The Tile of the Rows has the same groups.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          },
          {
            "what": "`row-parts.js` exports `builtWords`, what was built of a Row in words.",
            "why": "The As built Cell and the inspector draw it alike.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          }
        ]
      }
    },
    {
      "id": "timeline-tab",
      "group": "Code",
      "name": "The Timeline Tab: the Timeline Tile and the KPI Tiles",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "The time of a run's steps and the figures under it are worked out in the template's script as it draws. The package draws a run's visits only as the two boards of runs show them.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-26, `:3211`, `:3278` and `:3347` — the visits, the KPI Tiles and the Timeline Tile are each worked out and written there",
          "`dashboards-js/src/boards/runs/run.js:49` at 2447dda — `visitParts` makes a run's visits into the parts of a Timeline or a Bar, for the boards of runs",
          "`../architecture.md` §8.1 — the reading side of the skill's `timeline.js` and `runrecord.js` is ported where a kind draws it (units 5 to 8)",
          "`../architecture.md` §3, A20 — that a duration, a share and their wording come out the same in both languages is still to be shown"
        ],
        "source": "`../architecture.md` §3, §8.1, §11",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "reading-side-ported",
          "name": "The Timeline's and the run record's rules ported on their reading side, as this board draws them",
          "verdict": "accepted",
          "why": "The kind draws what the skill's scripts have already written into the data. The scripts stay as they are until F2 gives the rules one source.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "running-clock",
          "name": "The running step's time going on as a reader watches",
          "verdict": "declined",
          "why": "A kind reads no clock, and no element of the contract carries when a time began.",
          "summary": "The plan reckons the time to the board's last update and says that it is so far.",
          "source": "plan.md, Assumptions, A5",
          "link": "plan.md#assumptions",
          "wins": "Once the contract has an element that carries when a time began."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each visit's times come from the record alone, with nothing guessed.",
            "ref": "plan.md#the-rule-of-times",
            "excerpt": {
              "ref": "plan.md#the-rule-of-times",
              "heading": "The rule of times",
              "paragraph": "`timeline.js`, `timelineOf(model, standing)` → `Timed`: every visit of the board's own run with its two bounds, from the record alone. A bound the record does not give stays unknown; nothing is guessed. These steps, in this order, each a function of its own (`templates/work/dashboard.html`: `timelineSteps`, `:3211-3253`; `approxBounds`, `:3197-3204`):",
              "hash": "2685df27c2c5"
            }
          },
          {
            "text": "The time of the step under way runs to the board's last update.",
            "ref": "plan.md#the-rule-of-times",
            "excerpt": {
              "ref": "plan.md#the-rule-of-times",
              "heading": "The rule of times",
              "paragraph": "`timeline.js`, `timelineOf(model, standing)` → `Timed`: every visit of the board's own run with its two bounds, from the record alone. A bound the record does not give stays unknown; nothing is guessed. These steps, in this order, each a function of its own (`templates/work/dashboard.html`: `timelineSteps`, `:3211-3253`; `approxBounds`, `:3197-3204`):",
              "hash": "2685df27c2c5"
            }
          },
          {
            "text": "The days of a run are named in UTC.",
            "ref": "plan.md#the-timeline-tile",
            "excerpt": {
              "ref": "plan.md#the-timeline-tile",
              "heading": "The Timeline Tile",
              "paragraph": "`tile/timeline`, text `Timeline`; `figure` the sum of the visits' `seconds`, as `timedWords` without `so far`, `≈` where a visit summed is approximate; `—` where none is timed. Its children, in this order:",
              "hash": "8079f20c7c4e"
            }
          },
          {
            "text": "Five KPI Tiles stand under the Timeline Tile.",
            "ref": "plan.md#the-kpi-tiles",
            "excerpt": {
              "ref": "plan.md#the-kpi-tiles",
              "heading": "The KPI Tiles",
              "paragraph": "`tiles.js`, `kpiTiles(board, tracings)` → five Tiles by the shared `tileOf`: a short figure, a caption that begins with what it counts, its bar with the bar's own Legend in it by the shared `sharesOf`, and its Tracer. A Tile with nothing to draw has no bar and no Legend.",
              "hash": "6638ec27a8ea"
            }
          },
          {
            "text": "Each KPI Tile is traced to the steps that made what it counts.",
            "ref": "plan.md#the-tracers",
            "excerpt": {
              "ref": "plan.md#the-tracers",
              "heading": "The Tracers",
              "paragraph": "`tracingsOf(timed, tracking)` → one `Tracing` per KPI Tile, in the Tiles' order, from the steps that made what the Tile counts (`:3187`):",
              "hash": "2725ac1f9115"
            }
          }
        ],
        "defense": "One system: the rules of the skill's timeline, as its template applies them, written as steps that can each be tested. A bound the record does not give stays unknown and is said so, an approximate one is marked, and the same data gives the same words on any machine.",
        "steps": [
          {
            "id": "S3.timeline",
            "what": "Work out each visit's bounds, its name and its time, and what each KPI Tile is traced from.",
            "files": [
              "dashboards-js/src/boards/plan-board/timeline.js"
            ],
            "check": "`timeline.test.js` passes",
            "link": "plan.md#s3-what-is-derived"
          },
          {
            "id": "S5.tiles",
            "what": "Draw the five KPI Tiles with their bars and their Tracers.",
            "files": [
              "dashboards-js/src/boards/plan-board/tiles.js"
            ],
            "check": "`plan-board/tiles.test.js` passes",
            "link": "plan.md#s5-the-tabs"
          },
          {
            "id": "S5.timeline",
            "what": "Draw the Timeline Tile, its line per visit and the Legend of the Tracers.",
            "files": [
              "dashboards-js/src/boards/plan-board/timeline-tab.js"
            ],
            "check": "`timeline-tab.test.js` passes",
            "link": "plan.md#s5-the-tabs"
          }
        ],
        "tests": [
          "component — `plan-board/timeline.test.js`: each step of the rule of times",
          "component — `plan-board/tiles.test.js` and `timeline-tab.test.js`",
          "nonfunctional — `plan-board/kind.test.js`: a run of 1,000 visits inside its stated time"
        ],
        "risks": [
          "The HTML board names the days in the reader's zone, so a run that begins near midnight can show another day there."
        ],
        "source": "plan.md, The Tab Timeline",
        "link": "plan.md#the-tab-timeline"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "Each visit took its bounds from the record, from its neighbours or from the trail; one with no time is named and not summed, and an approximate one is marked ≈. A visit of a fix step keeps the route its name was made with, and a review with no verdict counts as the one under way.",
            "ref": "final-implementation.md#d8-the-route-a-visit-to-a-fix-keeps",
            "excerpt": {
              "ref": "final-implementation.md#d8-the-route-a-visit-to-a-fix-keeps",
              "heading": "D8. The route a visit to a fix keeps",
              "paragraph": "Plan: The rule of times, step 9, which finds the route of a visit to `remediation` for its name alone: the visit's own, else that of the review it answers, else the run's. · Built: the visit that `nameVisits` gives has that route as its own. · Why: the Tracer's words and the Legend of the kinds of work name a fix by the route of its visits. They then name it as the visit's own line does. · The plan's basis: as D4's (§8.1).",
              "hash": "d539fc4ad6c1"
            }
          },
          {
            "state": "as-planned",
            "text": "The visit under way was measured to the board's last update, and the kind reads no clock. One that a wait cuts short stays on the Timeline, though an earlier wait ended as this one began."
          },
          {
            "state": "as-planned",
            "text": "The Timeline Tile names the first and the last day of the run in UTC."
          },
          {
            "state": "as-planned",
            "text": "The Tiles of the Rows, the options, the verdicts, what is built and the reviews stood under it, in that order."
          },
          {
            "state": "as-planned",
            "text": "Each Tile carried a Tracer to the part of its steps, or the words that say why it has none."
          }
        ],
        "changes": [
          {
            "what": "A visit of a fix step keeps the route its name was made with: its own, else that of the review it answers, else the run's.",
            "why": "The words of the Tracer then name the same fix as the visit does.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d8-the-route-a-visit-to-a-fix-keeps"
          },
          {
            "what": "The number of the review under way counts a review with no verdict, or with one the board does not know, as running.",
            "why": "Every other display reads such a review so, and it had taken two numbers. The plan names the verdict `running` alone.",
            "when": "Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d7-the-number-of-the-review-under-way"
          },
          {
            "what": "A `qaMax` of 0 is no limit: the Tile of the reviews names no most and has three slots.",
            "why": "The boards of runs read a 0 so. Three texts still write the 0, which is a known gap.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          }
        ]
      }
    },
    {
      "id": "tracking-units",
      "group": "Code",
      "name": "A tracking board's units and its chain",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "A tracking board's Rows are its units, each with the state of its own run, and nothing in the package makes them. The chain, the units in landing order as a StepBar, stands in the header and in the WIP Panel.",
        "evidence": [
          "the skill's `templates/work/dashboard.html`, read 2026-12-26, `:2913-2939` — the chain's counts, its StepBar and its Chip in the header; `:3075` draws it again in the WIP Panel",
          "`../architecture.md` §11, units 7 and 8 — the units and the chain are this unit's; the Landing Order Tab and the Tab of the units' runs are #11's",
          "the skill's `verify/fixtures/tracking.plan.json`, read 2026-12-26 — eleven units: one landed, one complete, nine pending"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "board-first-tabs-later",
          "name": "Both boards in this unit, a tracking board's units and chain with them, the remaining Tabs in the next",
          "verdict": "accepted",
          "why": "The two boards share one form of data and most of what they draw, and the expected documents written here grow by the remaining Tabs.",
          "source": "`../architecture.md` §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A tracking board shows its units as a chain in landing order.",
            "ref": "plan.md#a-tracking-board-its-chain-and-its-cards",
            "excerpt": {
              "ref": "plan.md#a-tracking-board-its-chain-and-its-cards",
              "heading": "A tracking board: its chain and its Cards",
              "paragraph": "A tracking board is an issue board of an issue that has units: each unit is a Row. Beside the parts of The header and The WIP Panel it has a chain, its units in landing order with how many have landed, and its WIP Panel draws Cards in place of the run itself: the tracking issue's own run in one, each unit at work in one of its own. It draws them from its first event on, with no unit yet too, so that no key moves when its units come.",
              "hash": "e3e55bc3ceb8"
            }
          },
          {
            "text": "The WIP Panel draws the tracking issue's own run in a Card, and each unit at work in a Card of its own.",
            "ref": "plan.md#a-tracking-board-its-chain-and-its-cards",
            "excerpt": {
              "ref": "plan.md#a-tracking-board-its-chain-and-its-cards",
              "heading": "A tracking board: its chain and its Cards",
              "paragraph": "A tracking board is an issue board of an issue that has units: each unit is a Row. Beside the parts of The header and The WIP Panel it has a chain, its units in landing order with how many have landed, and its WIP Panel draws Cards in place of the run itself: the tracking issue's own run in one, each unit at work in one of its own. It draws them from its first event on, with no unit yet too, so that no key moves when its units come.",
              "hash": "e3e55bc3ceb8"
            }
          },
          {
            "text": "A unit's run is drawn by the same code as the board's own.",
            "ref": "plan.md#modules",
            "excerpt": {
              "ref": "plan.md#modules",
              "heading": "Modules",
              "paragraph": "Four layers, each importing only from those before it:",
              "hash": "7f9407c83a89"
            }
          }
        ],
        "defense": "One system. A unit's run and the board's own go through the same functions, each under a base of its own, so a step reads alike in both. The Cards stand from the board's first event on, so no key moves when its units come.",
        "steps": [
          {
            "id": "S3.chain",
            "what": "Count a tracking board's units and make the steps of its chain.",
            "files": [
              "dashboards-js/src/boards/plan-board/chain.js"
            ],
            "check": "`chain.test.js` passes",
            "link": "plan.md#s3-what-is-derived"
          },
          {
            "id": "S4.wip",
            "what": "Draw the Cards of the WIP Panel: the tracking issue's own run, each unit at work, the unit up next and what waits.",
            "files": [
              "dashboards-js/src/boards/plan-board/wip.js",
              "dashboards-js/src/boards/plan-board/header.js"
            ],
            "check": "`wip.test.js` and `header.test.js` pass",
            "link": "plan.md#s4-the-run"
          }
        ],
        "tests": [
          "component — `plan-board/chain.test.js`, `standing.test.js` and `wip.test.js`",
          "nonfunctional — `plan-board/kind.test.js`: a tracking board of 100 units, each with a run of every step, inside its stated time",
          "e2e — `plan-board/kind.test.js`: a tracking board made through the package's name and drawn by the `preview` command"
        ],
        "risks": [
          "A tracking issue's own run that waits shows in no fixture board; its component tests hold it."
        ],
        "source": "plan.md, A tracking board: its chain and its Cards",
        "link": "plan.md#a-tracking-board-its-chain-and-its-cards"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "as-planned",
            "text": "The header drew the units as a StepBar in landing order, with the count of those landed. Dropped units and those left for later stand apart from the count."
          },
          {
            "state": "amended",
            "text": "The tracking issue's own run stood in one Card and each unit at work in another, with the unit up next and what waits. A tracking issue that has landed or was cancelled shows no wait of its own. What holds a unit up is named as every unit is: by its issue's Chip, or by its slug where it has no issue.",
            "ref": "final-implementation.md#d9-how-a-unit-that-holds-another-up-is-named",
            "excerpt": {
              "ref": "final-implementation.md#d9-how-a-unit-that-holds-another-up-is-named",
              "heading": "D9. How a unit that holds another up is named",
              "paragraph": "Plan: A tracking board: its chain and its Cards, `heldBy`: a need gives \"the unit's name, `unit <n>` or its Chip\", and `comes after` \"each unit's name\". · Built: both by the rule the plan has for every name of a unit, `nameOf` of `src/boards/dependencies.js`: the Chip of its issue, or its slug where it has no issue. `needs[].from` is an issue's reference alone, so a need names its unit by a Chip, and a unit's number there is a `field-form`. `after` may name a unit by its number, and one with no issue reads there as its slug. The words `unit <n>` arise in neither: a number that is no unit of …",
              "hash": "8681674d4c22"
            }
          },
          {
            "state": "as-planned",
            "text": "A unit's Card draws its StepBar, its facts and its step Tabs through the functions that draw the board's own run."
          }
        ],
        "changes": [
          {
            "what": "A tracking issue's own run that is over waits for nothing, by the same rule as any issue's.",
            "why": "A landed tracking board whose last step was a halt still said it waits.",
            "when": "Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d5-a-run-that-is-over-waits-for-nothing"
          },
          {
            "what": "What a unit is held up by is named as every unit is: by its issue's Chip, or by its slug where it has no issue, never by the words `unit <n>`.",
            "why": "A unit has one name on the whole board. A need names an issue alone; what a unit comes after may name a unit with no issue.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d9-how-a-unit-that-holds-another-up-is-named"
          },
          {
            "what": "The Card of a tracking issue's own phase says `Landed into <branch>` where its issue landed into a branch.",
            "why": "One function draws the head line of an issue's Panel and of that Card.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          },
          {
            "what": "The words of an ABI dump that names no merge leave out `read at its merge`.",
            "why": "There is no merge to name.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d4-what-some-data-makes"
          }
        ]
      }
    },
    {
      "id": "shared-parts",
      "group": "Code",
      "name": "The parts this board shares with the boards of runs",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/`, `dashboards-js/src/boards/runs/`",
      "gap": {
        "kind": "debt",
        "summary": "What this board needs of a run stands in the folder of another sort of board. The as-built states, the verdicts of a Quality Review and a run's visits are in `runs/`, which this kind may neither import from nor copy.",
        "evidence": [
          "`../9-js-org-work-board/consequences.md` §4 — a part of `runs/` that a board of another sort needs moves up to `src/boards/`; it is not imported from there, and not copied",
          "`dashboards-js/src/boards/runs/states.js:82` and `:179` at 2447dda — the verdicts of a Quality Review, and the as-built states of a run's Rows",
          "`dashboards-js/src/boards/runs/run.js:21-49` at 2447dda — a run's visits, in their order and as the parts of a Timeline or a Bar"
        ],
        "source": "`../9-js-org-work-board/consequences.md` §4",
        "link": "../9-js-org-work-board/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "moved-up",
          "name": "The parts of `runs/` this board needs moved up to `src/boards/`, one source for every kind",
          "verdict": "accepted",
          "why": "A state and a step read alike on every board, and the first two kinds' expected documents hold the move to the byte.",
          "source": "`../8-js-work-board/consequences.md` §4; `../9-js-org-work-board/consequences.md` §4",
          "link": "../9-js-org-work-board/consequences.md#4-sibling-units"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "What this board draws alike with the two work boards moves from `src/boards/runs/` to `src/boards/`.",
            "ref": "plan.md#what-moves-up-from-the-boards-of-runs",
            "excerpt": {
              "ref": "plan.md#what-moves-up-from-the-boards-of-runs",
              "heading": "What moves up from the boards of runs",
              "paragraph": "The rule: a part of `runs/` that this kind needs moves to `src/boards/`, with `git mv` where a whole file moves, and is imported from there by both. Nothing is copied, nothing re-exported from its old place, and the five expected documents that stand today keep every byte: `node test/gating/boards/write-expected.js` reports `unchanged` for each, and `npm run test:gating` passes, after each module that moves.",
              "hash": "3a990a442fe3"
            }
          },
          {
            "text": "The new kind imports nothing from `src/boards/runs/`.",
            "ref": "plan.md#modules",
            "excerpt": {
              "ref": "plan.md#modules",
              "heading": "Modules",
              "paragraph": "Four layers, each importing only from those before it:",
              "hash": "7f9407c83a89"
            }
          },
          {
            "text": "The five expected documents that stand today keep every byte.",
            "ref": "plan.md#acceptance",
            "excerpt": {
              "ref": "plan.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`boardKinds` holds a third kind, `plan-board`, whose schema is `plan-board/1`. It makes issue boards and tracking boards alike, a roadmap's among them. · The four data files the skill holds stand among the fixture boards with every name made up, and twelve made-up boards beside them (The fixture boards). Each is named in the fixture boards' index and has its expected `board-elements/1` document, which the kind makes from its data, byte for byte, on Linux and on Windows. · Every state of the kind's own tables, and of the shared tables it draws from, shows in one expected document or another. …",
              "hash": "fbf7924f233f"
            }
          }
        ],
        "defense": "One system, and a move with nothing new to see: the five expected documents and the cases of the two work boards hold it at every step. Each part has one home afterwards, so a change to a state's look or a system's colour reaches the three kinds at once.",
        "steps": [
          {
            "id": "S1.looks",
            "what": "Move the shared types, the looks of a state, the reviews and the dependencies.",
            "files": [
              "dashboards-js/src/boards/types.js",
              "dashboards-js/src/boards/looks.js",
              "dashboards-js/src/boards/reviews.js",
              "dashboards-js/src/boards/dependencies.js"
            ],
            "check": "`npm test` passes and the five expected documents are unchanged after each",
            "link": "plan.md#s1-shared-parts"
          },
          {
            "id": "S1.systems",
            "what": "Move the systems' module whole, and a tracking issue's progress.",
            "files": [
              "dashboards-js/src/boards/systems.js",
              "dashboards-js/src/boards/progress.js"
            ],
            "check": "the same",
            "link": "plan.md#s1-shared-parts"
          },
          {
            "id": "S1.visits",
            "what": "Move a run's visits and the frame of a Tile.",
            "files": [
              "dashboards-js/src/boards/visits.js",
              "dashboards-js/src/boards/tiles.js"
            ],
            "check": "the same",
            "link": "plan.md#s1-shared-parts"
          },
          {
            "id": "S1.readers",
            "what": "Give the shared reading, links and parts what an issue's board needs of them.",
            "files": [
              "dashboards-js/src/boards/reading.js",
              "dashboards-js/src/boards/links.js",
              "dashboards-js/src/boards/parts.js"
            ],
            "check": "the same",
            "link": "plan.md#s1-shared-parts"
          }
        ],
        "tests": [
          "component — `looks.test.js`, `reviews.test.js`, `dependencies.test.js`, `systems.test.js`, `progress.test.js`, `visits.test.js` and `tiles.test.js`: the moved cases, their assertions unchanged, and new ones",
          "deterministic — one new file for each of those seven modules, and new cases for links, parts and reading",
          "gating — the two work boards' expected documents, unchanged"
        ],
        "risks": [
          "What the five documents do not show could change unseen; the component cases of the work boards are kept for that.",
          "A later change to a shared module can alter as many as twenty-one expected documents, of three kinds."
        ],
        "source": "plan.md, What moves up from the boards of runs",
        "link": "plan.md#what-moves-up-from-the-boards-of-runs"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "Seven modules and a file of types took from `runs/` what this board draws alike: the looks of a state, the reviews, the dependencies, the systems, a tracking issue's progress, the visits and the frame of a Tile. `links.js`, `parts.js` and `reading.js` gained the rest. Each part had one home afterwards, and the two work boards read it from there. Three of the shared modules offer a little more than planned.",
            "ref": "final-implementation.md#d2-what-three-shared-functions-take",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-three-shared-functions-take",
              "heading": "D2. What three shared functions take",
              "paragraph": "Plan: What moves up from the boards of runs, by which `tileOf` takes `(name, text, figure, note, more?)`; and the entries for `src/boards/parts.js` and `src/boards/reading.js`, which name no change to `proseGroup` or to `made`. · Built: `tileOf` takes a Tile's marks last. `proseGroup` takes a text role last, which the words of its sentence then have. `made` types its `make` as one that may give `undefined`, which leaves the value out; it behaves as before. · Why: a Tile of the issue board carries its Tracer, which is a mark. The brief of a stage is a sentence with code and references in the …",
              "hash": "a685d79e4591"
            }
          },
          {
            "state": "as-planned",
            "text": "No module of `src/boards/plan-board/` imported from `src/boards/runs/`."
          },
          {
            "state": "as-planned",
            "text": "The five expected documents of the two work boards kept every byte: the change touches none of them, and each written anew from its data came out the same.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "Each set by itself, before and after:",
              "hash": "9a2a2a4aebfa"
            }
          }
        ],
        "changes": [
          {
            "what": "`systems.js` exports `systemNames`, the names each colour stands for.",
            "why": "The Legend of the systems and the bar of the Rows' Tile are both written from it.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d1-names-the-modules-give-one-another"
          },
          {
            "what": "`tileOf` of `tiles.js` takes a Tile's marks, last.",
            "why": "A Tile of the issue board carries its Tracer; the work boards' Tiles give none and stay as they were.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d2-what-three-shared-functions-take"
          },
          {
            "what": "`proseGroup` of `parts.js` takes a text role.",
            "why": "A stage's brief is a caption that may hold code and references, and the function gave its words no role.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d2-what-three-shared-functions-take"
          },
          {
            "what": "`made` of `reading.js` is typed so that what it makes may be `undefined`, which leaves the value out.",
            "why": "The new readers leave out an entry with no text this way. What the function does is the same.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d2-what-three-shared-functions-take"
          },
          {
            "what": "`types.js` imports no `Moment`.",
            "why": "None of its types holds a moment, so the import would name nothing.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d3-types-that-differ-from-the-plans"
          },
          {
            "what": "The shared modules' tests share two helpers more than planned: `looks` in `trees.js` and `assertSteady` in the deterministic set's `support.js`.",
            "why": "The one case that wrote a table's looks was split over four test files, and the seven new deterministic files make the same one check.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d13-what-the-tests-share-and-where-they-stand"
          }
        ]
      }
    },
    {
      "id": "kind-registered",
      "group": "Code",
      "name": "The third kind in the registry",
      "system": "dashboards-js-board-kinds",
      "where": "`dashboards-js/src/kinds/shipped.js`",
      "gap": {
        "kind": "missing",
        "summary": "The registry the package ships holds two kinds, the repository work board and the org work board. A document that names `plan-board/1` finds no kind of board, though the id `plan-board` is known.",
        "evidence": [
          "`dashboards-js/src/kinds/shipped.js:11` at 2447dda — the shipped registry adds `workBoard` and `orgWorkBoard`",
          "`dashboards-js/src/kinds/ids.js:9` at 2447dda — `plan-board` is one of the three ids",
          "`dashboards-js/src/boards/links.js:230-243` at 2447dda — an issue's title on a work board already opens the board of the `plan.json` beside its page"
        ],
        "source": "`../architecture.md` §6.2; `../8-js-work-board/consequences.md` §4",
        "link": "../architecture.md#62-module-1-dashboards-js"
      },
      "options": [
        {
          "id": "one-kind-registered",
          "name": "One piece of code for the kind, registered with Board kinds under `plan-board/1`",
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
            "text": "The registry ships three kinds, the two work boards first.",
            "ref": "plan.md#the-kind",
            "excerpt": {
              "ref": "plan.md#the-kind",
              "heading": "The kind",
              "paragraph": "`src/boards/plan-board/kind.js` exports the frozen `planBoard`: `id` `\"plan-board\"`, `schemas` `[\"plan-board/1\"]`, `makeTree(documents)`. `makeTree` reads the first document (`readFirst(documents, readPlanBoard)`), returns the failure as it is, else derives once and draws:",
              "hash": "8a7e203b2bea"
            }
          },
          {
            "text": "The package gains no export.",
            "ref": "plan.md#public-surface",
            "excerpt": {
              "ref": "plan.md#public-surface",
              "heading": "Public surface",
              "paragraph": "No export is added to `src/index.js`. Nothing that a consumer reaches is renamed or taken away. No version moves: the package is private at `0.1.0-SNAPSHOT`.",
              "hash": "a9dde0ec1c53"
            }
          }
        ],
        "defense": "The registry was made to take further kinds, and the name `plan-board` is in the contract already, so one entry is enough. The `preview` command and the writer of the expected documents go by the registry and take the new kind with no edit.",
        "steps": [
          {
            "id": "S6.kind",
            "what": "Make the kind from its parts: one document read, what is derived, then the board.",
            "files": [
              "dashboards-js/src/boards/plan-board/kind.js"
            ],
            "check": "`plan-board/kind.test.js` of the component set passes",
            "link": "plan.md#s6-the-kind"
          },
          {
            "id": "S6.registry",
            "what": "Add it to the shipped kinds, after the org work board.",
            "files": [
              "dashboards-js/src/kinds/shipped.js",
              "dashboards-js/src/index.js"
            ],
            "check": "`kinds/shipped.test.js` lists the three",
            "link": "plan.md#s6-the-kind"
          }
        ],
        "tests": [
          "component — `kinds/shipped.test.js` and `plan-board/kind.test.js`",
          "gating — `plan-board/kind.test.js`: the registry finds the kind for each fixture board's data"
        ],
        "risks": [],
        "source": "plan.md, The kind and Public surface",
        "link": "plan.md#the-kind"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "`boardKinds` held the repository work board, the org work board and the issue board, in that order. The registry's comment names the three and does not count them.",
            "ref": "final-implementation.md#d12-comments",
            "excerpt": {
              "ref": "final-implementation.md#d12-comments",
              "heading": "D12. Comments",
              "paragraph": "Plan: The documents, by which the comment of `src/kinds/shipped.js` changes \"in the same way\" as that of `src/index.js`, which counts the kinds; File-by-file changes, which names the edits of each file; and gating, by which `gating/boards/work-board/kind.test.js` \"changes its import paths alone\". · Built: the comment of `shipped.js` names the three kinds without counting them, as it named the two. Comments of `links.js`, of `org-work-board/context.js` and of `clock.js`, `context.js`, `inspector.js`, `row.js`, `states.js`, `tiles.js` and `tree.js` in `runs/` are worded anew beyond those edits, …",
              "hash": "f5a6a34987ba"
            }
          },
          {
            "state": "as-planned",
            "text": "`src/index.js` changed in its comment alone, and `boardKinds` finds the third kind through the functions it already had."
          }
        ],
        "changes": [
          {
            "what": "The comment of `shipped.js` names the three kinds without counting them.",
            "why": "It named the two in the same way.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d12-comments"
          },
          {
            "what": "Comments of nine modules and of five test files are worded anew beyond the edits the plan names; no code changes with them.",
            "why": "A comment gives every case of what it documents.",
            "when": "Document",
            "ref": "c40d8d0",
            "link": "final-implementation.md#d12-comments"
          }
        ]
      }
    },
    {
      "id": "fixture-boards",
      "group": "Tests",
      "name": "The fixture boards of both sorts and their expected documents",
      "system": "contract",
      "where": "`contract/fixtures/boards/`, `contract/fixtures/expected/`",
      "gap": {
        "kind": "missing",
        "summary": "The contract's five fixture boards are all work boards. None holds an issue's or a tracking issue's data, so nothing yet holds the JavaScript and the Kotlin code of this kind to the same result.",
        "evidence": [
          "`contract/fixtures/boards/index.json` at 2447dda — three boards of the kind `work-board` and two of `org-work-board`",
          "`../architecture.md` §8.1 — four of the skill's boards are to be copied for this unit: `tracking.plan.json`, `sub-issue.plan.json`, `live-issue.plan.json` and the worked example's `plan.json`",
          "those four, read 2026-12-26 — they carry a real repository's name, where `contract/README.md:351` at 2447dda has every owner and repository made up",
          "`../8-js-work-board/consequences.md` §4 — their keys have the form `<owner>/<name>/docs/plans/<folders>/plan.json`",
          "`../architecture.md` §12 — a rule the fixture boards do not exercise can differ between the two languages unseen"
        ],
        "source": "`../architecture.md` §3 (A6), §8.1, §11, §12; `../8-js-work-board/consequences.md` §4",
        "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
      },
      "options": [
        {
          "id": "skill-fixtures-copied",
          "name": "The skill's fixture boards copied into the contract, their expected documents read through in the preview before they are committed",
          "verdict": "accepted",
          "why": "They are the input of both languages' code, and the Kotlin code is written to the documents they give.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#81-the-dashboards-skill-skillsdashboards"
        },
        {
          "id": "skills-four-alone",
          "name": "The skill's four boards alone",
          "verdict": "declined",
          "why": "A run stands at one step at a time, so each state it can be in needs a board of its own, and the four show four.",
          "summary": "The four are kept; twelve made-up boards stand beside them.",
          "source": "plan.md, The fixture boards",
          "link": "plan.md#the-fixture-boards"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The skill's four data files are copied with every name made up.",
            "ref": "plan.md#boards-1-to-4-copies-with-every-name-made-up",
            "excerpt": {
              "ref": "plan.md#boards-1-to-4-copies-with-every-name-made-up",
              "heading": "Boards 1 to 4: copies with every name made up",
              "paragraph": "Field for field as the skill's files: every key, number, state, date, time, order and `null` as it is there, every list as long, every sentence as it reads there but for the names in it. The names change by this table, applied in its order, each line to the result of the line before it, to every string value and every field name:",
              "hash": "01aa1bc168fd"
            }
          },
          {
            "text": "Twelve made-up boards hold what those four never show.",
            "ref": "plan.md#boards-5-to-16-made-up",
            "excerpt": {
              "ref": "plan.md#boards-5-to-16-made-up",
              "heading": "Boards 5 to 16: made up",
              "paragraph": "Each is given as a sentence of what it is; its data, as a value, in a block that `JSON.parse` reads and whose two-space form has the bytes and the SHA-256 of the table above (the blocks are written compact, many fields to a line); the cases it holds; and what its expected document must show. A field that holds nothing worth saying is not in the table of cases.",
              "hash": "aa6e42fdea3e"
            }
          },
          {
            "text": "Every state of the kind's tables, and of the shared tables it draws from, shows in one expected document or another.",
            "ref": "plan.md#what-the-sixteen-show-between-them-and-what-none-shows",
            "excerpt": {
              "ref": "plan.md#what-the-sixteen-show-between-them-and-what-none-shows",
              "heading": "What the sixteen show between them, and what none shows",
              "paragraph": "Every entry of every table of the kind, and of the shared tables it draws from, is drawn in one expected document or another. The numbers are those of the boards above.",
              "hash": "5735b098503d"
            }
          }
        ],
        "defense": "The fixture boards are what holds this code, and the Kotlin code after it, to one output, so every state of the tables shows in one of them. The repository is public: the copies change every name by a stated table, and the other twelve are made up from the first.",
        "steps": [
          {
            "id": "S7.copies",
            "what": "Write the four copies from the skill's files by the table of names.",
            "files": [
              "contract/fixtures/boards/"
            ],
            "check": "each file's bytes and SHA-256 are those the plan gives",
            "link": "plan.md#s7-the-fixture-boards"
          },
          {
            "id": "S7.made",
            "what": "Write the twelve made-up boards from the plan's own data.",
            "files": [
              "contract/fixtures/boards/"
            ],
            "check": "each file's bytes and SHA-256 are those the plan gives",
            "link": "plan.md#s7-the-fixture-boards"
          },
          {
            "id": "S7.index",
            "what": "Name the sixteen in the fixture boards' index.",
            "files": [
              "contract/fixtures/boards/index.json"
            ],
            "check": "the contract's fixture tests pass",
            "link": "plan.md#s7-the-fixture-boards"
          },
          {
            "id": "S7.expected",
            "what": "Write their expected documents and read each through in the preview, the four copies beside the skill's HTML boards.",
            "files": [
              "contract/fixtures/expected/"
            ],
            "check": "a second writing changes no byte, and the five that stood keep theirs",
            "link": "plan.md#s7-the-fixture-boards"
          }
        ],
        "tests": [
          "gating — `contract/fixtures.test.js`, with no edit: the index, the revisions and the form of each expected document",
          "gating — `plan-board/kind.test.js`: every state of the tables shows in one expected document or another"
        ],
        "risks": [
          "The sixteen documents may come to some megabytes, and four tests go over each; the build measures both.",
          "A case that none of the sixteen shows could be drawn differently in the two languages (A4)."
        ],
        "source": "plan.md, The fixture boards and The expected documents",
        "link": "plan.md#the-fixture-boards"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The four stand in the contract, each file with the SHA-256 the plan gives. Compared with the skill's files, every string that differs is one the table of names changes.",
            "ref": "final-implementation.md#the-fixture-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-fixture-boards",
              "heading": "The fixture boards",
              "paragraph": "Boards 1 to 4 against the skill's files, every path, type and value, after the plan's mapping of names:",
              "hash": "18611a59c8f1"
            }
          },
          {
            "state": "as-planned",
            "text": "The twelve were written with the SHA-256 the plan gives, and each expected document was read against what its board must show.",
            "ref": "final-implementation.md#the-fixture-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-fixture-boards",
              "heading": "The fixture boards",
              "paragraph": "Boards 1 to 4 against the skill's files, every path, type and value, after the plan's mapping of names:",
              "hash": "18611a59c8f1"
            }
          },
          {
            "state": "as-planned",
            "text": "A gating case finds every state of the tables in one expected document or another."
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
        "summary": "No test makes an issue's or a tracking board. The test of the shipped registry expects the two work boards alone.",
        "evidence": [
          "`dashboards-js/test/component/kinds/shipped.test.js:11` at 2447dda — the registry's kinds are `[workBoard, orgWorkBoard]`",
          "`dashboards-js/test/gating/boards/` at 2447dda — the folders `work-board/` and `org-work-board/`, beside the script that writes the expected documents",
          "`../architecture.md` §3, A7 — making the largest board again is to take well under the seconds between two events of a run"
        ],
        "source": "`../8-js-work-board/consequences.md` §4; `../architecture.md` §3",
        "link": "../8-js-work-board/consequences.md#4-sibling-units"
      },
      "options": [
        {
          "id": "equal-expected",
          "name": "Each fixture board's data made into its document and held equal to the expected one",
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
            "text": "Each board's document equals its expected document byte for byte, on Linux and on Windows.",
            "ref": "plan.md#acceptance",
            "excerpt": {
              "ref": "plan.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "`boardKinds` holds a third kind, `plan-board`, whose schema is `plan-board/1`. It makes issue boards and tracking boards alike, a roadmap's among them. · The four data files the skill holds stand among the fixture boards with every name made up, and twelve made-up boards beside them (The fixture boards). Each is named in the fixture boards' index and has its expected `board-elements/1` document, which the kind makes from its data, byte for byte, on Linux and on Windows. · Every state of the kind's own tables, and of the shared tables it draws from, shows in one expected document or another. …",
              "hash": "fbf7924f233f"
            }
          },
          {
            "text": "Each expected document is read through in a browser before it is committed.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "`node test/gating/boards/write-expected.js`, run from `dashboards-js/`, writes them beside the five that stand; run twice, the second run changes no byte, and neither run changes a byte of the five. Each new one is then drawn by `node bin/dashboards.js preview <document> --out <page>` and read through in a browser before it is committed, Tab by Tab, against what its board must show and the tables of the displays, from The header to The Legends and the footer, boards 1 to 4 beside the skill's own HTML board of their data. What was read, what it corrected, and each file's size go in …",
              "hash": "1a35d15e9dbd"
            }
          },
          {
            "text": "Data damaged at any place gives a valid document or named faults, and the kind never throws.",
            "ref": "plan.md#nonfunctional",
            "excerpt": {
              "ref": "plan.md#nonfunctional",
              "heading": "nonfunctional",
              "paragraph": "`nonfunctional/boards/plan-board/kind.test.js` damages a board's data at every place and makes large boards in a stated time, with `ODD`, `RULES`, `placesOf`, `changed` and `leads` of `../support.js`:",
              "hash": "6326662f5cf5"
            }
          },
          {
            "text": "Each new case is seen to fail once, for the reason it names, before it passes.",
            "ref": "plan.md#each-case-seen-failing-once",
            "excerpt": {
              "ref": "plan.md#each-case-seen-failing-once",
              "heading": "Each case seen failing once",
              "paragraph": "Each new case is run once with the one thing it guards taken away or changed, in a scratch copy, and seen to fail for the reason it names, before it passes; what was planted for each goes in `final-implementation.md`, and nothing planted is committed. A component case is failed by a fault in the module under test; a gating or deterministic case by an edit of a fixture, an expected document or the kind; a nonfunctional one by a guard taken out of the reading or a limit set to 0; the e2e case by a word changed in what it looks for. For the shared modules, one change in each display that moved, …",
              "hash": "f247c0c9c4c8"
            }
          }
        ],
        "defense": "Each rule is held once, by the module that draws it, and the whole by documents that both languages answer to. An expected document is the code's own output, so its read-through and the values written by hand in the component tests are what keep a wrong word out.",
        "steps": [
          {
            "id": "S7.held",
            "what": "Write the kind's cases of the gating, deterministic, nonfunctional and end-to-end sets.",
            "files": [
              "dashboards-js/test/gating/boards/plan-board/kind.test.js",
              "dashboards-js/test/deterministic/boards/plan-board/kind.test.js",
              "dashboards-js/test/nonfunctional/boards/plan-board/kind.test.js",
              "dashboards-js/test/e2e/boards/plan-board/kind.test.js"
            ],
            "check": "`npm test` passes; S9: from a clean copy, and each new case seen to fail for the fault planted for it",
            "link": "plan.md#s7-the-fixture-boards"
          }
        ],
        "tests": [
          "component — twenty-two files in `plan-board/`, one for each module of the kind but its types, and six for the shared modules",
          "gating — `plan-board/kind.test.js`: eight cases over the sixteen fixture boards",
          "deterministic — `plan-board/kind.test.js`: the same bytes each time, and from frozen or reversed data",
          "nonfunctional — `plan-board/kind.test.js`: damaged data, and four cases of large boards",
          "e2e — `plan-board/kind.test.js`: from a fixture board's data to a page"
        ],
        "risks": [
          "That a board reads well is judged by a person, once, before its expected document is committed.",
          "The copies are compared with the skill's files once, by a script: the skill's repository is not beside a checkout in continuous integration."
        ],
        "source": "plan.md, The tests and Test plan",
        "link": "plan.md#test-plan"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "Each of the sixteen equalled its expected document byte for byte, made twice, from frozen data and from data with its fields reversed: on Linux at the build, and on Linux and Windows in the pull request's two runs. Three cases on the documents check a little otherwise than planned.",
            "ref": "final-implementation.md#d15-three-cases-over-the-expected-documents",
            "excerpt": {
              "ref": "final-implementation.md#d15-three-cases-over-the-expected-documents",
              "heading": "D15. Three cases over the expected documents",
              "paragraph": "Plan: deterministic, the keys that may go when a run goes on; gating, which asks for the glyph of a state in a slot too; and The tests, by which each Tag of a state \"has its entry in a Legend of that display\". · Built: two more keys go when a run goes on: `tile/built/tracer`, the words that no step had yet built what the Tile counts, which a Tracer replaces when the branch is cut; and `…/end/how` below the visit's line, the words on how its end was known while it ran. The visit of that case keeps its key when it ends, since its data gives its start. A slot is matched by its tone and its words …",
              "hash": "b819b24a152b"
            }
          },
          {
            "state": "as-planned",
            "text": "The run drew each of the sixteen in a browser at 1,400 pixels and laid it beside the skill's HTML board; the reading corrected nothing.",
            "ref": "final-implementation.md#the-fixture-boards",
            "excerpt": {
              "ref": "final-implementation.md#the-fixture-boards",
              "heading": "The fixture boards",
              "paragraph": "Boards 1 to 4 against the skill's files, every path, type and value, after the plan's mapping of names:",
              "hash": "18611a59c8f1"
            }
          },
          {
            "state": "amended",
            "text": "An issue board and a tracking board were damaged at 697 places in 13 ways each, and each gave a valid document or named faults. The case takes 22 to 31 s, where the plan expects well under 30 s.",
            "ref": "final-implementation.md#d14-the-case-of-damaged-data",
            "excerpt": {
              "ref": "final-implementation.md#d14-the-case-of-damaged-data",
              "heading": "D14. The case of damaged data",
              "paragraph": "Plan: nonfunctional: \"a field of `Facts` once in `wip` and once in a visit of its history\", and \"well under 30 s\". · Built: the issue board of the case holds those fields in `wip`, and the tracking board in a visit of its history; each still stands once in each of the two forms. The case damages 697 places in 13 ways each, 9,061 documents in all, and takes 22 to 31 s on the host of the measurements. It sets no limit of its own. · Why: one table of readers reads the fields in both places. Half of the case's time goes into `src/elements/build.js`; the copies that module makes of what an element …",
              "hash": "1e2262ad309e"
            }
          },
          {
            "state": "as-planned",
            "text": "One fault was planted for each new case, the 34 added after Quality Reviews 1 and 2 among them, seen to fail it and taken back; the record lists them.",
            "ref": "final-implementation.md#each-new-case-seen-failing",
            "excerpt": {
              "ref": "final-implementation.md#each-new-case-seen-failing",
              "heading": "Each new case seen failing",
              "paragraph": "Each new case was run in a scratch copy with one fault planted, seen to fail, and the fault taken back. For the component cases many faults were planted, one at a time, in the module under test, and the one given here failed the fewest cases beside its own. `In` is a module below `dashboards-js/src/boards/`, with the declaration the fault stands in, or `src/kinds/shipped.js`, or what else is named.",
              "hash": "39f0937e7a20"
            }
          }
        ],
        "changes": [
          {
            "what": "Its two boards share the fields of a run: the issue board holds them in `wip`, the tracking board in a visit of its history.",
            "why": "Each field still stands once in each of the two forms.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d14-the-case-of-damaged-data"
          },
          {
            "what": "When a run goes on, two more keys may go than the plan names: the words that no step had yet built what a Tile counts, and the words on how a visit's end was known while it ran.",
            "why": "A Tracer replaces the first when the branch is cut, and the second no longer holds once the visit has ended.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d15-three-cases-over-the-expected-documents"
          },
          {
            "what": "The case on the states matches a slot by its tone and its words alone.",
            "why": "The contract gives a slot no glyph.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d15-three-cases-over-the-expected-documents"
          },
          {
            "what": "The case on the Legends takes the mark of an archived system as explained by the board's own Legend.",
            "why": "The mark stands in the Tab for the Rows, and the Legend of the systems explains it.",
            "when": "Implementation",
            "ref": "1f52eb8",
            "link": "final-implementation.md#d15-three-cases-over-the-expected-documents"
          },
          {
            "what": "The kind's component files hold 69 cases more than the plan's tables list, 232 where the tables give 163. The two rounds of fixes added 34 of them, in thirteen files; the other 35 came with the implementation.",
            "why": "Some hold a part of what one case of the plan names; most hold a condition of the rules of times and of standing, what a display leaves out where its data says nothing, or the smallest record of a step. Nineteen came with the Quality Review 1 fixes and fifteen with those of Quality Review 2, which also added checks to cases that stood. The fixes for Quality Review 3 added checks alone, to cases that stood in eight files, and the one for Quality Review 4 put a check back, so no count moved. No round after the first changed any source.",
            "when": "Implementation, Quality Review 1 fixes and Quality Review 2 fixes",
            "ref": "857ffa3",
            "link": "final-implementation.md#d16-tests-beyond-the-plans-tables"
          },
          {
            "what": "The case of damaged data takes 22 to 31 s on the machine of the measurements and sets no limit of its own.",
            "why": "It makes and checks a board for each damage, and copies values at every level of a tree. The plan expects well under 30 s.",
            "when": "Implementation; measured again in the Quality Review 1 fixes",
            "ref": "cc8109e",
            "link": "final-implementation.md#d14-the-case-of-damaged-data"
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
        "summary": "The documents know two kinds of board. The README describes the repository work board and the org work board, and the CHANGELOG has no entry for the boards of an issue and of a tracking issue.",
        "evidence": [
          "`README.md:13`, `:27` and `:42` at 2447dda — two kinds of board, in the status, the table of modules and the account of the registry",
          "`README.md:117` and `:144` at 2447dda — each of the two has a section of its own"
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
            "text": "The README gains a section on the issue board.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "The repository's `README.md` and `CHANGELOG.md` say what the third kind of board is and holds, and `contract/README.md` the forms of key it adds. The line numbers are those of the baseline.",
              "hash": "f53749aa686b"
            }
          },
          {
            "text": "The CHANGELOG gains the change's entry.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "The repository's `README.md` and `CHANGELOG.md` say what the third kind of board is and holds, and `contract/README.md` the forms of key it adds. The line numbers are those of the baseline.",
              "hash": "f53749aa686b"
            }
          },
          {
            "text": "The contract's README names two more forms of selection key, an option's and that of a section of a document.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "The repository's `README.md` and `CHANGELOG.md` say what the third kind of board is and holds, and `contract/README.md` the forms of key it adds. The line numbers are those of the baseline.",
              "hash": "f53749aa686b"
            }
          },
          {
            "text": "The contract's README says how an entry with no identity in the data is keyed.",
            "ref": "plan.md#the-documents",
            "excerpt": {
              "ref": "plan.md#the-documents",
              "heading": "The documents",
              "paragraph": "The repository's `README.md` and `CHANGELOG.md` say what the third kind of board is and holds, and `contract/README.md` the forms of key it adds. The line numbers are those of the baseline.",
              "hash": "f53749aa686b"
            }
          },
          {
            "text": "The records of issues 5, 6, 8 and 9 gain dated notes where this change touches what they say.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Levels, as R-11 has them. Level 1, in the code. Level 2: nothing generated. Level 3: `README.md`, `CHANGELOG.md` and `contract/README.md`, with the texts of The documents, and the comments of `src/index.js` and `src/kinds/shipped.js`. Level 4: this plan, `consequences.md` and `final-implementation.md`.",
              "hash": "584554ac972c"
            }
          }
        ],
        "defense": "Documentation only, in words the plan gives. A reader finds the third kind in the README, and the contract's README says what the board's keys are made of. The contributing guide needs no edit, since what it says of the kinds stays true.",
        "steps": [
          {
            "id": "S8.readme",
            "what": "Write the three kinds into the README's status, table and account of the registry, and add the section on the issue board.",
            "files": [
              "README.md"
            ],
            "check": "its example runs as written",
            "link": "plan.md#s8-the-documents"
          },
          {
            "id": "S8.changelog",
            "what": "Add the kind and its fixture boards under Unreleased.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "S9: the scan of its wording finds nothing",
            "link": "plan.md#s8-the-documents"
          },
          {
            "id": "S8.contract",
            "what": "Name the two forms of selection key, and say how an entry with no identity is keyed.",
            "files": [
              "contract/README.md"
            ],
            "check": "S9: every link resolves",
            "link": "plan.md#s8-the-documents"
          },
          {
            "id": "S8.notes",
            "what": "Write the dated notes and closed marks in the records of #5, #6, #8 and #9.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/5-contract/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/6-js-elements/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/8-js-work-board/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/consequences.md"
            ],
            "check": "S9: every link and anchor resolves",
            "link": "plan.md#s8-the-documents"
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
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's section says what the kind reads and makes; its example ran as written and gave the two Tabs.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the exports, words, keys and cases the plan gives, save what Deviations names.",
              "hash": "2fcf22fa8c7c"
            }
          },
          {
            "state": "as-planned",
            "text": "An entry under Unreleased names the kind, its fixture boards and the two forms of key.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the exports, words, keys and cases the plan gives, save what Deviations names.",
              "hash": "2fcf22fa8c7c"
            }
          },
          {
            "state": "as-planned",
            "text": "`option:<row>/<id>` and `section:<path>#<anchor>` stand among the forms of selection key.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the exports, words, keys and cases the plan gives, save what Deviations names.",
              "hash": "2fcf22fa8c7c"
            }
          },
          {
            "state": "as-planned",
            "text": "Such an entry is numbered from 1 under the key of what holds its list.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the exports, words, keys and cases the plan gives, save what Deviations names.",
              "hash": "2fcf22fa8c7c"
            }
          },
          {
            "state": "as-planned",
            "text": "The four records gained notes dated 2026-12-27, and two follow-ups in the record of #9 were closed.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "Every file of File-by-file changes, with the exports, words, keys and cases the plan gives, save what Deviations names.",
              "hash": "2fcf22fa8c7c"
            }
          }
        ]
      }
    },
    {
      "id": "remaining-tabs",
      "group": "Left for later",
      "name": "The remaining Tabs",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/`",
      "gap": {
        "kind": "missing",
        "summary": "After this unit both boards stand without part of their Tabs. The Decisions, As built and Tests Tabs, the Context, and a tracking board's Landing Order Tab and the Tab of its units' runs are #11's; the Source Tab is a follow-up of the design.",
        "evidence": [
          "`../architecture.md` §11, unit 8 — the Tabs it adds, and that the expected documents of this unit grow by them",
          "`../architecture.md` §11, F7 — the Source Tab's form as elements"
        ],
        "source": "`../architecture.md` §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "tabs-next-unit",
          "name": "The remaining Tabs left to #11, and the Source Tab to the HTML board",
          "verdict": "accepted",
          "why": "The board itself lands first and the Tabs are added to it. The Source Tab shows its files as markup, which no element holds.",
          "source": "`../architecture.md` §8.1, §11",
          "link": "../architecture.md#11-decomposition"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The board's other Tabs and its Context are issue 11's.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The board's other Tabs (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them. · The same board in Kotlin: #20, then #21, held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the board from its data; nothing in the skill changes. · The template's Tab `Source`: the follow-up F7 of the architecture. · Which issues landed together, on the two work boards. Their templates say it too at the commit …",
              "hash": "71d7c018b29b"
            }
          },
          {
            "text": "The template's Tab `Source` is left to the design's follow-up F7.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The board's other Tabs (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them. · The same board in Kotlin: #20, then #21, held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the board from its data; nothing in the skill changes. · The template's Tab `Source`: the follow-up F7 of the architecture. · Which issues landed together, on the two work boards. Their templates say it too at the commit …",
              "hash": "71d7c018b29b"
            }
          }
        ],
        "defense": "Left for later: the board itself stands first, and #11 adds its Tabs to the same kind. The sixteen expected documents grow by them, and no key they hold changes.",
        "steps": [],
        "tests": [],
        "risks": [
          "The kind reads past the fields those Tabs draw, so once #11 reads them, data that makes a board today could be refused."
        ],
        "source": "plan.md, Non-goals; `consequences.md` §4",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "None of them was built: the kind has its Design and Timeline Tabs, and the others and the Context are planned in #11, which adds them to this same kind.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Six siblings have landed, [#4][i4] to [#9][i9], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "857f519425f7"
            }
          },
          {
            "state": "as-planned",
            "text": "No Source Tab was built; it stays with the design's follow-up F7.",
            "ref": "consequences.md#6-follow-ups-this-unit-leaves",
            "excerpt": {
              "ref": "consequences.md#6-follow-ups-this-unit-leaves",
              "heading": "6. Follow-ups this unit leaves",
              "paragraph": "",
              "hash": "02402842711c"
            }
          }
        ]
      }
    },
    {
      "id": "kotlin-code",
      "group": "Left for later",
      "name": "The same boards in Kotlin",
      "system": "dashboards",
      "where": "`dashboards-core/`",
      "gap": {
        "kind": "missing",
        "summary": "The Kotlin library does not exist yet, so no Kotlin code makes these boards. It is #20's, written to the expected documents this unit commits.",
        "evidence": [
          "`../architecture.md` §11, unit 17 — equal to unit 7's expected documents on both targets",
          "`../architecture.md` §3, A20 — that what one kind counts, orders, rounds and words comes out the same in both languages is still to be shown"
        ],
        "source": "`../architecture.md` §3, §11",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "kotlin-later",
          "name": "The Kotlin code left to #20",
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
            "text": "The board's Kotlin is made in issues 20 and 21, held to the expected documents this change adds.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The board's other Tabs (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them. · The same board in Kotlin: #20, then #21, held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the board from its data; nothing in the skill changes. · The template's Tab `Source`: the follow-up F7 of the architecture. · Which issues landed together, on the two work boards. Their templates say it too at the commit …",
              "hash": "71d7c018b29b"
            }
          }
        ],
        "defense": "Left for later: the Kotlin library does not exist yet. What #20 and #21 are held to is committed here, the sixteen boards' data and their expected documents, with the rules they rest on.",
        "steps": [],
        "tests": [],
        "risks": [
          "No document of the contract shows which data is refused, so the two languages could differ there."
        ],
        "source": "plan.md, Non-goals; `consequences.md` §4 and §7",
        "link": "plan.md#non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "No Kotlin code was written. The sixteen fixture boards and the expected documents that #20's and #21's must equal stand in the contract.",
            "ref": "consequences.md#4-sibling-units",
            "excerpt": {
              "ref": "consequences.md#4-sibling-units",
              "heading": "4. Sibling units",
              "paragraph": "Six siblings have landed, [#4][i4] to [#9][i9], and this unit is pinned to their files as built; every later unit is pinned to the architecture's slice. What passes at each seam is in `plan.md`; what binds each later unit:",
              "hash": "857f519425f7"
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
        "summary": "The HTML boards keep drawing from their template. Until its follow-ups land, what these boards show is written in the template and in this package, and nothing mechanical holds the two together.",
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
              "paragraph": "The board's other Tabs (the Decisions Tab, the As built Tab, the Tests Tab, a tracking board's Landing Order Tab and the Tab of its units' runs) and the Context: #11. This unit's expected documents grow by them. · The same board in Kotlin: #20, then #21, held to the expected documents this change adds. · The HTML board's own renderer. The skill's template goes on drawing the board from its data; nothing in the skill changes. · The template's Tab `Source`: the follow-up F7 of the architecture. · Which issues landed together, on the two work boards. Their templates say it too at the commit …",
              "hash": "71d7c018b29b"
            }
          }
        ],
        "defense": "Left for later: the HTML board is made from the kind's document with the design's follow-ups F2 to F4, once the data's rules stand in this repository.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then two copies of the words stand, and a change to the template does not reach this package (A1)."
        ],
        "source": "plan.md, Non-goals and Assumptions, A1",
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
              "paragraph": "The repository work board and the org work board take every part they share with the new kind from `src/boards/` in this change. No copy of a moved part stays in `src/boards/runs/`, no module there gives one on from its old place, and none is made in the new kind's folder: a system's colour, a Quality Review, a dependency, a tracking issue's progress, a visit to a step and the frame of a Tile are each drawn by one module for the three kinds. `runs/` keeps what only a board of runs draws, and the new kind imports nothing from it. · `repositoryPath`, `boardAction` and `fileAction` of …",
              "hash": "a5d7e8b7ecc1"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "none": null,
    "summary": "The third kind of board is added to `dashboards-js`: `boardKinds`, exported already, finds a kind for the data of an issue's board, a tracking issue's and a roadmap's, where it found none. What the three kinds draw alike moves to the folder any board uses, and the contract gains sixteen fixture boards with their expected documents. Nothing is published, no version moves, and the exports, the dependencies and the contract's schemas do not change.",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; its first release is #13"
    },
    "downstream": [
      {
        "who": "The remaining Tabs of this board (#11)",
        "kind": "system",
        "system": "dashboards-js-board-definitions",
        "effect": "additive",
        "summary": "They are added to this kind, after its two Tabs, on the modules as they were built, and the sixteen expected documents grow by them. What they take of the boards of runs moves up to `src/boards/`, as this unit's parts did. They are ported from the skill's template as it then stands.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The tooling (#12) and the first release (#13)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`elements` has a third kind to run, found in the same way. The release ships three kinds, the two work boards first.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The Kotlin library's units (#15 to #21)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Sixteen more documents are read and written alike, with shapes new to the expected documents, and those of #20 and #21 equal them element for element. Where the build departs from the plan, the build binds #20 and #21. Selection keys take two more forms. Nothing that binds #18 and #19 changes.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The applications (#22, #25, #26 and #29)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The issue boards that the work boards open by their keys have a kind that draws them. The fixture boards' index names twenty-one boards, and an opened key can still be one that no index holds.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The dashboards skill",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its template and scripts were not touched and keep drawing the HTML board. Until F2 to F4 land, a change to that board has this kind and its expected documents as one more place to be made.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "The repository's maintainers",
        "kind": "operator",
        "system": "dashboards",
        "effect": "additive",
        "summary": "The commands and the workflow do not change. A change to a module of `src/boards/` can alter as many as twenty-one expected documents, which are then written anew and read on every kind of board it reaches.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      }
    ],
    "adaptation": [
      {
        "who": "The repository work board and the org work board",
        "system": "dashboards-js-board-definitions",
        "need": "none",
        "summary": "They took every shared part from its new place in this same change, and their five expected documents kept every byte.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The dashboards skill",
        "system": null,
        "need": "optional",
        "summary": "The clause of its guidance on this package's kinds comes to name each of the three. Nothing here waits for it.",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ],
    "api": [
      {
        "surface": "The kind `plan-board` in `boardKinds`, for the schema `plan-board/1`",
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
        "surface": "Two forms of selection key, an option's and that of a section of a document",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "contract",
        "summary": "`option:<row>/<id>` and `section:<path>#<anchor>`, which the schema takes as it stands. A board may add a form.",
        "link": "plan.md#public-surface"
      },
      {
        "surface": "The sixteen fixture boards and their expected documents",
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
        "base": "2447dda",
        "merge": "2b0dec3",
        "from": "git"
      },
      "dumps": []
    },
    "changes": [
      {
        "entry": "downstream.2",
        "what": "#20 and #21 are held to the build where it departs from the plan: what some data makes, where a run stands, how its reviews are numbered, and what a unit and a merge are called.",
        "why": "The plan left these cases open or worded them otherwise, and the two languages could read them differently.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "entry": "downstream.0",
        "what": "#11 builds on the modules as they were built: the names they give one another, their types and what their tests share.",
        "why": "Each differs a little from the plan's lists.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "what": "The work outside a tracking board that a unit waits for is not read yet (#55): a closed issue among it is still named as holding the unit up, and a roadmap with a unit that comes after such work makes no document.",
        "why": "The skill's data gained both forms after the commits this unit was ported from.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "what": "A repair of #49, a repository named in another letter case, changes two functions of this kind too: the reader of a reference to an issue, and `referenceOf`.",
        "why": "Each compares a repository's name itself, where the plan had only the shared functions do so.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "what": "Four follow-ups added: how the two work boards count a run's reviews (#54), the work outside a tracking board (#55), the cases of real data that no fixture board shows, and what an element holds, copied once.",
        "why": "The build, its tests and its run over real data showed them. Two that the plan already named have issues of their own now, #52 and #53.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#8-the-plans-assumptions-and-follow-ups-as-built"
      },
      {
        "entry": "downstream.4",
        "what": "The follow-up on a path that ends `.kts` is gone: the skill's template and its check read it whole, as this kind does.",
        "why": "The skill changed while this unit was built. An HTML board drawn before keeps a link that leads to no file until it is drawn again.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "what": "Known gaps recorded: no test holds the review that a finished fix answered, a `qaMax` of 0 is written as a number in three texts, and more cases of real data show on none of the sixteen fixture boards.",
        "why": "Each is what the kind does as built, or what its tests do not reach, written down for the units after it.",
        "when": "Document step: reconciling the consequences",
        "link": "consequences.md#7-known-gaps"
      },
      {
        "what": "The follow-up on continuous integration is met: both runs on the change's pull request, on Linux and on Windows at Node 22.12.0, passed before the merge.",
        "why": "The build had been measured only on Linux and on a later Node.",
        "when": "#10 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "what": "The follow-up on the state boards is met: they show the registry's third kind and the shared modules under `src/boards/`.",
        "why": "They said that two kinds are shipped until the Document step brought them up to the build.",
        "when": "#10 landing",
        "link": "consequences.md#6-follow-ups-this-unit-leaves"
      }
    ]
  },
  "tests": {
    "base": "2447ddaefd56549340c98c48c64e24af2b192956",
    "updated": "2026-12-27T14:46:28Z",
    "added": [
      {
        "class": "component/boards/looks.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/looks.test.js",
        "tests": 7,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/reviews.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/reviews.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/dependencies.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/dependencies.test.js",
        "tests": 11,
        "rows": [
          "shared-parts"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/progress.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/progress.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/visits.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/visits.test.js",
        "tests": 3,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/tiles.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/tiles.test.js",
        "tests": 3,
        "rows": [
          "shared-parts"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/states.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/states.test.js",
        "tests": 7,
        "rows": [
          "data-read"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/plan-board/steps.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/steps.test.js",
        "tests": 9,
        "rows": [
          "data-read"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/read-run.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/read-run.test.js",
        "tests": 7,
        "rows": [
          "data-read"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/read.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/read.test.js",
        "tests": 14,
        "rows": [
          "data-read"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/references.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/references.test.js",
        "tests": 9,
        "rows": [
          "data-read"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/standing.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/standing.test.js",
        "tests": 20,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 20,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/history.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/history.test.js",
        "tests": 8,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/timeline.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/timeline.test.js",
        "tests": 22,
        "rows": [
          "timeline-tab"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 22,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/chain.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/chain.test.js",
        "tests": 5,
        "rows": [
          "tracking-units"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/run-parts.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/run-parts.test.js",
        "tests": 10,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/row-parts.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/row-parts.test.js",
        "tests": 11,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/stages.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/stages.test.js",
        "tests": 13,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/step-bodies.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/step-bodies.test.js",
        "tests": 15,
        "rows": [
          "header-and-wip",
          "tracking-units"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/step-panel.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/step-panel.test.js",
        "tests": 12,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/legends.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/legends.test.js",
        "tests": 9,
        "rows": [
          "header-and-wip"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/wip.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/wip.test.js",
        "tests": 14,
        "rows": [
          "header-and-wip",
          "tracking-units"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/header.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/header.test.js",
        "tests": 4,
        "rows": [
          "header-and-wip"
        ],
        "stage": "S4",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/plan-board/design.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/design.test.js",
        "tests": 14,
        "rows": [
          "design-tab"
        ],
        "stage": "Quality Review 4 fixes",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/tiles.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/tiles.test.js",
        "tests": 8,
        "rows": [
          "timeline-tab"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/timeline-tab.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/timeline-tab.test.js",
        "tests": 5,
        "rows": [
          "timeline-tab"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-27T09:06:14Z"
        }
      },
      {
        "class": "component/boards/plan-board/inspector.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/inspector.test.js",
        "tests": 10,
        "rows": [
          "design-tab"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 4,
          "at": "2026-12-27T14:46:28Z"
        }
      },
      {
        "class": "component/boards/plan-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/kind.test.js",
        "tests": 6,
        "rows": [
          "kind-registered"
        ],
        "stage": "S6",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "gating/boards/plan-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/boards/plan-board/kind.test.js",
        "tests": 8,
        "rows": [
          "fixture-boards",
          "tests"
        ],
        "stage": "S7",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/plan-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/plan-board/kind.test.js",
        "tests": 33,
        "rows": [
          "fixture-boards",
          "tests"
        ],
        "stage": "S7",
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/systems.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/systems.test.js",
        "tests": 1,
        "rows": [
          "shared-parts",
          "tests"
        ],
        "stage": "S7",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "nonfunctional/boards/plan-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "nonfunctional",
        "path": "dashboards-js/test/nonfunctional/boards/plan-board/kind.test.js",
        "tests": 5,
        "rows": [
          "tests"
        ],
        "stage": "S7",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "e2e/boards/plan-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "e2e",
        "path": "dashboards-js/test/e2e/boards/plan-board/kind.test.js",
        "tests": 1,
        "rows": [
          "tests"
        ],
        "stage": "S7",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/looks.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/looks.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/reviews.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/reviews.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/dependencies.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/dependencies.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/progress.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/progress.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/visits.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/visits.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/tiles.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/tiles.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      }
    ],
    "amended": [
      {
        "class": "component/boards/systems.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/systems.test.js",
        "tests": 7,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/parts.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/parts.test.js",
        "tests": 13,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/links.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/links.test.js",
        "tests": 21,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/reading.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/reading.test.js",
        "tests": 27,
        "rows": [
          "shared-parts"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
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
        "stage": "S6",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/clock.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/clock.test.js",
        "tests": 12,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/context.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/context.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/flow.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/flow.test.js",
        "tests": 14,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/forest.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/forest.test.js",
        "tests": 14,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/inspector.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/inspector.test.js",
        "tests": 24,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 24,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/row.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/row.test.js",
        "tests": 13,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/run.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/run.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/states.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/states.test.js",
        "tests": 7,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/tiles.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/tiles.test.js",
        "tests": 7,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/tree.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/tree.test.js",
        "tests": 8,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/runs/waits.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/runs/waits.test.js",
        "tests": 14,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/work-board/context.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/work-board/context.test.js",
        "tests": 3,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/work-board/header.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/work-board/header.test.js",
        "tests": 2,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/work-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/work-board/kind.test.js",
        "tests": 11,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/work-board/record.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/work-board/record.test.js",
        "tests": 8,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/work-board/runs.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/work-board/runs.test.js",
        "tests": 4,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/context.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/context.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/header.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/header.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/kind.test.js",
        "tests": 9,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/record.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/record.test.js",
        "tests": 3,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/repositories.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/repositories.test.js",
        "tests": 12,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "component/boards/org-work-board/weeks.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/org-work-board/weeks.test.js",
        "tests": 13,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/links.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/links.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/parts.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/parts.test.js",
        "tests": 1,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "deterministic/boards/reading.test.js",
        "module": "dashboards-js",
        "testSet": "deterministic",
        "path": "dashboards-js/test/deterministic/boards/reading.test.js",
        "tests": 8,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      },
      {
        "class": "gating/boards/work-board/kind.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/boards/work-board/kind.test.js",
        "tests": 6,
        "rows": [
          "shared-parts"
        ],
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-27T07:27:43Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "dashboards-js": {
          "gating": {
            "classes": 29,
            "tests": 160
          },
          "component": {
            "classes": 38,
            "tests": 360
          },
          "integration": {
            "classes": 3,
            "tests": 17
          },
          "deterministic": {
            "classes": 20,
            "tests": 45
          },
          "e2e": {
            "classes": 3,
            "tests": 7
          },
          "nonfunctional": {
            "classes": 6,
            "tests": 36
          }
        }
      }
    }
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
      "name": "A press on a step of a StepBar that opens that step's Tab",
      "note": "The contract first, with its constructor and the preview; then this kind, and #20's."
    },
    {
      "name": "An anchor on `openFile`, so that a reference opens its file at the section",
      "note": "The contract first; then this kind, #22 and #29."
    },
    {
      "name": "The board's other Tabs and its Context",
      "note": "#11."
    },
    {
      "name": "The same board in Kotlin",
      "note": "#20 and #21."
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
      "name": "The kind run on the issue boards of the organization's other repositories",
      "note": "With #12, whose `elements` command makes the document of any data file."
    },
    {
      "name": "The clause on this package's kinds in the skill's guidance",
      "note": "In the skill's repository, once this kind lands."
    },
    {
      "name": "Which issues landed together, said on the two work boards",
      "note": "A change of its own in this repository: the HTML boards say it and the two kinds do not.",
      "issue": 52
    },
    {
      "name": "A Row of a live work board whose issue's board stands on the default branch alone",
      "note": "A change of its own in this repository: today the Row opens a key that no index holds.",
      "issue": 53
    },
    {
      "name": "How the two work boards count a run's reviews",
      "issue": 54,
      "note": "A change of its own in this repository: a review with no verdict is not taken for the one running, and the last review is the last in the data."
    },
    {
      "name": "The work outside a tracking board that a unit waits for",
      "issue": 55,
      "note": "A change of its own in this repository, then #20: today the kind refuses one form of it and reads past the other."
    },
    {
      "name": "The cases of real data that no fixture board shows",
      "note": "#11, or a change of its own: data and an expected document, with no code to change."
    },
    {
      "name": "What an element holds, copied once",
      "note": "A change of its own in `src/elements/`: it is copied again at each level above it, which takes much of the time of the case of damaged data."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the nine stages, the shared parts, the reading of the data, every display, the sixteen fixture boards and the test plan"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the change does to the repository, what binds the later units, its follow-ups and its known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, how each point of acceptance was met, the measurements, the fixture boards and the kind over real data, and seventeen deviations from the plan"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Row of the tests gave 34 as the cases beyond the plan's list, as the as-built record does. Those 34 are the cases the two rounds of fixes added. The kind's component files hold 69 more than the plan's tables list: 232 at 857ffa3, where the tables give 163. The Row now says both; Quality Review 3 asks for the same correction in the record.",
        "when": "2026-12-27"
      },
      {
        "what": "The times recorded for the ends of the implementation stages S1 to S9, for the starts of S2 to S9 and for the start of Quality Review 1, 07:04 to 07:07 UTC on 2026-12-27, are the times at which their reports arrived, together, and not the times of the work. By the run's own clock, in UTC on that day, S1 was finished at 05:40:42, S2 at 05:53:26, S3 at 06:00:49, S4 at 06:17:57, S5 at 06:27:55, S6 at 06:29:01, S7 at 06:46:20, S8 at 06:46:50 and S9 at 07:00:13, and Quality Review 1 began at 07:05:07. The record is left as it stands, so a length of time drawn from it for these stages is not theirs.",
        "when": "2026-12-27"
      },
      {
        "what": "The Row of the tests gave 29 to 31 s for the case of damaged data, and the Row of the tracking units said that what holds a unit up is always an issue's Chip. The as-built record has 22 to 31 s, and a unit with no issue is named by its slug: both Rows now say so.",
        "when": "2026-12-27"
      },
      {
        "what": "The as-built column cited the record's section on its deviations as a whole. That section now has a heading for each deviation, and each statement and change cites its own.",
        "when": "2026-12-27"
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
    "11": "../11-js-plan-board-tabs/dashboard.html",
    "12": "../12-js-tooling/dashboard.html"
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
