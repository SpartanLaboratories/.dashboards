/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "issue": 13,
  "slug": "13-js-first-release",
  "folder": "docs/plans/1-contract-and-dashboards-js/13-js-first-release",
  "kind": "issue",
  "title": "Module 1's first release",
  "issueTitle": "Module 1's first release",
  "function": "`dashboards-js` gets its first release, `0.1.0`: its one built file for Node, attached to a release of the repository, with nothing on npm. The README gives its account of module 1 and its tooling, and the CHANGELOG a section for the version. Two checks come first: a board looked at in a browser, and the organization's other boards run through both commands. It is unit 10 of #1, the last, and lands after #12.",
  "status": "building",
  "sized": "2026-12-29T16:02:25Z",
  "parent": {
    "issue": 1,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-13-js-first-release",
  "baseline": {
    "ref": "main",
    "sha": "1d849568d6240700d25ffe0e16268984b3dc5c8d",
    "date": "2026-12-29"
  },
  "asBuilt": null,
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
    "step": "document",
    "since": "2026-12-29T20:35:21Z",
    "updated": "2026-12-29T21:33:21Z",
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
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "S1",
        "name": "The version",
        "state": "done",
        "rows": [
          "version"
        ],
        "brief": "`dashboards-js` set to 0.1.0 in the three places that hold it, with tests that keep them one and refuse a snapshot",
        "kind": "work",
        "steps": [
          {
            "id": "version",
            "name": "The version in its three places",
            "state": "done",
            "finished": "2026-12-29T19:55:18Z"
          },
          {
            "id": "guards",
            "name": "The tests of the manifest and of the lock file",
            "state": "done",
            "finished": "2026-12-29T19:55:19Z"
          },
          {
            "id": "tiers",
            "name": "The entry point's words on what is stable",
            "state": "done",
            "finished": "2026-12-29T19:55:19Z"
          }
        ],
        "started": "2026-12-29T19:24:50Z",
        "finished": "2026-12-29T19:26:20Z",
        "report": "The version is 0.1.0 in its three places, and two tests hold it there: each was seen failing for the wrong versions the plan names."
      },
      {
        "id": "S2",
        "name": "The readings",
        "state": "done",
        "rows": [
          "browser-look",
          "real-boards"
        ],
        "brief": "The pages of the boards read in a browser and the real boards run through both commands, with what was found",
        "kind": "check",
        "steps": [
          {
            "id": "reading",
            "name": "The expected documents beside their HTML boards",
            "state": "done",
            "finished": "2026-12-29T19:56:42Z"
          },
          {
            "id": "browsers",
            "name": "The preview in Firefox and WebKit",
            "state": "done",
            "finished": "2026-12-29T19:55:20Z"
          },
          {
            "id": "boards",
            "name": "The real boards through both commands",
            "state": "done",
            "finished": "2026-12-29T19:56:42Z"
          }
        ],
        "started": "2026-12-29T19:26:20Z",
        "finished": "2026-12-29T19:56:42Z",
        "report": "Every picture of the nineteen documents' pages was looked at beside their HTML boards, what is right of the window compared as text, with no wrong state or number found; the preview passes its eight steps in Firefox and WebKit but for WebKit's reload, which cleared the checkbox's tick; and 108 of the 110 public boards make a document and a page; the two refusals were known, and what else was found is filed.",
        "result": "passed"
      },
      {
        "id": "S3",
        "name": "The documents",
        "state": "done",
        "rows": [
          "browser-look",
          "real-boards",
          "readme",
          "changelog",
          "version",
          "release"
        ],
        "brief": "What the first version holds, where a release is found, how one is made, and what the earlier records say of it",
        "kind": "work",
        "steps": [
          {
            "id": "readme",
            "name": "The README",
            "state": "done",
            "finished": "2026-12-29T19:59:40Z"
          },
          {
            "id": "changelog",
            "name": "The CHANGELOG's section",
            "state": "done",
            "finished": "2026-12-29T19:59:40Z"
          },
          {
            "id": "contributing",
            "name": "CONTRIBUTING.md",
            "state": "done",
            "finished": "2026-12-29T19:59:40Z"
          },
          {
            "id": "landed",
            "name": "Notes in the earlier records",
            "state": "done",
            "finished": "2026-12-29T19:59:40Z"
          }
        ],
        "started": "2026-12-29T19:56:42Z",
        "finished": "2026-12-29T19:59:40Z",
        "report": "The README, the CHANGELOG's section for 0.1.0 and CONTRIBUTING.md say what the first version holds and how it is released, and the records of six earlier units say what this change settles."
      },
      {
        "id": "S4",
        "name": "The checks",
        "state": "done",
        "rows": [
          "acceptance",
          "readme"
        ],
        "brief": "The whole change shown to hold, and the file's size and SHA-256 written down",
        "kind": "check",
        "steps": [
          {
            "id": "planted",
            "name": "Each case seen failing once",
            "state": "done",
            "finished": "2026-12-29T20:06:14Z"
          },
          {
            "id": "clean",
            "name": "A clean copy",
            "state": "done",
            "finished": "2026-12-29T20:06:14Z"
          },
          {
            "id": "figures",
            "name": "The file's size and SHA-256",
            "state": "done",
            "finished": "2026-12-29T20:06:14Z"
          },
          {
            "id": "wording",
            "name": "Words, links and what must not change",
            "state": "done",
            "finished": "2026-12-29T20:06:14Z"
          }
        ],
        "started": "2026-12-29T19:59:40Z",
        "finished": "2026-12-29T20:06:14Z",
        "report": "From a clean copy the file builds to the same bytes with nothing installed, on Node 22.12.0 too, 1,488 of 1,489 cases pass with one that only Windows runs, the type check is clean, and every link of the changed documents resolves.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-29T21:33:21Z",
      "note": "6 of 6 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T16:02:25Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T16:02:25Z",
          "ended": "2026-12-29T17:07:04Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-29T16:02:25Z"
          },
          "detail": "Sized: the first release of dashboards-js, 0.1.0, with the one built file for Node. A file that a web page can load comes in a later release."
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T17:07:04Z",
          "ended": "2026-12-29T17:45:13Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T17:45:11Z"
          },
          "detail": "consequences.md holds what the landing and the release each change, the open defects that 0.1.0 may carry, ten follow-ups and six known gaps.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-29T17:07:04Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-29T17:07:04Z",
                "finished": "2026-12-29T17:07:30Z",
                "report": "The slice holds as the design has it. The version stands in three places and nothing compares them; a release is made by hand after the change lands; the landed units leave two checks to this one: the pages read in a browser, and the organization's other boards run through both commands."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T17:07:30Z",
                "finished": "2026-12-29T17:23:16Z",
                "report": "The plan is written: one version in three places, the documents, the readings in a browser and a release made by hand, which waits for issue 69."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T17:23:16Z",
                "finished": "2026-12-29T17:45:11Z",
                "report": "The check accepts the plan, with its figures for the real boards, its words on the open defects and its steps for a release that goes wrong corrected.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T17:45:11Z",
                "finished": "2026-12-29T17:45:11Z",
                "report": "consequences.md holds what the landing and the release each change, the open defects that 0.1.0 may carry, ten follow-ups and six known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T17:45:11Z",
                "finished": "2026-12-29T17:45:13Z",
                "report": "The plan is complete with no open consideration: the version is set at the landing, and the release is made by hand once issue 69 is mended and the maintainer says so."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T17:45:13Z",
          "ended": "2026-12-29T19:24:50Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T17:45:13Z"
          },
          "detail": "The plan is complete with no open consideration: the version is set at the landing, and the release is made by hand once issue 69 is mended and the maintainer says so.",
          "branch": "feat/issue-13-js-first-release"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T19:24:50Z",
          "ended": "2026-12-29T20:06:14Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T20:06:14Z",
            "note": "S4 reported done; Quality Review next"
          },
          "detail": "From a clean copy the file builds to the same bytes with nothing installed, on Node 22.12.0 too, 1,488 of 1,489 cases pass with one that only Windows runs, the type check is clean, and every link of the changed documents resolves.",
          "stages": [
            {
              "id": "S1",
              "name": "The version",
              "state": "done",
              "rows": [
                "version"
              ],
              "brief": "`dashboards-js` set to 0.1.0 in the three places that hold it, with tests that keep them one and refuse a snapshot",
              "kind": "work",
              "steps": [
                {
                  "id": "version",
                  "name": "The version in its three places",
                  "state": "done",
                  "finished": "2026-12-29T19:55:18Z"
                },
                {
                  "id": "guards",
                  "name": "The tests of the manifest and of the lock file",
                  "state": "done",
                  "finished": "2026-12-29T19:55:19Z"
                },
                {
                  "id": "tiers",
                  "name": "The entry point's words on what is stable",
                  "state": "done",
                  "finished": "2026-12-29T19:55:19Z"
                }
              ],
              "started": "2026-12-29T19:24:50Z",
              "finished": "2026-12-29T19:26:20Z",
              "report": "The version is 0.1.0 in its three places, and two tests hold it there: each was seen failing for the wrong versions the plan names."
            },
            {
              "id": "S2",
              "name": "The readings",
              "state": "done",
              "rows": [
                "browser-look",
                "real-boards"
              ],
              "brief": "The pages of the boards read in a browser and the real boards run through both commands, with what was found",
              "kind": "check",
              "steps": [
                {
                  "id": "reading",
                  "name": "The expected documents beside their HTML boards",
                  "state": "done",
                  "finished": "2026-12-29T19:56:42Z"
                },
                {
                  "id": "browsers",
                  "name": "The preview in Firefox and WebKit",
                  "state": "done",
                  "finished": "2026-12-29T19:55:20Z"
                },
                {
                  "id": "boards",
                  "name": "The real boards through both commands",
                  "state": "done",
                  "finished": "2026-12-29T19:56:42Z"
                }
              ],
              "started": "2026-12-29T19:26:20Z",
              "finished": "2026-12-29T19:56:42Z",
              "report": "Every picture of the nineteen documents' pages was looked at beside their HTML boards, what is right of the window compared as text, with no wrong state or number found; the preview passes its eight steps in Firefox and WebKit but for WebKit's reload, which cleared the checkbox's tick; and 108 of the 110 public boards make a document and a page; the two refusals were known, and what else was found is filed.",
              "result": "passed"
            },
            {
              "id": "S3",
              "name": "The documents",
              "state": "done",
              "rows": [
                "browser-look",
                "real-boards",
                "readme",
                "changelog",
                "version",
                "release"
              ],
              "brief": "What the first version holds, where a release is found, how one is made, and what the earlier records say of it",
              "kind": "work",
              "steps": [
                {
                  "id": "readme",
                  "name": "The README",
                  "state": "done",
                  "finished": "2026-12-29T19:59:40Z"
                },
                {
                  "id": "changelog",
                  "name": "The CHANGELOG's section",
                  "state": "done",
                  "finished": "2026-12-29T19:59:40Z"
                },
                {
                  "id": "contributing",
                  "name": "CONTRIBUTING.md",
                  "state": "done",
                  "finished": "2026-12-29T19:59:40Z"
                },
                {
                  "id": "landed",
                  "name": "Notes in the earlier records",
                  "state": "done",
                  "finished": "2026-12-29T19:59:40Z"
                }
              ],
              "started": "2026-12-29T19:56:42Z",
              "finished": "2026-12-29T19:59:40Z",
              "report": "The README, the CHANGELOG's section for 0.1.0 and CONTRIBUTING.md say what the first version holds and how it is released, and the records of six earlier units say what this change settles."
            },
            {
              "id": "S4",
              "name": "The checks",
              "state": "done",
              "rows": [
                "acceptance",
                "readme"
              ],
              "brief": "The whole change shown to hold, and the file's size and SHA-256 written down",
              "kind": "check",
              "steps": [
                {
                  "id": "planted",
                  "name": "Each case seen failing once",
                  "state": "done",
                  "finished": "2026-12-29T20:06:14Z"
                },
                {
                  "id": "clean",
                  "name": "A clean copy",
                  "state": "done",
                  "finished": "2026-12-29T20:06:14Z"
                },
                {
                  "id": "figures",
                  "name": "The file's size and SHA-256",
                  "state": "done",
                  "finished": "2026-12-29T20:06:14Z"
                },
                {
                  "id": "wording",
                  "name": "Words, links and what must not change",
                  "state": "done",
                  "finished": "2026-12-29T20:06:14Z"
                }
              ],
              "started": "2026-12-29T19:59:40Z",
              "finished": "2026-12-29T20:06:14Z",
              "report": "From a clean copy the file builds to the same bytes with nothing installed, on Node 22.12.0 too, 1,488 of 1,489 cases pass with one that only Windows runs, the type check is clean, and every link of the changed documents resolves.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T20:06:14Z",
          "ended": "2026-12-29T20:14:04Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:06:14Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:14:04Z",
              "findings": {},
              "severity": {
                "minor": 3,
                "other": 1
              },
              "route": "remediation",
              "note": "The code and the tests pass. Changes requested, with four findings, three of them minor, all in the records: they said that the pages of the real boards were looked at, where only the tops of three were, and three smaller statements of what was read were too strong. The answer is the looking itself and the records put right; no file under `dashboards-js/` changes, so the built file's size and SHA-256 stand."
            }
          ]
        },
        {
          "since": "2026-12-29T20:31:03Z",
          "ended": "2026-12-29T20:34:19Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:31:03Z",
            "note": "Quality Review 2: running"
          },
          "detail": "All 108 pages of real boards were looked at, each in part: the first screen of its head and of its main Tabs. Five new issues were filed, #85 to #89, none on a wrong state or number, and the records now say what was seen and what was not.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:34:19Z",
              "findings": {
                "code": 7
              },
              "severity": {
                "minor": 3,
                "other": 4
              },
              "route": "remediation",
              "note": "The code, the tests and the figures hold. Changes requested, with seven findings, three of them minor: wordings that still said more than the evidence. The look at the real boards had left out one work board's sheet and the head of the Tab Final state; the rest are loose words, two of them in the texts of #85 and #89, which stay as they are for now. The answer is a look at the parts left out, 133 pictures more with nothing new found, and the records held to the evidence. Only documents change."
            }
          ]
        },
        {
          "since": "2026-12-29T20:34:27Z",
          "ended": "2026-12-29T20:35:21Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:34:27Z",
            "note": "Quality Review 3: running"
          },
          "detail": "The parts left out were looked at, 133 pictures more, with nothing new found, and the wordings are held to the evidence.",
          "qa": [
            {
              "pass": 3,
              "verdict": "approved",
              "date": "2026-12-29",
              "at": "2026-12-29T20:35:21Z",
              "findings": {},
              "note": "Approved: the records say no more than the evidence supports, and nothing outside the documents changed since Quality Review 1. Two loose wordings are left, both in the texts of issues and not in the records: #85 counts 106 boards where 108 were taken, and #89 says that every real board with an Orbit shows its fault."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T20:14:04Z",
          "ended": "2026-12-29T20:31:03Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:14:04Z",
            "note": "Quality Review 1: changes-requested"
          },
          "detail": "The code and the tests pass; the records said that the real boards' pages were looked at, where only the tops of three were, and three smaller statements of what was read were too strong.",
          "remediation": {
            "pass": 1,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:14:04Z",
              "findings": {},
              "severity": {
                "minor": 3,
                "other": 1
              },
              "route": "remediation",
              "note": "The code and the tests pass. Changes requested, with four findings, three of them minor, all in the records: they said that the pages of the real boards were looked at, where only the tops of three were, and three smaller statements of what was read were too strong. The answer is the looking itself and the records put right; no file under `dashboards-js/` changes, so the built file's size and SHA-256 stand."
            }
          ]
        },
        {
          "since": "2026-12-29T20:34:19Z",
          "ended": "2026-12-29T20:34:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T20:34:19Z",
            "note": "Quality Review 2: changes-requested"
          },
          "detail": "The code, the tests and the figures hold. Seven wordings still said more than the evidence: one work board's sheet and the head of the Tab Final state had been left out of the look, and the rest are loose words.",
          "remediation": {
            "pass": 2,
            "route": "remediation"
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-29",
              "at": "2026-12-29T20:34:19Z",
              "findings": {
                "code": 7
              },
              "severity": {
                "minor": 3,
                "other": 4
              },
              "route": "remediation",
              "note": "The code, the tests and the figures hold. Changes requested, with seven findings, three of them minor: wordings that still said more than the evidence. The look at the real boards had left out one work board's sheet and the head of the Tab Final state; the rest are loose words, two of them in the texts of #85 and #89, which stay as they are for now. The answer is a look at the parts left out, 133 pictures more with nothing new found, and the records held to the evidence. Only documents change."
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T20:14:04Z",
        "findings": {},
        "severity": {
          "minor": 3,
          "other": 1
        },
        "route": "remediation",
        "note": "The code and the tests pass. Changes requested, with four findings, three of them minor, all in the records: they said that the pages of the real boards were looked at, where only the tops of three were, and three smaller statements of what was read were too strong. The answer is the looking itself and the records put right; no file under `dashboards-js/` changes, so the built file's size and SHA-256 stand."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-29",
        "at": "2026-12-29T20:34:19Z",
        "findings": {
          "code": 7
        },
        "severity": {
          "minor": 3,
          "other": 4
        },
        "route": "remediation",
        "note": "The code, the tests and the figures hold. Changes requested, with seven findings, three of them minor: wordings that still said more than the evidence. The look at the real boards had left out one work board's sheet and the head of the Tab Final state; the rest are loose words, two of them in the texts of #85 and #89, which stay as they are for now. The answer is a look at the parts left out, 133 pictures more with nothing new found, and the records held to the evidence. Only documents change."
      },
      {
        "pass": 3,
        "verdict": "approved",
        "date": "2026-12-29",
        "at": "2026-12-29T20:35:21Z",
        "findings": {},
        "note": "Approved: the records say no more than the evidence supports, and nothing outside the documents changed since Quality Review 1. Two loose wordings are left, both in the texts of issues and not in the records: #85 counts 106 boards where 108 were taken, and #89 says that every real board with an Orbit shows its fault."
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
          "started": "2026-12-29T20:36:27Z",
          "finished": "2026-12-29T20:47:16Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-29T20:47:16Z",
          "finished": "2026-12-29T20:54:53Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T20:54:53Z",
          "finished": "2026-12-29T21:07:02Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-29T21:07:02Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T21:07:02Z",
          "finished": "2026-12-29T21:24:59Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T21:24:59Z",
          "finished": "2026-12-29T21:33:21Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the design",
      "date": "2026-12-29",
      "ref": "../architecture.md#11-decomposition",
      "note": "unit 10's gaps, from the design's acceptance, its rules for the first releases and its decomposition, and from what the landings of #4 to #12 leave this unit"
    },
    {
      "column": "considered",
      "label": "Options from the design",
      "date": "2026-12-29",
      "ref": "../architecture.md#88-the-organizations-rules",
      "note": "what the design, the landed units and the answers on how `0.1.0` goes out settle for the release; this unit's plan adds its own"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "four stages: the version, the readings, the documents and the checks; the release is made by hand after the landing, and consequences.md says what each of the two changes"
    },
    {
      "column": "considered",
      "label": "Options from the plan",
      "date": "2026-12-29",
      "ref": "plan.md#design",
      "note": "what this unit's plan weighed beside the design's own choices: when the version and its section come, what the README may say before the release, which boards and browsers are looked at, and what the release waits for"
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
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The slice holds as the design has it. The version stands in three places and nothing compares them; a release is made by hand after the change lands; the landed units leave two checks to this one: the pages read in a browser, and the organization's other boards run through both commands."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is written: one version in three places, the documents, the readings in a browser and a release made by hand, which waits for issue 69."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check accepts the plan, with its figures for the real boards, its words on the open defects and its steps for a release that goes wrong corrected."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md holds what the landing and the release each change, the open defects that 0.1.0 may carry, ten follow-ups and six known gaps."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-13-js-first-release` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S1 done; S2 current: The readings"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S2 done; S3 current: The documents"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S3 done; S4 current: The checks"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (4 stages); Quality Review next"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 4 findings (3 minor, 1 other)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 7 findings (3 minor, 4 other; 7 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: approved"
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
      "label": "Document: Reconcile plan current"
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
    }
  ],
  "rows": [
    {
      "id": "acceptance",
      "group": "Tests",
      "name": "The design's acceptance, for module 1",
      "system": "dashboards-js",
      "where": "`dashboards-js/test/`, `.github/workflows/ci.yml`",
      "gap": {
        "kind": "risk",
        "summary": "The design's acceptance has not been checked for a release. The record of #12 shows module 1's part of acceptance 1 on that unit's own build, at `0.1.0-SNAPSHOT`. Of acceptance 2, module 1 can meet the JavaScript half alone, and the check of that half as a whole is this unit's.",
        "evidence": [
          "`../architecture.md` §1, acceptance 1 — from a clean clone the tests pass and the built file is made, and continuous integration runs both; as noted on 2026-12-29, the tests run after `npm ci`",
          "`../architecture.md` §1, acceptance 2 — every fixture board's document is valid and equal to the expected one, and the invalid documents are refused",
          "`../12-js-tooling/final-implementation.md`, Measurements — 1,485 of 1,486 cases passed and one skipped, and the 23 fixture boards gave the same documents by the source and by the built file",
          "`.github/workflows/ci.yml:71-83` at 1d84956 — the install, the test sets, the built file and the type check"
        ],
        "source": "`../architecture.md` §1, §11",
        "link": "../architecture.md#1-requirements"
      },
      "options": [
        {
          "id": "node-alone-for-the-file",
          "name": "Node alone for the file, `npm ci` for the tests",
          "verdict": "accepted",
          "why": "The first acceptance is checked for module 1 and the second for its JavaScript half: the Gradle build and the Kotlin code do not exist yet. The rest of the two is checked with them, the second as a whole at module 2's first release, #31.",
          "source": "`../architecture.md` §1, §11; plan.md, Requirements",
          "link": "plan.md#requirements"
        },
        {
          "id": "node-alone-for-everything",
          "name": "Node alone for the tests too",
          "verdict": "declined",
          "why": "The tests import the JSON Schema validator, which `npm ci` installs.",
          "source": "`../architecture.md` §1, as noted on 2026-12-29; plan.md, Requirements",
          "link": "../architecture.md#1-requirements"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "From a clean copy the file was made with nothing installed, twice with the same bytes. A second clean copy gave the same bytes with Node 22.12.0.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "From a clean copy of commit `0f965f1`:",
              "hash": "f871cb1c0b08"
            }
          },
          {
            "state": "as-planned",
            "text": "After `npm ci`, 1,488 of 1,489 cases passed on Linux, the one skipped runs on Windows alone, and the type check found no error. Neither run of continuous integration has run yet: both come with the change's pull request.",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "From a clean copy of commit `0f965f1`:",
              "hash": "f871cb1c0b08"
            }
          },
          {
            "state": "as-planned",
            "text": "The gating tests of the three kinds passed: the data of each of the 23 fixture boards gave its expected document. Every expected document is valid, and the invalid documents are refused.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The seven items of Requirements, \"Acceptance\":",
              "hash": "63e553925762"
            }
          },
          {
            "state": "as-planned",
            "text": "The size, 1,286,652 bytes, and the SHA-256 are on record, of the file made after the last change to `dashboards-js/`. That both runs of continuous integration print the same is still to be seen on the pull request.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The seven items of Requirements, \"Acceptance\":",
              "hash": "63e553925762"
            }
          }
        ],
        "files": [
          "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
        ],
        "commits": [
          "7185ffa",
          "b17eeb1"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "From a clean copy, Node 22.12.0 alone makes the built file, twice with the same bytes.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "After `npm ci`, the six test sets and the type check pass in that copy and in both runs of continuous integration.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "The gating tests of the three kinds hold that the data of each of the 23 fixture boards gives its expected document.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "The size and the SHA-256 of the built file are recorded from the change's last source.",
            "ref": "plan.md#the-checks-and-their-record",
            "excerpt": {
              "ref": "plan.md#the-checks-and-their-record",
              "heading": "The checks and their record",
              "paragraph": "The expected documents. For each of the eighteen (the `plan.json` entries of the fixture boards' index): its page by `preview` from its expected document; the HTML board of the same data by a copy of `../12-js-tooling/dashboard.html` with its `plan` data block replaced by that data and its `plandoc` block, which holds another issue's documents, emptied to `{}`; both outside the repository. By script, every text a Tab of the HTML board shows (Source aside) is looked up in the expected document. What is not found is held against #11's plan, [\"What is left to a renderer, what is left out, and …",
              "hash": "aa001390c021"
            }
          }
        ],
        "defense": "One module, and nothing it does changes: the change moves its version, two gating tests and one comment. The acceptance is shown on a clean copy after the last change to `dashboards-js/`, so the size and the SHA-256 on record are those of what lands.",
        "steps": [
          {
            "id": "S4.planted",
            "what": "See each of the two gating cases fail once on a version it must refuse, and take each change back.",
            "files": [
              "dashboards-js/test/gating/package.test.js",
              "dashboards-js/test/gating/package-lock.test.js"
            ],
            "check": "each case fails for its planted versions; none is committed",
            "link": "plan.md#test-plan"
          },
          {
            "id": "S4.clean",
            "what": "From a clean copy, make the file with nothing installed, then install, run the six test sets, check the types and make the file again.",
            "files": [
              "dashboards-js/"
            ],
            "check": "both builds give the same bytes, and the test sets and the type check pass",
            "link": "plan.md#test-plan"
          },
          {
            "id": "S4.figures",
            "what": "Write down the size and the SHA-256 of the file made from the change's last source.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
            ],
            "check": "both runs of continuous integration print the same two figures",
            "link": "plan.md#the-checks-and-their-record"
          }
        ],
        "tests": [
          "gating — `boards/work-board/kind.test.js`, `boards/org-work-board/kind.test.js` and `boards/plan-board/kind.test.js`, unchanged: each fixture board's data gives its expected document",
          "gating — `elements/validate.test.js` and `contract/fixtures.test.js`, unchanged: every expected document is valid, and the contract's invalid documents are refused",
          "all six sets run once, from the clean copy, and again in both runs of continuous integration"
        ],
        "risks": [
          "Figures written down before the last change to the built file's source are false, so these checks come last.",
          "The design's acceptance is met here for module 1 alone; the Kotlin half is still to come."
        ],
        "source": "plan.md, Requirements and Test plan",
        "link": "plan.md#requirements"
      }
    },
    {
      "id": "real-boards",
      "group": "Tests",
      "name": "The organization's other boards, run through both commands",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "risk",
        "summary": "The boards of most repositories of the organization that keep any have not been run, its own org work board among them. `elements` and `preview` have met the boards of three repositories. One value in a form that none of those has makes `elements` refuse a whole board.",
        "evidence": [
          "`../12-js-tooling/final-implementation.md`, The run over real boards — 60 data files of three repositories: 58 made and drawn, two refused",
          "`../12-js-tooling/consequences.md` §6 — the organization's own org work board and the boards of its other repositories are left, to be run before this release at the latest",
          "`../12-js-tooling/consequences.md` §7 — a real board may hold a form that no board at hand has"
        ],
        "source": "`../12-js-tooling/consequences.md` §6, §7",
        "link": "../12-js-tooling/consequences.md#6-follow-ups"
      },
      "options": [
        {
          "id": "public-repositories",
          "name": "Every board of the public repositories",
          "verdict": "accepted",
          "why": "The forms on these boards, the organization's own org work board among them, are then known before the version goes out. A board refused in a form that no issue names yet gets an issue of its own.",
          "source": "`../12-js-tooling/consequences.md` §6; plan.md, Requirements",
          "link": "plan.md#requirements"
        },
        {
          "id": "fixture-boards-alone",
          "name": "The fixture boards alone",
          "verdict": "declined",
          "why": "They hold the forms that were thought of; a real board showed one more, which is refused.",
          "source": "plan.md, Current state; #62",
          "link": "plan.md#current-state"
        },
        {
          "id": "private-repositories-too",
          "name": "The private repositories' boards too",
          "verdict": "deferred",
          "why": "Their checkouts are not at hand.",
          "source": "plan.md, Sequencing & follow-ups; `consequences.md` §6",
          "link": "consequences.md#6-follow-ups"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "Both commands were run over all 110 boards of the public repositories, and 108 gave a document and a page. The two refused were known before: a tracking board in the form that #62 names, and the org work board, whose data names a unit's blockers twice. A copy of that data without the repeats passes both commands.",
            "ref": "final-implementation.md#the-real-boards-through-both-commands",
            "excerpt": {
              "ref": "final-implementation.md#the-real-boards-through-both-commands",
              "heading": "The real boards through both commands",
              "paragraph": "Run on 2026-12-29 with the source at `41c2d7f`, on the default branches' boards as they stood that day, this repository's from the change's branch. Every page was opened in Chromium 159 and Firefox 155: no message on the console, no element of an unknown kind, every connector drawn.",
              "hash": "a8f7c02d00e2"
            }
          },
          {
            "state": "amended",
            "text": "Every page was opened in Chromium 159 and in Firefox 155, with no message on the console, no element of an unknown kind and every connector drawn. All 108 were also looked at by eye, each in part: the first screen of its head, of each main Tab, of the inspector, of the Legends and of the footer, less than a tenth of the pages' length. The rest was opened and measured by script alone.",
            "ref": "final-implementation.md#the-real-boards-through-both-commands",
            "excerpt": {
              "ref": "final-implementation.md#the-real-boards-through-both-commands",
              "heading": "The real boards through both commands",
              "paragraph": "Run on 2026-12-29 with the source at `41c2d7f`, on the default branches' boards as they stood that day, this repository's from the change's branch. Every page was opened in Chromium 159 and Firefox 155: no message on the console, no element of an unknown kind, every connector drawn.",
              "hash": "a8f7c02d00e2"
            }
          },
          {
            "state": "as-planned",
            "text": "The one form refused has its issue, #62, and what the look found has five new ones: #85 to #87 on what the documents say, #88 on paths too long for a document's key and #89 on the preview. Faults filed before show here too, most of all #65, #66 and #78: 62 of the 108 pages are wider than the window. The blockers named twice are a fault of what writes the org work board's data, whose repository is private and has an issue for it.",
            "ref": "final-implementation.md#the-real-boards-through-both-commands",
            "excerpt": {
              "ref": "final-implementation.md#the-real-boards-through-both-commands",
              "heading": "The real boards through both commands",
              "paragraph": "Run on 2026-12-29 with the source at `41c2d7f`, on the default branches' boards as they stood that day, this repository's from the change's branch. Every page was opened in Chromium 159 and Firefox 155: no message on the console, no element of an unknown kind, every connector drawn.",
              "hash": "a8f7c02d00e2"
            }
          },
          {
            "state": "as-planned",
            "text": "The private repositories' boards were not run. The records of #10, #11 and #12 name them as this unit's follow-up."
          }
        ],
        "files": [
          "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md",
          "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/consequences.md",
          "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md",
          "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md",
          "docs/plans/1-contract-and-dashboards-js/12-js-tooling/consequences.md"
        ],
        "commits": [
          "7bd28de",
          "7185ffa",
          "1015fe7",
          "40df6f3"
        ],
        "changes": [
          {
            "what": "The public repositories' boards are 110 and not the plan's 109, and both commands take 108 of them and not 107.",
            "why": "They were run as they stood on the day of the run.",
            "when": "S2",
            "ref": "7185ffa",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The real boards' pages were looked at in part and not whole.",
            "why": "Together they are 23.5 million pixels long.",
            "when": "Quality Reviews 1 and 2",
            "ref": "40df6f3",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every board of the organization's public repositories, the org work board among them, is run through both commands.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "Every page they make is opened in a browser.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "A board that is refused, or a page that is wrong, gets an issue of its own.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "The boards of the private repositories are run later, by hand, on a machine that has their checkouts.",
            "ref": "plan.md#sequencing--follow-ups",
            "excerpt": {
              "ref": "plan.md#sequencing--follow-ups",
              "heading": "Sequencing & follow-ups",
              "paragraph": "Issue 69's change should land before S2, since it changes expected documents that S2 reads whole. This branch then takes `main` in, and the readings, the CHANGELOG's section, the size and the SHA-256 are of the source with it. If it lands after this change instead, its entry goes in the `0.1.0` section, the documents it changes are read again in a browser beside their HTML boards, and the release is made from its merge commit, with the figures of that commit. The landing also waits for the organization's CHANGELOG rule (A1).",
              "hash": "4ebd58caf43f"
            }
          }
        ],
        "defense": "The boards at hand are run before the version goes out. A defect found is recorded and filed, never mended in this change. When the plan was written, both commands took 107 of the 109 public boards; the two refused are a form that #62 names, and data that names a blocker twice.",
        "steps": [
          {
            "id": "S2.boards",
            "what": "Run both commands over every board of the organization's public repositories, and open every page they make in a browser.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
            ],
            "check": "each board's outcome is on record, and each defect has an issue of its own",
            "link": "plan.md#stages"
          },
          {
            "id": "S3.landed",
            "what": "Note in the records of #9 to #12 what the run settles, and that the private repositories' boards are still to be run.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/9-js-org-work-board/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/10-js-plan-board-core/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/12-js-tooling/consequences.md"
            ],
            "check": "each note stands at the place the plan names",
            "link": "plan.md#notes-in-the-earlier-records"
          }
        ],
        "tests": [
          "None is automated: the run reads repositories that no test reaches."
        ],
        "risks": [
          "A board of a private repository may hold a form that none of the public ones has. It is then refused, or its page is wrong, and no issue says so."
        ],
        "source": "plan.md, Requirements and Current state; `consequences.md` §7",
        "link": "plan.md#current-state"
      }
    },
    {
      "id": "browser-look",
      "group": "Tests",
      "name": "A board looked at in a browser",
      "system": "dashboards-js",
      "gap": {
        "kind": "risk",
        "summary": "Nobody has seen how the issue board looks in a browser with the Tabs that #11 added, nor how a real board does. The pages of real boards were written with no fault found, but no test set and no run of continuous integration has a browser. The landed units leave the look to be made before this release at the latest.",
        "evidence": [
          "`../12-js-tooling/consequences.md` §6 — the pages that `preview` writes of real boards, still to be looked at",
          "`../11-js-plan-board-tabs/consequences.md` §6 — the eighteen expected documents of the issue board, each still to be read beside the HTML board of its data",
          "`../11-js-plan-board-tabs/consequences.md` §8, A5 and A7 — whether two of that board's new drawings can be read as they should is not shown yet",
          "`../7-js-preview/consequences.md` §6 — the preview not yet checked in Firefox or in Safari",
          "`CONTRIBUTING.md:90-94` at 1d84956 — a reading of an expected document may wait until before the first release, and no longer"
        ],
        "source": "`../11-js-plan-board-tabs/consequences.md` §6; `../12-js-tooling/consequences.md` §6",
        "link": "../11-js-plan-board-tabs/consequences.md#6-follow-ups"
      },
      "options": [
        {
          "id": "firefox-and-webkit",
          "name": "Firefox and WebKit beside Chromium",
          "verdict": "accepted",
          "why": "Only a browser shows how a page is laid out, and until now the pages have been seen in Chromium's engine alone. The look is made by hand before any release, and a page that is wrong gets an issue of its own.",
          "source": "`../7-js-preview/consequences.md` §6; `../11-js-plan-board-tabs/consequences.md` §6; plan.md, The checks and their record",
          "link": "plan.md#the-checks-and-their-record"
        },
        {
          "id": "chromium-alone",
          "name": "Chromium alone",
          "verdict": "declined",
          "why": "The pages would be released unseen in the two other engines that people read them in.",
          "source": "plan.md, Current state and The checks and their record",
          "link": "plan.md#current-state"
        },
        {
          "id": "wait-for-safari",
          "name": "Wait for Safari itself",
          "verdict": "declined",
          "why": "No machine that has it is at hand, and WebKit shows the pages in its engine.",
          "source": "plan.md, The checks and their record; `consequences.md` §7",
          "link": "consequences.md#7-known-gaps"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "Every picture of the pages of all eighteen, in Chromium 159, was looked at beside the HTML board of the same data, and a script looked up every text of that board's Tabs in the expected document. They were not each read whole: what stands right of 1,280 px was compared as text, some 14 kB of one document's inspector entries were seen in pictures alone, and the HTML boards' inspector was not opened. No state or number is wrong. In one place a Row's evidence is given as a short path, #83. The other findings have issues too: #74 and #80 to #82 on the documents, #63, #65 to #68 and #77 to #79 on the preview. None is mended in this change.",
            "ref": "final-implementation.md#the-readings-in-a-browser",
            "excerpt": {
              "ref": "final-implementation.md#the-readings-in-a-browser",
              "heading": "The readings in a browser",
              "paragraph": "Read at commit `41c2d7f`, on 2026-12-29, in Chromium 159.0.8154.112, in a window 1,280 px wide. Seven AI agents with nothing to write but their reports looked at pictures of every page, each beside pictures of the HTML board of the same data, and a script looked up every text of the HTML board's Tabs in the expected document. They traced what they reported to the code, and the faults of the pages were also measured by script over every page.",
              "hash": "3eda076fa2fe"
            }
          },
          {
            "state": "amended",
            "text": "Every picture of the one work board's document was looked at in the same way, so it was not read whole by eye either. It says the same as its HTML board, but for what the plan of #8 decides.",
            "ref": "final-implementation.md#the-readings-in-a-browser",
            "excerpt": {
              "ref": "final-implementation.md#the-readings-in-a-browser",
              "heading": "The readings in a browser",
              "paragraph": "Read at commit `41c2d7f`, on 2026-12-29, in Chromium 159.0.8154.112, in a window 1,280 px wide. Seven AI agents with nothing to write but their reports looked at pictures of every page, each beside pictures of the HTML board of the same data, and a script looked up every text of the HTML board's Tabs in the expected document. They traced what they reported to the code, and the faults of the pages were also measured by script over every page.",
              "hash": "3eda076fa2fe"
            }
          },
          {
            "state": "amended",
            "text": "The eight steps, driven by a script, passed in Firefox 155 and in WebKit 26.6, the pages served by a local server, but for one point: WebKit's reload cleared the ticked checkbox, and Firefox keeps it. The browsers' own page zoom and text size, the print preview's window and a contrast theme of the system were not seen.",
            "ref": "final-implementation.md#the-preview-in-firefox-and-webkit",
            "excerpt": {
              "ref": "final-implementation.md#the-preview-in-firefox-and-webkit",
              "heading": "The preview in Firefox and WebKit",
              "paragraph": "The eight steps of `CONTRIBUTING.md`, in Firefox 155.0 and WebKit 26.6, driven by a script on the five pages and the page of deep nesting, served by a local HTTP server that sends no policy of its own. Every step passes in both, save WebKit's reload, named below, and what was not seen.",
              "hash": "3d00a61c47f8"
            }
          },
          {
            "state": "as-planned",
            "text": "Safari itself was not run. The record of #7 says that it stays open."
          }
        ],
        "files": [
          "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md",
          "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md",
          "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md"
        ],
        "commits": [
          "7bd28de",
          "7185ffa",
          "1015fe7",
          "40df6f3"
        ],
        "changes": [
          {
            "what": "The nineteen documents were not each read whole by eye.",
            "why": "The pictures were taken at the window's width, and the script compared the Tabs' texts.",
            "when": "S2",
            "ref": "1015fe7",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The browsers' own zoom, their text size setting and the print preview's window were not seen in Firefox and WebKit, and WebKit's reload cleared the checkbox's tick.",
            "why": "A script drove both browsers.",
            "when": "S2",
            "ref": "1015fe7",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The eighteen expected documents of the issue board are read whole in a browser, each beside the HTML board of the same data.",
            "ref": "plan.md#the-checks-and-their-record",
            "excerpt": {
              "ref": "plan.md#the-checks-and-their-record",
              "heading": "The checks and their record",
              "paragraph": "The expected documents. For each of the eighteen (the `plan.json` entries of the fixture boards' index): its page by `preview` from its expected document; the HTML board of the same data by a copy of `../12-js-tooling/dashboard.html` with its `plan` data block replaced by that data and its `plandoc` block, which holds another issue's documents, emptied to `{}`; both outside the repository. By script, every text a Tab of the HTML board shows (Source aside) is looked up in the expected document. What is not found is held against #11's plan, [\"What is left to a renderer, what is left out, and …",
              "hash": "aa001390c021"
            }
          },
          {
            "text": "The one work board's document that was not held against its HTML board when it was written is read in the same way.",
            "ref": "plan.md#the-checks-and-their-record",
            "excerpt": {
              "ref": "plan.md#the-checks-and-their-record",
              "heading": "The checks and their record",
              "paragraph": "The expected documents. For each of the eighteen (the `plan.json` entries of the fixture boards' index): its page by `preview` from its expected document; the HTML board of the same data by a copy of `../12-js-tooling/dashboard.html` with its `plan` data block replaced by that data and its `plandoc` block, which holds another issue's documents, emptied to `{}`; both outside the repository. By script, every text a Tab of the HTML board shows (Source aside) is looked up in the expected document. What is not found is held against #11's plan, [\"What is left to a renderer, what is left out, and …",
              "hash": "aa001390c021"
            }
          },
          {
            "text": "The preview's eight steps are made in Firefox and in WebKit, the engine of Safari.",
            "ref": "plan.md#the-checks-and-their-record",
            "excerpt": {
              "ref": "plan.md#the-checks-and-their-record",
              "heading": "The checks and their record",
              "paragraph": "The expected documents. For each of the eighteen (the `plan.json` entries of the fixture boards' index): its page by `preview` from its expected document; the HTML board of the same data by a copy of `../12-js-tooling/dashboard.html` with its `plan` data block replaced by that data and its `plandoc` block, which holds another issue's documents, emptied to `{}`; both outside the repository. By script, every text a Tab of the HTML board shows (Source aside) is looked up in the expected document. What is not found is held against #11's plan, [\"What is left to a renderer, what is left out, and …",
              "hash": "aa001390c021"
            }
          },
          {
            "text": "Safari itself is left to the next change to the preview on a machine that has it.",
            "ref": "plan.md#sequencing--follow-ups",
            "excerpt": {
              "ref": "plan.md#sequencing--follow-ups",
              "heading": "Sequencing & follow-ups",
              "paragraph": "Issue 69's change should land before S2, since it changes expected documents that S2 reads whole. This branch then takes `main` in, and the readings, the CHANGELOG's section, the size and the SHA-256 are of the source with it. If it lands after this change instead, its entry goes in the `0.1.0` section, the documents it changes are read again in a browser beside their HTML boards, and the release is made from its merge commit, with the figures of that commit. The landing also waits for the organization's CHANGELOG rule (A1).",
              "hash": "4ebd58caf43f"
            }
          }
        ],
        "defense": "No test set has a browser, so the look of a page is checked by hand, against the HTML board of the same data. By script, every text the HTML board shows is looked up in the expected document; by eye, each page is read whole. A difference that the earlier plans do not name gets an issue.",
        "steps": [
          {
            "id": "S2.reading",
            "what": "Read the issue board's eighteen expected documents, and the one work board's that was not held against its HTML board, whole and Tab by Tab beside the HTML board of the same data.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
            ],
            "check": "each document's line says what it was held against and what was found",
            "link": "plan.md#the-checks-and-their-record"
          },
          {
            "id": "S2.browsers",
            "what": "Make the preview's eight steps in Firefox and in WebKit, the pages served by a local server.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
            ],
            "check": "the outcome of each step in each browser is on record, with what a driven browser cannot show",
            "link": "plan.md#the-checks-and-their-record"
          },
          {
            "id": "S3.landed",
            "what": "Note the outcomes in the records of #7 and #11.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/7-js-preview/consequences.md",
              "docs/plans/1-contract-and-dashboards-js/11-js-plan-board-tabs/consequences.md"
            ],
            "check": "each note stands at the place the plan names",
            "link": "plan.md#notes-in-the-earlier-records"
          }
        ],
        "tests": [
          "None is automated: the readings and the look of a page are made by hand."
        ],
        "risks": [
          "Safari itself shows no page before the release. WebKit fails on a large page at a `file:` address, and whether Safari does so too is not known.",
          "If the change for #69 lands after this one, the documents it changes are read again before the release."
        ],
        "source": "plan.md, The checks and their record",
        "link": "plan.md#the-checks-and-their-record"
      }
    },
    {
      "id": "readme",
      "group": "Documents",
      "name": "The README's account of module 1 and its tooling",
      "system": "dashboards",
      "where": "`README.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README tells a reader that nothing is released. It describes module 1 from a checkout alone: how to make the built file, and not where to take one that is released. Each landed unit has left it a section on its own part.",
        "evidence": [
          "`README.md:12` at 1d84956 — \"Nothing is released\"",
          "`README.md:99` at 1d84956 — the package is private, at `0.1.0-SNAPSHOT`, and not yet released",
          "`README.md:139-146` at 1d84956 — the built file is made in a checkout and is not in the repository",
          "`../12-js-tooling/consequences.md` §4 — the sections on the command and on the built file are part of this unit's account of the tooling"
        ],
        "source": "`../architecture.md` §11; `../12-js-tooling/consequences.md` §4",
        "link": "../architecture.md#11-decomposition"
      },
      "options": [
        {
          "id": "true-before-and-after",
          "name": "Words that hold before and after the release",
          "verdict": "accepted",
          "why": "The design gives the account of module 1 and its tooling to this unit, on the sections the landed units left. In these words no document changes on the day of the release.",
          "source": "`../architecture.md` §11; plan.md, Between the landing and the release",
          "link": "plan.md#between-the-landing-and-the-release"
        },
        {
          "id": "not-released-until-then",
          "name": "\"Not released\" until the release",
          "verdict": "declined",
          "why": "It would be false from the release until another change lands, and for good in the commit that is tagged.",
          "source": "plan.md, Between the landing and the release",
          "link": "plan.md#between-the-landing-and-the-release"
        },
        {
          "id": "released-from-the-landing",
          "name": "\"Released\" from the landing on",
          "verdict": "declined",
          "why": "It would be false until the release is made.",
          "source": "plan.md, Between the landing and the release",
          "link": "plan.md#between-the-landing-and-the-release"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's Status says that `dashboards-js` is at `0.1.0`, its first version, and nothing in it depends on the day of the release. Its commands ran as written from a clean copy, and its links resolve.",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "The seven items of Requirements, \"Acceptance\":",
              "hash": "63e553925762"
            }
          },
          {
            "state": "as-planned",
            "text": "It says that a version is released once the releases page has it, that a release is the one built file, and that nothing goes to npm."
          },
          {
            "state": "as-planned",
            "text": "It gives a line for `node` that prints a copy's size and SHA-256, and says that the SHA-256 tells a released file from one made of a checkout."
          }
        ],
        "files": [
          "README.md"
        ],
        "commits": [
          "7bd28de"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's account of module 1 is true the day it lands and every day after, released or not.",
            "ref": "plan.md#between-the-landing-and-the-release",
            "excerpt": {
              "ref": "plan.md#between-the-landing-and-the-release",
              "heading": "Between the landing and the release",
              "paragraph": "No document says that `0.1.0` is released, or that it is not. The README says which version stands, that a version is released once the releases page has it, and that the SHA-256 tells a released copy from one made of a checkout, whose first line says `0.1.0` all the same. The CHANGELOG's date is the day the version landed. So no document changes on the day of the release.",
              "hash": "2277a4edd2d3"
            }
          },
          {
            "text": "The README says that a version is released once the repository's releases page has it.",
            "ref": "plan.md#between-the-landing-and-the-release",
            "excerpt": {
              "ref": "plan.md#between-the-landing-and-the-release",
              "heading": "Between the landing and the release",
              "paragraph": "No document says that `0.1.0` is released, or that it is not. The README says which version stands, that a version is released once the releases page has it, and that the SHA-256 tells a released copy from one made of a checkout, whose first line says `0.1.0` all the same. The CHANGELOG's date is the day the version landed. So no document changes on the day of the release.",
              "hash": "2277a4edd2d3"
            }
          },
          {
            "text": "The README gives a line that prints the size and the SHA-256 of a copy.",
            "ref": "plan.md#file-by-file-changes",
            "excerpt": {
              "ref": "plan.md#file-by-file-changes",
              "heading": "File-by-file changes",
              "paragraph": "Each diff is against `1d84956`, and `git apply` takes it as it stands, save the CHANGELOG's date. No signature, export or failure path changes, and nothing is logged.",
              "hash": "f6d1b33158f2"
            }
          }
        ],
        "defense": "The words have to hold on both sides of a release whose day is not known. So the README says which version stands and where a released one is found, and leaves it to the releases page to say whether it is released.",
        "steps": [
          {
            "id": "S3.readme",
            "what": "Rewrite the Status and the closing words on what `dashboards-js` holds, and say what a release is and how a copy is checked.",
            "files": [
              "README.md"
            ],
            "check": "its commands run as written from a clean copy",
            "link": "plan.md#file-by-file-changes"
          },
          {
            "id": "S4.wording",
            "what": "Check the links and anchors of the changed documents, and where `SNAPSHOT` still stands.",
            "files": [
              "README.md",
              "CONTRIBUTING.md",
              "CHANGELOG.md"
            ],
            "check": "every link and anchor resolves, and `SNAPSHOT` stands only where a text or a test speaks of the mark itself",
            "link": "plan.md#requirements"
          }
        ],
        "tests": [
          "None is automated: the README's commands are run once by hand."
        ],
        "risks": [
          "A file made of a checkout says `0.1.0` in its first line too, released or not; its SHA-256 tells it from the released one.",
          "No test holds the version the README names to the manifest, so a later version can leave it behind."
        ],
        "source": "plan.md, Between the landing and the release; `consequences.md` §7",
        "link": "plan.md#between-the-landing-and-the-release"
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The CHANGELOG's section for the version",
      "system": "dashboards",
      "where": "`CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The CHANGELOG has no section for a version. Every entry since the repository began stands under Unreleased. The organization's CHANGELOG rule still gives no section to a module that publishes nothing, and the design has that rule changed before this unit lands.",
        "evidence": [
          "`CHANGELOG.md:10` at 1d84956 — Unreleased, the only section",
          "`CHANGELOG.md:7-8` at 1d84956 — a release of a module has a section of its own, by its artifact's name and version",
          "`.github/policy/documentation/readme-changelog.md:23-25` at c8f64ca — a moved module that publishes nothing gets no section of its own",
          "`../architecture.md` §8.8 — the rule gains the words for a module that is released and not published, in `.github`, before this unit lands"
        ],
        "source": "`../architecture.md` §8.8, §11",
        "link": "../architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "section-with-the-landing",
          "name": "The section with the landing",
          "verdict": "accepted",
          "why": "Module 1 publishes nothing to Maven Central and is released all the same, as a file on a release of the repository, so the design gives each of its versions a section. The section's date is the day the version lands.",
          "source": "`../architecture.md` §8.8; plan.md, Between the landing and the release",
          "link": "plan.md#between-the-landing-and-the-release"
        },
        {
          "id": "unreleased-until-the-release",
          "name": "The entries under Unreleased until the release",
          "verdict": "declined",
          "why": "The commit that is tagged would hold no section for its version, and the release would have to change a file.",
          "source": "plan.md, The version and Between the landing and the release",
          "link": "plan.md#the-version"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "CHANGELOG.md"
        ],
        "commits": [
          "7bd28de"
        ],
        "changes": [
          {
            "what": "The section also holds the entry of the change for #69, under `Fixed`, moved there by hand.",
            "why": "That change landed before this one and is in `0.1.0`; the plan foresaw the move.",
            "when": "S3",
            "ref": "7bd28de",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "The CHANGELOG has the section `[dashboards-js 0.1.0]`, dated 2026-12-29, with an opening paragraph, every entry of module 1 so far, the one of the change for #69 among them, and one on how a release is made.",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The version: `0.1.0` in `dashboards-js/package.json` and in both places of `package-lock.json`. · Tests: the manifest's gating case on the version takes plain versions alone; the lock file's gating test gains the case that holds its two copies to the manifest's. · `dashboards-js/src/index.js`: its comment says what is Stable Core from `1.0.0` and what is Experimental. No code of `src/`, `bin/` or `scripts/` changes. · Documents: the README, `CONTRIBUTING.md` with its section on releasing, the CHANGELOG's section for `0.1.0`, and notes in the `consequences.md` of units 4, 7, 9, 10, 11 and 12.",
              "hash": "ce0213ca8dde"
            }
          },
          {
            "state": "as-planned",
            "text": "Each entry was brought to what is true of `0.1.0`."
          },
          {
            "state": "as-planned",
            "text": "The entry on the workflow that is no module's stayed under Unreleased."
          },
          {
            "state": "as-planned",
            "text": "The organization's CHANGELOG rule has allowed the section since 2026-12-29, before the landing: a module released only as files on a release of the repository counts there as published. Whether an entry that lands later, before the release, may join the section is not decided; until it is, such an entry goes under Unreleased.",
            "ref": "consequences.md#8-the-plans-assumptions-and-follow-ups",
            "excerpt": {
              "ref": "consequences.md#8-the-plans-assumptions-and-follow-ups",
              "heading": "8. The plan's assumptions and follow-ups",
              "paragraph": "What follows if one of the plan's assumptions is false stands beside it there. What shows each:",
              "hash": "bbd12c19890d"
            }
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The CHANGELOG has a section for `dashboards-js` `0.1.0`, dated the day it lands, with every entry of module 1 so far.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "Each entry is mended until it is true of `0.1.0`.",
            "ref": "plan.md#file-by-file-changes",
            "excerpt": {
              "ref": "plan.md#file-by-file-changes",
              "heading": "File-by-file changes",
              "paragraph": "Each diff is against `1d84956`, and `git apply` takes it as it stands, save the CHANGELOG's date. No signature, export or failure path changes, and nothing is logged.",
              "hash": "f6d1b33158f2"
            }
          },
          {
            "text": "The entry on the workflow that is no module's stays under Unreleased.",
            "ref": "plan.md#file-by-file-changes",
            "excerpt": {
              "ref": "plan.md#file-by-file-changes",
              "heading": "File-by-file changes",
              "paragraph": "Each diff is against `1d84956`, and `git apply` takes it as it stands, save the CHANGELOG's date. No signature, export or failure path changes, and nothing is logged.",
              "hash": "f6d1b33158f2"
            }
          },
          {
            "text": "The landing waits until the organization's CHANGELOG rule allows a section for a module that is released and not published.",
            "ref": "plan.md#assumptions",
            "excerpt": {
              "ref": "plan.md#assumptions",
              "heading": "Assumptions",
              "paragraph": "",
              "hash": "d659653b6273"
            }
          }
        ],
        "defense": "The commit that is tagged has to hold the section of its version, so the section comes with the landing. The release's notes are then taken from it, and no file changes on the day of the release.",
        "steps": [
          {
            "id": "S3.changelog",
            "what": "Give `dashboards-js` `0.1.0` its section with an opening paragraph, bring each entry to what is true of that version, and add one on how a release is made.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "the section's date is the day the change lands, and the entry on `post-footer.yml` stays under Unreleased",
            "link": "plan.md#file-by-file-changes"
          }
        ],
        "tests": [
          "None is automated: no test holds the CHANGELOG's heading to the manifest."
        ],
        "risks": [
          "As the organization's CHANGELOG rule reads now, a module that publishes nothing gets no section: the landing waits for the rule, and the heading follows it (A1).",
          "The entry of the change for #69 lands under Unreleased and is moved into the section by hand."
        ],
        "source": "plan.md, Assumptions and Risks & edge cases",
        "link": "plan.md#assumptions"
      }
    },
    {
      "id": "version",
      "group": "Release",
      "name": "The version `0.1.0`",
      "system": "dashboards-js",
      "where": "`dashboards-js/package.json`, `dashboards-js/package-lock.json`",
      "gap": {
        "kind": "missing",
        "summary": "Module 1 has no released version. Its line stands where it started, at `0.1.0-SNAPSHOT`, and the built file takes its version from the manifest: a file made today names a snapshot in its first line.",
        "evidence": [
          "`dashboards-js/package.json:3` at 1d84956 — `0.1.0-SNAPSHOT`",
          "`dashboards-js/package-lock.json:3` and `:9` at 1d84956 — the same version, twice",
          "`CONTRIBUTING.md:216-217` at 1d84956 — each line is at `0.1.0-SNAPSHOT` until its first release, as `0.1.0`",
          "`../12-js-tooling/consequences.md` §4 — the version is set first and the built file made after it"
        ],
        "source": "`../architecture.md` §8.8; `../12-js-tooling/consequences.md` §4",
        "link": "../architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "set-at-the-landing",
          "name": "Set as the change lands",
          "verdict": "accepted",
          "why": "`dashboards-js` has a version line of its own: nothing in module 1 needs Gradle, so its release waits for none of the other modules. The built file's first line, the CHANGELOG's heading and the tag take the version from the source, so the release then changes no file.",
          "source": "`../architecture.md` §8.8; plan.md, The version",
          "link": "plan.md#the-version"
        },
        {
          "id": "set-at-the-release",
          "name": "Set at the release",
          "verdict": "declined",
          "why": "The file's first line, the CHANGELOG's heading and the tag take it from the source, so the release would have to change files.",
          "source": "plan.md, The version",
          "link": "plan.md#the-version"
        },
        {
          "id": "snapshot-again-after",
          "name": "A `-SNAPSHOT` version again after the release",
          "verdict": "declined",
          "why": "npm orders it below the plain version, and the next version is known only by the change that brings it.",
          "source": "plan.md, The version",
          "link": "plan.md#the-version"
        },
        {
          "id": "one-version",
          "name": "One version for the whole repository",
          "verdict": "declined",
          "why": "Module 1 would be released only with the Kotlin modules, which wait for the build framework, and a release of an application would move the version of a library whose consumers see no difference.",
          "source": "`../architecture.md` §10",
          "link": "../architecture.md#10-alternatives-considered",
          "wins": "If the modules could only ever be used together."
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`0.1.0` was set in the manifest and in both places of the lock file, and no other line of the two files changed."
          },
          {
            "state": "as-planned",
            "text": "The manifest's gating case refuses `-SNAPSHOT` and a trailing letter, and a new case holds the lock file's two copies to the manifest's version."
          },
          {
            "state": "amended",
            "text": "`CONTRIBUTING.md` says how the version is set and that it moves with the change a consumer sees, as it lands. Whether a change that lands before the version set is released moves it or is released with it is left undecided there; until it is decided, the entry of one that moves no version goes under Unreleased.",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "None in what the code or the tests do. In the comments, the checks and the documents:",
              "hash": "c7c858515b56"
            }
          },
          {
            "state": "as-planned",
            "text": "The floor stayed at 22.12.0. The record of #4 says that the move to the Node 24 line comes in a version of its own."
          }
        ],
        "files": [
          "dashboards-js/package.json",
          "dashboards-js/package-lock.json",
          "dashboards-js/test/gating/package.test.js",
          "dashboards-js/test/gating/package-lock.test.js",
          "dashboards-js/src/index.js",
          "CONTRIBUTING.md",
          "docs/plans/1-contract-and-dashboards-js/4-repository-foundation/consequences.md"
        ],
        "commits": [
          "2a7da02",
          "6adf45c",
          "ff8d961",
          "7bd28de",
          "0f965f1",
          "30fb1f0"
        ],
        "changes": [
          {
            "what": "Two comments differ from the plan's text. The entry point's names the registry as what is Experimental, and the lock file's gating test also says what the empty key is.",
            "why": "\"It is Experimental\", as the plan wrote it, could be read as more than the registry, and the test's code does not show what the empty key stands for.",
            "when": "the Document step",
            "ref": "0f965f1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`CONTRIBUTING.md` leaves open whether a change that lands before `0.1.0` is released joins it, which the plan settles.",
            "why": "The organization's CHANGELOG rule does not allow such an entry in a section that has landed.",
            "when": "the Document step",
            "ref": "30fb1f0",
            "link": "final-implementation.md#deviations"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The version is set to `0.1.0` as the change lands, in the manifest and in both places of the lock file.",
            "ref": "plan.md#the-version",
            "excerpt": {
              "ref": "plan.md#the-version",
              "heading": "The version",
              "paragraph": "`npm version 0.1.0 --no-git-tag-version`, run from `dashboards-js/`, changes exactly those three lines and makes no commit or tag. It is set as the change lands, since the file's first line, the CHANGELOG's heading and the tag take it from there; the release then changes no file. From then on no version carries `-SNAPSHOT`, which npm orders below the plain version. The version moves with the change a consumer sees, as it lands, save while the version set is not released yet: such a change is released with it, and its entry goes in that version's section. `0.1.0` keeps the floor 22.12.0, since …",
              "hash": "848b7f91369d"
            }
          },
          {
            "text": "The gating tests hold the three places together and refuse `-SNAPSHOT` and a trailing letter.",
            "ref": "plan.md#test-plan",
            "excerpt": {
              "ref": "plan.md#test-plan",
              "heading": "Test plan",
              "paragraph": "The gating set grows by one case, from 186 to 187 at `1d84956`. Each case seen failing once, then restored: all three places at `0.1.0-SNAPSHOT`, then at `0.1.0a`, fail the first; the lock file's first place, then its second, at another version, fail the second. Runs, from `dashboards-js/` (R-1025): while building, `node --test test/gating/package.test.js test/gating/package-lock.test.js` and `npm run typecheck`; at the end, from a clean copy, `npm run build` with nothing installed, then `npm ci`, `npm test` (all six sets, once, since acceptance 1 asks for the module's tests), `npm run …",
              "hash": "b503300b57fa"
            }
          },
          {
            "text": "After that the version moves with the change that a consumer sees, as it lands.",
            "ref": "plan.md#the-version",
            "excerpt": {
              "ref": "plan.md#the-version",
              "heading": "The version",
              "paragraph": "`npm version 0.1.0 --no-git-tag-version`, run from `dashboards-js/`, changes exactly those three lines and makes no commit or tag. It is set as the change lands, since the file's first line, the CHANGELOG's heading and the tag take it from there; the release then changes no file. From then on no version carries `-SNAPSHOT`, which npm orders below the plain version. The version moves with the change a consumer sees, as it lands, save while the version set is not released yet: such a change is released with it, and its entry goes in that version's section. `0.1.0` keeps the floor 22.12.0, since …",
              "hash": "848b7f91369d"
            }
          },
          {
            "text": "`0.1.0` keeps Node 22.12.0 as its floor.",
            "ref": "plan.md#the-version",
            "excerpt": {
              "ref": "plan.md#the-version",
              "heading": "The version",
              "paragraph": "`npm version 0.1.0 --no-git-tag-version`, run from `dashboards-js/`, changes exactly those three lines and makes no commit or tag. It is set as the change lands, since the file's first line, the CHANGELOG's heading and the tag take it from there; the release then changes no file. From then on no version carries `-SNAPSHOT`, which npm orders below the plain version. The version moves with the change a consumer sees, as it lands, save while the version set is not released yet: such a change is released with it, and its entry goes in that version's section. `0.1.0` keeps the floor 22.12.0, since …",
              "hash": "848b7f91369d"
            }
          }
        ],
        "defense": "npm's own command changes exactly the three lines and makes no commit or tag. `npm ci` says nothing where the three differ, so a gating case holds them together from here on. npm orders `-SNAPSHOT` and a trailing letter below the plain version, so the manifest's case refuses both.",
        "steps": [
          {
            "id": "S1.version",
            "what": "Set `0.1.0` with `npm version 0.1.0 --no-git-tag-version`.",
            "files": [
              "dashboards-js/package.json",
              "dashboards-js/package-lock.json"
            ],
            "check": "the diff of the two files is the three version lines and nothing else",
            "link": "plan.md#the-version"
          },
          {
            "id": "S1.guards",
            "what": "Let the manifest's case take plain versions alone, and add a case that holds the lock file's two copies to the manifest's.",
            "files": [
              "dashboards-js/test/gating/package.test.js",
              "dashboards-js/test/gating/package-lock.test.js"
            ],
            "check": "both files pass in the gating set",
            "link": "plan.md#test-plan"
          },
          {
            "id": "S1.tiers",
            "what": "Say in the entry point's opening comment what is Stable Core from `1.0.0` and what is Experimental.",
            "files": [
              "dashboards-js/src/index.js"
            ],
            "check": "no export changes; the comment is in the built file, so its bytes do",
            "link": "plan.md#file-by-file-changes"
          },
          {
            "id": "S3.contributing",
            "what": "Say how the version is set, and when it moves.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#file-by-file-changes"
          }
        ],
        "tests": [
          "gating — `package.test.js`, changed: a version is plain `X.Y.Z`, with `-SNAPSHOT` and a trailing letter refused",
          "gating — `package-lock.test.js`, one new case: the lock file's two copies are the manifest's version"
        ],
        "risks": [
          "If `0.1.0` is not the first version released, the version, the CHANGELOG's heading and the tag take the next free number (A2).",
          "The move to the Node 24 line is due before 2027-04-30, in a change with a version of its own."
        ],
        "source": "plan.md, The version",
        "link": "plan.md#the-version"
      }
    },
    {
      "id": "release",
      "group": "Release",
      "name": "The release, with the built file attached",
      "system": "dashboards-js",
      "gap": {
        "kind": "missing",
        "summary": "A consumer has no file to take. The repository has no release and no tag, the built file is made on demand and kept out of git, and no workflow of the repository makes a release.",
        "evidence": [
          "The repository on GitHub, 2026-12-29 — no release and no tag",
          "`.gitignore` at 1d84956 — leaves out `dashboards-js/dist/`, where the built file stands",
          "`.github/workflows/` at 1d84956 — continuous integration and the removal of a footer, and nothing that releases",
          "`../architecture.md` §8.8 — the organization's release process knows a module to release by its Maven publication, and module 1 has none"
        ],
        "source": "`../architecture.md` §8.8, §11",
        "link": "../architecture.md#88-the-organizations-rules"
      },
      "options": [
        {
          "id": "by-hand-after-issue-69",
          "name": "By hand, once issue 69 is mended",
          "verdict": "accepted",
          "why": "The design has the first releases cut by hand, with the one built file attached and nothing on npm: a consumer takes all of module 1 as one file, at a version and with a hash. When it goes out is the maintainer's to say.",
          "source": "`../architecture.md` §8.8; plan.md, Requirements and The release",
          "link": "plan.md#the-release"
        },
        {
          "id": "with-the-defects-as-they-are",
          "name": "By hand, with issue 69 named among the known defects",
          "verdict": "declined",
          "why": "Five wordings of the boards' documents would say what the data does not bear out.",
          "source": "plan.md, Requirements, 12",
          "link": "plan.md#requirements"
        },
        {
          "id": "once-every-defect-is-mended",
          "name": "By hand, once every open defect is mended",
          "verdict": "declined",
          "why": "Each of the others is named in the release's notes with its issue, and a later version mends it.",
          "source": "plan.md, Requirements, 12; `consequences.md` §5",
          "link": "consequences.md#5-neighbouring-issues"
        },
        {
          "id": "by-a-workflow",
          "name": "By a workflow, at the push of a tag",
          "verdict": "declined",
          "why": "A release is one file and a few commands, and a workflow would have to be trusted with making one.",
          "source": "plan.md, Non-goals and The release",
          "link": "plan.md#non-goals"
        }
      ],
      "asBuilt": {
        "state": "partially-built",
        "summary": "`CONTRIBUTING.md` says how a release of `dashboards-js` is made: by hand, from the merge commit of the last change to `dashboards-js/`, with the one built file and its size and SHA-256 in the notes, and the download compared with them. Still to come, after the landing and when the maintainer says so: the checks before it, the tag, the release `dashboards-js-0.1.0` and its record.",
        "files": [
          "CONTRIBUTING.md"
        ],
        "commits": [
          "7bd28de"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The release is made by hand after the landing, when the maintainer says so.",
            "ref": "plan.md#the-release",
            "excerpt": {
              "ref": "plan.md#the-release",
              "heading": "The release",
              "paragraph": "The maintainer makes it by hand in a POSIX shell (Git Bash on Windows), with git, Node 22.12.0 or later, gh and an account that may push a tag and make a release. `<commit>` is the merge commit on `main` of the last change to `dashboards-js/` by then (this change's own merge while nothing else changes that folder); `<figures>` are the size and SHA-256 that both runs of continuous integration print for it, the same as this change's record holds when the merge is its own.",
              "hash": "3e0d7431ee16"
            }
          },
          {
            "text": "It is made from the merge commit on `main` of the last change to `dashboards-js/`.",
            "ref": "plan.md#the-release",
            "excerpt": {
              "ref": "plan.md#the-release",
              "heading": "The release",
              "paragraph": "The maintainer makes it by hand in a POSIX shell (Git Bash on Windows), with git, Node 22.12.0 or later, gh and an account that may push a tag and make a release. `<commit>` is the merge commit on `main` of the last change to `dashboards-js/` by then (this change's own merge while nothing else changes that folder); `<figures>` are the size and SHA-256 that both runs of continuous integration print for it, the same as this change's record holds when the merge is its own.",
              "hash": "3e0d7431ee16"
            }
          },
          {
            "text": "It waits for the change that mends issue 69 and for no other open defect.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "`dashboards-js` stands at `0.1.0` in its three places. Tests hold them together and refuse `-SNAPSHOT` and a trailing letter. · The README gives an account of module 1 and its tooling that is true the day the change lands and every day after, released or not: what it holds, what its kinds read, what it writes, what is stable, what a release is, where it is found, how a copy is checked. · The CHANGELOG has `## [dashboards-js 0.1.0] - <the day it lands>` with every entry of module 1 so far, each true of that version. `## [Unreleased]` keeps the one entry that is no module's, on …",
              "hash": "554679d9f367"
            }
          },
          {
            "text": "It carries the one built file, whose download is compared with the size and the SHA-256 on record.",
            "ref": "plan.md#the-release",
            "excerpt": {
              "ref": "plan.md#the-release",
              "heading": "The release",
              "paragraph": "The maintainer makes it by hand in a POSIX shell (Git Bash on Windows), with git, Node 22.12.0 or later, gh and an account that may push a tag and make a release. `<commit>` is the merge commit on `main` of the last change to `dashboards-js/` by then (this change's own merge while nothing else changes that folder); `<figures>` are the size and SHA-256 that both runs of continuous integration print for it, the same as this change's record holds when the merge is its own.",
              "hash": "3e0d7431ee16"
            }
          }
        ],
        "defense": "The landing releases nothing. Each step of the release gives an answer to compare before the next, and the clean build has to print the figures that continuous integration printed, or the release stops before the tag. A pushed tag never moves.",
        "steps": [
          {
            "id": "S3.contributing",
            "what": "Write down how a release of `dashboards-js` is made.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "link": "plan.md#file-by-file-changes"
          },
          {
            "id": "release.before",
            "what": "After the landing, check the commit, its runs, that the tag is free, that #69 is closed by a change the commit holds, and the open defects; then build from a clean checkout.",
            "check": "the build prints the size and the SHA-256 of both runs, and the file's first line names `0.1.0`",
            "link": "plan.md#the-release"
          },
          {
            "id": "release.make",
            "what": "Tag the commit `dashboards-js-0.1.0`, push the tag alone, and make the release with the one file. Its notes are the CHANGELOG's section, the file's figures and the known defects.",
            "check": "the tag names the commit before it is pushed",
            "link": "plan.md#the-release"
          },
          {
            "id": "release.after",
            "what": "Download the file and compare it, then record the release, refresh the state boards and close the issue, in a change of documents.",
            "files": [
              "docs/plans/1-contract-and-dashboards-js/13-js-first-release/final-implementation.md"
            ],
            "check": "the download has the size and the SHA-256 on record",
            "link": "plan.md#the-release"
          }
        ],
        "tests": [
          "None is automated: a release is made and checked by hand."
        ],
        "risks": [
          "The maintainer's computer may not make the same bytes: the release then stops before the tag, and the difference is an issue of its own (A3).",
          "The release waits for an account that may push a tag and make a release (A4).",
          "While immutable releases are off, the file of a release can be replaced; the record keeps its SHA-256.",
          "If the downloaded file differs, the release is deleted, the tag kept, and the release made again from the same build."
        ],
        "source": "plan.md, The release and Risks & edge cases",
        "link": "plan.md#the-release"
      }
    },
    {
      "id": "web-page-file",
      "group": "Left for later",
      "name": "A file that a web page can load",
      "system": "dashboards-js-tooling",
      "gap": {
        "kind": "missing",
        "summary": "A web page cannot load module 1 from one file. The one built file is a CommonJS script for Node, and the build makes no other.",
        "evidence": [
          "`dashboards-js/scripts/built-file.js:1-2` at 1d84956 — all of module 1 as one CommonJS file for Node",
          "`../12-js-tooling/plan.md`, Non-goals — no file for a browser"
        ],
        "source": "`../12-js-tooling/plan.md`, Non-goals",
        "link": "../12-js-tooling/plan.md#non-goals"
      },
      "options": [
        {
          "id": "after-the-first-release",
          "name": "In a version of its own after `0.1.0`",
          "verdict": "accepted",
          "why": "The first release goes out as the design has it, with the one built file for Node.",
          "source": "`../architecture.md` §8.8; plan.md, Non-goals; `consequences.md` §6",
          "link": "plan.md#non-goals"
        },
        {
          "id": "with-the-first-release",
          "name": "With `0.1.0`",
          "verdict": "declined",
          "why": "It is a second form of the module, with a build and tests of its own, and nothing in the first release rests on it.",
          "source": "plan.md, Non-goals; `consequences.md` §6",
          "link": "consequences.md#6-follow-ups"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "A file that a web page can load comes in a version of its own after `0.1.0`, which holds the one built file for Node.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "A file that a web page can load; the contract leaving Experimental; mending a defect, issue 69 among them; npm, an installer or a release workflow; the Node 24 line; the dashboards skill taking the file; repository settings.",
              "hash": "3a9b055ee80f"
            }
          }
        ],
        "defense": "Left for later: a second form of the module needs a build and tests of its own, and nothing in the first release rests on it. It is a follow-up of this unit, in a version of its own.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until then a web page cannot load module 1 from one file."
        ],
        "source": "plan.md, Non-goals; `consequences.md` §6",
        "link": "plan.md#non-goals"
      }
    },
    {
      "id": "contract-tier",
      "group": "Left for later",
      "name": "The contract's promise of stability",
      "system": "contract",
      "where": "`contract/`",
      "gap": {
        "kind": "risk",
        "summary": "The contract may still have to change. The preview is all that has drawn a `board-elements/1` document, and the Compose and SpartanUI applications, which are to draw it too, may each ask for a change once module 1 is released.",
        "evidence": [
          "`../architecture.md` §12 — a contract shaped before any renderer",
          "`../architecture.md` §9 — `board-elements/1` and `board-index/1` are Experimental through the first releases",
          "`README.md:99` at 1d84956 — the contract the package writes is Experimental"
        ],
        "source": "`../architecture.md` §9, §12",
        "link": "../architecture.md#12-risks-at-the-systems-level"
      },
      "options": [
        {
          "id": "stays-experimental",
          "name": "Experimental, as it is",
          "verdict": "accepted",
          "why": "An incompatible change can then be made under the same major. The contract graduates in a later release, once the Compose applications have drawn every kind of element on the organization's own boards.",
          "source": "`../architecture.md` §9; plan.md, Non-goals",
          "link": "../architecture.md#9-extension-and-stability"
        },
        {
          "id": "stable-with-the-release",
          "name": "Stable from the first release on",
          "verdict": "declined",
          "why": "No application draws from it yet, and each of the renderers to come may still ask for a change.",
          "source": "`../architecture.md` §9, §12; plan.md, Non-goals",
          "link": "../architecture.md#9-extension-and-stability"
        }
      ],
      "asBuilt": {
        "state": "pending"
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The contract stays Experimental with the first release.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "A file that a web page can load; the contract leaving Experimental; mending a defect, issue 69 among them; npm, an installer or a release workflow; the Node 24 line; the dashboards skill taking the file; repository settings.",
              "hash": "3a9b055ee80f"
            }
          }
        ],
        "defense": "Left as it is: the README, the CHANGELOG and the entry point's comment say Experimental, and no file of `contract/` changes. Before `1.0.0` a breaking change is a feature release.",
        "steps": [],
        "tests": [],
        "risks": [
          "A renderer still to come may ask for a change that breaks a consumer of `0.1.0`; the tier says so beforehand."
        ],
        "source": "plan.md, Non-goals; `../architecture.md` §9",
        "link": "plan.md#non-goals"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "none": null,
    "summary": "The landing sets the version of `dashboards-js` to `0.1.0` and publishes nothing. The release, made by hand after it, is the repository's first: one file, `dashboards-js.cjs`, under the tag `dashboards-js-0.1.0`, all of it Experimental. What the file does stays the same; from the release on a consumer can hold it, and a change is judged against it.",
    "release": {
      "bump": "none",
      "unreleased": true,
      "note": "the landing sets `0.1.0` and releases nothing; the first release, `dashboards-js-0.1.0`, is made by hand after it, when the maintainer says so. #69, which it waited for, has landed"
    },
    "downstream": [
      {
        "who": "The built file, `dashboards-js.cjs`",
        "kind": "artifact",
        "system": "dashboards-js-tooling",
        "effect": "additive",
        "summary": "The release carries it as its one file: the entry point's exports, the commands `elements` and `preview`, and the three kinds of board. No file of `contract/` is attached, and nothing goes to npm.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Whoever takes a copy of the file",
        "kind": "consumer",
        "system": "dashboards-js",
        "effect": "additive",
        "summary": "A version and a hash to hold it by, where it had to be made from a checkout. The defects of module 1 still open at the release are in it, each named in the release's notes.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "Whoever changes `dashboards-js/`",
        "kind": "operator",
        "system": "dashboards-js",
        "effect": "additive",
        "compat": "notable",
        "summary": "The version moves with the change that a consumer sees, as it lands, and never carries `-SNAPSHOT` again. A change that moves it rewrites the README's Status, which names it.",
        "link": "consequences.md#2-blast-radius-in-this-repository"
      },
      {
        "who": "The first releases of modules 2 to 4 (#31, #32 and #35)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "The change that prepares a first release sets `0.1.0`, for their lines as for this one. How a release is made is said for `dashboards-js` alone, so each brings steps of its own.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "The later units of the design, from #14 on",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "Nothing of the code binds them. One that changes `contract/`, or what a JavaScript kind writes, moves the version of `dashboards-js` in the same change wherever a consumer of the file would see the difference.",
        "link": "consequences.md#4-sibling-units"
      },
      {
        "who": "A repository's boards drawn by a released version (#43)",
        "kind": "system",
        "system": null,
        "effect": "additive",
        "summary": "`0.1.0` is the first version it can name.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "The dashboards skill",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "It is the first to take the file, by the design's follow-up F2, and nothing in it changes before that.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "The organization's CHANGELOG rule",
        "system": null,
        "need": "required",
        "summary": "Since 2026-12-29 it counts a module released only as files on a release of the repository as published, so `0.1.0` has its section and this change can land. It does not say that a later entry may join the section of a version still to be released.",
        "link": "consequences.md#8-the-plans-assumptions-and-follow-ups"
      },
      {
        "who": "The organization's release process",
        "system": null,
        "need": "optional",
        "summary": "It does not know a module that is released as files. Until it does, a release is made by hand.",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "who": "The other three version lines",
        "system": null,
        "need": "none",
        "summary": "They are to be set in build scripts, so neither npm's command nor the two gating tests reach them.",
        "link": "consequences.md#3-adoption"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "changes": [
      {
        "entry": "downstream.1",
        "what": "Fifteen more open defects of module 1 are named than when the plan was written: #71, #73, #74, #77 to #83 and #85 to #89. #77 to #83 come of this change's readings, and #85 to #89 of the look at the real boards' pages.",
        "why": "They were filed after the plan was written.",
        "when": "S4 and Quality Review 1",
        "ref": "1015fe7",
        "link": "consequences.md#5-neighbouring-issues"
      },
      {
        "entry": "adaptation.0",
        "what": "The organization's CHANGELOG rule allows the section of `0.1.0`, and not yet an entry that joins the section of a version still to be released.",
        "why": "The rule changed on 2026-12-29 for modules released only as files, and says nothing of later entries. That is left as a follow-up.",
        "when": "the Document step",
        "ref": "30fb1f0",
        "link": "consequences.md#8-the-plans-assumptions-and-follow-ups"
      }
    ]
  },
  "tests": {
    "base": "1d84956",
    "updated": "2026-12-29T20:31:03Z",
    "added": [],
    "amended": [
      {
        "class": "package.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/package.test.js",
        "tests": 12,
        "rows": [
          "version"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T20:31:03Z"
        }
      },
      {
        "class": "package-lock.test.js",
        "module": "dashboards-js",
        "testSet": "gating",
        "path": "dashboards-js/test/gating/package-lock.test.js",
        "tests": 2,
        "rows": [
          "version"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-29T20:31:03Z"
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
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
      "name": "Both runs of continuous integration on the change's pull request, and the size and SHA-256 of the built file that each prints",
      "note": "Before the pull request merges: every test on Windows too and on Node 22.12.0, the type check on Windows, and the file's bytes alike on both systems."
    },
    {
      "name": "Whether a change that lands before `0.1.0` is released is part of it",
      "note": "The maintainer decides: it joins `0.1.0`, with its entry in that section, or it moves the version. If it joins, the organization's CHANGELOG rule says so first, then `CONTRIBUTING.md`. Until then the entry of a change that moves no version goes under Unreleased."
    },
    {
      "name": "The release of `0.1.0` and its record",
      "note": "By hand after the landing, when the maintainer says so and with the change for #69 in it. A change of documents then records it and closes the issue."
    },
    {
      "name": "The state boards' version and what they say of a release",
      "note": "With the landing, and again after the release."
    },
    {
      "name": "The dashboards skill takes the built file",
      "note": "The design's follow-up F2, in the skill's repository, from the release on: at a named version, checked by its hash."
    },
    {
      "name": "Node's floor moved to the Node 24 line",
      "note": "A change with a version of its own after `0.1.0`, before 2027-04-30, when Node 22 leaves maintenance."
    },
    {
      "name": "A file that a web page can load",
      "note": "In a version of its own after `0.1.0`, as OrganizationPage's issue 131 asks."
    },
    {
      "name": "The preview in Safari itself",
      "note": "With the next change to the preview on a machine that has it."
    },
    {
      "name": "The boards of the organization's private repositories, run through both commands and their pages looked at",
      "note": "By hand, on a machine that has their checkouts. A form refused or a page that is wrong gets an issue here."
    },
    {
      "name": "The pages of the public repositories' real boards below each Tab's first screen, looked at",
      "note": "By hand: a page whole where a change touches what it draws, or before `1.0.0`."
    },
    {
      "name": "The open defects of module 1, #69 apart",
      "note": "Each a change of its own. Those still open at the release are named in its notes."
    },
    {
      "name": "The blockers that the org work board's data names twice",
      "note": "In what writes that data, the dashboards skill, whose repository is private and has an issue for it."
    },
    {
      "name": "Immutable releases, and the rules for `main`",
      "note": "The repository's settings, by hand."
    }
  ],
  "documents": [
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the version, the documents, the readings and the release made by hand, with the four stages and the test plan"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, how each point of acceptance was met, the measurements, the readings in a browser, the real boards through both commands, the preview in Firefox and WebKit, and the departures from the plan; the release's section is filled once it is made"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the landing and the release each change, the open defects that `0.1.0` may carry, the thirteen follow-ups it leaves and seven known gaps"
    },
    {
      "label": "Issue #13",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/13",
      "note": "the unit's scope"
    },
    {
      "label": "Systems design",
      "path": "../architecture.md#11-decomposition",
      "note": "section 11, unit 10, with sections 1, 8.8, 9, 10 and 12"
    },
    {
      "label": "Consequences of #12",
      "path": "../12-js-tooling/consequences.md#4-sibling-units",
      "note": "what the tooling leaves this unit: the order of version and build, the file to attach, and the two checks owed before the release"
    },
    {
      "label": "Consequences of #11",
      "path": "../11-js-plan-board-tabs/consequences.md#6-follow-ups",
      "note": "the reading of the eighteen expected documents in a browser, owed before the release"
    },
    {
      "label": "Consequences of #4",
      "path": "../4-repository-foundation/consequences.md#4-sibling-units",
      "note": "the version line, the tag, the CHANGELOG's section and Node's floor"
    }
  ],
  "notes": {
    "columns": "The Gap column comes from the systems design of #1, from what the landings of #4 to #12 leave this unit and from the answers on how `0.1.0` goes out, written at the start of this unit's run. The options are those this unit's plan weighed; what the design settles for a Row stands in the reasons of its accepted option, and one alternative of the design's, one version for the whole repository, stands beside the plan's. The Verdict column comes from this unit's plan and its consequences.",
    "corrections": [
      {
        "when": "2026-12-29",
        "what": "The options were brought to this unit's plan at its acceptance. Until then every Row held, as accepted, the one option that the design and the answers on the release settle. In eight Rows the plan's accepted option now stands in that one's place, and in the Row on the contract's stability the option is the same one, under the plan's name. The design's reasons are kept with the accepted options, but for two things that the plan settles otherwise: only the boards of the public repositories are run before the release, and the release waits for #69."
      },
      {
        "what": "A substage's completion was recorded at 2026-12-29 19:57:30 UTC: The time sent was written by hand and not read from the clock. The event arrived at 19:56:41; this is the stage's end one second later, the earliest time the record takes. It is recorded at 19:56:42 UTC.",
        "when": "2026-12-29",
        "retime": {
          "event": "step-complete",
          "from": "2026-12-29T19:57:30Z",
          "to": "2026-12-29T19:56:42Z"
        }
      },
      {
        "what": "An implementation stage's report of 2026-12-29 19:56:42 UTC is reworded in the report that closed S2 and #1's mirror of it: The text said more than was done. The passage now reads \"Every picture of the nineteen documents' pages was looked at beside their HTML boards, what is right of the window compared as text, with no wrong state or number found; the preview passes its eight steps in Firefox and WebKit but for WebKit's reload, which cleared the checkbox's tick;\".",
        "when": "2026-12-29",
        "reword": {
          "event": "implementation-stage",
          "at": "2026-12-29T19:56:42Z",
          "from": "sha256:1db6aeedd470",
          "to": "sha256:20a1ed564ebe"
        }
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
    "11": "../11-js-plan-board-tabs/dashboard.html",
    "12": "../12-js-tooling/dashboard.html",
    "69": "../../69-board-words/dashboard.html"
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
