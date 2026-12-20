/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/.dashboards",
  "generated": "2026-12-20T23:13:23Z",
  "asOf": "2026-12-20",
  "tree": {
    "ref": "feat/issue-6-js-elements",
    "sha": "405e6ac"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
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
      "slug": "contract",
      "name": "the contract",
      "slot": 2,
      "top": "the contract",
      "status": "built",
      "board": null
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
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
      "board": "1-contract-and-dashboards-js/dashboard.html"
    }
  ],
  "rows": [
    {
      "issue": 1,
      "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
      "state": "OPEN",
      "created": null,
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "1-contract-and-dashboards-js/dashboard.html",
      "folder": "1-contract-and-dashboards-js/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "2 of 10 units landed; #6 in progress; #7 up next.",
      "since": "2026-12-20T01:34:57Z",
      "updated": "2026-12-20T23:06:42Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": 2,
        "total": 10
      },
      "active": false,
      "chain": {
        "total": 10,
        "landed": 2,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 6,
            "slug": "js-elements",
            "step": "interview"
          }
        ],
        "next": {
          "issue": 7,
          "slug": "js-preview",
          "blockedBy": [
            {
              "issue": 6
            }
          ]
        },
        "units": [
          {
            "n": 1,
            "issue": 4,
            "name": "The repository and the JavaScript package",
            "state": "done"
          },
          {
            "n": 2,
            "issue": 5,
            "name": "The contract",
            "state": "done"
          },
          {
            "n": 3,
            "issue": 6,
            "name": "Elements and the board-kind registry, in JavaScript",
            "state": "current"
          },
          {
            "n": 4,
            "issue": 7,
            "name": "The plain HTML preview",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": 8,
            "name": "The repository work board's JavaScript definition",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": 9,
            "name": "The org work board's JavaScript definition",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 10,
            "name": "The issue and tracking boards in JavaScript: the board itself",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 11,
            "name": "The issue and tracking boards in JavaScript: the remaining Tabs",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": 12,
            "name": "The tooling and the built file",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": 13,
            "name": "Module 1's first release",
            "state": "todo"
          }
        ]
      },
      "systemName": "contract, dashboards-js",
      "run": null,
      "group": "1",
      "order": 0
    },
    {
      "issue": 4,
      "title": "The repository and the JavaScript package",
      "state": "CLOSED",
      "created": null,
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 5,
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/4-repository-foundation/dashboard.html",
      "folder": "1-contract-and-dashboards-js/4-repository-foundation/",
      "branch": null,
      "system": "dashboards",
      "step": "landed",
      "detail": "The change is merged to main by pull request 37; its two checks passed on Linux and Windows.",
      "since": "2026-12-20T14:08:54Z",
      "updated": "2026-12-20T14:08:54Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 37,
        "merge": "0b137e82b51ca0d702c95865bc3556a45ab3e7c7",
        "version": null,
        "date": "2026-12-20"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": ".dashboards",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-20T01:34:57Z",
            "to": "2026-12-20T02:11:12Z",
            "ms": 2175000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-20T02:11:12Z",
            "to": "2026-12-20T02:34:50Z",
            "ms": 1418000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T02:34:50Z",
            "to": "2026-12-20T03:14:57Z",
            "ms": 2407000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-20T03:14:57Z",
            "to": "2026-12-20T03:15:00Z",
            "ms": 3000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-20T03:15:00Z",
            "to": "2026-12-20T03:22:33Z",
            "ms": 453000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T03:22:33Z",
            "to": "2026-12-20T03:35:03Z",
            "ms": 750000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T03:35:03Z",
            "to": "2026-12-20T03:58:27Z",
            "ms": 1404000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T03:58:27Z",
            "to": "2026-12-20T04:11:08Z",
            "ms": 761000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T04:11:08Z",
            "to": "2026-12-20T04:41:25Z",
            "ms": 1817000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T04:41:25Z",
            "to": "2026-12-20T05:00:22Z",
            "ms": 1137000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T05:00:22Z",
            "to": "2026-12-20T05:00:36Z",
            "ms": 14000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T12:37:44Z",
            "to": "2026-12-20T13:02:44Z",
            "ms": 1500000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T13:02:44Z",
            "to": "2026-12-20T14:05:49Z",
            "ms": 3785000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-20T14:05:49Z",
            "to": "2026-12-20T14:06:01Z",
            "ms": 12000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-20T14:06:01Z",
            "to": "2026-12-20T14:07:29Z",
            "ms": 88000
          }
        ],
        "activeMs": 17724000,
        "untimed": 1,
        "rows": 10,
        "asBuilt": {
          "amended": 7,
          "as-planned": 2,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-20T03:35:03Z",
            "findings": {
              "documentation": 0,
              "test": 5,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-20T04:11:08Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-20T05:00:22Z",
            "findings": {
              "documentation": 0,
              "test": 1,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          }
        ],
        "sized": "2026-12-20T01:34:57Z",
        "merged": "2026-12-20T14:07:29Z"
      },
      "group": "1",
      "order": 1
    },
    {
      "issue": 5,
      "title": "The contract",
      "state": "CLOSED",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 4,
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 6,
          "hold": "enables"
        }
      ],
      "board": "1-contract-and-dashboards-js/5-contract/dashboard.html",
      "folder": "1-contract-and-dashboards-js/5-contract/",
      "branch": null,
      "system": "contract",
      "step": "landed",
      "detail": "The change is merged to main by pull request 38; its two checks passed on Linux and Windows, with the install before the test sets in both.",
      "since": "2026-12-20T23:02:41Z",
      "updated": "2026-12-20T23:02:41Z",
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
          "note": "No test finding and one in the code: three rows of the plan's table of invalid documents named a Chip where the documents hold a Button. It was corrected on the spot in the plan; nothing under the contract or the package changed, and 58 cases pass with one skipped by design.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 38,
        "merge": "405e6ac7a551a2d695305948a09c62cb4cbef61b",
        "version": null,
        "date": "2026-12-20"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "the contract",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-20T14:12:14Z",
            "to": "2026-12-20T14:39:01Z",
            "ms": 1607000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-20T14:56:12Z",
            "to": "2026-12-20T15:36:45Z",
            "ms": 2433000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T15:36:45Z",
            "to": "2026-12-20T16:48:36Z",
            "ms": 4311000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-20T16:48:36Z",
            "to": "2026-12-20T16:49:04Z",
            "ms": 28000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-20T16:49:04Z",
            "to": "2026-12-20T17:10:44Z",
            "ms": 1300000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T17:10:44Z",
            "to": "2026-12-20T17:34:39Z",
            "ms": 1435000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T17:34:39Z",
            "to": "2026-12-20T18:48:28Z",
            "ms": 4429000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T18:48:28Z",
            "to": "2026-12-20T19:16:07Z",
            "ms": 1659000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T19:16:07Z",
            "to": "2026-12-20T20:38:43Z",
            "ms": 4956000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T20:38:43Z",
            "to": "2026-12-20T21:20:11Z",
            "ms": 2488000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T21:20:11Z",
            "to": "2026-12-20T21:22:48Z",
            "ms": 157000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T21:22:48Z",
            "to": "2026-12-20T23:02:41Z",
            "ms": 5993000
          }
        ],
        "activeMs": 30796000,
        "untimed": 2,
        "rows": 8,
        "asBuilt": {
          "amended": 6,
          "as-planned": 1,
          "deviated": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-20T17:34:39Z",
            "findings": {
              "documentation": 0,
              "test": 6,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-20T19:16:07Z",
            "findings": {
              "documentation": 0,
              "test": 3,
              "code": 3
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-20T21:20:11Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 1
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-20T14:12:14Z",
        "merged": "2026-12-20T23:02:03Z"
      },
      "group": "1",
      "order": 2
    },
    {
      "issue": 6,
      "title": "Elements and the board-kind registry, in JavaScript",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 5,
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 7,
          "hold": "blocks"
        },
        {
          "issue": 8,
          "hold": "blocks"
        },
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": "1-contract-and-dashboards-js/6-js-elements/dashboard.html",
      "folder": "1-contract-and-dashboards-js/6-js-elements/",
      "branch": null,
      "system": "dashboards-js",
      "step": "interview",
      "detail": "Sized; the interview starts.",
      "since": "2026-12-20T23:06:42Z",
      "updated": "2026-12-20T23:06:42Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
      "fixOf": null,
      "landed": null,
      "reconciliation": null,
      "active": true,
      "systemName": "dashboards-js",
      "run": {
        "visits": [],
        "activeMs": null,
        "untimed": 1,
        "rows": 11,
        "asBuilt": {
          "pending": 11
        },
        "qa": [],
        "sized": "2026-12-20T23:06:42Z",
        "merged": null
      },
      "group": "1",
      "order": 3
    },
    {
      "issue": 7,
      "title": "The plain HTML preview",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #7; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 6
        }
      ],
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 4
    },
    {
      "issue": 8,
      "title": "The repository work board's JavaScript definition",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 9,
          "hold": "blocks"
        },
        {
          "issue": 10,
          "hold": "blocks"
        },
        {
          "issue": 12,
          "hold": "blocks"
        },
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #8; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 5
    },
    {
      "issue": 9,
      "title": "The org work board's JavaScript definition",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #9; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 6
    },
    {
      "issue": 10,
      "title": "The issue and tracking boards in JavaScript: the board itself",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 11,
          "hold": "blocks"
        },
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #10; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 7
    },
    {
      "issue": 11,
      "title": "The issue and tracking boards in JavaScript: the remaining Tabs",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 10,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #11; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 8
    },
    {
      "issue": 12,
      "title": "The tooling and the built file",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 8,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 13,
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #12; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 9
    },
    {
      "issue": 13,
      "title": "Module 1's first release",
      "state": "OPEN",
      "created": null,
      "parent": 1,
      "waitsOn": [
        {
          "issue": 6,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 7,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 8,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 9,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 10,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 11,
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 12,
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "dashboards-js",
      "step": null,
      "detail": "Filed as #13; its run has not started.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "dashboards-js",
      "run": null,
      "group": "1",
      "order": 10
    }
  ],
  "roadmap": [
    {
      "issue": 1,
      "title": "The contract and dashboards-js: the repository, the contract and module 1 up to its first release",
      "state": "OPEN",
      "board": "1-contract-and-dashboards-js/dashboard.html",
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
          "title": null
        },
        {
          "issue": 8,
          "title": null
        },
        {
          "issue": 9,
          "title": null
        },
        {
          "issue": 10,
          "title": null
        },
        {
          "issue": 11,
          "title": null
        },
        {
          "issue": 12,
          "title": null
        },
        {
          "issue": 13,
          "title": null
        }
      ]
    }
  ],
  "unscheduled": []
}
);
