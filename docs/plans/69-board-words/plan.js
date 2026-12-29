/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 69,
  "slug": "69-board-words",
  "folder": "docs/plans/69-board-words",
  "kind": "issue",
  "title": "Board words",
  "issueTitle": "Some words of the issue boards' kind say what the data does not",
  "function": "Corrects five wordings in the documents that the issue boards' kind of `dashboards-js` makes, each of which says something its board's data does not bear out, and the expected documents that change with them. It is a bug fix: no element, state or field is added. The first release of `dashboards-js` (#13) waits for it, and the kind in Kotlin (#20, #21) then does the same.",
  "status": "built",
  "sized": "2026-12-29T17:30:28Z",
  "parent": null,
  "fixOf": null,
  "branch": "fix/issue-69-board-words",
  "baseline": {
    "ref": "main",
    "sha": "a2e0643c13d4049b2b2d214cc04969db2289a38c",
    "date": "2026-12-29"
  },
  "asBuilt": {
    "sha": "9ada63b361331e73b5d8c55160a49ee975e09c14",
    "merge": "9ada63b361331e73b5d8c55160a49ee975e09c14",
    "pr": 75,
    "date": "2026-12-29",
    "at": "2026-12-29T19:11:47Z",
    "commits": [
      {
        "sha": "586a8ad",
        "at": "2026-12-29T18:06:42Z",
        "step": "plan"
      },
      {
        "sha": "f12077b",
        "at": "2026-12-29T18:07:18Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "2024bc9",
        "merge": "9ada63b",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 66,
        "add": 17684,
        "del": 4810,
        "byKind": {
          "code": {
            "files": 19,
            "add": 100,
            "del": 372
          },
          "tests": {
            "files": 10,
            "add": 129,
            "del": 29
          },
          "documents": {
            "files": 8,
            "add": 861,
            "del": 4
          },
          "boards": {
            "files": 29,
            "add": 16594,
            "del": 4405
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 36,
          "add": 17445,
          "del": 4409,
          "kinds": {
            "documents": 855,
            "boards": 20999
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 16721,
              "del": 4191,
              "kinds": {
                "documents": 855,
                "boards": 20057
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/69-board-words/",
                  "files": 5,
                  "add": 11594,
                  "del": 0,
                  "kinds": {
                    "documents": 822,
                    "boards": 10772
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-contract-and-dashboards-js/",
                  "files": 11,
                  "add": 4548,
                  "del": 4080,
                  "kinds": {
                    "documents": 33,
                    "boards": 8595
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/",
                      "files": 3,
                      "add": 4213,
                      "del": 1167,
                      "kinds": {
                        "boards": 5380
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/",
                      "files": 2,
                      "add": 15,
                      "del": 1,
                      "kinds": {
                        "documents": 16
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/",
                      "files": 1,
                      "add": 8,
                      "del": 1,
                      "kinds": {
                        "documents": 9
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/8-js-work-board/",
                      "files": 1,
                      "add": 4,
                      "del": 1,
                      "kinds": {
                        "documents": 5
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/",
                      "files": 1,
                      "add": 2,
                      "del": 1,
                      "kinds": {
                        "documents": 3
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 17,
              "add": 724,
              "del": 218,
              "kinds": {
                "boards": 942
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/dashboards-js-board-definitions/",
                  "files": 4,
                  "add": 204,
                  "del": 54,
                  "kinds": {
                    "boards": 258
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-preview/",
                  "files": 2,
                  "add": 140,
                  "del": 40,
                  "kinds": {
                    "boards": 180
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-elements/",
                  "files": 2,
                  "add": 84,
                  "del": 36,
                  "kinds": {
                    "boards": 120
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-board-kinds/",
                  "files": 2,
                  "add": 30,
                  "del": 26,
                  "kinds": {
                    "boards": 56
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/dashboards-js-tooling/",
                  "files": 2,
                  "add": 16,
                  "del": 14,
                  "kinds": {
                    "boards": 30
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "contract/",
          "files": 12,
          "add": 37,
          "del": 351,
          "kinds": {
            "code": 388
          },
          "system": "contract",
          "children": [
            {
              "path": "contract/fixtures/",
              "files": 12,
              "add": 37,
              "del": 351,
              "kinds": {
                "code": 388
              },
              "system": "contract",
              "children": [
                {
                  "path": "contract/fixtures/expected/",
                  "files": 12,
                  "add": 37,
                  "del": 351,
                  "kinds": {
                    "code": 388
                  },
                  "system": "contract",
                  "children": [
                    {
                      "path": "contract/fixtures/expected/other-owner/",
                      "files": 10,
                      "add": 33,
                      "del": 347,
                      "kinds": {
                        "code": 380
                      },
                      "system": "contract"
                    },
                    {
                      "path": "contract/fixtures/expected/example-owner/",
                      "files": 2,
                      "add": 4,
                      "del": 4,
                      "kinds": {
                        "code": 8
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
          "files": 17,
          "add": 192,
          "del": 50,
          "kinds": {
            "code": 84,
            "tests": 158
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "dashboards-js/test/",
              "files": 10,
              "add": 129,
              "del": 29,
              "kinds": {
                "tests": 158
              },
              "system": "dashboards-js",
              "children": [
                {
                  "path": "dashboards-js/test/component/",
                  "files": 9,
                  "add": 121,
                  "del": 27,
                  "kinds": {
                    "tests": 148
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/component/boards/",
                      "files": 9,
                      "add": 121,
                      "del": 27,
                      "kinds": {
                        "tests": 148
                      },
                      "system": "dashboards-js"
                    }
                  ]
                },
                {
                  "path": "dashboards-js/test/gating/",
                  "files": 1,
                  "add": 8,
                  "del": 2,
                  "kinds": {
                    "tests": 10
                  },
                  "system": "dashboards-js",
                  "children": [
                    {
                      "path": "dashboards-js/test/gating/boards/",
                      "files": 1,
                      "add": 8,
                      "del": 2,
                      "kinds": {
                        "tests": 10
                      },
                      "system": "dashboards-js"
                    }
                  ]
                }
              ]
            },
            {
              "path": "dashboards-js/src/",
              "files": 7,
              "add": 63,
              "del": 21,
              "kinds": {
                "code": 84
              },
              "system": "dashboards-js-board-definitions",
              "children": [
                {
                  "path": "dashboards-js/src/boards/",
                  "files": 7,
                  "add": 63,
                  "del": 21,
                  "kinds": {
                    "code": 84
                  },
                  "system": "dashboards-js-board-definitions",
                  "children": [
                    {
                      "path": "dashboards-js/src/boards/plan-board/",
                      "files": 6,
                      "add": 49,
                      "del": 20,
                      "kinds": {
                        "code": 69
                      },
                      "system": "dashboards-js-board-definitions"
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
          "path": "docs/plans/69-board-words/dashboard.html",
          "add": 7407,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/dashboard.html",
          "add": 1409,
          "del": 391,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/plan.js",
          "add": 1402,
          "del": 388,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/12-js-tooling/plan.json",
          "add": 1402,
          "del": 388,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-board-words/plan.js",
          "add": 1684,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-board-words/plan.json",
          "add": 1681,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/dashboard.html",
          "add": 106,
          "del": 971,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.js",
          "add": 100,
          "del": 969,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/plan.json",
          "add": 100,
          "del": 969,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/69-board-words/plan.md",
          "add": 770,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 193,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 193,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 193,
          "del": 37,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-plans/docs/plans/60-one-reader/plan.json",
          "add": 4,
          "del": 219,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 125,
          "del": 24,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/index.html",
          "add": 102,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 113,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/content.json",
          "add": 97,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-plans/docs/plans/70-every-step/plan.json",
          "add": 1,
          "del": 100,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "docs/dashboards/dashboards-js-preview/content.json",
          "add": 70,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-preview/index.html",
          "add": 70,
          "del": 20,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-elements/content.json",
          "add": 42,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-elements/index.html",
          "add": 42,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/tiles.test.js",
          "add": 48,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/69-board-words/final-implementation.md",
          "add": 52,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/clock.test.js",
          "add": 36,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/dashboards-js-board-kinds/content.json",
          "add": 15,
          "del": 13,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-board-kinds/index.html",
          "add": 15,
          "del": 13,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json",
          "add": 11,
          "del": 11,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/tiles.js",
          "add": 17,
          "del": 1,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/clock.js",
          "add": 14,
          "del": 1,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/content.json",
          "add": 8,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/dashboards-js-tooling/index.html",
          "add": 8,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/plan-board/row-entry.js",
          "add": 10,
          "del": 4,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/legends.test.js",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/dumps.js",
          "add": 7,
          "del": 6,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/dumps.test.js",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 10,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "dashboards-js/src/boards/plan-board/legends.js",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/src/boards/plan-board/standing.js",
          "add": 6,
          "del": 4,
          "bin": false,
          "kind": "code",
          "system": "dashboards-js-board-definitions"
        },
        {
          "path": "dashboards-js/test/gating/boards/plan-board/kind.test.js",
          "add": 8,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/standing.test.js",
          "add": 7,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md",
          "add": 8,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/13-writing/plan.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "code",
          "system": "contract"
        },
        {
          "path": "dashboards-js/test/component/boards/plan-board/row-entry.test.js",
          "add": 7,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "dashboards-js"
        },
        {
          "path": "docs/dashboards/dashboards-js-board-definitions/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        }
      ],
      "rest": {
        "files": 16,
        "add": 39,
        "del": 25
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
    "since": "2026-12-29T19:15:41Z",
    "updated": "2026-12-29T19:15:41Z",
    "detail": "Landed in PR #75.",
    "steps": [
      "sizing",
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
    "plan": null,
    "stages": [],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot"
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-29T19:15:41Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T17:30:28Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T17:30:28Z",
          "ended": "2026-12-29T18:07:20Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-29T17:30:28Z"
          },
          "detail": "Sized: five wordings of the board kinds that the data does not bear out, corrected in place, with the expected documents that change. The first release of dashboards-js waits for it.",
          "plan": {
            "state": "writing",
            "since": "2026-12-29T17:30:28Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T18:07:20Z",
          "ended": "2026-12-29T18:07:52Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T18:07:20Z"
          },
          "detail": "The plan corrects the five wordings with sixteen failing cases first, and takes in the members Bar of a dump and a dropped unit's own entry.",
          "branch": "fix/issue-69-board-words"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T18:07:52Z",
          "ended": "2026-12-29T18:17:30Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T18:17:05Z"
          },
          "detail": "The five wordings are corrected as planned: sixteen cases failed before the fix and pass with it, and the twelve changed documents were read in Chromium with an empty console."
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T18:17:30Z",
          "ended": "2026-12-29T18:25:15Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T18:17:30Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T18:25:15Z",
              "findings": {
                "test": 1,
                "code": 3
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Nothing is wrong on any example board. Of 1,488 tests 1,487 pass, and one is skipped: the case of a path in Windows' long form. Changes requested, with four minor findings, all answered on the spot: one in the tests and three counted as code. In the tests: no case held three details of the rule on `not yet`, and three assertions hold them now. Counted as code: a tracking board whose data names no steps can say `not recorded` of a later step at its landing, which is kept and named in the plan as a risk; the CHANGELOG and the note in the plan of #11 said too much of a dropped unit, and now say that the Landing Order still draws what depends on it; and the plan named the wrong test as the one skipped."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T18:25:15Z",
          "ended": "2026-12-29T18:28:30Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T18:25:15Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "The review found nothing wrong on any example board. Its four minor findings are answered: three assertions added, two sentences on a dropped unit limited, and two rare cases and the skipped test named in the plan.",
          "remediation": {
            "pass": 1,
            "route": "on-the-spot"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T18:25:15Z",
              "findings": {
                "test": 1,
                "code": 3
              },
              "severity": {
                "minor": 4,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "Nothing is wrong on any example board. Of 1,488 tests 1,487 pass, and one is skipped: the case of a path in Windows' long form. Changes requested, with four minor findings, all answered on the spot: one in the tests and three counted as code. In the tests: no case held three details of the rule on `not yet`, and three assertions hold them now. Counted as code: a tracking board whose data names no steps can say `not recorded` of a later step at its landing, which is kept and named in the plan as a risk; the CHANGELOG and the note in the plan of #11 said too much of a dropped unit, and now say that the Landing Order still draws what depends on it; and the plan named the wrong test as the one skipped."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T18:28:30Z",
          "ended": "2026-12-29T19:06:21Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-29T19:04:04Z",
            "note": "6 of 6 stages done"
          },
          "detail": "Document: 6 of 6 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-29T18:28:30Z",
                "finished": "2026-12-29T18:32:41Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-29T18:32:41Z",
                "finished": "2026-12-29T18:39:40Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "finished": "2026-12-29T18:39:40Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-29T18:39:40Z"
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T18:39:40Z",
                "finished": "2026-12-29T18:57:20Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T18:57:20Z",
                "finished": "2026-12-29T19:04:04Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T19:06:21Z",
          "ended": "2026-12-29T19:06:54Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T19:06:21Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T19:06:54Z",
          "ended": "2026-12-29T19:15:41Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T19:12:58Z"
          },
          "detail": "Landed in PR #75."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T18:25:15Z",
        "findings": {
          "test": 1,
          "code": 3
        },
        "severity": {
          "minor": 4,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "Nothing is wrong on any example board. Of 1,488 tests 1,487 pass, and one is skipped: the case of a path in Windows' long form. Changes requested, with four minor findings, all answered on the spot: one in the tests and three counted as code. In the tests: no case held three details of the rule on `not yet`, and three assertions hold them now. Counted as code: a tracking board whose data names no steps can say `not recorded` of a later step at its landing, which is kept and named in the plan as a risk; the CHANGELOG and the note in the plan of #11 said too much of a dropped unit, and now say that the Landing Order still draws what depends on it; and the plan named the wrong test as the one skipped."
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
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-29T18:28:30Z",
          "finished": "2026-12-29T18:32:41Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T18:32:41Z",
          "finished": "2026-12-29T18:39:40Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "finished": "2026-12-29T18:39:40Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-29T18:39:40Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T18:39:40Z",
          "finished": "2026-12-29T18:57:20Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T18:57:20Z",
          "finished": "2026-12-29T19:04:04Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the issue",
      "date": "2026-12-29",
      "ref": "https://github.com/SpartanLaboratories/.dashboards/issues/69",
      "note": "the five wordings the issue names, each found again in the code and in the expected documents at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-29",
      "ref": "plan.md#fix",
      "note": "what the plan weighed for each wording, and its two considerations, both settled the same day: a dump's members Bar and a dropped unit's own entry are corrected here too"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "the five wordings corrected in place, sixteen failing cases first, and twelve expected documents rewritten; no stage table, and no version moves"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #75",
      "note": "merged as 9ada63b"
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `fix/issue-69-board-words` cut; implementation starts"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation stage reported"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (4 minor; 1 test, 3 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile documentation current"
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
      "label": "Landed in PR #75, merge 9ada63b",
      "ref": "PR #75"
    }
  ],
  "rows": [
    {
      "id": "unit-base-words",
      "group": "Code",
      "name": "The words of a unit's base",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/dumps.js`, `mergeParts`",
      "gap": {
        "kind": "bug",
        "summary": "The part for a unit's base counts what stayed of it, and its words call that the base. `mergeParts` takes the classes removed off the base and writes the rest as \"n at the unit's base\". A unit with 6 classes at its base, one of them removed, reads \"5 at the unit's base\" beside \"6\" in the same Row.",
        "evidence": [
          "`dashboards-js/src/boards/plan-board/dumps.js:511` at a2e0643 — the value is the base less the classes removed",
          "`dashboards-js/src/boards/plan-board/dumps.js:514` at a2e0643 — the words name that value the unit's base",
          "`dashboards-js/src/boards/plan-board/legends.js:711` at a2e0643 — the Legend's entry for the part says \"classes at the unit's base\" too",
          "`contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json:7508` at a2e0643 — \"5 at the unit's base\" for a unit whose data gives 6 classes before its merge and 1 removed"
        ],
        "source": "#69, item 1",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "say-kept",
          "name": "Say the part was kept",
          "verdict": "accepted",
          "why": "`kept` stands beside `removed` and `added`, and it is true of a member that moved in from another dump too, which was at the base of the change.",
          "source": "plan.md, Fix 1",
          "link": "plan.md#1-what-stayed-of-the-base"
        },
        {
          "id": "whole-base",
          "name": "Draw the whole base count as the part",
          "verdict": "declined",
          "why": "A Bar's parts add up to what it draws, so the removed ones would be counted twice.",
          "source": "plan.md, Fix 1",
          "link": "plan.md#1-what-stayed-of-the-base"
        },
        {
          "id": "members-apart",
          "name": "File the words of a dump's members Bar as an issue of its own",
          "verdict": "declined",
          "why": "They are the same file, the same words and the same fix. The issue names the classes after each merge alone.",
          "source": "plan.md, Considerations 1",
          "link": "https://github.com/SpartanLaboratories/.dashboards/blob/f7a385efd71ff5ef4add645147859fc227bb7586/docs/plans/69-board-words/plan.md#considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "On a tracking board's classes after each merge, the part that stayed of a unit's base reads `<n> kept from the unit's base`, and its Legend `classes kept from the unit's base`.",
            "ref": "plan.md#1-what-stayed-of-the-base",
            "excerpt": {
              "ref": "plan.md#1-what-stayed-of-the-base",
              "heading": "1. What stayed of the base",
              "paragraph": "`<n> kept from the unit's base`, with the Legend `classes kept from the unit's base`; `<n> kept from the base`, with `members kept from the base`. `kept` is what stands beside `removed` and `added`, and a member that moved in from another dump was at the base of the change too. The whole base count is not drawn as the part, since a Bar's parts add up to what it draws.",
              "hash": "b4f1f9dfb33e"
            }
          },
          {
            "text": "A dump's members Bar reads `<n> kept from the base`, and its Legend `members kept from the base`.",
            "ref": "plan.md#1-what-stayed-of-the-base",
            "excerpt": {
              "ref": "plan.md#1-what-stayed-of-the-base",
              "heading": "1. What stayed of the base",
              "paragraph": "`<n> kept from the unit's base`, with the Legend `classes kept from the unit's base`; `<n> kept from the base`, with `members kept from the base`. `kept` is what stands beside `removed` and `added`, and a member that moved in from another dump was at the base of the change too. The whole base count is not drawn as the part, since a Bar's parts add up to what it draws.",
              "hash": "b4f1f9dfb33e"
            }
          }
        ],
        "defense": "A bug fix of words: the part's value is right, and its words now say what the value is. The members Bar of a dump has the same fault in the same file, `232 at the base` beside `233 → 236`, so both are corrected together.",
        "steps": [
          {
            "id": "base.cases",
            "what": "Change the three cases that hold the old words, and see them fail.",
            "files": [
              "dashboards-js/test/component/boards/plan-board/dumps.test.js",
              "dashboards-js/test/component/boards/plan-board/legends.test.js"
            ],
            "check": "the three cases fail on the code as it stands",
            "link": "plan.md#regression-test"
          },
          {
            "id": "base.words",
            "what": "Write `kept from` in the words of the two Bars and of their two Legends.",
            "files": [
              "dashboards-js/src/boards/plan-board/dumps.js",
              "dashboards-js/src/boards/plan-board/legends.js"
            ],
            "check": "`dumps.test.js` and `legends.test.js` pass",
            "link": "plan.md#1-what-stayed-of-the-base"
          }
        ],
        "tests": [
          "component — `plan-board/dumps.test.js`: a dump's members Bar and the classes after each merge",
          "component — `plan-board/legends.test.js`: the Legend of each of the two"
        ],
        "risks": [],
        "source": "plan.md, Fix 1 and Considerations 1",
        "link": "plan.md#1-what-stayed-of-the-base"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "On a tracking board's classes after each merge, the part that stayed of a unit's base was worded `<n> kept from the unit's base`, and its Legend `classes kept from the unit's base`."
          },
          {
            "state": "as-planned",
            "text": "A dump's members Bar was worded `<n> kept from the base`, and its Legend `members kept from the base`."
          }
        ],
        "files": [
          "dashboards-js/src/boards/plan-board/dumps.js",
          "dashboards-js/src/boards/plan-board/legends.js",
          "dashboards-js/test/component/boards/plan-board/dumps.test.js",
          "dashboards-js/test/component/boards/plan-board/legends.test.js"
        ],
        "commits": [
          "f7a385e",
          "11fcadd"
        ]
      }
    },
    {
      "id": "not-yet-words",
      "group": "Code",
      "name": "\"not yet\" where no step is timed",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/tiles.js`, `kpiTiles`",
      "gap": {
        "kind": "bug",
        "summary": "A Tile whose steps have no time says \"not yet\", also when the work is done. `kpiTiles` writes the words from the missing tracer alone and does not read whether the Rows are built, so a finished board reads \"Branch + Implementation · not yet\". The issue leaves open whether the HTML board, whose words these are too, changes with it.",
        "evidence": [
          "`dashboards-js/src/boards/plan-board/tiles.js:317` at a2e0643 — \"not yet\" is written for every Tile that has steps and no tracer",
          "`contract/fixtures/expected/example-owner/example-repo/docs/plans/38-empty-greeting/plan.json:10608` at a2e0643 — \"Branch + Implementation · not yet\" on a board whose status is built and whose every Row has its outcome",
          "`contract/fixtures/expected/other-owner/!.example-boards/docs/plans/18-reader-cache/plan.json:1829` at a2e0643 — \"Sizing + Research · not yet\" on a tracking board whose units have all landed",
          "`dashboards-js/test/component/boards/plan-board/tiles.test.js:333` at a2e0643 — the component case holds the words on a board at its last step"
        ],
        "source": "#69, item 2",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "by-step-list",
          "name": "Decide by the run's list of steps",
          "verdict": "accepted",
          "why": "It tells apart a step still to come from one the run is past, one it does not have, and any step of a run that is over.",
          "source": "plan.md, Fix 2",
          "link": "plan.md#2-not-yet-and-not-recorded"
        },
        {
          "id": "finished-boards-only",
          "name": "Tell only a finished board apart",
          "verdict": "declined",
          "why": "A running board past its steps would still say not yet.",
          "source": "plan.md, Fix 2",
          "link": "plan.md#2-not-yet-and-not-recorded"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A Tile with no visit of its steps says `not yet` only while its run is not over and one of those steps is at or after the step the run is at.",
            "ref": "plan.md#2-not-yet-and-not-recorded",
            "excerpt": {
              "ref": "plan.md#2-not-yet-and-not-recorded",
              "heading": "2. Not yet, and not recorded",
              "paragraph": "`<steps> · not yet` while the run is not over and one of the Tile's steps stands, in the run's list of steps, at or after the step the run is at (a halted or escalated run is at the step it goes back to). Else `<steps> · not recorded`: the run is past them, over, or has no such step. Telling only a finished board apart would leave a running one, past its steps, saying `not yet`.",
              "hash": "9850eb96801f"
            }
          },
          {
            "text": "Otherwise it says `not recorded`.",
            "ref": "plan.md#2-not-yet-and-not-recorded",
            "excerpt": {
              "ref": "plan.md#2-not-yet-and-not-recorded",
              "heading": "2. Not yet, and not recorded",
              "paragraph": "`<steps> · not yet` while the run is not over and one of the Tile's steps stands, in the run's list of steps, at or after the step the run is at (a halted or escalated run is at the step it goes back to). Else `<steps> · not recorded`: the run is past them, over, or has no such step. Telling only a finished board apart would leave a running one, past its steps, saying `not yet`.",
              "hash": "9850eb96801f"
            }
          }
        ],
        "defense": "A bug fix of words: `not yet` promises a visit, so it stands only while the run may still make one. A halted or escalated run is read at the step it goes back to. A visit with no time is another case and keeps its Tracer, which reads `—`.",
        "steps": [
          {
            "id": "notyet.cases",
            "what": "Change the case that holds `not yet` on a landed board, and add one for each place a run can stand.",
            "files": [
              "dashboards-js/test/component/boards/plan-board/tiles.test.js"
            ],
            "check": "both cases fail on the code as it stands",
            "link": "plan.md#regression-test"
          },
          {
            "id": "notyet.words",
            "what": "Choose the words from the run's list of steps, the step it stands at and whether it is over.",
            "files": [
              "dashboards-js/src/boards/plan-board/tiles.js"
            ],
            "check": "`tiles.test.js` passes",
            "link": "plan.md#2-not-yet-and-not-recorded"
          }
        ],
        "tests": [
          "component — `plan-board/tiles.test.js`: before the steps, past them, halted on either side of them, landed, cancelled, abandoned, and a step the run does not have"
        ],
        "risks": [
          "A run at a step that its own list of steps does not name reads `not yet`, as today."
        ],
        "source": "plan.md, Fix 2 and Risks",
        "link": "plan.md#2-not-yet-and-not-recorded"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "A Tile with no visit of its steps kept `not yet` only where its run was not over and one of those steps was at or after the step the run stood at. The new case of `tiles.test.js` was made to hold two more details of it than planned.",
            "ref": "final-implementation.md#d1-three-more-assertions-in-the-new-case-of-the-tracers-words",
            "excerpt": {
              "ref": "final-implementation.md#d1-three-more-assertions-in-the-new-case-of-the-tracers-words",
              "heading": "D1. Three more assertions in the new case of the Tracers' words",
              "paragraph": "Plan: Regression test, the new case of `plan-board/tiles.test.js`. · Built: the case holds too that the step a run not yet started is about to take reads `not yet`, that a run whose list holds one of a Tile's two steps reads `not yet` short of it, and that a step the list does not hold reads `not recorded` before the run starts. · Why: the case as planned held none of these edges of the rule.",
              "hash": "ce3637ff009d"
            }
          },
          {
            "state": "amended",
            "text": "Everywhere else the Tile was made to say `not recorded`. The new case holds one more detail of that than planned: a step the run's list does not hold, before the run starts.",
            "ref": "final-implementation.md#d1-three-more-assertions-in-the-new-case-of-the-tracers-words",
            "excerpt": {
              "ref": "final-implementation.md#d1-three-more-assertions-in-the-new-case-of-the-tracers-words",
              "heading": "D1. Three more assertions in the new case of the Tracers' words",
              "paragraph": "Plan: Regression test, the new case of `plan-board/tiles.test.js`. · Built: the case holds too that the step a run not yet started is about to take reads `not yet`, that a run whose list holds one of a Tile's two steps reads `not yet` short of it, and that a step the list does not hold reads `not recorded` before the run starts. · Why: the case as planned held none of these edges of the rule.",
              "hash": "ce3637ff009d"
            }
          }
        ],
        "files": [
          "dashboards-js/src/boards/plan-board/tiles.js",
          "dashboards-js/test/component/boards/plan-board/tiles.test.js"
        ],
        "commits": [
          "f7a385e",
          "11fcadd"
        ],
        "changes": [
          {
            "what": "The new case of `tiles.test.js` holds three assertions more than the plan's: the step a run is about to take, a run whose list holds one of a Tile's two steps, and a step the list does not hold before the run starts.",
            "why": "The review found that no case held these three details of the rule.",
            "when": "Correction of Quality Review 1",
            "ref": "f7a385e",
            "link": "final-implementation.md#d1-three-more-assertions-in-the-new-case-of-the-tracers-words"
          },
          {
            "what": "Two rare cases say less than they could, and the code keeps both. A halted or escalated run that records neither the step it goes back to nor its last one reads `not yet` of every step its list holds. A tracking board whose data names no steps takes the order of an issue's run, so while its plan lands the Tile `As built` reads `not recorded` of an implementation still to come.",
            "why": "The review met the second. Every fixture tracking board names its steps, and that board's steps line and Timeline take the same order. Both are known gaps in the consequences of #10.",
            "when": "Correction of Quality Review 1",
            "ref": "f7a385e",
            "link": "../1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md#7-known-gaps"
          }
        ]
      }
    },
    {
      "id": "review-result-words",
      "group": "Code",
      "name": "\"minor findings only\" on a review answered on the spot",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/tiles.js`, `resultOf`",
      "gap": {
        "kind": "bug",
        "summary": "A review answered on the spot is said to have found minor findings only, whatever it found. `resultOf` gives \"minor\" for that route before it looks at the severities, so the words can stand over a count that has other findings in it. The issue leaves open whether the HTML board, whose words these are too, changes with it.",
        "evidence": [
          "`dashboards-js/src/boards/plan-board/tiles.js:223` at a2e0643 — the route alone is enough for \"minor\"",
          "`dashboards-js/src/boards/plan-board/states.js:170` at a2e0643 — the result's words are \"minor findings only\"",
          "`contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json:8315` at a2e0643 — \"Quality Review 1: minor findings only\", while line 8394 gives the same review 4 findings, 3 minor and 1 other",
          "`dashboards-js/src/boards/plan-board/record-tab.js:163` at a2e0643 — the record of a tracking board's units takes its result from the same function",
          "`dashboards-js/test/component/boards/plan-board/tiles.test.js:211` at a2e0643 — the component case holds the words for a review with no finding recorded"
        ],
        "source": "#69, item 3",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "change-word",
          "name": "Change the result's word",
          "verdict": "accepted",
          "why": "The new word is true of every review that takes the result, one fixed on the spot among them.",
          "source": "plan.md, Fix 3",
          "link": "plan.md#3-the-word-of-a-minor-result"
        },
        {
          "id": "change-rule",
          "name": "Give other findings to a review fixed on the spot",
          "verdict": "declined",
          "why": "It changes the slot's tone and claims other findings where none are recorded.",
          "source": "plan.md, Fix 3",
          "link": "plan.md#3-the-word-of-a-minor-result"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The `minor` review result reads `minor findings only, or an on-the-spot fix` wherever it is named.",
            "ref": "plan.md#3-the-word-of-a-minor-result",
            "excerpt": {
              "ref": "plan.md#3-the-word-of-a-minor-result",
              "heading": "3. The word of a minor result",
              "paragraph": "`minor findings only, or an on-the-spot fix`, wherever the result is named: the slot, the Legend, a run's record and the landed runs. The rule and the tone stay: giving `other findings` to a review fixed on the spot would change the slot's tone, and claim other findings of one whose findings are not recorded.",
              "hash": "5285f3a2b12a"
            }
          },
          {
            "text": "The rule that gives the result, and its tone, stay as they are.",
            "ref": "plan.md#3-the-word-of-a-minor-result",
            "excerpt": {
              "ref": "plan.md#3-the-word-of-a-minor-result",
              "heading": "3. The word of a minor result",
              "paragraph": "`minor findings only, or an on-the-spot fix`, wherever the result is named: the slot, the Legend, a run's record and the landed runs. The rule and the tone stay: giving `other findings` to a review fixed on the spot would change the slot's tone, and claim other findings of one whose findings are not recorded.",
              "hash": "5285f3a2b12a"
            }
          }
        ],
        "defense": "A bug fix of one word in the table of results. The slot, the Legend, a run's record and the landed runs all read it from there, so one edit corrects each of them.",
        "steps": [
          {
            "id": "minor.cases",
            "what": "Change the cases that hold the old word, and see them fail.",
            "files": [
              "dashboards-js/test/component/boards/plan-board/tiles.test.js",
              "dashboards-js/test/component/boards/plan-board/record-tab.test.js",
              "dashboards-js/test/component/boards/plan-board/states.test.js",
              "dashboards-js/test/gating/boards/plan-board/kind.test.js"
            ],
            "check": "the six cases fail on the code as it stands",
            "link": "plan.md#regression-test"
          },
          {
            "id": "minor.word",
            "what": "Write the new word in the table of review results.",
            "files": [
              "dashboards-js/src/boards/plan-board/states.js"
            ],
            "check": "the four files' cases pass",
            "link": "plan.md#3-the-word-of-a-minor-result"
          }
        ],
        "tests": [
          "component — `plan-board/tiles.test.js` (three cases), `plan-board/record-tab.test.js` and `plan-board/states.test.js`: the word on the slot, in the Legend and in a run's record",
          "gating — `plan-board/kind.test.js`: the slot `tile/reviews/bar/2` of a fixture board"
        ],
        "risks": [
          "The word is longer than the old one, and wraps in a Tile's Legend."
        ],
        "source": "plan.md, Fix 3 and Risks",
        "link": "plan.md#3-the-word-of-a-minor-result"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The `minor` review result was worded `minor findings only, or an on-the-spot fix` wherever it is named."
          },
          {
            "state": "as-planned",
            "text": "The rule that gives the result, and its tone, were left as they were."
          }
        ],
        "files": [
          "dashboards-js/src/boards/plan-board/states.js",
          "dashboards-js/test/component/boards/plan-board/tiles.test.js",
          "dashboards-js/test/component/boards/plan-board/record-tab.test.js",
          "dashboards-js/test/component/boards/plan-board/states.test.js",
          "dashboards-js/test/gating/boards/plan-board/kind.test.js"
        ],
        "commits": [
          "f7a385e",
          "11fcadd"
        ]
      }
    },
    {
      "id": "dropped-blocker",
      "group": "Code",
      "name": "A dropped unit among the blockers",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/plan-board/standing.js`, `openBlockers`",
      "gap": {
        "kind": "bug",
        "summary": "A unit that was dropped still reads as one the next unit waits for. `openBlockers` keeps every blocker that has not landed, and a dropped unit never lands. What holds a roadmap's unit back is read otherwise in the same file: there a dropped unit holds nothing.",
        "evidence": [
          "`dashboards-js/src/boards/plan-board/standing.js:497` at a2e0643 — a blocker is left out only where its state says it has landed",
          "`dashboards-js/src/boards/plan-board/standing.js:521` at a2e0643 — `heldBy` leaves a dropped unit out",
          "`dashboards-js/src/boards/plan-board/wip.js:337` at a2e0643 — the Card of the unit up next says it starts once its blockers have landed",
          "`contract/fixtures/expected/other-owner/example-plans/docs/plans/60-one-reader/plan.json:2838` at a2e0643 — the unit up next is blocked by example-parts#10, a unit the board's data gives as dropped, the only blocker still shown",
          "`contract/fixtures/expected/other-owner/example-plans/docs/plans/70-every-step/plan.json` at a2e0643 — the unit up next names a dropped unit, #89, among its blockers too",
          "`dashboards-js/test/component/boards/plan-board/standing.test.js` at a2e0643 — the component case of `openBlockers` has no dropped unit"
        ],
        "source": "#69, item 4",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "leave-out",
          "name": "Leave the dropped unit out of the blockers",
          "verdict": "accepted",
          "why": "It will never land, and `heldBy` in the same file leaves a dropped unit out already.",
          "source": "plan.md, Fix 4",
          "link": "plan.md#4-a-dropped-unit"
        },
        {
          "id": "list-as-dropped",
          "name": "Keep it listed and marked as dropped",
          "verdict": "declined",
          "why": "A listed blocker reads as one to wait for, and the line has no place for its state.",
          "source": "the plan's acceptance, 2026-12-29",
          "link": null
        },
        {
          "id": "own-entry-left",
          "name": "Leave the dropped unit's own entry as it is",
          "verdict": "declined",
          "why": "The next unit would be blocked by nothing while the dropped unit's entry says it blocks it. The issue names `openBlockers` alone.",
          "source": "plan.md, Considerations 2",
          "link": "https://github.com/SpartanLaboratories/.dashboards/blob/f7a385efd71ff5ef4add645147859fc227bb7586/docs/plans/69-board-words/plan.md#considerations"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A dropped unit is left out of what blocks a unit up next.",
            "ref": "plan.md#4-a-dropped-unit",
            "excerpt": {
              "ref": "plan.md#4-a-dropped-unit",
              "heading": "4. A dropped unit",
              "paragraph": "A unit is dropped where its Row records `asBuilt.state: \"dropped\"` (\"not built, with the reason\"). A unit whose run was cancelled keeps the state its Row records and stays a blocker: its issue can still land. A deferred unit and one left for later stay blockers: their work may still land, elsewhere or later.",
              "hash": "4b49e825055b"
            }
          },
          {
            "text": "A dropped unit's own entry draws no `blocks · enables`.",
            "ref": "plan.md#4-a-dropped-unit",
            "excerpt": {
              "ref": "plan.md#4-a-dropped-unit",
              "heading": "4. A dropped unit",
              "paragraph": "A unit is dropped where its Row records `asBuilt.state: \"dropped\"` (\"not built, with the reason\"). A unit whose run was cancelled keeps the state its Row records and stays a blocker: its issue can still land. A deferred unit and one left for later stay blockers: their work may still land, elsewhere or later.",
              "hash": "4b49e825055b"
            }
          },
          {
            "text": "A dropped unit's dumps read `Not recorded: the unit was dropped.`",
            "ref": "plan.md#4-a-dropped-unit",
            "excerpt": {
              "ref": "plan.md#4-a-dropped-unit",
              "heading": "4. A dropped unit",
              "paragraph": "A unit is dropped where its Row records `asBuilt.state: \"dropped\"` (\"not built, with the reason\"). A unit whose run was cancelled keeps the state its Row records and stays a blocker: its issue can still land. A deferred unit and one left for later stay blockers: their work may still land, elsewhere or later.",
              "hash": "4b49e825055b"
            }
          },
          {
            "text": "A deferred unit, one left for later and one whose run was cancelled stay blockers.",
            "ref": "plan.md#4-a-dropped-unit",
            "excerpt": {
              "ref": "plan.md#4-a-dropped-unit",
              "heading": "4. A dropped unit",
              "paragraph": "A unit is dropped where its Row records `asBuilt.state: \"dropped\"` (\"not built, with the reason\"). A unit whose run was cancelled keeps the state its Row records and stays a blocker: its issue can still land. A deferred unit and one left for later stay blockers: their work may still land, elsewhere or later.",
              "hash": "4b49e825055b"
            }
          }
        ],
        "defense": "A bug fix: a unit is dropped where its Row records that state, and such a unit never lands. The four places that read `openBlockers` change with it: the header's line, the Card up next, Final state and Design. The dropped unit's own entry is corrected too, so that the two ends of a dependency say the same.",
        "steps": [
          {
            "id": "dropped.cases",
            "what": "Add a dropped and a deferred blocker to the cases, a Card up next behind a dropped unit, and a dropped unit's own entry.",
            "files": [
              "dashboards-js/test/component/boards/plan-board/standing.test.js",
              "dashboards-js/test/component/boards/plan-board/wip.test.js",
              "dashboards-js/test/component/boards/plan-board/row-entry.test.js"
            ],
            "check": "the three cases fail on the code as it stands",
            "link": "plan.md#regression-test"
          },
          {
            "id": "dropped.blockers",
            "what": "Leave a dropped unit out of the open blockers.",
            "files": [
              "dashboards-js/src/boards/plan-board/standing.js"
            ],
            "check": "`standing.test.js` and `wip.test.js` pass",
            "link": "plan.md#4-a-dropped-unit"
          },
          {
            "id": "dropped.entry",
            "what": "Draw no `blocks · enables` on a dropped unit's entry, and say of its dumps that the unit was dropped.",
            "files": [
              "dashboards-js/src/boards/plan-board/row-entry.js"
            ],
            "check": "`row-entry.test.js` passes",
            "link": "plan.md#4-a-dropped-unit"
          }
        ],
        "tests": [
          "component — `plan-board/standing.test.js`: a landed and a dropped blocker are left out, a deferred one stays",
          "component — `plan-board/wip.test.js`: the Card up next behind a dropped blocker reads `Not started.`",
          "component — `plan-board/row-entry.test.js`: a dropped unit's entry"
        ],
        "risks": [
          "A dropped unit's entry no longer lists the units that record it under `blocks · enables`; `What waits on it` still does."
        ],
        "source": "plan.md, Fix 4, Risks and Considerations 2",
        "link": "plan.md#4-a-dropped-unit"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "A dropped unit was left out of what blocks a unit up next."
          },
          {
            "state": "as-planned",
            "text": "A dropped unit's own entry was drawn with no `blocks · enables`."
          },
          {
            "state": "as-planned",
            "text": "A dropped unit's dumps were made to read `Not recorded: the unit was dropped.`"
          },
          {
            "state": "as-planned",
            "text": "A deferred unit, one left for later and one whose run was cancelled were kept as blockers."
          }
        ],
        "files": [
          "dashboards-js/src/boards/plan-board/standing.js",
          "dashboards-js/src/boards/plan-board/row-entry.js",
          "dashboards-js/test/component/boards/plan-board/standing.test.js",
          "dashboards-js/test/component/boards/plan-board/wip.test.js",
          "dashboards-js/test/component/boards/plan-board/row-entry.test.js"
        ],
        "commits": [
          "f7a385e",
          "11fcadd"
        ]
      }
    },
    {
      "id": "cut-visit-words",
      "group": "Code",
      "name": "The length of a visit cut by the clock's window",
      "system": "dashboards-js-board-definitions",
      "where": "`dashboards-js/src/boards/clock.js`, `barParts`",
      "gap": {
        "kind": "bug",
        "summary": "A visit that runs past the clock's window is drawn cut and labelled whole. `barParts` gives the part the length that lies inside the window and writes the length of the whole visit beside it. The clock is shared: the kinds of the two work boards draw it from the same file.",
        "evidence": [
          "`dashboards-js/src/boards/clock.js:254` at a2e0643 — the part's value is the visit cut to the window",
          "`dashboards-js/src/boards/clock.js:255` at a2e0643 — its words give the whole visit's length",
          "`contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json:13797` at a2e0643 — a part of 12,000 seconds, 3 h 20 min, reads \"Implementation: 7 h 30 min\"",
          "`contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json:13540` at a2e0643 — a visit that ended as the window begins has a part of no length that reads \"Implementation: 4 h 30 min\"",
          "`dashboards-js/test/component/boards/clock.test.js` at a2e0643 — the case that cuts a run at a window's edge holds \"implementation: 2 h\" on a part of 3,600 seconds"
        ],
        "source": "#69, item 5",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "both-lengths",
          "name": "Say both lengths",
          "verdict": "accepted",
          "why": "The part's length is what the Bar draws, and the whole length says that the visit was longer.",
          "source": "plan.md, Fix 5",
          "link": "plan.md#5-a-visit-the-window-cuts"
        },
        {
          "id": "part-only",
          "name": "Say only the part's length",
          "verdict": "declined",
          "why": "It hides that the visit was longer.",
          "source": "plan.md, Fix 5",
          "link": "plan.md#5-a-visit-the-window-cuts"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A visit that the clock's window cuts reads `<part> of <whole> in this window`, on every board that draws the clock.",
            "ref": "plan.md#5-a-visit-the-window-cuts",
            "excerpt": {
              "ref": "plan.md#5-a-visit-the-window-cuts",
              "heading": "5. A visit the window cuts",
              "paragraph": "`<step>: <part> of <whole> in this window`, both as `spanWords` writes them; where the two read alike, as for every visit that is not cut, the whole alone, as now. The part's length alone would hide that the visit was longer. `clock.js` serves all three kinds. A visit that ends at a window's first second reads `under 1 min of … in this window`, as a visit of no length reads `under 1 min`. The Legend (`a segment: one visit to a step …`) stays.",
              "hash": "651a0f033511"
            }
          },
          {
            "text": "Where the two lengths read alike, the whole length stands alone.",
            "ref": "plan.md#5-a-visit-the-window-cuts",
            "excerpt": {
              "ref": "plan.md#5-a-visit-the-window-cuts",
              "heading": "5. A visit the window cuts",
              "paragraph": "`<step>: <part> of <whole> in this window`, both as `spanWords` writes them; where the two read alike, as for every visit that is not cut, the whole alone, as now. The part's length alone would hide that the visit was longer. `clock.js` serves all three kinds. A visit that ends at a window's first second reads `under 1 min of … in this window`, as a visit of no length reads `under 1 min`. The Legend (`a segment: one visit to a step …`) stays.",
              "hash": "651a0f033511"
            }
          }
        ],
        "defense": "A bug fix of words: the part's value stays the time inside the window. `clock.js` serves all three kinds of board, so one edit corrects each. A visit that no window cuts reads as it did.",
        "steps": [
          {
            "id": "cut.cases",
            "what": "Change the case that cuts a run at a window's edge, and add one for a visit cut at either end and one cut by seconds.",
            "files": [
              "dashboards-js/test/component/boards/clock.test.js"
            ],
            "check": "both cases fail on the code as it stands",
            "link": "plan.md#regression-test"
          },
          {
            "id": "cut.words",
            "what": "Write how much of the visit stands in the window beside its whole length, where the two read otherwise.",
            "files": [
              "dashboards-js/src/boards/clock.js"
            ],
            "check": "`clock.test.js` passes",
            "link": "plan.md#5-a-visit-the-window-cuts"
          }
        ],
        "tests": [
          "component — `clock.test.js`: a visit cut at its start, at its end and by seconds, and the same visits where nothing cuts them"
        ],
        "risks": [
          "The Kotlin definitions of the two work boards (#18, #19) draw the same clock, and no fixture of theirs cuts a visit: each needs a case of its own."
        ],
        "source": "plan.md, Fix 5 and Risks",
        "link": "plan.md#5-a-visit-the-window-cuts"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "A visit that the clock's window cuts was worded `<part> of <whole> in this window`, on every board that draws the clock."
          },
          {
            "state": "as-planned",
            "text": "Where the two lengths read alike, the whole length was left to stand alone."
          }
        ],
        "files": [
          "dashboards-js/src/boards/clock.js",
          "dashboards-js/test/component/boards/clock.test.js"
        ],
        "commits": [
          "f7a385e",
          "11fcadd"
        ]
      }
    },
    {
      "id": "expected-documents",
      "group": "Tests",
      "name": "The expected documents that hold these words",
      "system": "contract",
      "where": "`contract/fixtures/expected/`",
      "gap": {
        "kind": "bug",
        "summary": "The expected documents hold all five wordings as right, so a correction in the code fails against them until they change with it. They are the contract's: the kind in Kotlin is held to the same documents.",
        "evidence": [
          "`dashboards-js/test/gating/boards/plan-board/kind.test.js:800` at a2e0643 — the document the kind makes of each fixture board has to equal the expected one",
          "`contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json:7508` at a2e0643 — holds the words of a unit's base, and at line 13797 those of a cut visit",
          "`contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json:8315` at a2e0643 — holds \"minor findings only\" over a review with another finding",
          "`contract/fixtures/expected/example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting/plan.json:10332` at a2e0643 — holds \"not yet\" on a board that is built",
          "`contract/fixtures/expected/other-owner/example-plans/docs/plans/60-one-reader/plan.json:2838` at a2e0643 — holds a dropped unit as a blocker of the unit up next"
        ],
        "source": "#69, Proposed fix",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "written-and-read",
          "name": "Write them with `write-expected.js`, and read every changed place in a browser",
          "verdict": "accepted",
          "why": "The script writes each document from the kind's own output, and a second run changes none; the reading holds the words against the data.",
          "source": "plan.md, The expected documents",
          "link": "plan.md#the-expected-documents"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Twelve expected documents are rewritten by `write-expected.js`, and those of the two work boards stay as they are.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "Run `node test/gating/boards/write-expected.js` from `dashboards-js/`; a second run changes none. Twelve documents change, +37 −351 lines. The five of the two work boards do not: each draws a clock and none cuts a visit, so the case in `clock.test.js` holds item 5 for them.",
              "hash": "665a14709979"
            }
          },
          {
            "text": "Each changed document is drawn with the preview and read in a browser before the commit.",
            "ref": "plan.md#the-expected-documents",
            "excerpt": {
              "ref": "plan.md#the-expected-documents",
              "heading": "The expected documents",
              "paragraph": "Run `node test/gating/boards/write-expected.js` from `dashboards-js/`; a second run changes none. Twelve documents change, +37 −351 lines. The five of the two work boards do not: each draws a clock and none cuts a visit, so the case in `clock.test.js` holds item 5 for them.",
              "hash": "665a14709979"
            }
          }
        ],
        "defense": "The documents change only where the five corrections reach them. Most lines go from two tracking boards, which lose the elements of a blocker that is none. No work board's fixture cuts a visit, so the cases of `clock.test.js` hold that correction for them.",
        "steps": [
          {
            "id": "expected.write",
            "what": "Run `write-expected.js`, and once more to see that nothing changes.",
            "files": [
              "contract/fixtures/expected/"
            ],
            "check": "twelve documents change, and the second run changes none",
            "link": "plan.md#the-expected-documents"
          },
          {
            "id": "expected.read",
            "what": "Draw each of the twelve with the preview into a folder outside the repository, and read each changed place in Chromium.",
            "check": "every changed place says what its data says, and the console stays empty",
            "link": "plan.md#the-expected-documents"
          }
        ],
        "tests": [
          "gating — `plan-board/kind.test.js`: the document the kind makes of each fixture board equals the expected one"
        ],
        "risks": [
          "The Kotlin kinds of the issue boards (#20, #21) are held to the same documents."
        ],
        "source": "plan.md, The expected documents and Risks",
        "link": "plan.md#the-expected-documents"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "Twelve expected documents were rewritten, and those of the two work boards stayed as they were."
          },
          {
            "state": "as-planned",
            "text": "The twelve changed documents were read in Chromium, and the console stayed empty."
          }
        ],
        "files": [
          "contract/fixtures/expected/example-owner/example-app/docs/plans/36-greeting-checks/38-empty-greeting/plan.json",
          "contract/fixtures/expected/example-owner/example-repo/docs/plans/38-empty-greeting/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/11-record-form/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/12-index/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/13-writing/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/15-export/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/10-vault/16-old-format/plan.json",
          "contract/fixtures/expected/other-owner/!.example-boards/docs/plans/18-reader-cache/plan.json",
          "contract/fixtures/expected/other-owner/example-books/docs/plans/2-page-reader/plan.json",
          "contract/fixtures/expected/other-owner/example-parts/docs/plans/3-parts-form/plan.json",
          "contract/fixtures/expected/other-owner/example-plans/docs/plans/60-one-reader/plan.json",
          "contract/fixtures/expected/other-owner/example-plans/docs/plans/70-every-step/plan.json"
        ],
        "commits": [
          "f7a385e"
        ]
      }
    },
    {
      "id": "changelog-and-note",
      "group": "Documents",
      "name": "The CHANGELOG and the earlier plan",
      "system": "dashboards",
      "where": "`CHANGELOG.md`, `docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md`",
      "gap": {
        "kind": "missing",
        "summary": "Neither document says that these words change. The CHANGELOG has no `Fixed` heading under `Unreleased`, and the plan of #11 does not name the new words where it lists what is said otherwise than the HTML board's template.",
        "evidence": [
          "`CHANGELOG.md:10-80` at a2e0643 — `Unreleased` holds `Added` and `Changed` alone",
          "`docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md:1831-1886` at a2e0643 — what is left out and what is said otherwise, with none of the five wordings"
        ],
        "source": "plan.md, The CHANGELOG and the earlier plan",
        "link": "plan.md#the-changelog-and-the-earlier-plan"
      },
      "options": [
        {
          "id": "entry-and-note",
          "name": "A `Fixed` entry in the CHANGELOG, and a dated note in the plan of #11",
          "verdict": "accepted",
          "why": "The plan of #11 is where the differences from the HTML board's template are listed, and a dated note keeps what it said.",
          "source": "plan.md, The CHANGELOG and the earlier plan",
          "link": "plan.md#the-changelog-and-the-earlier-plan"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The CHANGELOG gains a `Fixed` entry under `Unreleased` that names each of the corrected wordings.",
            "ref": "plan.md#the-changelog-and-the-earlier-plan",
            "excerpt": {
              "ref": "plan.md#the-changelog-and-the-earlier-plan",
              "heading": "The CHANGELOG and the earlier plan",
              "paragraph": "A `Fixed` entry under `Unreleased`, and a dated note where the plan of #11 lists what is said otherwise than the HTML board's template, which has `not yet` and `minor findings only` and follows in a change of its own. The README needs no change: no command, dependency or shape of the project changes.",
              "hash": "2a6d96f6f1e7"
            }
          },
          {
            "text": "The plan of #11 takes a dated note where it lists what is said otherwise than the HTML board's template.",
            "ref": "plan.md#the-changelog-and-the-earlier-plan",
            "excerpt": {
              "ref": "plan.md#the-changelog-and-the-earlier-plan",
              "heading": "The CHANGELOG and the earlier plan",
              "paragraph": "A `Fixed` entry under `Unreleased`, and a dated note where the plan of #11 lists what is said otherwise than the HTML board's template, which has `not yet` and `minor findings only` and follows in a change of its own. The README needs no change: no command, dependency or shape of the project changes.",
              "hash": "2a6d96f6f1e7"
            }
          },
          {
            "text": "The README stays as it is.",
            "ref": "plan.md#the-changelog-and-the-earlier-plan",
            "excerpt": {
              "ref": "plan.md#the-changelog-and-the-earlier-plan",
              "heading": "The CHANGELOG and the earlier plan",
              "paragraph": "A `Fixed` entry under `Unreleased`, and a dated note where the plan of #11 lists what is said otherwise than the HTML board's template, which has `not yet` and `minor findings only` and follows in a change of its own. The README needs no change: no command, dependency or shape of the project changes.",
              "hash": "2a6d96f6f1e7"
            }
          }
        ],
        "defense": "Docs only: the words of the documents a reader draws from change, so the CHANGELOG says so. No command, dependency or shape of the project changes, so the README needs nothing.",
        "steps": [
          {
            "id": "docs.changelog",
            "what": "Add the `Fixed` entry under `Unreleased`.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#the-changelog-and-the-earlier-plan"
          },
          {
            "id": "docs.note",
            "what": "Add the dated note below the list of what is said otherwise.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md"
            ],
            "link": "plan.md#the-changelog-and-the-earlier-plan"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md, The CHANGELOG and the earlier plan",
        "link": "plan.md#the-changelog-and-the-earlier-plan"
      },
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "state": "amended",
            "text": "The CHANGELOG gained a `Fixed` entry under `Unreleased` that names each of the corrected wordings. Of a dropped unit it says that it is no longer listed as blocking the next one, and that the Landing Order still draws what depends on it as recorded.",
            "ref": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit",
              "heading": "D2. What the CHANGELOG and the note in the plan of #11 say of a dropped unit",
              "paragraph": "Plan: The CHANGELOG and the earlier plan. · Built: both say that a dropped unit is no longer *listed* as blocking the next one, that its own entry draws no `blocks`, and that the Landing Order still draws what depends on it as recorded. · Why: the planned words, that it no longer blocks the next one, claim more than the change does: the Landing Order's Arrow and `What waits on it` still stand.",
              "hash": "c1663e446bda"
            }
          },
          {
            "state": "amended",
            "text": "The plan of #11 took a dated note where it lists what is said otherwise than the HTML board's template. The note says the same of a dropped unit as the CHANGELOG.",
            "ref": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit",
            "excerpt": {
              "ref": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit",
              "heading": "D2. What the CHANGELOG and the note in the plan of #11 say of a dropped unit",
              "paragraph": "Plan: The CHANGELOG and the earlier plan. · Built: both say that a dropped unit is no longer *listed* as blocking the next one, that its own entry draws no `blocks`, and that the Landing Order still draws what depends on it as recorded. · Why: the planned words, that it no longer blocks the next one, claim more than the change does: the Landing Order's Arrow and `What waits on it` still stand.",
              "hash": "c1663e446bda"
            }
          },
          {
            "state": "as-planned",
            "text": "The README was left as it was."
          }
        ],
        "files": [
          "CHANGELOG.md",
          "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md"
        ],
        "commits": [
          "f7a385e"
        ],
        "changes": [
          {
            "what": "The CHANGELOG and the note in the plan of #11 say less of a dropped unit than planned: no longer listed as blocking the next one, with no `blocks` on its own entry, while the Landing Order still draws what depends on it as recorded.",
            "why": "The planned words, that it no longer blocks the next one, claimed more than the change does: the Landing Order's Arrow and `What waits on it` still stand.",
            "when": "Correction of Quality Review 1",
            "ref": "f7a385e",
            "link": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit"
          }
        ]
      }
    },
    {
      "id": "html-board-words",
      "group": "Left for later",
      "name": "The same words on the HTML board",
      "system": "dashboards-js-board-definitions",
      "gap": {
        "kind": "bug",
        "summary": "Two of the five wordings are the HTML board's own. Its template writes `not yet` and `minor findings only` as the kind does, and the issue leaves open whether both change.",
        "evidence": [
          "`docs/plans/1-contract-and-dashboards-js/12-js-tooling/dashboard.html:6751` at a2e0643 — a Tile with no visit of its steps reads \"not yet\"",
          "`docs/plans/1-contract-and-dashboards-js/12-js-tooling/dashboard.html:6715` at a2e0643 — the result's label is \"minor findings only\""
        ],
        "source": "#69, items 2 and 3",
        "link": "https://github.com/SpartanLaboratories/.dashboards/issues/69"
      },
      "options": [
        {
          "id": "own-change",
          "name": "The HTML board's template follows in a change of its own",
          "verdict": "accepted",
          "why": "This change corrects the documents that `dashboards-js` makes, and the note in the plan of #11 says where the two differ until then.",
          "source": "plan.md, The CHANGELOG and the earlier plan",
          "link": "plan.md#the-changelog-and-the-earlier-plan"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The HTML board's template keeps `not yet` and `minor findings only` here, and follows in a change of its own; until then the two differ.",
            "ref": "plan.md#the-changelog-and-the-earlier-plan",
            "excerpt": {
              "ref": "plan.md#the-changelog-and-the-earlier-plan",
              "heading": "The CHANGELOG and the earlier plan",
              "paragraph": "A `Fixed` entry under `Unreleased`, and a dated note where the plan of #11 lists what is said otherwise than the HTML board's template, which has `not yet` and `minor findings only` and follows in a change of its own. The README needs no change: no command, dependency or shape of the project changes.",
              "hash": "2a6d96f6f1e7"
            }
          }
        ],
        "defense": "Left for later: the template is no part of `dashboards-js`. The words change in both, one after the other.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until the template follows, one board's page and its document name the same state in different words."
        ],
        "source": "plan.md, The CHANGELOG and the earlier plan",
        "link": "plan.md#the-changelog-and-the-earlier-plan"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The HTML board's template was not touched by this change. The note in the plan of #11 says where the two differ until the template follows."
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "none": null,
    "summary": "The documents of the issue and tracking boards say in words what their data says. Only words change, and two tracking boards' documents lose the elements of a blocker that is none. No schema, token, tone, export or stored value changes. Nothing is published yet: the corrections are part of the first release of `dashboards-js` (#13).",
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "`dashboards-js` stays private at `0.1.0-SNAPSHOT`; the change is part of its first release, 0.1.0 (#13)"
    },
    "downstream": [
      {
        "who": "The reader of a board made by `dashboards-js`",
        "kind": "consumer",
        "system": "dashboards-js-board-definitions",
        "effect": "behaviour",
        "summary": "The five wordings read otherwise on an issue's and a tracking board, and a dropped unit is no longer listed as blocking the next one. On the two work boards only a visit that the clock's window cuts reads otherwise.",
        "link": "plan.md#requirements"
      },
      {
        "who": "The first release of `dashboards-js` (#13)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "It carries this change, which landed before it with no version and no tag of its own.",
        "link": "plan.md#version-control"
      },
      {
        "who": "The issue and tracking boards in Kotlin (#20 and #21)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "They are held to the same expected documents, which carry all five corrections for the issue boards.",
        "link": "plan.md#risks"
      },
      {
        "who": "The work boards' Kotlin definitions (#18 and #19)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "They draw the same clock, and their fixtures cut no visit, so no expected document holds the words of a cut visit for them.",
        "link": "../1-contract-and-dashboards-js/8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "who": "The HTML board's template",
        "kind": "system",
        "system": null,
        "effect": "none",
        "summary": "It was not touched. The note in the plan of #11 lists where its words now differ from the documents'. `not yet` and `minor findings only` follow there in a change of their own.",
        "link": "../1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise"
      }
    ],
    "adaptation": [
      {
        "who": "The work boards' Kotlin definitions (#18 and #19)",
        "system": null,
        "need": "required",
        "summary": "Each needs a case of its own for a visit that the clock's window cuts, since no fixture shows one.",
        "link": "../1-contract-and-dashboards-js/8-js-work-board/consequences.md#6-follow-ups-this-unit-leaves"
      },
      {
        "who": "The HTML board's template",
        "system": null,
        "need": "optional",
        "summary": "Its words for a Tile with no visit and for a `minor` review follow in a change of their own.",
        "link": "plan.md#the-changelog-and-the-earlier-plan"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "entry": "downstream.0",
        "what": "A dropped unit is no longer listed as blocking the next one. The Landing Order still draws what depends on it as recorded.",
        "why": "That it no longer blocks the next one, as the plan had it, claims more than the change does.",
        "when": "Document step: reconciling the documents",
        "link": "final-implementation.md#d2-what-the-changelog-and-the-note-in-the-plan-of-11-say-of-a-dropped-unit"
      },
      {
        "what": "What the change leaves behind is recorded in the consequences of #8, #9, #10 and #11, each with a dated note: two known gaps of the words `not yet` and `not recorded`, and two follow-ups that now have issues, #73 and #74.",
        "why": "The change corrects the work of those four, and the units in Kotlin read their records.",
        "when": "Document step: reconciling the documents",
        "ref": "f220021",
        "link": "../1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md#7-known-gaps"
      }
    ],
    "source": "final-implementation.md",
    "link": "final-implementation.md#acceptance",
    "dump": {
      "computed": {
        "base": "2024bc9",
        "merge": "9ada63b",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "updated": "2026-12-29T18:25:15Z",
    "added": [],
    "amended": [
      {
        "class": "clock.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/clock.test.js",
        "tests": 15,
        "rows": [
          "cut-visit-words"
        ],
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "dumps.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/dumps.test.js",
        "tests": 11,
        "rows": [
          "unit-base-words"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "legends.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/legends.test.js",
        "tests": 14,
        "rows": [
          "unit-base-words"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "record-tab.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/record-tab.test.js",
        "tests": 10,
        "rows": [
          "review-result-words"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "row-entry.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/row-entry.test.js",
        "tests": 7,
        "rows": [
          "dropped-blocker"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "standing.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/standing.test.js",
        "tests": 21,
        "rows": [
          "dropped-blocker"
        ],
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "states.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/states.test.js",
        "tests": 8,
        "rows": [
          "review-result-words"
        ],
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "tiles.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/tiles.test.js",
        "tests": 11,
        "rows": [
          "not-yet-words",
          "review-result-words"
        ],
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "wip.test.js",
        "module": "dashboards-js",
        "testSet": "component",
        "path": "dashboards-js/test/component/boards/plan-board/wip.test.js",
        "tests": 14,
        "rows": [
          "dropped-blocker"
        ],
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      },
      {
        "class": "kind.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/boards/plan-board/kind.test.js",
        "tests": 10,
        "rows": [
          "review-result-words",
          "expected-documents"
        ],
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-29T18:25:15Z"
        }
      }
    ],
    "relevant": [],
    "base": "a2e0643c13d4049b2b2d214cc04969db2289a38c"
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "A blocker read as landed from its own repository",
      "issue": 73,
      "note": "`openBlockers` still lists such a unit, which `heldBy` leaves out."
    },
    {
      "name": "The other `yet` words on boards that are over",
      "issue": 74,
      "note": "`no Quality Review yet`, `Not yet written.`, `No options recorded yet.` and `No dated events yet.`; on a dropped unit's entry `Not recorded yet.` and `no plan folder yet`."
    },
    {
      "name": "`not yet` and `minor findings only` on the HTML board's template",
      "note": "A change of its own; until then the two differ."
    },
    {
      "name": "A case of a cut visit in each work board's Kotlin definition",
      "note": "With #18 and #19."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the root cause and the fix of each wording, the regression test and the twelve expected documents"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, how each requirement was met, the measurements, and two deviations from the plan: three more assertions, and what is said of a dropped unit"
    },
    {
      "label": "Consequences of #10",
      "path": "../1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md#7-known-gaps",
      "note": "the two rare cases this change keeps, as known gaps, with its follow-ups in section 6"
    },
    {
      "label": "Consequences of #11",
      "path": "../1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md#6-follow-ups",
      "note": "its share of the words that still say `yet` on a board that is over"
    },
    {
      "label": "The plan of #11",
      "path": "../1-contract-and-dashboards-js/11-js-plan-board-tabs/plan.md#what-is-left-to-a-renderer-what-is-left-out-and-what-is-said-otherwise",
      "note": "the dated note on what the kind says otherwise than the HTML board's template"
    },
    {
      "label": "Issue #69",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/69",
      "note": "the five wordings, where each is written, and the proposed fix"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "Gap of the Rows `dropped-blocker` and `expected-documents`: they said that no fixture board has a dropped unit among a unit's blockers. Two have one, and their expected documents show it.",
        "when": "2026-12-29"
      },
      {
        "what": "The links of two options, `members-apart` and `own-entry-left`: they open the plan at f7a385e, whose Considerations weigh them. The plan has since been reconciled and holds none.",
        "when": "2026-12-29"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "dashboards-js-board-definitions": "../../dashboards/dashboards-js-board-definitions/index.html",
      "dashboards": "../../dashboards/index.html"
    }
  },
  "issueBoards": {
    "8": "../1-contract-and-dashboards-js/8-js-work-board/dashboard.html",
    "9": "../1-contract-and-dashboards-js/9-js-org-work-board/dashboard.html",
    "10": "../1-contract-and-dashboards-js/10-js-plan-board-core/dashboard.html",
    "11": "../1-contract-and-dashboards-js/11-js-plan-board-tabs/dashboard.html",
    "13": "../1-contract-and-dashboards-js/13-js-first-release/dashboard.html"
  }
}
);
